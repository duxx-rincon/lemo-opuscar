// The opening: "In this world, the sun is just a giant lamp. Everybody needs it. But today... it's dying."
import * as THREE from 'three';
import {V,C,rng,clamp,lerp,ss,ease} from './engine.js';
import {M,add,box,rb,person,curls,bun,town,shop,caption,over,cam,tex,lamplighter,hammer,streetLamp} from './clean.js';
import {CASTDEF} from './cast.js';
import {buildTown} from './houses.js';
const rd=window.__rd;const {s,sun,su,win}=town({green:1,bare:1});const hemi=s.children.find(o=>o.isHemisphereLight),key=s.children.find(o=>o.isDirectionalLight),sc=key.shadow.camera;key.shadow.radius=1.6;sc.far=140;
const skyU={a:{value:C(0)},b:{value:C(0)}};s.background=null;const dome=new THREE.Mesh(new THREE.SphereGeometry(600,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.05,.45,p.y)),1.);\n#include <colorspace_fragment>\n}'}));dome.renderOrder=-5;s.add(dome);
const cloudM=M('#ffffff',{fog:false,roughness:.9});{const r=rng(3);for(let i=0;i<16;i++){const g=new THREE.Group();for(let j=0;j<6;j++){const q=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),cloudM);q.position.set((j-2.5)*2.6,r()*1.2,r()*1.5);q.scale.setScalar(2+1.7*Math.sin((j+.5)/6*3.14)+r()*.6);g.add(q)}const a=i/16*6.28+.2;g.position.set(Math.sin(a)*150,20+r()*62,Math.cos(a)*150-10);g.lookAt(0,g.position.y,0);g.scale.setScalar(1.4+r()*1.1);if(Math.abs(g.position.x)<34&&g.position.z<0)g.position.x+=60*(r()<.5?-1:1);s.add(g)}}
// storefront set, framed like the reference
const SX=300,st=new THREE.Group();st.position.x=SX;{const q=shop({wall:'#ef9d88',door:'#2338c4',door2:'#2c46dc',one:1,hood:'#1b8f92',sign:'305'});for(const c of[...q.children])if(!c.isLight)st.add(c)}st.traverse(o=>{if(o.geometry&&o.geometry.type!=='BoxGeometry'&&o.position.y>5)o.castShadow=false});s.add(st);
const haloT=tex(256,256,g=>{const q=g.createRadialGradient(128,128,40,128,128,126);q.addColorStop(0,'#fff');q.addColorStop(.35,'#777');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,256,256)});const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#ffb638',blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.position.set(0,21,-90);s.add(halo);
const P={};for(const k in CASTDEF){P[k]=CASTDEF[k]();s.add(P[k].root)}P.lamp=lamplighter({});s.add(P.lamp.root);
// more townspeople and street life, only for the first shot
const X={},W=new THREE.Group();s.add(W);const LG={},H={};window.__H=H;{const K=(c,c2,d,kind,pants,hair,hc,skin,k=1)=>person({skin,c,c2,d,kind,pants,boot:'#5a3f34',bootTop:'#8a6248',hair,hc,face:{mouth:'smile'},k});
 X.a=K('#e0574a','#ffe2b0','#a3332a','overall','#39598f',bun,'#2a2024','#c98a5c',.86);X.b=K('#7fae3c','#fff3d0','#55801f','knit','#4a4358',curls,'#e8b040','#ffd9b8',.95);X.c=K('#f4a6c0','#ffffff','#c96a8c','knit','#5a5a94',bun,'#7a3b2a','#8a5a3c',.84);X.d=K('#ff9d3c','#ffffff','#c46a14','stripe','#3f4458',curls,'#4a2c20','#f1bd92',.86);X.e=K('#4fc3c9','#ffffff','#2a8a90','zip','#7a4a2a',curls,'#1c1416','#a86a42',.95);X.f=K('#ffd84a','#e8443a','#c9a01f','stripe','#2f6fd0',bun,'#c25f1c','#ffe0c4',.84);X.g=K('#5b7fe0','#ffffff','#2f4c94','shirt','#7a4a2a',curls,'#e0762a','#ffd9b8',.86);X.h=K('#ffffff','#5a9e6f','#9fb8a8','stripe','#3a5a8c',bun,'#1c1416','#6b4530',.95);X.i=K('#b05fd0','#ffe2b0','#7a3a94','zip','#e8dcc4',curls,'#2a2024','#c98a5c',1);X.j=K('#e8443a','#ffffff','#a32a22','knit','#3f4458',bun,'#f0c060','#ffe0c4',.95);for(const k in X)s.add(X[k].root);
 const G=(x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;W.add(g);return g},ball=(g,r,c,x,y,z)=>add(g,new THREE.SphereGeometry(r,20,14),M(c),x,y,z);
 const TW=buildTown(W,win),A=1.1;
 const R=(x,z,o)=>TW.house({x,z,ry:-A,...o}),Lf=(x,z,o)=>TW.house({x,z,ry:A,...o});
 // right side
 R(9.3,-3,{w:9,fl:3,wall:'#f2a65a',roof:'side',rc:'#b5483a',shut:'#2f7d6b',dorm:[-2.2,2.2],shop:{t:'BAKERY',c:'#2f6b62',aw:'#e8443a'},boxes:['1:0','1:1'],ch:3,quoin:1});
 R(9.0,-12.2,{w:7.6,fl:4,wall:'#c4604a',kind:'brick',roof:'flat',rc:'#4a5a8c',arch:'#f3e2c6',belt:1,bay:{x:-1.75,c:'#3d7f8c'},skip:['1:0','2:0','3:0'],door:'#1f5f8a',dx:1.9,n:2});
 H.b=R(9.4,-21.6,{w:9,fl:3,wall:'#fff0d2',roof:'front',rc:'#4d6a9c',timber:'#7a4a30',shop:{t:'BOOKS',c:'#8a3f5c',aw:'#3f7fd8'},n:3,ww:1.15,balc:null,ch:-2.6});
 R(9.2,-31.5,{w:8.4,fl:4,wall:'#8fc7d8',kind:'plank',roof:'mansard',rc:'#59647f',dorm:[-2,2],shut:'#ffffff',ped:1,door:'#e8443a',balc:{x:0,f:2,w:4.4,c:'#2b2f45'}});
 R(9.4,-41,{w:8.6,fl:3,wall:'#f4c84e',roof:'side',rc:'#a8483c',shut:'#c9573c',dorm:[0],ch:-2.5,ivy:-1});
 // left side: a house, then the park, then more houses
 H.a=Lf(-9.7,-9.4,{w:9,fl:3,wall:'#f3b7a6',roof:'mansard',rc:'#4f7f78',dorm:[-2.2,2.2],shut:'#6a4f8f',ped:1,door:'#6a4f8f',balc:{x:0,f:1,w:5.2,c:'#2f6b62'},skip:['1:0','1:1'],ivy:1,quoin:1});
 Lf(-10.2,-30.5,{w:8.8,fl:4,wall:'#a8cf8e',kind:'plank',roof:'front',rc:'#a8483c',shut:'#ffffff',shop:{t:'FLOWERS',c:'#3f7f4a',aw:'#ff6fae'},boxes:['1:0','1:1','2:0'],ch:2.6});
 Lf(-9.3,-40.5,{w:8.4,fl:3,wall:'#c9a3dc',roof:'flat',rc:'#59647f',arch:'#fff3dc',door:'#2f6b62',boxes:['1:1']});
 // the park
 TW.at(-13.4,0,-20.6,.1);TW.B(13.6,.16,14,'#8fcf6a',0,.04,0,.08);TW.B(2.0,.05,14,'#ecd9b4',2.6,.14,0,.02);for(let i=1;i<8;i++)if(i!==4){TW.B(.9,.95,1.75,i%2?'#4a9f48':'#55ad50',6.4,.6,-7.4+i*1.85,.25)}
 for(const[x,z,k,c]of[[-9.3,-16.4,1.0,1],[-13.4,-17.8,1.35,0],[-9.7,-25.4,1.1,2],[-15,-22.5,1.5,0],[-17,-13.5,1.5,2],[-20,-19,1.7,0]])TW.tree(x,z,k,c);
 // swing
 TW.at(-9.0,0,-20.8,1.1);for(const s of[-1,1])for(const q of[-1,1])TW.Cy(.09,.09,3.9,'#e8443a',s*1.9,1.85,q*.62,q*.32);TW.Cy(.09,.09,4,'#e8443a',0,3.7,0,0,1.5708);H.sw=TW.H4.clone();
 // hills and trees behind the houses
 for(const[x,z,k]of[[-26,-60,9],[-44,-70,14],[27,-64,10],[46,-74,15],[-15,-74,7],[16,-76,7]]){TW.at(x,0,z);TW.S(k,'#8cc96a',0,-k*.35,0,[1.7,1,1.2])}
 for(const[x,z,k,c]of[[-16,-50,1.6,0],[16,-51,1.7,2],[-12.5,-54,1.4,2],[12.5,-56,1.5,0],[-6.8,-47,1.1,1],[6.9,-48,1.1,1]])TW.tree(x,z,k,c);
 for(const[x,z]of[[6.1,-16.8],[-6.3,-14.6],[6.2,-36],[-6.4,-25.6],[6.0,3.2],[-6.2,4.4]])TW.lamp(x,z);for(const[x,z,k,c]of[[6.3,-26.8,.85,0],[-6.4,-35.6,.9,0],[6.3,-7.6,.8,0]]){TW.at(x,0,z);TW.B(1.7,.4,1.7,'#d8ccba',0,.12,0,.06);TW.tree(x,z,k,c)}
 TW.bench(-5.7,-1.2,1.25);TW.bench(5.6,-11.2,-1.2);TW.table(5.5,-21.4,'#3f7fd8');TW.table(5.9,-25,'#3f7fd8');
 // paving: pale walkways by the houses, a darker street in the middle
 for(const d of[-1,1]){TW.at(d*7.4,0,-18);TW.B(5.2,.05,96,'#f6efe2',0,.012,0,0);TW.B(.3,.12,96,'#cbbfac',-d*2.6,.03,0,.03);for(let i=0;i<40;i++)TW.B(5.0,.012,.05,'#ddd2c0',0,.042,-47+i*2.4,0)}
 TW.at(0,0,0);TW.B(300,.02,240,'#9ad273',0,-.03,-40,0);
 // bread stand
 TW.at(5.0,0,-3.8,-1.45);TW.B(2.4,1.05,.8,'#c98a4a',0,.53,0,.04);TW.B(2.6,.1,1.0,'#fff6e4',0,1.08,0);for(const x of[-1.15,1.15])for(const z of[-.35,.4])TW.B(.09,3.3,.09,'#fff6e4',x,1.65,z);TW.awn(0,3.5,-.75,2.7,'#e8443a',1.9);for(let i=0;i<7;i++)TW.S(.18,i%2?'#d99a4e':'#c47f35',-.9+i*.3,1.24,.05+(i%2)*.16,[.85,.7,1.5]);
 // the clock tower gets stone corners, bands, windows and a door
 TW.at(0,0,-53.5);TW.B(6.2,1.1,6.2,'#cfc2ae',0,.55,-2.5,.08);for(const y of[4.9,9.0,14.2])TW.B(5.5,.34,5.5,'#fff3dc',0,y,-2.5,.05);for(const s of[-1,1])for(let i=0;i<20;i++){const q=i%2?1.0:.62;TW.B(q,.54,.16,'#fff3dc',s*(2.5-q/2+.06),1.45+i*.65,.04,.03)}
 for(const s of[-1,1]){TW.B(1.0,2.0,.2,'#fff3dc',s*.95,6.95,.04,.04);TW.B(.66,1.66,.26,'glass',s*.95,6.95,.04,0);TW.B(.08,1.66,.32,'#fff3dc',s*.95,6.95,.04,0);TW.B(.66,.08,.32,'#fff3dc',s*.95,7.1,.04,0);TW.B(1.2,.18,.4,'#fff3dc',s*.95,5.85,.1,.03)}
 TW.B(2.1,3.3,.24,'#fff3dc',0,2.0,.06,.05);TW.B(1.6,2.9,.34,'#8a5230',0,1.85,.06,.04);for(const q of[-.4,.4])TW.B(.55,2.4,.4,'#75431f',q,1.8,.06,.03);TW.S(.1,'#f2b53c',.12,1.7,.3);for(let i=0;i<7;i++)TW.B(.4,.5,.5,'#c9b79c',-2.4+i*.8,14.35,.1,.05);for(const s of[-1,1])TW.S(.34,'#f2b53c',s*2.7,15.75,.1);
 // washing on the balcony line, a ladder and paint for the shutters
 H.a.m&&(()=>{TW.H4.copy(H.a.m);const y=4.1+.3+2.75;TW.Cy(.018,.018,5.0,'#fff8ea',0,y,1.25,0,1.5708,6);[['#ffffff',.8,1.0],['#ff6f8f',.6,.8],['#3f7fd8',.7,1.05],['#ffd23a',.55,.75]].forEach(([c,w,h],i)=>TW.B(w,h,.05,c,-2.1+i*.8,y-h/2,1.25,.02))})();
 TW.finish();
 // dog
 {const g=LG.dog=G(0,0,0),c='#d9954a',w='#fff3e0';box(g,.44,.44,.98,c,0,.64,0,.09);box(g,.36,.1,.6,w,0,.44,.1,.04);g.hd=new THREE.Group();g.hd.position.set(0,.92,.55);g.add(g.hd);box(g.hd,.46,.44,.42,c,0,.1,.02,.09);box(g.hd,.26,.2,.26,w,0,.0,.28,.06);box(g.hd,.12,.09,.06,'#2b2a30',0,.08,.42,.03);for(const q of[-1,1]){box(g.hd,.055,.085,.03,'#2b2a30',q*.13,.17,.228,.012);const e=box(g.hd,.1,.3,.2,'#8a5230',q*.26,.1,-.02,.04);e.rotation.z=q*.18}box(g,.48,.09,.14,'#e8443a',0,.78,.42,.03);g.tl=new THREE.Group();g.tl.position.set(0,.8,-.46);g.add(g.tl);const tl=box(g.tl,.12,.42,.12,c,0,.18,-.08,.05);tl.rotation.x=-.4;g.lg=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([a,b])=>{const q=new THREE.Group();q.position.set(a*.14,.46,b*.35);g.add(q);box(q,.14,.46,.15,c,0,-.21,0,.04);box(q,.15,.1,.18,w,0,-.41,.02,.03);return q})}
 H.swg=new THREE.Group();H.swg.rotation.order='YXZ';W.add(H.swg);for(const q of[-.5,.5]){const c=add(H.swg,new THREE.CylinderGeometry(.025,.025,2.75,8),M('#8b93a6'),q,-1.375,0)}box(H.swg,1.2,.1,.55,'#ffd23a',0,-2.75,0,.03);
 LG.leash=add(W,new THREE.CylinderGeometry(.022,.022,1,8),M('#e8443a'));LG.ball=ball(W,.24,'#ff5a4a',0,.24,0);
 // things people hold
 const hold=(p,i,f)=>{const g=new THREE.Group();g.position.set(0,-.78,0);p.arms[i].add(g);g.visible=false;f(g);return g};
 LG.held=[hold(P.granny,1,g=>{box(g,.42,.3,.6,'#c98a4a',0,-.32,0,.06);const h=add(g,new THREE.TorusGeometry(.24,.03,8,24,3.1416),M('#a8683f'),0,-.2,0);h.rotation.y=1.5708;for(const q of[-.15,.1])ball(g,.13,'#e8443a',0,-.14,q)}),hold(X.a,1,g=>{const c=add(g,new THREE.CylinderGeometry(.17,.2,.34,20),M('#1fb5a8'),0,-.06,.2);const n=add(g,new THREE.CylinderGeometry(.03,.05,.46,10),M('#1fb5a8'),0,0,.52);n.rotation.x=1.1}),hold(P.farmer,1,g=>{const c=add(g,new THREE.ConeGeometry(.12,.34,20),M('#e0a860'),0,-.05,.3);c.rotation.x=1.5708;ball(g,.16,'#ff9ec4',0,-.05,.5)}),hold(P.host,1,g=>{box(g,.36,.42,.26,'#e8c48f',0,-.2,0,.03);for(const q of[-.08,.08]){const b=box(g,.1,.4,.1,'#d99a4e',q,.08,0,.05)}})];
 LG.paper=new THREE.Group();X.e.tor.add(LG.paper);LG.paper.position.set(0,.5,.98);LG.paper.rotation.x=-.25;for(const q of[-1,1]){const a=box(LG.paper,.62,.8,.02,'#f7f3e8',q*.3,0,0,.005);a.rotation.y=q*.25;for(let i=0;i<4;i++)box(LG.paper,.4,.04,.03,'#8b93a6',q*.3,.22-i*.15,.005,.005).rotation.y=q*.25}
 LG.birds=[...Array(6)].map((_,i)=>{const g=G(0,0,0);ball(g,.16,'#ffffff',0,0,0).scale.set(.8,.7,1.9);g.w=[-1,1].map(q=>{const a=new THREE.Group();g.add(a);box(a,.75,.04,.26,'#ffffff',q*.4,0,0,.015);return a});return g})}
const rayT=tex(1024,1024,g=>{for(let i=0;i<22;i++){const a=i/22*6.283,w=.05+.035*Math.sin(i*2.7),q=g.createRadialGradient(512,512,120,512,512,510);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(512,512);g.arc(512,512,512,a-w,a+w);g.fill()}});const rays=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshBasicMaterial({map:rayT,color:'#ffe08a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.5}));rays.position.set(0,21,-89);s.add(rays);
const ham=hammer();s.add(ham);const post=new THREE.Group();s.add(post);streetLamp(post,1.85,4.5,false);
const spk=new THREE.InstancedMesh(rb(1,1,1,.2),new THREE.MeshBasicMaterial({color:'#ffc22a',fog:false}),40);spk.frustumCulled=false;s.add(spk);const sq=(r=>[...Array(40)].map(()=>({a:r()*6.28,v:1.5+r()*3,l:.25+r()*.35,o:r(),z:.03+r()*.05})))(rng(5));
const HZ=t=>11.2+(6.9-t)*4.97;   // where the old man is on the street
const NS=260,sn=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:'#fff'}),NS);sn.frustumCulled=false;s.add(sn);const r=rng(11),sp=[...Array(NS)].map(()=>[r(),r(),r(),.03+r()*.04]);const M4=new THREE.Matrix4(),Q0=new THREE.Quaternion(),UP=V(0,1,0);
const chips=new THREE.InstancedMesh(rb(1,1,1,.2),M('#8d93ad',{fog:false}),40);chips.frustumCulled=false;s.add(chips);const cp=[...Array(40)].map(()=>({p:V((r()-.5)*15,(r()-.5)*13,0),v:V((r()-.5)*9,r()*5,8+r()*10),s:.25+r()*.8,a:r()*6}));
/* acting helpers. people face +z at ry=0 */
const T={b:1.5,c:3.05,c2:3.72,d:4.4,e:5.12,off:4.72};
const put=(k,x,z,ry=0,y=0)=>{const p=P[k]||X[k];p.root.visible=true;p.root.position.set(x,y,z);p.root.rotation.set(0,ry,0);p.b.rotation.set(0,0,0);p.b.position.set(0,0,0);p.head.rotation.set(0,0,0);p.head.scale.setScalar(1);p.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.05));p.legs.forEach(l=>l.rotation.set(0,0,0));return p};
const arm=(p,i,x,z)=>p.arms[i].rotation.set(x,0,(i?1:-1)*z);const pop=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const blinkAt=(t,...a)=>a.some(q=>Math.abs(t-q)<.05);
function act(t,name){for(const k in P)P[k].root.visible=false;
 if(P.kid.prop)P.kid.prop.rotation.y=t*17;
 for(const k in X)X[k].root.visible=false;W.visible=rays.visible=name==='walk';LG.held.forEach(g=>g.visible=name==='walk');
 const old=name==='walk'&&t>=6;ham.visible=spk.visible=old;post.visible=name==='walk'&&t>=T.e;
 if(name==='walk'){const face=(p,k,i,o={})=>p.setFace({mouth:off>.3?'o':'smile',...(off>.3?{eye:'wide'}:blinkAt(t,.5+(i*.37)%2.2)?{eye:'blink'}:{}),...(k==='farmer'?{my:0}:k==='baker'?{my:700}:{}),...(off>.3?{}:o)});
  const off=clamp((t-T.off-.04)/.22),w0=Math.min(t,T.off+.1),still=1-off,u=ease.io(off),jump=Math.sin(clamp((t-T.off-.02)/.24)*3.1416)*.16;
  const up=(p,a,q=1)=>{let d=3.1416-a;d=Math.atan2(Math.sin(d),Math.cos(d))*q;p.root.rotation.y=a+d*u;p.head.rotation.x=lerp(p.head.rotation.x,-.36,u);p.head.rotation.y*=still};   // turn to the lamp, look up
  const walk=(k,x,z,a,v,i,o)=>{const p=put(k,x+Math.sin(a)*v*w0,z+Math.cos(a)*v*w0,a),sc=p.root.scale.y,ph=w0*v*3.1416/(.98*sc)+i*1.9,w=Math.sin(ph)*still;p.legs[0].rotation.x=w*.5;p.legs[1].rotation.x=-w*.5;arm(p,0,-w*.42,.05);arm(p,1,w*.42,.05);p.root.position.y=-.105*sc*w*w+jump;p.b.rotation.z=Math.cos(ph)*.018*still;p.head.rotation.y=.12*Math.sin(t*1.1+i*2);face(p,k,i,o);up(p,a);return p};
  const sit=(k,x,z,a,i,o)=>{const p=put(k,x,z,a,0),sc=p.root.scale.y;p.root.position.y=.63+.25*sc-sc;p.legs.forEach((l,q)=>l.rotation.x=-1.42+Math.sin(w0*4+q*2+i)*.05);face(p,k,i,o);return p};
  const look=(p,d)=>{p.head.rotation.y=lerp(p.head.rotation.y,d,u);p.head.rotation.x=lerp(p.head.rotation.x,-.25,u)};
  // street: few people close to us, seen from behind
  const g=walk('granny',-2.7,5.2,3.1416,.9,0);arm(g,0,.2*still,.1);
  const c=walk('cool',1.2,-1.0,3.1416,1.2,1);arm(c,1,.5*still-.1+Math.sin(w0*6)*.05,.05);const D=LG.dog;D.position.set(-.1+Math.sin(w0*2)*.06,Math.abs(Math.sin(w0*11))*.05*still,c.root.position.z-1.5);D.rotation.y=3.1416+Math.sin(w0*2.2)*.1;D.lg.forEach((l,i)=>l.rotation.x=Math.sin(w0*11+(i===0||i===3?0:3.1416))*.55*still);D.tl.rotation.z=Math.sin(w0*20)*.5;D.hd.rotation.set(-.08+Math.sin(w0*11)*.05-.3*u,Math.sin(w0*2.6)*.3*still,0);
  c.root.updateMatrixWorld(true);D.updateMatrixWorld(true);const A=c.arms[1].localToWorld(V(0,-.76,.1)),B=D.localToWorld(V(0,.84,.38)),l=B.clone().sub(A);LG.leash.position.copy(A).addScaledVector(l,.5);LG.leash.scale.set(1,l.length(),1);LG.leash.quaternion.setFromUnitVectors(UP,l.normalize());
  walk('post',-3.2,-13,3.1416,1.3,2);const kx=-2.4+1.15*w0,kd=walk('kid',-2.4,-9.5,1.5708,1.15,3,{eye:'happy'});LG.ball.position.set(kx+1.05+.2*Math.sin(w0*5),.24+Math.abs(Math.sin(w0*5))*.3*still,-9.4);LG.ball.rotation.z=-w0*5;
  walk('h',1.5,-20,3.1416,1.1,4);walk('i',3.1,-20.1,3.1416,1.1,5);
  // benches
  const e=sit('e',-5.5,-.55,1.35,7);arm(e,0,-1.15,-.1);arm(e,1,-1.15,-.1);e.head.rotation.x=.12;look(e,1.0);const f=sit('farmer',-5.75,-1.9,1.35,8,{eye:'happy',my:0});arm(f,1,-1.55+.3*Math.sin(w0*3),-.35);f.head.rotation.y=.2;look(f,1.0);
  const d=sit('dj',5.5,-11.2,-1.25,9,{eye:'happy'});d.head.rotation.z=Math.sin(w0*9)*.12;arm(d,0,-.9,.05);arm(d,1,-.9,.05);look(d,-1.0);
  // stall
  const b=put('baker',5.9,-3.7,-1.45),h=put('host',3.6,-4.1,1.6);arm(b,0,(-1.25+Math.sin(w0*3)*.12)*still,.05);arm(b,1,-.5*still,.1);face(b,'baker',10);b.head.rotation.x=.06*Math.sin(w0*6);look(b,-1.0);arm(h,1,-.35,.06);arm(h,0,0,.06);face(h,'host',11);h.head.rotation.x=.07*Math.sin(w0*5);up(h,1.5);
  // up on the houses only two people, busy: one hangs the washing, one waters the flowers. A kid on the swing, a reader at the cafe.
  const on=(k,m,x,y,z,a,i,o)=>{const p=put(k,0,0,0,0),v=V(x,y,z).applyMatrix4(m),ry=Math.atan2(m.elements[8],m.elements[10]);p.root.position.copy(v);p.root.rotation.y=ry+a;face(p,k,i,o);return p};
  const lw=on('c',H.a.m,1.5,4.52,.72,-.5,1,{eye:'happy'});arm(lw,0,-2.5+Math.sin(w0*3)*.1,.05);arm(lw,1,-2.3-Math.sin(w0*3)*.1,.05);lw.head.rotation.x=-.2;
  const sg=on('d',H.sw,0,0,0,0,2,{eye:'happy'}),sa=Math.sin(w0*2.6)*.5;H.swg.visible=true;H.swg.position.copy(V(0,3.7,0).applyMatrix4(H.sw));H.swg.rotation.set(0,Math.atan2(H.sw.elements[8],H.sw.elements[10]),0,'YXZ');H.swg.rotation.x=sa;
  {const q=sg.root,s0=q.scale.y,v=V(0,-2.75+.28*s0-s0*1.0,0).applyAxisAngle(V(1,0,0),sa);v.y+=3.7;q.position.copy(v.applyMatrix4(H.sw));q.rotation.set(sa,H.swg.rotation.y,0,'YXZ');sg.legs.forEach(l=>l.rotation.x=-1.45+sa*.5);arm(sg,0,-2.6,-.1);arm(sg,1,-2.6,-.1)}
  const rd2=put('b',7.0,-21.4,-1.57,0),s2=rd2.root.scale.y;rd2.root.position.y=.66+.25*s2-s2;rd2.legs.forEach(l=>l.rotation.x=-1.45);arm(rd2,0,-1.0,0);arm(rd2,1,-1.0,0);face(rd2,'b',6);
  const wt=on('a',window.__H.b.m,0,0,1.1,2.6,4,{eye:'happy'});arm(wt,1,-1.1+Math.sin(w0*3)*.1,0);
  LG.birds.forEach((q,i)=>{const u=t*4.5-i*1.5;q.visible=t<T.off;q.position.set(-9+u*1.0+i*.5,20+(i%3)*1.3+Math.sin(t*2+i)*.3+t*.5,-22-(i%2)*2);q.rotation.y=1.5708;const w=Math.sin(t*15+i*1.7)*.6;q.w[0].rotation.z=-w;q.w[1].rotation.z=w});
  // the one man who still walks, his hammer dragging sparks
  if(old){const ph=(t-6.65)*11.2,bob=Math.abs(Math.cos(ph))*.09,z=HZ(t),L=put('lamp',0,z,3.1416,bob);L.b.rotation.set(-.05,Math.sin(ph)*.09,Math.sin(ph)*.045);L.legs.forEach((l,k)=>l.rotation.x=Math.sin(ph+(k?3.14159:0))*.72);L.head.rotation.set(.12,0,Math.sin(ph)*.05);L.arms[1].rotation.set(Math.sin(ph)*.75,0,.06);
   const g=V(.98,1.12+bob,z+.22),ax=V(.98+Math.sin(t*25)*.02,.27+Math.abs(Math.sin(t*33))*.03,z+1.6).sub(g).normalize(),Z=V(0,1,0);Z.addScaledVector(ax,-Z.dot(ax)).normalize();ham.quaternion.setFromRotationMatrix(M4.makeBasis(ax.clone().cross(Z),ax,Z));ham.position.copy(g);L.root.updateMatrixWorld(true);const a=L.arms[0],pp=a.parent.worldToLocal(g.clone()).sub(a.position).normalize();a.quaternion.setFromUnitVectors(V(0,-1,0),pp);L.setFace({eye:'angry'});
   for(let i=0;i<40;i++){const b=sq[i],k=(t/b.l+b.o)%1,Q=k*b.l,p=V(.98,.05,HZ(t-Q)+1.75).add(V(Math.cos(b.a)*b.v*.5*Q,b.v*Q-5*Q*Q,Math.abs(Math.sin(b.a))*b.v*Q)),q=b.z*Math.max(1-k,1e-4);M4.compose(p,new THREE.Quaternion().setFromAxisAngle(V(.5,.7,.5).normalize(),b.a+Q*14),V(q,q,q));spk.setMatrixAt(i,M4)}spk.instanceMatrix.needsUpdate=true}}
}
const mv=(a,b,k)=>V(...a).lerp(V(...b),k);
const shots=[
 [0,T.c,'walk',(t,k)=>{const e=ease.io(clamp((t-.7)/2.3)),g=.35*k+.65*e;return{p:mv([.5,4.7,20.5],[0,7.4,12],g),t:mv([.0,6.1,-14],[0,10.4,-20],e),f:lerp(60,47,e),r:.015*(1-e),c:[0,0,-12],x:32,back:1}}],
 // still the same street: from a balcony, then the light goes
 [T.c,T.e,'walk',(t,k)=>{const e=.45*k+.55*ease.io(k);return{p:mv([-2.7,6.9,6.6],[-1.9,6.1,3.4],e),t:mv([1.7,3.9,-12],[1.2,4.9,-14],e),f:54,r:lerp(-.03,.01,e),c:[0,0,-5],x:20,back:1,sh:t>T.off?Math.exp(-(t-T.off)*9)*.08:0,snow:ss(T.off,T.off+.3,t)}}],
 [T.e,6,'walk',(t,k)=>{const e=.45*k+.55*ease.out(k);return{p:mv([.3,3.0,13.6],[0,3.9,10.6],e),t:mv([.1,8.8,-20],[0,9.7,-20],e),f:lerp(49,43,e),r:lerp(-.05,.01,e),c:[0,0,-3],x:18,sh:Math.exp(-(t-T.e)*7)*.12+.012,snow:1}}],
 [6,6.9,'walk',(t,k)=>{const e=ease.out(k)*.5+k*.5;return{p:mv([.5,6.6,28.5],[.2,5.7,24.6],e),t:mv([0,2.6,0],[0,2.8,-2],e),f:54,r:lerp(.03,0,e),c:[0,0,4],x:20,snow:1}}],
 [6.9,8,'walk',(t,k)=>{const z=HZ(t),e=ease.s(k);return{p:mv([2.35,.75,z+6.2],[1.75,1.05,z+5.5],e),t:mv([.15,3.1,z-6],[0,3.8,z-6],e),f:56,r:lerp(-.08,.02,e),c:[0,0,z-4],x:15,sh:.006,snow:1}}]];
const CAP=[[.08,.3,'in'],[.3,.56,'this'],[.56,1.46,'world'],[1.54,1.98,'the sun'],[2.0,2.26,'is just'],[2.28,2.58,'a giant'],[2.6,3.05,'lamp'],[3.1,3.72,'everybody'],[3.76,4.38,'needs it'],[4.42,5.1,'but today'],[5.16,5.46,"it's"],[5.48,5.98,'dying'],[6.04,6.42,'and only'],[6.44,6.88,'one man'],[6.94,7.4,'in the city'],[7.44,7.88,'still knew']];const co=CAP.map(c=>over(caption(c[2])));co.forEach(c=>c.children[0].position.y=1-2*.715);const oc=new THREE.OrthographicCamera(-1,1,1,-1,-1,1);
const dark=t=>{if(t<T.off)return 0;if(t<T.off+.07)return 1;if(t<T.off+.13)return .3;if(t<T.e)return .9;for(const[a,d]of[[5.3,.08],[5.52,.12],[5.8,.2],[6.2,.1],[6.44,.14],[7.32,.1]])if(t>a&&t<a+d)return 1;return .66};
window.renderAt=t=>{const q=shots.find(q=>t>=q[0]&&t<q[1])||shots.at(-1),S=q[3](t,(t-q[0])/(q[1]-q[0]));act(t,q[2]);const k=dark(t),h=t<T.off?1:0;su.k_.value=k;su.h_.value=h;su.e_.value=h?1:k>.95?.06:.85;
 const mix=(a,b)=>C(a).lerp(C(b),k);hemi.color.copy(mix('#e4f1ff','#7f97e0'));hemi.groundColor.copy(mix('#e2cdb2','#4c4f8c'));hemi.intensity=lerp(1.9,1.2,k);key.color.copy(mix('#fff3dc','#a9bcff'));key.intensity=lerp(2.75,1.0,k);skyU.a.value.copy(mix('#0a8cf5','#13225c'));skyU.b.value.copy(mix('#a8dcff','#4a63a8'));s.fog.color.copy(skyU.b.value);s.fog.near=70;s.fog.far=220;win.emissiveIntensity=1.25*ss(.4,.7,k);cloudM.color.copy(mix('#ffffff','#7f8fc4'));rays.rotation.z=t*.12;rays.visible=rays.visible&&!!h;halo.visible=!!h;halo.scale.setScalar(62+1.5*Math.sin(t*9));halo.material.opacity=.75;
 const c=V(...S.c);key.target.position.copy(c);if(S.back&&k<.05){hemi.intensity=2.35;key.intensity=3.0;key.color.set('#ffe2a0')}key.position.copy(c).add((S.back?V(-.12,.8,-.6):V(-.55,.9,.72)).normalize().multiplyScalar(40));key.target.updateMatrixWorld();if(sc.right!==S.x){sc.left=sc.bottom=-S.x;sc.right=sc.top=S.x;sc.updateProjectionMatrix()}
 const sh=S.sh||0;cam.position.copy(S.p).add(V(Math.sin(t*113)*sh,Math.cos(t*97)*sh,0));cam.fov=S.f;const dir=S.t.clone().sub(S.p).normalize();cam.up.copy(UP).applyAxisAngle(dir,S.r);cam.lookAt(S.t);cam.updateProjectionMatrix();dome.position.copy(cam.position);
 sn.visible=!!S.snow;if(S.snow){const w=16,o=cam.position.clone().addScaledVector(dir,w*.5),wr=(v,c)=>((v-c+w/2)%w+w)%w+c-w/2;for(let i=0;i<NS;i++){const[a,b,d,z]=sp[i],p=V(wr(b*w+t*.9,o.x),wr(a*w-t*(2+d),o.y),wr(d*w,o.z)),n=p.distanceTo(cam.position),g=p.y<.02||n<1.2?1e-4:z*ss(1.2,7,n)*S.snow;M4.compose(p,Q0,V(g,g,g));sn.setMatrixAt(i,M4)}sn.instanceMatrix.needsUpdate=true}
 const dt=t-T.e;chips.visible=dt>0&&t<6;if(dt>0){for(let i=0;i<40;i++){const d=cp[i],p=V(0,21,-60).add(d.p).addScaledVector(d.v,dt);p.y-=9*dt*dt;M4.compose(p,new THREE.Quaternion().setFromAxisAngle(V(.6,.7,.4).normalize(),d.a+dt*7),V(d.s,d.s*.7,d.s));chips.setMatrixAt(i,M4)}chips.instanceMatrix.needsUpdate=true}
 rd.autoClear=true;rd.render(s,cam);rd.autoClear=false;const ci=CAP.findIndex(c=>t>=c[0]&&t<c[1]);if(ci>=0){const a=clamp((t-CAP[ci][0]+.034)/.12),z=.72+.28*(1+1.9*Math.pow(a-1,3)+.9*(a-1)**2);co[ci].children[0].scale.set(z,z,1);rd.render(co[ci],oc)}};
/* cast line-up picture */
window.sheet=()=>{renderAt(0);const ppl=new Set(Object.values(P).map(p=>p.root));for(const c of s.children)if(!ppl.has(c)&&!c.isLight&&c!==dome&&c!==key.target)c.visible=false;for(const k in P)P[k].root.visible=false;const L=[['post',-3.03,0],['farmer',-1.01,0],['baker',1.01,0],['lamp',3.03,0],['granny',-3.03,1],['host',-1.01,1],['cool',1.01,1],['dj',3.03,1]];cam.position.set(0,1.9,30);const wall=box(s,40,30,.3,'#ffd15c',0,6,-1.2),fl=[0,-3.9].map(y=>box(s,14,.3,1.9,'#fff6e4',0,y-.15,-.1));const sx=0;L.forEach(([k,x,r])=>{const p=put(k,x,0,-x*.06,r?-3.9:0);p.root.scale.setScalar(k==='farmer'?1.0:k==='granny'?.86:.93);p.setFace&&p.setFace(k==='farmer'?{my:0}:{})});const kd=put('kid',0,.95,0,-3.9);
 sc.left=sc.bottom=-9;sc.right=sc.top=9;sc.updateProjectionMatrix();key.target.position.set(0,-1,0);key.position.set(-14,24,30);key.target.updateMatrixWorld();dome.visible=true;cam.position.set(0,-.4,27);cam.up.set(0,1,0);cam.fov=30.5;cam.lookAt(0,-.5,0);cam.updateProjectionMatrix();dome.position.copy(cam.position);rd.autoClear=true;rd.render(s,cam)};
window.ready=true;
/* check sheet: every head close up, front / side / back; i = which half of the cast */
window.audit=i=>{sheet();for(const c of s.children)if(!c.isLight&&c!==dome&&c!==key.target)c.visible=false;const ks=Object.keys(P).slice(i*3,i*3+3);const n=[];ks.forEach((k,r)=>[0,1.5708,3.1416].forEach((a,c)=>n.push([k,c,r,a])));rd.autoClear=true;rd.setScissorTest(true);const w=rd.domElement.width/3,h=rd.domElement.height/3;for(const[k,c,r,a]of n){for(const q in P)P[q].root.visible=false;const p=put(k,0,0,a);p.root.scale.setScalar(k==='kid'?.95:1);key.target.position.set(0,1.5,0);key.position.set(-14,24,30);key.target.updateMatrixWorld();cam.aspect=w/h;cam.position.set(0,2.2,9);cam.up.set(0,1,0);cam.fov=26;cam.lookAt(0,1.62,0);cam.updateProjectionMatrix();dome.position.copy(cam.position);const pr=rd.getPixelRatio();rd.setViewport(c*w/pr,(2-r)*h/pr,w/pr,h/pr);rd.setScissor(c*w/pr,(2-r)*h/pr,w/pr,h/pr);rd.render(s,cam)}};
