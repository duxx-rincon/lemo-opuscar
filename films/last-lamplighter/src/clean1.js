// Scene 1 in the clean plastic look (6 s). Deterministic: window.renderAt(t).
import * as THREE from 'three';
import {V,C,rng,clamp,lerp,ss,ease} from './engine.js';
import {CASTDEF} from './cast.js';
import {newTown} from './newtown.js';
import {chill,snowOn,breath,snowGround,rest} from './cold.js';
import {W,H,M,add,rb,person,lamplighter,hammer,town,curls,bun,caption,over,cam,tex} from './clean.js';
const rd=(()=>{const c=document.querySelector('canvas');return c.__r||window.__rd})();
// clean3.html = joined version: new cast, same caption font and green town as the opening
const J=location.pathname.includes('clean3');const {s,sun,su,win}=town({green:J,bare:J});const hemi=s.children.find(o=>o.isHemisphereLight),key=s.children.find(o=>o.isDirectionalLight);const sc=key.shadow.camera;
const skyU={a:{value:C(0)},b:{value:C(0)}};s.background=null;const dome=new THREE.Mesh(new THREE.SphereGeometry(400,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.05,.5,p.y)),1.);\n#include <colorspace_fragment>\n}'}));dome.renderOrder=-5;s.add(dome);
// clouds: clusters of smooth plastic balls
const cloudM=M('#ffffff',{fog:false,roughness:.9});{const r=rng(3);for(let i=0;i<16;i++){const g=new THREE.Group();for(let j=0;j<6;j++){const q=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),cloudM);q.position.set((j-2.5)*2.6,r()*1.2,r()*1.5);q.scale.setScalar(2+1.7*Math.sin((j+.5)/6*3.14)+r()*.6);g.add(q)}const a=i/16*6.28+.2;g.position.set(Math.sin(a)*150,20+r()*62,Math.cos(a)*150-10);g.lookAt(0,g.position.y,0);g.scale.setScalar(1.4+r()*1.1);if(Math.abs(g.position.x)<34&&g.position.z<0)g.position.x+=60*(r()<.5?-1:1);s.add(g)}}
if(J){newTown(s,win,sun);sc.far=140}
/* the lamp he lights */
const LP=V(1.85,0,4.5),lg=new THREE.Group();lg.position.copy(LP);s.add(lg);const tl=M('#1f7a78'),gold=M('#f2b53c');add(lg,new THREE.CylinderGeometry(.16,.3,.5,8),tl,0,.25,0);add(lg,new THREE.CylinderGeometry(.075,.1,3.1,16),tl,0,1.9,0);add(lg,new THREE.CylinderGeometry(.3,.16,.14,8),tl,0,3.48,0);const glM=new THREE.MeshBasicMaterial({color:'#7f8fb5',fog:false}),gl=add(lg,new THREE.CylinderGeometry(.34,.24,.6,8),glM,0,3.84,0);gl.castShadow=false;add(lg,new THREE.ConeGeometry(.5,.34,8),tl,0,4.3,0);add(lg,new THREE.SphereGeometry(.07,16,12),gold,0,4.5,0);
const pl=new THREE.PointLight('#ffb03a',0,16,1.3);pl.position.set(LP.x-.35,3.7,LP.z-.75);s.add(pl);
const haloT=tex(256,256,g=>{const q=g.createRadialGradient(128,128,0,128,128,126);q.addColorStop(0,'#fff');q.addColorStop(.25,'#8a8a8a');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,256,256)});const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#ff9d2e',blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.position.set(LP.x,3.84,LP.z-.45);s.add(halo);
/* cast */
const K=(c,c2,d,kind,pants,hair,hc,skin,k=1,face={})=>({c,c2,d,kind,pants,hair,hc,skin,k,face});
// x,z | parted x,z | outfit
const CAST=[[J?-1.8:-1.5,.2,-3.0,-.1,K('#ef7f9a','#4f74c4','#c4506e','overall','#4f74c4',bun,'#a3562c','#ffd9b8')],[0,-1.15,-1.9,1.5,K('#f08a34','#fff3d0','#b85c14','knit','#3f8f94',curls,'#e8c060','#c98a5c',.72)],[J?1.8:1.6,.3,2.75,.2,K('#58b36b','#ffffff','#2f7d45','knit','#6b5140',curls,'#3a2620','#8a5a3c',1.06)],
 [-4.2,2.6,-4.3,2.6,K('#8a62c8','#f2c23c','#5c3c94','coat','#39415c',curls,'#2a2024','#f1bd92')],[4.3,2.4,4.5,2.6,K('#f2c23c','#fff3d0','#c78a1c','knit','#4a6fb8',bun,'#5a3020','#ffd9b8')],[-1.15,4.2,-2.9,4.4,K('#3fa7c4','#ffffff','#23738a','knit','#5b4a3c',curls,'#c9692c','#ffd9b8')],
 [1.2,6.3,3.4,7.6,K('#e0574a','#ffe2b0','#a3332a','overall','#39598f',bun,'#2a2024','#c98a5c')],[-1.3,8.6,-2.75,8.2,K('#7fae3c','#fff3d0','#55801f','coat','#4a4358',curls,'#e8b040','#ffd9b8')],[-4.3,6.6,-4.6,6.4,K('#f4a6c0','#ffffff','#c96a8c','knit','#5a5a94',bun,'#7a3b2a','#8a5a3c')],[4.4,5.6,4.7,5.4,K('#4f74c4','#fff','#2f4c94','knit','#3f4458',curls,'#4a2c20','#f1bd92')],[3.0,10.2,3.1,10,K('#c79be0','#fff','#8a5cab','knit','#6b5140',curls,'#201820','#c98a5c',.95)],[-3.2,11.5,-3.3,11.4,K('#f2a65a','#4a8f7a','#b86c24','overall','#4a8f7a',bun,'#e8c060','#ffd9b8')]].map(([x,z,x2,z2,o],i)=>{const nm=J&&['host','kid','baker','cool','dj','farmer','post','granny'][i];const p=nm?CASTDEF[nm]():person(o);if(nm==='farmer'){const f=p.setFace;p.setFace=q=>f({...q,my:0})}s.add(p.root);return{p,x,z,x2,z2,i,ph:i*1.37}});
const L=lamplighter({}),ham=hammer();s.add(L.root,ham);
/* particles */
const r=rng(11),bits=new THREE.InstancedMesh(rb(1,1,1,.2),new THREE.MeshBasicMaterial({color:'#fff',fog:false}),80);bits.frustumCulled=false;s.add(bits);const bp=[...Array(80)].map((_,i)=>{bits.setColorAt(i,C(['#ffd23a','#ff9a1f','#fff3b0'][i%3]));return{a:r()*6.28,u:r()*2-.6,v:1.5+r()*3,l:.25+r()*.35,o:r(),z:.03+r()*.05}});
const NS=300,sn=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:'#fff'}),NS);sn.frustumCulled=false;s.add(sn);const sp=[...Array(NS)].map(()=>[r(),r(),r(),.025+r()*.035]);
const TAP=5.02,M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),UP=V(0,1,0);
const cold=t=>{let k=.62*ss(1.62,1.72,t);for(const[a,d]of[[.72,.13],[1.36,.09],[1.62,.3],[2.5,.1],[2.74,.14],[3.62,.1]])if(t>a&&t<a+d)k=1;if(t>1.92)k=Math.max(k,lerp(.62,.8,ss(1.92,3.2,t)));return k*(1-.38*ss(TAP,TAP+.35,t))};
const ember=t=>{for(const[a,d]of[[.72,.13],[1.36,.09],[1.62,.3],[2.5,.1],[2.74,.14],[3.62,.1]])if(t>a&&t<a+d)return .08;return t<1.62?1:.6+.08*Math.sin(t*20)};
const HZ=t=>lerp(12.4,4.7,clamp((t-2.95)/1.55));
const aim=(P,i,wp)=>{const a=P.arms[i],p=a.parent.worldToLocal(wp.clone()).sub(a.position).normalize();a.quaternion.setFromUnitVectors(V(0,-1,0),p)};
const BR=J&&breath(s,60);if(J){snowGround(s,(x,z,a)=>Math.hypot(x-1.85,z-4.5)>a+.4)(1);CAST.forEach((c,i)=>snowOn(c.p,i))}
function act(t){if(J)BR.start();
 for(const c of CAST){const{p,ph,i}=c,go=ease.out(clamp((t-3.22-(12-c.z)*.045)/.26)),moved=Math.hypot(c.x2-c.x,c.z2-c.z)>.4,hop=moved?Math.sin(clamp((t-3.22-(12-c.z)*.045)/.26)*3.1416)*.5:0;
  const x=lerp(c.x,c.x2,go),z=lerp(c.z,c.z2,go),see=ss(3.1,3.3,t-(ph%.15)),h=V(0,0,HZ(t));let d=Math.atan2(h.x-x,h.z-z)-Math.PI;d=Math.atan2(Math.sin(d),Math.cos(d));
  const jolt=(a,g)=>t>a?Math.sin(clamp((t-a)/.22)*3.1416)*g:0,jump=jolt(1.64+(ph%.06),.28)+(i%3?0:jolt(2.75,.12)),lit=clamp((t-TAP-.08-(ph%.2))/.2),ch=lit*Math.abs(Math.sin((t-TAP)*9.5+ph))*.38,shv=t>1.95&&t<3.2?Math.sin(t*60+ph)*.018:0;
  const faint=i===2?ease.in(clamp((t-2.72)/.3)):0,bounce=i===2&&t>3.02?Math.abs(Math.sin(clamp((t-3.02)/.2)*3.1416))*.12:0;
  p.root.visible=!(J&&t>=4.2&&i<3); // too close to the lens in the last shot: only loose arms would show
  p.root.position.set(x+shv*(1-faint),hop+jump+(i===2?0:ch)+bounce+faint*.26,z);p.root.rotation.set(0,3.14159+(i===2?0:d*see),0);p.b.rotation.x=-1.5708*faint+(i===2?0:hop*-.3);p.b.position.y=0;
  p.head.rotation.set((-.32*(1-see))*(1-faint)+.22*faint,Math.sin(ph*3)*.15*(1-see),Math.sin(t*2.2+ph)*.03+(i===2?0:Math.sin((t-TAP)*9.5+ph)*.1*lit));
  p.legs.forEach((l,k)=>l.rotation.x=(k?1:-1)*(hop*1.1+jump*.9)+(i===2?0:(k?1:-1)*ch*.4));
  const point=i===1?ease.out(clamp((t-2.42)/.16))*(1-see):0;p.arms.forEach((a,k)=>{const sd=k?1:-1;const up=jump*4.2+hop*2.4;a.rotation.set(k===1?-1.95*point:0,0,sd*Math.min(2.8,.06+up+2.75*(i===2?(k?lit:0):lit)+(i===2?faint*1.2*(1-lit*(k?1:0)):0)+(lit?Math.sin(t*16+ph)*.15*lit:0)));});
  const bl=(t*1.1+ph)%1.9<.08;p.setFace(i===2&&t>2.72?(t>TAP+.35?{eye:'happy',mouth:'smile'}:{eye:'x',mouth:'o'}):lit>.1?{eye:'happy',mouth:'smile'}:t<1.62?{eye:bl?'blink':undefined}:{eye:bl?'blink':'wide',mouth:'o'});if(J){const z=1-lit;p.b.rotation.y=0;chill(p,z,t+20,i,{face:i===5?{my:0}:i===2?{my:700}:{}});BR.puff(p,t+20,i,z)}}
 /* hero: stiff toy walk, then the tap */
 const z=HZ(t),wk=(1-ss(4.4,4.5,t)),ph=(t-2.95)*11.2,bob=Math.abs(Math.cos(ph))*.09*wk;L.root.visible=ham.visible=t>=3.2;L.root.position.set(0,bob,z);L.root.rotation.y=Math.PI;L.b.rotation.set(-.05*wk,Math.sin(ph)*.09*wk,Math.sin(ph)*.045*wk);L.legs.forEach((l,k)=>l.rotation.x=Math.sin(ph+(k?3.14159:0))*.72*wk);
 const up=ease.back(clamp((t-4.62)/.22)),tp=ease.in(clamp((t-4.92)/.1)),dn=ease.io(clamp((t-5.22)/.38)),nod=t>4.5?Math.sin(clamp((t-4.5)/.25)*3.14)*.03:0;L.b.position.y=-nod;const land=t>TAP?Math.exp(-(t-TAP)*10)*Math.sin((t-TAP)*40)*.05:0;
 L.head.rotation.set(.12*wk-.12*up*(1-dn),-.55*up*(1-dn),Math.sin(ph)*.05*wk+.06*dn+land);
 const D={g:V(.98,1.12+bob,z+.22),h:V(.98+Math.sin(t*25)*.02,.27+Math.abs(Math.sin(t*33))*.03,z+1.6)},U={g:V(.9,2.42,z-.34),h:V(.55,3.98,z-.1)},T={g:V(1.02,2.28,z-.44),h:V(1.42,3.82,z-.3)},R={g:V(.86,1.42,z-.6),h:V(1.12,2.95,z-.12)};const g=D.g.clone().lerp(U.g,up).lerp(T.g,tp).lerp(R.g,dn),hd=D.h.clone().lerp(U.h,up).lerp(T.h,tp).lerp(R.h,dn);
 const ax=hd.sub(g).normalize(),z0=V(1,0,0).lerp(V(0,0,1),1-clamp(up*1.2)*(1-dn));const Z=(t<4.62?V(0,1,0):z0).clone();Z.addScaledVector(ax,-Z.dot(ax)).normalize();ham.quaternion.setFromRotationMatrix(M4.makeBasis(ax.clone().cross(Z),ax,Z));ham.position.copy(g);L.root.updateMatrixWorld(true);aim(L,0,g);L.arms[1].rotation.set(Math.sin(ph)*.75*wk,0,.06+.95*dn*0);
 if(dn>0){const w=ease.back(clamp((t-5.4)/.25));L.arms[1].rotation.set(0,0,.06+2.45*w+Math.sin((t-5.4)*15)*.22*w)}
 const lb=Math.abs(t-4.75)<.04;L.setFace(t>TAP+.06?{eye:'happy',mouth:'smile'}:{eye:lb?'blink':'angry'});
 const lit=t>TAP?(t<TAP+.2?(Math.sin(t*180)>-.1?1:.3):1):0;glM.color.set('#7f8fb5').lerp(C('#fff0b0'),lit);if(t<3.2){pl.color.set('#ff8f45');pl.position.set(.5,6.2,-6.5);pl.intensity=t>=2.3?(J?40:62)*ember(t):0}else{pl.color.set('#ffb03a');pl.position.set(LP.x-.35,3.7,LP.z-.75);pl.intensity=17*lit}const hs=lit*(2.3+Math.exp(-(t-TAP)*9)*4+.06*Math.sin(t*30));halo.scale.set(hs+.001,hs+.001,1);halo.visible=lit>0;
 bits.visible=(t>3.2&&t<4.2)||(t>TAP&&t<TAP+.7);for(let i=0;i<80;i++){const b=bp[i];let p,l,T;if(t<4.5){const a=(t/b.l+b.o)%1;T=a*b.l;l=i<40?1-a:0;p=V(.98,.05,HZ(t-T)+1.75).add(V(Math.cos(b.a)*b.v*.5*T,b.v*T-5*T*T,Math.abs(Math.sin(b.a))*b.v*T))}else{T=t-TAP;l=clamp(1-T/(b.l+.25));p=V(LP.x-.3,3.84,LP.z-.3).add(V(Math.cos(b.a)*b.v*T,b.u*2.2*T-5*T*T+1.6*T,Math.sin(b.a)*b.v*T))}Q.setFromAxisAngle(V(.5,.7,.5).normalize(),b.a+T*14);const z=b.z*Math.max(l,1e-4)*(t<4.5?1:1.7);M4.compose(p,Q,V(z,z,z));bits.setMatrixAt(i,M4)}bits.instanceMatrix.needsUpdate=true}
/* shots */
const mv=(a,b,k)=>V(...a).lerp(V(...b),k);
const shots=[[0,1.2,(t,k)=>{const e=.22*k+.78*ease.io(clamp(k*1.12+.05));return{p:mv([4,24,-51],[-2.5,11,9],e),t:mv([.8,21.5,-74],[0,14.5,-74],e),f:lerp(55,48,e),r:lerp(.2,-.03,e),c:[0,0,-20],x:26,w:22}}],
 [1.2,2.3,(t,k)=>{const e=.5*k+.5*ease.s(k);return{p:mv([.35,1.5,15.6],[.1,2.5,11.9],e),t:mv([.2,7.4,-20],[0,9.2,-20],e),f:50,r:lerp(-.06,.02,e),c:[0,0,5],x:12,w:12,sh:t>1.62?Math.exp(-(t-1.62)*9)*.08:0}}],
 [2.3,3.2,(t,k)=>{const e=ease.out(k);return{p:mv([.9,1.3,-9.6],[.1,1.75,-8.3],.5*e+.5*k),t:mv([0,2.45,0],[.08,2.25,0],e),f:J?49:45,r:lerp(.05,-.01,e),c:[0,0,2],x:9,w:9,sh:t>3.02?Math.exp(-(t-3.02)*14)*.07:0}}],
 [3.2,4.2,(t,k)=>{const z=HZ(t),e=ease.s(k);return{p:mv([2.35,.62,z+6.2],[1.75,.95,z+5.5],e),t:mv([.15,3.1,z-6],[0,3.8,z-6],e),f:56,r:lerp(-.08,.02,e),c:[0,0,z],x:11,w:12,sh:.006}}],
 [4.2,6.1,(t,k)=>{const e=.12*k+.88*ease.io(clamp((t-5.2)/.65));return{p:mv([-1.2,1.15,-3.9],[-.55,2.35,-.75],e),t:mv([.72,2.55,4.6],[.06,2.62,4.6],e),f:46,r:lerp(-.05,.015,e),c:[0,0,4],x:10,w:10,sh:t>TAP?Math.exp(-(t-TAP)*11)*.05:0}}]];
const CAP=window.CAPS||[[.08,.5,'the sun'],[.52,1.2,'was dying'],[2.34,2.72,'and only'],[2.74,3.2,'one man'],[3.24,3.7,'in the city'],[3.74,4.2,'still knew'],[4.24,4.62,'how to'],[4.66,5.0,'light a'],[5.04,6.1,'lamp!']];const co=CAP.map(c=>over(caption(c[2])));const oc=new THREE.OrthographicCamera(-1,1,1,-1,-1,1);
const fl=new THREE.Scene(),fm=new THREE.MeshBasicMaterial({color:'#fff2c8',transparent:true,opacity:0,depthTest:false});fl.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),fm));
window.renderAt=t=>{act(t);const q=shots.find(q=>t>=q[0]&&t<q[1])||shots.at(-1),S=q[2](t,(t-q[0])/(q[1]-q[0])),k=cold(t);su.e_.value=ember(t);su.k_.value=k;
 const mix=(a,b)=>C(a).lerp(C(b),k);hemi.color.copy(mix('#dcebff','#7f97e0'));hemi.groundColor.copy(mix('#c9bfb0','#4c4f8c'));hemi.intensity=lerp(1.75,1.2,k);key.color.copy(mix('#fff1da','#a9bcff'));key.intensity=lerp(2.5,1.05,k);skyU.a.value.copy(mix('#1f86e0','#13225c'));skyU.b.value.copy(mix('#cfeafc','#4a63a8'));s.fog.color.copy(skyU.b.value);win.emissiveIntensity=1.25*ss(.4,.7,k);cloudM.color.copy(mix('#ffffff','#7f8fc4'));
 const c=V(...S.c);key.target.position.copy(c);const front=q[0]===2.3||q[0]===4.2;key.position.copy(c).add(V(-.6,.85,front?-.75:.6).normalize().multiplyScalar(40));key.target.updateMatrixWorld();if(sc.right!==S.x){sc.left=sc.bottom=-S.x;sc.right=sc.top=S.x;sc.updateProjectionMatrix()}
 const sh=S.sh||0;cam.position.copy(S.p).add(V(Math.sin(t*113)*sh,Math.cos(t*97)*sh,0));cam.fov=S.f;cam.near=.1;const dir=S.t.clone().sub(S.p).normalize();cam.up.copy(UP).applyAxisAngle(dir,S.r);cam.lookAt(S.t);cam.updateProjectionMatrix();dome.position.copy(cam.position);
 const w=S.w,o=cam.position.clone().addScaledVector(dir,w*.5);const wr=(v,c)=>((v-c+w/2)%w+w)%w+c-w/2;for(let i=0;i<NS;i++){const[a,b,d,z]=sp[i],y=wr(a*w-t*(1.6+d),o.y),p=V(wr(b*w+t*.9+Math.sin(t*2+i)*.15,o.x),y,wr(d*w,o.z));const near=p.distanceTo(cam.position);const g=(y<.02||near<1.2)?1e-4:z*ss(1.2,7,near)*1.25*(w>15?1.8:1);M4.compose(p,Q.identity(),V(g,g,g));sn.setMatrixAt(i,M4)}sn.instanceMatrix.needsUpdate=true;
 rd.autoClear=true;rd.render(s,cam);rd.autoClear=false;const f=Math.round((t-TAP)*30);fm.opacity=f===0?.5:f===1?.2:0;if(fm.opacity)rd.render(fl,oc);
 const ci=CAP.findIndex(c=>t>=c[0]&&t<c[1]);if(ci>=0){const a=clamp((t-CAP[ci][0]+.034)/.12),z=.72+.28*(1+1.9*Math.pow(a-1,3)+.9*(a-1)**2);const m=co[ci].children[0];m.scale.set(z,z,1);rd.render(co[ci],oc)}};
window.ready=true;
