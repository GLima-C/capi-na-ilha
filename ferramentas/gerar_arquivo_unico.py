"""Gera um único arquivo .html com o jogo inteiro (fonte e 3D embutidos).
Serve para mandar por WhatsApp/Telegram e abrir no Chrome do Android ou no computador, sem internet.
Uso: python3 ferramentas/gerar_arquivo_unico.py   ->  cria arquivo-unico/capi-na-ilha.html
"""
import base64, os, re
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ler = lambda p: open(os.path.join(raiz, p), encoding='utf-8').read()
html = ler('index.html')
fonte = base64.b64encode(open(os.path.join(raiz, 'fontes/lilita-one.woff2'), 'rb').read()).decode()
css = ler('css/estilo.css').replace('url(../fontes/lilita-one.woff2)', 'url(data:font/woff2;base64,' + fonte + ')')
html = html.replace('<link rel="stylesheet" href="css/estilo.css">', '<style>\n' + css + '</style>')
html = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n?', '', html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', lambda m: '<script>' + ler(m.group(1)).replace('</script', '<\\/script') + '</script>', html)
os.makedirs(os.path.join(raiz, 'arquivo-unico'), exist_ok=True)
saida = os.path.join(raiz, 'arquivo-unico', 'capi-na-ilha.html')
open(saida, 'w', encoding='utf-8').write(html)
print('Gerado:', saida, f'({len(html)//1024} KB)')
