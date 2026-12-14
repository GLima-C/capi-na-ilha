# Instruções para o Claude neste repositório

Jogo de plataforma 3D para celular (Capi na Ilha), em HTML/CSS/JS puro com Three.js r149. Sem etapa de build: o GitHub Pages serve a pasta raiz da branch `main`.

- Fale com o Gabriel em português, de forma simples.
- Faça mudanças pontuais no arquivo certo (veja a tabela no README.md). Não reescreva arquivos inteiros sem necessidade.
- Os scripts em `js/` são carregados em ordem pelo `index.html` e compartilham variáveis globais. A ordem importa: dados, motor, modelos, controles, mapa, fases, jogador, chefes, jogo.
- Se criar, renomear ou remover um arquivo, atualize também o `index.html` e a lista `ARQUIVOS` do `sw.js`, senão o modo offline quebra.
- O jogo precisa rodar bem num iPhone 8: poucos objetos, sem sombras em tempo real e com pixel ratio de no máximo 1.5.
- Não coloque anúncios nem chamadas para servidores externos. O jogo tem que funcionar offline.
- Para testar, rode `python3 -m http.server 8000` e abra no navegador (Playwright com `--use-gl=swiftshader` funciona). `window.__capi` expõe o estado para testes, por exemplo `__capi.save.u=36; __capi.startNode(n)` libera e abre a etapa `n` (0 a 35; múltiplos de 6 menos 1 são chefes).
- Depois de mudar o jogo, rode `python3 ferramentas/gerar_arquivo_unico.py` só se o Gabriel pedir o arquivo único. A pasta `arquivo-unico/` não vai para o repositório.
- Commits em português, curtos, dizendo o que mudou no jogo.
