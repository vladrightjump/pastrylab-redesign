/* Glazura: hold to pour, scroll to flood, and every drip on the page leans towards the pointer. */
(()=>{const{clamp,lerp,smooth,spring,loop,prog,enter,still}=M,{$,want}=PL,q=(s,r=document)=>[...r.querySelectorAll(s)];
const NAME={mango:'mango',ciocolata:'ciocolată',visina:'vișină',fistic:'fistic',afine:'afine',caramel:'caramel'},HEX={mango:'#ffa50f',ciocolata:'#43190f',visina:'#b0122f',fistic:'#9dbb45',afine:'#43318f',caramel:'#d97b22'};
const seed=i=>{const s=Math.sin(i*78.233+1.7)*43758.5453;return s-Math.floor(s)};
/* where each drip hangs: uneven widths, so no two edges look stamped. [centre, width] as fractions */
const spots={},spot=n=>spots[n]||=(()=>{const w=Array.from({length:n},(_,i)=>.55+seed(i*3+n)*1.1),t=w.reduce((a,b)=>a+b);let x=0;return w.map(v=>{const r=[(x+v/2)/t,v/t];x+=v;return r})})();
/* a glazed edge: b base line, L lengths. Long drips get a thin neck and a heavy bead, short ones stay a swell */
const edge=(W,b,L,up=-9000)=>{const n=L.length,S=spot(n);let d=`M${W} ${up}V${b}`,h='';const f=x=>x.toFixed(1);
 for(let i=n-1;i>=0;i--){const c=S[i][0]*W,w=S[i][1]*W,r=Math.min(w*.3,W/n*(.2+.12*seed(i+5))),l=Math.max(r*.5,L[i]),nk=r*lerp(1,.62,smooth(r*1.5,r*7,l)),s=Math.min(w*.55,l*.55),y=b+l,q=(w/2-nk)*.42;
  d+=`C${f(c+nk+q)} ${f(b)} ${f(c+nk)} ${f(b+s*.3)} ${f(c+nk)} ${f(b+s)}C${f(c+nk)} ${f(lerp(b+s,y,.6))} ${f(c+r)} ${f(y-r*1.1)} ${f(c+r)} ${f(y)}C${f(c+r)} ${f(y+r*.6)} ${f(c+r*.55)} ${f(y+r*1.06)} ${f(c)} ${f(y+r*1.06)}C${f(c-r*.55)} ${f(y+r*1.06)} ${f(c-r)} ${f(y+r*.6)} ${f(c-r)} ${f(y)}C${f(c-r)} ${f(y-r*1.1)} ${f(c-nk)} ${f(lerp(b+s,y,.6))} ${f(c-nk)} ${f(b+s)}C${f(c-nk)} ${f(b+s*.3)} ${f(c-nk-q)} ${f(b)} ${f(c-w/2)} ${f(b)}`;
  if(l>r*2.4)h+=`M${f(c-r*.52)} ${f(y-r*.75)}C${f(c-r*.7)} ${f(y-r*.2)} ${f(c-r*.68)} ${f(y+r*.25)} ${f(c-r*.42)} ${f(y+r*.55)}`}return[d+`V${up}Z`,h]};
/* the same edge as thick, lit liquid (licoare.js). The canvas takes the place of the flat SVG */
const beads=(W,b,L)=>{const n=L.length,S=spot(n);return L.map((l,i)=>{const w=S[i][1]*W,r=Math.min(w*.32,W/n*(.2+.12*seed(i+5)));return[S[i][0]*W,r*lerp(1,.6,smooth(r*1.5,r*7,l)),b+Math.max(r*.2,l),r]})};
const wet=svg=>{if(!window.Licoare)return null;const c=document.createElement('canvas');c.className=svg.getAttribute('class')+' lic';c.setAttribute('aria-hidden','true');svg.after(c);svg.style.visibility='hidden';const d=svg.querySelector('.d');let col='';const look=()=>col=getComputedStyle(d).fill;look();return{c,look,draw:(w,h,b,L)=>Licoare.draw(c,{w,h,base:b,drips:beads(w,b,L),col})}};
/* hero */
const sec=document.querySelector('.toarna'),tort=$('tort'),G=Glaze(tort,$('gl'),M),g0=()=>document.querySelector('[name=gl]:checked').value;
let auto=null,held=false,touched=false,age=0;
const theme=v=>{document.body.dataset.g=v;document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).getPropertyValue('--pg');G?.setCol(HEX[v])};
const sweep=()=>{if(!G)return;if(still.matches)return G.fill();auto={t:0}};
q('[name=gl]').forEach(i=>i.onchange=()=>{theme(i.value);touched=true;sweep()});$('sweep').onclick=()=>{touched=true;sweep()};$('vreau').onclick=()=>want('Entremet',undefined,'cu glazură de '+NAME[g0()]);
const hot=window.claude?.hot;
if(G){const ux=e=>{const b=tort.getBoundingClientRect();return G.u((e.clientX-b.left)/b.width)};
 tort.addEventListener('pointerdown',e=>{if(e.button)return;held=true;touched=true;auto=null;try{tort.setPointerCapture(e.pointerId)}catch{}G.stream(true,ux(e));if(still.matches){G.pour(ux(e),1.2,.3);for(let i=0;i<120;i++)G.step(.03)}});
 tort.addEventListener('pointermove',e=>held&&G.stream(true,ux(e)));for(const n of['pointerup','pointercancel','lostpointercapture'])tort.addEventListener(n,()=>{held=false;G.stream(false)});
 tort.addEventListener('contextmenu',e=>held&&e.preventDefault());
 if(still.matches)setTimeout(()=>G.fill(),600);
 loop(sec,dt=>{if(still.matches)return;age+=dt;if(!touched&&!auto&&age>.7){touched=true;auto={t:0,first:true}}
  if(held)G.pour(G.x,dt*2.6);
  if(auto){auto.t+=dt/1.7;const k=auto.t,x=lerp(-.95,.95,k<1?k*k*(3-2*k):1);if(k<1){G.stream(true,x);G.pour(x,Math.abs(x-(auto.x??-.95))*(auto.first?2.3:3.2),.16);auto.x=x}else{G.stream(false);auto=null}}
  const p=prog(sec);if(p>.04)G.finish(clamp(p*2.6));G.step(dt)});
}
/* scroll floods the screen with the chosen glaze; the next section (pulled up 70vh) rises as soon as the flood is done */
const bar=o=>document.querySelector('.top').style.setProperty('--hc',o?'var(--in)':'var(--on)');
const val=$('val'),vd=val.querySelector('.d'),vl=val.querySelector('.l'),vw=wet(val),fl=spring(0,120,24);
if(!still.matches)loop(sec,dt=>{fl.to=prog(sec);const p=fl.step(dt),W=val.clientWidth,H=val.clientHeight,n=W<700?5:11,z=1-.7*innerHeight/(sec.offsetHeight-innerHeight)+.17;(vw?vw.c:val).style.visibility=p>.16?'visible':'hidden';if(p<=.16){bar(0);return}const k=clamp((p-.16)/(z-.16)),b=lerp(-.12,1.12,k*k*(3-2*k))*H,L=Array.from({length:n},(_,i)=>H*(.06+.42*seed(i))*Math.sin(Math.PI*clamp(k*.92+.06)));if(vw){vw.look();vw.draw(W,H,b,L)}else{const[d,h]=edge(W,b,L);vd.setAttribute('d',d);vl.setAttribute('d',h)}bar(b>10);
 tort.style.transform=`translate3d(0,${p*-26}px,0)`});
/* drips between sections: they grow as you arrive and stretch near the pointer */
let mx=-1e4,my=-1e4;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});
q('.drip').forEach((s,z)=>{const D=s.querySelector('.d'),Lh=s.querySelector('.l'),n=()=>innerWidth<700?5:12,wt=wet(s);let sp=[],was='';const run=dt=>{const W=s.clientWidth,m=n();if(sp.length!==m)sp=Array.from({length:m},()=>spring(20,46,6.5));const b=s.getBoundingClientRect(),k=still.matches?1:clamp((innerHeight-b.top)/(innerHeight*.75));const L=sp.map((x,i)=>{const c=spot(m)[i][0]*W,near=Math.exp(-(((mx-c)/(W/m*1.3))**2))*(Math.abs(my-b.top-80)<260?1:0);x.to=(26+seed(i+z*20)*W*(W<700?.26:.1))*k+near*70;return x.step(dt)});if(wt){wt.look();const now=W+getComputedStyle(D).fill+L.map(v=>v.toFixed(1));if(now!==was){was=now;wt.draw(W,300,0,L)}}else{const[d,h]=edge(W,0,L,-3);D.setAttribute('d',d);Lh.setAttribute('d',h)}};loop(s,run,'200px')});
/* entremet: the next one pours down over the last */
const top_=$('topeste');let run=0;q('[name=en]').forEach(i=>{new Image().src=`img/entremet-${i.value}.jpg`;i.onchange=()=>{const a=new Image;a.src=`img/entremet-${i.value}.jpg`;a.alt=top_.firstElementChild.alt;if(still.matches){top_.replaceChildren(a);return}const W=top_.clientWidth,H=top_.clientHeight,n=W<700?5:10,cv=window.Licoare&&document.createElement('canvas');run++;const me=run;if(cv){cv.style.cssText='position:absolute;inset:0;width:100%;height:100%'}else a.style.clipPath='path("M0 0")';
 const pour=()=>{if(me!==run)return;top_.append(cv||a);const t0=performance.now(),go=t=>{if(me!==run){cv&&cv.remove();return}const k=clamp((t-t0)/1500),e=k<.5?4*k*k*k:1-(-2*k+2)**3/2,b=lerp(-H*.25,H*1.12,e),L=Array.from({length:n},(_,j)=>H*(.1+.5*seed(j+i.value.length*9))*Math.sin(Math.PI*clamp(k*1.02+.02)));
  if(cv){const o={w:W,h:H,base:b,drips:beads(W,b,L),col:'#ffffff'};Licoare.draw(cv,{...o,mode:1});const x=cv.getContext('2d'),s=Math.max(cv.width/a.naturalWidth,cv.height/a.naturalHeight),w=a.naturalWidth*s,h=a.naturalHeight*s;x.globalCompositeOperation='source-in';x.drawImage(a,(cv.width-w)/2,(cv.height-h)/2,w,h);x.globalCompositeOperation='source-over';Licoare.draw(cv,{...o,mode:2,over:true})}else a.style.clipPath=`path("${edge(W,b,L,-900)[0]}")`;
  if(k<1)requestAnimationFrame(go);else{a.style.clipPath='';top_.replaceChildren(a)}};requestAnimationFrame(go)};a.decode().then(pour,pour)}});
$('env').onclick=()=>want('Entremet',document.querySelector('[name=en]:checked').dataset.f,'');
/* flavours: strips that widen under the pointer, like a fan */
const fan=$('evantai'),B=q('button',fan),wS=B.map((_,i)=>spring(i?1:4.6,90,17));let act=0,down=false;
const pick=i=>{if(i===act)return;act=i;wS.forEach((s,j)=>s.to=j===i?5.4:Math.abs(j-i)===1?1.35:.9);if(still.matches)lay(0)};
const lay=dt=>{const v=innerWidth<=820,S=v?fan.clientHeight:fan.clientWidth;let t=0;const w=wS.map(s=>{const x=Math.max(.2,s.step(dt));t+=x;return x});let a=0;B.forEach((b,i)=>{const z=w[i]/t*S,gap=i<9?2:0,img=b.firstElementChild,sp=b.lastElementChild,o=clamp((w[i]-2.2)/2.4);const big=v?img.offsetHeight:img.offsetWidth;b.style.clipPath=v?`inset(${a}px 0 ${S-a-z+gap}px 0)`:`inset(0 ${S-a-z+gap}px 0 ${a}px)`;
 const off=a+z/2-big/2,sc=Math.max(1,z/big);img.style.transform=v?`translate3d(0,${off}px,0) scale(${sc})`:`translate3d(${off}px,0,0) scale(${sc})`;sp.style.opacity=o;b.style.setProperty('--o',o);sp.style.transform=v?`translate3d(0,${a+z-S}px,0)`:`translate3d(${a}px,0,0)`;a+=z})};
pick(-1);act=0;wS.forEach((s,j)=>{s.x=s.to=j?j===1?1.35:.9:5.4});lay(0);
const over=e=>{const b=fan.getBoundingClientRect(),v=innerWidth<=820,p=v?e.clientY-b.top:e.clientX-b.left,S=v?b.height:b.width;let a=0;const t=wS.reduce((s,x)=>s+x.x,0);for(let i=0;i<B.length;i++){a+=wS[i].x/t*S;if(p<=a){pick(i);break}}};
fan.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||down)over(e)});B.forEach((b,i)=>{b.onfocus=()=>b.matches(':focus-visible')&&pick(i);b.onclick=e=>{if(e.detail===0||i===act&&!b.dataset.fresh)want('Clasic',b.dataset.f,'');};b.addEventListener('pointerdown',e=>{b.dataset.fresh=i===act?'':'1';if(e.pointerType!=='mouse'||i!==act)over(e)})});
loop(fan,lay);addEventListener('resize',()=>lay(0));
/* jelly bento: 96 radii on springs, poke it anywhere */
const J=$('jeleu'),jp=[...J.querySelectorAll('path')],NN=96,R=Array.from({length:NN},()=>spring(150,150,7.5));
/* heart curve resampled by angle */
const HR=(()=>{const o=Array(NN).fill(0);for(let i=0;i<4000;i++){const t=i/4000*2*Math.PI,x=16*Math.sin(t)**3,y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))-1.5;const k=Math.round(((Math.atan2(y,x)/(2*Math.PI))%1+1)*NN)%NN;o[k]=Math.hypot(x,y)*11}return o.map((v,i)=>v||(o[(i+NN-1)%NN]+o[(i+1)%NN])/2)})();
const SH={stea:a=>{const k=Math.cos(5*(a+Math.PI/2));return 138+46*Math.sign(k)*Math.abs(k)**.8},inima:a=>HR[Math.round(((a/(2*Math.PI))%1+1)*NN)%NN],floare:a=>152+30*Math.cos(6*a),patrat:a=>150*(Math.abs(Math.cos(a))**5+Math.abs(Math.sin(a))**5)**(-1/5)};
const FO={stea:[500,'410 g'],inima:[500,'410 g'],floare:[550,'480 g'],patrat:[650,'600 g']},FN={stea:'stea',inima:'inimă',floare:'floare',patrat:'pătrat'};
const shape=n=>R.forEach((r,i)=>{r.to=SH[n](i/NN*2*Math.PI);if(!still.matches)r.v+=Math.sin(i*.9)*120});R.forEach((r,i)=>r.x=r.to=SH.stea(i/NN*2*Math.PI));
const jd=dt=>{for(let i=0;i<NN;i++){const a=R[(i+NN-1)%NN],b=R[(i+1)%NN];if(!still.matches)R[i].v+=((a.x-a.to)+(b.x-b.to)-2*(R[i].x-R[i].to))*70*dt}const pt=R.map((r,i)=>{r.step(dt);const a=i/NN*2*Math.PI;return[r.x*Math.cos(a),r.x*Math.sin(a)]});let d='';pt.forEach((p,i)=>{const n=pt[(i+1)%NN],mx=(p[0]+n[0])/2,my=(p[1]+n[1])/2;d+=(i?'Q'+p[0].toFixed(1)+' '+p[1].toFixed(1)+' ':'M')+mx.toFixed(1)+' '+my.toFixed(1)});const f=pt[0],s=pt[1];const D=d+`Q${f[0].toFixed(1)} ${f[1].toFixed(1)} ${((f[0]+s[0])/2).toFixed(1)} ${((f[1]+s[1])/2).toFixed(1)}Z`;jp.forEach(p=>p.setAttribute('d',D))};
jd(0);let quiet=0;loop(J,dt=>{const e=R.reduce((s,r)=>s+Math.abs(r.v)+Math.abs(r.x-r.to),0);if(e<3)return;jd(dt)});
let jx=null;const poke=e=>{const b=J.getBoundingClientRect(),k=460/Math.min(b.width,b.height),x=(e.clientX-b.left-b.width/2)*k,y=(e.clientY-b.top-b.height/2)*k,a=Math.atan2(y,x),r=Math.hypot(x,y),sp=jx?Math.hypot(e.clientX-jx[0],e.clientY-jx[1]):0;jx=[e.clientX,e.clientY];if(still.matches)return;R.forEach((q,i)=>{const da=Math.atan2(Math.sin(i/NN*6.2832-a),Math.cos(i/NN*6.2832-a)),w=Math.exp(-da*da*7);if(r<q.x+20)q.v-=w*(q.x+20-r)*(e.type==='pointerdown'?7:Math.min(1.6,sp*.09))});$('lumina').style.transform=`translate(${clamp(x*.35,-50,50)}px,${clamp(y*.2,-20,30)}px)`};
J.addEventListener('pointermove',poke);J.addEventListener('pointerdown',poke);
let bp=500,br=0;q('[name=fo]').forEach(i=>i.onchange=()=>{shape(i.value);if(still.matches)jd(0);$('bg').textContent=FO[i.value][1];const a=bp,z=FO[i.value][0],t0=performance.now();bp=z;cancelAnimationFrame(br);const go=t=>{const k=still.matches?1:Math.min(1,(t-t0)/400);$('bpret').textContent=Math.round(lerp(a,z,1-(1-k)**4)/5)*5+' lei';if(k<1)br=requestAnimationFrame(go)};go(t0)});
$('bev').onclick=()=>{const f=document.querySelector('[name=fo]:checked').value;want('Bento',undefined,'entremet în formă de '+FN[f],FO[f])};
if(!still.matches){
 const cols=q('#col3>div');loop($('col3'),()=>{const k=enter($('col3'));cols.forEach((c,i)=>{c.style.transform=`translate3d(0,${lerp(1,-1,k)*[0,.09,.045][i]*innerHeight}px,0)`})});
 const li=q('.cursuri li');loop(document.querySelector('.cursuri'),()=>li.forEach((l,i)=>{const b=l.parentElement.getBoundingClientRect(),k=clamp((innerHeight*1.02-(b.top+i*b.height/5))/(innerHeight*.42)),e=1-(1-k)**3,v=innerWidth>820;l.style.transform=`translate3d(${(1-e)*(v?26:9)*(i%2?1:-1)+i*(v?5.2:0)}vw,0,0)`}));
 /* powdered sugar that the pointer can blow */
 const z=$('zahar'),cv=z.querySelector('canvas'),x=cv.getContext('2d'),D=[];let ox=0,wind=0,wy=0;z.addEventListener('pointermove',e=>{const b=z.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;for(const p of D){const dx=p.x-X,dy=p.y-Y,d=dx*dx+dy*dy;if(d<16e3){const f=(1-d/16e3)*2.2;p.vx+=(e.movementX||0)*f*.9;p.vy+=(e.movementY||0)*f*.5}}});
 loop(z,(dt,t)=>{const W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}while(D.length<(W<700?170:420))D.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,s:Math.random()**2*2.6+.5});x.clearRect(0,0,W,H);x.fillStyle='#fff';for(const p of D){p.vx+=(Math.sin(t/900+p.y*.01+p.s)*9-p.vx)*dt*1.6;p.vy+=((26+p.s*30)-p.vy)*dt*1.8;p.x+=p.vx*dt*1.4;p.y+=p.vy*dt;if(p.y>H+4||p.x<-20||p.x>W+20){p.y=-4;p.x=Math.random()*W;p.vx=0}x.globalAlpha=.25+p.s*.22;x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}});
}
theme(g0());
/* past the hero the header takes the section's own colours */
const secs=q('main>section:not(.toarna),footer');addEventListener('scroll',()=>{if(sec.getBoundingClientRect().bottom>60)return document.querySelector('.top').style.removeProperty('--hb');for(const s of secs){const b=s.getBoundingClientRect();if(b.top<60&&b.bottom>60){const c=getComputedStyle(s),t=document.querySelector('.top').style;t.setProperty('--hb',c.getPropertyValue('--hb'));t.setProperty('--hc',c.color)}}},{passive:true});
})();
