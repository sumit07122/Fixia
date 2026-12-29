import * as E from './engine.js';
const {THREE,RB,M,add,sph,cl,spring,out,inout,mix,pose,toy,board,slam,tile,emo,world,camera,flash,lines,confetti}=E;
let A={},T=[],L=[];
const im=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
export async function build(canvas,tl){T=tl;E.init(canvas);
 const owner={skin:'#a8683d',shirt:'#0a7d4b',zip:1,sleeve:1,pants:'#16324a',shoes:'#ffffff',beard:1,mus:1,hair:'cap',cap:'#0a7d4b',whistle:1,fat:1.22};
 const rahul={skin:'#c98a58',shirt:'#ff4a1c',stripe:'#ffd9a0',tank:1,pants:'#26262e',shoes:'#ffe11b',hair:'flat',band:'#ffffff',fat:.86,ph:1.7};
 A.o=toy(owner);A.r=toy(rahul);A.c=[];for(let i=0;i<16;i++)A.c.push(toy({...rahul,ph:i*.83}));
 A.x=[['#8d5a3b','#2b8ae8','curl'],['#e0ad7f','#8b5cf6','flat'],['#a8683d','#ffc21f','curl'],['#c98a58','#e33b5b','flat'],['#8d5a3b','#13b28a','cap'],['#d59a6a','#ffffff','curl']].map((q,i)=>toy({skin:q[0],shirt:q[1],hair:q[2],pants:'#26262e',shoes:'#fff',tank:i%2,mus:i==2,ph:i*1.3}));
 // cash box
 const b=A.box=E.group();add(b,new RB(1.5,.62,1,4,.06),M('#b3252c'),0,.31,0);add(b,new RB(1.32,.1,.82,3,.03),M('#1a0c0d'),0,.6,0);const lid=add(b,new RB(1.5,.12,1,4,.05),M('#d6333b'),0,.98,-.52);lid.rotation.x=-1.25;add(b,new RB(.3,.2,.06,3,.03),M('#ffc21f',{metalness:.6}),0,.4,.52);
 A.coins=[...Array(18)].map(()=>E.coin());
 // calendar
 A.cal=['1','4','9','16'].map(n=>board(1.55,1.75,.14,'#fff',(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#d6333b';x.fillRect(0,0,w,h*.27);x.fillStyle='#fff';x.textAlign='center';x.font=`800 ${h*.15}px Poppins`;x.fillText('JANUARY',w/2,h*.19);x.fillStyle='#14100a';x.font=`900 ${h*.58}px Poppins`;x.fillText(n,w/2,h*.83)},.07,700));
 // dumbbell, rack for set dressing
 A.set=E.group();for(let i=0;i<5;i++){const g=new THREE.Group();const m=M('#23252d',{roughness:.35});add(g,new THREE.CylinderGeometry(.05,.05,.5,16),M('#b9c0c8',{metalness:.8,roughness:.25})).rotation.z=Math.PI/2;for(const s of[-1,1])add(g,new THREE.CylinderGeometry(.2,.2,.16,6),m,.24*s,0,0).rotation.z=Math.PI/2;g.position.set(-2.2+i*1.1,1.05+(i%2)*.0,-2.6);A.set.add(g)}add(A.set,new RB(6,.1,.5,3,.04),M('#3b3f4a'),0,.8,-2.6);for(const s of[-1,1])add(A.set,new RB(.12,.8,.4,3,.04),M('#3b3f4a'),2.6*s,.4,-2.6);
 // treadmill, broken
 const m=A.tm=E.group();add(m,new RB(1.15,.22,2.1,4,.07),M('#2a2d36'),0,.14,0);add(m,new RB(.85,.05,1.8,3,.02),M('#111318',{clearcoat:0}),0,.27,.05);for(const s of[-1,1])add(m,new RB(.09,1.5,.09,3,.03),M('#b9c0c8',{metalness:.7}),.5*s,.95,-.9);add(m,new RB(1.2,.5,.14,4,.05),M('#2a2d36'),0,1.7,-.88).rotation.x=-.25;
 A.sign=board(1.1,.5,.06,'#ffe11b',(x,w,h)=>{x.fillStyle='#ffe11b';x.fillRect(0,0,w,h);x.fillStyle='#14100a';x.textAlign='center';x.font=`900 ${h*.55}px Poppins`;x.fillText('KHARAB',w/2,h*.7)},.03);
 // phone with the real product screens
 const [i1,i2]=await Promise.all([im('assets/list.png'),im('assets/remind.png')]);
 const ph=(i)=>{const g=board(1.95,4.05,.2,'#101218',E.imgTex(i),.1);g.face.geometry=new THREE.PlaneGeometry(1.8,3.9);g.face.position.z=.106;return g};A.p1=ph(i1);A.p2=ph(i2);
 // mascot: a block with one big lens, from the FIXIA mark
 const f=A.f=E.group();add(f,new RB(.86,.9,.7,6,.2),M('#0a7d4b'),0,.95,0);add(f,sph(.27),M('#fff',{roughness:.1}),0,1.02,.27,[1,1,.55]);f.p=add(f,sph(.13),M('#0d0d10',{roughness:.05}),0,1.02,.4,[1,1,.5]);add(f,sph(.04),new THREE.MeshBasicMaterial({color:'#fff'}),.05,1.08,.47);for(const s of[-1,1]){add(f,E.cap(.08,.2),M('#ffe11b'),.22*s,.36,0);add(f,sph(.12),M('#14100a'),.22*s,.17,.06,[1,.6,1.4]);add(f,E.cap(.07,.22),M('#ffe11b'),.52*s,1.0,0).rotation.z=s*2.4}add(f,E.cap(.03,.14),M('#ffe11b'),0,1.5,0);add(f,sph(.08),M('#ff4a1c'),0,1.66,0);
}
const P=(g,x,y,z,r=[0,0,0],s=1)=>{g.visible=s>0.001;g.position.set(x,y,z);g.rotation.set(...r);g.scale.setScalar(Math.max(.001,s))};
export function frame(t){E.hideAll();let i=T.findIndex(b=>t<b.t+b.d);if(i<0)i=T.length-1;const b=T[i],u=t-b.t,D=b.d,k=u/D;let h='',post='';
 const cam=(p,l,push=.5,f)=>{const q=out(k)*push,s=Math.exp(-u*11)*.09;const w=Math.exp(-u*13)*1.6*(i%2?1:-1);camera([p[0]+w+Math.sin(u*60)*s,p[1]+Math.cos(u*52)*s,p[2]*1.4-q],[l[0],l[1]+.12,l[2]],f)};
 const cap=()=>{if(b.id)h+=E.caps([{t:b.t+.06,d:b.v,w:b.w}],t)};
 switch(b.id){
 case 0:{world('#d61f36');A.x.forEach((g,j)=>pose(g,t,{x:(j-2.5)*.95,z:-1.5-(j%2)*.8,arms:'up',mood:'happy',jump:1,s:.95}));const e=u>b.v*.5;P(A.box,0,0,1.1,[.12,Math.sin(t*2)*.12,0],e?1+.25*Math.exp(-(u-b.v*.5)*9):.92);
  cam([0,2.5,8.6],[0,1.45,0],1.2);h+=u<b.v*.5?slam('GYM FULL!',u,{size:176}):slam('GALLA KHAALI!',u-b.v*.5,{size:136,c:'#fff'});if(e){h+=emo('🪰',u-b.v*.5,540+Math.sin(t*6)*150,1000+Math.cos(t*8)*50,{size:80})+emo('😱',u-b.v*.55,870,470)+lines(u-b.v*.5);post=flash(u-b.v*.5)}break}
 case 1:{world('#f5a300');A.set.visible=true;const a=b.v*.62;pose(A.r,t,{z:.3,y:u<a?0:0,arms:u<a?'shrug':'up',mood:u<a?'sly':'happy',s:u<.12?.6+u*3.4:1,ry:u<a?Math.sin(u*2)*.3:0});cam([0,1.75,6.3],[0,1.32,0],1);h+=u<b.v*.25?slam('KYUN?',u,{size:190,c:'#fff'}):u<a?tile('Har gym mein ek',u-b.v*.25,{y:300,size:66}):slam('RAHUL',u-a,{size:230})+emo('✨',u-a,210,520)+emo('💪',u-a-.1,880,520)+lines(u-a);if(u>a)post=flash(u-a);break}
 case 2:{world('#2456e6');A.set.visible=true;pose(A.o,t,{x:-.78,z:.3,ry:.42,talk:1,arms:['idle','point'],mood:'ok',look:1});pose(A.r,t,{x:.85,z:.1,ry:-.3,arms:'phone',mood:'ok',nod:.22,lookY:-1});cam([-.2,1.85,7],[0,1.4,0],.5);h+=tile('Is mahine ki fees?',u,{y:300,size:70})+emo('🧾',u-.25,190,520);break}
 case 3:case 4:case 5:{const n=b.id-3;world(['#0f9d58','#7a3cf0','#0aa5b8'][n]);const S=[{arms:['idle','wave'],mood:'happy'},{arms:'shrug',mood:'sad'},{arms:'fist',mood:'sly'}][n];pose(A.r,t,{x:.5,z:.5,ry:-.22,talk:1,...S,lean:n==1?.06:0});pose(A.o,t,{x:-1.0,z:-1.0,ry:.5,arms:n==2?'hips':'idle',mood:['ok','ok','angry'][n],look:1,s:.95});
  const c=A.cal[n],q=spring(u*1.5);P(c,-.72,3.25-.0,-.6,[0,.2+(1-cl(u*4))*2.6,.05],q);cam([.15,1.9,6.9],[0,1.72,0],.6);h+=[emo('👍',u-.3,880,560),emo('💸',u-.3,880,560),emo('🦵',u-.3,880,560)][n];post=flash(u,'#fff');break}
 case 6:{world('#d61f36');P(A.tm,-.72,0,-.35,[0,.5,0],1);P(A.sign,-.72,1.95,.0,[0,.3,-.14+Math.sin(t*3)*.05],spring(u*1.6-.2));pose(A.r,t,{x:.62,z:.65,ry:-.2,talk:1,arms:['fist','point'],mood:'angry',jump:.35});P(A.cal[3],.15,3.5,-1.4,[0,-.1,-.05],spring(u*1.5)*(1-cl((u-b.v*.4)*9)));cam([.1,1.75,6.4],[0,1.6,0],.9);
  h+=u>b.v*.45?slam('FEES: ₹0',u-b.v*.45,{size:165})+emo('💀',u-b.v*.5,190,560):'';if(u>b.v*.45){h+=lines(u-b.v*.45);post=flash(u-b.v*.45)}break}
 case 7:{world('#1c2550');const n=Math.floor(1+15*inout((u-b.v*.18)/(b.v*.5)));A.c.forEach((g,j)=>{if(j<n){const c=[1,2,0,3][j%4],r=Math.floor(j/4);pose(g,t,{x:(c-1.5)*.98,z:1.1-r*1.15,arms:['wave','shrug','phone','up'][j%4],mood:['happy','sad','sly','shock'][j%4],s:.82*spring((u-b.v*.18-j*b.v*.034)*2+.12)})}});cam([0,4.6,8.6],[0,1.1,-.5],.8);h+=slam(n+' RAHUL',.4,{size:190,y:250})+(u>b.v*.72?emo('😵‍💫',u-b.v*.72,540,560):'');break}
 case 8:{world('#0a9d5c');P(A.p1,.42,1.98,0,[0,-.28+Math.sin(t*1.3)*.08,.02],.93*spring(u*1.4));P(A.f,-1.12,Math.abs(Math.sin(t*6))*.18,.9,[0,.35,0],1.15*spring(u*1.6-.2));cam([0,2.15,8.4],[0,1.95,0],1.1);h+=tile('SAB EK LIST MEIN',u-.15,{y:215,size:74,bg:'#ffe11b',r:-2});post=flash(u);break}
 case 9:{world('#0a9d5c');P(A.p2,.42,1.98,0,[0,-.2+Math.sin(t*1.3)*.05,.02],.93+.08*Math.exp(-u*9));const q=u-b.v*.5;P(A.f,-1.12,(q>0?Math.abs(Math.sin(q*9))*.35:.05),.9,[0,.5,0],1.15);cam([.15,2.0,7.9],[.1,1.85,0],1.2);h+=tile('REMINDER READY',u-.1,{y:215,size:74,r:2});if(q>0){h+=emo('👆',q,800,1330,{size:150})+confetti(q)+lines(q,'#ffe11b')}break}
 case 10:{world('#f5a300');P(A.box,-.75,0,.9,[.1,.35,0],.95);pose(A.r,t,{x:.72,z:.2,ry:-.15,talk:1,arms:['up','phone'],mood:'happy',jump:.6});A.coins.forEach((c,j)=>{const q=(u-.25-j*.07);if(q>0){const f=cl(q/.55);P(c,mix(.7,-.75+Math.sin(j*9)*.4,f),1.5+Math.sin(f*3.14)*1.9-f*(.85-(j%3)*.07),mix(.8,.85+Math.cos(j*7)*.25,f),[q*7*(f<1),q*9*(f<1),0],.95)}});cam([0,1.9,7],[0,1.5,0],.7);h+=tile('FEES AA GAYI ✅',u-.2,{y:280,size:76})+emo('🤑',u-.4,190,560);post=flash(u);break}
 case 11:{world('#2456e6');pose(A.o,t,{z:.4,talk:1,arms:'hips',mood:'sly',ry:Math.sin(u*2)*.12,look:.6});P(A.tm,1.35,0,-1.6,[0,-.5,0],.9);cam([0,1.8,5.9],[0,1.5,0],1.2);h+=emo('😌',u-.5,860,480)+emo('🔧',u-.3,220,520);break}
 default:{world('#0a7d4b');pose(A.o,t,{x:-1.15,z:-.2,arms:['idle','up'],mood:'happy',ry:.25});pose(A.r,t,{x:1.15,z:-.2,arms:['up','idle'],mood:'happy',ry:-.25,jump:.4});P(A.f,0,Math.abs(Math.sin(t*5))*.2,1,[0,Math.sin(t*2)*.3,0],1.2);cam([0,1.9,8],[0,1.75,0],.6);h+=slam('KITNE RAHUL?',u,{size:146,y:240})+tile('Number comment karo 👇',u-b.v*.55,{y:440,size:62,r:0})+tile('Gym app chahiye? DM: GYM',u-b.v*.55-.35,{y:1530,size:50,bg:'#14100a',c:'#fff',r:0})}
 }
 if(b.id)h+=E.caps([{t:b.t+.06,d:b.v,w:b.w}],t,b.id==8||b.id==9?1545:1290);h+=`<div class=pill><svg width=40 height=40 viewBox="0 0 40 40" fill="#fff"><path d="M8 5h24v7H15v23H8z"/><circle cx="26" cy="25" r="6.5"/></svg>FIXIA</div>`;
 E.draw();document.getElementById('ui').innerHTML=h+post}
