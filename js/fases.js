/* Geração das fases: corrida para frente, lateral, subida e arenas dos chefes. */
/* ================= construção das fases ================= */
const lvG=new THREE.Group();scene.add(lvG);
let D=null,B=null,HZ=[];
function enemyKind(I,r,want){const e=I.en;if(want&&e[want])return want;if(e.fly&&r()<.35)return 'fly';return 'walk'}

function genFront(D,r,d,I){
 const P=D.plats;P.push({x:0,y:0,z:-3,w:5,d:10});
 let z=-8,x=0,y=0,lastCr=false;const segs=8+Math.round(d*8);
 for(let s=0;s<segs;s++){
  let gap=1+r()*(.9+d*1.2);let len=4+r()*5;const w=3+r()*2;
  const ny=clamp(y+(r()-.5)*1,-1,2.5);if(ny>y)gap=Math.min(gap,3.1-(ny-y));
  x=clamp(x+(r()-.5)*2.4,-3,3);
  if(gap>2.3&&I.en.hop&&r()<.35)D.ens.push({k:'hop',x,by:Math.min(y,ny)-1.6,z:z-gap/2,per:3+r(),ph:r()*3});
  y=ny;z-=gap;const f=r();
  const pv=P[P.length-1],firme=!lastCr&&!pv.mv&&pv.d>=4;
  if(I.v2&&s>1&&!lastCr&&!P[P.length-1].bl&&f>.86){for(let k=0;k<2;k++){P.push({x,y,z:z-1.8,w:2.8,d:3.6,thin:1,bl:{per:3.6,ph:3.6-k*.5}});D.fruits.push({x,y,z:z-1.8});z-=3.6;if(k<1)z-=1}len=0}// plataformas que piscam
  else if(s>0&&firme&&f<.08+d*.18){len=4;P.push({x,y,z:z-len/2,w:2.8,d:len,mv:{ax:'x',a:1+r()*.6,s:.6+r()*.3,ph:r()*6}})}
  else if(s>1&&f<.12+d*.28){for(let k=0;k<2;k++){P.push({x,y,z:z-1.8,w:2.8,d:3.6,cr:1});D.fruits.push({x,y,z:z-1.8});z-=3.6;if(k<1)z-=1}len=0}
  else{
   P.push({x,y,z:z-len/2,w,d:len});
   for(let k=0;k<Math.floor(len/1.6);k++)if(r()<.6)D.fruits.push({x:x+(r()-.5)*(w-1.2),y,z:z-.8-k*1.6});
   if(r()<.7){const n=1+(r()*3|0),cz=z-len*(.25+r()*.1);for(let k=0;k<n;k++)D.crates.push({x:x+(k-(n-1)/2)*.9,y:y+.4,z:cz,b:r()<.1,t:I.v2&&n<3&&k===n-1&&r()<.45?1:0})}
   if(len>6&&r()<.15+d*.3)D.spikes.push({x,y,z:z-len*.52,w,d:1.3,per:3,ph:r()*3});
   if(len>6&&r()<.25+d*.3){const k=enemyKind(I,r);D.ens.push({k,x,by:y,z:z-len*.8,amp:Math.max(.3,w/2-.8),sp:.8+r()*.4+d*.5,ph:r()*6})}
   if(s%3===2)D.cps.push({x,y,z:z-.9,w});
  }
  lastCr=!!P[P.length-1].cr;
  if(r()<.7)D.deco.push({x:(r()<.5?-1:1)*(9+r()*7),z:z-r()*Math.max(len,2),s:.8+r()*.6});
  z-=len;
 }
 z-=2;P.push({x,y,z:z-4,w:6,d:8});D.goal=new THREE.Vector3(x,y,z-5.5);
}
function genChase(D,r,d,I){
 // Fuga (inspirada nas fases de pedra rolante do Crash): a capivara corre na direção da câmera e uma pedra rola atrás.
 // Sem plataformas móveis nem espinhos, buracos menores: o desafio é não parar.
 const P=D.plats;P.push({x:0,y:0,z:-4,w:5,d:12});
 let z=-10,x=0,y=0,lastCr=false;const segs=10+Math.round(d*6);
 for(let s=0;s<segs;s++){
  let gap=r()<.35?0:1+r()*(.6+d*.9),len=5+r()*5;const w=3.4+r()*1.6;
  const ny=clamp(y+(r()-.5)*.8,-1,2);if(gap>0&&ny>y)gap=Math.min(gap,2.8-(ny-y));
  x=clamp(x+(r()-.5)*1.6,-2,2);if(gap>0)y=ny;z-=gap;
  if(gap>0&&s>1&&!lastCr&&r()<.25+d*.2){for(let k=0;k<2;k++){P.push({x,y,z:z-1.8,w:3,d:3.6,cr:1});D.fruits.push({x,y,z:z-1.8});z-=3.6;if(k<1)z-=.9}len=0}
  else{P.push({x,y,z:z-len/2,w,d:len});
   for(let k=0;k<Math.floor(len/1.6);k++)if(r()<.65)D.fruits.push({x:x+(r()-.5)*(w-1.2),y,z:z-.8-k*1.6});
   if(r()<.45){const n=1+(r()*2|0),cz=z-len*(.3+r()*.3);for(let k=0;k<n;k++)D.crates.push({x:x+(k-(n-1)/2)*.95,y:y+.4,z:cz,t:k===0&&r()<.3?1:0})}
   if(s%3===2)D.cps.push({x,y,z:z-.9,w});
  }
  lastCr=!!P[P.length-1].cr;
  if(r()<.7)D.deco.push({x:(r()<.5?-1:1)*(9+r()*7),z:z-r()*Math.max(len,2),s:.8+r()*.6});
  z-=len;
 }
 z-=1.5;P.push({x,y,z:z-4,w:6,d:8});D.goal=new THREE.Vector3(x,y,z-5.5);
 D.chase={z:6,x:0,y:0,sp:4.2+d*.9,r:1.6};
}
function genSide(D,r,d,I){
 const P=D.plats;P.push({x:3,y:0,z:0,w:10,d:3});
 let x=8,y=0,lastCr=false;const segs=9+Math.round(d*7);// nunca plataforma móvel logo depois de uma que desmorona
 for(let s=0;s<segs;s++){
  let gap=1+r()*(.8+d*1.3);
  const ny=clamp(y+(r()-.5)*1.8,-.5,3.5);if(ny>y)gap=Math.min(gap,3.1-(ny-y)*.8);
  if(gap>2.3&&I.en.hop&&r()<.35)D.ens.push({k:'hop',x:x+gap/2,by:Math.min(y,ny)-1.6,z:0,per:3+r(),ph:r()*3});
  y=ny;x+=gap;const f=r();
  const pv=P[P.length-1],firme=!lastCr&&!pv.mv&&!pv.thin&&pv.w>=4;
  if(I.v2&&s>1&&!lastCr&&!P[P.length-1].bl&&f>.84){const n=2+(r()*2|0);for(let k=0;k<n;k++){P.push({x:x+1.8,y,z:0,w:3.6,d:2.6,thin:1,bl:{per:3.6,ph:3.6-k*.45}});D.fruits.push({x:x+1.8,y,z:0});x+=3.6;if(k<n-1)x+=.9}}// plataformas que piscam
  else if(s>0&&firme&&f<.12+d*.16){const ax=r()<.5?'x':'y',a=ax==='x'?.9+r()*.5:.7+r()*.3,len=3.6;
   P.push({x:x+len/2+(ax==='x'?a:0),y,z:0,w:len,d:2.8,mv:{ax,a,s:.6+r()*.3,ph:r()*6}});x+=len+(ax==='x'?2*a:0)}
  else if(s>0&&f<.24+d*.16&&y<3){const n=2+(r()*2|0);
   for(let k=0;k<n;k++){y+=.8;// sempre sobe: degrau reto faz o pulo passar do bloquinho
   P.push({x:x+1.6,y,z:0,w:3.2,d:2.6,cr:!P[P.length-1].cr&&r()<d*.4?1:0,thin:1});D.fruits.push({x:x+1.6,y,z:0});x+=3.2;if(k<n-1)x+=1}}
  else{
   const len=3.5+r()*5.5;P.push({x:x+len/2,y,z:0,w:len,d:3,cr:!lastCr&&len<4.5&&r()<d*.3?1:0});
   for(let k=0;k<Math.floor(len/1.5);k++)if(r()<.6)D.fruits.push({x:x+.8+k*1.5,y,z:0});
   if(r()<.65){const n=1+(r()*2|0),cx=x+len*.22;const bb=r()<.15;for(let k=0;k<n;k++)D.crates.push({x:cx+k*.9,y:y+.4,z:0,b:bb&&k===0,t:I.v2&&!bb&&k===n-1&&r()<.35?1:0});if(bb)for(let k=0;k<4;k++)D.fruits.push({x:cx,y:y+1.8+k*.6,z:0})}
   if(len>(I.v2?6.4:5)&&r()<.15+d*.3)D.spikes.push({x:x+len*(I.v2?.6:.5),y,z:0,w:1.4,d:3,per:3,ph:r()*3});
   if(len>5&&r()<.25+d*.35){const k=enemyKind(I,r);D.ens.push({k,x:x+len*.78,by:y,z:0,amp:Math.min(len*.16,1.4),sp:.8+r()*.4+d*.5,ph:r()*6})}
   if(s%3===2)D.cps.push({x:x+.9,y,z:0,w:3,ax:'x'});
   x+=len;
  }
  lastCr=!!P[P.length-1].cr;
  if(r()<.8)D.deco.push({x:x-r()*4,z:-(7+r()*8),s:.8+r()*.6});
 }
 x+=2;P.push({x:x+4,y,z:0,w:8,d:3});D.goal=new THREE.Vector3(x+5.5,y,0);
}
function genClimb(D,r,d,I){
 // Subida em 3 colunas (esquerda, meio, direita) para nunca ter plataforma bem em cima da outra.
 const P=D.plats;P.push({x:0,y:0,z:0,w:10,d:3});
 const COL=[-3.1,0,3.1];let y=0,ci=1,dir=r()<.5?1:-1,last=P[0];const steps=11+Math.round(d*9);
 const place=(w)=>{let x=COL[ci]+(r()-.5)*.4;const need=(w+last.w)/2+.35;if(last!==P[0]&&Math.abs(x-last.x)<need)x=last.x+Math.sign(x-last.x||dir)*need;return clamp(x,-4.2,4.2)};
 for(let s=0;s<steps;s++){
  if(ci+dir<0||ci+dir>2)dir=-dir;ci+=dir;
  const cp=s%4===3;let bnc=false;
  if(!cp&&d>.04&&last!==P[0]&&!last.mv&&!last.cr&&r()<.18){bnc=true;D.crates.push({x:last.x,y:last.y+.4,z:0,b:1})}
  y+=bnc?3.6:1.15+r()*.45;
  const w=cp?3.2:2.2+r()*.5,p={x:place(w),y,z:0,w,d:2.6,thin:1};
  if(!cp&&!bnc){const f=r();if(!last.cr&&!last.mv&&f<.1+d*.15)p.mv={ax:'y',a:.5+r()*.3,s:.6+r()*.3,ph:r()*6};else if(f<.1+d*.35)p.cr=1}
  P.push(p);
  if(bnc)for(let k=0;k<3;k++)D.fruits.push({x:(last.x+p.x)/2,y:last.y+1.4+k*1,z:0});
  if(cp){D.cps.push({x:p.x,y,z:0,w,ax:'y'});if(d>.15){const k=enemyKind(I,r);D.ens.push({k,x:p.x,by:y,z:0,amp:.7,sp:.8+d*.4,ph:r()*6})}}
  else if(r()<.6)D.fruits.push({x:p.x,y,z:0});
  last=p;
 }
 if(ci+dir<0||ci+dir>2)dir=-dir;ci+=dir;
 y+=1.3;const w=3.6,gp={x:place(w),y,z:0,w,d:3,thin:1};P.push(gp);D.goal=new THREE.Vector3(gp.x,y,0);D.top=y;
}
function genBoss(D,i,I){
 D.plats.push({circ:1,x:0,y:0,z:0,r:9.5});
 for(let k=0;k<8;k++){const a=k/8*TAU+.3;D.deco.push({x:Math.cos(a)*16,z:Math.sin(a)*16-2,s:1.1})}
 if(i===1)D.trees=[0,1,2,3,4,5].map(k=>PI/6+k*PI/3);
 if(i===2)for(let k=0;k<4;k++){const a=PI/4+k*PI/2;D.plats.push({circ:1,x:Math.cos(a)*6.6,y:.9,z:Math.sin(a)*6.6,r:1.15,solid:1,col:0x8a8a8a,thin:1})}
 if(i===5)D.plats.push({circ:1,x:0,y:1.1,z:0,r:1.4,solid:1,col:0x2a2a2a,thin:1});
 if(i===11)D.moon=1;
}

function buildWorld(n){
 while(lvG.children.length)lvG.remove(lvG.children[0]);
 HZ=[];B=null;
 const E=ETAPAS[n],isl=E.isl,k=E.k,I=ISL[isl],boss=E.boss,type=boss?'boss':I.types[k],L=isl*5+k,d=boss?0:I.dif?I.dif[0]+(I.dif[1]-I.dif[0])*k/(I.types.length-1):isl<6?L/29:.5+(L-30)/14*.4;// ilhas novas: de 0,5 a 0,9
 D={n,isl,k,I,type,boss,dark:!boss&&!!(I.escuro&&I.escuro.includes(k)),plats:[],crates:[],fruits:[],ens:[],spikes:[],cps:[],deco:[],goal:null};
 const r=rng(5000+isl*131+k*17+((I.sem&&I.sem[k])||0)*7919);// sem: troca o sorteio de uma fase (ilhas novas)
 if(boss)genBoss(D,isl,I);else if(type==='front')genFront(D,r,d,I);else if(type==='chase')genChase(D,r,d,I);else if(type==='side')genSide(D,r,d,I);else genClimb(D,r,d,I);
 for(const p of D.plats){
  const g=new THREE.Group();g.position.set(p.x,p.y,p.z);lvG.add(g);p.mesh=g;p.bx=p.x;p.by=p.y;p.bz=p.z;p.dx=p.dy=p.dz=0;p.ct=0;p.gone=false;p.fall=0;
  if(p.circ){mk(CYL,p.col||I.top,0,-.15,0,p.r*2,.3,p.r*2,g);mk(CYL,p.col?0x5a5a5a:I.ground,0,p.thin?-.55:-1.8,0,p.r*1.9,p.thin?.8:3,p.r*1.9,g)}
  else if(p.mv){mk(BOX,0xb07a43,0,-.15,0,p.w,.3,p.d,g);mk(BOX,0x7a4f28,0,-.36,0,p.w*.8,.14,p.d*.8,g)}
  else if(p.bl){mk(BOX,ME(0x7fd3ff),0,-.15,0,p.w,.3,p.d,g);mk(BOX,ME(0x4a9fdf),0,-.4,0,p.w*.8,.2,p.d*.8,g)}// pisca
  else if(p.cr){mk(BOX,0xd9b27a,0,-.15,0,p.w,.3,p.d,g);mk(BOX,0x9a7a4a,0,-.42,0,p.w*.8,.24,p.d*.8,g)}
  else{mk(BOX,I.top,0,-.15,0,p.w,.3,p.d,g);const hb=p.thin?.25:p.y+3.6;mk(BOX,I.ground,0,-.3-hb/2,0,p.w*.92,hb,p.d*.92,g)}
 }
 for(const c of D.crates){if(c.t)c.b=false;c.m=mk(BOX,c.t?tntMat:c.b?bounceMat:crateMat,c.x,c.y,c.z,.8,.8,.8,lvG);c.alive=true}
 for(const f of D.fruits){f.m=mk(SPH,D.dark?ME(0xffb000):0xffb000,f.x,f.y+.75,f.z,.34,.42,.34,lvG);f.alive=true;f.ph=rnd()*6}
 for(const e of D.ens){const t=e.k==='hop'?I.en.hop:e.k==='fly'?I.en.fly:I.en.walk;e.m=eMesh(t);lvG.add(e.m);e.alive=true;e.bx=e.x;e.y=e.by;e.m.position.set(e.x,e.y,e.z)}
 for(const s of D.spikes){const g=new THREE.Group();g.position.set(s.x,s.y,s.z);lvG.add(g);mk(BOX,0x55555f,0,.03,0,s.w,.06,s.d,g);const c=new THREE.Group();g.add(c);s.c=c;
  const nx=clamp(Math.round(s.w/.7),1,6),nz=clamp(Math.round(s.d/.7),1,4);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)mk(CONE,0xe6e6f0,(a-(nx-1)/2)*s.w/nx,.35,(b-(nz-1)/2)*s.d/nz,.36,.7,.36,c)}
 for(const c of D.cps){const ox=c.ax?(c.ax==='x'?0:c.w/2-.4):c.w/2-.35;mk(CYL,0xffffff,c.x+ox,c.y+.8,c.z,.09,1.6,.09,lvG);c.flag=mk(BOX,0xdddddd,c.x+ox-.35,c.y+1.4,c.z,.7,.42,.05,lvG);c.hit=false}
 const dy=type==='climb'?-1.9:-1.9;
 for(const o of D.deco){mk(CYL,I.lava?0x2a2326:I.sand,o.x,-2.6,o.z,3.4*o.s,1.4,3.4*o.s,lvG);deco(I.deco,o.x,dy,o.z,o.s,lvG)}
 if(type==='climb'){const H=D.top+10,wc=I.lava===2?0x5a5a66:I.ground;mk(BOX,wc,0,H/2-3,-2.4,17,H,1,lvG);
  for(let yy=2;yy<H-4;yy+=4.5)for(const xx of [-6,6])mk(BOX,ME(I.hemi<.7?0xffd24a:0x2a2a3a),xx,yy,-1.85,.9,1.3,.1,lvG)}
 if(D.goal){D.ring=mk(TOR,ME(0xffc928),D.goal.x,D.goal.y+1.5,D.goal.z,1,1,1,lvG);if(type==='side'||type==='climb')D.ring.rotation.y=0;else D.ring.rotation.y=0;mk(CYL,0xfff2b0,D.goal.x,D.goal.y+.04,D.goal.z,2.6,.08,2.6,lvG)}
 if(D.chase){const g=new THREE.Group(),c=D.chase;lvG.add(g);c.m=g;// pedra rolante (ou barril)
  if(I.chaser==='barril'){const b=mk(CYL,0x8a5a3a,0,0,0,3.1,2.8,3.1,g);b.rotation.z=PI/2;for(const x of [-1,0,1]){const a=mk(CYL,0x3a2a1a,x,0,0,3.25,.18,3.25,g);a.rotation.z=PI/2}}
  else{const p=I.pedra||[0x8a8a80,0x5a5a55];mk(SPH,p[0],0,0,0,3.2,3.2,3.2,g);for(let k=0;k<7;k++){const a=k*2.4,b=k*1.3;mk(SPH,p[1],Math.cos(a)*Math.cos(b)*1.45,Math.sin(b)*1.45,Math.sin(a)*Math.cos(b)*1.45,.8,.8,.8,g)}}
  g.position.set(c.x,c.r,c.z)}
 if(boss)bossInit(isl);
 if(save.ch===1){const r2=rng(900+n),pts=[];// flores da Bia nos pisos
  for(const p of D.plats){if(p.mv||p.cr||p.solid)continue;const k=p.circ?24:clamp(Math.round(p.w*p.d/5),1,5);
   for(let j=0;j<k;j++){if(p.circ){const a=r2()*TAU,rr=3+r2()*(p.r-3.5);pts.push([p.x+Math.cos(a)*rr,p.y,p.z+Math.sin(a)*rr])}else pts.push([p.x+(r2()-.5)*(p.w-.4),p.y,p.z+(r2()-.5)*(p.d-.4)])}}
  canteiro(lvG,pts)}
 D.totalCrates=D.crates.filter(c=>!c.b).length;sea.position.y=-3.2;
}
