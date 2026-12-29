// The light is out: people hug themselves and shiver, snow settles on them and on the street, breath shows in the air.
import * as THREE from 'three';
import {V,rng,clamp,lerp,ss,ease} from './engine.js';
import {M,tex} from './clean.js';
const DN=V(0,-1,0),Q=new THREE.Quaternion(),w=()=>M('#ffffff',{roughness:.6,emissive:'#9db4e6',emissiveIntensity:.42});
/* a little snow on the hat or hair, laid on whatever is really there */
export function snowOn(p,seed=1){const r=rng(seed+3),c=new THREE.Raycaster(),mat=w(),out=[],pr=p.prop;if(pr)pr.visible=false;const vis=p.root.visible;p.root.visible=true;p.root.updateMatrixWorld(true);const k=p.root.scale.x,g=new THREE.SphereGeometry(1,16,10);
 const lay=(par,x,z,size,up)=>{const o=par.localToWorld(V(x,3,z));c.set(o,V(0,-1,0));const h=c.intersectObject(par,true).filter(h=>h.object.visible&&h.object.parent!==pr&&!h.object.isSprite&&!h.object.userData.snow)[0];if(!h)return;const q=par.worldToLocal(h.point.clone());if(q.y<up)return;const m=new THREE.Mesh(g,mat);m.userData.snow=1;m.position.copy(q);m.userData.z=V(size*(1.1+r()*.5),size*.5,size*(1.1+r()*.5));m.castShadow=false;out.push([par,m])};
 for(let i=0;i<17;i++){const a=i*2.4,q=.31*Math.sqrt(i/17);lay(p.head,Math.sin(a)*q,Math.cos(a)*q-.03,.085+r()*.05,.5)}
 for(const[par,m]of out)par.add(m);if(pr)pr.visible=true;p.root.visible=vis;p.snow=out.map(o=>o[1]);p.setSnow=a=>p.snow.forEach(m=>{m.visible=a>.02;m.scale.copy(m.userData.z).multiplyScalar(Math.max(a,.02))});p.setSnow(0);return p}
/* on top of any pose: k = how cold, t = a running clock, arms = which arms may let go of what they do */
export function chill(p,k,t,i,{arms=[0,1],face={},head=1}={}){if(p.setSnow){p.setSnow(k)}if(k<=0)return;const a=t*61+i*2.1,go=.75+.25*Math.sin(t*3.1+i);
 p.root.position.x+=Math.sin(a)*.016*k*go;p.root.position.z+=Math.sin(a*.93+1)*.01*k*go;p.b.rotation.x+=.09*k;p.b.rotation.z=Math.sin(a*1.07)*.016*k*go;
 if(head){p.head.rotation.x=lerp(p.head.rotation.x,.06,k);p.head.rotation.y=lerp(p.head.rotation.y,.12*Math.sin(t*1.3+i*2),k)+Math.sin(a*1.1)*.045*k*go;p.head.rotation.z+=Math.sin(a*.9+2)*.03*k*go}else p.head.rotation.y+=Math.sin(a*1.1)*.035*k*go;
 p.legs.forEach((l,j)=>l.rotation.x+=Math.sin(a+j*2)*.035*k*go);
 for(const j of arms){const s=j?1:-1,A=p.arms[j],d=V(s*.07,.6+(j?.09:-.09)+Math.sin(t*9+i+j*3.14)*.04,.56).sub(A.position).normalize();Q.setFromUnitVectors(DN,d);A.quaternion.slerp(Q,k)}
 if(k>.4)p.setFace({eye:Math.abs((t*.8+i*.37)%1.5-.1)<.05?'blink':'sad',mouth:'grit',...face})}
/* pages whose people keep their pose from the last frame start each frame from here, so nothing adds up */
export const rest=P=>{for(const k in P){P[k].b.rotation.set(0,0,0);P[k].legs.forEach(l=>l.rotation.set(0,0,0))}};
/* breath: small clouds from every mouth */
export function breath(s,n=40){const mt=tex(64,64,g=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),L=[...Array(n)].map(()=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,color:'#dfeaff',transparent:true,depthWrite:false,fog:false}));m.visible=false;s.add(m);return m});let c=0;
 return{start:()=>{c=0;L.forEach(m=>m.visible=false)},puff:(p,t,i,k)=>{if(k<=.1||!p.root.visible)return;p.root.updateMatrixWorld(true);const K=p.root.scale.x;for(let j=0;j<3;j++){const m=L[c++];if(!m)return;const u=((t*.85+i*.31)%1)-j*.09;if(u<0||u>.75)continue;const q=u/.75;m.visible=true;m.position.copy(p.head.localToWorld(V(.05*(j-1),.1+.2*q,.52+.6*Math.sqrt(q))));m.scale.setScalar(K*(.16+.42*q));m.material.opacity=.4*k*Math.sin(Math.min(1,q*3)*1.57)*(1-q)}}}}
/* snow lying on the street */
export function snowGround(s,keep=()=>true){const r=rng(41),L=[];while(L.length<170){const e=r()<.45,x=e?(r()<.5?-1:1)*(4.3+r()*1.1):(r()-.5)*9,z=26-r()*98,a=e?.5+r()*1.1:.25+r()*.9;if(keep(x,z,a))L.push([x,z,a,.55+r()*.5,r()*3])}
 const m=new THREE.InstancedMesh(new THREE.SphereGeometry(1,24,10),w(),L.length);m.frustumCulled=false;m.receiveShadow=true;s.add(m);const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),U=V(0,1,0);let last=-1;return k=>{m.visible=k>.02;if(k===last)return;last=k;L.forEach(([x,z,a,b,e],i)=>m.setMatrixAt(i,M4.compose(V(x,.0,z),q.setFromAxisAngle(U,e),V(a*k,.075*k+.001,a*b*k))));m.instanceMatrix.needsUpdate=true}}
