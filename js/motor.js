/* Motor 3D: tela, câmera, luzes, materiais, mar e céu. */
/* ================= motor 3D ================= */
let R=null;
try{R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}catch(e){}
if(!R){document.body.innerHTML='<p style="padding:30px;color:#2b1a0e;font-family:sans-serif">Este aparelho não conseguiu abrir o 3D (WebGL). Tente pelo Safari ou pelo Chrome.</p>';throw new Error('no webgl')}
R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
$('game').appendChild(R.domElement);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(58,1,.1,230);
const hemi=new THREE.HemisphereLight(0xffffff,0x5a6a48,.85);scene.add(hemi);
const sunL=new THREE.DirectionalLight(0xffffff,.7);sunL.position.set(5,10,4);scene.add(sunL);
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?74:56;cam.updateProjectionMatrix()}
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,250));resize();

const MC={},EC={};
const M=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c,flatShading:true}));
const ME=c=>EC[c]||(EC[c]=new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.55}));
const BOX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.SphereGeometry(.5,10,8),CYL=new THREE.CylinderGeometry(.5,.5,1,14),
 CONE=new THREE.ConeGeometry(.5,1,8),VOLC=new THREE.CylinderGeometry(.16,.5,1,12),TOR=new THREE.TorusGeometry(1,.16,8,24),TOR2=new THREE.TorusGeometry(1,.07,6,40);
function mk(g,c,x,y,z,sx,sy,sz,par){const m=new THREE.Mesh(g,typeof c==='number'?M(c):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||scene).add(m);return m}

function canvasTex(draw){const c=document.createElement('canvas');c.width=c.height=64;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return new THREE.MeshLambertMaterial({map:t})}
const crateMat=canvasTex(g=>{g.fillStyle='#d4934a';g.fillRect(0,0,64,64);g.strokeStyle='#8a561f';g.lineWidth=2;for(let i=16;i<64;i+=16){g.beginPath();g.moveTo(0,i);g.lineTo(64,i);g.stroke()}
 g.strokeStyle='#6b3e12';g.lineWidth=7;g.strokeRect(3,3,58,58);g.beginPath();g.moveTo(6,6);g.lineTo(58,58);g.moveTo(58,6);g.lineTo(6,58);g.stroke()});
const bounceMat=canvasTex(g=>{g.fillStyle='#ffc928';g.fillRect(0,0,64,64);g.strokeStyle='#8a561f';g.lineWidth=7;g.strokeRect(3,3,58,58);
 g.fillStyle='#e8432e';g.beginPath();g.moveTo(32,10);g.lineTo(52,32);g.lineTo(40,32);g.lineTo(40,54);g.lineTo(24,54);g.lineTo(24,32);g.lineTo(12,32);g.closePath();g.fill()});
// Caixa TNT (inspirada no Crash): encostou ou pulou em cima, conta 3, 2, 1 e explode.
const tntMat=canvasTex(g=>{g.fillStyle='#d8432e';g.fillRect(0,0,64,64);g.strokeStyle='#ffc928';g.lineWidth=6;g.strokeRect(3,3,58,58);g.fillStyle='#ffe066';g.font='bold 24px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TNT',32,33)});
const tntNum=[null,1,2,3].map(n=>n&&canvasTex(g=>{g.fillStyle='#ff8a2a';g.fillRect(0,0,64,64);g.strokeStyle='#ffe066';g.lineWidth=6;g.strokeRect(3,3,58,58);g.fillStyle='#2b1a0e';g.font='bold 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),32,35)}));
const seaMat=new THREE.MeshLambertMaterial({color:0x1e90c8});
const sea=new THREE.Mesh(new THREE.PlaneGeometry(700,700),seaMat);sea.rotation.x=-PI/2;scene.add(sea);
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.42,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));
shadow.rotation.x=-PI/2;scene.add(shadow);
// Lanterna da capivara: só acende nas fases escuras.
const lanterna=new THREE.PointLight(0xffe2a8,0,15,1.6);scene.add(lanterna);
const skyCol=new THREE.Color(0x7fd3ff),skyTarget=new THREE.Color(0x7fd3ff);
scene.background=skyCol;scene.fog=new THREE.Fog(0x7fd3ff,30,100);
function setSky(I,instant){scene.fog.near=30;scene.fog.far=100;lanterna.intensity=0;skyTarget.setHex(I.sky);if(instant)skyCol.copy(skyTarget);seaMat.color.setHex(I.sea);seaMat.emissive.setHex(I.lava===1?0x992200:I.lava===2?0x30104a:0);hemi.intensity=I.hemi;sunL.intensity=I.hemi<.7?.45:.7}
