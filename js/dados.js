/* Dados do jogo: ilhas, nomes das fases, chefes, cores, dicas e progresso salvo. É aqui que se mudam textos e a ordem dos tipos de fase. */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const PI=Math.PI,TAU=PI*2,rnd=Math.random;
function lerpA(a,b,t){const d=((b-a+PI)%TAU+TAU)%TAU-PI;return a+d*Math.min(1,t)}
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}

/* ================= dados do jogo ================= */
const ISL=[
 {name:'Ilha do Coqueiral',boss:'Saci-Pererê',sky:0x7fd3ff,top:0x6cc24a,ground:0xe0b56a,sand:0xf2d38b,sea:0x1e90c8,deco:'palm',en:{walk:'crab'},hemi:.85,
  types:['front','side','front','climb','side'],names:['Areia Quente','Coqueiros ao Vento','Farol Velho','Torre de Conchas','Maré Alta'],
  tip:'Desvie dos redemoinhos e acerte o Saci quando ele cansar'},
 {name:'Ilha da Mata',boss:'Curupira',sky:0x9fdcb0,top:0x2f8f3a,ground:0x6b4a2a,sand:0xc9b07a,sea:0x2a7f6f,deco:'tree',en:{walk:'frog',fly:'beetle'},hemi:.8,
  types:['side','front','climb','side','front'],names:['Trilha do Cipó','Raízes Gigantes','Árvore Mais Alta','Cachoeira','Mata Fechada'],
  tip:'Fique na frente de uma árvore para o Curupira bater nela, e acerte enquanto ele está tonto'},
 {name:'Ilha da Lagoa',boss:'Iara',sky:0xbfe8f0,top:0x7fcf8a,ground:0x8a7a5a,sand:0xd9c99a,sea:0x3a9fbf,deco:'reed',en:{walk:'turtle',hop:'fish'},hemi:.85,
  types:['front','side','climb','front','side'],names:['Vitórias-Régias','Margem Lamacenta',"Moinho d'Água",'Ponte de Bambu','Névoa da Lagoa'],
  tip:'Pule as ondas do canto (ou suba nas pedras) e acerte a Iara quando ela descansar'},
 {name:'Ilha do Fogo',boss:'Boitatá',sky:0xffa070,top:0x8a6a4a,ground:0x4a3226,sand:0x6a4a3a,sea:0xff5a1f,lava:1,deco:'rock',en:{walk:'lizard',hop:'fireball'},hemi:.8,
  types:['side','climb','front','side','climb'],names:['Cinzas','Chaminé de Fogo','Rio de Lava','Pedra Rachada','Vulcão Acordado'],
  tip:'Fuja do corpo de fogo e gire na cabeça quando ela ficar presa no chão'},
 {name:'Ilha da Serra',boss:'Mula sem Cabeça',sky:0x2c3466,top:0x4f7a4a,ground:0x4a3a2a,sand:0x7a6a5a,sea:0x1a2550,deco:'pine',en:{walk:'tatu',fly:'bat'},hemi:.62,
  types:['front','climb','side','front','climb'],names:['Noite de Lua','Torre do Sino','Cerca Quebrada','Vaga-lumes','Penhasco da Serra'],
  tip:'Pule a onda de fogo e acerte a Mula quando ela cansar'},
 {name:'Ilha da Cuca',boss:'Cuca',sky:0x3a1f4a,top:0x7a7a8a,ground:0x4a4a55,sand:0x6a6a75,sea:0x6a2a8a,lava:2,deco:'tower',en:{walk:'slime',fly:'bat'},hemi:.65,
  types:['side','front','climb','side','climb'],names:['Portão da Cuca','Corredor das Poções','Muralha','Calabouço','Torre Mais Alta'],
  tip:'Desvie das poções e acerte a Cuca quando ela for mexer o caldeirão'}
];
const TYPE_LABEL={front:'corrida para frente',side:'fase lateral',climb:'subida na torre'};
const TYPE_TIP={front:'Siga em frente até o anel dourado',side:'Vá para a direita até o anel dourado',climb:'Suba até o topo! Caixas amarelas dão superpulo'};
const NODES=36;

let save={u:1,c:{}};
try{const s=JSON.parse(localStorage.getItem('capi2_save')||'null');if(s&&s.u)save={u:clamp(s.u,1,NODES),c:s.c||{},ch:s.ch||0}}catch(e){}
function store(){try{localStorage.setItem('capi2_save',JSON.stringify(save))}catch(e){}}
