/* Defileu: scroll walks each cake down the runway, a spotlight opens its colour, the camera flashes when it stops. */
(()=>{const{clamp,lerp,smooth,spring,loop,prog,still}=M,{$,want}=PL,q=(s,r=document)=>[...r.querySelectorAll(s)];
const pod=document.querySelector('.podium'),scena=pod.firstElementChild,looks=q('.look'),cakes=q('.tort'),bl=q('.blitz'),n=looks.length,top=document.querySelector('.top');
/* each name is set as wide as the stage */
const fit=()=>looks.forEach(l=>{const t=l.querySelector('.nume');if(!t)return;t.style.fontSize='100px';const r=document.createRange();r.selectNodeContents(t);const w=r.getBoundingClientRect().width||1,W=scena.clientWidth;t.style.fontSize=Math.min(100*W*.94/w,innerHeight*.52)+'px'});
document.fonts.ready.then(fit);addEventListener('resize',fit);
if(still.matches){/* every look is a plain page: cake sits in its own scene */
 cakes.forEach((c,i)=>{looks[i].append(c);c.setAttribute('aria-hidden','true');c.style.cssText='--c:'+c.style.getPropertyValue('--c')+';visibility:visible;top:auto;bottom:'+(innerWidth>820?5:22)+'%;transform:translateX(-50%)'})
}else{
 const mx=spring(0,60,13),my=spring(0,60,13),sp=spring(0,90,20);const opt=cakes.map(c=>({c:c.querySelector('.corp'),s:c.querySelector('.corp img'),b:c.querySelector('.bl'),r:c.querySelector('.ref')})),joint=q('.podea i'),beam=q('.faz i');let front=-1,said=0,t=0,intro=0;
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)scena.addEventListener('pointermove',e=>{mx.to=e.clientX/innerWidth-.5;my.to=e.clientY/innerHeight-.5});
 /* arrows: walk to the next cake, after the last one go on to the collections */
 const go=d=>{const i=front+d;i<n?scrollTo({top:pod.offsetTop+i/(n-1)*(pod.offsetHeight-innerHeight),behavior:'smooth'}):$('colectii').scrollIntoView()};$('pprev').onclick=()=>go(-1);$('pnext').onclick=()=>go(1);
 const flash=()=>{opt[front].s.animate([{filter:'brightness(1.28) contrast(.96)'},{filter:'none'}],{duration:520,easing:'cubic-bezier(.23,1,.32,1)'});bl.forEach((b,i)=>{b.style.left=[14,84,71][i]+Math.random()*8-4+'%';b.style.top=[34,28,50][i]+Math.random()*10-5+'%';b.animate([{opacity:0,transform:'scale(.6)'},{opacity:.95,transform:'scale(1)',offset:.18},{opacity:0,transform:'scale(1.15)'}],{duration:340,delay:i*110+Math.random()*60,easing:'ease-out'})})};
 loop(pod,dt=>{t+=dt;intro=Math.min(1,intro+dt/1.1);sp.to=prog(pod)*(n-1);sp.step(dt);mx.step(dt);my.step(dt);
  const raw=clamp(sp.x,0,n-1),k=Math.min(n-2,Math.floor(raw)),P=k+smooth(.16,.9,raw-k),W=scena.clientWidth,H=scena.clientHeight,feet=innerWidth<=820?H*.76:H*.915,hor=H*.52,now=Math.round(P),e0=1-(1-intro)**4;
  looks.forEach((l,i)=>{const d=P-i,r=smooth(-.72,-.06,d);l.style.visibility=(i===0||r>0)&&d<1.02?'visible':'hidden';if(i)l.style.clipPath=r>=1?'none':`circle(${r**(innerWidth>820?2:1.4)*140}% at 50% ${lerp(54,92,r)}%)`;
   const h=l.querySelector('h1,.nume');h.style.transform=`translate3d(${-mx.x*46}px,${-my.x*16+(i?(1-r)*30:0)}px,0)`;const z=l.querySelector('.zic');z.style.opacity=i===0?1-smooth(.1,.4,d):smooth(-.16,-.02,d);z.inert=Math.abs(d)>.3});
  /* runway joints: one every quarter of a step, in perspective */
  joint.forEach((j,i)=>{const z=.72+((i-(P*3.2+(1-e0)*.9))%7+7)%7*.62,s=.72/z;j.style.transform=`translate3d(0,${(H-hor)*s}px,0) scaleY(${s})`;j.style.opacity=smooth(.12,.4,s)});
  beam.forEach((b,i)=>{const g=i?1:-1;b.style.transform=`translate3d(${g*W*.33}px,0,0) rotate(${g*(24+Math.sin(t*.35+i*2)*2.5+(1-e0)*16)+mx.x*5}deg)`});
  cakes.forEach((c,i)=>{let d=P-i;if(i===0&&d<.001)d=-(1-e0)*.62;if(d<-.7||d>.98){c.style.visibility='hidden';return}c.style.visibility='visible';
   const s=d<0?1/(1-d*3.1):1+d*d*1.5+d*.5,dir=i%2?1:-1,walk=Math.min(1,Math.abs(d)*5)*(d<0?1:.5),ph=d*17,y=hor+(feet-hor)*(d<0?s:1+d*.5)-Math.abs(Math.sin(ph))*H*.02*walk*s,x=dir*Math.max(0,d)**1.5*W*.95+mx.x*70*s;
   c.style.transform=`translate(-50%,0) translate3d(${x}px,${y-c.offsetHeight}px,0) scale(${s})`;c.style.zIndex=20-i+(d>0?20:0);c.style.opacity=clamp((d+.7)*8);const f=d<0?smooth(.12,.55,-d):smooth(.2,.55,d),o=opt[i];o.b.style.opacity=smooth(0,.6,f);o.s.style.opacity=1-smooth(.62,1,f);
   o.c.style.transform=`rotate(${Math.sin(ph)*2.2*walk+mx.x*2}deg)`;o.r.style.transform=`rotate(${-Math.sin(ph)*2.2*walk-mx.x*2}deg)`});
  if(now!==front){front=now;const pa=$('pprev').parentElement.style;pa.setProperty('--fg',looks[now].dataset.ink);pa.setProperty('--bg',looks[now].dataset.bg);$('pprev').disabled=!now;$('pnext').setAttribute('aria-label',now<n-1?'Tortul următor':'Spre colecții');top.style.setProperty('--hc',looks[now].dataset.ink);document.querySelector('meta[name=theme-color]').content=looks[now].dataset.bg}
  const pose=Math.abs(P-now)<.02?now+1:0;if(pose&&pose!==said){said=pose;if(t>.5)flash()}});
 /* collections: the panel underneath steps back as the next one arrives */
 const A=q('.colectii article');A.forEach(a=>a.append(Object.assign(document.createElement('i'),{className:'umbrit'})));const ks=A.map(()=>spring(0,130,22));loop(document.querySelector('.colectii'),dt=>A.forEach((a,i)=>{const nx=A[i+1];if(!nx)return;ks[i].to=1-clamp(nx.getBoundingClientRect().top/innerHeight);const k=clamp(ks[i].step(dt));a.style.transform=`scale(${1-k*.09}) rotate(${(i%2?1:-1)*k*2.2}deg)`;a.lastElementChild.style.opacity=k*.55}));
 /* names of the masterclass cakes slide against each other */
 const bs=q('.banda p');loop(bs[0].parentElement,()=>{const k=M.enter(bs[0].parentElement);bs[0].style.transform=`translate3d(${lerp(4,-34,k)}vw,0,0)`;bs[1].style.transform=`translate3d(${lerp(-22,16,k)}vw,0,0)`});
 /* photos lean with the speed of the rail */
 const r=$('rail'),im=q('img',r),lean=spring(0,120,14);let px=0;loop(r,dt=>{const v=(r.scrollLeft-px)/Math.max(dt,.008);px=r.scrollLeft;lean.to=clamp(v/1400,-1,1)*7;const a=lean.step(dt);if(Math.abs(a)>.01||lean.to)im.forEach(x=>x.style.transform=`skewX(${-a}deg)`)});
}
/* the header takes the colour of the section it sits on */
const secs=q('main>section:not(.podium),footer');addEventListener('scroll',()=>{if(prog(pod)<1||pod.getBoundingClientRect().bottom>40)return;let c=null;for(const s of secs){const b=s.getBoundingClientRect();if(b.top<40&&b.bottom>40){c=s;if(s.matches('.colectii'))for(const a of s.querySelectorAll('article'))if(a.getBoundingClientRect().top<40)c=a}}if(c){const f=getComputedStyle(c).getPropertyValue('--fg');top.style.setProperty('--hc',f);top.style.setProperty('--hb',getComputedStyle(c).getPropertyValue('--bg'))}},{passive:true});
/* flavours: the new cross-section opens as a spotlight from where you touched */
const fel=$('felii');q('[name=ar]').forEach(i=>new Image().src='img/strat-'+i.value+'.jpg');let pt=null;$('lista').addEventListener('pointerdown',e=>pt=[e.clientX,e.clientY]);
$('lista').onchange=e=>{const g=new Image;g.alt='';g.src='img/strat-'+e.target.value+'.jpg';fel.append(g);const b=fel.getBoundingClientRect(),o=e.target.getBoundingClientRect(),x=(pt?pt[0]:o.right)-b.left,y=(pt?pt[1]:o.top+o.height/2)-b.top;pt=null;
 const end=()=>{while(fel.children.length>1&&fel.lastElementChild===g)fel.firstElementChild.remove()};if(still.matches)return end();g.animate([{clipPath:`circle(0px at ${x}px ${y}px)`,transform:'scale(1.12)'},{clipPath:`circle(${Math.hypot(b.width,b.height)*1.4}px at ${x}px ${y}px)`,transform:'none'}],{duration:760,easing:'cubic-bezier(.77,0,.175,1)'}).onfinish=end};
$('arv').onclick=()=>{const v=document.querySelector('[name=ar]:checked').value;want('Clasic',PL.FL.find(f=>f[0]===v)[1],'')};
const toy=M.toss($('cutie'),q('#cutie img'));$('agita').onclick=()=>toy.shake();
M.rail($('rail'),$('prev'),$('next'));
document.addEventListener('click',e=>{const b=e.target.closest('[data-look],[data-t]');if(!b)return;b.dataset.t?want(b.dataset.t,undefined,''):want('Clasic',undefined,'în stilul „'+b.dataset.look+'”')});
})();
