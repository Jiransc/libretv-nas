// LibreTV Custom Server: Cache-Control, Optional Password (/data/auth.json), and /api/nas-dl Proxy
const http = require('http');
const fs = require('fs');
const _path = require('path');
const crypto = require('crypto');
const Module = require('module');

const AUTH_FILE = process.env.AUTH_FILE || '/data/auth.json';

// Load persisted password if PASSWORD env is not explicitly set
function loadSavedPassword() {
  if (process.env.PASSWORD) return;
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const data = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      if (data && typeof data.password === 'string' && data.password.length > 0) {
        process.env.PASSWORD = data.password;
      }
    }
  } catch (e) {
    console.warn('[LibreTV] Failed to load auth.json:', e.message);
  }
}
loadSavedPassword();

// Allow open access when no password is configured (instead of 503)
const origJsLoader = Module._extensions['.js'];
Module._extensions['.js'] = function(mod, filename) {
  if (filename.endsWith('chunks' + _path.sep + '378.js') || filename.endsWith('chunks/378.js')) {
    let content = fs.readFileSync(filename, 'utf8');
    const target = 'return(0,e.W8)()?(0,e.Ud)(a.headers.get("cookie"))?null:d.NextResponse.json({error:"未登录"},{status:401}):d.NextResponse.json({error:"服务器未设置 PASSWORD 环境变量"},{status:503})';
    if (content.includes(target)) {
      content = content.replace(target, 'return(0,e.W8)()?(0,e.Ud)(a.headers.get("cookie"))?null:d.NextResponse.json({error:"未登录"},{status:401}):null');
      return mod._compile(content, filename);
    }
  }
  return origJsLoader.call(this, mod, filename);
};

const origSetHeader = http.ServerResponse.prototype.setHeader;
http.ServerResponse.prototype.setHeader = function(name, value) {
  if (typeof name === 'string' && name.toLowerCase() === 'cache-control') {
    value = 'no-cache, no-store, must-revalidate';
  }
  return origSetHeader.apply(this, arguments);
};

function getSessionSecret(pwd) {
  return process.env.PROXY_SECRET || crypto.createHash('sha256').update(pwd + ':libretv::session-salt').digest('hex');
}

function createSessionToken(pwd) {
  const exp = Date.now() + 7776e6;
  const ts = String(exp);
  const sig = crypto.createHmac('sha256', getSessionSecret(pwd)).update(ts).digest('hex');
  return { token: ts + '.' + sig, expiresAt: exp };
}

function verifyLtvSession(cookieHeader) {
  const pwd = process.env.PASSWORD || '';
  if (!pwd) return true; // Open access when no password is set
  if (!cookieHeader) return false;
  let token = '';
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx !== -1 && part.slice(0, idx).trim() === 'ltv_session') {
      token = decodeURIComponent(part.slice(idx + 1).trim());
      break;
    }
  }
  if (!token) return false;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return false;
  const ts = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac('sha256', getSessionSecret(pwd)).update(ts).digest('hex');
  const b1 = Buffer.from(sig);
  const b2 = Buffer.from(expected);
  if (b1.length !== b2.length || !crypto.timingSafeEqual(b1, b2)) return false;
  const exp = parseInt(ts, 10);
  return Number.isFinite(exp) && Date.now() < exp;
}

function readJsonBody(req, cb) {
  let raw = '';
  req.on('data', chunk => { raw += chunk; if (raw.length > 65536) req.destroy(); });
  req.on('end', () => {
    try { cb(null, JSON.parse(raw || '{}')); } catch (e) { cb(e); }
  });
}

const origCreateServer = http.createServer;
http.createServer = function(opts, listener) {
  if (typeof opts === 'function') {
    listener = opts;
    opts = undefined;
  }
  const wrapped = function(req, res) {
    if (req.url && req.url.startsWith('/api/password')) {
      const hasPwd = Boolean(process.env.PASSWORD && process.env.PASSWORD.length > 0);
      if (req.method === 'GET') {
        if (hasPwd && !verifyLtvSession(req.headers.cookie || '')) {
          res.statusCode = 401;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: '未登录' }));
          return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ hasPassword: hasPwd }));
        return;
      }
      if (req.method === 'POST') {
        if (hasPwd && !verifyLtvSession(req.headers.cookie || '')) {
          res.statusCode = 401;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: '请先验证当前密码' }));
          return;
        }
        readJsonBody(req, (err, body) => {
          if (err) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: '请求格式错误' }));
            return;
          }
          const newPwd = String((body && body.password) || '').trim();
          try {
            fs.mkdirSync(_path.dirname(AUTH_FILE), { recursive: true });
            if (newPwd) {
              fs.writeFileSync(AUTH_FILE, JSON.stringify({ password: newPwd }, null, 2));
              process.env.PASSWORD = newPwd;
              const sess = createSessionToken(newPwd);
              const secureAttr = process.env.COOKIE_SECURE === 'true' ? '; Secure' : '';
              res.setHeader('Set-Cookie', 'ltv_session=' + encodeURIComponent(sess.token) + '; Path=/; Max-Age=7776000; HttpOnly; SameSite=Lax' + secureAttr);
            } else {
              if (fs.existsSync(AUTH_FILE)) fs.unlinkSync(AUTH_FILE);
              delete process.env.PASSWORD;
              res.setHeader('Set-Cookie', 'ltv_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');
            }
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: true, hasPassword: Boolean(newPwd) }));
          } catch (e) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: '保存密码失败: ' + e.message }));
          }
        });
        return;
      }
    }

    if (req.url && req.url.startsWith('/api/nas-dl')) {
      if (!verifyLtvSession(req.headers.cookie || '')) {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: '未登录' }));
        return;
      }
      const targetPath = req.url.slice('/api/nas-dl'.length) || '/';
      const proxyReq = http.request({
        hostname: process.env.NAS_DL_HOST || 'libretv-downloader',
        port: parseInt(process.env.NAS_DL_PORT || '8892', 10),
        path: targetPath,
        method: req.method,
        headers: {
          'content-type': req.headers['content-type'] || 'application/json',
          'content-length': req.headers['content-length'] || 0
        }
      }, (proxyRes) => {
        res.statusCode = proxyRes.statusCode || 200;
        if (proxyRes.headers['content-type']) {
          res.setHeader('Content-Type', proxyRes.headers['content-type']);
        }
        proxyRes.pipe(res);
      });
      proxyReq.on('error', (err) => {
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'NAS 下载服务未就绪: ' + err.message }));
      });
      req.pipe(proxyReq);
      return;
    }
    return listener.apply(this, arguments);
  };
  return opts ? origCreateServer.call(this, opts, wrapped) : origCreateServer.call(this, wrapped);
};

const path = require('path')

const dir = path.join(__dirname)

process.env.NODE_ENV = 'production'
process.chdir(__dirname)

const currentPort = parseInt(process.env.PORT, 10) || 3000
const hostname = process.env.HOSTNAME || '0.0.0.0'

let keepAliveTimeout = parseInt(process.env.KEEP_ALIVE_TIMEOUT, 10)
const nextConfig = {"env":{"APP_VERSION":"2.24.0"},"webpack":null,"eslint":{"ignoreDuringBuilds":false},"typescript":{"ignoreBuildErrors":false,"tsconfigPath":"tsconfig.json"},"typedRoutes":false,"distDir":"./.next","cleanDistDir":true,"assetPrefix":"","cacheMaxMemorySize":52428800,"configOrigin":"next.config.ts","useFileSystemPublicRoutes":true,"generateEtags":true,"pageExtensions":["tsx","ts","jsx","js"],"poweredByHeader":true,"compress":true,"images":{"deviceSizes":[640,750,828,1080,1200,1920,2048,3840],"imageSizes":[16,32,48,64,96,128,256,384],"path":"/_next/image","loader":"default","loaderFile":"","domains":[],"disableStaticImages":false,"minimumCacheTTL":60,"formats":["image/webp"],"maximumResponseBody":50000000,"dangerouslyAllowSVG":false,"contentSecurityPolicy":"script-src 'none'; frame-src 'none'; sandbox;","contentDispositionType":"attachment","remotePatterns":[],"unoptimized":true},"devIndicators":{"position":"bottom-left"},"onDemandEntries":{"maxInactiveAge":60000,"pagesBufferLength":5},"amp":{"canonicalBase":""},"basePath":"","sassOptions":{},"trailingSlash":false,"i18n":null,"productionBrowserSourceMaps":false,"excludeDefaultMomentLocales":true,"serverRuntimeConfig":{},"publicRuntimeConfig":{},"reactProductionProfiling":false,"reactStrictMode":true,"reactMaxHeadersLength":6000,"httpAgentOptions":{"keepAlive":true},"logging":{},"compiler":{},"expireTime":31536000,"staticPageGenerationTimeout":60,"output":"standalone","modularizeImports":{"@mui/icons-material":{"transform":"@mui/icons-material/{{member}}"},"lodash":{"transform":"lodash/{{member}}"}},"outputFileTracingRoot":"/app","experimental":{"useSkewCookie":false,"cacheLife":{"default":{"stale":300,"revalidate":900,"expire":4294967294},"seconds":{"stale":30,"revalidate":1,"expire":60},"minutes":{"stale":300,"revalidate":60,"expire":3600},"hours":{"stale":300,"revalidate":3600,"expire":86400},"days":{"stale":300,"revalidate":86400,"expire":604800},"weeks":{"stale":300,"revalidate":604800,"expire":2592000},"max":{"stale":300,"revalidate":2592000,"expire":4294967294}},"cacheHandlers":{},"cssChunking":true,"multiZoneDraftMode":false,"appNavFailHandling":false,"prerenderEarlyExit":true,"serverMinification":true,"serverSourceMaps":false,"linkNoTouchStart":false,"caseSensitiveRoutes":false,"clientSegmentCache":false,"clientParamParsing":false,"dynamicOnHover":false,"preloadEntriesOnStart":true,"clientRouterFilter":true,"clientRouterFilterRedirects":false,"fetchCacheKeyPrefix":"","middlewarePrefetch":"flexible","optimisticClientCache":true,"manualClientBasePath":false,"cpus":3,"memoryBasedWorkersCount":false,"imgOptConcurrency":null,"imgOptTimeoutInSeconds":7,"imgOptMaxInputPixels":268402689,"imgOptSequentialRead":null,"isrFlushToDisk":true,"workerThreads":false,"optimizeCss":false,"nextScriptWorkers":false,"scrollRestoration":false,"externalDir":false,"disableOptimizedLoading":false,"gzipSize":true,"craCompat":false,"esmExternals":true,"fullySpecified":false,"swcTraceProfiling":false,"forceSwcTransforms":false,"largePageDataBytes":128000,"typedEnv":false,"parallelServerCompiles":false,"parallelServerBuildTraces":false,"ppr":false,"authInterrupts":false,"webpackMemoryOptimizations":false,"optimizeServerReact":true,"viewTransition":false,"routerBFCache":false,"removeUncaughtErrorAndRejectionListeners":false,"validateRSCRequestHeaders":false,"staleTimes":{"dynamic":0,"static":300},"serverComponentsHmrCache":true,"staticGenerationMaxConcurrency":8,"staticGenerationMinPagesPerWorker":25,"cacheComponents":false,"inlineCss":false,"useCache":false,"globalNotFound":false,"devtoolSegmentExplorer":true,"browserDebugInfoInTerminal":false,"optimizeRouterScrolling":false,"middlewareClientMaxBodySize":10485760,"optimizePackageImports":["lucide-react","date-fns","lodash-es","ramda","antd","react-bootstrap","ahooks","@ant-design/icons","@headlessui/react","@headlessui-float/react","@heroicons/react/20/solid","@heroicons/react/24/solid","@heroicons/react/24/outline","@visx/visx","@tremor/react","rxjs","@mui/material","@mui/icons-material","recharts","react-use","effect","@effect/schema","@effect/platform","@effect/platform-node","@effect/platform-browser","@effect/platform-bun","@effect/sql","@effect/sql-mssql","@effect/sql-mysql2","@effect/sql-pg","@effect/sql-sqlite-node","@effect/sql-sqlite-bun","@effect/sql-sqlite-wasm","@effect/sql-sqlite-react-native","@effect/rpc","@effect/rpc-http","@effect/typeclass","@effect/experimental","@effect/opentelemetry","@material-ui/core","@material-ui/icons","@tabler/icons-react","mui-core","react-icons/ai","react-icons/bi","react-icons/bs","react-icons/cg","react-icons/ci","react-icons/di","react-icons/fa","react-icons/fa6","react-icons/fc","react-icons/fi","react-icons/gi","react-icons/go","react-icons/gr","react-icons/hi","react-icons/hi2","react-icons/im","react-icons/io","react-icons/io5","react-icons/lia","react-icons/lib","react-icons/lu","react-icons/md","react-icons/pi","react-icons/ri","react-icons/rx","react-icons/si","react-icons/sl","react-icons/tb","react-icons/tfi","react-icons/ti","react-icons/vsc","react-icons/wi"],"trustHostHeader":false,"isExperimentalCompile":false},"htmlLimitedBots":"[\\w-]+-Google|Google-[\\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight","bundlePagesRouterDependencies":false,"configFileName":"next.config.ts","turbopack":{"root":"/app"}}

process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = JSON.stringify(nextConfig)

require('next')
const { startServer } = require('next/dist/server/lib/start-server')

if (
  Number.isNaN(keepAliveTimeout) ||
  !Number.isFinite(keepAliveTimeout) ||
  keepAliveTimeout < 0
) {
  keepAliveTimeout = undefined
}

startServer({
  dir,
  isDev: false,
  config: nextConfig,
  hostname,
  port: currentPort,
  allowRetry: false,
  keepAliveTimeout,
}).catch((err) => {
  console.error(err);
  process.exit(1);
});