// The friend: Dominican, dark skin, fade with short curls on top, dark shades, tattoo sleeves on both arms, white tee, long white pants, white sneakers.
import * as THREE from 'three';
import {sleeveMaps} from './tattoo.js';
import {M,add,rb,person,shell,puffs} from './clean.js';
import {rng} from './engine.js';
const mm={},m=c=>mm[c]||(mm[c]=M(c)),bx=(p,w,h,d,c,x,y,z,r=.02)=>add(p,rb(w,h,d,r),typeof c==='string'?m(c):c,x,y,z),grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const SK='#7d4b30',WH='#f7f8fb',WD='#c6cedb',HC='#15100f';
const hair=(()=>{const L=[],r=rng(7);for(let i=0;i<7;i++)for(let j=0;j<7;j++){const x=(i-3)*.105+(j%2-.5)*.05,z=(j-3)*.1-.01;if(Math.pow(Math.abs(x)/.37,4)+Math.pow(Math.abs(z)/.35,4)>1)continue;L.push([x,.635+r()*.035,z,.078+r()*.014])}return puffs(L,null,.022,{top:.64,yb:.15,z0:.03,y0:.5})})();
export function pana(){const TT=sleeveMaps(SK,WH,1024,2048,.39,1),T=t=>M('#fff',{map:t});
 const p=person({skin:SK,c:WH,c2:WH,d:WD,kind:'tee',pants:'#f1f3f7',pd:'#b9c2d1',boot:'#f1f3f7',bootTop:'#f1f3f7',sole:'#f1f3f7',sleeve:WH,cuff:WH,hair,hc:HC,face:{eye:'blink',my:640}});
 {const h=p.head.children.find(c=>c.geometry===hair),a=hair.attributes.position,c=[],A=new THREE.Color(HC),B=new THREE.Color('#5d3724');for(let i=0;i<a.count;i++){const k=Math.min(1,Math.max(0,(a.getY(i)-.17)/.27)),q=B.clone().lerp(A,k);c.push(q.r,q.g,q.b)}hair.setAttribute('color',new THREE.Float32BufferAttribute(c,3));h.material=M('#fff',{vertexColors:true,roughness:.9})}
 const w=m(WH),sk=m(SK),o=T(TT.outer),n=T(TT.inner),f=T(TT.front),b=T(TT.back);p.arms[0].children[0].material=[n,o,w,sk,f,b];p.arms[1].children[0].material=[o,n,w,sk,f,b];
 for(const a of p.arms){bx(a,.525,.4,.53,w,0,.03,0,.035);bx(a,.53,.03,.535,'#dde2ea',0,-.15,0,.012)}
 {const c=add(p.tor,new THREE.TorusGeometry(.215,.034,12,48),m('#dde2ea'),0,1.03,.02);c.rotation.x=1.5708}bx(p.tor,1.03,.16,.53,w,0,.03,0,.03);bx(p.tor,1.034,.016,.534,'#d3d9e3',0,-.025,0,.006);
 for(const[i,l]of p.legs.entries()){const s=i?1:-1;l.children[0].scale.y=.84;l.children[0].position.y=-.42;bx(l,.512,.07,.515,'#dde2ea',0,-.79,0,.02);const k=bx(l,.02,.2,.012,'#b9c2d1',s*.14,-.13,.252,.004);k.rotation.z=s*.35;
  const f=grp(l,0,-1,0);bx(f,.502,.075,.74,'#ffffff',0,.04,.085,.03);bx(f,.5,.19,.68,M('#e4e8ef',{roughness:.45}),0,.135,.075,.07);bx(f,.488,.03,.725,'#b9c2d1',0,.08,.082,.012);bx(f,.3,.05,.2,'#eef0f5',0,.225,.19,.02);for(let j=0;j<3;j++)bx(f,.24,.02,.03,'#aeb7c6',0,.252,.13+j*.055,.008);bx(f,.3,.09,.02,'#eef0f5',0,.17,-.268,.008)}
 // dark shades, rounder and bigger than the main character's
 {const g=p.shades=grp(p.head,0,.35,.318),ln=M('#0a0b10',{roughness:.1});for(const s of[-1,1]){bx(g,.245,.165,.03,ln,s*.14,0,0,.0149);const e=bx(g,.25,.02,.036,'#1b1d26',s*.14,.076,0,.008);bx(g,.02,.026,.34,'#0a0b10',s*.352,.05,-.17,.008);bx(g,.1,.022,.022,'#0a0b10',s*.305,.05,-.006,.008);for(const[x,l]of[[-.03,.07],[.015,.035]]){const k=bx(g,l,.012,.004,'#dfe8ff',s*.13+x,.02,.0165,.002);k.rotation.z=.7;k.castShadow=false}}bx(g,.07,.02,.024,'#0a0b10',0,.045,0,.008)}
 return p}
