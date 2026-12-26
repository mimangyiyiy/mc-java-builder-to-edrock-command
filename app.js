
var ICO={
  upload:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  eye:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  trash:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
  dl:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  doc:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
  chev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  cam:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>'
};
function pxIco(){
  var es=document.querySelectorAll('[data-i]');
  for(var i=0;i<es.length;i++){
    if(es[i].dataset._i)continue;
    es[i].dataset._i='1';
    var k=es[i].getAttribute('data-i');
    if(ICO[k])es[i].innerHTML=ICO[k];
  }
}
function pxBindUi(){
  function _on(id,ev,fn){var el=document.getElementById(id);if(el)el.addEventListener(ev,fn)}
  _on('convertBtn','click',convert);
  _on('goPvBtn','click',function(){sw('pv')});
  _on('clearBtn','click',ca);
  _on('copyBtn','click',cc);
  _on('saveBtn','click',ss);
  _on('loadBtn','click',ls);
  _on('previewBtn','click',generatePreview);
  _on('localBtn','click',previewLocal);
  _on('viewBuiltinBtn','click',showBuiltinSens);
  _on('builtinClose','click',_closeBuiltin);
  _on('builtinSave','click',_saveBuiltin);
  _on('dlLink','click',function(){
    var a=document.getElementById('dlLink');
    if(a&&a.dataset.href){var x=document.createElement('a');x.href=a.dataset.href;x.download=a.dataset.dl||'commands.txt';document.body.appendChild(x);x.click();x.remove();}
  });
}

 
function makeOreuiBtn(label, variant, onClick){
  var id='ob_'+(makeOreuiBtn._n=(makeOreuiBtn._n||0)+1);
  var s=document.createElement('span');s.className='oreui-root';
  s.innerHTML='<mc-button id="'+id+'" size="extra_small" variant="'+(variant||'normal')+'">'+label+'</mc-button>';
  if(window.__mountOreui)window.__mountOreui(s);
  var host=s.querySelector('mc-button');
  if(host&&onClick)host.addEventListener('click',onClick);
  return s;
}

function lockUI(msg,title){
  var l=document.getElementById('uiLock');
  if(!l){
    l=document.createElement('div');
    l.id='uiLock';
    l.className='busy-overlay';
    l.setAttribute('aria-hidden','true');
    l.innerHTML='<div class="busy-box">'
      +'<div class="busy-title" id="uiLockTitle">我的世界建筑转指令导入</div>'
      +'<div class="busy-sub">正在处理，请稍候…</div>'
      +'<div class="busy-icon oreui-root" data-mc-theme><mc-icon name="mc-cube" :size="40"></mc-icon></div>'
      +'<div class="busy-msg" id="uiLockMsg">处理中…</div>'
      +'<div class="busy-prog oreui-root" data-mc-theme><mc-progress :value="busy.pct" :label="busy.msg" variant="success"></mc-progress></div>'
      +'</div>';
    document.body.appendChild(l);
    if(window.__mountOreui){
      var ik=l.querySelector('.busy-icon');if(ik)window.__mountOreui(ik);
      var pk=l.querySelector('.busy-prog');if(pk)window.__mountOreui(pk);
    }
  }
  var b=window.__busy;
  if(b){b.title=title||'我的世界建筑转指令导入';b.msg=msg||'处理中…';b.pct=0;}
  var ti=document.getElementById('uiLockTitle');
  if(ti&&title)ti.textContent=title;
  var p=document.getElementById('uiLockMsg');
  if(p)p.textContent=msg||'处理中…';
  setLockProgress(0);
  l.classList.add('show');
}
function setLockProgress(pct){
  pct=Math.max(0,Math.min(100,Number(pct)||0));
  var b=window.__busy;if(b)b.pct=pct;
  var f=document.getElementById('uiLockFill');
  if(f)f.style.width=pct+'%';
  var t=document.getElementById('uiLockPct');
  if(t)t.textContent=Math.round(pct)+'%';
}
function setLockMsg(msg){var b=window.__busy;if(b)b.msg=msg||'处理中…';var p=document.getElementById('uiLockMsg');if(p)p.textContent=msg||'处理中…'}
function unlockUI(){var l=document.getElementById('uiLock');if(l)l.classList.remove('show');}
window.setLockProgress=setLockProgress;
window.setLockMsg=setLockMsg;

pxIco();
(function(){var _b=false;function _bind(){if(_b)return;_b=true;pxBindUi();}if(window.__oreuiReady)_bind();else window.addEventListener('oreui-ready',_bind,{once:true});})();


var _DEV_OK=true;
(function(){
  if(_DEV_OK)return;
  var ALLOW={log:1,cmdLog:1,sensArea:1};
  function isEditable(n){return n&&(n.tagName==='INPUT'||n.tagName==='TEXTAREA')}
  function allow(n){
    while(n&&n.nodeType===1){
      if(ALLOW[n.id])return true;
      if(isEditable(n))return true;
      n=n.parentNode;
    }
    return false;
  }
  var _gt=0;
  function guardTip(){
    var now=Date.now();
    if(now-_gt<3500)return;
    _gt=now;
    try{stt('此页面已开启内容保护，禁止复制文字与查看源代码','info')}catch(_){}
  }
  function selAllowed(){
    try{
      var s=window.getSelection();
      if(!s||!s.anchorNode||!s.focusNode)return false;
      return allow(s.anchorNode)&&allow(s.focusNode);
    }catch(_){return false}
  }
  document.addEventListener('selectstart',function(e){if(!allow(e.target))e.preventDefault()});
  document.addEventListener('dragstart',function(e){if(!allow(e.target))e.preventDefault()});
  document.addEventListener('copy',function(e){if(!(selAllowed()||allow(e.target))){e.preventDefault();guardTip()}});
  document.addEventListener('cut',function(e){if(!(selAllowed()||allow(e.target)))e.preventDefault()});
  document.addEventListener('contextmenu',function(e){
    if(allow(e.target))return; 
    e.preventDefault();
    guardTip();
  });
  document.addEventListener('keydown',function(e){
    var ctrl=e.ctrlKey||e.metaKey,shift=e.shiftKey,k=(e.key||'').toLowerCase();
    if(ctrl&&k==='u'){e.preventDefault();guardTip();return} 
    if(ctrl&&k==='s'){e.preventDefault();guardTip();return} 
  });
})();

(function(){
  if(_DEV_OK)return;
  var OK={log:1,cmdLog:1,sensArea:1};
  function allowed(n){
    while(n&&n.nodeType===1){
      if(OK[n.id])return true;
      if(n.tagName==='INPUT'||n.tagName==='TEXTAREA')return true;
      n=n.parentNode;
    }
    return false;
  }
  var fired=false;
  function onBypass(){
    if(fired)return;fired=true;
    try{stt('检测到复制保护已被扩展/脚本解除，页面内容可能被复制','error')}catch(_){}
  }
  
  function probe(e){
    if(fired||allowed(e.target))return;              
    try{var s=window.getSelection();if(!s||String(s).length===0)return}catch(_){}
    if(e.defaultPrevented===false)onBypass();        
  }
  document.addEventListener('copy',probe,false);
  document.addEventListener('cut',probe,false);
  
  function isNative(f){try{return typeof f==='function'&&/\[native code\]/.test(Function.prototype.toString.call(f))}catch(_){return false}}
  function tampered(){
    try{
      if(Event&&Event.prototype&&!isNative(Event.prototype.preventDefault))return true;
      if(Event&&Event.prototype&&!isNative(Event.prototype.stopImmediatePropagation))return true;
      if(typeof EventTarget!=='undefined'&&EventTarget.prototype){
        if(!isNative(EventTarget.prototype.addEventListener))return true;
        if(!isNative(EventTarget.prototype.removeEventListener))return true;
      }
      if(!isNative(document.addEventListener))return true;
    }catch(_){}
    return false;
  }
  var hits=0;                                        
  function tick(){
    if(fired)return;
    if(!tampered()){hits=0;return}
    if(++hits>=2)onBypass();
  }
  setTimeout(tick,1500);                             
  window.addEventListener('load',function(){setTimeout(tick,800)});
  setInterval(tick,5000);
})();


function pxBuildSel(){return;
  var wrap=document.createElement('span');wrap.className='px-sel';
  var box=document.createElement('button');box.type='button';box.className='px-sel-box';
  var menu=document.createElement('div');menu.className='px-sel-menu';
  box.setAttribute('aria-haspopup','listbox');
  box.setAttribute('aria-expanded','false');
  function paint(){var o,opts=menu.children;for(o=0;o<opts.length;o++){opts[o].className=(opts[o].value===sel.value)?'px-sel-opt on':'px-sel-opt'}}
  var _cmT=null;
  function closeMenu(){
    if(!wrap.classList.contains('open')){wrap.classList.remove('closing');return}
    wrap.classList.remove('open');wrap.classList.add('closing');box.setAttribute('aria-expanded','false');
    if(_cmT)clearTimeout(_cmT);_cmT=setTimeout(function(){wrap.classList.remove('closing');_cmT=null},180);
  }
  function openMenu(){
    if(_cmT){clearTimeout(_cmT);_cmT=null}
    wrap.classList.remove('closing');wrap.classList.add('open');box.setAttribute('aria-expanded','true');paint();
  }
  for(var i=0;i<sel.options.length;i++){
    (function(opt){
      var it=document.createElement('button');it.type='button';it.className='px-sel-opt';it.textContent=opt.textContent;it.value=opt.value;
      it.onclick=function(ev){ev.stopPropagation();sel.value=this.value;box.textContent=this.textContent;paint();closeMenu();sel.dispatchEvent(new Event('change',{bubbles:true}));};
      menu.appendChild(it);
    })(sel.options[i]);
  }
  box.textContent=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].textContent:'';
  box.onclick=function(ev){ev.stopPropagation();if(wrap.classList.contains('open'))closeMenu();else openMenu()};
  box.onkeydown=function(ev){if(ev.key==='Escape')closeMenu()};
  document.addEventListener('click',function(ev){if(!wrap.contains(ev.target))closeMenu()});
  wrap.appendChild(box);wrap.appendChild(menu);
  sel.parentNode.insertBefore(wrap,sel);
  sel.style.position='absolute';sel.style.left='-9999px';sel.style.width='1px';sel.style.height='1px';sel.style.opacity='0';sel.style.pointerEvents='none';
}
pxBuildSel();
pxTabIndMove('log');
window.addEventListener('resize',function(){var a=document.querySelector('.tab.active');if(a&&a.id)pxTabIndMove(a.id.replace('Tab',''))});
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){var a=document.querySelector('.tab.active');if(a&&a.id)pxTabIndMove(a.id.replace('Tab',''))})}
var lg=document.getElementById('log'),fi=document.getElementById('fileInput');

function log(m){lg.textContent+=m+'\n';lg.scrollTop=lg.scrollHeight}
function st(t){document.getElementById('status').textContent=t}
function pxTabIndMove(n){try{var t=document.getElementById(n+'Tab'),ind=document.getElementById('pxTabInd'),pe=ind?ind.parentElement:null;if(!t||!ind||!pe)return;var tr=t.getBoundingClientRect(),ir=pe.getBoundingClientRect();if(!tr||!ir)return;ind.style.left=Math.round(tr.left-ir.left)+'px';ind.style.width=Math.round(tr.width)+'px'}catch(_){}}
function pxTabIndMoveSafe(){try{var a=document.querySelector('.tab.active');if(a&&a.id)pxTabIndMove(a.id)}catch(_){}}
function sw(n){document.querySelectorAll('.tab-content').forEach(function(e){e.classList.remove('active')});var c=document.getElementById(n+'Content');if(c)c.classList.add('active');document.querySelectorAll('.tab').forEach(function(e){e.classList.toggle('active',(e.dataset.t||'')===n)});if(window.__ui)window.__ui.form.tab=n}
window.addEventListener('error',function(ev){
  try{
    var m=(ev.message||'Script error');
    if(ev.filename&&ev.filename.indexOf('index.html')>=0)log('[页面错误] '+m+' @ '+ev.filename+':'+(ev.lineno||0));
    else if(ev.filename)log('[页面错误] '+m+' @ '+ev.filename+':'+(ev.lineno||0));
    else log('[页面错误] '+m);
  }catch(_){}
});
window.addEventListener('unhandledrejection',function(ev){
  try{var r=ev.reason;log('[未捕获错误] '+(r&&(r.stack||r.message)||r||'unknown'))}catch(_){}
});
var _ovTimer=null;
function sl(t){var o=document.getElementById('loadingOverlay');if(_ovTimer){clearTimeout(_ovTimer);_ovTimer=null}o.classList.remove('hide');o.classList.add('lo-busy');var m=document.getElementById('loMsg')||document.querySelector('#loadingOverlay .loading-text');if(m)m.textContent=t||'处理中...';o.classList.add('active')}
function hl(){var o=document.getElementById('loadingOverlay');if(_ovTimer)clearTimeout(_ovTimer);o.classList.add('hide');_ovTimer=setTimeout(function(){o.classList.remove('active','hide');_ovTimer=null},600)}
(function(){var c=null;if(!c)return;var hues=[262,190,145,340],i,s,sz;for(i=0;i<22;i++){s=document.createElement('span');sz=(4+Math.random()*10).toFixed(1);s.style.width=sz+'px';s.style.height=sz+'px';s.style.left=(Math.random()*100)+'%';s.style.background='hsla('+hues[Math.floor(Math.random()*hues.length)]+',85%,68%,.9)';s.style.animationDelay=(Math.random()*8).toFixed(2)+'s';s.style.animationDuration=(6+Math.random()*9).toFixed(1)+'s';c.appendChild(s)}})();

var _cvPanel=null;
function startConvertAnim(name){
  if(_cvPanel)endConvertAnim();
  var btn=document.getElementById('convertBtn');
  if(!btn)return;
  var r=btn.getBoundingClientRect();
  var p=document.createElement('div');
  p.id='cvPanel';p.className='cv-panel';
  p.innerHTML='<span class="cv-name"></span><div class="cv-track"><div class="cv-fill" id="cvFill"></div></div><span class="cv-pct">0%</span>';
  p.style.left=r.left+'px';p.style.top=r.top+'px';p.style.width=r.width+'px';p.style.height=r.height+'px';
  document.body.appendChild(p);
  _cvPanel=p;
  btn.style.visibility='hidden';
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    p.style.left='16px';p.style.width=(innerWidth-32)+'px';
    p.style.top=Math.max(12,r.top+r.height/2-26)+'px';p.style.height='52px';
  })});
  setConvertProgress(name||'转换中...',0);
}
function setConvertProgress(name,pct){
  if(!_cvPanel)return;
  var n=_cvPanel.querySelector('.cv-name');if(n)n.textContent=name||'转换中...';
  var f=document.getElementById('cvFill');if(f)f.style.width=pct+'%';
  var t=_cvPanel.querySelector('.cv-pct');if(t)t.textContent=pct+'%';
}
function endConvertAnim(){
  if(!_cvPanel)return;
  var p=_cvPanel;_cvPanel=null;
  var btn=document.getElementById('convertBtn');
  var r=btn?btn.getBoundingClientRect():null;
  p.style.transition='left .45s cubic-bezier(.6,0,.4,1),top .45s cubic-bezier(.6,0,.4,1),width .45s cubic-bezier(.6,0,.4,1),height .45s cubic-bezier(.6,0,.4,1),opacity .3s ease';
  if(r){p.style.left=r.left+'px';p.style.top=r.top+'px';p.style.width=r.width+'px';p.style.height=r.height+'px';p.style.opacity='0'}
  else{p.style.opacity='0';p.style.transform='scale(.6)'}
  setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p);if(btn)btn.style.visibility='visible'},520);
}
function fs(s){if(s<1024)return s+'B';if(s<1048576)return(s/1024).toFixed(1)+'KB';return(s/1048576).toFixed(1)+'MB'}
function sn(n){return n.replace(/[^a-zA-Z0-9.\-_]/g,'_')}
function switchTab(n){sw(n)}
function toggleNameInput(){tni()}
function clearAll(){ca()}
function copyCommands(){cc()}
function saveSensitive(){ss()}
function loadSensitive(){ls()}

function hf(f){
if(!f)return;var x=f.name.split('.').pop().toLowerCase();
if(x!=='schematic'&&x!=='litematic'){log('不支持: '+x);return}
document.getElementById('dropZone').classList.add('has-file');
document.getElementById('fileInfo').style.display='block';
document.getElementById('fileNameDisplay').textContent=f.name;
document.getElementById('fileSizeDisplay').textContent=fs(f.size);
document.getElementById('dropText').textContent='文件已选择，点击更换';
sd('goPvBtn',false);
sd('previewBtn',false);
log('加载: '+f.name);
}
fi.addEventListener('change',function(){if(this.files.length>0)hf(this.files[0])});
document.getElementById('dropZone').addEventListener('click',function(){fi.click()});
document.getElementById('dropZone').addEventListener('dragover',function(e){e.preventDefault();this.classList.add('drag-over')});
document.getElementById('dropZone').addEventListener('dragleave',function(){this.classList.remove('drag-over')});
document.getElementById('dropZone').addEventListener('drop',function(e){e.preventDefault();this.classList.remove('drag-over');if(e.dataTransfer.files.length>0){fi.files=e.dataTransfer.files;hf(e.dataTransfer.files[0])}});

function tni(){
var s=window.__ui.form.modeIdx===2;
document.getElementById('nameLabel').style.display=s?'':'none';
document.getElementById('hTagGroup').style.display=s?'none':'';
document.getElementById('bTagGroup').style.display=s?'none':'';
document.getElementById('tiltGroup').style.display=s?'':'none';
if(!s)window.__ui.form.tilted=false;
}
function ca(){
fi.value='';document.getElementById('dropZone').classList.remove('has-file');
document.getElementById('fileInfo').style.display='none';
document.getElementById('dropText').textContent='点击选择 或 拖拽 .schematic / .litematic';
sd('goPvBtn',true);
sd('previewBtn',true);
document.getElementById('pvStatus').textContent='';

document.getElementById('dlArea').style.display='none';
document.getElementById('cmdLog').textContent='等待转换...';
document.getElementById('cmdCount').textContent='0';
document.getElementById('infoText').textContent='';log('已清空');
}
function cc(){
var t=document.getElementById('cmdLog').textContent;
if(!t||t==='等待转换...')return;
navigator.clipboard.writeText(t).then(function(){stt('已复制','success')}).catch(function(){
var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();stt('已复制','success')});
}
function stt(m,t){
var e=document.getElementById('toast');e.textContent=m;e.className='toast '+(t||'info')+' show';
clearTimeout(window._tt);window._tt=setTimeout(function(){e.classList.remove('show')},3000);
}
function ls(){window.__ui.form.sens=localStorage.getItem('mc_sens')||'';document.getElementById('rmMsg').textContent='已加载'}
function ss(){localStorage.setItem('mc_sens',window.__ui.form.sens||'');document.getElementById('rmMsg').textContent='已保存'}

 
 
var BUILTIN_SENS_DEFAULT=[];
 
var SYNCED_SENS=[];
 
function _syncedLiteral(){return (SYNCED_SENS||[]).filter(function(w){return !/^\/.*\/$/.test(w)&&!w.startsWith('#')})}
function _syncedRegex(){return (SYNCED_SENS||[]).filter(function(w){return /^\/.*\/$/.test(w)||w.startsWith('#')})}
function _getBuiltinSensLiteral(){
   
  var base=BUILTIN_SENS_DEFAULT.concat(_syncedLiteral());
  var add=[],del=[];
  try{add=(localStorage.getItem('mc_builtin_sens_add')||'').split('\n').map(function(x){return x.trim()}).filter(Boolean)}catch(e){}
  try{del=(localStorage.getItem('mc_builtin_sens_del')||'').split('\n').map(function(x){return x.trim()}).filter(Boolean)}catch(e){}
  var delSet=new Set(del);
  var out=base.filter(function(w){return !delSet.has(w)});
  add.forEach(function(w){ if(!delSet.has(w)&&out.indexOf(w)<0) out.push(w); });
  return out;
}
function _getBuiltinSens(){
   
  return _getBuiltinSensLiteral().concat(_syncedRegex());
}
 
function _pushSensToPy(){
  if(!py||!pr)return;
  var b=_getBuiltinSens();
  var u=(window.__ui&&window.__ui.form.sens||'').split('\n').map(function(s){return s.trim()}).filter(Boolean);
  py.runPython('import sensitive_filter; sensitive_filter.set_words('+JSON.stringify(b)+','+JSON.stringify(u)+')');
}
 
function showConfirm(opts){
  return new Promise(function(res){
    var d=window.__dlg;
    if(!d){res(false);return;}
    window.__dlgConfirm=function(){res(true);};
    window.__dlgCancel=function(){res(false);};
    d.title=opts.title||'确认';
    d.text=opts.text||'';
    d.confirmText=opts.confirmText||'确认';
    d.cancelText=opts.cancelText||'取消';
    d.danger=!!opts.danger;
    d.showClose=!!opts.showClose;
    d.stack=!!opts.stack;
    d.open=true;
  });
}
 
function showDoneModal(name){
  var m=window.__modal;
  if(!m)return;
  m.title='转换完成';
  m.text=(name||'文件')+' 转换完成';
  m.open=true;
}
 
function showBuiltinSens(){
  showConfirm({title:'免责声明',text:'本工具内置的敏感词列表仅用于帮助生成的 Minecraft 指令符合网易等平台的内容规范，避免指令因包含敏感内容被屏蔽。请勿将本列表用于任何违法违规用途。',confirmText:'我已了解，查看',cancelText:'取消'}).then(function(ok){
    if(!ok)return;
    var b=window.__builtin;
    if(b){b.text=_getBuiltinSensLiteral().join('\n');b.regex=_syncedRegex().join('\n');b.msg='';b.open=true;}
  });
}
function _closeBuiltin(){var b=window.__builtin;if(b)b.open=false}
function _saveBuiltin(){
  var b=window.__builtin;
  var ta=document.getElementById('builtinArea');
  var raw=(b&&b.text!=null)?b.text:(ta?ta.value:'');
  if(!raw&&ta)raw=ta.value;
  var cur=raw.split('\n').map(function(x){return x.replace(/\r/g,'').trim()}).filter(Boolean);
  var base=BUILTIN_SENS_DEFAULT.concat(_syncedLiteral());    
  var baseSet=new Set(base);
  var del=base.filter(function(w){return cur.indexOf(w)<0});             
  var add=cur.filter(function(w){return !baseSet.has(w)});               
  try{localStorage.setItem('mc_builtin_sens_add',add.join('\n'))}catch(e){}
  try{localStorage.setItem('mc_builtin_sens_del',del.join('\n'))}catch(e){}
  try{_pushSensToPy()}catch(e){log('敏感词注入失败: '+(e.message||e))}
  var b=window.__builtin;if(b)b.msg='已保存，立即生效';
  setTimeout(function(){var bb=window.__builtin;if(bb)bb.msg=''},2500);
}


var py=null,pr=false;

var _loDefs=[
{id:'py',name:'Pyodide 内核',w:70},
{id:'sf',name:'sensitive_filter.py',w:5},
{id:'cv',name:'converter.py',w:10},
{id:'imp',name:'导入模块',w:3},
{id:'ac',name:'app_conv.py',w:4},
{id:'ap',name:'app_patch.py',w:3},
{id:'av',name:'app_pv.py',w:5}
];
function loParticles(){
var box=document.getElementById('splashParticles');if(!box||box.dataset._in)return;box.dataset._in='1';
var cols=['#7bc043','#ffd93b','#8a8a8a','#cf4a3e','#2ba6a6'];
for(var i=0;i<26;i++){
  var s=document.createElement('span');
  var sz=4+(Math.random()*6|0);
  s.style.width=s.style.height=sz+'px';
  s.style.left=(Math.random()*100)+'%';
  s.style.background=cols[i%cols.length];
  s.style.animationDuration=(5+Math.random()*7)+'s';
  s.style.animationDelay=(-Math.random()*8)+'s';
  box.appendChild(s);
}
}
var _loMap={},_loCur=0;
function loBuild(){
var box=document.getElementById('loList');if(!box)return;
box.innerHTML='';
_loDefs.forEach(function(d){
var it=document.createElement('div');it.className='lo-it';
it.innerHTML='<div class="lo-row"><span class="lo-dot"></span><span class="lo-name"></span><span class="lo-pct">0%</span></div><div class="lo-bar"><div class="lo-fill"></div></div>';
it.querySelector('.lo-name').textContent=d.name;
box.appendChild(it);
_loMap[d.id]={dot:it.querySelector('.lo-dot'),pct:it.querySelector('.lo-pct'),fill:it.querySelector('.lo-fill'),v:0};
});
loParticles();
}
function loMsg(t){var m=document.getElementById('loMsg');if(m)m.textContent=t}
function _loTotal(){
var s=0,w=0;
for(var i=0;i<_loDefs.length;i++){var d=_loDefs[i],o=_loMap[d.id];s+=(o?o.v:0)*d.w;w+=d.w;}
var p=Math.round(s/(w||1)*100);
if(p<_loCur)p=_loCur;else _loCur=p;
var f=document.getElementById('loFill');if(f)f.style.width=p+'%';
var n=document.getElementById('loPct');if(n)n.textContent=p;
}
function loPart(id,frac,msg){
var o=_loMap[id];if(!o)return;
frac=Math.min(1,Math.max(0,frac||0));
if(frac<o.v)frac=o.v;else o.v=frac;
var p=Math.round(frac*100);
o.fill.style.width=p+'%';o.pct.textContent=p+'%';
o.dot.className=p>=100?'lo-dot ok':(p>0?'lo-dot act':'lo-dot');
if(msg)loMsg(msg);
_loTotal();
}
function loSet(p,msg){
p=Math.max(0,Math.min(100,Math.round(p)));
if(p<_loCur)p=_loCur;else _loCur=p;
var f=document.getElementById('loFill');if(f)f.style.width=p+'%';
var n=document.getElementById('loPct');if(n)n.textContent=p;
if(msg)loMsg(msg);
}

var _pyPre,_pyTotal=0,_pyf={};
function _pyPreSize(){
if(_pyPre)return;_pyPre=1;
['pyodide.asm.wasm','pyodide.asm.js','pyodide-lock.json','python_stdlib.zip'].forEach(function(n){
fetch('./pyodide/v0.25.1/'+n,{method:'HEAD'}).then(function(r){
if(r.ok){var c=+r.headers.get('content-length')||0;if(c>0)_pyTotal+=c;}}).catch(function(){});
});
}
function _mkProg(id,label){return function(f){loPart(id,f,label+' '+Math.round(Math.min(1,Math.max(0,f))*100)+'%')}}
async function init(){
var _loO=document.getElementById('loadingOverlay');if(_loO){_loO.classList.remove('hide','lo-busy');_loO.classList.add('active')}loBuild();var _loT0=Date.now();loSet(0,'正在准备内核...');
log('Pyodide 加载中...');
try{
_pyPreSize();
py=await loadPyodide({indexURL:'./pyodide/v0.25.1/',progressCallback:function(e){
var fn=e.filename||'',l=e.bytesLoaded||0,t=e.bytesTotal||0,o=_pyf[fn]||[0,0];
_pyf[fn]=[Math.max(o[0],l),Math.max(o[1],t)];
var a=0,b=0;for(var k in _pyf){a+=_pyf[k][0];b+=Math.max(_pyf[k][1],_pyf[k][0]);}
var base=Math.max(b,_pyTotal);
loPart('py',base>0?Math.min(1,a/base):0,'正在下载内核 '+fn+' · '+(a/1048576).toFixed(1)+' / '+(base/1048576).toFixed(1)+' MB');
}});
log('Pyodide '+py.version+' 加载完成');loPart('py',1,'内核就绪，正在加载模块...');



async function _loadPyFile(path,onFrac){var r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw new Error('加载 '+path+' 失败 HTTP '+r.status);var len=+(r.headers.get('content-length')||0);if(!r.body||!len){if(onFrac)onFrac(1);return await r.text()}var rd=r.body.getReader(),got=0,cs=[],dc=new TextDecoder();for(;;){var d=await rd.read();if(d.done)break;got+=d.value.length;cs.push(d.value);if(onFrac)onFrac(Math.min(1,got/len))}var s='';for(var i=0;i<cs.length;i++)s+=dc.decode(cs[i],{stream:true});s+=dc.decode();if(onFrac)onFrac(1);return s}
py.FS.writeFile('sensitive_filter.py', await _loadPyFile('py/sensitive_filter.py?v=20260909b',_mkProg('sf','加载 sensitive_filter.py')));
py.FS.writeFile('converter.py', await _loadPyFile('py/converter.py?v=20260909a',_mkProg('cv','加载 converter.py')));
 
try{var _sv=await _loadPyFile('py/sens_synced.txt?v=20260909b',_mkProg('sv','加载网易同步敏感词'));SYNCED_SENS=_sv.split('\n').map(function(x){return x.replace(/\r/g,'').trim()}).filter(function(x){return x&&!x.startsWith('#')});log('网易同步敏感词: '+SYNCED_SENS.length+' 条')}catch(e){SYNCED_SENS=[];log('网易同步敏感词加载失败: '+(e.message||e))}
loPart('imp',0.3,'正在导入模块...');
py.runPython('import sys; sys.path.insert(0, "/home/pyodide"); import sensitive_filter; from sensitive_filter import SensitiveFilter');
py.runPython('from converter import parse_building, compress_blocks, generate_commands_typed, _pv_yield, _get_block_preview_data, _texture_name, _z01, _z23');
loPart('imp',1,'模块导入完成');
log('Python 模块已加载');


py.runPython(await _loadPyFile('./py/app_conv.py?v=20260910c',_mkProg('ac','加载 app_conv.py')));

py.runPython(await _loadPyFile('./py/app_patch.py?v=20260910c',_mkProg('ap','加载 app_patch.py')));

py.runPython(await _loadPyFile('./py/app_pv.py?v=20260910c',_mkProg('av','加载 app_pv.py')));

pr=true;log('Python 内核已就绪');
for(var _li=0;_li<_loDefs.length;_li++)loPart(_loDefs[_li].id,1);
loSet(100,'就绪');var _loEl=Date.now()-_loT0;setTimeout(hl,_loEl<1600?(1600-_loEl):1500);st('✓ 就绪');
try{window.dispatchEvent(new CustomEvent('mc-app-ready'));}catch(e){}
}catch(e){
log('Pyodide 初始化失败: '+(e.message||e));
if(e.stack)log(e.stack);
st('加载失败');hl();
}
}
init();


(function(){
var el=document.getElementById('visitCount'),badge=document.getElementById('visitBadge');if(!el)return;
function show(n){
if(!(typeof n==='number'&&n>=0)){if(badge)badge.style.display='none';return}
el.textContent=n.toLocaleString('en-US');
if(badge)badge.style.display='';
}
fetch('/api/visit',{method:'POST',cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(d){
show(d.count);
}).catch(function(){ show(-1); });
})();

function pyYield(){return new Promise(function(r){requestAnimationFrame(function(){r()})})}

async function convert(){
if(!pr){log('Python 内核尚未就绪，请稍候...');return}
try{_pushSensToPy()}catch(e){log('敏感词注入失败: '+(e.message||e))}
var f=fi.files[0];
if(!f){log('请先选择 .schematic 或 .litematic 文件');showToast('请先选择文件','error');return}
startConvertAnim(f.name);
log('文件: '+f.name+' ('+(f.size/1024).toFixed(1)+' KB)');st('上传中...');
document.getElementById('ppBar').style.width='10%';

document.getElementById('ppBar').style.transition='width .15s ease';
try{
    var nm=sn(f.name);
    py.FS.writeFile('/tmp/'+nm,new Uint8Array(await f.arrayBuffer()));
    setConvertProgress(f.name,30);
    document.getElementById('ppBar').style.width='30%';st('解析中...');
    var F=window.__ui.form;
    var sb=F.sbName||'dr';
    var sp=parseInt(F.speed)||1;
    var md=F.modeIdx===2?'single':'dual';
    var an=F.name||'a';
    var ht=F.hTag||'h';
    var bt=F.bTag||'b';
    var mc=parseInt(F.maxChars)||10000;
    var tl=F.tilted?'true':'false';
    setConvertProgress(f.name,60);
    document.getElementById('ppBar').style.width='60%';st('生成指令...');
    
    sw('log');
    
    st('解析中...');document.getElementById('ppBar').style.width='35%';
    await pyYield();
    var p0=JSON.parse(py.globals.get('cv_parse')(nm));
    if(!p0.blocks){
      log('错误: 未找到方块');showToast('未找到方块','error');
      st('转换失败');document.getElementById('ppBar').style.width='0%';sw('log');endConvertAnim();return
    }
    await pyYield();
    var pc=JSON.parse(await py.runPythonAsync("r=await cv_prepare()\nr"));
    var bn=1,done=0;
    while(done<pc.layers){
      var t0=performance.now();
      var rc=JSON.parse(py.globals.get('cv_chunk')(bn));
      done=rc.done;
      var pct=35+Math.round(done/Math.max(1,rc.total)*50);
      document.getElementById('ppBar').style.width=pct+'%';
      setConvertProgress(f.name,pct);
      st('压缩中 '+done+'/'+rc.total+' 层');
      var el=performance.now()-t0;
      if(el<40)bn=Math.min(64,bn*2);
      else if(el>90)bn=Math.max(1,Math.floor(bn/2));
      await pyYield();
    }
    st('生成指令...');
    await pyYield();
    py.globals.set('_cvA',[nm,md,sb,sp,ht,bt,mc,tl,an]);
    var r=JSON.parse(await py.runPythonAsync("r=await cv_commands(*_cvA)\nr"));
setConvertProgress(f.name,90);
document.getElementById('ppBar').style.width='90%';
if(r.error){
log('错误: '+r.error);if(r.trace)log(r.trace);showToast('转换失败: '+r.error,'error');
st('转换失败');document.getElementById('ppBar').style.width='0%';sw('log');endConvertAnim();return
}
if(r.log)log(r.log);
document.getElementById('cmdLog').textContent=r.commands;
document.getElementById('cmdCount').textContent=r.total_cmds;
setConvertProgress(f.name,100);
document.getElementById('ppBar').style.width='100%';
var a=document.getElementById('dlLink');
a.dataset.href=URL.createObjectURL(new Blob([r.commands],{type:'text/plain;charset=utf-8'}));
a.dataset.dl=f.name.replace(/\.[^.]+$/,'')+'_commands.txt';
document.getElementById('dlArea').style.display='block';
log('指令数: '+r.total_cmds+' 条');
sw('cmd');st('完成! '+r.total_cmds+' 条指令');
document.getElementById('infoText').textContent='方块:'+r.blocks+' 压缩:'+r.compressed;
showDoneModal(f.name);
}catch(e){log('出错: '+(e.message||e));if(e.stack)log(e.stack);showToast('转换出错','error');st('失败');sw('log')}
endConvertAnim();
}







function cullInteriorBlocks(bd){
var full={};

bd.forEach(function(b){
if(b.sx===1&&b.sy===1&&b.sz===1&&b.gx!==void 0)full[b.gx+','+b.gy+','+b.gz]=true;
});

return bd.filter(function(b){
if(b.sx!==1||b.sy!==1||b.sz!==1)return true; 
var gx=b.gx,gy=b.gy,gz=b.gz;
if(!full[(gx-1)+','+gy+','+gz])return true;
if(!full[(gx+1)+','+gy+','+gz])return true;
if(!full[gx+','+(gy-1)+','+gz])return true;
if(!full[gx+','+(gy+1)+','+gz])return true;
if(!full[gx+','+gy+','+(gz-1)])return true;
if(!full[gx+','+gy+','+(gz+1)])return true;
return false;
});
}


var _pt=null;
function showToast(msg,type){
   
  if(window.__showPop){
    try{
      var sc = type==='error'?'error':(type==='success'?'success':(type==='warn'?'process':(type==='info'?'vip':'debug_text')));
      window.__showPop(msg,2600,sc);
      return;
    }catch(e){}
  }
  var t=document.getElementById('pvToast');
  if(!t){
    t=document.createElement('div');
    t.id='pvToast';
    t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:8px 20px;border-radius:6px;font-size:13px;z-index:99999;transition:opacity .3s;pointer-events:none';
    document.body.appendChild(t);
  }
  t.textContent=msg;
  t.style.background=type==='error'?'rgba(220,50,50,.92)':type==='success'?'rgba(76,175,80,.9)':type==='warn'?'rgba(224,150,30,.95)':'rgba(255,255,255,.15)';
  t.style.color='#fff';
  t.style.opacity='1';
  if(_pt)clearTimeout(_pt);
  _pt=setTimeout(function(){t.style.opacity='0'},2500);
}


async function pvBuildData(f,onProgress){
  py.FS.writeFile('/tmp/'+f.name,new Uint8Array(await f.arrayBuffer()));
  await pyYield();
  var p0=JSON.parse(py.globals.get('pv_parse')(f.name));
  if(!p0.blocks)throw new Error('未找到方块');
  var items=[],done=0,bn=1500;
  while(done<p0.blocks){
    var t0=performance.now();
    var c=JSON.parse(py.globals.get('pv_chunk')(bn));
    var cl=c.items||[];
    for(var i=0;i<cl.length;i++)items.push(cl[i]);
    done=c.done;
    if(onProgress)onProgress(done,c.total);
    var el=performance.now()-t0;
    if(el<40)bn=Math.min(20000,bn*2);
    else if(el>90)bn=Math.max(200,Math.floor(bn/2));
    await pyYield();
  }
  var fin=JSON.parse(py.globals.get('pv_finish')());
  var bids=fin.bids||[];
  for(var k=0;k<items.length&&k<fin.vfs.length;k++){items[k].vf=fin.vfs[k];items[k].bid=(k<bids.length)?bids[k]:''}
  return {block_data:items,width:fin.width,height:fin.height,length:fin.length,blocks:fin.blocks,log:fin.log};
}

function pvTagSet(on){
  window._pvTagOn=!!on;
  var g=window.__pvTileGroup;
  if(g)g.visible=(window._pvTagOn===true)&&(window._pvTiles&&window._pvTiles.length>0);
  var cbb=document.getElementById('pvTagCb2');
  if(cbb)cbb.checked=window._pvTagOn;
  if(window._pvTagOn){
    try{sessionStorage.setItem('pvGearIntro','1')}catch(e){}
    
    var _n=(window._pvTiles&&window._pvTiles.length)?window._pvTiles.length:0;
    if(_n>160){
      try{
        if(!sessionStorage.getItem('pvTagHeavyWarn')){
          sessionStorage.setItem('pvTagHeavyWarn','1');
          showToast('该结构含 '+_n+' 条方块属性标注，已全部生成。密集标注转动查看时可能卡顿，可在右下角设置关闭','warn');
        }
      }catch(e2){}
    }
  }
  pvTagStats();
}
function pvTagStats(){
  try{
    var el=document.getElementById('pvTagInfo');
    if(!el)return;
    var all=(window._pvTiles&&window._pvTiles.length)?window._pvTiles.length:0;
    if(window._pvTagOn===true&&all>=120){
      el.style.display='block';
      el.innerHTML='本结构共 <b>'+all+'</b> 条标注，文字使用内置像素字体印在方块表面；只有从当前视角看没有被任何方块遮挡的标注才会显示，移动/转动相机时自动更新。';
    }else{
      el.style.display='none';
    }
  }catch(e){}
}
function pvGearIntro(){
  try{
    if(window._pvTagOn===true)return;
    try{if(sessionStorage.getItem('pvGearIntro'))return}catch(e){}
    try{sessionStorage.setItem('pvGearIntro','1')}catch(e){}
    var g=document.getElementById('pvCtrlPanel');
    if(!g)return;
    if(!document.getElementById('pvGearPulse')){
      var st=document.createElement('style');st.id='pvGearPulse';
      st.textContent='@keyframes pvGearPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,190,60,0);border-color:rgba(255,190,60,0)}40%{box-shadow:0 0 0 12px rgba(255,190,60,0)}60%{box-shadow:0 0 0 14px rgba(255,190,60,.55);border-color:#ffb23e}85%{box-shadow:0 0 0 4px rgba(255,190,60,.55);border-color:#ffb23e}}';
      document.head.appendChild(st);
    }
    g.style.animation='pvGearPulse 1.1s ease-in-out 3';
    setTimeout(function(){g.style.animation=''},3700);
  }catch(e){}
}
async function previewLocal(){
if(!fi.files[0]){log('请先选择文件');return}
if(!pr){log('Python 内核尚未就绪，请稍候...');return}
var f=fi.files[0];
lockUI('准备中…','生成 3D 预览');
showToast('生成 3D 预览...','info');
try{
var _pp=document.getElementById('ppBar');
if(_pp)_pp.style.width='0%';
var r=await pvBuildData(f,function(d,t){
    var pct=t?Math.min(88,Math.round(d/t*88)):0;
    setLockMsg('生成预览数据 '+d+'/'+t);
    setLockProgress(pct);
    st('生成预览数据 '+d+'/'+t+'（'+pct+'%）');
    if(_pp)_pp.style.width=pct+'%';
});
    log('方块数据: '+r.blocks+' 个');
    setLockMsg('准备纹理数据…');setLockProgress(90);
    var tiles=[];
    try{var tm=JSON.parse(py.globals.get('pv_tiles')(f.name));tiles=tm.tiles||[];if(tm.log)log(tm.log)}catch(e){tiles=[]}
    window._pvTiles=tiles||[];
    setLockMsg('加载渲染内核…');setLockProgress(94);
    var kernel=await loadDeepslate();
    setLockMsg('渲染场景中…');setLockProgress(98);
    _pvHtml=null;_pvName=safeName(f.name);
    await showOverlay3D(r.block_data,r.width,r.height,r.length,f.name,kernel);
    setLockProgress(100);
    if(_pp)_pp.style.width='100%';
    log('本地预览已加载');
showToast('3D 预览已加载','success');
}catch(e){log('预览失败: '+(e.message||e));if(e&&e.stack)log(e.stack);showToast('预览失败：'+((e&&e.message)||e),'error')}
finally{unlockUI()}
}


var _pvTimer=null;
var _KERNEL_SRC=null,_CORE_SRC=null,_MC_GZ=null,_DS_PROMISE=null;
var _pvHtml=null,_pvName='building';
function bufToB64(buf){
  var bytes=new Uint8Array(buf),chunks=[],sz=0x8000;
  for(var i=0;i<bytes.length;i+=sz)chunks.push(String.fromCharCode.apply(null,bytes.subarray(i,i+sz)));
  return btoa(chunks.join(''));
}
function b64ToU8(b64){
  var bin=atob(b64),out=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);
  return out;
}
async function fetchText(url){
  var r=await fetch(url,{cache:'no-cache'});
  if(!r.ok)throw new Error('HTTP '+r.status+' '+url);
  return await r.text();
}
async function getCoreSrc(){if(_CORE_SRC)return _CORE_SRC;_CORE_SRC=await fetchText('lib/deepslate-core.js');return _CORE_SRC}
async function getKernelSrc(){if(_KERNEL_SRC)return _KERNEL_SRC;_KERNEL_SRC=await fetchText('deepslate-kernel.js');return _KERNEL_SRC}
var _ENGINE_SRC=null;
async function getEngineSrc(){if(_ENGINE_SRC)return _ENGINE_SRC;_ENGINE_SRC=await fetchText('pv-engine.js');return _ENGINE_SRC}
var _THREE_SRC=null;
async function getThreeSrc(){
  if(_THREE_SRC)return _THREE_SRC;
  var s=await fetchText('lib/three.module.js');
  s=s.replace(/^export\s*\{/m,'window.THREE = {').replace(/<\/script/gi,'<\\/script');
  _THREE_SRC=s;
  return _THREE_SRC;
}

function loadDeepslate(){
  if(_DS_PROMISE)return _DS_PROMISE;
  _DS_PROMISE=(async function(){
    if(!window.Deepslate){(0,eval)(await getCoreSrc())}
    if(!window.PK){(0,eval)(await getKernelSrc())}
    var models=await (await fetch('mcdata/model.min.json',{cache:'no-cache'})).json();
    var blockdefs=await (await fetch('mcdata/blockdef.min.json',{cache:'no-cache'})).json();
    window._KERNEL=window.PK.createKernel(models,blockdefs);
    return window._KERNEL;
  })();
  return _DS_PROMISE;
}

async function getMcdataGz(){
  if(_MC_GZ)return _MC_GZ;
  var models=await (await fetch('mcdata/model.min.json',{cache:'no-cache'})).json();
  var blockdefs=await (await fetch('mcdata/blockdef.min.json',{cache:'no-cache'})).json();
  var enc=new TextEncoder();
  var cs=new CompressionStream('gzip');
  var payload=enc.encode(JSON.stringify({models:models,blockdefs:blockdefs}));
  var stream=new Blob([payload]).stream().pipeThrough(cs);
  var buf=await new Response(stream).arrayBuffer();
  _MC_GZ=bufToB64(buf);
  return _MC_GZ;
}


async function getTexB64Map(bd){
  var kernel=window._KERNEL||null,PK=window.PK;
  if(!kernel||!PK)return {};
  var uniqueBid={};
  bd.forEach(function(b){uniqueBid[b.bid]=true});
  var used={};
  Object.keys(uniqueBid).forEach(function(bid){
    var geos=null;
    try{geos=kernel.buildBlock({x:0,y:0,z:0,bid:bid})}catch(e){geos=null}
    if(!geos)return;
    geos.forEach(function(g){used[PK.texFileName(g.tex)]=true});
  });
  var names=Object.keys(used),map={};
  await Promise.all(names.map(function(n){
    return fetch('./block/'+n+'.png').then(function(r){
      if(!r.ok)return null;
      return r.arrayBuffer();
    }).then(function(buf){
      if(buf)map[n]='data:image/png;base64,'+bufToB64(buf);
    }).catch(function(){});
  }));
  return map;
}
var _FONT_ZH=null,_FONT_LT=null;
async function getFontB64(){
  if(_FONT_ZH!==null)return _FONT_ZH;
  try{var r=await fetch('./lib/pixel-12-zh_hans.woff2',{cache:'no-cache'});var b=await r.arrayBuffer();_FONT_ZH=bufToB64(b)}catch(e){_FONT_ZH=''}
  return _FONT_ZH;
}
async function getFontB64Lt(){
  if(_FONT_LT!==null)return _FONT_LT;
  try{var r=await fetch('./lib/pixel-12-latin.woff2',{cache:'no-cache'});var b=await r.arrayBuffer();_FONT_LT=bufToB64(b)}catch(e){_FONT_LT=''}
  return _FONT_LT;
}
async function genPreviewHtml(bd,W,H,L,fn,expireAt){
  var safe=(fn||'building').replace(/[<>&"]/g,'_');
  var ttl=typeof expireAt==='number'&&expireAt>Date.now()?expireAt:0;
  var rows=[];
  bd.forEach(function(b){
    rows.push('{x:'+b.x+',y:'+b.y+',z:'+b.z+',vf:'+JSON.stringify(b.vf||[1,1,1,1,1,1])+',bid:'+JSON.stringify(b.bid||'')+
      ',sx:'+(b.sx!==void 0?b.sx:'null')+',sy:'+(b.sy!==void 0?b.sy:'null')+',sz:'+(b.sz!==void 0?b.sz:'null')+
      ',gx:'+(b.gx!==void 0?b.gx:'null')+',gy:'+(b.gy!==void 0?b.gy:'null')+',gz:'+(b.gz!==void 0?b.gz:'null')+'}');
  });
  var data='['+rows.join(',')+']';
  if(!window._KERNEL||!window.PK)await loadDeepslate(); 
  var core=await getCoreSrc();
  var kern=await getKernelSrc();
  var mcz=await getMcdataGz();
  
  var fontZh=await getFontB64(),fontLt=await getFontB64Lt();
  var texB64=await getTexB64Map(bd);
  var eng=await getEngineSrc();
  var threeSrc=await getThreeSrc();
  var tiles=(window._pvTiles&&window._pvTiles.length)?window._pvTiles:[];
  var ks=JSON.stringify(core+'\n'+kern);
  var dname=safe.replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g,'_').slice(0,60)||'preview';
  return `<!DOCTYPE html><html lang="zh"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${safe} — MC建筑 3D预览</title>
<style>html,body{margin:0;height:100%;overflow:hidden;font-family:'Segoe UI','Microsoft YaHei',sans-serif}body{background:linear-gradient(160deg,#10102e,#1a1a3e 50%,#0c2340)}body::before,body::after{content:'';position:fixed;border-radius:50%;filter:blur(100px);pointer-events:none;z-index:0}body::before{width:520px;height:520px;left:-160px;top:-140px;background:radial-gradient(circle,rgba(124,77,255,.22),transparent 65%);animation:blobA 18s ease-in-out infinite alternate}body::after{width:460px;height:460px;right:-140px;bottom:-100px;background:radial-gradient(circle,rgba(0,229,160,.14),transparent 65%);animation:blobB 22s ease-in-out infinite alternate}@keyframes blobA{to{transform:translate(60px,50px) scale(1.15)}}@keyframes blobB{to{transform:translate(-50px,-60px) scale(1.1)}}#bar{position:fixed;top:0;left:0;right:0;height:44px;background:rgba(28,32,62,.4);border-bottom:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);display:flex;align-items:center;padding:0 16px;color:#ccc;font-size:13px;z-index:10;gap:12px}#bar b{color:#fff;max-width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;flex:none}#bar .hint{color:#9aa0bd;font-size:12px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bar .cd{color:#ffd43b;font-variant-numeric:tabular-nums;flex:none}#dlbar{position:fixed;top:56px;right:26px;z-index:11;padding:5px 14px;border:none;border-radius:8px;background:linear-gradient(135deg,#7c4dff,#5e35e0);color:#fff;font-size:12px;cursor:pointer;box-shadow:0 4px 14px rgba(124,77,255,.4)}#dlbar:hover{opacity:.85}#wrap{position:fixed;top:56px;left:14px;right:14px;bottom:14px;border-radius:16px;padding:10px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.16);box-shadow:0 12px 44px rgba(0,0,0,.5);z-index:1;overflow:hidden}#c{width:100%;height:100%;display:block;border-radius:10px;background:#0e0e26;touch-action:none}#pvErrOverlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:98;display:none}#errBox{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(420px,86vw);background:#313233;color:#fff;border:2px solid #1E1E1F;z-index:99;display:none;font-family:'NotoSans Bold','Segoe UI','Microsoft YaHei',sans-serif;text-align:center;overflow:hidden}.pv-err-title{background:#48494A;box-shadow:inset 2px 2px rgba(255,255,255,.2),inset -2px -2px rgba(255,255,255,.1);font-size:18px;height:40px;display:flex;align-items:center;justify-content:center;color:#fff;letter-spacing:1px}.pv-err-body{padding:18px 22px;font-size:14px;line-height:1.7;color:#c4c4cc;word-break:break-word}.pv-err-actions{background:#48494A;border-top:2px solid #5a5b5c;border-bottom:2px solid #333334;display:flex;justify-content:center;padding:10px 0}.pv-btn{font-family:'NotoSans Bold',sans-serif;font-size:16px;height:40px;min-width:140px;border:2px solid #1E1E1F;color:#fff;cursor:pointer;padding-bottom:6px;background:#C33636;box-shadow:inset 0 -4px #AD1D1D,inset 3px 3px rgba(255,255,255,.2),inset -3px -7px rgba(255,255,255,.1)}.pv-btn:hover{background:#C02D2D}.pv-btn:active{background:#AD1D1D;box-shadow:inset 3px 3px rgba(255,255,255,.5),inset -3px -3px rgba(255,255,255,.4);height:36px;margin-top:4px;padding-bottom:2px}#pvToast{position:fixed;bottom:40px;left:50%;transform:translateX(-50%) translateY(20px);max-width:min(90%,500px);background:#1F1F1F;color:#fff;padding:10px 20px;font-size:14px;font-family:'NotoSans Bold',sans-serif;text-align:center;z-index:99999;opacity:0;transition:opacity .3s ease,transform .3s ease;pointer-events:none}#pvToast.show{opacity:1;transform:translateX(-50%) translateY(0)}#pvToast.error{color:#F46D6D}#pvToast.success{color:#6CC349}#pvToast.process{color:#FFE866}.ft{position:fixed;bottom:16px;left:20px;text-align:left;font-size:11px;color:rgba(255,255,255,.4);z-index:2;pointer-events:none}.ft a{color:#b197fc;text-decoration:none;pointer-events:auto}.ft a:hover{text-decoration:underline}</style>
</head><body>
<div id="bar"><b>${safe} — MC建筑 3D预览</b><span class="hint" id="hint">左键拖转 · 滚轮前进/后退 · WASD 移动 · Space 上升 / Shift 下降 · 右下角 ⚙ 设置</span><span class="cd" id="cd"></span></div>
<button id="dlbar" onclick="downloadHtml()">下载预览 HTML</button>
<div id="wrap"><canvas id="c"></canvas></div>
<div id="pvErrOverlay"></div><div id="errBox" role="alertdialog"><div class="pv-err-title">预览加载失败</div><div class="pv-err-body" id="errDesc"></div><div class="pv-err-actions"><button class="pv-btn" onclick="(function(){var e=document.getElementById('errBox'),o=document.getElementById('pvErrOverlay');if(e)e.style.display='none';if(o)o.style.display='none'})()">知道了</button></div></div>
<div class="ft">NBT标注/文字贴方块引擎与本地一致，纹理与渲染库 three.js 均已内联，可完全离线查看。内核基于 <a href="https://github.com/PrismarineJS/deepslate" target="_blank" rel="noopener">DeepSlate</a> 转换</div>
<script>${threeSrc}</script>
<script>
var __K=${ks};
if(__K){try{(0,eval)(__K)}catch(e){console.warn('kernel eval err',e)}}
var __ENG=${JSON.stringify(eng)};
if(__ENG){try{(0,eval)(__ENG)}catch(e){console.warn('engine eval err',e)}}
var __MCGZ=${JSON.stringify(mcz)};
var __TEX=${JSON.stringify(texB64)};
var __FONT_B64=${JSON.stringify(fontZh)};
var __FONT_B64_2=${JSON.stringify(fontLt)};
var __EXPIRE=${ttl};
var _pvAnim=0,_pvResize=null;window._pvCleanupKeys=null;window._pvTiles=null;window._pvTagOn=false;
function log(m){try{console.log('[pv] '+(m||''))}catch(e){}}
function showToast(m,t){try{var e=document.getElementById('pvToast');if(!e){e=document.createElement('div');e.id='pvToast';document.body.appendChild(e)}e.textContent=m;e.className=(t==='error'?'error':t==='success'?'success':t==='warn'?'process':'');requestAnimationFrame(function(){e.classList.add('show')});clearTimeout(showToast._t);showToast._t=setTimeout(function(){e.classList.remove('show')},2600)}catch(x){}}
if(__EXPIRE>0){var __cd=document.getElementById('cd');var __tic=function(){var l=Math.max(0,Math.floor((__EXPIRE-Date.now())/1000));var m=Math.floor(l/60),s=l%60;__cd.textContent='剩余 '+((m<10?'0':'')+m)+':'+((s<10?'0':'')+s);if(l<=0){__cd.textContent='已过期';clearInterval(__tiv)}};var __tiv=setInterval(__tic,1000);__tic()}
function downloadHtml(){var a=document.createElement('a');var html=document.documentElement.outerHTML;var blob=new Blob([html],{type:'text/html;charset=utf-8'});a.href=URL.createObjectURL(blob);a.download='${dname}_preview.html';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);if(a.parentNode)a.parentNode.removeChild(a)},500)}
</script>
<script type="module">
const DATA=${data};
const TILES=${JSON.stringify(tiles)};
const W=${W},H=${H},L=${L};
function err(m){var e=document.getElementById('errBox');var o=document.getElementById('pvErrOverlay');var d=document.getElementById('errDesc');if(d)d.textContent=(m||'');if(e)e.style.display='block';if(o)o.style.display='block';log(m)}
(async function(){
  if(!window.PK){err('内核加载失败：无法解析建筑数据');return}
  var THREE=window.THREE;
  if(!THREE){err('内置渲染库 three.js 加载失败，请重新下载预览文件');return}
  try{
    var bin=atob(__MCGZ),bytes=new Uint8Array(bin.length);
    for(var j=0;j<bin.length;j++)bytes[j]=bin.charCodeAt(j);
    var md=JSON.parse(new TextDecoder().decode(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()));
    var kernel=window.PK.createKernel(md.models,md.blockdefs);
    window._pvTiles=TILES;
    var _bd=cullInteriorBlocks(DATA);
    if(TILES&&TILES.length){window.__pvTagReady=await prebuildTags(THREE,_bd,TILES,W/2,L/2)}
    initScene(document.getElementById('c'),THREE,null,_bd,W,H,L,kernel,DATA);
  }catch(e){console.error(e);err('预览初始化失败: '+(e&&(e.message||e)))}
})();
</script>
</body></html>`;
}


async function generatePreview(){
  if(!fi.files[0]){log('请先选择文件');return}
  if(!pr){log('Python 内核尚未就绪，请稍候...');return}
  var f=fi.files[0];
  var btn=document.getElementById('previewBtn'),ps=document.getElementById('pvStatus');
  sd('previewBtn',true);btn.style.opacity='0.5';btn.textContent='生成中...';
  if(window.__ui)window.__ui.ui.previewIcon='mc-eye';
  if(ps)ps.textContent='生成中...';
  lockUI('准备中…','生成预览');
  showToast('生成预览并上传...','info');
  try{
    var r=await pvBuildData(f,function(d,t){
      var pct=t?Math.min(70,Math.round(d/t*70)):0;
      setLockMsg('生成预览数据 '+d+'/'+t);setLockProgress(pct);
      if(ps)ps.textContent='生成预览数据 '+d+'/'+t
    });
    log('方块数据: '+r.blocks+' 个');
    try{
      var _tm=JSON.parse(py.globals.get('pv_tiles')(f.name));
      window._pvTiles=_tm.tiles||[];
      if(_tm.log)log(_tm.log);
    }catch(_e){window._pvTiles=[]}
    if(ps)ps.textContent='准备纹理与渲染引擎(首次需加载内核)...';
    setLockMsg('准备纹理与渲染引擎…');setLockProgress(78);
    var expireAt=Date.now()+10*60*1000;
    var html=await genPreviewHtml(r.block_data,r.width,r.height,r.length,f.name,expireAt);
    log('预览 HTML: '+(html.length/1024).toFixed(0)+' KB');
    if(ps)ps.textContent='上传中...';
    setLockMsg('上传中…');setLockProgress(92);
    
    var enc=new TextEncoder();
    var payload=enc.encode(JSON.stringify({html:html,filename:f.name}));
    var cs=new CompressionStream('gzip');
    var stream=new Blob([payload]).stream().pipeThrough(cs);
    var buf=await new Response(stream).arrayBuffer();
    var _shBase=window.PV_SHARE_BASE||'';
    var resp=await fetch(_shBase+'/api/share',{method:'POST',headers:{'Content-Type':'application/json','Content-Encoding':'gzip'},body:buf});
    if(!resp.ok){
      var local=(location.protocol==='file:'||location.hostname==='localhost'||location.hostname==='127.0.0.1');
      var hint=local
        ? '当前是本地环境(file:// 或 localhost)，没有 /api/share 后端。在线分享需要部署到 Cloudflare Pages，或本地用 wrangler pages dev 起服务'
        : '在线分享后端不可用(HTTP '+resp.status+')';
      log('上传失败: '+hint);
      if(ps){
        ps.textContent='';
        var db2=makeOreuiBtn('下载预览 HTML（保存到本地）','primary',function(){downloadPreviewHtml(html,safeName(f.name))});
        ps.appendChild(db2);
      }
      showToast('在线分享不可用，可下载 HTML（详见日志）','error');
      return;
    }
    var j;
    try{j=await resp.json()}
    catch(e){
      log('上传失败: /api/share 返回的不是 JSON(HTTP '+resp.status+')，当前环境可能没有在线分享后端');
      if(ps){
        ps.textContent='';
        var db3=makeOreuiBtn('下载预览 HTML（保存到本地）','primary',function(){downloadPreviewHtml(html,safeName(f.name))});
        ps.appendChild(db3);
      }
      showToast('在线分享不可用，可下载 HTML（详见日志）','error');
      return;
    }
    if(j.error){log('上传失败: '+j.error);if(ps)ps.textContent='失败';showToast('上传失败','error');return}
    var url=(window.PV_SHARE_BASE||location.origin)+j.url;
    log('分享链接: '+url);
    if(ps){
      ps.textContent='';
      var a=document.createElement('a');
      a.href=url;a.target='_blank';a.textContent='打开预览';
      a.style.cssText='color:#00b894;margin-right:8px;font-weight:600';
      var cb=makeOreuiBtn('复制链接','normal',function(){copyShareUrl(url)});
      var db=makeOreuiBtn('下载预览 HTML','primary',function(){downloadPreviewHtml(html,safeName(f.name))});
      cb.style.marginLeft='8px';db.style.marginLeft='8px';
      ps.appendChild(a);ps.appendChild(cb);ps.appendChild(db);
    }
    setLockProgress(100);
    showToast('预览已生成，10分钟内有效','success');
    if(window.__ui)window.__ui.ui.previewIcon='mc-external-link';
  }catch(e){log('预览失败: '+(e.message||e));if(ps)ps.textContent='失败';showToast('预览失败','error')}
  finally{
    sd('previewBtn',false);btn.style.opacity='';unlockUI();
    btn.textContent='生成预览';
  }
}
function copyShareUrl(url){
  var done=function(){showToast('链接已复制','success')};
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(done).catch(function(){fallbackCopy(url);done()});
  }else fallbackCopy(url);
}
function fallbackCopy(t){
  var ta=document.createElement('textarea');
  ta.value=t;ta.style.position='fixed';ta.style.opacity='0';
  document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy')}catch(e){}
  document.body.removeChild(ta);
}
function safeName(n){return String(n||'building').replace(/[\\\/:*?"<>|]/g,'_').replace(/\.(schematic|litematic|mcstructure)$/i,'')}
function downloadPreviewHtml(html,name){
  
  var blob=new Blob([html],{type:'text/html;charset=utf-8'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=(name||'building')+'_preview.html';
  document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);if(a.parentNode)a.parentNode.removeChild(a)},600);
  showToast('预览 HTML 已下载','success');
}



async function showOverlay3D(bd,W,H,L,fn,kernel){

var old=document.getElementById('pvOverlay');
if(old)document.body.removeChild(old);
var bdFiltered=cullInteriorBlocks(bd);
log('面剔除后: '+bdFiltered.length+' 个子方块（原 '+bd.length+'）');

var THREE,OrbitControls;
try{
  var m3=await import('three');
  var moc=await import('three/addons/controls/OrbitControls.js');
  THREE=m3;OrbitControls=moc.OrbitControls;
}catch(e){log('3D 引擎加载失败: '+(e.message||e));showToast('3D 引擎加载失败','error');return}
if(!kernel){
  try{ kernel=await loadDeepslate(); }
  catch(e){log('预览内核加载失败: '+(e.message||e));showToast('预览内核加载失败','error');return}
}

window.__pvTagReady=null;
try{
  var _tt=(window._pvTiles&&window._pvTiles.length)?window._pvTiles:[];
  if(_tt.length)window.__pvTagReady=await prebuildTags(THREE,bdFiltered,_tt,W/2,L/2);
}catch(_pe){window.__pvTagReady=null}
var _lb=document.getElementById('localBtn');
var _lr=_lb?_lb.getBoundingClientRect():null;
var ox=_lr?Math.round((_lr.left+_lr.width/2)/innerWidth*100):50;
var oy=_lr?Math.round((_lr.top+_lr.height/2)/innerHeight*100):50;
var overlay=document.createElement('div');
overlay.id='pvOverlay';
overlay.style.cssText='position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:9998;background:rgba(12,12,38,.96);display:flex;flex-direction:column;transform-origin:'+ox+'% '+oy+'%;transform:scale(.25);opacity:0;transition:transform .5s cubic-bezier(.2,.9,.3,1),opacity .35s ease';
var pvbg=document.createElement('div');
pvbg.style.cssText='position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none';
pvbg.innerHTML='<i style="position:absolute;width:560px;height:560px;left:-180px;top:-160px;border-radius:50%;background:radial-gradient(circle,rgba(124,77,255,.22),transparent 65%);filter:blur(80px)"></i>'+
'<i style="position:absolute;width:500px;height:500px;right:-170px;top:6%;border-radius:50%;background:radial-gradient(circle,rgba(68,138,255,.16),transparent 65%);filter:blur(80px)"></i>'+
'<i style="position:absolute;width:540px;height:540px;left:24%;bottom:-200px;border-radius:50%;background:radial-gradient(circle,rgba(0,229,160,.10),transparent 65%);filter:blur(80px)"></i>';
overlay.appendChild(pvbg);

function _escH(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var bar=document.createElement('span');
bar.className='oreui-root';
bar.id='ovBar';
bar.style.cssText='display:block;flex-shrink:0;z-index:1';
bar.innerHTML='<mc-appbar :height="56">'+
  '<template #left><mc-appbar-icon id="cbBtn" icon="mc-chevron-left" tip="返回"></mc-appbar-icon></template>'+
  '<span class="ov-ti">'+_escH(fn)+' — 3D 预览（左键旋转 滚轮缩放）</span>'+
  '<template #right><mc-button id="dbBtn" size="small" variant="primary" :disabled="ui.btn.dbBtn">下载预览 HTML</mc-button></template>'+
  '</mc-appbar>';
var wrap=document.createElement('div');
wrap.style.cssText='flex:1;position:relative;z-index:1;min-height:0;margin:12px 14px 14px;border-radius:10px;padding:10px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 40px rgba(0,0,0,.45);overflow:hidden';
var canvas=document.createElement('canvas');
canvas.tabIndex=0;canvas.style.outline='none';
canvas.style.cssText='width:100%;height:100%;display:block;border-radius:10px;background:#101024';
wrap.appendChild(canvas);
var ft=document.createElement('div');
ft.style.cssText='position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:11px;color:rgba(255,255,255,.35);z-index:2;pointer-events:none';
var fa=document.createElement('a');
fa.href='https://github.com/misode/deepslate';fa.target='_blank';fa.rel='noopener';
fa.textContent='deepslate';
fa.style.cssText='color:#b197fc;text-decoration:none;pointer-events:auto';
fa.onmouseover=function(){this.style.textDecoration='underline'};
fa.onmouseout=function(){this.style.textDecoration='none'};
ft.appendChild(document.createTextNode('预览内核基于 '));
ft.appendChild(fa);
ft.appendChild(document.createTextNode(' 开源库'));
overlay.appendChild(bar);
overlay.appendChild(wrap);
overlay.appendChild(ft);
document.body.appendChild(overlay);
document.body.classList.add('pv-locked');
var _pvPushed=false;
function closePreviewOverlay(){
  if(!overlay||!overlay.parentNode)return;
  document.body.classList.remove('pv-locked');
  if(_pvAnim)cancelAnimationFrame(_pvAnim);_pvAnim=0;
  window.removeEventListener('resize',_pvResize);
  window.removeEventListener('popstate',_pvPopClose);
  document.removeEventListener('keydown',_pvKeyEsc);
  if(window._pvCleanupKeys)window._pvCleanupKeys();
  overlay.style.transform='scale(.25)';overlay.style.opacity='0';
  setTimeout(function(){if(overlay.parentNode)overlay.parentNode.removeChild(overlay)},520);
}
function _pvPopClose(){closePreviewOverlay();}
function _pvKeyEsc(e){if(e.key==='Escape'||e.key==='Esc')closePreviewOverlay();}
try{history.pushState({pvOverlay:1},'');_pvPushed=true;}catch(e){}
if(_pvPushed){window.addEventListener('popstate',_pvPopClose);}
document.addEventListener('keydown',_pvKeyEsc);
if(window.__mountOreui){window.__mountOreui(bar);}
var db=document.getElementById('dbBtn'),cb=document.getElementById('cbBtn');
if(db)db.onclick=function(){if(_pvHtml){downloadPreviewHtml(_pvHtml,_pvName||fn);return}sd('dbBtn',true);genPreviewHtml(bd,W,H,L,fn).then(function(h){_pvHtml=h;sd('dbBtn',false);downloadPreviewHtml(_pvHtml,_pvName||fn)}).catch(function(e){sd('dbBtn',false);log('生成预览 HTML 失败: '+(e.message||e));showToast('生成预览 HTML 失败','error')})};
if(cb)cb.onclick=closePreviewOverlay;
requestAnimationFrame(function(){requestAnimationFrame(function(){overlay.style.transform='scale(1)';overlay.style.opacity='1'})});
log('预览覆盖层已打开');
try{initScene(canvas,THREE,OrbitControls,bdFiltered,W,H,L,kernel,bd)}
catch(e){log('3D 渲染失败: '+(e.message||e));showToast('3D 渲染失败','error')}
try{canvas.focus()}catch(_){}
}

var _pvAnim=0,_pvResize=null;


function pvEnsureFont(){
  if(window.__pvFontReady)return window.__pvFontReady;
  var ready=(async function(){
    try{
      
      var zh=null,lat=null;
      if(window.__FONT_B64)zh='data:font/woff2;base64,'+window.__FONT_B64;
      else if(window.__FONT_URL)zh=window.__FONT_URL;
      else zh='lib/pixel-12-zh_hans.woff2';
      if(window.__FONT_B64_2)lat='data:font/woff2;base64,'+window.__FONT_B64_2;
      else if(window.__FONT_URL2)lat=window.__FONT_URL2;
      else lat='lib/pixel-12-latin.woff2';
      var css='@font-face{font-family:"PvPx";src:url("'+zh+'") format("woff2");font-weight:400;font-style:normal;unicode-range:U+4E00-9FFF,U+3400-4DBF,U+F900-FAFF,U+20000-2FA1F;}';
      if(lat)css+='@font-face{font-family:"PvPxLt";src:url("'+lat+'") format("woff2");font-weight:400;font-style:normal;unicode-range:U+0000-00FF,U+2010-206F,U+20A0-20CF;}';
      var st=document.getElementById('pvFontFace');
      if(!st){st=document.createElement('style');st.id='pvFontFace';document.head.appendChild(st)}
      st.textContent=css;
      try{await document.fonts.load('400 48px "PvPx"')}catch(e1){}
      try{await document.fonts.load('400 48px "PvPxLt"')}catch(e2){}
    }catch(_e){log('像素字体加载失败，将回退系统字体: '+((_e&&_e.message)||_e))}
  })();
  window.__pvFontReady=ready;
  return ready;
}
function tagText(THREE,text,isEntity){
  var lines=String(text||'').split('\n').map(function(s){return s.trim()}).filter(Boolean);
  if(!lines.length)return null;
  var fs=48,pad=14,maxW=330;
  var c=document.createElement('canvas');
  var mt=c.getContext('2d');
  mt.font='400 '+fs+'px "PvPx","PvPxLt","Segoe UI","Microsoft YaHei","PingFang SC",sans-serif';
  function wr(s){var o=[],q='';for(var i=0;i<s.length;i++){var z=q+s[i];if(mt.measureText(z).width>maxW&&q){o.push(q);q=s[i]}else q=z}if(q)o.push(q);return o}
  var all=[];lines.forEach(function(l){all=all.concat(wr(l))});
  if(all.length>6)all=all.slice(0,6);
  var lh=fs*1.22;
  var cw=Math.max(24,Math.ceil(maxW+pad*2));
  var ch=Math.ceil(lh*all.length+pad*2);
  c.width=cw;c.height=ch;
  var x=c.getContext('2d');
  x.font='400 '+fs+'px "PvPx","PvPxLt","Segoe UI","Microsoft YaHei","PingFang SC",sans-serif';
  x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  x.strokeStyle='rgba(8,10,26,.95)';x.lineWidth=fs*0.3;
  x.fillStyle=isEntity?'#ffd7ef':'#ffffff';
  for(var n=0;n<all.length;n++){
    var yy=pad+lh*n+lh/2;
    x.strokeText(all[n],cw/2,yy);
    x.fillText(all[n],cw/2,yy);
  }
  var tx=new THREE.CanvasTexture(c);
  tx.minFilter=THREE.LinearFilter;tx.magFilter=THREE.NearestFilter;tx.colorSpace=THREE.SRGBColorSpace;
  return {tex:tx,ratio:cw/ch,rows:all.length};
}

function tagFace(td,occ){
  var x=td.x,y=td.y,z=td.z;
  function has(dx,dy,dz){return !!occ[(x+dx)+','+(y+dy)+','+(z+dz)]}
  if(!has(0,1,0))return 'top';
  var order=[['zp',0,0,1],['xp',1,0,0],['zm',0,0,-1],['xm',-1,0,0]];
  for(var i=0;i<order.length;i++){if(!occ[(x+order[i][1])+','+(y+order[i][2])+','+(z+order[i][3])])return order[i][0]}
  return 'top';
}

function tagMesh(THREE,tf,td,cx,cz,face){
  var rowH=0.5,maxW=2.3;
  var h=Math.min(rowH*tf.rows,2.2);
  var w=h*tf.ratio;
  if(w>maxW){w=maxW;h=w/tf.ratio}
  var geo=new THREE.PlaneGeometry(w,h);
  var mat=new THREE.MeshBasicMaterial({map:tf.tex,transparent:true,alphaTest:0.08,depthTest:true,depthWrite:false});
  var m=new THREE.Mesh(geo,mat);
  m.renderOrder=14;
  var x0=td.x+0.5-cx,z0=td.z+0.5-cz,eps=0.02;
  if(face==='top'){
    geo.rotateX(-Math.PI/2); 
    m.position.set(x0,td.y+1+eps+h*0.5,z0);
  }else{
    var midY=td.y+0.5;
    var rotMap={zp:0,xp:Math.PI/2,xm:-Math.PI/2,zm:Math.PI};
    m.rotation.y=rotMap[face]||0;
    if(face==='zp')m.position.set(x0,midY,td.z+1+eps-cz);
    else if(face==='zm')m.position.set(x0,midY,td.z-eps-cz);
    else if(face==='xp')m.position.set(td.x+1+eps-cx,midY,z0);
    else m.position.set(td.x-eps-cx,midY,z0);
  }
  return m;
}

async function prebuildTags(THREE,blocks,tiles,cx,cz){
  var out=[];
  if(!tiles||!tiles.length)return out;
  try{await pvEnsureFont()}catch(_ef){}
  var occ={};
  for(var i=0;i<blocks.length;i++){var b=blocks[i];occ[b.x+','+b.y+','+b.z]=1}
  var last=performance.now();
  for(i=0;i<tiles.length;i++){
    var td=tiles[i];
    var lab=(td&&td.s)?td.t+'\n'+td.s:(td&&td.t);
    if(!lab)continue;
    try{
      var tf=tagText(THREE,lab,td.k==='e');
      if(!tf)continue;
      var m=tagMesh(THREE,tf,td,cx,cz,tagFace(td,occ));
      if(m)out.push(m);
    }catch(_e){}
    if((i&31)===0&&(performance.now()-last)>10){last=performance.now();await new Promise(function(r){requestAnimationFrame(r)})}
  }
  return out;
}


var _pvOccl=null;
function pvOcclInit(all,ofx,ofz){
  var cell={};
  var ox=ofx||0,oz=ofz||0;
  if(all&&all.length){for(var i=0;i<all.length;i++){var b=all[i];cell[b.x+','+b.y+','+b.z]=1}}
  _pvOccl={cell:cell,ox:ox,oz:oz};
  window.__pvOccl=_pvOccl;
  return _pvOccl;
}
function pvRayHits(o,ax,ay,az,bx,by,bz){
  
  var gx=ax+o.ox,gy=ay,gz=az+o.oz;
  var tx=bx+o.ox,ty=by,tz=bz+o.oz;
  var dx=tx-gx,dy=ty-gy,dz=tz-gz;
  var dist=Math.sqrt(dx*dx+dy*dy+dz*dz);
  if(dist<0.02)return false;
  dx/=dist;dy/=dist;dz/=dist;
  var ix=Math.floor(gx),iy=Math.floor(gy),iz=Math.floor(gz);
  if(o.cell[ix+','+iy+','+iz])return true; 
  var sx=0,sy=0,sz=0,tDX=Infinity,tDY=Infinity,tDZ=Infinity,tMaxX=Infinity,tMaxY=Infinity,tMaxZ=Infinity;
  if(dx>0){sx=1;tDX=1/dx;tMaxX=(ix+1-gx)/dx}
  else if(dx<0){sx=-1;tDX=-1/dx;tMaxX=(gx-ix)/(-dx)}
  if(dy>0){sy=1;tDY=1/dy;tMaxY=(iy+1-gy)/dy}
  else if(dy<0){sy=-1;tDY=-1/dy;tMaxY=(gy-iy)/(-dy)}
  if(dz>0){sz=1;tDZ=1/dz;tMaxZ=(iz+1-gz)/dz}
  else if(dz<0){sz=-1;tDZ=-1/dz;tMaxZ=(gz-iz)/(-dz)}
  for(var step=0;step<4096;step++){
    if(tMaxX<=tMaxY&&tMaxX<=tMaxZ){
      if(tMaxX>=dist)return false;
      ix+=sx;tMaxX+=tDX;
    }else if(tMaxY<=tMaxZ){
      if(tMaxY>=dist)return false;
      iy+=sy;tMaxY+=tDY;
    }else{
      if(tMaxZ>=dist)return false;
      iz+=sz;tMaxZ+=tDZ;
    }
    if(o.cell[ix+','+iy+','+iz])return true;
  }
  return false;
}
function pvOcclTick(camera){
  var g=window.__pvTileGroup;
  if(!g)return;
  var on=(window._pvTagOn===true)&&(window._pvTiles&&window._pvTiles.length>0);
  if(!on)return;
  var o=_pvOccl;
  if(!o){var ch0=g.children;for(var i0=0;i0<ch0.length;i0++)ch0[i0].visible=true;return}
  var p=camera.position;
  var key=Math.round(p.x*4)+'|'+Math.round(p.y*4)+'|'+Math.round(p.z*4);
  if(o._lk===key)return; 
  o._lk=key;
  var ch=g.children;
  for(var i=0;i<ch.length;i++){
    var m=ch[i];if(!m)continue;
    var q=m.position;
    m.visible=!pvRayHits(o,p.x,p.y,p.z,q.x,q.y,q.z);
  }
}

window.__jsF=0;window.__jsR=0;window.__jsUp=0;window.__jsDown=0;
function pvAddTouchCtl(host,camera){
  if(document.getElementById('pvJoyWrap'))return;
  window.__jsF=0;window.__jsR=0;window.__jsUp=0;window.__jsDown=0;
  var R=56; 
  var C=document.createElement('div');
  C.id='pvJoyWrap';
  C.style.cssText='position:absolute;left:22px;bottom:22px;width:150px;height:150px;z-index:8;pointer-events:auto;user-select:none;-webkit-user-select:none;touch-action:none';
  C.innerHTML='<div style="position:absolute;left:7px;top:7px;right:7px;bottom:7px;border-radius:28px;background:rgba(18,22,50,.55);border:1px solid rgba(255,255,255,.18);box-shadow:0 6px 20px rgba(0,0,0,.4),inset 0 0 34px rgba(0,0,0,.35)"></div>'+
    '<div id="pvJoyKnob" style="position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:16px;background:radial-gradient(circle at 38% 32%,rgba(160,132,255,.95),rgba(96,70,214,.92));border:2px solid rgba(255,255,255,.4);box-shadow:0 4px 12px rgba(0,0,0,.45)"></div>'+
    '<div style="position:absolute;left:50%;transform:translateX(-50%);bottom:-4px;font-size:9px;color:rgba(255,255,255,.45);letter-spacing:2px">移动</div>';
  host.appendChild(C);
  var knob=C.querySelector('#pvJoyKnob');
  var act=-1,cx0=0,cy0=0;
  function setJoy(dx,dy){
    var d=Math.hypot(dx,dy);
    var cl=d>R?R:d;
    var mx=d>0?dx/d*cl:0,my=d>0?dy/d*cl:0;
    knob.style.transform='translate('+mx+'px,'+my+'px)';
    var f=(-my/(R||1)),rr=(mx/(R||1)); 
    if(f>1)f=1;else if(f<-1)f=-1;
    if(rr>1)rr=1;else if(rr<-1)rr=-1;
    window.__jsF=f;window.__jsR=rr;
  }
  function jdown(e){
    e.preventDefault();e.stopPropagation();
    act=e.pointerId;try{C.setPointerCapture(e.pointerId)}catch(err){}
    var rb=C.getBoundingClientRect();cx0=rb.left+rb.width/2;cy0=rb.top+rb.height/2;
    jmove(e);
  }
  function jmove(e){if(act===e.pointerId)setJoy(e.clientX-cx0,e.clientY-cy0)}
  function jup(e){if(act===e.pointerId){act=-1;knob.style.transition='transform .24s cubic-bezier(.22,1.6,.36,1)';setJoy(0,0);window.__jsF=0;window.__jsR=0;setTimeout(function(){if(knob)knob.style.transition=''},280)}}
  C.addEventListener('pointerdown',jdown);
  C.addEventListener('pointermove',jmove);
  C.addEventListener('pointerup',jup);
  C.addEventListener('pointercancel',jup);
  
  function mkBtn(dir,iconName,bt){
    var b=document.createElement('div');
    b.id=(dir===1)?'pvUpBtn':'pvDownBtn';
    var _arrow=(dir===1)?'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 14 12 8 18 14"></polyline></svg>':'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 10 12 16 18 10"></polyline></svg>';
    b.innerHTML=_arrow;
    b.style.cssText='position:absolute;'+bt+';width:56px;height:56px;border-radius:14px;background:radial-gradient(circle at 38% 32%,rgba(160,132,255,.9),rgba(96,70,214,.88));border:2px solid rgba(255,255,255,.35);box-shadow:0 4px 12px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;color:#fff;z-index:8;user-select:none;-webkit-user-select:none;touch-action:none;cursor:pointer';
    function on(e){e.preventDefault();window.__jsUp=(dir===1)?1:0;window.__jsDown=(dir===-1)?1:0;try{b.setPointerCapture(e.pointerId)}catch(err){}}
    function off(){window.__jsUp=0;window.__jsDown=0}
    b.addEventListener('pointerdown',on);
    b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);
    host.appendChild(b);
    return b;
  }
  mkBtn(1,'mc-key-gamepad-button-up','right:28px;bottom:150px');
  mkBtn(-1,'mc-key-gamepad-button-down','right:28px;bottom:84px');
}

function pvGlassInject(){
  try{
    if(document.getElementById('pvGlassSkin'))return;
    var s=document.createElement('style');s.id='pvGlassSkin';
    s.textContent='#pvJoyWrap>div:first-child{background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.38)!important;-webkit-backdrop-filter:blur(28px) saturate(150%)!important;backdrop-filter:blur(28px) saturate(150%)!important;box-shadow:0 8px 28px rgba(20,10,60,.28),inset 0 0 22px rgba(255,255,255,.05)!important}'+
    '#pvJoyWrap>div:nth-child(3){color:rgba(255,255,255,.7)!important;text-shadow:0 1px 3px rgba(0,0,0,.6)!important}'+
    '#pvJoyKnob{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.5)!important;-webkit-backdrop-filter:blur(18px) saturate(160%)!important;backdrop-filter:blur(18px) saturate(160%)!important;box-shadow:0 4px 16px rgba(20,10,60,.32),inset 0 1px 0 rgba(255,255,255,.35)!important}'+
    '#pvUpBtn,#pvDownBtn{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.48)!important;border-radius:14px!important;-webkit-backdrop-filter:blur(18px) saturate(160%)!important;backdrop-filter:blur(18px) saturate(160%)!important;box-shadow:0 6px 18px rgba(20,10,60,.3),inset 0 1px 0 rgba(255,255,255,.32)!important}'+
    '#pvUpBtn .mc-icon,#pvDownBtn .mc-icon{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.7))!important;display:flex;align-items:center;justify-content:center}'+
    '#pvCtrlPanel{background:rgba(10,12,30,.18)!important;border-color:rgba(255,255,255,.3)!important;-webkit-backdrop-filter:blur(26px) saturate(150%)!important;backdrop-filter:blur(26px) saturate(150%)!important;box-shadow:0 10px 30px rgba(0,0,0,.22)!important}';
    (document.head||document.documentElement).appendChild(s);
  }catch(e){}
}
function initScene(canvas,THREE,OrbitControls,bd,W,H,L,kernel,all){
pvGlassInject();
var cy=H/2;
var scene=new THREE.Scene();
scene.background=new THREE.Color(0x1a1a2e);
var camera=new THREE.PerspectiveCamera(45,canvas.clientWidth/canvas.clientHeight,0.1,2000);
var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.outputColorSpace=THREE.SRGBColorSpace;
scene.add(new THREE.AmbientLight(0x8888bb,0.8));
var dl=new THREE.DirectionalLight(0xffeedd,0.6);dl.position.set(20,40,30);scene.add(dl);
var gs=Math.max(W,L,20)*1.5;
var gr=new THREE.GridHelper(gs,20,0x444488,0x333366);gr.position.y=(-H/2-1);scene.add(gr);
function hash(s){var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0}return Math.abs(h%360)/360}
var data=bd;

var tl={},pending=0,grp=null,allBox=new THREE.Box3();
function rs(){var w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}}
_pvResize=rs;
window.addEventListener('resize',rs);
async function buildScene(){
  grp={};allBox=new THREE.Box3();
  for(var _bi=0;_bi<data.length;_bi++){
    var b=data[_bi];
    var geos=null;
    try{geos=kernel.buildBlock(b)}catch(e){geos=null}
    if(!geos)continue;
    geos.forEach(function(g){
      var tex=window.PK.texFileName(g.tex);
      if(!grp[tex])grp[tex]={pos:[],uv:[],nrm:[],idx:[],io:0};
      var gr=grp[tex];
      Array.prototype.push.apply(gr.pos,g.pos);
      Array.prototype.push.apply(gr.uv,g.uv);
      Array.prototype.push.apply(gr.nrm,g.nrm);
      for(var i=0;i<g.idx.length;i++)gr.idx.push(g.idx[i]+gr.io);
      gr.io+=g.pos.length/3;
    });
    allBox.expandByPoint(new THREE.Vector3(b.x-0.5,b.y-0.5,b.z-0.5));
    allBox.expandByPoint(new THREE.Vector3(b.x+0.5,b.y+0.5,b.z+0.5));
    if((_bi&511)===511)await pyYield();
  }
  var keys=Object.keys(grp);
  pending=keys.length;
  keys.forEach(function(tex){loadTex(tex)});
  if(pending===0)renderNow();
}
function texDone(tex,img){
  if(img){
    var c=document.createElement('canvas');
    var w=img.width,h=img.height>img.width?img.width:img.height;
    c.width=w;c.height=h;
    var x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(img,0,0,w,h,0,0,w,h);
    var tx=new THREE.CanvasTexture(c);
    tx.magFilter=THREE.NearestFilter;tx.minFilter=THREE.NearestFilter;tx.flipY=false;tx.colorSpace=THREE.SRGBColorSpace;
    tl[tex]=tx;
  }
  pending--;if(pending===0)renderNow();
}
function loadTex(tex){
  var img=new Image();
  img.onload=function(){texDone(tex,img)};
  img.onerror=function(){texDone(tex,null)};
  img.src=(window.__TEX&&window.__TEX[tex])||('./block/'+window.PK.texFileName(tex)+'.png');
}
function renderNow(){
  Object.keys(grp).forEach(function(tex){
    var gr=grp[tex],mat;
    if(tl[tex])mat=new THREE.MeshLambertMaterial({map:tl[tex],color:0xffffff,transparent:true,alphaTest:0.05});
    else{var hc=hash(tex);mat=new THREE.MeshLambertMaterial({color:new THREE.Color().setHSL(hc,0.45,0.35),transparent:true,alphaTest:0.05})}
    var g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(gr.pos,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(gr.nrm,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(gr.uv,2));
    g.setIndex(gr.idx);
    scene.add(new THREE.Mesh(g,mat));
  });
  
  try{
    
    pvOcclInit(all||data,W/2,L/2);
    var _tg=new THREE.Group();
    window._pvTagSkipped=0;
    var _ok=window.__pvTagReady;
    if(_ok&&_ok.length){
      for(var _i=0;_i<_ok.length;_i++)_tg.add(_ok[_i]);
    }else{
      
      var _tiles=(window._pvTiles&&window._pvTiles.length)?window._pvTiles:[];
      var _cx=W/2,_cz=L/2;
      var _occ={};
      for(var _b=0;_b<data.length;_b++){var _bl=data[_b];_occ[_bl.x+','+_bl.y+','+_bl.z]=1}
      for(var _q=0;_q<_tiles.length;_q++){
        var _td=_tiles[_q];
        var _lb=(_td&&_td.s)?_td.t+'\n'+_td.s:(_td&&_td.t);
        if(!_lb)continue;
        try{
          var _te=tagText(THREE,_lb,_td.k==='e');
          if(!_te)continue;
          var _fm=tagMesh(THREE,_te,_td,_cx,_cz,tagFace(_td,_occ));
          if(_fm)_tg.add(_fm);
        }catch(_e){}
      }
    }
    scene.add(_tg);
    _tg.visible=(window._pvTiles&&window._pvTiles.length)?(window._pvTagOn===true):false;
    window.__pvTileGroup=_tg;
    pvTagStats();
  }catch(e){log('NBT 标签生成失败: '+(e.message||e));window.__pvTileGroup=null}
  if(allBox.isEmpty())allBox.setFromCenterAndSize(new THREE.Vector3(),new THREE.Vector3(10,10,10));
  var sz=allBox.getSize(new THREE.Vector3());var dist=Math.max(sz.x,sz.y,sz.z)*1.8;
  camera.position.set(dist*0.5,dist*0.5,dist*0.5);camera.lookAt(0,cy,0);
  
  var _eul=new THREE.Euler(0,0,0,'YXZ'),_yv=0,_pv=0,_rt=false,_mx=0,_my=0,_whn=null;
  _eul.setFromQuaternion(camera.quaternion,'YXZ');_yv=_eul.y;_pv=_eul.x;
  function applyLook(){
    if(_pv>1.55)_pv=1.55;if(_pv<-1.55)_pv=-1.55;
    _eul.set(_pv,_yv,0,'YXZ');camera.quaternion.setFromEuler(_eul);
    camera.updateMatrixWorld();
  }
  applyLook();
  var _sens=1; 
  try{canvas.style.touchAction='none'}catch(_){} 
  var _ptrs={},_rotId=null,_pinch=null;
  function _pd(e){
    if(e.target!==canvas)return;
    if(e.pointerType==='mouse'&&e.button!==0)return; 
    e.preventDefault();
    try{canvas.focus()}catch(_){}
    _ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
    var ids=Object.keys(_ptrs);
    if(ids.length===1){_rotId=e.pointerId;_mx=e.clientX;_my=e.clientY;}
    else if(ids.length===2){_rotId=null;var a=_ptrs[ids[0]],b=_ptrs[ids[1]];_pinch={d:Math.hypot(a.x-b.x,a.y-b.y),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2};}
  }
  function _pm(e){
    if(!(e.pointerId in _ptrs))return;
    _ptrs[e.pointerId].x=e.clientX;_ptrs[e.pointerId].y=e.clientY;
    var ids=Object.keys(_ptrs);
    if(ids.length>=2&&_pinch){
      var a=_ptrs[ids[0]],b=_ptrs[ids[1]];
      var nd=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
      var v=new THREE.Vector3();camera.getWorldDirection(v);
      camera.position.addScaledVector(v,(nd-_pinch.d)*0.06); 
      var right=new THREE.Vector3().setFromMatrixColumn(camera.matrix,0);
      var up=new THREE.Vector3().setFromMatrixColumn(camera.matrix,1);
      camera.position.addScaledVector(right,(cx-_pinch.cx)*0.06);
      camera.position.addScaledVector(up,-(cy-_pinch.cy)*0.06); 
      _pinch.d=nd;_pinch.cx=cx;_pinch.cy=cy;
    }else if(ids.length===1&&e.pointerId===_rotId){
      _yv-=(e.clientX-_mx)*0.0035*_sens;_pv-=(e.clientY-_my)*0.0035*_sens;_mx=e.clientX;_my=e.clientY;applyLook();
    }
  }
  function _pu(e){
    delete _ptrs[e.pointerId];
    if(e.pointerId===_rotId)_rotId=null;
    _pinch=null;
    var ids=Object.keys(_ptrs);
    if(ids.length===1){_rotId=parseInt(ids[0]);_mx=_ptrs[_rotId].x;_my=_ptrs[_rotId].y;} 
  }
  function _pc(e){_pu(e)} 
  function _wh(e){e.preventDefault();var v=new THREE.Vector3();camera.getWorldDirection(v);camera.position.addScaledVector(v,e.deltaY<0?1.6:-1.6)}
  canvas.addEventListener('pointerdown',_pd);
  canvas.addEventListener('pointercancel',_pc);
  window.addEventListener('pointermove',_pm);
  window.addEventListener('pointerup',_pu);
  window.addEventListener('pointercancel',_pu);
  canvas.addEventListener('wheel',_wh,{passive:false});
  rs();
  
  var host=canvas.parentNode;
  var mv=document.createElement('div');
  mv.id='pvCtrlPanel';
  mv.title='设置：方块属性标注 / 移动速度 / 鼠标旋转灵敏度';
  mv.style.cssText='position:absolute;right:14px;bottom:14px;z-index:3;background:rgba(20,20,46,.92);border:1px solid rgba(255,255,255,.16);border-radius:10px;padding:8px 10px;color:#cfd3e6;font-size:12px;user-select:none;box-shadow:0 6px 18px rgba(0,0,0,.35)';
  mv.innerHTML='<div id="mvBody">'+
    '<div style="font-size:12px;color:#b197fc;font-weight:600;letter-spacing:.5px;margin-bottom:6px;display:flex;align-items:center;gap:5px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>设置</div>'+
    '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;user-select:none;margin-bottom:4px">'+
    '<input type="checkbox" id="pvTagCb2" style="accent-color:#7c4dff;margin-top:2px" onchange="pvTagSet(this.checked)">'+
    '<span style="font-size:12px;color:#dfe3f2;line-height:1.5">显示方块属性标注<br><span style="font-size:11px;color:#8b90ab">告示牌 / 容器物品 / 音符盒音高 / 命令方块 / 实体</span></span></label>'+
    '<div id="pvTagInfo" style="display:none;margin:2px 0 8px;padding:5px 8px;background:rgba(124,77,255,.12);border:1px solid rgba(150,120,255,.32);border-radius:7px;font-size:11px;color:#cfc0ff;line-height:1.5"></div>'+
    '<div style="height:1px;background:rgba(255,255,255,.1);margin:6px 0"></div>'+
    '<div style="font-size:11px;color:#9aa;margin-bottom:4px">移动 / 视角</div>'+
    '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span>速度</span>'+
    '<input id="mvSpeed" type="range" min="1" max="80" step="1" value="14" style="width:110px;accent-color:#7c4dff;cursor:pointer">'+
    '<span id="mvVal" style="width:30px;text-align:right;color:#b197fc">14</span></div>'+
    '<div style="display:flex;align-items:center;gap:8px"><span>灵敏度</span>'+
    '<input id="mvSens" type="range" min="5" max="150" step="1" value="35" style="width:110px;accent-color:#7c4dff;cursor:pointer">'+
    '<span id="mvSensVal" style="width:34px;text-align:right;color:#b197fc">35</span></div>'+
    '<div style="margin-top:6px;font-size:11px;color:#7b7f96;line-height:1.5">WASD 移动 · Space 上升 / Shift 下降 · Ctrl 加速</div></div>'+
    '<div id="mvBall" style="display:none;width:34px;height:34px;align-items:center;justify-content:center;color:#fff"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg></div>';
  host.appendChild(mv);
  var mvBody=mv.querySelector('#mvBody'),mvBall=mv.querySelector('#mvBall'),mvSpeed=mv.querySelector('#mvSpeed'),mvVal=mv.querySelector('#mvVal'),mvSens=mv.querySelector('#mvSens'),mvSensVal=mv.querySelector('#mvSensVal');
  var dragging=false;
  function setCollapsed(on){
    if(on){
      mvBody.style.display='none';mvBall.style.display='flex';
      mv.style.width='34px';mv.style.height='34px';mv.style.padding='0';mv.style.borderRadius='50%';
      mv.style.display='flex';mv.style.alignItems='center';mv.style.justifyContent='center';
      mv.style.background='rgba(124,77,255,.92)';mv.style.color='#fff';mv.style.cursor='pointer';
    }else{
      mvBall.style.display='none';mvBody.style.display='';
      mv.style.width='';mv.style.height='';mv.style.padding='8px 10px';mv.style.borderRadius='10px';
      mv.style.display='';mv.style.alignItems='';mv.style.justifyContent='';
      mv.style.background='rgba(20,20,46,.92)';mv.style.color='#cfd3e6';mv.style.cursor='default';
    }
    mv._col=on?1:0;
  }
  setCollapsed(false);
  if(window._pvTagOn===undefined)pvTagSet(false);
  else{var _c2=document.getElementById('pvTagCb2');if(_c2)_c2.checked=window._pvTagOn}
  mv.addEventListener('mouseenter',function(){setCollapsed(false)});
  mv.addEventListener('mouseleave',function(){if(!dragging)setCollapsed(true)});
  mv.addEventListener('click',function(e){if(mv._col){setCollapsed(false);e.stopPropagation()}});
  mvSpeed.addEventListener('input',function(){dragging=true;mvVal.textContent=this.value});
  mvSens.addEventListener('input',function(){dragging=true;mvSensVal.textContent=this.value;_sens=parseFloat(this.value)/35});
  var pu=function(){dragging=false;if(!mv.matches(':hover'))setCollapsed(true)};
  window.addEventListener('pointerup',pu);
  
  var keys={};
  function kd(e){var t=e.target;if(t&&(t.tagName==='TEXTAREA'||t.tagName==='SELECT'||(t.tagName==='INPUT'&&/^(text|search|email|number|password|tel|url|textarea)$/i.test(t.type||''))))return;
    if(e.ctrlKey&&['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','KeyR','Space','Tab'].indexOf(e.code)>=0)e.preventDefault();
    keys[e.code]=true;
    if(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','Space'].indexOf(e.code)>=0)e.preventDefault();
  }
  function ku(e){keys[e.code]=false}
  window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
  window._pvCleanupKeys=function(){
    window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('pointerup',pu);window.removeEventListener('pointercancel',_pu);
    window.removeEventListener('pointermove',_pm);
    canvas.removeEventListener('pointerdown',_pd);canvas.removeEventListener('pointercancel',_pc);canvas.removeEventListener('wheel',_wh);
    window._pvCleanupKeys=null};
  var clock=new THREE.Clock();
  var _fwd=new THREE.Vector3(),_rgt=new THREE.Vector3(),_mov=new THREE.Vector3(),_upv=new THREE.Vector3(0,1,0);
  function moveCam(dt){
    var w=keys.KeyW?1:0,s=keys.KeyS?1:0,a=keys.KeyA?1:0,d=keys.KeyD?1:0;
    var up=(keys.Space||keys.KeyE||window.__jsUp)?1:0,dn=(keys.ShiftLeft||keys.ShiftRight||keys.KeyQ||window.__jsDown)?1:0;
    var jf=(window.__jsF||0),jr=(window.__jsR||0);
    if(!(w||s||a||d||up||dn||jf||jr))return;
    var sp=(mvSpeed?parseFloat(mvSpeed.value):14)*((keys.ControlLeft||keys.ControlRight)?3:1)*dt;
    camera.getWorldDirection(_fwd); 
    if(_fwd.lengthSq()<1e-8)_fwd.set(0,0,-1);
    _fwd.normalize();
    _rgt.crossVectors(_fwd,_upv); 
    if(_rgt.lengthSq()<1e-8)_rgt.set(1,0,0);else _rgt.normalize();
    _mov.set(0,0,0);
    _mov.addScaledVector(_fwd,(w-s+jf)*sp);
    _mov.addScaledVector(_rgt,(d-a+jr)*sp);
    _mov.addScaledVector(_upv,(up-dn)*sp);
    camera.position.add(_mov);
  }
  
  try{pvAddTouchCtl(host,camera)}catch(_tc){};
  function an(){_pvAnim=requestAnimationFrame(an);moveCam(Math.min(clock.getDelta(),0.1));pvOcclTick(camera);renderer.render(scene,camera)}
  an();
  try{pvGearIntro()}catch(e){}
}
buildScene().catch(function(e){log('场景构建失败: '+(e&&(e.message||e.stack||e)));showToast('场景构建失败','error')});
}

function fmtSize(b){if(!b)return'0B';if(b<1024)return b+'B';if(b<1048576)return(b/1024).toFixed(1)+'KB';return(b/1048576).toFixed(1)+'MB'}