(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const root=document.documentElement;
const mq=matchMedia('(prefers-reduced-motion: reduce)');
let RM=mq.matches;
root.classList.toggle('rm',RM);
const TAU=Math.PI*2;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=t=>String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'work';
const dn=k=>(D[k]&&D[k].n)||k;
const wrapA=a=>a-Math.round(a/TAU)*TAU;

/* data */
const seen={};
const yid=s=>{const m=String(s).match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([\w-]{11})/);return m?m[1]:String(s).trim()};
P.forEach((p,i)=>{if(p.yt)p.yt=yid(p.yt);p.i=i;const s=slug(p.t);seen[s]=(seen[s]||0)+1;p.s=seen[s]>1?s+'-'+seen[s]:s;if(!p.c)p.c=['#2433FF','#FFC21A','#ffffff'];});

/* generated covers (used until you add your own images with img:"...") */
function cover(p){
  if(p.img)return `<img src="${esc(p.img)}" alt="" loading="lazy" decoding="async">`;
  const [a,b,c]=p.c,k=p.k,ini=esc((p.t||'?').charAt(0).toUpperCase());
  let g='';
  if(k==='motion'){
    for(let r=0;r<6;r++)g+=`<circle cx="${150+r*14}" cy="${250-r*12}" r="${175-r*28}" fill="none" stroke="${b}" stroke-width="${r%2?3:10}"/>`;
    g+=`<circle cx="305" cy="140" r="32" fill="${c}"/>`;
  }else if(k==='brand'){
    for(let i=0;i<12;i++){const x=34+(i%3)*112,y=40+Math.floor(i/3)*108;
      g+=`<rect x="${x}" y="${y}" width="100" height="94" rx="16" fill="${i===4?b:c}" opacity="${i===4?1:.1+(i%3)*.04}"/>`;}
    g+=`<text x="${34+112+50}" y="${40+108+72}" text-anchor="middle" font-size="84" font-weight="800" fill="${c}" style="font-family:inherit">${ini}</text>`;
  }else if(k==='graphic'){
    g+=`<circle cx="262" cy="170" r="122" fill="${b}"/><rect x="36" y="236" width="210" height="190" fill="${c}"/>`
     +`<rect x="36" y="40" width="96" height="14" fill="${c}"/><rect x="36" y="64" width="60" height="14" fill="${c}"/>`
     +`<text x="36" y="474" font-size="38" font-weight="800" fill="${b}" style="font-family:inherit;letter-spacing:-1px">${esc(p.t)}</text>`;
  }else{
    g+=`<circle cx="200" cy="250" r="150" fill="${b}"/><rect y="300" width="400" height="200" fill="${a}" opacity=".9"/>`
     +`<path d="M176 212 L240 250 L176 288Z" fill="${c}"/>`
     +`<rect width="400" height="62" fill="#000" opacity=".85"/><rect y="438" width="400" height="62" fill="#000" opacity=".85"/>`
     +`<text x="24" y="474" font-size="15" fill="#fff" style="font-family:ui-monospace,monospace">00:00:12:08</text><circle cx="372" cy="470" r="6" fill="#ff3b3b"/>`;
  }
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="500" fill="${a}"/>${g}</svg>`;
}

/* refs */
const hero=$('#home'),stage=$('#stage'),objw=stage.querySelector('.objw'),obj=$('#obj'),trail=$('#trail');
const zgBtn=$('#zg'),ld=$('#ld'),dl=$('#pj'),pg=$('#pg'),wk=$('#wk'),grid=$('#grid'),tg=$('.tg');
let view='home',curHash='';

/* the centrepiece: a stacked, extruded letter */
const LAYERS=44,STEP=2.2;
for(let i=0;i<LAYERS;i++){
  const b=document.createElement('b'),f=i/(LAYERS-1);
  b.textContent='D';
  b.style.setProperty('--z',((i-(LAYERS-1)/2)*STEP)+'px');
  b.style.color=i===LAYERS-1?'hsl(235 100% 68%)':`hsl(235 90% ${24+f*30}%)`;
  obj.appendChild(b);
}

/* static content */
$('#mail').textContent=SITE.email;$('#mail').href='mailto:'+SITE.email;
$('#soc').innerHTML=SITE.social.map(([n,u])=>u&&u!=='#'?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`:`<span title="Add the link in js/content.js">${esc(n)}</span>`).join('');
grid.innerHTML=P.map((p,n)=>`<a class="gc" href="#/w/${p.s}" data-k="${esc(p.k)}" style="--i:${n}"><span class="cv">${cover(p)}</span><span class="cp"><span>${esc(p.t)}</span><span>${p.y||''}</span></span><span class="ck">${esc(dn(p.k))}</span></a>`).join('');
$('#dc').innerHTML=Object.keys(D).map((k,i)=>`<div class="disc"><span class="n">0${i+1}</span><h3>${esc(D[k].n)}</h3><p class="r">${esc(D[k].r)}</p><p>${esc(D[k].d)}</p></div>`).join('');

/* filters */
let F='all',list=P.slice();
const have=[...new Set(P.map(p=>p.k))];
const opts=[['all','All'],...have.map(k=>[k,dn(k)])];
['hf','wf'].forEach(id=>{
  const el=$('#'+id);
  el.innerHTML=opts.length>2?opts.map(([k,n])=>`<button type="button" data-f="${esc(k)}" aria-pressed="${k===F}">${esc(n)}</button>`).join(''):'';
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setF(b.dataset.f)});
});
function setF(k){
  F=k;list=k==='all'?P.slice():P.filter(p=>p.k===k);
  document.querySelectorAll('.flt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));
  grid.querySelectorAll('.gc').forEach(a=>a.hidden=k!=='all'&&a.dataset.k!==k);
  $('#gnone').hidden=list.length>0;$('#gnone').textContent=P.length?'Nothing here yet.':'New work is on its way.';
  build();
}

/* helix of cards */
let W,H,cw,ch,R,pitch,heroH,OZ=400,S=12;
const DTH=TAU/7;
let cards=[];
function fit(){
  const hb=tg.parentElement,cs=getComputedStyle(hb);
  const avail=hb.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  if(avail<=0)return;
  tg.style.fontSize='100px';
  const w=tg.getBoundingClientRect().width;
  if(w>0)tg.style.fontSize=(100*avail/w*.996).toFixed(2)+'px';
}
const zLo=()=>-(R*.9+40);
function size(){
  W=innerWidth;H=innerHeight;const sm=W<700;
  cw=sm?124:W<1100?160:188;ch=cw*1.25+28;
  R=sm?W*.31:Math.min(W*.31,450);pitch=H*(sm?.25:.27);
  OZ=zLo()-120;const sc=1300/(1300-OZ);
  obj.style.setProperty('--fs',(Math.min(H*(sm?.42:.56),W*(sm?.85:.62))/sc)+'px');
  objw.style.setProperty('--cw',cw+'px');objw.style.setProperty('--ch',ch+'px');
  heroH=hero.offsetHeight;sizeTrail();fit();
}
function build(){
  objw.querySelectorAll('.card').forEach(n=>n.remove());cards=[];
  if(!list.length)return;
  S=Math.max(12,list.length);
  for(let j=0;j<S;j++){
    const p=list[j%list.length],b=document.createElement('button');
    b.type='button';b.className='card';b.tabIndex=-1;b.setAttribute('aria-label','Open '+p.t);
    b.innerHTML=`<span class="cv">${cover(p)}</span><span class="cp"><span>${esc(p.t)}</span><span>${p.y||''}</span></span>`;
    b.addEventListener('click',()=>{if(dragMoved)return;location.hash='#/w/'+p.s});
    objw.appendChild(b);
    cards.push({el:b,x:0,y:0,z:-420,vx:0,vy:0,vz:0,r:0,vr:0,pu:null});
  }
}

/* zero gravity */
let zg=false,wasZ=false,entered=false;
const TOPF=()=>W<700?.36:.42;
const yMin=()=>-H*TOPF()+ch/2+60,yMax=()=>H*(1-TOPF())*.82-ch/2;
function setZ(on){
  if(on===zg)return;zg=on;
  root.classList.toggle('neg',on);zgBtn.setAttribute('aria-pressed',on);
  if(on){
    const bx=W/2-cw/2-8;
    cards.forEach(c=>{
      c.x=Math.max(-bx,Math.min(bx,c.x));c.y=Math.max(yMin(),Math.min(yMax(),c.y));c.z=Math.max(zLo(),Math.min(240,c.z));
      c.vx=(Math.random()-.5)*170;c.vy=(Math.random()-.5)*140;c.vz=(Math.random()-.5)*90;c.vr=(Math.random()-.5)*.5;
    });
  }else wasZ=true;
}
zgBtn.addEventListener('click',()=>setZ(!zg));

/* pointer, pixel trail */
let px=.5,py=.5;
const tc=trail.getContext('2d');
let tw=0,th=0,dots=[],lastCell='',dirty=false;
function sizeTrail(){const d=Math.min(devicePixelRatio||1,2);tw=innerWidth;th=innerHeight;trail.width=tw*d;trail.height=th*d;tc.setTransform(d,0,0,d,0,0);}
const COLS=['#2433FF','#0B0B10','#FFC21A'];
function addDot(e){
  if(RM||view!=='home')return;
  const g=16,cx=Math.floor(e.clientX/g),cy=Math.floor(e.clientY/g),key=cx+','+cy;
  if(key===lastCell)return;lastCell=key;
  dots.push({x:cx*g,y:cy*g,t:performance.now(),c:COLS[(Math.random()*COLS.length)|0]});
  if(dots.length>90)dots.shift();
}
function drawTrail(now){
  if(!dots.length){if(dirty){tc.clearRect(0,0,tw,th);dirty=false}return}
  dirty=true;tc.clearRect(0,0,tw,th);
  dots=dots.filter(d=>now-d.t<900);
  for(const d of dots){const a=(now-d.t)/900,s=16-a*10;tc.globalAlpha=1-a;tc.fillStyle=d.c;tc.fillRect(d.x+(16-s)/2,d.y+(16-s)/2,s,s)}
  tc.globalAlpha=1;
}
addEventListener('pointermove',e=>{px=e.clientX/innerWidth;py=e.clientY/innerHeight;addDot(e)},{passive:true});

/* endless scroll input: wheel, touch or mouse drag, keyboard */
let vs=0,vel=0,dragging=false,dragMoved=false,pid=null,psx=0,psy=0,lastY=0,samples=[];
const stick=$('#stick');
addEventListener('wheel',e=>{
  if(view!=='home'||dl.open||e.ctrlKey)return;
  const m=e.deltaMode===1?16:e.deltaMode===2?H:1;
  vs+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*m;
},{passive:true});
stick.addEventListener('pointerdown',e=>{
  if(e.button>0||e.target.closest('.flt,.cue'))return;
  dragging=true;dragMoved=false;pid=e.pointerId;psx=lastX=e.clientX;psy=lastY=e.clientY;vel=0;samples=[];
});
let lastX=0;
stick.addEventListener('pointermove',e=>{
  if(!dragging||e.pointerId!==pid)return;
  if(!dragMoved){
    if(Math.hypot(e.clientX-psx,e.clientY-psy)<8)return;
    dragMoved=true;lastY=e.clientY;stick.classList.add('drag');
    try{stick.setPointerCapture(pid)}catch(_){}
    return;
  }
  const dy=lastY-e.clientY;lastY=e.clientY;
  vs+=dy*1.15;
  samples.push([e.timeStamp,dy*1.15]);
  while(samples.length&&e.timeStamp-samples[0][0]>100)samples.shift();
});
function endDrag(e){
  if(!dragging||(e&&e.pointerId!==pid))return;
  dragging=false;stick.classList.remove('drag');
  if(dragMoved&&samples.length>1){
    const dt=(samples[samples.length-1][0]-samples[0][0])/1000;
    if(dt>0)vel=Math.max(-5000,Math.min(5000,samples.reduce((a,s)=>a+s[1],0)/dt));
  }
}
stick.addEventListener('pointerup',endDrag);
stick.addEventListener('pointercancel',endDrag);
addEventListener('keydown',e=>{
  if(view!=='home'||dl.open||e.metaKey||e.ctrlKey||e.altKey)return;
  const onBtn=e.target.closest&&e.target.closest('button,a,input,select,textarea'),st=H*.34;
  let d=0;
  if(e.key==='ArrowDown')d=st*.5;else if(e.key==='ArrowUp')d=-st*.5;
  else if(e.key==='PageDown')d=st*1.5;else if(e.key==='PageUp')d=-st*1.5;
  else if(e.key===' '&&!onBtn)d=e.shiftKey?-st*1.5:st*1.5;
  if(d){vs+=d;e.preventDefault()}
});

/* main loop */
let ox=0,oy=0,oz=0,sCur=0,drift=0,last=performance.now();
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  if(view==='home'){
    const fl=zg&&!RM;
    /* object */
    const k2=1-Math.exp(-dt*5);
    if(fl){ox+=dt*1.15;oy+=dt*1.7;oz+=dt*.6}
    else{
      if(wasZ){ox=wrapA(ox);oy=wrapA(oy);oz=wrapA(oz);wasZ=false}
      const w=RM?0:1;
      const tx=(py-.5)*-.55+Math.sin(t*.45)*.1*w,ty=(px-.5)*.95+Math.sin(t*.6)*.35*w+Math.sin(sCur*.245)*1.1;
      ox+=(tx-ox)*k2;oy+=(ty-oy)*k2;oz+=(0-oz)*k2;
    }
    obj.style.transform=`translateZ(${OZ}px) rotateX(${ox.toFixed(3)}rad) rotateY(${oy.toFixed(3)}rad) rotateZ(${oz.toFixed(3)}rad)`;
    /* cards */
    if(!RM)drift+=dt*.22;
    /* endless scroll: input moves a virtual position that never runs out, in either direction */
    if(!dragging&&!RM&&Math.abs(vel)>8){vs+=vel*dt;vel*=Math.exp(-dt*3.4)}else if(!dragging)vel=0;
    const sT=vs/(H*.34)+drift;
    sCur=RM?sT:sCur+(sT-sCur)*(1-Math.exp(-dt*(dragging?18:7)));
    const tilt=RM?0:Math.max(-.14,Math.min(.14,(sT-sCur)*.07));
    const k=1-Math.exp(-dt*(zg?3:entered?9:3.2));
    const bx=W/2-cw/2-8,y0=yMin(),y1=yMax();
    for(let j=0;j<cards.length;j++){
      const c=cards[j];
      const u=((((j-sCur)%S)+S)%S+S/2)%S-S/2,th=u*DTH;
      const tx=R*Math.sin(th),ty=u*pitch-H*.02,tz=R*Math.cos(th)*.9-40,depth=(Math.cos(th)+1)/2;
      if(entered&&c.pu!==null&&Math.abs(u-c.pu)>S/2){c.x=tx;c.y=ty;c.z=tz}
      c.pu=u;
      if(fl){
        c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.vr*dt;
        if(c.x>bx){c.x=bx;c.vx=-Math.abs(c.vx)}else if(c.x<-bx){c.x=-bx;c.vx=Math.abs(c.vx)}
        if(c.y>y1){c.y=y1;c.vy=-Math.abs(c.vy)}else if(c.y<y0){c.y=y0;c.vy=Math.abs(c.vy)}
        if(c.z>240){c.z=240;c.vz=-Math.abs(c.vz)}else if(c.z<zLo()){c.z=zLo();c.vz=Math.abs(c.vz)}
      }else if(entered||true){
        if(entered){c.x+=(tx-c.x)*k;c.y+=(ty-c.y)*k;c.z+=(tz-c.z)*k;c.r+=(tilt-c.r)*k}
      }
      const o=!entered?0:zg?1:.72+.28*depth;
      c.el.style.transform=`translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,${c.z.toFixed(1)}px) rotateZ(${c.r.toFixed(3)}rad)`;
      c.el.style.opacity=o.toFixed(2);
      c.el.style.visibility=Math.abs(c.y)>H*.8?'hidden':'visible';
    }
    drawTrail(now);
  }
  requestAnimationFrame(tick);
}

/* project dialog and routing */
function openP(p){
  const L=list.includes(p)?list:P,li=L.indexOf(p),n=L[(li+1)%L.length],pr=L[(li-1+L.length)%L.length];
  dl.innerHTML=`<button class="x" type="button">Close</button><div class="in">${p.video?`<div class="cvb vid"><video src="${esc(p.video)}"${p.img?` poster="${esc(p.img)}"`:''} controls playsinline preload="metadata" aria-label="${esc(p.t)}"></video></div>`:p.yt?`<div class="cvb yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(p.yt)}?rel=0&playsinline=1" title="${esc(p.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`:`<div class="cvb">${cover(p)}</div>`}<div class="tx"><p class="mt">${esc(dn(p.k))}${p.y?' · '+p.y:''}</p><h2 id="pt">${esc(p.t)}</h2><p class="bd">${esc(p.b||(D[p.k]&&D[p.k].d)||'')}</p>`
   +`<dl>${p.r||(D[p.k]&&D[p.k].r)?`<dt>Role</dt><dd>${esc(p.r||D[p.k].r)}</dd>`:''}${p.tl?`<dt>Tools</dt><dd>${esc(p.tl)}</dd>`:''}${p.y?`<dt>Year</dt><dd>${p.y}</dd>`:''}</dl>`
   +(p.yt?`<p class="yl"><a href="https://www.youtube.com/shorts/${esc(p.yt)}" target="_blank" rel="noopener">Watch on YouTube ↗</a></p>`:'')
   +(p.sample?`<p class="sm">Sample project. Replace it with your own work in js/content.js.</p>`:'')
   +(L.length>1?`<div class="pn"><a href="#/w/${pr.s}">← Previous</a><a href="#/w/${n.s}">Next →</a></div>`:'')
   +`</div></div>`;
  if(!dl.open)dl.showModal();
  dl.scrollTop=0;
}
function clearHash(){try{history.replaceState(null,'',location.pathname+location.search+curHash)}catch(e){}}
const navA=Array.from(document.querySelectorAll('.top nav a'));
const panes={home:hero,work:wk,page:pg};
function setView(v){
  if(v===view)return;
  view=v;
  for(const k in panes)panes[k].hidden=k!==v;
  root.classList.toggle('hv',v==='home');
  scrollTo({top:0,behavior:'instant'});
  if(v==='home'){size();dots=[]}
}
function route(){
  const h=location.hash,m=h.match(/^#\/w\/(.+)$/);
  if(m){
    const p=P.find(x=>x.s===decodeURIComponent(m[1]));
    if(p)openP(p);else if(dl.open)dl.close();
    return;
  }
  if(dl.open)dl.close();
  curHash=h;
  let cur='home',v='home';
  if(h==='#/work'){cur='work';v='work'}
  else if(h==='#/about'){cur='about';v='page'}
  else if(h==='#/contact'){cur='contact';v='page'}
  setView(v);
  navA.forEach(a=>a.dataset.v===cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(cur==='contact')$('#contact').scrollIntoView({behavior:'instant'});
  else if(cur!=='home')scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#/"]');
  if(a&&a.getAttribute('href')===(location.hash||'#/')){e.preventDefault();route();if(a.getAttribute('href')==='#/'&&view==='home')scrollTo({top:0,behavior:'smooth'})}
});
dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.x'))dl.close()});
dl.addEventListener('close',()=>{dl.innerHTML='';if(/^#\/w\//.test(location.hash))clearHash()});
addEventListener('keydown',e=>{
  if(!dl.open)return;
  const a=dl.querySelectorAll('.pn a');
  if(e.key==='ArrowLeft'&&a[0])location.hash=a[0].getAttribute('href');
  if(e.key==='ArrowRight'&&a[1])location.hash=a[1].getAttribute('href');
});
addEventListener('hashchange',route);

/* reduced motion opt-in */
const mo=$('#mo');
function syncRM(){root.classList.toggle('rm',RM);mo.hidden=!(RM&&mq.matches)}
mo.addEventListener('click',()=>{RM=false;root.classList.add('mo');syncRM()});
mq.addEventListener&&mq.addEventListener('change',()=>{RM=mq.matches;syncRM()});
syncRM();

/* start */
if(matchMedia('(pointer:coarse)').matches){const cu=$('.cue');if(cu&&cu.firstChild)cu.firstChild.textContent='Swipe to discover'}
root.classList.add('hv');
size();build();setF('all');
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(view==='home')size();else{W=innerWidth;H=innerHeight}},120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(view==='home')fit()});
function reveal(){entered=true;root.classList.remove('lo')}
if(RM){ld.classList.add('done');reveal()}
else{
  root.classList.add('lo');
  let fired=false;
  const open=()=>{if(fired)return;fired=true;ld.classList.add('go');setTimeout(reveal,350);setTimeout(()=>ld.classList.add('done'),1300)};
  const ready=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1400))]):Promise.resolve();
  Promise.all([ready,new Promise(r=>setTimeout(r,1000))]).then(open);
  setTimeout(open,2600);
}
route();
requestAnimationFrame(tick);
})();
