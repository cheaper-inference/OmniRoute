# Electron Desktop Guide (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **సత్యానికి మూలం:** `electron/` కార్యస్థలం

OmniRoute ఒక క్రాస్-ప్లాట్ఫారమ్ డెస్క్టాప్ యాప్ను (Windows / macOS / Linux) నిర్మించింది**Electron 45** +** ఎలక్ట్రాన్-బిల్డర్ 26.18** . డెస్క్టాప్ యాప్ Next.js స్వతంత్ర సర్వర్ను చైల్డ్ ప్రాసెస్గా రూపొందిస్తుంది, దాని వద్ద `BrowserWindow` ని చూపుతుంది మరియు సిస్టమ్ ట్రే, ఆటో-అప్డేటర్, IPC బ్రిడ్జ్ మరియు జీరో-కాన్ఫిగర్ రహస్య బూట్స్ట్రాప్ను జోడిస్తుంది.

## ఆర్కిటెక్చర్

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

## సంస్కరణలు

`electron/package.json` నుండి ధృవీకరించబడింది:

| ప్యాకేజీ           | వెర్షన్                                                     |
| ------------------ | ----------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                   |
| `electron-builder` | `^26.18.0`                                                  |
| `electron-updater` | `^6.8.11`                                                   |
| `better-sqlite3`   | రూట్ `^13.0.3` (నోడ్-API ప్రీబిల్డ్ — నో Electron రీబిల్డ్) |
| యాప్ వెర్షన్       | `3.8.56`                                                    |
| యాప్ ఐడి           | `online.omniroute.desktop`                                  |
| ఉత్పత్తి పేరు      | `OmniRoute`                                                 |

## స్క్రిప్ట్లు (రూట్ `package.json`)

| స్క్రిప్ట్                        | ప్రయోజనం                                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` + ప్రారంభమవుతుంది `localhost:20128` + కోసం వేచి ఉంది Electron లాంచ్ అవుతుంది      |
| `npm run electron:build`          | Next.js నిర్మిస్తుంది, ఆపై ప్రస్తుత OS కోసం `electron-builder` అమలు చేస్తుంది                   |
| `npm run electron:build:win`      | Windows NSIS ఇన్స్టాలర్ + పోర్టబుల్ (x64)ని రూపొందిస్తుంది                                      |
| `npm run electron:build:mac`      | macOS DMG (ఇంటెల్ + ఆపిల్ సిలికాన్)ని నిర్మిస్తుంది                                             |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64)ని నిర్మిస్తుంది                                              |
| `npm run electron:smoke:packaged` | HTTP 200 కోసం ప్యాక్ చేయబడిన బైనరీ మరియు ప్రోబ్స్ `/login` లాంచ్ చేస్తుంది, ఆపై మూసివేయబడుతుంది |

`electron/` కార్యస్థలం కూడా బహిర్గతం చేస్తుంది:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` ని నడుపుతుంది
- `npm run build:mac-x64` / `build:mac-arm64` — సింగిల్-ఆర్చ్ macOS బిల్డ్లు
- `npm run pack` — డైరెక్టరీ-లోకల్ టెస్టింగ్ కోసం మాత్రమే బిల్డ్ (ఇన్స్టాలర్ లేదు)

## ఐచ్ఛిక రన్టైమ్ ప్యాక్లు

డెస్క్టాప్ బిల్డ్లు వాటి ఇన్స్టాలర్లతో పాటు ఐచ్ఛిక రన్టైమ్ ఆర్కైవ్లను ప్రచురించగలవు. ఇన్స్టాల్ చేయబడిన సర్వర్ పేలోడ్లో `optional-packs.index.json` ఉంది ( Windows మరియు Linux లో `resources/app` కింద). `browser-runtime` ఎంట్రీ కోసం, `packs[].tarball` చదివి డౌన్లోడ్ చేయండి** అదే విడుదల నుండి ఖచ్చితమైన ఫైల్ పేరు** . ఆర్కైవ్ పేర్లలో SHA-256 డైజెస్ట్ ఉంటుంది; వేర్వేరు నిర్మాణాలకు వేర్వేరు ఆర్కైవ్లు అవసరం కావచ్చు. డౌన్లోడ్ చేసిన ఫైల్ పేరును మార్చకుండా ఉంచండి.

ఇన్స్టాల్ చేయబడిన యాప్ ఇండెక్స్ మరియు ఎంచుకున్న ఆర్కైవ్ను ఒక డైరెక్టరీలోకి కాపీ చేసి, అదే విడుదల నుండి CLI ఉపయోగించండి:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` సంస్థాపన మరియు ధృవీకరణ స్థితిని ప్రదర్శిస్తుంది, ఆర్కైవ్ ఫైల్ పేరు కాదు. బండిల్ చేయబడిన సూచిక ఆర్కైవ్ను ఎంచుకుంటుంది. ఇన్స్టాలేషన్ దాని ఆర్కైవ్ చెక్సమ్ను వెలికితీసే ముందు మరియు దాని ప్యాకేజీ చెక్సమ్లను ఇన్స్టాల్ చేసిన ప్యాక్ను భర్తీ చేయడానికి ముందు ధృవీకరిస్తుంది. ఇది స్థానిక ఫైళ్లను చదువుతుంది; అది తప్పిపోయిన ఆర్కైవ్లను డౌన్లోడ్ చేయదు. ఇన్స్టాలేషన్ తర్వాత అప్లికేషన్ను రీస్టార్ట్ చేయండి. విడుదలకు సరిపోలే ఆస్తి లేకుంటే, ఆ విడుదల ఆస్తుల ద్వారా ఐచ్ఛిక ప్యాక్ అందుబాటులో ఉండదు.

## డైరెక్టరీ లేఅవుట్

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

`main.js` మరియు `preload.js` రెండూ ఉన్నాయి**CommonJS `.js` ఫైళ్లు** , TypeScript కాదు. రెండరర్ వైపు టైపింగ్లు `electron/types.d.ts` లో ఉన్నాయి.

## IPC వంతెన (`preload.js`)

ప్రీలోడ్ `contextIsolation: true` మరియు `nodeIntegration: false` తో `contextBridge` ఉపయోగించి `window.electronAPI` లో వైట్లిస్ట్ చేయబడిన API బహిర్గతం చేస్తుంది.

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

బహిర్గత పద్ధతులు:

| రెండరర్ కాల్                                                      | టైప్ చేయండి                      |
| ----------------------------------------------------------------- | -------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | ఆవాహన చేయండి                     |
| `openExternal(url)`                                               | ఆవాహన చేయండి                     |
| `getDataDir()`                                                    | ఆవాహన చేయండి                     |
| `restartServer()`                                                 | ఆవాహన చేయండి                     |
| `getAppVersion()`                                                 | ఆవాహన చేయండి                     |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | ఆవాహన చేయండి                     |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | పంపండి                           |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | స్వీకరించు (రిటర్న్స్ డిస్పోజర్) |

స్వీకరించే సహాయకులు తిరిగి ఎ** డిస్పోజర్ ఫంక్షన్** `removeAllListeners` — పై ఆధారపడకుండా ఇది React కాంపోనెంట్లను రీమౌంట్ చేసినప్పుడు శ్రోతల సంచితాన్ని నిరోధిస్తుంది.

## సర్వర్ జీవితచక్రం

సిస్టమ్ నోడ్తో స్థానిక-మాడ్యూల్ ABI అసమతుల్యతను నివారించడానికి`main.js` నేరుగా Electron నోడ్ రన్టైమ్తో Next.js స్వతంత్ర బండిల్ను ఉత్పత్తి చేస్తుంది:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

ముఖ్యాంశాలు:

- `waitForServer()` విండోను చూపించే ముందు 30 సెకన్ల వరకు URL పోల్ చేస్తుంది (కోల్డ్ స్టార్ట్లో ఖాళీ స్క్రీన్ లేదు).
- `stdio: "pipe"` stdout/stderr ని సంగ్రహిస్తుంది; సిద్ధంగా ఉన్న పదబంధాలు (`Ready` / `listening`) IPC కంటే `server-status: running` విడుదల చేస్తాయి.
- `before-quit` ఆకర్షణీయమైన SIGTERM (WAL చెక్పాయింట్) కోసం 5 సెకన్ల వరకు వేచి ఉండి, ఆపై SIGKILL పంపుతుంది.
- ట్రేలోని పోర్ట్ స్విచ్చర్ (`20128`, `3000`, `8080`) ఆపి సర్వర్ని పునఃప్రారంభించి, ఆపై BrowserWindow ని మళ్లీ లోడ్ చేస్తుంది.

### తదుపరి ఉచిత పోర్ట్ (ఆప్ట్-ఇన్)

డిఫాల్ట్గా పొందుపరిచిన సర్వర్ పోర్ట్ `20128` కోసం అడుగుతుంది మరియు అక్కడ ఆగిపోతుంది. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (పునఃప్రారంభించాల్సిన ఫీచర్ ఫ్లాగ్, డిఫాల్ట్ ఆఫ్)తో, బిజీగా ఉన్న `20128` యాప్ను `20129` `20133` కి ఒకదానికొకటి ప్రయత్నించేలా చేస్తుంది మరియు అది బైండ్ చేయగల మొదటిదాన్ని ఉపయోగించండి.

- **జెండా ఎక్కడ చదవబడుతుంది.** Electron ప్రధాన ప్రక్రియ CommonJS మరియు ఏదైనా డేటాబేస్ లేదా డాష్బోర్డ్ ఉనికిలో ఉండకముందే సర్వర్ను ప్రారంభిస్తుంది, కనుక ఇది దాని పర్యావరణం నుండి ఫ్లాగ్ను చదువుతుంది: ప్రాసెస్ పర్యావరణం, `<DATA_DIR>/.env`, లేదా `<DATA_DIR>/server.env`. ఫ్లాగ్ యొక్క డాష్బోర్డ్ ఓవర్రైడ్ ప్రధాన ప్రక్రియ ద్వారా చదవబడదు; ఎన్విరాన్మెంట్ వేరియబుల్ సెట్ చేసి, యాప్ని రీస్టార్ట్ చేయండి. ప్యాక్ చేసిన యాప్కు జోడ్ డిపెండెన్సీ లేదు, కాబట్టి ఫ్లాగ్ విలువ మరియు IPC ఈవెంట్లు `electron/lib/localServerStartup.js` (స్ట్రిక్ట్ టైప్, పోర్ట్ రేంజ్, బౌండ్డ్ కోడ్, మ్యాచింగ్ టోకెన్)లో చేతితో ధృవీకరించబడతాయి.
- **ధృవీకరించబడిన బైండ్ మాత్రమే లెక్కించబడుతుంది.** సర్వర్ ర్యాపర్ (`server-ws.mjs`) `listening` లేదా షెల్కు లిజనింగ్ ఎర్రర్ని ప్రైవేట్ IPC ఛానెల్లో నివేదిస్తుంది, షెల్ పర్యావరణం (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) గుండా వెళ్ళే ప్రతి ప్రయత్నం టోకెన్తో ట్యాగ్ చేయబడింది. యాక్టివ్ చైల్డ్ మరియు ఆ చిన్నారి నిష్క్రమణ ద్వారా `EADDRINUSE` రిపోర్ట్ చేసిన తర్వాత మాత్రమే షెల్ తదుపరి పోర్ట్కి కదులుతుంది. `20128` లో `200` సమాధానం ఇచ్చే మరో ప్రోగ్రామ్ దేనికీ అధికారం ఇవ్వదు: విండో URL, ట్రే, `port-changed`, `server-status`, `get-app-info` మరియు సర్వర్ యొక్క `PORT`/`OMNIROUTE_PORT` అన్నీ యాక్టివ్ చైల్డ్ ధృవీకరించిన పోర్ట్ను అనుసరిస్తాయి (మరియు దాని ఆరోగ్య తనిఖీని ఆమోదించింది).
- **పరిధి.** డిఫాల్ట్ పోర్ట్తో మాత్రమే స్థానిక గ్రాఫికల్ మోడ్. స్పష్టమైన `PORT` లేదా `OMNIROUTE_PORT`, స్ప్లిట్ `API_PORT`/`DASHBOARD_PORT`, రిమోట్ సర్వర్, dev మోడ్ మరియు హెడ్లెస్ మోడ్ సింగిల్-పోర్ట్ స్టార్టప్ను ఉంచుతాయి. రీస్టార్ట్లు మరియు ట్రే పోర్ట్ స్విచ్చర్ ధృవీకరించబడిన పోర్ట్ను ఉపయోగిస్తూనే ఉంటాయి మరియు మళ్లీ శోధించవద్దు. యాదృచ్ఛిక-పోర్ట్ ఫాల్బ్యాక్ లేదు.
- **ప్రతి పోర్ట్ బిజీగా ఉన్నప్పుడు** (లేదా `EACCES` వంటి మరొక కారణంతో బైండ్ విఫలమవుతుంది) యాప్ లోపం పెట్టెను చూపుతుంది మరియు విండోను తెరవడానికి బదులుగా నిష్క్రమిస్తుంది.
- **లెగసీ కట్టలు.** `server-ws.mjs` దాని బైండ్ను నివేదించని బండిల్ (పాత బిల్డ్లు లేదా బేర్ `server.js`) పోర్ట్ను నిర్ధారించలేదు, కాబట్టి శోధన నిలిపివేయబడుతుంది మరియు స్టార్టప్ వారసత్వంగా ఉంటుంది.

## జీరో-కాన్ఫిగర్ సీక్రెట్ బూట్స్ట్రాప్

మొదటి ప్రయోగ సమయంలో, ప్రధాన ప్రక్రియ తప్పిపోయిన రహస్యాలను స్వయంచాలకంగా ఉత్పత్తి చేస్తుంది మరియు కొనసాగుతుంది:

| రహస్యం                   | మూలం                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                                 |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (ఎన్క్రిప్టెడ్ క్రెడిట్లు ఇప్పటికే ఉన్నట్లయితే తిరస్కరిస్తుంది) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                                 |

`<DATA_DIR>/server.env` వరకు పట్టుబట్టారు. `DATA_DIR` పరిష్కరిస్తుంది:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` లేదా `~/.omniroute`
- macOS: `~/.omniroute`

## పర్యావరణ ఫైల్ శోధన

సర్వర్ను పుట్టించే ముందు, ప్రధాన ప్రక్రియ ( `electron/main.js` లో`getPreferredEnvFilePath()` ) ఎంపిక చేయబడుతుంది** ఒకటి** `.env` ఫైల్: ఉనికిలో ఉన్న వాటిలో మొదటిది.

1. `$DATA_DIR/.env`, వాతావరణంలో `DATA_DIR` సెట్ చేయబడినప్పుడు అనువర్తనం ప్రారంభించబడింది.
2. `<resolved DATA_DIR>/.env`, పైన పేర్కొన్న అదే డిఫాల్ట్లను ఉపయోగిస్తుంది: `%APPDATA%\omniroute\.env` పై Windows, `$XDG_CONFIG_HOME/omniroute/.env` లేదా `~/.omniroute/.env` Linux మరియు macOS.
3. ప్రక్రియ వర్కింగ్ డైరెక్టరీలో`.env`.

ప్రధాన ప్రక్రియ ఆ ఫైల్ను మాత్రమే చదువుతుంది; తర్వాత అభ్యర్థులు విలీనం చేయబడలేదు. సర్వర్ పర్యావరణం ఈ ప్రాధాన్యతతో నిర్మించబడింది (అత్యధిక మొదటిది):

1. Electron ప్రాసెస్ ఎన్విరాన్మెంట్ (యాప్ని ప్రారంభించిన దాని నుండి వేరియబుల్స్ వారసత్వంగా పొందబడతాయి).
2. ఎంచుకున్న `.env` ఫైల్.
3. `<DATA_DIR>/server.env` (పైన ఉన్న బూట్స్ట్రాప్ రహస్యాలు).

యాప్ ప్రారంభమైనప్పుడు ప్రాసెస్ ఎన్విరాన్మెంట్ క్యాప్చర్ చేయబడుతుంది, కాబట్టి యాప్ రన్ అవుతున్నప్పుడు సిస్టమ్ లేదా యూజర్ ఎన్విరాన్మెంట్ వేరియబుల్ సెట్ చేయబడింది (విండో మూసివేయబడిన తర్వాత ట్రేలో కూర్చుని ఉండటంతో సహా) యాప్ పూర్తిగా నిష్క్రమించి, మళ్లీ ప్రారంభించబడే వరకు సర్వర్ని చేరుకోదు. `CONTEXT_LENGTH_<PROVIDER>` వంటి రన్టైమ్ నాబ్ల కోసం ( [ఎన్విరాన్మెంట్ వేరియబుల్స్: పర్-ప్రొవైడర్ కాంటెక్స్ట్ లెంగ్త్](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) చూడండి), `.env` ఫైల్ను ఇష్టపడండి, ఆపై పూర్తిగా నిష్క్రమించండి (ట్రే,** నిష్క్రమించు** ) మరియు పునఃప్రారంభించండి.

## విండో & ట్రే

- `BrowserWindow`: 1400 × 900 (నిమి 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, `{ x: 16, y: 16 }` వద్ద ట్రాఫిక్-లైట్ .
- Windows/Linux: స్థానిక టైటిల్ బార్.
- క్లోజ్ బటన్ ట్రేకి కనిష్టీకరించబడుతుంది; ట్రే మెను ఉంది** OmniRoute తెరవండి** ,** డాష్బోర్డ్ని తెరవండి** (బాహ్య బ్రౌజర్),** సర్వర్ పోర్ట్** ఉపమెను,** నవీకరణల కోసం తనిఖీ చేయండి** ,** నిష్క్రమించు** .

## కంటెంట్ భద్రతా విధానం

`session.defaultSession.webRequest.onHeadersReceived` ద్వారా సెట్ చేయండి. గుర్తించదగిన ఆదేశాలు:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- దేవ్ మోడ్ `'unsafe-eval'` `script-src` కి మాత్రమే జోడిస్తుంది

## స్వీయ-నవీకరణ

GitHub ప్రొవైడర్ (`cheaper-inference/OmniRoute`)తో `electron-updater` ఉపయోగిస్తుంది.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- ఈవెంట్లు `update-status` IPC ద్వారా రెండరర్కు ఫార్వార్డ్ చేయబడ్డాయి: `checking`, `available`, `not-available`, `downloading` ( `percent` తో), `downloaded`, `error`
- `installUpdate()` సర్వర్ను చంపి, ఆపై `autoUpdater.quitAndInstall()` పిలుస్తుంది
- దేవ్ మోడ్లో దాటవేయబడింది (`!app.isPackaged`)

## పైప్లైన్ను నిర్మించండి

1. `.next/standalone` లో`npm run build` → Next.js స్వతంత్రంగా ఉంది.
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` లోకి మళ్లీ దశలు మరియు `server.js` + `required-server-files.json` లోపల సంపూర్ణ పాత్లను తిరిగి వ్రాస్తుంది కాబట్టి బండిల్ రీలొకేటబుల్ అవుతుంది.
3. `electron-builder` ప్యాకేజీలు `main.js`, `preload.js`, `node_modules` మరియు `extraResources: { ../.next/electron-standalone → app }`.

### లైఫ్సైకిల్ స్క్రిప్ట్లను డిజేబుల్ చేసి ఇన్స్టాల్ చేయండి

`electron/` లో `npm ci --ignore-scripts` అమలు చేయండి. డెస్క్టాప్ లాక్ఫైల్కు ఆమోదించబడిన ఇన్స్టాల్ హుక్స్ లేవు. విడుదల వర్క్ఫ్లో భాగస్వామ్య స్వతంత్ర మరియు ప్రతి-రన్నర్ ఫాల్బ్యాక్ కోసం అదే స్క్రిప్ట్-రహిత రూట్ ఇన్స్టాల్ను ఉపయోగిస్తుంది, ఆపై ప్యాకేజింగ్కు ముందు ప్లాట్ఫారమ్ ఐచ్ఛికాలను హైడ్రేట్ చేస్తుంది.

`prepare:bundle` స్టేజ్ చేయబడిన `better-sqlite3` ప్యాకేజీ మరియు హోస్ట్ కోసం Node-API ప్రీబిల్డ్ అవసరం. క్రాస్-ప్యాకేజింగ్ కోసం, ఇన్స్టాలర్ లక్ష్యాలకు సరిపోయేలా `ELECTRON_TARGET_PLATFORM` మరియు `ELECTRON_TARGET_ARCHS` సెట్ చేయండి. Linux విడుదల రెండు glibc ప్రీబిల్డ్లను తనిఖీ చేయడానికి `linux` మరియు `x64,arm64` ఉపయోగిస్తుంది.

### లక్ష్యాలను నిర్మించండి

| OS      | లక్ష్యాలు                                    |
| ------- | -------------------------------------------- |
| Windows | NSIS ఇన్స్టాలర్ + పోర్టబుల్ (x64)            |
| macOS   | DMG (ఇంటెల్ + arm64, డ్రాగ్-టు-అప్లికేషన్స్) |
| Linux   | AppImage + DEB (x64 + arm64)                 |

NSIS సెట్టింగ్లు: `oneClick: false`, ఇన్స్టాల్ డైరెక్టరీని ఎంచుకోవడానికి వినియోగదారుని అనుమతిస్తుంది, డెస్క్టాప్ మరియు స్టార్ట్-మెనూ షార్ట్కట్లను సృష్టిస్తుంది.

### Microsoft స్టోర్ ఎడిషన్

Windows పై x64 MSIX రూపొందించండి. భాగస్వామి కేంద్రంలో యాప్ను రిజర్వ్ చేసిన తర్వాత, యాప్ గుర్తింపు వివరాల నుండి ప్యాకేజీ గుర్తింపు పేరు, ప్రచురణకర్త ప్రత్యేక పేరు మరియు ప్రచురణకర్త ప్రదర్శన పేరును కాపీ చేయండి. ఇన్స్టాల్ చేయబడిన రూట్ మరియు Electron డిపెండెన్సీలతో, PowerShell లోని రెపో రూట్ నుండి ఈ ఆదేశాలను అమలు చేయండి.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

స్టోర్ బిల్డ్ స్టాండ్లోన్ బండిల్ను దశలుగా చేస్తుంది మరియు `.msix` నుండి `.build/electron-store/` వరకు వ్రాస్తుంది. సంతకం సర్టిఫికేట్ సరఫరా చేయనప్పుడు స్టోర్ సమర్పించిన ప్యాకేజీపై సంతకం చేస్తుంది. `node scripts/build/generate-appx-tiles.mjs` తో యాప్ చిహ్నాన్ని మార్చిన తర్వాత టైల్ ఇమేజ్లను రీజెనరేట్ చేయండి.

స్టోర్ ప్యాకేజీలు ఈ ఎడిషన్ను స్వయంచాలకంగా ప్రారంభిస్తాయి. సాధారణ డెస్క్టాప్ బిల్డ్లో స్టోర్ పరిమితులను అమలు చేయడానికి, ప్రారంభించే ముందు Electron ప్రధాన ప్రక్రియ వాతావరణంలో `OMNIROUTE_STORE_EDITION=1` లేదా `true` సెట్ చేయండి. ప్రధాన ప్రక్రియ దాని ఎంబెడెడ్ సర్వర్ కోసం ఎడిషన్ను సెట్ చేస్తుంది. సర్వర్ని స్వంతంగా రన్ చేస్తున్నప్పుడు మాత్రమే ఈ ఫ్లాగ్ కోసం `.env` లేదా `server.env` ఉపయోగించండి.

స్టోర్ ఎడిషన్ డెస్క్టాప్ ఆటోస్టార్ట్, MITM మరియు ట్రాఫిక్ అంతరాయ నియంత్రణలు, నిర్వహించబడే క్లౌడ్ఫ్లేర్డ్ టన్నెల్ (బైనరీ డౌన్లోడ్ మరియు లాంచ్) మరియు Tailscale ఇన్స్టాలర్ను నిలిపివేస్తుంది. ngrok మరియు ఇప్పటికే ఇన్స్టాల్ చేయబడిన Tailscale క్లయింట్ అందుబాటులో ఉంటుంది. ఇది `/api/services` కింద పొందుపరిచిన సర్వీస్ హ్యాండ్లర్లకు అన్ని అభ్యర్థనలను బ్లాక్ చేస్తుంది, పొందుపరిచిన సర్వీస్ ఆటోస్టార్ట్ను దాటవేస్తుంది మరియు వాటి నిల్వ చేసిన మోడల్లు అందుబాటులో లేవని గుర్తు చేస్తుంది. ఇది `/api/local` (స్థానిక సేవా లాంచర్లు), `/api/vnc-session`, మరియు `/api/system/version` కింద ఉత్పరివర్తనాలను కూడా బ్లాక్ చేస్తుంది.

స్టోర్ ఎడిషన్ `POST /api/plugins/marketplace/install` ద్వారా ప్లగిన్ మార్కెట్ప్లేస్ ఇన్స్టాల్లను బ్లాక్ చేస్తుంది మరియు `GET` తో సహా నిర్వహణ విధానం ద్వారా నిర్వహించబడే ప్రతి HTTP పద్ధతి కోసం `/api/version-manager/check-update` వద్ద CLIProxyAPI నవీకరణ శోధనను బ్లాక్ చేస్తుంది. స్థానిక ఫోల్డర్ల నుండి ఇన్స్టాల్ చేయబడిన ప్లగిన్లు మరియు ప్లగిన్లు అందుబాటులో ఉంటాయి. క్లౌడ్ఫ్లేర్డ్ మరియు AgentBridge కోసం స్థానిక స్థితి రీడ్లు అందుబాటులో ఉన్నాయి. శాండ్బాక్స్ కంటైనర్ను ప్రారంభించే ముందు అంతర్నిర్మిత నైపుణ్యాలు `eval_code` మరియు `execute_command` అభ్యర్థనలను తిరస్కరిస్తాయి.

నియంత్రణ నిలిపివేయబడిన చోట, డాష్బోర్డ్ " Microsoft స్టోర్ ఎడిషన్లో అందుబాటులో లేదు" అని చూపుతుంది. చర్య విఫలమయ్యేలా కాకుండా. నోటీసు Antigravity MITM కార్డ్, Cloudflare టన్నెల్ మరియు Tailscale ఇన్స్టాల్ చర్యలు, ఏజెంట్ బ్రిడ్జ్, ట్రాఫిక్ ఇన్స్పెక్టర్ మరియు ఎంబెడెడ్ సేవల పేజీలు మరియు నైపుణ్యాల శాండ్బాక్స్లో కనిపిస్తుంది.

Microsoft స్టోర్ యాప్ అప్డేట్లను అందిస్తుంది. డాష్బోర్డ్ విడుదల శోధనలను దాటవేస్తుంది మరియు దాని నవీకరణ బ్యానర్ మరియు డౌన్లోడ్ లింక్ను దాచిపెడుతుంది. [Microsoft స్టోర్ విధానాలు](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

డ్యాష్బోర్డ్ భాగస్వామి కార్డ్లను హోమ్ పేజీలో (Kimi, చౌకైన అనుమితి మరియు OmniCopilot) మరియు కాంబోస్ పేజీలో Kimi కోడింగ్ ప్రీసెట్ను కూడా దాచిపెడుతుంది.

స్టోర్ ఎడిషన్లో, Claude కోడ్, GitHub Copilot CLI మరియు Codex CLI కోసం ఆటోమేటిక్ వెర్షన్ లుకప్లకు సంబంధిత ప్రొవైడర్ కోసం యాక్టివ్ కనెక్షన్ అవసరం. OpenRouter ప్రొవైడర్ గణాంకాలు డిమాండ్పై రిఫ్రెష్ అవుతాయి మరియు స్టార్టప్ మోడల్-కేటలాగ్ వార్మప్ లైవ్ AI హోర్డ్ రిఫ్రెష్ను దాటవేస్తుంది. డ్యాష్బోర్డ్ మరియు డాక్యుమెంటేషన్ లాంగ్వేజ్ సెలెక్టర్లు ప్యాక్ చేసిన ఫ్లాగ్లను ఉపయోగిస్తాయి మరియు npm గ్లోబల్-ప్రిఫిక్స్ డిటెక్షన్ npm యొక్క అప్డేట్ నోటిఫైయర్ను నిలిపివేస్తుంది.

#### .msixని నిర్మించడం

వర్క్ఫ్లో రిపోజిటరీ డిఫాల్ట్ బ్రాంచ్లో ఒకసారి, తెరవండి** చర్యలు → బిల్డ్ Microsoft స్టోర్ MSIX → వర్క్ఫ్లోను అమలు చేయండి** . మీ యాప్ల నుండి విలువలను కాపీ చేయండి** ఉత్పత్తి నిర్వహణ → ఉత్పత్తి గుర్తింపు** భాగస్వామి కేంద్రంలో పేజీ.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

రన్ విజయవంతం అయిన తర్వాత, నుండి `omniroute-store-msix` డౌన్లోడ్ చేయండి** కళాఖండాలు** . ఇది సంతకం చేయని x64 `.msix` కలిగి ఉంది మరియు మూడు రోజుల పాటు ఉంచబడుతుంది.

## స్మోక్ టెస్టింగ్ ప్యాకేజ్డ్ బిల్డ్

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- ప్రస్తుత ప్లాట్ఫారమ్ కోసం `electron/dist-electron/` లో ప్యాక్ చేయబడిన బైనరీని స్వయంచాలకంగా కనుగొంటుంది.
- వివిక్త `HOME`/`APPDATA`/`XDG_*` డైరెక్టరీలతో లాంచ్ అవుతుంది కాబట్టి ఇది డెవలపర్ డేటాను తాకదు.
- 45 సెకన్లలోపు HTTP 200 కోసం పోల్స్ `http://127.0.0.1:20128/login`.
- ప్రాణాంతక నమూనాల కోసం stderr/stdout గడియారాలు (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, మొదలైనవి).
- సంసిద్ధత తర్వాత స్థిరమైన రన్టైమ్లో 2 సెకన్లు వేచి ఉండి, ఆపై SIGTERM జారీ చేసి, పోర్ట్ ఖాళీ అయ్యే వరకు వేచి ఉంటుంది.
- CI లో, స్వయంచాలకంగా `--no-sandbox --disable-gpu` (మరియు Linux లో `--disable-dev-shm-usage` ) దాటిపోతుంది.

ఎన్వి ఓవర్రైడ్లు: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## కోడ్ సంతకం

`electron/package.json` చేస్తుంది** కాదు** నేరుగా ఆధారాలపై సంతకం చేయడం. వాటిని env vars ద్వారా `electron-builder` కి పంపండి:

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

సంతకం చేస్తేAppImage సంతకం ఐచ్ఛికం — సెట్ `LINUX_GPG_KEY`.

## పంపిణీ

`electron/dist-electron/` లో కళాఖండాలు:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

విడుదలలు GitHub విడుదలలకు (`cheaper-inference/OmniRoute`) ప్రచురించబడతాయి, ఇక్కడ కూడా `electron-updater` కొత్త సంస్కరణల కోసం తనిఖీ చేస్తుంది.

## ట్రబుల్షూటింగ్

| లక్షణం                                                            | పరిష్కరించండి                                                                                                                                                               |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electron ప్రధాన బంప్ తర్వాత `Cannot find module 'better-sqlite3'` | better-sqlite3 v13 షిప్లు Node-API రూట్ మరియు `prepare:bundle` వద్ద — రీ-రన్ `npm install` ప్రీబిల్డ్ చేస్తుంది (ఇది ప్రస్తుత ప్లాట్ఫారమ్ కోసం ప్రీబిల్డ్ని ధృవీకరిస్తుంది) |
| స్థానిక మాడ్యూల్ కోసం`ERR_DLOPEN_FAILED`                          | `prepare:bundle` — ని మళ్లీ అమలు చేయండి, ప్రస్తుత ప్లాట్ఫారమ్ కోసం Node-API ప్రీబిల్డ్ లేనప్పుడు అది వేగంగా విఫలమవుతుంది                                                    |
| Linux లో విండో ఖాళీగా కనిపిస్తుంది                                | Next.js సర్వర్ వాస్తవానికి PORT కి కట్టుబడి ఉందని నిర్ధారించండి ( `[Server]` లాగ్లను తనిఖీ చేయండి)                                                                          |
| macOS నోటరైజేషన్ స్టాల్స్                                         | `APPLE_*` vars `.env` లోనే కాకుండా ఎగుమతి చేయబడిందని నిర్ధారించుకోండి                                                                                                       |
| Windows SmartScreen హెచ్చరిక                                      | EV certతో సంతకం చేయండి లేదా వినియోగదారులు → "ఏమైనప్పటికీ అమలు చేయి"పై కుడి-క్లిక్ చేయండి                                                                                    |
| పోర్ట్-ఇన్-యూజ్తో పొగ పరీక్ష విఫలమైంది                            | `electron:smoke:packaged` అమలు చేయడానికి ముందు 20128లో ఏదైనా స్థానిక దేవ్ సర్వర్ని ఆపివేయండి                                                                                |

## ఇవి కూడా చూడండి

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- మూలం: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- సహాయకులు: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
