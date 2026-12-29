// The big tower of the climbing scenes, dressed like the old stone tower at the end of the street.
import * as THREE from 'three';
import {M,add,box,rb} from './clean.js';
import {clockFace} from './oldlamp.js';
export function dressTower(TW,HT,win){
 const st='#efe0c2',st2='#d9c6a2',dk='#a98f6b',gd='#f2b53c';
 // stone corners, bands and brackets under the roof
 for(const y of[20,64,108,152,HT+2])box(TW,19,.9,19,st,0,y,0,.15);
 for(const x of[-9,9])for(const z of[-9,9]){const n=Math.floor((HT+13)/2.4),m=new THREE.InstancedMesh(rb(1.5,1.5,1.5,.12),M(st),n);for(let i=0;i<n;i++)m.setMatrixAt(i,new THREE.Matrix4().makeTranslation(x,1.4+i*2.4,z));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;TW.add(m)}
 for(const z of[-1,1])for(let i=0;i<13;i++){box(TW,.8,1.3,.9,st2,-8.4+i*1.4,HT+12.1,z*9.5,.1);box(TW,.9,1.3,.8,st2,z*9.5,HT+12.1,-8.4+i*1.4,.1)}
 // clock with roman numerals
 const f=new THREE.Mesh(new THREE.CircleGeometry(5.35,72),M('#fff',{map:clockFace()}));f.position.set(0,HT+5.6,9.63);TW.add(f);add(TW,new THREE.TorusGeometry(6.5,.22,12,80),M(dk),0,HT+5.6,9.4);for(let i=0;i<24;i++)add(TW,new THREE.SphereGeometry(.22,14,10),M('#fff1c4'),Math.sin(i*Math.PI/12)*5.7,HT+5.6+Math.cos(i*Math.PI/12)*5.7,10.05)}
export function pinnacle(TW,x,y,z){const st='#e6d6b4';box(TW,1.6,.9,1.6,'#efe0c2',x,y+.4,z,.08);box(TW,1.15,1.1,1.15,st,x,y+1.35,z,.05);box(TW,1.5,.2,1.5,'#d0bc94',x,y+1.95,z,.05);const c=add(TW,new THREE.ConeGeometry(.78,2,4),M(st),x,y+3.0,z);c.rotation.y=.785;add(TW,new THREE.SphereGeometry(.24,20,14),M('#f2b53c'),x,y+4.08,z)}
