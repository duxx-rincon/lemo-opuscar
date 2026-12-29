// The sun as an antique brass lantern, and the old clock tower under it.
import * as THREE from 'three';
import {M,add,tex} from './clean.js';
const V2=(x,y)=>new THREE.Vector2(x,y),PI=Math.PI;
/* sun = the lantern group (glowing ball of radius 13 inside); replaces the old cage, cap and chain */
export function oldLamp(sun){
 const ball=sun.children[0];sun.children.slice(1).forEach(c=>sun.remove(c));
 const br=M('#b87d2c',{fog:false,roughness:.38}),dk=M('#6e4420',{fog:false,roughness:.45}),lt=M('#f0bf55',{fog:false,roughness:.3}),ir=M('#4b4038',{fog:false,roughness:.5});
 const A=(g,m,x=0,y=0,z=0,p=sun)=>{const q=add(p,g,m,x,y,z);q.castShadow=false;return q},lathe=(pts,m)=>A(new THREE.LatheGeometry(pts.map(p=>V2(...p)),96),m);m2(br);function m2(m){m.side=THREE.DoubleSide}
 const ring=(R,r,y,m)=>{const q=A(new THREE.TorusGeometry(R,r,14,128),m,0,y,0);q.rotation.x=PI/2;return q};
 const around=(n,f)=>{for(let i=0;i<n;i++){const g=new THREE.Group();g.rotation.y=i/n*2*PI;sun.add(g);f(g,i)}};
 // ribs: a flat dark band, a bright rod on it, rivets
 around(8,g=>{const a=.62,b=PI-.62;const arc=(R,r,m)=>{const q=A(new THREE.TorusGeometry(R,r,12,72,b-a),m,0,0,0,g);q.rotation.set(0,-PI/2,0);q.geometry.rotateZ(a-PI/2)};arc(13.55,.52,dk);arc(14.0,.24,lt);for(const t of[-.86,-.62,-.38,.38,.62,.86])A(new THREE.SphereGeometry(.42,14,10),br,0,Math.sin(t)*14.05,Math.cos(t)*14.05,g)});
 // belt with ornaments
 lathe([[13.3,-1.5],[14.5,-1.5],[14.75,-1.15],[14.35,-.95],[14.35,.95],[14.75,1.15],[14.5,1.5],[13.3,1.5]],br);ring(14.6,.2,1.32,lt);ring(14.6,.2,-1.32,lt);
 around(32,(g,i)=>{if(i%2){A(new THREE.SphereGeometry(.34,14,10),lt,0,0,14.4,g)}else{const q=A(new THREE.OctahedronGeometry(.95),dk,0,0,14.35,g);q.scale.set(.8,1,.35);const c=A(new THREE.SphereGeometry(.24,12,8),lt,0,0,14.7,g)}});
 for(const y of[7.9,-7.9]){const R=Math.sqrt(13.7*13.7-y*y);ring(R,.36,y,dk);ring(R+.32,.16,y,lt)}
 // crown: flared skirt, stepped dome, open collar, onion cap
 lathe([[7.6,11.0],[9.2,10.6],[9.7,11.0],[9.3,11.5],[8.4,11.9],[8.2,12.6],[7.0,13.3],[6.8,13.9],[5.2,14.9],[3.9,16.3],[3.3,17.6],[3.5,18.0],[3.9,18.2],[3.9,18.7],[3.2,18.9],[0,18.9]],br);
 ring(9.55,.3,11.0,lt);ring(8.3,.22,12.5,lt);ring(6.9,.2,13.7,lt);ring(3.95,.2,18.45,lt);
 around(24,g=>{const q=A(new THREE.SphereGeometry(.62,16,12),dk,0,10.55,9.2,g);q.scale.set(1,1.15,.45);A(new THREE.SphereGeometry(.2,10,8),lt,0,9.75,9.25,g)});
 around(12,g=>{const c=A(new THREE.ConeGeometry(.42,1.9,8),lt,0,12.7,9.05,g);c.rotation.x=.28;A(new THREE.SphereGeometry(.3,12,10),br,0,13.75,9.35,g);for(const s of[-1,1]){const t=A(new THREE.TorusGeometry(.42,.13,8,20,PI*1.3),br,s*.55,12.35,9.05,g);t.rotation.z=s>0?-.6:PI-.6-PI*.0}});
 around(8,g=>{A(new THREE.CylinderGeometry(.24,.24,2.3,10),dk,0,20,2.7,g)});A(new THREE.CylinderGeometry(1.7,1.7,2.3,24),M('#ffd76a',{fog:false,emissive:'#ffb52e',emissiveIntensity:.7}),0,20,0);
 lathe([[0,21.0],[3.5,21.0],[3.7,21.4],[3.2,21.8],[3.5,22.8],[3.0,24.0],[1.7,25.1],[.9,26.0],[.7,26.8],[0,26.8]],br);ring(3.6,.2,21.3,lt);
 // scrolls joining crown and ribs
 const scroll=(sg)=>{const P=[];for(let i=0;i<=60;i++){const u=i/60,a=-1.2+u*5.6,r=2.0*(1-u*.78);P.push(new THREE.Vector3(0,Math.sin(a)*r,Math.cos(a)*r*sg))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),70,.24,10)};
 around(8,g=>{const q=A(scroll(1),dk,0,15.9,6.6,g);q.rotation.x=.25;A(new THREE.SphereGeometry(.42,14,10),lt,0,15.9,6.7,g);const b=A(scroll(1),dk,0,-13.9,6.4,g);b.rotation.x=PI-.2;b.scale.setScalar(.85);A(new THREE.SphereGeometry(.36,14,10),lt,0,-13.9,6.5,g)});
 // bowl and drop underneath
 lathe([[7.6,-11.0],[8.8,-10.8],[9.1,-11.3],[8.2,-12.0],[7.6,-12.9],[5.6,-14.4],[3.2,-15.3],[2.4,-16.0],[2.7,-16.5],[1.5,-17.0],[1.2,-17.8],[0,-18]],br);ring(8.9,.26,-11.1,lt);ring(2.65,.2,-16.3,lt);const d=A(new THREE.SphereGeometry(1.35,24,18),lt,0,-19,0);d.scale.y=1.25;A(new THREE.ConeGeometry(.5,1.6,16),br,0,-21,0).rotation.x=PI;
 // hanging ring and heavy chain
 const hr=A(new THREE.TorusGeometry(1.7,.42,14,48),dk,0,28.4,0);for(let j=0;j<34;j++){const t=A(new THREE.TorusGeometry(1.25,.4,12,32),j%2?ir:dk,0,31+j*2.5,0);t.scale.y=1.4;t.rotation.y=j%2?PI/2:0}
 return ball}
/* the tower: front face at z=zf, w wide, flat top (he stands there) at y=top */
export function oldTower(TW,W,zf,wall){
 const {B,S,Cy,put,at}=TW,st='#efe0c2',st2='#d9c6a2',dk='#a98f6b',gd='#f2b53c',w=9,top=24;
 at(0,0,zf);const box=(w,h,d,y,m)=>{const t=wall('stone','#d6c19a');t.repeat.set(w/4.6,h/4.6);const q=add(W,new THREE.BoxGeometry(w,h,d),M('#fff',{map:t}),0,y,zf-d/2);return q};
 box(w,top,w,top/2);const bx=box(w+.9,7.4,w+.9,18.2);bx.position.z=zf-w/2;
 // arched shapes
 const arch=(W0,H0,d,c,x,y,z)=>{const s=new THREE.Shape(),r=W0/2;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,H0-r);s.quadraticCurveTo(r,H0-r*.25,0,H0);s.quadraticCurveTo(-r,H0-r*.25,-r,H0-r);s.closePath();put(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14}),c,x,y,z)};
 // steps and base
 for(let i=0;i<4;i++)B(w+5-i*1.1,.34,w+5-i*1.1,i%2?st2:st,0,.17+i*.32,-w/2,.05);B(w+1.2,1.3,w+1.2,st2,0,1.9,-w/2,.08);B(w+1.6,.3,w+1.6,st,0,2.6,-w/2,.06);
 // corner buttresses in three steps, each with a pointed cap
 for(const s of[-1,1])for(const q of[.15,-w-.15]){for(const[h0,h1,b]of[[1,8.6,1.9],[8.6,14.2,1.5],[14.2,top+.4,1.15]]){B(b,h1-h0,b,st2,s*(w/2+.1),(h0+h1)/2,q,.06);for(let y=h0+.7;y<h1-.3;y+=1.15)B(b+.1,.5,b+.1,st,s*(w/2+.1),y,q,.05);B(b+.34,.3,b+.34,st,s*(w/2+.1),h1,q,.05);if(h1<20)put(new THREE.ConeGeometry(b*.72,.9,4),dk,s*(w/2+.1),h1+.55,q,0,PI/4,0)}
  // pinnacles
  Cy(.8,.8,1.5,st,s*(w/2+.1),top+1.2,q,0,0,8);Cy(.95,.95,.25,st2,s*(w/2+.1),top+2.05,q,0,0,8);put(new THREE.ConeGeometry(.88,4.2,8),'#4f7f78',s*(w/2+.1),top+4.2,q);for(let i=0;i<4;i++)for(let a=0;a<4;a++){const k=.78*(1-i*.23);S(.13,gd,s*(w/2+.1)+Math.sin(a*PI/2)*k,top+2.7+i*.9,q+Math.cos(a*PI/2)*k)}S(.27,gd,s*(w/2+.1),top+6.4,q);Cy(.04,.04,1.2,gd,s*(w/2+.1),top+7,q,0,0,6)}
 // big door
 arch(4.6,6.1,.5,st,0,2.0,.02);arch(3.9,5.5,.62,dk,0,2.0,.02);arch(3.2,4.9,.74,'#7a4526',0,2.0,.02);B(.1,4.4,.1,'#3a241a',0,4.1,.8,0);for(let i=-3;i<4;i++)if(i)B(.05,4-Math.abs(i)*.42,.06,'#5a3018',i*.42,3.9-Math.abs(i)*.2,.78,0);for(const y of[2.9,4.6])for(const s of[-1,1]){B(1.1,.16,.1,'#2b2f45',s*.95,y,.82,.03);S(.14,gd,s*.4,y,.86)}for(const s of[-1,1]){const t=new THREE.TorusGeometry(.2,.05,8,20);put(t,gd,s*.3,3.7,.88);Cy(.3,.2,.7,'#ffe08a',s*3.1,4.6,.9,0,0,6);put(new THREE.ConeGeometry(.42,.4,6),'#2b2f45',s*3.1,5.15,.9);B(.1,.1,.8,'#2b2f45',s*3.1,5.35,.5,0)}
 // bands
 for(const[y,o]of[[8.7,.5],[14.4,1.3],[22,1.4]]){B(w+o,.34,w+o,st,0,y,-w/2,.06);B(w+o+.45,.24,w+o+.45,st2,0,y+.3,-w/2,.05)}
 for(let i=0;i<13;i++)B(.36,.5,.4,st2,-3.96+i*.66,14.0,.25,.05);
 // two tall windows with tracery, a row of small arches above
 for(const s of[-1,1]){const x=s*1.85;arch(2.3,4.7,.26,st,x,9.25,.02);arch(1.7,4.1,.34,'glass',x,9.45,.02);B(.13,3.7,.14,st,x,11.3,.38,.02);for(const y of[10.6,11.7])B(1.7,.12,.14,st,x,y,.38,.02);put(new THREE.TorusGeometry(.38,.08,8,24),st,x,12.6,.4);B(2.7,.24,.6,st2,x,9.15,.25,.04)}
 // clock: roman numerals, gold rings, a pointed hood
 const R=2.75,cy=18.3,cz=.5;const face=tex(1024,1024,g=>{const c=512;g.fillStyle='#fff6df';g.fillRect(0,0,1024,1024);g.strokeStyle='#b98a3a';g.lineWidth=10;for(const r of[488,372,150]){g.beginPath();g.arc(c,c,r,0,7);g.stroke()}g.fillStyle='#3a2a22';for(let i=0;i<60;i++){g.save();g.translate(c,c);g.rotate(i*PI/30);g.fillRect(i%5?-3:-7,-484,i%5?6:14,i%5?20:32);g.restore()}g.font='700 98px Georgia, "DejaVu Serif", serif';g.textAlign='center';g.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{g.save();g.translate(c,c);g.rotate(i*PI/6);g.translate(0,-412);g.fillText(n,0,0);g.restore()});g.strokeStyle='#d9b56a';g.lineWidth=7;for(let i=0;i<12;i++){g.save();g.translate(c,c);g.rotate(i*PI/6);g.beginPath();g.ellipse(0,-262,34,100,0,0,7);g.stroke();g.restore()}});
 const fm=M('#fff',{map:face});const f=new THREE.Mesh(new THREE.CircleGeometry(R,72),fm);f.position.set(0,cy,zf+cz+.12);W.add(f);
 B(6.7,6.7,.3,st,0,cy,cz-.15,.08);for(const a of[-1,1])for(const b of[-1,1]){S(.42,gd,a*2.75,cy+b*2.75,cz+.02,[1,1,.5]);put(new THREE.TorusGeometry(.62,.09,8,24),dk,a*2.75,cy+b*2.75,cz+.04)}
 put(new THREE.TorusGeometry(R+.1,.3,16,80),gd,0,cy,cz+.1);put(new THREE.TorusGeometry(R+.46,.12,12,80),dk,0,cy,cz+.06);for(let i=0;i<24;i++)S(.11,'#fff1c4',Math.sin(i*PI/12)*(R+.1),cy+Math.cos(i*PI/12)*(R+.1),cz+.4);
 const hand=(L,wd,a)=>{const s=new THREE.Shape();s.moveTo(-wd*.5,-.5);s.lineTo(wd*.5,-.5);s.lineTo(wd*.4,L*.55);s.lineTo(wd*1.5,L*.68);s.lineTo(0,L);s.lineTo(-wd*1.5,L*.68);s.lineTo(-wd*.4,L*.55);s.closePath();put(new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false}),'#2b2330',0,cy,cz+.2+wd*.3,0,0,a)};hand(2.3,.17,0);hand(1.6,.24,-PI/2);S(.26,gd,0,cy,cz+.32,[1,1,.6]);
 // top: pierced parapet with arches
 for(const[y,h]of[[top+.15,.3],[top+1.5,.26]])B(w+1.6,h,.6,st,0,y,.5,.05);for(let i=0;i<15;i++){const x=-4.2+i*.6;Cy(.11,.16,1.1,st2,x,top+.82,.5,0,0,10);S(.17,st2,x,top+.65,.5)}for(const s of[-1,1]){B(.6,.3,w+1.4,st,s*(w/2+.4),top+1.5,-w/2,.05);for(let i=0;i<14;i++)Cy(.11,.16,1.1,st2,s*(w/2+.4),top+.82,-.3-i*.65,0,0,10)}
 // ivy at the foot
 let k=7;const r=()=>(k=(k*16807)%2147483647)/2147483647;for(let i=0;i<70;i++){const y=2.6+r()*r()*11,q=1-y/15;S(.26+r()*.24,['#4fae4a','#3f9a45','#67bf58'][i%3],-w/2+.1+r()*2.2*q,y,.25+r()*.35*q+.1,[1,1,.6])}
 at(0,0,0)}
