// Main character of the Puerto Rico film: flat-brim cap, small black shades, black tee, long black pants, white sneakers, tattooed right arm with a gold watch.
import * as THREE from 'three';
import {V,sculpt} from './engine.js';
import {sleeveMaps} from './tattoo.js';
import {M,add,rb,person,shell,tex,cam} from './clean.js';
const rd=window.__rd,mm={},m=c=>mm[c]||(mm[c]=M(c)),bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,r),typeof c==='string'?m(c):c,x,y,z),cyl=(a,b,h,n=48)=>new THREE.CylinderGeometry(a,b,h,n),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const SK='#c98a5c',BK='#1d1e25',BK2='#0f1015',gold=M('#f5b82e',{roughness:.28,emissive:'#7a4a00',emissiveIntensity:.35}),goldD=M('#d18f1a',{roughness:.35});
const fade=sculpt(p=>shell(p,{top:.56,yb:.17,z0:.02,y0:.5})+.018,[-.62,-.2,-.6],[.62,.95,.6],.018);
const armT=()=>tex(512,1024,(g,w,h)=>{g.fillStyle=SK;g.fillRect(0,0,w,h);
 g.fillStyle=BK;g.fillRect(0,0,w,400);g.fillStyle='#34363f';g.fillRect(0,376,w,8);const q=g.createLinearGradient(0,400,0,450);q.addColorStop(0,'#00000040');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,400,w,50)});
const T=t=>M('#fff',{map:t}),top=m(BK),sk=m(SK);
export function caco(){const TT=sleeveMaps(SK,BK);
 const p=person({skin:SK,c:BK,c2:BK,d:BK2,kind:'tee',pants:'#24262f',pd:'#0d0e13',boot:'#24262f',bootTop:'#24262f',sole:'#24262f',sleeve:BK,cuff:BK,hair:fade,hc:'#17110f',face:{eye:'blink',my:640}});
 // arms: short sleeves; faces are right, left, top, bottom, front, back. arms[0] is his right arm
 {const h=p.head.children.find(c=>c.geometry===fade),a=fade.attributes.position,c=[],A=new THREE.Color('#17110f'),B=new THREE.Color('#8a5f42');for(let i=0;i<a.count;i++){const k=Math.min(1,Math.max(0,(a.getY(i)-.17)/.2)),q=B.clone().lerp(A,k);c.push(q.r,q.g,q.b)}fade.setAttribute('color',new THREE.Float32BufferAttribute(c,3));h.material=M('#fff',{vertexColors:true,roughness:.85})}
 p.arms[0].children[0].material=[T(TT.inner),T(TT.outer),top,sk,T(TT.front),T(TT.back)];const cl=T(armT());p.arms[1].children[0].material=[cl,cl,top,sk,cl,cl];
 for(const a of p.arms)bx(a,.525,.4,.53,top,0,.03,0,.035);
 // neck of the shirt, hem over the pants, pockets and seams
 {const c=add(p.tor,new THREE.TorusGeometry(.215,.034,12,48),m('#2c2e38'),0,1.03,.02);c.rotation.x=1.5708;c.scale.set(1,.95,1)}bx(p.tor,1.03,.16,.53,top,0,.03,0,.03);
 for(const[i,l]of p.legs.entries()){const s=i?1:-1;l.children[0].scale.y=.84;l.children[0].position.y=-.42;bx(l,.512,.07,.515,'#1a1b22',0,-.79,0,.02);const k=bx(l,.02,.2,.012,'#3a3d49',s*.14,-.13,.252,.004);k.rotation.z=s*.35;
  // white sneakers
  const f=grp(l,0,-1,0);bx(f,.502,.075,.74,'#f6f7fa',0,.04,.085,.03);bx(f,.5,.19,.68,M('#eceef3',{roughness:.45}),0,.135,.075,.07);bx(f,.488,.03,.725,'#cfd4df',0,.08,.082,.012);bx(f,.3,.05,.2,'#eef0f5',0,.225,.19,.02);for(let j=0;j<3;j++)bx(f,.24,.02,.03,'#c9ced9',0,.252,.13+j*.055,.008);bx(f,.3,.09,.02,'#eef0f5',0,.17,-.268,.008)}
 // gold watch on the tattooed arm
 {const w=grp(p.arms[0],0,-.66,0);for(const y of[-.036,0,.036])bx(w,.535,.03,.54,y?gold:goldD,0,y,0,.014);const d=grp(w,0,0,.275);const c=add(d,cyl(.118,.125,.05),gold);c.rotation.x=1.5708;const b=add(d,new THREE.TorusGeometry(.104,.017,12,48),gold,0,0,.027);const f=add(d,new THREE.CircleGeometry(.098,40),M('#fff',{map:tex(256,256,g=>{g.fillStyle='#fff8e2';g.fillRect(0,0,256,256);g.translate(128,128);g.fillStyle='#8a5a10';for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.fillRect(i%3?-5:-8,-112,i%3?10:16,i%3?22:32);g.restore()}g.strokeStyle='#1d1e25';g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(-44,-36);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(52,-58);g.stroke()})}),0,0,.028);f.castShadow=false;bx(d,.035,.035,.03,gold,.14,0,0,.01)}
 // small black shades
 {const g=p.shades=grp(p.head,0,.352,.315),ln=M('#08090c',{roughness:.12});for(const s of[-1,1]){bx(g,.212,.118,.03,ln,s*.122,0,0,.014);bx(g,.02,.022,.34,'#08090c',s*.352,.028,-.165,.008);bx(g,.16,.02,.02,'#08090c',s*.275,.03,-.004,.008);const k=bx(g,.05,.012,.004,'#dfe8ff',s*.112-.035,.02,.0165,.002);k.rotation.z=.6;k.castShadow=false}bx(g,.06,.018,.02,'#08090c',0,.02,0,.007)}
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
