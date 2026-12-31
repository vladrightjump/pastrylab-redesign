{
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion:reduce)');
const FL=[['visina','Vișină și stracciatella'],['redvelvet','Red Velvet'],['snickers','Snickers'],['padurea','Pădurea Neagră cu vișine'],['piersici','Meile cu piersici'],['caramela','Meile cu caramelă sărată'],['bounty','Tropic Bounty'],['vanilie','Vanilie cu fructe de pădure'],['medovik','Medovik caramelizat'],['ciocolata','Ciocolată cu lapte']];
const TYPES={
 Clasic:{kg:750,name:'un tort clasic',fl:FL.map(f=>f[1])},
 Entremet:{kg:1000,name:'un entremet',fl:['Red Velvet cu fructe de pădure','Mango, cocos, fructul pasiunii','Black Forest']},
 Bento:{name:'un bento',fl:['Vanilie cu fructe de pădure','Pădurea Neagră cu vișine','Red Velvet cu mix de fructe','Oreo','Snickers caramel și arahide']}};
const BENTO={mic:[450,'400–500 g, pentru 2–3 persoane'],mare:[750,'700–800 g, pentru 4–5 persoane']};
const FORMS=[['Stea','410 g',500,'M26 3l7 15 16 2-12 11 3 17-14-8-14 8 3-17L3 20l16-2z'],['Inimă','410 g',500,'M26 47C10 35 4 27 4 18 4 5 21 3 26 14 31 3 48 5 48 18c0 9-6 17-22 29z'],['Floare','480 g',550,'M26 4a10 10 0 0 1 10 9 10 10 0 0 1 8 17 10 10 0 0 1-11 14 10 10 0 0 1-14 0A10 10 0 0 1 8 30a10 10 0 0 1 8-17 10 10 0 0 1 10-9z'],['Pătrat','600 g',650,'M4 6h40v40H4z']];
const PICS=[['flori','Flori și fluturi'],['inima','Inimă cu fisură aurie'],['funda','Tort înalt cu fundă roz'],['violete','Flori de cireș pe liliac'],['fructe','Pliuri și fructe proaspete'],['iepuras','Iepuraș pe norișori'],['amore','Amore, decor vintage'],['ursulet','Ursuleț pe nori'],['nunta','Tort de nuntă cu flori'],['galben','Galben catifelat'],['gerbera','Gerbera în ghiveci'],['aniversare','Aniversare în alb']];

/* the cut: the first screen exists twice, each copy clipped to one side of the knife */
const half=$('half'), other=half.cloneNode(true), cut=document.querySelector('.cut'), top_=$('top');
other.removeAttribute('id'); other.classList.add('r'); other.setAttribute('aria-hidden','true');
other.querySelectorAll('a').forEach(a=>a.tabIndex=-1); half.after(other);
let queued=0, ly=scrollY;
const paint=()=>{ queued=0;
  const run=cut.offsetHeight-innerHeight, y=scrollY, t=Math.min(1,Math.max(0,y/(run*.8)));
  const p=still.matches?0:t*t*(3-2*t);
  cut.style.setProperty('--p',p.toFixed(4));
  half.classList.toggle('gone',p>=1); other.classList.toggle('gone',p>=1);
  cut.classList.toggle('shut',p===0);
  /* header: white on the cake, solid from the first cut, away while you read down */
  const s=still.matches?y>innerHeight-60:p>.06; top_.classList.toggle('on',s); top_.classList.toggle('solid',s);
  if(Math.abs(y-ly)>6||y<120){ top_.classList.toggle('away',y>120&&y>ly); ly=y }
};
const ask=()=>{ if(!queued) queued=requestAnimationFrame(paint) };
addEventListener('scroll',ask,{passive:true}); addEventListener('resize',ask); paint();

/* menu */
const menu=open=>{ top_.classList.toggle('open',open); $('menu').setAttribute('aria-expanded',open); $('menu').textContent=open?'Închide':'Meniu'; document.body.style.overflow=open?'hidden':'' };
$('menu').onclick=()=>menu(!top_.classList.contains('open'));
$('nav').onclick=e=>{ if(e.target.closest('a')) menu(false) };
addEventListener('keydown',e=>{ if(e.key==='Escape'&&top_.classList.contains('open')){ menu(false); $('menu').focus() } });
matchMedia('(min-width:1081px)').addEventListener('change',()=>menu(false));

/* flavours */
let now=0; const st=$('strata');
$('list').insertAdjacentHTML('beforeend',FL.map(([k,n],i)=>`<label><input type="radio" name="fl" id="fl-${k}" value="${i}"${i?'':' checked'}>${n}</label>`).join(''));
const slice=(i,quiet)=>{ now=i; const im=new Image(); im.alt=''; im.src=`img/strat-${FL[i][0]}.jpg`;
  st.setAttribute('aria-label',`Secțiune prin tortul ${FL[i][1]}`);
  const show=()=>{ if(now!==i) return; if(!quiet) im.className='in'; st.append(im); while(st.children.length>2) st.firstChild.remove() };
  im.decode().then(show,show) };
$('list').onchange=e=>slice(+e.target.value); slice(0,true);
const warm=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ warm.disconnect(); FL.forEach(f=>{ new Image().src=`img/strat-${f[0]}.jpg` }) } },{rootMargin:'600px'}); warm.observe(st);

/* bento */
$('forms').innerHTML=FORMS.map(([n,g,p,d])=>`<li><svg viewBox="0 0 52 52" aria-hidden="true"><path d="${d}"/></svg><b>${n}</b><span>${g}</span><span>${p} lei</span></li>`).join('');
const size=v=>{ $('bprice').textContent=BENTO[v][0]; $('bmeta').textContent=BENTO[v][1]; document.querySelector('.plate').classList.toggle('mic',v==='mic') };
document.querySelectorAll('[name=size]').forEach(r=>r.onchange=()=>{ size(r.value); $('bsize').value=r.value; order() });

/* gallery */
const rail=$('rail');
rail.innerHTML=PICS.map(([k,c])=>`<figure><img src="img/g-${k}.jpg" alt="${c}" width="900" height="${/funda|nunta|amore|gerbera/.test(k)?1350:1125}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('');
const step=d=>{ const w=rail.firstElementChild.offsetWidth+10; rail.scrollBy({left:d*w*(innerWidth>820?2:1),behavior:still.matches?'auto':'smooth'}) };
const ends=()=>{ $('prev').disabled=rail.scrollLeft<4; $('next').disabled=rail.scrollLeft>rail.scrollWidth-rail.clientWidth-4 };
$('prev').onclick=()=>step(-1); $('next').onclick=()=>step(1); rail.addEventListener('scroll',ends,{passive:true}); ends();
rail.onkeydown=e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); step(e.key==='ArrowRight'?1:-1) } };

/* order */
$('types').innerHTML=Object.keys(TYPES).map((t,i)=>`<label><input type="radio" name="type" id="t-${t}" value="${t}"${i?'':' checked'}>${t}</label>`).join('');
const type=()=>document.querySelector('[name=type]:checked').value;
const setType=(t,f)=>{ $('t-'+t).checked=true; $('flavour').innerHTML=TYPES[t].fl.map(x=>`<option>${x}</option>`).join(''); if(f) $('flavour').value=f;
  $('kgbox').hidden=t==='Bento'; $('szbox').hidden=t!=='Bento'; order() };
/* the total counts to its new value */
let shown=0, raf=0;
const roll=n=>{ cancelAnimationFrame(raf); const a=shown, t0=performance.now(), put=v=>{ shown=v; $('sum').textContent=v.toLocaleString('ro-RO') };
  if(still.matches||!a) return put(n);
  const go=t=>{ const k=Math.min(1,Math.max(0,(t-t0)/420)); put(k===1?n:Math.round((a+(n-a)*(1-(1-k)**4))/5)*5); if(k<1) raf=requestAnimationFrame(go) }; raf=requestAnimationFrame(go) };
function order(){ const t=type(), T=TYPES[t], kg=+$('kg').value, n=kg.toLocaleString('ro-RO'), b=$('bsize').value, d=$('day').value;
  $('kg').style.setProperty('--p',(kg-1)/5); $('kgout').textContent=n+' kg'; roll(t==='Bento'?BENTO[b][0]:T.kg*kg);
  const day=d?new Date(d+'T12:00').toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'}):'';
  $('msg').textContent=`Bună! Aș dori ${T.name} cu aroma ${$('flavour').value}, ${t==='Bento'?'mărimea '+b:'de '+n+'\u00a0kg'}${day?', pentru '+day:''}.`; $('stat').textContent='' }
$('f').oninput=e=>{ e.target.name==='type'?setType(e.target.value):order() }; $('f').onsubmit=e=>e.preventDefault();
const go=()=>$('comanda').scrollIntoView();
$('take').onclick=()=>{ setType('Clasic',FL[now][1]); go() };
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{ setType(...b.dataset.pick.split('|')); go() });
let ct; $('copy').onclick=async()=>{ try{ await navigator.clipboard.writeText($('msg').textContent.replace(/\u00a0/g,' ')); $('copy').textContent='Copiat'; clearTimeout(ct); ct=setTimeout(()=>$('copy').textContent='Copiază mesajul',2200); $('stat').textContent='Mesaj copiat. Trimite-l pe Instagram sau citește-l la telefon.' }catch{ const r=document.createRange(); r.selectNodeContents($('msg')); getSelection().removeAllRanges(); getSelection().addRange(r); $('stat').textContent='Textul e selectat, copiază-l de aici.' } };
const t0=new Date(); $('day').min=[t0.getFullYear(),t0.getMonth()+1,t0.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
const hot=window.claude?.hot, start=s=>{ setType(s?.t in TYPES?s.t:'Clasic',s?.f); if(s?.kg){ $('kg').value=s.kg; $('bsize').value=s.b; $('day').value=s.d; order() } };
hot?.snapshot?.(()=>({t:type(),f:$('flavour').value,kg:$('kg').value,b:$('bsize').value,d:$('day').value}));
start(); hot?.ready?.(s=>{ if(s?.t) start(s) });
}
