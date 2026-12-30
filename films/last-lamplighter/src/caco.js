// Main character of the Puerto Rico film: flat-brim cap, small black shades, black tee, long black pants, white sneakers, tattooed right arm with a gold watch.
import * as THREE from 'three';
import {V,sculpt} from './engine.js';
import {M,add,rb,person,shell,tex,cam} from './clean.js';
const rd=window.__rd,mm={},m=c=>mm[c]||(mm[c]=M(c)),bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,r),typeof c==='string'?m(c):c,x,y,z),cyl=(a,b,h,n=48)=>new THREE.CylinderGeometry(a,b,h,n),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const SK='#c98a5c',BK='#1d1e25',BK2='#0f1015',INK='#2a2d3f',gold=M('#f5b82e',{roughness:.28,emissive:'#7a4a00',emissiveIntensity:.35}),goldD=M('#d18f1a',{roughness:.35});
const fade=sculpt(p=>shell(p,{top:.56,yb:.17,z0:.02,y0:.5})+.018,[-.62,-.2,-.6],[.62,.95,.6],.018);
/* ink: small drawings on a 512 x 1024 face of the arm */
const D={
 star:(g,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.42:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath()},
 flag:g=>{g.lineWidth=9;g.save();g.beginPath();g.moveTo(-120,-72);g.quadraticCurveTo(-60,-96,0,-72);g.quadraticCurveTo(60,-48,120,-72);g.lineTo(120,72);g.quadraticCurveTo(60,96,0,72);g.quadraticCurveTo(-60,48,-120,72);g.closePath();g.stroke();g.clip();for(let i=0;i<3;i++)g.fillRect(-120,-100+i*64+8,240,30);g.globalCompositeOperation='source-over';g.fillStyle=SK;g.beginPath();g.moveTo(-120,-90);g.lineTo(6,0);g.lineTo(-120,90);g.fill();g.stroke();g.fillStyle=INK;g.translate(-78,0);D.star(g,32);g.fill();g.restore()},
 sun:g=>{g.lineWidth=10;g.beginPath();g.arc(0,0,62,0,7);g.stroke();for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.beginPath();g.moveTo(-15,-74);g.lineTo(0,-112);g.lineTo(15,-74);g.closePath();i%2?g.stroke():g.fill();g.restore()}for(const s of[-1,1]){g.beginPath();g.arc(s*24,-12,13,0,7);g.stroke()}g.beginPath();g.arc(0,16,22,.2,2.94);g.stroke()},
 flower:g=>{g.lineWidth=9;for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);g.beginPath();g.moveTo(0,-14);g.bezierCurveTo(-66,-52,-46,-118,0,-108);g.bezierCurveTo(46,-118,66,-52,0,-14);g.stroke();g.beginPath();g.moveTo(0,-26);g.lineTo(0,-74);g.stroke();g.restore()}g.beginPath();g.arc(0,0,17,0,7);g.fill()},
 palm:g=>{g.lineWidth=16;g.beginPath();g.moveTo(-6,120);g.quadraticCurveTo(22,40,4,-40);g.stroke();g.lineWidth=11;for(const[x,y]of[[-104,-34],[-84,-92],[-10,-122],[78,-100],[106,-38]]){g.beginPath();g.moveTo(4,-40);g.quadraticCurveTo(x*.55,y-22,x,y+20);g.stroke()}g.lineWidth=9;for(const y of[124,148]){g.beginPath();for(let x=-110;x<=110;x+=10)g.lineTo(x,y+9*Math.sin(x*.09));g.stroke()}},
 coqui:g=>{g.lineWidth=10;g.beginPath();g.ellipse(0,18,44,62,0,0,7);g.stroke();g.beginPath();g.ellipse(0,-56,46,32,0,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.arc(s*28,-84,14,0,7);g.fill();g.beginPath();g.moveTo(s*40,-8);g.lineTo(s*84,-30);g.lineTo(s*98,-66);g.moveTo(s*36,56);g.lineTo(s*92,34);g.lineTo(s*70,96);g.lineTo(s*104,108);g.stroke()}g.beginPath();for(let a=0;a<11;a+=.2)g.lineTo(Math.cos(a)*a*2.7,20+Math.sin(a)*a*2.7);g.lineWidth=7;g.stroke()},
 txt:(s,z)=>g=>{g.font=`700 ${z}px Georgia, "DejaVu Serif", serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0)},
 band:g=>{g.fillRect(-256,-34,512,9);g.fillRect(-256,25,512,9);for(let x=-256;x<256;x+=64){g.beginPath();g.moveTo(x,20);g.lineTo(x+32,-20);g.lineTo(x+64,20);g.fill()}}};
const armT=(list)=>tex(512,1024,(g,w,h)=>{g.fillStyle=SK;g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=INK;g.lineJoin=g.lineCap='round';for(const[f,x,y,k=1,r=0]of list){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);g.fillStyle=g.strokeStyle=INK;f(g);g.restore()}
 g.fillStyle=BK;g.fillRect(0,0,w,400);g.fillStyle='#34363f';g.fillRect(0,376,w,8);const q=g.createLinearGradient(0,400,0,450);q.addColorStop(0,'#00000040');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,400,w,50)});
D.star2=g=>{D.star(g,42);g.fill()};
const T=t=>M('#fff',{map:t}),top=m(BK),sk=m(SK);
const front=[[D.sun,256,528,1.0],[D.txt('787',150),256,706],[D.star2,70,650,.6],[D.star2,442,650,.6]],outer=[[D.flag,256,520,1.3],[D.palm,256,718,.72],[D.star2,90,740,.7],[D.star2,422,740,.7]],back=[[D.coqui,256,535,1.08],[D.star2,130,735],[D.star2,256,735],[D.star2,382,735]],inner=[[D.flower,256,535,1.05],[D.txt('PR',150),256,712]];
export function caco(){
 const p=person({skin:SK,c:BK,c2:BK,d:BK2,kind:'tee',pants:'#24262f',pd:'#0d0e13',boot:'#24262f',bootTop:'#24262f',sole:'#24262f',sleeve:BK,cuff:BK,hair:fade,hc:'#17110f',face:{eye:'blink',my:640}});
 // arms: short sleeves; faces are right, left, top, bottom, front, back. arms[0] is his right arm
 {const h=p.head.children.find(c=>c.geometry===fade),a=fade.attributes.position,c=[],A=new THREE.Color('#17110f'),B=new THREE.Color('#8a5f42');for(let i=0;i<a.count;i++){const k=Math.min(1,Math.max(0,(a.getY(i)-.17)/.2)),q=B.clone().lerp(A,k);c.push(q.r,q.g,q.b)}fade.setAttribute('color',new THREE.Float32BufferAttribute(c,3));h.material=M('#fff',{vertexColors:true,roughness:.85})}
 p.arms[0].children[0].material=[T(armT(inner)),T(armT(outer)),top,sk,T(armT(front)),T(armT(back))];const cl=T(armT([]));p.arms[1].children[0].material=[cl,cl,top,sk,cl,cl];
 for(const a of p.arms)bx(a,.525,.4,.53,top,0,.03,0,.035);
 // neck of the shirt, hem over the pants, pockets and seams
 {const c=add(p.tor,new THREE.TorusGeometry(.215,.034,12,48),m('#2c2e38'),0,1.03,.02);c.rotation.x=1.5708;c.scale.set(1,.95,1)}bx(p.tor,1.03,.16,.53,top,0,.03,0,.03);
 for(const[i,l]of p.legs.entries()){const s=i?1:-1;l.children[0].scale.y=.84;l.children[0].position.y=-.42;bx(l,.512,.07,.515,'#1a1b22',0,-.79,0,.02);const k=bx(l,.02,.2,.012,'#3a3d49',s*.14,-.13,.252,.004);k.rotation.z=s*.35;
  // white sneakers
  const f=grp(l,0,-1,0);bx(f,.502,.075,.74,'#f6f7fa',0,.04,.085,.03);bx(f,.5,.19,.68,M('#eceef3',{roughness:.45}),0,.135,.075,.07);bx(f,.506,.02,.745,'#d9dde6',0,.082,.085,.008);bx(f,.3,.05,.2,'#eef0f5',0,.225,.19,.02);for(let j=0;j<3;j++)bx(f,.24,.02,.03,'#c9ced9',0,.252,.13+j*.055,.008);bx(f,.3,.09,.02,'#eef0f5',0,.17,-.268,.008)}
 // gold watch on the tattooed arm
 {const w=grp(p.arms[0],0,-.66,0);for(const y of[-.036,0,.036])bx(w,.535,.03,.54,y?gold:goldD,0,y,0,.014);const d=grp(w,0,0,.275);const c=add(d,cyl(.118,.125,.05),gold);c.rotation.x=1.5708;const b=add(d,new THREE.TorusGeometry(.104,.017,12,48),gold,0,0,.027);const f=add(d,new THREE.CircleGeometry(.098,40),M('#fff',{map:tex(256,256,g=>{g.fillStyle='#fff8e2';g.fillRect(0,0,256,256);g.translate(128,128);g.fillStyle='#8a5a10';for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.fillRect(i%3?-5:-8,-112,i%3?10:16,i%3?22:32);g.restore()}g.strokeStyle='#1d1e25';g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(-44,-36);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(52,-58);g.stroke()})}),0,0,.028);f.castShadow=false;bx(d,.035,.035,.03,gold,.14,0,0,.01)}
 // small black shades
 {const g=grp(p.head,0,.352,.315),ln=M('#08090c',{roughness:.12});for(const s of[-1,1]){bx(g,.212,.118,.03,ln,s*.122,0,0,.014);bx(g,.02,.022,.34,'#08090c',s*.352,.028,-.165,.008);bx(g,.16,.02,.02,'#08090c',s*.275,.03,-.004,.008);const k=bx(g,.05,.012,.004,'#dfe8ff',s*.112-.035,.02,.0165,.002);k.rotation.z=.6;k.castShadow=false}bx(g,.06,.018,.02,'#08090c',0,.02,0,.007)}
 // flat-brim cap
 {const h=grp(p.head,0,.5,-.01);h.rotation.set(-.05,0,.03);const c1=M('#202129',{roughness:.7}),rr=(pt,a,b)=>0;
  const cr=sculpt(q=>{const x=q[0]/1.02,z=q[2]/.99,y=q[1],r=Math.pow(Math.pow(Math.abs(x),2.7)+Math.pow(Math.abs(z),2.7),1/2.7),R=.418-.32*Math.pow(Math.max(0,(y-.17)/.31),2.6);return Math.max((r-R)*.8,-y,y-.43)},[-.5,-.03,-.5],[.5,.5,.5],.016);add(h,cr,c1);
  for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6*0,P=[];for(let j=0;j<=16;j++){const y=.02+j/16*.405,R=(.418-.32*Math.pow(Math.max(0,(y-.17)/.31),2.6))+.002,x=Math.sin(a),z=Math.cos(a),k=Math.pow(Math.pow(Math.abs(x),2.7)+Math.pow(Math.abs(z),2.7),1/2.7);P.push(V(x/k*R*1.02,y,z/k*R*.99))}add(h,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),30,.006,6),m('#3b3d49'))}
  add(h,cyl(.045,.05,.03),m('#2c2e38'),0,.435,0);
  const sh=new THREE.Shape();sh.moveTo(-.4,0);sh.lineTo(-.4,.2);sh.bezierCurveTo(-.39,.43,-.25,.5,0,.5);sh.bezierCurveTo(.25,.5,.39,.43,.4,.2);sh.lineTo(.4,0);sh.closePath();const br=add(h,new THREE.ExtrudeGeometry(sh,{depth:.026,bevelEnabled:true,bevelSize:.012,bevelThickness:.008,bevelSegments:3,curveSegments:32}),c1,0,.05,.2);br.rotation.x=1.5708-.03;
  for(const k of[.93,.86]){const P=[];for(let i=0;i<=40;i++){const q=sh.getPointAt(.0);const u=i/40*Math.PI,x=-Math.cos(u),z=Math.sin(u);const e=Math.pow(Math.pow(Math.abs(x),2.8)+Math.pow(z,2.8),1/2.8);P.push(V(x/e*.4*k,.0605-.0,.2+z/e*.49*k))}const t=add(h,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),60,.004,6),m('#4a4d5b'));t.rotation.x=-.0;t.castShadow=false}
  // gold sticker on the brim, PR and a star sewn on the front
  const st=add(h,cyl(.075,.075,.006),gold,.17,.066,.5);
  const lg=add(h,new THREE.PlaneGeometry(.4,.267,24,16),M('#fff',{transparent:true,map:tex(768,512,g=>{g.font='256px Cap';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=40;g.strokeStyle='#d8322f';g.strokeText('PR',384,280);g.fillStyle='#ffffff';g.fillText('PR',384,280)})}),0,.2,0);{const q=lg.geometry.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i)+.2,R=.418-.32*Math.pow(Math.max(0,(y-.17)/.31),2.6)+.022,X=x/1.02;q.setZ(i,.99*Math.pow(Math.max(0,Math.pow(R,2.7)-Math.pow(Math.abs(X),2.7)),1/2.7))}lg.geometry.computeVertexNormals();lg.castShadow=false}}
 return p}
/* pictures: 0 the character, 1 all sides, 2 close-up of the face, 3 the arm */
const s=new THREE.Scene(),hemi=new THREE.HemisphereLight('#eef5ff','#d8c3a8',1.75),key=new THREE.DirectionalLight('#fff1d6',2.6);key.position.set(-7,11,14);key.castShadow=true;key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:40});key.shadow.bias=-.0004;key.shadow.normalBias=.02;s.add(hemi,key);const rim=new THREE.DirectionalLight('#bfe4ff',1.6);rim.position.set(6,6,-8);s.add(rim);
s.background=tex(16,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#14a6e8');q.addColorStop(.6,'#6fd3f5');q.addColorStop(1,'#d9f5fb');g.fillStyle=q;g.fillRect(0,0,w,h)});
const disc=add(s,cyl(1.22,1.27,.14,90),m('#d9a94e'),0,-.07,0);const H=caco();s.add(H.root);
const pose=k=>{H.root.rotation.set(0,0,0);H.head.rotation.set(0,0,0);H.legs.forEach(l=>l.rotation.set(0,0,0));H.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.05));if(k){H.legs[0].rotation.z=-.06;H.legs[1].rotation.z=.06;H.arms[0].rotation.set(-.12,.0,-.3);H.arms[1].rotation.set(.05,0,.14);H.head.rotation.set(.02,-.1,-.05);H.setFace({mouth:'smile',eye:'blink'})}else H.setFace({mouth:'smile',eye:'blink'})};
const shot=(p,t,f,vp)=>{cam.fov=f;cam.aspect=vp?vp[2]/vp[3]:1080/1920;cam.position.set(...p);cam.lookAt(...t);cam.updateProjectionMatrix();rd.render(s,cam)};
window.pic=i=>{const W=rd.domElement.width,h=rd.domElement.height;rd.setScissorTest(false);rd.setViewport(0,0,W/ (rd.getPixelRatio()),h/rd.getPixelRatio());rd.autoClear=true;
 if(i===0){pose(1);disc.visible=true;H.root.rotation.y=.16;shot([0,2.1,8.6],[0,1.6,0],31)}
 if(i===1){pose(0);disc.visible=false;rd.setScissorTest(true);[0,.8,1.5708,3.1416].forEach((a,j)=>{const v=[j%2*W/2,(j<2?1:0)*h/2,W/2,h/2];rd.setViewport(...v);rd.setScissor(...v);H.root.rotation.y=a;shot([0,1.75,7.4],[0,1.45,0],32,v)});rd.setScissorTest(false)}
 if(i===2){pose(1);disc.visible=false;shot([-.5,2.75,3.6],[-.0,2.5,0],34)}
 if(i===3){pose(1);disc.visible=false;H.root.rotation.y=.55;shot([-.9,1.7,3.6],[-.75,1.45,0],30)}};
window.ready=true;
