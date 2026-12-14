/* Trilha sonora: músicas originais tocadas pelo próprio jogo (funcionam offline, sem arquivos de áudio).
   Cada música tem 8 compassos. Na melodia, cada item é uma colcheia: nota (ex.: e5), "-" segura a nota anterior, "." é pausa.
   "ch" são os acordes (um por compasso). "dr" é a bateria em 16 passos: k = zabumba/bumbo, s = caixa, t = triângulo. */
/* Trilha sonora em 8 bits com música clássica de DOMÍNIO PÚBLICO (compositores falecidos há mais de 100 anos).
   As notas foram escritas aqui; nenhuma gravação é usada, então não há direitos autorais envolvidos.
   Na melodia, cada item é uma colcheia: nota (ex.: e5), "-" segura a nota anterior, "." é pausa e "|" separa compassos.
   "ch" são os acordes (um por compasso, ou dois se cpb=2). "dr" é a bateria em 16 passos: k = bumbo, s = caixa, t = triângulo. */
const SONGS={
 // Ode à Alegria, Beethoven (1824)
 mapa:{nome:'Ode à Alegria (Beethoven)',bpm:108,ch:'C G C G C G C C G G G G C G C C',baixo:'simples',stab:[4,12],
  mel:'e5 - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | e5 - - d5 d5 - - - | e5 - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | d5 - - c5 c5 - - - | d5 - d5 - e5 - c5 - | d5 - e5 f5 e5 - c5 - | d5 - e5 f5 e5 - d5 - | c5 - d5 - g4 - - - | e5 - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | d5 - - c5 c5 - - -',
  dr:{k:'x.......x.......',s:'................',t:'....x.......x...'}},
 // Pequena Serenata Noturna, Mozart (1787)
 dia:{nome:'Pequena Serenata Noturna (Mozart)',bpm:116,ch:'G G D D G G D G',baixo:'baiao',stab:[2,6,10,14],
  mel:'g4 - . d4 g4 - . d4 | g4 d4 g4 b4 d5 - - - | c5 - . a4 c5 - . a4 | c5 a4 f#4 a4 d4 - - - | g4 - . d4 g4 - . d4 | g4 d4 g4 b4 d5 - - - | c5 - . a4 c5 - . a4 | c5 a4 f#4 a4 g4 - - -',
  dr:{k:'x.......x.......',s:'....x.......x...',t:'x.x.x.x.x.x.x.x.'}},
 // Cânone em Ré, Pachelbel (c. 1700)
 noite:{nome:'Cânone em Ré (Pachelbel)',bpm:92,ch:'D A Bm F#m G D G A',cpb:2,baixo:'simples',stab:[4,12],
  mel:'f#5 - e5 - d5 - c#5 - | b4 - a4 - b4 - c#5 - | d5 - c#5 - b4 - a4 - | g4 - f#4 - g4 - e4 - | d5 f#5 a5 g5 f#5 d5 f#5 e5 | d5 b4 d5 a5 g5 b5 a5 g5 | f#5 d5 e5 c#5 d5 f#5 a5 a4 | b4 g4 a4 f#4 d4 - e4 -',
  dr:{k:'x...............',s:'................',t:'x...x...x...x...'}},
 // Na Gruta do Rei da Montanha, Grieg (1875)
 chefe:{nome:'Na Gruta do Rei da Montanha (Grieg)',bpm:144,ch:'Am E Am C Am E Am C',baixo:'simples',stab:[2,6,10,14],
  mel:'a4 b4 c5 d5 e5 c5 e5 - | d#5 b4 d#5 - d5 bb4 d5 - | a4 b4 c5 d5 e5 c5 e5 a5 | g5 e5 c5 e5 g5 - - - | a4 b4 c5 d5 e5 c5 e5 - | d#5 b4 d#5 - d5 bb4 d5 - | a4 b4 c5 d5 e5 c5 e5 a5 | g5 e5 c5 e5 g5 - - -',
  dr:{k:'x...x...x...x...',s:'....x.......x...',t:'xxxxxxxxxxxxxxxx'}}
};
const MUS={on:true,song:null,tr:0,step:0,next:0,timer:null,out:null,noise:null};
try{MUS.on=localStorage.getItem('capi_musica')!=='0'}catch(e){}
const NN={c:0,'c#':1,db:1,d:2,'d#':3,eb:3,e:4,f:5,'f#':6,gb:6,g:7,'g#':8,ab:8,a:9,'a#':10,bb:10,b:11};
for(const k in SONGS){const S=SONGS[k],t=S.mel.split(/\s+/).filter(x=>x&&x!=='|');S.ev={};let last=null;
 t.forEach((x,i)=>{const m=/^([a-g][#b]?)(\d)$/.exec(x);if(m){last={n:12*(+m[2]+1)+NN[m[1]],len:2};S.ev[i*2]=last}else if(x==='-'&&last)last.len+=2;else last=null});
 S.chords=S.ch.split(' ').map(c=>{const m=/^([A-G][#b]?)(m?)/.exec(c);return{r:NN[m[1].toLowerCase()],t:m[2]?3:4}});
 S.cpb=S.cpb||1;S.len=Math.max(t.length*2,Math.ceil(S.chords.length/S.cpb)*16);
 S.bass=S.baixo==='baiao'?{0:0,6:7,8:0,12:7}:S.cpb===2?{0:0,8:0}:{0:0,8:7}}
const mHz=n=>440*Math.pow(2,(n-69)/12);
function musOut(){
 if(!MUS.out){MUS.out=ac.createGain();MUS.out.gain.value=MUS.on?.5:0;MUS.out.connect(ac.destination);
  const b=ac.createBuffer(1,ac.sampleRate*.3|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MUS.noise=b}
 return MUS.out;
}
function mTone(type,f,t,dur,vol){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g).connect(MUS.out);o.start(t);o.stop(t+dur+.03)}
function mKick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(MUS.out);o.start(t);o.stop(t+.2)}
function mSnare(t){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=MUS.noise;f.type='bandpass';f.frequency.value=1800;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f).connect(g).connect(MUS.out);s.start(t);s.stop(t+.13)}
function musStep(S,st,t,dur){
 const pos=st&15,c=S.chords[Math.floor(st/(16/S.cpb))%S.chords.length],tr=MUS.tr;
 const e=S.ev[st];if(e)mTone('square',mHz(e.n+tr),t,e.len*dur*.95,.04);
 const bs=S.bass[pos];if(bs!==undefined)mTone('triangle',mHz(36+12+c.r+bs+tr),t,dur*2.6,.13);
 if(S.stab.includes(pos))for(const iv of [0,c.t,7])mTone('triangle',mHz(60+c.r+iv+tr),t,dur*1.2,.022);
 if(S.dr.k[pos]==='x')mKick(t);if(S.dr.s[pos]==='x')mSnare(t);if(S.dr.t[pos]==='x')mTone('sine',3100,t,.09,pos%4===2?.022:.012);
}
function musTick(){
 if(!ac||!MUS.song||ac.state!=='running')return;
 const S=SONGS[MUS.song],dur=60/S.bpm/4;
 if(MUS.next<ac.currentTime-.3)MUS.next=ac.currentTime+.05;
 while(MUS.next<ac.currentTime+.15){if(MUS.on)musStep(S,MUS.step,MUS.next,dur);MUS.step=(MUS.step+1)%S.len;MUS.next+=dur}
}
function musicPlay(name,tr){
 if(MUS.song===name&&MUS.tr===(tr||0))return;
 MUS.song=name;MUS.tr=tr||0;MUS.step=0;if(!ac)return;
 try{musOut();MUS.next=ac.currentTime+.1;if(!MUS.timer)MUS.timer=setInterval(musTick,40)}catch(e){}
}
function musLabel(){return MUS.on?'Música: ligada':'Música: desligada'}
function toggleMusic(){
 MUS.on=!MUS.on;try{localStorage.setItem('capi_musica',MUS.on?'1':'0')}catch(e){}
 if(MUS.out&&ac)MUS.out.gain.setTargetAtTime(MUS.on?.5:0,ac.currentTime,.05);
 const b=document.getElementById('musBtn');if(b)b.classList.toggle('off',!MUS.on);
 return musLabel();
}
function jingle(){// musiquinha de vitória
 if(!ac)return;try{musOut();const t=ac.currentTime+.05;[72,76,79,84].forEach((n,i)=>mTone('square',mHz(n),t+i*.13,.22,.06));mTone('square',mHz(88),t+.55,.6,.05)}catch(e){}
}
