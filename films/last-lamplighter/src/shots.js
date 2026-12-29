// Shot list for the 5s test. Each shot is independently renderable; time t is global seconds.
import {V,C,G,clamp,lerp,ss,ease} from './engine.js';
export const HIT=2.8;
const key=(ks,t)=>{let i=0;while(i<ks.length-2&&t>=ks[i+1][0])i++;const[a,A]=ks[i],[b,B,e]=ks[i+1];const k=ease[e||'io'](clamp((t-a)/(b-a)));const mix=(x,y)=>Array.isArray(x)?x.map((q,j)=>lerp(q,y[j],k)):typeof x==='object'?Object.fromEntries(Object.keys(x).map(n=>[n,mix(x[n],y[n]??x[n])])):lerp(x,y,k);return mix(A,B)};
const low={hip:[0,.93,0],lean:.18,twist:-.1,side:0,head:[-.1,.1,0],ham:{p:[-.05,1.02,.42],ang:1.2,roll:-.2,yaw:-.5},slide:.45,fL:[.17,0,.16,0,0],fR:[-.2,0,-.2,0,0]};
const up={hip:[.03,.95,-.06],lean:-.08,twist:-.25,side:-.05,head:[-.12,.2,0],ham:{p:[-.3,1.35,.3],ang:-.5,roll:.12,yaw:0},slide:.4,fL:[.17,0,.16,0,0],fR:[-.2,0,-.24,0,0]};
const wind={hip:[.02,.88,-.16],lean:-.2,twist:-.42,side:-.08,head:[.16,.42,.05],ham:{p:[-.36,1.6,.14],ang:-2.0,roll:.1,yaw:0},slide:.3,fL:[.18,.0,.24,0,0],fR:[-.24,0,-.3,0,0]};
const wind2={hip:[.0,.83,-.24],lean:-.3,twist:-.5,side:-.1,head:[.24,.48,.06],ham:{p:[-.37,1.55,.06],ang:-2.3,roll:.1,yaw:0},slide:.3,fL:[.18,.2,.36,0,-.35],fR:[-.24,0,-.32,0,0]};
const over={hip:[0,.9,.06],lean:.05,twist:-.1,side:0,head:[.0,.1,0],ham:{p:[-.16,1.78,.42],ang:-.55,roll:.05,yaw:0},slide:.3,fL:[.18,.04,.44,0,-.1],fR:[-.24,0,-.3,0,.1]};
const hit={hip:[0,.8,.24],lean:.36,twist:.1,side:0,head:[-.3,-.05,0],ham:{p:[0,1.24,.62],ang:.87,roll:0,yaw:0},slide:.36,fL:[.18,0,.5,0,0],fR:[-.24,.06,-.34,0,.45]};
const rec={hip:[0,.88,.02],lean:-.1,twist:0,side:.05,head:[-.1,0,0],ham:{p:[-.12,1.22,.42],ang:.1,roll:.1,yaw:0},slide:.4,fL:[.18,0,.3,0,0],fR:[-.24,0,-.3,0,0]};
const awe={hip:[0,.95,0],lean:-.04,twist:.12,side:.03,head:[-.1,-.1,.03],ham:{p:[-.27,.96,.42],ang:.08,roll:.16,yaw:0},slide:.3,fL:[.19,0,.12,0,0],fR:[-.2,0,-.1,0,0]};
const awe2={...awe,hip:[0,.965,0],lean:-.1,head:[-.2,-.04,-.03]};
export const pose=t=>{const p=key([[0,low],[.35,low],[.85,up,'io'],[1.3,wind,'back'],[2.0,wind,'s'],[2.58,wind2,'io'],[2.70,over,'in'],[HIT,hit,'out'],[2.93,hit],[3.25,rec,'out'],[4.1,awe,'io'],[5,awe2,'s']],t);
  const tr=ss(1.3,2.4,t)*(1-ss(2.55,2.65,t));p.ham.ang+=Math.sin(t*61)*.012*tr;p.ham.p[1]+=Math.sin(t*73)*.004*tr;p.head[2]+=Math.sin(t*67)*.01*tr;p.ham.slide=p.slide;p.vel=t>2.6&&t<HIT?1:0;return p};
const blink=(t,a)=>{const d=Math.abs(t-a);return d<.09?clamp(d/.07,.06,1):1};
const F={effort:{open:.8,px:.15,py:0,mw:.13,mh:.035,teeth:2,browA:-.22,browIn:.5,browY:-.3,strain:.5,squint:.4,refl:.8},
 fear:{open:1.02,px:.12,py:.1,mw:.10,mh:.05,teeth:0,browA:.28,browIn:.2,browY:.35,strain:0,squint:0,refl:1,iris:.86,pupil:.8},
 rage:{open:.72,px:.12,py:0,mw:.185,mh:.075,teeth:2,browA:-.42,browIn:1,browY:-.75,strain:1,squint:.8,refl:1,iris:.92,pupil:.75},
 roar:{open:.95,px:.1,py:0,mw:.17,mh:.14,teeth:1,browA:-.42,browIn:1,browY:-.5,strain:1,squint:.4,refl:1},
 awe:{open:1.12,px:-.05,py:.25,mw:.13,mh:.075,teeth:0,browA:.18,browIn:0,browY:.85,strain:0,squint:0,refl:1,gold:1,smile:.4,pupil:.7},
 smile:{open:.88,px:-.05,py:.2,mw:.19,mh:.075,teeth:1,browA:.12,browIn:0,browY:.55,strain:0,squint:.5,refl:1,gold:1,smile:1.25,pupil:.75}};
const fl=(t,ks)=>{let o=key(ks,t);let i=0;while(i<ks.length-1&&t>=ks[i+1][0]-.04)i++;const s=ks[i][1];return{...o,teeth:s.teeth,gold:s.gold}};
export const face=t=>{const f=fl(t,[[0,F.effort],[1.4,F.fear],[1.75,F.fear],[1.95,F.rage,'out'],[2.6,F.rage],[2.72,F.roar,'out'],[3.2,F.roar],[4.1,F.awe],[4.45,F.awe],[4.72,F.smile,'io'],[5,F.smile]]);f.blink=blink(t,1.78)*blink(t,4.42);return f};
const COLD={a:'#1f2d58',b:'#6681ad',c:'#cfd9e8',sh:'#4a5c9a',skin:'#80598f',key:'#e6eeff',rim:'#ff9a55',fog:'#a9bbd6',hi:'#eef3ff',lo:'#6c80ad',win:.25};
const NIGHT={a:'#0d1636',b:'#28407a',c:'#6b7fb0',sh:'#3a4688',skin:'#74488a',key:'#bccbf5',rim:'#ff8440',fog:'#56699c',hi:'#8fa2d2',lo:'#33457c',win:1};
const DANGER={a:'#23060f',b:'#7a1a1f',c:'#dd5a34',sh:'#5e2448',skin:'#7c2f55',key:'#ffc9a4',rim:'#ffa04a',fog:'#a83a30',hi:'#ff8a58',lo:'#6e1c2a',win:.8};
const GOLD={a:'#4b3a94',b:'#f0785a',c:'#ffd48a',sh:'#8d5a96',skin:'#96507c',key:'#fff0c4',rim:'#ffd27a',fog:'#ffb27a',hi:'#fff0c8',lo:'#d07a8c',win:1.4};
export const pal=(p,q,k)=>Object.fromEntries(Object.keys(p).map(n=>[n,typeof p[n]==='number'?lerp(p[n],q[n],k):C(p[n]).lerp(C(q[n]),k)]));
const mv=(a,b,k)=>V(...a).lerp(V(...b),k);
export const shots=[
 {name:'01_wide',a:0,b:1.4,cap:'The sun was dying.',f(t,k,h){const e=.72*ease.io(clamp(k*1.06))+.28*ease.s(clamp(k*.75+.12))/ease.s(.87),p=mv([-7,-13,80],[1.15,1.75,7.4],e);p.x+=Math.sin(e*3.14)*-3;p.y+=Math.sin(e*3.14)*5;return{pos:p,tgt:mv([0,3,-21],[.0,1.75,-1.2],ss(.2,1,e)),fov:lerp(52,37,e),roll:lerp(-.09,.02,e),pal:pal(COLD,COLD,0),key:[-6,9,7],blur:lerp(.5,.9,e),wind:[.9,0,.35],pt:1.5,shaft:.08,snow:1,speed:ss(.25,.5,k)*ss(.85,.6,k)*.5}}},
 {name:'02_eyes',a:1.4,b:2.3,f(t,k,h){const e=ease.s(k),H=h.eye;return{pos:H.clone().add(mv([.36,-.10,-1.25],[.10,-.02,-.82],e)),tgt:H.clone().add(V(0,-.015,0)),fov:31,roll:lerp(.1,.03,e),pal:pal(NIGHT,DANGER,ss(.45,1,k)),key:[-5,7,-5],blur:4,wind:[.8,0,.3],pt:1.05,shaft:0,snow:.8,breath:1,glow:.4}}},
 {name:'03_strike',a:2.3,b:3.2,f(t,k,h){const q=ss(2.3,2.75,t),a=ease.out(clamp((t-HIT)/.3));const p=mv([3.5,.45,2.0],[3.3,.55,1.55],q).lerp(V(2.9,.8,1.75),a);return{pos:p,tgt:mv([0,1.42,.12],[0,1.5,.02],q).lerp(V(0,1.55,-.5),ss(2.6,2.77,t)).lerp(V(0,1.6,-.45),a),fov:lerp(43,39,q)+a*3,roll:lerp(.06,-.07,q)-a*.05,pal:pal(DANGER,GOLD,ss(HIT,3.15,t)*.6),key:[7,8,4],blur:1.6,wind:t<HIT?[-.1,0,.45]:[-.1,.25,lerp(.45,1.25,ss(HIT,HIT+.14,t))],pt:t<HIT?1.5:2.2,shaft:t>HIT?.3:.04,snow:.8,speed:ss(2.6,2.68,t)*ss(2.95,2.82,t),glow:.45}}},
 {name:'04_relight',a:3.2,b:4.1,f(t,k,h){const e=.45*ease.out(k)+.55*k;return{pos:mv([-24,7,38],[-50,25,70],e),tgt:mv([-2,2,-14],[0,-5,-10],e),fov:48,roll:lerp(-.12,-.03,e),pal:pal(DANGER,GOLD,ss(0,.55,k)),pal0:pal(NIGHT,NIGHT,0),key:[-1,3.2,-4],wave:lerp(18,230,ease.in(clamp(k*1.15))*.4+.6*k),blur:.35,wind:[0,.3,1.2],pt:1.5,shaft:.3,snow:.5,glow:.45}}},
 {name:'05_dawn',a:4.1,b:5.01,cap:'So he hit it.',f(t,k,h){const e=ease.out(k);return{pos:mv([-1.75,1.05,-3.5],[-1.1,1.4,-2.75],e),tgt:mv([.05,1.35,.1],[.07,1.52,0],e),fov:36,roll:lerp(-.08,.02,e),pal:pal(GOLD,GOLD,0),key:[-3,3.4,-6],wave:400,blur:2.6,wind:[.8,.15,.42],pt:0,shaft:.0,snow:.7,glow:0,gold:1}}}];
