// Блочный 3D-мир на three.js: скруглённые блоки, модульные здания, персонажи с лицами-текстурами.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
const geoCache=new Map();
export function rbox(w,h,d,r=.06){const k=[w,h,d,r].map(v=>v.toFixed(3)).join('_');if(!geoCache.has(k))geoCache.set(k,new RoundedBoxGeometry(w,h,d,3,Math.min(r,Math.min(w,h,d)/2.2)));return geoCache.get(k);}
const matCache=new Map();
export function mat(color,o={}){const k=color+JSON.stringify(o);if(!matCache.has(k))matCache.set(k,new THREE.MeshStandardMaterial(Object.assign({color,roughness:.62,metalness:0},o)));return matCache.get(k);}
const boxCache=new Map();function pbox(w,h,d){const k=[w,h,d].join('_');if(!boxCache.has(k))boxCache.set(k,new THREE.BoxGeometry(w,h,d));return boxCache.get(k);}
export let LITE=false;export function setLite(v){LITE=v;}
export function block(w,h,d,color,o={}){const m=new THREE.Mesh((o.lite||LITE)?pbox(w,h,d):rbox(w,h,d,o.r??.06),o.material||mat(color,o.m||{}));m.castShadow=o.cast!==false;m.receiveShadow=true;return m;}
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
// ---------- лица (canvas-текстура) ----------
const faceCache=new Map();
export function faceTex(type,skin='#f2c79c',o={}){const k=type+skin+JSON.stringify(o);if(faceCache.has(k))return faceCache.get(k);
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=skin;g.fillRect(0,0,256,256);g.fillStyle='#141414';g.strokeStyle='#141414';g.lineCap='round';
 const eyes=(h=38)=>{g.beginPath();g.roundRect(70,88,30,h,8);g.roundRect(156,88,30,h,8);g.fill();g.fillStyle='#fff';g.fillRect(78,94,8,8);g.fillRect(164,94,8,8);g.fillStyle='#141414';};
 if(type==='mask'){g.fillStyle='#f4f2ea';g.fillRect(0,0,256,256);g.fillStyle='#0a0a0a';g.fillRect(62,80,40,44);g.fillRect(154,80,40,44);g.lineWidth=14;g.strokeStyle='#c81e1e';g.beginPath();g.moveTo(50,160);g.quadraticCurveTo(128,240,206,160);g.stroke();}
 else{ if(type==='laugh'||type==='strain'){g.lineWidth=12;g.beginPath();g.moveTo(66,108);g.lineTo(104,108);g.moveTo(152,108);g.lineTo(190,108);g.stroke();}else eyes(type==='scared'?48:38);
  g.lineWidth=12;
  if(type==='smile'){g.beginPath();g.moveTo(74,168);g.quadraticCurveTo(128,214,182,168);g.stroke();}
  if(type==='laugh'){g.beginPath();g.moveTo(70,160);g.quadraticCurveTo(128,240,186,160);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(96,164,64,12);}
  if(type==='sad'||type==='cry'){g.beginPath();g.moveTo(84,196);g.quadraticCurveTo(128,160,172,196);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(62,72);g.lineTo(104,60);g.moveTo(194,72);g.lineTo(152,60);g.stroke();}
  if(type==='strain'){g.beginPath();g.moveTo(92,184);g.lineTo(164,184);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(58,64);g.lineTo(104,86);g.moveTo(198,64);g.lineTo(152,86);g.stroke();}
  if(type==='scared'){g.beginPath();g.ellipse(128,186,20,26,0,0,7);g.fill();g.lineWidth=9;g.beginPath();g.moveTo(62,70);g.lineTo(104,56);g.moveTo(194,70);g.lineTo(152,56);g.stroke();}
  if(type==='blank'){g.beginPath();g.moveTo(96,180);g.lineTo(160,180);g.stroke();}
  if(type==='cry'){g.fillStyle='#5ac8ff';g.fillRect(78,130,12,70);g.beginPath();g.arc(84,204,12,0,7);g.fill();}
  if(o.blush){g.fillStyle='rgba(255,120,140,.35)';g.beginPath();g.arc(56,150,18,0,7);g.arc(200,150,18,0,7);g.fill();}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;faceCache.set(k,t);return t;}
// ---------- персонаж (R6-подобный, рост ≈ 5 ед.) ----------
export function character(o={}){const c=Object.assign({skin:'#f2c79c',shirt:'#3a7ad8',pants:'#2a2a3a',hair:'#3a2414',face:'smile',longHair:false,tall:1},o);
 const root=new THREE.Group();const H=c.tall;
 const legL=new THREE.Group(),legR=new THREE.Group(),armL=new THREE.Group(),armR=new THREE.Group(),head=new THREE.Group();
 const leg=()=>{const m=block(.92,2*H,.92,c.pants,{r:.12});m.position.y=-H;return m;};
 legL.add(leg());legR.add(leg());legL.position.set(-.5,2*H,0);legR.position.set(.5,2*H,0);
 const torso=block(2,2*H,1,c.shirt,{r:.14});torso.position.y=3*H;
 const arm=(col)=>{const m=block(.92,2*H,.92,col,{r:.12});m.position.y=-.92*H;return m;};
 armL.add(arm(c.shirt));armR.add(arm(c.shirt));armL.position.set(-1.5,3.92*H,0);armR.position.set(1.5,3.92*H,0);
 const hands=[armL,armR].map(a=>{const h=block(.9,.5,.9,c.skin,{r:.15});h.position.y=-2*H+.1;a.add(h);return h;});
 const headMesh=block(1.2,1.2,1.2,c.face==='mask'?'#e8e6de':c.skin,{r:.18});head.add(headMesh);
 const facePlane=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.02),new THREE.MeshStandardMaterial({map:faceTex(c.face,c.face==='mask'?'#f4f2ea':c.skin,{blush:c.longHair}),roughness:.7,transparent:false}));facePlane.position.z=.605;head.add(facePlane);
 if(c.hair&&c.face!=='mask'){const hr=block(1.3,.42,1.3,c.hair,{r:.14});hr.position.y=.5;head.add(hr);if(c.longHair){const back=block(1.3,1.3,.3,c.hair,{r:.1});back.position.set(0,-.1,-.55);head.add(back);[-1,1].forEach(s=>{const side=block(.22,1.2,1.1,c.hair,{r:.08});side.position.set(s*.62,-.15,-.05);head.add(side);});}}
 head.position.y=4*H+.6;
 root.add(legL,legR,torso,armL,armR,head);
 root.userData={legL,legR,armL,armR,head,facePlane,c};
 return root;}
export function setFace(ch,type){const d=ch.userData;d.facePlane.material.map=faceTex(type,type==='mask'?'#f4f2ea':d.c.skin,{blush:d.c.longHair});d.facePlane.material.needsUpdate=true;}
export function pose(ch,t,o={}){const d=ch.userData,w=o.walk??0,sw=Math.sin(t*(o.speed??6))*.7*w;d.legL.rotation.x=sw;d.legR.rotation.x=-sw;d.armL.rotation.x=-sw+(o.armL??0);d.armR.rotation.x=sw+(o.armR??0);
 d.armL.rotation.z=o.armLz??0;d.armR.rotation.z=o.armRz??0;d.head.rotation.y=o.headY??0;d.head.rotation.x=o.headX??0;d.head.rotation.z=o.headZ??0;
 const breathe=Math.sin(t*2.2)*.03;ch.children[2].scale.y=1+breathe*.3;if(w>0)ch.position.y=(o.baseY??0)+Math.abs(Math.sin(t*(o.speed??6)))*.12;}
// ---------- модульное здание ----------
export function building(w,floors,color,seed=1,lit=.2){const g=new THREE.Group();const r=rnd(seed);const fh=3,base=3.6,h=base+floors*fh+.6,d=8;
 const body=block(w,h,d,color,{r:.12});body.position.y=h/2;g.add(body);
 const trimC=new THREE.Color(color).multiplyScalar(1.15).getStyle();
 for(let f=0;f<=floors;f++){const ledge=block(w+.3,.22,d+.3,trimC,{r:.06});ledge.position.y=base+f*fh;g.add(ledge);}
 const cols=Math.max(1,Math.floor(w/2.4));const step=w/cols;
 const glassOff=mat('#3a5070',{roughness:.15,metalness:.4});const glassOn=mat('#ffe49a',{emissive:'#ffc060',emissiveIntensity:.55,roughness:.4});const frameM=mat(new THREE.Color(color).multiplyScalar(.5).getStyle());
 const winG=rbox(1.3,1.7,.18,.05),frameG=rbox(1.55,1.95,.14,.05),sillG=rbox(1.8,.16,.4,.04);
 for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){const x=-w/2+step*(c+.5),y=base+f*fh+1.5;const on=r()<lit;
  const fr=new THREE.Mesh(frameG,frameM);fr.position.set(x,y,d/2+.05);g.add(fr);const gl=new THREE.Mesh(winG,on?glassOn:glassOff);gl.position.set(x,y,d/2+.11);g.add(gl);
  const sill=new THREE.Mesh(sillG,mat(trimC));sill.position.set(x,y-1.05,d/2+.15);sill.castShadow=true;g.add(sill);
  const rr=r();if(rr<.12){const ac=block(.9,.6,.6,'#c8ccd0',{r:.06});ac.position.set(x+.6,y-1.5,d/2+.4);g.add(ac);}
  else if(rr>.9&&f>0){const bal=block(step*.9,.18,1.2,'#5a5a62',{r:.04});bal.position.set(x,y-1.2,d/2+.6);g.add(bal);const rail=block(step*.9,.7,.08,'#5a5a62',{r:.02});rail.position.set(x,y-.85,d/2+1.15);g.add(rail);}}
 // цоколь
 const shop=mat('#ffe49a',{emissive:'#ffb050',emissiveIntensity:.6,roughness:.3});const door=block(1.5,2.5,.2,'#4a2e1c',{r:.05});door.position.set(0,1.25,d/2+.08);g.add(door);
 [-1,1].forEach(s=>{const sw=block(w*.28,1.8,.15,'',{material:shop,r:.04});sw.position.set(s*w*.3,1.5,d/2+.08);g.add(sw);});
 const awnC=['#e85a5a','#5ac8ff','#ffd24a','#8ae85a'][seed%4];const awn=block(w*.9,.2,1.6,awnC,{r:.05});awn.position.set(0,3.1,d/2+.8);awn.rotation.x=.25;g.add(awn);
 // крыша
 const par=block(w+.4,.6,d+.4,new THREE.Color(color).multiplyScalar(.85).getStyle(),{r:.08});par.position.y=h+.2;g.add(par);
 if(r()<.7){const tank=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,1.8,16),mat('#8a7a6a'));tank.position.set(w*.25,h+1.4,-1);tank.castShadow=true;g.add(tank);}
 if(r()<.8){const vent=block(1.2,.8,1.2,'#b8bcc0',{r:.08});vent.position.set(-w*.25,h+.9,1);g.add(vent);}
 g.userData.h=h;return g;}
export function street(scene,o={}){const road=block(200,.2,14,'#4a4a52',{r:.02,cast:false});road.position.set(0,-.1,6);scene.add(road);
 for(let i=-20;i<20;i++){const l=block(2,.05,.3,'#f0f0f0',{cast:false,r:.01});l.position.set(i*5,.03,6);scene.add(l);}
 const walk=block(200,.4,6,'#9a9aa6',{r:.05,cast:false});walk.position.set(0,.0,-3.2);scene.add(walk);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(600,600),mat('#6a8a5a'));ground.rotation.x=-Math.PI/2;ground.position.y=-.25;ground.receiveShadow=true;scene.add(ground);}
export function setupRenderer(canvas,W=1080,H=1920){const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.outputColorSpace=THREE.SRGBColorSpace;return r;}
export function sunLights(scene,o={}){const hemi=new THREE.HemisphereLight(o.sky??'#bfe0ff',o.ground??'#6a5a4a',o.hemi??.9);scene.add(hemi);
 const sun=new THREE.DirectionalLight(o.sun??'#fff1d6',o.sunI??2.6);sun.position.set(-30,50,35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-45;sc.right=45;sc.top=45;sc.bottom=-45;sc.near=1;sc.far=160;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=4;scene.add(sun);scene.add(sun.target);return {hemi,sun};}

// ---------- синий час + приближение глобального освещения ----------
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export function gradientTex(stops){const c=document.createElement('canvas');c.width=4;c.height=512;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);stops.forEach(([o,col])=>gr.addColorStop(o,col));g.fillStyle=gr;g.fillRect(0,0,4,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
export const BLUE_SKY=[[0,'#0a1238'],[.45,'#1e3a78'],[.72,'#4a5fa0'],[.86,'#c87a8a'],[1,'#ffb07a']];
export const RED_SKY=[[0,'#1a0204'],[.5,'#5a0a06'],[.8,'#a82a0a'],[1,'#ff6a2a']];
// окружение (IBL) из градиентного неба: мягкий «отражённый» свет неба на всех материалах
export function skyEnvironment(renderer,stops,intensity=1){const pm=new THREE.PMREMGenerator(renderer);const sc=new THREE.Scene();
 const geo=new THREE.SphereGeometry(50,32,16);const tex=gradientTex(stops);tex.mapping=THREE.EquirectangularReflectionMapping;
 const m=new THREE.MeshBasicMaterial({map:gradientTex(stops),side:THREE.BackSide});const s=new THREE.Mesh(geo,m);sc.add(s);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(50,32),new THREE.MeshBasicMaterial({color:'#2a2a3a'}));ground.rotation.x=-Math.PI/2;ground.position.y=-2;sc.add(ground);
 const rt=pm.fromScene(sc,.04);pm.dispose();return rt.texture;}
export function blueHour(scene,renderer,o={}){scene.background=gradientTex(BLUE_SKY);scene.environment=skyEnvironment(renderer,BLUE_SKY);scene.environmentIntensity=o.env??.9;
 scene.fog=new THREE.Fog('#2e3e70',45,170);
 const hemi=new THREE.HemisphereLight('#6a8ad8','#3a2a3a',.55);scene.add(hemi);
 const sun=new THREE.DirectionalLight('#ffa060',1.6);sun.position.set(-60,14,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-50;sc.right=50;sc.top=40;sc.bottom=-40;sc.near=1;sc.far=200;sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;sun.shadow.radius=5;scene.add(sun);scene.add(sun.target);
 const bounce=new THREE.DirectionalLight('#8a6a9a',.35);bounce.position.set(20,-10,20);scene.add(bounce);   // отражённый от земли/стен свет
 return {hemi,sun,bounce};}
// контактная тень (мягкое затенение в месте касания) — дешёвая имитация ambient occlusion
let aoTex=null;export function contactShadow(w,d,o=.55){if(!aoTex){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);aoTex=new THREE.CanvasTexture(c);}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:aoTex,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.03;m.renderOrder=1;return m;}
export function wallAO(w,h=2.2,o=.45){const c=document.createElement('canvas');c.width=4;c.height=64;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=gr;g.fillRect(0,0,4,64);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:o,depthWrite:false}));m.position.y=h/2;return m;}
export function streetLamp(x,z,height=6,on=1){const g=new THREE.Group();const p=block(.25,height,.25,'#2a2a32',{r:.05});p.position.y=height/2;g.add(p);const arm=block(1.4,.2,.2,'#2a2a32',{r:.05});arm.position.set(.6,height,0);g.add(arm);
 const bulb=new THREE.Mesh(new THREE.SphereGeometry(.32,14,14),new THREE.MeshStandardMaterial({color:'#fff1c8',emissive:'#ffd090',emissiveIntensity:on?4:0}));bulb.position.set(1.2,height-.25,0);g.add(bulb);
 const l=new THREE.PointLight('#ffc070',on?22:0,16,1.6);l.position.set(1.2,height-.5,0);g.add(l);g.position.set(x,0,z);g.userData={bulb,light:l};return g;}
export function makeComposer(renderer,scene,camera,o={}){const c=new EffectComposer(renderer);c.setPixelRatio(1);c.setSize(1080,1920);c.addPass(new RenderPass(scene,camera));
 const bloom=new UnrealBloomPass(new THREE.Vector2(540,960),o.strength??.42,o.radius??.5,o.threshold??.9);c.addPass(bloom);c.addPass(new OutputPass());return {composer:c,bloom};}

// ---------- симуляция толпы: цели, разделение, обход препятствий, сглаженные повороты ----------
export class Crowd{constructor(parent,n,o){this.o=o;this.agents=[];this.parent=parent;const r=rnd(o.seed||7);const pc=['#e85a5a','#5ac85a','#d8a040','#8a5ae8','#e8e85a','#5ae8e8','#e88ad8','#f0f0f0','#2a6ad8'];
  setLite(true);for(let i=0;i<n;i++){const ch=character({shirt:pc[Math.floor(r()*pc.length)],pants:['#2a2a3a','#3a3a5a','#5a3a2a','#1a1a1a'][Math.floor(r()*4)],hair:['#111','#d8a040','#6a3a1a','#3a2414','#c8c8c8'][Math.floor(r()*5)],skin:['#f2c79c','#c88a5a','#8a5a3a','#e8b890'][Math.floor(r()*4)],face:'smile',longHair:r()<.35,tall:.9+r()*.2});
   ch.traverse(m=>{if(m.isMesh)m.castShadow=r()<.5;});if(o.ao)ch.add(o.ao());parent.add(ch);
   const p=o.spawn(r,i);const a={ch,pos:new THREE.Vector2(p.x,p.z),vel:new THREE.Vector2(),goal:o.goal(r,i,p),speed:o.speed?o.speed(r):1.6+r()*1.2,phase:r()*10,heading:0,rng:r,arrived:false,seed:i};this.agents.push(a);}
  setLite(false);this.t=-1;this.snap=null;}
 step(dt){const A=this.agents,o=this.o;const sep=o.sep??1.7;for(const a of A){const to=a.goal.clone().sub(a.pos);const dist=to.length();let desired=new THREE.Vector2();
   if(dist>.25){desired.copy(to).multiplyScalar(1/dist).multiplyScalar(a.speed*Math.min(1,dist/(o.slow??2.5)));}else{a.arrived=true;if(o.newGoal){a.goal=o.newGoal(a.rng,a.seed,a.goal);a.arrived=false;}}
   const push=new THREE.Vector2();for(const b of A){if(b===a)continue;const d=a.pos.clone().sub(b.pos);const l=d.length();if(l<sep&&l>1e-4)push.add(d.multiplyScalar((sep-l)/l*2.2));}
   if(o.avoid)for(const ob of o.avoid){const d=a.pos.clone().sub(ob.p);const l=d.length();if(l<ob.r&&l>1e-4)push.add(d.multiplyScalar((ob.r-l)/l*4));}
   const steer=desired.add(push).sub(a.vel).multiplyScalar(Math.min(1,dt*4));a.vel.add(steer);const sp=a.vel.length(),mx=a.speed*1.3;if(sp>mx)a.vel.multiplyScalar(mx/sp);a.pos.addScaledVector(a.vel,dt);
   if(sp>.15){const h=Math.atan2(a.vel.x,a.vel.y);let dh=h-a.heading;while(dh>Math.PI)dh-=2*Math.PI;while(dh<-Math.PI)dh+=2*Math.PI;a.heading+=dh*Math.min(1,dt*6);}
   a.phase+=dt*sp*3.2;a.walk=Math.min(1,sp/1.2);}}
 update(t,dt=1/30){if(this.t<0||t<this.t){for(const a of this.agents){const r=a.rng;}this.reset();}while(this.t<t){this.step(dt);this.t+=dt;}
  for(const a of this.agents){a.ch.position.set(a.pos.x,0,a.pos.y);if(this.o.faceGoalWhenStill&&a.walk<.2){const f=this.o.faceGoalWhenStill;a.heading+=(Math.atan2(f.x-a.pos.x,f.z-a.pos.y)-a.heading)*.08;}a.ch.rotation.y=a.heading;pose(a.ch,a.phase,{walk:a.walk,speed:1});}}
 reset(){const r0=rnd(this.o.seed||7);this.agents.forEach((a,i)=>{const p=this.o.spawn(a.rng,i);a.pos.set(p.x,p.z);a.vel.set(0,0);a.heading=this.o.heading0??0;a.goal=this.o.goal(a.rng,i,p);a.arrived=false;});this.t=this.o.t0??0;}}
