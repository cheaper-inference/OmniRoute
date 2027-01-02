# Electron Desktop Guide (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Tõe allikas:** `electron/` tööruum

OmniRoute tarnib platvormideülese töölauarakenduse (Windows / macOS / Linux), mis on ehitatud**Electron 45** +** elektronehitaja 26.18** . Töölauarakendus loob Next.js eraldiseisva serveri alamprotsessina, osutab sellele `BrowserWindow` ja lisab süsteemisalve, automaatse värskendaja, IPC silla ja nullkonfiguratsiooniga salajase alglaadimise.

## Arhitektuur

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

## Versioonid

`electron/package.json` poolt kinnitatud:

| pakett             | Versioon                                                             |
| ------------------ | -------------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                            |
| `electron-builder` | `^26.18.0`                                                           |
| `electron-updater` | `^6.8.11`                                                            |
| `better-sqlite3`   | juur `^13.0.3` (Node-API eelehitab — ilma Electron ümberehitamiseta) |
| Rakenduse versioon | `3.8.56`                                                             |
| Rakenduse ID       | `online.omniroute.desktop`                                           |
| Toote nimi         | `OmniRoute`                                                          |

## Skriptid (root `package.json`)

| Skript                            | Eesmärk                                                                                 |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Käivitab `npm run dev` + ootab `localhost:20128` + käivitab Electron                    |
| `npm run electron:build`          | Ehitab Next.js seejärel käivitab `electron-builder` praeguse OS jaoks                   |
| `npm run electron:build:win`      | Ehitab Windows NSIS installerit + portable (x64)                                        |
| `npm run electron:build:mac`      | Ehitab macOS DMG (Intel + Apple Silicon)                                                |
| `npm run electron:build:linux`    | Ehitab Linux AppImage + DEB (x64 + arm64)                                               |
| `npm run electron:smoke:packaged` | Käivitab pakitud kahendfaili ja proovib `/login` HTTP 200 jaoks, seejärel lülitub välja |

`electron/` tööala paljastab ka:

- `npm run prepare:bundle` — käivitab `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — ühekaarelised macOS järgud
- `npm run pack` — ainult kataloogi ehitamine kohalikuks testimiseks (installer puudub)

## Valikulised käitusaja paketid

Töölauajärgud võivad koos installijatega avaldada valikulisi käitusaegseid arhiive. Installitud serveri kasulik koormus sisaldab `optional-packs.index.json` ( `resources/app` all Windows ja Linux puhul). `browser-runtime` -kirje jaoks lugege `packs[].tarball` ja laadige alla** see täpne failinimi samast versioonist** . Arhiivinimed sisaldavad SHA-256 kokkuvõtet; erinevad konstruktsioonid võivad vajada erinevaid arhiive. Hoidke allalaaditud failinimi muutmata.

Kopeerige installitud rakenduse register ja valitud arhiiv ühte kataloogi, seejärel kasutage sama versiooni CLI :

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` kuvab installi- ja kinnitusoleku, mitte arhiivi failinime. Komplekteeritud register valib arhiivi. Installimine kontrollib oma arhiivi kontrollsummat enne ekstraktimist ja pakettide kontrollsummasid enne installitud paketi asendamist. See loeb kohalikke faile; see ei laadi alla puuduvaid arhiive. Pärast installimist taaskäivitage rakendus. Kui versioonil pole ühtki vastavat vara, pole valikuline pakett selle versiooni varade kaudu saadaval.

## Kataloogi paigutus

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

Nii `main.js` kui `preload.js` on**CommonJS `.js` failid** , mitte TypeScript. Renderdajapoolsed tüübid on `electron/types.d.ts`.

## IPC sild (`preload.js`)

Eellaadimine paljastab `window.electronAPI` lubatud loendis oleva API, kasutades `contextBridge` koos `contextIsolation: true` ja `nodeIntegration: false`.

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

Avatud meetodid:

| Renderdaja kõne                                                   | Tüüp                              |
| ----------------------------------------------------------------- | --------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | kutsuda                           |
| `openExternal(url)`                                               | kutsuda                           |
| `getDataDir()`                                                    | kutsuda                           |
| `restartServer()`                                                 | kutsuda                           |
| `getAppVersion()`                                                 | kutsuda                           |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | kutsuda                           |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | saata                             |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | vastu võtma (tagastab prügikasti) |

Vastuvõtvad abilised tagastavad a** kõrvaldamise funktsioon** `removeAllListeners` — tuginemise asemel hoiab see ära kuulajate kuhjumise React komponentide uuesti paigaldamisel.

## Serveri elutsükkel

`main.js` loob Next.js eraldiseisva paketi otse Electron Node käitusajaga, et vältida algmooduli ABI mittevastavust süsteemisõlmega:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Tähtsündmused:

- `waitForServer()` küsitleb URL kuni 30 s enne akna näitamist (külmkäivitamisel tühja ekraani pole).
- `stdio: "pipe"` lööb stdout/stderr; valmis fraasid (`Ready` / `listening`) kiirgavad `server-status: running` üle IPC.
- `before-quit` ootab graatsilist SIGTERM (WAL kontrollpunkt) kuni 5 sekundit, seejärel saadab SIGKILL.
- Salves olev pordi vahetaja (`20128`, `3000`, `8080`) peatab ja taaskäivitab serveri ning laadib seejärel BrowserWindow uuesti.

### Järgmine vaba port (lubamine)

Vaikimisi küsib sisseehitatud server porti `20128` ja peatub seal. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (taaskäivitamise nõutav funktsioonilipp, vaikimisi välja lülitatud) paneb hõivatud `20128` rakenduse proovima ükshaaval `20129` kuni `20133` ja kasutama esimest, mida see suudab siduda.

- **Kus lippu loetakse.** Electron põhiprotsess on CommonJS ja see käivitab serveri enne andmebaasi või armatuurlaua olemasolu, seega loeb see lipu oma keskkonnast: protsessikeskkond, `<DATA_DIR>/.env` või `<DATA_DIR>/server.env`. Põhiprotsess ei loe armatuurlaua lipu tühistamist; määrake keskkonnamuutuja ja taaskäivitage rakendus. Pakendatud rakendusel puudub Zod-sõltuvus, seega kontrollitakse lipu väärtust ja IPC -sündmusi käsitsi `electron/lib/localServerStartup.js` (range tüüp, pordivahemik, piiratud kood, sobiv tunnus).
- **Loeb ainult kinnitatud sidumine.** Serveri ümbris (`server-ws.mjs`) teatab kestale `listening` või kuulamisveast privaatse IPC kanali kaudu, mis on märgistatud katsepõhise märgiga, et kest läbib keskkonda (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Kest liigub järgmisse porti alles pärast aktiivse lapse teatatud `EADDRINUSE` ja selle lapse väljumist. Teine programm, mis vastab `20128` -le `200`, ei luba kunagi midagi: aken URL, salv, `port-changed`, `server-status`, `get-app-info` ja serveri `PORT`/`OMNIROUTE_PORT` järgivad porti, mille aktiivne laps kinnitas (ja läbis tervisekontrolli).
- **Ulatus.** Kohalik graafiline režiim ainult vaikepordiga. Eksplitsiitne `PORT` või `OMNIROUTE_PORT`, jagatud `API_PORT`/`DASHBOARD_PORT`, kaugserver, arendajarežiim ja peata režiim hoiavad ühe pordiga käivitamist. Taaskäivitub ja salve pordi vahetaja kasutab kinnitatud porti ega otsi enam kunagi. Juhusliku pordi varuvaru ei ole.
- **Kui iga sadam on hõivatud** (või sidumine ebaõnnestub mõnel muul põhjusel, näiteks `EACCES`) kuvab rakendus veakasti ja sulgeb akna avamise asemel.
- **Pärandpaketid.** Kimp, mille `server-ws.mjs` ei teata oma sidumisest (vanemad järgud või tühi `server.js`), ei saa porti kinnitada, seega jääb otsing välja ja käivitus on pärand.

## Nullkonfiguratsiooniga salajane alglaadimine

Esmakordsel käivitamisel genereeritakse põhiprotsess automaatselt ja puuduvad saladused:

| Saladus                  | Allikas                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                 |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (keeldub, kui krüptitud krediit on juba olemas) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                 |

Püsis kuni `<DATA_DIR>/server.env`. `DATA_DIR` lahendab:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` või `~/.omniroute`
- macOS: `~/.omniroute`

## Keskkonnafailide otsing

Enne serveri loomist valib põhiprotsess (`readEnvFile()` in `electron/lib/envFileRules.js`).** üks** `.env`-fail: esimene neist, mis on olemas.

1. `$DATA_DIR/.env`, kui `DATA_DIR` on määratud keskkonnas, millega rakendus käivitati.
2. `<resolved DATA_DIR>/.env`, kasutades samu vaikeväärtusi nagu ülal: `%APPDATA%\omniroute\.env` Windows, `$XDG_CONFIG_HOME/omniroute/.env` või `~/.omniroute/.env` puhul Linux ja macOS.
3. `.env` protsessi töökataloogis, kaust, millest rakendus avati.

Esimesed kaks saavad määrata iga muutuja. Kolmas järgib sama reeglit nagu käsurida: see saab määrata ainult `REQUIRE_API_KEY` (selle sisselülitamiseks), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` ja `FORCE_COLOR`. Kui sellel on muid ridu, annab teade neile nimed ja kuvab faili, kuhu need teisaldada. Peata režiimis lähevad nimed ainult logisse. Kui üks ridadest on `DATA_DIR`, kirjutage uude faili selle kausta täielik tee.

Põhiprotsess loeb ainult valitud faili; hilisemaid kandidaate ei liideta. Seejärel luuakse serverikeskkond järgmise prioriteediga (kõrgeim enne):

1. Electron protsessikeskkond (muutujad, mis on päritud sellest, mis rakenduse käivitas).
2. Valitud `.env` fail.
3. `<DATA_DIR>/server.env` (ülaltoodud alglaadimissaladused).

Tühi väärtus ei asenda kunagi madalama taseme väärtust, nii et `JWT_SECRET=` `.env.example` koopias jätab salvestatud saladuse kasutusse.

Protsessikeskkond jäädvustatakse rakenduse käivitumisel, nii et süsteemi- või kasutajakeskkonna muutuja, mis on seatud rakenduse töötamise ajal (sealhulgas siis, kui see asub salves pärast selle akna sulgemist), ei jõua serverisse enne, kui rakendus on täielikult välja lülitatud ja uuesti käivitatud. Käitusaja nuppude (nt `CONTEXT_LENGTH_<PROVIDER>` jaoks (vt [Keskkonnamuutujad: Pakkuja konteksti pikkus](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ) eelistage `.env` faili, seejärel sulgege täielikult (salv,** Lõpeta** ) ja taaskäivitage.

## Aken ja salv

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, valgusfoor `{ x: 16, y: 16 }` juures.
- Windows/Linux: omapärane tiitliriba.
- Sulgemisnupp minimeerib salve; salve menüüs on** Ava OmniRoute** ,** Avage armatuurlaud** (väline brauser),** Serveri port** alammenüü,** Kontrollige värskendusi** ,** Lõpeta** .

### Jookseb ilma aknata

Käivitage rakendus `--headless`, et käivitada selle server ilma akna ja salveikoonita. See ei ava teie eest brauserit: avage armatuurlaud aadressil `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` lülitab ka armatuurlaua välja (vt [Peata režiim](./HEADLESS.md) ).

- **Kirjutage täpselt `true`.** Server ja CLI aktsepteerivad ka `1`, `yes` ja `on`. Rakenduses avavad need väärtused akna `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Määrake see keskkonnas, kust rakendus käivitatakse.** `.env`-fail jõuab serverisse, kuid mitte aknasse, seega kuvatakse sama viga isegi `true` puhul.
- **Et kontrollida, kas see töötab,** avage `http://127.0.0.1:20128/api/monitoring/health`. Rakenduse uuesti käivitamine ei näita midagi.
- **Et seda peatada,** kasutage terminali, mis käivitas rakenduse. Ilma kandikuta pole** Lõpeta** menüü ja rakendus prindib `Press Ctrl+C to terminate the process.` sinna, kui selle server on valmis.

## Sisu turvapoliitika

Seadista `session.defaultSession.webRequest.onHeadersReceived` kaudu. Märkimisväärsed juhised:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Arendusrežiim lisab `'unsafe-eval'` ainult `script-src` le

## Automaatne värskendus

Kasutab `electron-updater` koos GitHub pakkujaga (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- `update-status` IPC kaudu renderdajale edastatud sündmused: `checking`, `available`, `not-available`, `downloading` (koos `percent`), `downloaded`, `error`
- `installUpdate()` tapab serveri ja seejärel kutsub `autoUpdater.quitAndInstall()`
- Arendusrežiimis vahele jäetud (`!app.isPackaged`)

## Ehitage torujuhe

1. `npm run build` → Next.js eraldiseisev `.next/standalone`.
2. `prepare-electron-standalone.mjs` → lavastab uuesti `.next/electron-standalone` -ks ja kirjutab ümber `server.js` + `required-server-files.json` sees olevad absoluutsed teed, nii et kogum on ümberpaigutav.
3. `electron-builder` paketid `main.js`, `preload.js`, `node_modules` ja `extraResources: { ../.next/electron-standalone → app }`.

### Installige, kui elutsükli skriptid on keelatud

Käivitage `npm ci --ignore-scripts` `electron/`. Töölaua lukustusfailil pole kinnitatud installikonkse. Väljalaske töövoog kasutab sama skriptivaba juurinstalli nii jagatud eraldiseisva kui ka jooksja kohta käiva varu jaoks, seejärel hüdreerib platvormi valikulisi elemente enne pakkimist.

`prepare:bundle` nõuab etapiviisilist `better-sqlite3` paketti ja hosti jaoks Node-API eelehitust. Ristpakendamiseks määrake `ELECTRON_TARGET_PLATFORM` ja `ELECTRON_TARGET_ARCHS`, et need vastaksid installija eesmärkidele. Linux väljalase kasutab `linux` ja `x64,arm64` mõlema glibc eelehituse kontrollimiseks.

### Ehitage sihtmärke

| OS      | Sihtmärgid                                     |
| ------- | ---------------------------------------------- |
| Windows | NSIS installer + portable (x64)                |
| macOS   | DMG (Intel + arm64, rakendustesse lohistamine) |
| Linux   | AppImage + DEB (x64 + arm64)                   |

NSIS sätted: `oneClick: false`, võimaldab kasutajal valida installikataloogi, loob töölaua ja Start-menüü otseteed.

### Microsoft Store'i väljaanne

Ehitage x64 MSIX Windows. Pärast rakenduse broneerimist partnerkeskuses kopeerige rakenduse identiteedi üksikasjadest paketi identiteedi nimi, väljaandja eristav nimi ja väljaandja kuvatav nimi. Kui juur- ja Electron sõltuvused on installitud, käivitage need käsud PowerShell repo juurtest.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store build etapil eraldiseisva paketi ja kirjutab `.msix` `.build/electron-store/`. Kauplus allkirjastab esitatud paki, kui allkirjastamissertifikaati ei esitatud. Pärast rakenduse ikooni muutmist `node scripts/build/generate-appx-tiles.mjs`-ga taasgenereerige paanipildid.

Poepaketid lubavad selle väljaande automaatselt. Poepiirangute kasutamiseks tavalises töölauajärgus määrake enne käivitamist Electron põhiprotsessikeskkonnas `OMNIROUTE_STORE_EDITION=1` või `true`. Põhiprotsess määrab väljaande oma manustatud serveri jaoks. Kasutage selle lipu jaoks `.env` või `server.env` ainult siis, kui server töötab iseseisvalt.

Store'i väljaanne keelab töölaua automaatse käivituse, MITM ja liikluse pealtkuulamise juhtnupud, hallatava pilvepõletiku tunneli (binaarne allalaadimine ja käivitamine) ja Tailscale -installeri. ngrok ja juba installitud Tailscale -klient jäävad kättesaadavaks. See blokeerib kõik päringud manustatud teenusekäsitlejatele `/api/services` all, jätab manustatud teenuse automaatse käivituse vahele ja märgib nende salvestatud mudelid kättesaamatuks. Samuti blokeerib see mutatsioonid `/api/local` (kohalike teenuste käivitajad), `/api/vnc-session` ja `/api/system/version` all.

Store'i väljaanne blokeerib pistikprogrammide turupaiga installimised `POST /api/plugins/marketplace/install` kaudu ja blokeerib CLIProxyAPI värskenduste otsingu saidil `/api/version-manager/check-update` iga halduspoliitikaga käsitletava HTTP meetodi jaoks, sealhulgas `GET`. Installitud pistikprogrammid ja pistikprogrammid kohalikest kaustadest jäävad kättesaadavaks. Kohalikud olekulugemised pilvflaredi ja AgentBridge jaoks jäävad kättesaadavaks. Sisseehitatud oskused `eval_code` ja `execute_command` lükkavad taotlused tagasi enne liivakasti konteineri käivitamist.

Kui juhtelement on keelatud, kuvatakse armatuurlaual teade "Pole saadaval Microsoft Store'i väljaandes". selle asemel, et lasta toimingul ebaõnnestuda. Märguanne kuvatakse Antigravity MITM kaardil, Cloudflare tunneli ja Tailscale installitoimingutel, Agent Bridge'i, liiklusinspektori ja manustatud teenuste lehtedel ning oskuste liivakastis.

Microsoft pood pakub rakenduste värskendusi. Armatuurlaud jätab väljalaskeotsingud vahele ning peidab oma värskendusbänneri ja allalaadimislingi. [Microsoft poe eeskirjad](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Armatuurlaud peidab ka avalehel olevad partnerkaardid (Kimi, Cheaper Inference ja OmniCopilot) ning Combos lehel eelseadistatud Kimi Coding.

Poe väljaandes nõuavad Claude Code, GitHub Copilot CLI ja Codex CLI automaatsed versiooniotsingud vastava teenusepakkuja jaoks aktiivset ühendust. OpenRouter pakkuja statistikat värskendatakse nõudmisel ja käivitusmudelite kataloogi soojendus jätab reaalajas AI Horde värskenduse vahele. Armatuurlaud ja dokumentatsiooni keelevalijad kasutavad pakitud lippe ja npm globaalse prefiksi tuvastamine keelab npm-i värskendusteatise.

#### Faili .msix ehitamine

Kui töövoog on hoidla vaikeharus, avage** Toimingud → Ehitage Microsoft Salvesta MSIX → Käitage töövoogu** . Kopeerige väärtused oma rakendusest** Tootehaldus → Toote identiteet** leht partnerkeskuses.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Kui jooksmine õnnestub, laadige `omniroute-store-msix` alla aadressilt** Artefaktid** . See sisaldab allkirjastamata x64 `.msix` ja seda säilitatakse kolm päeva.

## Suitsutestimise pakitud komplekt

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Avastab automaatselt praeguse platvormi jaoks `electron/dist-electron/` pakitud binaarfaili.
- Käivitatakse isoleeritud `HOME`/`APPDATA`/`XDG_*` kataloogidega, nii et see ei puuduta arendaja andmeid.
- Küsitlused `http://127.0.0.1:20128/login` jaoks HTTP 200 45 sekundi jooksul.
- Kellad stderr/stdout saatuslike mustrite jaoks (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` jne).
- Pärast valmisolekut ootab 2 s stabiilset käitusaega, siis väljastab SIGTERM ja ootab pordi vabanemist.
- Kui CI, möödub automaatselt `--no-sandbox --disable-gpu` (ja `--disable-dev-shm-usage` Linux puhul).

Env alistab: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Koodi allkirjastamine

`electron/package.json` teeb** mitte** otse allkirjastamise volikirjad. Edastage need env varsi kaudu `electron-builder` le:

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

AppImage allkirjastamine on valikuline. — määrake allkirjastamisel `LINUX_GPG_KEY`.

## Levitamine

Artefaktid maanduvad `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Väljalasked avaldatakse GitHub Releases (`cheaper-inference/OmniRoute`), kus `electron-updater` kontrollib ka uusi versioone.

## Veaotsing

| Sümptom                                                              | Parandage                                                                                                                                                 |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` pärast Electron suurt põrutust | better-sqlite3 v13 tarnib Node-API eelehitused — käivitab uuesti `npm install` juurtes ja `prepare:bundle` (see kontrollib praeguse platvormi eelehitust) |
| `ERR_DLOPEN_FAILED` algmooduli jaoks                                 | Käivitage `prepare:bundle` — uuesti see ebaõnnestub kiiresti, kui praeguse platvormi Node-API eelehitus puudub                                            |
| Zqa aken on Linux                                                    | Kinnitage, Next.js server on tegelikult PORT ga seotud (kontrollige `[Server]` logisid)                                                                   |
| macOS notariaalse kinnituse kioskites                                | Veenduge, `APPLE_*` varsid eksporditaks, mitte ainult `.env`                                                                                              |
| Windows SmartScreen hoiatus                                          | Allkirjastage EV sertifikaadiga või paremklõpsake kasutajal → "Käivita ikkagi"                                                                            |
| Kasutatava pordi korral suitsutest ebaõnnestub                       | Enne `electron:smoke:packaged` käivitamist peatage 20128. aastal mis tahes kohalik arendusserver                                                          |

## Vaata ka

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Allikas: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Abilised: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
