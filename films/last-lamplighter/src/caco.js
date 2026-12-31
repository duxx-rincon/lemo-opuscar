// Pictures of the main character of the Puerto Rico film (the model is in cacomodel.js).
import * as THREE from 'three';
import {V} from './engine.js';
import {M,add,rb,tex,cam} from './clean.js';
import {caco} from './cacomodel.js';
const rd=window.__rd,mm={},m=c=>mm[c]||(mm[c]=M(c)),bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,r),typeof c==='string'?m(c):c,x,y,z),cyl=(a,b,h,n=48)=>new THREE.CylinderGeometry(a,b,h,n),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
/* pictures: 0 the character, 1 all sides, 2 close-up of the face, 3 the arm */
const s=new THREE.Scene(),hemi=new THREE.HemisphereLight('#eef5ff','#d8c3a8',1.75),key=new THREE.DirectionalLight('#fff1d6',2.6);key.position.set(-7,11,14);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:40});key.shadow.bias=-.0004;key.shadow.normalBias=.02;s.add(hemi,key);const rim=new THREE.DirectionalLight('#bfe4ff',1.6);rim.position.set(6,6,-8);s.add(rim);
s.background=tex(16,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#14a6e8');q.addColorStop(.6,'#6fd3f5');q.addColorStop(1,'#d9f5fb');g.fillStyle=q;g.fillRect(0,0,w,h)});
const disc=add(s,cyl(1.22,1.27,.14,90),m('#d9a94e'),0,-.07,0);const H=caco();s.add(H.root);
const pose=k=>{H.root.rotation.set(0,0,0);H.head.rotation.set(0,0,0);H.legs.forEach(l=>l.rotation.set(0,0,0));H.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.05));if(k){H.legs[0].rotation.z=-.06;H.legs[1].rotation.z=.06;H.arms[0].rotation.set(-.12,.0,-.3);H.arms[1].rotation.set(.05,0,.14);H.head.rotation.set(.02,-.1,-.05);H.setFace({mouth:'smile',eye:'blink'})}else H.setFace({mouth:'smile',eye:'blink'})};
const shot=(p,t,f,vp)=>{cam.fov=f;cam.aspect=vp?vp[2]/vp[3]:1080/1920;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();rd.render(s,cam)};
window.pic=i=>{if(i===4)return arm();const W=rd.domElement.width,h=rd.domElement.height;rd.setScissorTest(false);rd.setViewport(0,0,W/ (rd.getPixelRatio()),h/rd.getPixelRatio());rd.autoClear=true;
 if(i===0){pose(1);disc.visible=true;H.root.rotation.y=.16;shot([0,2.1,8.6],[0,1.6,0],31)}
 if(i===1){pose(0);disc.visible=false;rd.setScissorTest(true);[0,.8,1.5708,3.1416].forEach((a,j)=>{const v=[j%2*W/2,(j<2?1:0)*h/2,W/2,h/2];rd.setViewport(...v);rd.setScissor(...v);H.root.rotation.y=a;shot([0,1.75,7.4],[0,1.45,0],32,v)});rd.setScissorTest(false)}
 if(i===2){pose(1);disc.visible=false;shot([-.5,2.75,3.6],[-.0,2.5,0],34)}
 if(i===3){pose(1);disc.visible=false;H.root.rotation.y=.55;shot([-.9,1.7,3.6],[-.75,1.45,0],30)}};
 // i = 4: the arm from its four sides
window.arm=()=>{pose(0);disc.visible=false;const W=rd.domElement.width,h=rd.domElement.height;rd.setScissorTest(true);[1.5708,0,-1.5708,3.1416].forEach((a,j)=>{const v=[j%2*W/2,(j<2?1:0)*h/2,W/2,h/2];rd.setViewport(...v);rd.setScissor(...v);H.root.rotation.y=a;H.tor.children[0].visible=false;H.arms[1].visible=false;H.root.updateMatrixWorld(true);const c=H.arms[0].localToWorld(V(0,-.45,0));shot([c.x,c.y,c.z+2.6],[c.x,c.y,c.z],22,v)});rd.setScissorTest(false)};
window.ready=true;
