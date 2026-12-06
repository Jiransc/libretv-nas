import json
import os
import queue
import re
import subprocess
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

PORT = int(os.environ.get("PORT", "8892"))
DOWNLOAD_DIR = os.environ.get("DOWNLOAD_DIR", "/downloads")
STATE_FILE = os.environ.get("STATE_FILE", "/state/tasks.json")
MAX_WORKERS = int(os.environ.get("MAX_WORKERS", "2"))

os.makedirs(DOWNLOAD_DIR, exist_ok=True)
os.makedirs(os.path.dirname(STATE_FILE), exist_ok=True)

lock = threading.Lock()
task_queue = queue.Queue()
tasks = {}
running_procs = {}


def sanitize_name(name: str, fallback: str = "video") -> str:
    cleaned = re.sub(r'[\\/:*?"<>|\x00-\x1f]', "_", (name or "").strip())
    cleaned = cleaned.strip(". ")
    return cleaned[:100] if cleaned else fallback


def save_state():
    tmp = STATE_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(list(tasks.values()), f, ensure_ascii=False, indent=2)
    os.replace(tmp, STATE_FILE)


def load_state():
    if not os.path.exists(STATE_FILE):
        return
    try:
        with open(STATE_FILE, "r", encoding="utf-8") as f:
            items = json.load(f)
        for item in items:
            if item.get("status") in ("queued", "downloading"):
                item["status"] = "error"
                item["error"] = "服务重启中断，可点击重试"
            tasks[item["id"]] = item
    except Exception as e:
        print("Failed to load state:", e)


def worker():
    while True:
        tid = task_queue.get()
        try:
            with lock:
                task = tasks.get(tid)
                if not task or task.get("status") != "queued":
                    continue
                task["status"] = "downloading"
                task["startedAt"] = int(time.time() * 1000)
                task["error"] = ""
                save_state()

            vod_dir = os.path.join(DOWNLOAD_DIR, sanitize_name(task["vodName"], "未知影片"))
            os.makedirs(vod_dir, exist_ok=True)
            ep_name = sanitize_name(task["episodeName"], "第1集")
            final_path = os.path.join(vod_dir, f"{ep_name}.mp4")
            part_path = os.path.join(vod_dir, f".{ep_name}.{tid[:8]}.part.mp4")

            if os.path.exists(final_path) and os.path.getsize(final_path) > 102400:
                with lock:
                    if tid in tasks:
                        tasks[tid]["status"] = "completed"
                        tasks[tid]["filePath"] = final_path
                        tasks[tid]["fileSize"] = os.path.getsize(final_path)
                        tasks[tid]["finishedAt"] = int(time.time() * 1000)
                        save_state()
                continue

            cmd = [
                "ffmpeg",
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-user_agent",
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36",
                "-i",
                task["url"],
                "-c",
                "copy",
                "-bsf:a",
                "aac_adtstoasc",
                "-movflags",
                "+faststart",
                part_path,
            ]
            proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
            with lock:
                running_procs[tid] = proc

            _, stderr = proc.communicate(timeout=3600)
            with lock:
                running_procs.pop(tid, None)
                if tid not in tasks or tasks[tid].get("status") == "cancelled":
                    if os.path.exists(part_path):
                        os.remove(part_path)
                    continue

                if proc.returncode == 0 and os.path.exists(part_path) and os.path.getsize(part_path) > 10240:
                    os.replace(part_path, final_path)
                    tasks[tid]["status"] = "completed"
                    tasks[tid]["filePath"] = final_path
                    tasks[tid]["fileSize"] = os.path.getsize(final_path)
                    tasks[tid]["finishedAt"] = int(time.time() * 1000)
                else:
                    if os.path.exists(part_path):
                        os.remove(part_path)
                    tasks[tid]["status"] = "error"
                    tasks[tid]["error"] = (stderr or f"ffmpeg exit {proc.returncode}")[-200:]
                save_state()
        except Exception as e:
            with lock:
                running_procs.pop(tid, None)
                if tid in tasks and tasks[tid].get("status") != "cancelled":
                    tasks[tid]["status"] = "error"
                    tasks[tid]["error"] = str(e)[:200]
                    save_state()
        finally:
            task_queue.task_done()


def enqueue_episode(vod_name: str, ep_name: str, url: str, pic: str = ""):
    with lock:
        for t in tasks.values():
            if t["url"] == url and t["status"] in ("queued", "downloading", "completed"):
                return None, t
        tid = uuid.uuid4().hex[:12]
        task = {
            "id": tid,
            "vodName": vod_name,
            "episodeName": ep_name,
            "url": url,
            "pic": pic,
            "status": "queued",
            "error": "",
            "filePath": "",
            "fileSize": 0,
            "createdAt": int(time.time() * 1000),
        }
        tasks[tid] = task
        save_state()
        task_queue.put(tid)
        return task, None


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def send_json(self, code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/health":
            return self.send_json(200, {"ok": True})
        if parsed.path == "/tasks":
            with lock:
                items = sorted(tasks.values(), key=lambda x: x.get("createdAt", 0), reverse=True)
            return self.send_json(200, {"tasks": items})
        return self.send_json(404, {"error": "Not found"})

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/download":
            return self.send_json(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            return self.send_json(400, {"error": "Invalid JSON"})

        vod_name = str(data.get("vodName") or "未命名影片").strip()
        pic = str(data.get("pic") or "")
        episodes = data.get("episodes")
        if not isinstance(episodes, list):
            url = str(data.get("url") or "").strip()
            ep_name = str(data.get("episodeName") or "第1集").strip()
            if not url.startswith(("http://", "https://")):
                return self.send_json(400, {"error": "Invalid url"})
            episodes = [{"name": ep_name, "url": url}]

        added = []
        skipped = 0
        for ep in episodes:
            u = str(ep.get("url") or "").strip()
            n = str(ep.get("name") or "第1集").strip()
            if not u.startswith(("http://", "https://")):
                continue
            task, existing = enqueue_episode(vod_name, n, u, pic)
            if task:
                added.append(task)
            else:
                skipped += 1

        return self.send_json(200, {"ok": True, "added": len(added), "skipped": skipped, "tasks": added})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/tasks/"):
            return self.send_json(404, {"error": "Not found"})
        tid = parsed.path.split("/tasks/", 1)[1].strip("/")
        with lock:
            if tid not in tasks:
                return self.send_json(404, {"error": "Task not found"})
            proc = running_procs.get(tid)
            if proc and proc.poll() is None:
                tasks[tid]["status"] = "cancelled"
                proc.terminate()
            tasks.pop(tid, None)
            save_state()
        return self.send_json(200, {"ok": True})


if __name__ == "__main__":
    load_state()
    for _ in range(MAX_WORKERS):
        t = threading.Thread(target=worker, daemon=True)
        t.start()
    print(f"libretv-downloader listening on :{PORT}, saving to {DOWNLOAD_DIR}")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
