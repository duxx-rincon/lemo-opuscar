// Puerto Rico film, scene 2 "Mirate esa gringuita" (3.9 s): the two of them walk towards the lighthouse, the friend nudges him and points, they stare at a tourist far away over their shades, and the one with the phone arrives.
// A both walk / B over their shoulders: she is far off / C their faces; the other one comes in from the side
import * as THREE from 'three';
import {V,clamp,lerp,ss,ease} from './engine.js';
import {world,P,H,N,capt,os,oq,oc,folk,long,full,bx,grp,put,walk} from './faro.js';
import {G,B,ph,pose,view,front,rear,say} from './numero.js';
const rd=window.__rd,PI=Math.PI,W0=3.5,HX=-.92,NX=-2.95;
export const TB=1.72,TC=2.75,END=3.9;
/* the one far away */
const F=folk({c:'#22b8b0',c2:'#fff3c4',d:'#168079',kind:'sun',hair:full,hc:'#b5482a',k:.95,face:{my:640}},'#ffc9ae','#ffffff','#ffcf3a',{sh:.3});long(F.head,'#b5482a');for(const u of[-1,1])bx(F.head,.2,.62,.13,'#b5482a',u*.37,-.1,.1,.05);
const bag=grp(F.arms[1],.02,-.9,0);{const q=bag;bx(q,.3,.5,.72,'#ff8fb8',.05,-.22,0,.07);bx(q,.32,.1,.74,'#fff3c4',.05,-.12,0,.03)}
export const WORDS=[[.15,.55,'COÑO,'],[.55,1.0,'MANÍN...'],[1.1,1.62,'MÍRATE ESA'],[1.62,2.45,'GRINGUITA']];
const SAY=[[.17,.5],[.57,.92],[1.12,1.55],[1.65,2.3]];
const S0=[H,N].map(p=>p.shades.position.clone());
function act(t){world(W0+t);for(const p of[H,N]){pose(p);p.head.position.z=0;p.root.visible=p.head.visible=true;p.root.scale.setScalar(.92)}pose(G);pose(F);B.root.visible=false;
 const she=say(t,SAY),v=1.5,stop=2.2,d=v*(t<stop-.3?t:stop-.3+.15*(1-(1-clamp((t-stop+.3)/.3))**2)),z0=-3+v*(stop-.15),st=1-ss(stop-.35,stop,t);
 [[H,HX,.3],[N,NX,1.7]].forEach(([p,x,i])=>{const w=Math.sin(d*PI/(.98*.92)+i)*st;put(p,x,z0-d,PI,-.1*w*w*.92);p.legs[0].rotation.x=w*.5;p.legs[1].rotation.x=-w*.5;p.arms[0].rotation.x=-w*.4;p.arms[1].rotation.x=w*.4;p.b.rotation.z=.014*Math.cos(d*3.5+i)*st});
 // he strolls along looking about, gets nudged, looks at his friend, then where he points
 const nu=Math.max(0,1-Math.abs(t-.52)/.16)+.8*Math.max(0,1-Math.abs(t-.86)/.13),look=ss(.55,.75,t)*(1-ss(1.15,1.4,t));
 H.head.rotation.set(0,-.35*(1-ss(.5,.6,t))+.75*look+.12*ss(1.2,1.45,t),0);H.b.rotation.z+=-.05*nu;H.root.position.x+=.05*nu;
 // the friend: sees her first; his right arm nudges, his left one points
 const po=ss(.95,1.2,t)*(1-ss(2.5,2.7,t));N.head.rotation.set(-.03,-.55*ss(.35,.5,t)*(1-ss(.95,1.15,t)),0);N.tor.rotation.y=-.10*nu;if(nu>0){N.arms[0].rotation.x*=1-nu;N.arms[0].rotation.z=-.07-.36*nu}N.arms[1].rotation.x=lerp(N.arms[1].rotation.x,-1.5+.05*Math.sin(t*20),po);N.arms[1].rotation.z=.07+.12*po;
 // shades down, both at once; then somebody is there
 const dn=ss(2.9,3.12,t),tu=ss(3.38,3.6,t),up=ss(3.6,3.74,t);[H,N].forEach((p,i)=>{p.shades.position.copy(S0[i]);p.shades.position.y-=.11*dn*(1-up);p.shades.position.z+=.02*dn*(1-up);p.head.rotation.x+=.10*dn*(1-tu);const a=p.arms[i],u=ss(2.72,2.92,t)*(1-ss(3.2,3.42,t));a.rotation.x=lerp(a.rotation.x,-2.5,u);a.rotation.z=lerp(a.rotation.z,(i?-1:1)*.12,u);p.head.rotation.y-=(i?.6:.7)*tu;
  p.setFace({eye:t>2.8&&t<3.72?'wide':'blink',mouth:i?(she===1?'o':she===2?'x':t>2.6?'o':'smile'):t<1.2?'x':t<2.7?'smile':'o'})});H.root.rotation.y-=.5*ss(3.55,3.9,t);
 // far away: she walks past, minding her own business
 F.root.visible=t>=TB-.2&&t<TC;walk(F,-4.2,-21,PI/2-.1,1.1,t,0);F.head.rotation.set(-.05,.5+.15*Math.sin(t*2),0);F.setFace({mouth:'smile'});
 // the one with the phone comes in from the right
 G.root.visible=ph.visible=t>=TC;{const u=clamp((t-2.95)/.8),x=lerp(3.7,1.4,u),w=Math.sin(t*15);put(G,x,-3,-1.2,-.06*w*w);G.legs[0].rotation.x=w*.5;G.legs[1].rotation.x=-w*.5;const h=ss(3.55,3.75,t);G.arms[0].rotation.set(-w*.3*(1-h),0,-.07);G.arms[1].rotation.set(-.9,0,.07);G.setFace({mouth:'smile'});G.root.updateMatrixWorld(true);const o=G.arms[1];o.localToWorld(ph.position.set(0,-.84,.3));const q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-1,0,0),V(0,0,1),V(0,1,0)));ph.quaternion.copy(o.getWorldQuaternion(new THREE.Quaternion()).multiply(q))}
 for(const k of['mapM','mapW','photo','girl','old'])P[k].root.visible=t<TB-.2||t>=TC;if(t<TB||t>=TC)P.girl.root.visible=P.old.root.visible=false;P.s1.root.visible=P.s2.root.visible=t<TC;if(t>=TB-.2&&t<TC){P.phoneM.root.position.x+=1.7;P.phoneW.root.position.x+=1.7}return z0-d}
// every shot is at an angle and far enough to see both from head to foot
function shot(t){const z=act(t);
 if(t<TB){rear();const w=Math.max(0,(t-1.6)/.12)**2,u=ss(0,1.7,t);view([lerp(3.7,3.0,u),lerp(1.0,1.25,u),z-7.3],[-1.95-12*w,1.75,z-3*w],46)}
 else if(t<TC){front();const d=t-TB,w=Math.max(0,1-d/.16)**2.2;view([-5.3+.15*d,3.3,5.8-d*.3],[-2.6-4*w,1.9,-3.2],55)}
 else{rear();const u=ease.io(clamp((t-3.15)/.55)),a=lerp(-.62,.16,u),r=lerp(8.3,11.2,u),cx=lerp(-1.95,-.85,u);view([cx+Math.sin(a)*r,lerp(.95,1.7,u),-3-Math.cos(a)*r],[cx,lerp(1.85,1.7,u),-3],lerp(46,54,u))}}
window.renderAt=t=>{shot(t);for(const[a,b,x]of WORDS)if(t>=a&&t<b){oq.material.map=capt(x);oq.material.needsUpdate=true;oq.scale.setScalar(.85+.15*ease.out(clamp((t-a)/.1)));oq.position.y=1-2*.80;rd.autoClear=false;rd.render(os,oc);rd.autoClear=true}};
window.pic=i=>{act(2.2);F.root.visible=true;front();const p=F.root.position;view([p.x+[0,4,0][i],2,p.z+[5,0,-5][i]],[p.x,1.5,p.z],36)};
window.ready=!(window.__more>2);
export {F,bag,S0};
