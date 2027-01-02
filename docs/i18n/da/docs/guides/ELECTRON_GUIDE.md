# Electron Desktop Guide (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Sandhedens kilde:** `electron/` arbejdsområde

OmniRoute sender en desktop-app på tværs af platforme (Windows / macOS / Linux) bygget på**Electron 45** +** elektronbygger 26.18** . Desktop-appen afføder Next.js standalone-serveren som en underordnet proces, peger en `BrowserWindow` på den og tilføjer en systembakke, auto-updater, IPC -bro og nul-config hemmelig bootstrap.

## Arkitektur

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

## Versioner

Bekræftet fra `electron/package.json`:

| Pakke              | Version                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `electron`         | `^45.8.2`                                                          |
| `electron-builder` | `^26.18.0`                                                         |
| `electron-updater` | `^6.8.11`                                                          |
| `better-sqlite3`   | root `^13.0.3` (Node-API præbuilder — ingen Electron genopbygning) |
| App version        | `3.8.56`                                                           |
| App-id             | `online.omniroute.desktop`                                         |
| Produktnavn        | `OmniRoute`                                                        |

## Scripts (root `package.json`)

| Manuskript                        | Formål                                                                      |
| --------------------------------- | --------------------------------------------------------------------------- |
| `npm run electron:dev`            | Starter `npm run dev` + venter på `localhost:20128` + starter Electron      |
| `npm run electron:build`          | Bygger Next.js og kører derefter `electron-builder` for den aktuelle OS     |
| `npm run electron:build:win`      | Bygger Windows NSIS installer + bærbar (x64)                                |
| `npm run electron:build:mac`      | Bygger macOS DMG (Intel + Apple Silicon)                                    |
| `npm run electron:build:linux`    | Bygger Linux AppImage + DEB (x64 + arm64)                                   |
| `npm run electron:smoke:packaged` | Starter pakket binær og prober `/login` til HTTP 200 og lukker derefter ned |

`electron/` arbejdsområdet afslører også:

- `npm run prepare:bundle` — kører `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — single-arch macOS builds
- `npm run pack` — mappe-kun build til lokal test (ingen installationsprogram)

## Valgfri runtime-pakker

Desktop builds kan udgive valgfri runtime-arkiver sammen med deres installatører. Den installerede servernyttelast indeholder `optional-packs.index.json` (under `resources/app` på Windows og Linux). For `browser-runtime` -posten, læs `packs[].tarball` og download** det nøjagtige filnavn fra den samme udgivelse** . Arkivnavne inkluderer en SHA-256 digest; forskellige builds kan kræve forskellige arkiver. Hold det downloadede filnavn uændret.

Kopier den installerede apps indeks og det valgte arkiv til én mappe, og brug derefter CLI fra samme udgivelse:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` viser installations- og bekræftelsestilstand, ikke arkivfilnavnet. Det medfølgende indeks vælger arkivet. Installationen verificerer dens arkivkontrolsum før udtrækning og dens pakkekontrolsummer, før den erstatter en installeret pakke. Den læser lokale filer; den downloader ikke manglende arkiver. Genstart programmet efter installationen. Hvis udgivelsen ikke har noget matchende aktiv, er den valgfri pakke ikke tilgængelig gennem den pågældende udgivelses aktiver.

## Directory Layout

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

Både `main.js` og `preload.js` er**CommonJS `.js` filer** , ikke TypeScript. Indtastningerne på gengiversiden lever i `electron/types.d.ts`.

## IPC bro (`preload.js`)

Forudlæsningen afslører en hvidlistet API på `window.electronAPI` ved hjælp `contextBridge` med `contextIsolation: true` og `nodeIntegration: false`.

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

Udsatte metoder:

| Renderer opkald                                                   | Type                             |
| ----------------------------------------------------------------- | -------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | påberåbe sig                     |
| `openExternal(url)`                                               | påberåbe sig                     |
| `getDataDir()`                                                    | påberåbe sig                     |
| `restartServer()`                                                 | påberåbe sig                     |
| `getAppVersion()`                                                 | påberåbe sig                     |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | påberåbe sig                     |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | sende                            |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | modtage (returnerer bortskaffer) |

De modtagende hjælpere returnerer en** bortskaffelsesfunktion** i stedet for at stole på `removeAllListeners` — forhindrer dette lytterakkumulering, når React komponenter genmonteres.

## Server livscyklus

`main.js` afføder Next.js standalone-pakken direkte med Electron Node-runtime for at undgå native-modul ABI mismatch med system Node:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Højdepunkter:

- `waitForServer()` poller URL op til 30 s, før vinduet vises (ingen blank skærm ved koldstart).
- `stdio: "pipe"` fanger stdout/stderr; klar-sætninger (`Ready` / `listening`) udsender `server-status: running` over IPC.
- `before-quit` venter op til 5 s på yndefuld SIGTERM (WAL checkpoint) og sender derefter SIGKILL.
- Port switcher i bakken (`20128`, `3000`, `8080`) stopper og genstarter serveren og genindlæser derefter BrowserWindow.

### Næste gratis port (opt-in)

Som standard beder den indlejrede server om port `20128` og stopper der. Med `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (et genstart-påkrævet funktionsflag, standard slået fra), får en travl `20128` appen til at prøve `20129` at `20133`, én ad gangen, og bruge den første, den kan binde.

- **Hvor flaget læses.** Electron -hovedprocessen er CommonJS og starter serveren før nogen database eller dashboard eksisterer, så den læser flaget fra sit miljø: procesmiljøet, `<DATA_DIR>/.env` eller `<DATA_DIR>/server.env`. En dashboard-tilsidesættelse af flaget læses ikke af hovedprocessen; indstil miljøvariablen og genstart appen. Den pakkede app har ingen zod-afhængighed, så flagværdien og IPC -begivenhederne valideres manuelt i `electron/lib/localServerStartup.js` (streng type, portområde, afgrænset kode, matchende token).
- **Kun en bekræftet binding tæller.** Serverindpakningen (`server-ws.mjs`) rapporterer `listening` eller lyttefejlen til shellen over en privat IPC kanal, tagget med et per-attempt token, at shellen passerer gennem miljøet (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Skallen flytter først til den næste port efter en `EADDRINUSE` rapporteret af det aktive barn og det barns exit. Et andet program, der besvarer `200` på `20128` autoriserer aldrig noget: vinduet URL, tray, `port-changed`, `server-status`, `get-app-info` og serverens `PORT`/`OMNIROUTE_PORT` følger alle porten, som det aktive barn bekræftede (og bestod sit sundhedstjek på).
- **Omfang.** Lokal grafisk tilstand kun med standardporten. En eksplicit `PORT` eller `OMNIROUTE_PORT`, en delt `API_PORT`/`DASHBOARD_PORT`, en fjernserver, dev-tilstand og headless-tilstand holder single-port-starten. Genstarter, og bakkeportskifteren fortsætter med at bruge den bekræftede port og søg aldrig igen. Der er ingen tilfældig-port fallback.
- **Når hver havn er optaget** (eller bindingen mislykkes af en anden grund såsom `EACCES`) viser appen en fejlboks og afsluttes i stedet for at åbne et vindue.
- **Ældre bundter.** Et bundt, hvis `server-ws.mjs` ikke rapporterer sin binding (ældre builds eller en bare `server.js`), kan ikke bekræfte en port, så søgningen forbliver slukket, og opstarten er den gamle.

## Zero-config Secret Bootstrap

Ved første lancering genererer hovedprocessen automatisk og fortsætter manglende hemmeligheder:

| Hemmelighed              | Kilde                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                      |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (afviser, hvis der allerede findes krypterede creds) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                      |

Vedblev til `<DATA_DIR>/server.env`. `DATA_DIR` løser til:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` eller `~/.omniroute`
- macOS: `~/.omniroute`

## Opslag i miljøfil

Inden serveren spawner, vælger hovedprocessen (`readEnvFile()` in `electron/lib/envFileRules.js`).** en** `.env`-fil: den første af disse, der findes.

1. `$DATA_DIR/.env`, når `DATA_DIR` er indstillet i det miljø, appen blev lanceret med.
2. `<resolved DATA_DIR>/.env`, med de samme standardindstillinger som ovenfor: `%APPDATA%\omniroute\.env` på Windows, `$XDG_CONFIG_HOME/omniroute/.env` eller `~/.omniroute/.env` på Linux og macOS.
3. `.env` i processens arbejdsmappe, mappen appen blev åbnet fra.

De to første kan indstille hver variabel. Den tredje følger samme regel som kommandolinjen: den kan kun indstille `REQUIRE_API_KEY` (for at tænde den), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` og `FORCE_COLOR`. Når den har andre linjer, navngiver en meddelelse dem og viser filen, de skal flyttes til. I hovedløs tilstand går navnene kun til loggen. Hvis en af linjerne er `DATA_DIR`, skriv den fulde sti til den pågældende mappe i den nye fil.

Hovedprocessen læser kun den valgte fil; senere kandidater flettes ikke ind. Servermiljøet bygges derefter med denne forrang (højest først):

1. Electron-procesmiljøet (variabler arvet fra det, der lancerede appen).
2. Den valgte `.env` fil.
3. `<DATA_DIR>/server.env` (bootstrap-hemmelighederne ovenfor).

En tom værdi erstatter aldrig en fra et lavere niveau, så `JWT_SECRET=` i en kopi af `.env.example` lader den gemte hemmelighed være i brug.

Procesmiljøet fanges, når appen starter, så en system- eller brugermiljøvariabel, der er indstillet, mens appen kører (inklusive mens den sidder i bakken, efter dens vindue er lukket) ikke når serveren, før appen er helt afsluttet og genstartet. For køretidsknapper såsom `CONTEXT_LENGTH_<PROVIDER>` (se [Miljøvariabler: Per-udbyder kontekstlængde](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), foretræk `.env` filen, og luk derefter helt (bakke,** Forlade** ) og genstart.

## Vindue & Bakke

- `BrowserWindow`: 1400 × 900 (min. 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, trafiklys ved `{ x: 16, y: 16 }`.
- Windows/Linux: indfødt titellinje.
- Luk-knap minimerer til bakke; bakkemenuen har** Åbn OmniRoute** ,** Åbn Dashboard** (ekstern browser),** Server port** undermenu,** Se efter opdateringer** ,** Forlade** .

### Kører uden vindue

Start appen med `--headless` for at køre dens server uden vindue og uden bakkeikon. Det åbner ikke en browser for dig: åbn dashboardet på `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` slukker også instrumentbrættet (se [Hovedløs tilstand](./HEADLESS.md) ).

- **Skriv nøjagtigt `true`.** Serveren og CLI accepterer også `1`, `yes` og `on`. I appen åbner disse værdier vinduet på `{"error":"dashboard disabled (headless)"}`, en `404`.
- **Indstil den i det miljø, appen startes fra.** En `.env` fil når serveren, men ikke vinduet, så den samme fejl vises, selv med `true`.
- **For at kontrollere, at den kører,** åben `http://127.0.0.1:20128/api/monitoring/health`. At starte appen igen viser intet.
- **For at stoppe det,** brug den terminal, der startede appen. Uden en bakke er der ingen** Forlade** menuen, og appen udskriver `Press Ctrl+C to terminate the process.` der, når dens server er klar.

## Indholdssikkerhedspolitik

Indstillet via `session.defaultSession.webRequest.onHeadersReceived`. Bemærkelsesværdige direktiver:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev-tilstand tilføjer kun `'unsafe-eval'` til `script-src`

## Automatisk opdatering

Bruger `electron-updater` med GitHub udbyderen (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Hændelser videresendt til renderer via `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (med `percent`), `downloaded`, `error`
- `installUpdate()` dræber serveren og kalder derefter `autoUpdater.quitAndInstall()`
- Sprang over i udviklertilstand (`!app.isPackaged`)

## Byg rørledning

1. `npm run build` → Next.js selvstændig i `.next/standalone`.
2. `prepare-electron-standalone.mjs` → omfases til `.next/electron-standalone` og omskriver absolutte stier inde i `server.js` + `required-server-files.json`, så bundtet kan flyttes.
3. `electron-builder` -pakker `main.js`, `preload.js`, `node_modules` og `extraResources: { ../.next/electron-standalone → app }`.

### Installer med livscyklusscripts deaktiveret

Kør `npm ci --ignore-scripts` i `electron/`. Desktop-låsefilen har ingen godkendte installationskroge. Udgivelsesworkflowet bruger den samme scriptfrie rodinstallation til den delte standalone og per-runner fallback, og hydrerer derefter platformsvalgmuligheder før pakning.

`prepare:bundle` kræver den trinvise `better-sqlite3` pakke og Node-API-forudbygningen til værten. For krydspakning skal du indstille `ELECTRON_TARGET_PLATFORM` og `ELECTRON_TARGET_ARCHS` til at matche installationsmålene. Linux udgivelsen bruger `linux` og `x64,arm64` til at kontrollere begge glibc-prebuilds.

### Byg mål

| OS      | Mål                                         |
| ------- | ------------------------------------------- |
| Windows | NSIS installer + bærbar (x64)               |
| macOS   | DMG (Intel + arm64, træk-til-applikationer) |
| Linux   | AppImage + DEB (x64 + arm64)                |

NSIS indstillinger: `oneClick: false`, lader brugeren vælge installationsmappen, opretter skrivebords- og startmenugenveje.

### Microsoft Store udgave

Byg x64 MSIX på Windows. Når du har reserveret appen i Partner Center, skal du kopiere pakkens identitetsnavn, udgiverens navn og udgiverens visningsnavn fra appens identitetsoplysninger. Med root- og Electron afhængighederne installeret, kør disse kommandoer fra reporoden i PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store build iscenesætter det selvstændige bundt og skriver `.msix` til `.build/electron-store/`. Butikken underskriver den indsendte pakke, når der ikke blev leveret et signeringscertifikat. Gendan flisebillederne efter at have ændret app-ikonet med `node scripts/build/generate-appx-tiles.mjs`.

Store pakker aktiverer denne udgave automatisk. For at udøve butiksbegrænsninger i en almindelig desktop-build skal du indstille `OMNIROUTE_STORE_EDITION=1` eller `true` i Electron -hovedprocesmiljøet før lancering. Hovedprocessen indstiller udgaven for dens indlejrede server. Brug kun `.env` eller `server.env` for dette flag, når serveren kører alene.

Store-udgaven deaktiverer desktop autostart, MITM og trafik aflytning kontroller, den administrerede cloudflared tunnel (binær download og start) og Tailscale installationsprogrammet. ngrok og en Tailscale klient, der allerede er installeret, forbliver tilgængelig. Den blokerer alle anmodninger til indlejrede servicehandlere under `/api/services`, springer autostart af indlejret service over og markerer deres lagrede modeller som utilgængelige. Det blokerer også mutationer under `/api/local` (lokale servicestartere), `/api/vnc-session` og `/api/system/version`.

Store-udgaven blokerer plugin-markedspladsinstallationer via `POST /api/plugins/marketplace/install` og blokerer CLIProxyAPI opdateringsopslag på `/api/version-manager/check-update` for hver HTTP metode, der håndteres af administrationspolitikken, inklusive `GET`. Installerede plugins og plugins fra lokale mapper forbliver tilgængelige. Lokale statuslæsninger for cloudflared og AgentBridge forbliver tilgængelige. De indbyggede færdigheder `eval_code` og `execute_command` afviser anmodninger, før du starter en sandkassebeholder.

Hvor en kontrol er deaktiveret, viser dashboardet "Unavailable in the Microsoft Store edition." i stedet for at lade handlingen fejle. Meddelelsen vises på Antigravity MITM kortet, Cloudflare tunnelen og Tailscale -installationshandlingerne, Agent Bridge, Traffic Inspector og indlejrede tjenester-sider og færdighedssandboxen.

Microsoft Store leverer appopdateringer. Dashboardet springer udgivelsesopslag over og skjuler dets opdateringsbanner og downloadlink. [Microsoft butikspolitikker](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Dashboardet skjuler også partnerkortene på startsiden (Kimi, Cheaper Inference og OmniCopilot) og Kimi Coding-forudindstillingen på Combos-siden.

I Store-udgaven kræver automatiske versionsopslag for Claude Code, GitHub Copilot CLI og Codex CLI en aktiv forbindelse for den tilsvarende udbyder. OpenRouter udbyderstatistikker opdateres efter behov, og opvarmning af opstartsmodelkatalog springer den live AI Horde-opdatering over. Dashboard- og dokumentationssprogvælgerne bruger pakkede flag, og npm-global-præfiksdetektion deaktiverer npms opdateringsmeddelelse.

#### Opbygning af .msix

Når arbejdsgangen er på lagerets standardgren, skal du åbne** Handlinger → Byg Microsoft Gem MSIX → Kør arbejdsgang** . Kopiér værdierne fra din apps** Produktstyring → Produktidentitet** side i Partnercenter.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Når kørslen er lykkedes, download `omniroute-store-msix` fra** Artefakter** . Den indeholder den usignerede x64 `.msix` og opbevares i tre dage.

## Røgtestning pakket bygning

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Opdager automatisk den pakkede binære i `electron/dist-electron/` for den aktuelle platform.
- Starter med isolerede `HOME`/`APPDATA`/`XDG_*` mapper, så det ikke rører udviklerdata.
- Afstemninger `http://127.0.0.1:20128/login` for HTTP 200 inden for 45 s.
- Urer stderr/stdout for fatale mønstre (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` osv.).
- Venter 2 s stabil kørselstid efter klargøring, udsteder derefter SIGTERM og venter på, at porten bliver fri.
- I CI sender automatisk `--no-sandbox --disable-gpu` (og `--disable-dev-shm-usage` på Linux).

Env tilsidesætter: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Kodesignering

`electron/package.json` gør** ikke** wire signering legitimationsoplysninger direkte. Send dem via env vars til `electron-builder`:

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

AppImage-signering er valgfri — sæt `LINUX_GPG_KEY` hvis signering.

## Fordeling

Artefakter lander i `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Udgivelser udgives til GitHub Releases (`cheaper-inference/OmniRoute`), som også er der, hvor `electron-updater` tjekker for nye versioner.

## Fejlfinding

| Symptom                                                          | Lave                                                                                                                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` efter Electron større bump | better-sqlite3 v13 sender node-API prebuilds — genkør `npm install` ved roden og `prepare:bundle` (det bekræfter prebuilden for den nuværende platform) |
| `ERR_DLOPEN_FAILED` for native modul                             | Kør `prepare:bundle` — igen, det fejler hurtigt, når Node-API-forudbygningen til den aktuelle platform mangler                                          |
| Vinduet vises tomt på Linux                                      | Bekræft, at Next.js serveren faktisk er bundet til PORT (tjek `[Server]` logfiler)                                                                      |
| macOS notarisering går i stå                                     | Sørg for, at `APPLE_*` vars eksporteres, ikke kun i `.env`                                                                                              |
| Windows SmartScreen advarsel                                     | Signer med EV cert, eller brugere højreklikker → "Kør alligevel"                                                                                        |
| Røgtest mislykkes med port-in-use                                | Stop enhver lokal dev-server på 20128, før du kører `electron:smoke:packaged`                                                                           |

## Se også

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Kilde: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Hjælpere: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
