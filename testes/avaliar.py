"""Lê a saída do testador criança (testes/rodar.py) e diz se alguma etapa ficou impossível ou difícil demais.
Uso: python3 testes/rodar.py | tee resultado.txt ; python3 testes/avaliar.py resultado.txt
Sai com erro (o PR fica vermelho) se alguma etapa não foi vencida nenhuma vez ou se o jogo deu erro.
Etapas que perderam alguma vez ou com muitas mortes aparecem como aviso, para alguém jogar e conferir.
"""
import os, re, sys

MORTES_AVISO = 2.5  # média de mortes por tentativa a partir da qual a etapa merece atenção

texto = open(sys.argv[1], encoding='utf-8').read() if len(sys.argv) > 1 else sys.stdin.read()
linhas = re.findall(r'^(\S+) n=\s*(\d+) venceu (\d+)/(\d+)\s+mortes/tentativa ([\d.]+)', texto, re.M)
erros = re.search(r'^erros: (.*)$', texto, re.M)

impossiveis, avisos = [], []
for nome, n, ok, total, mortes in linhas:
    ok, total, mortes = int(ok), int(total), float(mortes)
    if ok == 0:
        impossiveis.append(f'{nome} (etapa {n}): venceu 0 de {total}')
    elif ok < total or mortes >= MORTES_AVISO:
        avisos.append(f'{nome} (etapa {n}): venceu {ok} de {total}, {mortes:.1f} mortes por tentativa')

falhas = list(impossiveis)
if not linhas:
    falhas.append('o testador não jogou nenhuma etapa (veja o log)')
if not erros:
    falhas.append('o testador parou antes do fim (veja o log)')
elif erros.group(1).strip() != '[]':
    falhas.append(f'o jogo deu erro: {erros.group(1)[:300]}')

venceu = sum(int(l[2]) for l in linhas)
total = sum(int(l[3]) for l in linhas)
res = [f'## Testador criança: {venceu} de {total} partidas vencidas em {len(linhas)} etapas', '']
res += ['**Problemas (precisam de conserto):**'] + [f'- {f}' for f in falhas] + [''] if falhas else ['Nenhuma etapa impossível e nenhum erro no jogo.', '']
if avisos:
    res += ['**Para conferir jogando:**'] + [f'- {a}' for a in avisos] + ['']
resumo = '\n'.join(res)
print(resumo)
if os.environ.get('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as f:
        f.write(resumo + '\n')
sys.exit(1 if falhas else 0)
