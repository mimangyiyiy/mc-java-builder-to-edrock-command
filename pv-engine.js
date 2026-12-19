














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
  var R=60; 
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
    if((_bi&511)===511)await new Promise(function(r){requestAnimationFrame(r)});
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
  
  img.src=(window.__TEX&&window.__TEX[tex])||('/block/'+window.PK.texFileName(tex)+'.png');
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
  function _pd(e){if(e.button!==0||e.target!==canvas)return;_rt=true;_mx=e.clientX;_my=e.clientY;e.preventDefault();try{canvas.focus()}catch(_){}}
  function _pm(e){if(!_rt)return;_yv-=(e.clientX-_mx)*0.0035*_sens;_pv-=(e.clientY-_my)*0.0035*_sens;_mx=e.clientX;_my=e.clientY;applyLook()}
  function _pu(){_rt=false}
  function _wh(e){e.preventDefault();var v=new THREE.Vector3();camera.getWorldDirection(v);camera.position.addScaledVector(v,e.deltaY<0?1.6:-1.6)}
  canvas.addEventListener('pointerdown',_pd);
  window.addEventListener('pointermove',_pm);
  window.addEventListener('pointerup',_pu);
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
    window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('pointerup',pu);
    window.removeEventListener('pointermove',_pm);window.removeEventListener('pointerup',_pu);
    canvas.removeEventListener('pointerdown',_pd);canvas.removeEventListener('wheel',_wh);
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
  
  try{pvAddTouchCtl(host,camera)}catch(_tc){}
  function an(){_pvAnim=requestAnimationFrame(an);moveCam(Math.min(clock.getDelta(),0.1));pvOcclTick(camera);renderer.render(scene,camera)}
  an();
  try{pvGearIntro()}catch(e){}
}
buildScene().catch(function(e){log('场景构建失败: '+(e&&(e.message||e.stack||e)));showToast('场景构建失败','error')});
}
