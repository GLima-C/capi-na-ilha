/* Chefes: comportamento de cada um (Saci, Curupira, Iara, Boitatá, Mula, Cuca, Boto, Boi-Bumbá, Mapinguari) e perigos que eles criam. */
/* ================= chefes ================= */
function hz(o){HZ.push(o);return o}
function addBall(x,y,z,vx,vy,vz,r,col,o){const m=(o&&o.m)||mk(SPH,ME(col),x,y,z,r*2,r*2,r*2,lvG);return hz(Object.assign({t:'ball',x,y,z,vx,vy,vz,r,m,life:6},o||{},{m}))}
function addRing(x,z,spd,col,max){const m=new THREE.Mesh(TOR2,ME(col));m.rotation.x=PI/2;m.position.set(x,.3,z);m.scale.set(.5,.5,3);lvG.add(m);return hz({t:'ring',x,z,rad:.5,spd,max:max||10,m,life:9})}
function addPud(x,z,r,life,col){const m=mk(CYL,ME(col),x,.06,z,r*2,.06,r*2,lvG);return hz({t:'pud',x,z,r,life,m})}
function addMark(x,z,r,col){const m=mk(CYL,ME(col),x,.05,z,r*2,.05,r*2,lvG);return hz({t:'mark',x,z,r,m,life:9})}// só aviso: não machuca
function addBat(x,y,z){const m=eMesh('bat');m.position.set(x,y,z);lvG.add(m);return hz({t:'bat',x,y,z,r:.5,m,life:14})}
function updHz(dt){
 const py=P.pos.y+.5,spin=P.spinT>0;let hit=false;
 for(const h of HZ){
  if(h.dead)continue;
  if(h.t==='ball'){
   if(h.home){const dx=P.pos.x-h.x,dz=P.pos.z-h.z,l=Math.hypot(dx,dz)||1;h.vx+=(dx/l*h.home-h.vx)*Math.min(1,dt*1.4);h.vz+=(dz/l*h.home-h.vz)*Math.min(1,dt*1.4)}
   if(h.g)h.vy-=h.g*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.z+=h.vz*dt;h.m.position.set(h.x,h.y,h.z);if(h.face)h.m.rotation.y=Math.atan2(-h.vx,-h.vz);if(h.spin)h.m.rotation.y+=dt*12;
   if(h.g&&h.y<=.15){h.dead=true;if(h.land)h.land(h)}
   if(Math.hypot(h.x,h.z)>13)h.dead=true;
   if(Math.hypot(P.pos.x-h.x,py-h.y,P.pos.z-h.z)<h.r+.38)hit=true;
  }else if(h.t==='ring'){h.rad+=h.spd*dt;h.m.scale.set(h.rad,h.rad,3);if(h.rad>h.max)h.dead=true;const d=Math.hypot(P.pos.x-h.x,P.pos.z-h.z);if(Math.abs(d-h.rad)<.45&&P.pos.y<.5)hit=true}
  else if(h.t==='pud'){h.life-=dt;const s=Math.min(1,h.life*2)*h.r*2;h.m.scale.set(s,.06,s);if(h.life<=0)h.dead=true;if(Math.hypot(P.pos.x-h.x,P.pos.z-h.z)<h.r*.9&&P.pos.y<.3)hit=true}
  else if(h.t==='bat'){const dx=P.pos.x-h.x,dz=P.pos.z-h.z,l=Math.hypot(dx,dz)||1;h.x+=dx/l*1.9*dt;h.z+=dz/l*1.9*dt;h.y=.9+Math.sin(time*4)*.3;h.m.position.set(h.x,h.y,h.z);h.m.rotation.y=Math.atan2(-dx,-dz);
   const w=h.m.userData.w;if(w){w[0].rotation.z=Math.sin(time*20)*.6;w[1].rotation.z=-Math.sin(time*20)*.6}
   const d=Math.hypot(dx,dz,py-h.y-.35);
   if(spin&&d<1.4){h.dead=true;burst(h.x,h.y,h.z,0x3a2a4a,6);sfx('stomp')}
   else if(d<.85){if(P.vel.y<0&&P.pos.y>h.y){h.dead=true;P.vel.y=10;burst(h.x,h.y,h.z,0x3a2a4a,6);sfx('stomp')}else hit=true}}
  if(h.t!=='pud'){h.life-=dt;if(h.life<=0)h.dead=true}
  if(h.dead)lvG.remove(h.m);
 }
 HZ=HZ.filter(h=>!h.dead);
 return hit;
}
function bossInit(i){
 const g=bossMesh(i,1);lvG.add(g);
 const hp=i===5||i===8||i===11?4:3;
 B={i,hp,max:hp,x:0,y:0,z:-4,st:'intro',t:1.8,vuln:false,ph:0,r:1,h:2.6,m:g,face:0,n:0,a:0,u:0,dir:new THREE.Vector3()};
 const st=new THREE.Group();lvG.add(st);for(let k=0;k<3;k++)mk(SPH,ME(0xffe24a),Math.cos(k/3*TAU)*.6,0,Math.sin(k/3*TAU)*.6,.25,.25,.25,st);st.visible=false;B.stars=st;
 if(i===0)B.r=.9;
 if(i===1){B.r=.85;B.trees=D.trees;for(const a of D.trees)deco('tree',Math.cos(a)*8.7,0,Math.sin(a)*8.7,1.15,lvG)}
 if(i===2){B.y=-2.5;B.z=0;B.r=.9;B.h=2.4;mk(CYL,ME(0x2a8fd0),0,.02,0,5.2,.05,5.2,lvG);B.rocks=D.plats.filter(p=>p.solid)}
 if(i===3){B.r=1;B.h=1.4;B.hy=1;B.trail=[];B.segs=[];for(let k=0;k<12;k++){const s=1.15-k*.04;B.segs.push(mk(SPH,ME(k%2?0xff8a2a:0xffc24a),0,1,-4,s,s,s,lvG))}
  for(let k=0;k<90;k++)B.trail.push(new THREE.Vector3(0,1,-4+k*.0))}
 if(i===4){B.r=.95;B.h=2.4;for(let k=0;k<28;k++){const a=k/28*TAU;mk(BOX,0x6b4526,Math.cos(a)*9.6,.6,Math.sin(a)*9.6,.2,1.2,.2,lvG)}}
 if(i===5){B.r=.95;B.h=3;mk(CYL,0x1a1a1a,0,.55,0,2.9,1.1,2.9,lvG);B.brew=mk(CYL,ME(0x7fdf4a),0,1.12,0,2.5,.05,2.5,lvG);B.pts=[0,1,2,3].map(k=>[Math.cos(k*PI/2+PI/4)*6.3,Math.sin(k*PI/2+PI/4)*6.3]);B.pi=0;B.y=1.5;B.x=B.pts[0][0];B.z=B.pts[0][1]}
 if(i===6){B.r=.95;B.h=1.6;B.a=-PI/2;B.x=0;B.z=-12.5;B.y=-1;mk(CYL,ME(0x9fe8ff),0,.02,0,3,.05,3,lvG)}
 if(i===7){B.r=1.05;B.h=2.4;for(let k=0;k<16;k++){const a=k/16*TAU;mk(CONE,[0xe8432e,0xffc928,0x3fae4a,0x2a7ff0][k%4],Math.cos(a)*10.2,2.6,Math.sin(a)*10.2,.5,.6,.06,lvG).rotation.z=PI}}
 if(i===8){B.r=1.1;B.h=3.6}
 if(i===9){B.r=1.2;B.h=2.6;B.z=-6;B.u=1}
 if(i===10){B.r=.95;B.h=2.6}
 if(i===11){B.r=1;B.h=2.7;mk(SPH,ME(0xfff4c0),0,16,-40,9,9,9,lvG)}// a lua cheia
 $('bName').textContent=ISL[i].boss;bossBar();
}
function bossBar(){$('bHp').innerHTML=Array.from({length:B.max},(_,k)=>'<i class="'+(k<B.hp?'':'off')+'"></i>').join('')}
function bossHit(nx,nz){
 const b=B;b.hp--;b.vuln=false;sfx('boss');burst(b.x,b.y+1,b.z,0xffffff,10,.25);bossBar();
 P.vel.set(nx*9,10,nz*9);P.on=false;P.inv=Math.max(P.inv,.6);
 if(b.hp<=0){b.st='dead';b.t=1.5;banner('Acertou!','',1);return}
 b.ph++;banner(b.hp===1?'Falta só um!':'Acertou!',b.hp===1?frase(FRASES_FIM):b.hp+' golpes para vencer',1.4);
 const i=b.i;
 if(i===0){burst(b.x,b.y+1,b.z,0x8a8a8a,10);const a=rnd()*TAU;b.x=Math.cos(a)*5;b.z=Math.sin(a)*5;b.y=0;b.st='hop';b.n=0;b.hop=null}
 else if(i===1){b.st='aim';b.t=1.2}
 else if(i===2){b.st='dive2';b.t=.6}
 else if(i===3){b.st='roam';b.t=5-b.ph*.6;b.hy=1}
 else if(i===4||i===7){const l=Math.hypot(P.pos.x,P.pos.z)||1;b.bx=-P.pos.x/l*7;b.bz=-P.pos.z/l*7;b.st='back';b.n=0;b.m.rotation.z=0}
 else if(i===6){b.st='out';b.lp=null;b.n=0}
 else if(i===8){b.st='walk';b.t=1.6;b.m.rotation.x=0}
 else if(i===9){b.st='ride';b.t=3.6;b.u=1.6;b.a=Math.atan2(b.z,b.x);b.m.rotation.z=0}
 else if(i===10){b.st='turn';b.t=1.3;b.m.rotation.z=0}
 else if(i===11){const l=Math.hypot(P.pos.x,P.pos.z)||1;b.bx=-P.pos.x/l*7;b.bz=-P.pos.z/l*7;b.st='back';b.m.rotation.x=0}
 else{b.st='tp';b.t=.5}
}
function bossTouch(){
 const b=B,dx=P.pos.x-b.x,dz=P.pos.z-b.z,d=Math.hypot(dx,dz),spin=P.spinT>0;
 if(P.pos.y+1<b.y||P.pos.y>b.y+b.h+.2)return false;
 if(b.vuln&&spin&&d<b.r+1.15){bossHit(dx/(d||1),dz/(d||1));return false}
 if(d>b.r+.45)return false;
 const stomp=P.vel.y<0&&P.pos.y>b.y+b.h*.45;
 if(b.vuln&&stomp){bossHit(dx/(d||1),dz/(d||1));return false}
 // Chefe parado (preparando ou cansado) só empurra; machuca quando está atacando.
 const calmo=['intro','paw','land','aim','tp','sing','back','mark','raise','slam','rocks','walk','turn','howl'].includes(b.st)&&b.i!==2;
 if(!b.vuln&&!calmo&&P.inv<=0)return true;
 P.pos.x=b.x+dx/(d||1)*(b.r+.45);P.pos.z=b.z+dz/(d||1)*(b.r+.45);return false;
}
function updBoss(dt){
 const b=B,px=P.pos.x,pz=P.pos.z;b.t-=dt;
 const faceP=s=>{b.face=lerpA(b.face,Math.atan2(-(px-b.x),-(pz-b.z)),dt*(s||8))};
 let spinVis=false;
 if(b.st==='dead'){b.m.rotation.y+=dt*14;b.m.scale.multiplyScalar(1-dt*.9);if(b.i===3)for(const s of b.segs)s.scale.multiplyScalar(1-dt*.9);if(b.t<=0){b.st='gone';burst(b.x,b.y+1,b.z,0xffc928,16,.3);win()}return false}
 if(b.i===0){// Saci
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='hop';b.n=0}}
  else if(b.st==='hop'){
   if(!b.hop){const a=rnd()*TAU,rr=1+rnd()*5;b.hop={fx:b.x,fz:b.z,tx:Math.cos(a)*rr,tz:Math.sin(a)*rr,u:0}}
   const h=b.hop;h.u+=dt/(.7-b.ph*.06);const u=Math.min(1,h.u);b.x=h.fx+(h.tx-h.fx)*u;b.z=h.fz+(h.tz-h.fz)*u;b.y=Math.sin(PI*u)*2.2;faceP(12);
   if(u>=1){b.hop=null;b.y=0;b.n++;sfx('stomp');burst(b.x,.2,b.z,0xc9b07a,3);
    if(b.n>=3){b.st='whirl';b.t=4.2;b.n=0;const cnt=1+b.ph,base=Math.atan2(pz-b.z,px-b.x);
     for(let k=0;k<cnt;k++){const a=base+(k-(cnt-1)/2)*1.1,m=mk(CONE,M(0xe6e6e6),b.x,.9,b.z,1.3,1.8,1.3,lvG);m.rotation.x=PI;addBall(b.x,.9,b.z,Math.cos(a)*3,0,Math.sin(a)*3,.6,0,{m,home:1.9+b.ph*.4,spin:1,life:5.5})}}}}
  else if(b.st==='whirl'){spinVis=true;if(b.t<=0){b.st='tired';b.t=4.2-b.ph*.3;b.vuln=true}}
  else if(b.st==='tired'){b.y=0;if(b.t<=0){b.vuln=false;b.st='hop'}}
 }else if(b.i===1){// Curupira
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='aim';b.t=1}}
  else if(b.st==='aim'){faceP(10);b.y=Math.abs(Math.sin(time*14))*.15;if(b.t<=0){b.dir.set(px-b.x,0,pz-b.z).normalize();b.st='charge';sfx('spin')}}
  else if(b.st==='charge'){const sp=8+b.ph*1.8;b.x+=b.dir.x*sp*dt;b.z+=b.dir.z*sp*dt;b.face=Math.atan2(-b.dir.x,-b.dir.z);b.y=Math.abs(Math.sin(time*20))*.2;b.a-=dt;if(b.a<=0){b.a=.08;burst(b.x,.1,b.z,0x7a5a3a,1,.15)}
   const rr=Math.hypot(b.x,b.z);if(rr>7.5){b.x*=7.5/rr;b.z*=7.5/rr;const ang=Math.atan2(b.z,b.x);
    const near=b.trees.some(a=>Math.abs(((ang-a+PI)%TAU+TAU)%TAU-PI)<.5);
    if(near||b.miss>=2){b.miss=0;b.st='stun';b.t=3.8-b.ph*.3;b.vuln=true;sfx('crate');burst(b.x,2,b.z,0x3f9f3a,10,.25)}else{b.miss=(b.miss||0)+1;b.st='aim';b.t=.7-b.ph*.1}}}
  else if(b.st==='stun'){b.y=0;b.m.rotation.z=Math.sin(time*10)*.15;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='aim';b.t=1-b.ph*.15}}
 }else if(b.i===2){// Iara
  const rest=()=>{const r=b.rocks[(rnd()*4)|0];b.x=r.x;b.z=r.z;b.y=.9;b.st='rest';b.t=4.3-b.ph*.3;b.vuln=true;burst(b.x,1,b.z,0x7fd3ff,8)};
  if(b.st==='intro'){if(b.t<=0){b.st='rise';b.t=.8}}
  else if(b.st==='rise'){b.x=0;b.z=0;b.y=Math.min(0,b.y+dt*3.5);faceP();if(b.t<=0){b.y=0;b.st='sing';b.n=0;b.a=.3}}
  else if(b.st==='sing'){faceP();b.m.rotation.z=Math.sin(time*3)*.1;b.a-=dt;if(b.a<=0){b.a=1.5-b.ph*.15;b.n++;addRing(0,0,3+b.ph*.4,0x9fe8ff,10.5);sfx('ring')}if(b.n>=2+b.ph&&b.a>.6){b.st='dive';b.t=.6;b.m.rotation.z=0}}
  else if(b.st==='dive'){b.y-=dt*5;if(b.t<=0)rest()}
  else if(b.st==='rest'){faceP(3);if(b.t<=0){b.vuln=false;b.st='dive2';b.t=.6}}
  else if(b.st==='dive2'){b.vuln=false;b.y-=dt*5;if(b.t<=0){b.y=-2.5;b.st='rise';b.t=.8}}
 }else if(b.i===3){// Boitatá
  if(b.st==='intro'){b.hy=1;if(b.t<=0){b.st='roam';b.t=5}}
  else if(b.st==='roam'){b.a+=dt*(.75+b.ph*.15);const tx=Math.cos(b.a)*5.5,tz=Math.sin(b.a*1.6)*5,dx=tx-b.x,dz=tz-b.z,l=Math.hypot(dx,dz);
   if(l>.05){const s=Math.min(l,6*dt);b.x+=dx/l*s;b.z+=dz/l*s;b.face=Math.atan2(-dx,-dz)}b.hy+=(1-b.hy)*dt*3;
   if(b.ph>=1){b.u-=dt;if(b.u<=0){b.u=3-b.ph*.4;const ddx=px-b.x,ddz=pz-b.z,ll=Math.hypot(ddx,ddz)||1;addBall(b.x,b.hy,b.z,ddx/ll*4.5,0,ddz/ll*4.5,.35,0xffa02a,{life:4});sfx('spin')}}
   if(b.t<=0){b.st='rear';b.t=.9;b.tx=px;b.tz=pz}}
  else if(b.st==='rear'){b.hy+=(3.2-b.hy)*dt*5;b.face=lerpA(b.face,Math.atan2(-(b.tx-b.x),-(b.tz-b.z)),dt*8);if(b.t<=0){b.st='lunge'}}
  else if(b.st==='lunge'){const dx=b.tx-b.x,dz=b.tz-b.z,l=Math.hypot(dx,dz),s=13*dt;if(l>s){b.x+=dx/l*s;b.z+=dz/l*s}b.hy-=dt*7;
   if(b.hy<=.55){b.hy=.55;b.st='stuck';b.t=3.8-b.ph*.3;b.vuln=true;sfx('crate');burst(b.x,.3,b.z,0xff8a2a,10)}}
  else if(b.st==='stuck'){b.m.rotation.z=Math.sin(time*16)*.12;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='roam';b.t=5-b.ph*.6}}
  b.y=b.hy-.6;
  const last=b.trail[b.trail.length-1];if(!last||Math.hypot(last.x-b.x,last.y-b.hy,last.z-b.z)>.12){b.trail.push(new THREE.Vector3(b.x,b.hy,b.z));if(b.trail.length>120)b.trail.shift()}
  let hit=false;const T=b.trail;
  for(let k=0;k<b.segs.length;k++){const q=T[Math.max(0,T.length-1-(k+1)*6)];const s=b.segs[k];s.position.set(q.x,Math.max(.5,q.y-.1*k),q.z);
   if(P.inv<=0&&Math.hypot(P.pos.x-s.position.x,P.pos.y+.5-s.position.y,P.pos.z-s.position.z)<.55+.4)hit=true}
  b.m.position.set(b.x,b.hy,b.z);b.m.rotation.y=b.face;
  b.stars.visible=b.vuln;b.stars.position.set(b.x,b.hy+1.4,b.z);b.stars.rotation.y+=dt*4;
  return hit;
 }else if(b.i===4){// Mula sem Cabeça
  for(const f of b.m.userData.fire)f.scale.y=.7+rnd()*.6;
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='paw';b.t=1.3;b.n=0}}
  else if(b.st==='paw'){faceP(10);b.t=Math.max(b.t,0);b.m.rotation.x=-Math.abs(Math.sin(time*8))*.15;if(b.t<=0){b.m.rotation.x=0;b.dir.set(px-b.x,0,pz-b.z).normalize();b.st='charge';sfx('boss')}}
  else if(b.st==='charge'){const sp=6+b.ph*.8;b.x+=b.dir.x*sp*dt;b.z+=b.dir.z*sp*dt;b.face=Math.atan2(-b.dir.x,-b.dir.z);b.y=Math.abs(Math.sin(time*14))*.25;
   b.a-=dt;if(b.a<=0&&b.ph>=1){b.a=.3;addPud(b.x,b.z,.55,1.4,0xff6a1a)}
   if(Math.hypot(b.x,b.z)>7.6){const rr=Math.hypot(b.x,b.z);b.x*=7.6/rr;b.z*=7.6/rr;b.n++;if(b.n<1+(b.ph>=2?1:0)){b.st='paw';b.t=.9}else{b.st='jump';b.t=.8;b.n=0}}}
  else if(b.st==='jump'){b.y=Math.sin(PI*(1-Math.max(0,b.t)/.8))*3;if(b.t<=0){b.y=0;if(b.ph>=1)addRing(b.x,b.z,4.5,0xff7a1a,12);burst(b.x,.3,b.z,0xff7a1a,10);if(b.ph>=1)setTimeout(()=>{if(B&&B.st!=='dead'&&mode==='play')addRing(B.x,B.z,4.5,0xff7a1a,12)},450);sfx('boss');b.st='land';b.t=.9}}
  else if(b.st==='back'){const dx=b.bx-b.x,dz=b.bz-b.z,l=Math.hypot(dx,dz),s=8*dt;b.face=Math.atan2(-dx,-dz);b.y=Math.abs(Math.sin(time*14))*.2;if(l>s){b.x+=dx/l*s;b.z+=dz/l*s}else{b.st='paw';b.t=1.3}}
  else if(b.st==='land'){b.y=0;if(b.t<=0){b.st='tired';b.t=3.9-b.ph*.3;b.vuln=true}}
  else if(b.st==='tired'){b.y=0;if(b.t<=0){b.vuln=false;b.st='paw';b.t=1}}
 }else if(b.i===6){// Boto-cor-de-rosa: nada no rio, pula na arena (marca rosa avisa onde cai) e fica se debatendo
  const voo=(tx,tz,ty,dur,h)=>{if(!b.lp)b.lp={fx:b.x,fy:b.y,fz:b.z,tx,tz,ty,dur,h,u:0};const L=b.lp;L.u+=dt/L.dur;const u=Math.min(1,L.u);
   b.x=L.fx+(L.tx-L.fx)*u;b.z=L.fz+(L.tz-L.fz)*u;b.y=L.fy+(L.ty-L.fy)*u+Math.sin(PI*u)*L.h;b.face=Math.atan2(-(L.tx-L.fx),-(L.tz-L.fz));b.m.rotation.x=(u-.5)*1.2;return u>=1};
  if(b.st==='intro'){if(b.t<=0){b.st='swim';b.t=1.2}}
  else if(b.st==='swim'){b.a+=dt*.8;b.x=Math.cos(b.a)*12.5;b.z=Math.sin(b.a)*12.5;b.y=-1+Math.sin(time*4)*.3;b.face=Math.atan2(Math.sin(b.a),-Math.cos(b.a));b.m.rotation.x=0;
   if(b.t<=0){b.st='mark';b.t=.9-b.ph*.1;b.n=0}}
  else if(b.st==='mark'){if(!b.mk||!HZ.includes(b.mk)){let tx=px,tz=pz;const rr=Math.hypot(tx,tz);if(rr>7.5){tx*=7.5/rr;tz*=7.5/rr}b.mk=addMark(tx,tz,1.5,0xff6fae);sfx('sel')}
   faceP(6);if(b.y>=0)b.y=Math.abs(Math.sin(time*12))*.15;if(b.t<=0){b.st='jump';b.lp=null}}
  else if(b.st==='jump'){const k=b.mk;if(voo(k.x,k.z,0,1.05-b.ph*.1,b.y<0?5:3.5)){b.lp=null;b.y=0;b.m.rotation.x=0;k.dead=true;lvG.remove(k.m);b.mk=null;
    addPud(b.x,b.z,1.6,.35,0xbfefff);burst(b.x,.3,b.z,0x9fe8ff,12);sfx('boss');if(b.ph>=1)addRing(b.x,b.z,3.6,0x9fe8ff,8);
    b.n++;b.st='land';b.t=.6}}
  else if(b.st==='land'){if(b.t<=0){if(b.n<1+Math.min(b.ph,2)){b.st='mark';b.t=.9-b.ph*.1}else{b.st='flop';b.t=4.2-b.ph*.3;b.vuln=true}}}
  else if(b.st==='flop'){b.m.rotation.z=Math.sin(time*9)*.35;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='out';b.lp=null}}
  else if(b.st==='out'){b.m.rotation.z=0;if(!b.lp){b.a=Math.atan2(b.z,b.x)+(rnd()-.5);b.oa=b.a}
   if(voo(Math.cos(b.oa)*12.5,Math.sin(b.oa)*12.5,-1,.9,3)){b.lp=null;burst(b.x,0,b.z,0x9fe8ff,8);b.st='swim';b.t=2-b.ph*.3}}
 }else if(b.i===7){// Boi-Bumbá: corre, dança girando e solta fitas, depois fica tonto
  const fs=b.m.userData.fitas;for(let k=0;k<fs.length;k++)fs[k].rotation.x=Math.sin(time*8+k)*.4;
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='paw';b.t=1.3;b.n=0}}
  else if(b.st==='paw'){faceP(10);b.m.rotation.x=-Math.abs(Math.sin(time*8))*.12;if(b.t<=0){b.m.rotation.x=0;b.dir.set(px-b.x,0,pz-b.z).normalize();b.st='charge';sfx('boss')}}
  else if(b.st==='charge'){const sp=5.5+b.ph*.8;b.x+=b.dir.x*sp*dt;b.z+=b.dir.z*sp*dt;b.face=Math.atan2(-b.dir.x,-b.dir.z);b.y=Math.abs(Math.sin(time*14))*.25;
   if(Math.hypot(b.x,b.z)>7.6){const rr=Math.hypot(b.x,b.z);b.x*=7.6/rr;b.z*=7.6/rr;b.n++;if(b.n<1+(b.ph>=2?1:0)){b.st='paw';b.t=.9}else{b.st='dance';b.t=2.6+b.ph*.4;b.n=0;b.a=.4}}}
  else if(b.st==='dance'){spinVis=true;b.y=Math.abs(Math.sin(time*10))*.2;b.a-=dt;
   if(b.a<=0){b.a=1.05-b.ph*.12;const cnt=6+b.ph,off=rnd()*TAU,cs=[0xff6fae,0xffc928,0x7fd3ff,0x7fe0a8];
    for(let k=0;k<cnt;k++){const a=off+k/cnt*TAU;addBall(b.x+Math.cos(a)*.8,.7,b.z+Math.sin(a)*.8,Math.cos(a)*3.2,0,Math.sin(a)*3.2,.28,cs[k%4],{life:4.5})}sfx('ring')}
   if(b.t<=0){b.st='dizzy';b.t=4.2-b.ph*.3;b.vuln=true;b.y=0;for(const h of HZ)if(h.t==='ball'){h.dead=true;lvG.remove(h.m)}}}// tonto: as fitas somem
  else if(b.st==='dizzy'){b.y=0;b.face+=dt*1.5;b.m.rotation.z=Math.sin(time*6)*.15;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='paw';b.t=1}}
  else if(b.st==='back'){const dx=b.bx-b.x,dz=b.bz-b.z,l=Math.hypot(dx,dz),s=8*dt;b.face=Math.atan2(-dx,-dz);b.y=Math.abs(Math.sin(time*14))*.2;if(l>s){b.x+=dx/l*s;b.z+=dz/l*s}else{b.st='paw';b.t=1.3}}
 }else if(b.i===8){// Mapinguari: anda até o meio, bate no chão (onda), joga pedras e senta cansado
  const A=b.m.userData.arms,arm=v=>{A[0].rotation.x=A[1].rotation.x=v};
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='walk';b.t=2.4}}
  else if(b.st==='walk'){faceP(4);const dx=-b.x,dz=-b.z,l=Math.hypot(dx,dz);if(l>.3){const s=(1.5+b.ph*.3)*dt;b.x+=dx/l*s;b.z+=dz/l*s}
   b.y=Math.abs(Math.sin(time*5))*.12;A[0].rotation.x=Math.sin(time*5)*.4;A[1].rotation.x=-A[0].rotation.x;if(b.t<=0){b.st='raise';b.t=1.1;b.y=0}}
  else if(b.st==='raise'){faceP(3);arm(2.6*Math.min(1,1-b.t/1.1));if(b.t<=0){b.st='slam';b.t=.2}}
  else if(b.st==='slam'){arm(2.6*Math.max(0,b.t/.2));if(b.t<=0){arm(0);addRing(b.x,b.z,3+b.ph*.3,0xc98a5a,10.5);burst(b.x,.3,b.z,0x7a5a3a,12);sfx('boss');
    if(b.ph>=1)setTimeout(()=>{if(B&&B.i===8&&B.st!=='dead'&&mode==='play')addRing(B.x,B.z,3.6,0xc98a5a,10.5)},600);b.st='rocks';b.n=0;b.a=2.2}}
  else if(b.st==='rocks'){faceP();b.a-=dt;const nn=1+Math.min(b.ph,2);
   if(b.a<=0&&b.n<nn){b.a=1.15-b.ph*.1;b.n++;const T=1.2,y0=b.y+3.4,g=18,rk=mk(SPH,0x8a8a80,b.x,y0,b.z,.6,.55,.6,lvG);arm(2);setTimeout(()=>{if(B&&B.i===8&&B.st==='rocks')arm(0)},250);
    // a pedra cai perto da criança (depois do 1º golpe, a última vai bem nela) e uma sombra mostra onde
    const oa=rnd()*TAU,od=b.ph>=1&&b.n===nn?0:(b.ph>=2?.9:1.4)+rnd(),tx=px+Math.cos(oa)*od,tz=pz+Math.sin(oa)*od,mk2=addMark(tx,tz,.7,0x3a2a1e);
    addBall(b.x,y0,b.z,(tx-b.x)/T,(.15-y0+.5*g*T*T)/T,(tz-b.z)/T,.32,0,{m:rk,g,land:h=>{burst(h.x,.3,h.z,0x8a8a80,6);mk2.dead=true;lvG.remove(mk2.m)}});sfx('jump')}
   if(b.n>=nn&&b.a<=0){b.st='sit';b.t=4.4-b.ph*.3;b.vuln=true;arm(-.3)}}
  else if(b.st==='sit'){b.y=0;b.m.rotation.x=.2;if(b.t<=0){b.vuln=false;b.m.rotation.x=0;arm(0);b.st='walk';b.t=2.4-b.ph*.2}}
 }else if(b.i===9){// Caipora: dá voltas no porco soltando porquinhos (pule!), investe e o porco cansa
  const L=b.m.userData.legs,run=b.st==='ride'||b.st==='charge';L.forEach((l,k)=>l.rotation.x=run?Math.sin(time*16+k*PI)*.6:0);
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='ride';b.t=3.6;b.a=Math.atan2(b.z,b.x)}}
  else if(b.st==='ride'){b.a+=(.85+b.ph*.15)*dt;const tx=Math.cos(b.a)*6.5,tz=Math.sin(b.a)*6.5;b.face=Math.atan2(-(tx-b.x),-(tz-b.z));b.x+=(tx-b.x)*Math.min(1,dt*4);b.z+=(tz-b.z)*Math.min(1,dt*4);b.y=Math.abs(Math.sin(time*14))*.15;
   b.u-=dt;if(b.u<=0){b.u=1.4-b.ph*.15;const dx=px-b.x,dz=pz-b.z,l=Math.hypot(dx,dz)||1,pg=porco();pg.position.set(b.x,0,b.z);lvG.add(pg);addBall(b.x,.45,b.z,dx/l*3.4,0,dz/l*3.4,.45,0,{m:pg,life:4.5,face:1});sfx('stomp')}
   if(b.t<=0){b.st='aim';b.t=1.2;b.y=0}}
  else if(b.st==='aim'){faceP(10);b.m.rotation.x=-Math.abs(Math.sin(time*8))*.12;if(b.t<=0){b.m.rotation.x=0;b.dir.set(px-b.x,0,pz-b.z).normalize();b.st='charge';sfx('boss')}}
  else if(b.st==='charge'){const sp=6.2+b.ph*.7;b.x+=b.dir.x*sp*dt;b.z+=b.dir.z*sp*dt;b.face=Math.atan2(-b.dir.x,-b.dir.z);b.y=Math.abs(Math.sin(time*16))*.2;
   const rr=Math.hypot(b.x,b.z);if(rr>7.6){b.x*=7.6/rr;b.z*=7.6/rr;b.y=0;b.st='tired';b.t=4-b.ph*.3;b.vuln=true;burst(b.x,.4,b.z,0xc8b04a,10);sfx('crate')}}
  else if(b.st==='tired'){b.y=0;b.m.rotation.z=Math.sin(time*5)*.1;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='ride';b.t=3.6;b.u=1;b.a=Math.atan2(b.z,b.x)}}
 }else if(b.i===10){// Mãe-do-Ouro: vira bola de fogo dourada que quica pela gruta, depois volta a ser gente e descansa
  const U=b.m.userData,bola=on=>{U.body.visible=!on;U.ball.visible=on};
  if(b.st==='intro'){faceP();if(b.t<=0){b.st='turn';b.t=.7;burst(b.x,1,b.z,0xffd24a,12);sfx('spin')}}
  else if(b.st==='turn'){faceP();if(b.t<=0){bola(true);const a=Math.atan2(pz-b.z,px-b.x)+(rnd()-.5)*.8;b.dir.set(Math.cos(a),0,Math.sin(a));b.st='ball';b.t=5+b.ph*.5}}
  else if(b.st==='ball'){const sp=4.8+b.ph*1;b.x+=b.dir.x*sp*dt;b.z+=b.dir.z*sp*dt;b.y=Math.abs(Math.sin(time*6))*1.1;U.ball.rotation.y+=dt*10;
   const rr=Math.hypot(b.x,b.z);if(rr>7.8){const nx=b.x/rr,nz=b.z/rr,dot=b.dir.x*nx+b.dir.z*nz;b.dir.x-=2*dot*nx;b.dir.z-=2*dot*nz;
    const ta=Math.atan2(pz-b.z,px-b.x),ca=Math.atan2(b.dir.z,b.dir.x),na=ca+clamp(((ta-ca+PI)%TAU+TAU)%TAU-PI,-.5,.5)*.5;b.dir.set(Math.cos(na),0,Math.sin(na));
    b.x=nx*7.7;b.z=nz*7.7;sfx('stomp');burst(b.x,.5,b.z,0xffd24a,5);if(b.ph>=1)addRing(b.x,b.z,3,0xffd24a,5)}
   if(rnd()<dt*8)burst(b.x,b.y+.5,b.z,0xffe066,1,.15);
   if(b.t<=0){bola(false);b.y=0;b.st='rest';b.t=4.2-b.ph*.3;b.vuln=true;burst(b.x,1,b.z,0xffd24a,14);sfx('crate')}}
  else if(b.st==='rest'){b.y=0;faceP(2);b.m.rotation.z=Math.sin(time*4)*.08;if(b.t<=0){b.vuln=false;b.m.rotation.z=0;b.st='turn';b.t=.9;burst(b.x,1,b.z,0xffd24a,10)}}
 }else if(b.i===11){// Lobisomem: corre atrás da criança (mais devagar que ela), uiva (ondas para pular) e deita cansado
  const U=b.m.userData;
  if(b.st==='intro'){faceP();U.head.rotation.x=-.5;if(b.t<=0){U.head.rotation.x=0;b.st='hunt';b.t=3.6}}
  else if(b.st==='hunt'){const dx=px-b.x,dz=pz-b.z,l=Math.hypot(dx,dz)||1,sp=3.4+b.ph*.35;if(l>1){b.x+=dx/l*sp*dt;b.z+=dz/l*sp*dt}b.face=Math.atan2(-dx,-dz);b.y=Math.abs(Math.sin(time*12))*.2;
   if(b.t<=0){const l=Math.hypot(px,pz)||1;b.bx=-px/l*4.5;b.bz=-pz/l*4.5;b.st='back';b.y=0}}// volta para longe antes de uivar: a onda não nasce em cima da criança
  else if(b.st==='back'){const dx=b.bx-b.x,dz=b.bz-b.z,l=Math.hypot(dx,dz),s=8*dt;b.face=Math.atan2(-dx,-dz);b.y=Math.abs(Math.sin(time*14))*.2;if(l>s){b.x+=dx/l*s;b.z+=dz/l*s}else{b.y=0;b.st='howl';b.t=1.3;b.n=0}}
  else if(b.st==='howl'){faceP(3);U.head.rotation.x=-.7;if(b.t<=0){const N=2+Math.min(b.ph,1);if(b.n>=N){U.head.rotation.x=0;b.st='lie';b.t=4.6-b.ph*.3;b.vuln=true}else{b.n++;addRing(b.x,b.z,3.9,0xbfc8ff,11);sfx('ring');b.t=b.n>=N?1.1:.75}}}// depois da última onda espera ela passar antes de deitar
  else if(b.st==='lie'){b.y=0;b.m.rotation.x=.3;if(b.t<=0){b.vuln=false;b.m.rotation.x=0;b.st='hunt';b.t=3.6-b.ph*.2}}
 }else{// Cuca
  b.brew.position.y=1.12+Math.sin(time*3)*.03;
  if(b.st==='intro'){faceP();b.y=1.5+Math.sin(time*2)*.2;if(b.t<=0){b.st='throw';b.n=0;b.a=.8}}
  else if(b.st==='tp'){if(b.t<=0){burst(b.x,b.y+1,b.z,0x9a4fdf,10);let k=b.pi;while(k===b.pi)k=(rnd()*4)|0;b.pi=k;b.x=b.pts[k][0];b.z=b.pts[k][1];b.y=1.5;burst(b.x,b.y+1,b.z,0x9a4fdf,10);b.st='throw';b.n=0;b.a=.7}}
  else if(b.st==='throw'){faceP();b.y=1.5+Math.sin(time*2)*.2;b.a-=dt;
   if(b.a<=0&&b.n<2+b.ph){b.a=1.3-b.ph*.15;b.n++;const T=1,y0=b.y+2.2,g=18;const pm=mk(SPH,ME(0x7fdf4a),b.x,y0,b.z,.45,.6,.45,lvG);
    addBall(b.x,y0,b.z,(px-b.x)/T,(.15-y0+.5*g*T*T)/T,(pz-b.z)/T,.3,0,{m:pm,g,land:h=>{addPud(h.x,h.z,1.2,3,0x7fdf4a);burst(h.x,.3,h.z,0x7fdf4a,6)}});sfx('jump')}
   if(b.n>=2+b.ph&&b.a<=0){if(b.ph>=1)for(let k=0;k<Math.min(b.ph,2);k++)addBat(b.x+(k-.5),1,b.z);b.st='tostir'}}
  else if(b.st==='tostir'){const tx=0,tz=2.3,dx=tx-b.x,dz=tz-b.z,l=Math.hypot(dx,dz),s=8*dt;if(l>s){b.x+=dx/l*s;b.z+=dz/l*s}b.y=Math.max(0,b.y-dt*2);b.face=lerpA(b.face,Math.atan2(-dx,-dz),dt*8);
   if(l<=s&&b.y<=0){b.x=tx;b.z=tz;b.st='stir';b.t=4.3-b.ph*.3;b.vuln=true;b.face=0}}
  else if(b.st==='stir'){b.face=0;b.m.userData.spoon.rotation.z=Math.sin(time*6)*.5;if(rnd()<dt*6)burst(rnd()*2-1,1.3,rnd()*2-1,0x7fdf4a,1,.2);if(b.t<=0){b.vuln=false;b.st='tp';b.t=.4}}
 }
 b.m.position.set(b.x,b.y,b.z);b.m.rotation.y=spinVis?b.m.rotation.y+dt*18:b.face;
 b.stars.visible=b.vuln;b.stars.position.set(b.x,b.y+b.h+.4,b.z);b.stars.rotation.y+=dt*4;
 return false;
}
