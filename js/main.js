/* main.js: layout code (covers, filters, project pages, hero, carousel, routing). Content lives in content.js. */

/* ---- Generative covers (swap for real stills or video posters) ---- */
const art=(p,i,n=0)=>{const src=n?(p.gal||[])[n-1]:p.img;if(src)return`<img src="${src}" alt="${p.t}" loading="lazy">`;const[b,a,c]=p.c,s=i*37%100,v=p.k=="video";let g;
if(p.k=="motion")g=`<circle cx="${130+s}" cy="190" r="120" fill="${a}"/><circle cx="${270-s/2}" cy="300" r="80" fill="none" stroke="${c}" stroke-width="14"/>`+[0,1,2,3,4].map(n=>`<rect x="${50+n*70}" y="${440-n*28}" width="16" height="16" transform="rotate(45 ${58+n*70} ${448-n*28})" fill="${c}"/>`).join("");
else if(p.k=="brand")g=`<rect x="70" y="110" width="260" height="260" rx="${s%2?130:30}" fill="${a}"/><text x="200" y="318" text-anchor="middle" font-size="230" font-weight="800" fill="${c}">${p.t[0]}</text>`;
else if(p.k=="graphic")g=`<text transform="translate(70 470) rotate(-90)" font-size="130" font-weight="800" textLength="400" lengthAdjust="spacingAndGlyphs" fill="${a}">${p.t.split(" ")[0]}</text><circle cx="290" cy="130" r="${50+s/3}" fill="${c}"/><rect x="250" y="270" width="110" height="14" fill="${a}"/><rect x="250" y="300" width="70" height="14" fill="${a}"/>`;
else g=`<circle cx="560" cy="170" r="150" fill="${a}"/><rect width="800" height="46" fill="#000" opacity=".8"/><rect y="454" width="800" height="46" fill="#000" opacity=".8"/><path d="M372 215l70 40-70 40z" fill="${c}"/><text x="30" y="438" font-size="24" fill="${c}">00:0${i%9}:12</text><rect x="30" y="476" width="740" height="3" fill="${c}" opacity=".4"/><rect x="${60+s*6}" y="468" width="3" height="19" fill="#FFC21A"/>`;
return`<svg viewBox="0 0 ${v?800:400} 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cover art for ${p.t}"><rect width="${v?800:400}" height="500" fill="${b}"/>${g}</svg>`};
const slug=p=>p.t.toLowerCase().replace(/&amp;/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const wide=p=>p.k=="video"||!!p.wide;
/* Frames: a work with a flip book and highlighted pages (hl) shows as several frames in the home reel and carousel; any other work is one frame. */
const frames=P.flatMap((p,i)=>p.book&&p.hl?p.hl.map(([n,t,c])=>({p,i,t,c,n,img:p.book[n-1],href:`#p-${slug(p)}/${n}`})):[{p,i,t:p.t,c:p.c[0],href:`#p-${slug(p)}`}]);
frames.forEach(f=>{if(f.img){const im=new Image();im.src=f.img;im.decode&&im.decode().catch(()=>{})}});
/* A work with a flip book shows its highlighted pages as a small flip book that turns on its own. */
const leaves=p=>`<span class="art lv" style="background:${p.hl[0][2]}">${p.hl.map(([n],k)=>`<img src="${p.book[n-1]}" alt="" style="z-index:${p.hl.length-k}" draggable="false"${k>1?' loading="lazy"':""}>`).join("")}</span>`;
const ftile=f=>`<li${f.img||wide(f.p)?` class="v${f.img?" b":""}"`:""}><a class="tile" href="${f.href}"><span class="art" style="background:${f.c}">${f.img?`<img src="${f.img}" alt="${f.p.t}, ${f.t}" loading="lazy" draggable="false">`:art(f.p,f.i)}</span><span class="cap"><span class="ti">${f.t}</span><span>${f.n?`${f.p.t}, page ${f.n}`:`${f.p.s}, ${f.p.y}`}</span></span></a></li>`;
const tile=(p,i)=>`<li${wide(p)?' class="v"':""}><a class="tile" href="#p-${slug(p)}">${p.book&&p.hl?leaves(p):`<span class="art" style="background:${p.c[0]}">${art(p,i)}</span>`}<span class="cap"><span class="ti">${p.t}</span><span>${p.s}, ${p.y}</span></span></a></li>`;

const page=i=>{const p=P[i],x=X[i]||[],d=D[p.k],g=G[p.k],q=P[(i+1)%P.length],fg=(c,n,k)=>`<figure class="${c}"><span class="art" style="background:${p.c[0]}">${art(p,i+n,n)}</span><figcaption>${g[k]}</figcaption></figure>`,
rows=(p.rows||[["The brief",x[0]],["The approach",x[1]],["The result",x[2]]]).map(([h,t])=>`<div class="ed"><h3>${h}</h3><p>${t}</p></div>`);
return`<section class="sec" style="padding-top:clamp(1rem,3vw,2rem)"><a class="back" href="#work">Back to works</a><h1 class="pj-h">${p.t}</h1>${p.book?bookHTML(p):`<span class="art pj-cover" style="background:${p.c[0]}">${art(p,i)}</span>`}
<dl class="facts"><div><dt>Discipline</dt><dd>${d.n}</dd></div><div><dt>Category</dt><dd>${p.s}</dd></div><div><dt>Year</dt><dd>${p.y}</dd></div><div><dt>Role</dt><dd>${p.r||d.r}</dd></div><div><dt>Tools</dt><dd>${p.tl}</dd></div></dl>
${p.note?`<p class="note">${p.note}</p>`:""}<p class="intro">${p.b}</p>
${p.book?rows.join(""):rows.slice(0,2).join("")+`<div class="gal">${fg("w",1,0)}${fg("h",2,1)}${fg("h",3,2)}</div>`+rows.slice(2).join("")}
${P.length>1?`<a class="nx" href="#p-${slug(q)}"><span>Next project</span><b>${q.t}</b></a>`:""}</section>`};

/* ---- Work filter ---- */
const $=s=>document.querySelector(s),S={d:"all",s:null};
function render(focus){
const L=P.map((p,i)=>[p,i]).filter(([p])=>(S.d=="all"||p.k==S.d)&&(!S.s||p.s==S.s)),solo=P.length<2;
$("#fl").style.display=$("#sl").style.display=solo?"none":"";$("#v-work").classList.toggle("solo",solo);$("#cnt").hidden=solo;
$(".lede").textContent=solo?"Select a project to read the full story.":"Filter by discipline, then by category. Select a project to read the full story.";
$("#fl").innerHTML=[["all","All works",P.length],...Object.keys(D).filter(k=>P.some(p=>p.k==k)).map(k=>[k,D[k].n,P.filter(p=>p.k==k).length])].map(([k,n,c])=>`<button data-f="${k}" aria-pressed="${S.d==k}">${n}<sup>${c}</sup></button>`).join("");
$("#sl").innerHTML=S.d=="all"?"":["",...D[S.d].s].map(s=>`<button data-s="${s}" aria-pressed="${(S.s||"")==s}">${s||"All "+D[S.d].n.toLowerCase()}</button>`).join("");
$("#gr").innerHTML=L.map(([p,i])=>tile(p,i)).join("");
$("#cnt").textContent=`Showing ${L.length} of ${P.length} projects`;
if(focus){const e=$(focus);e&&e.focus({preventScroll:true})}}

$("#dc").innerHTML=Object.keys(D).map(k=>`<div class="row"><h3>${D[k].n}</h3><div><p>${D[k].d}</p><p>${D[k].s.join(", ")}</p></div>${P.some(p=>p.k==k)?`<a href="#work" data-f="${k}">See ${D[k].n.toLowerCase()} work</a>`:""}</div>`).join("");
document.addEventListener("click",e=>{
const f=e.target.closest("[data-f]"),s=e.target.closest("[data-s]");
if(f){S.d=f.dataset.f;S.s=null;render(f.matches("button")?`[data-f="${S.d}"]`:"")}
else if(s){S.s=s.dataset.s||null;render(`[data-s="${s.dataset.s}"]`)}});
render();

/* ---- Flip-book tiles: every couple of seconds the top page turns; at the end the pages riffle back ---- */
function turnLeaves(){if(RM||document.hidden)return;
document.querySelectorAll(".lv").forEach(el=>{const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight||el.closest(".tile:hover,.tile:focus-visible"))return;
const im=[...el.children],n=im.length,g=im.findIndex(x=>!x.classList.contains("go"));
if(g<n-1){im[g].classList.add("go")}else{im.forEach((x,k)=>{x.style.transitionDelay=(n-2-k)*110+"ms";x.classList.remove("go")});setTimeout(()=>im.forEach(x=>x.style.transitionDelay=""),n*130+900)}})}
setInterval(turnLeaves,1900);

/* ---- Hero showreel: a timeline of your works drives the big preview. It autoplays; scrub it with the pointer or a finger; select a clip to open it. ---- */
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,f2=n=>String(n).padStart(2,"0"),N=frames.length,SEG=3000;
const hero=$("#top"),tml=$("#tml"),tr=$("#tr"),phd=$("#phd"),tc=$("#tc"),cv=$("#cv"),ht=$("#ht"),hm=$("#hm"),hgo=$("#hgo");
const lum=c=>{c=c.length==4?"#"+[...c.slice(1)].map(x=>x+x).join(""):c;const v=parseInt(c.slice(1),16);return(.299*(v>>16&255)+.587*(v>>8&255)+.114*(v&255))/255};
const plain=s=>s.replace(/&amp;/g,"&");
tr.innerHTML=frames.map(f=>`<a class="clp" href="${f.href}" aria-label="${f.p.t}, ${f.n?f.t+", page "+f.n:D[f.p.k].n+", "+f.p.y}" style="background:${f.c};color:${lum(f.c)>.55?"#0C0F2E":"#fff"};border-top:.3rem solid ${f.p.c[1]}"><span>${f.t}</span></a>`).join("");
const clips=[...tr.children];
$("#rl").innerHTML=Array.from({length:N*4+1},(_,k)=>{const M=k%4==0,x=k/(N*4)*100;return`<i${M?' class="M"':""} style="left:${x}%"></i>`+(M&&k<N*4?`<b style="left:${x}%">00:${f2(k/4*SEG/1000)}</b>`:"")}).join("");
const R={src:null,pos:0,tgt:0,act:-1,scrub:false,hov:false,fw:false,resume:0,vis:true,last:0,down:0,tcs:""};
/* d = direction of travel (1 forward, -1 back) for the wipe */
function show(i,d){
const f=frames[i],p=f.p,first=R.act<0,newWork=!first&&frames[R.act].i!==f.i,prevSrc=R.src;R.act=i;R.src=f.img||null;
const alt=plain(p.t)+(f.n?", "+f.t:"");
cv.className="cv"+(f.img?" b":wide(p)?" v":"");cv.href=f.href;
cv.innerHTML=f.img?`<img src="${f.img}" alt="${alt}" draggable="false">`:art(p,f.i);
ht.innerHTML=p.t;hm.textContent=f.n?`${f.t}, page ${f.n} of ${p.book.length}`:`${D[p.k].n}, ${p.s}, ${p.y}`;hgo.href=f.href;hgo.setAttribute("aria-label","View "+alt);
clips.forEach((c,j)=>{c.tabIndex=j==i?0:-1;j==i?c.setAttribute("aria-current","true"):c.removeAttribute("aria-current")});
if(RM||first)return;
const e="cubic-bezier(.2,.8,.2,1)";
if(f.img&&prevSrc){
/* page turn: going forward the old page lifts and swings away; going back the new page falls into place */
const mk=(s,c)=>`<img class="${c}" src="${s}" alt="" draggable="false">`;
cv.innerHTML=d>0?mk(f.img,"un")+mk(prevSrc,"ov"):mk(prevSrc,"un")+mk(f.img,"ov");
const ov=cv.lastChild,r=d>0?[0,-100]:[-100,0],sh=d>0?[1,.35]:[.35,1];
ov.animate([{transform:`perspective(1500px) rotateY(${r[0]}deg)`,filter:`brightness(${sh[0]})`},{transform:`perspective(1500px) rotateY(${r[1]}deg)`,filter:`brightness(${sh[1]})`}],{duration:750,easing:"cubic-bezier(.45,.05,.25,1)",fill:"forwards"}).onfinish=()=>{if(R.act===i)cv.innerHTML=`<img src="${f.img}" alt="${alt}" draggable="false">`}}
else cv.animate([{clipPath:d>0?"inset(0 0 0 100%)":"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],{duration:450,easing:e});
(newWork?[ht,hm]:[hm]).forEach(el=>el.animate([{opacity:0,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:400,easing:e}))}
function tick(now){
const dt=Math.min(64,now-(R.last||now));R.last=now;
if(R.vis&&hero.offsetHeight){
if(R.scrub)R.pos+=(R.tgt-R.pos)*(RM?1:.35);
else if(!RM&&!(R.hov||R.fw)&&now>R.resume){R.pos+=dt/(N*SEG);if(R.pos>=1)R.pos-=1}
const i=Math.min(N-1,Math.max(0,Math.floor(R.pos*N)));
if(i!==R.act)show(i,((R.act==N-1&&i==0&&!R.scrub)||i>R.act)?1:-1);
phd.style.transform=`translateX(${R.pos*tml.clientWidth}px)`;phd.classList.toggle("r",R.pos>.82);
const t=R.pos*N*SEG/1000,s=`00:${f2(Math.floor(t))}:${f2(Math.floor(t%1*24))}`;if(s!==R.tcs){R.tcs=s;tc.textContent=s}}
requestAnimationFrame(tick)}
const at=e=>{const r=tml.getBoundingClientRect();return Math.max(0,Math.min(.9999,(e.clientX-r.left)/r.width))};
tml.addEventListener("pointermove",e=>{R.tgt=at(e);R.scrub=true});
tml.addEventListener("pointerdown",e=>{R.down=e.clientX;R.tgt=at(e);R.scrub=true});
const endScrub=e=>{if(R.scrub){R.scrub=false;R.pos=R.tgt}if(e.pointerType!="mouse")R.resume=performance.now()+2500};
["pointerup","pointercancel","pointerleave"].forEach(t=>tml.addEventListener(t,endScrub));
tml.addEventListener("click",e=>{if(e.detail&&Math.abs(e.clientX-R.down)>6)e.preventDefault()},true);
hero.addEventListener("pointerenter",e=>{if(e.pointerType=="mouse")R.hov=true});
hero.addEventListener("pointerleave",()=>{if(R.hov){R.hov=false;R.resume=performance.now()+900}});
hero.addEventListener("focusin",e=>{R.fw=true;const i=clips.indexOf(e.target.closest(".clp"));if(i>=0)R.pos=R.tgt=(i+.5)/N});
hero.addEventListener("focusout",e=>{if(!hero.contains(e.relatedTarget)){R.fw=false;R.resume=performance.now()+900}});
tr.addEventListener("keydown",e=>{const d=e.key=="ArrowRight"?1:e.key=="ArrowLeft"?-1:0;const c=d&&clips[clips.indexOf(document.activeElement)+d];if(c){e.preventDefault();c.focus()}});
new IntersectionObserver(([e])=>{R.vis=e.isIntersecting}).observe(hero);
const heroReset=()=>{R.hov=R.fw=R.scrub=false;R.resume=performance.now()+600};
show(0,1);requestAnimationFrame(tick);

/* ---- Home works carousel: runs endlessly. Drag or swipe it, scroll the page to speed it up, hover to slow it. ---- */
const car=$("#car"),trk=$("#trk"),rep=Math.max(1,Math.ceil(8/frames.length)),setH=()=>`<ul class="set">${Array.from({length:rep},()=>frames).flat().map(ftile).join("")}</ul>`;
trk.innerHTML=setH()+setH();
trk.children[1].setAttribute("aria-hidden","true");trk.querySelectorAll(".set").forEach((s,k)=>s.querySelectorAll("li").forEach((li,j)=>{if(k==1||j>=frames.length)li.querySelector("a").tabIndex=-1;if(j>=frames.length)li.setAttribute("aria-hidden","true")}));
const spd=RM?0:-.06; /* pixels per millisecond; negative moves left */
let ux=0,v=spd,pu=0,drag=null,moved=0,hov=false,last=0,cvis=false,sy=scrollY;
function cl(now){const per=trk.children[0].offsetWidth,dt=Math.max(1,Math.min(50,now-(last||now)));last=now;
if(per){if(drag)v=Math.max(-3,Math.min(3,(ux-pu)/dt));
else{const tv=trk.querySelector(":focus-visible")?0:hov?spd*.25:spd;v+=(tv-v)*(1-Math.exp(-dt/450));ux+=v*dt}
pu=ux;trk.style.transform=`translate3d(${-((-ux%per+per)%per)}px,0,0)`}
requestAnimationFrame(cl)}
requestAnimationFrame(cl);
car.addEventListener("pointerdown",e=>{if(e.button==0){drag={x:e.clientX,u:ux};moved=0}});
addEventListener("pointermove",e=>{if(drag){const d=e.clientX-drag.x;moved=Math.max(moved,Math.abs(d));ux=drag.u+d}});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>{drag=null;setTimeout(()=>{moved=0},0)}));
car.addEventListener("click",e=>{if(moved>5){e.preventDefault();e.stopPropagation()}},true);
car.addEventListener("dragstart",e=>e.preventDefault());
car.addEventListener("pointerenter",e=>{hov=e.pointerType=="mouse"});
car.addEventListener("pointerleave",()=>{hov=false});
car.addEventListener("wheel",e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){ux-=e.deltaX;e.preventDefault()}},{passive:false});
car.addEventListener("focusin",e=>{const li=e.target.closest("li");if(!li)return;const r=li.getBoundingClientRect(),c=car.getBoundingClientRect();if(r.left<c.left)ux+=c.left-r.left+24;else if(r.right>c.right)ux-=r.right-c.right+24});
new IntersectionObserver(([e])=>{cvis=e.isIntersecting}).observe(car);
addEventListener("scroll",()=>{const d=scrollY-sy;sy=scrollY;if(!RM&&cvis)v=Math.max(-3,Math.min(3,v-d*.005))},{passive:true});

/* ---- Flip book: a work with a "book" list of page images gets a page-turning book on its project page. ---- */
const bookNames=p=>{const n={...p.pt};(p.toc||[]).forEach(([,l])=>l.forEach(([t,k])=>n[k]=t));return n};
function bookHTML(p){
const B=p.book,S=Math.ceil(B.length/2),nm=bookNames(p),max=B.length%2?S-1:S;
const face=(n,c)=>n>B.length?"":`<div class="fc ${c}"><img data-src="${B[n-1]}" alt="Page ${n}${nm[n]?": "+nm[n]:""}" draggable="false"></div>`;
const toc=(p.toc||[]).map(([h,l])=>`<div${l.length>10?' class="w"':""}><h3>${h}</h3><ul>${l.map(([t,n])=>`<li><button type="button" data-pg="${n}"><span>${t}</span><span>${n}</span></button></li>`).join("")}</ul></div>`).join("");
return`<div class="bkw"><div class="bk" id="bk" tabindex="0" role="group" aria-roledescription="flip book" aria-label="${plain(p.t)}, ${B.length} pages. Use the arrow keys to turn pages."><div class="bki" id="bki">${Array.from({length:S},(_,i)=>`<div class="sh">${face(2*i+1,"f")}${face(2*i+2,"b")}</div>`).join("")}</div></div>
<div class="bkc bkm"><button class="bb" id="bkp" type="button">Previous</button><button class="bb pri" id="bkx" type="button">Next</button><p class="bkl" id="bkl" aria-live="polite"></p><button class="bb" id="bkz" type="button">Enlarge</button>${p.pdf?`<a class="bb" href="${p.pdf}" download>Download PDF</a>`:""}</div>
<p class="mnote" id="bkn" hidden>Page-turn animation is off because this device has Reduce motion turned on. <button type="button">Play the animation anyway</button></p>
<input class="bks bkm" id="bks" type="range" min="0" max="${max}" value="0" aria-label="Turn to a spread">
${toc?`<nav class="toc bkm" aria-label="Jump to a page">${toc}</nav>`:""}
<dialog class="zm" id="bkd" aria-label="Enlarged pages"><button class="zx" type="button" data-close>Close</button><div class="zi" id="bkq"></div></dialog></div>`}
function initBook(p,open){
let rm=RM;
const B=p.book,N=B.length,S=Math.ceil(N/2),even=N%2==0,MAX=even?S:S-1,nm=bookNames(p),alt=n=>`Page ${n}${nm[n]?": "+nm[n]:""}`;
const bk=$("#bk"),bki=$("#bki"),sh=[...bki.children],prev=$("#bkp"),next=$("#bkx"),lab=$("#bkl"),sl=$("#bks"),dlg=$("#bkd"),zi=$("#bkq"),tocb=[...document.querySelectorAll(".toc button")];
const mq=matchMedia("(max-width:40rem)");
/* cur = spread on show (0 is the closed cover). On a phone one page shows at a time: pg is that page, and the spread is floor(pg/2). */
let cur=0,pg=1,one=mq.matches,tok=0;
const spread=c=>c==0?[1]:[2*c,2*c+1].filter(n=>n<=N);
const warm=(a=cur,z=cur)=>{for(let j=Math.max(0,Math.min(a,z)-2);j<=Math.min(S-1,Math.max(a,z)+2);j++)sh[j].querySelectorAll("img[data-src]").forEach(im=>{im.src=im.dataset.src;im.removeAttribute("data-src");im.decode().catch(()=>{})})};
const settle=()=>sh.forEach((s,i)=>{s.style.zIndex=i<cur?i+1:S-i;s.style.transitionDelay="0ms"});
function paint(){
sh.forEach((s,i)=>{s.classList.toggle("tn",i<cur);s.classList.toggle("cr",i===cur);s.classList.toggle("cl",i===cur-1)});
bki.classList.toggle("shut",!one&&cur==0);bki.classList.toggle("last",!one&&even&&cur==S);bki.classList.toggle("rt",one&&pg%2==1);
const pp=spread(cur);
lab.textContent=one?(pg==1?"Cover":`Page ${pg} of ${N}`):cur==0?"Cover":pp.length>1?`Pages ${pp[0]} and ${pp[1]} of ${N}`:`Page ${pp[0]} of ${N}`;
prev.disabled=one?pg==1:cur==0;next.disabled=one?pg==N:cur==MAX;
sl.min=0;sl.max=one?N-1:MAX;sl.value=one?pg-1:cur;sl.setAttribute("aria-label",one?"Turn to a page":"Turn to a spread");sl.setAttribute("aria-valuetext",lab.textContent);
tocb.forEach(b=>(one?+b.dataset.pg===pg:Math.floor(+b.dataset.pg/2)===cur)?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"))}
/* turn to spread n (and, on a phone, show page q). Several spreads at once riffle one after another. */
/* Paper: a sheet is cut into thin strips hinged to each other, so it can bend. It is built only while a sheet moves, lifts under the pointer or is dragged. */
const rigs=new Map(),cs=document.createElement("div");cs.className="cs";bki.appendChild(cs);
const BEND=52,rad=Math.PI/180,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;let raf=0,lt=0,drag=null,hov=null,wasAnim=false;
function mkRig(i,n,rest){const W=bki.offsetWidth/2,w=W/n,f=B[2*i],b=B[2*i+1],bg=(s,j)=>s?`background-image:url('${s}');background-size:${n*100}% 100%;background-position:${n>1?j/(n-1)*100:0}% 0`:"";
let h="",e="";for(let k=0;k<n;k++){h+=`<div class="st" style="left:${k?w:0}px;width:${w+.8}px"><div class="fa" style="${bg(f,k)}">${k?"":'<b class="gt"></b>'}<i></i></div><div class="fb" style="${bg(b,n-1-k)}">${k?"":'<b class="gt"></b>'}<i></i></div>`;e+="</div>"}
const el=document.createElement("div");el.className="rg";el.innerHTML=h+e;bki.appendChild(el);
return{i,el,st:[...el.querySelectorAll(".st")],n,w,a:rest,rest,mode:"pose",A0:rest,A1:rest,t0:0,D:1,bend:0,gam:1,pa:rest,pb:0,pg:1,drop:false,dg:false}}
const kick=()=>{if(!raf){lt=0;raf=requestAnimationFrame(rigTick)}};
/* a sheet held in a pose (lifted under the pointer, or dragged); null while it is being turned */
function hold(i,rest){let r=rigs.get(i);if(r){if(r.mode=="anim")return null;r.drop=false;return r}
const s=sh[i];s.style.transition="none";s.style.visibility="hidden";r=mkRig(i,14,rest);r.el.style.zIndex=290;rigs.set(i,r);return r}
const relax=r=>{if(r.mode=="pose"&&r!==(drag&&drag.r)){r.pa=r.rest;r.pb=0;r.pg=1;r.drop=true;kick()}};
const relaxAll=ex=>rigs.forEach(r=>{if(r!==ex)relax(r)});
function flip(i,dir,delay,D,n){const s=sh[i],A=dir>0?-180:0;let r=rigs.get(i);
s.style.transition="none";s.style.visibility="hidden";
if(r){r.mode="anim";r.drop=false;r.dg=false;r.A0=r.a;r.A1=A;r.D=Math.max(300,D*Math.abs(A-r.a)/180)}else{r=mkRig(i,n,dir>0?0:-180);r.mode="anim";r.A1=A;r.D=D;rigs.set(i,r)}
r.t0=performance.now()+delay;r.el.style.zIndex=300+Math.max(0,8-delay/100|0);kick()}
function endRig(r){r.el.remove();rigs.delete(r.i);const s=sh[r.i];s.style.zIndex=r.i<cur?r.i+1:S-r.i;s.style.visibility="";requestAnimationFrame(()=>{if(!rigs.has(r.i))s.style.transition=""})}
function rigTick(now){const dt=Math.min(50,now-(lt||now));lt=now;let lead=null,moving=false,anim=false;
for(const r of [...rigs.values()]){let a0,lift,settled=false;
if(r.mode=="anim"){anim=true;moving=true;if(now<r.t0){lead=lead||r;continue}
const p=Math.min(1,(now-r.t0)/r.D),sg=Math.min(1,Math.max(0,-(a0=r.A0+(r.A1-r.A0)*ease(p))/180)),dir=r.A1<r.A0?-1:1;r.a=a0;
r.bend+=(dir*BEND*Math.sin(Math.PI*sg)-r.bend)*(1-Math.exp(-dt/70));r.bend*=Math.min(1,(1-p)*8);r.gam+=(1-r.gam)*(1-Math.exp(-dt/120));
lift=Math.pow(Math.sin(Math.PI*sg),.7);r.fin=p>=1}
else{const k=1-Math.exp(-dt/(r.dg?45:110));r.a+=(r.pa-r.a)*k;r.bend+=(r.pb-r.bend)*k;r.gam+=(r.pg-r.gam)*k;a0=r.a;
if(Math.abs(r.pa-r.a)>.05||Math.abs(r.pb-r.bend)>.05||Math.abs(r.pg-r.gam)>.01)moving=true;
settled=r.drop&&Math.abs(r.a-r.rest)<.4&&Math.abs(r.bend)<.4}
let prev=0,x=0,last=a0;
r.st.forEach((el,k)=>{const ak=Math.max(-180,Math.min(0,a0+r.bend*Math.pow(k/r.n,r.gam)));el.style.transform=`rotateY(${(ak-prev).toFixed(2)}deg)`;prev=ak;last=ak;x+=r.w*Math.cos(ak*rad);el.style.setProperty("--d",(.55*Math.pow(1-Math.abs(Math.cos(ak*rad)),1.3)).toFixed(3))});
r.x=x/(r.n*r.w)*50+50;r.lift=lift!=null?lift:.8*Math.min(1,Math.abs(last-r.rest)/60);lead=lead||r;
if(r.mode=="anim"?r.fin:settled)endRig(r)}
if(lead&&lead.x!=null){const x=lead.x,o=(.42*lead.lift).toFixed(3),o3=(o*.3).toFixed(3);
cs.style.background=x>50?`linear-gradient(90deg,transparent 46%,rgba(0,0,0,${o}) 50%,rgba(0,0,0,${o3}) ${x}%,transparent ${x+4}%)`:`linear-gradient(90deg,transparent ${x-4}%,rgba(0,0,0,${o3}) ${x}%,rgba(0,0,0,${o}) 50%,transparent 54%)`}
bk.classList.toggle("busy",anim||!!drag);
if(anim)wasAnim=true;
if(moving)raf=requestAnimationFrame(rigTick);
else{raf=0;lt=0;if(!rigs.size)cs.style.background="none";
if(wasAnim){wasAnim=false;settle();if(hov)peekAt(hov.x,hov.y)}}}
/* hover: near a page's outer edge the page that would turn lifts and curls up, like a flip book about to be turned */
const geo=()=>{const r=bki.getBoundingClientRect();return{sx:r.left+r.width/2,W:r.width/2,t:r.top,b:r.bottom}};
const avail=side=>side>0?cur<MAX:cur>0;
const turning=()=>drag||[...rigs.values()].some(r=>r.mode=="anim");
function peekAt(x,y){hov={x,y};if(one||rm||turning())return;
const g=geo(),ux=(x-g.sx)/g.W,side=ux>0?1:-1,h=Math.min(1,Math.max(0,(Math.abs(ux)-.45)/.45));
if(Math.abs(ux)>1||y<g.t||y>g.b||!avail(side)||h<.02){relaxAll();return}
const r=hold(side>0?cur:cur-1,side>0?0:-180);if(!r)return;relaxAll(r);
const e=h*h*(3-2*h);r.pa=side>0?-(2+15*e):-178+15*e;r.pb=side>0?-(8+50*e):8+50*e;r.pg=1.7;r.dg=false;kick()}
/* drag: the page follows the pointer; let go past the middle, or flick, and it turns over, otherwise it falls back */
function startDrag(e){const g=geo(),ux=(x0-g.sx)/g.W,side=ux>0?1:-1;if(Math.abs(ux)>1||!avail(side))return;
const r=hold(side>0?cur:cur-1,side>0?0:-180);if(!r)return;relaxAll(r);
drag={r,side,W:g.W,x:x0,af:side>0?0:-180};r.dg=true;try{bk.setPointerCapture(e.pointerId)}catch(_){}
bk.classList.add("dg","busy")}
function moveDrag(e){const d=drag,u=Math.max(-1,Math.min(1,d.side+(e.clientX-d.x)/d.W)),af=-Math.acos(u)/rad,t=-af/180,r=d.r;
d.af=af;r.pa=af*(.6+.4*t*t);r.pb=af-r.pa;r.pg=1.5;kick()}
function endDrag(){const d=drag,r=d.r,t=-d.af/180,a=vs[0],b=vs[vs.length-1],vx=a&&b?(b[0]-a[0])/Math.max(1,b[1]-a[1]):0;
let done=d.side>0?t>.4||vx<-.4:t<.6||vx>.4;if(d.side>0&&vx>.4||d.side<0&&vx<-.4)done=false;
drag=null;r.dg=false;bk.classList.remove("dg");if(done)go(cur+d.side);else{relax(r);kick()}}
function go(n,q){n=Math.max(0,Math.min(MAX,n));if(q==null)q=n==0?1:2*n;q=Math.max(1,Math.min(N,q));
if(n===cur){if(q!==pg){pg=q;bki.style.transitionDuration=rm?"0ms":".6s";paint()}return}
const a=cur,steps=Math.abs(n-a);
if(!rm&&steps<=4&&bki.offsetWidth){
/* paper turn: each sheet bends as it swings; several at once ripple one after another */
const D=steps>1?800:1000,gap=steps>1?140:0,strips=steps>1?10:14;
cur=n;pg=q;bk.classList.add("busy");bki.style.transitionDuration=(D+(steps-1)*gap)+"ms";
Array.from({length:steps},(_,k)=>n>a?a+k:a-1-k).forEach((i,k)=>flip(i,n>a?1:-1,k*gap,D,strips));
relaxAll();paint();warm(a,n);return}
[...rigs.values()].forEach(endRig);drag=null;
const dur=rm?0:steps>1?600:900,gap=rm?0:steps>1?70:0;
const order=Array.from({length:steps},(_,k)=>n>a?a+k:a-1-k);
order.forEach((i,k)=>{const s=sh[i];s.style.transitionDuration=dur+"ms";s.style.transitionDelay=k*gap+"ms";s.style.zIndex=200+k;s.classList.add("mv");setTimeout(()=>s.classList.remove("mv"),k*gap+dur*.5)});
bki.style.transitionDuration=dur+"ms";
cur=n;pg=q;bk.classList.add("busy");paint();warm(a,n);
const t=++tok;setTimeout(()=>{if(t===tok){settle();bk.classList.remove("busy")}},dur+steps*gap+80)}
const to=q=>{q=Math.max(1,Math.min(N,q));go(Math.floor(q/2),q)};
const step=d=>one?to(pg+d):go(cur+d);
prev.onclick=()=>step(-1);next.onclick=()=>step(1);sl.oninput=()=>one?to(+sl.value+1):go(+sl.value);
$("#bkz").onclick=()=>{zi.innerHTML=(one?[pg]:spread(cur)).map(n=>`<img src="${B[n-1]}" alt="${alt(n)}">`).join("");dlg.showModal()};
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest("[data-close]"))dlg.close()});
const toc=document.querySelector(".toc");
if(toc)toc.addEventListener("click",e=>{const b=e.target.closest("[data-pg]");if(b){one?to(+b.dataset.pg):go(Math.floor(+b.dataset.pg/2));bk.scrollIntoView({block:"center",behavior:rm?"auto":"smooth"})}});
bk.addEventListener("keydown",e=>{const d={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();step(d)}else if(e.key=="Home"){e.preventDefault();to(1)}else if(e.key=="End"){e.preventDefault();to(N)}});
let x0=null,mv=0,vs=[];
bk.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;mv=0;vs=[[e.clientX,e.timeStamp]]});
bk.addEventListener("pointermove",e=>{
if(e.pointerType=="mouse")hov={x:e.clientX,y:e.clientY};
if(x0!=null){mv=Math.max(mv,Math.abs(e.clientX-x0));vs.push([e.clientX,e.timeStamp]);if(vs.length>6)vs.shift();
if(!drag&&!one&&!rm&&mv>8)startDrag(e);if(drag)moveDrag(e);return}
if(e.pointerType=="mouse")peekAt(e.clientX,e.clientY)});
bk.addEventListener("pointerup",e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;
if(drag){endDrag();return}
if(Math.abs(d)>45)step(d<0?1:-1);
else if(mv<10){const r=bk.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;
if(one)step(f<.35?-1:1);else step(cur==0?1:even&&cur==S?-1:f<.5?-1:1)}});
bk.addEventListener("pointercancel",()=>{x0=null;if(drag){const r=drag.r;drag=null;r.dg=false;bk.classList.remove("dg");relax(r)}});
bk.addEventListener("pointerleave",e=>{if(e.pointerType=="mouse"&&!drag){hov=null;relaxAll()}});
mq.onchange=()=>{one=mq.matches;pg=cur==0?1:2*cur;bki.style.transitionDuration="0ms";paint()};
settle();paint();warm();
/* Show the book off once: when it scrolls into view it turns a few pages by itself. Touching it stops that. */
const wrap=bk.closest(".bkw");let touched=!!open||rm,t0=0;
const stop=()=>{touched=true;clearTimeout(t0)};
["pointerdown","keydown","input"].forEach(ev=>wrap.addEventListener(ev,stop,true));
const peek=k=>{if(touched||k>=3)return;step(1);t0=setTimeout(()=>peek(k+1),1500)};
if(!touched)new IntersectionObserver(([e],io)=>{if(e.isIntersecting){io.disconnect();t0=setTimeout(()=>peek(0),700)}},{threshold:.6}).observe(bk);
const mn=$("#bkn");if(rm&&mn){mn.hidden=false;mn.querySelector("button").onclick=()=>{rm=false;document.documentElement.classList.add("mo");mn.hidden=true;bk.focus({preventScroll:true})}}
return{to}}

/* ---- Two views: home, and #work as its own page ---- */
const base=document.title;let book=null;
function route(){const[id,pn]=location.hash.slice(1).split("/"),pi=P.findIndex(p=>"p-"+slug(p)==id),w=id=="work",el=id&&document.getElementById(id),home=!w&&pi<0;
$("#v-home").hidden=!home;$("#v-work").hidden=!w;$("#v-proj").hidden=pi<0;
if(pi>=0){$("#v-proj").innerHTML=page(pi);if(P[pi].book)book=initBook(P[pi],+pn||0)}
document.title=pi>=0?P[pi].t.replace(/&amp;/g,"&")+" | Dhawal":w?"Works | Dhawal":base;
home?$("#nw").removeAttribute("aria-current"):$("#nw").setAttribute("aria-current","page");
if(home)heroReset();
if(home&&el)el.scrollIntoView();else scrollTo(0,0);
if(pi>=0&&+pn&&P[pi].book){book.to(+pn);$("#bk").scrollIntoView({block:"center"})}}
addEventListener("hashchange",route);
route();
