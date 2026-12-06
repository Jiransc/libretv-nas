FROM python:3.11-alpine
RUN apk add --no-cache ffmpeg tzdata
ENV TZ=Asia/Shanghai
WORKDIR /app
COPY app.py /app/app.py
EXPOSE 8892
CMD ["python3", "-u", "/app/app.py"]
