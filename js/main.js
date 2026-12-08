/* main.js: layout code (covers, filters, project pages, hero, routing). Content lives in content.js. */

/* ---- Generative covers (swap for real stills or video posters) ---- */
const art=(p,i,n=0)=>{const src=n?(p.gal||[])[n-1]:p.img;if(src)return`<img src="${src}" alt="${p.t}" loading="lazy">`;const[b,a,c]=p.c,s=i*37%100,v=p.k=="video";let g;
if(p.k=="motion")g=`<circle cx="${130+s}" cy="190" r="120" fill="${a}"/><circle cx="${270-s/2}" cy="300" r="80" fill="none" stroke="${c}" stroke-width="14"/>`+[0,1,2,3,4].map(n=>`<rect x="${50+n*70}" y="${440-n*28}" width="16" height="16" transform="rotate(45 ${58+n*70} ${448-n*28})" fill="${c}"/>`).join("");
else if(p.k=="brand")g=`<rect x="70" y="110" width="260" height="260" rx="${s%2?130:30}" fill="${a}"/><text x="200" y="318" text-anchor="middle" font-size="230" font-weight="800" fill="${c}">${p.t[0]}</text>`;
else if(p.k=="graphic")g=`<text transform="translate(70 470) rotate(-90)" font-size="130" font-weight="800" textLength="400" lengthAdjust="spacingAndGlyphs" fill="${a}">${p.t.split(" ")[0]}</text><circle cx="290" cy="130" r="${50+s/3}" fill="${c}"/><rect x="250" y="270" width="110" height="14" fill="${a}"/><rect x="250" y="300" width="70" height="14" fill="${a}"/>`;
else g=`<circle cx="560" cy="170" r="150" fill="${a}"/><rect width="800" height="46" fill="#000" opacity=".8"/><rect y="454" width="800" height="46" fill="#000" opacity=".8"/><path d="M372 215l70 40-70 40z" fill="${c}"/><text x="30" y="438" font-size="24" fill="${c}">00:0${i%9}:12</text><rect x="30" y="476" width="740" height="3" fill="${c}" opacity=".4"/><rect x="${60+s*6}" y="468" width="3" height="19" fill="#FFC21A"/>`;
return`<svg viewBox="0 0 ${v?800:400} 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cover art for ${p.t}"><rect width="${v?800:400}" height="500" fill="${b}"/>${g}</svg>`};
const slug=p=>p.t.toLowerCase().replace(/&amp;/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const wide=p=>p.k=="video"||!!p.wide;
const tile=(p,i)=>{const c=p.book?"v b":wide(p)?"v":"";return`<li${c?` class="${c}"`:""}><a class="tile" href="#p-${slug(p)}"><span class="art" style="background:${p.c[0]}">${art(p,i)}</span><span class="cap"><span class="ti">${p.t}</span><span>${p.s}, ${p.y}</span></span></a></li>`};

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

/* ---- Hero: a playhead follows the pointer and swells the name in weight. It sweeps across once when the page opens. ---- */
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,f2=n=>String(n).padStart(2,"0"),plain=s=>s.replace(/&amp;/g,"&");
const hero=$("#top"),nm=$("#nm"),ph=$("#ph"),tc=$("#tc"),Ls=[...nm.querySelectorAll(".l")];
$("#hn").innerHTML=Object.keys(D).map(k=>P.some(p=>p.k==k)?`<a href="#work" data-f="${k}">${D[k].n}</a>`:`<span>${D[k].n}</span>`).join("");
let cur=RM?.5:0,tgt=.5,intro=!RM,t0=0,raf=0;
function draw(){const W=nm.clientWidth;if(!W)return;const x=cur*W,R=W*.3;ph.style.transform=`translateX(${x}px)`;
Ls.forEach(l=>{const c=l.offsetLeft-nm.offsetLeft+l.offsetWidth/2,e=1-Math.min(1,Math.abs(c-x)/R);l.style.fontWeight=Math.round(200+600*e*e*(3-2*e))});
const t=Math.max(0,Math.min(1,cur))*10;tc.textContent=`00:${f2(Math.floor(t))}:${f2(Math.floor(t%1*24))}`}
function tick(now){raf=0;
if(intro){t0=t0||now;const p=Math.min(1,(now-t0)/2400);cur=-.05+1.1*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2);if(p==1)intro=false}
else{cur+=(tgt-cur)*(RM?1:.08);if(Math.abs(tgt-cur)<.0005)cur=tgt}
draw();if(intro||cur!=tgt)raf=requestAnimationFrame(tick)}
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
hero.addEventListener("pointermove",e=>{const r=nm.getBoundingClientRect();tgt=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));go()});
addEventListener("resize",draw);
const heroReset=()=>{intro=!RM;t0=0;cur=RM?.5:0;draw();go()};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);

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
$("#v-home").hidden=!home;document.body.classList.toggle("hm",home);$("#v-work").hidden=!w;$("#v-proj").hidden=pi<0;
if(pi>=0){$("#v-proj").innerHTML=page(pi);if(P[pi].book)book=initBook(P[pi],+pn||0)}
document.title=pi>=0?P[pi].t.replace(/&amp;/g,"&")+" | Dhawal":w?"Works | Dhawal":base;
home?$("#nw").removeAttribute("aria-current"):$("#nw").setAttribute("aria-current","page");
if(home)heroReset();
if(home&&el)el.scrollIntoView();else scrollTo(0,0);
if(pi>=0&&+pn&&P[pi].book){book.to(+pn);$("#bk").scrollIntoView({block:"center"})}}
addEventListener("hashchange",route);
route();
