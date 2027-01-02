# Electron Desktop Guide (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Bron van waarheid:** `electron/` werkruimte

OmniRoute levert een platformonafhankelijke desktop-app (Windows / macOS / Linux) waarop is gebouwd**Electron 45** +** elektronenbouwer 26.18** . De desktop-app brengt de Next.js standalone server voort als een onderliggend proces, wijst er een `BrowserWindow` naar toe en voegt een systeemvak, auto-updater, IPC bridge en zero-config geheime bootstrap toe.

## Architectuur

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

## Versies

Bevestigd door `electron/package.json`:

| Pakket             | Versie                                                      |
| ------------------ | ----------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                   |
| `electron-builder` | `^26.18.0`                                                  |
| `electron-updater` | `^6.8.11`                                                   |
| `better-sqlite3`   | root `^13.0.3` (Node-API prebuilds — geen Electron rebuild) |
| App-versie         | `3.8.56`                                                    |
| App-ID             | `online.omniroute.desktop`                                  |
| Productnaam        | `OmniRoute`                                                 |

## Scripts (root `package.json`)

| Script                            | Doel                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Start `npm run dev` + wacht op `localhost:20128` + start Electron                                 |
| `npm run electron:build`          | Bouwt Next.js en voert vervolgens `electron-builder` uit voor de huidige OS                       |
| `npm run electron:build:win`      | Bouwt Windows NSIS installer + portable (x64)                                                     |
| `npm run electron:build:mac`      | Bouwt macOS DMG (Intel + Apple Silicon)                                                           |
| `npm run electron:build:linux`    | Bouwt Linux AppImage + DEB (x64 + arm64)                                                          |
| `npm run electron:smoke:packaged` | Start verpakt binair bestand en onderzoekt `/login` naar HTTP 200, en wordt vervolgens afgesloten |

De `electron/` werkruimte legt ook bloot:

- `npm run prepare:bundle` — voert `scripts/build/prepare-electron-standalone.mjs` uit
- `npm run build:mac-x64` / `build:mac-arm64` — macOS -builds met één boog
- `npm run pack` — alleen-directory-build voor lokaal testen (geen installatieprogramma)

## Optionele runtime-pakketten

Desktopbuilds kunnen naast hun installatieprogramma's optionele runtime-archieven publiceren. De geïnstalleerde serverpayload bevat `optional-packs.index.json` (onder `resources/app` op Windows en Linux). Voor het `browser-runtime` item leest u `packs[].tarball` en downloadt u het** die exacte bestandsnaam uit dezelfde release** . Archiefnamen bevatten een SHA-256 samenvatting; Voor verschillende builds kunnen verschillende archieven nodig zijn. Houd de gedownloade bestandsnaam ongewijzigd.

Kopieer de index van de geïnstalleerde app en het geselecteerde archief naar één map en gebruik vervolgens de CLI uit dezelfde release:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` geeft de installatie- en verificatiestatus weer, niet de archiefbestandsnaam. De gebundelde index selecteert het archief. De installatie verifieert de archiefcontrolesom vóór het uitpakken en de pakketcontrolesommen voordat een geïnstalleerd pakket wordt vervangen. Het leest lokale bestanden; het downloadt geen ontbrekende archieven. Start de applicatie opnieuw op na de installatie. Als de release geen overeenkomend item bevat, is het optionele pakket niet beschikbaar via de items van die release.

## Directory-indeling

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

Zowel `main.js` als `preload.js` zijn dat**CommonJS `.js` bestanden** , niet TypeScript. De typingen aan de rendererzijde leven in `electron/types.d.ts`.

## IPC -brug (`preload.js`)

De preload stelt een API op de witte lijst bloot op `window.electronAPI` met behulp `contextBridge` met `contextIsolation: true` en `nodeIntegration: false`.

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

Blootgestelde methoden:

| Renderer-oproep                                                   | Type                              |
| ----------------------------------------------------------------- | --------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | aanroepen                         |
| `openExternal(url)`                                               | aanroepen                         |
| `getDataDir()`                                                    | aanroepen                         |
| `restartServer()`                                                 | aanroepen                         |
| `getAppVersion()`                                                 | aanroepen                         |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | aanroepen                         |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | versturen                         |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | ontvangen (retourneert ontdoener) |

De ontvangsthelpers retourneren a** ontdoener functie** in plaats van te vertrouwen op `removeAllListeners` — voorkomt dit accumulatie van luisteraars wanneer React componenten opnieuw worden gekoppeld.

## Serverlevenscyclus

`main.js` spawns the Next.js standalone bundle directly with the Electron Node runtime to avoid native-module ABI mismatch with system Node:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Hoogtepunten:

- `waitForServer()` ondervraagt de URL tot 30 seconden voordat het venster wordt weergegeven (geen leeg scherm bij koude start).
- `stdio: "pipe"` legt stdout/stderr; kant-en-klare zinnen (`Ready` / `listening`) zenden `server-status: running` uit over IPC.
- `before-quit` wacht maximaal 5 seconden op sierlijke SIGTERM (WAL controlepunt) en verzendt vervolgens SIGKILL.
- Poortschakelaar in de lade (`20128`, `3000`, `8080`) stopt en start de server opnieuw op, en laadt vervolgens de BrowserWindow opnieuw.

### Volgende vrije poort (opt-in)

Standaard vraagt de embedded server om poort `20128` en stopt daar. Met `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (een herstart-vereiste functievlag, standaard uitgeschakeld), zorgt een drukke `20128` ervoor dat de app `20129` naar `20133` probeert, één voor één, en de eerste gebruikt die het kan binden.

- **Waar de vlag wordt gelezen.** Het hoofdproces Electron is CommonJS en start de server voordat er een database of dashboard bestaat, zodat het de vlag uit zijn omgeving leest: de procesomgeving, `<DATA_DIR>/.env` of `<DATA_DIR>/server.env`. Een dashboardoverschrijving van de vlag wordt niet door het hoofdproces gelezen; stel de omgevingsvariabele in en start de app opnieuw. De verpakte app heeft geen zod-afhankelijkheid, dus de vlagwaarde en de IPC gebeurtenissen worden met de hand gevalideerd in `electron/lib/localServerStartup.js` (strikt type, poortbereik, begrensde code, overeenkomend token).
- **Alleen een bevestigde binding telt.** De serverwrapper (`server-ws.mjs`) rapporteert `listening` of de luisterfout aan de shell via een privé IPC kanaal, getagd met een token per poging dat de shell door de omgeving passeert (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). De schaal verplaatst zich pas naar de volgende poort na een `EADDRINUSE` gerapporteerd door het actieve kind en de uitgang van dat kind. Een ander programma dat `200` op `20128` beantwoordt, autoriseert nooit iets: het venster URL, tray, `port-changed`, `server-status`, `get-app-info` en de `PORT`/`OMNIROUTE_PORT` van de server volgen allemaal de poort die het actieve kind heeft bevestigd (en de gezondheidscontrole heeft doorstaan).
- **Domein.** Lokale grafische modus met alleen de standaardpoort. Een expliciete `PORT` of `OMNIROUTE_PORT`, een gesplitste `API_PORT`/`DASHBOARD_PORT`, een externe server, dev-modus en headless-modus zorgen ervoor dat het opstarten met één poort behouden blijft. Opnieuw opstarten en de ladepoortschakelaar blijft de bevestigde poort gebruiken en hoeft nooit meer te zoeken. Er is geen fallback op willekeurige poorten.
- **Als elke haven bezet is** (of de binding mislukt om een andere reden, zoals `EACCES`) de app toont een foutvenster en wordt afgesloten in plaats van een venster te openen.
- **Legacy-bundels.** Een bundel waarvan `server-ws.mjs` zijn binding niet rapporteert (oudere builds of een kale `server.js`) kan een port niet bevestigen, dus de zoekopdracht blijft uitgeschakeld en de startup is de oude.

## Zero-config geheime bootstrap

Bij de eerste keer opstarten genereert het hoofdproces automatisch ontbrekende geheimen en bewaart deze:

| Geheim                   | Bron                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                              |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (weigert als er al gecodeerde creds bestaan) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                              |

Volhardde in `<DATA_DIR>/server.env`. `DATA_DIR` besluit om:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` of `~/.omniroute`
- macOS: `~/.omniroute`

## Omgevingsbestand opzoeken

Voordat de server wordt uitgezet, kiest het hoofdproces (`readEnvFile()` in `electron/lib/envFileRules.js`).** een** `.env` bestand: de eerste die bestaat.

1. `$DATA_DIR/.env`, wanneer `DATA_DIR` is ingesteld in de omgeving waarmee de app is gestart.
2. `<resolved DATA_DIR>/.env`, met dezelfde standaardwaarden als hierboven: `%APPDATA%\omniroute\.env` op Windows, `$XDG_CONFIG_HOME/omniroute/.env` of `~/.omniroute/.env` op Linux en macOS.
3. `.env` in de proceswerkmap, de map van waaruit de app is geopend.

De eerste twee kunnen elke variabele instellen. De derde volgt dezelfde regel als de opdrachtregel: deze kan alleen `REQUIRE_API_KEY` instellen (om deze in te schakelen), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` en `FORCE_COLOR`. Als er andere regels zijn, wordt deze in een bericht benoemd en wordt het bestand weergegeven waarnaar ze moeten worden verplaatst. In de headless-modus gaan de namen alleen naar het logbestand. Als een van de regels `DATA_DIR` is, schrijf dan het volledige pad van die map in het nieuwe bestand.

Het hoofdproces leest alleen het bestand dat het heeft uitgekozen; latere kandidaten worden niet samengevoegd. De serveromgeving wordt dan gebouwd met deze prioriteit (hoogste eerst):

1. De Electron-procesomgeving (variabelen overgenomen van wat de app ook heeft gelanceerd).
2. Het geselecteerde `.env` bestand.
3. `<DATA_DIR>/server.env` (de bootstrap-geheimen hierboven).

Een lege waarde vervangt nooit een waarde van een lager niveau, dus `JWT_SECRET=` in een kopie van `.env.example` laat het opgeslagen geheim in gebruik.

De procesomgeving wordt vastgelegd wanneer de app start, zodat een systeem- of gebruikersomgevingsvariabele die is ingesteld terwijl de app actief is (ook terwijl deze in de lade zit nadat het venster is gesloten) de server pas bereikt als de app volledig is afgesloten en opnieuw is gestart. Voor runtimeknoppen zoals `CONTEXT_LENGTH_<PROVIDER>` (zie [Omgevingsvariabelen: Contextlengte per provider](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), geeft u de voorkeur aan het `.env` bestand en sluit u vervolgens volledig af (tray,** Ontslag nemen** ) en opnieuw starten.

## Venster en dienblad

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, stoplicht bij `{ x: 16, y: 16 }`.
- Windows/Linux: native titelbalk.
- Knop Sluiten minimaliseert naar lade; het lademenu heeft** Open OmniRoute** ,** Dashboard openen** (externe browser),** Serverpoort** submenu,** Controleer op updates** ,** Ontslag nemen** .

### Zonder raam rennen

Start de app met `--headless` om de server zonder venster en zonder systeemvakpictogram te laten draaien. Er wordt geen browser voor u geopend: open het dashboard op `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` schakelt ook het dashboard uit (zie [Headless Mode](./HEADLESS.md) ).

- **Schrijf precies `true`.** De server en de CLI accepteren ook `1`, `yes` en `on`. In de app openen die waarden het venster op `{"error":"dashboard disabled (headless)"}`, een `404`.
- **Stel het in in de omgeving van waaruit de app wordt gestart.** Een `.env` bestand bereikt de server maar niet het venster, dus dezelfde fout verschijnt, zelfs met `true`.
- **Om te controleren of deze actief is,** `http://127.0.0.1:20128/api/monitoring/health` openen. Als u de app opnieuw start, wordt er niets weergegeven.
- **Om het te stoppen,** gebruik de terminal waarmee de app is gestart. Zonder dienblad is er geen** Ontslag nemen** menu, en de app drukt `Press Ctrl+C to terminate the process.` daar af wanneer de server gereed is.

## Inhoudsbeveiligingsbeleid

Instellen via `session.defaultSession.webRequest.onHeadersReceived`. Opmerkelijke richtlijnen:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev-modus voegt alleen `'unsafe-eval'` toe aan `script-src`

## Automatische update

Gebruikt `electron-updater` met de GitHub provider (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Gebeurtenissen doorgestuurd naar renderer via `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (met `percent`), `downloaded`, `error`
- `installUpdate()` doodt de server en roept vervolgens `autoUpdater.quitAndInstall()` aan
- Overgeslagen in ontwikkelaarsmodus (`!app.isPackaged`)

## Pijpleiding bouwen

1. `npm run build` → Next.js zelfstandig in `.next/standalone`.
2. `prepare-electron-standalone.mjs` → wordt opnieuw geënsceneerd in `.next/electron-standalone` en herschrijft absolute paden binnen `server.js` + `required-server-files.json`, zodat de bundel verplaatsbaar is.
3. `electron-builder` -pakketten `main.js`, `preload.js`, `node_modules` en `extraResources: { ../.next/electron-standalone → app }`.

### Installeer met levenscyclusscripts uitgeschakeld

Voer `npm ci --ignore-scripts` uit in `electron/`. Het desktop-lockbestand heeft geen goedgekeurde installatiehaken. De release-workflow gebruikt dezelfde scriptvrije root-installatie voor de gedeelde standalone en de per-runner fallback, en hydrateert vervolgens platformopties voordat deze wordt verpakt.

`prepare:bundle` vereist het gefaseerde `better-sqlite3` -pakket en de vooraf gebouwde Node-API voor de host. Voor cross-packaging stelt `ELECTRON_TARGET_PLATFORM` en `ELECTRON_TARGET_ARCHS` zo in dat ze overeenkomen met de installatiedoelen. De Linux release gebruikt `linux` en `x64,arm64` om beide glibc-prebuilds te controleren.

### Doelen bouwen

| OS      | Doelstellingen                               |
| ------- | -------------------------------------------- |
| Windows | NSIS -installatieprogramma + draagbaar (x64) |
| macOS   | DMG (Intel + arm64, drag-to-applicaties)     |
| Linux   | AppImage + DEB (x64 + arm64)                 |

NSIS instellingen: `oneClick: false`, laat de gebruiker de installatiemap kiezen, maakt snelkoppelingen naar het bureaublad en het Startmenu.

### Microsoft Store-editie

Bouw de x64 MSIX op Windows. Nadat u de app in het Partnercentrum heeft gereserveerd, kopieert u de identiteitsnaam van het pakket, de DN-naam van de uitgever en de weergavenaam van de uitgever uit de identiteitsgegevens van de app. Met de root- en Electron afhankelijkheden geïnstalleerd, voert u deze opdrachten uit vanuit de repo root in PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

De Store-build faseert de zelfstandige bundel en schrijft de `.msix` naar `.build/electron-store/`. De Store ondertekent het ingediende pakket als er geen ondertekeningscertificaat is geleverd. Genereer de tegelafbeeldingen opnieuw nadat u het app-pictogram hebt gewijzigd met `node scripts/build/generate-appx-tiles.mjs`.

Winkelpakketten schakelen deze editie automatisch in. Om Store-beperkingen uit te oefenen in een reguliere desktop-build, stelt `OMNIROUTE_STORE_EDITION=1` of `true` in de Electron -hoofdprocesomgeving in vóór de lancering. Het hoofdproces stelt de editie in voor de embedded server. Gebruik `.env` of `server.env` alleen voor deze vlag als de server zelfstandig draait.

De Store-editie schakelt desktop autostart, MITM en verkeersonderscheppingscontroles, de beheerde cloudflared-tunnel (binair downloaden en starten) en het Tailscale installatieprogramma uit. ngrok en een Tailscale client die al is geïnstalleerd, blijven beschikbaar. Het blokkeert alle verzoeken aan ingebedde servicehandlers onder `/api/services`, slaat het automatisch starten van ingebedde services over en markeert hun opgeslagen modellen als niet beschikbaar. Het blokkeert ook mutaties onder `/api/local` (local service launchers), `/api/vnc-session` en `/api/system/version`.

De Store-editie blokkeert plug-in-marktplaatsinstallaties via `POST /api/plugins/marketplace/install` en blokkeert de CLIProxyAPI updatezoekopdracht op `/api/version-manager/check-update` voor elke HTTP methode die wordt afgehandeld door het beheerbeleid, inclusief `GET`. Geïnstalleerde plug-ins en plug-ins uit lokale mappen blijven beschikbaar. Lokale statuslezingen voor cloudflared en AgentBridge blijven beschikbaar. De ingebouwde vaardigheden `eval_code` en `execute_command` wijzen verzoeken af voordat een sandboxcontainer wordt gestart.

Als een besturingselement is uitgeschakeld, wordt op het dashboard 'Niet beschikbaar in de Microsoft Store-editie' weergegeven. in plaats van de actie te laten mislukken. De melding verschijnt op de Antigravity MITM kaart, de Cloudflare tunnel- en Tailscale -installatieacties, de Agent Bridge-, Traffic Inspector- en embedded services-pagina's, en de vaardigheden-sandbox.

De Microsoft Store levert app-updates. Het dashboard slaat zoekopdrachten naar releases over en verbergt de updatebanner en downloadlink. [Microsoft Winkelbeleid](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Het dashboard verbergt ook de partnerkaarten op de startpagina (Kimi, Cheaper Inference en OmniCopilot) en de Kimi coderingsvoorinstelling op de Combos-pagina.

In de Store-editie vereisen automatische versiezoekopdrachten voor Claude Code, GitHub Copilot CLI en Codex CLI een actieve verbinding voor de overeenkomstige provider. De statistieken van OpenRouter -provider worden op verzoek vernieuwd, en de opwarming van de opstartmodelcatalogus slaat de live AI Horde-vernieuwing over. De dashboard- en documentatietaalkiezers gebruiken verpakte vlaggen, en npm global-prefix-detectie schakelt de update-melding van npm uit.

#### Het bouwen van de .msix

Zodra de workflow zich in de standaardvertakking van de repository bevindt, opent u deze** Acties → Bouw Microsoft Opslaan MSIX → Werkstroom uitvoeren** . Kopieer de waarden uit uw app** Productbeheer → Productidentiteit** pagina in Partnercentrum.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Nadat de run is gelukt, downloadt `omniroute-store-msix` van** Artefacten** . Het bevat de niet-ondertekende x64 `.msix` en wordt drie dagen bewaard.

## Rooktest verpakte build

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Ontdekt automatisch het verpakte binaire bestand in `electron/dist-electron/` voor het huidige platform.
- Start met geïsoleerde `HOME`/`APPDATA`/`XDG_*` -mappen, zodat de ontwikkelaarsgegevens niet worden beïnvloed.
- Opiniepeilingen `http://127.0.0.1:20128/login` voor HTTP 200 binnen 45 s.
- Houdt stderr/stdout in de gaten voor fatale patronen (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, etc.).
- Wacht 2 seconden stabiele runtime nadat deze gereed is, geeft vervolgens SIGTERM uit en wacht tot de poort vrij is.
- In CI wordt `--no-sandbox --disable-gpu` automatisch doorgegeven (en `--disable-dev-shm-usage` op Linux).

Env overschrijft: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Code-ondertekening

`electron/package.json` wel** niet** ondertekeningsreferenties rechtstreeks over te maken. Geef ze door via env vars naar `electron-builder`:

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

AppImage -ondertekening is optioneel. — stel `LINUX_GPG_KEY` in bij ondertekening.

## Verdeling

Artefacten landen in `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Releases worden gepubliceerd naar GitHub Releases (`cheaper-inference/OmniRoute`), waar `electron-updater` ook controleert op nieuwe versies.

## Problemen oplossen

| Symptoom                                                       | Repareren                                                                                                                                                            |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` na Electron grote hobbel | better-sqlite3 v13 levert Node-API prebuilds — voert `npm install` opnieuw uit in de root en `prepare:bundle` (het verifieert de prebuild voor het huidige platform) |
| `ERR_DLOPEN_FAILED` voor native module                         | Voer `prepare:bundle` — opnieuw uit. Het mislukt snel wanneer de Node-API-prebuild voor het huidige platform ontbreekt                                               |
| Venster lijkt leeg op Linux                                    | Bevestig dat Next.js server daadwerkelijk is gebonden aan PORT (controleer `[Server]` logboeken)                                                                     |
| macOS notarisatie kraampjes                                    | Zorg ervoor dat `APPLE_*` vars worden geëxporteerd, niet alleen in `.env`                                                                                            |
| Windows SmartScreen waarschuwing                               | Onderteken met EV cert, of gebruikers klikken met de rechtermuisknop op → "Toch uitvoeren"                                                                           |
| Rooktest mislukt met poort in gebruik                          | Stop elke lokale ontwikkelserver op 20128 voordat u `electron:smoke:packaged` uitvoert                                                                               |

## Zie ook

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- Bron: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Helpers: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
