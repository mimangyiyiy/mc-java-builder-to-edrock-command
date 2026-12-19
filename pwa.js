(function () {
  var VER_URL = './version.json';

  var updating = false;
  var pendingVersion = null;
  var detected = null;

  function store() { return window.__update || null; }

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
    navigator.serviceWorker.register('./sw.js').catch(function (e) { console.warn('SW 注册失败', e); });
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (!e.data) return;
      if (e.data.type === 'RELOAD') {
        try { if (pendingVersion) localStorage.setItem('app_version', pendingVersion); } catch (err) {}
        location.reload(true);
      } else if (e.data.type === 'PROGRESS' && updating) {
        setProgress(e.data.done, e.data.total, e.data.msg);
      } else if (e.data.type === 'UPDATE_READY') {
        onResourcesReady();
      }
    });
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

  function checkUpdate() {
    fetch(VER_URL + '?t=' + Date.now(), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.v) return;
        var cur = null;
        try { cur = localStorage.getItem('app_version'); } catch (e) {}
        if (cur === null) { try { localStorage.setItem('app_version', j.v); } catch (e) {} cur = j.v; }
        setFooterVer(cur);
        if (cmpVer(j.v, cur) <= 0) return;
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
        showUpdateDialog(j.v, logs);
      })
      .catch(function (e) { console.warn('更新检测失败', e); });
  }

  function showUpdateDialog(v, logs) {
    var s = store();
    if (!s) { setTimeout(function () { showUpdateDialog(v, logs); }, 300); return; }
    pendingVersion = v;
    s.latest = v;
    s.logs = logs || [];
    s.pct = 0;
    s.downloading = false;
    s.ready = false;
    s.msg = '';
    s.open = true;
  }

  function setProgress(done, total, msg) {
    var s = store();
    if (!s) return;
    if (total && total > 0) {
      var pct = Math.max(0, Math.min(100, Math.round((done / total) * 100)));
      s.pct = pct;
      s.msg = msg || ('正在下载资源 ' + done + ' / ' + total);
    } else {
      s.msg = msg || '正在准备下载…';
    }
  }

  function onResourcesReady() {
    var s = store();
    if (!s) return;
    s.pct = 100;
    s.downloading = false;
    s.ready = true;
    s.msg = '下载完成，可以安装更新';
  }

  window.__startUpdate = function () {
    var s = store();
    if (!s || !pendingVersion) return;
    updating = true;
    s.downloading = true;
    s.ready = false;
    s.pct = 0;
    s.msg = '正在准备下载…';
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'UPDATE', version: pendingVersion });
    } else {
      onResourcesReady();
    }
  };

  window.__restartNow = function () {
    var s = store();
    if (s) s.open = false;
    if (navigator.serviceWorker && navigator.serviceWorker.controller && pendingVersion) {
      navigator.serviceWorker.controller.postMessage({ type: 'ACTIVATE', version: pendingVersion });
    } else {
      try { if (pendingVersion) localStorage.setItem('app_version', pendingVersion); } catch (err) {}
      location.reload(true);
    }
  };

  window.__updateLater = function () {
    var s = store();
    if (s) s.open = false;
    updating = false;
  };

  checkUpdate();
  window.__checkAppUpdate = checkUpdate;
})();
