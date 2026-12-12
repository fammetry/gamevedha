/* GameVedha 3D avatars: real three.js models lit and rendered offscreen, then drawn onto the game's 2D canvas */
(function(){
const T=window.THREE;if(!T)return;
let R;try{R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});}catch(e){return;}
R.setSize(360,360,false);R.setClearColor(0x000000,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(18,1,100,2000);cam.position.set(0,95,640);cam.lookAt(0,85,0);
sc.add(new T.HemisphereLight(0xffffff,0x7080b0,1.5));
const key=new T.DirectionalLight(0xfff1de,2.6);key.position.set(-140,220,260);sc.add(key);
const rim=new T.DirectionalLight(0x8fb4ff,1.8);rim.position.set(170,120,-220);sc.add(rim);
const fill=new T.DirectionalLight(0xffd0b0,.6);fill.position.set(160,40,200);sc.add(fill);
// fur / skin grain
const nc=document.createElement('canvas');nc.width=nc.height=128;{const x=nc.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=120+Math.random()*135;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);}
const grain=new T.CanvasTexture(nc);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(3,3);
const col=c=>new T.Color(c),lt=(c,a)=>col(c).lerp(col('#ffffff'),a),dk=(c,a)=>col(c).lerp(col('#000000'),a);
const M=(c,r,cc,bump)=>new T.MeshPhysicalMaterial({color:c,roughness:r==null?.6:r,metalness:0,clearcoat:cc||0,clearcoatRoughness:.35,bumpMap:bump?grain:null,bumpScale:bump?1.2:0});
const EM=c=>new T.MeshBasicMaterial({color:c});
function S(r,m,sx,sy,sz,x,y,z){const o=new T.Mesh(new T.SphereGeometry(r,28,20),m);o.scale.set(sx||1,sy||1,sz||1);o.position.set(x||0,y||0,z||0);return o;}
function C(r0,r1,h,m,x,y,z,rx,rz){const o=new T.Mesh(new T.CylinderGeometry(r0,r1,h,20),m);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,0,rz||0);return o;}
const A_=(g,...o)=>{o.forEach(m=>g.add(m));return g;};
function eyeSet(g,iris,y,z,sp,k){const eg=[];for(const sx of[-1,1]){const e=new T.Group();e.position.set(sx*sp,y,z);e.add(S(1,M('#14091f',.2,1),1*k,1.3*k,.55*k,0,0,0));
 const ir=S(1,M(iris,.25,1),.72*k,1.0*k,.5*k,0,-.6*k,.9*k);e.add(ir);e.add(S(1,M('#05020a',.2),.38*k,.6*k,.4*k,0,-.6*k,1.5*k));
 e.add(S(1,EM('#ffffff'),.28*k,.28*k,.28*k,-.35*k,.5*k,1.9*k));e.add(S(1,EM('#ffffff'),.14*k,.14*k,.14*k,.4*k,-.9*k,1.9*k));g.add(e);eg.push(e);}return eg;}
function buildBuddy(b,st,glow,gun){
 const g=new T.Group(),id=b.id,B=b.body,Bl=b.belly,A=b.acc,mB=M(B,.75,.1,1),mBl=M(lt(Bl,.1),.8,.05,1),mA=M(A,.45,.5),mD=M(dk(B,.25),.8,0,1);const u=g.userData;
 g.add(S(28,mB,1,1.02,.95,0,34,0));g.add(S(17,mBl,1,1.08,.55,2,29,19));
 for(const sx of[-1,1])g.add(S(5.5,M('#fb7185',.9),1,.65,.3,sx*17,31,23));
 // face
 u.eyes=eyeSet(g,lt(A,.25),40,24.8,9,5.2);
 g.add(S(2.6,M('#14091f',.3,1),1.1,.8,.8,1,32.8,27.4));
 u.mouth=new T.Mesh(new T.TorusGeometry(3.6,.55,8,18,Math.PI),M('#2a1030',.5));u.mouth.position.set(1,31,27);u.mouth.rotation.z=Math.PI;g.add(u.mouth);
 u.open=S(3.4,M('#5b1020',.6),1,1.1,.5,1,28.6,27);u.open.visible=false;g.add(u.open);
 // feet + arms
 u.feet=[];for(const sx of[-1,1]){const f=new T.Group();f.position.set(sx*12,4,8);f.add(S(9.5,mA,1.05,.62,1.35,0,0,2));for(let k=-1;k<=1;k++)f.add(S(1.7,mD,1,1,1,k*3.2,-.5,11));g.add(f);u.feet.push(f);}
 u.armL=new T.Group();u.armL.position.set(-26,36,4);u.armL.add(S(6,mB,.85,1.5,.9,-1,-6,0));u.armL.add(S(5.4,mBl,1,1,1,-1,-14,1));g.add(u.armL);
 u.armR=new T.Group();u.armR.position.set(26,36,4);u.armR.add(S(6,mB,.85,1.5,.9,1,-6,0));u.armR.add(S(5.4,mBl,1,1,1,1,-14,1));g.add(u.armR);
 if(gun){u.armR.rotation.x=-1.35;u.armR.rotation.z=-.15;const gg=new T.Group();gg.position.set(1,-18,3);gg.add(new T.Mesh(new T.BoxGeometry(9,32,11),M('#334155',.35,.6)));const mz=new T.Mesh(new T.BoxGeometry(5,9,6),new T.MeshBasicMaterial({color:gun}));mz.position.set(0,20,0);gg.add(mz);gg.rotation.x=Math.PI/2*0;gg.position.y=-22;u.armR.add(gg);}
 // tail
 u.tail=new T.Group();u.tail.position.set(-14,18,-22);g.add(u.tail);u.fl=[];
 const fl=(x,y,z,s)=>{const f=new T.Group();f.position.set(x,y,z);f.add(new T.Mesh(new T.ConeGeometry(7*s,22*s,14),EM('#dc2626')));const c2=new T.Mesh(new T.ConeGeometry(5*s,16*s,14),EM('#fb923c'));c2.position.y=-1;f.add(c2);const c3=new T.Mesh(new T.ConeGeometry(3*s,10*s,14),EM('#fde047'));c3.position.y=-3;f.add(c3);f.children.forEach(o=>o.position.y+=11*s);g.add(f);u.fl.push(f);return f;};
 const ear=(sx,y,r,inner)=>{g.add(S(r,mB,1,1.05,.55,sx*21,y,2));g.add(S(r*.55,inner||mBl,1,1,.4,sx*21,y,r*.35));};
 if(id==='ember'){u.tail.add(S(12,mB,1.1,.8,1.5,0,0,-6));fl(-14,22,-30,1.1+.15*st);for(const sx of[-1,1]){const e=new T.Mesh(new T.ConeGeometry(10,30,16),mB);e.position.set(sx*17,62,0);e.rotation.z=-sx*.35;g.add(e);const i=new T.Mesh(new T.ConeGeometry(6,20,16),mBl);i.position.set(sx*17,60,2.5);i.rotation.z=-sx*.35;g.add(i);}fl(0,60,2,.5+.1*st);}
 else if(id==='splash'){const f=S(14,mA,.35,1.3,1.8,0,0,-12);u.tail.add(f);const fin=new T.Mesh(new T.ConeGeometry(9,34,4),mA);fin.position.set(0,66,-2);fin.scale.z=.3;g.add(fin);for(const sx of[-1,1]){const e=S(8,M(lt('#38bdf8',.2),.4,.8),.8,1.2,.6,sx*24,47,2);g.add(e);}for(let i=0;i<3;i++){const s=S(2.2,M('#bae6fd',.2,1),1,1,1,Math.cos(i*2.1)*38,70+i*3,Math.sin(i*2.1)*12);s.material.transparent=true;s.material.opacity=.7;g.add(s);}}
 else if(id==='zap'){ear(-1,56,10);ear(1,56,10);let px=0,py=0;for(let i=0;i<4;i++){const bx=new T.Mesh(new T.BoxGeometry(5,16,5),mA);bx.position.set(px,py+7,0);bx.rotation.z=(i%2?-1:1)*.7;u.tail.add(bx);px+=(i%2?-1:1)*6;py+=12;}
  const an=new T.Group();an.position.set(1,62,0);let ay=0;for(let i=0;i<3;i++){const bx=new T.Mesh(new T.BoxGeometry(3.4,13,3.4),new T.MeshStandardMaterial({color:A,emissive:A,emissiveIntensity:.8}));bx.position.set((i%2?-1:1)*3,ay+6,0);bx.rotation.z=(i%2?-1:1)*.6;an.add(bx);ay+=9;}g.add(an);}
 else if(id==='frost'){ear(-1,56,11);ear(1,56,11);for(let i=0;i<9;i++){u.tail.add(S(6.5,M(i%2?Bl:lt(B,.2),.9,0,1),1,1,1,Math.cos(i*.9)*7,Math.sin(i*.9)*7,-4));}
  for(const[x,y,s]of[[-5,66,7],[5,69,10],[14,64,6]]){const c=new T.Mesh(new T.OctahedronGeometry(s,0),new T.MeshPhysicalMaterial({color:'#dff8ff',roughness:.05,transmission:.0,transparent:true,opacity:.85,clearcoat:1,metalness:.1}));c.position.set(x,y,0);c.scale.y=1.7;g.add(c);}}
 else if(id==='rocko'){for(let i=0;i<3;i++){const c=new T.Mesh(new T.ConeGeometry(7-i,16+i*2,6),M(A,.5,.3));c.position.set(-i*3,i*2,-6-i*6);c.rotation.z=1.2;u.tail.add(c);}
  for(const m of[-1,0,1]){const c=new T.Mesh(new T.DodecahedronGeometry(8,0),M(lt(A,.15),.5,.2));c.position.set(m*14,60+Math.abs(m)*-3,-2);c.scale.y=1.4;c.rotation.set(m,m*2,0);g.add(c);}
  for(let i=0;i<5;i++)g.add(S(2.4,mD,1,.7,.5,-12+i*6,50+((i*7)%5),24));}
 else{for(const sx of[-1,1]){const l=S(9,M('#16a34a',.5,.5),1,.35,1.6,sx*10,67,0);l.rotation.z=sx*.5;g.add(l);}g.add(C(1.2,1.6,10,M('#15803d'),0,62,0));for(let i=0;i<3;i++){const l=S(8,M('#22c55e',.5,.5),.4,1.2,1,-3,3,0);l.position.set(-3-i*2,2+i*5,-4);l.rotation.z=.9;u.tail.add(l);}}
 if(st>=2){for(const sx of[-1,1]){const h=new T.Mesh(new T.ConeGeometry(4,16,10),mA);h.position.set(sx*20,64,-4);h.rotation.z=-sx*.7;g.add(h);}}
 if(st>=3){const gl=new T.Mesh(new T.SphereGeometry(46,24,16),new T.MeshBasicMaterial({color:glow||'#fff',transparent:true,opacity:.07,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false}));gl.position.y=38;g.add(gl);const gem=new T.Mesh(new T.OctahedronGeometry(3.6),new T.MeshBasicMaterial({color:glow||'#fff'}));gem.position.set(1,52,27);g.add(gem);}
 if(b.mix){const qs=[].concat(b.mixB);g.remove(u.tail);u.tail=new T.Group();g.add(u.tail);qs.forEach((q,n)=>{const g2=buildBuddy({id:q.id,body:q.body,belly:q.belly,acc:q.acc},1,null,''),tl=g2.userData.tail;tl.position.set(qs.length>1?(n?12:-22):-14,18+(n?10:0),-22);tl.rotation.y=n?-.5:0;u.tail.add(tl);
  g.add(S(9,M(q.body,.75,.1,1),1.6,.5,.4,0,50-n*16,-22));for(const sx of[-1,1])g.add(S(n?4:5,M(q.body,.75,.1,1),1,1.3,.5,sx*(n?19:13),n?44:22,n?17:22.5));});}
 return g;}
const cache={};let shown=null;
function show(g){if(shown&&shown!==g)sc.remove(shown);if(shown!==g)sc.add(g);shown=g;}
function out(c,x,y,s,face,flipX){c.save();c.translate(x,y);c.scale(face*s,s);c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,0,30,7,0,0,7);c.fill();R.render(sc,cam);c.drawImage(R.domElement,-101.4,-186,202.7,202.7);c.restore();}
const A3D={ok:true,
buddy(c,b,x,y,s,face,t,o){const st=o.stage||1,gun=(b.w&&!o.noGun)?(b.w.col||'#fff'):'',k=b.id+(b.mix||'')+b.body+st+gun+(o.glow||''),g=cache[k]||(cache[k]=buildBuddy(b,st,o.glow,gun)),u=g.userData;
 const run=o.run?Math.sin(t*16):0,sq=o.sq||0,blink=(t%3.4)<.12||o.faint,br=Math.sin(t*2.2);
 g.rotation.y=gun?.95:.42;g.position.y=br*.7+Math.max(0,Math.sin(t*16))*(o.run?2:0);g.scale.set(1+sq*.09,1-sq*.2,1+sq*.09);
 u.feet[0].position.z=8+run*5;u.feet[1].position.z=8-run*5;u.feet[0].position.y=4+Math.max(0,run)*3;u.feet[1].position.y=4+Math.max(0,-run)*3;
 u.tail.rotation.y=Math.sin(t*3)*.35;u.tail.rotation.z=Math.sin(t*3.3)*.08;
 u.armL.rotation.x=run*.5;if(!gun)u.armR.rotation.x=-run*.5;
 u.eyes.forEach(e=>e.scale.y=blink?.12:1);const op=(o.rec||0)>0;u.open.visible=op;u.mouth.visible=!op;
 u.fl.forEach((f,i)=>{f.scale.set(1+Math.sin(t*9+i)*.08,1+Math.sin(t*11+i*2)*.12,1);});
 show(g);out(c,x,y,s,face);},
};
/* ---------- trainers ---------- */
function buildTrainer(o){
 const boy=o.boy,sk=o.skin||'#f1c9a5',hc=o.hair||'#3b2314',sh=o.shirt||'#ef4444',pn=o.pants||'#334155',eye=o.eye||'#4a2c17';
 const g=new T.Group(),u=g.userData,mS=M(sk,.55,.1,1),mSh=M(sh,.7,.1,1),mP=M(pn,.8,0,1),mH=M(hc,.45,.3,1);
 u.legs=[];for(const sx of[-1,1]){const l=new T.Group();l.position.set(sx*8,34,0);l.add(C(6.5,5.6,32,mP,0,-16,0));const sh2=new T.Mesh(new T.BoxGeometry(12,8,19),M('#f8fafc',.4,.5));sh2.position.set(0,-34,3);l.add(sh2);const sl=new T.Mesh(new T.BoxGeometry(12.4,3,19.4),M('#1f2937',.8));sl.position.set(0,-37.4,3);l.add(sl);g.add(l);u.legs.push(l);}
 {const tz=new T.Mesh(new T.CapsuleGeometry(14.5,16,8,20),mSh);tz.scale.set(1.05,1,.72);tz.position.set(0,52,0);g.add(tz);}
 if(boy){const bl=new T.Mesh(new T.BoxGeometry(34,5,16),M('#1f2937',.6));bl.position.set(0,34,0);g.add(bl);}else{const sk2=new T.Mesh(new T.CylinderGeometry(15,23,20,24),M(o.shirt2||'#be185d',.75,.1,1));sk2.position.set(0,32,0);g.add(sk2);}
 const pack=new T.Mesh(new T.BoxGeometry(26,30,10),M('#3b5bdb',.6,.2,1));pack.position.set(0,50,-14);g.add(pack);
 if(o.cape){const cp=new T.Mesh(new T.BoxGeometry(40,52,2),M(o.cape,.8));cp.position.set(0,44,-19);cp.rotation.x=.1;g.add(cp);}
 u.arms=[];for(const sx of[-1,1]){const a=new T.Group();a.position.set(sx*20,68,0);a.add(C(5.2,4.6,26,mSh,0,-13,0));a.add(S(5.2,mS,1,1,1,0,-28,0));g.add(a);u.arms.push(a);}
 g.add(C(4.5,5,8,mS,0,70,0));
 const head=new T.Group();head.position.set(0,88,0);g.add(head);head.add(S(17,mS,1,1.08,1,0,0,0));
 for(const sx of[-1,1])head.add(S(3.8,mS,.7,1.2,1,sx*16.5,-1,0));
 u.eyes=[];for(const sx of[-1,1]){const e=new T.Group();e.position.set(sx*7,-1,15.4);e.add(S(4.2,M('#fff',.3,1),1,1.15,.5,0,0,0));e.add(S(2.9,M(eye,.3,1),1,1.2,.5,0,0,1.4));e.add(S(1.4,M('#000',.2),1,1.2,.4,0,0,2.2));e.add(S(.9,EM('#fff'),1,1,1,-.9,1.2,2.8));head.add(e);u.eyes.push(e);const br=new T.Mesh(new T.BoxGeometry(8,1.6,1.6),mH);br.position.set(sx*7,6.2,15.2);br.rotation.z=-sx*.12;head.add(br);}
 head.add(S(2,M(dk(sk,.12),.5),1,1.2,1.2,0,-5,17));
 const mo=new T.Mesh(new T.TorusGeometry(4.6,.7,8,18,Math.PI),M(boy?'#9f4a3a':'#e11d48',.5));mo.rotation.z=Math.PI;mo.position.set(0,-6.5,15.5);head.add(mo);
 for(const sx of[-1,1])head.add(S(3.8,M('#fb7185',.9),1,.6,.3,sx*11,-6,14));
 head.add(S(18,mH,1,.98,.9,0,3.5,-3.5));
 if(boy){for(let i=-2;i<=2;i++){const c=new T.Mesh(new T.ConeGeometry(5,15,8),mH);c.position.set(i*7,17+((i&1)?0:3),i*.6);c.rotation.z=-i*.22;head.add(c);}}
 else{head.add(S(19.5,mH,1,1.35,.9,0,-6,-6));for(const sx of[-1,1]){const l=C(4.4,3.2,32,mH,sx*17.5,-12,2);head.add(l);}const bow=S(6,M('#ec4899',.4,.6),1.4,1,.5,14,16,4);head.add(bow);head.add(S(6,M('#ec4899',.4,.6),1.4,1,.5,22,14,4));}
 if(o.cap){const cm=M(o.cap,.5,.4);const dome=new T.Mesh(new T.SphereGeometry(19.5,28,16,0,Math.PI*2,0,Math.PI/2),cm);dome.position.set(0,7,-1);head.add(dome);const br=new T.Mesh(new T.CylinderGeometry(19,19,2.4,28,1,false,-Math.PI/2,Math.PI),M(dk(o.cap,.3),.5,.3));br.scale.set(1,1,1.15);br.position.set(0,8,9);br.rotation.x=0;head.add(br);head.add(S(3.4,EM('#fff'),1,1,.3,0,18,17));}
 u.head=head;return g;}
A3D.trainer=function(c,x,y,s,o){const k=JSON.stringify([o.boy,o.hair,o.shirt,o.shirt2,o.pants,o.cap,o.cape,o.skin,o.eye,o.skirt]);const g=cache[k]||(cache[k]=buildTrainer(o)),u=g.userData;
 const dir=o.dir===undefined?2:o.dir,yaw=[Math.PI,Math.PI/2,0,-Math.PI/2][dir],wk=o.walk?Math.sin(o.walk*14):0;
 g.scale.setScalar(.78);g.rotation.y=yaw;g.position.y=Math.abs(wk)*1.2;u.legs[0].rotation.x=wk*.7;u.legs[1].rotation.x=-wk*.7;u.arms[0].rotation.x=-wk*.6;u.arms[1].rotation.x=wk*.6;
 u.eyes.forEach(e=>e.scale.y=((performance.now()/1000)%3.6)<.12?.12:1);
 show(g);out(c,x,y,s,1);};
window.A3D=A3D;
})();
