// The main character of the Puerto Rico film beside his car: a boxy early-80s Corolla sedan, lowered, on gold rims, parked on a street of cement houses.
import * as THREE from 'three';
import {V,rng} from './engine.js';
import {M,add,rb,tex,cam} from './clean.js';
import {caco} from './cacomodel.js';
import {corolla,palm} from './car.js';
const rd=window.__rd,PI=Math.PI,mm={},m=c=>mm[c]||(mm[c]=M(c)),mat=c=>typeof c==='string'?m(c):c,bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,Math.min(r,w/2.01,h/2.01,d/2.01)),mat(c),x,y,z),cy=(p,a,b,h,c,x,y,z,n=40)=>add(p,new THREE.CylinderGeometry(a,b,h,n),mat(c),x,y,z),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
/* a Puerto Rican street: cement houses with iron grilles, palms, hills, a power line */
function house(p,x,z,w,c,tr,car){const g=grp(p,x,0,z),h=3.9,d=5;bx(g,w,h,d,c,0,h/2,-d/2,.03);bx(g,w+.8,.32,d+1.1,'#f6f3ea',0,h+.14,-d/2+.25,.05);bx(g,w,.5,.06,tr,0,.28,.02,.02);
 const win=(X,W)=>{bx(g,W+.24,1.74,.1,'#fbfaf5',X,2.15,.03,.03);bx(g,W,1.5,.06,'#38506a',X,2.15,.08,.01);for(let i=0;i<7;i++){const q=bx(g,W-.06,.13,.05,'#e8eef2',X,1.52+i*.21,.12,.01);q.rotation.x=.5}const n=Math.round(W/.24);for(let i=0;i<=n;i++)bx(g,.035,1.8,.035,tr,X-W/2+i*W/n,2.15,.3,.01);for(const y of[1.3,2.15,3.0])bx(g,W+.1,.045,.045,tr,X,y,.3,.01);for(let i=0;i<n;i+=2)add(g,new THREE.TorusGeometry(.105,.018,8,24),m(tr),X-W/2+(i+.5)*W/n,2.57,.3);for(const s of[-1,1])for(const y of[1.3,3.0])bx(g,.04,.04,.26,tr,X+s*W/2,y,.18,.01);bx(g,W+.4,.12,.4,'#fbfaf5',X,1.18,.18,.03)};
 const o=car*w*.27;win(-o,w*.36);bx(g,1.24,2.75,.1,'#fbfaf5',o,1.4,.03,.02);bx(g,1.02,2.55,.08,tr,o,1.32,.07,.02);for(const y of[.75,1.9])bx(g,.74,.85,.04,c,o,y,.11,.02);add(g,new THREE.SphereGeometry(.06,16,12),m('#e6b93b'),o+.38,1.3,.16);bx(g,1.6,.16,1,'#d9d4c8',o,.08,.5,.03);
 for(const X of[-w*.48,w*.48]){cy(g,.22,.17,.36,'#b5532f',X*.86,.2,.7,24);const f=grp(g,X*.86,.4,.7);for(let i=0;i<9;i++){const a=i*2.4,q=add(f,new THREE.SphereGeometry(.17,16,12),m(i%3?'#3f9a45':'#e8417c'),Math.cos(a)*.17,.1+(i%4)*.11,Math.sin(a)*.17);q.scale.setScalar(i%3?1:.55)}}
 cy(g,.5,.5,.95,'#2c5fa8',w*.22,h+.82,-2.4,32);cy(g,.53,.53,.08,'#244f8c',w*.22,h+1.32,-2.4,32);return g}
const s=new THREE.Scene();s.fog=new THREE.Fog('#bfeafa',38,110);s.background=tex(16,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0f9be2');q.addColorStop(.5,'#6fd0f5');q.addColorStop(.75,'#d6f4fb');g.fillStyle=q;g.fillRect(0,0,w,h)});
s.add(new THREE.HemisphereLight('#eef5ff','#d8c3a8',1.75));const key=new THREE.DirectionalLight('#fff1d6',2.7);key.position.set(-4,13,13);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-16,right:16,top:14,bottom:-12,near:1,far:50});key.shadow.bias=-.0004;key.shadow.normalBias=.03;s.add(key);
const strip=(h,d,c,y,z)=>add(s,new THREE.BoxGeometry(160,h,d,40,1,Math.ceil(d/4)),m(c),0,y,z);
{const q=add(s,new THREE.PlaneGeometry(160,40,40,10),m('#5d6169'),0,0,18.2);q.rotation.x=-PI/2;q.castShadow=false}cam.near=1;strip(.22,.3,'#d8d5cc',.07,-1.95);strip(.2,2.2,'#cfcabd',.06,-3.2);for(let x=-40;x<40;x+=2.2)bx(s,.03,.01,2.2,'#a9a497',x,.162,-3.2,.004);strip(.2,60,'#6dbb4e',.03,-34.2);for(let x=-39;x<40;x+=4)bx(s,2,.012,.16,'#f2c93a',x,.004,4.2,.005);
house(s,-10.8,-7,7.6,'#36b7b0','#f7f4ec',1);house(s,-1.8,-7.6,8,'#ffb347','#1f7f86',-1);house(s,7.4,-7,7.6,'#f27a8a','#fdfbf5',1);house(s,16.6,-7.6,8,'#8fc95a','#2d6b46',-1);house(s,-20,-7.4,8,'#b79be0','#fbf8ff',-1);
palm(s,-6.4,-5.4,6.6,3);palm(s,3.0,-5.3,7.3,2);palm(s,12,-5.6,6.4,5);palm(s,-15.6,-13,8.6,4);palm(s,2,-15,9.2,7);palm(s,8.5,-15,8.2,6);
{const r=rng(5);for(let i=0;i<16;i++){const q=add(s,new THREE.SphereGeometry(1,40,24),m(i%2?'#5fae6a':'#4c9c63'),-62+i*8.4,-2,-52-r()*16);q.scale.set(11+r()*7,10+r()*9,9);q.castShadow=false}const cl=M('#ffffff',{emissive:'#dff2ff',emissiveIntensity:.35,fog:false});for(const[x,y,z]of[[-22,27,-70],[-46,34,-72],[8,33,-75],[-6,24,-78]])for(let i=0;i<5;i++){const q=add(s,new THREE.SphereGeometry(2.3+Math.sin(i*2)*.6,24,18),cl,x+i*2.6-5,y+Math.sin(i*1.3)*.8,z);q.scale.y=.7;q.castShadow=false}
 for(const x of[-13.4,-.2+5.2,19]){cy(s,.13,.17,8.6,'#8b6a4a',x,4.3,-4.0,20);bx(s,.12,.14,2,'#7a5b3f',x,7.9,-4.0,.02);for(const z of[-.8,0,.8])cy(s,.05,.07,.18,'#d9dee6',x,8.05,-4+z,14)}
 for(const z of[-.8,0,.8])for(const[a,b]of[[-13.4,5],[5,19]]){const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push(V(a+(b-a)*u,8.12-1.1*4*u*(1-u),-4+z))}const q=add(s,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),40,.018,6),m('#2b2d33'));q.castShadow=false}}
const car=corolla();s.add(car);const H=caco();s.add(H.root);
const stand=(x,z,ry)=>{H.root.position.set(x,0,z);H.root.rotation.y=ry;H.legs.forEach((l,i)=>l.rotation.set(0,0,(i?1:-1)*.06));H.arms[0].rotation.set(-.1,0,-.24);H.arms[1].rotation.set(.04,0,.12);H.head.rotation.set(.02,0,-.03);H.setFace({mouth:'smile',eye:'blink'})};
const shot=(p,t,f,vp)=>{cam.fov=f;cam.aspect=vp?vp[2]/vp[3]:1080/1920;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();rd.autoClear=true;rd.render(s,cam)};
/* 0 beside the car, 1 closer, 2 from the back of the car, 3 the car alone from four sides */
window.pic=i=>{const W=rd.domElement.width,h=rd.domElement.height;rd.setScissorTest(false);rd.setViewport(0,0,W,h);H.root.visible=true;
 const L=x=>key.position.set(x,13,13);
 if(i===0){L(6);stand(.95,3.0,1.08);shot([12.6,2.9,9.4],[-.02,2.75,-.1],49)}
 if(i===1){L(6);stand(.95,3.0,1.08);shot([9.2,2.2,8.9],[.85,2.0,2.0],43)}
 if(i===2){L(-6);stand(-.95,3.0,-.72);shot([-12.6,2.9,9.4],[.02,2.75,-.1],49)}
 if(i===3){H.root.visible=false;rd.setScissorTest(true);[[[8.6,2.6,7.2],[.1,1,0]],[[0,1.9,12],[0,1.2,0]],[[11,1.7,0],[0,1.1,0]],[[-8.6,2.6,7.2],[-.1,1,0]]].forEach(([p,t],j)=>{L(j===3?-6:6);const v=[0,(3-j)*h/4,W,h/4];rd.setViewport(...v);rd.setScissor(...v);shot(p,t,j===2?22:26,v)});rd.setScissorTest(false)}};
window.ready=true;
