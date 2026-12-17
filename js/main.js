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
const inK=(p,k)=>p.k===k||(p.also||[]).includes(k);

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
const ld=$('#ld'),dl=$('#pj'),pg=$('#pg'),wk=$('#wk'),grid=$('#grid'),tg=$('.tg');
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
grid.innerHTML=P.map((p,n)=>`<a class="gc" href="#/w/${p.s}" data-k="${esc([p.k,...(p.also||[])].join(' '))}" style="--i:${n}"><span class="cv">${cover(p)}</span><span class="cp"><span>${esc(p.t)}</span><span>${p.y||''}</span></span><span class="ck">${esc(dn(p.k))}</span></a>`).join('');
$('#dc').innerHTML=Object.keys(D).map((k,i)=>`<div class="disc"><span class="n">0${i+1}</span><h3>${esc(D[k].n)}</h3><p class="r">${esc(D[k].r)}</p><p>${esc(D[k].d)}</p></div>`).join('');

/* filters */
let F='all',list=P.slice();
const have=[...new Set([...P.map(p=>p.k),...P.flatMap(p=>p.also||[])])];
const opts=[['all','All'],...have.map(k=>[k,dn(k)])];
['hf','wf'].forEach(id=>{
  const el=$('#'+id);
  el.innerHTML=opts.length>2?opts.map(([k,n])=>`<button type="button" data-f="${esc(k)}" aria-pressed="${k===F}">${esc(n)}</button>`).join(''):'';
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setF(b.dataset.f)});
});
function setF(k){
  F=k;list=k==='all'?P.slice():P.filter(p=>inK(p,k));
  document.querySelectorAll('.flt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));
  grid.querySelectorAll('.gc').forEach(a=>a.hidden=k!=='all'&&!a.dataset.k.split(' ').includes(k));
  $('#gnone').hidden=list.length>0;$('#gnone').textContent=P.length?'Nothing here yet.':'New work is on its way.';
  build();
}

/* floating projects: zero gravity is the main view. The D does not float; it leans toward the pointer. */
let W,H,cw,ch,R,OZ=400,entered=false;
let cards=[];
const ZHI=150;
function fit(){
  const hb=tg.parentElement,cs=getComputedStyle(hb);
  const avail=hb.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  if(avail<=0)return;
  const k=innerWidth<700?.985:.996;/* a little air at the sides on phones */
  tg.style.fontSize='100px';
  let w=tg.getBoundingClientRect().width;
  if(w<=0)return;
  const fs=100*avail/w*k;tg.style.fontSize=fs.toFixed(2)+'px';
  w=tg.getBoundingClientRect().width;/* once more: rounding can shift it a little */
  if(w>avail)tg.style.fontSize=(fs*avail/w*k).toFixed(2)+'px';
}
const zLo=()=>-(R*.9+40);
const TOPF=()=>W<700?.36:.42;
const yMin=()=>-H*TOPF()+ch/2+60,yMax=()=>H*(1-TOPF())*.82-ch/2;
const xMax=()=>Math.max(0,W/2-cw*(W<700?.5:.72));
const PF=z=>1300/(1300-z);/* how much the perspective scales something at depth z */
function size(){
  W=innerWidth;H=innerHeight;const sm=W<700;
  cw=sm?106:W<1100?136:Math.min(172,W*.12);ch=cw*1.25+(sm?0:28);/* no caption under the cards on phones */
  R=sm?W*.31:Math.min(W*.31,450);
  OZ=zLo()-120;const sc=1300/(1300-OZ);
  obj.style.setProperty('--fs',(Math.min(H*(sm?.42:.56),W*(sm?.85:.62))/sc)+'px');
  objw.style.setProperty('--cw',cw+'px');objw.style.setProperty('--ch',ch+'px');
  const x1=xMax(),y0=yMin(),y1=yMax(),z0=zLo()+20;
  cards.forEach(c=>{c.x=Math.max(-x1,Math.min(x1,c.x));c.y=Math.max(y0,Math.min(y1,c.y));c.z=Math.max(z0,Math.min(ZHI,c.z))});
  sizeTrail();fit();
}
/* a seeded start, so the first composition is always a considered one */
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function build(){
  objw.querySelectorAll('.card').forEach(n=>n.remove());cards=[];prevHot=null;
  if(!list.length)return;
  const r=rng(7+list.length*13),x1=xMax(),y0=yMin(),y1=yMax(),z0=zLo()+20,k=cw/ch;
  for(let j=0;j<list.length;j++){
    const p=list[j],b=document.createElement('button');
    b.type='button';b.className='card';b.tabIndex=-1;b.setAttribute('aria-label','Open '+p.t);
    b.innerHTML=`<span class="cv">${cover(p)}</span><span class="cp"><span>${esc(p.t)}</span><span>${p.y||''}</span></span>`;
    b.addEventListener('click',()=>{location.hash='#/w/'+p.s});
    /* best of a few tries: the spot with the most room around it */
    let best=null,bd=-1;
    for(let a=0;a<48;a++){
      const x=(r()*2-1)*x1,y=y0+r()*(y1-y0),z=z0+r()*(ZHI-z0);
      let md=1e9;for(const o of cards){if(Math.abs(o.z-z)<140)md=Math.min(md,Math.hypot(o.x-x,(o.y-y)*k))}
      if(md>bd){bd=md;best={x,y,z}}
      if(md>=cw*1.05)break;
    }
    const ang=r()*TAU,sp=22+r()*32;
    const c={el:b,x:best.x,y:best.y,z:best.z,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,vz:(r()-.5)*40,ph:r()*TAU,wf:.35+r()*.35,hv:0,lz:0,tx:0,ty:0,t0:0,hot:false};
    b._c=c;cards.push(c);objw.appendChild(b);
  }
}

/* pointer, pixel trail */
let px=.5,py=.5,mx=-1,my=-1,mtype='mouse',prevHot=null;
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
addEventListener('pointermove',e=>{px=e.clientX/innerWidth;py=e.clientY/innerHeight;mx=e.clientX;my=e.clientY;mtype=e.pointerType;addDot(e)},{passive:true});
root.addEventListener('mouseleave',()=>{mx=-1});
addEventListener('blur',()=>{mx=-1});

/* main loop */
let ox=0,oy=0,last=performance.now();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  if(view==='home'){
    /* the D: leans toward the pointer and sways a little */
    const k2=1-Math.exp(-dt*5),w=RM?0:1;
    const tx=(py-.5)*-.55+Math.sin(t*.45)*.1*w,ty=(px-.5)*.95+Math.sin(t*.6)*.35*w;
    ox+=(tx-ox)*k2;oy+=(ty-oy)*k2;
    obj.style.transform=`translateZ(${OZ}px) rotateX(${ox.toFixed(3)}rad) rotateY(${oy.toFixed(3)}rad)`;

    const x1=xMax(),y0=yMin(),y1=yMax(),zl=zLo()+20,k=cw/ch,fl=!RM;
    /* the project under the pointer, if any (asks the page, so it stays right while cards drift) */
    let hot=null;
    if(mx>=0&&mtype!=='touch'&&!dl.open&&cards.length){
      const e=document.elementFromPoint(mx,my),el=e&&e.closest?e.closest('.card'):null;
      hot=el&&el._c||null;
      if(!hot&&prevHot&&e&&e.closest&&e.closest('#stick')&&!e.closest('.flt,.cue')){
        const r=prevHot.el.getBoundingClientRect();
        if(mx>r.left-8&&mx<r.right+8&&my>r.top-8&&my<r.bottom+8)hot=prevHot;/* a little give at the edge, so it does not flicker */
      }
    }
    prevHot=hot;
    /* drift: each card carries on in its own direction and bounces off the walls; the hovered card holds still */
    for(const c of cards){
      c.hv+=((c===hot?1:0)-c.hv)*(1-Math.exp(-dt*(c===hot?10:6)));
      if(!fl)continue;
      const m=1-c.hv;
      c.x+=c.vx*dt*m;c.y+=c.vy*dt*m;c.z+=c.vz*dt*m;
      if(c.x>x1){c.x=x1;c.vx=-Math.abs(c.vx)}else if(c.x<-x1){c.x=-x1;c.vx=Math.abs(c.vx)}
      if(c.y>y1){c.y=y1;c.vy=-Math.abs(c.vy)}else if(c.y<y0){c.y=y0;c.vy=Math.abs(c.vy)}
      if(c.z>ZHI){c.z=ZHI;c.vz=-Math.abs(c.vz)}else if(c.z<zl){c.z=zl;c.vz=Math.abs(c.vz)}
      const sp=Math.hypot(c.vx,c.vy);
      if(sp>78){c.vx*=78/sp;c.vy*=78/sp}else if(sp<14&&sp>.01){c.vx*=14/sp;c.vy*=14/sp}
    }
    /* cards at a similar depth nudge each other apart and bounce; a hovered card makes room around itself */
    for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
      const a=cards[i],b=cards[j];
      if(Math.abs(a.z-b.z)>150)continue;
      const dx=a.x-b.x,dy=(a.y-b.y)*k,rr=cw*.56*(2+.3*(a.hv+b.hv)),d=Math.hypot(dx,dy);
      if(d>=rr)continue;
      const nx=d>.01?dx/d:1,ny=d>.01?dy/d:0,wa=1-a.hv*.9,wb=1-b.hv*.9,ws=wa+wb;
      const push=(rr-d)*Math.min(1,dt*(fl?5:12));
      a.x+=nx*push*wb/ws;a.y+=ny*push*wb/ws/k;
      b.x-=nx*push*wa/ws;b.y-=ny*push*wa/ws/k;
      if(fl){
        const vn=(a.vx-b.vx)*nx+(a.vy-b.vy)*k*ny;
        if(vn<0){const q=1.7*vn;a.vx-=q*nx*wb/ws;a.vy-=q*ny*wb/ws/k;b.vx+=q*nx*wa/ws;b.vy+=q*ny*wa/ws/k}
      }
    }
    /* draw */
    const kk=1-Math.exp(-dt*10);
    for(let j=0;j<cards.length;j++){
      const c=cards[j];
      if(entered&&!c.t0)c.t0=now+j*70;
      const e=entered&&now>c.t0?Math.min(1,(now-c.t0)/900):0,ee=1-Math.pow(1-e,3);
      if(c===hot){
        /* pull forward just far enough to clear the cards that overlap it on screen */
        const f=PF(c.z);let zt=c.z+30;
        for(const o of cards){
          if(o===c||o.z<c.z-20)continue;
          const g=PF(o.z);
          if(Math.abs(g*o.x-f*c.x)<(g+f)*cw*.5&&Math.abs(g*o.y-f*c.y)<(g+f)*ch*.5)zt=Math.max(zt,o.z+70);
        }
        c.lz+=(Math.min(zt,ZHI+120)-c.z-c.lz)*Math.min(1,dt*9);
      }
      let hx=0,hy=0;
      if(c===hot&&!RM){const r=c.el.getBoundingClientRect();hx=clamp((mx-(r.left+r.width/2))/(r.width/2),-1,1);hy=clamp((my-(r.top+r.height/2))/(r.height/2),-1,1)}
      /* hovered: it leans away from the pointer, as if pressed gently */
      const on=c===hot&&!RM;
      c.tx+=((on?-hy*.26:0)-c.tx)*kk;c.ty+=((on?hx*.32:0)-c.ty)*kk;
      const sw=fl?1-c.hv:0;
      const rz=Math.sin(t*c.wf+c.ph)*.09*sw,rx=Math.sin(t*c.wf*.8+c.ph*1.7)*.1*sw+c.tx,ry=Math.sin(t*c.wf*.6+c.ph*2.3)*.14*sw+c.ty;
      const z=c.z+c.lz*c.hv,fz=PF(c.z)/PF(z),s=(.82+.18*ee)*(1+.1*c.hv)*fz;
      c.el.style.transform=`translate3d(${(c.x*fz).toFixed(1)}px,${(c.y*fz).toFixed(1)}px,${z.toFixed(1)}px) rotateZ(${rz.toFixed(3)}rad) rotateX(${rx.toFixed(3)}rad) rotateY(${ry.toFixed(3)}rad) scale(${s.toFixed(3)})`;
      c.el.style.opacity=ee.toFixed(2);
      const h=c===hot;if(h!==c.hot){c.hot=h;c.el.classList.toggle('hot',h)}
    }
    drawTrail(now);
  }
  requestAnimationFrame(tick);
}

/* project dialog and routing */
let pobs=null,praf=0,pmode='split',curP=null,au=null;
function stopAuto(){if(praf){cancelAnimationFrame(praf);praf=0}au=null}
function longMeta(p,tot){
  const role=p.r||(D[p.k]&&D[p.k].r);
  return [`<p class="mt">${esc(dn(p.k))}${p.y?' · '+p.y:''}</p><h2 id="pt">${esc(p.t)}</h2>`,
    `<p class="bd">${esc(p.b||(D[p.k]&&D[p.k].d)||'')}</p><dl>${role?`<dt>Role</dt><dd>${esc(role)}</dd>`:''}${p.tl?`<dt>Tools</dt><dd>${esc(p.tl)}</dd>`:''}${p.y?`<dt>Year</dt><dd>${p.y}</dd>`:''}<dt>Pages</dt><dd>${tot}</dd></dl>`];
}
/* A project with pages: side by side (pages scroll by themselves on the left, info on the right) or one full-width scroll */
function openLong(p,L,pr,n){
  const tot=p.pages.length,mb=longMeta(p,tot),split=pmode==='split';
  const imgs=p.pages.map((s,i)=>`<img src="${esc(s)}" alt="${esc(p.t)}, page ${i+1} of ${tot}" width="1600" height="900" data-i="${i+1}" decoding="async"${i<2?'':' loading="lazy"'}>`).join('');
  const nav=L.length>1?`<div class="pn"><a href="#/w/${pr.s}">← Previous project</a><a href="#/w/${n.s}">Next project →</a></div>`:'';
  let pane=dl;
  if(split){
    const ch=(p.ch||[]).map(c=>`<li><button type="button" class="chp" data-go="${c[1]}"><span>${esc(c[0])}</span><span>${c[1]}</span></button></li>`).join('');
    dl.innerHTML=`<div class="sp"><div class="spl" tabindex="0" role="region" aria-label="${esc(p.t)}, ${tot} pages. Scrolls by itself; use the mouse wheel or arrow keys to move"><div class="lpages">${imgs}</div></div>`
     +`<aside class="spr"><div class="sph"><span class="lc">1 / ${tot}</span><button class="vt" type="button">Full-width scroll</button><button class="x" type="button">Close</button><i class="lp"></i></div>`
     +`<div class="spb">${mb[0]}${mb[1]}${ch?`<h3>Chapters</h3><ul class="chl">${ch}</ul>`:''}</div>`
     +`<div class="spf"><div class="spc"><button type="button" class="ap">Pause</button><span class="hint">Scrolls on its own. Use your mouse wheel to go faster or back.</span></div>${nav}</div></aside></div>`;
    pane=dl.querySelector('.spl');
  }else{
    dl.innerHTML=`<div class="lbar"><span class="lt">${esc(p.t)}</span><span class="lc">1 / ${tot}</span><button class="vt" type="button">Side by side</button><button class="x" type="button">Close</button><i class="lp"></i></div>`
     +`<div class="lhead"><div>${mb[0]}</div><div>${mb[1]}</div></div><div class="lpages">${imgs}</div>${nav}`;
  }
  const lc=dl.querySelector('.lc'),bar=dl.querySelector('.lp'),chs=[...dl.querySelectorAll('.chp')];
  const setPg=i=>{lc.textContent=i+' / '+tot;let a=-1;chs.forEach((c,k)=>{if(+c.dataset.go<=i)a=k});chs.forEach((c,k)=>c.setAttribute('aria-current',k===a?'true':'false'))};
  if('IntersectionObserver'in window){
    pobs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setPg(pane.scrollHeight-pane.clientHeight-pane.scrollTop<=2?tot:+e.target.dataset.i)})},{root:pane,rootMargin:'-48% 0px -48% 0px',threshold:0});
    dl.querySelectorAll('.lpages img').forEach(im=>pobs.observe(im));
  }
  if(split){
    pane.addEventListener('scroll',()=>{const m=pane.scrollHeight-pane.clientHeight;bar.style.transform='scaleX('+(m>0?pane.scrollTop/m:0)+')';if(m>0&&pane.scrollTop>=m-2)setPg(tot);else if(pane.scrollTop<=2)setPg(1)},{passive:true});
    const ap=dl.querySelector('.ap'),SPD=34;/* px per second: slow */
    au={on:!RM,end:false,pos:0,hold:0,last:0,label(){ap.textContent=au.end?'Replay':au.on?'Pause':'Play';ap.setAttribute('aria-pressed',String(!au.on&&!au.end))}};
    au.label();
    const tick=t=>{
      praf=requestAnimationFrame(tick);
      const a=au,dt=Math.min(.05,Math.max(0,(t-a.last)/1000)),st=pane.scrollTop,max=pane.scrollHeight-pane.clientHeight;
      a.last=t;
      /* a scroll that was not ours (wheel, keys, touch, scrollbar, chapter jump): follow it and give way for a moment */
      if(Math.abs(st-a.pos)>1.5){a.pos=st;a.hold=performance.now()+700;if(a.end&&st<max-40){a.end=false;a.label()}}
      if(!a.on||a.end||max<=0||performance.now()<a.hold)return;
      a.pos=Math.min(max,a.pos+SPD*dt);
      pane.scrollTop=a.pos;
      if(a.pos>=max-1){a.end=true;a.label()}
    };
    /* input holds the auto-scroll straight away, so it never cancels a smooth scroll that is just starting */
    const hold=ms=>{if(au)au.hold=performance.now()+ms};
    pane.addEventListener('wheel',()=>hold(800),{passive:true});
    pane.addEventListener('keydown',()=>hold(1200));
    pane.addEventListener('pointerdown',()=>hold(1200));
    pane.addEventListener('touchstart',()=>hold(2500),{passive:true});
    pane.addEventListener('touchend',()=>hold(1200),{passive:true});
    praf=requestAnimationFrame(tick);
  }
  if(!dl.open)dl.showModal();
  dl.scrollTop=0;pane.focus({preventScroll:true});
}
/* gal:[…] = image slider: swipe or scroll, arrow buttons, dots, and the left/right keys */
function galHTML(p){
  const n=p.gal.length;
  return `<div class="cvb gal" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${esc(p.t)}"><div class="gtr">${p.gal.map((s,i)=>`<figure class="gsl" aria-label="${i+1} of ${n}"><img src="${esc(s)}" alt="${esc(p.t)}, image ${i+1} of ${n}" ${i?'loading="lazy"':''} decoding="async"></figure>`).join('')}</div>`
   +(n>1?`<button class="gar gp" type="button" aria-label="Previous image">←</button><button class="gar gn" type="button" aria-label="Next image">→</button><div class="gdt">${p.gal.map((_,i)=>`<button type="button" aria-label="Show image ${i+1}"${i?'':' aria-current="true"'}></button>`).join('')}</div><span class="gct">1 / ${n}</span>`:'')+`</div>`;
}
function galInit(){
  const g=dl.querySelector('.gal');if(!g)return;
  const tr=g.querySelector('.gtr'),sl=[...tr.children],dots=[...g.querySelectorAll('.gdt button')],ct=g.querySelector('.gct'),n=sl.length;
  const cur=()=>Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));
  const go=i=>{i=(i+n)%n;tr.scrollTo({left:i*tr.clientWidth,behavior:RM?'auto':'smooth'})};
  const upd=()=>{const i=Math.min(n-1,Math.max(0,cur()));dots.forEach((d,k)=>d.toggleAttribute('aria-current',k===i));if(ct)ct.textContent=(i+1)+' / '+n};
  tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  g.querySelector('.gp')?.addEventListener('click',()=>go(cur()-1));
  g.querySelector('.gn')?.addEventListener('click',()=>go(cur()+1));
  dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
  g.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
}
function openP(p){
  const L=list.includes(p)?list:P,li=L.indexOf(p),n=L[(li+1)%L.length],pr=L[(li-1+L.length)%L.length];
  if(pobs){pobs.disconnect();pobs=null}
  stopAuto();curP=p;
  dl.classList.toggle('long',!!p.pages);
  dl.classList.toggle('wide',!!p.wide&&!p.pages);
  dl.classList.toggle('fill',!!p.fill&&!p.wide&&!p.pages);
  dl.classList.toggle('split',!!p.pages&&pmode==='split');
  if(p.pages){openLong(p,L,pr,n);return}
  /* loop:1 = starts by itself with sound and repeats. If the browser blocks sound (no click on the page yet, e.g. a shared link), it plays muted instead */
  const vattr=p.loop?' loop preload="auto"':' preload="metadata"';
  dl.classList.toggle('galp',!!p.gal);
  dl.innerHTML=`<button class="x" type="button">Close</button><div class="in">${p.gal?galHTML(p):p.video?`<div class="cvb vid"><video src="${esc(p.video)}"${p.poster||p.img?` poster="${esc(p.poster||p.img)}"`:''} controls playsinline${vattr} aria-label="${esc(p.t)}"></video></div>`:p.yt?`<div class="cvb yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(p.yt)}?rel=0&playsinline=1" title="${esc(p.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`:`<div class="cvb">${cover(p)}</div>`}<div class="tx"><p class="mt">${esc(dn(p.k))}${p.y?' · '+p.y:''}</p><h2 id="pt">${esc(p.t)}</h2><p class="bd">${esc(p.b||(D[p.k]&&D[p.k].d)||'')}</p>`
   +`<dl>${p.r||(D[p.k]&&D[p.k].r)?`<dt>Role</dt><dd>${esc(p.r||D[p.k].r)}</dd>`:''}${p.tl?`<dt>Tools</dt><dd>${esc(p.tl)}</dd>`:''}${p.y?`<dt>Year</dt><dd>${p.y}</dd>`:''}</dl>`
   +(p.yt?`<p class="yl"><a href="https://www.youtube.com/shorts/${esc(p.yt)}" target="_blank" rel="noopener">Watch on YouTube ↗</a></p>`:'')
   +(L.length>1?`<div class="pn"><a href="#/w/${pr.s}">← Previous</a><a href="#/w/${n.s}">Next →</a></div>`:'')
   +`</div></div>`;
  if(!dl.open)dl.showModal();
  dl.scrollTop=0;dl.focus({preventScroll:true});
  if(p.gal)galInit();
  if(p.loop&&!RM){const v=dl.querySelector('video');if(v){v.muted=false;const r=v.play();if(r&&r.catch)r.catch(()=>{if(!v.isConnected)return;v.muted=true;const r2=v.play();if(r2&&r2.catch)r2.catch(()=>{})})}}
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
dl.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('.vt')){pmode=pmode==='split'?'scroll':'split';if(curP&&curP.pages)openP(curP);return}
  const pane=dl.querySelector('.spl');
  if(t.closest('.ap')&&au&&pane){if(au.end){pane.scrollTop=0;au.pos=0;au.end=false;au.on=true}else au.on=!au.on;au.label();return}
  const c=t.closest('.chp'),im=c&&pane&&pane.querySelector('.lpages img[data-i="'+c.dataset.go+'"]');
  if(im){if(au){au.hold=performance.now()+1800;if(au.end){au.end=false;au.label()}}pane.scrollTo({top:Math.max(0,im.offsetTop-12),behavior:RM?'auto':'smooth'})}
});
dl.tabIndex=-1;
dl.addEventListener('scroll',()=>{const b=dl.querySelector('.lp');if(b){const m=dl.scrollHeight-dl.clientHeight;b.style.transform='scaleX('+(m>0?dl.scrollTop/m:0)+')';if(m>0&&dl.scrollTop>=m-2){const lc=dl.querySelector('.lc'),n=dl.querySelectorAll('.lpages img').length;if(lc&&n)lc.textContent=n+' / '+n}}},{passive:true});
dl.addEventListener('close',()=>{if(pobs){pobs.disconnect();pobs=null}stopAuto();dl.innerHTML='';if(/^#\/w\//.test(location.hash))clearHash()});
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
if(matchMedia('(pointer:coarse)').matches){const cu=$('.cue');if(cu)cu.textContent='Tap a project to open it'}
root.classList.add('hv');
size();build();setF('all');
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(view==='home')size();else{W=innerWidth;H=innerHeight}},120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(view==='home')fit()});
addEventListener('load',()=>{if(view==='home')fit()});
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
