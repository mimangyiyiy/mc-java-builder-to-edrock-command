 
 
 
 
 
 
 
const META = 'mc-app-meta', PREFIX = 'mc-app-cache-', MANIFEST = './manifest.json';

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

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const installed = await getInstalledVersion();
    if (!installed) {
      let v = await serverVersion() || 'unknown';
      await warmVersion(v);
      await setInstalledVersion(v);
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const v = await getInstalledVersion();
    const ks = await caches.keys();
    await Promise.all(ks.map(k => {
      if (k === META) return;
      if (v && k === PREFIX + v) return;
      if (k.startsWith(PREFIX)) return caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

   
  if (url.pathname.endsWith('/version.json')) {
    e.respondWith((async () => {
      const v = await getInstalledVersion();
      try {
        const r = await fetch(req, { cache: 'no-cache' });
        const c = await caches.open(PREFIX + v); c.put(url.origin + url.pathname, r.clone());
        return r;
      } catch (err) { const c = await caches.open(PREFIX + v); return (await c.match(url.origin + url.pathname)) || Response.error(); }
    })());
    return;
  }

   
  if (url.pathname.endsWith('/pwa.js')) {
    e.respondWith((async () => {
      try { return await fetch(req, { cache: 'no-cache' }); } catch (err) { return Response.error(); }
    })());
    return;
  }

  e.respondWith((async () => {
    const v = await getInstalledVersion();
    const c = await caches.open(PREFIX + v);
    const key = url.origin + normPath(url.pathname);
    const m = await c.match(key);
    if (m) return m;

     
    if (isImage(url)) {
      try { const r = await fetch(req, { cache: 'no-cache' }); if (r && r.status === 200 && r.type !== 'error') c.put(key, r.clone()); return r; } catch (err) { return Response.error(); }
    }
    if (url.pathname.endsWith('/manifest.json')) {
      try { return await fetch(req, { cache: 'no-cache' }); } catch (e) { return Response.error(); }
    }
     
    try {
      const r = await fetch(req, { cache: 'no-cache' });
      if (r && r.status === 200 && r.type !== 'error') c.put(key, r.clone());
      return r;
    } catch (err) {
      const ks = await caches.keys();
      for (const k of ks) {
        if (!k.startsWith(PREFIX)) continue;
        try { const hit = await (await caches.open(k)).match(key); if (hit) return hit; } catch (_) {}
      }
      return Response.error();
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
