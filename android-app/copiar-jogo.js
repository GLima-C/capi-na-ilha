// Copia os arquivos do jogo para a pasta www/, que vai dentro do app Android.
// Usa a mesma lista ARQUIVOS do sw.js, então arquivo novo no jogo entra no app sozinho.
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const destino = path.join(__dirname, 'www');
const sw = fs.readFileSync(path.join(raiz, 'sw.js'), 'utf8');
const lista = sw.match(/ARQUIVOS\s*=\s*(\[[\s\S]*?\])/);
if (!lista) throw new Error('Não achei a lista ARQUIVOS no sw.js');

const arquivos = JSON.parse(lista[1]).filter(a => a !== './').concat(['./sw.js']);
fs.rmSync(destino, { recursive: true, force: true });
for (const a of arquivos) {
  const de = path.join(raiz, a);
  const para = path.join(destino, a);
  fs.mkdirSync(path.dirname(para), { recursive: true });
  fs.copyFileSync(de, para);
}
console.log(arquivos.length + ' arquivos copiados para www/');
