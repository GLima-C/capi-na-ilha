# Instruções para o Claude neste repositório

Jogo de plataforma 3D para celular (Capi na Ilha), em HTML/CSS/JS puro com Three.js r149. Sem etapa de build: o GitHub Pages serve a pasta raiz da branch `main`.

- Fale com o Gabriel em português, de forma simples.
- Público: crianças de até 10 anos (a primeira testadora tem 7). Tem que agradar meninos e meninas. Nada de violência pesada, sustos fortes ou textos difíceis.
- Nunca adicione anúncios, compras dentro do jogo, links externos, coleta de dados ou pedidos de avaliação. Esse é o diferencial do jogo.
- Ao mudar fases, física ou chefes, rode `python3 testes/rodar.py` (testador criança) e confira que nenhuma etapa ficou impossível ou difícil demais.
- Faça mudanças pontuais no arquivo certo (veja a tabela no README.md). Não reescreva arquivos inteiros sem necessidade.
- Os scripts em `js/` são carregados em ordem pelo `index.html` e compartilham variáveis globais. A ordem importa: dados, motor, modelos, controles, mapa, fases, jogador, chefes, jogo.
- Se criar, renomear ou remover um arquivo, atualize também o `index.html` e a lista `ARQUIVOS` do `sw.js`, senão o modo offline quebra.
- O jogo precisa rodar bem num iPhone 8: poucos objetos, sem sombras em tempo real e com pixel ratio de no máximo 1.5.
- Não coloque anúncios nem chamadas para servidores externos. O jogo tem que funcionar offline.
- Para testar, rode `python3 -m http.server 8000` e abra no navegador (Playwright com `--use-gl=swiftshader` funciona). `window.__capi` expõe o estado para testes, por exemplo `__capi.save.u=__capi.NODES; __capi.startNode(n)` libera e abre a etapa `n` (0 a 86). A lista `ETAPAS` em `js/dados.js` diz a ilha de cada etapa e se é chefe (`ETAPAS[n].boss`). As ilhas antigas têm 6 etapas; as novas (com `v2`) têm 11.
- Depois de mudar o jogo, rode `python3 ferramentas/gerar_arquivo_unico.py` só se o Gabriel pedir o arquivo único. A pasta `arquivo-unico/` não vai para o repositório.
- Commits em português, curtos, dizendo o que mudou no jogo.
