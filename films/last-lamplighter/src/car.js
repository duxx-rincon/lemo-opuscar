// The Corolla of the Puerto Rico film (boxy early-80s sedan, lowered, gold rims), other cars, palms.
import * as THREE from 'three';
import {V,rng} from './engine.js';
import {M,add,rb,tex} from './clean.js';
const PI=Math.PI,mm={},m=c=>mm[c]||(mm[c]=M(c)),mat=c=>typeof c==='string'?m(c):c,bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,Math.min(r,w/2.01,h/2.01,d/2.01)),mat(c),x,y,z),cy=(p,a,b,h,c,x,y,z,n=40)=>add(p,new THREE.CylinderGeometry(a,b,h,n),mat(c),x,y,z),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
export const poly=P=>{const s=new THREE.Shape();P.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));s.closePath();return s};
/* the car: length on x, front at +x, wheels on y = 0 */
export function corolla(o={}){const g=new THREE.Group(),paint=M(o.c||'#d61f26',{roughness:.26}),glass=M('#141a24',{roughness:.08}),blk='#17181d',chrome=M('#dfe5ee',{roughness:.22}),gold=o.rim?M(o.rim,{roughness:.3}):M('#f0b32e',{roughness:.3,emissive:'#6b4100',emissiveIntensity:.35}),seam=o.seam||'#7d0f14',WX=[2.14,-2.08],R=.52,A=.61;
 const b=new THREE.Shape(),k=Math.asin(.17/A),dx=A*Math.cos(k);b.moveTo(-3.3,.36);b.lineTo(-3.4,.55);b.lineTo(-3.4,1.3);b.quadraticCurveTo(-3.4,1.4,-3.28,1.405);b.lineTo(-1.95,1.46);b.lineTo(1.15,1.46);b.lineTo(3.2,1.33);b.quadraticCurveTo(3.4,1.32,3.4,1.2);b.lineTo(3.4,.55);b.lineTo(3.3,.36);
 for(const x of WX){b.lineTo(x+dx,.36);b.absarc(x,.53,A,-k,PI+k,false)}b.closePath();
 const body=new THREE.ExtrudeGeometry(b,{depth:2.76,bevelEnabled:true,bevelSize:.045,bevelThickness:.07,bevelSegments:5,curveSegments:40});body.translate(0,0,-1.38);add(g,body,paint);bx(g,6.3,.6,2.3,'#0b0c0f',0,.72,0);
 // cabin: tinted glass, narrower at the top, with the painted frame over it
 const lean=q=>{const p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*(1-.2*Math.max(0,p.getY(i)-1.46)));q.computeVertexNormals();return q},ex=(s,z0,z1)=>{const q=new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false});q.translate(0,0,z0);return lean(q)};
 add(g,ex(poly([[-1.93,1.42],[-1.25,2.36],[.3,2.36],[1.12,1.42]]),-1.34,1.34),glass);
 for(const s of[-1,1]){const f=poly([[-2.0,1.42],[-1.29,2.4],[.33,2.4],[1.19,1.42]]);f.holes.push(new THREE.Path([[.9,1.54],[.22,2.29],[-.33,2.29],[-.33,1.54]].map(q=>new THREE.Vector2(...q))),new THREE.Path([[-.45,1.54],[-.45,2.29],[-1.16,2.29],[-1.5,1.82],[-1.5,1.54]].map(q=>new THREE.Vector2(...q))));add(g,ex(f,s>0?1.27:-1.39,s>0?1.39:-1.27),paint)}
 {const q=lean(rb(1.68,.12,2.76,.05).translate(-.48,2.4,0));q.computeVertexNormals();add(g,q,paint)}
 // black seals round the windshields, wipers, mirror
 const slope=(xa,ya,xb,yb,z0,z1,w,c)=>{const a=V(xa,ya,z0*(1-.2*(ya-1.46))),e=V(xb,yb,z1*(1-.2*(yb-1.46))),q=bx(g,w,a.distanceTo(e),w,c,0,0,0,.01);q.position.copy(a).lerp(e,.5);q.quaternion.setFromUnitVectors(V(0,1,0),e.sub(a).normalize());return q};
 for(const s of[-1,1]){slope(1.13,1.47,.34,2.35,s*1.24,s*1.24,.045,blk);slope(-1.93,1.47,-1.27,2.35,s*1.24,s*1.24,.045,blk);slope(1.1,1.52,.78,1.88,s*.15-.45,s*.15+.05,.03,blk)}bx(g,.05,.05,2.5,blk,1.14,1.475,0,.01);bx(g,.05,.05,2.5,blk,-1.94,1.475,0,.01);
 // sides: belt line, rub strip, doors, handles, mirrors, skirts, arches
 for(const s of[-1,1]){const Z=s*1.452;bx(g,3.0,.03,.03,blk,-.35,1.475,s*1.41,.01);bx(g,2.88,.085,.035,blk,.02,.86,Z,.012);bx(g,.42,.085,.035,blk,3.1,.86,Z,.012);bx(g,.5,.085,.035,blk,-3.05,.86,Z,.012);for(const x of[1.16,-.39])bx(g,.02,.98,.012,seam,x,.95,Z,.004);bx(g,.02,.6,.012,seam,-1.44,1.15,Z,.004);bx(g,2.9,.012,.012,seam,-.13,.47,Z,.004);
  for(const x of[-.2,-1.24])bx(g,.24,.055,.05,chrome,x,1.27,s*1.468,.018);const mi=grp(g,.92,1.6,s*1.5);bx(mi,.14,.2,.3,blk,0,.06,s*.06,.05);bx(mi,.02,.14,.23,chrome,-.071,.06,s*.06,.008);bx(mi,.07,.08,.16,blk,.02,-.06,-s*.07,.02);bx(g,2.95,.13,.1,blk,.03,.35,s*1.43,.03);
  for(const x of WX){const a=add(g,new THREE.TorusGeometry(A+.005,.03,10,60,PI+.4),paint,x,.53,s*1.44);a.rotation.z=-.2}
  bx(g,.2,.09,.03,'#ff9a1f',2.92,1.05,Z,.015)}
 // front: grille, lights, bumper, plate, lip
 const X=3.45;bx(g,.05,.36,2.72,blk,X,1.07,0,.02);for(let i=0;i<5;i++)bx(g,.03,.022,1.36,'#4b505c',X+.03,.95+i*.06,0,.008);bx(g,.05,.03,2.74,chrome,X+.01,1.265,0,.012);
 const lampT=M('#fff',{roughness:.2,emissive:'#fff6d8',emissiveIntensity:.28,map:tex(256,160,h=>{h.fillStyle='#f3f7ff';h.fillRect(0,0,256,160);h.strokeStyle='#c3cede';h.lineWidth=4;for(let i=1;i<10;i++){h.beginPath();h.moveTo(i*26,0);h.lineTo(i*26,160);h.stroke()}h.lineWidth=5;h.strokeRect(0,0,256,160)})});
 for(const s of[-1,1]){bx(g,.05,.3,.5,chrome,X+.02,1.07,s*.98,.03);const q=add(g,new THREE.PlaneGeometry(.43,.235),lampT,X+.047,1.07,s*.98);q.rotation.y=PI/2;q.castShadow=false;bx(g,.09,.28,.17,'#ff9a1f',X-.005,1.07,s*1.34,.03)}
 const plate=(x,y,r)=>{const h=grp(g,x,y,0);h.rotation.y=r;bx(h,.86,.32,.03,'#ffffff',0,0,0,.02);const q=add(h,new THREE.PlaneGeometry(.82,.28),M('#fff',{map:tex(820,280,c=>{c.fillStyle='#fdfdfb';c.fillRect(0,0,820,280);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#1c3f94';c.font='62px Cap';c.fillText('PUERTO RICO',410,46);c.fillStyle='#c9202a';c.font='150px Cap';c.fillText(o.plate||'COROLLA',410,172)})}),0,0,.017);q.castShadow=false};
 bx(g,.24,.2,2.96,blk,X+.06,.74,0,.05);bx(g,.03,.045,2.8,chrome,X+.18,.76,0,.012);plate(X+.11,.5,PI/2);bx(g,.2,.12,2.7,blk,X-.05,.36,0,.03);
 for(const s of[-1,1]){bx(g,.5,.2,.1,blk,X-.13,.74,s*1.46,.04);bx(g,.5,.2,.1,blk,-X+.13,.74,s*1.46,.04)}
 // back: lights, bumper, plate, exhaust, boot seam
 bx(g,.05,.36,2.72,blk,-X,1.07,0,.02);bx(g,.03,.26,1.2,paint,-X-.02,1.07,0,.02);for(const s of[-1,1]){bx(g,.05,.29,.42,'#c4121b',-X-.02,1.07,s*1.11,.02);bx(g,.05,.13,.22,'#ff9a1f',-X-.02,1.145,s*.775,.015);bx(g,.05,.13,.22,'#f4f6fa',-X-.02,.995,s*.775,.015)}
 bx(g,.24,.2,2.96,blk,-X-.06,.74,0,.05);bx(g,.03,.045,2.8,chrome,-X-.18,.76,0,.012);plate(-X-.05,1.07,-PI/2);const e=cy(g,.085,.085,.34,chrome,-X-.02,.4,.85);e.rotation.z=PI/2;const e2=cy(g,.065,.065,.02,'#050506',-X-.185,.4,.85);e2.rotation.z=PI/2;
 bx(g,1.3,.012,.018,seam,-2.62,1.435,1.2,.004).rotation.z=.04;bx(g,1.3,.012,.018,seam,-2.62,1.435,-1.2,.004).rotation.z=.04;
 const hood=[-1,1].map(s=>{const q=bx(g,2.1,.014,.02,seam,2.17,1.442,s*1.2,.004);q.rotation.z=-.063});for(const s of[-1,1]){const q=bx(g,1.9,.03,.05,paint,2.17,1.448,s*.55,.012);q.rotation.z=-.063}
 const an=cy(g,.009,.013,1.1,chrome,1.32,1.95,-1.22,10);an.rotation.z=.32;
 // wheels: low tyres, deep gold mesh rims
 g.wheels=[];for(const x of WX)for(const s of[-1,1]){const w=grp(g,x,R,s*1.24);w.scale.z=s;const T=(a,b,h,c,z,o)=>{const q=add(w,new THREE.CylinderGeometry(a,b,h,64,1,!!o),mat(c),0,0,z);q.rotation.x=PI/2;return q};
  T(.5,.5,.4,'#17181b',0);for(const z of[-.2,.2]){const q=add(w,new THREE.TorusGeometry(.455,.065,14,64),m('#17181b'),0,0,z)}T(.4,.4,.02,'#0c0d10',.19);const lip=add(w,new THREE.TorusGeometry(.385,.028,12,64),chrome,0,0,.235);const r=grp(w,0,0,.222);for(let i=0;i<10;i++)for(const v of[-1,1]){const h=grp(r);h.rotation.z=i*PI/5;const q=bx(h,.03,.3,.035,gold,v*.035,.225,0,.01);q.rotation.z=v*.2}const c=T(.095,.11,.05,gold,.235);T(.05,.05,.02,blk,.262);for(let i=0;i<10;i++){const a=(i+.5)*PI/5;add(w,new THREE.SphereGeometry(.014,10,8),chrome,Math.cos(a)*.35,Math.sin(a)*.35,.236)}g.wheels.push(w)}
 return g}
export function palm(p,x,z,h,seed){const g=grp(p,x,0,z),r=rng(seed),P=[];for(let i=0;i<=8;i++)P.push(V(.9*Math.pow(i/8,2)*(seed%2?1:-1),h*i/8,0));const c=new THREE.CatmullRomCurve3(P),q=new THREE.TubeGeometry(c,40,.17,14);add(g,q,m('#b08b62'));for(let i=1;i<14;i++){const t=add(g,new THREE.TorusGeometry(.175,.022,8,24),m('#957350'));t.position.copy(c.getPoint(i/14.5));t.rotation.x=PI/2}const T=c.getPoint(1);
 for(let i=0;i<11;i++){const a=i/11*2*PI+r()*.3,L=2.5+r()*.5,up=.55+r()*.5,n=14,pos=[],ix=[];for(let j=0;j<=n;j++){const u=j/n,X=L*u,Y=up*2.1*u-2.5*u*u,W=.36*Math.sin(PI*Math.pow(u,.6))+.02;pos.push(X,Y-W*.55,-W,X,Y,0,X,Y-W*.55,W);if(j){const o=j*3;ix.push(o-3,o-2,o,o,o-2,o+1,o-2,o-1,o+1,o+1,o-1,o+2)}}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();const f=add(g,G,mm['pl'+i%2]||(mm['pl'+i%2]=M(i%2?'#3fa648':'#2f8f42',{side:THREE.DoubleSide})));f.position.copy(T);f.rotation.y=a;(g.fr||(g.fr=[])).push(f)}
 for(let i=0;i<4;i++)add(g,new THREE.SphereGeometry(.17,16,12),m('#8a5a2f'),T.x+Math.cos(i*1.57)*.22,T.y-.18,Math.sin(i*1.57)*.22);return g}
