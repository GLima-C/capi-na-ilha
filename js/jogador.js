/* Estado do jogador: vidas, mangas, mensagens, começar/terminar fase. */
/* ================= estado do jogador ================= */
const P={pos:new THREE.Vector3(),vel:new THREE.Vector3(),on:false,gp:null,coy:0,jb:0,spinT:0,spinCD:0,inv:0,face:0,boost:false};
const camLook=new THREE.Vector3();
let mode='title',lives=4,fruitsGot=0,cratesBroken=0,respawn=null,time=0,bannerT=0,msgFn=null,msgFn2=null,lifeAt=50;
function hud(){$('hL').textContent=lives;$('hF').textContent=fruitsGot;$('hC').textContent=cratesBroken+'/'+(D?D.totalCrates:0);$('hCw').classList.toggle('hide',!D||D.type==='boss')}
function banner(t,s,dur){$('bT').textContent=t;$('bS').textContent=s||'';$('banner').classList.add('on');bannerT=dur||2.2}
function ui(m){$('hud').classList.toggle('hide',m!=='play');$('hubui').classList.toggle('hide',m!=='hub');$('ctl').classList.toggle('hide',m==='title');$('bossbar').classList.toggle('hide',!(m==='play'&&B))}
function showMsg(t,p,a,fa,b,fb,c,fc){$('mT').textContent=t;$('mP').textContent=p;$('mA').textContent=a;msgFn=fa;$('mB').classList.toggle('hide',!b);$('mB').textContent=b||'';msgFn2=fb||null;$('mC').classList.toggle('hide',!c);$('mC').textContent=c||'';msgFn3=fc||null;$('msg').classList.remove('hide');clearQ()}
let msgFn3=null;$('mC').onclick=()=>{if(msgFn3)msgFn3()};
$('mA').onclick=()=>{if(msgFn)msgFn()};$('mB').onclick=()=>{if(msgFn2)msgFn2()};

function toHub(){
 mode='hub';ui('hub');$('msg').classList.add('hide');lvG.visible=false;hub.visible=true;B=null;HZ=[];
 sea.position.y=-.55;cur=clamp(Math.min(cur,save.u-1),0,NODES-1);const n=nodes[cur];setSky(ISL[n.isl],true);
 capi.position.set(n.x,.24,n.z);capi.rotation.y=0;hubT=1;shadow.visible=false;capi.visible=true;
 cam.position.set(n.x,11,n.z+13);refreshHub();clearQ();musicPlay('mapa',0);
}
function startNode(n){
 if(n>=save.u)return;
 buildWorld(n);mode='play';hub.visible=false;lvG.visible=true;setSky(D.I,true);if(D.dark)escurecer();ui('play');
 lives=5;fruitsGot=0;cratesBroken=0;lifeAt=50;time=0;
 respawn=D.type==='front'||D.type==='chase'?{x:0,y:0,z:-1}:D.type==='side'?{x:1,y:0,z:0}:D.type==='climb'?{x:0,y:0,z:0}:{x:0,y:0,z:6.5};
 P.pos.set(respawn.x,respawn.y,respawn.z);P.vel.set(0,0,0);P.face=D.type==='side'?-PI/2:0;P.inv=0;P.spinT=0;P.on=true;P.gp=null;P.boost=false;
 const c=camTarget();cam.position.copy(c.p);camLook.copy(c.l);shadow.visible=true;hud();
 if(D.type==='boss')banner(D.I.boss,D.I.tip,3.8);else banner((D.isl+1)+'-'+(D.k+1)+' · '+D.I.names[D.k],TYPE_TIP[D.type]+(D.dark?'. Está escuro: a lanterna ajuda!':''),2.8);
 musicPlay(D.type==='boss'?'chefe':D.I.mus||(D.isl<3?'dia':'noite'),[0,2,-2,0,2,-2,3,-3,1,2,-2,0][D.isl]);clearQ();
 const intro=D.boss?'b'+D.isl:D.k===0?'i'+D.isl:null;
 if(intro&&!save.seen[intro]){save.seen[intro]=1;store();mode='msg';showMsg(D.boss?D.I.boss:D.I.name,D.boss?D.I.bossStory:D.I.story,'Vamos!',resume)}
}
function pause(){mode='pause';showMsg('Pausa',D.type==='boss'?D.I.tip+'.':TYPE_TIP[D.type]+'.','Continuar',resume,'Voltar para o mapa',toHub,musLabel(),()=>{$('mC').textContent=toggleMusic()})}
function resume(){mode='play';$('msg').classList.add('hide');clearQ()}
function hurt(){
 lives--;sfx('hurt');burst(P.pos.x,P.pos.y+.5,P.pos.z,0x9a6a3c,8);hud();
 if(lives<=0){mode='msg';showMsg('Fim de jogo','As vidas acabaram. Bora tentar de novo?','Tentar de novo',()=>{$('msg').classList.add('hide');startNode(D.n)},'Voltar para o mapa',toHub);return}
 P.pos.set(respawn.x,respawn.y,respawn.z);P.vel.set(0,0,0);P.inv=2.2;P.boost=false;
 for(const p of D.plats)if(p.cr){p.gone=false;p.ct=0;p.fall=0;p.mesh.visible=true}// pisos que caíram voltam
 if(B){for(const h of HZ)lvG.remove(h.m);HZ=[]}
 if(D.chase){D.chase.z=respawn.z+8;D.chase.y=respawn.y;D.chase.x=respawn.x}// a pedra rolante volta para trás
}
// Fase escura: céu e neblina bem escuros, e a lanterna da capivara acesa.
function escurecer(){skyTarget.setHex(0x06070e);skyCol.copy(skyTarget);scene.fog.near=4;scene.fog.far=21;hemi.intensity=.2;sunL.intensity=.1;lanterna.intensity=1.9}
function win(){
 sfx('win');mode='msg';const n=D.n,first=n>=save.u-1,boss=D.type==='boss',I=D.I;
 save.u=Math.max(save.u,Math.min(n+2,NODES));if(n===NODES-1)save.done=1;
 if(!boss)save.c[n]=Math.max(save.c[n]||0,cratesBroken);
 const tot=boss?0:D.fruits.length+D.totalCrates;
 const stars=boss?(lives>=4?3:lives>=2?2:1):1+(fruitsGot>=Math.ceil(tot*.6)?1:0)+(cratesBroken>=D.totalCrates?1:0);
 save.s[n]=Math.max(save.s[n]||0,stars);store();
 const cores=[0xff6fae,0xffc928,0x7fd3ff,0x7fe0a8];for(let k=0;k<4;k++)burst(P.pos.x,P.pos.y+1.2,P.pos.z,cores[k],9,.2);jingle();
 if(first&&n<NODES-1)cur=n+1;
 let t,p;
 if(boss&&D.isl===ISL.length-1){t='Você salvou as ilhas!';p='O Lobisomem fez as pazes com você e o folclore está em paz. Você zerou Capi na Ilha!'}
 else if(boss&&D.isl===8){t='Você venceu o Mapinguari!';p=first?'Mas olha só: mais três ilhas apareceram no mapa, com 10 fases cada! A aventura continua na '+ISL[9].name+'.':'Chefe derrotado de novo.'}
 else if(boss&&D.isl===5){t='Você venceu a Cuca!';p=first?'Mas olha só: três ilhas novas apareceram no mapa! A aventura continua na '+ISL[6].name+'.':'Chefe derrotado de novo.'}
 else if(boss){t='Você venceu '+(I.art||(D.isl===2||D.isl===4||D.isl===5?'a':'o'))+' '+I.boss+'!';p=first?ISL[D.isl+1].name+' foi liberada no mapa.'+(D.isl===3?' Parabéns, você já passou da metade das ilhas!':''):'Chefe derrotado de novo.'}
 else{t='Fase completa!';p='Caixas '+cratesBroken+'/'+D.totalCrates+' · Mangas '+fruitsGot+'.'+(first?(ETAPAS[n+1]&&ETAPAS[n+1].boss?' O chefe da ilha foi liberado!':' A próxima fase foi liberada.'):'')}
 const st='★'.repeat(stars)+'☆'.repeat(3-stars);
 const dica=stars<3?(boss?'Perca menos vidas para ganhar 3 estrelas.':'Pegue as mangas e quebre todas as caixas para ganhar 3 estrelas.'):'Perfeito, '+nome()+'!';
 showMsg(t,st+'\n'+p+'\n'+dica,'Voltar para o mapa',toHub);
}
function gotFruit(){fruitsGot++;sfx('fruit');if(fruitsGot>=lifeAt){lifeAt+=50;lives++;sfx('life');banner('Vida extra!','',1.2)}hud()}
function breakCrate(c){c.alive=false;c.m.visible=false;cratesBroken++;burst(c.x,c.y,c.z,0xd4934a,7,.22);sfx('crate');gotFruit()}
function kill(e,spin){e.alive=false;sfx('stomp');if(spin){e.fly=true;e.vy=9;e.vx=(e.x<P.pos.x?-1:1)*5}else{e.m.scale.set(1.2,.25,1.2);setTimeout(()=>{e.m.visible=false},350)}burst(e.x,e.y+.3,e.z,0xffffff,5)}
