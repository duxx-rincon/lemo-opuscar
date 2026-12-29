// The new opening: a town without electricity, where nobody asks who gives the light. Same town, people and creature as clean4.js.
import * as THREE from 'three';
import {V,C,rng,clamp,lerp,ss,ease} from './engine.js';
import {M,add,tex} from './clean.js';
import './clean4.js';
const {s,cam,rd,sun,win,P,X,LG,LK,CAP,co,oc,halo,rays,hemi,key,inside,street0,freeze,put,arm,mv,set,T}=window.__st;
// windows light up one after another down the street: only those between lo and hi are lit
const U={lo:{value:99},hi:{value:99}};win.onBeforeCompile=q=>{Object.assign(q.uniforms,U);q.vertexShader='varying float vZ;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvZ=(modelMatrix*vec4(position,1.)).z;');q.fragmentShader='varying float vZ;uniform float lo,hi;\n'+q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat li=smoothstep(lo-.6,lo+.6,vZ)*(1.-smoothstep(hi-.6,hi+.6,vZ));totalEmissiveRadiance*=li;diffuseColor.rgb*=1.-.75*li;')};
const lit=z=>ss(U.lo.value-.6,U.lo.value+.6,z)*(1-ss(U.hi.value-.6,U.hi.value+.6,z));
const gl=(x,y,z,k)=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:halo.material.map,color:'#ffc04a',blending:THREE.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));q.position.set(x,y,z);q.scale.setScalar(k);s.add(q);return q};
const G=[];for(const[x,z]of[[6.1,-16.8],[-6.3,-14.6],[6.2,-36],[-6.4,-25.6],[6.0,3.2],[-6.2,4.4]])for(const q of[-.7,.7])G.push(gl(x+q,4.05,z,2.1));
// the bread stand: a string of bulbs under the awning and a cord to pull
const st=new THREE.Group();st.position.set(5,0,-3.8);st.rotation.y=-1.45;s.add(st);const bm=M('#fff3cf',{emissive:'#ffb63d',emissiveIntensity:0}),BU=[];st.updateMatrixWorld(true);
{const pt=i=>V(-1.2+i*.3,2.86-.09*Math.sin((i%4)/4*3.1416),1.07);const c=[...Array(9)].map((_,i)=>pt(i));add(st,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c.map(p=>p.clone().add(V(0,.13,0)))),60,.018,6),M('#2b2f45'),0,0,0);c.forEach(p=>{const m=bm.clone();add(st,new THREE.CylinderGeometry(.045,.045,.1,10),M('#2b2f45'),p.x,p.y+.1,p.z);add(st,new THREE.SphereGeometry(.095,16,12),m,p.x,p.y,p.z);BU.push([m,gl(...st.localToWorld(p.clone()).toArray(),.95)])})}
const cord=add(s,new THREE.CylinderGeometry(.018,.018,1,8),M('#f7f3e8')),knob=add(s,new THREE.SphereGeometry(.075,14,10),M('#e8443a'));
// the power: gold drops that run between the lamp and the windows
const ND=46,NT=7,sp=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:'#ffd84a',fog:false}),ND*NT);sp.frustumCulled=false;s.add(sp);const r=rng(23),PT=[...Array(ND)].map((_,i)=>{const d=i%2?1:-1,z=-2-r()*62;return{a:V(d*(14+r()*9),62+r()*18,-116),m:V(d*(9+r()*9),40+r()*16,z*.5-50),b:V(d*(5.9+r()*.5),4.5+r()*8,z),o:r()}});const M4=new THREE.Matrix4(),Q0=new THREE.Quaternion();
const drops=(k,rev)=>{sp.visible=k>0&&k<1;if(!sp.visible)return;PT.forEach((p,i)=>{for(let j=0;j<NT;j++){let u=(k*1.75-p.o*.6)-j*.013;const on=u>0&&u<1;u=clamp(u);if(rev)u=1-u;const v=1-u,q=p.a.clone().multiplyScalar(v*v).addScaledVector(p.m,2*u*v).addScaledVector(p.b,u*u),z=on?(.05+.0024*q.distanceTo(cam.position))*(1-j/NT*.8):1e-5;sp.setMatrixAt(i*NT+j,M4.compose(q,Q0,V(z,z,z)))}});sp.instanceMatrix.needsUpdate=true};
// his shadow on the glass of the lamp
const rt=new THREE.WebGLRenderTarget(768,768),ts=new THREE.Scene(),oc2=new THREE.OrthographicCamera(-11,11,18.6,-3.4,-60,60);ts.overrideMaterial=new THREE.MeshBasicMaterial({color:'#000'});oc2.position.z=20;
const shM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:rt.texture},o:{value:0},x:{value:0}},vertexShader:'varying vec3 p;void main(){p=position/13.12;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D m;uniform float o,x;varying vec3 p;void main(){if(p.z<0.)discard;vec2 q=(p.xy-vec2(x,0.))*.52+.5;float a=0.;for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++)a+=texture2D(m,q+vec2(i,j)*.0045).a;a/=49.;float e=smoothstep(1.,.82,length(p.xy));gl_FragColor=vec4(.2,.07,.015,a*o*e);}'}),sh=new THREE.Mesh(new THREE.SphereGeometry(13.12,96,64),shM);sun.add(sh);sh.renderOrder=3;
const shadow=(o,x,t,ry)=>{sh.visible=o>0;if(!o)return;shM.uniforms.o.value=o;shM.uniforms.x.value=x;const R=LK.R.root,p=R.parent,po=R.position.clone(),ro=R.rotation.clone(),sc=R.scale.x;ts.add(R);R.position.set(0,0,0);R.rotation.set(0,ry,0);R.scale.setScalar(1);LK.R.sway(t);R.visible=true;const a=rd.getClearAlpha(),c=rd.getClearColor(new THREE.Color());rd.setRenderTarget(rt);rd.setClearColor('#000',0);rd.autoClear=true;rd.render(ts,oc2);rd.setRenderTarget(null);rd.setClearColor(c,a);p.add(R);R.position.copy(po);R.rotation.copy(ro);R.scale.setScalar(sc)};
let g=0;const cl={x:32,back:1};const only=(...k)=>{for(const n in P)P[n].root.visible=k.includes(n);for(const n in X)X[n].root.visible=k.includes(n);LG.held.forEach(h=>h.visible=true)};
const stroll=(k,x,z,a,v,i)=>{const p=put(k,x+Math.sin(a)*v*(g-8.7),z+Math.cos(a)*v*(g-8.7),a),c=p.root.scale.y,ph=(g-8.7)*v*3.1416/(.98*c)+i*1.9,w=Math.sin(ph);p.legs[0].rotation.x=w*.5;p.legs[1].rotation.x=-w*.5;arm(p,0,-w*.42,.05);arm(p,1,w*.42,.05);p.root.position.y=-.105*c*w*w;return p};
// the old man stands still and looks up at the lamp
const old=(k)=>{const L=put('lamp',-.55,-3,3.1416);L.head.rotation.set(lerp(-.05,-.34,k),.03*Math.sin(g*.9),0);L.b.rotation.x=-.03*k;L.root.scale.y=L.root.scale.x*(1+.006*Math.sin(g*2.4));arm(L,0,0,.07);arm(L,1,0,.07);L.setFace({eye:Math.abs(g-9.75)<.05?'blink':'',mouth:''});return L};
// from, to, time of the street at the start, speed, camera, extra
const Z=[
 [0,2.9,.1,.95,(t,k)=>{const e=ease.io(clamp((t-.7)/2.3)),q=.35*k+.65*e;return{p:mv([.5,4.7,20.5],[0,7.4,12],q),t:mv([.0,11.0,-14],[0,19.4,-20],e),f:lerp(66,61,e),r:.015*(1-e),c:[0,0,-12],x:32,back:1}}],
 [2.9,4.5,.9,1,(t,k)=>({p:mv([3.0,1.9,-3.6],[2.5,1.75,-4.3],k),t:mv([-2.1,1.9,-11],[-1.8,1.9,-11],k),f:56,r:.02*(1-k),c:[-1,0,-9],x:16})],
 [4.5,6.2,.6,1,(t,k)=>{const e=ease.io(k);return{p:mv([.7,2.15,-1.5],[1.2,2.1,-1.8],e),t:mv([5.4,2.35,-3.35],[5.4,2.4,-3.35],e),f:54,r:-.015,c:[4.5,0,-3.5],x:9}}],
 [6.2,7.55,2.2,1,(t,k)=>{const e=ease.io(k);return{p:mv([-1.6,3.2,3.5],[-.6,4.6,.5],e),t:mv([1.2,7.2,-14],[.4,12.5,-14],e),f:62,r:-.02*(1-e),c:[0,0,-12],x:30,back:1}}],
 [7.55,8.7,3,.5,(t,k)=>{const e=ease.out(k);return{p:mv([30,50,-26],[33,62,-46],e),t:mv([3,66,-138],[1,75,-138],e),f:lerp(62,56,e),r:.03*(1-e),c:[0,60,-100],x:60}}],
 [8.7,10.0,0,.5,(t,k)=>({p:mv([1.0,1.75,-7.6],[.75,1.85,-6.9],k),t:mv([-.35,2.15,-3],[-.4,2.2,-3],k),f:46,r:.015,c:[-.5,0,-2],x:12,front:[.35,.95,-.75]})],
 [10.0,11.2,2.6,.9,(t,k)=>({p:mv([.55,1.15,1.1],[.2,1.0,.75],k),t:mv([-.25,3.35,-6],[-.2,3.6,-6],k),f:60,r:-.01,c:[0,0,-6],x:16,back:1})],
 [15.7,17.15,0,1,(t,k)=>{const e=.45*k+.55*ease.io(k);return{p:mv([-2.2,7.6,8.2],[-1.6,6.5,4.4],e),t:mv([.8,9.2,-12],[.8,8.4,-14],e),f:62,r:lerp(-.03,.01,e),c:[0,0,-8],x:26,back:1,sh:g>16.35?Math.exp(-(g-16.35)*9)*.08:0,snow:ss(16.35,16.65,g)}}],
 [17.15,18.4,5.12,.7,null]];
const PULL=5.12,WV=6.3;
window.__cam=t=>{const z=Z.find(q=>g>=q[0]&&g<q[1]);if(!z||!z[4])return null;const S=z[4](t,(g-z[0])/(z[1]-z[0]));if(S.front){S.day=S.front;S.front=null}return S};
window.__pre=t=>{const z=Z.find(q=>g>=q[0]&&g<q[1]),a=z?z[0]:99,day=t<T.off;
 // what is lit: nothing at first; from 6.3 s down the street; from 15.8 s it goes out again, the near ones first
 const w=lerp(8,-104,clamp((g-WV)/1.0));U.lo.value=g<WV?99:w;U.hi.value=g<15.85?200:lerp(30,-104,clamp((g-15.85)/.5));if(g>16.35)U.hi.value=-300;win.emissiveIntensity=1.35;G.forEach(q=>q.material.opacity=.85*lit(q.position.z));
 const bl=i=>g<PULL+.04+i*.06?0:g<15.85?1:0;BU.forEach(([m,h],i)=>{const o=bl(i),f=o*(1+1.2*Math.exp(-(g-PULL-.04-i*.06)*7)*(g<8?1:0));m.emissiveIntensity=1.3*o;h.material.opacity=Math.min(1,.4*f);h.scale.setScalar(.55+.25*f)});
 drops(a===6.2?.06+.9*clamp((g-6.2)/1.35):a===7.55?.3+.4*(g-7.55)/1.15:a===15.7?clamp((g-15.8)/.85):0,a===15.7);
 cord.visible=knob.visible=false;
 if(a===4.5){only('baker','host');P.host.root.position.set(3.5,0,-5.0);const b=P.baker,q=ss(PULL-.42,PULL-.1,g),d=ss(PULL-.06,PULL+.05,g)*(1-ss(PULL+.2,PULL+.5,g)),e=ss(PULL+.45,PULL+.9,g);arm(b,1,-.5,.1);arm(b,0,lerp(-1.25,-2.75+.42*d,q*(1-e)),.05+.12*q*(1-e));b.head.rotation.x=-.16*q*(1-.4*e);b.setFace({my:700,eye:g>PULL+.2?'happy':'',mouth:'smile'});P.host.setFace({eye:g>PULL+.35?'happy':'',mouth:'smile'});P.host.head.rotation.x=-.2*ss(PULL+.1,PULL+.4,g);
  b.root.updateMatrixWorld(true);const h=b.arms[0].localToWorld(V(0,-.8,.05)),top=3.45,free=2.62,on=q>.97&&e<.03,y=on?h.y:free;const x=__hx.x,zz=__hx.z;cord.visible=knob.visible=true;cord.position.set(x,(top+y)/2,zz);cord.scale.y=top-y;knob.position.set(x,y,zz)}
 if(a===8.7){only('lamp','j','granny','h');stroll('j',1.5,.8,0,1.1,3);stroll('granny',-3.6,3.2,0,.9,1);stroll('h',.5,6,0,1.1,5);old(ss(8.8,9.5,g))}
 const dg=a!==4.5&&a!==8.7&&a!==10;LG.dog.visible=LG.leash.visible=dg;if(a===10)P.cool.root.visible=false;
 if(a===10)old(1);
 if(a===7.55){halo.material.opacity=.4;shadow(.78*ss(7.6,8.1,g),lerp(.02,.2,(g-7.55)/1.15),g*1.4,lerp(-.35,.25,(g-7.55)/1.15))}else sh.visible=false;
 if(z&&a===8.7){key.position.copy(key.target.position).add(V(.35,.95,-.75).normalize().multiplyScalar(40));hemi.intensity=2.1}};
let __hx=null;{ // where the baker's hand is when it is up: the cord hangs there
 set(0,null);g=4.6;put('baker',5.9,-3.7,-1.45);arm(P.baker,0,-2.75,.17);P.baker.root.updateMatrixWorld(true);__hx=P.baker.arms[0].localToWorld(V(0,-.8,.05));window.__hand=__hx.toArray()}
window.renderAt=tg=>{g=tg;const cz=g>=18.4,inn=g>=11.2&&g<15.7;
 if(inn){G.forEach(q=>q.visible=false);BU.forEach(q=>q[1].visible=false);sp.visible=cord.visible=knob.visible=sh.visible=st.visible=false;const t=g<13.58?lerp(0,1.12,(g-11.2)/2.38):g<14.95?lerp(1.12,2.049,(g-13.58)/1.37):lerp(2.051,2.95,(g-14.95)/.75);set(g,null);inside(t);rd.autoClear=true;rd.render(s,cam);rd.autoClear=false}
 else{G.forEach(q=>q.visible=true);BU.forEach(q=>q[1].visible=true);st.visible=true;LK.g.visible=LK.h.visible=false;sun.rotation.y=0;sun.children[0].visible=true;const z=Z.find(q=>g>=q[0]&&g<q[1]);let t=cz?5.95:z[2]+(g-z[0])*z[3];if(z&&z[0]===15.7)t=T.off+(g-16.35)*.5;set(g,cz?freeze(Math.min(2.59,(g-18.4)*2.6/2.3)):null);street0(t)}
 const ci=CAP.findIndex(c=>g>=c[0]&&g<c[1]);if(ci>=0){const a=clamp((g-CAP[ci][0]+.034)/.12),z=.72+.28*(1+1.9*Math.pow(a-1,3)+.9*(a-1)**2);co[ci].children[0].scale.set(z,z,1);rd.render(co[ci],oc)}};
window.ready=true;
