/* Modelos 3D: cenário (palmeiras, árvores...), a capivara, inimigos, chefes, partículas e efeitos sonoros. */
/* ================= cenário ================= */
function palm(x,y,z,s,par){
 const t=mk(CYL,0x8a5a2b,x,y+1.2*s,z,.24*s,2.4*s,.24*s,par);t.rotation.z=.08;
 for(let k=0;k<5;k++){const a=k/5*TAU,l=mk(BOX,0x2f9e44,x+Math.cos(a)*.75*s,y+2.35*s,z+Math.sin(a)*.75*s,1.5*s,.07*s,.42*s,par);l.rotation.order='YZX';l.rotation.y=-a;l.rotation.z=-.35}
 mk(SPH,0x6b4526,x+.15*s,y+2.25*s,z,.25*s,.25*s,.25*s,par);
}
function deco(k,x,y,z,s,par){
 if(k==='palm')palm(x,y,z,s,par);
 else if(k==='tree'){mk(CYL,0x6b4526,x,y+1.3*s,z,.45*s,2.6*s,.45*s,par);mk(SPH,0x2f7f2a,x,y+3*s,z,2.5*s,1.8*s,2.5*s,par);mk(SPH,0x3f9f3a,x+.5*s,y+3.6*s,z+.3*s,1.4*s,1.1*s,1.4*s,par)}
 else if(k==='reed'){for(let i=0;i<4;i++)mk(CYL,0x6f9f3a,x+(i-1.5)*.3*s,y+.9*s,z+(i%2)*.3*s,.08*s,1.8*s,.08*s,par);mk(CYL,0x3faa55,x+.9*s,y+.05,z+.6*s,1.3*s,.06,1.3*s,par);mk(SPH,0xff8fb0,x+.9*s,y+.18,z+.6*s,.35*s,.25*s,.35*s,par)}
 else if(k==='rock'){mk(CONE,0x3a2a24,x,y+1.2*s,z,1.8*s,2.4*s,1.8*s,par);mk(SPH,ME(0xff7a2a),x+.7*s,y+.05,z+.5*s,.7*s,.15,.7*s,par)}
 else if(k==='pine'){mk(CYL,0x4a3020,x,y+.5*s,z,.3*s,1*s,.3*s,par);for(let i=0;i<3;i++)mk(CONE,0x1f4a2f,x,y+(1.3+i*.8)*s,z,(2-i*.5)*s,1.4*s,(2-i*.5)*s,par)}
 else if(k==='tower'){mk(CYL,0x6a6a75,x,y+2*s,z,1.6*s,4*s,1.6*s,par);mk(CONE,0x5a2a7a,x,y+4.8*s,z,2*s,1.6*s,2*s,par);mk(BOX,ME(0xffd24a),x,y+2.8*s,z+.8*s,.3*s,.5*s,.05,par)}
}
function eyes(g,y,z,s,x){s=s||.16;x=x||.15;mk(SPH,0xffffff,-x,y,z,s,s,s,g);mk(SPH,0xffffff,x,y,z,s,s,s,g);mk(SPH,0x111111,-x,y+.01,z-s*.45,s*.5,s*.5,s*.5,g);mk(SPH,0x111111,x,y+.01,z-s*.45,s*.5,s*.5,s*.5,g)}

/* ================= personagem ================= */
// v=0: Capi (bandana vermelha, mochila amarela). v=1: Bia (laço rosa, mochila lilás).
function makeCapi(v){
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);
 const fur=v?0xa87446:0x9a6a3c,dk=0x6b4526;
 mk(SPH,fur,0,.56,0,.74,.62,1.0,b);mk(BOX,fur,0,.86,-.5,.5,.46,.5,b);mk(BOX,dk,0,.78,-.8,.42,.3,.2,b);
 eyes(b,.98,-.73,.11,.16);
 mk(SPH,dk,-.19,1.13,-.42,.14,.14,.1,b);mk(SPH,dk,.19,1.13,-.42,.14,.14,.1,b);
 if(!v){mk(BOX,0xffc928,0,.78,.26,.5,.44,.36,b);mk(BOX,0xe0a800,0,.66,.46,.36,.2,.06,b);mk(BOX,0xe8432e,0,.7,-.28,.62,.12,.16,b)}
 else{mk(BOX,0xb57edc,0,.78,.26,.5,.44,.36,b);mk(BOX,0x9a5fc8,0,.66,.46,.36,.2,.06,b);mk(BOX,0xff6fae,0,.7,-.28,.62,.12,.16,b);
  mk(SPH,0xff5fa2,-.15,1.17,-.5,.26,.18,.14,b);mk(SPH,0xff5fa2,.15,1.17,-.5,.26,.18,.14,b);mk(SPH,0xff3f8a,0,1.17,-.5,.1,.1,.1,b);
  mk(BOX,0x111111,-.16,1.06,-.74,.16,.03,.03,b);mk(BOX,0x111111,.16,1.06,-.74,.16,.03,.03,b)}
 const legs=[];for(const [x,z] of [[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]]){const p=new THREE.Group();p.position.set(x,.3,z);b.add(p);mk(BOX,dk,0,-.15,0,.16,.32,.16,p);legs.push(p)}
 g.userData={b,legs};scene.add(g);return g;
}
let capi=makeCapi(save.ch||0);
function setChar(v){const old=capi;capi=makeCapi(v);capi.position.copy(old.position);capi.rotation.y=old.rotation.y;scene.remove(old);save.ch=v;store();document.body.classList.toggle('bia',v===1);if(typeof hubFlores!=='undefined')for(const f of hubFlores)f.visible=v===1}

/* Enfeites da Bia: flores (canteiros leves, 2 objetos por canteiro) e borboletas que voam perto da personagem. */
const FLOR_CORES=[0xff6fae,0xc77dff,0xffd23f,0xff9ecb,0x7fd3ff];
function canteiro(par,pts){
 const n=Math.max(1,pts.length),pet=new THREE.InstancedMesh(SPH,new THREE.MeshLambertMaterial({color:0xffffff}),n),cen=new THREE.InstancedMesh(SPH,new THREE.MeshLambertMaterial({color:0xffe066}),n);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),sc=new THREE.Vector3(),c=new THREE.Color();
 pts.forEach((t,i)=>{p.set(t[0],t[1]+.07,t[2]);sc.set(.55,.12,.55);m.compose(p,q,sc);pet.setMatrixAt(i,m);pet.setColorAt(i,c.setHex(FLOR_CORES[i%FLOR_CORES.length]));p.y+=.05;sc.set(.15,.1,.15);m.compose(p,q,sc);cen.setMatrixAt(i,m)});
 pet.count=cen.count=pts.length;const g=new THREE.Group();g.add(pet);g.add(cen);par.add(g);return g;
}
const borbs=[];
for(let i=0;i<8;i++){const g=new THREE.Group(),c=FLOR_CORES[i%5];mk(BOX,0x3a2a4a,0,0,0,.06,.06,.3,g);
 g.userData={w:[mk(BOX,c,-.2,0,0,.36,.02,.3,g),mk(BOX,c,.2,0,0,.36,.02,.3,g)],ph:i*.8,r:2+(i%3)*1.1,h:1+(i%4)*.5,s:.4+i*.07};g.visible=false;scene.add(g);borbs.push(g)}
let borbT=0;
function updBorboletas(dt,lane){
 const on=save.ch===1;borbT+=dt;
 for(const b of borbs){b.visible=on;if(!on)continue;const u=b.userData,a=borbT*u.s+u.ph,c=capi.position;
  // nunca entre a câmera e a personagem: voam à frente e dos lados
  b.position.set(c.x+Math.cos(a)*u.r,c.y+u.h+Math.sin(borbT*2+u.ph)*.3,lane?-1.6-Math.abs(Math.sin(a))*1.5:c.z-1.2-Math.abs(Math.sin(a))*u.r);
  b.rotation.y=-a;u.w[0].rotation.z=Math.sin(borbT*18+u.ph)*.8;u.w[1].rotation.z=-u.w[0].rotation.z}
}
document.body.classList.toggle('bia',save.ch===1);

/* ================= inimigos e chefes (modelos) ================= */
function eMesh(k){
 const g=new THREE.Group(),m=(G,c,x,y,z,a,b,d)=>mk(G,c,x,y,z,a,b,d,g);
 if(k==='crab'){m(SPH,0xe8432e,0,.3,0,.95,.45,.7);m(SPH,0xe8432e,-.5,.35,-.25,.3,.24,.3);m(SPH,0xe8432e,.5,.35,-.25,.3,.24,.3);eyes(g,.62,-.18)}
 else if(k==='frog'){m(SPH,0x4fbf3a,0,.35,0,.9,.6,.8);m(SPH,0x5fcf4a,0,.6,-.2,.65,.4,.5);eyes(g,.8,-.3,.2,.2);m(BOX,0xe8432e,0,.5,-.47,.3,.05,.04)}
 else if(k==='beetle'){m(SPH,0x7b3fbf,0,.3,0,.8,.5,.9);m(SPH,0x2a1a3a,0,.32,-.45,.42,.36,.36);m(BOX,0xddddff,-.42,.55,0,.6,.04,.35);m(BOX,0xddddff,.42,.55,0,.6,.04,.35);eyes(g,.42,-.6,.12,.1)}
 else if(k==='turtle'){m(SPH,0x3f8f4a,0,.35,0,1,.55,1.1);m(SPH,0x9acd60,0,.3,-.62,.42,.36,.42);eyes(g,.42,-.76,.12,.1)}
 else if(k==='fish'){m(SPH,0xff8a2a,0,.35,0,.6,.85,.5);m(CONE,0xff8a2a,0,-.2,0,.55,.45,.2);eyes(g,.5,-.22,.16,.14)}
 else if(k==='lizard'){m(BOX,0xff8a2a,0,.25,0,.5,.32,1.1);m(BOX,0xff9a3a,0,.32,-.7,.42,.3,.42);m(BOX,0xff8a2a,0,.22,.75,.16,.14,.6);eyes(g,.5,-.75,.13,.13)}
 else if(k==='fireball'){m(SPH,ME(0xffa02a),0,.35,0,.8,.8,.8);m(CONE,ME(0xffd24a),0,.85,0,.4,.5,.4);eyes(g,.45,-.35,.16,.15)}
 else if(k==='tatu'){m(SPH,0x8a8a8a,0,.4,0,.9,.7,1.1);for(let i=-1;i<=1;i++)m(BOX,0x6a6a6a,0,.48,i*.25,.92,.62,.06);m(SPH,0xc9a07a,0,.32,-.58,.35,.3,.42);eyes(g,.45,-.72,.1,.1)}
 else if(k==='bat'){m(SPH,0x3a2a4a,0,.35,0,.55,.5,.5);g.userData.w=[m(BOX,0x3a2a4a,-.55,.35,0,.75,.05,.42),m(BOX,0x3a2a4a,.55,.35,0,.75,.05,.42)];m(SPH,ME(0xff3a3a),-.12,.42,-.24,.1,.1,.1);m(SPH,ME(0xff3a3a),.12,.42,-.24,.1,.1,.1)}
 else if(k==='slime'){m(SPH,0x9a4fdf,0,.35,0,1,.7,1);eyes(g,.55,-.38,.2,.18)}
 return g;
}
function bossMesh(i,s){
 const g=new THREE.Group(),m=(G,c,x,y,z,a,b,d)=>mk(G,c,x,y,z,a,b,d,g),U=g.userData;
 if(i===0){// Saci-Pererê
  m(SPH,0x5a3a22,0,1.15,0,.8,1,.7);m(BOX,0xd62828,0,.75,0,.84,.36,.72);m(CYL,0x5a3a22,0,.32,0,.24,.66,.24);m(BOX,0x3a2414,0,.03,-.1,.3,.08,.45);
  m(SPH,0x5a3a22,-.48,1.2,0,.22,.6,.22);m(SPH,0x5a3a22,.48,1.2,0,.22,.6,.22);
  m(SPH,0x5a3a22,0,1.95,-.05,.75,.75,.75);eyes(g,2.02,-.38,.2,.15);m(BOX,0xffffff,0,1.78,-.4,.3,.06,.04);
  const cap=m(CONE,0xd62828,0,2.5,.15,.72,.95,.72);cap.rotation.x=.55;
  const p=m(CYL,0x8a5a2b,.25,1.82,-.55,.07,.07,.4);p.rotation.x=PI/2;m(CYL,0x8a5a2b,.25,1.92,-.75,.16,.22,.16);
 }else if(i===1){// Curupira
  m(SPH,0xa86a42,0,1.15,0,.7,.9,.6);m(CYL,0x3f9f3a,0,.8,0,.85,.4,.75);
  m(CYL,0xa86a42,-.18,.35,0,.18,.7,.18);m(CYL,0xa86a42,.18,.35,0,.18,.7,.18);
  m(BOX,0xa86a42,-.18,.06,.2,.22,.14,.48);m(BOX,0xa86a42,.18,.06,.2,.22,.14,.48);// pés virados para trás
  m(SPH,0xa86a42,-.45,1.2,0,.2,.6,.2);m(SPH,0xa86a42,.45,1.2,0,.2,.6,.2);
  m(SPH,0xa86a42,0,1.9,0,.7,.7,.7);eyes(g,1.95,-.34,.2,.15);
  for(let k=0;k<6;k++){const a=k/6*TAU,c=m(CONE,ME(k%2?0xff5a1a:0xffa02a),Math.cos(a)*.2,2.35,Math.sin(a)*.2+.05,.32,.75,.32);c.rotation.z=Math.cos(a)*.4;c.rotation.x=-Math.sin(a)*.4}
 }else if(i===2){// Iara
  const t=m(CONE,0x1fae9a,0,.55,0,.75,1.2,.6);t.rotation.x=PI;m(BOX,0x1fae9a,0,-.05,.05,1,.1,.45);
  m(SPH,0xc98a5a,0,1.45,0,.62,.75,.45);m(BOX,0xff8fb0,0,1.6,-.12,.58,.18,.22);
  m(SPH,0xc98a5a,-.38,1.45,0,.18,.55,.18);m(SPH,0xc98a5a,.38,1.45,0,.18,.55,.18);
  m(SPH,0xc98a5a,0,2.12,0,.56,.62,.56);eyes(g,2.15,-.26,.17,.13);
  m(BOX,0x1a1010,0,1.8,.2,.64,1.15,.26);m(SPH,0x1a1010,0,2.32,.06,.62,.42,.62);m(SPH,0xff4a6a,.27,2.35,-.12,.2,.2,.2);
 }else if(i===3){// Boitatá (cabeça)
  m(SPH,ME(0xff6a1a),0,0,0,1.7,1.35,2);m(SPH,0xffffff,-.45,.35,-.65,.6,.6,.6);m(SPH,0xffffff,.45,.35,-.65,.6,.6,.6);
  m(SPH,0x111111,-.45,.38,-.92,.28,.28,.28);m(SPH,0x111111,.45,.38,-.92,.28,.28,.28);
  for(let k=0;k<3;k++)m(CONE,ME(0xffd24a),(k-1)*.35,.8,.3,.3,.7,.3);
  m(BOX,0x7a1a0a,0,-.25,-.95,.8,.12,.1);
 }else if(i===4){// Mula sem Cabeça
  m(BOX,0x3a2a1a,0,1.3,0,.9,.85,2);for(const [x,z] of [[-.3,-.75],[.3,-.75],[-.3,.75],[.3,.75]])m(CYL,0x2a1a10,x,.5,z,.22,1,.22);
  const n=m(BOX,0x3a2a1a,0,1.85,-1,.55,.8,.5);n.rotation.x=-.5;const tl=m(BOX,0x1a120a,0,1.3,1.15,.15,.7,.15);tl.rotation.x=.6;
  U.fire=[];for(let k=0;k<4;k++)U.fire.push(m(CONE,ME(k%2?0xff5a1a:0xffc24a),(k-1.5)*.14,2.55,-1.2,.35,.9,.35));
 }else{// Cuca
  m(CONE,0x5a2a7a,0,1.05,0,1.5,2.1,1.5);m(CYL,0x7a3a9a,0,1.7,0,1,.25,1);
  m(SPH,0xe8c9a8,0,2.35,0,.8,.8,.8);m(SPH,0xf0f0f0,0,2.6,.15,.9,.55,.85);m(SPH,0xf0f0f0,0,2.95,.35,.45,.45,.45);
  const no=m(CONE,0xd8a888,0,2.25,-.5,.16,.38,.16);no.rotation.x=-PI/2;
  m(SPH,ME(0xffe24a),-.18,2.45,-.36,.16,.16,.16);m(SPH,ME(0xffe24a),.18,2.45,-.36,.16,.16,.16);
  m(SPH,0xe8c9a8,-.7,1.55,-.25,.26,.26,.26);m(SPH,0xe8c9a8,.7,1.55,-.25,.26,.26,.26);
  const sp=m(CYL,0x8a5a2b,.75,1.4,-.5,.08,1.5,.08);sp.rotation.x=.6;U.spoon=sp;
 }
 g.scale.setScalar(s);return g;
}

/* ================= partículas e som ================= */
const parts=[];for(let i=0;i<40;i++){const m=mk(BOX,0xffffff,0,-50,0,.18,.18,.18);m.visible=false;parts.push({m,l:0,v:new THREE.Vector3()})}
let pi=0;
function burst(x,y,z,c,n,s){for(let k=0;k<n;k++){const p=parts[pi++%parts.length];p.m.material=M(c);p.m.visible=true;p.m.position.set(x,y,z);p.m.scale.setScalar(s||.18);p.v.set((rnd()-.5)*7,3+rnd()*5,(rnd()-.5)*7);p.l=.7}}
function updParts(dt){for(const p of parts){if(p.l<=0)continue;p.l-=dt;p.v.y-=22*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=dt*8;p.m.rotation.y+=dt*6;if(p.l<=0)p.m.visible=false}}
let ac=null;
const SFX={jump:[420,720,.12,'square'],spin:[260,620,.22,'sawtooth'],crate:[220,80,.16,'square'],fruit:[880,1320,.08,'triangle'],hurt:[320,70,.45,'sawtooth'],cp:[600,1200,.3,'triangle'],
 win:[520,1040,.7,'triangle'],stomp:[240,520,.12,'square'],sel:[500,650,.06,'triangle'],no:[180,140,.15,'square'],boing:[300,900,.18,'sine'],boss:[160,90,.35,'sawtooth'],life:[700,1400,.4,'triangle'],ring:[900,500,.25,'sine']};
function sfx(k){if(!ac)return;const S=SFX[k];
 try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=S[3];o.frequency.setValueAtTime(S[0],t);o.frequency.exponentialRampToValueAtTime(S[1],t+S[2]);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+S[2]);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+S[2]+.02)}catch(e){}}
