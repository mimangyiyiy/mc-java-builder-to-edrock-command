







(function () {
  
  window.sd = function (id, val) {
    var el = document.getElementById(id);
    if (el) el.disabled = !!val;
  };

  var _app = null, _oreui = null;

  (async function () {
    try {
      var V = await import('vue');
      var createApp = V.createApp || (V.default && V.default.createApp);
      var reactive = V.reactive || (V.default && V.default.reactive);
      var mod = await import('mcui-oreui');
      var iconMod = await import('mcui-oreui/icons/all');
      var iconSet = iconMod.mcAllIconSet || (iconMod.default && iconMod.default) || iconMod;
      var createMcUI = mod.createMcUI || (mod.default && mod.default.createMcUI);
      _oreui = function () { return createMcUI({ icons: { sets: { mc: iconSet } } }); };
      window.__showPop = (mod && mod.usePop) || null;
      _app = createApp;

      var ui = reactive({
        loadPct: 0,
        loadMsg: '准备中...',
        parsePct: 0,
        previewIcon: 'mc-eye',
        btn: { convertBtn: false, goPvBtn: true, previewBtn: true }
      });
      var form = reactive({
        sbName: 'dr',
        speed: '1',
        modeIdx: 1,
        name: 'a',
        hTag: 'h',
        bTag: 'b',
        maxChars: '10000',
        tilted: false,
        sens: (localStorage.getItem('mc_sens') || ''),
        tab: 'log'
      });
       
      var dlg = reactive({ open: false, title: '', text: '', confirmText: '确认', cancelText: '取消', danger: false, showClose: false, stack: false });
       
      var modal = reactive({ open: false, title: '', text: '' });
       
      var restartModal = reactive({ open: false, title: '', text: '' });
      var builtin = reactive({ open: false, text: '', regex: '', msg: '' });
      var busy = reactive({ pct: 0, msg: '处理中…', title: '我的世界建筑转指令导入' });
      var help = reactive({ open: false, tab: 'intro' });
      var helpTabs = [
        { label: '新手上手', value: 'intro' },
        { label: '隐私政策', value: 'privacy' },
        { label: 'Cookie 说明', value: 'cookie' },
        { label: '开源说明', value: 'about' }
      ];
      var privacyAck = false;
      try { privacyAck = localStorage.getItem('mc_privacy_ack') === '1'; } catch (e) {}
      var cookieNotice = reactive({ show: !privacyAck });
      var update = reactive({ open: false, latest: '', logs: [], pct: 0, downloading: false, ready: false, msg: '' });
      window.__ui = { ui: ui, form: form, dlg: dlg, modal: modal, restartModal: restartModal, builtin: builtin, busy: busy, help: help, cookieNotice: cookieNotice, update: update };
      window.__openPrivacy = function (tab) {
        help.tab = tab || 'privacy';
        help.open = true;
      };
      window.__ackPrivacy = function () {
        try { localStorage.setItem('mc_privacy_ack', '1'); } catch (e) {}
        cookieNotice.show = false;
      };
      window.__dlg = dlg;
      window.__modal = modal;
      window.__restartModal = restartModal;
      window.__builtin = builtin;
      window.__busy = busy;
      window.__help = help;
      window.__update = update;

      window.sd = function (id, val) { ui.btn[id] = !!val; };

      var modeOpts = [{ value: 1, label: '双盔甲架' }, { value: 2, label: '单盔架' }];
      var tabs = [
        { label: '日志', value: 'log' },
        { label: '指令', value: 'cmd' },
        { label: '敏感词', value: 'sens' },
        { label: '预览', value: 'pv' }
      ];
      
      
      
      function _call(name) {
        return function () {
          var fn = window[name];
          if (typeof fn === 'function') return fn.apply(null, arguments);
        };
      }
      function makeSetup() {
        return {
          form: form, ui: ui, modeOpts: modeOpts, tabs: tabs,
          dlg: dlg, modal: modal, restartModal: restartModal, builtin: builtin, busy: busy,
          help: help, helpTabs: helpTabs, cookieNotice: cookieNotice, update: update,
          edition: document.documentElement.getAttribute('data-edition') || 'bedrock',
          __setEdition: _call('__setEdition'),
          __openPrivacy: _call('__openPrivacy'),
          __ackPrivacy: _call('__ackPrivacy'),
          sw: _call('sw'),
          tni: _call('tni'),
          onDlgConfirm: function () { if (window.__dlgConfirm) window.__dlgConfirm(); },
          onDlgCancel: function () { if (window.__dlgCancel) window.__dlgCancel(); },
          onRestartNow: function () { if (window.__restartNow) window.__restartNow(); },
          onRestartCancel: function () { if (window.__restartCancel) window.__restartCancel(); },
          __startUpdate: _call('__startUpdate'),
          __restartNow: _call('__restartNow'),
          __updateLater: _call('__updateLater')
        };
      }

      function bridge() {
        var loFill = document.getElementById('loFill');
        if (loFill) {
          var syncLo = function () {
            var m = /([\d.]+)%/.exec(loFill.style.width || '');
            if (m) ui.loadPct = Math.max(ui.loadPct, Math.min(100, +m[1]));
          };
          syncLo();
          new MutationObserver(syncLo).observe(loFill, { attributes: true, attributeFilter: ['style'] });
        }
        var loMsg = document.getElementById('loMsg');
        if (loMsg) {
          var syncMsg = function () { ui.loadMsg = loMsg.textContent || ''; };
          syncMsg();
          new MutationObserver(syncMsg).observe(loMsg, { childList: true, characterData: true, subtree: true });
        }
        var ppBar = document.getElementById('ppBar');
        if (ppBar) {
          var syncPp = function () {
            var m = /([\d.]+)%/.exec(ppBar.style.width || '');
            if (m) ui.parsePct = Math.min(100, +m[1]);
          };
          syncPp();
          new MutationObserver(syncPp).observe(ppBar, { attributes: true, attributeFilter: ['style'] });
        }
      }

      var roots = document.querySelectorAll('.oreui-root');
      for (var i = 0; i < roots.length; i++) {
        try { _app({ setup: makeSetup }).use(_oreui()).mount(roots[i]); }
        catch (e) {
          console.error('[oreui] mount root failed', roots[i], e);
          try {
            var lg = document.getElementById('log');
            if (lg) lg.textContent += '\n[oreui 挂载失败 @' + (roots[i].id || roots[i].className) + '] ' + (e && e.stack ? e.stack : e) + '\n';
          } catch (_) {}
        }
      }
      bridge();

      
      
      try {
        var watchFn = V.watch || (V.default && V.default.watch);
        if (watchFn) watchFn(function () { return form.modeIdx; }, function () { _call('tni')(); });
      } catch (e) { console.error('[oreui] watch modeIdx failed', e); }
      
      try { _call('tni')(); } catch (e) {}

      
      window.__mountOreui = function (el) {
        if (!el || !_app) return;
        try { _app({ setup: makeSetup }).use(_oreui()).mount(el); }
        catch (e) { console.error('[oreui] mount overlay failed', el, e); }
      };

      
      try { if (document.querySelector('.mc-tabs__nav')) document.body.classList.add('oreui-on'); }
      catch (e) {}
      console.log('[oreui] mounted ' + roots.length + ' component root(s); oreui-on=' + document.body.classList.contains('oreui-on'));
    } catch (e) {
      console.error('[oreui] load failed (本地 vendor 缺失?)', e);
      try {
        var lg = document.getElementById('log');
        if (lg) lg.textContent += '\n[oreui 加载失败] ' + (e && e.stack ? e.stack : e) + '\n';
      } catch (_) {}
      window.__mountOreui = function () {};
    }
    window.__oreuiReady = true;
    window.dispatchEvent(new Event('oreui-ready'));
  })();
})();
