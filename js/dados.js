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
  tip:'Desvie das poções e acerte a Cuca quando ela for mexer o caldeirão'},
 {name:'Ilha do Rio',boss:'Boto-cor-de-rosa',sky:0xa8e4e0,top:0x5fb84a,ground:0x7a5a3a,sand:0xe8c890,sea:0x3a8f8a,deco:'acai',en:{walk:'tucano',hop:'piranha'},hemi:.85,mus:'dia',sem:[0,0,0,3,2],
  types:['side','front','climb','front','side'],names:['Beira do Rio','Canoa Ligeira','Açaizeiro Gigante','Encontro das Águas','Igarapé'],
  tip:'Saia da marca rosa onde o Boto vai cair e acerte quando ele ficar se debatendo no chão'},
 {name:'Ilha do Arraiá',boss:'Boi-Bumbá',sky:0xffc49a,top:0x9cc84a,ground:0x8a5a3a,sand:0xf0c878,sea:0x2a7ab0,deco:'bandeira',en:{walk:'galinha',hop:'pipoca'},hemi:.82,mus:'dia',
  types:['front','side','climb','front','climb'],names:['Bandeirinhas','Quadrilha','Mastro de São João','Caminho da Roça','Pau de Sebo'],
  tip:'Fuja das fitas coloridas e acerte o Boi quando ele ficar tonto de tanto dançar'},
 {name:'Ilha da Floresta Antiga',boss:'Mapinguari',sky:0x1f3f44,top:0x3f6a3a,ground:0x3a2a1e,sand:0x5a4a3a,sea:0x1a3a4a,deco:'castanheira',en:{walk:'quati',fly:'arara'},hemi:.66,mus:'noite',sem:[0,1,0,0,0],
  types:['side','climb','front','side','climb'],names:['Trilha Escura','Cipó Gigante','Pegadas Enormes','Ninho da Arara','Toca do Gigante'],
  tip:'Pule as ondas do chão, desvie das pedras e acerte o Mapinguari quando ele sentar cansado'}
];
const TYPE_LABEL={front:'corrida para frente',side:'fase lateral',climb:'subida na torre'};
const TYPE_TIP={front:'Siga em frente até o anel dourado',side:'Vá para a direita até o anel dourado',climb:'Suba até o topo! Caixas amarelas dão superpulo'};
const NODES=ISL.length*6;

let save={u:1,c:{},s:{},seen:{}};
try{const s=JSON.parse(localStorage.getItem('capi2_save')||'null');if(s&&s.u)save={u:clamp(s.u+(s.s&&s.s[35]&&s.u<37?1:0),1,NODES),c:s.c||{},ch:s.ch||0,s:s.s||{},seen:s.seen||{}}}catch(e){}
function store(){try{localStorage.setItem('capi2_save',JSON.stringify(save))}catch(e){}}

/* Histórias curtas do folclore: aparecem uma vez, na primeira fase de cada ilha e antes de cada chefe. */
const HIST=[
 ['O Saci-Pererê é um menino levado, de uma perna só e gorro vermelho. Ele espalhou redemoinhos pela Ilha do Coqueiral e escondeu as mangas! Vamos atrás dele?','Lá vem o Saci! Desvie dos redemoinhos. Quando ele cansar, pule nele ou gire!'],
 ['Na Ilha da Mata mora o Curupira, o guardião da floresta. Os pés dele são virados para trás, para confundir quem tenta segui-lo!','Fique na frente de uma árvore. Quando o Curupira bater nela, ele fica tonto. Aí é a sua vez!'],
 ['Na Lagoa vive a Iara, a mãe-d\'água, que canta lindas canções. Mas o canto dela está fazendo ondas por toda parte!','Pule as ondas do canto ou suba nas pedras. Quando a Iara descansar na pedra, acerte!'],
 ['O Boitatá é uma cobra de fogo com olhos enormes que protege os campos. Ele acordou o vulcão da Ilha do Fogo!','Fuja do corpo de fogo. Quando a cabeça ficar presa no chão, gire nela!'],
 ['Nas noites da Serra galopa a Mula sem Cabeça, com fogo no lugar da cabeça! Cuidado com as chamas no chão.','Saia do caminho quando ela correr e pule a onda de fogo. Quando ela cansar, acerte!'],
 ['A Cuca mora num castelo e prepara poções no caldeirão. Ela quer as mangas de todas as ilhas!','Desvie das poções. Quando a Cuca for mexer o caldeirão, é a sua chance!'],
 ['Três ilhas novas apareceram no mar! Na Ilha do Rio mora o Boto-cor-de-rosa, um golfinho brincalhão que adora festa e usa chapéu branco.','O Boto pula para fora do rio! Saia da marca rosa no chão. Quando ele cair e ficar se debatendo, acerte!'],
 ['No Arraiá tem festa junina! O Boi-Bumbá, o boi dançante de saia colorida, está girando tanto que espalhou as mangas por todo lado!','Fuja das fitas coloridas. Quando o Boi ficar tonto de tanto dançar, é a sua vez!'],
 ['Na Floresta Antiga vive o Mapinguari, um gigante peludo de um olho só, que protege as árvores. Esta é a última aventura!','O Mapinguari bate no chão e faz ondas: pule elas! Quando ele sentar cansado, acerte!']
];
ISL.forEach((I,i)=>{I.story=HIST[i][0];I.bossStory=HIST[i][1]});
/* Frases de incentivo no meio e perto do fim das fases. {n} vira o nome do personagem. */
const FRASES_MEIO=['Muito bem, {n}! Já está na metade!','Parabéns! Continue assim!','Você está indo muito bem!','Que pulo bonito! Metade já foi!'];
const FRASES_FIM=['Estamos quase lá!','Falta pouquinho, {n}!','Quase chegando!','Só mais um pouco!'];
function nome(){return save.ch?'Bia':'Capi'}
function frase(l){return l[(Math.random()*l.length)|0].replace('{n}',nome())}
