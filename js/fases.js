/* Geração das fases: corrida para frente, lateral, subida e arenas dos chefes. */
/* ================= construção das fases ================= */
const lvG=new THREE.Group();scene.add(lvG);
let D=null,B=null,HZ=[];
function enemyKind(I,r,want){const e=I.en;if(want&&e[want])return want;if(e.fly&&r()<.35)return 'fly';return 'walk'}

function genFront(D,r,d,I){
 const P=D.plats;P.push({x:0,y:0,z:-3,w:5,d:10});
 let z=-8,x=0,y=0;const segs=9+Math.round(d*9);
 for(let s=0;s<segs;s++){
  let gap=1.2+r()*(1.2+d*1.6);let len=4+r()*6;const w=2.8+r()*2;
  const ny=clamp(y+(r()-.5)*1.4,-1,2.5);if(ny>y)gap=Math.min(gap,4.4-(ny-y));
  x=clamp(x+(r()-.5)*3,-3,3);
  if(gap>2.2&&I.en.hop&&r()<.55)D.ens.push({k:'hop',x,by:Math.min(y,ny)-2.4,z:z-gap/2,per:2.2+r(),ph:r()*3});
  y=ny;z-=gap;const f=r();
  if(s>0&&f<.1+d*.22){len=3.2;P.push({x,y,z:z-len/2,w:2.6,d:len,mv:{ax:'x',a:1.5+r()*1.1,s:.9+r()*.6,ph:r()*6}})}
  else if(s>0&&f<.16+d*.36){const n=2+(r()*2|0);for(let k=0;k<n;k++){P.push({x,y,z:z-1.1,w:2.4,d:2.2,cr:1});D.fruits.push({x,y,z:z-1.1});z-=2.2;if(k<n-1)z-=1.3}len=0}
  else{
   P.push({x,y,z:z-len/2,w,d:len});
   for(let k=0;k<Math.floor(len/1.6);k++)if(r()<.6)D.fruits.push({x:x+(r()-.5)*(w-1.2),y,z:z-.8-k*1.6});
   if(r()<.7){const n=1+(r()*3|0),cz=z-len*(.25+r()*.1);for(let k=0;k<n;k++)D.crates.push({x:x+(k-(n-1)/2)*.9,y:y+.4,z:cz,b:r()<.1})}
   if(len>6&&r()<.25+d*.45)D.spikes.push({x,y,z:z-len*.52,w,d:1.3,per:2.4,ph:r()*2.4});
   if(len>6&&r()<.3+d*.4){const k=enemyKind(I,r);D.ens.push({k,x,by:y,z:z-len*.8,amp:Math.max(.3,w/2-.7),sp:1.2+r()*.8+d,ph:r()*6})}
   if(s%4===3)D.cps.push({x,y,z:z-.9,w});
  }
  if(r()<.7)D.deco.push({x:(r()<.5?-1:1)*(9+r()*7),z:z-r()*Math.max(len,2),s:.8+r()*.6});
  z-=len;
 }
 z-=2.2;P.push({x,y,z:z-4,w:6,d:8});D.goal=new THREE.Vector3(x,y,z-5.5);
}
function genSide(D,r,d,I){
 const P=D.plats;P.push({x:3,y:0,z:0,w:10,d:3});
 let x=8,y=0;const segs=10+Math.round(d*8);
 for(let s=0;s<segs;s++){
  let gap=1.1+r()*(1+d*1.8);
  const ny=clamp(y+(r()-.5)*2.4,-.5,4);if(ny>y)gap=Math.min(gap,4.3-(ny-y)*.9);
  if(gap>2.2&&I.en.hop&&r()<.55)D.ens.push({k:'hop',x:x+gap/2,by:Math.min(y,ny)-2.4,z:0,per:2.2+r(),ph:r()*3});
  y=ny;x+=gap;const f=r();
  if(s>0&&f<.14+d*.2){const ax=r()<.5?'x':'y',a=ax==='x'?1.2+r()*.6:1+r()*.6,len=2.6;
   P.push({x:x+len/2+(ax==='x'?a:0),y,z:0,w:len,d:2.6,mv:{ax,a,s:.9+r()*.5,ph:r()*6}});x+=len+(ax==='x'?2*a:0)}
  else if(s>0&&f<.28+d*.2){const dir=r()<.5?1:-1,n=2+(r()*2|0);
   for(let k=0;k<n;k++){y=clamp(y+dir*1,-.5,4.5);P.push({x:x+.9,y,z:0,w:1.8,d:2.4,cr:r()<d*.6?1:0,thin:1});D.fruits.push({x:x+.9,y,z:0});x+=1.8;if(k<n-1)x+=1.4}}
  else{
   const len=3+r()*6;P.push({x:x+len/2,y,z:0,w:len,d:3,cr:len<4.5&&r()<d*.4?1:0});
   for(let k=0;k<Math.floor(len/1.5);k++)if(r()<.6)D.fruits.push({x:x+.8+k*1.5,y,z:0});
   if(r()<.65){const n=1+(r()*2|0),cx=x+len*.22;const bb=r()<.15;for(let k=0;k<n;k++)D.crates.push({x:cx+k*.9,y:y+.4,z:0,b:bb&&k===0});if(bb)for(let k=0;k<4;k++)D.fruits.push({x:cx,y:y+2.4+k*.9,z:0})}
   if(len>5&&r()<.25+d*.45)D.spikes.push({x:x+len*.5,y,z:0,w:1.4,d:3,per:2.4,ph:r()*2.4});
   if(len>5&&r()<.35+d*.4){const k=enemyKind(I,r);D.ens.push({k,x:x+len*.78,by:y,z:0,amp:Math.min(len*.16,1.6),sp:1.2+r()*.8+d,ph:r()*6})}
   if(s%4===3)D.cps.push({x:x+.9,y,z:0,w:3,ax:'x'});
   x+=len;
  }
  if(r()<.8)D.deco.push({x:x-r()*4,z:-(7+r()*8),s:.8+r()*.6});
 }
 x+=2;P.push({x:x+4,y,z:0,w:8,d:3});D.goal=new THREE.Vector3(x+5.5,y,0);
}
function genClimb(D,r,d,I){
 const P=D.plats;P.push({x:0,y:0,z:0,w:10,d:3});
 let y=0,x=0,side=r()<.5?1:-1,last=P[0];const steps=12+Math.round(d*10);
 for(let s=0;s<steps;s++){
  if(s%5===4){y+=1.6;const p={x:0,y,z:0,w:9,d:3,thin:1};P.push(p);D.cps.push({x:0,y,z:0,w:9,ax:'y'});
   if(r()<.7)D.crates.push({x:-3,y:y+.4,z:0});
   const k=enemyKind(I,r);D.ens.push({k,x:1.5,by:y,z:0,amp:1.8,sp:1.2+d,ph:r()*6});x=0;last=p;continue}
  let bnc=false;
  if(d>.04&&!last.mv&&!last.cr&&r()<.2){bnc=true;D.crates.push({x:last.x,y:last.y+.4,z:0,b:1});for(let k=0;k<3;k++)D.fruits.push({x:last.x,y:last.y+1.6+k*1.1,z:0});y+=4.1;x=clamp(last.x+side*(.6+r()*1.2),-3.2,3.2)}
  else{y+=1.25+r()*.55;side=r()<.8?-side:side;x=clamp(side*(.8+r()*1.6),-3.4,3.4)}
  const w=2.2+r()*1.6,f=r(),p={x,y,z:0,w,d:2.6,thin:1};
  if(!bnc&&f<.12+d*.2)p.mv={ax:'x',a:1+r()*.7,s:.8+r()*.5,ph:r()*6};
  else if(!bnc&&f<.12+d*.45)p.cr=1;
  P.push(p);if(r()<.7)D.fruits.push({x,y,z:0});last=p;
 }
 y+=1.6;P.push({x:0,y,z:0,w:8,d:3,thin:1});D.goal=new THREE.Vector3(0,y,0);D.top=y;
}
function genBoss(D,i,I){
 D.plats.push({circ:1,x:0,y:0,z:0,r:9.5});
 for(let k=0;k<8;k++){const a=k/8*TAU+.3;D.deco.push({x:Math.cos(a)*16,z:Math.sin(a)*16-2,s:1.1})}
 if(i===1)D.trees=[0,1,2,3,4,5].map(k=>PI/6+k*PI/3);
 if(i===2)for(let k=0;k<4;k++){const a=PI/4+k*PI/2;D.plats.push({circ:1,x:Math.cos(a)*6.6,y:.9,z:Math.sin(a)*6.6,r:1.15,solid:1,col:0x8a8a8a,thin:1})}
 if(i===5)D.plats.push({circ:1,x:0,y:1.1,z:0,r:1.4,solid:1,col:0x2a2a2a,thin:1});
}

function buildWorld(n){
 while(lvG.children.length)lvG.remove(lvG.children[0]);
 HZ=[];B=null;
 const isl=n/6|0,k=n%6,I=ISL[isl],boss=k===5,type=boss?'boss':I.types[k],L=isl*5+k,d=boss?0:L/29;
 D={n,isl,k,I,type,plats:[],crates:[],fruits:[],ens:[],spikes:[],cps:[],deco:[],goal:null};
 const r=rng(5000+isl*131+k*17);
 if(boss)genBoss(D,isl,I);else if(type==='front')genFront(D,r,d,I);else if(type==='side')genSide(D,r,d,I);else genClimb(D,r,d,I);
 for(const p of D.plats){
  const g=new THREE.Group();g.position.set(p.x,p.y,p.z);lvG.add(g);p.mesh=g;p.bx=p.x;p.by=p.y;p.bz=p.z;p.dx=p.dy=p.dz=0;p.ct=0;p.gone=false;p.fall=0;
  if(p.circ){mk(CYL,p.col||I.top,0,-.15,0,p.r*2,.3,p.r*2,g);mk(CYL,p.col?0x5a5a5a:I.ground,0,p.thin?-.55:-1.8,0,p.r*1.9,p.thin?.8:3,p.r*1.9,g)}
  else if(p.mv){mk(BOX,0xb07a43,0,-.15,0,p.w,.3,p.d,g);mk(BOX,0x7a4f28,0,-.36,0,p.w*.8,.14,p.d*.8,g)}
  else if(p.cr){mk(BOX,0xd9b27a,0,-.15,0,p.w,.3,p.d,g);mk(BOX,0x9a7a4a,0,-.42,0,p.w*.8,.24,p.d*.8,g)}
  else{mk(BOX,I.top,0,-.15,0,p.w,.3,p.d,g);const hb=p.thin?.6:p.y+3.6;mk(BOX,I.ground,0,-.3-hb/2,0,p.w*.92,hb,p.d*.92,g)}
 }
 for(const c of D.crates){c.m=mk(BOX,c.b?bounceMat:crateMat,c.x,c.y,c.z,.8,.8,.8,lvG);c.alive=true}
 for(const f of D.fruits){f.m=mk(SPH,0xffb000,f.x,f.y+.75,f.z,.34,.42,.34,lvG);f.alive=true;f.ph=rnd()*6}
 for(const e of D.ens){const t=e.k==='hop'?I.en.hop:e.k==='fly'?I.en.fly:I.en.walk;e.m=eMesh(t);lvG.add(e.m);e.alive=true;e.bx=e.x;e.y=e.by;e.m.position.set(e.x,e.y,e.z)}
 for(const s of D.spikes){const g=new THREE.Group();g.position.set(s.x,s.y,s.z);lvG.add(g);mk(BOX,0x55555f,0,.03,0,s.w,.06,s.d,g);const c=new THREE.Group();g.add(c);s.c=c;
  const nx=clamp(Math.round(s.w/.7),1,6),nz=clamp(Math.round(s.d/.7),1,4);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)mk(CONE,0xe6e6f0,(a-(nx-1)/2)*s.w/nx,.35,(b-(nz-1)/2)*s.d/nz,.36,.7,.36,c)}
 for(const c of D.cps){const ox=c.ax?(c.ax==='x'?0:c.w/2-.4):c.w/2-.35;mk(CYL,0xffffff,c.x+ox,c.y+.8,c.z,.09,1.6,.09,lvG);c.flag=mk(BOX,0xdddddd,c.x+ox-.35,c.y+1.4,c.z,.7,.42,.05,lvG);c.hit=false}
 const dy=type==='climb'?-1.9:-1.9;
 for(const o of D.deco){mk(CYL,I.lava?0x2a2326:I.sand,o.x,-2.6,o.z,3.4*o.s,1.4,3.4*o.s,lvG);deco(I.deco,o.x,dy,o.z,o.s,lvG)}
 if(type==='climb'){const H=D.top+10,wc=I.lava===2?0x5a5a66:I.ground;mk(BOX,wc,0,H/2-3,-2.4,17,H,1,lvG);
  for(let yy=2;yy<H-4;yy+=4.5)for(const xx of [-6,6])mk(BOX,ME(I.hemi<.7?0xffd24a:0x2a2a3a),xx,yy,-1.85,.9,1.3,.1,lvG)}
 if(D.goal){D.ring=mk(TOR,ME(0xffc928),D.goal.x,D.goal.y+1.5,D.goal.z,1,1,1,lvG);if(type==='side'||type==='climb')D.ring.rotation.y=0;else D.ring.rotation.y=0;mk(CYL,0xfff2b0,D.goal.x,D.goal.y+.04,D.goal.z,2.6,.08,2.6,lvG)}
 if(boss)bossInit(isl);
 D.totalCrates=D.crates.filter(c=>!c.b).length;sea.position.y=-3.2;
}
