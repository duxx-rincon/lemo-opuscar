// The secret creature that lives inside the sun lamp and lights it. Its tail bulb and belly are the light.
import * as THREE from 'three';
import {M,add} from './clean.js';
const PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
export function creature(){
 const root=new THREE.Group(),b=new THREE.Group();root.add(b);
 const glow=[],G=(c,e,k)=>{const m=M(c,{fog:false,roughness:.42,emissive:e,emissiveIntensity:k});glow.push([m,k]);return m};
 const skin=G('#ffab2e','#ff8a10',.42),pale=G('#fff0b4','#ffd860',.85),tip=G('#ffd23a','#ffb01e',.8),dark=M('#3a1f1a',{fog:false,roughness:.18}),white=new THREE.MeshBasicMaterial({color:'#fff',fog:false}),pink=G('#ff7f6a','#ff5a3c',.3),bulb=M('#ffdf86',{fog:false,roughness:.12,emissive:'#fff0b0',emissiveIntensity:.75}),br=M('#b87d2c',{fog:false,roughness:.35});
 const A=(g,m,x=0,y=0,z=0,p=b,s)=>{const q=add(p,g,m,x,y,z);q.castShadow=q.receiveShadow=false;if(s)q.scale.set(...s);return q},S=(r,m,x,y,z,s,p)=>A(new THREE.SphereGeometry(r,48,36),m,x,y,z,p,s);
 const tube=(pts,r0,r1,m,p=b)=>{const c=new THREE.CatmullRomCurve3(pts.map(q=>V(...q))),g=new THREE.TubeGeometry(c,60,1,20),a=g.attributes.position,n=g.attributes.normal;for(let i=0;i<=60;i++){const k=r0+(r1-r0)*i/60,o=c.getPointAt(i/60);for(let j=0;j<=20;j++){const q=i*21+j;a.setXYZ(q,o.x+n.getX(q)*k,o.y+n.getY(q)*k,o.z+n.getZ(q)*k)}}return A(g,m,0,0,0,p)};
 // body: one soft pear, belly patch follows it
 const prof=[[0,0],[1.7,.05],[2.9,.6],[3.45,1.7],[3.4,2.9],[3.1,4.1],[3.05,5.0],[3.0,6.0],[2.55,7.0],[1.6,7.75],[0,8.05]];
 const cv=new THREE.CatmullRomCurve3(prof.map(p=>V(p[0],p[1],0)));A(new THREE.LatheGeometry(cv.getPoints(160).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),160),skin);
 A(new THREE.SphereGeometry(2.55,128,96),pale,0,2.1,1.35,b,[1,.92,.9]);for(const y of[1.35,2.2,3.0]){const r=2.34*Math.sqrt(1-((y-2.1)/2.35)**2);const t=A(new THREE.TorusGeometry(r,.045,8,60,1.5),tip,0,y,1.32);t.rotation.set(PI/2,0,PI/2-.75);t.rotation.order='XYZ'}
 // face
 const eyes=[],lids=[];for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*1.2,5.55,2.62);e.rotation.y=s*.36;b.add(e);S(.62,dark,0,0,0,[.92,1.15,.5],e);S(.2,white,-.16,.3,.27,[1,1,.5],e);S(.1,white,.2,-.2,.29,[1,1,.5],e);eyes.push(e);
  const l=new THREE.Group();l.position.set(s*1.2,5.45,2.78);l.rotation.y=s*.36;b.add(l);const t=A(new THREE.TorusGeometry(.5,.1,12,30,PI*.8),dark,0,.25,.08,l);t.rotation.z=PI+PI*.1;l.visible=false;lids.push(l);
  S(.46,pink,s*2.05,4.6,2.02,[1,.7,.35]).rotation.y=s*.75}
 const smile=A(new THREE.TorusGeometry(.42,.095,12,30,PI*.86),dark,0,4.95,3.05);smile.rotation.z=PI+PI*.07;const oh=S(.2,dark,0,4.7,3.08,[1,.75,.4]);oh.visible=false;
 // flame hair
 for(const[x,z,h,r,a]of[[0,.2,2.7,.85,0],[-.95,0,1.9,.68,.42],[.95,0,1.9,.68,-.42],[-.4,-.8,2.1,.7,.18],[.45,-.8,2.0,.7,-.2]]){const p=new THREE.Group();p.position.set(x,7.2,z);p.rotation.z=a;b.add(p);const f=[[0,0],[r*.85,.1],[r,h*.28],[r*.72,h*.58],[r*.3,h*.84],[0,h]].map(q=>V(q[0],q[1],0)),g=new THREE.LatheGeometry(new THREE.CatmullRomCurve3(f).getPoints(30).map(q=>new THREE.Vector2(Math.max(0,q.x),q.y)),32),at=g.attributes.position;for(let i=0;i<at.count;i++){const y=at.getY(i)/h;at.setX(i,at.getX(i)+Math.sin(y*2.6)*.28*(a>0?-1:1)*y)}g.computeVertexNormals();A(g,x===0?tip:skin,0,0,0,p)}
 // feelers with little bulbs
 const feel=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*1.75,6.95,.5);b.add(p);tube([[0,0,0],[s*.7,1.2,.1],[s*1.7,1.75,.3],[s*2.35,1.25,.5]],.16,.1,br,p);S(.42,bulb,s*2.4,1.0,.55,null,p);feel.push(p)}
 // wings
 const wm=new THREE.MeshPhysicalMaterial({color:'#fffbe6',transparent:true,opacity:.62,roughness:.15,side:THREE.DoubleSide,emissive:'#ffe9a0',emissiveIntensity:.35,fog:false,depthWrite:false});const wings=[];for(const s of[-1,1])for(const[y,L,w,a]of[[4.7,5.0,1.75,.5],[3.3,3.6,1.35,-.12]]){const p=new THREE.Group();p.position.set(s*1.9,y,-1.9);p.rotation.set(0,s*.25,s*a);b.add(p);const m=S(1,wm,s*L*.55,0,0,[L*.56,w,.09],p);m.renderOrder=3;for(const q of[-.5,0,.5])tube([[0,0,.08],[s*L*.45,q*w*.8,.1],[s*L*.9,q*w*1.0,.08]],.05,.03,tip,p);wings.push(p)}
 // arms and feet
 const arms=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*2.85,4.0,.7);b.add(p);const m=A(new THREE.CapsuleGeometry(.52,1.5,10,24),skin,0,-.95,0,p);S(.62,tip,0,-2.05,.05,null,p);arms.push(p);S(.95,tip,s*1.5,.25,1.9,[1,.62,1.35])}
 // tail: curls up at its side and ends in the big bulb, held in an old brass fitting
 const tail=new THREE.Group();b.add(tail);tube([[1.2,.9,-2.2],[3.6,.4,-2.6],[5.6,1.4,-1.8],[5.9,3.6,-.9],[5.3,5.6,-.36]],.75,.36,skin,tail);const cap=A(new THREE.CylinderGeometry(.62,.5,.7,28),br,5.32,5.55,-.35,tail);cap.rotation.z=.18;for(const y of[-.2,.05,.3]){const t=A(new THREE.TorusGeometry(.6,.07,8,30),br,5.32-y*.18,5.55+y,-.35,tail);t.rotation.set(PI/2,0,0)}S(1.25,bulb,5.05,7.0,-.3,[1,1.12,1],tail);
  // its home: a brass floor, a round cushion, a blanket and a mug nobody down there has ever seen
 const home=new THREE.Group(),H=(g,m,x,y,z,s)=>A(g,m,x,y,z,home,s);H(new THREE.CylinderGeometry(15.5,15.5,.5,96),M('#8a5a2a',{fog:false}),1,-.95,-4);{const c=H(new THREE.SphereGeometry(4.6,64,32),M('#c8405a',{fog:false}),0,-.35,.2,[1,.16,.82]);const t=H(new THREE.TorusGeometry(4.5,.16,10,80),M('#ffd23a',{fog:false}),0,-.35,.2,[1,.82,1]);t.rotation.x=PI/2}
 {const w=M('#3f7fd8',{fog:false}),d=M('#2b2330',{fog:false});H(new THREE.CylinderGeometry(.55,.5,1.05,32),w,-5.0,-.2,1.6);H(new THREE.CylinderGeometry(.45,.45,.04,32),d,-5.0,.33,1.6);const h=H(new THREE.TorusGeometry(.3,.09,10,24),w,-5.6,-.15,1.6)}
 return{home,root,b,eyes,lids,smile,oh,feel,wings,arms,tail,bulbAt:V(5.05,7,-.3),
  set(o){glow.forEach(([m,k])=>m.emissiveIntensity=k*o.light);bulb.emissive.set(o.bulb);bulb.emissiveIntensity=o.bk;wm.opacity=o.wing??.62;eyes.forEach(e=>e.visible=!o.sleepy);lids.forEach(l=>l.visible=!!o.sleepy);smile.visible=!o.sleepy;oh.visible=!!o.sleepy}}}
