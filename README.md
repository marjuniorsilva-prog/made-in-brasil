# Made in Brasil — Base APK Android (WebGL2 Offline)

Projeto Android nativo (Kotlin + WebView acelerado por hardware) preparado para rodar o jogo **Made in Brasil** offline no celular em tela cheia paisagem, com suporte a WebGL2, `localStorage`, áudio sem bloqueio e vibração nativa (`AndroidBridge`).

## Como colocar o jogo no APK

1. Copie o arquivo do jogo (`Made-in-Brasil-02.html` ou o próximo `Made-in-Brasil-03.html`) para:
   ```
   app/src/main/assets/www/index.html
   ```
2. (Opcional) Para usar vibração nativa nos tiros, batidas e explosões dentro do HTML do jogo, inclua `<script src="apk-bridge.js"></script>` antes do fechamento do `</body>` e chame `window.MIBAndroid?.haptic("shot" | "hit" | "crash" | "explosion")`.

## Como gerar o `.apk`

### Opção 1 — Pelo GitHub Actions (sem precisar de PC forte)
1. Suba esta pasta para um repositório no GitHub (branch `main`).
2. Abra a aba **Actions** -> **Build Made in Brasil APK** -> **Run workflow**.
3. Ao terminar, baixe o arquivo **Made-in-Brasil-debug-apk** e instale no celular Android.

### Opção 2 — Pelo Android Studio
1. Abra a pasta `made-in-brasil-apk-base` no Android Studio.
2. Aguarde o Gradle sincronizar.
3. Clique em **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. O APK sairá em `app/build/outputs/apk/debug/app-debug.apk`.

## O que já vem configurado nesta base
- **Tela cheia imersiva (`IMMERSIVE_STICKY`)** e suporte a notch/recorte de tela.
- **Modo paisagem (`sensorLandscape`)** e tela sempre ligada (`FLAG_KEEP_SCREEN_ON`).
- **WebView acelerado por GPU** com `largeHeap="true"` para cenas 3D em Three.js.
- **`WebViewAssetLoader`** servindo `assets/www/` em origem HTTPS local (`https://appassets.androidplatform.net/`), evitando erros de `file://` com WebGL e `localStorage`.
- **Ponte nativa `window.AndroidBridge`** para vibração tátil (`vibrate`) e tratamento inteligente do botão Voltar do Android.
