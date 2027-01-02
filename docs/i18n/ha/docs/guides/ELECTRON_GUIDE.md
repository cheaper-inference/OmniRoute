# Electron Desktop Guide (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Tushen gaskiya:** `electron/` wurin aiki

OmniRoute tana jigilar ƙa'idar tebur ta giciye (Windows / macOS / Linux) wanda aka gina akansa**Electron 45** +** Mai ginin lantarki 26.18** . Aikace-aikacen tebur yana haifar da uwar garken Next.js na tsaye azaman tsari na yara, yana nuna `BrowserWindow` akansa, kuma yana ƙara tsarin tire, mai sabunta atomatik, gadar IPC, da sifili-config bootstrap.

## Gine-gine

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

## Sigogi

An tabbatar daga `electron/package.json`:

| Kunshin            | Sigar                                                       |
| ------------------ | ----------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                   |
| `electron-builder` | `^26.18.0`                                                  |
| `electron-updater` | `^6.8.11`                                                   |
| `better-sqlite3`   | tushen `^13.0.3` (Node-API prebuilds — no Electron rebuild) |
| Sigar app          | `3.8.56`                                                    |
| App id             | `online.omniroute.desktop`                                  |
| Sunan samfur       | `OmniRoute`                                                 |

## Rubutun (tushen `package.json`)

| Rubutun                           | Manufar                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Fara `npm run dev` + yana jiran `localhost:20128` + ya ƙaddamar da Electron     |
| `npm run electron:build`          | Yana gina Next.js sannan yana gudanar da `electron-builder` don OS na yanzu     |
| `npm run electron:build:win`      | Yana Gina Windows NSIS mai sakawa + mai ɗaukuwa (x64)                           |
| `npm run electron:build:mac`      | Yana Gina macOS DMG (Intel + Apple Silicon)                                     |
| `npm run electron:build:linux`    | Gina Linux AppImage + DEB (x64 + hannu64)                                       |
| `npm run electron:smoke:packaged` | Ya ƙaddamar da kunshin binary da bincike `/login` akan HTTP 200, sannan ya rufe |

Wurin aikin `electron/` kuma yana fallasa:

- `npm run prepare:bundle` — gudu `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — guda-baki macOS yana ginawa
- `npm run pack` — directory-kawai ginawa don gwaji na gida (babu mai sakawa)

## Fakitin lokacin aiki na zaɓi

Gine-ginen Desktop na iya buga rumbun adana lokaci na zaɓi tare da masu saka su. Adadin sabar uwar garken ya ƙunshi `optional-packs.index.json` (a ƙarƙashin `resources/app` akan Windows da Linux). Don shigarwar `browser-runtime`, karanta `packs[].tarball` kuma zazzage** ainihin sunan fayil daga wannan sakin** . Sunayen tarihin sun haɗa da narke SHA-256 ; gini daban-daban na iya buƙatar rumbun adana bayanai daban-daban. Rike sunan fayil ɗin da aka sauke baya canzawa.

Kwafi fihirisar ƙa'idar da aka shigar da zaɓaɓɓen tarihin zuwa cikin shugabanci ɗaya, sannan yi amfani da CLI daga wannan sakin:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` yana nuna yanayin shigarwa da tabbatarwa, ba sunan fayil ɗin ajiya ba. Fihirisar da aka haɗe tana zaɓin tarihin. Shigarwa yana tabbatar da kimar ajiyar ajiyar ta kafin cirewa da kuma adadin fakitinsa kafin maye gurbin fakitin da aka shigar. Yana karanta fayilolin gida; ba ya zazzage bayanan da suka ɓace. Sake kunna aikace-aikacen bayan shigarwa. Idan sakin ba shi da kadara mai dacewa, fakitin zaɓin ba ya samuwa ta hanyar kadarorin sakin.

## Layout Directory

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

Duk `main.js` da `preload.js` ne** `.js` CommonJS** , ba TypeScript. Buga-gefen mai yin rubutu suna rayuwa a cikin `electron/types.d.ts`.

## gadar IPC (`preload.js`)

Abubuwan da aka riga aka shigar suna fallasa jerin zaɓaɓɓun API akan `window.electronAPI` ta amfani da `contextBridge` tare da `contextIsolation: true` da `nodeIntegration: false`.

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

Hanyoyin da aka fallasa:

| Kira mai sakewa                                                   | Nau'in              |
| ----------------------------------------------------------------- | ------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | kira                |
| `openExternal(url)`                                               | kira                |
| `getDataDir()`                                                    | kira                |
| `restartServer()`                                                 | kira                |
| `getAppVersion()`                                                 | kira                |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | kira                |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | aika                |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | karba (mai bayarwa) |

Mataimakan da aka karɓa sun dawo a** aikin watsawa** maimakon dogaro da `removeAllListeners` — wannan yana hana taruwar mai sauraro lokacin da abubuwan React suka sake hawa.

## Sabis na Rayuwa

`main.js` yana haifar da gunkin Next.js na tsaye kai tsaye tare da lokacin aikin Node Electron don gujewa rashin daidaituwar tsarin ABI -module tare da tsarin Node:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Bambance-bambance:

- `waitForServer()` zaɓen URL har zuwa 30 s kafin a nuna taga (babu blank allo a farkon sanyi).
- `stdio: "pipe"` ta kama stdout/stderr; shirye-shiryen jimloli (`Ready` / `listening`) fitar da `server-status: running` akan IPC.
- `before-quit` tana jira har zuwa 5 s don kyakkyawan SIGTERM (WAL checkpoint) sannan aika SIGKILL.
- Port switcher a cikin tire (`20128`, `3000`, `8080`) yana tsayawa ya sake kunna uwar garken, sannan ya sake loda BrowserWindow.

### Tashar tashar kyauta ta gaba (fita-shiga)

Ta hanyar tsohuwa uwar garken da aka haɗa tana neman `20128` tashar jiragen ruwa kuma ta tsaya a can. Tare da `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (tutar fasalin da ake buƙata ta sake farawa, an kashe tsoho), `20128` mai aiki yana sa app ya gwada `20129` zuwa `20133`, ɗaya bayan ɗaya, kuma yayi amfani da na farko da zai iya ɗaure.

- **Inda ake karanta tuta.** Babban tsarin Electron shine CommonJS kuma yana farawa uwar garken kafin kowane bayanan bayanai ko dashboard ya wanzu, don haka yana karanta tuta daga mahallinsa: yanayin tsari, `<DATA_DIR>/.env`, ko `<DATA_DIR>/server.env`. Babban tsari ba ya karanta dashboard da ke kan tuta; saita canjin yanayi kuma sake kunna app. Kunshin app ɗin ba shi da abin dogaro na zod, don haka ƙimar tuta da abubuwan IPC ana inganta su da hannu a cikin `electron/lib/localServerStartup.js` (nau'i mai tsauri, kewayon tashar jiragen ruwa, lambar iyaka, alamar da ta dace).
- **Tabbatar daure kawai yana ƙididdigewa.** Rumbun uwar garken (`server-ws.mjs`) yana ba da rahoton `listening` ko kuskuren saurare zuwa harsashi a kan tashar IPC mai zaman kansa, wanda aka yiwa alama tare da alamar ƙoƙari-kowace cewa harsashi ya ratsa ta cikin muhalli (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Harsashi yana matsawa zuwa tashar jiragen ruwa na gaba kawai bayan `EADDRINUSE` da aka ruwaito daga yaron mai aiki da kuma fitowar yaron. Wani shirin amsa `200` akan `20128` baya bada izinin komai: taga URL, tray, `port-changed`, `server-status`, `get-app-info` da `PORT`/`OMNIROUTE_PORT` uwar garken duk suna bin tashar jiragen ruwa da yaron mai aiki ya tabbatar (kuma ya wuce duba lafiyarsa).
- **Iyakar** Yanayin hoto na gida tare da tsohuwar tashar jiragen ruwa kawai. `PORT` ko `OMNIROUTE_PORT` bayyananne, tsaga `API_PORT`/`DASHBOARD_PORT`, uwar garken nesa, yanayin dev da yanayin mara kai suna kiyaye farawa mai tashar jiragen ruwa guda ɗaya. Sake kunnawa kuma mai sauya tashar tashar tire ta ci gaba da amfani da tashar da aka tabbatar kuma kar a sake bincikawa. Babu koma baya-bazuwar tashar jiragen ruwa.
- **Lokacin da kowace tashar jiragen ruwa ke aiki** (ko daurin ya gaza saboda wani dalili kamar `EACCES`) app ɗin yana nuna akwatin kuskure kuma ya daina maimakon buɗe taga.
- **Legacy daure.** Kundin da `server-ws.mjs` bai bayar da rahoton daurinsa ba (tsohuwar ginawa, ko `server.js` maras tushe) ba zai iya tabbatar da tashar jiragen ruwa ba, don haka binciken ya tsaya kuma farawa shine gadon gado.

## Sirrin Bootstrap na Sifili

A lokacin ƙaddamarwa na farko, babban tsari yana haifar da atomatik kuma yana ci gaba da ɓacewar sirrin:

| Sirrin                   | Source                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (ya ƙi idan an riga an ɓoye bayanan ƙididdiga) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                |

Nace da `<DATA_DIR>/server.env`. `DATA_DIR` ya yanke shawarar zuwa:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` or `~/.omniroute`
- macOS: `~/.omniroute`

## Duban fayil ɗin muhalli

Kafin zubar da uwar garken, babban tsari (`readEnvFile()` a cikin `electron/lib/envFileRules.js`) yana ɗauka** daya** `.env` fayil: farkon waɗannan da ke akwai.

1. `$DATA_DIR/.env`, lokacin da aka saita `DATA_DIR` a cikin mahallin da app ɗin ya ƙaddamar da shi.
2. `<resolved DATA_DIR>/.env`, ta yin amfani da kuskure iri ɗaya kamar na sama: `%APPDATA%\omniroute\.env` akan Windows, `$XDG_CONFIG_HOME/omniroute/.env` ko `~/.omniroute/.env` akan Linux da macOS.
3. `.env` a cikin kundin tsarin aiki, an buɗe babban fayil ɗin app daga.

Biyu na farko na iya saita kowane ma'auni. Na uku yana bin ka'ida ɗaya da layin umarni: yana iya saita `REQUIRE_API_KEY` kawai (don kunna shi), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` da `FORCE_COLOR`. Lokacin da yake da wasu layi, saƙo yana ba su suna kuma yana nuna fayil ɗin don matsar da su zuwa. A cikin yanayin mara kai sunayen suna zuwa log ɗin kawai. Idan ɗayan layin shine `DATA_DIR`, rubuta cikakken hanyar wannan babban fayil ɗin a cikin sabon fayil ɗin.

Babban tsari yana karanta fayil ɗin da ya zaɓa kawai; Ba a haɗa ƴan takara daga baya ba. An gina mahallin uwar garke tare da wannan fifiko (mafi girma na farko):

1. Yanayin tsari na Electron (saɓanin da aka gada daga duk abin da aka ƙaddamar da app).
2. Fayil ɗin `.env` da aka zaɓa.
3. `<DATA_DIR>/server.env` (asirin takalmin da ke sama).

Ƙimar fanko ba ta taɓa maye gurbin ɗaya daga ƙaramin matakin, don haka `JWT_SECRET=` a cikin kwafin `.env.example` yana barin sirrin da aka adana a cikin amfani.

Ana ɗaukar yanayin tsari lokacin da app ɗin ya fara, don haka saitin tsarin ko mahallin mai amfani da aka saita yayin da app ɗin ke gudana (ciki har da lokacin da yake zaune a cikin tire bayan an rufe tagansa) baya isa uwar garken har sai app ɗin ya ƙare gabaɗaya kuma an sake buɗe shi. Don ƙwanƙwasa lokacin aiki kamar `CONTEXT_LENGTH_<PROVIDER>` (duba [Canje-canje na Muhalli: Tsawon mahallin kowane mai bayarwa](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), zaɓi fayil ɗin `.env`, sannan a bar cikakken (tire,** Bar** ) da sake farawa.

## Taga & Tire

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, zirga-zirga a `{ x: 16, y: 16 }`.
- Windows/Linux: sandar take na asali.
- Maɓallin rufe yana rage girman zuwa tire; menu na tire yana da** Bude OmniRoute** ,** Bude Dashboard** (External browser),** Port Port** submenu,** Duba Sabuntawa** ,** Bar** .

### Gudu ba tare da taga ba

Fara app da `--headless` don gudanar da uwar garken sa ba tare da taga ko alamar tire ba. Ba ya buɗe maka burauza: buɗe dashboard a `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` kuma yana kashe dashboard (duba [Yanayin Kai](./HEADLESS.md) ).

- **Rubuta daidai `true`.** Sabar da CLI kuma suna karɓar `1`, `yes` da `on`. A cikin app ɗin, waɗannan ƙimar suna buɗe taga akan `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Saita shi a cikin mahallin da aka ƙaddamar da app daga.** Fayil ɗin `.env` ya isa uwar garken amma ba taga ba, don haka kuskure iri ɗaya ya bayyana, har ma da `true`.
- **Don tabbatar da cewa yana gudana,** bude `http://127.0.0.1:20128/api/monitoring/health`. Ƙaddamar da ƙa'idar ta sake nuna komai.
- **Don dakatar da shi,** yi amfani da tashar da ta fara app. Idan babu tire babu** Bar** menu, kuma app ɗin yana buga `Press Ctrl+C to terminate the process.` a wurin lokacin da aka shirya sabar sa.

## Manufar Tsaron Abun ciki

Saita ta hanyar `session.defaultSession.webRequest.onHeadersReceived`. Sanannen umarni:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Yanayin Dev yana ƙara `'unsafe-eval'` zuwa `script-src` kawai

## Sabuntawa ta atomatik

Yana amfani da `electron-updater` tare da mai bada GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Abubuwan da aka tura zuwa mai gabatarwa ta hanyar `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (tare da `percent`), `downloaded`, `error`
- `installUpdate()` ya kashe uwar garken sannan ya kira `autoUpdater.quitAndInstall()`
- An tsallake shi cikin yanayin dev (`!app.isPackaged`)

## Gina Bututu

1. `npm run build` → Next.js tsaye a cikin `.next/standalone`.
2. `prepare-electron-standalone.mjs` → ya sake shiga cikin `.next/electron-standalone` kuma ya sake rubuta cikakkun hanyoyi a cikin `server.js` + `required-server-files.json` don haka za'a iya sake matsuguni.
3. kunshin `electron-builder` `main.js`, `preload.js`, `node_modules`, da `extraResources: { ../.next/electron-standalone → app }`.

### An kashe shigarwa tare da rubutun zagayowar rayuwa

Run `npm ci --ignore-scripts` in `electron/`. Makullin tebur ɗin ba shi da madaidaitan shigar da ƙugiya. Gudun aikin sakin yana amfani da tushen tushen rubutun kyauta iri ɗaya don tsayayyen ra'ayi ɗaya da faɗuwar mai gudu, sannan hydrates zaɓin dandamali kafin marufi.

`prepare:bundle` yana buƙatar fakitin `better-sqlite3` da aka tsara da kuma riga-kafin Node-API don mai masaukin baki. Don fakitin giciye, saita `ELECTRON_TARGET_PLATFORM` da `ELECTRON_TARGET_ARCHS` don dacewa da makasudin mai sakawa. Sakin Linux yana amfani da `linux` da `x64,arm64` don duba abubuwan da aka riga aka gina glibc duka.

### Gina manufa

| OS      | Makasudi                                   |
| ------- | ------------------------------------------ |
| Windows | NSIS mai sakawa + mai ɗaukuwa (x64)        |
| macOS   | DMG (Intel + arm64, ja-zuwa-Aikace-aikace) |
| Linux   | AppImage + DEB (x64 + arm64)               |

saitunan NSIS : `oneClick: false`, yana barin mai amfani ya zaɓi tsarin shigarwa, ƙirƙirar gajerun hanyoyin Desktop da Fara-Menu.

### Microsoft Store edition

Gina x64 MSIX akan Windows. Bayan adana ƙa'idar a Cibiyar Abokin Hulɗa, kwafi sunan fakitin, fitaccen sunan mai wallafa, da sunan nuni daga bayanan bayanan app. Tare da shigar tushen tushen da Electron, gudanar da waɗannan umarni daga tushen repo a cikin PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Shagon yana tsara gunkin da ke tsaye kuma ya rubuta `.msix` zuwa `.build/electron-store/`. Shagon yana sanya hannu kan kunshin da aka ƙaddamar lokacin da ba a ba da takardar shaidar sa hannu ba. Sake sabunta hotunan tayal bayan canza alamar app tare da `node scripts/build/generate-appx-tiles.mjs`.

Fakitin Store suna kunna wannan bugu ta atomatik. Don yin aikin hane-hane a cikin ginin tebur na yau da kullun, saita `OMNIROUTE_STORE_EDITION=1` ko `true` a cikin babban yanayin tsari Electron kafin ƙaddamarwa. Babban tsari yana saita bugu don uwar garken sa. Yi amfani da `.env` ko `server.env` don wannan tuta kawai lokacin gudanar da uwar garken da kanta.

Buga na Store yana hana sarrafa farawa ta tebur, MITM da sarrafa kutse na zirga-zirga, rami da aka sarrafa girgije (zazzagewa da ƙaddamarwa na binary), da mai saka Tailscale. ngrok da abokin ciniki Tailscale wanda aka riga aka shigar yana nan. Yana toshe duk buƙatun zuwa masu sarrafa sabis a ƙarƙashin `/api/services`, yana tsallake aikin autostart na sabis, kuma yana nuna alamun da aka adana ba su samuwa. Hakanan yana toshe maye gurbi a ƙarƙashin `/api/local` (masu ƙaddamar da sabis na gida), `/api/vnc-session`, da `/api/system/version`.

Buga na Store yana toshe kayan aikin plugins ta hanyar `POST /api/plugins/marketplace/install` kuma yana toshe binciken sabunta CLIProxyAPI a `/api/version-manager/check-update` ga kowace hanyar HTTP da manufofin gudanarwa ke gudanarwa, gami da `GET`. Abubuwan da aka shigar da plugins daga manyan fayilolin gida suna nan. Ana karanta matsayin gida don Cloudflared kuma AgentBridge yana nan. Ƙwarewar da aka gina a ciki `eval_code` da `execute_command` sun ƙi buƙatun kafin fara akwati mai yashi.

Inda aka kashe sarrafawa, dashboard ɗin yana nuna "Babu a cikin bugu na Store ɗin Microsoft." maimakon barin aikin ya gaza. Sanarwar ta bayyana akan katin Antigravity MITM, ramin Cloudflare da Tailscale shigar ayyuka, gadar Agent, Inspector Traffic da shafukan sabis na saka, da kuma basirar akwatin sandbox.

Shagon Microsoft yana ba da sabuntawar app. Dashboard ɗin ya tsallake sakin binciken kuma yana ɓoye banner ɗin sabuntawa da hanyar zazzagewa. [Microsoft manufofin Store](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Dashboard ɗin kuma yana ɓoye katunan abokan haɗin gwiwa a kan shafin gida (Kimi, Inference mai rahusa da OmniCopilot) da saitaccen coding Kimi akan shafin Combos.

A cikin bugu na Store, neman sigar atomatik don lambar Claude, GitHub Copilot CLI, da Codex CLI suna buƙatar haɗin kai mai aiki don mai samarwa daidai. Kididdigar mai ba da OpenRouter tana wartsakewa akan buƙatu, kuma farawa samfurin-katalogin dumama ya tsallake rayarwar AI Horde. Dashboard da masu zaɓin yaren takaddun suna amfani da fakitin tutoci, kuma npm gano prefix na duniya yana hana mai sanar da sabunta npm.

#### Gina .msix

Da zarar aikin aiki ya kasance akan tsohuwar reshen ma'ajiyar, buɗe** Ayyuka → Gina Microsoft Store MSIX → Gudun aikin aiki** . Kwafi dabi'u daga app ɗin ku** Sarrafa samfur → Tabbacin samfur** shafi a Cibiyar Abokin Hulɗa.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Bayan gudu ya yi nasara, zazzage `omniroute-store-msix` daga** Kayan kayan tarihi** . Ya ƙunshi x64 `.msix` mara sa hannu kuma ana ajiye shi har tsawon kwanaki uku.

## Gina Kunshin Gwajin Hayaki

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Ta atomatik yana gano kunshin binary a cikin `electron/dist-electron/` don dandamali na yanzu.
- Yana ƙaddamar da keɓaɓɓen kundayen adireshi na `HOME`/`APPDATA`/`XDG_*` don kada ya taɓa bayanan haɓakawa.
- Zaben `http://127.0.0.1:20128/login` na HTTP 200 a cikin s45.
- Kallon stderr/stdout don alamu masu mutuwa (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, da sauransu).
- Yana jira 2 s na tsayayyen lokacin gudu bayan shiri, sannan ya fitar da SIGTERM kuma yana jiran tashar jiragen ruwa ta kyauta.
- A cikin CI, ta atomatik wuce `--no-sandbox --disable-gpu` (kuma `--disable-dev-shm-usage` akan Linux).

Env ya soke: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Shiga Code

`electron/package.json` yi** ba** waya sa hannu takardun shaidarka kai tsaye. Sanya su ta hanyar env vars zuwa `electron-builder`:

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

sa hannun AppImage zaɓin — saita `LINUX_GPG_KEY` idan an sa hannu.

## Rarrabawa

Kayan kayan tarihi na ƙasa a cikin `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Ana buga fitowar zuwa GitHub Releases (`cheaper-inference/OmniRoute`), wanda kuma shine inda `electron-updater` ke bincika sabbin nau'ikan.

## Shirya matsala

| Alama                                                            | Gyara                                                                                                                                                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` bayan Electron babban karo | better-sqlite3 v13 jiragen ruwa Node-API sun sake gina — sake gudanar da `npm install` a tushen da `prepare:bundle` (yana tabbatar da abin da aka riga aka gina don dandamali na yanzu) |
| `ERR_DLOPEN_FAILED` don module na asali                          | Sake gudanar da `prepare:bundle` — yana kasawa da sauri lokacin da aka rasa aikin Node-API don dandamali na yanzu                                                                       |
| Taga ya bayyana babu komai akan Linux                            | Tabbatar da uwar garken Next.js a zahiri an ɗaure zuwa PORT (duba rajistan ayyukan `[Server]` )                                                                                         |
| macOS notarization stalls                                        | Tabbatar ana fitar da `APPLE_*` vars zuwa waje, ba kawai a cikin `.env` ba                                                                                                              |
| Windows SmartScreen                                              | Shiga tare da cert EV, ko masu amfani danna dama → "Gudu ko yaya"                                                                                                                       |
| Gwajin hayaki ya gaza tare da amfani da tashar jiragen ruwa      | Dakatar da kowane sabar dev na gida akan 20128 kafin gudanar da `electron:smoke:packaged`                                                                                               |

## Duba kuma

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Source: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Mataimaka: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
