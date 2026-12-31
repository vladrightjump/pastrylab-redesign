/* Prices, flavours and the order form shared by the new designs. Change a price here once. */
window.PL=(()=>{
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion:reduce)');
const FL=[['visina','Vișină și stracciatella'],['redvelvet','Red Velvet'],['snickers','Snickers'],['padurea','Pădurea Neagră cu vișine'],['piersici','Meile cu piersici'],['caramela','Meile cu caramelă sărată'],['bounty','Tropic Bounty'],['vanilie','Vanilie cu fructe de pădure'],['medovik','Medovik caramelizat'],['ciocolata','Ciocolată cu lapte']];
const TYPES={Clasic:{kg:750,name:'un tort clasic',fl:FL.map(f=>f[1])},Entremet:{kg:1000,name:'un entremet',fl:['Red Velvet cu fructe de pădure','Mango, cocos, fructul pasiunii','Black Forest']},Bento:{name:'un bento',fl:['Vanilie cu fructe de pădure','Pădurea Neagră cu vișine','Red Velvet cu mix de fructe','Oreo','Snickers caramel și arahide']}};
const BENTO={mic:[450,'400–500 g'],mare:[750,'700–800 g']};
const lei=n=>n.toLocaleString('ro-RO'), day=d=>d?new Date(d+'T12:00').toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'}):'';
const today=()=>{const t=new Date();return[t.getFullYear(),t.getMonth()+1,t.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const copy=async(el,out)=>{try{await navigator.clipboard.writeText(el.textContent.replace(/\u00a0/g,' '));out.textContent='Mesaj copiat. Trimite-l pe Instagram sau citește-l la telefon.'}catch{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);out.textContent='Textul e selectat, copiază-l de aici.'}};
/* menu */
const bar=document.querySelector('.top'), menu=o=>{bar.classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o);$('menu').textContent=o?'Închide':'Meniu';document.body.style.overflow=o?'hidden':''};
$('menu').onclick=()=>menu(!bar.classList.contains('open'));bar.querySelector('nav').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);$('menu').focus()}});
matchMedia('(min-width:1081px)').addEventListener('change',()=>menu(false));
/* header steps away while reading down, comes back when you scroll up; solid once the opening scene is over */
let ly=scrollY;addEventListener('scroll',()=>{const y=scrollY,h=document.querySelector('main>section'),past=y>h.offsetTop+h.offsetHeight-80;if(Math.abs(y-ly)<6&&y>120)return;bar.classList.toggle('away',y>120&&y>ly);bar.classList.toggle('solid',past);ly=y},{passive:true});
/* form: only pages that hold <form id="f"> */
let want=()=>{};
if($('f')){
 $('f').innerHTML=`<div class="seg" role="radiogroup" aria-label="Tipul tortului">${Object.keys(TYPES).map((t,i)=>`<label><input type="radio" name="type" id="t-${t}" value="${t}"${i?'':' checked'}>${t}</label>`).join('')}</div>
 <div><label class="f" for="flavour">Aroma</label><span class="sel"><select id="flavour"></select></span></div>
 <div id="kgbox"><label class="f" for="kg">Greutate <output id="kgout" for="kg"></output></label><input id="kg" type="range" min="1" max="6" step="0.5" value="2"></div>
 <div id="szbox" hidden><label class="f" for="bsize">Mărime</label><span class="sel"><select id="bsize"><option value="mic">Mic, 400–500 g</option><option value="mare">Mare, 700–800 g</option></select></span></div>
 <div><label class="f" for="day">Data evenimentului</label><span class="sel zi"><input id="day" type="date" min="${today()}"></span></div>`;
 let idea='',fix=null,shown=0,raf=0;
 const roll=n=>{cancelAnimationFrame(raf);const a=shown,t0=performance.now();if(still.matches||!a){shown=n;$('sum').textContent=lei(n)+' lei';return}const go=t=>{const k=Math.min(1,(t-t0)/420),e=1-(1-k)**4;shown=Math.round((a+(n-a)*e)/5)*5;if(k===1)shown=n;$('sum').textContent=lei(shown)+' lei';if(k<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)};
 const type=()=>document.querySelector('[name=type]:checked').value;
 const draw=()=>{const t=type(),T=TYPES[t],kg=+$('kg').value,b=$('bsize').value,d=$('day').value;$('kg').style.setProperty('--p',(kg-1)/5);$('kgout').textContent=lei(kg)+' kg';roll(t!=='Bento'?T.kg*kg:fix?fix[0]:BENTO[b][0]);
  $('msg').textContent=`Bună! Aș dori ${T.name}${idea?' '+idea:''} cu aroma ${$('flavour').value}, ${t==='Bento'?fix?'de '+fix[1].replace(' ','\u00a0'):'mărimea '+b:'de '+lei(kg)+'\u00a0kg'}${d?', pentru '+day(d):''}.`;$('stat').textContent=''};
 const set=(t,f)=>{$('t-'+t).checked=true;$('flavour').innerHTML=TYPES[t].fl.map(x=>`<option>${x}</option>`).join('');if(f)$('flavour').value=f;$('kgbox').hidden=t==='Bento';$('szbox').hidden=t!=='Bento'||!!fix;draw()};
 $('f').oninput=e=>{if(e.target.name!=='type')return draw();if(fix){fix=null;idea=''}set(e.target.value)};$('f').onsubmit=e=>e.preventDefault();let ct;$('copy').onclick=async()=>{await copy($('msg'),$('stat'));if(!$('stat').textContent.startsWith('Mesaj'))return;$('copy').textContent='Copiat';clearTimeout(ct);ct=setTimeout(()=>$('copy').textContent='Copiază mesajul',2200)};
 /* x: [price, weight] when the cake has one fixed size, like the bento entremet shapes */
 want=(t,f,i,x=null)=>{fix=x;if(i!==undefined)idea=i;set(t,f);$('comanda').scrollIntoView()};
 const start=s=>{idea=s?.i||'';fix=s?.x||null;set(s?.t in TYPES?s.t:'Clasic',s?.f);if(s?.kg){$('kg').value=s.kg;$('bsize').value=s.b;$('day').value=s.d;draw()}},hot=window.claude?.hot;
 hot?.snapshot?.(()=>({i:idea,x:fix,t:type(),f:$('flavour').value,kg:$('kg').value,b:$('bsize').value,d:$('day').value}));start();hot?.ready?.(s=>{if(s?.t)start(s)});
}
return{$,still,FL,TYPES,BENTO,lei,day,today,copy,want};
})();
