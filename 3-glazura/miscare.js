/* Motion core shared by the new designs: one frame loop, springs, scroll progress, thrown objects.
   Nothing runs while its section is off screen, and reduced motion jumps to the end state. */
window.M=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)');
const jobs=new Set();let last=0,on=false;
const frame=t=>{const dt=Math.min(.04,(t-last)/1000||.016);last=t;let live=false;for(const j of jobs)if(j.vis){live=true;j.fn(dt,t)}on=live;if(live)requestAnimationFrame(frame)};
const wake=()=>{if(!on){on=true;last=performance.now();requestAnimationFrame(frame)}};
/* run fn(dt) each frame, only while el is on screen */
const loop=(el,fn,margin='0px')=>{const j={fn,vis:false};jobs.add(j);new IntersectionObserver(e=>{j.vis=e[e.length-1].isIntersecting;if(j.vis)wake()},{rootMargin:margin}).observe(el);return j};
/* critically tuned spring: k stiffness, c damping */
const spring=(v=0,k=170,c=22)=>({x:v,v:0,to:v,step(dt){if(still.matches){this.x=this.to;this.v=0;return this.x}const n=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<n;i++){this.v+=(-k*(this.x-this.to)-c*this.v)*dt/n;this.x+=this.v*dt/n}return this.x}});
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
/* 0..1 through a tall section with a sticky stage */
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
const enter=el=>{const r=el.getBoundingClientRect();return(innerHeight-r.top)/(innerHeight+r.height)};
/* rail buttons */
const rail=(r,p,n)=>{const go=d=>r.scrollBy({left:d*r.clientWidth*.7,behavior:still.matches?'auto':'smooth'}),upd=()=>{p.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-4};p.onclick=()=>go(-1);n.onclick=()=>go(1);r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()};
/* objects you can pick up and throw inside a box */
const toss=(box,els)=>{const B=els.map(el=>({el,s:box.insertBefore(Object.assign(document.createElement('i'),{className:'sol'}),box.firstChild),x:0,y:0,vx:0,vy:0,a:0,w:0,r:0,held:false}));let W=0,H=0,awake=false;
 const size=()=>{W=box.clientWidth;H=box.clientHeight;for(const b of B)b.r=b.el.offsetWidth*.5*(+b.el.dataset.r||.8)};
 const put=()=>{size();B.forEach((b,i)=>{b.x=W*(.08+.84*((i*.618)%1));b.y=still.matches?H-b.r:-b.r-i*H*.16;b.vx=(i%2?1:-1)*60;b.w=(i%2?1:-1)*1.4})};
 const show=()=>{for(const b of B){b.el.style.transform=`translate(${b.x-b.el.offsetWidth/2}px,${b.y-b.el.offsetHeight/2}px) rotate(${b.a}rad)`;const k=clamp(1-(H-b.r-b.y)/(H*.6));b.s.style.transform=`translate(${b.x-b.r}px,${H-b.r*.17}px) scale(${b.r/50*(1.5-k*.5)})`;b.s.style.opacity=k*k}};
 const step=dt=>{if(still.matches)return;const n=3,h=dt/n;for(let s=0;s<n;s++){for(const b of B){if(b.held)continue;b.vy+=2300*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.w*h;
   if(b.y>H-b.r){b.y=H-b.r;if(b.vy>0)b.vy*=-.32;if(Math.abs(b.vy)<40)b.vy=0;b.vx*=.97;b.w+=(b.vx/b.r-b.w)*.12}
   if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.5}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.5}}
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=a.r+b.r;if(d>=m)continue;const nx=dx/d,ny=dy/d,o=m-d,ma=a.held?0:b.held?1:.5,mb=b.held?0:a.held?1:.5;a.x-=nx*o*ma;a.y-=ny*o*ma;b.x+=nx*o*mb;b.y+=ny*o*mb;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const k=-rv*1.18;if(!a.held){a.vx-=nx*k*ma;a.vy-=ny*k*ma}if(!b.held){b.vx+=nx*k*mb;b.vy+=ny*k*mb}}}}
  for(const b of B)if(!b.held){b.w*=.992;b.vx*=.996}show()};
 for(const b of B){const el=b.el;let lx,ly,lt,ox,oy;el.addEventListener('dragstart',e=>e.preventDefault());
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);const q=box.getBoundingClientRect();ox=b.x-(e.clientX-q.left);oy=b.y-(e.clientY-q.top);b.held=true;b.vx=b.vy=0;lx=e.clientX;ly=e.clientY;lt=performance.now();el.classList.add('held')});
  el.addEventListener('pointermove',e=>{if(!b.held)return;const q=box.getBoundingClientRect(),t=performance.now(),d=Math.max(8,t-lt)/1000;b.x=e.clientX-q.left+ox;b.y=Math.min(H-b.r,e.clientY-q.top+oy);b.vx=b.vx*.4+(e.clientX-lx)/d*.6;b.vy=b.vy*.4+(e.clientY-ly)/d*.6;lx=e.clientX;ly=e.clientY;lt=t;if(still.matches)show()});
  const up=e=>{if(!b.held)return;b.held=false;el.classList.remove('held');if(performance.now()-lt>60||e.type==='pointercancel')b.vx=b.vy=0;b.vx=clamp(b.vx,-2600,2600);b.vy=clamp(b.vy,-2600,2600);b.w=b.vx/b.r*.4};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
 new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting&&!awake){awake=true;put();show();box.classList.add('go')}},{threshold:.25}).observe(box);
 addEventListener('resize',()=>{if(awake){size();for(const b of B){b.x=clamp(b.x,b.r,W-b.r);b.y=Math.min(b.y,H-b.r)}show()}});
 loop(box,dt=>awake&&step(dt));
 return{shake(){for(const b of B){b.vy=-700-Math.abs(b.x/W-.5)*500;b.vx+=(b.x<W/2?1:-1)*260;b.w+=(b.x<W/2?1:-1)*3}},B}};
return{still,loop,spring,clamp,lerp,smooth,prog,enter,rail,toss}})();
