# Electron Desktop Guide (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Fonte della verità:** `electron/` spazio di lavoro

OmniRoute fornisce un'app desktop multipiattaforma (Windows / macOS / Linux) integrata**Electron 45** +** costruttore di elettroni 26.18** . L'app desktop genera il server autonomo Next.js come processo figlio, punta `BrowserWindow` su di esso e aggiunge una barra delle applicazioni, un aggiornamento automatico, un bridge IPC e un bootstrap segreto a configurazione zero.

## Architettura

```
┌──────────────────────────────────────────────┐
│ Electron main process (electron/main.js)     │
│ ├─ Single-instance lock                       │
│ ├─ Child process: Next.js standalone server  │
│ │   (spawned with Electron's Node runtime)   │
│ ├─ BrowserWindow → http://localhost:PORT     │
│ ├─ System tray + context menu                │
│ ├─ Auto-update via electron-updater          │
│ ├─ Content Security Policy (session headers) │
│ └─ Secret bootstrap (JWT / API_KEY_SECRET)   │
└──────────────────────────────────────────────┘
            ↕ IPC bridge (electron/preload.js)
┌──────────────────────────────────────────────┐
│ Renderer (Next.js dashboard)                  │
│   window.electronAPI.* (contextIsolation)     │
└──────────────────────────────────────────────┘
```

## Versioni

Confermato da `electron/package.json`:

| Pacchetto          | Versione                                                                  |
| ------------------ | ------------------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                                 |
| `electron-builder` | `^26.18.0`                                                                |
| `electron-updater` | `^6.8.11`                                                                 |
| `better-sqlite3`   | root `^13.0.3` (precompilazione Node-API — senza ricostruzione Electron ) |
| Versione dell'app  | `3.8.56`                                                                  |
| ID dell'app        | `online.omniroute.desktop`                                                |
| Nome del prodotto  | `OmniRoute`                                                               |

## Script (radice `package.json`)

| Copione                           | Scopo                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `npm run electron:dev`            | Avvia `npm run dev` + attende `localhost:20128` + avvia Electron              |
| `npm run electron:build`          | Compila Next.js quindi esegue `electron-builder` per lo OS corrente           |
| `npm run electron:build:win`      | Costruisce il programma di installazione Windows NSIS + portatile (x64)       |
| `npm run electron:build:mac`      | Costruisce macOS DMG (Intel + Apple Silicon)                                  |
| `npm run electron:build:linux`    | Costruisce Linux AppImage + DEB (x64 + arm64)                                 |
| `npm run electron:smoke:packaged` | Avvia il pacchetto binario ed esamina `/login` per HTTP 200, quindi si spegne |

L'area di lavoro `electron/` espone anche:

- `npm run prepare:bundle` — esegue `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — build macOS ad arco singolo
- `npm run pack` — build solo directory per test locali (nessun programma di installazione)

## Pacchetti runtime opzionali

Le build desktop possono pubblicare archivi runtime opzionali insieme ai relativi programmi di installazione. Il payload del server installato contiene `optional-packs.index.json` (sotto `resources/app` su Windows e Linux). Per la voce `browser-runtime`, leggi `packs[].tarball` e scarica** quel nome file esatto dalla stessa versione** . I nomi degli archivi includono un digest SHA-256 ; build diverse possono richiedere archivi diversi. Mantieni invariato il nome del file scaricato.

Copia l'indice dell'app installata e l'archivio selezionato in una directory, quindi utilizza CLI della stessa versione:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` mostra lo stato di installazione e verifica, non il nome del file di archivio. L'indice in bundle seleziona l'archivio. L'installazione verifica il checksum dell'archivio prima dell'estrazione e il checksum del pacchetto prima di sostituire un pacchetto installato. Legge i file locali; non scarica gli archivi mancanti. Riavviare l'applicazione dopo l'installazione. Se la versione non ha risorse corrispondenti, il pacchetto opzionale non è disponibile tramite le risorse di quella versione.

## Disposizione della rubrica

```
electron/
├── package.json              # Electron deps + electron-builder config
├── main.js                   # Main process (24 KB — see annotations below)
├── preload.js                # contextBridge IPC bridge
├── types.d.ts                # AppInfo / ServerStatus / ElectronAPI types
├── README.md                 # In-workspace notes
├── assets/                   # icon.png, icon.ico, icon.icns, tray-icon.png
└── dist-electron/            # electron-builder output (gitignored)

scripts/
├── build/
│   └── prepare-electron-standalone.mjs   # Stages .next/electron-standalone bundle
└── dev/
    └── smoke-electron-packaged.mjs       # Post-build smoke test
```

Sia `main.js` che `preload.js` lo sono** file CommonJS `.js`** , non TypeScript. Le digitazioni lato renderer risiedono in `electron/types.d.ts`.

## Ponte IPC (`preload.js`)

Il precaricamento espone uno API inserito nella whitelist su `window.electronAPI` utilizzando `contextBridge` con `contextIsolation: true` e `nodeIntegration: false`.

```javascript
const VALID_CHANNELS = {
  invoke: [
    "get-app-info",
    "open-external",
    "get-data-dir",
    "restart-server",
    "check-for-updates",
    "download-update",
    "install-update",
    "get-app-version",
  ],
  send: ["window-minimize", "window-maximize", "window-close"],
  receive: ["server-status", "port-changed", "update-status"],
};
```

Metodi esposti:

| Chiamata del renderer                                             | Tipo                                 |
| ----------------------------------------------------------------- | ------------------------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | invocare                             |
| `openExternal(url)`                                               | invocare                             |
| `getDataDir()`                                                    | invocare                             |
| `restartServer()`                                                 | invocare                             |
| `getAppVersion()`                                                 | invocare                             |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | invocare                             |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | Inviare                              |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | ricevere (restituisce lo smaltitore) |

Gli aiutanti che ricevono restituiscono a** funzione di smaltimento** invece di fare affidamento su `removeAllListeners` — ciò impedisce l'accumulo di ascoltatori quando i componenti React vengono rimontati.

## Ciclo di vita del server

`main.js` genera il bundle Next.js autonomo direttamente con il runtime del nodo Electron per evitare la mancata corrispondenza ABI del modulo nativo con il nodo di sistema:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Punti salienti:

- `waitForServer()` interroga URL fino a 30 s prima di mostrare la finestra (nessuna schermata vuota all'avvio a freddo).
- `stdio: "pipe"` cattura stdout/stderr; le frasi pronte (`Ready` / `listening`) emettono `server-status: running` su IPC.
- `before-quit` attende fino a 5 s per il grazioso SIGTERM ( checkpoint WAL ) quindi invia SIGKILL.
- Il commutatore di porta nel vassoio (`20128`, `3000`, `8080`) arresta e riavvia il server, quindi ricarica BrowserWindow.

### Prossimo porto franco (opt-in)

Per impostazione predefinita, il server incorporato richiede la porta `20128` e si ferma lì. Con `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (un flag di funzionalità che richiede il riavvio, disattivato per impostazione predefinita), uno `20128` occupato fa sì che l'app provi `20129` a `20133`, uno alla volta, e utilizzi il primo che può associare.

- **Dove si legge la bandiera.** Il processo principale Electron è CommonJS e avvia il server prima che esista qualsiasi database o dashboard, quindi legge il flag dal suo ambiente: l'ambiente del processo, `<DATA_DIR>/.env` o `<DATA_DIR>/server.env`. Una sostituzione del flag nel dashboard non viene letta dal processo principale; imposta la variabile di ambiente e riavvia l'app. L'app in pacchetto non ha dipendenze da zod, quindi il valore del flag e gli eventi IPC vengono convalidati manualmente in `electron/lib/localServerStartup.js` (tipo rigoroso, intervallo di porte, codice limitato, token corrispondente).
- **Conta solo un legame confermato.** Il wrapper del server (`server-ws.mjs`) segnala `listening` o l'errore di ascolto alla shell su un canale IPC privato, contrassegnato con un token per tentativo che la shell passa attraverso l'ambiente (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). La shell si sposta alla porta successiva solo dopo uno `EADDRINUSE` riportato dal figlio attivo e l'uscita di quel figlio. Un altro programma che risponde `200` su `20128` non autorizza mai nulla: la finestra URL, vassoio, `port-changed`, `server-status`, `get-app-info` e `PORT`/`OMNIROUTE_PORT` del server seguono tutti la porta confermata dal figlio attivo (e ha superato il controllo di integrità).
- **Ambito.** Modalità grafica locale solo con la porta predefinita. Uno `PORT` o `OMNIROUTE_PORT` esplicito, uno `API_PORT`/`DASHBOARD_PORT` diviso, un server remoto, la modalità dev e la modalità headless mantengono l'avvio a porta singola. Si riavvia e il commutatore della porta del vassoio continua a utilizzare la porta confermata e non esegue mai più la ricerca. Non esiste un fallback su porta casuale.
- **Quando ogni porto è occupato** (o il collegamento fallisce per un altro motivo come `EACCES`) l'app mostra una finestra di errore e si chiude invece di aprire una finestra.
- **Pacchetti legacy.** Un bundle il cui `server-ws.mjs` non riporta il suo collegamento (build più vecchie o `server.js` nudo) non può confermare una porta, quindi la ricerca rimane disattivata e l'avvio è quello legacy.

## Bootstrap segreto a configurazione zero

Al primo avvio, il processo principale genera automaticamente e mantiene i segreti mancanti:

| Segreto                  | Fonte                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                     |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (rifiuta se esistono già credenziali crittografate) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                     |

Persistito fino a `<DATA_DIR>/server.env`. `DATA_DIR` si risolve in:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` o `~/.omniroute`
- macOS: `~/.omniroute`

## Ricerca di file di ambiente

Prima di generare il server, il processo principale (`readEnvFile()` in `electron/lib/envFileRules.js`) seleziona** uno** `.env` file: il primo di questi che esiste.

1. `$DATA_DIR/.env`, quando `DATA_DIR` è impostato nell'ambiente con cui è stata avviata l'app.
2. `<resolved DATA_DIR>/.env`, utilizzando le stesse impostazioni predefinite di cui sopra: `%APPDATA%\omniroute\.env` su Windows, `$XDG_CONFIG_HOME/omniroute/.env` o `~/.omniroute/.env` su Linux e macOS.
3. `.env` nella directory di lavoro del processo, la cartella da cui è stata aperta l'app.

I primi due possono impostare ogni variabile. Il terzo segue la stessa regola della riga di comando: può impostare solo `REQUIRE_API_KEY` (per accenderlo), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` e `FORCE_COLOR`. Quando ha altre righe, un messaggio le nomina e mostra il file in cui spostarle. Nella modalità headless i nomi vanno solo nel registro. Se una delle righe è `DATA_DIR`, scrivi il percorso completo di quella cartella nel nuovo file.

Il processo principale legge solo il file selezionato; i candidati successivi non vengono uniti. L'ambiente server viene quindi creato con questa precedenza (prima il più alto):

1. L'ambiente del processo Electron (variabili ereditate da qualunque cosa abbia avviato l'app).
2. Il file `.env` selezionato.
3. `<DATA_DIR>/server.env` (i segreti del bootstrap sopra).

Un valore vuoto non ne sostituisce mai uno di livello inferiore, quindi `JWT_SECRET=` in una copia di `.env.example` lascia in uso il segreto salvato.

L'ambiente del processo viene acquisito all'avvio dell'app, quindi una variabile di sistema o di ambiente utente impostata mentre l'app è in esecuzione (anche mentre si trova nella barra delle applicazioni dopo la chiusura della finestra) non raggiunge il server finché l'app non viene completamente chiusa e riavviata. Per le manopole di runtime come `CONTEXT_LENGTH_<PROVIDER>` (vedi [Variabili d'ambiente: lunghezza del contesto per provider](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), preferisci il file `.env`, quindi esci completamente (vassoio,** Esentato** ) e rilanciare.

## Finestra e vassoio

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, semaforo a `{ x: 16, y: 16 }`.
- Windows/Linux: barra del titolo nativa.
- Il pulsante Chiudi viene ridotto a icona nel vassoio; il menu del vassoio ha** Apri OmniRoute** ,** Apri Dashboard** (browser esterno),** Porta del server** sottomenu,** Controlla gli aggiornamenti** ,** Esentato** .

### Correre senza finestra

Avvia l'app con `--headless` per eseguire il suo server senza finestre e senza icone nella barra delle applicazioni. Non ti apre un browser: apri la dashboard su `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` spegne anche il dashboard (vedi [Modalità Headless](./HEADLESS.md) ).

- **Scrivi esattamente `true`.** Il server e CLI accettano anche `1`, `yes` e `on`. Nell'app, questi valori aprono la finestra su `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Impostalo nell'ambiente da cui viene avviata l'app.** Un file `.env` raggiunge il server ma non la finestra, quindi appare lo stesso errore, anche con `true`.
- **Per verificare che funzioni,** apri `http://127.0.0.1:20128/api/monitoring/health`. Riavviare l'app non mostra nulla.
- **Per fermarlo,** utilizzare il terminale che ha avviato l'app. Senza vassoio non c'è** Esentato** menu e l'app stamperà `Press Ctrl+C to terminate the process.` lì quando il suo server sarà pronto.

## Politica sulla sicurezza dei contenuti

Impostato tramite `session.defaultSession.webRequest.onHeadersReceived`. Direttive notevoli:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- La modalità Dev aggiunge `'unsafe-eval'` solo a `script-src`

## Aggiornamento automatico

Utilizza `electron-updater` con il provider GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Eventi inoltrati al renderer tramite `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (con `percent`), `downloaded`, `error`
- `installUpdate()` uccide il server quindi chiama `autoUpdater.quitAndInstall()`
- Saltato in modalità sviluppatore (`!app.isPackaged`)

## Costruisci pipeline

1. `npm run build` → Next.js autonomo in `.next/standalone`.
2. `prepare-electron-standalone.mjs` → riorganizza in `.next/electron-standalone` e riscrive i percorsi assoluti all'interno `server.js` + `required-server-files.json` in modo che il bundle sia riposizionabile.
3. `electron-builder` pacchetti `main.js`, `preload.js`, `node_modules` e `extraResources: { ../.next/electron-standalone → app }`.

### Installa con gli script del ciclo di vita disabilitati

Esegui `npm ci --ignore-scripts` in `electron/`. Il file di lock del desktop non ha hook di installazione approvati. Il flusso di lavoro di rilascio utilizza la stessa installazione root senza script per la versione standalone condivisa e per il fallback per runner, quindi idrata le opzioni della piattaforma prima del confezionamento.

`prepare:bundle` richiede il pacchetto `better-sqlite3` organizzato e la precompilazione Node-API per l'host. Per il cross-packaging, imposta `ELECTRON_TARGET_PLATFORM` e `ELECTRON_TARGET_ARCHS` in modo che corrispondano alle destinazioni del programma di installazione. La versione Linux utilizza `linux` e `x64,arm64` per controllare entrambe le prebuild di glibc.

### Costruisci obiettivi

| OS      | Obiettivi                                         |
| ------- | ------------------------------------------------- |
| Windows | programma di installazione NSIS + portatile (x64) |
| macOS   | DMG (Intel + arm64, trascina su applicazioni)     |
| Linux   | AppImage + DEB (x64 + arm64)                      |

Impostazioni NSIS : `oneClick: false`, consente all'utente di scegliere la directory di installazione, crea scorciatoie sul desktop e sul menu Start.

### Edizione Microsoft Store

Costruisci x64 MSIX su Windows. Dopo aver prenotato l'app nel Centro per i partner, copiare il nome dell'identità del pacchetto, il nome distinto dell'editore e il nome visualizzato dell'editore dai dettagli dell'identità dell'app. Con le dipendenze root e Electron installate, esegui questi comandi dal repository root in PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

La build dello Store mette in scena il bundle autonomo e scrive `.msix` in `.build/electron-store/`. Lo Store firma il pacchetto inviato quando non è stato fornito alcun certificato di firma. Rigenera le immagini dei riquadri dopo aver modificato l'icona dell'app con `node scripts/build/generate-appx-tiles.mjs`.

I pacchetti del negozio abilitano automaticamente questa edizione. Per esercitare le restrizioni dello Store in una normale build desktop, imposta `OMNIROUTE_STORE_EDITION=1` o `true` nell'ambiente del processo principale Electron prima del lancio. Il processo principale imposta l'edizione per il proprio server incorporato. Utilizzare `.env` o `server.env` per questo flag solo quando si esegue il server da solo.

L'edizione Store disabilita l'avvio automatico del desktop, i controlli MITM e di intercettazione del traffico, il tunnel gestito da cloudflared (download e avvio binario) e il programma di installazione Tailscale. ngrok e un client Tailscale già installato rimangono disponibili. Blocca tutte le richieste ai gestori di servizi incorporati in `/api/services`, salta l'avvio automatico dei servizi incorporati e contrassegna i modelli archiviati come non disponibili. Blocca anche le mutazioni in `/api/local` (lanciatori di servizi locali), `/api/vnc-session` e `/api/system/version`.

L'edizione Store blocca le installazioni del marketplace dei plug-in tramite `POST /api/plugins/marketplace/install` e blocca la ricerca degli aggiornamenti CLIProxyAPI su `/api/version-manager/check-update` per ogni metodo HTTP gestito dalla politica di gestione, incluso `GET`. I plugin installati e i plugin dalle cartelle locali rimangono disponibili. Le letture dello stato locale per cloudflared e AgentBridge rimangono disponibili. Le competenze integrate `eval_code` e `execute_command` rifiutano le richieste prima di avviare un contenitore sandbox.

Laddove un controllo è disabilitato, la dashboard mostra "Non disponibile nell'edizione Microsoft Store". invece di lasciare che l'azione fallisca. L'avviso viene visualizzato sulla scheda Antigravity MITM, sulle azioni Cloudflare tunnel e Tailscale install, su Agent Bridge, Traffic Inspector e sulle pagine dei servizi incorporati e sulla sandbox delle competenze.

Lo Microsoft Store fornisce aggiornamenti delle app. Il dashboard salta le ricerche sulle versioni e nasconde il banner di aggiornamento e il collegamento per il download. [Microsoft Politiche del negozio](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

La dashboard nasconde anche le carte partner nella home page (Kimi, Cheaper Inference e OmniCopilot) e il preset Kimi Coding nella pagina Combos.

Nell'edizione Store, le ricerche automatiche della versione per Claude Code, GitHub Copilot CLI e Codex CLI richiedono una connessione attiva per il provider corrispondente. Le statistiche del fornitore OpenRouter si aggiornano su richiesta e il riscaldamento del catalogo dei modelli di avvio salta l'aggiornamento live AI Horde. Il dashboard e i selettori della lingua della documentazione utilizzano flag in pacchetto e il rilevamento del prefisso globale npm disabilita il notificatore di aggiornamento di npm.

#### Costruire il file .msix

Una volta che il flusso di lavoro si trova sul ramo predefinito del repository, apri** Azioni → Costruisci Microsoft Memorizza MSIX → Esegui il flusso di lavoro** . Copia i valori dalla tua app** Gestione del prodotto → Identità del prodotto** pagina nel Centro partner.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Al termine dell'esecuzione, scaricare `omniroute-store-msix` da** Artefatti** . Contiene x64 `.msix` senza segno e viene conservato per tre giorni.

## Costruzione confezionata per test del fumo

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Rileva automaticamente il pacchetto binario in `electron/dist-electron/` per la piattaforma corrente.
- Si avvia con directory `HOME`/`APPDATA`/`XDG_*` isolate in modo da non toccare i dati degli sviluppatori.
- Sondaggi `http://127.0.0.1:20128/login` per HTTP 200 entro 45 s.
- Controlla stderr/stdout per schemi fatali (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, ecc.).
- Attende 2 secondi di runtime stabile dopo essere pronto, quindi emette SIGTERM e attende che la porta si liberi.
- In CI, passa automaticamente `--no-sandbox --disable-gpu` (e `--disable-dev-shm-usage` su Linux).

Env esegue l'override: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Firma del codice

`electron/package.json` lo fa** non** trasferire direttamente le credenziali per la firma. Passali tramite env vars a `electron-builder`:

### macOS

```bash
export APPLE_ID=<email>
export APPLE_APP_SPECIFIC_PASSWORD=<password>
export APPLE_TEAM_ID=<id>
export CSC_LINK=path/to/cert.p12
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:mac
```

### Windows

```bash
export CSC_LINK=path/to/cert.pfx
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:win
```

### Linux

La firma AppImage è facoltativa — imposta `LINUX_GPG_KEY` se si firma.

## Distribuzione

Gli artefatti atterrano in `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Le versioni vengono pubblicate su GitHub Releases (`cheaper-inference/OmniRoute`), che è anche il luogo in cui `electron-updater` verifica la presenza di nuove versioni.

## Risoluzione dei problemi

| Sintomo                                                        | Aggiustare                                                                                                                                               |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` dopo Electron forte urto | better-sqlite3 v13 fornisce prebuild Node-API — riesegui `npm install` alla radice e `prepare:bundle` (verifica la prebuild per la piattaforma corrente) |
| `ERR_DLOPEN_FAILED` per il modulo nativo                       | Rieseguire `prepare:bundle` — fallisce rapidamente quando manca la precompilazione dell'API Node per la piattaforma corrente                             |
| La finestra appare vuota su Linux                              | Conferma il server Next.js effettivamente associato a PORT (controlla i log `[Server]` )                                                                 |
| bancarelle di autenticazione macOS                             | Assicurati che le variabili `APPLE_*` vengano esportate, non solo in `.env`                                                                              |
| avviso Windows SmartScreen                                     | Accedi con EV cert oppure gli utenti fanno clic con il pulsante destro del mouse → "Esegui comunque"                                                     |
| Il test del fumo fallisce con la porta in uso                  | Arrestare qualsiasi server di sviluppo locale su 20128 prima di eseguire `electron:smoke:packaged`                                                       |

## Vedi anche

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- Fonte: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Aiutanti: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
