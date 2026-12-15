"""Confere as regras do jogo que um robô consegue checar sozinho:
1) todo arquivo que o jogo usa está na lista ARQUIVOS do sw.js (senão o modo offline quebra);
2) todo arquivo da lista existe;
3) nenhum endereço externo (http/https) no jogo: sem anúncios, sem servidores, funciona offline.
Uso (na pasta do projeto): python3 testes/conferir_offline.py
"""
import glob, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RAIZ)
problemas = []

sw = open('sw.js', encoding='utf-8').read()
lista = re.search(r'ARQUIVOS\s*=\s*\[(.*?)\]', sw, re.S)
arquivos = {a.removeprefix('./') for a in re.findall(r'"([^"]+)"', lista.group(1))} if lista else set()
if not arquivos:
    problemas.append('não achei a lista ARQUIVOS no sw.js')

for a in sorted(arquivos):
    if a and not os.path.isfile(a):
        problemas.append(f'sw.js lista "{a}", mas o arquivo não existe')

usados = set()
html = open('index.html', encoding='utf-8').read()
for r in re.findall(r'(?:src|href)="([^"#?]+)"', html):
    if not re.match(r'[a-z]+:', r):
        usados.add(os.path.normpath(r))
for css in glob.glob('css/*.css'):
    usados.add(css)
    for r in re.findall(r'url\(\s*[\'"]?([^\'")]+)', open(css, encoding='utf-8').read()):
        if not re.match(r'[a-z]+:', r):
            usados.add(os.path.normpath(os.path.join('css', r)))
for icone in json.load(open('manifest.webmanifest', encoding='utf-8')).get('icons', []):
    usados.add(os.path.normpath(icone['src']))

for u in sorted(usados):
    if u not in arquivos:
        problemas.append(f'"{u}" é usado pelo jogo, mas falta na lista ARQUIVOS do sw.js')

# Endereços externos: só o código do próprio jogo (a three.min.js é a biblioteca 3D e fica de fora).
proprios = glob.glob('*.html') + glob.glob('css/*.css') + ['sw.js', 'manifest.webmanifest']
proprios += [j for j in glob.glob('js/*.js') if not j.endswith('three.min.js')]
for arq in sorted(proprios):
    for n, linha in enumerate(open(arq, encoding='utf-8'), 1):
        for url in re.findall(r'https?://[^\s"\'<>)]+', linha):
            problemas.append(f'{arq}:{n} tem endereço externo {url}')

if problemas:
    print('Problemas encontrados:')
    for p in problemas:
        print(' -', p)
    sys.exit(1)
print(f'Tudo certo: {len(arquivos)} arquivos no modo offline e nenhum endereço externo.')
