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
function postProgress(done, total, msg, kind) {
  if (!self.clients) return;
  const now = Date.now();
  const k = kind || 'PRECACHE';
  const map = postProgress._last || (postProgress._last = {});
  if (done < total && (map[k] || 0) >= done && now - (postProgress._t || 0) < 400) return;
  map[k] = done;
  postProgress._t = now;
  const data = { type: 'PROGRESS', done: done, total: total, msg: msg || '', kind: k };
  if (postProgress._cs && now - (postProgress._ct || 0) < 2000) {
    postProgress._cs.forEach(c => { try { c.postMessage(data); } catch (_) {} });
    return;
  }
  postProgress._ct = now;
  self.clients.matchAll({ includeUncontrolled: true }).then(cs => {
    postProgress._cs = cs;
    cs.forEach(c => { try { c.postMessage(data); } catch (_) {} });
  }).catch(() => {});
}
function yieldMain() {
  if (typeof scheduler !== 'undefined' && scheduler && typeof scheduler.yield === 'function') {
    try { return scheduler.yield(); } catch (e) {}
  }
  return Promise.resolve();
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

async function readManifest() {
  try {
    const r = await fetch(MANIFEST + '?t=' + Date.now(), { cache: 'no-cache' });
    if (!r || !r.ok) return null;
    const j = await r.json();
    if (!j || !j.files || !j.files.length) return null;
    return j;
  } catch (e) { return null; }
}

async function fetchWithTimeout(url, ms, init) {
  const ctrl = new AbortController();
  const timer = setTimeout(function () { ctrl.abort(); }, ms);
  const opts = Object.assign({}, init || {});
  opts.signal = ctrl.signal;
  try {
    return await fetch(url, opts);
  } finally {
    clearTimeout(timer);
  }
}

async function putWithTimeout(cache, key, resp, ms) {
  let timer = null;
  const p = cache.put(key, resp);
  const guard = new Promise(function (_, rej) {
    timer = setTimeout(function () { rej(new Error('put timeout')); }, ms);
  });
  try {
    await Promise.race([p, guard]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function getPrecacheCursor(v) {
  try { const c = await metaCache(); const m = await c.match('precache-cursor'); if (m) { const j = await m.json(); return (j && j.v === v) ? (j.i || 0) : 0; } } catch (e) {}
  return 0;
}
async function setPrecacheCursor(v, i) {
  try { const c = await metaCache(); await c.put('precache-cursor', new Response(JSON.stringify({ v: v, i: i }))); } catch (e) {}
}
async function clearPrecacheCursor(v) {
  try { const c = await metaCache(); await c.put('precache-cursor', new Response(JSON.stringify({ v: v, i: -1 }))); } catch (e) {}
}

let activePrecache = null;
let activePrecacheVer = null;
let donePrecacheVer = null;

async function precacheVersion(v, kind) {
  const tag = kind || 'PRECACHE';
  const man = await readManifest();
  if (!man) {
    postProgress(0, 0, '资源清单获取失败', tag);
    return { ok: false, done: 0, total: 0, failed: 0 };
  }
  const hashes = man.hashes || {};
  const c = await caches.open(PREFIX + v);
  const total = man.files.length;
  const CONC = 16;
  const RETRY = 2;
  const TIMEOUT = 15000;
  let start = await getPrecacheCursor(v);
  if (start < 0) {
    donePrecacheVer = v;
    return { ok: true, done: total, total: total, failed: 0, skipped: true };
  }

  // 一次性读出已缓存键，避免每个文件都做一次 Cache.match
  const existing = new Set();
  try {
    const ks = await c.keys();
    for (let i = 0; i < ks.length; i++) existing.add(ks[i].url);
  } catch (e) {}

  async function fetchOne(u, tries) {
    const abs = new URL(u, self.location.href);
    const key = abs.origin + normPath(abs.pathname);
    if (existing.has(key)) return true;
    const h = hashes[u];
    const url = h ? u + (u.indexOf('?') >= 0 ? '&' : '?') + 'h=' + h : u;
    const big = /\.(wasm|zip|ttf|otf|woff2?|json)$/i.test(u);
    const limit = big ? 60000 : TIMEOUT;
    for (let a = 0; a <= tries; a++) {
      try {
        const r = await fetchWithTimeout(url, limit);
        if (r && r.status === 200) {
          await putWithTimeout(c, key, r.clone(), limit);
          existing.add(key);
          return true;
        }
      } catch (e) {}
    }
    return false;
  }

  let done = start;
  const failedUrls = [];
  let batchNo = 0;
  postProgress(done, total, '准备缓存 ' + total + ' 个文件', tag);
  for (let i = start; i < total; i += CONC) {
    const batch = man.files.slice(i, i + CONC);
    await Promise.allSettled(batch.map(async (u) => {
      if (!(await fetchOne(u, RETRY))) failedUrls.push(u);
      done++;
      postProgress(done, total, '正在缓存 ' + done + ' / ' + total, tag);
    }));
    batchNo++;
    if (batchNo % 10 === 0) await yieldMain();
    if (batchNo % 8 === 0 || i + CONC >= total) {
      await setPrecacheCursor(v, Math.min(i + CONC, total));
    }
  }

  // 失败文件低并发补跑，避免触发边缘限流；进度数字不回退
  for (let round = 0; round < 2 && failedUrls.length; round++) {
    const retryList = failedUrls.splice(0, failedUrls.length);
    const RC = 6;
    for (let i = 0; i < retryList.length; i += RC) {
      const batch = retryList.slice(i, i + RC);
      await Promise.allSettled(batch.map(async (u) => {
        if (!(await fetchOne(u, 2))) failedUrls.push(u);
      }));
      await yieldMain();
    }
  }

  const failed = failedUrls.length;
  try {
    const r = await fetch(MANIFEST + '?t=' + Date.now(), { cache: 'no-cache' });
    if (r && r.status === 200) await c.put(MANIFEST, r.clone());
  } catch (e) {}
  if (failed === 0) {
    await clearPrecacheCursor(v);
    donePrecacheVer = v;
  } else {
    await setPrecacheCursor(v, 0);
  }
  const msg = failed ? ('缓存完成 ' + done + ' / ' + total + '（补跑后 ' + failed + ' 个失败）') : ('缓存完成 ' + done + ' / ' + total);
  postProgress(done, total, msg, tag);
  return { ok: failed === 0, done: done, total: total, failed: failed };
}

async function updateVersion(nv, kind) {
  const tag = kind || 'UPDATE';
  const man = await readManifest();
  if (!man) return precacheVersion(nv, tag);
  const oldVer = await getInstalledVersion();
  const oldCache = oldVer && oldVer !== nv ? await caches.open(PREFIX + oldVer) : null;
  let oldMan = null;
  try { if (oldCache) { const m = await oldCache.match(MANIFEST); if (m) oldMan = await m.json(); } } catch (e) {}
  if (!oldMan) return precacheVersion(nv, tag);

  const oldHashes = oldMan.hashes || {};
  const newHashes = man.hashes || {};
  const total = man.files.length;
  const newCache = await caches.open(PREFIX + nv);
  const changed = [], same = [];
  for (let i = 0; i < man.files.length; i++) {
    const u = man.files[i];
    if (oldHashes[u] && oldHashes[u] === newHashes[u]) same.push(u);
    else changed.push(u);
  }

  // 未变化文件直接从旧缓存复制，零网络请求
  const missing = [];
  if (same.length && oldCache) {
    const CC = 80;
    for (let i = 0; i < same.length; i += CC) {
      const batch = same.slice(i, i + CC);
      await Promise.allSettled(batch.map(async (u) => {
        const abs = new URL(u, self.location.href);
        const key = abs.origin + normPath(abs.pathname);
        try {
          const hit = await oldCache.match(key);
          if (hit) await newCache.put(key, hit);
          else missing.push(u);
        } catch (e) { missing.push(u); }
      }));
      if (i % 400 === 0) await yieldMain();
    }
  }
  const toFetch = changed.concat(missing);
  let done = 0, failed = 0;
  const CH_CONC = 8;
  postProgress(0, toFetch.length, '增量更新：仅下载 ' + toFetch.length + ' 个变更文件', tag);
  for (let i = 0; i < toFetch.length; i += CH_CONC) {
    const batch = toFetch.slice(i, i + CH_CONC);
    await Promise.allSettled(batch.map(async (u) => {
      const abs = new URL(u, self.location.href);
      const key = abs.origin + normPath(abs.pathname);
      const h = newHashes[u];
      const url = h ? u + (u.indexOf('?') >= 0 ? '&' : '?') + 'h=' + h : u;
      const limit = /\.(wasm|zip|ttf|otf|woff2?|json)$/i.test(u) ? 60000 : 15000;
      let ok = false;
      for (let a = 0; a <= 2 && !ok; a++) {
        try {
          const r = await fetchWithTimeout(url, limit);
          if (r && r.status === 200) { await putWithTimeout(newCache, key, r.clone(), limit); ok = true; }
        } catch (e) {}
      }
      if (!ok) failed++;
      done++;
      postProgress(done, toFetch.length, '增量更新 ' + done + ' / ' + toFetch.length, tag);
    }));
  }
  try {
    const r = await fetch(MANIFEST + '?t=' + Date.now(), { cache: 'no-cache' });
    if (r && r.status === 200) await newCache.put(MANIFEST, r.clone());
  } catch (e) {}
  if (failed === 0) { await clearPrecacheCursor(nv); donePrecacheVer = nv; }
  else await setPrecacheCursor(nv, 0);
  const msg = failed ? ('增量更新完成，' + failed + ' 个变更文件失败') : ('增量更新完成，仅下载 ' + toFetch.length + ' 个变更文件');
  postProgress(toFetch.length, toFetch.length, msg, tag);
  return { ok: failed === 0, done: total, total: total, failed: failed, changed: toFetch.length };
}

function runPrecache(ver, kind, runner) {
  if (activePrecache && activePrecacheVer === ver) return activePrecache;
  if (donePrecacheVer === ver) return Promise.resolve({ ok: true, done: totalOfLastPrecache, total: totalOfLastPrecache, failed: 0, skipped: true });
  activePrecacheVer = ver;
  activePrecache = (runner || function () { return precacheVersion(ver, kind); })().then(function (r) {
    if (r && r.total) totalOfLastPrecache = r.total;
    return r;
  }).finally(function () {
    activePrecache = null;
    activePrecacheVer = null;
  });
  return activePrecache;
}
let totalOfLastPrecache = 0;

async function currentCache() {
  const v = await getInstalledVersion();
  return await caches.open(PREFIX + (v || 'live'));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    try {
      const installed = await getInstalledVersion();
      if (!installed) {
        const v = await serverVersion() || 'unknown';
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
  const isNav = req.mode === 'navigate';
  const isDoc = /\.(html|htm)$/i.test(url.pathname);
  e.respondWith((async () => {
    try {
      if (isNav || isDoc) {
        const r = await fetch(req, { cache: 'no-cache' });
        if (!r || r.type === 'error') throw new Error('network error');
        try {
          const c = await currentCache();
          await c.put(cacheKey(url), r.clone());
          if (isNav && url.pathname === '/') {
            await c.put(cacheKey(new URL('/index.html', self.location.origin)), r.clone());
          }
        } catch (_) {}
        return r;
      }
      const c = await currentCache();
      const key = cacheKey(url);
      const hit = await c.match(key);
      if (hit) {
        const fresh = hit.clone();
        fetch(req).then(async (r) => {
          if (r && r.status === 200) { try { await c.put(key, r.clone()); } catch (_) {} }
        }).catch(() => {});
        return fresh;
      }
      const r = await fetch(req);
      if (!r || r.type === 'error') throw new Error('network error');
      if (r.status === 200) { try { await c.put(key, r.clone()); } catch (_) {} }
      return r;
    } catch (err) {
      const hit = await findInCaches(cacheKey(url));
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const home = await findInCaches(new URL('/index.html', self.location.origin).href);
        if (home) return home;
        const root = await findInCaches(new URL('/', self.location.origin).href);
        if (root) return root;
        return new Response(FALLBACK, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
      return new Response('', { status: 204 });
    }
  })());
});

function postMsg(msg) {
  if (self.clients) self.clients.matchAll({ includeUncontrolled: true }).then(cs => cs.forEach(c => { try { c.postMessage(msg); } catch (_) {} }));
}

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'GET_VERSION') {
    getInstalledVersion().then(v => postMsg({ type: 'VERSION', version: v }));
    return;
  }
  if (d.type === 'PRECACHE') {
    const v = d.version || null;
    const task = (async () => {
      const ver = v || await getInstalledVersion() || await serverVersion() || 'unknown';
      const r = await runPrecache(ver, 'PRECACHE');
      postMsg({ type: 'PRECACHE_DONE', version: ver, ok: r.ok, done: r.done, total: r.total, failed: r.failed || 0, skipped: !!r.skipped });
    })().catch(() => {
      postMsg({ type: 'PRECACHE_DONE', ok: false, done: 0, total: 0, failed: 0 });
    });
    if (e.waitUntil) e.waitUntil(task);
    return;
  }
  if (d.type === 'UPDATE') {
    const nv = d.version;
    if (!nv) { postMsg({ type: 'UPDATE_READY' }); return; }
    const task = runPrecache(nv, 'UPDATE', function () { return updateVersion(nv, 'UPDATE'); }).then((r) => {
      postMsg({ type: 'UPDATE_READY', ok: r.ok, done: r.done, total: r.total, failed: r.failed || 0, changed: r.changed || 0 });
    }).catch(() => {
      postMsg({ type: 'UPDATE_READY', error: true });
    });
    if (e.waitUntil) e.waitUntil(task);
    return;
  }
  if (d.type === 'ACTIVATE') {
    const nv = d.version;
    const task = (async () => {
      if (!nv) { postMsg({ type: 'RELOAD' }); return; }
      await setInstalledVersion(nv);
      await clearPrecacheCursor(nv);
      const ks = await caches.keys();
      await Promise.all(ks.map(k => {
        if (k === META) return;
        if (k === PREFIX + nv) return;
        if (k.startsWith(PREFIX)) return caches.delete(k);
      }));
      postMsg({ type: 'RELOAD' });
    })().catch(() => { postMsg({ type: 'RELOAD' }); });
    if (e.waitUntil) e.waitUntil(task);
    return;
  }
});
