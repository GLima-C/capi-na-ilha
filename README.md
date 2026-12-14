# Capi na Ilha

Jogo de plataforma 3D para celular. Uma capivara atravessa 6 ilhas, cada uma com 5 fases e 1 chefe do folclore brasileiro. Roda no navegador, funciona offline e não tem anúncios.

Jogar: https://glima-c.github.io/capi-na-ilha/ (depois de ativar o GitHub Pages)

## Como instalar no celular (funciona offline)

- **iPhone:** abra o link no Safari, toque em Compartilhar e depois em **Adicionar à Tela de Início**. Abra uma vez com internet. Depois disso funciona sem internet.
- **Android:** abra o link no Chrome e toque em **Instalar app** (ou Adicionar à tela inicial).
- Quando o jogo é atualizado aqui no GitHub, o app no celular baixa a versão nova sozinho na próxima vez que abrir com internet.

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `index.html` | Telas e botões (título, mapa, controle, mensagens) |
| `css/estilo.css` | Visual dos botões, do controle e dos textos |
| `js/dados.js` | **Ilhas, nomes das fases, chefes, cores, dicas, tipo de cada fase e progresso salvo** |
| `js/motor.js` | Tela 3D, câmera, luzes, céu e mar |
| `js/modelos.js` | Modelos 3D: capivara, inimigos, chefes, árvores, palmeiras, sons |
| `js/controles.js` | Direcional e botões na tela, teclado no computador |
| `js/mapa.js` | Mapa das ilhas e painel de seleção de fase |
| `js/fases.js` | Como cada fase é montada (frente, lateral, subida, arena de chefe) |
| `js/jogador.js` | Vidas, mangas, começar e terminar fase, mensagens |
| `js/chefes.js` | Comportamento de cada chefe |
| `js/jogo.js` | Física, pulo, colisões, câmera e laço principal |
| `js/three.min.js` | Biblioteca 3D (Three.js r149). Não mexer |
| `sw.js` | Faz o jogo funcionar offline |

## Mudanças comuns

- **Trocar nome de fase, ilha ou dica de chefe:** `js/dados.js`, na lista `ISL`.
- **Mudar a ordem dos tipos de fase de uma ilha:** `types` em `js/dados.js` (`front` = para frente, `side` = lateral, `climb` = subida).
- **Deixar as fases mais fáceis ou difíceis:** em `js/fases.js`, o valor `d` vai de 0 (primeira fase) a 1 (última). Ele controla tamanho dos buracos, quantidade de inimigos, plataformas que se mexem e que caem.
- **Pulo e velocidade da capivara:** `js/jogo.js`, função `updPlay` (`sp=7` é a velocidade, `P.vel.y=12` é a força do pulo).
- **Vida dos chefes:** `js/chefes.js`, função `bossInit` (`hp`).
- **Vidas no começo da fase e vida extra a cada 50 mangas:** `js/jogador.js`.

## Gerar o arquivo único

Para mandar o jogo como um arquivo só (abre no Chrome do Android ou no computador, sem internet):

```
python3 ferramentas/gerar_arquivo_unico.py
```

O resultado fica em `arquivo-unico/capi-na-ilha.html`. No iPhone, use o link instalado na tela de início, porque o iPhone não roda jogos de arquivos recebidos por mensagem.

## Testar no computador

```
python3 -m http.server 8000
```

Abra http://localhost:8000. Setas movem, Espaço pula, J gira, P pausa.
