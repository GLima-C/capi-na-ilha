// Guarda o jogo no aparelho para funcionar offline.
// Com internet, sempre busca a versão mais nova primeiro (assim as atualizações chegam sozinhas).
const CACHE='capi-na-ilha';
const ARQUIVOS=[
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./css/estilo.css",
 "./fontes/lilita-one.woff2",
 "./icones/icon-192.png",
 "./icones/icon-512.png",
 "./js/chefes.js",
 "./js/controles.js",
 "./js/dados.js",
 "./js/fases.js",
 "./js/jogador.js",
 "./js/jogo.js",
 "./js/mapa.js",
 "./js/modelos.js",
 "./js/musica.js",
 "./js/motor.js",
 "./js/three.min.js"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  const daRede=fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r});
  const doCache=()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'));
  const limite=new Promise(res=>setTimeout(res,4000)).then(doCache);
  e.respondWith(Promise.race([daRede.catch(doCache),limite.then(r=>r||daRede)]).then(r=>r||daRede));
});
