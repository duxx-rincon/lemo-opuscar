// Puerto Rico film, scenes 4 and 5, at the little bar behind the lighthouse. Page time 0-6 s: the friend laughs at him, he dares him to talk to the red-haired girl; 6-13 s: he tries in bad English, and she is from Rincon.
// 4: A they come walking / B "hablale tu a esa" / C over the bar: she is near, he sets off.  5: A "hello, mami" / B her answer / C he walks off, beaten
import * as THREE from 'three';
import {V,rng,clamp,lerp,ss,ease} from './engine.js';
import {M,tex,add} from './clean.js';
import {messy} from './cast.js';
import {scene as s,world,P,H,N,key,MIDL,capt,os,oq,oc,folk,bx,cy,ball,grp,put,arm,m,bushes} from './faro.js';
import {G,B,ph,pose,view,say} from './numero.js';
import {F,bag,S0} from './gringuita.js';
const rd=window.__rd,PI=Math.PI,W0=11.3;export const S5=6,END=11.967,PUM=11.4; // he is left hanging for half a second after "Rincon", then the hit, and it ends

/* the place: sand, a deck, the bar with a straw roof, stools, lights, a sign, coolers */
const sandT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#ecd6a2';g.fillRect(0,0,w,h);const r=rng(4);for(let i=0;i<9000;i++){g.fillStyle=['#e3ca92','#f4e2b6','#d9bf87'][i%3];g.globalAlpha=.6;g.fillRect(r()*w,r()*h,3,3)}g.globalAlpha=.25;for(let i=0;i<70;i++){g.strokeStyle='#c9ab70';g.lineWidth=5;g.beginPath();const x=r()*w,y=r()*h;g.moveTo(x,y);g.quadraticCurveTo(x+50,y-14,x+100,y);g.stroke()}});
{const q=add(s,new THREE.CircleGeometry(1,72),M('#fff',{map:sandT}),18.5,.055,-45.5);q.scale.set(13,10.6,1);q.rotation.x=-PI/2;q.castShadow=false}
const wood=tex(512,512,(g,w,h)=>{const r=rng(6);for(let i=0;i<8;i++){g.fillStyle=['#b98150','#ad7646','#c48d5b','#a66f41'][i%4];g.fillRect(0,i*64,w,62);g.fillStyle='#7c4f2c';g.fillRect(0,i*64+61,w,3);g.globalAlpha=.25;for(let j=0;j<7;j++){g.fillRect(r()*w,i*64+r()*58,60+r()*160,2)}g.globalAlpha=1}}),woodM=M('#fff',{map:wood});
const bar=grp(s,21.8,0,-51.1);{const g=bar;bx(g,8.6,.16,6.2,woodM,0,.06,-.9,.03);
 for(let i=0;i<22;i++)bx(g,.325,1.08,.12,i%3?'#2fa9a0':i%2?'#ffce4a':'#ff7a5c',-3.52+i*.335,.66,.42,.02);bx(g,7.6,.14,1.15,'#9a6238',0,1.27,0,.05);bx(g,7.3,1.0,.1,'#7a4c2b',0,.66,-.35,.02);
 for(const x of[-4.0,4.0])for(const z of[.55,-3.3]){const q=grp(g);(g.posts??=[]).push(q);cy(q,.12,.15,4.3,'#8a5a34',x,2.15,z,14);for(let i=0;i<3;i++)cy(q,.16,.16,.1,'#e6cf9a',x,1.2+i*1.1,z,14)}
 const roof=g.roof=grp(g,0,4.15,-1.35),r=rng(11),st=['#d9b765','#c9a452','#e6c97d','#b98f43'];for(let k=0;k<4;k++){const n=120-k*18,w=5.7-k*1.25,d=3.9-k*.92;for(let i=0;i<n;i++){const u=i/n*4,sd=u|0,f=(u%1)*2-1,x=sd%2?(sd===1?w:-w):f*w*(sd?-1:1),z=sd%2?f*d*(sd===1?1:-1):(sd?-d:d),q=bx(roof,.3+r()*.12,1.35,.1,st[(r()*4)|0],x*.93,k*.62+.12,z*.93,.03);q.rotation.order='YXZ';q.rotation.y=sd%2?(sd===1?PI/2:-PI/2):(sd?PI:0);q.rotation.x=-.98+r()*.1}}bx(roof,3.4,.26,1.1,'#b98f43',0,2.45,0,.1);
 bx(roof,10.6,.1,7.0,'#a47a3c',0,-.12,0,.05);
 const sg=g.sg=grp(g,0,3.55,1.35);bx(sg,4.2,.95,.12,'#7a4c2b',0,0,0,.05);const q=add(sg,new THREE.PlaneGeometry(4,.78),M('#fff',{map:tex(1280,250,c=>{c.fillStyle='#fff3d6';c.fillRect(0,0,1280,250);c.fillStyle='#e0452f';c.font='170px Cap';c.textAlign='center';c.textBaseline='middle';c.fillText('LA BARRITA',640,138)})}),0,0,.07);q.castShadow=false;
 for(const x of[-1.7,1.7])cy(sg,.02,.02,.5,'#4a3422',x,.45,0,8);
 // string of lights along the front
 for(let i=0;i<15;i++){const u=i/14,x=lerp(-4.9,4.9,u);if(Math.abs(x)<2.4)continue;const y=3.62-.34*Math.sin(u*PI*3%PI);ball(g,.085,M(['#ffd95a','#ff7a5c','#5fd0c6'][i%3],{emissive:['#ffb52a','#ff4a2a','#20a89c'][i%3],emissiveIntensity:.7}),x,y,2.1)}
 // back shelf with bottles, things on the counter
 {const sh=g.shelf=grp(g);bx(sh,6.4,.1,.5,'#8a5a34',.5,1.5,-3.2,.02);bx(sh,6.4,1.4,.3,'#7a4c2b',.5,.8,-3.25,.03);['#3fae5a','#e8443a','#ffb02e','#2f9fe0','#8a4fd0','#ff8fb8','#3fae5a','#ffb02e'].forEach((c,i)=>{cy(sh,.11,.12,.5,M(c,{roughness:.15}),-1.9+i*.66,1.8,-3.2,16);cy(sh,.045,.07,.22,M(c,{roughness:.15}),-1.9+i*.66,2.15,-3.2,12)});}
 for(const[x,c]of[[3.1,'#ffb02e'],[1.35,'#ff5a7a'],[2.45,'#7fd6a0']]){cy(g,.1,.08,.3,M(c,{roughness:.2}),x,1.5,.1,18);const k=cy(g,.014,.014,.34,'#fff',x+.04,1.72,.1,8);k.rotation.z=-.25}
 const co=grp(g,-3.05,1.34,-.05);for(let i=0;i<3;i++){const c=ball(co,.15,'#7a5230',i*.32-.3,.13,(i%2)*.12);c.scale.set(1,.92,1)}}
const stool=(x,z)=>{const g=grp(s,x,0,z);cy(g,.34,.34,.1,'#ff7a5c',0,.98,0,28);for(let i=0;i<4;i++){const a=i*PI/2+.78,q=cy(g,.035,.045,1.0,'#8a5a34',Math.cos(a)*.24,.5,Math.sin(a)*.24,10);q.rotation.set(Math.sin(a)*.1,0,-Math.cos(a)*.1)}};stool(22.05,-49.7);stool(25.6,-49.3);
for(const[x,z,c,a]of[[27.3,-47.2,'#e8443a',.3],[12.6,-52.6,'#2f7fd0',-.4]]){const g=grp(s,x,.06,z);g.rotation.y=a;bx(g,1.25,.72,.8,c,0,.36,0,.06);bx(g,1.32,.2,.87,'#fff',0,.8,0,.05)}
// a small table with an umbrella, and a palm trunk bench by the fence
{const g=grp(s,10.6,0,-52.4);cy(g,.75,.75,.09,'#fff6e4',0,1.15,0,40);cy(g,.06,.06,4.3,'#fbfaf5',0,2.1,0,12);cy(g,.4,.45,.1,'#8a5a34',0,.1,0,24);const cn=add(g,new THREE.ConeGeometry(2.1,.85,8,1,true),M('#fff',{side:THREE.DoubleSide,map:tex(512,64,c=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff6e4':'#2fa9a0';c.fillRect(i*64,0,64,64)}})}),0,4.05,0)}
s.traverse(o=>{if(o.isInstancedMesh&&o.count===2600){const A=new THREE.Matrix4(),z0=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<2600;i++){o.getMatrixAt(i,A);const x=A.elements[12],z=A.elements[14];if(((x-18.5)/13.3)**2+((z+45.5)/11.2)**2<1||(x>5&&z<-35))o.setMatrixAt(i,z0)}o.instanceMatrix.needsUpdate=true}});
/* the man of the bar, and the girl's drink */
const T=folk({c:'#ff8a2a',c2:'#ffe08a',d:'#c4601a',kind:'sun',hair:messy,hc:'#241a1c',k:1.02},'#b07a50','#2f4a6b','#3a2a22',{long:1});{bx(T.tor,.84,.7,.03,'#fff6e4',0,.33,.262,.01)}
const cup=(p,c)=>{const g=grp(p);cy(g,.11,.085,.34,M(c,{roughness:.2}),0,.17,0,20);const k=cy(g,.015,.015,.36,'#fff',.04,.42,0,8);k.rotation.z=-.22;const o=cy(g,.09,.09,.03,'#ffb02e',-.1,.34,0,18);o.rotation.x=PI/2;return g};
const jug0=cup(s,'#ff9a2e');jug0.position.set(20.85,1.34,-50.95);const jug=cup(F.arms[0],'#ff9a2e');jug.position.set(0,-.98,.14);jug.rotation.x=PI/2;const c1=cup(P.dad.arms[0],'#7fd6a0'),c2=cup(P.p2.arms[0],'#ff5a7a');for(const c of[c1,c2]){c.position.set(0,-.98,.14);c.rotation.x=PI/2}
export const WORDS=[[.1,.8,'QUÉ ESTÚPIDO'],[.8,1.36,'QUEDASTE'],[1.42,2.3,'JAJAJA'],[2.38,3.2,'HÁBLALE TÚ A ESA,'],[3.24,3.8,'A VER SI TIENES'],[3.8,4.45,'COJONES'],[4.55,5.08,'DALE, VA,'],[5.08,5.85,'YO VOY AHORA'],
 [6.1,6.75,'HELLO, MAMI...'],[6.75,7.6,'YOU... VERY BEAUTIFUL...'],[7.62,8.3,'ME LIKE YOU'],[8.45,8.85,'NENE,'],[8.85,9.4,'PERO ¿TÚ ME VES'],[9.4,10.1,'CON CARA DE GRINGA?'],[10.2,10.5,'YO SOY DE']];
const NS=[[.12,.42],[.45,.78],[.83,1.3],[4.57,5.0],[5.1,5.75],[6.12,6.65],[6.78,7.5],[7.64,8.2],[12.5,12.6]],HS=[[2.4,3.1],[3.26,3.75],[3.82,4.35]],FS=[[8.47,8.8],[8.87,9.35],[9.42,10.05],[10.22,10.85]];
const K=.92,mo=(q,rest)=>q===1?'o':q===2?'x':rest;
const step=(p,x,z,a,d,i,st=1)=>{const w=Math.sin(d*PI/(.98*K)+i)*st;put(p,x,z,a,-.1*w*w*K);p.legs[0].rotation.x=w*.5;p.legs[1].rotation.x=-w*.5;p.arms[0].rotation.x=-w*.4;p.arms[1].rotation.x=w*.4;p.b.rotation.z=.014*Math.cos(d*3.5+i)*st};
// laughing: bent, shaking, hands on the belly
const laugh=(p,t,u,bend=.3)=>{const q=Math.sin(t*27);p.tor.rotation.x+=u*(bend+.05*q);p.head.rotation.x+=u*(-.12+.06*q);p.b.position.y+=-.02*u*Math.abs(q);p.arms[0].rotation.x=lerp(p.arms[0].rotation.x,-.95,u);p.arms[0].rotation.z=lerp(p.arms[0].rotation.z,.42,u);p.arms[1].rotation.x=lerp(p.arms[1].rotation.x,-.95,u);p.arms[1].rotation.z=lerp(p.arms[1].rotation.z,-.42,u)};
const AX=14.5; // where they stop
function act(t){world(W0+t%S5*.9);for(const p of[H,N,F,T]){pose(p);p.head.position.z=0;p.root.visible=p.head.visible=true}for(const p of[H,N])p.root.scale.setScalar(K);[H,N].forEach((p,i)=>p.shades.position.copy(S0[i]));G.root.visible=B.root.visible=ph.visible=bag.visible=false;
 const hs=say(t,HS),ns=say(t,NS),fs=say(t,FS);let he='x',ne='x',fe='smile',neye='blink';
 // people of the bar: two drink and chat at the far end, the barman dries a glass, two look at the sea
 pose(P.dad);put(P.dad,24.1,-49.5,2.2);arm(P.dad,0,-1.3-.75*Math.max(0,Math.sin(t*1.1)),-.1);P.dad.head.rotation.set(-.05,.15*Math.sin(t*1.7),0);pose(P.p2);put(P.p2,26.1,-50.0,-1.9);arm(P.p2,0,-1.25,-.1);arm(P.p2,1,-.5+.2*Math.sin(t*5),.1);P.p2.head.rotation.set(0,.1*Math.sin(t*2.2),.05);
 put(T,23.9,-52.9,.1);arm(T,0,-1.25+.1*Math.sin(t*7),.32);arm(T,1,-1.25-.1*Math.sin(t*7),.32);T.arms[0].rotation.z=.3;T.arms[1].rotation.z=-.3;T.head.rotation.set(.15,.15*Math.sin(t),0);T.setFace({mouth:'smile'});
 pose(P.phoneM);pose(P.phoneW);put(P.phoneM,4.2,-55.2,PI);arm(P.phoneM,1,-1.9,0);put(P.phoneW,6.1,-55.3,PI+.2);arm(P.phoneW,0,-2.5+.15*Math.sin(t*6),.2);
 pose(P.mom);pose(P.photo);put(P.photo,9.2,-52.2,1.57);arm(P.photo,0,-.9);put(P.mom,12.1,-52.6,-1.57);arm(P.mom,1,-.9+.25*Math.sin(t*4));
 for(const k of['s1','s2','dona','girl','old','baby'])P[k].root.visible=false;
 // she: at the bar with her back to everybody, looking out to sea
 {const tu=ss(8.3,8.62,t),bk=ss(12.4,12.6,t),sip=ss(.1,.5,t%3)*(1-ss(1.1,1.5,t%3))*(t>4.5&&t<7?1:t<4.5?1:0);put(F,20.5,-49.85,PI+.95*tu*(1-bk));{const on=t>8.2&&t<12.5;jug.visible=!on;jug0.visible=on;F.arms[0].rotation.set(on?-.15:-1.28-.55*sip,0,on?-.1:.12)};F.arms[1].rotation.set(-1.15*(1-tu*(1-bk)),0,.07);F.head.rotation.set(-.04-.04*sip,.12*Math.sin(t*1.3)*(1-tu),0);
  if(t>6.2&&t<8.3)F.head.rotation.y=.45*ss(6.9,7.3,t); // she hears him
  if(tu>0&&bk<1){const a=ss(8.85,9.1,t)*(1-ss(10.0,10.2,t)),y=ss(10.15,10.35,t);F.arms[1].rotation.set(-1.9*a-.5*y,0,.25*a-.55*y);F.head.rotation.set(.10*ss(8.5,8.7,t)-.14*ss(8.75,9,t)+(fs===1?-.03:0),0,.12*a-.06*y)}
  fe=fs?mo(fs):t>8.3?'flat':'smile';F.setFace({eye:t>8.3&&t<12.5?(t>8.75?'angry':'open'):'open',mouth:fe})}
 if(t<2.3){const d=1.5*t,x=AX-1.5*2.3-.4+d;step(H,x,-45.3,PI/2,d,.3);step(N,x+.1,-43.2,PI/2,d,1.7);const l=ss(1.26,1.5,t);laugh(N,t,l,.22);N.head.rotation.y+=.55*ss(.1,.35,t);N.arms[1].rotation.x=lerp(N.arms[1].rotation.x,-1.35+.12*Math.sin(t*14),ss(.3,.5,t)*(1-l));N.arms[1].rotation.z=lerp(N.arms[1].rotation.z,.1,1-l);
  H.head.rotation.set(.06,-.15-.45*ss(.7,1.0,t),.06*Math.sin(t*9)*(1-l));H.b.rotation.z+=.02*Math.sin(t*22)*l;ne=ns?mo(ns):'smile';he=t<1.4?'x':'smile';if(t>1.32)ne='smile'}
 else if(t<4.5){const a=ss(2.3,2.6,t),pt=ss(2.5,2.78,t),c=ss(3.75,3.9,t)*(1-ss(4.35,4.5,t));put(H,13.95,-43.7,lerp(1.1,.2,a));put(N,11.8,-44.9,lerp(1.4,.55,a));
  H.arms[1].rotation.set(-.25*pt,0,.07+1.42*pt+.05*Math.sin(t*16)*pt);H.head.rotation.set(-.04-.06*c+(hs?-.03:0),.75*ss(2.55,2.8,t)*(1-ss(3.15,3.35,t))-.85*ss(3.15,3.35,t)-.5*(1-ss(2.45,2.6,t)),0);H.arms[0].rotation.set(-.9*ss(3.2,3.5,t)-.25*c*Math.sin(t*12),0,-.07);he=hs?mo(hs):'smile';
  H.arms[1].rotation.set(-.35*pt,0,.07+1.45*pt+.05*Math.sin(t*16)*pt);H.head.rotation.set(-.04-.06*c+(hs?-.03:0),.75*ss(2.55,2.8,t)*(1-ss(3.2,3.4,t))-.35*ss(3.2,3.4,t),0);H.arms[0].rotation.set(-.9*ss(3.2,3.5,t)-.25*c*Math.sin(t*12),0,-.07);he=hs?mo(hs):'smile';
  laugh(N,t,.7*(1-ss(2.35,2.7,t)),.2);N.head.rotation.y=.45+.5*ss(2.8,3.05,t)*(1-ss(3.6,3.8,t));ne=t<2.75?'smile':'x'}
 else if(t<S5){const d=1.75*Math.max(0,t-5.0),fx=ss(4.5,4.68,t)*(1-ss(4.95,5.12,t));put(H,11.7,-45.0,2.25);H.arms[0].rotation.set(-1.15,0,.62);H.arms[1].rotation.set(-1.05,0,-.62);H.head.rotation.set(-.05,0,.08+.03*Math.sin(t*3));he='smile';
  const st=ss(5.0,5.2,t);step(N,13.9+d*.69,-44.1-d*.72,2.37,d,0,st);N.b.rotation.z+=.05*Math.sin(d*3.4)*st;N.arms[1].rotation.x=lerp(N.arms[1].rotation.x,-2.45,fx);N.arms[1].rotation.z=lerp(.07,-.2,fx);N.head.rotation.set(-.08,0,0);ne=ns?mo(ns):'smile'}
 else if(t<12.5){ // at the bar: he leans on it, chin up; then he freezes
  const fr=ss(10.55,10.7,t),sl=ss(10.75,10.95,t);put(N,18.15,-49.45,PI/2+.38*ss(8.3,8.4,t));const tk=t<8.3?1:0,br=Math.sin(t*5)*tk;N.arms[1].rotation.set(0,0,1.05);N.b.rotation.z=.07;N.head.rotation.set(-.09*(1-fr)+.02*br*(ns?1:0),.0,.10*(1-fr)*Math.sin(t*2.4)*tk);N.legs[0].rotation.x=.22;
  const a=ss(6.1,6.3,t),b=ss(6.8,7.0,t)*(1-ss(7.5,7.65,t)),c=ss(7.62,7.8,t)*(1-ss(8.25,8.45,t));N.arms[0].rotation.set(-2.5*a*(1-ss(6.42,6.6,t))-1.35*b+(-1.05)*c,0,-.07+.1*a+.55*c-.1*b*Math.sin(t*9));
  N.shades.position.y-=.11*sl;N.shades.position.z+=.02*sl;neye=t>10.72?'wide':'blink';ne=ns?mo(ns):t>10.55?'o':t>8.9?'x':'smile';
  put(H,19.45,-44.0,3.1);const l=ss(10.5,10.75,t);H.arms[0].rotation.set(-1.15*(1-l),0,lerp(.62,-.07,l));H.arms[1].rotation.set(-1.05*(1-l),0,lerp(-.62,.07,l));laugh(H,t,l,.5);he='smile'}
 else{const d=1.75*(t-12.5),f=ss(12.5,11.5,t);step(N,16.5-.62*d,-46.4+.785*d,-.66,d,0,.8);N.head.rotation.set(.30-.22*ss(11.95,12.2,t),.16*Math.sin(t*5.5)*ss(11.95,12.1,t),0);N.tor.rotation.x=.10;N.arms[0].rotation.x*=.5;N.arms[1].rotation.x*=.5;N.shades.position.y-=.0;ne=ns?mo(ns):'sad';
  put(H,13.3,-47.5,.65);laugh(H,t,1,.42);H.legs[0].rotation.x=-.12;H.arms[1].rotation.set(-1.35+.1*Math.sin(t*18),0,.05);he=Math.sin(t*16)>0?'smile':'o'}
 H.setFace({eye:'blink',mouth:he});N.setFace({eye:neye,mouth:ne})}
const sun=b=>{MIDL.forEach(q=>q.visible=false);key.target.position.set(18,0,-46);key.position.set(b?-2:-8,b?-0+44:46,b?-72:-6);key.target.updateMatrixWorld()};
function shot(t){act(t);{const q=t>=4.5&&t<S5||t>=8.35&&t<12.5;bushes[3].visible=bushes[4].visible=q;bar.roof.visible=bar.sg.visible=bar.shelf.visible=!q;bar.posts.forEach(p=>p.visible=!q);T.root.visible=!q}
 if(t<2.3){sun(0);key.position.set(44,46,-14);const x=AX-1.5*2.3-.4+1.5*t;view([x+8.0,lerp(1.1,1.4,t/2.3),-39.0],[x+.05,1.85,-44.3],46)}
 else if(t<4.5){sun(0);const u=(t-2.3)/2.2;view([8.5+.2*u,1.7,-34.4-.4*u],[14.0,1.9,-44.7],52)}
 else if(t<S5){sun(1);const u=(t-4.5)/1.5;view([23.4-.2*u,2.7,-54.3],[17.95,1.95,-47.3],59,.5,0)}
 else if(t<8.35){sun(0);const u=(t-6)/2.35;view([23.0-.4*u,1.55,-41.6-.3*u],[19.5,1.75,-49.6],51)}
 else if(t<12.5){sun(1);const u=ss(8.35,11.4,t);const h=t-PUM,q=h>=0?.10*Math.exp(-h*8):0,z=h>=0?2.5*ease.out(clamp(h/.12)):0;view([19.9-.5*u+q*Math.sin(h*90),2.75+q*Math.cos(h*75),-56.5+.3*u],[19.47+q*Math.sin(h*90),1.9+q*Math.cos(h*75),-49.2],62-z,.5,0)}
 else{sun(0);const u=(t-12.5)/1.75;view([11.3-.3*u,1.35,-35.8+.3*u],[15.1,1.85,-45.2],54)}}
window.renderAt=t=>{shot(t);for(const[a,b,x]of WORDS)if(t>=a&&t<b){oq.material.map=capt(x);oq.material.needsUpdate=true;oq.scale.setScalar(.85+.15*ease.out(clamp((t-a)/.1)));oq.position.y=1-2*.80;rd.autoClear=false;rd.render(os,oc);rd.autoClear=true}};
/* the last word: big when she says it, then over the whole width with the hit */
const big=tex(2160,760,g=>{g.font='500px Cap';const z=500*1960/g.measureText('RINCÓN').width;g.font=z+'px Cap';g.textAlign='center';g.lineJoin='round';g.fillStyle=g.strokeStyle='#000';g.lineWidth=84;g.strokeText('RINCÓN',1080,606);g.lineWidth=62;g.strokeText('RINCÓN',1080,580);g.fillStyle='#e4ff1f';g.fillText('RINCÓN',1080,580)}),bq=new THREE.Mesh(new THREE.PlaneGeometry(2,2*760/1920),new THREE.MeshBasicMaterial({map:big,transparent:true,depthTest:false})),bs=new THREE.Scene(),fl=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,depthTest:false}));bs.add(fl,bq);fl.renderOrder=0;bq.renderOrder=1;
const plain=window.renderAt;window.renderAt=t=>{plain(t);if(t<10.5||t>12.5)return;const h=t-PUM,hit=h>=0;fl.visible=hit&&h<.12;fl.material.opacity=.75*(1-h/.12);const k=hit?1+.55*Math.exp(-h*22)-.04*Math.exp(-h*9):.56*(.8+.2*ease.out(clamp((t-10.5)/.1))),q=hit?.03*Math.exp(-h*9):0;bq.scale.setScalar(k);bq.position.set(q*Math.sin(h*95),1-2*(hit?.755:.79)+q*Math.cos(h*80),0);rd.autoClear=false;rd.render(bs,oc);rd.autoClear=true};
/* looks at the place for checking */
window.pic=i=>{act(1);sun(i===2);bushes[3].visible=bushes[4].visible=i===2;view(...[[[14,3,-33],[21,2,-51],50],[[30,3.2,-40],[21,2,-51],50],[[16,2.5,-60],[21,2,-50],60]][i],1.2,0)};
window.ready=true;
