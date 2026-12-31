/* A cake built from code. The cut faces carry the real cross-section photos; everything else is geometry.
   api.set({flavour,kg,cream,decor}), api.view({dist,h,look,yaw,cut,x,y}), api.tick(dt) returns true while something moves. */
import{WebGLRenderer,Scene,PerspectiveCamera,PMREMGenerator,SRGBColorSpace,NeutralToneMapping,PCFSoftShadowMap,DirectionalLight,Group,Mesh,InstancedMesh,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,BufferGeometry,Float32BufferAttribute,SphereGeometry,CylinderGeometry,CircleGeometry,PlaneGeometry,TubeGeometry,CatmullRomCurve3,LatheGeometry,Vector2,Vector3,Matrix4,Quaternion,Euler,Color,CanvasTexture,RepeatWrapping,TextureLoader,DoubleSide}from'three';
import{RoomEnvironment}from'three/examples/jsm/environments/RoomEnvironment.js';
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const TAU=Math.PI*2,rnd=i=>{const s=Math.sin(i*127.1+3.3)*43758.5453;return s-Math.floor(s)};
export const CREAM={alb:'#fff3e4',roz:'#f79bb2',zmeura:'#c4163c',fistic:'#a8c765',albastru:'#5a93d8',ciocolata:'#4b2414'};
export default function tort3d(cv,{still=false,base='img/'}={}){
 const r=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});r.outputColorSpace=SRGBColorSpace;r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1.06;r.shadowMap.enabled=true;r.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene,cam=new PerspectiveCamera(28,1,.1,60),pm=new PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment,.04).texture;sc.environmentIntensity=.52;
 const sun=new DirectionalLight('#fff1e0',2.5);sun.position.set(-4.2,6.5,4.6);sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<=820?1024:2048);Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3.8,bottom:-3,near:1,far:18});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=7;sc.add(sun);
 const rim=new DirectionalLight('#ffd9e6',.9);rim.position.set(5,3,-4);sc.add(rim);
 const floor=new Mesh(new PlaneGeometry(40,40),new ShadowMaterial({opacity:.2,color:'#12352a'}));floor.rotation.x=-Math.PI/2;floor.position.y=-.92;floor.receiveShadow=true;sc.add(floor);
 /* spatula marks */
 const nc=document.createElement('canvas');nc.width=512;nc.height=256;const x=nc.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,256);for(let i=0;i<900;i++){const v=90+rnd(i)*90;x.fillStyle=`rgba(${v},${v},${v},.13)`;for(const o of[0,-512])x.fillRect(rnd(i+.3)*512+o,rnd(i+.7)*256,60+rnd(i+.1)*240,1+rnd(i+.9)*4)}/* drawn twice, so the marks meet at the texture edge */const bump=new CanvasTexture(nc);bump.wrapS=bump.wrapT=RepeatWrapping;bump.repeat.set(3,1);bump.anisotropy=4;
 const cream=new MeshPhysicalMaterial({color:CREAM.roz,roughness:.56,bumpMap:bump,bumpScale:4.5,sheen:.35,sheenRoughness:.6,sheenColor:new Color('#fff')}),pipe=new MeshPhysicalMaterial({color:CREAM.roz,roughness:.48,sheen:.35,sheenRoughness:.6,sheenColor:new Color('#fff')});
 const tl=new TextureLoader,tex={},face=new MeshStandardMaterial({roughness:.85,side:DoubleSide,envMapIntensity:.9}),face2=new MeshStandardMaterial({roughness:.85,side:DoubleSide,envMapIntensity:.9});
 /* stand */
 const porc=new MeshPhysicalMaterial({color:'#fffdf9',roughness:.22,clearcoat:.8,clearcoatRoughness:.12});const stand=new Group;const P=[[0,-.92],[.95,-.92],[.97,-.88],[.6,-.82],[.3,-.7],[.2,-.5],[.24,-.24],[.5,-.13],[1.72,-.1],[1.8,-.06],[1.8,-.02],[1.74,0],[0,0]].map(p=>new Vector2(...p));const st=new Mesh(new LatheGeometry(P,96),porc);st.castShadow=st.receiveShadow=true;stand.add(st);sc.add(stand);
 const spin=new Group;sc.add(spin);
 /* rounded cylinder sector from a0 to a1 */
 const sector=(R,H,y,a0,a1)=>{const c=.09,pr=[[0,H],[R-c,H]];for(let i=1;i<=6;i++){const t=i/6*Math.PI/2;pr.push([R-c+Math.sin(t)*c,H-c+Math.cos(t)*c])}pr.push([R,H*.5],[R,.05],[R,.0],[R-.02,-.001],[0,-.001]);const g=new LatheGeometry(pr.map(p=>new Vector2(...p)).reverse(),Math.ceil(72*(a1-a0)/TAU)+4,a0,a1-a0);g.translate(0,y,0);return g};
 /* one cut face: photo inset, cream around it */
 const cut=(R,H,y,a,m,flip,v0)=>{const g=new Group,mk=(x0,x1,y0,y1,off,mat,uv)=>{const s=Math.sin(a),c=Math.cos(a),q=new BufferGeometry,ox=c*off*flip,oz=-s*off*flip;q.setAttribute('position',new Float32BufferAttribute([x0*s+ox,y0,x0*c+oz,x1*s+ox,y0,x1*c+oz,x1*s+ox,y1,x1*c+oz,x0*s+ox,y1,x0*c+oz],3));q.setAttribute('uv',new Float32BufferAttribute(uv,2));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();if(flip>0){}const w=new Mesh(q,mat);w.receiveShadow=true;return w};const as=(R-.06)/(H-.07),u1=Math.min(1,as),v1=Math.min(1,1/as);g.add(mk(0,R,y,y+H-.015,0,creamFace,[0,0,1,0,1,1,0,1]),mk(0,R-.06,y+.01,y+H-.065,.004,m,[0,v0*(1-v1),u1,v0*(1-v1),u1,v0*(1-v1)+v1,0,v0*(1-v1)+v1]));return g};
 const creamFace=new MeshStandardMaterial({roughness:.7,side:DoubleSide});
 /* piped rosette */
 const dollop=(()=>{const g=new BufferGeometry,p=[],id=[],A=40,T=16;for(let j=0;j<=T;j++){const t=j/T;for(let i=0;i<=A;i++){const a=i/A*TAU,w=1+.2*Math.cos(a*7+t*6.5)*(1-t*.6),q=(t<.16?.82+t*1.1:Math.pow(1-((t-.16)/.84)**1.55,.8))*w;p.push(Math.cos(a)*q*.5,t*.74+(t>.88?(t-.88)*1.1:0),Math.sin(a)*q*.5)}}for(let j=0;j<T;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;id.push(a,b,a+1,b,b+1,a+1)}g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g})();
 const rasp=(()=>{const L=[],n=54;for(let i=0;i<n;i++){const k=i/(n-1),ph=Math.acos(1-1.8*k),th=i*2.39996,s=new SphereGeometry(.036,8,6),rr=.12*(1-.12*k);s.translate(Math.sin(ph)*Math.cos(th)*rr,Math.cos(ph)*.15+.13,Math.sin(ph)*Math.sin(th)*rr);L.push(s)}return mergeGeometries(L)})();
 const berry=(()=>{const a=new SphereGeometry(.1,20,14);a.translate(0,.09,0);const c=new CylinderGeometry(.045,.03,.025,6,1,true);c.translate(0,.19,0);return mergeGeometries([a,c])})();
 const cher=new SphereGeometry(.14,28,20);cher.translate(0,.13,0);const stem=new TubeGeometry(new CatmullRomCurve3([[0,.25,0],[.02,.36,.02],[.09,.49,.04]].map(v=>new Vector3(...v))),10,.009,6);
 const pearl=new SphereGeometry(.036,14,10);pearl.translate(0,.03,0);const cand=new CylinderGeometry(.026,.026,.62,12);cand.translate(0,.31,0);const wick=new CylinderGeometry(.005,.005,.06,5);wick.translate(0,.65,0);const fl=new LatheGeometry([[0,0],[.028,.03],[.036,.07],[.02,.13],[0,.2]].map(p=>new Vector2(...p)),14);fl.translate(0,.655,0);
 const M=(c,o)=>new MeshPhysicalMaterial({color:c,...o});
 const K={zmeura:[[rasp,M('#c01239',{roughness:.38,clearcoat:.35})]],afine:[[berry,M('#2b3a78',{roughness:.62,sheen:1,sheenColor:new Color('#9fb2e8'),sheenRoughness:.5})]],cirese:[[cher,M('#8f0618',{roughness:.12,clearcoat:1})],[stem,M('#5d6b2a',{roughness:.7})]],perle:[[pearl,M('#e6b04a',{metalness:1,roughness:.2})]],lumanari:[[cand,M('#ffffff',{roughness:.45})],[wick,M('#222',{})],[fl,new MeshBasicMaterial({color:'#ffb52e'})]]};
 const SL=Math.PI/3.4,mainG=new Group,sliceG=new Group,whole=new Group,parts=[];spin.add(mainG,sliceG,whole);let shut=null;
 let S={flavour:'visina',kg:2,cream:'roz',decor:['cirese']},items=[],H0=1.5,R0=1.3,topY=1.5,size=1,sizeTo=1,pop=0;
 const load=k=>tex[k]||=tl.load(base+'strat-'+k+'.jpg',()=>{dirty=true},undefined,()=>{});
 const col=()=>{const c=CREAM[S.cream];cream.color.set(c);pipe.color.set(c);creamFace.color.set(c)};
 const tiers=()=>{const k=S.kg;if(k<4){const q=Math.cbrt(k/2);return[{R:1.24*q,H:1.36*Math.pow(q,.8),y:0}]}const q=Math.cbrt(k/5),a={R:1.52*q,H:1.16*q,y:0};return[a,{R:.94*q,H:.98*q,y:a.H}]};
 const free=g=>{g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh&&o.userData.own)o.geometry.dispose()});g.clear()};
 const put=(list,parts,sh=true)=>{/* list of {p,s,ry,rx,rz,a}: split between cake and slice by angle */
  for(const[G,inS]of[[mainG,false],[sliceG,true]]){const L=list.filter(o=>(o.a>0&&o.a<SL)===inS);if(!L.length)continue;for(const[g,m]of parts){const im=new InstancedMesh(g,m,L.length);im.castShadow=sh&&!m.isMeshBasicMaterial;im.receiveShadow=true;im.frustumCulled=false;items.push({im,L});G.add(im)}}};
 const build=drop=>{free(mainG);free(sliceG);free(whole);parts.length=0;shut=null;items=[];const T=tiers();const mk=(g,m,G)=>{const q=new Mesh(g,m);q.castShadow=q.receiveShadow=true;q.userData.own=true;G.add(q);if(G!==whole)parts.push(q)};
  T.forEach((t,i)=>{mk(sector(t.R,t.H,t.y,SL,TAU),cream,mainG);mk(sector(t.R,t.H,t.y,0,SL),cream,sliceG);mk(sector(t.R,t.H,t.y,0,TAU),cream,whole);const f=i?face2:face;mainG.add(cut(t.R,t.H,t.y,0,f,1,i?.6:0),cut(t.R,t.H,t.y,SL,f,-1,i?.6:0));sliceG.add(cut(t.R,t.H,t.y,0,f,-1,i?.6:0),cut(t.R,t.H,t.y,SL,f,1,i?.6:0))});
  const top=T[T.length-1],ring=(R,y,n,s,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*TAU+o;return{a:((a%TAU)+TAU)%TAU,p:[Math.sin(a)*R,y,Math.cos(a)*R],s,ry:a}});
  /* rosettes on top edge, shell border at every foot. counts are multiples so none straddles the cut */
  const nt=Math.round(TAU*(top.R-.17)/.3/6.8)*6.8|0;put(fit(ring(top.R-.18,top.y+top.H-.02,0,0),top.R-.18,top.y+top.H-.02,.3,.36),[[dollop,pipe]]);
  T.forEach((t,i)=>put(fit([],t.R+.02,t.y,.19,.23),[[dollop,pipe]]));
  topY=top.y+top.H;const D=S.decor,ri=top.R-.18;let n=0;
  if(D.includes('cirese'))put(every(ri,topY+.2,.78,1).map((o,i)=>({...o,ry:rnd(i)*6,dl:i*.035,drop})),K.cirese);
  if(D.includes('zmeura')){const L=scatter(top.R-.52,13,.27,1);put(L.map((o,i)=>({...o,p:[o.p[0],topY-.02,o.p[1]],s:1.18,ry:rnd(i)*6,rx:(rnd(i+5)-.5)*1.1,rz:(rnd(i+9)-.5)*1.1,dl:i*.04,drop})),K.zmeura)}
  if(D.includes('afine')){const L=scatter(top.R-.46,17,.22,7);put(L.map((o,i)=>({...o,p:[o.p[0],topY+(D.includes('zmeura')?.02:-.01),o.p[1]],s:1.05,ry:rnd(i)*6,rx:(rnd(i+2)-.5)*1.4,rz:(rnd(i+4)-.5)*1.4,dl:.1+i*.03,drop})),K.afine)}
  if(D.includes('perle')){const L=[];T.forEach((t,k)=>{const rows=4;for(let j=0;j<rows;j++){const m=Math.round(t.R*11);for(let i=0;i<m;i++){const a=(i+(j%2?.5:0)+.25)/m*TAU;L.push({a:a%TAU,p:[Math.sin(a)*(t.R-.005),t.y+t.H*(.28+j*.17),Math.cos(a)*(t.R-.005)],s:.9+rnd(i+j)*.3,ry:a,rx:0,dl:(j*.05+i*.012),drop,side:1})}}});put(L,K.perle)}
  if(D.includes('lumanari'))put([0,1,2,3,4].map(i=>{const a=SL+.5+i*(TAU-SL-1)/4;return{a,p:[Math.sin(a)*top.R*.36,topY-.04,Math.cos(a)*top.R*.36],s:1,ry:a,dl:i*.07,drop}}),K.lumanari);
  sizeTo=1;place(0);age=drop?0:9;dirty=true};
 /* evenly spaced on an arc of cake and an arc of slice, so nothing is cut in half */
 const arcs=(R,y,step,s)=>{const o=[];for(const[a0,a1]of[[0,SL],[SL,TAU]]){const pad=step*.5/R,n=Math.max(1,Math.round(((a1-a0-2*pad)*R)/step)+1);for(let i=0;i<n;i++){const a=a0+pad+(a1-a0-2*pad)*(n>1?i/(n-1):.5);o.push({a,p:[Math.sin(a)*R,y,Math.cos(a)*R],s,ry:a})}}return o};
 const fit=(_,R,y,step,s)=>arcs(R,y,step,s),every=(R,y,step,s)=>arcs(R,y,step,s);
 const scatter=(R,n,gap,seed)=>{const o=[];for(let i=0;i<700&&o.length<n;i++){const a=rnd(i+seed*31)*TAU,q=Math.sqrt(rnd(i*1.7+seed))*R,x=Math.sin(a)*q,z=Math.cos(a)*q;const near=Math.min(Math.abs(Math.sin(a)*q),Math.abs(Math.sin(a-SL)*q));if(near<.13&&(Math.cos(a)>0||Math.cos(a-SL)>0))continue;if(o.some(b=>(b.p[0]-x)**2+(b.p[1]-z)**2<gap*gap))continue;o.push({a,p:[x,z]})}return o};
 const m4=new Matrix4,qt=new Quaternion,eu=new Euler,v3=new Vector3,s3=new Vector3;
 const place=t=>{let mv=false;for(const{im,L}of items){L.forEach((o,i)=>{let y=o.p[1],s=o.s,ex=0;if(o.drop&&!still){const k=(t-o.dl)/.55;if(k<1){mv=true;const q=Math.max(0,k);if(o.side){s*=q>0?1+(1-q)**3*2:0;ex=(1-q)**2*.5}else{/* fall, land, small bounce */const f=q<.62?1-(q/.62)**2:.09*Math.sin((q-.62)/.38*Math.PI);y+=f*2.6;if(q<=0)s=0}}}v3.set(o.p[0]*(1+ex),y,o.p[2]*(1+ex));eu.set(o.rx||0,o.ry||0,o.rz||0);qt.setFromEuler(eu);s3.setScalar(Math.max(1e-4,s));im.setMatrixAt(i,m4.compose(v3,qt,s3))});im.instanceMatrix.needsUpdate=true}return mv};
 /* springs for the camera and hand */
 const sp=(v,k,c)=>({x:v,v:0,to:v,s(dt){if(still){this.x=this.to;return}const n=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<n;i++){this.v+=(-k*(this.x-this.to)-c*this.v)*dt/n;this.x+=this.v*dt/n}}});
 const C={dist:sp(9,38,12),h:sp(2,38,12),look:sp(.6,38,12),yaw:sp(0,38,12),cut:sp(0,60,11),x:sp(0,38,12),y:sp(0,38,12)},sq=sp(1,220,11);let hand=0,hv=0,drag=false,age=9,dirty=true,W=0,H=0,T=0;
 const apply=()=>{col();const t=load(S.flavour);t.colorSpace=SRGBColorSpace;t.anisotropy=8;face.map=t;face2.map=t;face.needsUpdate=face2.needsUpdate=true};
 const api={K:Object.keys(K),set(n){const p=S;S={...S,...n};const shape=p.kg!==S.kg,dec=p.decor.join()!==S.decor.join();apply();if(shape||dec||!mainG.children.length)build(dec);if(shape||p.cream!==S.cream)sq.v+=shape?1.6:.9;dirty=true},
  view(v){for(const k in v)C[k].to=v[k];},jump(){for(const k in C){C[k].x=C[k].to;C[k].v=0}dirty=true},preload(l){l.forEach(load)},
  turn(d){hand+=d;hv=0;dirty=true},hold(o){drag=o},fling(v){hv=v},home(){hand=((hand+Math.PI)%TAU+TAU)%TAU-Math.PI},
  size(w,h){if(w===W&&h===H)return;W=w;H=h;r.setPixelRatio(Math.min(devicePixelRatio||1,w<700?1.75:1.5));r.setSize(w,h,false);cam.aspect=w/h;dirty=true},
  tick(dt,free=true){T+=dt;let mv=false;for(const k in C){C[k].s(dt);if(Math.abs(C[k].x-C[k].to)>.0005||Math.abs(C[k].v)>.002)mv=true}sq.s(dt);if(Math.abs(sq.v)>.004||Math.abs(sq.x-1)>.001)mv=true;
   if(!drag){if(Math.abs(hv)>.01){hand+=hv*dt;hv*=Math.exp(-dt*2.4);mv=true}else if(free&&Math.abs(hand)>.001){hand*=Math.exp(-dt*1.4);mv=true}}else mv=true;
   if(age<4){age+=dt;place(age);mv=true}const lit=S.decor.includes('lumanari')&&!still;if(lit){for(const{im}of items)if(im.material.isMeshBasicMaterial)im.material.color.setRGB(2.2+.3*Math.sin(T*17),1.15+.12*Math.sin(T*23+1),.28);mv=true}
   if(!mv&&!dirty)return false;dirty=false;
   const c=C.cut.x,sh=Math.abs(c)<.012;/* closed: one seamless body instead of two halves */if(sh!==shut){shut=sh;whole.visible=sh;parts.forEach(p=>p.visible=!sh)}const a=SL/2,o=c*1.25;const sd=Math.min(1,Math.max(0,(c-.6)/.4)),q=sd*sd*(3-2*sd),R=S.kg<4?1:1.2;sliceG.position.set(Math.sin(a)*o*(1-.1*q)-Math.cos(a)*q*1.35*R,Math.sin(Math.min(1,Math.max(0,c))*Math.PI)*.12,Math.cos(a)*o*(1-.1*q)+Math.sin(a)*q*1.35*R);sliceG.rotation.y=c*.3+q*.75;
   spin.rotation.y=C.yaw.x+hand;stand.rotation.y=spin.rotation.y;spin.scale.set(2-sq.x>.5?1/Math.sqrt(sq.x):1,sq.x,1/Math.sqrt(sq.x));
   const tn=Math.tan(cam.fov*Math.PI/360)*C.dist.x;cam.position.set(0,C.h.x,C.dist.x);cam.lookAt(0,C.look.x,0);cam.setViewOffset(W,H,-C.x.x*W,C.y.x*H,W,H);cam.updateProjectionMatrix();r.render(sc,cam);return true}};
 build(false);apply();return api}
