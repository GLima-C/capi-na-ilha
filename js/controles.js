/* Controles: direcional e botões na tela, e teclado no computador. */
/* ================= controles ================= */
const inp={x:0,z:0,jump:false,jq:false,sq:false,pq:false};
const dp=$('dpad');let dpId=null;
const arms={u:dp.querySelector('.u'),d:dp.querySelector('.d'),l:dp.querySelector('.l'),r:dp.querySelector('.r')};
function hl(){arms.u.classList.toggle('on',inp.z<-.3);arms.d.classList.toggle('on',inp.z>.3);arms.l.classList.toggle('on',inp.x<-.3);arms.r.classList.toggle('on',inp.x>.3)}
function dpSet(e){const r=dp.getBoundingClientRect();const dx=(e.clientX-r.left-r.width/2)/(r.width/2),dz=(e.clientY-r.top-r.height/2)/(r.height/2);
 if(Math.hypot(dx,dz)<.22){inp.x=inp.z=0}else{const a=Math.round(Math.atan2(dz,dx)/(PI/4))*(PI/4);inp.x=Math.round(Math.cos(a)*100)/100;inp.z=Math.round(Math.sin(a)*100)/100}hl()}
dp.addEventListener('pointerdown',e=>{e.preventDefault();dpId=e.pointerId;try{dp.setPointerCapture(e.pointerId)}catch(_){}dpSet(e)});
dp.addEventListener('pointermove',e=>{if(e.pointerId===dpId)dpSet(e)});
const dpEnd=e=>{if(e.pointerId===dpId){dpId=null;inp.x=inp.z=0;hl()}};
dp.addEventListener('pointerup',dpEnd);dp.addEventListener('pointercancel',dpEnd);
function press(k,v){if(k==='x'){if(v&&!inp.jump)inp.jq=true;inp.jump=v}else if(k==='sq'||k==='ci'){if(v)inp.sq=true}else if(k==='tri'&&v)inp.pq=true}
for(const b of document.querySelectorAll('[data-b]')){const k=b.dataset.b;
 const on=e=>{e.preventDefault();b.classList.add('on');press(k,true)},off=()=>{if(b.classList.contains('on')){b.classList.remove('on');press(k,false)}};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);b.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('touchstart',e=>{if(e.target.closest&&e.target.closest('#ctl'))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());
const kd={};
function keyAxis(){if(dpId!==null)return;inp.x=(kd.ArrowRight||kd.KeyD?1:0)-(kd.ArrowLeft||kd.KeyA?1:0);inp.z=(kd.ArrowDown||kd.KeyS?1:0)-(kd.ArrowUp||kd.KeyW?1:0);hl()}
addEventListener('keydown',e=>{if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();if(e.repeat)return;kd[e.code]=1;
 if(e.code==='Space'||e.code==='KeyK'||e.code==='Enter')press('x',true);if(e.code==='KeyJ'||e.code==='KeyL'||e.code==='ShiftLeft')press('sq',true);if(e.code==='Escape'||e.code==='KeyP')press('tri',true);keyAxis()});
addEventListener('keyup',e=>{kd[e.code]=0;if(e.code==='Space'||e.code==='KeyK'||e.code==='Enter')press('x',false);keyAxis()});
function clearQ(){inp.jq=inp.sq=inp.pq=false}
