/* Liquid edge: glaze that looks thick. One hidden WebGL2 canvas serves every drip on the page.
   Licoare.draw(canvas,{w,h,base,drips,col,mode}) draws into a plain 2D canvas, sizes in CSS px.
   drips: [x, half width of the neck, y of the bead, bead radius]. mode 0 glaze, 1 plain mask, 2 only light and shadow.
   window.Licoare is null when WebGL2 is missing; the page then keeps its flat SVG drips. */
window.Licoare=(()=>{
const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:false,alpha:true});if(!gl)return null;
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,FS=`#version 300 es
precision highp float;uniform vec2 S;uniform float P,B,T,K;uniform int N,M;uniform vec4 D[16];uniform vec3 C;out vec4 o;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
/* distance to the glaze: a ceiling plus hanging drips, melted together */
float F(vec2 q){float d=q.y-B;for(int i=0;i<N;i++){vec4 a=D[i];float dx=abs(q.x-a.x);if(dx>a.w+K*3.)continue;float L=max(1.,a.z-B),t=clamp((q.y-B)/L,0.,1.);
  float r=mix(a.y*1.12,a.y,smoothstep(0.,.5,t));r=mix(r,a.w,smoothstep(.45,1.,t));
  vec2 e=vec2(dx,q.y-clamp(q.y,B-40.,a.z));d=sm(d,length(e)-r,K);}return d;}
float box(vec2 p,vec2 c,vec2 s,float b){vec2 q=abs(p-c)-s;return smoothstep(b,-b,max(q.x,q.y));}
void main(){vec2 q=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)/P;float d=F(q);
 float cov=smoothstep(.6,-.6,d*P);if(M==1){o=vec4(cov);return;}
 vec4 r=vec4(0);
 if(d<1.){float t=clamp(-d/T,0.,1.),k=1.-t;float e=1.2;vec2 g=vec2(F(q+vec2(e,0))-F(q-vec2(e,0)),F(q+vec2(0,e))-F(q-vec2(0,e)));g/=max(length(g),1e-4);
  /* round lip, flat inside and flat where the drips leave the ceiling */float sl=k*k*(3.-2.*k)*.96*smoothstep(B-1.,B+T*1.5,q.y);vec3 n=vec3(g*sl,sqrt(max(.02,1.-sl*sl)));
  vec3 L=normalize(vec3(-.45,-.7,.62));float df=dot(n,L)/L.z;/* 1 on the flat part, so the glaze meets the next section exactly */
  float up=clamp(df,.0,1.7);vec3 c=C*mix(1.,up*.55+.45,.85);c=mix(c,C*C*1.08,sl*smoothstep(1.,.2,df)*.55);/* thick edges take a deeper colour */
  c+=C*.22*pow(1.-n.z,2.)*step(.3,n.y);/* light coming back from below */
  vec3 R=reflect(vec3(0,0,-1),n);float w=box(R.xy,vec2(-.62,-.5),vec2(.17,.26),.07)*.8+box(R.xy,vec2(.72,-.1),vec2(.05,.4),.05)*.3+pow(max(dot(n,normalize(vec3(-.35,-.55,.76))),0.),90.)*.35*smoothstep(0.,.25,sl);
  if(M==2){float dk=clamp((1.-up)*.55,0.,.5)*step(.001,sl);float a=clamp(w+dk,0.,1.);r=vec4(vec3(w),a)*cov;}else r=vec4(c+w,1.)*cov;}
 /* the lip throws a soft shadow down and to the right */
 float s=F(q-vec2(5.,13.));float sh=smoothstep(26.,-8.,s)*.3*(1.-cov);r.a+=sh*(1.-r.a);o=r;}`;
const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U={};for(const n of['S','P','B','T','K','N','M','D','C'])U[n]=gl.getUniformLocation(p,n);
const rgb=c=>{const m=c.match(/[\d.]+/g);return c[0]==='#'?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255):m.slice(0,3).map(v=>v/255)};
const buf=new Float32Array(64);
const draw=(c,{w,h,base,drips,col,mode=0,over})=>{const dp=Math.min(devicePixelRatio||1,1.5),W=Math.round(w*dp),H=Math.round(h*dp);if(!W||!H)return;
 if(cv.width<W||cv.height<H){cv.width=Math.max(cv.width,W);cv.height=Math.max(cv.height,H)}if(!over&&(c.width!==W||c.height!==H)){c.width=W;c.height=H}
 /* only the rows around the lip need the shader; everything above is flat colour */
 let hi=base;for(const d of drips)hi=Math.max(hi,d[2]+d[3]);hi=Math.min(h,hi+50);const T=Math.min(34,w/drips.length*.3),lo=Math.max(0,Math.min(h,base-T-60)),x=c.getContext('2d');if(!over)x.clearRect(0,0,W,H);
 if(lo>0&&mode<2){x.fillStyle=mode?'#fff':col;x.fillRect(0,0,W,Math.ceil(lo*dp))}const y0=Math.floor(lo*dp),hh=Math.ceil(hi*dp)-y0;if(hh<=0)return;
 gl.viewport(0,0,W,hh);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 drips.forEach((d,i)=>{buf[i*4]=d[0];buf[i*4+1]=d[1];buf[i*4+2]=d[2]-y0/dp;buf[i*4+3]=d[3]});
 gl.uniform2f(U.S,W,hh);gl.uniform1f(U.P,dp);gl.uniform1f(U.B,base-y0/dp);gl.uniform1f(U.T,T);gl.uniform1f(U.K,w/drips.length*.42);gl.uniform1i(U.N,drips.length);gl.uniform1i(U.M,mode);gl.uniform4fv(U.D,buf);gl.uniform3fv(U.C,rgb(col));gl.drawArrays(gl.TRIANGLES,0,3);
 x.drawImage(cv,0,cv.height-hh,W,hh,0,y0,W,hh)};
return{draw}})();
