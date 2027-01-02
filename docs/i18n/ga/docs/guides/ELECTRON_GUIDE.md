# Electron Desktop Guide (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Foinse na fírinne:** `electron/` spás oibre

cuireann OmniRoute feidhmchlár deisce tras-ardán ar fáil (Windows / macOS / Linux) tógtha ar**Electron** +** leictreon-thógálaí 26.18** . Scaipeann an aip deisce an freastalaí Next.js standalone mar phróiseas linbh, cuireann sé `BrowserWindow` in iúl air, agus cuireann sé tráidire córais, auto-updater, droichead IPC, agus bootstrap rúnda nialas-config leis.

## Ailtireacht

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

## Leaganacha

Deimhnithe ó `electron/package.json`:

| Pacáiste            | Leagan                                                      |
| ------------------- | ----------------------------------------------------------- |
| `electron`          | `^45.8.2`                                                   |
| `electron-builder`  | `^26.18.0`                                                  |
| `electron-updater`  | `^6.8.11`                                                   |
| `better-sqlite3`    | root `^13.0.3` (réamhthógann Nód-API — no Electron rebuild) |
| Leagan app          | `3.8.56`                                                    |
| Aitheantas na haipe | `online.omniroute.desktop`                                  |
| Ainm an táirge      | `OmniRoute`                                                 |

## Scripteanna ( root `package.json`)

| Script                            | Cuspóir                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run electron:dev`            | Tosaíonn `npm run dev` + ag fanacht le `localhost:20128` + Seolann Electron          |
| `npm run electron:build`          | Tógann Next.js ansin ritheann `electron-builder` don OS reatha                       |
| `npm run electron:build:win`      | Tógann sé suiteálaí Windows NSIS + iniompartha (x64)                                 |
| `npm run electron:build:mac`      | Tógann macOS DMG (Intel + Apple Silicon)                                             |
| `npm run electron:build:linux`    | Tógann sé Linux AppImage + DEB (x64 + arm64)                                         |
| `npm run electron:smoke:packaged` | Seolann dénártha pacáistithe agus probes `/login` do HTTP 200, ansin stopann sé síos |

Nochtann spás oibre `electron/` freisin:

- ritheann `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs`
- Tógann `npm run build:mac-x64` / `build:mac-arm64` — aon-áirse macOS
- Tógáil eolaire `npm run pack` — amháin le haghaidh tástála áitiúil (gan suiteálaí)

## Pacáistí ama rite roghnacha

Is féidir le tógálacha deasc cartlanna roghnacha ama rite a fhoilsiú in éineacht lena suiteálaithe. Tá `optional-packs.index.json` (faoi `resources/app` ar Windows agus Linux) sa phálasta freastalaí suiteáilte. Le haghaidh an iontráil `browser-runtime`, léigh `packs[].tarball` agus íoslódáil** an comhadainm cruinn sin ón eisiúint céanna** . I measc na n-ainmneacha cartlainne tá achoimre SHA-256 ; d'fhéadfadh cartlanna éagsúla a bheith ag teastáil le haghaidh tógála éagsúla. Coinnigh an t-ainm comhaid íosluchtaithe gan athrú.

Cóipeáil innéacs na haipe suiteáilte agus an chartlann roghnaithe in aon eolaire amháin, ansin bain úsáid as an CLI ón scaoileadh céanna:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

Taispeánann `packs list` staid na suiteála agus an fhíoraithe, ní ainm an chomhaid cartlainne. Roghnaíonn an t-innéacs cuachta an chartlann. Fíoraíonn an suiteáil a seiceálacha cartlainne roimh eastóscadh agus a shuimeanna seiceála pacáiste sula n-athshocraítear pacáiste suiteáilte. Léann sé comhaid áitiúla; ní íoslódálann sé cartlanna in easnamh. Atosaigh an feidhmchlár tar éis é a shuiteáil. Mura bhfuil aon sócmhainn chomhoiriúnaithe ag an scaoileadh, níl an pacáiste roghnach ar fáil trí shócmhainní an scaoileadh sin.

## Leagan Amach Eolaire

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

Tá an dá `main.js` agus `preload.js`** Comhaid CommonJS `.js`** , ní TypeScript. Is i `electron/types.d.ts` a mhaireann na clóscríobháin rindreálaí.

## Droichead IPC (`preload.js`)

Nochtann an réamhualach API bánliostaithe ar `window.electronAPI` ag baint úsáide as `contextBridge` le `contextIsolation: true` agus `nodeIntegration: false`.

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

Modhanna nochta:

| Glao rindreálaí                                                   | Cineál                          |
| ----------------------------------------------------------------- | ------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | agairt                          |
| `openExternal(url)`                                               | agairt                          |
| `getDataDir()`                                                    | agairt                          |
| `restartServer()`                                                 | agairt                          |
| `getAppVersion()`                                                 | agairt                          |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | agairt                          |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | seol                            |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | faigh ( diúscróir tuairisceáin) |

Filleann na cúntóirí glacadóireachta a** feidhm diúscartha** seachas a bheith ag brath ar `removeAllListeners` — cuireann sé seo cosc ar charnadh éisteoir nuair a athshuiteálann comhpháirteanna React.

## Saolré Freastalaí

sceitheann `main.js` an beart neamhspleách Next.js go díreach le ham rite Nód Electron chun neamhréiriú ABI modúl dúchais le Nód an chórais a sheachaint:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Buaicphointí:

- Déanann `waitForServer()` vótaíocht ar an URL suas le 30 s sula dtaispeánfar an fhuinneog (gan aon scáileán bán ar thús fuar).
- gabhann `stdio: "pipe"` stdout/stderr; astaíonn frásaí réidh (`Ready` / `listening`) `server-status: running` thar IPC.
- fanann `before-quit` suas le 5 s le haghaidh SIGTERM galánta (seicphointe WAL ) ansin cuireann SIGKILL.
- Stopann lascóir calafoirt sa tráidire (`20128`, `3000`, `8080`) agus atosaíonn sé an freastalaí, ansin athlódálann sé an BrowserWindow.

### An chéad chalafort eile saor in aisce (rogha an diúltaithe)

De réir réamhshocraithe iarrann an freastalaí leabaithe port `20128` agus stopann sé ann. Le `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (bratach gné atosú-riachtanach, réamhshocraithe as), déanann `20128` gnóthach an app iarracht `20129` a `20133`, ceann ag an am, agus úsáid a bhaint as an chéad cheann is féidir é a cheangal.

- **An áit a léitear an bhratach.** Is é CommonJS príomhphróiseas Electron agus cuireann sé tús leis an bhfreastalaí sula mbíonn aon bhunachar sonraí nó deais ann, mar sin léann sé an bhratach óna timpeallacht: timpeallacht an phróisis, `<DATA_DIR>/.env`, nó `<DATA_DIR>/server.env`. Ní léann an príomhphróiseas sáruithe ar phainéal na brataí; socraigh an athróg timpeallachta agus atosaigh an app. Níl aon spleáchas ar zod ag an aip pacáistithe, mar sin déantar an luach bratach agus na himeachtaí IPC a bhailíochtú de láimh i `electron/lib/localServerStartup.js` (cineál dian, raon calafoirt, cód teorann, comhartha meaitseála).
- **Ní áirítear ach ceangal deimhnithe.** Tuairiscíonn an fillteán freastalaí (`server-ws.mjs`) `listening` nó an earráid éiste leis an mblaosc thar chainéal IPC príobháideach, clibáilte le comhartha in aghaidh an iarracht a théann an bhlaosc tríd an timpeallacht (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Ní bhogann an bhlaosc go dtí an chéad phort eile ach amháin tar éis `EADDRINUSE` a thuairiscigh an leanbh gníomhach agus imeacht an linbh sin. Ní údaraíonn clár eile a fhreagraíonn `200` ar `20128` rud ar bith riamh: leanann an fhuinneog URL, tráidire, `port-changed`, `server-status`, `get-app-info` agus `PORT`/`OMNIROUTE_PORT` an fhreastalaí an calafort a dheimhnigh an leanbh gníomhach (agus a sheiceáil sláinte ar aghaidh).
- **Raon feidhme.** Mód áitiúil grafach leis an bport réamhshocraithe amháin. Coinníonn `PORT` nó `OMNIROUTE_PORT` sainráite , scoilt `API_PORT`/`DASHBOARD_PORT`, cianfhreastalaí, modh dev agus modh gan cheann an tosaithe aon-phoirt. Atosaíonn sé agus coinníonn lascóir an phoirt tráidire ag baint úsáide as an gcalafort deimhnithe agus ná déan cuardach arís. Níl aon aisíocaíocht randamach-port ann.
- **Nuair a bhíonn gach port gnóthach** (nó teipeann ar an gceangal ar chúis eile mar `EACCES`) taispeánann an aip bosca earráide agus scoireann sé seachas fuinneog a oscailt.
- **Bundles oidhreachta.** Ní féidir le beart nach dtuairiscíonn a `server-ws.mjs` a cheangal (tógálacha níos sine, nó `server.js` lom) port a dhearbhú, mar sin fanann an cuardach as agus is é an tosaithe an ceann oidhreachta.

## Bootstrap Rúnda nialais-config

Ar an gcéad seoladh, gineann an príomhphróiseas go huathoibríoch agus leanann sé de rún in easnamh:

| Rúnda                    | Foinse                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                        |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (diúltaíonn sé má tá creidiúintí criptithe ann cheana) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                        |

D'fhan sé go `<DATA_DIR>/server.env`. Tá rún ag `DATA_DIR` :

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` nó `~/.omniroute`
- macOS: `~/.omniroute`

## Cuardach comhaid comhshaoil

Sula sceitear an freastalaí, roghnóidh an príomhphróiseas (`readEnvFile()` in `electron/lib/envFileRules.js`).** aon** `.env` file: an chéad cheann díobh seo atá ann.

1. `$DATA_DIR/.env`, nuair atá `DATA_DIR` socraithe sa timpeallacht a seoladh an aip leis.
2. `<resolved DATA_DIR>/.env`, ag baint úsáide as na réamhshocruithe céanna atá thuas: `%APPDATA%\omniroute\.env` ar Windows, `$XDG_CONFIG_HOME/omniroute/.env` nó `~/.omniroute/.env` ar Linux agus macOS.
3. `.env` san eolaire oibre próisis, an fillteán a osclaíodh an app as.

Is féidir leis an gcéad dá gach athróg a shocrú. Leanann an tríú ceann an riail chéanna leis an líne ordaithe: ní féidir leis ach `REQUIRE_API_KEY` a shocrú (chun é a chasadh air), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` agus `FORCE_COLOR`. Nuair a bhíonn línte eile aige, ainmníonn teachtaireacht iad agus taispeánann sé an comhad chun iad a aistriú chuige. I mód gan ceann ní théann na hainmneacha ach chuig an loga. Má tá `DATA_DIR` ar cheann de na línte, scríobh conair iomlán an fhillteáin sin sa chomhad nua.

Ní léann an príomhphróiseas ach an comhad a roghnaigh sé; ní dhéantar iarrthóirí níos déanaí a chumasc isteach. Tógtar timpeallacht an fhreastalaí ansin leis an tosaíocht seo (an ceann is airde ar dtús):

1. Timpeallacht an phróisis Electron (athróga a fuarthas le hoidhreacht ó cibé seoladh an app).
2. An comhad `.env` roghnaithe.
3. `<DATA_DIR>/server.env` (na rúin bootstrap thuas).

Ní thagann luach folamh in ionad luach amháin ó leibhéal níos ísle riamh, mar sin fágann `JWT_SECRET=` i gcóip de `.env.example` an rún a shábháiltear in úsáid.

Gabhtar timpeallacht an phróisis nuair a thosaíonn an app, mar sin ní shroicheann sraith athróg córais nó timpeallachta úsáideora agus an app ag rith (lena n-áirítear cé go suíonn sé sa tráidire tar éis a fhuinneog a dhúnadh) an freastalaí go dtí go scorfar an app go hiomlán agus athsheoladh. Le haghaidh snaidhmeanna rite ar nós `CONTEXT_LENGTH_<PROVIDER>` (féach [Athróga Comhshaoil: fad comhthéacs an tsoláthraí](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), is fearr an comhad `.env`, ansin scor go hiomlán (tráidire,** Scoir** ) agus athsheoladh.

## Fuinneog & Tráidire

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, solas tráchta ag `{ x: 16, y: 16 }`.
- Windows/Linux: barra teidil dúchais.
- Íoslaghdaíonn an cnaipe dúnta don tráidire; tá an roghchlár tráidire** Oscail OmniRoute** ,** Oscail Painéal na nIonstraimí** (brabhsálaí seachtrach),** Port Freastalaí** fo-roghchlár,** Seiceáil le haghaidh Nuashonruithe** ,** Scoir** .

### Ag rith gan fhuinneog

Tosaigh an app le `--headless` chun a fhreastalaí a rith gan aon fhuinneog agus gan aon deilbhín tráidire. Ní osclaíonn sé brabhsálaí duit: oscail an painéal ag `http://127.0.0.1:20128`. Déanann `OMNIROUTE_HEADLESS=true` an painéal a mhúchadh freisin (féach [Mód Gan Cinn](./HEADLESS.md) ).

- **Scríobh go díreach `true`.** Glacann an freastalaí agus an CLI le `1`, `yes` agus `on` freisin. San aip, osclaíonn na luachanna sin an fhuinneog ar `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Socraigh é sa timpeallacht a sheoltar an app ó.** Sroicheann comhad `.env` an freastalaí ach ní shroicheann sé an fhuinneog, mar sin feictear an earráid chéanna, fiú le `true`.
- **Chun seiceáil go bhfuil sé ag rith,** oscailte `http://127.0.0.1:20128/api/monitoring/health`. Ní léiríonn seoladh an app arís rud ar bith.
- **Chun stop a chur leis,** bain úsáid as an teirminéal a thosaigh an app. Gan tráidire níl aon** Scoir** roghchlár, agus priontaí an app `Press Ctrl+C to terminate the process.` ann nuair a bhíonn a fhreastalaí réidh.

## Beartas Slándála Ábhar

Socraigh trí `session.defaultSession.webRequest.onHeadersReceived`. Treoracha suntasacha:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Cuireann mód Dev `'unsafe-eval'` le `script-src` amháin

## Nuashonrú uathoibríoch

Úsáideann sé `electron-updater` leis an soláthraí GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Imeachtaí curtha ar aghaidh chuig rindreálaí trí `update-status` IPC: `checking`, `available`, `not-available`, `downloading` ( le `percent`), `downloaded`, `error`
- Maraíonn `installUpdate()` an freastalaí ansin glaonna `autoUpdater.quitAndInstall()`
- Léimeadh i mód dev (`!app.isPackaged`)

## Tógáil Píblíne

1. `npm run build` → Next.js ina aonar i `.next/standalone`.
2. déanann `prepare-electron-standalone.mjs` → athchéimniú isteach i `.next/electron-standalone` agus athscríobhann sé cosáin iomlána taobh istigh `server.js` + `required-server-files.json` ionas gur féidir an beart a athlonnú.
3. pacáistí `electron-builder` `main.js`, `preload.js`, `node_modules`, agus `extraResources: { ../.next/electron-standalone → app }`.

### Suiteáil le scripteanna saolré díchumasaithe

Rith `npm ci --ignore-scripts` i `electron/`. Níl aon crúcaí suiteála ceadaithe ag an gcomhad glas deisce. Úsáideann an sreabhadh oibre scaoileadh an suiteáil fréimhe céanna saor ó script le haghaidh an neamhspleách roinnte agus an t-aischur in aghaidh an rádala, ansin hiodráitíonn roghanna ardáin roimh phacáistiú.

Éilíonn `prepare:bundle` an pacáiste céimnithe `better-sqlite3` agus an réamhthógáil Node-API don óstach. Le haghaidh tras-phacáistithe, socraigh `ELECTRON_TARGET_PLATFORM` agus `ELECTRON_TARGET_ARCHS` chun na spriocanna suiteálaithe a mheaitseáil. Úsáideann an scaoileadh Linux `linux` agus `x64,arm64` chun an dá réamhthógáil glibc a sheiceáil.

### Tóg spriocanna

| OS      | Spriocanna                                    |
| ------- | --------------------------------------------- |
| Windows | suiteálaí NSIS + iniompartha (x64)            |
| macOS   | DMG (Intel + arm64, tarraing go Feidhmchláir) |
| Linux   | AppImage + DEB (x64 + arm64)                  |

socruithe NSIS : `oneClick: false`, ligeann sé don úsáideoir an t-eolaire suiteála a roghnú, cruthaíonn sé aicearraí Deisce agus Roghchláir Tosaigh.

### eagrán Microsoft store

Tóg an x64 MSIX ar Windows. Tar éis an aip a chur in áirithe in Ionad Comhpháirtithe, cóipeáil ainm aitheantais an phacáiste, ainm idirdhealaithe an fhoilsitheora, agus ainm taispeána an fhoilsitheora ó shonraí aitheantais an aip. Agus na spleáchais fhréamh agus Electron suiteáilte, reáchtáil na horduithe seo ón bhfréamh repo i PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Céimníonn tógáil Store an beart aonair agus scríobhann sé an `.msix` go `.build/electron-store/`. Síníonn an Store an pacáiste a cuireadh isteach nuair nár soláthraíodh aon deimhniú sínithe. Athghin na híomhánna tíl tar éis íocón na haipe a athrú le `node scripts/build/generate-appx-tiles.mjs`.

Cumasaíonn pacáistí stórais an t-eagrán seo go huathoibríoch. Chun srianta Store a fheidhmiú i dtógáil deisce rialta, socraigh `OMNIROUTE_STORE_EDITION=1` nó `true` i dtimpeallacht phríomhphróisis Electron roimh é a sheoladh. Socraíonn an príomhphróiseas an t-eagrán dá fhreastalaí leabaithe. Úsáid `.env` nó `server.env` don bhratach seo agus an freastalaí á rith leis féin amháin.

Díchumasaíonn an t-eagrán Store autostart deisce, rialuithe MITM agus idircheapadh tráchta, an tollán scamallflared bainistithe (íoslódáil agus seoladh dénártha), agus an suiteálaí Tailscale. Fanann ngrok agus cliant Tailscale atá suiteáilte cheana féin ar fáil. Blocann sé gach iarratas chuig láimhseálaithe seirbhíse leabaithe faoi `/api/services`, scipeann sé tús le seirbhís leabaithe, agus marcálann sé nach bhfuil a gcuid samhlacha stóráilte ar fáil. Blocann sé sócháin freisin faoi `/api/local` (lainseálaithe seirbhíse áitiúla), `/api/vnc-session`, agus `/api/system/version`.

Insealbhaíonn an breiseán bloc eagrán Store margadh áit via `POST /api/plugins/marketplace/install` agus blocálann an cuardach nuashonraithe CLIProxyAPI ag `/api/version-manager/check-update` do gach modh HTTP a láimhseálann an polasaí bainistíochta, lena n-áirítear `GET`. Tá forlíontáin suiteáilte agus forlíontáin ó fhillteáin áitiúla fós ar fáil. Léann stádas áitiúil do cloudflared agus AgentBridge fós ar fáil. Diúltaíonn na scileanna ionsuite `eval_code` agus `execute_command` iarratais sula dtosaíonn siad ar choimeádán bosca gainimh.

I gcás ina bhfuil rialtán díchumasaithe, taispeánann an painéal "Níl ar fáil san eagrán Microsoft Store." in ionad ligean don ghníomh teip. Tá an fógra le feiceáil ar an gcárta Antigravity MITM, an tollán Cloudflare agus gníomhartha suiteála Tailscale, an Droichead Gníomhaire, an Cigire Tráchta agus na leathanaigh seirbhísí leabaithe, agus an bosca gainimh scileanna.

Seachadann an Microsoft Store nuashonruithe app. Scipeann an painéal cuardaigh ar scaoileadh agus folaíonn sé a bhratach nuashonraithe agus an nasc íoslódála. [Polasaithe Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Folaíonn an painéal na cártaí comhpháirtíochta freisin ar an leathanach baile (Kimi, Tátal níos saoire agus OmniCopilot) agus an réamhshocrú Códaithe Kimi ar an leathanach Combos.

San eagrán Store, teastaíonn nasc gníomhach don soláthraí comhfhreagrach le haghaidh cuardaigh leagan uathoibríoch do Claude Code, GitHub Copilot CLI, agus Codex CLI Athnuachan staitisticí an tsoláthraí OpenRouter ar éileamh, agus scipeann warmup samhail-chatalóg tosaithe an AI Horde athnuachan beo. Úsáideann na roghnóirí teanga deais agus doiciméadúcháin bratacha pacáistithe, agus díchumasaíonn braite réimír domhanda npm fógra nuashonraithe npm.

#### Ag tógáil an .msix

Nuair a bheidh an sreabhadh oibre ar bhrainse réamhshocraithe an stór, oscail** Gníomhartha → Tógáil Microsoft Store MSIX → Rith sreabhadh oibre** . Cóipeáil na luachanna ó d'aipeanna** Bainistíocht táirge → Aitheantas táirge** leathanach san Ionad Comhpháirtithe.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Nuair a éiríonn leis an rith, íoslódáil `omniroute-store-msix` ó** Déantáin** . Tá an x64 `.msix` gan síniú ann agus coinnítear é ar feadh trí lá.

## Tógáil Pacáilte Tástáil Smoke

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Auto-aimsíonn an dénártha pacáistithe i `electron/dist-electron/` don ardán reatha.
- Seoltar le heolairí scoite `HOME`/`APPDATA`/`XDG_*` ionas nach ndéanann sé teagmháil le sonraí forbróra.
- Vótaí `http://127.0.0.1:20128/login` do HTTP 200 laistigh de 45 s.
- Uaireadóirí stderr/stdout le haghaidh patrúin marfach (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, etc .).
- Fanann sé 2 s d'am rite cobhsaí tar éis ullmhachta, eisíonn sé SIGTERM ansin agus fanfaidh sé go mbeidh an calafort saor.
- I CI, téann `--no-sandbox --disable-gpu` (agus `--disable-dev-shm-usage` ar Linux) go huathoibríoch.

Sáraíonn Env: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Síniú Cóid

dhéanann `electron/package.json`** nach bhfuil** dintiúir síniú sreinge go díreach. Cuir ar aghaidh iad trí env vars go `electron-builder`:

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

Tá síniú AppImage roghnach — set `LINUX_GPG_KEY` má tá tú ag síniú.

## Dáileadh

Artifacts i dtír i `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Foilsítear eisiúintí chuig GitHub Releases (`cheaper-inference/OmniRoute`), agus is é sin freisin an áit a seiceálann `electron-updater` le haghaidh leaganacha nua.

## Fabhtcheartú

| Siomptóim                                                       | Deisigh                                                                                                                                                                  |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Cannot find module 'better-sqlite3'` tar éis Electron bump mór | déanann better-sqlite3 v13 longa Nód-API réamhthógáil — athreáchtáil `npm install` ag an bhfréamh agus `prepare:bundle` (deimhníonn sé an réamhthógáil don ardán reatha) |
| `ERR_DLOPEN_FAILED` don mhodúl dúchais                          | Reáchtáil `prepare:bundle` — teipeann air go tapa nuair atá réamhthógáil Node-API don ardán reatha in easnamh                                                            |
| Tá an chuma ar an bhfuinneog bán ar Linux                       | Deimhnigh freastalaí Next.js i ndáiríre faoi cheangal PORT (seiceáil logaí `[Server]` )                                                                                  |
| stallaí notarization macOS                                      | Cinntigh go ndéantar `APPLE_*` vars a onnmhairiú, ní hamháin i `.env`                                                                                                    |
| rabhadh Windows SmartScreen                                     | Sínigh le EV cert, nó cliceáil ar dheis ag úsáideoirí → "Rith ar aon nós"                                                                                                |
| Teipeann ar thástáil deataigh leis an bport-in-úsáide           | Stop aon fhreastalaí dev áitiúil ar 20128 roimh rith `electron:smoke:packaged`                                                                                           |

## Féach Chomh maith leis sin

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Foinse: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Cúntóirí: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
