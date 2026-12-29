import * as THREE from 'three';
import {V,C,G,rng,clamp,lerp,ss,canvas,toon,mesh,outU,sculpt,sd,smooth} from './engine.js';
import {makeSun,makeSky,makeCity,makeTower,sunU,skyU,IMP,SUN} from './world.js';
const BK=new URLSearchParams(location.search).get('v')==='blocky';
const {shots,pose,face,HIT,caps,makeHero}=BK?await import('./blocky.js'):{...await import('./shots.js'),...await import('./hero.js')};
const W=1080,H=1920;await document.fonts.load('80px Cap');
const rd=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});rd.setSize(W,H,false);document.body.append(rd.domElement);rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFShadowMap;rd.shadowMap.autoUpdate=false;rd.outputColorSpace=THREE.LinearSRGBColorSpace;rd.autoClear=false;
const RT=(w,h,s=0)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:s,depthBuffer:s>0});
const rB=RT(W,H,4),rS=RT(W,H,4),rF=RT(W/2,H/2,4),h1=RT(W/2,H/2),h2=RT(W/2,H/2),q1=RT(W/4,H/4),q2=RT(W/4,H/4),q3=RT(W/4,H/4),rM=RT(W,H);
const bg=new THREE.Scene(),sub=new THREE.Scene(),fx=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,W/H,.05,1500);
const sky=makeSky(),sun=makeSun(),city=makeCity(BK),tower=makeTower();bg.add(sky,city);bg.add(sun);sub.add(tower);
const hero=makeHero({sub,fx,city,tower});hero.root.rotation.y=Math.PI;sub.add(hero.root);G.uSunP.value.copy(SUN);
const mk=()=>{const l=new THREE.DirectionalLight('#fff',Math.PI);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const c=l.shadow.camera;c.left=-3.2;c.right=3.2;c.top=3.2;c.bottom=-3.2;c.near=.5;c.far=40;l.shadow.bias=-.0008;l.shadow.normalBias=.012;return l},L1=mk(),L2=new THREE.DirectionalLight('#fff',Math.PI);sub.add(L1,L1.target);bg.add(L2,L2.target);
/* debris */
const dr=rng(21),ND=90,dg=sculpt(p=>Math.max(sd.box(p,[0,0,0],[.9,.55,.7],.08),(p[0]*.6+p[1]*.7+p[2]*.4)-.55,(-p[0]*.7+p[1]*.3+p[2]*.6)-.5),[-1.1,-1.1,-1.1],[1.1,1.1,1.1],.13);const deb=new THREE.InstancedMesh(dg,toon({color:'#4a5478',bs:.9,ba:.8,bn:.5,rim:2}),ND);{const o=new THREE.InstancedMesh(dg,deb.material,ND);}
const debO=new THREE.InstancedMesh(dg,mesh(dg,deb.material,3).children[0].material,ND);debO.instanceMatrix=deb.instanceMatrix;deb.frustumCulled=debO.frustumCulled=false;deb.castShadow=true;sub.add(deb,debO);
const dp=[...Array(ND)].map((_,i)=>({s:.022+Math.pow(dr(),3)*.12,v:V((dr()-.5)*9,-.5+dr()*5.5,3.5+dr()*8),o:V((dr()-.5)*.7,(dr()-.5)*.9,.05),ax:V(dr()-.5,dr()-.5,dr()-.5).normalize(),w:4+dr()*16}));
/* sparks */
const NS=170,sg=new THREE.BoxGeometry(1,1,1);const sm=new THREE.MeshBasicMaterial({color:C('#ffb347').multiplyScalar(2.4),blending:THREE.AdditiveBlending,transparent:true,depthTest:false});const spk=new THREE.InstancedMesh(sg,sm,NS);spk.frustumCulled=false;fx.add(spk);const sp=[...Array(NS)].map(()=>({v:V((dr()-.5)*13,(dr()-.3)*11,1+dr()*10),l:.18+dr()*.55,w:.006+dr()*.012}));
/* snow / embers / dust */
const N=1500,pg=new THREE.BufferGeometry();{const a=[],b=[];for(let i=0;i<N;i++){a.push(dr(),dr(),dr());b.push(dr())}pg.setAttribute('position',new THREE.Float32BufferAttribute(a,3));pg.setAttribute('r',new THREE.Float32BufferAttribute(b,1))}
const pu={c:{value:V()},box:{value:14},t:G.uT,w:{value:V()},col:{value:C('#fff')},am:{value:1},pr:{value:1}};
const pts=new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:pu,vertexShader:`attribute float r;varying float al;varying float R;uniform vec3 c,w;uniform float box,t,pr;void main(){vec3 p=position*box+w*t*(.6+r)+vec3(sin(t*2.+r*40.)*.2,0.,cos(t*1.7+r*50.)*.2);p=mod(p-c+box*.5,box)+c-box*.5;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float z=-m.z;gl_PointSize=clamp((6.+16.*r*r)*pr/max(z,.15)*1.6,1.2,46.);al=smoothstep(.12,.5,z)*mix(1.,.28,smoothstep(1.6,.4,z));R=r;}`,fragmentShader:`varying float al,R;uniform vec3 col;uniform float am;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q*vec2(1.,1.+R*.5));gl_FragColor=vec4(col*al*am*smoothstep(1.,.35,d),1.);}`}));pts.frustumCulled=false;fx.add(pts);
/* breath */
const puffT=canvas(128,128,(g)=>{const q=g.createRadialGradient(64,64,0,64,64,62);q.addColorStop(0,'#fff');q.addColorStop(.5,'#888');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,128,128)});const puffs=[...Array(12)].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffT,blending:THREE.AdditiveBlending,depthTest:false,transparent:true}));fx.add(s);return s});
/* ---- post ---- */
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qs.add(qm);qm.frustumCulled=false;
const P=(fs,u)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:'varying vec2 u;'+fs});
const run=(m,t)=>{qm.material=m;rd.setRenderTarget(t);rd.render(qs,qc)};
const mBlur=P(`uniform sampler2D a;uniform vec2 d;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/22.);s+=texture2D(a,u+d*float(i)/7.)*g;w+=g;}gl_FragColor=s/w;}`,{a:{value:null},d:{value:new THREE.Vector2()}});
const mCopy=P(`uniform sampler2D a;void main(){gl_FragColor=texture2D(a,u);}`,{a:{value:null}});
const mMix=P(`uniform sampler2D b,s,bb;uniform float bl;void main(){vec4 q=texture2D(s,u);vec3 c=mix(texture2D(b,u).rgb,texture2D(bb,u).rgb,bl);gl_FragColor=vec4(c*(1.-q.a)+q.rgb,1.);}`,{b:{value:rB.texture},s:{value:rS.texture},bb:{value:h1.texture},bl:{value:1}});
const mBright=P(`uniform sampler2D a,f;void main(){vec3 c=texture2D(a,u).rgb+texture2D(f,u).rgb*.6;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.92,1.5,l),1.);}`,{a:{value:rM.texture},f:{value:rF.texture}});
const mRad=P(`uniform sampler2D a;uniform vec2 c;void main(){vec3 s=vec3(0.);float w=0.;vec2 d=(c-u)*.85/28.;vec2 p=u;for(int i=0;i<28;i++){float g=pow(.95,float(i));s+=texture2D(a,p).rgb*g;w+=g;p+=d;}gl_FragColor=vec4(s/w,1.);}`,{a:{value:null},c:{value:new THREE.Vector2(.5,.5)}});
const cc=document.createElement('canvas');cc.width=W;cc.height=H;const cg=cc.getContext('2d'),ct=new THREE.CanvasTexture(cc);ct.colorSpace=THREE.NoColorSpace;
const mFin=P(`uniform sampler2D a,f,bl,sh,cap;uniform float shaft,flash,inv,t,speed,vig,capA;uniform vec2 sk,ctr;uniform vec3 tint;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*7.13)*43758.5453);}
 vec3 kuw(vec2 q){vec2 px=vec2(1./1080.,1./1920.);vec3 best=vec3(0.);float bw=0.;for(int k=0;k<4;k++){vec2 s=vec2(k==0||k==2?-1.:1.,k<2?-1.:1.);vec3 m=vec3(0.),v=vec3(0.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 c=min(texture2D(a,q+px*s*vec2(float(i),float(j))*1.35).rgb,3.);m+=c;v+=c*c;}m/=9.;v=abs(v/9.-m*m);float w=1./(1e-5+pow(dot(v,vec3(1.))*60.,2.5)+.0004);best+=m*w;bw+=w;}return best/bw;}
 void main(){vec2 q=u+sk;vec3 c=mix(texture2D(a,q).rgb,kuw(q),.75);c+=texture2D(f,q).rgb;c+=texture2D(bl,q).rgb*.3;c+=texture2D(sh,q).rgb*shaft*.8;
 vec2 dd=(u-ctr)*vec2(1.,1.78);float an=atan(dd.y,dd.x),r=length(dd);float ln=smoothstep(.72,.9,h(vec2(floor(an*95.),floor(t*30.))-t*7.13))*smoothstep(.42,.95,r+.2*h(vec2(floor(an*95.),3.)));c=mix(c,vec3(1.,.93,.82),ln*speed*.6);
 c*=tint;c*=1.-vig*smoothstep(.35,1.05,length((u-.5)*vec2(1.,1.15)))*.55;
 c=mix(c,1.-(.28*exp(-(c-.72)/.28)),step(.72,c));c=pow(max(c,0.),vec3(1./2.2));
 float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12);c=mix(c,mix(vec3(.17,.03,.12),vec3(1.,.93,.74),smoothstep(.43,.47,l)),inv);c=mix(c,vec3(1.,.96,.84),flash);
 c+=(h(u*vec2(1080.,1920.))-.5)*.045;vec4 k=texture2D(cap,u);c=mix(c,k.rgb/max(k.a,.001),k.a*capA);gl_FragColor=vec4(c,1.);}`,
 {a:{value:rM.texture},f:{value:rF.texture},bl:{value:q1.texture},sh:{value:q3.texture},cap:{value:ct},shaft:{value:0},flash:{value:0},inv:{value:0},t:{value:0},speed:{value:0},vig:{value:1},capA:{value:0},sk:{value:new THREE.Vector2()},ctr:{value:new THREE.Vector2(.5,.5)},tint:{value:C('#fff')}});
ct.premultiplyAlpha=true;
let capOn=null;const caption=(s,k)=>{cg.clearRect(0,0,W,H);capOn=s;if(!s)return;const pop=clamp(k/.12),sc=.8+.2*(1+1.6*Math.pow(pop-1,3)+.6*Math.pow(pop-1,2));cg.save();cg.translate(W/2-20,H*.735);cg.scale(sc,sc);cg.rotate(-.02);cg.font='104px Cap';cg.textAlign='center';cg.lineJoin='round';cg.lineWidth=26;cg.strokeStyle='#1f1026';cg.strokeText(s,0,8);cg.lineWidth=20;cg.strokeText(s,0,0);cg.fillStyle='#fff3d6';cg.fillText(s,0,0);cg.restore();ct.needsUpdate=true};
const M=new THREE.Matrix4(),Q=new THREE.Quaternion();
window.renderAt=(t,ov={})=>{const sh=shots.find(s=>t>=s.a&&t<s.b)||shots.at(-1),k=(t-sh.a)/(sh.b-sh.a);G.uT.value=t;
 const Po=ov.pose||pose(t),Fa=ov.face||face(t);
 const w0=sh.f(t,k,{eye:V(0,1.8,0)}).wind;const wl=V(-w0[0],w0[1],-w0[2]); // world→hero local
 wl.multiplyScalar(1+.15*Math.sin(t*5));hero.pose(Po,t,wl,Fa);hero.root.updateMatrixWorld(true);const eye=V(0,.01,.3).applyMatrix4(hero.head.matrixWorld);
 const S=Object.assign(sh.f(t,k,{eye}),ov.shot||{}),p=S.pal,p0=S.pal0||p;
 cam.position.copy(S.pos);cam.fov=S.fov;cam.up.set(Math.sin(S.roll||0),Math.cos(S.roll||0),0);if(S.tgt.x-S.pos.x<-2&&sh.name==='03_strike')cam.up.set(-Math.sin(S.roll)*.5,Math.cos(S.roll),Math.sin(S.roll)*.8);cam.lookAt(S.tgt);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 const LC=c=>C(c);G.uSh.value.copy(LC(p0.sh));G.uShSkin.value.copy(LC(p0.skin));G.uKey.value.copy(LC(p0.key));G.uRim.value.copy(LC(p.rim)).multiplyScalar(S.gold?1.1:.9);G.uFog.value.copy(LC(p.fog));G.uWin.value=p0.win;G.uCloudHi.value.copy(LC(p.hi));G.uCloudLo.value.copy(LC(p.lo));skyU.a.value.copy(LC(p.a));skyU.b.value.copy(LC(p.b));skyU.c.value.copy(LC(p.c));skyU.glow.value=S.glow||0;
 G.uWave.value=S.wave||-50;const post=t>HIT;
 G.uRimDir.value.copy(SUN).sub(V(0,1.5,0)).setY(sh.name==='05_dawn'?4:2).normalize().transformDirection(cam.matrixWorldInverse);
 G.uPt.value.copy(IMP).add(V(0,-.1,.35));G.uPtCol.value.set(post?'#ffc46a':'#ff7a34').multiplyScalar((S.pt||0)*(.9+.1*Math.sin(t*31)));G.uPtR.value=post?2.6:1.25;
 if(S.ptPos){G.uPt.value.copy(S.ptPos);G.uPtCol.value.set(S.ptCol||'#ffb44e').multiplyScalar(S.pt);G.uPtR.value=S.ptR||2}G.uHF.value=S.hf??1;if(S.dim)G.uKey.value.multiplyScalar(S.dim);{const e=S.ext||3.2,c=L1.shadow.camera;if(c.right!==e){c.left=c.bottom=-e;c.right=c.top=e;c.updateProjectionMatrix()}}const kd=V(...S.key).normalize();for(const[l,d]of[[L1,14],[L2,14]]){l.target.position.copy(S.focus||V(0,1,0));l.position.copy(kd).multiplyScalar(d).add(l.target.position);l.target.updateMatrixWorld()}sunU.uL.value.set(-.5,.65,.6).normalize();
 const dt=t-HIT;sunU.uEmber.value=.8+.2*Math.sin(t*6);if(S.ember!=null)sunU.uEmber.value=S.ember;sunU.uCr.value=dt>0?.2+dt*26:0.001;sunU.uIgn.value=dt>.1?ss(.1,1.0,dt)*84-4:-9;
 tower.glass.color.set(sh.name==='05_dawn'?'#ffd98a':'#8fa3c4');
 {const dg=sh.name==='02_eyes'?ss(.45,1,k):sh.name==='03_strike'?1:sh.name==='04_relight'?1-k:0;sunU.uA.value.set('#51607f').lerp(C('#7d3a4e'),dg);sunU.uB.value.set('#242b4a').lerp(C('#34102a'),dg);deb.material.color.set('#4a5478').lerp(C('#6b3a52'),dg)}for(const c of sky.clouds)c.lookAt(cam.position);
 deb.visible=debO.visible=dt>0;spk.visible=dt>0;if(dt>0){const slow=dt<.1?dt*.35:.035+(dt-.1);for(let i=0;i<ND;i++){const d=dp[i],T=slow;const q=IMP.clone().add(d.o).addScaledVector(d.v,T*(1.15-.2*T));q.y-=4.6*T*T;let s=d.s*Math.min(1,T*30);if(q.y<.03&&Math.abs(q.x)<1.7&&q.z>-1.5&&q.z<6)q.y=.03;Q.setFromAxisAngle(d.ax,d.w*T);M.compose(q,Q,V(s,s,s));deb.setMatrixAt(i,M)}deb.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NS;i++){const d=sp[i],T=slow,life=clamp(1-T/d.l);const q=IMP.clone().addScaledVector(d.v,T*(1-.5*T));q.y-=4*T*T;const v=d.v.clone();v.y-=8*T;const L=v.length();Q.setFromUnitVectors(V(0,0,1),v.normalize());M.compose(q,Q,V(d.w*life,d.w*life,L*.03*life+.0001));spk.setMatrixAt(i,M)}spk.instanceMatrix.needsUpdate=true}
 const wide=S.wide||sh.name==='04_relight'||(sh.name==='01_wide'&&k<.6);pu.c.value.copy(cam.position).add(S.tgt.clone().sub(S.pos).normalize().multiplyScalar(wide?30:4));pu.box.value=wide?70:10;pu.pr.value=wide?9:1.6;pu.w.value.set(w0[0]*2.2,post?1.2:-1.5,w0[2]*2.2);pu.col.value.set(post?'#ffbe5c':sh.name==='01_wide'?'#dfe8ff':'#ffb48a').multiplyScalar(post?1.3:.75);pu.am.value=(S.snow||0);if(S.snowCol)pu.col.value.set(S.snowCol).multiplyScalar(.75);
 puffs.forEach((s,i)=>{const a=((t-1.4)/.62+i/12)%1,on=S.breath&&t>1.45;s.visible=!!on;const mo=V(.0,-.37,.62).applyMatrix4(hero.head.matrixWorld);s.position.copy(mo).add(V((i%5-2)*.03*a-.12*a,-.08*a+(i%3)*.03*a,-.28*a));const z=.05+.2*a;s.scale.set(z,z,1);s.material.color.set('#7d86b8').multiplyScalar(.16*(1-a)*Math.min(1,a*6))});
 // render
 rd.shadowMap.needsUpdate=true;rd.setClearColor(0,0);const cl=(r,s)=>{rd.setRenderTarget(r);rd.clear();rd.render(s,cam)};
 cl(rS,sub);cl(rB,bg);cl(rF,fx);
 const bl=S.blur;mCopy.uniforms.a.value=rB.texture;run(mCopy,h1);for(let i=0;i<2;i++){const r=bl*3.2*(i?.6:1);mBlur.uniforms.a.value=h1.texture;mBlur.uniforms.d.value.set(r/540,0);run(mBlur,h2);mBlur.uniforms.a.value=h2.texture;mBlur.uniforms.d.value.set(0,r/960);run(mBlur,h1)}mMix.uniforms.bl.value=clamp(bl*1.2);run(mMix,rM);
 run(mBright,q1);for(const r of[5,14]){mBlur.uniforms.a.value=q1.texture;mBlur.uniforms.d.value.set(r/270,0);run(mBlur,q2);mBlur.uniforms.a.value=q2.texture;mBlur.uniforms.d.value.set(0,r/480);run(mBlur,q1)}
 const sc=(post&&sh.name==='03_strike'?IMP:SUN).clone().project(cam);mRad.uniforms.c.value.set(sc.x*.5+.5,sc.y*.5+.5);mRad.uniforms.a.value=q1.texture;run(mRad,q2);mRad.uniforms.a.value=q2.texture;run(mRad,q3);
 const f=mFin.uniforms;f.t.value=Math.round(t*30)/30;f.shaft.value=S.shaft||0;f.speed.value=S.speed||0;const hc=IMP.clone().project(cam);f.ctr.value.set(sh.name==='03_strike'?hc.x*.5+.5:.5,sh.name==='03_strike'?hc.y*.5+.5:.55);
 const fr=Math.round(dt*30);f.inv.value=fr===0?1:0;f.flash.value=fr===1?.85:fr===2?.4:fr===3?.12:(S.flash||0);let sk=dt>=0?Math.exp(-dt*5.5)*.02:0;if(sh.name==='04_relight')sk+=.004*(1-k);sk+=S.shake||0;f.sk.value.set(Math.sin(t*97)*sk,Math.cos(t*83)*sk*.7);
 let cp=ov.nocap?null:sh.cap,ca=sh.a+.12;if(caps&&!ov.nocap){const c=caps.filter(c=>t>=c[0]&&t<c[1]).at(-1);cp=c?.[2];ca=c?.[0]}caption(cp,t-ca);f.capA.value=cp&&t>=ca?1:0;run(mFin,null);return sh.name};
window.sheet=(i)=>{const neu={open:.9,px:0,py:0,mw:.11,mh:.02,teeth:0,browA:0,browIn:0,browY:.1,refl:0},F=[neu,neu,neu,{...neu,open:1.2,mw:.09,mh:.13,browA:.3,browY:.9,iris:.8},{...face(2.4),refl:0},{...face(4.95),refl:0},{...face(2.75),refl:0}][i];const st={...pose(4.95),lean:0,twist:0,side:0,head:[0,0,0],vel:0};const a=[0,1.5,.75,.35,.35,.35,.35][i],full=i<3,d=full?5.6:2.1,y=full?1.12:1.86;
 return window.renderAt(4.95,{nocap:1,pose:st,face:F,shot:{pos:V(Math.sin(-a)*d,y+.05,-Math.cos(a)*d),tgt:V(0,y,-.0),fov:full?27:26,roll:0,key:[-4,6,-6],pal:{...shots[0].f(0,0,{}).pal},wave:-50,blur:8,snow:0,wind:[.3,0,.4],gold:0}})};
window.ready=true;
