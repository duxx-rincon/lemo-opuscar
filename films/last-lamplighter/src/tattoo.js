// A tattoo sleeve: a lion and ornaments, drawn once around the whole arm (outer, front, inner and back side are one strip), soft like ink under the skin.
import * as THREE from 'three';
import {rng} from './engine.js';
const PI=Math.PI,INK='#221d1f';
export function sleeveMaps(skin,sleeve,F=1024,H=2048,cut=.39,turn=0){
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]},[ink,g]=cv(F*4,H),r=rng(9);g.lineCap=g.lineJoin='round';
 const cutOut=f=>{g.globalCompositeOperation='destination-out';g.globalAlpha=1;f();g.globalCompositeOperation='source-over'},inkA=a=>{g.globalAlpha=a;g.fillStyle=g.strokeStyle=INK};
 // a lock or a leaf: from a to b, bent sideways, w wide; it hides what is under it, then gets shade at its root, an outline and a few hairs
 const leaf=(x0,y0,x1,y1,w,bend,{dark=.85,line=5,hair=2}={})=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,mx=(x0+x1)/2+nx*bend,my=(y0+y1)/2+ny*bend,P=()=>{g.beginPath();g.moveTo(x0-nx*w*.35,y0-ny*w*.35);g.quadraticCurveTo(mx-nx*w,my-ny*w,x1,y1);g.quadraticCurveTo(mx+nx*w,my+ny*w,x0+nx*w*.35,y0+ny*w*.35);g.closePath()};
  cutOut(()=>{P();g.fill()});const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,INK);q.addColorStop(.5,INK+'66');q.addColorStop(1,INK+'08');g.globalAlpha=dark;g.fillStyle=q;P();g.fill();inkA(.95);g.lineWidth=line;P();g.stroke();
  g.lineWidth=line*.55;for(let i=0;i<hair;i++){const k=(i+1)/(hair+1)*2-1;inkA(.7);g.beginPath();g.moveTo(x0+nx*w*.2*k,y0+ny*w*.2*k);g.quadraticCurveTo(mx+nx*w*.5*k,my+ny*w*.5*k,x0+dx*.8+nx*bend*.35,y0+dy*.8+ny*bend*.35);g.stroke()}};
 // baroque scroll: a stem that rolls into a spiral, leaves on its back, a pearl in its eye
 const scroll=(x,y,k,rot,m=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(k*m,k);const pt=u=>{const a=u*2.15*PI,R=150*Math.pow(1-u,1.25)+20;return[Math.cos(a)*R*1.02-0,Math.sin(a)*R]};
  for(let i=0;i<9;i++){const u=.0+i*.062,[a,b]=pt(u),[c,d]=pt(u+.05),l=Math.hypot(a,b),t=Math.atan2(d-b,c-a),o=1.12-i*.045;leaf(a,b,a+Math.cos(t-.95)*120*o,b+Math.sin(t-.95)*120*o,34*o,-30,{line:5,hair:1,dark:.9})}
  for(const[w,e]of[[34,0],[20,1]]){for(let i=0;i<70;i++){const u=i/70,[a,b]=pt(u),[c,d]=pt(u+1/70);g.lineWidth=w*(1-u*.62);if(e){g.globalCompositeOperation='destination-out';g.globalAlpha=1}else inkA(1);g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();g.globalCompositeOperation='source-over'}}
  inkA(.55);g.lineWidth=4;g.beginPath();for(let i=0;i<=60;i++){const[a,b]=pt(i/60);i?g.lineTo(a*.965,b*.965):g.moveTo(a*.965,b*.965)}g.stroke();const[a,b]=pt(1);inkA(1);g.beginPath();g.arc(a-8,b,21,0,7);g.fill();cutOut(()=>{g.beginPath();g.arc(a-14,b-6,6,0,7);g.fill()});g.restore()};
 // rosette for the outer side of the arm
 const rosette=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);for(const[n,r0,r1,w,o]of[[16,120,300,44,0],[16,90,235,40,.5],[12,55,165,34,0],[8,22,100,26,.5]])for(let i=0;i<n;i++){const a=(i+o)/n*2*PI;leaf(Math.cos(a)*r0,Math.sin(a)*r0,Math.cos(a)*r1,Math.sin(a)*r1,w,0,{line:5,hair:1})}cutOut(()=>{g.beginPath();g.arc(0,0,40,0,7);g.fill()});inkA(1);g.lineWidth=7;for(const q of[40,26]){g.beginPath();g.arc(0,0,q,0,7);g.stroke()}g.beginPath();g.arc(0,0,13,0,7);g.fill();for(let i=0;i<16;i++){const a=(i+.5)/16*2*PI;g.beginPath();g.arc(Math.cos(a)*296,Math.sin(a)*296,9,0,7);g.fill()}g.restore()};
 // the lion, seen from the front; 1 = about 420 wide
 const lion=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);
  for(const[n,r0,r1,w,b,o]of[[26,120,232,30,26,0],[24,100,196,28,-24,.5],[22,84,160,25,20,.2]])for(let i=0;i<n;i++){const a0=(i+o)/n*2*PI+PI/2,s=Math.cos(a0)>=0?1:-1,a=a0,j=.9+r()*.2,dn=Math.max(0,Math.sin(a))*.16;leaf(Math.cos(a)*r0,Math.sin(a)*r0,Math.cos(a)*r1*j,Math.sin(a)*r1*j*(1+dn),w,b*s,{line:3.4,hair:3,dark:1})}
  const M=f=>{for(const s of[-1,1]){g.save();g.scale(s,1);f();g.restore()}};
  M(()=>{const e=()=>{g.beginPath();g.moveTo(44,-88);g.bezierCurveTo(50,-138,104,-138,106,-92);g.bezierCurveTo(104,-70,90,-58,78,-52);g.closePath()};cutOut(()=>{e();g.fill()});inkA(1);g.lineWidth=5;e();g.stroke();inkA(.8);g.beginPath();g.ellipse(78,-92,15,21,.5,0,7);g.fill()});
  const head=()=>{g.beginPath();g.moveTo(0,-104);g.bezierCurveTo(48,-108,86,-78,86,-34);g.bezierCurveTo(88,6,72,34,62,62);g.bezierCurveTo(54,104,28,124,0,126);g.bezierCurveTo(-28,124,-54,104,-62,62);g.bezierCurveTo(-72,34,-88,6,-86,-34);g.bezierCurveTo(-86,-78,-48,-108,0,-104);g.closePath()};
  cutOut(()=>{head();g.fill()});g.save();head();g.clip();
  // soft shade: temples, eye sockets, sides of the nose, under the muzzle
  const sh=(x,y,R,a,sx=1,sy=1)=>{g.save();g.translate(x,y);g.scale(sx,sy);const q=g.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,INK);q.addColorStop(1,INK+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(-R,-R,2*R,2*R);g.restore()};
  for(const s of[-1,1]){sh(s*86,-10,52,.75,.8,1.9);sh(s*37,-14,36,.85,1.2,.8);sh(s*26,26,26,.5,.6,1.7);sh(s*60,74,40,.7,.8,1.1);sh(s*14,-70,22,.4,.5,1.8)}sh(0,122,50,.8,1.2,.45);
  g.restore();inkA(1);g.lineWidth=4;head();g.stroke();
  M(()=>{ // brow, eye
   inkA(1);g.beginPath();g.moveTo(10,-24);g.quadraticCurveTo(34,-48,72,-42);g.quadraticCurveTo(44,-34,18,-10);g.closePath();g.fill();
   cutOut(()=>{g.beginPath();g.moveTo(19,-1);g.quadraticCurveTo(38,-25,60,-17);g.quadraticCurveTo(48,6,19,-1);g.fill()});inkA(1);g.lineWidth=4.5;g.beginPath();g.moveTo(15,2);g.quadraticCurveTo(38,-26,64,-19);g.quadraticCurveTo(48,8,15,2);g.stroke();g.beginPath();g.arc(41,-10,8.5,0,7);g.fill();cutOut(()=>{g.beginPath();g.arc(44,-13,2.8,0,7);g.fill()});
   // nose side, cheek hairs, muzzle, whisker dots
   inkA(.9);g.lineWidth=4;g.beginPath();g.moveTo(15,4);g.quadraticCurveTo(16,26,26,42);g.stroke();g.lineWidth=2.6;for(let i=0;i<7;i++){g.beginPath();g.moveTo(80-i*2,2+i*9);g.quadraticCurveTo(62-i,14+i*9,52-i*1.5,30+i*8);g.stroke()}g.lineWidth=2;for(let i=0;i<4;i++){g.globalAlpha=.6-i*.1;g.beginPath();g.moveTo(4+i*12,-94+i*5);g.quadraticCurveTo(6+i*9,-76+i*3,4+i*6,-62+i*4);g.stroke()}
   cutOut(()=>{g.beginPath();g.ellipse(23,76,27,21,.25,0,7);g.fill()});inkA(1);g.lineWidth=4;g.beginPath();g.moveTo(0,68);g.bezierCurveTo(4,96,34,104,50,80);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(26,50);g.quadraticCurveTo(54,58,50,80);g.stroke();for(const[a,b]of[[20,72],[31,69],[41,73],[24,82],[35,82]]){g.beginPath();g.arc(a,b,2.4,0,7);g.fill()}g.lineWidth=1.8;for(const[a,b,c,d]of[[42,70,92,56],[43,76,96,74],[41,83,90,92]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,b-4,c,d);g.stroke()}
   // nose
   inkA(1);g.beginPath();g.moveTo(-1,38);g.lineTo(20,37);g.quadraticCurveTo(32,44,24,53);g.quadraticCurveTo(12,57,-1,68);g.closePath();g.fill();cutOut(()=>{g.globalAlpha=.55;g.beginPath();g.ellipse(9,43,8,2.6,0,0,7);g.fill()})});
  for(let i=-3;i<=3;i++)leaf(i*9,104,i*13,150-Math.abs(i)*7,9,i*2,{line:2.8,hair:1,dark:1});g.restore()};
 // the whole strip. Side 0 outer, 1 front, 2 inner, 3 back; the visible skin runs from .39 to 1 of the height
 const Y=q=>H*q,c=i=>F*(i+.5);
 { // smoke behind everything, so that it holds together as one sleeve
  for(let i=0;i<70;i++){const x=r()*F*4,y=Y(.36+r()*.5),R=130+r()*210,q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,INK);q.addColorStop(1,INK+'00');for(const o of[0,-4*F,4*F]){g.save();g.translate(o,0);g.globalAlpha=.2;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R);g.restore()}}}
 for(const o of[-4,0,4])for(let e=0;e<8;e++)for(let j=0;j<4;j++){const x=F*(e*.5+o)+(j%2?F*.25:0);scroll(x,Y(.43+j*.135),.98,(e*2.3+j*1.7)%6.28,(e+j)%2?1:-1)}   // a full layer of scrolls underneath
 for(const o of[-4,0,4])for(let e=0;e<4;e++){const x=F*(e+o); // on the four corners of the arm: scrolls that go from one side to the next
  scroll(x-120,Y(.47),1.12,.5,1);scroll(x+130,Y(.655),1.12,-2.5,-1);scroll(x-150,Y(.80),.92,.2,1);scroll(x+190,Y(.86),.72,2.6,1)}
 for(let i=0;i<4;i++){scroll(c(i)-170,Y(.87),.72,.4,1);scroll(c(i)+110,Y(.885),.6,-.5,-1)}
 if(turn){lion(c(0),Y(.575),1.82);rosette(c(1),Y(.575),1.3);lion(c(2),Y(.575),1.7);rosette(c(3),Y(.575),1.2)}else{rosette(c(0),Y(.575),1.12);lion(c(1),Y(.575),1.82);rosette(c(2),Y(.575),1.0);lion(c(3),Y(.575),1.7)}
 for(let i=0;i<2400;i++){const x=r()*F*4,y=Y(.84+(r()-r())*.09);inkA(.45);g.beginPath();g.arc(x,y,2+r()*2.4,0,7);g.fill()}
 { // it fades out towards the hand
  g.globalCompositeOperation='destination-in';g.globalAlpha=1;const q=g.createLinearGradient(0,Y(.91),0,Y(.985));q.addColorStop(0,'#000');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,F*4,H);g.globalCompositeOperation='source-over'}
 const side=i=>{const[k,x]=cv(F,H);x.fillStyle=skin;x.fillRect(0,0,F,H);x.globalCompositeOperation='multiply';x.filter='blur(16px)';x.globalAlpha=.38;x.drawImage(ink,-i*F,0);x.filter='blur(1.4px)';x.globalAlpha=.92;x.drawImage(ink,-i*F,0);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=sleeve;x.fillRect(0,0,F,H*cut);const q=x.createLinearGradient(0,H*cut,0,H*(cut+.05));q.addColorStop(0,'#00000050');q.addColorStop(1,'#00000000');x.fillStyle=q;x.fillRect(0,H*cut,F,H*.05);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t};
 return{outer:side(0),front:side(1),inner:side(2),back:side(3),ink}}
