(function () {
  var VER_URL = './version.json';

  var updating = false;
  var pendingVersion = null;
  var detected = null;

  var state = {
    open: false, latest: '', logs: [], pct: 0, downloading: false, ready: false, msg: ''
  };

  var uiMode = null;
  var banner = null;
  var storeTries = 0;
  var STORE_MAX_TRIES = 12;

  function store() { return window.__update || null; }

  function syncVue() {
    var s = store();
    if (!s) return;
    for (var k in state) { try { s[k] = state[k]; } catch (e) {} }
  }

  function setState(patch) {
    for (var k in patch) state[k] = patch[k];
    if (uiMode === 'vue') syncVue();
    else if (uiMode === 'native') renderBanner();
  }

  function cmpVer(a, b) {
    function key(s) {
      var p = String(s || '').split('.');
      function n(x) { var v = parseInt(x, 10); return isNaN(v) ? 0 : v; }
      return [n(p[0]), n(p[1]), n(p[2]), n(p[3]), p.slice(4).join('.')];
    }
    var ka = key(a), kb = key(b);
    for (var i = 0; i < Math.max(ka.length, kb.length); i++) {
      var x = ka[i], y = kb[i];
      if (typeof x === 'number' && typeof y === 'number') {
        if (x !== y) return x > y ? 1 : -1;
      } else {
        var xs = String(x === undefined ? '' : x), ys = String(y === undefined ? '' : y);
        if (xs !== ys) return xs > ys ? 1 : -1;
      }
    }
    return 0;
  }

  function reg() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(function (e) { console.warn('SW 注册失败', e); });
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (!e.data) return;
      if (e.data.type === 'RELOAD') {
        try { if (pendingVersion) localStorage.setItem('app_version', pendingVersion); } catch (err) {}
        location.reload(true);
      } else if (e.data.type === 'PROGRESS') {
        var kind = e.data.kind || 'PRECACHE';
        if (updating && kind === 'UPDATE') setProgress(e.data.done, e.data.total, e.data.msg);
        else if (!updating && kind === 'PRECACHE') showCacheBar(e.data.done, e.data.total, e.data.msg);
      } else if (e.data.type === 'PRECACHE_DONE') {
        precacheStarted = false;
        if (e.data.ok) {
          precacheDone = true;
          precacheFails = 0;
          hideCacheBar(true, e.data.done, e.data.total, e.data.failed);
        } else {
          precacheFails++;
          hideCacheBar(false, e.data.done, e.data.total, e.data.failed);
          if (precacheFails <= 3) {
            try { setTimeout(startPrecache, 6000 * precacheFails); } catch (err) {}
          }
        }
      } else if (e.data.type === 'UPDATE_READY') {
        onResourcesReady();
      }
    });
    armPrecache();
  }

  function armPrecache() {
    window.addEventListener('mc-app-ready', function () {
      setTimeout(startPrecache, 300);
    });
    setTimeout(function () {
      if (!precacheDone && !navigator.serviceWorker.controller) startPrecache();
    }, 6000);
    try {
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!precacheDone) { precacheStarted = false; setTimeout(startPrecache, 1500); }
      });
    } catch (e) {}
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && !precacheDone) {
        precacheStarted = false;
        setTimeout(startPrecache, 800);
      }
    });
  }

  function swTarget() {
    if (!navigator.serviceWorker) return null;
    return navigator.serviceWorker.controller || null;
  }

  var precacheStarted = false;
  var precacheDone = false;
  var precacheFails = 0;
  var lastCacheDone = -1;
  function startPrecache() {
    if (precacheDone || precacheStarted) return;
    precacheStarted = true;
    var t = swTarget();
    if (!t) {
      navigator.serviceWorker.ready.then(function (reg) {
        if (reg && reg.active) reg.active.postMessage({ type: 'PRECACHE' });
      }).catch(function () {});
      return;
    }
    t.postMessage({ type: 'PRECACHE' });
  }

  var cacheBarTimer = null;
  function showCacheBar(done, total, msg) {
    var bar = document.getElementById('cacheBar');
    if (!bar) return;
    if (done < lastCacheDone) return;
    lastCacheDone = done;
    var pct = total > 0 ? Math.max(0, Math.min(100, Math.round((done / total) * 100))) : 0;
    var fill = document.getElementById('cacheFill');
    var pctEl = document.getElementById('cachePct');
    var msgEl = document.getElementById('cacheMsg');
    if (fill) fill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (msgEl) msgEl.textContent = msg || ('已缓存 ' + done + ' / ' + total);
    bar.hidden = false;
    if (cacheBarTimer) clearTimeout(cacheBarTimer);
  }

  function hideCacheBar(ok, done, total, failed) {
    var bar = document.getElementById('cacheBar');
    if (!bar) return;
    var pct = total > 0 ? Math.max(0, Math.min(100, Math.round((done / total) * 100))) : 0;
    var fill = document.getElementById('cacheFill');
    var pctEl = document.getElementById('cachePct');
    var msgEl = document.getElementById('cacheMsg');
    if (fill) fill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (msgEl) msgEl.textContent = ok ? '本地缓存完成，可离线使用' : ('缓存完成，' + (failed || 0) + ' 个文件失败');
    if (cacheBarTimer) clearTimeout(cacheBarTimer);
    lastCacheDone = -1;
    cacheBarTimer = setTimeout(function () { bar.hidden = true; }, ok ? 2600 : 6000);
  }

  function queryInstalledVersion(cb) {
    var sc = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!sc) { cb(null); return; }
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; cb(null); } }, 1500);
    function onMsg(e) {
      if (!e.data || e.data.type !== 'VERSION') return;
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { navigator.serviceWorker.removeEventListener('message', onMsg); } catch (_) {}
      cb(e.data.version || null);
    }
    try {
      navigator.serviceWorker.addEventListener('message', onMsg);
      sc.postMessage({ type: 'GET_VERSION' });
    } catch (e) {
      clearTimeout(timer);
      if (!done) { done = true; cb(null); }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reg);
  else reg();

  function setFooterVer(v) {
    var el = document.getElementById('verTag');
    if (!el || !v) return;
    var tag = 'v' + v;
    var dt = (v.split('.')).pop() || '';
    var m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(dt);
    if (m) tag += ' · ' + m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5];
    el.textContent = tag;
    var el2 = document.getElementById('verTag2');
    if (el2) el2.textContent = 'v' + v;
  }

  var checking = false;
  function checkUpdate() {
    if (checking) return;
    checking = true;
    fetch(VER_URL + '?t=' + Date.now(), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.v) return;
        queryInstalledVersion(function (swVer) {
          var cur = swVer || null;
          if (!cur) { try { cur = localStorage.getItem('app_version'); } catch (e) {} }
          if (!cur) { try { localStorage.setItem('app_version', j.v); } catch (e) {} cur = j.v; }
          var cmp = cmpVer(j.v, cur);
          if (cmp < 0) {
            try { localStorage.setItem('app_version', j.v); } catch (e) {}
            setFooterVer(j.v);
            return;
          }
          if (cmp === 0) return;
          setFooterVer(cur);
          detected = j;
          var history = j.history || [];
          if (!history.length && j.changelog && j.changelog.length) {
            history = [{ v: j.v, date: '', changes: j.changelog }];
          }
          var logs = [];
          for (var i = 0; i < history.length; i++) {
            if (cmpVer(history[i].v, cur) > 0) logs.push(history[i]);
          }
          logs.sort(function (a, b) { return cmpVer(b.v, a.v); });
          showUpdate(j.v, logs);
        });
      })
      .catch(function (e) { console.warn('更新检测失败', e); })
      .then(function () { checking = false; });
  }

  var updateWaitTimer = null;
  var updateWaitElapsed = 0;
  function showUpdate(v, logs) {
    if (state.open && pendingVersion === v) return;
    pendingVersion = v;
    setState({ latest: v, logs: logs || [], pct: 0, downloading: false, ready: false, msg: '', open: true });
    function useVue() {
      var s = store();
      if (!s) return false;
      uiMode = 'vue';
      if (updateWaitTimer) { clearInterval(updateWaitTimer); updateWaitTimer = null; }
      if (banner) { banner.parentNode && banner.parentNode.removeChild(banner); banner = null; }
      syncVue();
      return true;
    }
    if (useVue()) return;
    // Vue 弹窗可能尚未挂载，等待就绪后再显示弹窗，避免降级成顶部条
    uiMode = 'waiting';
    updateWaitElapsed = 0;
    window.addEventListener('mc-app-ready', useVue, { once: true });
    updateWaitTimer = setInterval(function () {
      if (useVue()) return;
      updateWaitElapsed += 250;
      if (updateWaitElapsed >= 15000) {
        clearInterval(updateWaitTimer);
        updateWaitTimer = null;
        uiMode = 'native';
        showNativeBanner();
      }
    }, 250);
  }

  function showUpdateDialog(v, logs) { showUpdate(v, logs); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function bannerHTML() {
    var lead = '<div style="font-size:13px;line-height:1.6;color:#e8e8ec">检测到新版本 <b style="color:#fff">v' + esc(state.latest) + '</b>，是否更新？更新期间页面可继续使用。</div>';
    var logsHtml = '';
    if (state.logs && state.logs.length) {
      var parts = [];
      for (var i = 0; i < state.logs.length; i++) {
        var it = state.logs[i];
        var changes = (it.changes || []).map(function (c) { return '<li style="margin:2px 0">' + esc(c) + '</li>'; }).join('');
        parts.push('<div style="margin-top:6px"><div style="font-size:12px;font-weight:700;color:#7ec850">v' + esc(it.v) + (it.date ? ' <span style="color:#9a9aa2;font-weight:400">' + esc(it.date) + '</span>' : '') + '</div><ul style="margin:3px 0 0 16px;padding:0;font-size:12px;color:#c4c4cc">' + changes + '</ul></div>');
      }
      logsHtml = '<div style="margin-top:8px;padding:8px 10px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.12);border-radius:4px;max-height:180px;overflow:auto"><div style="font-size:12px;font-weight:700;color:#fff;margin-bottom:2px">更新日志（跨版本）</div>' + parts.join('') + '</div>';
    }
    var progHtml = '';
    if (state.downloading || state.ready) {
      var pct = state.ready ? 100 : (state.pct || 0);
      progHtml = '<div style="margin-top:10px"><div style="height:14px;background:#1a1a1a;border:2px solid #000;border-radius:2px;box-shadow:inset 0 2px 3px rgba(0,0,0,.8);overflow:hidden"><div style="height:100%;width:' + pct + '%;background:linear-gradient(#5ecb6a,#2f8f3c);box-shadow:inset 0 1px 0 rgba(255,255,255,.35);transition:width .2s"></div></div><div style="font-size:11px;color:#9a9aa2;margin-top:3px">' + esc(state.msg || ('下载进度 ' + pct + '%')) + '</div></div>';
    }
    var btns = '';
    if (state.ready) {
      btns = '<button data-mc-act="restart" style="' + BTN + 'background:linear-gradient(#3a7d44,#2d6135)">立即重启</button>';
    } else {
      btns = '<button data-mc-act="start" ' + (state.downloading ? 'disabled' : '') + ' style="' + BTN + 'background:linear-gradient(#3a7d44,#2d6135)' + (state.downloading ? ';opacity:.6;cursor:default' : '') + '">' + (state.downloading ? '下载中…' : '立即更新') + '</button>';
    }
    btns += '<button data-mc-act="later" style="' + BTN + 'background:linear-gradient(#4a4b52,#35363c)">稍后</button>';
    return '<div style="font-size:15px;font-weight:900;color:#fff;letter-spacing:1px;margin-bottom:6px">发现新版本</div>' + lead + logsHtml + progHtml + '<div style="display:flex;gap:8px;margin-top:10px">' + btns + '</div>';
  }

  var BTN = 'font-family:inherit;font-size:13px;font-weight:700;color:#fff;border:2px solid #000;border-radius:4px;padding:7px 16px;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 3px 0 #000;transition:.1s';

  function renderBanner() {
    if (!banner) return;
    banner.innerHTML = bannerHTML();
    var bs = banner.querySelectorAll('[data-mc-act]');
    for (var i = 0; i < bs.length; i++) {
      (function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-mc-act');
          if (a === 'start') startUpdate();
          else if (a === 'restart') restartNow();
          else if (a === 'later') updateLater();
        };
      })(bs[i]);
    }
  }

  function showNativeBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.id = '__mcUpdateBanner';
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;box-sizing:border-box;padding:12px 16px;max-height:70vh;overflow:auto;background:rgba(28,29,36,.98);border-bottom:3px solid #000;box-shadow:0 4px 18px rgba(0,0,0,.6);font-family:"Microsoft YaHei","Segoe UI",sans-serif';
    banner.innerHTML = bannerHTML();
    var bs = banner.querySelectorAll('[data-mc-act]');
    for (var i = 0; i < bs.length; i++) {
      (function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-mc-act');
          if (a === 'start') startUpdate();
          else if (a === 'restart') restartNow();
          else if (a === 'later') updateLater();
        };
      })(bs[i]);
    }
    (document.body || document.documentElement).appendChild(banner);
  }

  function setProgress(done, total, msg) {
    if (total && total > 0) {
      var pct = Math.max(0, Math.min(100, Math.round((done / total) * 100)));
      setState({ pct: pct, msg: msg || ('正在下载资源 ' + done + ' / ' + total) });
    } else {
      setState({ msg: msg || '正在准备下载…' });
    }
  }

  function onResourcesReady() {
    setState({ pct: 100, downloading: false, ready: true, msg: '下载完成，可以安装更新' });
  }

  function startUpdate() {
    if (!pendingVersion) return;
    updating = true;
    setState({ downloading: true, ready: false, pct: 0, msg: '正在准备下载…' });
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'UPDATE', version: pendingVersion });
    } else {
      onResourcesReady();
    }
  }

  function restartNow() {
    if (banner) { banner.parentNode && banner.parentNode.removeChild(banner); banner = null; }
    if (navigator.serviceWorker && navigator.serviceWorker.controller && pendingVersion) {
      navigator.serviceWorker.controller.postMessage({ type: 'ACTIVATE', version: pendingVersion });
    } else {
      try { if (pendingVersion) localStorage.setItem('app_version', pendingVersion); } catch (err) {}
      location.reload(true);
    }
  }

  function updateLater() {
    updating = false;
    if (updateWaitTimer) { clearInterval(updateWaitTimer); updateWaitTimer = null; }
    if (banner) { banner.parentNode && banner.parentNode.removeChild(banner); banner = null; }
    setState({ open: false });
    var s = store();
    if (s) s.open = false;
  }

  window.__startUpdate = startUpdate;
  window.__restartNow = restartNow;
  window.__updateLater = updateLater;

  checkUpdate();
  window.__checkAppUpdate = checkUpdate;
})();
