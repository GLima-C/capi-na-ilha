# Capi na Ilha

Jogo de plataforma 3D para celular. Uma capivara atravessa 12 ilhas, cada uma com 1 chefe do folclore brasileiro (Saci, Curupira, Iara, Boitatá, Mula sem Cabeça, Cuca, Boto-cor-de-rosa, Boi-Bumbá, Mapinguari, Caipora, Mãe-do-Ouro e Lobisomem). As 9 primeiras ilhas têm 5 fases cada. As 3 ilhas mais novas (Sertão, Grutas e Vila da Lua Cheia) têm 10 fases cada, aparecem depois do Mapinguari e são mais difíceis (dificuldade média, inspirada nas fases finais do Crash). Roda no navegador, funciona offline e não tem anúncios.

## Visão do jogo

- Para crianças de até 10 anos, meninos e meninas (dá para jogar com o Capi ou com a Bia).
- Desafiador no ponto certo: nem frustrante, nem fácil demais. As primeiras ilhas quase não tiram vida; as últimas pedem mais atenção.
- Sem anúncios, sem compras dentro do jogo, sem pedir para instalar nada e sem coletar dados. A ideia é um jogo pago e barato, feito para pais confiarem.
- 100% brasileiro: folclore (cada ilha começa com uma historinha do personagem), e uma capivara como heroína.
- Frases de incentivo no meio e perto do fim de cada fase, e de 1 a 3 estrelas por etapa (261 no total).
- Com a Bia, o mapa e as fases ganham flores, borboletas e cores rosa e lilás.
- A música é clássica de domínio público, tocada em 8 bits pelo próprio jogo: sem risco de direitos autorais.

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
| `js/dados.js` | **Ilhas, nomes das fases, chefes, cores, dicas, historinhas do folclore, frases de incentivo, tipo de cada fase e progresso salvo** |
| `js/motor.js` | Tela 3D, câmera, luzes, céu e mar |
| `js/modelos.js` | Modelos 3D: Capi e Bia, inimigos, chefes, árvores, palmeiras, efeitos sonoros |
| `js/musica.js` | Trilha em 8 bits de música clássica de domínio público: Ode à Alegria (Beethoven) no mapa, Pequena Serenata Noturna (Mozart) nas ilhas de dia, Cânone em Ré (Pachelbel) nas de noite e Na Gruta do Rei da Montanha (Grieg) nos chefes |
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
- **Mudar a ordem dos tipos de fase de uma ilha:** `types` em `js/dados.js` (`front` = para frente, `side` = lateral, `climb` = subida, `chase` = fuga da pedra ou do barril, correndo na direção da câmera). Fases no escuro (só a lanterna da capivara ilumina) ficam na lista `escuro` da ilha.
- **Deixar as fases mais fáceis ou difíceis:** em `js/fases.js`, o valor `d` vai de 0 (primeira fase) a 1 (fim da ilha 6); nas ilhas 7 a 9 vai de 0,5 a 0,9; nas ilhas 10 a 12 cada ilha tem o seu `dif` (de 0,52 a 0,8). Se uma fase nova sair injusta, troque o sorteio dela no `sem` da ilha em `js/dados.js`. Ele controla tamanho dos buracos, quantidade de inimigos, plataformas que se mexem e que caem.
- **Pulo e velocidade da capivara:** `js/jogo.js`, função `updPlay` (`sp=7` é a velocidade, `P.vel.y=12` é a força do pulo).
- **Coisas novas das ilhas 10 a 12 (marcadas com `v2` em `js/dados.js`):** caixa de TNT (pisou ou girou, conta 3, 2, 1 e explode), plataformas que piscam (aparecem e somem), fugas e fases no escuro. Tudo é montado em `js/fases.js` e o comportamento fica em `js/jogo.js`.
- **Vida dos chefes:** `js/chefes.js`, função `bossInit` (`hp`).
- **Vidas no começo da fase (5) e vida extra a cada 50 mangas:** `js/jogador.js`.
- **Músicas:** `js/musica.js`. Cada música tem melodia, acordes e bateria escritos em texto simples (explicado no topo do arquivo).

## Testador criança

Antes de mudar dificuldade, fases ou chefes, rode o robô que joga com reflexo de criança de 9 anos (decide a cada 100 a 180 ms, pula num ponto impreciso, usa só as 8 direções do direcional):

```
pip install playwright && playwright install chromium
python3 testes/rodar.py
```

Meta: em cada etapa o robô vence a maioria das tentativas. Nas ilhas 1 e 2 deve perder pouca ou nenhuma vida; nas últimas, até 2 ou 3 vidas por tentativa está bom.

O GitHub roda esse testador sozinho em todo pull request (aba Actions, "Testes do jogo"). O PR fica vermelho se alguma etapa ficar impossível, se o jogo der erro, se faltar arquivo na lista do `sw.js` ou se aparecer endereço externo no jogo. Para conferir só o modo offline: `python3 testes/conferir_offline.py`.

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
