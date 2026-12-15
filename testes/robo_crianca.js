// Testador criança (só para testes, não faz parte do jogo).
// Robô "criança de 9 anos": decide a cada 100-180 ms, pula num ponto impreciso, usa só as 8 direções do direcional.
window.__mkBot=function(seed){
 let s=seed||7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 const S={t:0,next:0,idx:0,hold:0,spinCD:0,jumpAt:.5,ix:0,iz:0,best:-1e9,bestT:0,vuln:0};
 const q=(x,z)=>{const m=Math.hypot(x,z);if(m<.3)return[0,0];const a=Math.round(Math.atan2(z,x)/(PI/4))*(PI/4);return[Math.round(Math.cos(a)*100)/100,Math.round(Math.sin(a)*100)/100]};
 return function(dt){
  S.t+=dt;S.hold-=dt;S.spinCD-=dt;inp.jump=S.hold>0;
  if(S.t<S.next){inp.x=S.ix;inp.z=S.iz;return}
  S.next=S.t+.1+R()*.08;
  const T=D.type,pl=D.plats,px=P.pos.x,py=P.pos.y,pz=P.pos.z;let ix=0,iz=0,jump=false,spin=false;
  if(T==='boss'){
   const b=B;if(!b)return;let tx,tz;
   if(b.vuln){if(!S.vuln)S.vuln=S.t;if(S.t-S.vuln>.5){tx=b.x;tz=b.z;const d=Math.hypot(b.x-px,b.z-pz);if(d<1.7)spin=true;if(b.y>.5&&d<2.4)jump=true}}else S.vuln=0;
   if(tx===undefined){
    let fx=0,fz=0;const add=(x,z,w)=>{const dx=px-x,dz=pz-z,d=Math.hypot(dx,dz)||.1;if(d<5){fx+=dx/d*w/d;fz+=dz/d*w/d}};
    add(b.x,b.z,3);for(const h of HZ)if(h.t!=='ring')add(h.x,h.z,2);
    if(b.segs)for(const sg of b.segs)add(sg.position.x,sg.position.z,1);
    const r=Math.hypot(px,pz);if(r>6){fx-=px/r*2;fz-=pz/r*2}
    if(b.i===1&&b.st!=='charge'){const a=b.trees[0];tx=Math.cos(a)*6.3;tz=Math.sin(a)*6.3}
    else if(b.i===1){tx=px+b.dir.z*3;tz=pz-b.dir.x*3}
    else if(['paw','charge','rear','lunge','jump'].includes(b.st)){let vx=px-b.x,vz=pz-b.z;const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;let sx=-vz,sz=vx;if(sx*px+sz*pz>0){sx=-sx;sz=-sz}tx=px+sx*3;tz=pz+sz*3}
    else{tx=px+fx*3;tz=pz+fz*3}
   }
   for(const h of HZ)if(h.t==='ring'){const d=Math.hypot(px-h.x,pz-h.z);if(d-h.rad>0&&d-h.rad<1.1)jump=true}
   [ix,iz]=q(tx-px,tz-pz);
  }else{
   if(P.on&&P.gp){const i=pl.indexOf(P.gp);if(i>=0)S.idx=i}
   else if(T!=='climb'&&P.vel.y<0){let bi=-1,by=-1e9;pl.forEach((p,i)=>{if(!p.gone&&inside(p,px,pz,0)&&p.y<=py+.05&&p.y>by){by=p.y;bi=i}});if(bi>S.idx)S.idx=bi}
   if(T==='climb'&&!P.on){const c0=pl[S.idx];let best=-1,by=-1e9;pl.forEach((p,i)=>{if(i>S.idx&&p.y>c0.y+.3&&p.y<=py+.2&&p.y>by){by=p.y;best=i}});if(best>0)S.idx=best-1}
   const cur=pl[S.idx],tgt=pl[Math.min(S.idx+1,pl.length-1)],last=S.idx>=pl.length-1;
   const prog=T==='front'?-pz:T==='side'?px:py;if(prog>S.best+.5){S.best=prog;S.bestT=S.t}
   for(const e of D.ens){if(!e.alive||(e.k==='hop'&&!e.m.visible))continue;if(Math.hypot(e.x-px,e.z-pz)<2.1&&Math.abs(e.y+.35-(py+.5))<1.4)spin=true}
   for(const c of D.crates){if(!c.alive||c.b)continue;if(Math.hypot(c.x-px,c.z-pz)<1.2&&Math.abs(c.y-.4-py)<.5)spin=true}
   let danger=false;
   for(const sp of D.spikes){const a=T==='front'?pz-(sp.z+sp.d/2):(sp.x-sp.w/2)-px;const lat=T==='front'?Math.abs(sp.x-px)<sp.w/2+.3:true;
    if(lat&&a>-.2&&a<1.4&&Math.abs(sp.y-py)<.3){const ph=(time+sp.ph)%sp.per;if(ph<sp.per*.35||ph>sp.per*.7)danger=true}}
   if(T==='front'){
    iz=-1;ix=Math.max(-1,Math.min(1,(tgt.x-px)*1.2));
    if((P.on||P.coy>0)&&!last){const edge=pz-(cur.z-cur.d/2),gap=(cur.z-cur.d/2)-(tgt.z+tgt.d/2),lat=tgt.mv?Math.abs(tgt.x-px)-tgt.w/2+.4:0;
     if(edge<1.1&&(gap>2.9||lat>0))iz=edge>.8?-1:0;else if(edge<S.jumpAt)jump=true}
    if(last){ix=Math.max(-1,Math.min(1,D.goal.x-px))}
    if(danger&&P.on)iz=0;
   }else if(T==='side'){
    ix=1;
    if((P.on||P.coy>0)&&!last){const edge=(cur.x+cur.w/2)-px,gap=(tgt.x-tgt.w/2)-(cur.x+cur.w/2),dy=tgt.y-cur.y;
     if(edge<1.1&&(gap>2.9||dy>1.6))ix=edge>.8?1:0;else if(edge<S.jumpAt)jump=true}
    if(!P.on&&!last&&P.vel.y<0&&px>tgt.x+tgt.w/2-.5&&py>tgt.y-.2)ix=0;
    if(danger&&P.on)ix=0;
   }else{
    const g=last?{x:D.goal.x,y:D.goal.y,w:1}:tgt,dx=g.x-px,dy=g.y-py;
    const bc=D.crates.find(c=>c.b&&c.alive&&Math.abs(c.y-.4-cur.y)<.1&&Math.abs(c.x-cur.x)<cur.w/2+.1);
    if(P.on&&!last&&dy>2.4&&bc){ix=Math.abs(bc.x-px)>.25?Math.sign(bc.x-px):0;if(Math.abs(bc.x-px)<.9)jump=true}
    else if(P.on&&!last){if(tgt.mv&&tgt.mv.ax==='y'&&dy>1.55)ix=0;else{ix=Math.abs(dx)>.2?Math.sign(dx):0;if(Math.abs(dx)-tgt.w/2<1.2+S.jumpAt*.6&&dy>-.4)jump=true}}
    else ix=Math.abs(dx)>.35?Math.sign(dx):0;
   }
   if(S.t-S.bestT>6&&P.on){jump=true;S.bestT=S.t}
   [ix,iz]=q(ix,iz);
  }
  S.ix=ix;S.iz=iz;inp.x=ix;inp.z=iz;
  if(jump&&(P.on||P.coy>0)&&S.hold<=0){inp.jq=true;S.hold=.32;S.jumpAt=.15+R()*.75}
  if(spin&&S.spinCD<=0){inp.sq=true;S.spinCD=.7+R()*.3}
 };
};
window.__run=function(n,seed,maxT){
 save.u=NODES;for(let i=0;i<ISL.length;i++){save.seen['i'+i]=save.seen['b'+i]=1}// pula as histórias
 startNode(n);window.__bot=__mkBot(seed);let t=0,deaths=0,L=lives;
 while(t<maxT){if(mode==='play')updPlay(1/60);else if(mode==='pause')resume();else break;t+=1/60;if(lives<L)deaths++;L=lives}
 window.__bot=null;const r={n,t:+t.toFixed(1),deaths,ok:mode==='msg'&&lives>0&&/completa|venceu|salvou/.test(document.getElementById('mT').textContent),res:mode==='play'?'tempo esgotado':document.getElementById('mT').textContent};
 return r;
};
window.__causes=[];
(function(){const oh=hurt;hurt=function(){let c='?';const px=P.pos.x,py=P.pos.y,pz=P.pos.z;
 if(py<-4)c='queda';else if(B)c='chefe:'+B.st+(HZ.length?' perigos='+HZ.map(h=>h.t).join(','):'');
 else{for(const e of D.ens)if(e.alive&&Math.hypot(e.x-px,e.z-pz)<1.2)c='inimigo:'+e.k;for(const s of D.spikes)if(Math.abs(px-s.x)<s.w/2+.2&&Math.abs(pz-s.z)<s.d/2+.2)c='espinho'}
 const pl=D.plats,i=P.gp?pl.indexOf(P.gp):-1;
 __causes.push(c+' @('+px.toFixed(1)+','+py.toFixed(1)+','+pz.toFixed(1)+')');oh()}})();
