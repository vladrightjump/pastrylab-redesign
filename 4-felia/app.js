/* Felia: scroll moves the camera, hands turn the cake, every choice changes the cake and its price. */
(()=>{const{clamp,lerp,smooth,spring,loop,enter,still}=M,{$,lei,day,today,copy}=PL,q=(s,r=document)=>[...r.querySelectorAll(s)];
const sec=document.querySelector('.atelier'),pas=q('.pas'),scena=sec.firstElementChild,cv=$('c');
const BG=['#b8e2c8','#ffc2b0','#a9d3f2','#f7cf6b','#b8e2c8'].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
const st={flavour:'visina',kg:2,cream:'roz',decor:['cirese']};let cake=null,open=true,phone=innerWidth<=820;
const pr=(n,a)=>document.querySelector(`[name=${n}][value=${a}]`);
/* price and message */
let shown=0,raf=0;const roll=n=>{cancelAnimationFrame(raf);const a=shown||n,t0=performance.now();const go=t=>{const k=still.matches?1:Math.min(1,(t-t0)/420);shown=Math.round(lerp(a,n,1-(1-k)**4)/5)*5;$('sum').textContent=lei(shown)+' lei';$('bon').textContent=lei(st.kg)+' kg, '+lei(shown)+' lei';if(k<1)raf=requestAnimationFrame(go)};go(t0)};
const say=()=>{const d=$('day').value,D=st.decor.map(k=>pr('de',k).dataset.n),dl=D.length>1?D.slice(0,-1).join(', ')+' și '+D.at(-1):D[0];roll(st.kg*750);$('kg').style.setProperty('--p',(st.kg-1)/5);$('kgo').textContent=lei(st.kg);$('msg').textContent=`Bună! Aș dori un tort clasic de ${lei(st.kg)}\u00a0kg cu aroma ${pr('fl',st.flavour).dataset.n}, cremă ${({alb:'albă',ciocolata:'de ciocolată',zmeura:'de culoarea zmeurei',fistic:'de culoarea fisticului',albastru:'albastră'})[st.cream]||'roz'}${dl?', cu '+dl:''}${d?', pentru '+day(d):''}.`;$('stat').textContent=''};
const put=n=>{Object.assign(st,n);cake?.set({...st,decor:[...st.decor]});say()};
q('[name=fl]').forEach(i=>i.onchange=()=>{put({flavour:i.value});open=true;aim()});q('[name=cr]').forEach(i=>i.onchange=()=>put({cream:i.value}));q('[name=de]').forEach(i=>i.onchange=()=>put({decor:q('[name=de]:checked').map(x=>x.value)}));$('kg').oninput=()=>{put({kg:+$('kg').value});aim()};$('day').min=today();$('day').oninput=say;let ct;$('copy').onclick=async()=>{await copy($('msg'),$('stat'));if(!$('stat').textContent.startsWith('Mesaj'))return;$('copy').textContent='Copiat';clearTimeout(ct);ct=setTimeout(()=>$('copy').textContent='Copiază mesajul',2200)};
$('taie').onclick=()=>{open=!open;$('taie').textContent=open?'Pune felia la loc':'Taie din nou';$('taie').setAttribute('aria-pressed',open);aim()};
const hot=window.claude?.hot;const back=s=>{if(!s?.flavour)return;pr('fl',s.flavour).checked=pr('cr',s.cream).checked=true;q('[name=de]').forEach(i=>i.checked=s.decor.includes(i.value));$('kg').value=s.kg;$('day').value=s.day||'';put({flavour:s.flavour,cream:s.cream,decor:s.decor,kg:+s.kg})};hot?.snapshot?.(()=>({...st,day:$('day').value}));hot?.ready?.(back);
/* the room colour follows the scroll on a spring */
let f=0,first_=true,was='';const tone=spring(0,70,17),paint=()=>{const x=clamp(tone.x,0,4),i=Math.min(3,Math.floor(x)),c='rgb('+BG[i].map((v,j)=>Math.round(lerp(v,BG[i+1][j],x-i)))+')';if(c!==was)document.documentElement.style.setProperty('--now',was=c)};if(!still.matches)loop(sec,dt=>{if(Math.abs(tone.x-tone.to)>.0004||Math.abs(tone.v)>.001){tone.step(dt);paint()}});
/* camera stops, one per step */
let step=-1;const V=()=>{const k=st.kg<4?Math.cbrt(st.kg/2):1.42*Math.cbrt(st.kg/5),x=phone?0:.2,z=phone?1.5:1;return[
 {dist:(phone?13.4:7.9)*k,h:2.35*k,look:.55*k,yaw:-.5,cut:open?1:0,x:phone?.04:.225,y:phone?-.03:-.01},
 {dist:(phone?11.6:6.9)*k,h:1.5*k,look:.66*k,yaw:-.42,cut:1,x:phone?.03:.235,y:phone?.17:0},
 {dist:11.4*z,h:2.2,look:.85,yaw:-1.5,cut:0,x,y:phone?.15:0},
 {dist:7.6*k*z,h:4.4*k,look:.6*k,yaw:.5,cut:0,x:phone?0:.21,y:phone?.17:0},
 {dist:(phone?15:8.2)*k,h:2.6*k,look:.6*k,yaw:5.8,cut:.95,x:phone?.03:.23,y:phone?.26:0}]};
/* the camera leans a little towards the pointer */
let px_=0,py_=0;const aim=()=>{if(cake&&step>=0){const v=V()[step];v.yaw+=px_*.16;v.h-=py_*.5;v.look+=py_*.05;cake.view(v)}};
if(!still.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches)scena.parentElement.addEventListener('pointermove',e=>{px_=e.clientX/innerWidth-.5;py_=e.clientY/innerHeight-.5;aim()},{passive:true});
const where=()=>{const m=innerHeight*.55;let s=0;pas.forEach((p,i)=>{if(p.getBoundingClientRect().top<m)s=i});if(s!==step){step=s;aim();if(cake)cake.home();$('bon').classList.toggle('on',s>0&&s<4)}
 /* phone: controls fade before they would slide over the cake */
 pas.forEach((p,i)=>{if(i===4)return;const o=phone?1-smooth(.06,.24,-p.getBoundingClientRect().top/innerHeight):1,s=p.firstElementChild.style;s.opacity=o;s.visibility=o<.02?'hidden':''});
 /* the room changes colour between steps */
 f=0;for(let i=1;i<5;i++)f+=smooth(1,.25,1-pas[i].getBoundingClientRect().top/innerHeight<0?1:pas[i].getBoundingClientRect().top/innerHeight);if(first_||still.matches){first_=false;tone.x=tone.to=f;paint()}else tone.to=f};
addEventListener('scroll',where,{passive:true});
/* 3D arrives after the page, over its own poster */
const start=()=>{try{cake=Tort3D(cv,{still:still.matches})}catch(e){sec.classList.add('fara3d');return}
 const size=()=>{phone=innerWidth<=820;cake.size(scena.clientWidth,scena.clientHeight);aim()};size();addEventListener('resize',size);cake.set({...st,decor:[...st.decor]});const wo=open;open=false;step=-1;where();cake.jump();open=wo;setTimeout(aim,still.matches?0:750);
 let first=true;loop(scena,dt=>{cake.tick(dt,step!==4||true);if(first){first=false;requestAnimationFrame(()=>{cv.classList.add('on');$('poster').classList.add('off')})}});
 const idle=window.requestIdleCallback||(f=>setTimeout(f,900));idle(()=>cake.preload(PL.FL.map(f=>f[0])));
 let lx=0,lt=0,v=0,down=false;cv.addEventListener('pointerdown',e=>{if(e.button)return;down=true;try{cv.setPointerCapture(e.pointerId)}catch{}cake.hold(true);lx=e.clientX;lt=performance.now();v=0});
 cv.addEventListener('pointermove',e=>{if(!down)return;const d=(e.clientX-lx)*.0085,t=performance.now();v=d/Math.max(.008,(t-lt)/1000);lx=e.clientX;lt=t;cake.turn(d)});
 const up=e=>{if(!down)return;down=false;cake.hold(false);cake.fling(e.type==='pointercancel'||performance.now()-lt>60||still.matches?0:clamp(v,-14,14))};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();cake.turn(d*.3)}})};
if(document.readyState==='complete')start();else addEventListener('load',start);
say();where();
/* photo rail bends with speed */
const r=$('rail');M.rail(r,$('prev'),$('next'));if(!still.matches){const im=q('img',r),b=spring(0,110,13);let px=0;loop(r,dt=>{const v=(r.scrollLeft-px)/Math.max(dt,.008);px=r.scrollLeft;b.to=clamp(v/1500,-1,1);const a=b.step(dt);if(Math.abs(a)>.002)im.forEach(x=>x.style.transform=`rotateY(${a*24}deg) scale(${1-Math.abs(a)*.06})`)});
 const e=document.querySelector('.entr img');loop(e.parentElement,()=>{e.style.transform=`scale(${1.22-.22*clamp(enter(e.parentElement)*1.5)})`});
 /* masterclass layers slide in from both sides and settle into a stack */
 const L=q('#et li');loop($('et'),()=>{const t=$('et').getBoundingClientRect(),k=(innerHeight-t.top)/(innerHeight*.95);L.forEach((l,i)=>{const o=clamp((k-(4-i)*.13)/.42),e=o<.7?(o/.7)**2:1-.05*Math.sin((o-.7)/.3*Math.PI);l.style.transform=`translate3d(${(1-e)*(i%2?70:-70)}vw,${(e-1)*5}vh,0) rotate(${(1-e)*(i%2?5:-5)}deg)`;l.style.opacity=clamp(o*5)})})}
/* bento photos: drag the top one away, the next is underneath */
const T=$('teanc'),order=()=>q('img',T);const pose=(im,d)=>{im.style.transition=still.matches?'none':'transform .5s cubic-bezier(.23,1,.32,1)';im.style.transform=`rotate(${[-3,4,-7][d]}deg) scale(${1-d*.03})`;im.style.zIndex=3-d;im.style.pointerEvents=d?'none':'auto'};
const lay=()=>order().forEach((im,i,a)=>pose(im,a.length-1-i));lay();
const away=(dir=1)=>{const a=order(),im=a.at(-1);const end=()=>{T.prepend(im);im.style.transition='none';im.style.transform='rotate(-7deg) scale(.8)';im.offsetWidth;lay()};if(still.matches)return end();im.style.transition='transform .32s cubic-bezier(.32,.72,0,1)';im.style.transform=`translate(${dir*110}vw,-6vh) rotate(${dir*26}deg)`;setTimeout(end,300)};$('urm').onclick=()=>away(1);
let g=null;T.addEventListener('dragstart',e=>e.preventDefault());T.addEventListener('pointerdown',e=>{const im=order().at(-1);if(e.target!==im||e.button)return;im.setPointerCapture(e.pointerId);im.style.transition='none';g={im,x:e.clientX,y:e.clientY,lx:e.clientX,lt:performance.now(),v:0}});
T.addEventListener('pointermove',e=>{if(!g)return;const t=performance.now();g.v=(e.clientX-g.lx)/Math.max(8,t-g.lt);g.lx=e.clientX;g.lt=t;const d=e.clientX-g.x;g.im.style.transform=`translate(${d}px,${(e.clientY-g.y)*.4}px) rotate(${-3+d*.05}deg)`});
const off=e=>{if(!g)return;const d=e.clientX-g.x,v=performance.now()-g.lt>50?0:g.v,c=e.type==='pointercancel';g=null;if(!c&&(Math.abs(d)>130&&v*d>=0||Math.abs(v)>.55&&v*d>0))away(Math.sign(d));else lay()};T.addEventListener('pointerup',off);T.addEventListener('pointercancel',off);
/* header colours */
const top=document.querySelector('.top').style,S=q('main>section:not(.atelier),footer');addEventListener('scroll',()=>{let c=null;for(const s of S){const b=s.getBoundingClientRect();if(b.top<60&&b.bottom>60)c=getComputedStyle(s)}top.setProperty('--hb',c?c.getPropertyValue('--hb'):'var(--now)');top.color=c?c.color:'var(--fg)'},{passive:true});
})();
