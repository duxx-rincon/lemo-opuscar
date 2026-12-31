// Pictures of the friend (the model is in panamodel.js).
import * as THREE from 'three';
import {M,add,rb,tex,cam} from './clean.js';
import {pana} from './panamodel.js';
import {caco} from './cacomodel.js';
const rd=window.__rd,mm={},m=c=>mm[c]||(mm[c]=M(c)),bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,r),typeof c==='string'?m(c):c,x,y,z),cyl=(a,b,h,n=48)=>new THREE.CylinderGeometry(a,b,h,n),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
/* pictures: 0 the friend, 1 all sides, 2 the face, 3 the two of them */
const s=new THREE.Scene(),hemi=new THREE.HemisphereLight('#eef5ff','#d8c3a8',1.75),key=new THREE.DirectionalLight('#fff1d6',2.6);key.position.set(-7,11,14);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:40});key.shadow.bias=-.0004;key.shadow.normalBias=.02;s.add(hemi,key);const rim=new THREE.DirectionalLight('#bfe4ff',1.6);rim.position.set(6,6,-8);s.add(rim);
s.background=tex(16,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#14a6e8');q.addColorStop(.6,'#6fd3f5');q.addColorStop(1,'#d9f5fb');g.fillStyle=q;g.fillRect(0,0,w,h)});
const disc=add(s,cyl(1.22,1.27,.14,90),m('#d9a94e'),0,-.07,0);const H=pana(),C=caco();s.add(H.root,C.root);
const pose=k=>{C.root.visible=false;H.root.position.set(0,0,0);H.root.rotation.set(0,0,0);H.head.rotation.set(0,0,0);H.legs.forEach(l=>l.rotation.set(0,0,0));H.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.05));if(k){H.legs[0].rotation.z=-.06;H.legs[1].rotation.z=.06;H.arms[0].rotation.set(-.1,0,-.24);H.arms[1].rotation.set(-.1,0,.24);H.head.rotation.set(.02,.1,.05)}H.setFace({mouth:'smile',eye:'blink'})};
const shot=(p,t,f,vp)=>{cam.fov=f;cam.aspect=vp?vp[2]/vp[3]:1080/1920;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();rd.render(s,cam)};
window.pic=i=>{const W=rd.domElement.width,h=rd.domElement.height;rd.setScissorTest(false);rd.setViewport(0,0,W/rd.getPixelRatio(),h/rd.getPixelRatio());rd.autoClear=true;pose(i!==1);disc.visible=i===0;disc.scale.set(1,1,1);
 if(i===0){H.root.rotation.y=-.16;shot([0,2.1,8.6],[0,1.6,0],31)}
 if(i===1){rd.setScissorTest(true);[0,.8,1.5708,3.1416].forEach((a,j)=>{const v=[j%2*W/2,(j<2?1:0)*h/2,W/2,h/2];rd.setViewport(...v);rd.setScissor(...v);H.root.rotation.y=a;shot([0,1.75,7.4],[0,1.45,0],32,v)});rd.setScissorTest(false)}
 if(i===2)shot([.5,2.75,3.6],[0,2.5,0],34);
 if(i===3){disc.visible=true;disc.scale.set(2.1,1,1.5);C.root.visible=true;C.root.position.x=-1.12;C.root.rotation.y=.12;C.setFace({mouth:'smile',eye:'blink'});C.legs[0].rotation.z=-.05;C.legs[1].rotation.z=.05;C.arms[0].rotation.set(-.1,0,-.2);C.arms[1].rotation.z=.06;C.head.rotation.set(0,.12,0);H.root.position.x=1.12;H.root.rotation.y=-.12;H.arms[0].rotation.z=-.06;H.head.rotation.set(0,-.12,0);shot([0,2.2,12.2],[0,1.65,0],41)}};
window.ready=true;
