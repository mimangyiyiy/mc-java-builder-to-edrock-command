const META = 'mc-app-meta', PREFIX = 'mc-app-cache-', MANIFEST = './manifest.json';
const FALLBACK = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>连接中</title></head><body style="font-family:sans-serif;text-align:center;padding:3rem"><h2>网站正在连接</h2><p>网络不稳定，请稍后重试。</p><button onclick="location.reload()">刷新重试</button></body></html>';

function metaCache() { return caches.open(META); }
async function getInstalledVersion() {
  try { const c = await metaCache(); const m = await c.match('installed-version'); if (m) return await m.text(); } catch (e) {}
  return null;
}
async function setInstalledVersion(v) {
  try { const c = await metaCache(); await c.put('installed-version', new Response(String(v))); } catch (e) {}
}
function isImage(url) { return /\.(png|jpe?g|gif|webp|svg|ico|bmp)$/i.test(url.pathname); }
async function serverVersion() {
  try { const r = await fetch('./version.json', { cache: 'no-cache' }); const j = await r.json(); return (j && j.v) || null; } catch (e) { return null; }
}
function postProgress(done, total, msg) {
  if (self.clients) self.clients.matchAll().then(cs => cs.forEach(c => { try { c.postMessage({ type: 'PROGRESS', done: done, total: total, msg: msg || '' }); } catch (_) {} }));
}
function yieldMain() { return new Promise(function (res) { setTimeout(res, 0); }); }
async function warmVersion(v) {
  const c = await caches.open(PREFIX + v);
  let entries = [];
  try { const r = await fetch(MANIFEST + '?t=' + Date.now(), { cache: 'no-cache' }); const j = await r.json(); entries = (j && j.files) || []; } catch (e) {}
  const total = entries.length;
  let done = 0;
  const CONC = 5;
  postProgress(0, total, '准备下载 ' + total + ' 个文件');
  for (let i = 0; i < entries.length; i += CONC) {
    const batch = entries.slice(i, i + CONC);
    await Promise.all(batch.map(async (u) => {
      try {
        const r = await fetch(u + (u.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-cache' });
        if (r && r.status === 200) { const abs = new URL(u, self.location.href); await c.put(abs.origin + normPath(abs.pathname), r.clone()); }
      } catch (e) {}
      done++;
      postProgress(done, total, '正在下载资源 ' + done + ' / ' + total);
    }));
    await yieldMain();
  }
  try { const r = await fetch(MANIFEST + '?t=' + Date.now(), { cache: 'no-cache' }); if (r && r.status === 200) await c.put(MANIFEST, r.clone()); } catch (e) {}
  postProgress(total, total, '下载完成，可以安装更新');
}
function normPath(p) { if (p === '/' || p === '') return '/index.html'; if (p.endsWith('/')) return p + 'index.html'; return p; }
function cacheKey(url) { return url.origin + normPath(url.pathname); }

async function findInCaches(key) {
  try {
    const ks = await caches.keys();
    for (const k of ks) {
      if (!k.startsWith(PREFIX)) continue;
      try { const hit = await (await caches.open(k)).match(key); if (hit) return hit; } catch (_) {}
    }
  } catch (e) {}
  return null;
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    try {
      const installed = await getInstalledVersion();
      if (!installed) {
        const v = await serverVersion() || 'unknown';
        await warmVersion(v);
        await setInstalledVersion(v);
      }
    } catch (err) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try {
      const v = await getInstalledVersion();
      const ks = await caches.keys();
      await Promise.all(ks.map(k => {
        if (k === META) return;
        if (v && k === PREFIX + v) return;
        if (k.startsWith(PREFIX)) return caches.delete(k);
      }));
    } catch (err) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(req, { cache: 'no-cache' });
      if (!r || r.type === 'error') throw new Error('network error');
      if (r.status === 200) {
        try {
          const v = await getInstalledVersion() || 'live';
          const c = await caches.open(PREFIX + v);
          await c.put(cacheKey(url), r.clone());
        } catch (_) {}
      }
      return r;
    } catch (err) {
      const hit = await findInCaches(cacheKey(url));
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const home = await findInCaches(new URL('/', self.location.origin));
        if (home) return home;
        return new Response(FALLBACK, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
      return new Response('', { status: 204 });
    }
  })());
});

function postMsg(msg) {
  if (self.clients) self.clients.matchAll().then(cs => cs.forEach(c => { try { c.postMessage(msg); } catch (_) {} }));
}

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'GET_VERSION') {
    getInstalledVersion().then(v => postMsg({ type: 'VERSION', version: v }));
    return;
  }
  if (d.type === 'UPDATE') {
    const nv = d.version;
    if (!nv) { postMsg({ type: 'UPDATE_READY' }); return; }
    warmVersion(nv).then(() => {
      postMsg({ type: 'UPDATE_READY' });
    }).catch(() => {
      postMsg({ type: 'UPDATE_READY', error: true });
    });
    return;
  }
  if (d.type === 'ACTIVATE') {
    const nv = d.version;
    (async () => {
      if (!nv) { postMsg({ type: 'RELOAD' }); return; }
      await setInstalledVersion(nv);
      const ks = await caches.keys();
      await Promise.all(ks.map(k => {
        if (k === META) return;
        if (k === PREFIX + nv) return;
        if (k.startsWith(PREFIX)) return caches.delete(k);
      }));
      postMsg({ type: 'RELOAD' });
    })().catch(() => { postMsg({ type: 'RELOAD' }); });
    return;
  }
});
