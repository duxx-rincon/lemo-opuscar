// Shared engine: seeded noise, SDF sculpting, deforming surfaces, painted toon material, outlines.
import * as THREE from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), C=h=>new THREE.Color(h);
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const ease={io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,strike:x=>x*x*x*x,back:x=>1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2),s:x=>x*x*(3-2*x)};
/* ---------- canvas ---------- */
export function canvas(w,h,fn,opt={}){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=opt.data?THREE.NoColorSpace:THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.userData={c,g};return t}
export function strokes(g,w,h,n,cols,o={}){const r=rng(o.seed||1),{len=80,wid=10,ang=0,spread=.5,alpha=.25}=o;g.lineCap='round';
  for(let i=0;i<n;i++){const x=r()*w,y=r()*h,a=ang+(r()-.5)*spread*2,l=len*(.4+r()),b=wid*(.3+r());const col=cols[r()*cols.length|0];
    for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){const X=x+ox*w,Y=y+oy*h;if(X<-l||X>w+l||Y<-l||Y>h+l)continue;
      for(let k=0;k<4;k++){g.globalAlpha=alpha*(.5+.5*((i*7+k*3)%5)/5);g.strokeStyle=col;g.lineWidth=b/3;const p=(k-1.5)*b/4;g.beginPath();g.moveTo(X-Math.sin(a)*p,Y+Math.cos(a)*p);
        g.quadraticCurveTo(X+Math.cos(a)*l/2+Math.sin(a)*l*.12,Y+Math.sin(a)*l/2-Math.cos(a)*l*.12,X+Math.cos(a)*l-Math.sin(a)*p,Y+Math.sin(a)*l+Math.cos(a)*p);g.stroke()}}}
  g.globalAlpha=1}
const brush=canvas(512,512,(g,w,h)=>{g.fillStyle='rgb(128,128,128)';g.fillRect(0,0,w,h);
  strokes(g,w,h,900,['rgb(255,90,128)','rgb(20,150,90)','rgb(190,40,220)','rgb(90,220,60)','rgb(128,128,128)'],{len:95,wid:17,ang:.7,spread:.55,alpha:.35,seed:5})},{data:true});
brush.generateMipmaps=true;brush.minFilter=THREE.LinearMipmapLinearFilter;
/* ---------- globals shared by every material ---------- */
export const G={uBrush:{value:brush},uSh:{value:C(0)},uShSkin:{value:C(0)},uKey:{value:C(0)},uRim:{value:C(0)},uRimDir:{value:V(1,0,0)},
 uSh2:{value:C('#8d5a86')},uKey2:{value:C('#ffe9b8')},uFog2:{value:C('#ffb066')},uWave:{value:-1},uSunP:{value:V()},
 uPt:{value:V()},uPtCol:{value:C(0)},uPtR:{value:2},uFog:{value:C(0)},uFogD:{value:new THREE.Vector2(60,200)},uHF:{value:1},uWin:{value:1},uT:{value:0}};
const ramp=(()=>{const n=64,d=new Uint8Array(n);for(let i=0;i<n;i++)d[i]=i<33?0:i<43?135:255;const t=new THREE.DataTexture(d,n,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
export function toon(o={}){const m=new THREE.MeshToonMaterial({color:o.color||'#fff',map:o.map||null,vertexColors:!!o.vc,gradientMap:ramp,side:o.side||THREE.FrontSide});
  if(o.win)m.emissiveMap=o.win,m.emissive=C('#ffffff');
  const u={uSkin:{value:o.skin?1:0},uBS:{value:o.bs||2},uBA:{value:o.ba??.45},uBN:{value:o.bn??.35},uRA:{value:o.rim??1}};
  m.customProgramCacheKey=()=>'t'+(o.rest?1:0)+(o.win?1:0);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,G,u);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vObj,vON,vW;${o.rest?'attribute vec3 rest;':''}`).replace('#include <begin_vertex>',`#include <begin_vertex>
      vObj=${o.rest?'rest':'position'};vON=normal;
      #ifdef USE_INSTANCING
      vObj+=instanceMatrix[3].xyz*.37;
      #endif`).replace('#include <project_vertex>',`#include <project_vertex>
      {vec4 wp=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
      #endif
      vW=(modelMatrix*wp).xyz;}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vObj,vON,vW;uniform sampler2D uBrush;uniform vec3 uSh,uShSkin,uKey,uRim,uRimDir,uSh2,uKey2,uFog2,uSunP,uPt,uPtCol,uFog;uniform vec2 uFogD;uniform float uWave,uPtR,uSkin,uBS,uBA,uBN,uRA,uWin,uHF;vec4 br;
      vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n)+.001,vec3(4.));w/=w.x+w.y+w.z;return texture2D(uBrush,p.zy)*w.x+texture2D(uBrush,p.xz)*w.y+texture2D(uBrush,p.xy)*w.z;}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      br=tri(vObj*uBS,vON);vec4 b2=tri(vObj*uBS*.31+.3,vON);br=mix(br,b2,.4);
      diffuseColor.rgb*=1.+(br.r-.5)*uBA;diffuseColor.rgb*=mix(vec3(1.),vec3(1.14,.97,.86),clamp((br.g-.45)*uBA*4.,-1.,1.));`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      normal=normalize(normal+(br.rgb-.5)*uBN*2.);`)
    .replace('#include <opaque_fragment>',`
      vec3 dc=max(diffuseColor.rgb,vec3(.0005));float k=clamp(dot(reflectedLight.directDiffuse,vec3(1.))/dot(dc,vec3(1.)),0.,1.);
      float ds=distance(vW,uSunP);float wv=smoothstep(uWave,uWave-9.,ds+(br.g-.5)*8.);
      vec3 sh=mix(mix(uSh,uShSkin,uSkin),uSh2,wv),ky=mix(uKey,uKey2,wv);
      vec3 col=dc*mix(sh,ky,k);
      vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 pl=uPt-vW;float pd=length(pl);
      float a=max(dot(wn,pl/pd)*.9+.1,0.)/(1.+pd*pd/(uPtR*uPtR));a=smoothstep(.10,.13,a)*.3+smoothstep(.28,.32,a)*.35+smoothstep(.5,.55,a)*.35;
      col+=dc*uPtCol*a;
      float fr=1.-max(dot(normal,normalize(vViewPosition)),0.);
      col+=uRim*uRA*smoothstep(.58,.64,fr+(br.r-.5)*.2)*smoothstep(.05,.3,dot(normal,uRimDir))*(.35+dc);
      ${o.win?'col+=totalEmissiveRadiance*mix(uWin,1.6,wv)*vec3(1.5,.85,.35);':''}
      float f=smoothstep(uFogD.x,uFogD.y,length(vViewPosition));f=mix(f,floor(f*7.+br.r)/7.,.5);
      float hf=smoothstep(-22.,-52.,vW.y)*.55*uHF;col=mix(col,mix(uFog,uFog2,wv),clamp(max(f,hf),0.,1.));
      outgoingLight=col;
      #include <opaque_fragment>`)};
  return m}
/* ---------- outline (inverted hull, inked variable width) ---------- */
export const outU={uPx:{value:1}};
export function outline(px=4,col='#1f1026'){return new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{w:{value:px},c:{value:C(col)},...outU},
 vertexShader:`uniform float w,uPx;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
 #endif
 vec4 mv=modelViewMatrix*p;vec4 c=projectionMatrix*mv;vec3 vn=normalize(normalMatrix*n);vec2 d=vn.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.);
 float k=clamp(5./max(-mv.z,.1),.22,1.5)*(.78+.3*sin(position.x*9.+position.y*13.+position.z*7.));
 c.xy+=d*min(l*3.,1.)*w*k*uPx*vec2(2./1080.,2./1920.)*c.w;gl_Position=c;}`,fragmentShader:`uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}`})}
const olc={};const ol=px=>olc[px]||(olc[px]=outline(px));
export function mesh(geo,mat,px=0){const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;if(px){const o=new THREE.Mesh(geo,ol(px));o.frustumCulled=false;m.add(o)}return m}
export function smooth(g){g=g.clone();g.deleteAttribute('normal');const uv=g.attributes.uv;g.deleteAttribute('uv');g=mergeVertices(g,1e-4);g.computeVertexNormals();return g}
/* ---------- SDF sculpting -> surface nets ---------- */
export const sd={sph:(p,c,r)=>Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])-r,
 ell:(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=Math.hypot(x,y,z);const k1=Math.hypot(x/r[0],y/r[1],z/r[2]);return k1<1e-6?-Math.min(...r):k*(k-1)/k1},
 cap:(p,a,b,r,r2=r)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2];const h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-lerp(r,r2,h)},
 box:(p,c,b,r)=>{const x=Math.abs(p[0]-c[0])-b[0]+r,y=Math.abs(p[1]-c[1])-b[1]+r,z=Math.abs(p[2]-c[2])-b[2]+r;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r},
 u:(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return lerp(b,a,h)-k*h*(1-h)},sub:(a,b,k)=>-sd.u(-a,b,k)};
export function sculpt(f,lo,hi,step,color){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/step)+1),[nx,ny,nz]=n,D=new Float32Array(nx*ny*nz),I=(x,y,z)=>x+nx*(y+ny*z);
  for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)D[I(x,y,z)]=f([lo[0]+x*step,lo[1]+y*step,lo[2]+z*step]);
  const id=new Int32Array(nx*ny*nz).fill(-1),P=[],N=[],K=[],F=[];
  for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){let s=[0,0,0],c=0;const v=k=>D[I(x+(k&1),y+(k>>1&1),z+(k>>2&1))];
    for(let a=0;a<8;a++)for(const b of[1,2,4])if(!(a&b)){const p=v(a),q=v(a|b);if((p<0)!==(q<0)){const t=p/(p-q);s[0]+=(a&1)+(b===1?t:0);s[1]+=(a>>1&1)+(b===2?t:0);s[2]+=(a>>2&1)+(b===4?t:0);c++}}
    if(c){const p=[lo[0]+(x+s[0]/c)*step,lo[1]+(y+s[1]/c)*step,lo[2]+(z+s[2]/c)*step];id[I(x,y,z)]=P.length/3;P.push(...p);const e=step*.7,g=[0,1,2].map(i=>{const a=[...p],b=[...p];a[i]+=e;b[i]-=e;return f(a)-f(b)}),l=Math.hypot(...g)||1;N.push(g[0]/l,g[1]/l,g[2]/l);if(color){const q=color(p,g.map(v=>v/l));K.push(q.r,q.g,q.b)}}}
  for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const a=D[I(x,y,z)]<0;
    const q=(b,i,j,k,l)=>{if(a!==b){const w=[i,j,k,l].map(t=>id[t]);a?F.push(w[0],w[1],w[2],w[0],w[2],w[3]):F.push(w[0],w[2],w[1],w[0],w[3],w[2])}};
    q(D[I(x+1,y,z)]<0,I(x,y-1,z-1),I(x,y,z-1),I(x,y,z),I(x,y-1,z));q(D[I(x,y+1,z)]<0,I(x-1,y,z-1),I(x-1,y,z),I(x,y,z),I(x,y,z-1));q(D[I(x,y,z+1)]<0,I(x-1,y-1,z),I(x,y-1,z),I(x,y,z),I(x-1,y,z))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));if(color)g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(F);return g}
/* ---------- deforming parametric surface (cloth, limbs) ---------- */
export class Surf{constructor(nu,nv,rest){this.nu=nu;this.nv=nv;const n=(nu+1)*(nv+1),g=this.g=new THREE.BufferGeometry(),uv=[],rs=[],ix=[];
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){uv.push(i/nu,1-j/nv);rs.push(...rest(i/nu,j/nv));if(i<nu&&j<nv){const a=j*(nu+1)+i,b=a+nu+1;ix.push(a,b,a+1,b,b+1,a+1)}}
   g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('rest',new THREE.Float32BufferAttribute(rs,3));g.setIndex(ix);this.first=true}
  update(fn){const{nu,nv,g}=this,p=g.attributes.position.array;const o=V();let q=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){fn(i===nu?0:i/nu,j/nv,o);p[q++]=o.x;p[q++]=o.y;p[q++]=o.z}
   if(this.first){this.first=false;let v=0;const x=g.index.array,A=V(),B=V(),D=V(),c=V();g.computeBoundingBox();g.boundingBox.getCenter(c);for(let i=0;i<x.length;i+=3){A.fromArray(p,x[i]*3).sub(c);B.fromArray(p,x[i+1]*3).sub(c);D.fromArray(p,x[i+2]*3).sub(c);v+=A.dot(B.cross(D))}if(v<0)for(let i=0;i<x.length;i+=3){const t=x[i];x[i]=x[i+1];x[i+1]=t}}
   g.attributes.position.needsUpdate=true;g.computeVertexNormals();const n=g.attributes.normal.array;
   for(let j=0;j<=nv;j++){const a=j*(nu+1)*3,b=a+nu*3;const s=V(n[a]+n[b],n[a+1]+n[b+1],n[a+2]+n[b+2]).normalize();for(const k of[a,b]){n[k]=s.x;n[k+1]=s.y;n[k+2]=s.z}}
   g.attributes.normal.needsUpdate=true}}
// tube along a curve fn(v)->Vector3, radius fn(v,ang)->[rx,rz], ref = side direction hint
export function tubeUpdate(S,cur,rad,ref){const c=[],X=[],Z=[];for(let j=0;j<=S.nv;j++){const v=j/S.nv,p=cur(v),a=cur(Math.max(0,v-.01)),b=cur(Math.min(1,v+.01)),T=b.sub(a).normalize(),r=typeof ref==='function'?ref(v):ref;const x=r.clone().addScaledVector(T,-r.dot(T)).normalize();c.push(p);X.push(x);Z.push(T.clone().cross(x))}
  S.update((u,v,o)=>{const j=Math.round(v*S.nv),a=u*Math.PI*2,[rx,rz]=rad(v,a);o.copy(c[j]).addScaledVector(X[j],Math.cos(a)*rx).addScaledVector(Z[j],Math.sin(a)*rz)})}
export const bez=(a,b,c)=>v=>{const w=1-v;return V(w*w*a.x+2*w*v*b.x+v*v*c.x,w*w*a.y+2*w*v*b.y+v*v*c.y,w*w*a.z+2*w*v*b.z+v*v*c.z)};
export const limb=(a,k,b)=>v=>{const f=.3;if(v<.5-f/2)return a.clone().lerp(k,v*2);if(v>.5+f/2)return k.clone().lerp(b,v*2-1);const A=a.clone().lerp(k,1-f),B=k.clone().lerp(b,f);return bez(A,k,B)((v-.5+f/2)/f)};
export const capR=v=>Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(1-clamp(v*12),2))),Math.sqrt(Math.max(0,1-Math.pow(1-clamp((1-v)*12),2))));
