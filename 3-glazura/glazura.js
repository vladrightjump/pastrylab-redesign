/* Glaze on a real photo. A 2D canvas keeps where the glaze has run; a small WebGL2 shader lights it.
   The cake itself is a plain <img>, so without WebGL the page still works. Coordinates are 0..1300, measured on the photo. */
window.Glaze=(box,cv,{still})=>{
const gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:false});if(!gl)return null;
const N=800,K=N/1300,c2=document.createElement('canvas');c2.width=c2.height=N;const g=c2.getContext('2d');
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,FS=`#version 300 es
precision highp float;uniform sampler2D G,M;uniform vec2 R;uniform float T,S,SX,SY;uniform vec3 C;out vec4 o;
float H(vec2 u){return textureLod(G,u,1.).a*.25+textureLod(G,u,2.5).a*.35+textureLod(G,u,4.).a*.4;}
float L(vec2 u){return dot(textureLod(G,u,2.).rgb,vec3(.6,.9,.4));}
void main(){vec2 u=vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.x);vec4 r=vec4(0);
 if(u.y>0.){vec4 t=textureLod(G,u,1.9);vec3 m=texture(M,u).rgb;float cov=smoothstep(.38,.62,t.a)*m.r;
  float e=.0045;vec2 d=vec2(H(u+vec2(e,0))-H(u-vec2(e,0)),H(u+vec2(0,e))-H(u-vec2(0,e)));
  vec2 q=vec2(L(u+vec2(e,0))-L(u-vec2(e,0)),L(u+vec2(0,e))-L(u-vec2(0,e)));
  float cx=clamp((u.x-.512)/.352,-1.,1.);float top=smoothstep(.335,.27,u.y-.0*cx);
  vec3 n=normalize(vec3(-d*4.2-q*.5+vec2(cx*.85*m.b*(1.-top),-.55*top),1.));
  vec3 a=t.a>.01?t.rgb/t.a:C;float lum=mix(.62,1.12,smoothstep(.45,.95,m.g));
  float edge=1.-smoothstep(.55,1.,H(u));vec3 c=a*lum*(1.-edge*.28);
  float w=smoothstep(.15,.0,abs(n.x+.48))*.34;w+=smoothstep(.09,.0,abs(n.x-.58))*.2;w*=mix(1.,.55,smoothstep(.3,.8,u.y));
  float sp=pow(max(dot(n,normalize(vec3(-.42,-.62,.66))),0.),46.)*.95;c+=vec3(1.,.985,.95)*(w+sp);
  c+=a*.35*pow(1.-n.z,2.);
  float sh=textureLod(G,u-vec2(-.004,.012),3.5).a*(1.-cov)*m.r*.34;r=vec4(c*cov,cov);r.a=max(r.a,sh);}
 if(S>.001){float w=.0125*S*(1.+.12*sin(u.y*26.-T*9.)+.35*smoothstep(-.2,-.75,u.y)),x=u.x-SX-.0022*sin(u.y*17.-T*7.)*S;float end=SY+w*.6*sqrt(max(0.,1.-(x/w)*(x/w)));
  float k=smoothstep(w,w-.003,abs(x))*step(u.y,end)*step(-1.2+0.,u.y);float z=x/w;vec3 c=C*(1.05-.5*z*z)+smoothstep(.16,.04,abs(z+.42))*.6+smoothstep(.1,.02,abs(z-.55))*.22;r=mix(r,vec4(c,1.),k);}
 o=r;}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return null;gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(P,n),tex=(i,n)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.uniform1i(U(n),i);return t};
tex(0,'G');tex(1,'M');let ready=false,dirty=true;
const upG=()=>{gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c2);gl.generateMipmap(gl.TEXTURE_2D)};
const im=new Image;im.onload=()=>{gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);upG();ready=true;dirty=true};im.src='img/mask.webp';
/* columns of glaze around the cylinder */
const Q=150,D=11,rn=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s)},co=Array.from({length:Q},(_,i)=>{const th=(-86+172*i/(Q-1))*Math.PI/180;let go=.5;for(let k=Math.floor(i/D)-1;k<=i/D+1;k++){const c=(k+.5+(rn(k)-.5)*.55)*D,z=(i-c)/(2.3+rn(k+50)*1.3);go=Math.max(go,.5+(.35+rn(k+9)*1.05)*Math.exp(-z*z))}return{u:Math.sin(th),c:Math.cos(th),v:0,f:0,col:'',go}});
const at=(o,f)=>{const q=Math.sqrt(Math.max(0,1-o.u*o.u));const ax=652+384*o.u,ay=276+101*q,rx=664.5+466*o.u,ry=288+136*q,bx=668+446*o.u,by=952+206*q;if(f<.12){const k=f/.12;return[ax+(rx-ax)*k,ay+(ry-ay)*k]}const k=(f-.12)/.88;return[rx+(bx-rx)*k,ry+(by-ry)*k]};
const stamp=(o,f,r)=>{const[x,y]=at(o,f);g.beginPath();g.ellipse(x*K,y*K,Math.max(5,r*Math.max(.3,o.c))*K,r*K*(f>.985?.5:1),0,0,7);g.fill()};
let col='#ffa50f',rgb=[1,.65,.06],str=0,strTo=0,px=.5,T=0;
const setCol=h=>{col=h;rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);dirty=true};
const pour=(ux,amt,w=.13)=>{for(const o of co){const d=(o.u-ux)/w,a=Math.exp(-d*d)*amt;if(a<.002)continue;if(o.col!==col){if(a<.02)continue;o.col=col;o.f=0;o.v=0}o.v=Math.min(1.5,o.v+a)}};
const step=dt=>{T+=dt;let mv=false;str+=(strTo-str)*(1-Math.exp(-dt*14));if(str<.004&&!strTo)str=0;
 for(const o of co){if(o.v<.003||o.f>=1.0)continue;mv=true;const sp=Math.min(.85,o.v*o.go*.62)*(o.f<.12?1.6:1),from=o.f;o.f=Math.min(1,o.f+sp*dt);o.v*=Math.exp(-dt*(.95+o.f*.5));g.fillStyle=o.col;const n=Math.max(1,Math.ceil((o.f-from)/.006)),r=(16+o.go*5)*(1.12-Math.min(.3,sp*.4));for(let i=1;i<=n;i++)stamp(o,from+(o.f-from)*i/n,r)}
 if(mv)upG();if(mv||str||dirty)draw();return mv||str>0};
const draw=()=>{if(!ready)return;dirty=false;const dpr=Math.min(devicePixelRatio||1,1.5),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.uniform2f(U('R'),w,h);gl.uniform1f(U('T'),T);gl.uniform1f(U('S'),str);const q=Math.sqrt(Math.max(0,1-px*px));gl.uniform1f(U('SX'),(664+452*px)/1300);gl.uniform1f(U('SY'),(284+126*q)/1300);gl.uniform3fv(U('C'),rgb);gl.drawArrays(gl.TRIANGLES,0,3)};
addEventListener('resize',()=>dirty=true);
return{step,setCol,pour,stream(on,x){strTo=on?1:0;if(x!==undefined)px=Math.max(-.93,Math.min(.93,x))},get x(){return px},fill(){for(const o of co){o.col=col;g.fillStyle=col;for(let f=0;f<=1;f+=.006)stamp(o,f,24);o.f=1}if(ready)upG();dirty=true;draw()},finish(k){for(const o of co)if(o.f<k*1.02){if(o.col!==col&&o.f===0)o.col=col;o.v=Math.max(o.v,.55+.4*k)}},u:x=>(x*1300-664)/466};
};
