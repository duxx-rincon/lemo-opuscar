// Flashlights and their beams.
import * as THREE from 'three';
import {M,add,rb} from './clean.js';
const UP=new THREE.Vector3(0,1,0);
/* n soft cones of light: set(i, from, to, radius at the flashlight, radius at the end, strength) */
export function beams(s,n,color='#ffeeb0'){
 const g=new THREE.CylinderGeometry(1,1,1,20,1,true).translate(0,.5,0),A=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);g.setAttribute('q',A);
 const m=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(color)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute vec3 q;varying float a,y,f;void main(){y=position.y;float r=mix(q.x,q.y,y);vec3 p=vec3(position.x*r,position.y,position.z*r);vec4 w=modelViewMatrix*instanceMatrix*vec4(p,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*vec3(position.x,0.,position.z)),ax=normalize((modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz),v=normalize(-w.xyz),v2=normalize(v-ax*dot(v,ax)+1e-5);f=dot(n,v2);a=q.z;gl_Position=projectionMatrix*w;}`,fragmentShader:`uniform vec3 c;varying float a,y,f;void main(){float k=pow(clamp(f,0.,1.),2.2)*a*(.35+.65*pow(1.-y,1.4))*smoothstep(0.,.0006,y)*smoothstep(1.,.8,y);gl_FragColor=vec4(c*k,1.);}`});
 const im=new THREE.InstancedMesh(g,m,n);im.frustumCulled=false;im.castShadow=im.receiveShadow=false;im.renderOrder=6;s.add(im);const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),d=new THREE.Vector3(),k=new THREE.Vector3();
 return{im,n,set:(i,p,q,r0,r1,a)=>{d.copy(q).sub(p);const L=Math.max(d.length(),1e-4);Q.setFromUnitVectors(UP,d.divideScalar(L));im.setMatrixAt(i,M4.compose(p,Q,k.set(1,L,1)));A.setXYZ(i,r0,r1,a)},up:()=>{im.instanceMatrix.needsUpdate=true;A.needsUpdate=true}}}
/* a big strong flashlight; it shines along its own +y, the hand holds it at the origin */
export function flashlight(c='#e8443a'){const g=new THREE.Group(),bk=M('#2b2f3c'),b=M(c,{roughness:.4}),cy=(r1,r2,h,m,y)=>add(g,new THREE.CylinderGeometry(r1,r2,h,28),m,0,y,0);
 cy(.12,.12,.62,b,0);cy(.135,.135,.1,bk,-.3);for(const y of[-.16,-.05,.06])cy(.13,.13,.035,bk,y);cy(.2,.125,.2,b,.4);cy(.225,.225,.14,bk,.55);const lens=cy(.19,.19,.03,new THREE.MeshBasicMaterial({color:'#fff8dc',fog:false}),.62);lens.castShadow=false;add(g,rb(.07,.1,.05,.015),M('#ffd23a'),0,.2,.12);
 g.on=v=>{lens.material.color.set(v>.02?'#fffbe6':'#5a6078')};g.tip=()=>g.localToWorld(new THREE.Vector3(0,.63,0));return g}
