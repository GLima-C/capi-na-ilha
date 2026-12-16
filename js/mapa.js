/* Mapa das ilhas: posições das etapas, caminho e painel de seleção. */
/* ================= mapa das ilhas ================= */
const hub=new THREE.Group();scene.add(hub);
const NL=[[-9,5],[-5,-1],[-1,4],[3,-2],[7,3],[10.5,-4]];
const nodes=[],islG=[],hubFlores=[];
// Posições das etapas na ilha: 6 pontos nas ilhas de 5 fases; nas de 10 fases, um caminho em zigue-zague de 11 pontos.
function nlFor(I){const n=I.types.length+1;if(n===6)return NL;const L=[];for(let k=0;k<n;k++)L.push([-11.5+k*23/(n-1),4.6*Math.sin(k*1.15)]);return L}
ISL.forEach((I,i)=>{
 const g=new THREE.Group();g.position.x=i*40;hub.add(g);islG.push(g);const NLi=nlFor(I);
 {const r=rng(300+i),pts=[];while(pts.length<26){const a=r()*TAU,rr=3+r()*9.5,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(!NLi.some(([nx,nz])=>Math.hypot(nx-x,nz-z)<1.8))pts.push([x,.05,z])}const f=canteiro(g,pts);f.visible=save.ch===1;hubFlores.push(f)}
 mk(CYL,I.sand,0,-.5,0,34,.9,32,g);mk(CYL,I.top,0,-.2,0,28,.5,26,g);
 const r=rng(77+i*13);let n=0,tries=0;
 while(n<11&&tries<80){tries++;const a=r()*TAU,rr=4+r()*9,x=Math.cos(a)*rr,z=Math.sin(a)*rr;if(NLi.some(([nx,nz])=>Math.hypot(nx-x,nz-z)<3.2))continue;deco(I.deco,x,.05,z,.8+r()*.4,g);n++}
 NLi.forEach(([x,z],k)=>{
  const big=k===NLi.length-1,pad=new THREE.Mesh(CYL,new THREE.MeshLambertMaterial({color:0x888888}));pad.position.set(x,.12,z);pad.scale.set(big?2.8:2,.24,big?2.8:2);g.add(pad);
  const f=new THREE.Group();f.position.set(x+.8,0,z-.8);g.add(f);mk(CYL,0xffffff,0,1,0,.08,2,.08,f);mk(BOX,0x3fae4a,.35,1.75,0,.65,.42,.05,f);
  if(big){const st=bossMesh(i,i===3?.42:i===8||i===11?.38:i===9?.42:.5);st.position.set(x,.25,z-.6);if(i===3)st.position.y=.9;g.add(st)}
  nodes.push({x:i*40+x,z,pad,f,isl:i,k,boss:big});
  if(k<NLi.length-1){const [bx,bz]=NLi[k+1];for(let t=1;t<5;t++){const u=t/5;mk(CYL,I.sand,x+(bx-x)*u,.06,z+(bz-z)*u,.5,.1,.5,g)}}
 });
 if(i<ISL.length-1){const [ax,az]=NLi[NLi.length-1],nx=nlFor(ISL[i+1])[0],bx=40+nx[0],bz=nx[1];for(let t=1;t<8;t++){const u=t/8;mk(CYL,0xbfa88a,ax+(bx-ax)*u,-.3,az+(bz-az)*u,1,.6,1,g)}}
});
let cur=0,hubFrom=new THREE.Vector3(),hubDur=.5,hubT=1,hubHeld=false;

function refreshHub(){
 nodes.forEach((n,i)=>{const done=i<save.u-1,open=i<save.u;n.pad.material.color.setHex(done?0x3fae4a:open?(n.boss?0xe8432e:0xffc928):0x8a8a8a);n.f.visible=done});
 const n=nodes[cur],I=ISL[n.isl],done=cur<save.u-1,c=save.c[cur];
 const totS=Object.values(save.s).reduce((a,b)=>a+b,0);
 $('hIsl').textContent='Ilha '+(n.isl+1)+' de '+ISL.length+': '+I.name+' · ★ '+totS+'/'+NODES*3;
 $('lvName').textContent=!n.boss?('Fase '+(n.isl+1)+'-'+(n.k+1)+': '+I.names[n.k]):('Chefe: '+I.boss);
 $('lvInfo').textContent=(!n.boss?TYPE_LABEL[I.types[n.k]]+(I.escuro&&I.escuro.includes(n.k)?' no escuro':'')+' · ':'')+(done?((save.s[cur]?'★'.repeat(save.s[cur])+'☆'.repeat(3-save.s[cur])+' · ':'')+'concluída'+(c!==undefined&&!n.boss?' · caixas '+c:'')):'aperte ✕ para jogar')+'. ▲▼ troca de ilha.';
 setSky(I);
}
function goNode(n){
 n=clamp(n,0,NODES-1);if(n===cur)return;
 if(n>=save.u){sfx('no');$('lvInfo').textContent='Trancada! Termine a etapa anterior para liberar.';return}
 hubFrom.copy(capi.position);const a=nodes[cur],b=nodes[n];hubDur=clamp(Math.hypot(a.x-b.x,a.z-b.z)/12,.4,1.3);cur=n;hubT=0;sfx('sel');refreshHub();
}
function sel(d){goNode(cur+d)}
function selIsl(d){const isl=nodes[cur].isl+d;if(isl<0||isl>=ISL.length)return;let t=ISL[isl].first;if(d<0)t=Math.min(ISL[isl].first+ISL[isl].types.length,save.u-1);if(t>=save.u){sfx('no');$('lvInfo').textContent='Essa ilha ainda está trancada.';return}goNode(t)}
$('musBtn').onclick=toggleMusic;$('musBtn').classList.toggle('off',!MUS.on);
$('prev').onclick=()=>sel(-1);$('next').onclick=()=>sel(1);$('playBtn').onclick=()=>startNode(cur);
