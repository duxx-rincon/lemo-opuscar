// Scene 1, blocky version: original block people, a snowed-in street, the lamplighter lights one lamp.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,C,G,rng,clamp,lerp,ss,ease,canvas,strokes,toon,mesh,smooth} from './engine.js';
import {pal} from './shots.js';
export const HIT=99, Y0=-38, TAP=5.12;
const LAMP=V(1.12,Y0,75.25);
/* ---------- drawn faces ---------- */
export function drawBF(g,f){const S=512;g.clearRect(0,0,S,S);g.lineCap='round';g.lineJoin='round';const ink='#24101f';
 if(f.cheek!==0){for(const s of[-1,1]){const q=g.createRadialGradient(256+s*165,300,4,256+s*165,300,62);q.addColorStop(0,'#d8483f99');q.addColorStop(1,'#d8483f00');g.fillStyle=q;g.fillRect(0,200,S,200)}}
 for(const s of[-1,1]){const x=256+s*92+(f.px||0)*20,y=205-(f.py||0)*18,o=f.open;const w=43,h=Math.max(6,64*o);
  if(o<.2){g.strokeStyle=ink;g.lineWidth=13;g.beginPath();g.moveTo(x-w,y+6);g.quadraticCurveTo(x,y+18,x+w,y+6);g.stroke()}
  else{g.fillStyle='#fbf3e2';g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill();g.stroke();g.save();g.clip();
   const ix=x+(f.px||0)*16,iy=y-(f.py||0)*h*.32,R=31;g.fillStyle=f.iris||'#3a5f8c';g.beginPath();g.arc(ix,iy,R,0,7);g.fill();g.fillStyle='#160a14';g.beginPath();g.arc(ix,iy,R*.62,0,7);g.fill();
   if(f.refl){g.fillStyle=f.warm?'#ffd66a':'#f0782e';g.beginPath();g.arc(ix-3,iy-4,R*.42,0,7);g.fill();g.strokeStyle='#43101a';g.lineWidth=3;if(!f.warm)for(const a of[.5,2.4,4.4]){g.beginPath();g.moveTo(ix-3,iy-4);g.lineTo(ix-3+Math.cos(a)*R*.42,iy-4+Math.sin(a)*R*.42);g.stroke()}}
   g.fillStyle='#fff';g.beginPath();g.arc(ix+12,iy-13,7,0,7);g.fill();g.restore()}
  if(f.brow!=null){g.strokeStyle=f.bc||'#3a2230';g.lineWidth=20;g.beginPath();const by=y-h-26-(f.browY||0)*16;g.moveTo(x-s*42,by-f.brow*26);g.lineTo(x+s*42,by+f.brow*26);g.stroke()}}
 const m=f.mouth,my=f.my||352;g.strokeStyle=ink;g.lineWidth=11;g.fillStyle='#4a1022';
 if(m==='o'){g.beginPath();g.ellipse(256,my,34,44*(f.mo||1),0,0,7);g.fill();g.stroke();g.fillStyle='#c4504c';g.beginPath();g.ellipse(256,my+26*(f.mo||1),20,12,0,0,7);g.fill()}
 else if(m==='shiver'){g.fillStyle='#fbf3e2';g.beginPath();g.roundRect(186,my-24,140,46,18);g.fill();g.stroke();g.lineWidth=5;for(let i=1;i<6;i++){g.beginPath();g.moveTo(186+i*23,my-22);g.lineTo(186+i*23,my+20);g.stroke()}g.beginPath();g.moveTo(188,my);g.lineTo(324,my);g.stroke()}
 else if(m==='smile'){g.beginPath();g.moveTo(166,my-26);g.quadraticCurveTo(256,my-6,346,my-26);g.quadraticCurveTo(330,my+58,256,my+60);g.quadraticCurveTo(182,my+58,166,my-26);g.closePath();g.fill();g.stroke();g.save();g.clip();g.fillStyle='#fbf3e2';g.fillRect(150,my-40,220,42);g.restore()}
 else{g.beginPath();g.moveTo(206,my+(m==='sad'?12:0));g.quadraticCurveTo(256,my-(m==='sad'?16:-4),306,my+(m==='sad'?12:0));g.stroke()}}
/* ---------- part factory ---------- */
const gc={};const rb=(w,h,d,r=.04)=>gc[[w,h,d,r]]||(gc[[w,h,d,r]]=new RoundedBoxGeometry(w,h,d,3,r));
const mc={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]||(mc[k]=toon({color:c,bs:2.4,ba:.45,bn:.22,...o}))};
const knit=(a,b)=>mc['k'+a+b]||(mc['k'+a+b]=toon({map:canvas(256,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);strokes(g,w,h,120,[a,b],{len:60,wid:12,ang:1.57,spread:.2,alpha:.2});g.strokeStyle=b;g.lineWidth=20;g.globalAlpha=.85;for(const y of[70,150,230]){g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+(x/16%2?9:-9));g.stroke()}g.globalAlpha=1}),bs:2.4,ba:.35,bn:.2}));
const box=(p,w,h,d,m,x=0,y=0,z=0,r,px=3.2)=>{const q=mesh(rb(w,h,d,r),m,px);q.position.set(x,y,z);p.add(q);return q};
const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
function person(o){ // faces +z locally
 const root=new THREE.Group(),body=grp(root),k=o.k||1;root.scale.setScalar(k);const skin=mat(o.skin,{skin:1,ba:.3}),leg=mat(o.pants),boot=mat(o.boot||'#4a2f33');
 const legs=[-1,1].map(s=>{const g=grp(body,s*.15,.62,0);box(g,.25,.5,.27,leg,0,-.24,0,.045);box(g,.28,.17,.36,boot,0,-.535,.035,.05);return g});
 const tor=grp(body,0,.6,0),shirt=o.shirt2?knit(o.shirt,o.shirt2):mat(o.shirt);box(tor,.6,.62,.34,shirt,0,.31,0,.07);if(o.coat)box(tor,.68,.32,.42,mat(o.coat),0,.02,0,.09);
 const arms=[-1,1].map(s=>{const g=grp(tor,s*.41,.54,0);box(g,.21,.5,.24,shirt,0,-.2,0,.06);box(g,.2,.17,.22,o.glove?mat(o.glove):skin,0,-.5,0,.06);return g});
 const head=grp(tor,0,.66,0);box(head,.52,.48,.48,skin,0,.24,0,.1,3.8);
 const fc=canvas(512,512,g=>drawBF(g,{open:1,mouth:'sad'}));const fp=new THREE.Mesh(new THREE.PlaneGeometry(.46,.44),(()=>{const m=toon({map:fc,skin:1,ba:.05,bn:.1,rim:0});m.transparent=true;m.depthWrite=false;return m})());fp.position.set(0,.235,.2435);fp.receiveShadow=true;fp.renderOrder=3;head.add(fp);
 if(o.scarf){box(tor,.5,.16,.46,mat(o.scarf),0,.605,0,.075);box(tor,.15,.36,.07,mat(o.scarf),.13,.46,.2,.03,2.4)}
 const hc=o.hair&&mat(o.hair,{bn:.4});if(o.hair&&o.hat!=='hero'){box(head,.56,.2,.52,hc,0,.42,-.02,.08);box(head,.56,.34,.16,hc,0,.27,-.2,.06);if(o.bun)box(head,.24,.22,.22,hc,0,.58,-.12,.08);if(o.long)for(const s of[-1,1])box(head,.12,.46,.3,hc,s*.27,.14,-.06,.05)}
 if(o.hat==='beanie'){box(head,.57,.2,.53,knit(o.hc,o.hc2),0,.46,0,.08);box(head,.59,.1,.55,mat(o.hc2),0,.37,0,.045);box(head,.15,.15,.15,mat('#f3ead8'),0,.62,0,.06)}
 if(o.hat==='cap'){box(head,.56,.14,.52,mat(o.hc),0,.48,-.01,.06);box(head,.5,.05,.26,mat(o.hc),0,.42,.34,.02)}
 if(o.hat==='top'){box(head,.72,.055,.68,mat(o.hc),0,.46,0,.025);box(head,.46,.34,.44,mat(o.hc),0,.65,0,.04)}
 if(o.beard)box(head,.44,.2,.12,mat(o.beard,{bn:.4}),0,.05,.22,.05);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.8),blob);sh.rotation.x=-1.5708;sh.position.y=.015;root.add(sh);
 return{root,body,tor,head,legs,arms,fc,fp,face(f){const key=JSON.stringify(f);if(this.k!==key){this.k=key;drawBF(fc.userData.g,f);fc.needsUpdate=true}}}}
const blob=new THREE.MeshBasicMaterial({map:canvas(128,128,g=>{const q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'#160a26bb');q.addColorStop(1,'#160a2600');g.fillStyle=q;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false});
/* ---------- the street ---------- */
function makeStreet(sub,city){const g=new THREE.Group();g.position.y=Y0;const r=rng(31),{wall,em,rg}=city.kit;
 const cob=canvas(1024,1024,(c,w,h)=>{c.fillStyle='#4a4260';c.fillRect(0,0,w,h);const q=rng(8);for(let y=0;y<16;y++)for(let x=-1;x<12;x++){c.fillStyle=['#7f7896','#6f6888','#8d84a0','#655d80','#79708f'][q()*5|0];c.beginPath();c.roundRect((x+(y%2)*.5)*w/11+4,y*h/16+4,w/11-8,h/16-8,16);c.fill();c.fillStyle='#ffffff20';c.fillRect((x+(y%2)*.5)*w/11+14,y*h/16+9,w/11-34,7)}
  c.fillStyle='#e8eefa';for(let i=0;i<70;i++){c.globalAlpha=.9;c.beginPath();c.ellipse(q()*w,q()*h,16+q()*62,8+q()*24,q()-.5,0,7);c.fill()}c.globalAlpha=1;strokes(c,w,h,200,['#c8d2ea','#5a5276'],{len:60,wid:12,alpha:.16})});cob.repeat.set(4,13);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(20,66),toon({map:cob,bs:.5,ba:.3,bn:.2}));gr.rotation.x=-1.5708;gr.position.set(0,0,74);gr.receiveShadow=true;g.add(gr);
 const snow=toon({color:'#eef3fd',bs:1.4,ba:.12,bn:.2}),wood=mat('#6b4540',{bs:1.5,ba:.7,bn:.35}),tint=['#e9a08c','#9fb4dc','#e6c878','#a8c0a0','#d59ab0','#c9b8e0'];
 for(const s of[-1,1])for(let i=0;i<9;i++){const z=46+i*6.3,h=7+r()*4.5,x=s*(9.4+r()*.5),col=tint[(i*2+(s>0?3:0))%6];const hb=new THREE.BoxGeometry(6,h,6);const b=mesh(hb,toon({map:wall,win:em,color:col,bs:.5,ba:.4}),0);b.add(mesh(smooth(hb),snow,4).children[0]);b.position.set(x,h/2,z);g.add(b);
  const rf=mesh(rg,toon({vc:1,bs:.8,ba:.35}),0);rf.scale.set(6,5,6);rf.position.set(x,h-5,z);g.add(rf);
  const fx=x-s*3.02;box(g,.14,2.3,1.25,wood,fx,1.15,z+1.2,.03);box(g,.9,.14,2.0,mat(tint[(i+1)%6]),fx-s*.35,2.65,z+1.2,.04);box(g,.94,.1,2.05,snow,fx-s*.35,2.76,z+1.2,.045,2);
  if(i%2===0){box(g,1.1,.08,.08,wood,fx-s*.5,3.7,z-1.4,.02);box(g,.75,.6,.08,mat(['#b3322f','#2f6f78','#d29a3e'][i%3]),fx-s*.65,3.3,z-1.4,.04)}
  box(g,.9+r()*.5,.3+r()*.3,2+r()*2,snow,fx-s*.3,.1,z-1.6,.14,2.4);if(r()<.6)box(g,.6,.65,.6,wood,fx-s*.6,.32,z+2.7,.06)}
 const iron=mat('#3b3752',{bs:2,ba:.7,bn:.35,rim:1.5}),glass=[];const lamp=(x,z,big)=>{const q=grp(g,x,0,z);box(q,.36,.2,.36,iron,0,.1,0,.05);box(q,.13,2.3,.13,iron,0,1.2,0,.04);box(q,.4,.07,.4,iron,0,2.36,0,.025);const m=big?new THREE.MeshBasicMaterial({color:'#5c6d92'}):toon({color:'#7f92b8',bs:3,ba:.3});const gl=mesh(rb(.28,.4,.28,.05),m,0);gl.castShadow=false;gl.position.y=2.6;q.add(gl);for(const a of[-1,1])for(const b of[-1,1])box(q,.035,.42,.035,iron,a*.15,2.6,b*.15,.012,2);box(q,.46,.09,.46,iron,0,2.85,0,.035);box(q,.2,.12,.2,iron,0,2.95,0,.04);box(q,.42,.08,.42,snow,0,2.94,0,.04,2);glass.push(m);return q};
 lamp(LAMP.x,LAMP.z,true);for(const z of[52,60,68,82.5,90])for(const s of[-1,1])lamp(s*4.9,z);sub.add(g);return{g,glass}}
/* ---------- cast ---------- */
const SK=['#e2a27a','#b97452','#f0bd98','#8a5540','#d08f68'];
const CAST=[ // x,z,opts ; first three are the close-up trio
 [-.72,72.5,{skin:SK[2],shirt:'#d9604a',shirt2:'#f3dcae',pants:'#4b4a70',hair:'#7a3b2a',bun:1,long:1,scarf:'#e9b949'}],
 [.12,72.25,{skin:SK[3],shirt:'#4b8f86',pants:'#5b3f4c',hat:'beanie',hc:'#e08a3c',hc2:'#b3482f',hair:'#2c1d28',k:.78,scarf:'#d94f6a'}],
 [.86,72.7,{skin:SK[0],shirt:'#5a5aa0',shirt2:'#c9d0f0',pants:'#463a50',hat:'cap',hc:'#5d6b4a',beard:'#6b3f2c',hair:'#6b3f2c',k:1.07}],
 [-1.9,73.6,{skin:SK[1],shirt:'#7a5a94',pants:'#3f3a58',hat:'top',hc:'#4b3a5e',hair:'#30202a',scarf:'#e8e0d0'}],[1.95,73.4,{skin:SK[4],shirt:'#c98a3c',shirt2:'#7a3b2a',pants:'#4a3a44',hair:'#d9b060',long:1}],
 [-2.9,72.2,{skin:SK[0],shirt:'#3f6f94',pants:'#5b3f4c',hat:'beanie',hc:'#b3322f',hc2:'#f0e0c0',hair:'#3a2430'}],[2.9,72.0,{skin:SK[2],shirt:'#8c3f52',pants:'#3f3a58',hat:'cap',hc:'#2f4670',hair:'#8a4a30',k:.95}],
 [-.95,75.0,{skin:SK[4],shirt:'#5d8a4a',shirt2:'#dfe6b0',pants:'#4a3a44',hair:'#1f1824',scarf:'#c5302c'}],[.9,77.2,{skin:SK[1],shirt:'#d07a9a',pants:'#50406a',hair:'#241820',bun:1}],[-.6,77.0,{skin:SK[2],shirt:'#e0b04a',pants:'#3f4a68',hat:'beanie',hc:'#3f8f94',hc2:'#e8f0e0',hair:'#a05a30',k:.76}],
 [-2.2,76.2,{skin:SK[3],shirt:'#b84a3a',pants:'#3a3450',hat:'top',hc:'#2f2a44',hair:'#1c141c',k:1.08}],[2.3,76.4,{skin:SK[0],shirt:'#4a7fa8',shirt2:'#f0f0e0',pants:'#5a4038',hair:'#c98a4a'}],[-3.3,74.8,{skin:SK[1],shirt:'#94784a',pants:'#403850',hat:'cap',hc:'#7a3b3b',hair:'#2a1c24'}],[3.3,74.6,{skin:SK[4],shirt:'#6a4a8a',pants:'#3f3a58',hair:'#e0d8d0',bun:1,scarf:'#e9b949'}],
 [-1.7,78.4,{skin:SK[2],shirt:'#2f7a6a',pants:'#4a3a44',hat:'beanie',hc:'#8a5aa0',hc2:'#e0c8f0',hair:'#5a3020'}],[1.8,78.9,{skin:SK[0],shirt:'#c0503a',pants:'#3f3a58',hat:'cap',hc:'#c9a24a',hair:'#40282c',k:1.05}]];
const HZ=t=>lerp(80.4,75.55,clamp((t-3.3)/1.42)); // the hero's walk
const flick=t=>{let k=1;for(const[a,d]of[[.55,.12],[1.55,.1],[1.78,.22],[2.62,.1],[2.86,.16]])if(t>a&&t<a+d)k=.12;return t>1.78?k*lerp(1,.62,ss(1.8,3.6,t)):k};
export function makeHero({sub,fx,city}){const st=makeStreet(sub,city),crowd=CAST.map(([x,z,o],i)=>{const p=person(o);sub.add(p.root);return{p,x,z,i,ph:i*1.7,sd:x<0?-1:1}});
 const H=person({skin:SK[0],shirt:'#35507c',coat:'#2c4470',pants:'#4a3a44',glove:'#7a4a34',boot:'#54333a',hat:'hero',hair:'#d9d3cf',scarf:'#c5302c'});sub.add(H.root);
 const wh=mat('#ddd6d2',{bn:.45,ba:.35}),hatM=mat('#3c2b4e',{ba:.6}),brass=mat('#d29a3e',{bs:5,ba:.7,rim:1.6});const h=H.head;
 for(const s of[-1,1]){const m=box(h,.24,.1,.11,wh,s*.115,.165,.265,.04);m.rotation.z=s*-.28;const tip=box(h,.1,.09,.08,wh,s*.25,.165,.25,.03);tip.rotation.z=s*.5;box(h,.1,.3,.24,wh,s*.275,.19,.0,.04)}box(h,.5,.22,.12,wh,0,.16,-.245,.05);const nose=box(h,.12,.14,.13,mat('#d98363',{skin:1}),0,.235,.29,.045,2.6);
 const brows=[-1,1].map(s=>box(h,.17,.06,.07,wh,s*.095,.375,.255,.025,2.6));const hat=grp(h,0,.45,0);hat.rotation.set(-.06,0,.08);box(hat,.82,.06,.78,hatM,0,.02,0,.028,4);box(hat,.5,.2,.48,hatM,0,.12,0,.03,4);box(hat,.515,.11,.495,mat('#b3322f'),0,.12,0,.02,2.6);const ht=box(hat,.52,.36,.5,hatM,.035,.38,-.01,.05,4);ht.rotation.z=-.09;box(hat,.13,.14,.05,brass,0,.12,.255,.02,2.4);
 for(let i=0;i<3;i++)box(H.tor,.055,.055,.03,brass,.0,.14+i*.14,.18,.015,2);
 const tail=[...Array(7)].map((_,i)=>{const b=mesh(rb(.2,.26,.055,.025),mat('#c5302c',{ba:.6}),2.8);sub.add(b);return b});
 const ham=new THREE.Group();sub.add(ham);box(ham,.07,1.5,.07,mat('#8a5a38',{bs:4,ba:.7}),0,.55,0,.02);box(ham,.24,.24,.46,mat('#6c7288',{bs:4,ba:.8,bn:.4,rim:1.8}),0,1.3,0,.045,4);for(const z of[-.24,.24])box(ham,.3,.3,.12,mat('#7d839a',{bs:4,ba:.8,bn:.4,rim:1.8}),0,1.3,z,.04,3.4);box(ham,.12,.08,.12,brass,0,1.13,0,.02,2.4);box(ham,.1,.09,.1,brass,0,-.2,0,.03,2.4);
 // sparks from the dragged hammer and from the lamp
 const r=rng(5),NS=90,sm=new THREE.MeshBasicMaterial({color:C('#ffb347').multiplyScalar(2.4),blending:THREE.AdditiveBlending,transparent:true,depthTest:false}),spk=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),sm,NS);spk.frustumCulled=false;fx.add(spk);const sp=[...Array(NS)].map(()=>({v:V((r()-.5)*3,.6+r()*2.4,.4+r()*2.2),o:r(),l:.2+r()*.3,a:r()*6.28,e:r()*2-1}));
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),up=V(0,1,0);
 const aim=(arm,wp)=>{const p=arm.parent.worldToLocal(wp.clone()).sub(arm.position);const L=p.length();arm.quaternion.setFromUnitVectors(V(0,-1,0),p.clone().normalize());arm.scale.y=clamp(L/.5,.7,1.35)};
 const hero={root:new THREE.Group(),head:H.head};
 hero.pose=(P,t,w,F)=>{const f=flick(t);
  // ---- crowd
  for(const c of crowd){const{p,ph,sd}=c;const side=Math.abs(c.x)<1.35,a=ease.back(clamp((t-3.42-(80-c.z)*.09)/.32)),hop=side?Math.sin(clamp((t-3.42-(80-c.z)*.09)/.32)*3.14)*.22:0;const x=side?lerp(c.x,sd*(1.75+Math.abs(c.x)*.25),a):c.x;
   const shiver=Math.sin(t*46+ph)*.008*(t<3.4?1:.3),duck=ss(1.78,1.86,t)*(1-ss(2.0,2.25,t));
   p.root.position.set(x+shiver,Y0+hop,c.z);const seen=ss(3.35,3.6,t-(ph%.2));const hz=HZ(t),ty=Math.atan2(0-x,hz-c.z);let yaw=lerp(3.14159,ty>0||sd<0?ty:ty,seen*(t>3.4?1:0));if(seen>0){let d=ty-Math.PI*sd*-1*0-3.14159;d=Math.atan2(Math.sin(d),Math.cos(d));yaw=3.14159+d*seen}p.root.rotation.y=yaw;
   p.body.rotation.x=-.06*(1-seen)+.2*duck;p.body.position.y=-.03+Math.sin(t*3+ph)*.012-.07*duck;p.legs.forEach((l,i)=>{l.rotation.x=hop*(i?2:-2)+.06*(i?1:-1)*(1-seen)*0});
   const lit=ss(TAP,TAP+.1,t),cheer=ease.back(clamp((t-TAP-.1-(ph%.25))/.3))*lit;p.head.rotation.set(-.34*(1-seen)+.2*duck,Math.sin(ph)*.18*(1-seen),Math.sin(t*2+ph)*.04);
   const hug=1-cheer;p.arms.forEach((m,i)=>{const s=i?1:-1;const point=c.i%4===1&&i===1&&t<3.4?ss(1.35,1.6,t):0;m.rotation.set(-1.15*hug*(1-point)-2.75*point-2.7*cheer+Math.sin(t*11+ph)*.25*cheer,0,s*(-.62*hug*(1-point)+.28*cheer))});
   const bl=((t*1.3+ph)%2.3)<.09;p.face(lit>.5?{open:bl?.1:1,py:.3,mouth:'smile',brow:-.0,browY:1,refl:1,warm:1,iris:'#4a6a9a'}:t>3.4?{open:bl?.1:1.05,mouth:'o',mo:.6,brow:-.2,browY:1,iris:'#4a6a9a'}:t>1.78&&t<3.4?{open:t<1.9?.1:bl&&t>2.5&&t<2.6?.1:1.15,py:.75,mouth:(c.i%3===2)?'shiver':'o',mo:c.i%3===1?1:.8,brow:-.45,browY:1.2,refl:f>.5?1:0,iris:'#4a6a9a'}:{open:.95,py:.7,mouth:c.i%2?'shiver':'sad',brow:-.35,browY:.5,refl:1,iris:'#4a6a9a'})}
  // ---- hero
  const z=HZ(t),wk=1-ss(4.6,4.74,t),ph=(t-3.3)*10.5,bob=Math.abs(Math.sin(ph))*.045*wk;H.root.position.set(0,Y0+bob,z);H.root.rotation.y=3.14159;H.body.rotation.set(.1*wk-.05*(1-wk),Math.sin(ph)*.1*wk,Math.sin(ph)*.05*wk);H.body.position.y=Math.sin(t*3)*.008;H.legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+(i?3.14:0))*.62*wk);
  const up1=ease.back(clamp((t-4.82)/.2)),tp=ease.in(clamp((t-5.02)/.1)),dn=ease.io(clamp((t-5.3)/.45));
  H.head.rotation.set(lerp(.36,-.1,ss(4.72,4.95,t))-.06*dn,lerp(0,-.38,up1)*(1-dn)+.06*dn,Math.sin(ph)*.04*wk);
  // hammer: drag → raise → tap the lamp → rest on the shoulder. The grip and head are world points.
  const drag={g:V(.44,Y0+.66+bob,z+.18),h:V(.42+Math.sin(t*23)*.015,Y0+.17+Math.abs(Math.sin(t*31))*.02,z+1.48)},hi={g:V(.42,Y0+1.35,z-.28),h:V(.62,Y0+2.62,z+.12)},tap={g:V(.46,Y0+1.42,z-.3),h:V(.94,Y0+2.6,z-.22)},rest={g:V(.36,Y0+.98,z-.36),h:V(.62,Y0+1.93,z+.42)};
  const g=drag.g.clone().lerp(hi.g,up1).lerp(tap.g,tp).lerp(rest.g,dn),hd=drag.h.clone().lerp(hi.h,up1).lerp(tap.h,tp).lerp(rest.h,dn);const ax=hd.clone().sub(g).normalize();const X=V(1,0,0).addScaledVector(ax,-ax.x).normalize();if(tp>0||up1>.5){X.lerp(V(0,0,1).addScaledVector(ax,-ax.z).normalize(),tp*(1-dn)).normalize();X.addScaledVector(ax,-X.dot(ax)).normalize()}ham.quaternion.setFromRotationMatrix(M.makeBasis(X,ax,X.clone().cross(ax)));ham.position.copy(g);
  H.root.updateMatrixWorld(true);aim(H.arms[0],g);H.arms[1].scale.y=1;H.arms[1].rotation.set(Math.sin(ph)*.6*wk-.12*(1-wk),0,.1+.05*Math.sin(t*3));
  // scarf tail: chain of blocks in the wind
  let q=V(-.12,.68,-.24).applyMatrix4(H.tor.matrixWorld);let prev=q.clone();tail.forEach((b,i)=>{const k=i/6,a=t*7-k*4;const d=V(-.75+Math.sin(a)*.3*k,-.28+Math.cos(a*.9)*.45*k,.72+Math.sin(a*.6)*.2).normalize();const n=prev.clone().addScaledVector(d,.2);b.position.copy(prev).lerp(n,.5);const s=V(0,1,.3).cross(d).normalize();b.quaternion.setFromRotationMatrix(M.makeBasis(d.clone().cross(s).normalize(),d.clone().negate(),s));prev=n});
  const lit=ss(TAP,TAP+.06,t),bl=Math.abs(t-4.98)<.05||Math.abs(t-5.62)<.05;H.face({open:bl?.1:lerp(.5,lit?1:.82,ss(4.75,4.95,t)),px:t>4.85&&t<5.35?-.8:0,py:t>5.35?.35:.1,mouth:lit?'smile':'sad',refl:t>4.7?1:0,warm:lit,my:432,iris:'#2f8288'});brows.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*lerp(.42,-.12,lit);b.position.y=lerp(.345,.385,lit)});
  // lamp + sparks
  const lf=lit*(t<TAP+.22?(Math.sin(t*170)>-.2?1:.35):1);st.glass[0].color.set('#5c6d92').lerp(C('#ffd070').multiplyScalar(2.6),lf);st.lf=lf;
  spk.visible=(t>3.5&&t<4.5)||(t>TAP&&t<TAP+.6);for(let i=0;i<NS;i++){const d=sp[i];let p,v,life;if(t<4.8){const a=((t/d.l+d.o)%1);life=(1-a)*(i<46?1:0);const T=a*d.l;const z0=HZ(t-T)+1.6;p=V(.42,Y0+.06,z0).addScaledVector(d.v,T);p.y-=4.5*T*T;v=d.v.clone();v.y-=9*T}else{const T=t-TAP;life=clamp(1-T/(d.l+.15));v=V(Math.cos(d.a)*2.6,d.e*2.2+1,Math.sin(d.a)*2.6);p=V(LAMP.x-.1,Y0+2.6,LAMP.z).addScaledVector(v,T);p.y-=4.5*T*T;v.y-=9*T}
   const L=Math.max(.1,v.length());Q.setFromUnitVectors(V(0,0,1),v.normalize());M.compose(p,Q,V(.011*life,.011*life,L*.035*life+1e-4));spk.setMatrixAt(i,M)}spk.instanceMatrix.needsUpdate=true};
 hero.st=st;return hero}
export const pose=t=>({}),face=t=>({});
/* ---------- shots ---------- */
const COLD={a:'#1f2d58',b:'#6681ad',c:'#cfd9e8',sh:'#4a5c9a',skin:'#80598f',key:'#e6eeff',rim:'#ff9a55',fog:'#a9bbd6',hi:'#eef3ff',lo:'#6c80ad',win:.25};
const DIM={a:'#111b40',b:'#36518c',c:'#8397c2',sh:'#3a4688',skin:'#74488a',key:'#bfcdf2',rim:'#ff8a48',fog:'#6478aa',hi:'#a3b4dc',lo:'#3d5088',win:.55};
const WARM={a:'#141a40',b:'#3e4684',c:'#8a7fae',sh:'#4a4080',skin:'#84487c',key:'#c8c4ea',rim:'#ffc06a',fog:'#7a6c9c',hi:'#c0a8cc',lo:'#4a4680',win:1};
const mv=(a,b,k)=>V(...a).lerp(V(...b),k);const W=[.75,0,.6];
export const caps=[[.15,1.3,'The sun was dying.'],[2.5,3.45,'And only one man'],[3.55,4.35,'in the whole city'],[4.45,5.08,'still knew how'],[5.14,6.01,'to light a lamp.']];
export const shots=[
 {name:'b1',a:0,b:1.3,f(t,k){const e=.8*ease.io(clamp(k*1.1+.08))+.2*k,f=flick(t);return{pos:mv([5,11,7],[-9,-17,92],e),tgt:mv([-1,6,-21],[0,-8,-10],e),fov:lerp(58,50,e),roll:lerp(.22,-.05,e),pal:pal(COLD,COLD,0),dim:lerp(.6,1,f),ember:f*1.05,key:[-6,9,7],blur:.35,wind:W,snow:1,wide:1,snowCol:'#dfe8ff',speed:ss(.2,.4,k)*ss(.85,.6,k)*.5,pt:0,shaft:.1*f}}},
 {name:'b2',a:1.3,b:2.5,f(t,k){const e=ease.s(k),f=flick(t);return{pos:mv([1.5,Y0+.95,81.4],[.15,Y0+1.55,77.9],.6*e+.4*k),tgt:mv([.3,Y0+9.5,40],[0,Y0+12.5,40],e),fov:54,roll:lerp(-.09,.03,e),pal:pal(COLD,DIM,ss(1.78,2.0,t)),dim:lerp(.45,1,f),ember:f,key:[-5,8,4],blur:.5,wind:W,snow:1,snowCol:'#dfe8ff',pt:0,shaft:.35*f,focus:V(0,Y0+1,75),ext:7,hf:.25,glow:.07*f}}},
 {name:'b3',a:2.5,b:3.5,f(t,k){const e=ease.s(k),f=flick(t);return{pos:mv([.85,Y0+.95,68.3],[-.05,Y0+1.1,69.2],.5*e+.5*k),tgt:mv([.05,Y0+1.3,72.5],[.07,Y0+1.3,72.5],e),fov:47,roll:lerp(.08,-.02,e),pal:pal(DIM,DIM,0),dim:lerp(.5,1,f),ember:f,key:[-4,6,-6],blur:4,wind:W,snow:.9,snowCol:'#dfe8ff',ptPos:V(.6,Y0+4.4,69.2),ptCol:'#ff8238',pt:.95*f,ptR:3.4,focus:V(0,Y0+1,73),ext:5,hf:.2}}},
 {name:'b4',a:3.5,b:4.5,f(t,k){const z=HZ(t),e=ease.s(k);return{pos:mv([1.05,Y0+.34,z+3.5],[.7,Y0+.5,z+3.1],e),tgt:mv([.1,Y0+1.5,z-1],[.05,Y0+1.75,z-1],e),fov:60,roll:lerp(-.12,.02,e),pal:pal(COLD,DIM,.45),ember:flick(t)*1.2,key:[-5,8,3],blur:.7,wind:W,snow:.8,snowCol:'#dfe8ff',ptPos:V(.42,Y0+.12,z+1.62),ptCol:'#ff9a40',pt:.8+.4*Math.sin(t*70),ptR:.6,shaft:.12,focus:V(0,Y0+1,z),ext:5,hf:.25,shake:.0015}}},
 {name:'b5',a:4.5,b:6.01,f(t,k,h){const z=75.55,e=.15*k+.85*ease.io(clamp((t-5.2)/.7)),l=ss(TAP,TAP+.06,t)*(t<TAP+.22?(Math.sin(t*170)>-.2?1:.35):1);return{pos:mv([-.75,Y0+.8,71.2],[-.32,Y0+1.4,73.0],e),tgt:mv([.52,Y0+1.62,z],[.13,Y0+1.58,z],e),fov:46,roll:lerp(-.07,.02,e),pal:pal(DIM,WARM,ss(TAP,TAP+.5,t)),key:[-5,7,-5],blur:3,wind:W,snow:.8,snowCol:l>.5?'#ffd9a0':'#dfe8ff',ptPos:V(LAMP.x-.12,Y0+2.55,LAMP.z-.42),pt:1.55*l,ptCol:'#ffb04a',ptR:2.6,focus:V(0,Y0+1,75.5),ext:4.5,hf:.2,flash:t>=TAP&&t<TAP+.034?.45:t>=TAP&&t<TAP+.067?.18:0,shake:t>TAP?Math.exp(-(t-TAP)*9)*.006:0}}}];
