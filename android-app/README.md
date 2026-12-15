# App Android (Google Play)

Esta pasta transforma o jogo em app Android com o [Capacitor](https://capacitorjs.com). O jogo vai inteiro dentro do app: funciona sem internet e o app não pede nenhuma permissão.

- Nome do pacote: `br.capinailha.jogo` (não dá para trocar depois de publicar).
- Feito para o Android 17 (API 37), acima do mínimo exigido pela Play Store (API 36). Roda do Android 8 em diante.
- Sempre deitado (paisagem) e em tela cheia.
- Os arquivos do jogo são copiados da raiz pelo `copiar-jogo.js`, usando a lista `ARQUIVOS` do `sw.js`. Arquivo novo no jogo entra no app sozinho, desde que esteja nessa lista.

## Gerar o app sem instalar nada (pelo GitHub)

1. No GitHub, abra a aba **Actions**, escolha **App Android** e clique em **Run workflow**.
2. Quando terminar (uns 5 minutos), baixe o pacote em **Artifacts**. Dentro tem:
   - `app-debug.apk`: para instalar direto num celular Android e testar.
   - `app-release.aab`: o arquivo que vai para a Play Store.

Também roda sozinho a cada mudança nesta pasta na branch `main`.

## Assinar o app para a Play Store (uma vez só)

A Play Store só aceita o `.aab` assinado com uma chave de envio. Para criar a chave (precisa do Java instalado):

```
keytool -genkeypair -v -keystore capi.jks -alias capi -keyalg RSA -keysize 2048 -validity 10000
```

Guarde o `capi.jks` e as senhas num lugar seguro e **nunca coloque no repositório**. Depois, em **Settings > Secrets and variables > Actions** do GitHub, crie estes secrets:

| Secret | Valor |
|---|---|
| `CAPI_KEYSTORE_BASE64` | o arquivo `capi.jks` em base64 (`base64 -w0 capi.jks` no Linux, ou `certutil -encode` no Windows) |
| `CAPI_KEYSTORE_SENHA` | a senha do arquivo |
| `CAPI_CHAVE` | `capi` |
| `CAPI_CHAVE_SENHA` | a senha da chave |

Com os secrets criados, o `app-release.aab` já sai assinado quando o app é gerado pela branch `main` ou pelo botão Run workflow. Em pull requests ele sai sem assinatura, de propósito, para a chave nunca ser usada fora da `main`.

## Nova versão na loja

Antes de gerar, aumente `versionCode` (1, 2, 3...) e `versionName` em `android/app/build.gradle`. A Play Store recusa um `versionCode` repetido.

## Gerar no próprio computador (opcional)

Precisa do Node 24 e do Android Studio.

```
cd android-app
npm ci
npm run sync      # copia o jogo para dentro do app
npm run abrir     # abre no Android Studio para rodar no celular ou emulador
```

## Política de privacidade

A Play Store pede um link. Use `https://glima-c.github.io/capi-na-ilha/privacidade.html` (arquivo `privacidade.html` na raiz).
