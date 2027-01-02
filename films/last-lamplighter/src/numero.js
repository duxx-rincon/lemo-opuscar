// Puerto Rico film, scene 2 "El numero" (11.8 s). A tourist hands him her phone; he thinks she wants his number, she only wants a picture of her and her boyfriend.
// A two of them / B the phone in his hand / C whip: the couple is posing / D his face / E he takes the picture
import * as THREE from 'three';
import {V,clamp,lerp,ss,ease} from './engine.js';
import {tex,M,add,cam} from './clean.js';
import {glasses,messy,short} from './cast.js';
import {scene as s,world,MIDL,P,H,N,key,view as view0,capt,os,oq,oc,folk,sunhat,long,full,bx,cy,ball,grp,put,arm,walk,visor} from './faro.js';
const rd=window.__rd,PI=Math.PI,W0=7.4,Z=-3; // W0: the place goes on living from where scene 1 ended
export const TB=4.0,TC=5.9,TD=7.75,TE=10.3,CLICK=11.15,END=11.8;
/* she and he */
const G=folk({c:'#ff5fa2',c2:'#ffffff',d:'#c93a78',kind:'stripe',hair:short,hc:'#f5d365',k:.93,face:{my:640}},'#ffb7a0','#6fa8dc','#ffffff',{sh:.3});long(G.head,'#f5d365');bx(G.head,.2,.62,.13,'#f5d365',-.37,-.1,.1,.05);bx(G.head,.2,.62,.13,'#f5d365',.37,-.1,.1,.05);sunhat(G.head,'#fff6e0','#2fb3a8');
const B=folk({c:'#ffffff',c2:'#e8443a',d:'#d5d9e2',kind:'x',hair:short,hc:'#c96a2a',k:1.16},'#ff9f86','#2f9fe0','#ffffff',{sock:1});visor(B,'#e8443a');glasses(B.head,'#23252d');
{const q=add(B.tor,new THREE.PlaneGeometry(.8,.46),M('#fff',{transparent:true,map:tex(640,368,c=>{c.fillStyle='#23252d';c.font='200px Cap';c.textBaseline='middle';c.textAlign='center';c.fillText('I',90,190);c.fillText('PR',480,190);c.fillStyle='#e0252f';c.beginPath();c.moveTo(250,280);c.bezierCurveTo(110,180,170,70,250,140);c.bezierCurveTo(330,70,390,180,250,280);c.fill()})}),0,.62,.258);q.castShadow=false}
for(const u of[-1,1])for(let i=0;i<3;i++){const f=ball(B.legs[u<0?0:1],.07,'#fff3c4',-.12+i*.13,-.12-(i%2)*.15,.23);f.scale.z=.3} // flowers on his shorts
/* the phone */
const ph=grp(s),PW=.44,PH=.86;bx(ph,PW,PH,.055,'#ff9fc6',0,0,0,.05);bx(ph,PW-.02,PH-.02,.012,'#14151b',0,0,.026,.04);bx(ph,.15,.15,.03,'#e07aa8',.1,.3,-.035,.03);for(const y of[.34,.26])cy(ph,.026,.026,.02,'#14151b',.1,y,-.055,20).rotation.x=PI/2;
const scr=add(ph,new THREE.PlaneGeometry(PW-.05,PH-.05),new THREE.MeshBasicMaterial({color:'#fff'}),0,0,.0335);scr.castShadow=scr.receiveShadow=false;
const ST={},R=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const dial=(n,k)=>ST[n+k]||(ST[n+k]=tex(780,1620,g=>{g.fillStyle='#f7f8fb';g.fillRect(0,0,780,1620);g.fillStyle='#23252d';g.font='44px Cap';g.textAlign='center';g.textBaseline='middle';g.fillText('New contact',390,90);g.font='150px Cap';g.fillStyle='#14151b';g.fillText(n||' ',390,300);if(!n){g.fillStyle='#b9bfcc';g.font='76px Cap';g.fillText('Phone',390,300)}
 '123456789*0#'.split('').forEach((d,i)=>{const x=150+(i%3)*240,y=580+(i/3|0)*225;g.fillStyle=d===k?'#2f7fd0':'#e3e7ef';g.beginPath();g.arc(x,y,98,0,7);g.fill();g.fillStyle=d===k?'#fff':'#23252d';g.font='92px Cap';g.fillText(d,x,y+6)});g.fillStyle='#39c46a';g.beginPath();g.arc(390,1490,84,0,7);g.fill();g.fillStyle='#fff';g.font='54px Cap';g.fillText('SAVE',390,1494,150)}));
const rt=new THREE.WebGLRenderTarget(780,1620,{samples:4});rt.texture.colorSpace=THREE.SRGBColorSpace;
const ui=add(ph,new THREE.PlaneGeometry(PW-.05,PH-.05),new THREE.MeshBasicMaterial({transparent:true,map:tex(780,1620,g=>{g.fillStyle='#000000a0';g.fillRect(0,1330,780,290);g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(390,1475,92,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(390,1475,70,0,7);g.fill();g.strokeStyle='#ffffff90';g.lineWidth=3;for(const x of[260,520]){g.beginPath();g.moveTo(x,0);g.lineTo(x,1330);g.stroke()}for(const y of[443,886]){g.beginPath();g.moveTo(0,y);g.lineTo(780,y);g.stroke()}g.strokeStyle='#ffd23a';g.lineWidth=8;g.strokeRect(215,760,350,300)})}),0,0,.0345);ui.castShadow=false;
const wh=add(ph,new THREE.PlaneGeometry(PW-.05,PH-.05),new THREE.MeshBasicMaterial({color:'#fff',transparent:true}),0,0,.0355);wh.castShadow=false;
const idle=tex(780,1620,g=>{const q=g.createLinearGradient(0,0,0,1620);q.addColorStop(0,'#58b4ff');q.addColorStop(.55,'#bfe8ff');q.addColorStop(.56,'#59bd6a');q.addColorStop(1,'#3f8a45');g.fillStyle=q;g.fillRect(0,0,780,1620);g.fillStyle='#fffaf0';g.fillRect(350,420,90,520);g.fillStyle='#1d1e25';g.fillRect(330,400,130,40);g.fillStyle='#fff';g.beginPath();g.arc(390,1475,80,0,7);g.fill()});
// close-ups: a hand that types (its fingertip is the origin, it comes from the lower right) and two hands that hold the phone for the picture
const SKN='#c98a5c',typ=grp(ph);{const g=grp(typ);g.quaternion.setFromUnitVectors(V(0,1,0),V(.62,-.52,.42).normalize());bx(g,.105,.42,.105,SKN,0,.2,0,.045);bx(g,.44,.62,.4,SKN,.06,.68,-.04,.05);bx(g,.47,.8,.43,'#1d1e25',.06,1.55,-.04,.04)}typ.visible=false;
// a hand holds the phone: long side up, screen to its owner
const hold=p=>{const g=grp(p,0,-.84,.30),o=new THREE.Matrix4().makeBasis(V(-1,0,0),V(0,0,1),V(0,1,0));g.quaternion.setFromRotationMatrix(o);return g},hR=hold(H.arms[0]),hG=hold(G.arms[1]);
const NX=-2.35,NZ=-4.3;
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),v1=V(),v2=V();
/* words and mouths (to be fitted to the voice) */
export const WORDS=[[.12,.42,'HI!'],[.42,1.12,'CAN YOU...?'],[1.12,1.75,'AH, TÚ QUIERE\''],[1.75,2.6,'MI NÚMERO...'],[2.7,3.25,'DALE, MAMI,'],[3.25,4.0,'APUNTA AHÍ'],[4.12,4.7,'SIETE,'],[4.7,5.28,'OCHO,'],[5.28,5.9,'SIETE...'],[6.0,6.65,'NO, NO...'],[6.7,7.7,'A PICTURE!'],[8.45,9.2,'DIABLO...'],[9.25,9.75,'MALA MÍA,'],[9.75,10.3,'BABY']];
const say=(t,L)=>{const k=L.findIndex(([a,b])=>t>=a&&t<b);return k<0?0:(t-L[k][0])%.24<.14?1:2};
const HE=[[1.12,1.7],[1.8,2.5],[2.7,3.2],[3.3,3.85],[4.15,4.6],[4.72,5.15],[5.3,5.8],[8.5,9.1],[9.28,9.7],[9.78,10.2]],SHE=[[.12,.38],[.45,1.0],[6.02,6.55],[6.72,7.5]];
export const pose=(p,t)=>{p.b.rotation.set(0,0,0);p.b.position.set(0,0,0);p.tor.rotation.set(0,0,0);p.head.rotation.set(0,0,0);p.arms.forEach((a,i)=>{a.position.set((i?1:-1)*.752,.8,0);a.visible=true;a.rotation.set(0,0,(i?1:-1)*.07)});p.legs.forEach((l,i)=>l.rotation.set(0,0,(i?1:-1)*.05))};
const tap=(t,a)=>Math.max(0,1-Math.abs(t-a)/.12);
function act(t){pose(N);pose(H);pose(G);pose(B);const w=W0+t;world(w);pose(H);pose(N);N.head.position.z=0;N.root.scale.setScalar(.92);N.root.visible=t<TC||(t>=TD&&t<TE);
 for(const k of['mapM','mapW','s1','s2'])P[k].root.visible=false;if(t>=TC)P.old.root.visible=P.girl.root.visible=false;typ.visible=false;walk(P.photo,-2.5,-41,.05,1.25,w,2);P.photo.head.rotation.set(-.1,-.8,0);
 H.root.scale.setScalar(.92);const he=say(t,HE),she=say(t,SHE),far=t>=TC;ui.visible=wh.visible=false;ph.visible=true;H.root.visible=H.head.visible=true;
 // he
 {const see=ss(.25,.55,t);put(H,-.92,Z,t<TD?lerp(2.3,.86,see):0);H.b.rotation.z=Math.sin(t*2)*.008;
  const cap=ss(1.15,1.4,t)*(1-ss(1.95,2.2,t)),rch=ss(2.1,2.5,t);
  H.head.rotation.set(-.05*cap+(he?-.03:0),lerp(0,.12,see)-.2*cap,.09*Math.sin((t-1.1)*2.6)*ss(1.1,1.5,t)*(1-ss(3.8,4,t)));
  H.arms[1].rotation.set(-2.75*cap,0,.07-.42*cap+.02*Math.sin(t*15)*cap);H.arms[0].rotation.set(-1.38*rch,0,-.07+.12*rch);H.tor.rotation.x=.07*rch*(1-ss(2.7,3,t))-.05*cap;
  if(t>=2.9&&t<TB){const u=ss(2.95,3.3,t);H.arms[1].rotation.set(-1.25*u-.12*Math.max(0,Math.sin(t*13))*u,0,.07-.62*u);H.head.rotation.x=.12*u}
  if(t>=TB&&t<TC){H.head.rotation.set(.3,0,0);H.arms[0].rotation.set(-1.3,0,.42);const k=Math.max(tap(t,4.32),tap(t,4.86),tap(t,5.44));H.arms[1].rotation.set(-1.02-.16*k,0,-.62)}
  if(far){const f=ss(7.95,8.3,t);H.root.rotation.y=PI;H.arms[0].rotation.set(-1.0+.35*f,0,.1);if(t>=TD){const nape=ss(9.1,9.4,t),sh=ss(8.0,8.2,t);H.head.rotation.set(-.08*sh*(1-ss(8.4,8.7,t))+.10*ss(8.5,9.2,t),.12*nape,(-.10)*nape+(he?.015:0));H.arms[1].rotation.set(-2.7*nape,0,.07-.30*nape+.03*Math.sin(t*16)*nape);H.tor.rotation.x=.05*nape;H.tor.scale.y=1}
   }
  H.setFace({eye:'blink',mouth:he===1?'o':he===2?'x':t<1.1?'x':t<8.0?'smile':t<8.45?'o':t<9.2?'sad':'smile'})}
 // his friend: proud of him at first; then he has to hide his laughter
 {const nod=Math.max(0,Math.sin((t-2.0)*9))*ss(1.9,2.1,t)*(1-ss(3.2,3.5,t));
  if(t<TB){put(N,NX,NZ,lerp(2.5,.55,ss(.25,.6,t)));N.head.rotation.set(.02+.14*nod,lerp(.3,.25,ss(1.1,1.4,t))-.25*ss(2.5,2.8,t),.05*Math.sin(t*2));const f=ss(1.6,1.9,t)*(1-ss(3.3,3.6,t));N.arms[0].rotation.set(-1.9*f-.1*nod*f,0,-.07+.1*f);N.b.rotation.z=Math.sin(t*2.2)*.012;N.setFace({eye:'blink',mouth:t<1.2?'x':'smile'})}
  else if(t>=TD){const c=ss(8.75,9.05,t),sh=Math.sin(t*26)*ss(9.0,9.2,t);put(N,-3.6,Z+.9,PI-.3-.12*c);N.head.rotation.set(.22*c+.03*sh,lerp(.45,-.2,c),.05*c);N.arms[0].rotation.set(-.1*c,0,-.07-.03*sh);N.arms[1].rotation.set(-2.3*c,0,.07-.62*c);N.tor.rotation.x=.12*c;N.b.position.y=.018*Math.abs(sh);N.setFace({eye:'happy',mouth:t<8.7?'x':'grit'})}else N.root.visible=false}
 // she
 if(!far){const u=ss(0,.42,t),x=lerp(2.0,.92,u),st=(1-ss(.3,.45,t))*Math.sin(t*15);put(G,x,Z,-1.0);G.legs[0].rotation.x=st*.5;G.legs[1].rotation.x=-st*.5;const gv=ss(.2,.6,t),bk=ss(2.55,2.95,t);G.arms[1].rotation.set(-1.38*gv*(1-bk),0,.07-.10*gv);G.arms[0].rotation.set(-.3*ss(2.7,3.1,t),0,-.07);G.head.rotation.set(-.04,-.08,.07*Math.sin(t*2.2)+.12*ss(1.5,2.2,t));
  if(t>3.1){G.head.rotation.z=.16*ss(3.1,3.4,t);G.arms[0].rotation.x=-.3}}
 else{put(G,-.62,-11,.05);G.b.rotation.z=.05*Math.sin(t*2.6);const n=t<TD?1:0;G.arms[0].rotation.set(n?-1.5+.25*Math.sin(t*15):0,0,n?-.5:-2.5+.08*Math.sin(t*5));G.arms[1].rotation.set(n?-1.5+.25*Math.sin(t*15):0,0,n?.35:.07);G.head.rotation.set(-.05,(n?.22*Math.sin(t*11)*(1-ss(6.6,6.8,t)):0),n?0:.13)}
 G.setFace({mouth:she===1?'o':t>1.6&&t<2.6?'o':'smile'});
 // her boyfriend
 B.root.visible=far;put(B,.72,-11.5,-.08);B.arms[0].rotation.set(.05,0,-1.25);B.arms[1].rotation.set(0,0,2.55+.06*Math.sin(t*6));B.head.rotation.set(-.05,0,-.08);B.setFace({mouth:'smile'});B.b.rotation.z=.02*Math.sin(t*3);
 // phone
 s.updateMatrixWorld(true);const g=ss(2.4,2.62,t);hG.getWorldPosition(v1);hR.getWorldPosition(v2);hG.getWorldQuaternion(q1);hR.getWorldQuaternion(q2);ph.position.copy(v1.lerp(v2,g));ph.quaternion.copy(q1.slerp(q2,g));if(t<2.62)ph.rotateY(-.5*(1-g));
 const n=t<4.32?'':t<4.86?'7':t<5.44?'78':'787',k=t>4.32&&t<4.5?'7':t>4.86&&t<5.04?'8':t>5.44&&t<5.62?'7':'';scr.material.map=t<3.3?idle:dial(n&&n.length===3?'787':n,k);scr.material.needsUpdate=true}
// the characters are always nearest: they are drawn once more on top, so that far hairline things (parking lines, kerbs) cannot shine through them
let L1=0;const top=()=>{if(!L1){L1=1;s.traverse(o=>{if(o.isLight)o.layers.enable(1)});[H.root,N.root,G.root,B.root,ph].forEach(g=>g.traverse(o=>o.layers.enable(1)))}const b=s.background;s.background=null;rd.shadowMap.autoUpdate=false;rd.autoClear=false;rd.clearDepth();cam.layers.set(1);rd.render(s,cam);cam.layers.set(0);rd.autoClear=true;rd.shadowMap.autoUpdate=true;s.background=b};
export const view=(p,l,f,n=1.2,over=1)=>{cam.fov=f;cam.near=n;cam.far=900;cam.aspect=1080/1920;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();rd.autoClear=true;rd.render(s,cam);if(over)top()};
const vc=new THREE.PerspectiveCamera(46,780/1620,1.2,900);
export const front=()=>{key.position.set(-26,46,30);key.target.position.set(0,0,-10)};export const rear=()=>{MIDL.forEach(q=>q.visible=false);key.position.set(-20,44,-34);key.target.position.set(0,0,0)};
export function shot(t){act(t);front();
 if(t<TB){const u=ease.io(clamp((t-.9)/2.6)),p=1-.0;view([lerp(-3.1,-2.6,u),lerp(1.7,1.9,u),lerp(6.8,5.9,u)],[lerp(-.75,-.65,u),lerp(2.4,2.2,u),Z-.3],53)}
 else if(t<TC){const c=H.b.localToWorld(V(-.42,3.05,.0)),d=ph.position.clone(),e=(t-TB)*.05;ph.up.set(0,1,0);ph.lookAt(c.x,c.y,c.z);ph.translateY(.34);ph.updateMatrixWorld(true);d.copy(ph.localToWorld(V(0,-.12,0)));H.arms[1].visible=false;typ.visible=true;{const T=[[4.32,-.12],[4.86,0],[5.44,-.12]],k=T.reduce((m,[a])=>Math.max(m,tap(t,a+.03)),0);let x=-.12;x=lerp(x,0,ss(4.5,4.75,t));x=lerp(x,-.12,ss(5.05,5.32,t));typ.position.set(x+.05*(1-k),-.13-.05*(1-k),.05+.12*(1-k))}const out=1.9*Math.max(0,(t-TC+.1)/.1)**2;c.lerp(d,e);H.head.visible=false;view([c.x,c.y,c.z],[d.x-out,d.y+out*.6,d.z-.02],50,.2)}
 else if(t<TD){const d=t-TC,w=Math.max(0,1-d/.2)**2.2;H.root.visible=ph.visible=false;view([-2.2+.15*d,1.9,-1.0-d*.4],[0+13*w,2.9,-11],46)}
 else if(t<TE){const d=t-TD,u=ss(0,2.2,d);rear();view([lerp(2.5,2.2,u),1.45,lerp(-10.1,-9.5,u)],[-2.0,1.75,-2.7],47)}
 else{const tp=Math.min(t,CLICK);act(tp);H.root.visible=ph.visible=false;vc.position.set(-.2,2.1,-3.0);vc.lookAt(.05,3.15,-11);vc.updateMatrixWorld();rd.setRenderTarget(rt);rd.autoClear=true;rd.render(s,vc);rd.setRenderTarget(null);act(t);
  const c=V(-.35,2.45,-2.2),d=V(-.33,2.32,-3.5);H.head.visible=false;H.arms.forEach((a,i)=>{a.position.set((i?1:-1)*.60,1.12,.62);a.rotation.set(-1.62,0,(i?-1:1)*.30)});put(H,-.34,-2.35+.0,PI);
  ph.position.copy(d);ph.position.y+=.006*Math.sin(t*4);ph.up.set(0,1,0);ph.lookAt(c.x,c.y,c.z);scr.material.map=rt.texture;scr.material.needsUpdate=true;ui.visible=t<CLICK;wh.visible=t>=CLICK;wh.material.opacity=clamp(1-(t-CLICK)/.22);view([c.x,c.y,c.z],[d.x,d.y+.02,d.z],46,.3)}}
window.renderAt=t=>{shot(t);for(const[a,b,x]of WORDS)if(t>=a&&t<b){oq.material.map=capt(x);oq.material.needsUpdate=true;oq.scale.setScalar(.85+.15*ease.out(clamp((t-a)/.1)));oq.position.y=1-2*.80;rd.autoClear=false;rd.render(os,oc);rd.autoClear=true}};
/* close looks for checking */
window.pic=i=>{act([6.5,6.5,6.5,2.4,2.4,9.6][i]);front();const L=[[[-.6,1.8,-7],[-.6,1.5,-11],36],[[-4.2,2,-13],[0,1.4,-11.2],44],[[1,2.2,-16],[0,1.4,-11],40],[[0,2.2,.5],[0,1.7,Z],46],[[-1.5,3.2,-6.6],[0,1.6,Z],44],[[-3,2.4,-5.5],[-.92,1.8,Z],44]][i];view(...L)};
window.ready=!(window.__more>1);
export {G,B,ph,say};
