# CXZ-IT Solutions

Next.js-Website für [cxz-it.de](https://cxz-it.de).

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

Der lokale Entwicklungsserver läuft standardmäßig auf Port 3000. Für den Formularversand muss `RESEND_API_KEY` serverseitig verfügbar sein. Schlüssel gehören in die Hosting-Konfiguration oder in eine lokal ignorierte `.env.local`.

Inter und die Bilddateien werden lokal ausgeliefert. Die Inter-Lizenz liegt unter `src/app/fonts/OFL-Inter.txt`.
