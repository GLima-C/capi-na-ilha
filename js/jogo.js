/* Física, colisões, câmera, mapa animado e o laço principal do jogo. */
/* ================= jogo ================= */
function updPlats(dt){
 for(const p of D.plats){
  let nx=p.bx,ny=p.by,nz=p.bz;
  if(p.mv){const v=Math.sin(time*p.mv.s+p.mv.ph)*p.mv.a;if(p.mv.ax==='x')nx+=v;else if(p.mv.ax==='y')ny+=v;else nz+=v}
  let sh=0;
  if(p.bl){const q=(time+p.bl.ph)%p.bl.per,on=q<p.bl.per*.66;p.gone=!on;p.mesh.visible=on&&!(q>p.bl.per*.66-.7&&Math.floor(time*12)%2)}// pisca: some e volta
  if(p.cr){
   if(p.ct>0&&!p.gone){p.ct-=dt;sh=Math.sin(time*60)*.06;if(p.ct<=0){p.gone=true;p.gt=2.6;p.fall=0}}
   if(p.gone){p.fall+=dt*7;ny-=p.fall;p.gt-=dt;p.mesh.visible=p.fall<10;if(p.gt<=0){p.gone=false;p.ct=0;p.fall=0;ny=p.by;p.mesh.visible=true}}
  }
  p.dx=nx-p.x;p.dy=ny-p.y;p.dz=nz-p.z;p.x=nx;p.y=ny;p.z=nz;p.mesh.position.set(nx+sh,ny,nz);
 }
}
function inside(p,x,z,m){return p.circ?Math.hypot(x-p.x,z-p.z)<=p.r+m:Math.abs(x-p.x)<=p.w/2+m&&Math.abs(z-p.z)<=p.d/2+m}
function camTarget(){
 const p=P.pos,t=D.type,yy=Math.max(p.y,-1),wide=cam.aspect<1?1.45:1;
 if(t==='front')return{p:new THREE.Vector3(p.x*.7,yy+3.4,p.z+6.6*wide),l:new THREE.Vector3(p.x*.85,yy+.7,p.z-3)};
 if(t==='chase')return{p:new THREE.Vector3(p.x*.6,yy+6*Math.sqrt(wide),p.z-10*wide),l:new THREE.Vector3(p.x*.8,yy+.4,p.z+1)};// fuga: câmera na frente, olhando a capivara vir
 if(t==='side')return{p:new THREE.Vector3(p.x+2.4,yy+2.3,11.5*wide),l:new THREE.Vector3(p.x+2.4,yy+.5,0)};
 if(t==='climb')return{p:new THREE.Vector3(p.x*.4,yy+2.4,13*wide),l:new THREE.Vector3(p.x*.4,yy+1.6,0)};
 return{p:new THREE.Vector3(p.x*.45,9*Math.sqrt(wide),p.z*.35+13.5*wide),l:new THREE.Vector3(p.x*.45,.5,p.z*.35-1.5)};
}
function updPlay(dt){
 time+=dt;if(window.__bot)window.__bot(dt);updPlats(dt);
 const T=D.type,lane=T==='side'||T==='climb';
 if(P.on&&P.gp&&!P.gp.gone){P.pos.x+=P.gp.dx;P.pos.y+=P.gp.dy;P.pos.z+=P.gp.dz}
 const sp=6,ix=T==='chase'?-inp.x:inp.x,iz=inp.z,a=P.on?(ix||iz?14:26):8;// solta o direcional = para rápido (mais controle)
 P.vel.x+=(ix*sp-P.vel.x)*Math.min(1,a*dt);P.vel.z+=(iz*sp-P.vel.z)*Math.min(1,a*dt);
 if(P.on)P.coy=.14;else P.coy-=dt;
 if(inp.jq){inp.jq=false;P.jb=.2}
 if(P.jb>0){P.jb-=dt;if(P.coy>0){P.vel.y=13;P.coy=0;P.on=false;P.jb=0;P.boost=false;sfx('jump')}}
 if(inp.sq){inp.sq=false;if(P.spinCD<=0){P.spinT=.45;P.spinCD=.6;sfx('spin')}}
 if(inp.pq){inp.pq=false;pause();return}
 P.spinT-=dt;P.spinCD-=dt;P.inv-=dt;
 const prevY=P.pos.y,g=(P.vel.y>0&&(inp.jump||P.boost))?30:44;
 P.vel.y=Math.max(-26,P.vel.y-g*dt);if(P.vel.y<=0)P.boost=false;
 P.pos.addScaledVector(P.vel,dt);
 if(T==='boss'){const rr=Math.hypot(P.pos.x,P.pos.z);if(rr>9){P.pos.x*=9/rr;P.pos.z*=9/rr}}// arena do chefe tem borda: criança não cai
 if(lane&&Math.abs(P.pos.z)>.6){P.pos.z=Math.sign(P.pos.z)*.6;P.vel.z=0}
 const wasOn=P.on;P.on=false;P.gp=null;
 for(const p of D.plats){if(p.gone)continue;
  if(P.vel.y<=0&&inside(p,P.pos.x,P.pos.z,.35)&&prevY>=p.y-.06&&P.pos.y<=p.y){P.pos.y=p.y;P.vel.y=0;P.on=true;P.gp=p;
   // Pousou na pontinha? Puxa um pouco para dentro do piso para não escorregar e cair.
   if(!wasOn&&!p.circ){const ex=Math.abs(P.pos.x-p.x)-(p.w/2-.25),ez=Math.abs(P.pos.z-p.z)-(p.d/2-.25);
    if(ex>0)P.pos.x-=Math.sign(P.pos.x-p.x)*ex;if(ez>0)P.pos.z-=Math.sign(P.pos.z-p.z)*ez}
   break}}
 // Ajuda na borda: se os pés ficaram um pouquinho abaixo do piso, a capivara sobe nele em vez de cair.
 if(!P.on&&P.vel.y<=3)for(const p of D.plats){if(p.gone)continue;const dy=p.y-P.pos.y;
  if(dy>0&&dy<.5&&inside(p,P.pos.x,P.pos.z,.3)){P.pos.y=p.y;P.vel.y=0;P.on=true;P.gp=p;
   if(!p.circ){const ex=Math.abs(P.pos.x-p.x)-(p.w/2-.25),ez=Math.abs(P.pos.z-p.z)-(p.d/2-.25);if(ex>0)P.pos.x-=Math.sign(P.pos.x-p.x)*ex;if(ez>0)P.pos.z-=Math.sign(P.pos.z-p.z)*ez}
   break}}
 // Lados das plataformas são sólidos: a capivara não atravessa o terreno.
 for(const p of D.plats){if(p.gone||p.circ||p.thin||p.cr||p.mv)continue;
  if(P.pos.y<p.y-.06&&inside(p,P.pos.x,P.pos.z,.32)){
   if(p.y-P.pos.y<.45&&P.vel.y<=6){P.pos.y=p.y;P.vel.y=0;P.on=true;P.gp=p;continue}
   const ox=p.w/2+.32-Math.abs(P.pos.x-p.x),oz=p.d/2+.32-Math.abs(P.pos.z-p.z);
   if(lane||ox<oz){P.pos.x+=P.pos.x<p.x?-ox:ox;P.vel.x=0}else{P.pos.z+=P.pos.z<p.z?-oz:oz;P.vel.z=0}}}
 for(const p of D.plats)if(p.solid&&P.pos.y<p.y-.1){const dx=P.pos.x-p.x,dz=P.pos.z-p.z,d=Math.hypot(dx,dz);if(d<p.r+.3){P.pos.x=p.x+dx/(d||1)*(p.r+.3);P.pos.z=p.z+dz/(d||1)*(p.r+.3)}}
 if(P.on&&P.gp.cr&&P.gp.ct<=0&&!P.gp.gone){P.gp.ct=.85;sfx('crate')}
 const spin=P.spinT>0;
 for(const c of D.crates){if(!c.alive)continue;const dx=P.pos.x-c.x,dz=P.pos.z-c.z,top=c.y+.4;
  if(c.t){// TNT: pulou em cima ou girou perto = conta 3, 2, 1 e explode (fuja!)
   const near=Math.abs(dx)<.66&&Math.abs(dz)<.66,onTop=near&&P.vel.y<=0&&prevY>=top-.12&&P.pos.y<=top+.05;
   if(onTop){P.pos.y=top;P.vel.y=0;P.on=true}// dá para ficar em pé em cima (sem pulo que joga no buraco)
   else if(near&&P.pos.y<top-.12&&P.pos.y+1>c.y-.4){if(lane||Math.abs(dx)>Math.abs(dz))P.pos.x=c.x+(dx<0?-.66:.66);else P.pos.z=c.z+(dz<0?-.66:.66)}
   if(c.cd===undefined){if(onTop||(spin&&Math.hypot(dx,dz)<1.25&&Math.abs(P.pos.y+.4-c.y)<1.1)){c.cd=3;c.m.material=tntNum[3];sfx('crate')}}
   else{const o=Math.ceil(c.cd);c.cd-=dt;const nw=Math.ceil(c.cd);if(nw!==o&&nw>0){c.m.material=tntNum[nw];sfx('sel')}
    if(c.cd<=0){c.alive=false;c.m.visible=false;cratesBroken++;burst(c.x,c.y,c.z,0xff7a1a,14,.3);burst(c.x,c.y,c.z,0x3a3a3a,8,.25);sfx('boss');
     for(const o2 of D.crates)if(o2!==c&&o2.alive&&!o2.b&&!o2.t&&Math.hypot(o2.x-c.x,o2.z-c.z)<2.2)breakCrate(o2);
     if(P.inv<=0&&Math.hypot(P.pos.x-c.x,P.pos.z-c.z)<2.2&&Math.abs(P.pos.y+.5-c.y)<2){hurt();return}}}
   continue}
  if(!c.b&&spin&&Math.hypot(dx,dz)<1.25&&Math.abs(P.pos.y+.4-c.y)<1.1){breakCrate(c);continue}
  if(Math.abs(dx)<.66&&Math.abs(dz)<.66){
   if(P.vel.y<=0&&prevY>=top-.12&&P.pos.y<=top+.05){
    if(c.b){P.pos.y=top;P.vel.y=D.type==='climb'?18:13.5;// fora da torre a mola não joga a capivara longe demais
    P.boost=true;P.on=false;sfx('boing');c.m.scale.y=.6;setTimeout(()=>{c.m.scale.y=.8},120)}
    else{breakCrate(c);P.vel.y=6;P.on=false}}// quique pequeno: não joga a criança no buraco
   else if(P.pos.y<top-.12&&P.pos.y+1>c.y-.4){if(lane||Math.abs(dx)>Math.abs(dz))P.pos.x=c.x+(dx<0?-.66:.66);else P.pos.z=c.z+(dz<0?-.66:.66)}}}
 for(const s of D.spikes){const ph=(time+s.ph)%s.per,on=ph<s.per*.35,warn=ph>s.per*.8;s.c.scale.y+=((on?1:warn?.35:.08)-s.c.scale.y)*Math.min(1,dt*18);
  if(on&&P.inv<=0&&Math.abs(P.pos.x-s.x)<s.w/2+.1&&Math.abs(P.pos.z-s.z)<s.d/2+.1&&P.pos.y>=s.y-.05&&P.pos.y<s.y+.6){hurt();return}}
 for(const e of D.ens){
  if(!e.alive){if(e.fly){e.vy-=30*dt;e.m.position.y+=e.vy*dt;e.m.position.x+=e.vx*dt;e.m.rotation.x+=10*dt;if(e.m.position.y<-8){e.fly=false;e.m.visible=false}}continue}
  if(e.k==='hop'){const t=(time+e.ph)%e.per,up=t<1.4;e.y=up?e.by+10*t-7.15*t*t:e.by-1;e.m.visible=up;e.m.rotation.y=time*3}
  else{const ph=time*e.sp+e.ph;const nx=e.bx+Math.sin(ph)*e.amp;const vx=Math.cos(ph);e.x=nx;
   if(e.k==='fly'){e.y=e.by+.75+Math.sin(time*2.5+e.ph)*.2;const w=e.m.userData.w;if(w){w[0].rotation.z=Math.sin(time*20)*.6;w[1].rotation.z=-Math.sin(time*20)*.6}}
   else e.y=e.by+Math.abs(Math.sin(time*12))*.06;
   e.m.rotation.y=vx>0?-PI/2:PI/2}
  e.m.position.set(e.x,e.y,e.z);
  if(e.k==='hop'&&!e.m.visible)continue;
  const cy=e.y+.35,dx=P.pos.x-e.x,dz=P.pos.z-e.z,d=Math.hypot(dx,dz),dyc=P.pos.y+.5-cy;
  if(spin&&d<1.45&&Math.abs(dyc)<1.5)kill(e,true);
  else if(d<.85&&Math.abs(dyc)<.95){if(P.vel.y<0&&P.pos.y>cy-.1){kill(e,false);P.vel.y=10;P.on=false}else if(P.inv<=0){hurt();return}}
 }
 for(const f of D.fruits){if(!f.alive)continue;f.m.rotation.y+=dt*3;f.m.position.y=f.y+.75+Math.sin(time*3+f.ph)*.1;
  if(Math.abs(P.pos.x-f.x)<.7&&Math.abs(P.pos.z-f.z)<.8&&Math.abs(P.pos.y+.5-(f.y+.75))<.9){f.alive=false;f.m.visible=false;gotFruit()}}
 for(const c of D.cps){if(c.hit)continue;
  const ok=c.ax==='y'?(P.on&&Math.abs(P.pos.y-c.y)<.1&&Math.abs(P.pos.x-c.x)<c.w/2):c.ax==='x'?(P.pos.x>c.x&&P.pos.y>c.y-1):(P.pos.z<c.z&&Math.abs(P.pos.x-c.x)<c.w/2+1);
  if(ok){c.hit=true;respawn={x:c.x,y:c.y,z:c.z};c.flag.material=M(0xffc928);sfx('cp');banner('Ponto salvo!','',1)}}
 // Frases de incentivo no meio e perto do fim da fase
 if(D.goal){const g=D.goal,pr=T==='front'||T==='chase'?(-1-P.pos.z)/(-1-g.z):T==='side'?(P.pos.x-1)/(g.x-1):P.pos.y/Math.max(1,g.y);
  if(!D.half&&pr>.5){D.half=1;banner(frase(FRASES_MEIO),'',1.8);sfx('cp')}else if(D.half&&!D.near&&pr>.85){D.near=1;banner(frase(FRASES_FIM),'',1.6)}}
 if(D.chase){const c=D.chase;c.z-=c.sp*dt;let py=c.y,px=c.x;for(const p of D.plats)if(!p.gone&&inside(p,c.x,c.z,0)){py=p.y;px=p.x;break}
  c.y+=(py-c.y)*Math.min(1,dt*6);c.x+=(px-c.x)*Math.min(1,dt*2);c.m.position.set(c.x,c.y+c.r,c.z);c.m.rotation.x-=c.sp*dt/c.r;
  if(c.z-P.pos.z<c.r+.35&&Math.abs(P.pos.x-c.x)<c.r+.5&&P.pos.y<c.y+c.r*2&&P.inv<=0){hurt();return}}// a pedra alcançou a capivara
 if(D.ring){D.ring.rotation.y+=dt*2;if(Math.hypot(P.pos.x-D.goal.x,P.pos.z-D.goal.z)<1.4&&Math.abs(P.pos.y-D.goal.y)<1.6){win();return}}
 if(B){if(updBoss(dt)&&P.inv<=0){hurt();return}if(mode!=='play')return;if(B.st!=='dead'&&B.st!=='gone'&&bossTouch()){hurt();return}if(updHz(dt)&&P.inv<=0){hurt();return}}
 if(P.pos.y<-4){hurt();return}
 capi.position.copy(P.pos);if(D.dark)lanterna.position.set(P.pos.x,P.pos.y+2.4,P.pos.z+(lane?1.6:0));
 const hs=Math.hypot(P.vel.x,P.vel.z);if(hs>.6)P.face=lerpA(P.face,Math.atan2(-P.vel.x,-P.vel.z),dt*12);
 capi.rotation.y=P.face+(P.spinT>0?(1-P.spinT/.45)*PI*4:0);
 const U=capi.userData,w=P.on?Math.sin(time*18)*Math.min(hs/7,1)*.7:.6;
 U.legs[0].rotation.x=w;U.legs[1].rotation.x=-w;U.legs[2].rotation.x=-w;U.legs[3].rotation.x=w;
 U.b.position.y=P.on?Math.abs(Math.sin(time*18))*.06*Math.min(hs/7,1):0;
 capi.visible=P.inv>0?Math.floor(time*14)%2===0:true;
 let gy=-99;for(const p of D.plats)if(!p.gone&&inside(p,P.pos.x,P.pos.z,0)&&p.y<=P.pos.y+.05&&p.y>gy)gy=p.y;
 shadow.visible=gy>-99;if(gy>-99)shadow.position.set(P.pos.x,gy+.02,P.pos.z);
 const c=camTarget();cam.position.lerp(c.p,Math.min(1,dt*5));camLook.lerp(c.l,Math.min(1,dt*7));cam.lookAt(camLook);updBorboletas(dt,lane);
}

function updHub(dt){
 time+=dt;updBorboletas(dt,false);
 const hx=Math.abs(inp.x)>.5?Math.sign(inp.x):0,hz=Math.abs(inp.z)>.5?-Math.sign(inp.z):0;
 if(hx&&!hubHeld)sel(hx);else if(hz&&!hubHeld)selIsl(hz);hubHeld=!!(hx||hz);
 if(inp.jq){inp.jq=false;startNode(cur);return}
 inp.sq=false;inp.pq=false;
 const n=nodes[cur];
 if(hubT<1){hubT=Math.min(1,hubT+dt/hubDur);capi.position.x=hubFrom.x+(n.x-hubFrom.x)*hubT;capi.position.z=hubFrom.z+(n.z-hubFrom.z)*hubT;capi.position.y=.24+Math.sin(PI*hubT)*(hubDur>.8?3:1.4);capi.rotation.y=Math.atan2(-(n.x-hubFrom.x),-(n.z-hubFrom.z))}
 else{capi.position.set(n.x,.24,n.z);capi.rotation.y=lerpA(capi.rotation.y,0,dt*5)}
 const U=capi.userData;for(const l of U.legs)l.rotation.x=0;U.b.position.y=Math.abs(Math.sin(time*3))*.05;capi.visible=true;
 nodes.forEach((m,i)=>{const big=m.boss?2.8:2,s=i===cur?big+Math.sin(time*5)*.15:big;m.pad.scale.set(s,.24,s)});
 const k=Math.min(1,dt*3);cam.position.x+=(capi.position.x-cam.position.x)*k;cam.position.y+=(11-cam.position.y)*k;cam.position.z+=(n.z+13-cam.position.z)*k;
 cam.lookAt(cam.position.x,0,cam.position.z-13);
 islG.forEach((g,i)=>{g.visible=Math.abs(i*40-cam.position.x)<80});
}

/* ================= laço principal ================= */
let last=performance.now();
function frame(now){
 const dt=Math.min(.033,Math.max(0,(now-last)/1000));last=now;
 if(mode==='play')updPlay(dt);
 else if(mode==='hub')updHub(dt);
 else if(mode==='pause'){if(inp.pq||inp.jq)resume()}
 else if(mode==='msg'){if(inp.jq&&msgFn){inp.jq=false;msgFn()}inp.sq=inp.pq=false}
 if(bannerT>0){bannerT-=dt;if(bannerT<=0)$('banner').classList.remove('on')}
 skyCol.lerp(skyTarget,Math.min(1,dt*3));scene.fog.color.copy(skyCol);
 updParts(dt);
 R.render(scene,cam);requestAnimationFrame(frame);
}
function startGame(v){
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)()}ac.resume()}catch(e){ac=null}
 setChar(v);$('title').classList.add('hide');toHub();
}
$('startCapi').addEventListener('click',()=>startGame(0));$('startBia').addEventListener('click',()=>startGame(1));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
lvG.visible=false;sea.position.y=-.55;cur=clamp(save.u-1,0,NODES-1);setSky(ISL[nodes[cur].isl],true);
cam.position.set(nodes[cur].x,11,nodes[cur].z+13);cam.lookAt(nodes[cur].x,0,nodes[cur].z);capi.position.set(nodes[cur].x,.24,nodes[cur].z);refreshHub();
requestAnimationFrame(frame);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!/claude/.test(location.hostname)){navigator.serviceWorker.register('sw.js').catch(()=>{})}
window.__capi={get time(){return time},P,inp,save,startNode,toHub,get mode(){return mode},get D(){return D},get B(){return B},nodes,store,NODES,ETAPAS};
