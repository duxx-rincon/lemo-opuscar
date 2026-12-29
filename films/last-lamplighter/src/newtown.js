// The town of the film: one street, the same in every scene. Fills W, hangs the lantern sun, builds the tower at the end.
import {buildTown,wallTex} from './houses.js';
import {oldLamp,oldTower} from './oldlamp.js';
export function newTown(W,win,sun,H={}){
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
 for(const[x,z,k]of[[-34,-110,13],[-60,-120,20],[35,-112,14],[62,-125,21],[-20,-128,10],[22,-130,10]]){TW.at(x,0,z);TW.S(k,'#8cc96a',0,-k*.35,0,[1.7,1,1.2])}
 for(const[x,z,k,c]of[[-19,-88,2.2,0],[19,-88,2.2,2],[-13.5,-82,1.7,1],[13.5,-82,1.7,1],[-6.3,-46,.9,1],[6.3,-46,.9,1],[-6.3,-66,.9,0],[6.3,-56,.9,0]])TW.tree(x,z,k,c);
 for(const[x,z]of[[6.1,-16.8],[-6.3,-14.6],[6.2,-36],[-6.4,-25.6],[6.0,3.2],[-6.2,4.4]])TW.lamp(x,z);for(const[x,z,k,c]of[[6.3,-26.8,.85,0],[-6.4,-35.6,.9,0],[6.3,-7.6,.8,0]]){TW.at(x,0,z);TW.B(1.7,.4,1.7,'#d8ccba',0,.12,0,.06);TW.tree(x,z,k,c)}
 TW.bench(-5.7,-1.2,1.25);TW.bench(5.6,-11.2,-1.2);TW.table(5.5,-21.4,'#3f7fd8');TW.table(5.9,-25,'#3f7fd8');
 // paving: pale walkways by the houses, a darker street in the middle
 for(const d of[-1,1]){TW.at(d*7.4,0,-26);TW.B(5.2,.05,112,'#f6efe2',0,.012,0,0);TW.B(.3,.12,112,'#cbbfac',-d*2.6,.03,0,.03);for(let i=0;i<46;i++)TW.B(5.0,.012,.05,'#ddd2c0',0,.042,-55+i*2.4,0)}
 TW.at(0,0,0);TW.B(420,.02,340,'#9ad273',0,-.03,-90,0);
 // bread stand
 TW.at(5.0,0,-3.8,-1.45);TW.B(2.4,1.05,.8,'#c98a4a',0,.53,0,.04);TW.B(2.6,.1,1.0,'#fff6e4',0,1.08,0);for(const x of[-1.15,1.15])for(const z of[-.35,.4])TW.B(.09,3.3,.09,'#fff6e4',x,1.65,z);TW.awn(0,3.5,-.75,2.7,'#e8443a',1.9);for(let i=0;i<7;i++)TW.S(.18,i%2?'#d99a4e':'#c47f35',-.9+i*.3,1.24,.05+(i%2)*.16,[.85,.7,1.5]);
 oldLamp(sun);sun.position.set(0,76,-138);sun.scale.setScalar(2.05);oldTower(TW,W,-84,wallTex);TW.at(0,0,-96);TW.B(60,.05,46,'#f3ead6',0,.03,0,0);
 R(9.3,-51,{w:8.8,fl:4,wall:'#e88f86',kind:'plank',roof:'front',rc:'#59647f',shut:'#2b4a6a',door:'#f2b53c',boxes:['1:0']});R(9.2,-61,{w:8.6,fl:3,wall:'#a8cf8e',roof:'mansard',rc:'#7a4a5a',dorm:[-2,2],shut:'#ffffff',shop:{t:'TOYS',c:'#c9483c',aw:'#ffd23a'}});R(9.4,-71,{w:8.8,fl:4,wall:'#b8683f',kind:'brick',roof:'flat',rc:'#59647f',arch:'#f3e2c6'});
 Lf(-9.3,-50.5,{w:8.6,fl:4,wall:'#f4c84e',roof:'side',rc:'#a8483c',shut:'#2f6b62',dorm:[-2,2]});Lf(-9.4,-60.5,{w:8.8,fl:3,wall:'#fff0d2',roof:'front',rc:'#4d6a9c',timber:'#7a4a30',n:3,ww:1.15,shop:{t:'TEA',c:'#2f6b62',aw:'#3f7fd8'}});Lf(-9.3,-70.5,{w:8.6,fl:4,wall:'#8fc7d8',roof:'mansard',rc:'#59647f',dorm:[-2,2],shut:'#ffffff'});

 // washing on the balcony line, a ladder and paint for the shutters
 H.a.m&&(()=>{TW.H4.copy(H.a.m);const y=4.1+.3+2.75;TW.Cy(.018,.018,5.0,'#fff8ea',0,y,1.25,0,1.5708,6);[['#ffffff',.8,1.0],['#ff6f8f',.6,.8],['#3f7fd8',.7,1.05],['#ffd23a',.55,.75]].forEach(([c,w,h],i)=>TW.B(w,h,.05,c,-2.1+i*.8,y-h/2,1.25,.02))})();
 // the other end of the street, behind the camera of the opening
 R(9.3,7.4,{w:8.8,fl:3,wall:'#6fb0a4',kind:'plank',roof:'flat',rc:'#a8483c',shut:'#fff6e4',door:'#e8443a',boxes:['1:0','2:1']});
 R(9.2,16,{w:8.8,fl:3,wall:'#f0b9c4',roof:'mansard',rc:'#59647f',dorm:[-2.2,2.2],shut:'#8a3f5c',shop:{t:'HATS',c:'#4a3f7f',aw:'#8a62c8'},quoin:1});
 R(9.4,25.6,{w:8.8,fl:4,wall:'#b8683f',kind:'brick',roof:'flat',rc:'#4a5a8c',arch:'#f3e2c6',belt:1,door:'#2f6b62'});
 R(9.3,35.4,{w:9,fl:3,wall:'#fff0d2',roof:'side',rc:'#4d6a9c',timber:'#7a4a30',n:3,ww:1.15,dorm:[0],ch:3});
 for(const[x,z,k,c]of[[-13.5,1.5,1.4,0],[-17.5,-1,1.7,2],[-18,4,1.8,0]])TW.tree(x,z,k,c);
 Lf(-9.3,9.9,{w:8.8,fl:3,wall:'#c4604a',kind:'brick',roof:'side',rc:'#59647f',arch:'#f3e2c6',dorm:[-2.2,2.2],door:'#1f5f8a',boxes:['1:0','1:1']});
 Lf(-9.4,19.5,{w:8.8,fl:4,wall:'#f4d88a',roof:'mansard',rc:'#4f7f78',dorm:[-2,2],shut:'#3f7d8c',shop:{t:'FISH',c:'#2b4a6a',aw:'#3fa7c4'}});
 Lf(-9.3,29.2,{w:8.8,fl:3,wall:'#a8cf8e',kind:'plank',roof:'front',rc:'#a8483c',shut:'#ffffff',ped:1,door:'#8a62c8',ivy:1});
 Lf(-9.4,38.8,{w:8.8,fl:4,wall:'#e88f86',roof:'flat',rc:'#59647f',arch:'#fff3dc',belt:1});
 for(const d of[-1,1]){TW.at(d*7.4,0,42);TW.B(5.2,.05,24,'#f6efe2',0,.012,0,0);TW.B(.3,.12,24,'#cbbfac',-d*2.6,.03,0,.03);for(let i=0;i<10;i++)TW.B(5.0,.012,.05,'#ddd2c0',0,.042,-11+i*2.4,0)}
 for(const[x,z]of[[6.1,13.2],[-6.2,16],[6.1,24],[-6.2,27.5],[6.1,35]])TW.lamp(x,z);
 for(const[x,z,k,c]of[[6.4,9.2,.85,1],[-6.4,10.5,.85,0],[6.4,19.5,.9,0],[-6.4,22.5,.9,1],[6.4,30,.9,1],[-6.4,33.5,.9,0],[-5,53,1.7,0],[5,54,1.8,2],[0,57,2.1,1],[-11,52,1.8,2],[11,52,1.9,0],[-17,54,2,1],[17,55,2,0]])TW.tree(x,z,k,c);
 for(const[x,z,k]of[[-30,95,14],[8,105,18],[42,95,15]]){TW.at(x,0,z);TW.S(k,'#8cc96a',0,-k*.35,0,[1.7,1,1.2])}
 TW.finish();return H}
