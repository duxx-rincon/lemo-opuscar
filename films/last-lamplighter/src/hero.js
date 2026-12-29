// The Lamplighter: sculpted head, drawn face, deforming coat, IK arms, lamp-hammer.
import * as THREE from 'three';
import {V,C,rng,clamp,lerp,ss,canvas,strokes,toon,mesh,sd,sculpt,Surf,tubeUpdate,bez,limb,capR,smooth} from './engine.js';
const FW=1024,FH=1195,FX=x=>(x+.6)/1.2*FW,FY=y=>(.65-y)/1.4*FH,FS=FW/1.2;
const SK='#dc9a6e';
const faceBase=(()=>{const t=canvas(FW,FH,(g,w,h)=>{g.fillStyle=SK;g.fillRect(0,0,w,h);strokes(g,w,h,420,['#e8ad80','#cf8660','#e39f74','#d98f6a'],{len:90,wid:26,ang:1.1,spread:.6,alpha:.16,seed:3});
  const blob=(x,y,r,c,a)=>{const q=g.createRadialGradient(FX(x),FY(y),0,FX(x),FY(y),r*FS);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,0,w,h);g.globalAlpha=1};
  blob(.27,-.12,.17,'#c4473c',.6);blob(-.27,-.12,.17,'#c4473c',.6);blob(0,-.12,.13,'#c8443a',.7);blob(.165,.03,.16,'#7d3b52',.55);blob(-.165,.03,.16,'#7d3b52',.55);blob(0,-.45,.3,'#8f6a70',.45);
  g.strokeStyle='#7a3340';g.lineCap='round';const ln=(p,wd,a=.7)=>{g.globalAlpha=a;g.lineWidth=wd;g.beginPath();g.moveTo(FX(p[0]),FY(p[1]));g.quadraticCurveTo(FX(p[2]),FY(p[3]),FX(p[4]),FY(p[5]));g.stroke();g.globalAlpha=1};
  for(const s of[-1,1]){ln([s*.12,-.12,s*.2,-.18,s*.24,-.32],7,.6);ln([s*.09,-.10,s*.16,-.125,s*.25,-.08],5,.55);ln([s*.12,-.125,s*.18,-.15,s*.25,-.11],3,.4);ln([s*.29,.0,s*.33,.02,s*.36,.05],4,.6);ln([s*.29,-.02,s*.34,-.02,s*.37,.0],4,.5);ln([s*.29,-.04,s*.33,-.06,s*.36,-.06],3,.4);ln([s*.27,-.2,s*.3,-.27,s*.28,-.36],4,.35)}
  ln([-.2,.25,0,.28,.2,.25],5,.5);ln([-.17,.3,0,.33,.17,.3],4,.4);ln([-.03,.2,-.025,.16,-.03,.12],5,.6);ln([.03,.2,.025,.16,.03,.12],5,.6)});return t.userData.c})();
const faceTex=canvas(FW,FH,()=>{});
export function drawFace(f){const g=faceTex.userData.g;g.globalAlpha=1;g.drawImage(faceBase,0,0);g.lineCap='round';g.lineJoin='round';const ink='#2a1022';
  for(const s of[-1,1]){const cx=FX(s*.165),cy=FY(.012),w=.112*FS,o=f.open*(f.blink??1),up=.078*FS*o,dn=.05*FS*Math.min(1,o*1.15)*(f.squint?1-f.squint*.55:1);
    const path=()=>{g.beginPath();g.moveTo(cx-s*w*.95,cy+6);g.bezierCurveTo(cx-s*w*.5,cy-up*1.35,cx+s*w*.5,cy-up*1.25,cx+s*w,cy-4);g.bezierCurveTo(cx+s*w*.5,cy+dn*1.2,cx-s*w*.5,cy+dn*1.3,cx-s*w*.95,cy+6);g.closePath()};
    g.save();path();g.fillStyle='#f6ead4';g.fill();g.clip();
    const ix=cx+f.px*w*.5,iy=cy-f.py*22-4,R=.056*FS*(f.iris||1);const q=g.createRadialGradient(ix,iy+R*.3,R*.1,ix,iy,R);q.addColorStop(0,'#7fd0c4');q.addColorStop(.6,'#2f8288');q.addColorStop(1,'#123c4c');
    g.fillStyle=q;g.beginPath();g.arc(ix,iy,R,0,7);g.fill();g.strokeStyle='#0e2430';g.lineWidth=5;g.stroke();
    g.strokeStyle='#b9efe0';g.globalAlpha=.35;g.lineWidth=2;for(let i=0;i<18;i++){const a=i/18*6.283;g.beginPath();g.moveTo(ix+Math.cos(a)*R*.45,iy+Math.sin(a)*R*.45);g.lineTo(ix+Math.cos(a)*R*.85,iy+Math.sin(a)*R*.85);g.stroke()}g.globalAlpha=1;
    g.fillStyle='#150912';g.beginPath();g.arc(ix,iy,R*.45*(f.pupil||1),0,7);g.fill();
    // the sun, reflected with its cracks
    if(f.refl){const rx=ix-R*.18,ry=iy-R*.22,r=R*.5;g.globalAlpha=f.refl;const e=g.createRadialGradient(rx,ry,0,rx,ry,r);e.addColorStop(0,f.gold?'#fffbe0':'#ffd27a');e.addColorStop(.6,f.gold?'#ffd25a':'#f07a2c');e.addColorStop(1,f.gold?'#ff9d2e':'#8a2518');g.fillStyle=e;g.beginPath();g.arc(rx,ry,r,0,7);g.fill();
      if(!f.gold){g.strokeStyle='#3a0d14';g.lineWidth=3;for(const a of[.4,1.7,2.9,4.1,5.4]){g.beginPath();g.moveTo(rx,ry);g.lineTo(rx+Math.cos(a)*r*.5,ry+Math.sin(a)*r*.6);g.lineTo(rx+Math.cos(a+.35)*r,ry+Math.sin(a+.35)*r);g.stroke()}}g.globalAlpha=1}
    g.fillStyle='#fff';g.beginPath();g.ellipse(ix+R*.42,iy-R*.45,R*.17,R*.13,.5,0,7);g.fill();
    g.globalAlpha=.4;g.fillStyle='#5a2f55';g.fillRect(cx-w*1.2,cy-up*1.4,w*2.4,up*.55);g.globalAlpha=1;g.restore();
    g.strokeStyle=ink;g.lineWidth=15;g.beginPath();g.moveTo(cx-s*w*.95,cy+6);g.bezierCurveTo(cx-s*w*.5,cy-up*1.35,cx+s*w*.5,cy-up*1.25,cx+s*w*1.05,cy-4);g.stroke();
    g.lineWidth=5;g.globalAlpha=.8;g.beginPath();g.moveTo(cx+s*w,cy-4);g.bezierCurveTo(cx+s*w*.5,cy+dn*1.2,cx-s*w*.5,cy+dn*1.3,cx-s*w*.95,cy+6);g.stroke();
    g.globalAlpha=.55;g.lineWidth=5;g.strokeStyle='#7a3340';g.beginPath();g.moveTo(cx-s*w*.8,cy+dn+22);g.quadraticCurveTo(cx,cy+dn+44,cx+s*w*.8,cy+dn+16);g.stroke();g.globalAlpha=1}
  const mx=FX(0),my=FY(-.335),W=(f.mw||.15)*FS,H=(f.mh??.05)*FS,sm=(f.smile||0)*FS*.06;
  const mp=()=>{g.beginPath();g.moveTo(mx-W,my-sm);g.bezierCurveTo(mx-W*.5,my-H*.8+sm*.6,mx+W*.5,my-H*.8+sm*.6,mx+W,my-sm);g.bezierCurveTo(mx+W*.8,my+H*1.3+sm,mx-W*.8,my+H*1.3+sm,mx-W,my-sm);g.closePath()};
  g.save();mp();g.fillStyle='#3d0d1c';g.fill();g.clip();if(f.teeth){g.fillStyle='#f3e6cb';g.fillRect(mx-W,my-H*1.2,W*2,H*(f.teeth>1?4:1.35)+sm*.8);g.strokeStyle='#8f6a62';g.lineWidth=3;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(mx+i*W/4.5,my-H*2);g.lineTo(mx+i*W/4.6,my+H*2);g.stroke()}if(f.teeth>1){g.lineWidth=6;g.strokeStyle='#4a1626';g.beginPath();g.moveTo(mx-W,my-sm*.3);g.lineTo(mx+W,my-sm*.3);g.stroke()}}else{g.fillStyle='#b4433f';g.beginPath();g.ellipse(mx,my+H*1.1+sm,W*.5,H*.5,0,0,7);g.fill()}g.restore();
  mp();g.strokeStyle=ink;g.lineWidth=8;g.stroke();
  if(f.strain){g.globalAlpha=f.strain*.8;g.strokeStyle='#8c2f3a';g.lineWidth=6;for(const s of[-1,1]){for(let i=0;i<3;i++){g.beginPath();g.moveTo(FX(s*(.045+i*.012)),FY(.11-i*.035));g.lineTo(FX(s*(.02+i*.01)),FY(.075-i*.035));g.stroke()}g.beginPath();g.moveTo(FX(s*.19),FY(-.27));g.quadraticCurveTo(FX(s*.25),FY(-.33),FX(s*.2),FY(-.41));g.stroke()}g.globalAlpha=1}
  faceTex.needsUpdate=true}
/* sculpts */
const {sph,ell,cap,box,u,sub}=sd;
function headGeo(){const f=p0=>{const p=[Math.abs(p0[0]),p0[1],p0[2]];let d=ell(p,[0,.15,-.05],[.4,.42,.43]);d=u(d,box(p,[0,-.2,.08],[.29,.24,.27],.13),.12);d=u(d,ell(p,[0,-.42,.27],[.17,.12,.13]),.09);d=u(d,sph(p,[.25,-.27,.05],.12),.08);d=u(d,sph(p,[.25,-.075,.27],.115),.08);
   d=u(d,cap(p,[0,.13,.37],[.24,.12,.31],.075),.06);d=sub(d,sph(p,[.165,.012,.5],.09),.06);d=u(d,sph(p,[.165,.012,.315],.125),.02);
   d=u(d,cap(p,[0,.1,.41],[0,-.1,.57],.045,.08),.05);d=u(d,sph(p,[0,-.11,.6],.1),.03);d=u(d,sph(p,[.075,-.135,.53],.055),.03);
   d=u(d,ell(p,[.43,-.03,-.02],[.055,.14,.1]),.03);d=sub(d,ell(p,[.48,-.02,.0],[.03,.08,.05]),.02);d=u(d,cap(p,[0,-.3,-.08],[0,-.72,-.16],.2,.17),.08);return d};
  const g=sculpt(f,[-.62,-.95,-.6],[.62,.7,.82],.02),P=g.attributes.position,uv=[];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),b=ss(.12,-.05,z);uv.push(clamp((x+.6)/1.2,.02,.98),lerp(clamp((y+.75)/1.4,.02,.98),.93,b))}g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g}
const hairC=(p)=>C('#d9d3cf').lerp(C('#8b7f8e'),clamp(.5+.5*Math.sin(p[0]*38+p[1]*22+p[2]*30))*.75);
const rid=(p,a=.012,k=46)=>a*Math.sin(p[0]*k+p[1]*k*.6)*Math.sin(p[2]*k*.7+p[1]*k*.4);
function hairGeo(){return sculpt(p0=>{const p=[Math.abs(p0[0]),p0[1],p0[2]];let d=ell(p,[0,.08,-.2],[.44,.32,.37]);d=u(d,cap(p,[.41,.12,.02],[.38,-.16,.11],.075,.085),.06);d=u(d,cap(p,[.38,-.16,.11],[.31,-.33,.2],.09,.045),.05);d=u(d,cap(p,[.42,-.05,-.2],[.56,-.2,-.24],.12,.02),.07);d=u(d,cap(p,[.3,-.12,-.42],[.38,-.32,-.55],.14,.02),.08);d=u(d,cap(p,[.05,-.14,-.5],[.02,-.36,-.62],.13,.02),.08);return d+rid(p0,.018)},[-.7,-.5,-.75],[.7,.45,.4],.026,hairC)}
function mouGeo(){return sculpt(p0=>{const p=[Math.abs(p0[0]),p0[1],p0[2]];let d=cap(p,[.03,-.205,.56],[.17,-.265,.5],.065,.07);d=u(d,cap(p,[.17,-.265,.5],[.32,-.25,.37],.068,.04),.03);d=u(d,cap(p,[.32,-.25,.37],[.4,-.16,.32],.04,.008),.03);return d+rid(p0,.009,60)},[-.5,-.42,.2],[.5,-.05,.72],.016,hairC)}
function browGeo(){return sculpt(p=>{let d=cap(p,[-.1,-.012,.02],[.02,.02,.04],.042,.05);d=u(d,cap(p,[.02,.02,.04],[.15,-.02,-.05],.05,.012),.02);return d+rid(p,.009,80)},[-.2,-.12,-.15],[.24,.12,.15],.012,hairC)}
function handGeo(side){return sculpt(p0=>{const p=[p0[0]*side,p0[1],p0[2]];let d=box(p,[0,0,-.062],[.03,.066,.05],.026);d=u(d,cap(p,[0,-.01,-.1],[0,-.03,-.19],.036,.04),.03);
   for(let i=0;i<4;i++){const y=.052-i*.034,r=.0195-(i===3?.003:0),R=.047;let q=[.032,y,-.045];for(const a of[.35,1.25,2.2,3.0]){const n=[Math.cos(a-.5)*R,y-.004,Math.sin(a-.5)*R];d=Math.min(d,cap(p,q,n,r,r*.93));q=n}}
   d=u(d,cap(p,[-.024,.03,-.05],[-.046,.062,.0],.024,.021),.012);d=u(d,cap(p,[-.046,.062,.0],[-.012,.072,.047],.021,.018),.008);return d},[-.1,-.11,-.25],[.1,.12,.1],.0065)}
function bootGeo(){return sculpt(p=>{let d=cap(p,[0,.42,-.02],[0,.12,-.02],.085,.075);d=u(d,ell(p,[0,.075,.1],[.085,.08,.17]),.05);d=u(d,sph(p,[0,.08,.2],.075),.03);d=Math.max(d,-(p[1]-.02));d=Math.min(d,box(p,[0,.022,.08],[.09,.024,.2],.02));d=Math.min(d,box(p,[0,.4,-.02],[.1,.035,.1],.03));return d},[-.15,-.03,-.2],[.15,.5,.34],.0125,p=>C(p[1]<.045?'#2a1a22':p[1]>.36?'#8a5a3a':'#54333a'))}
function hatGeo(){const c=new THREE.CatmullRomCurve3([[0,.05],[.42,.03],[.64,-.03],[.73,.02],[.66,.075],[.46,.09],[.42,.14],[.4,.3],[.385,.6],[.43,.93],[.42,1.0],[.3,1.0],[0,.965]].map(a=>V(...a,0)),false,'catmullrom',.25);
  let g=smooth(new THREE.LatheGeometry(c.getPoints(70).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),56));const P=g.attributes.position,K=[];for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const h=clamp((y-.1)/.9),r=Math.hypot(x,z),a=Math.atan2(z,x);
    const k=C(y>.115&&y<.29&&r>.3?'#b3322f':'#3c2b4e');if(y>.09&&y<.115||y>.29&&y<.31)k.set('#c89443');K.push(k.r,k.g,k.b);const q=1+.05*h*Math.sin(3*a+y*7)-.05*Math.exp(-Math.pow((y-.55)/.09,2))*(1+Math.sin(a*2));
    if(r>.45)y+=.09*Math.pow((r-.4)/.3,2)*Math.cos(a*2)+.02*Math.sin(5*a);x=x*q+h*h*.2;z=z*q-h*h*.1;P.setXYZ(i,x,y,z)}g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.computeVertexNormals();return g}
const coatTex=canvas(1024,1024,(g,w,h)=>{g.fillStyle='#35507c';g.fillRect(0,0,w,h);strokes(g,w,h,500,['#41619a','#2a3f6b','#3d5a86','#4d6c9c','#2f3d72'],{len:150,wid:26,ang:1.57,spread:.16,alpha:.3,seed:8});
  const r=rng(4);for(let i=0;i<26;i++){const x=r()*w,y=h*(.36+r()*.15);g.globalAlpha=.55;g.strokeStyle='#1d2850';g.lineWidth=5+r()*9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(r()-.5)*50,y+200,x+(r()-.5)*90,y+300+r()*340);g.stroke();g.strokeStyle='#6d8fbd';g.globalAlpha=.4;g.lineWidth=4;g.stroke()}
  g.globalAlpha=1;g.strokeStyle='#17193c';g.lineWidth=10;g.beginPath();g.moveTo(w*.25,0);g.lineTo(w*.26,h);g.stroke(); // front opening at u=.25
  g.setLineDash([16,12]);g.strokeStyle='#c9a468';g.lineWidth=4;for(const x of[.232,.278]){g.beginPath();g.moveTo(w*x,0);g.lineTo(w*x,h);g.stroke()}
  for(const[x,y,c]of[[.12,.74,'#7a4a58'],[.62,.8,'#5b6a4a'],[.42,.62,'#7a4a58']]){g.fillStyle=c;g.fillRect(w*x,h*y,70,95);g.strokeRect(w*x,h*y,70,95)}g.setLineDash([]);
  strokes(g,w,h*1,0,[]);const q=g.createLinearGradient(0,h*.84,0,h);q.addColorStop(0,'#4a3a4600');q.addColorStop(1,'#3b2a38');g.fillStyle=q;g.fillRect(0,h*.84,w,h*.16);
  g.fillStyle='#dfe8f4';for(let i=0;i<120;i++){g.globalAlpha=.5*r();g.beginPath();g.arc(r()*w,h*(.02+r()*.12),2+r()*7,0,7);g.fill()}g.globalAlpha=1});
const cyl=(R,L)=>(u,v)=>[Math.cos(u*6.283)*R,v*L,Math.sin(u*6.283)*R];
export function makeHero(){const root=new THREE.Group(),head=new THREE.Group();const skin=toon({map:faceTex,skin:1,bs:2.2,ba:.16,bn:.16}),skinP=toon({color:SK,skin:1,bs:9,ba:.35,bn:.2}),hair=toon({vc:1,bs:3,ba:.4,bn:.35}),hatM=toon({vc:1,bs:1.6,ba:.6,bn:.3}),coat=toon({map:coatTex,rest:1,bs:1.5,ba:.35,bn:.28}),cloth=toon({color:'#2f4670',rest:1,bs:3,ba:.6,bn:.3}),
   red=toon({color:'#c5302c',rest:1,bs:4,ba:.6,bn:.3}),pant=toon({color:'#4a3a44',rest:1,bs:4,ba:.6,bn:.3}),brass=toon({color:'#d29a3e',bs:6,ba:.7,bn:.4,rim:1.6}),bootM=toon({vc:1,bs:5,ba:.6,bn:.3});
  head.add(mesh(headGeo(),skin,5),mesh(hairGeo(),hair,4),mesh(mouGeo(),hair,3));const bg=browGeo(),brows=[-1,1].map(s=>{const m=mesh(bg,hair,2.5),h=new THREE.Group();h.add(m);h.scale.x=s;m.children[0].material=m.children[0].material.clone();if(s<0){m.material=hair.clone();m.material.onBeforeCompile=hair.onBeforeCompile;m.material.customProgramCacheKey=hair.customProgramCacheKey}head.add(h);return h});
  const hat=new THREE.Group();hat.add(mesh(hatGeo(),hatM,5));const badge=mesh(sculpt(p=>Math.min(box(p,[0,0,0],[.075,.095,.03],.03),cap(p,[-.03,.12,0],[.03,.12,0],.018)),[-.12,-.14,-.06],[.12,.18,.06],.012),brass,2);badge.position.set(0,.215,.41);hat.add(badge);hat.position.set(0,.27,-.03);hat.rotation.set(-.1,0,.07);head.add(hat);head.scale.setScalar(.37);root.add(head);
  const add=(S,m,px)=>{const q=mesh(S.g,m,px);root.add(q);return S};
  const body=add(new Surf(72,60,cyl(.25,1.4)),coat,5),collar=add(new Surf(40,12,cyl(.2,.2)),cloth,4),belt=add(new Surf(48,8,cyl(.22,.1)),toon({color:'#5d3427',rest:1,bs:5,ba:.7}),3);
  const arms=[-1,1].map(()=>add(new Surf(24,36,cyl(.09,.8)),cloth,4)),cuffs=[-1,1].map(()=>add(new Surf(24,10,cyl(.1,.12)),toon({color:'#7a4a58',rest:1,bs:5,ba:.6}),3)),legs=[-1,1].map(()=>add(new Surf(20,24,cyl(.1,.9)),pant,4));
  const wrap=add(new Surf(56,16,(u,v)=>[u*1.4,v*.4,0]),red,4),tails=[0,1].map(()=>add(new Surf(16,60,(u,v)=>[u*.3,v*1.8,0]),red,4));
  const boots=[-1,1].map(()=>{const b=mesh(bootGeo(),bootM,4);root.add(b);return b}),hands=[-1,1].map(s=>{const h=mesh(handGeo(s),skinP,3.2);h.scale.setScalar(1.35);root.add(h);return h});
  const btn=[];const bgeo=smooth(new THREE.SphereGeometry(.02,10,8));for(let i=0;i<8;i++){const b=mesh(bgeo,brass,2);root.add(b);btn.push(b)}
  const cst=canvas(128,128,g=>{const q=g.createRadialGradient(64,64,8,64,64,62);q.addColorStop(0,'#1c0c28');q.addColorStop(.55,'#1c0c28cc');q.addColorStop(1,'#1c0c2800');g.fillStyle=q;g.fillRect(0,0,128,128)});const contact=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:cst,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;root.add(m);return m});
  // lamp-hammer
  const ham=new THREE.Group();const woodT=canvas(128,1024,(g,w,h)=>{g.fillStyle='#8a5a38';g.fillRect(0,0,w,h);strokes(g,w,h,160,['#a87347','#5f3a28','#b98554','#6d4430'],{len:260,wid:9,ang:1.57,spread:.05,alpha:.5,seed:2})});
  const pole=new THREE.CylinderGeometry(.03,.034,1.62,14,20);{const P=pole.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);P.setX(i,P.getX(i)*(1+.1*Math.sin(y*17))+.008*Math.sin(y*5));}}pole.computeVertexNormals();const pm=mesh(pole,toon({map:woodT,bs:4,ba:.4}),0);pm.add(mesh(smooth(pole),new THREE.MeshBasicMaterial({visible:false}),4).children[0]);pm.position.y=.56;ham.add(pm);
  const iron=p=>C('#6c7288').lerp(C('#3c3a55'),clamp(.5+.5*Math.sin(p[2]*20+p[1]*30))*.5);
  ham.add(Object.assign(mesh(sculpt(p=>{let d=box(p,[0,1.32,0],[.085,.085,.2],.02);d=Math.min(d,box(p,[0,1.32,.2],[.115,.115,.055],.025),box(p,[0,1.32,-.2],[.115,.115,.055],.025));for(const z of[.255,-.255])d=sub(d,sph(p,[.05,1.42,z],.035),.01);return d},[-.14,1.18,-.28],[.14,1.46,.28],.011,iron),toon({vc:1,bs:5,ba:.8,bn:.5,rim:1.8}),4.5)));
  ham.add(mesh(sculpt(p=>{let d=Math.min(box(p,[0,1.2,0],[.05,.03,.05],.015),box(p,[0,1.43,0],[.05,.025,.05],.015),cap(p,[0,1.42,0],[0,1.56,0],.02));let q=[0,1.56,0];for(let i=1;i<=8;i++){const a=i/8*4.2,n=[0,1.56+Math.sin(a)*.06,.06-Math.cos(a)*.06];d=Math.min(d,cap(p,q,n,.017,.013));q=n}return Math.min(d,box(p,[0,-.23,0],[.045,.035,.045],.02))},[-.08,-.3,-.08],[.08,1.68,.18],.013),brass,3));root.add(ham);
  const st={root,head,ham};
  st.pose=(P,t,wind,face)=>{ // local: +z forward, +y up, -x = right hand side
    const br=Math.sin(t*4.2)*.008,hip=V(P.hip[0],P.hip[1],P.hip[2]),qS=new THREE.Quaternion().setFromEuler(new THREE.Euler(P.lean,P.twist,P.side||0,'YXZ')),up=V(0,1,0).applyQuaternion(qS),qH=new THREE.Quaternion().setFromEuler(new THREE.Euler(P.lean*.3,P.twist*.3,(P.side||0)*.3,'YXZ'));
    const curv=V(0,0,-P.lean*.1).applyQuaternion(qH),neck=hip.clone().addScaledVector(up,.6+br),mid=hip.clone().addScaledVector(V(0,1,0).applyQuaternion(qH),.3).add(curv);
    const spine=v=>bez(neck,mid,hip)(v),sx=v=>V(1,0,0).applyQuaternion(qS.clone().slerp(qH,clamp(v*2)));
    const prof=[[0,.02,.02],[.03,.115,.11],[.06,.15,.12],[.11,.225,.145],[.2,.25,.175],[.32,.215,.17],[.42,.2,.16],[.5,.245,.2],[.7,.3,.26],[1,.385,.34]];const pr=v=>{let i=0;while(i<prof.length-2&&v>prof[i+1][0])i++;const a=prof[i],b=prof[i+1],k=ss(a[0],b[0],v);return[lerp(a[1],b[1],k),lerp(a[2],b[2],k)]};
    const HL=.56,cc=v=>{if(v<.46)return spine(v/.46);const k=(v-.46)/.54,w=k*k;return hip.clone().add(V(wind.x*w*.42+Math.sin(t*7-k*4)*.03*k,-k*HL+Math.abs(wind.z)*w*.1,wind.z*w*.42-(P.vel||0)*w*.25))};
    tubeUpdate(body,cc,(v,a)=>{let[x,z]=pr(v);const k=clamp((v-.42)/.58),f=1+k*(.13*Math.sin(a*7+Math.sin(a*2)*1.3+t*3*k)+.07*Math.sin(a*11-t*9+v*9)*wind.length())+.018*Math.sin(v*70+a*3)*(1-k)*ss(.12,.3,v);const c=v>.985?.93:1;return[x*f*c,z*f*c]},sx);
    const ringAt=(v,m)=>{const c=cc(v),x=sx(v/.46),T=cc(v+.01).sub(cc(v-.01>0?v-.01:0)).normalize();x.addScaledVector(T,-x.dot(T)).normalize();return{c,x,z:T.clone().cross(x),T}};
    // u=.25 is +z? pick side by test
    {const r=ringAt(.43),[rx,rz]=pr(.43);const c=r.c,T=r.T;tubeUpdate(belt,v=>c.clone().addScaledVector(T,(v-.5)*.075),(v,a)=>{const k=1.06+.05*Math.sin(v*3.14);return[rx*k,rz*k]},r.x)}
    {const T=up.clone();tubeUpdate(collar,v=>neck.clone().addScaledVector(T,lerp(-.07,.1,v)),(v,a)=>{const k=lerp(.155,.195,v)*(1+.12*Math.sin(a*2+1)*v);return[k*1.1,k]},sx(0))}
    btn.forEach((b,i)=>{const v=.15+(i>>1)*.075,r=ringAt(v),[rx,rz]=pr(v),s=i%2?1:-1,fz=V(0,0,1).applyQuaternion(qS),dir=r.z.dot(fz)>0?1:-1;b.position.copy(r.c).addScaledVector(r.x,s*.06).addScaledVector(r.z,dir*rz*.99)});
    // head
    const qN=qS.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(P.head[0],P.head[1],P.head[2]||0,'YXZ')));head.quaternion.copy(qN);head.position.copy(neck).add(V(0,.3,.05).applyQuaternion(qS));
    // hammer: lower grip point + pitch in the sagittal plane
    const H=P.ham;ham.position.set(...H.p);ham.quaternion.setFromEuler(new THREE.Euler(H.ang,H.yaw||0,H.roll||0,'YXZ'));ham.updateMatrix();
    const sh=s=>neck.clone().add(V(s*.215,-.13,0).applyQuaternion(qS));const grips=[P.slide,.0];
    [-1,1].forEach((s,i)=>{const g=V(0,grips[i],0).applyMatrix4(ham.matrix),S=sh(s),L=.36;const hq=ham.quaternion;
      const ax=V(0,1,0).applyQuaternion(hq);let ap=S.clone().sub(g);ap.addScaledVector(ax,-ap.dot(ax)).normalize();const X=ax.clone().cross(ap.clone().negate());const zz=ap.clone().negate();// hand local -z → toward the shoulder
      hands[i].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,ax,zz));hands[i].position.copy(g);
      const w=g.clone().addScaledVector(ap,.2),d=w.clone().sub(S);let l=d.length();const LL=Math.max(L,l/1.98);const m=S.clone().lerp(w,.5),h=Math.sqrt(Math.max(.0004,LL*LL-l*l/4));let pv=V(s*.8,-.75,-.25).applyQuaternion(qS);pv.addScaledVector(d,-pv.dot(d)/(l*l)).normalize();const e=m.addScaledVector(pv,h);
      tubeUpdate(arms[i],limb(S,e,w),(v,a)=>{const r=lerp(.105,.066,v)*(1+.05*Math.sin(v*46+a)+.1*Math.exp(-Math.pow((v-.5)*9,2)))*(v<.01?.15:v<.08?Math.sqrt(v/.08)*.6+.4:1);return[r,r]},V(.3,.2,1));
      const fd=w.clone().sub(e).normalize();tubeUpdate(cuffs[i],v=>w.clone().addScaledVector(fd,lerp(-.1,.045,v)),(v,a)=>{const r=lerp(.074,.098,v)*(v<.05||v>.95?.12:1);return[r,r]},V(.3,.2,1))});
    [-1,1].forEach((s,i)=>{const f=i?P.fL:P.fR,A=V(f[0],f[1]+.36,f[2]-.02),S=hip.clone().add(V(s*.11,-.03,0).applyQuaternion(qH));const kn=S.clone().lerp(A,.5).add(V(s*.04,0,.13));tubeUpdate(legs[i],limb(S,kn,A),(v,a)=>{const r=lerp(.115,.08,v)*(1+.05*Math.sin(v*40+a*2));return[r,r]},V(1,0,0));boots[i].position.set(...f);boots[i].rotation.set(f[4]||0,s*.25+(f[3]||0),0)});
    contact.forEach((c,i)=>{const f=i?P.fL:P.fR;c.position.set(f[0],.012,f[2]+.06);c.scale.set(.2,.32,1).multiplyScalar(1+f[1]*2);c.material.opacity=.6*(1-Math.min(.8,f[1]*3))});
    // scarf
    const T=up;wrap.update((uu,v,o)=>{const a=uu*6.283,b=v*6.283,R=.145+.02*Math.sin(a*3),r=.058*(1+.12*Math.sin(b*3+a*4));o.copy(neck).addScaledVector(V(Math.cos(a)*(R+Math.cos(b)*r)*1.08,.045+Math.sin(b)*r*1.15+.02*Math.sin(a+1),Math.sin(a)*(R+Math.cos(b)*r)).applyQuaternion(qS),1)});
    tails.forEach((S,i)=>{const L=i?1.05:1.5,o=neck.clone().add(V(.09-.13*i,.02,-.15).applyQuaternion(qS)),W=wind.clone();const st=W.length();const pts=[o];let p=o.clone();for(let j=1;j<=30;j++){const k=j/30,ph=t*10-k*7+i*1.9;const d=V(W.x+Math.sin(ph)*.35*k*st+Math.cos(ph*.7)*.2*k,-.75+st*.62+Math.cos(ph*1.1)*.5*k*st-(P.vel||0)*.2,W.z+(-.18)-(P.vel||0)*.6).normalize();p=p.clone().addScaledVector(d,L/30);pts.push(p)}const c=new THREE.CatmullRomCurve3(pts);
      tubeUpdate(S,v=>c.getPoint(v),(v,a)=>{const w=lerp(.05,.12,ss(0,.4,v))*(1+.1*Math.sin(v*25)),e=v<.01||v>.99?.05:1;return[w*e*(1+.0*a),.016*e+.004]},V(.25,1,.15))});
    // face
    drawFace(face);brows.forEach((b,i)=>{const s=i?1:-1;b.position.set(s*(.17-(face.browIn||0)*.02),.135+(face.browY||0)*.06,.40);b.rotation.z=s*(face.browA||0)});
  };return st}
