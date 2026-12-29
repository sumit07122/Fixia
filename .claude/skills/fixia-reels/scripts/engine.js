import * as THREE from 'three';
import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {THREE,RB};
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
export const spring=x=>x<=0?0:1-Math.exp(-7*x)*Math.cos(13*x);           // pop with overshoot
export const out=x=>1-Math.pow(1-cl(x),3),inout=x=>{x=cl(x);return x*x*(3-2*x)};
export const W=1080,H=1920;
let R,scene,cam,key,fill,rim,floor,back,grid;const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const M=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.55,clearcoatRoughness:.3,...o});
const add=(p,g,m,x=0,y=0,z=0,s)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=(r)=>new THREE.SphereGeometry(r,40,28),cap=(r,l)=>new THREE.CapsuleGeometry(r,l,8,24);
export function init(canvas,scale=1){
 R=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W*scale,H*scale,false);
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(32,W/H,.1,60);
 const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.45;
 key=new THREE.DirectionalLight(0xffffff,2.6);key.position.set(-3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-6,right:6,top:7,bottom:-3});key.shadow.radius=5;scene.add(key,key.target);
 fill=new THREE.HemisphereLight(0xffffff,0x334466,.7);rim=new THREE.PointLight(0xffffff,60,14);rim.position.set(2.8,4,-2.2);scene.add(fill,rim);
 floor=add(scene,new THREE.PlaneGeometry(60,40),new THREE.MeshStandardMaterial({roughness:.75}),0,0,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 back=add(scene,new THREE.PlaneGeometry(60,40),new THREE.MeshBasicMaterial(),0,10,-7);back.castShadow=back.receiveShadow=false;
 grid=new THREE.GridHelper(40,40,0xffffff,0xffffff);grid.material.transparent=true;grid.material.opacity=.16;grid.position.y=.004;scene.add(grid);
 return {scene,cam,R};
}
const gradTex={};function grad(c){if(gradTex[c])return gradTex[c];const k=document.createElement('canvas');k.width=64;k.height=512;const g=k.getContext('2d'),q=g.createLinearGradient(0,0,0,512),C=new THREE.Color(c);const h=(m)=>'#'+C.clone().multiplyScalar(m).getHexString();q.addColorStop(.3,h(.62));q.addColorStop(.62,h(1));q.addColorStop(.75,h(.8));g.fillStyle=q;g.fillRect(0,0,64,512);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;return gradTex[c]=t}
export function world(c){back.material.map=grad(c);back.material.needsUpdate=true;back.material.toneMapped=false;const C=new THREE.Color(c);floor.material.color.copy(C).multiplyScalar(.42);rim.color.copy(C).lerp(new THREE.Color('#fff'),.45);scene.background=C.clone().multiplyScalar(.6)}
export function camera(p,l,fov=32){cam.position.set(...p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(...l)}
export const draw=()=>R.render(scene,cam);
// ---------- characters: vinyl-toy proportions, big head, readable silhouette
export function toy(o){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const sk=M(o.skin),sh=M(o.shirt,{roughness:.6,clearcoat:.15}),pa=M(o.pants,{roughness:.6,clearcoat:.15}),so=M(o.shoes),dk=M('#17120f',{roughness:.5});
 const fat=o.fat||1;g.legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(.17*s*fat,.62,0);add(l,cap(.135,.3),pa,0,-.24,0);add(l,sph(.17),so,0,-.53,.07,[1,.62,1.45]);g.add(l);return l});
 add(b,cap(.33,.24),sh,0,1.06,0,[fat,1,.86*fat]);add(b,sph(.335),pa,0,.72,0,[fat*1.0,.55,.87*fat]);
 if(o.stripe)for(const y of [.92,1.1])add(b,new THREE.TorusGeometry(.325,.028,10,48),M(o.stripe),0,y,0,[fat,.86*fat,1]).rotation.x=Math.PI/2;
 if(o.zip){add(b,new RB(.03,.5,.03,2,.01),M('#fff'),0,1.02,.29*fat);for(const s of [-1,1])add(b,new RB(.035,.55,.3,2,.015),M('#fff'),.325*s*fat,1.0,0)}
 const h=g.head=new THREE.Group();h.position.y=1.36;b.add(h);add(h,sph(.56),sk,0,.5,0,[1,.98,.94]);for(const s of [-1,1])add(h,sph(.12),sk,.55*s,.47,0,[.6,1,.8]);add(h,sph(.085),sk,0,.44,.55,[1.1,.9,1]);
 g.eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.2*s,.58,.45);add(e,sph(.15),M('#fff',{roughness:.15}),0,0,0,[.9,1.08,.55]);e.p=add(e,sph(.075),M('#0d0d10',{roughness:.1}),0,0,.062,[1,1.1,.5]);add(e.p,sph(.024),new THREE.MeshBasicMaterial({color:'#fff'}),.028,.032,.07);h.add(e);return e});
 g.brows=[-1,1].map(s=>{const w=add(h,cap(.028,.15),dk,.2*s,.8,.47);w.rotation.z=Math.PI/2;w.s=s;return w});
 g.mouth=add(h,sph(.13),M('#5b0f16',{roughness:.3}),0,.25,.485,[1,.3,.3]);g.teeth=add(h,new RB(.15,.04,.03,2,.012),M('#fff'),0,.29,.52);
 if(o.beard){add(h,new THREE.SphereGeometry(.578,48,24,0,6.3,2.02,1.13),M('#1d1512',{roughness:.85,clearcoat:0}),0,.5,0,[1.0,1.03,.97]);for(const s of[-1,1])add(h,cap(.07,.22),M('#1d1512',{roughness:.85,clearcoat:0}),.5*s,.42,.12)}
 if(o.mus)for(const s of [-1,1]){const m=add(h,cap(.04,.12),dk,.085*s,.345,.52);m.rotation.z=s*(Math.PI/2-.32)}
 if(o.hair=='curl')for(let i=0;i<34;i++){const a=i*2.399,r=Math.sqrt(i/34)*.5;add(h,sph(.15),dk,Math.cos(a)*r,.93-r*r*.75,Math.sin(a)*r-.06)}
 if(o.hair=='cap'){const c=M(o.cap||'#fff');add(h,new THREE.SphereGeometry(.585,40,20,0,6.3,0,1.35),c,0,.55,0);add(h,new RB(.62,.05,.42,3,.024),c,0,.7,.62).rotation.x=.12}
 if(o.hair=='flat'){add(h,new THREE.SphereGeometry(.585,40,20,0,6.3,0,.98),dk,0,.52,-.03);for(let i=-3;i<4;i++)add(h,sph(.12),dk,i*.12,1.05-Math.abs(i)*.03,.2)}
 if(o.band){const m=add(h,new THREE.TorusGeometry(.55,.05,12,60),M(o.band),0,.86,0,[.87,.83,1.4]);m.rotation.x=Math.PI/2}
 if(o.whistle){add(b,new THREE.TorusGeometry(.25,.014,8,40),M('#e33'),0,1.2,.12).rotation.x=1.15;add(b,sph(.06),M('#ffc928',{metalness:.6}),0,1.02,.36)}
 g.arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(.36*s*fat,1.27,0);const sl=o.tank?sk:sh;add(a,cap(.1,.16),sl,0,-.13,0);const f=new THREE.Group();f.position.y=-.29;add(f,cap(.085,.17),o.sleeve?sh:sk,0,-.12,0);add(f,sph(.12),sk,0,-.3,0);a.add(f);a.f=f;a.s=s;b.add(a);return a});
 g.b=b;g.ph=Math.random()*0+(o.ph||0);scene.add(g);g.visible=false;return g}
// pose: {x,z,ry,mood,arms,talk,jump,t}. arms: idle up hips point phone shrug fist
const ARM={idle:[.18,0,.25],up:[2.75,0,.35],hips:[.75,0,-1.5],point:[1.45,-.5,.1],phone:[.35,-1.0,-1.0],shrug:[.65,-.3,-1.9],fist:[2.3,-.3,-1.2],wave:[2.6,0,.5]};
export function pose(g,t,p={}){g.visible=true;const T=t+g.ph,s=p.s||1;g.position.set(p.x||0,(p.y||0)+(p.jump?Math.abs(Math.sin(T*7))*.16*p.jump:0),p.z||0);g.rotation.y=p.ry||0;const br=Math.sin(T*3.2)*.018,sq=p.jump?Math.cos(T*14)*.03:0;g.scale.set(s*(1-br*.4-sq),s*(1+br+sq),s*(1-br*.4-sq));g.b.rotation.z=(p.lean||0)+Math.sin(T*2.1)*.025;
 const tk=p.talk?(.35+.65*Math.abs(Math.sin(t*17)*Math.sin(t*7.3+1))):0,m=p.mood||'ok';g.head.rotation.set((p.nod||0)+Math.sin(T*2.6)*.03-(p.talk?Math.abs(Math.sin(t*8))*.06:0),p.hy||0,Math.sin(T*1.9)*.04+(p.tilt||0));
 const open=Math.max(tk,m=='shock'?1:m=='happy'?.55:0);g.mouth.scale.set(m=='shock'?.75:m=='sad'||m=='angry'?.8:1.05,.12+open*.85,.3);g.teeth.visible=open>.4;
 const bl=((T*.37)%1)<.035?.1:1;g.eyes.forEach((e,i)=>{const w=m=='shock'?1.28:m=='sly'?1:1;e.scale.set(w,(m=='sly'?.55:m=='angry'?.75:w)*bl,1);e.p.position.x=(p.look||0)*.05;e.p.position.y=(p.lookY||0)*.05});
 g.brows.forEach(w=>{const k={angry:-.5,sad:.45,shock:.15,sly:-.2}[m]||.05;w.rotation.z=Math.PI/2-w.s*k;w.position.y=m=='shock'?.9:m=='angry'?.755:.8});
 const A=[].concat(p.arms||'idle');g.arms.forEach((a,i)=>{const n=A[i]??A[0],q=ARM[n],w=n=='up'||n=='wave'?Math.sin(T*(n=='wave'?14:9)+i)*.18:n=='fist'?Math.sin(T*22)*.22:Math.sin(T*2.4+i)*.05;a.rotation.set(q[1],0,a.s*(q[0]+w));a.f.rotation.set(n=='phone'?-1.0:n=='point'?-.2:0,0,a.s*(q[2]))});
 g.legs.forEach((l,i)=>{l.rotation.x=p.walk?Math.sin(T*11+i*Math.PI)*.6:0})}
// ---------- props
export function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function board(w,h,d,col,f,r=.08,pw=1024){const g=new THREE.Group();add(g,new RB(w,h,d,4,Math.min(r,d/2)),M(col));if(f){const m=new THREE.Mesh(new THREE.PlaneGeometry(w-.1,h-.1),new THREE.MeshBasicMaterial({map:typeof f=='function'?tex(pw,Math.round(pw*(h-.1)/(w-.1)),f):f,transparent:true,toneMapped:false}));m.position.z=d/2+.004;g.add(m);g.face=m}scene.add(g);g.visible=false;return g}
export function imgTex(im){const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t}
export function coin(){const g=new THREE.Group(),m=M('#ffc21f',{metalness:.55,roughness:.28});const c=add(g,new THREE.CylinderGeometry(.24,.24,.07,40),m);c.rotation.x=Math.PI/2;const f=new THREE.Mesh(new THREE.CircleGeometry(.2,36),new THREE.MeshBasicMaterial({transparent:true,map:tex(128,128,(x)=>{x.fillStyle='#8a5200';x.font='800 96px Poppins';x.textAlign='center';x.fillText('₹',64,98)})}));f.position.z=.037;g.add(f);scene.add(g);g.visible=false;return g}
export function group(){const g=new THREE.Group();scene.add(g);g.visible=false;return g}
export {add,sph,cap};
export function hideAll(keep=[]){scene.children.forEach(o=>{if(o.isGroup)o.visible=false})}
// ---------- 2D overlay (DOM), all pure functions of t
export const css=`*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;overflow:hidden;background:#000;font-family:Poppins,'Noto Color Emoji',sans-serif}canvas,#ui{position:absolute;inset:0;width:${W}px;height:${H}px}
.pill{position:absolute;top:112px;left:50%;transform:translateX(-50%);background:#10131cee;border:3px solid #ffffff2e;border-radius:60px;color:#fff;font-weight:700;font-size:33px;padding:13px 34px 13px 24px;display:flex;gap:14px;align-items:center;white-space:nowrap}
.slam{position:absolute;left:0;right:0;text-align:center;font-weight:900;line-height:1;letter-spacing:-.02em;color:#ffe11b;-webkit-text-stroke:26px #14100a;paint-order:stroke fill;filter:drop-shadow(0 12px 0 #0006)}
.tile{position:absolute;left:50%;font-weight:800;white-space:nowrap;padding:16px 42px;border-radius:14px;box-shadow:0 12px 0 #0004}
.cap{position:absolute;left:50%;top:1290px;font-weight:800;font-size:82px;color:#fff;white-space:nowrap;-webkit-text-stroke:18px #14100a;paint-order:stroke fill}.cap.k{background:#ffe11b;color:#14100a;-webkit-text-stroke:0;padding:6px 36px;border-radius:16px;box-shadow:0 10px 0 #14100a}
.em{position:absolute;font-size:120px;font-family:'Noto Color Emoji'}`;
export const slam=(s,t,o={})=>{if(t<0)return'';const k=1+2.2*Math.exp(-t*16),sh=Math.exp(-t*9)*14;return`<div class=slam style="top:${o.y||235}px;font-size:${o.size||150}px;color:${o.c||'#ffe11b'};transform:translate(${Math.sin(t*90)*sh}px,${Math.cos(t*70)*sh}px) rotate(${o.r??-3}deg) scale(${k});opacity:${cl(t*14)}">${s}</div>`};
export const tile=(s,t,o={})=>t<0?'':`<div class=tile style="top:${o.y||430}px;font-size:${o.size||62}px;background:${o.bg||'#fff'};color:${o.c||'#14100a'};transform:translateX(calc(-50% + ${o.x||0}px)) rotate(${o.r??1.5}deg) scale(${spring(t*1.6)})">${s}</div>`;
export const emo=(s,t,x,y,o={})=>t<0?'':`<div class=em style="left:${x}px;top:${y+Math.sin(t*4)*12}px;font-size:${o.size||120}px;transform:translate(-50%,-50%) rotate(${Math.sin(t*5)*9}deg) scale(${spring(t*1.7)})">${s}</div>`;
export function caps(L,t,top=1290){for(const l of L){if(t<l.t||t>=l.t+l.d+.12)continue;const w=l.w,n=w.map(x=>x.length+2.2),S=n.reduce((a,b)=>a+b);let a=l.t;for(let i=0;i<w.length;i++){const d=l.d*n[i]/S;if(t<a+d||i==w.length-1){const k=/^\*/.test(w[i]),u=t-a;return`<div class="cap ${k?'k':''}" style="top:${top}px;transform:translateX(-50%) rotate(${k?-2.5:0}deg) scale(${.72+.28*spring(u*2.6)})">${w[i].replace(/\*/g,'').replace(/_/g,' ')}</div>`}a+=d}}return''}
export function lines(t,c='#fff',n=26){if(t<0||t>.34)return'';let s='';for(let i=0;i<n;i++){const a=i/n*6.283+Math.sin(i*7)*.1,r0=420+t*1900+(i%3)*90,r1=r0+260+(i%4)*110;s+=`<line x1=${540+Math.cos(a)*r0} y1=${860+Math.sin(a)*r0} x2=${540+Math.cos(a)*r1} y2=${860+Math.sin(a)*r1} stroke="${c}" stroke-width=${5+(i%3)*4} stroke-linecap=round opacity=${1-t/.34} />`}return`<svg style="position:absolute;inset:0" width=${W} height=${H}>${s}</svg>`}
export const flash=(t,c='#fff')=>t<0||t>.13?'':`<div style="position:absolute;inset:0;background:${c};opacity:${.85*(1-t/.13)}"></div>`;
export const confetti=(t,n=46)=>{if(t<0||t>1.6)return'';let s='';const C=['#ffe11b','#ff4a1c','#0a7d4b','#fff','#2b8ae8'];for(let i=0;i<n;i++){const a=i*2.399,v=700+(i%7)*150,x=540+Math.cos(a)*v*t*.8,y=820+Math.sin(a)*v*t*.7-420*t+1100*t*t;s+=`<div style="position:absolute;left:${x}px;top:${y}px;width:22px;height:34px;background:${C[i%5]};border-radius:5px;transform:rotate(${t*600+i*40}deg) scaleY(${Math.cos(t*13+i)});opacity:${cl(3.2-2*t)}"></div>`}return s};
