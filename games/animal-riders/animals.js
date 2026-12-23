/* Animal Riders: animal list, fusion mixing, and the 3D animal + rider builders (three.js). */
(function(){
const T=THREE;
function A(n,c,c2,o){return Object.assign({n,c,c2,pat:null,pc:'#111',sz:1,len:1,girth:1,leg:1,neck:.3,nk:.45,head:1,snout:.5,ear:'point',horn:'none',mane:null,tail:'tuft',trunk:0,biped:0,wings:0,shell:0,spd:3,jmp:3,pow:3,swm:2},o||{});}
const LIST=[
A('Horse','#8d5a2b','#c69c6d',{leg:1.25,neck:.55,nk:.6,snout:.8,mane:{c:'#2b1a0e',t:'crest'},tail:'long',sz:1.1,spd:4,jmp:4,pow:3,swm:2}),
A('Zebra','#f5f5f5','#ffffff',{pat:'stripes',leg:1.2,neck:.5,nk:.6,snout:.8,mane:{c:'#111',t:'crest'},tail:'tuft',sz:1.05,spd:4,jmp:4,pow:3,swm:2}),
A('Unicorn','#fdfdff','#ffe6f7',{leg:1.25,neck:.55,nk:.6,snout:.8,mane:{c:'#ff7ad9',t:'crest'},tail:'long',horn:'uni',sz:1.1,spd:5,jmp:5,pow:3,swm:2}),
A('Cheetah','#e8b04a','#fff1cf',{pat:'spots',leg:1.15,girth:.8,len:1.1,snout:.4,ear:'round',tail:'tuft',spd:5,jmp:3,pow:2,swm:1}),
A('Leopard','#d9a441','#fff1cf',{pat:'spots',pc:'#3a2408',leg:1,girth:.9,snout:.4,ear:'round',tail:'tuft',spd:5,jmp:4,pow:3,swm:2}),
A('Lion','#d9a441','#f3d9a0',{girth:1.1,snout:.5,ear:'round',mane:{c:'#8a4b12',t:'ring'},tail:'tuft',sz:1.1,spd:4,jmp:3,pow:4,swm:2}),
A('Tiger','#f08a24','#fff3e0',{pat:'stripes',girth:1.1,snout:.5,ear:'round',tail:'tuft',sz:1.1,spd:4,jmp:4,pow:4,swm:3}),
A('Elephant','#8f949c','#b5bac2',{girth:1.6,len:1.1,leg:1.1,head:1.5,snout:.2,ear:'big',horn:'tusk',trunk:1,tail:'tuft',sz:1.35,neck:.1,spd:2,jmp:1,pow:5,swm:3}),
A('Rhino','#7f8389','#a5a9ae',{girth:1.5,leg:.8,head:1.3,snout:.9,ear:'point',horn:'nose',tail:'tuft',sz:1.2,neck:.1,nk:.2,spd:3,jmp:1,pow:5,swm:2}),
A('Hippo','#8a6f7d','#c9a9b6',{girth:1.6,leg:.6,head:1.5,snout:.9,ear:'round',tail:'short',sz:1.15,neck:.05,nk:.2,spd:2,jmp:1,pow:5,swm:5}),
A('Wolf','#6b7280','#d1d5db',{snout:.7,tail:'bushy',spd:4,jmp:3,pow:3,swm:2}),
A('Fox','#e2711d','#fff3e0',{girth:.8,sz:.85,snout:.7,tail:'bushy',spd:4,jmp:4,pow:2,swm:2}),
A('Dog','#b98b5e','#f3e2c7',{pat:'patch',pc:'#6b4423',snout:.6,ear:'flop',tail:'tuft',sz:.9,spd:4,jmp:3,pow:2,swm:3}),
A('Cat','#f2a65a','#fff3e0',{pat:'stripes',pc:'#c26a1b',girth:.8,sz:.75,snout:.25,tail:'tuft',spd:4,jmp:4,pow:1,swm:1}),
A('Bear','#6d4c41','#a1887f',{girth:1.4,leg:.85,head:1.2,snout:.5,ear:'round',tail:'short',sz:1.15,neck:.15,spd:3,jmp:2,pow:5,swm:3}),
A('Polar Bear','#f4f6f8','#ffffff',{girth:1.4,leg:.85,head:1.2,snout:.55,ear:'round',tail:'short',sz:1.2,neck:.2,spd:3,jmp:2,pow:5,swm:5}),
A('Panda','#f7f7f7','#ffffff',{pat:'panda',girth:1.4,leg:.8,head:1.25,snout:.3,ear:'roundDark',tail:'short',sz:1.05,neck:.1,spd:2,jmp:2,pow:4,swm:2}),
A('Deer','#b0794a','#f1dcc2',{girth:.8,leg:1.3,neck:.5,nk:.7,snout:.6,horn:'antler',tail:'short',spd:4,jmp:5,pow:2,swm:2}),
A('Moose','#5b3d2a','#8a6a52',{girth:1.2,leg:1.4,neck:.4,nk:.5,head:1.2,snout:.9,horn:'antler',tail:'short',sz:1.25,spd:3,jmp:3,pow:4,swm:3}),
A('Giraffe','#e9c46a','#fff3c4',{pat:'patch',pc:'#a6621f',girth:.9,leg:1.7,neck:1,nk:.95,snout:.6,horn:'nubs',mane:{c:'#a6621f',t:'crest'},tail:'tuft',sz:1.15,spd:3,jmp:2,pow:3,swm:1}),
A('Camel','#c9a064','#e6cfa0',{girth:1.1,leg:1.4,neck:.7,nk:.8,snout:.6,ear:'round',hump:1,tail:'tuft',sz:1.15,spd:3,jmp:2,pow:3,swm:1}),
A('Cow','#f5f5f5','#ffffff',{pat:'patch',pc:'#222',girth:1.3,leg:.9,snout:.6,ear:'flop',horn:'two',tail:'tuft',sz:1.05,spd:2,jmp:2,pow:4,swm:2}),
A('Buffalo','#3e2f26','#5d463a',{girth:1.4,leg:.9,head:1.2,snout:.6,ear:'flop',horn:'two',mane:{c:'#2a1d16',t:'ring'},tail:'tuft',sz:1.2,spd:3,jmp:2,pow:5,swm:2}),
A('Pig','#f4a9b8','#ffd3dc',{girth:1.3,leg:.6,snout:.35,ear:'flop',tail:'short',sz:.85,neck:.05,spd:2,jmp:2,pow:3,swm:3}),
A('Sheep','#fafafa','#ffffff',{girth:1.35,leg:.8,snout:.4,ear:'flop',tail:'short',woolly:1,headC:'#3a3a44',sz:.9,spd:3,jmp:3,pow:2,swm:1}),
A('Goat','#d9d2c5','#f4efe6',{girth:.95,leg:.95,snout:.5,ear:'flop',horn:'two',tail:'short',sz:.85,spd:3,jmp:5,pow:3,swm:1}),
A('Rabbit','#d7c4b0','#ffffff',{girth:.9,leg:.6,len:.8,snout:.25,ear:'long',tail:'short',sz:.75,neck:.1,spd:3,jmp:5,pow:1,swm:1}),
A('Kangaroo','#b5793f','#e8cfa8',{biped:1,leg:1.3,snout:.6,ear:'long',tail:'thick',spd:4,jmp:5,pow:2,swm:1}),
A('Ostrich','#3a3028','#f5f5f5',{biped:1,leg:1.7,girth:1.1,len:.8,neck:.9,nk:.95,head:.6,snout:.5,ear:'none',beak:1,tail:'bushy',spd:5,jmp:3,pow:2,swm:1}),
A('Penguin','#1f2937','#ffffff',{biped:1,leg:.35,girth:1.1,len:.9,neck:.05,head:.9,snout:.4,ear:'none',beak:1,tail:'short',sz:.85,spd:2,jmp:2,pow:1,swm:5}),
A('T-Rex','#5f8a3a','#c5d99a',{biped:1,leg:1.5,girth:1.3,len:1.2,head:1.5,snout:1,ear:'none',tail:'thick',teeth:1,sz:1.3,spd:4,jmp:2,pow:5,swm:2}),
A('Dragon','#c62828','#ffb74d',{girth:1.1,len:1.2,neck:.6,nk:.7,snout:.8,ear:'none',horn:'two',tail:'thick',wings:1,teeth:1,sz:1.2,spd:5,jmp:4,pow:5,swm:3}),
A('Crocodile','#4f7a3a','#c5d99a',{girth:1.1,len:1.5,leg:.4,neck:.05,nk:.1,head:1.1,snout:1.4,ear:'none',tail:'thick',teeth:1,spd:2,jmp:1,pow:4,swm:5}),
A('Turtle','#6aa84f','#d9ead3',{girth:1.2,len:.9,leg:.4,neck:.3,nk:.3,head:.8,snout:.3,ear:'none',tail:'short',shell:1,pc:'#7a5b2e',sz:.9,spd:1,jmp:1,pow:3,swm:5}),
A('Frog','#5cb85c','#dff0c2',{girth:1.1,len:.7,leg:.6,neck:.05,head:1.2,snout:.3,ear:'none',tail:'none',bigEyes:1,sz:.75,spd:2,jmp:5,pow:1,swm:5}),
A('Monkey','#7a5230','#e8c9a0',{biped:1,leg:.9,girth:.85,len:.8,head:1.1,snout:.3,ear:'round',tail:'tuft',sz:.85,spd:3,jmp:5,pow:2,swm:2}),
A('Gorilla','#2b2b2b','#555555',{biped:1,leg:.9,girth:1.5,head:1.3,snout:.35,ear:'round',tail:'none',sz:1.15,spd:3,jmp:3,pow:5,swm:1}),
];
const ALIAS={pony:'Horse',stallion:'Horse',puppy:'Dog',kitty:'Cat',kitten:'Cat',bunny:'Rabbit',hare:'Rabbit',croc:'Crocodile',alligator:'Crocodile',tortoise:'Turtle',trex:'T-Rex',dino:'T-Rex',dinosaur:'T-Rex',tyrannosaurus:'T-Rex',bull:'Buffalo',bison:'Buffalo',ox:'Cow',lamb:'Sheep',ram:'Goat',toad:'Frog',chimp:'Monkey',ape:'Gorilla',jaguar:'Leopard',panther:'Leopard',puma:'Lion',emu:'Ostrich',reindeer:'Deer',elk:'Moose',piglet:'Pig',boar:'Pig',hog:'Pig',polarbear:'Polar Bear',pegasus:'Unicorn',wyvern:'Dragon',roo:'Kangaroo',mammoth:'Elephant',donkey:'Horse',mule:'Horse',llama:'Camel',alpaca:'Camel',coyote:'Wolf',husky:'Wolf',hippopotamus:'Hippo',rhinoceros:'Rhino'};
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function clean(s){return String(s||'').replace(/[^a-zA-Z \-]/g,'').trim().slice(0,14);}
function cap(s){return s.replace(/\b[a-z]/g,m=>m.toUpperCase());}
/* Look an animal up by what the player typed. Unknown names become a brand new mystery animal. */
function find(txt){const s=clean(txt).toLowerCase();if(!s)return null;const k=s.replace(/[ \-]/g,'');
  for(const a of LIST)if(a.n.toLowerCase().replace(/[ \-]/g,'')===k)return a;
  if(ALIAS[k])return LIST.find(a=>a.n===ALIAS[k]);
  if(k.endsWith('s')){const r=find(k.slice(0,-1));if(r&&!r.mystery)return r;}
  let h=hash(k);const rnd=()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;return(h%1000)/1000;},pick=a=>a[Math.floor(rnd()*a.length)],hue=rnd()*360,col=(l,s)=>'hsl('+Math.round(hue)+','+s+'%,'+l+'%)';
  const c=new T.Color(col(45+rnd()*25,55+rnd()*30)),c2=new T.Color(col(80,50));
  return A(cap(s),'#'+c.getHexString(),'#'+c2.getHexString(),{mystery:1,pat:pick([null,'stripes','spots','patch']),pc:'#'+new T.Color('hsl('+Math.round((hue+180)%360)+',50%,25%)').getHexString(),girth:.8+rnd()*.6,leg:.7+rnd()*.7,neck:rnd()*.6,nk:.3+rnd()*.5,head:.9+rnd()*.4,snout:.3+rnd()*.6,
    ear:pick(['point','round','long','flop']),horn:pick(['none','none','two','uni','antler','nubs']),tail:pick(['tuft','bushy','long','short','thick']),wings:rnd()<.2?1:0,sz:.85+rnd()*.35,spd:2+Math.floor(rnd()*3.99),jmp:2+Math.floor(rnd()*3.99),pow:2+Math.floor(rnd()*3.99),swm:1+Math.floor(rnd()*4.99)});}
/* Fuse two animals: head and front legs from a, body pattern, back legs and tail from b, best stats of both. */
function fuse(a,b){const na=a.n.replace(/[ \-]/g,''),nb=b.n.replace(/[ \-]/g,'');
  return Object.assign({},a,{n:cap((na.slice(0,Math.ceil(na.length/2))+nb.slice(Math.floor(nb.length/2))).toLowerCase()),fused:[a.n,b.n],cB:b.c,c2:b.c2,pat:b.pat,pc:b.pc,headPat:a.pat,headPc:a.pc,
    sz:(a.sz+b.sz)/2*1.08,len:b.len,girth:(a.girth+b.girth)/2,leg:(a.leg+b.leg)/2,tail:b.tail,wings:a.wings||b.wings,shell:b.shell,woolly:b.woolly,hump:b.hump,
    spd:Math.max(a.spd,b.spd),jmp:Math.max(a.jmp,b.jmp),pow:Math.max(a.pow,b.pow),swm:Math.max(a.swm,b.swm)});}
/* ---------- textures ---------- */
const texCache={};
function fur(c,cB,pat,pc,seed){const key=[c,cB,pat,pc].join('|');if(texCache[key])return texCache[key];
  const cv=document.createElement('canvas');cv.width=128;cv.height=256;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,cB||c);g.addColorStop(.45,cB||c);g.addColorStop(.6,c);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,128,256);
  let h=hash(key);const r=()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;return(h%10000)/10000;};
  for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.07)';x.fillRect(r()*128,r()*256,1,3+r()*5);}
  x.fillStyle=pc;x.strokeStyle=pc;
  if(pat==='stripes'){for(let y=6;y<256;y+=17){x.beginPath();x.moveTo(0,y);for(let u=0;u<=128;u+=16)x.lineTo(u,y+Math.sin(u*.12+y)*4);x.lineTo(128,y+6);for(let u=128;u>=0;u-=16)x.lineTo(u,y+6+Math.sin(u*.1+y*2)*3);x.fill();}}
  else if(pat==='spots'){for(let i=0;i<70;i++){x.beginPath();x.ellipse(r()*128,r()*256,2.5+r()*3.5,2.5+r()*4,r()*3,0,7);x.fill();}}
  else if(pat==='patch'){for(let i=0;i<13;i++){x.beginPath();x.ellipse(r()*128,r()*256,10+r()*16,10+r()*20,r()*3,0,7);x.fill();}}
  else if(pat==='panda'){x.fillRect(0,150,128,48);}
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return texCache[key]=t;}
const mats={};
function M(c,rough){const k=c+'|'+(rough||.85);return mats[k]||(mats[k]=new T.MeshStandardMaterial({color:c,roughness:rough||.85}));}
function mesh(p,geo,mat,x,y,z){const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);p.add(m);return m;}
const G={s:new T.SphereGeometry(1,18,14),c:new T.CylinderGeometry(1,1,1,12),k:new T.ConeGeometry(1,1,10)};
function sph(p,r,m,x,y,z,sx,sy,sz){const o=mesh(p,G.s,m,x,y,z);o.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));return o;}
function cyl(p,r,h,m,x,y,z){const o=mesh(p,G.c,m,x,y,z);o.scale.set(r,h,r);return o;}
function cone(p,r,h,m,x,y,z){const o=mesh(p,G.k,m,x,y,z);o.scale.set(r,h,r);return o;}
/* ---------- animal ---------- */
function buildAnimal(d){const g=new T.Group(),inner=new T.Group();inner.scale.setScalar(d.sz);g.add(inner);
  const legL=.95*d.leg,rb=.5*d.girth,L=1.5*d.len,hb=legL+rb*.85,cB=d.cB||d.c;
  const bodyM=new T.MeshStandardMaterial({map:fur(d.c,cB,d.pat,d.pc),roughness:.9}),headM=d.headC?M(d.headC):new T.MeshStandardMaterial({map:fur(d.c,d.c,d.headPat===undefined?d.pat:d.headPat,d.headPc||d.pc),roughness:.9});
  const frontM=M(d.headC||d.c),hindM=M(d.woolly?(d.headC||'#3a3a44'):cB),belly=M(d.c2),dark=M('#22201e',.6),white=M('#ffffff',.3),u=g.userData;u.legs=[];
  const torso=new T.Group();torso.position.set(0,hb,d.biped?.15:0);torso.rotation.x=d.biped?.85:0;inner.add(torso);u.torso=torso;
  const body=mesh(torso,new T.CapsuleGeometry(rb,L,8,18),bodyM);body.rotation.x=-Math.PI/2;
  sph(torso,rb*.86,belly,0,-rb*.22,0,.9,.85,(L/2+rb*.6)/(rb*.86));
  if(d.woolly){const w=M(d.c,1);for(let i=0;i<16;i++){const a=i*2.4,z=-L/2+(i/15)*L;sph(torso,rb*.55,w,Math.cos(a)*rb*.75,Math.abs(Math.sin(a))*rb*.7+rb*.1,z);}}
  if(d.shell){const sh=sph(torso,rb*1.25,M(d.pc||'#7a5b2e',.6),0,rb*.25,0,1.05,.8,(L/2+rb*.5)/(rb*1.25));for(let i=0;i<6;i++){const a=i/6*6.28;sph(torso,rb*.3,M('#a07a40',.6),Math.cos(a)*rb*.7,rb*1.0,Math.sin(a)*rb*.9,1,.35,1);}}
  if(d.hump)sph(torso,rb*.75,bodyM,0,rb*.95,.05,.9,1,1.1);
  // neck + head
  const a=.25+d.nk*1.15,nl=.3+d.neck*1.7,p0=new T.Vector3(0,rb*.4,-L/2-rb*.35),dir=new T.Vector3(0,Math.sin(a),-Math.cos(a)),p1=p0.clone().addScaledVector(dir,nl);
  const nk=mesh(torso,new T.CylinderGeometry(rb*.42,rb*.62,nl+rb*.4,12),bodyM);nk.position.copy(p0).addScaledVector(dir,nl/2-rb*.1);nk.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);
  const head=new T.Group();head.position.copy(p1);head.rotation.x=(d.biped?-.85:0)-d.neck*.25;torso.add(head);u.head=head;const hr=.36*d.head,sl=d.snout*.62;
  sph(head,hr,headM,0,0,0,1,1,1.12);
  const snz=.85+sl*1.5,muzC='#'+new T.Color(d.c).lerp(new T.Color(d.c2),.45).getHexString(),sn=sph(head,hr*.6,d.beak?M('#f4a62a',.5):M(d.headC?d.headC:muzC),0,-hr*.2,-hr*.6-sl*.3,d.beak?.6:.95,d.beak?.45:.78,snz);const tipZ=-hr*.6-sl*.3-hr*.6*snz*.92;
  if(!d.beak)sph(head,hr*.2,dark,0,-hr*.12,tipZ,1.2,.8,.6);
  if(d.teeth){for(let i=-2;i<=2;i++)cone(head,hr*.07,hr*.22,white,i*hr*.16,-hr*.55,tipZ*.75).rotation.x=Math.PI;}
  const er=hr*(d.bigEyes?.34:.15),ey=d.bigEyes?hr*.75:hr*.3,ex=hr*(d.bigEyes?.55:.7),eyeM=new T.MeshStandardMaterial({color:'#140c06',roughness:.08,metalness:.3});
  for(const s of[-1,1]){if(d.bigEyes){sph(head,er,white,s*ex,ey,-hr*.62);sph(head,er*.62,eyeM,s*ex*1.04,ey,-hr*.62-er*.55);}else{sph(head,er*1.25,M('#'+new T.Color(d.headC||d.c).multiplyScalar(.6).getHexString()),s*ex*.97,ey,-hr*.52,.6,1,1);sph(head,er,eyeM,s*ex,ey,-hr*.55);sph(head,er*.25,new T.MeshBasicMaterial({color:'#fff'}),s*ex*1.08,ey+er*.4,-hr*.55-er*.75);}
    if(d.pat==='panda'&&!d.fused)sph(head,er*1.9,dark,s*ex*.98,ey-er*.2,-hr*.5,1,1.2,.5);
    const ec=d.ear==='roundDark'?dark:(d.headC?M(d.headC):frontM);
    if(d.ear==='point'){const e=cone(head,hr*.3,hr*.75,ec,s*hr*.55,hr*.95,hr*.1);e.rotation.z=-s*.25;cone(head,hr*.16,hr*.5,M(d.c2),s*hr*.55,hr*.93,hr*.02).rotation.z=-s*.25;}
    else if(d.ear==='round'||d.ear==='roundDark')sph(head,hr*.36,ec,s*hr*.75,hr*.8,hr*.15,1,1,.5);
    else if(d.ear==='long'){const e=sph(head,hr*.24,ec,s*hr*.4,hr*1.55,hr*.25,1,3.4,.7);e.rotation.z=-s*.18;sph(head,hr*.13,M('#ffc2cf'),s*hr*.4,hr*1.55,hr*.2,1,5,.7).rotation.z=-s*.18;}
    else if(d.ear==='flop'){const e=sph(head,hr*.3,ec,s*hr*1.0,hr*.25,hr*.15,.5,1.5,1);e.rotation.z=s*.5;}
    else if(d.ear==='big'){const e=sph(head,hr*1.0,ec,s*hr*1.15,hr*.1,hr*.35,.18,1.15,.9);e.rotation.y=s*.5;}
    if(d.horn==='two'){const h=cone(head,hr*.16,hr*1.0,M('#f1e7c9',.4),s*hr*.6,hr*1.15,hr*.2);h.rotation.z=-s*.7;}
    else if(d.horn==='nubs'){cyl(head,hr*.09,hr*.5,frontM,s*hr*.3,hr*1.1,hr*.2);sph(head,hr*.14,dark,s*hr*.3,hr*1.38,hr*.2);}
    else if(d.horn==='antler'){const m=M('#d9c7a3',.6),b=cyl(head,hr*.08,hr*1.3,m,s*hr*.5,hr*1.5,hr*.2);b.rotation.z=-s*.45;for(let i=0;i<3;i++){const t=cyl(head,hr*.06,hr*.6,m,s*hr*(.75+i*.22),hr*(1.45+i*.32),hr*.2);t.rotation.z=-s*(1.2-i*.25);}}
    else if(d.horn==='tusk'){const t=cone(head,hr*.13,hr*1.3,M('#fff8e1',.3),s*hr*.45,-hr*.75,-hr*.95);t.rotation.x=Math.PI*.62;}}
  if(d.horn==='uni'){const h=cone(head,hr*.16,hr*1.9,new T.MeshStandardMaterial({color:'#ffd54a',metalness:.6,roughness:.25,emissive:'#7a5a00'}),0,hr*1.55,-hr*.45);h.rotation.x=-.35;}
  if(d.horn==='nose'){cone(head,hr*.24,hr*1.0,M('#e8e2d0',.5),0,hr*.25,tipZ*.8).rotation.x=-.3;cone(head,hr*.16,hr*.5,M('#e8e2d0',.5),0,hr*.3,tipZ*.45);}
  if(d.trunk){u.trunk=[];let py=-hr*.3,pz=tipZ;for(let i=0;i<8;i++){const t=sph(head,hr*(.34-i*.022),headM,0,py,pz);u.trunk.push(t);py-=hr*.3;pz-=hr*(.12-i*.03);}}
  if(d.mane){const mm=M(d.mane.c,1);if(d.mane.t==='ring'){for(let i=0;i<14;i++){const an=i/14*6.28;sph(head,hr*.55,mm,Math.cos(an)*hr*.95,Math.sin(an)*hr*.95,hr*.45);}sph(head,hr*.9,mm,0,0,hr*.75);}
    else{for(let i=0;i<7;i++){const q=p0.clone().addScaledVector(dir,nl*(i/6)).add(new T.Vector3(0,rb*.45,rb*.25));const c=cone(torso,rb*.2,rb*.75,mm,q.x,q.y,q.z);c.rotation.x=.5;}cone(head,hr*.3,hr*.7,mm,0,hr*.95,-hr*.2).rotation.x=-.6;}}
  // tail
  const tl=new T.Group();tl.position.set(0,rb*.35,L/2+rb*.75);torso.add(tl);u.tail=tl;const tm=d.woolly?M(d.c,1):M(cB);
  if(d.tail==='tuft'){const c=cyl(tl,rb*.09,rb*1.7,tm,0,-rb*.55,rb*.45);c.rotation.x=.7;sph(tl,rb*.24,d.mane?M(d.mane.c,1):dark,0,-rb*1.2,rb*1.0);}
  else if(d.tail==='bushy'){sph(tl,rb*.5,tm,0,rb*.1,rb*.7,.8,.8,2);sph(tl,rb*.32,M(d.c2),0,rb*.25,rb*1.55);}
  else if(d.tail==='long'){const c=cone(tl,rb*.34,rb*2.6,M(d.mane?d.mane.c:cB,1),0,-rb*.9,rb*.45);c.rotation.x=Math.PI-.35;}
  else if(d.tail==='short')sph(tl,rb*.3,d.woolly?tm:M(d.c2),0,rb*.1,0);
  else if(d.tail==='thick'){const c=cone(tl,rb*.7,rb*3.2,tm,0,-rb*.1,rb*1.3);c.rotation.x=Math.PI/2+.15;}
  if(d.wings){u.wings=[];const wm=new T.MeshStandardMaterial({color:d.c2,roughness:.7,side:T.DoubleSide});for(const s of[-1,1]){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(s*2.2,.9);sh.lineTo(s*2.0,.1);sh.lineTo(s*1.5,-.2);sh.lineTo(s*1.2,.1);sh.lineTo(s*.8,-.3);sh.lineTo(0,-.5);
      const w=new T.Mesh(new T.ShapeGeometry(sh),wm);w.rotation.x=-Math.PI/2;const pv=new T.Group();pv.position.set(s*rb*.5,rb*.85,-L*.15);pv.add(w);torso.add(pv);pv.userData.s=s;u.wings.push(pv);}}
  // legs
  const mk=(x,z,front,mat,parent,py,len,thick)=>{const p=new T.Group();p.position.set(x,py,z);parent.add(p);const up=len*.52,lo=len*.48;cyl(p,thick,up,mat,0,-up/2,0);const k=new T.Group();k.position.y=-up;p.add(k);cyl(k,thick*.8,lo,mat,0,-lo/2,0);sph(k,thick*1.15,dark,0,-lo+thick*.4,-thick*.3,1,.7,1.3);u.legs.push({p,k,front});return p;};
  const th=.13*d.girth+.03;
  if(d.biped){for(const s of[-1,1]){mk(s*rb*.55,.15,0,hindM,inner,hb+rb*.1,hb+rb*.1,th*1.35);const arm=mk(s*rb*.7,-L*.3,1,frontM,torso,-rb*.2,legL*.42,th*.7);arm.rotation.x=-.6;u.legs[u.legs.length-1].arm=1;}}
  else for(const s of[-1,1]){mk(s*rb*.55,-L/2+rb*.1,1,frontM,inner,hb-rb*.2,hb-rb*.2,th);mk(s*rb*.55,L/2-rb*.1,0,hindM,inner,hb-rb*.2,hb-rb*.2,th*1.1);}
  if(d.fused){const gem=sph(head,hr*.16,new T.MeshBasicMaterial({color:'#b388ff'}),0,hr*.55,-hr*.95);const halo=mesh(inner,new T.TorusGeometry(rb+L*.55,.05,6,40),new T.MeshBasicMaterial({color:'#b388ff',transparent:true,opacity:.7}),0,.08,0);halo.rotation.x=Math.PI/2;u.halo=halo;}
  u.seatY=(d.biped?hb+rb*1.05+L*.18:hb+rb*.9+(d.hump?rb*.5:0)+(d.shell?rb*.25:0))*d.sz;u.seatZ=(d.biped?.25:-L*.08)*d.sz;u.inner=inner;u.hw=Math.max(.5,rb*d.sz*1.05);u.def=d;return g;}
function animate(g,t,amp,air){const u=g.userData;for(let i=0;i<u.legs.length;i++){const l=u.legs[i];if(l.arm){l.p.rotation.x=-.6+Math.sin(t*2)*.2*amp;continue;}
    const ph=t*2+(l.front?0:Math.PI)+(i%2?.9:0);if(air){l.p.rotation.x=l.front?-.9:.8;l.k.rotation.x=l.front?1.0:-.6;}else{l.p.rotation.x=Math.sin(ph)*.85*amp;l.k.rotation.x=(l.front?1:-1)*Math.max(0,Math.cos(ph))*1.0*amp;}}
  u.inner.position.y=air?0:Math.abs(Math.sin(t*2))*.07*amp;u.torso.rotation.x=(u.def.biped?.85:0)+(air?-.12:Math.sin(t*2+.5)*.05*amp);u.tail.rotation.y=Math.sin(t*1.3)*.3;u.head.rotation.z=Math.sin(t)*.03;
  if(u.wings)for(const w of u.wings)w.rotation.z=w.userData.s*(Math.sin(t*(air?3:1.2))*.45+.2);if(u.halo){u.halo.rotation.z=t*.3;u.halo.material.opacity=.45+.3*Math.sin(t*1.5);}
  if(u.trunk)for(let i=0;i<u.trunk.length;i++)u.trunk[i].position.x=Math.sin(t+i*.5)*.012*i;}
/* ---------- rider ---------- */
function buildRider(girl,shirt,skin,hair){const g=new T.Group(),sk=M(skin||'#f0c39f',.6),sh=M(shirt,.7),pn=M('#27344d',.8),hm=M(hair||(girl?'#5a3418':'#2b1a0e'),.55),u=g.userData;
  const torso=mesh(g,new T.CapsuleGeometry(.2,.34,6,12),sh,0,.5,0);torso.rotation.x=-.18;torso.scale.set(1.1,1,.8);
  for(const s of[-1,1]){const leg=mesh(g,new T.CapsuleGeometry(.09,.42,4,8),pn,s*.3,.12,-.08);leg.rotation.set(-.5,0,s*.75);sph(g,.1,M('#5d4037',.6),s*.47,-.12,-.22,1,.8,1.6);
    const arm=mesh(g,new T.CapsuleGeometry(.065,.36,4,8),sh,s*.25,.58,-.26);arm.rotation.set(-1.15,0,-s*.25);sph(g,.07,sk,s*.2,.44,-.45);}
  cyl(g,.07,.1,sk,0,.83,-.05);const head=new T.Group();head.position.set(0,1.03,-.07);g.add(head);u.head=head;head.scale.setScalar(.9);sph(head,.2,sk,0,0,0,1,1.08,1);
  for(const s of[-1,1]){sph(head,.045,M('#fff',.3),s*.075,.02,-.172,1,1.15,.6);sph(head,.028,M(girl?'#3f6b3a':'#4a2c17',.3),s*.076,.02,-.195);sph(head,.013,M('#000',.2),s*.076,.02,-.213);sph(head,.008,new T.MeshBasicMaterial({color:'#fff'}),s*.07,.034,-.222);
    const b=mesh(head,new T.BoxGeometry(.075,.014,.014),hm,s*.075,.085,-.185);b.rotation.z=-s*.12;sph(head,.045,sk,s*.2,0,0,.5,1.1,.8);sph(head,.03,M('#f48fb1',.8),s*.12,-.06,-.15,1,.6,.4);}
  sph(head,.028,sk,0,-.025,-.2,1,1,1.2);const mo=mesh(head,new T.TorusGeometry(.05,.009,6,14,Math.PI),M(girl?'#d81b60':'#9f4a3a',.5),0,-.075,-.175);mo.rotation.z=Math.PI;
  const cap=mesh(head,new T.SphereGeometry(.212,18,12,0,6.283,0,Math.PI*.55),hm,0,.02,.012);cap.rotation.x=.25;
  if(girl){sph(head,.2,hm,0,-.16,.1,1.02,1.5,.62);for(const s of[-1,1])sph(head,.07,hm,s*.19,-.14,0,.8,2.6,1);const bw=M('#ec407a',.5);sph(head,.055,bw,.1,.2,.05,1.5,1,.6);sph(head,.055,bw,-.1,.2,.05,1.5,1,.6);sph(head,.03,bw,0,.2,.03);
    const pt=sph(head,.08,hm,0,-.05,.26,.9,2.6,.9);pt.rotation.x=-.35;u.pony=pt;}
  else{for(let i=-2;i<=2;i++){const c=cone(head,.045,.11,hm,i*.065,.2,-.1+Math.abs(i)*.03);c.rotation.x=-.5;c.rotation.z=-i*.2;}const cp=M(shirt,.5);const br=mesh(head,new T.CylinderGeometry(.21,.21,.02,18,1,false,Math.PI*.5,Math.PI),cp,0,.09,-.1);br.scale.z=1.5;br.rotation.x=.12;const dm=mesh(head,new T.SphereGeometry(.22,18,10,0,6.283,0,Math.PI*.42),cp,0,.04,0);dm.rotation.x=-.05;}
  return g;}
window.ANIMALS={LIST,find,fuse,buildAnimal,buildRider,animate,clean};
})();
