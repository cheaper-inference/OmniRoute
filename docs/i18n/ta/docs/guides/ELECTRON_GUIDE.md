# Electron Desktop Guide (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **உண்மையின் ஆதாரம்:** `electron/` பணியிடம்

OmniRoute ஒரு குறுக்கு-தளம் டெஸ்க்டாப் பயன்பாட்டை (Windows / macOS / Linux) உருவாக்கியது**Electron 45** +** எலக்ட்ரான்-பில்டர் 26.18** . டெஸ்க்டாப் பயன்பாடானது, Next.js ஸ்டாண்டலோன் சர்வரை ஒரு குழந்தை செயல்முறையாக உருவாக்குகிறது, அதில் ஒரு `BrowserWindow` சுட்டிக்காட்டுகிறது, மேலும் கணினி தட்டு, தானியங்கு புதுப்பிப்பு, IPC பிரிட்ஜ் மற்றும் பூஜ்ஜிய-கட்டமைப்பு ரகசிய பூட்ஸ்ட்ராப் ஆகியவற்றைச் சேர்க்கிறது.

## கட்டிடக்கலை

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

## பதிப்புகள்

`electron/package.json` இலிருந்து உறுதிப்படுத்தப்பட்டது:

| தொகுப்பு            | பதிப்பு                                                 |
| ------------------ | ------------------------------------------------------ |
| `electron`         | `^45.8.2`                                              |
| `electron-builder` | `^26.18.0`                                             |
| `electron-updater` | `^6.8.11`                                              |
| `better-sqlite3`   | ரூட் `^13.0.3` (நோட்-ஏபிஐ ப்ரீபில்ட்ஸ் — இல்லை Electron ரீபில்ட்) |
| பயன்பாட்டின் பதிப்பு   | `3.8.56`                                               |
| பயன்பாட்டு ஐடி       | `online.omniroute.desktop`                             |
| தயாரிப்பு பெயர்      | `OmniRoute`                                            |

## ஸ்கிரிப்டுகள் (ரூட் `package.json`)

| ஸ்கிரிப்ட்                           | நோக்கம்                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` + `localhost:20128` + Electron                                           |
| `npm run electron:build`          | Next.js உருவாக்குகிறது பின்னர் தற்போதைய OS க்கு `electron-builder` இயக்குகிறது               |
| `npm run electron:build:win`      | Windows NSIS நிறுவியை உருவாக்குகிறது + போர்ட்டபிள் (x64)                                   |
| `npm run electron:build:mac`      | macOS DMG (Intel + Apple Silicon) உருவாக்குகிறது                                        |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) ஐ உருவாக்குகிறது                                     |
| `npm run electron:smoke:packaged` | HTTP 200 க்கு தொகுக்கப்பட்ட பைனரி மற்றும் ஆய்வுகள் `/login` அறிமுகப்படுத்துகிறது, பின்னர் மூடப்படும் |

`electron/` பணியிடமும் அம்பலப்படுத்துகிறது:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` இயக்குகிறது
- `npm run build:mac-x64` / `build:mac-arm64` — ஒற்றை-வளைவு macOS உருவாக்குகிறது
- `npm run pack` — கோப்பகம்-உள்ளூர் சோதனைக்கு மட்டும் உருவாக்கம் (நிறுவி இல்லை)

## விருப்ப இயக்க நேர பொதிகள்

டெஸ்க்டாப் பில்ட்கள் அவற்றின் நிறுவிகளுடன் விருப்ப இயக்க நேர காப்பகங்களை வெளியிடலாம். நிறுவப்பட்ட சர்வர் பேலோடில் `optional-packs.index.json` ( Windows மற்றும் Linux இல் `resources/app` இன் கீழ்) உள்ளது. `browser-runtime` உள்ளீட்டிற்கு, `packs[].tarball` ஐப் படித்து பதிவிறக்கவும்** அதே வெளியீட்டில் இருந்து சரியான கோப்பு பெயர்** . காப்பகப் பெயர்களில் SHA-256 டைஜஸ்ட் அடங்கும்; வெவ்வேறு கட்டிடங்களுக்கு வெவ்வேறு காப்பகங்கள் தேவைப்படலாம். பதிவிறக்கம் செய்யப்பட்ட கோப்பின் பெயரை மாற்றாமல் வைத்திருங்கள்.

நிறுவப்பட்ட பயன்பாட்டின் அட்டவணை மற்றும் தேர்ந்தெடுக்கப்பட்ட காப்பகத்தை ஒரு கோப்பகத்தில் நகலெடுத்து, அதே வெளியீட்டிலிருந்து CLI ஐப் பயன்படுத்தவும்:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` நிறுவல் மற்றும் சரிபார்ப்பு நிலையை காட்டுகிறது, காப்பக கோப்பு பெயர் அல்ல. தொகுக்கப்பட்ட குறியீடு காப்பகத்தைத் தேர்ந்தெடுக்கிறது. நிறுவல் பிரித்தெடுப்பதற்கு முன் அதன் காப்பக செக்சம் மற்றும் நிறுவப்பட்ட பேக்கை மாற்றுவதற்கு முன் அதன் தொகுப்பு செக்சம்களை சரிபார்க்கிறது. இது உள்ளூர் கோப்புகளைப் படிக்கிறது; இது விடுபட்ட காப்பகங்களைப் பதிவிறக்காது. நிறுவிய பின் பயன்பாட்டை மறுதொடக்கம் செய்யவும். வெளியீட்டில் பொருந்தக்கூடிய சொத்து இல்லை என்றால், அந்த வெளியீட்டின் சொத்துக்கள் மூலம் விருப்பத் தொகுப்பு கிடைக்காது.

## அடைவு தளவமைப்பு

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

`main.js` மற்றும் `preload.js` இரண்டும்**CommonJS `.js` கோப்புகள்** , TypeScript அல்ல. ரெண்டரர் பக்க தட்டச்சுகள் `electron/types.d.ts` இல் வாழ்கின்றன.

## IPC பாலம் (`preload.js`)

`contextIsolation: true` மற்றும் `nodeIntegration: false` உடன் `contextBridge` பயன்படுத்தி `window.electronAPI` இல் அனுமதிப்பட்டியலில் உள்ள API முன் ஏற்றுதல் வெளிப்படுத்துகிறது.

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

வெளிப்படும் முறைகள்:

| வழங்குபவர் அழைப்பு                                                   | வகை                    |
| ----------------------------------------------------------------- | ---------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | அழைக்கவும்               |
| `openExternal(url)`                                               | அழைக்கவும்               |
| `getDataDir()`                                                    | அழைக்கவும்               |
| `restartServer()`                                                 | அழைக்கவும்               |
| `getAppVersion()`                                                 | அழைக்கவும்               |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | அழைக்கவும்               |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | அனுப்பு                 |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | பெறு (திரும்பப் பெறுபவர்) |

பெறும் உதவியாளர்கள் திரும்ப ஏ** அகற்றும் செயல்பாடு** `removeAllListeners` — ஐ நம்புவதை விட இது React கூறுகள் மீண்டும் ஏற்றப்படும் போது கேட்போர் திரட்சியைத் தடுக்கிறது.

## சேவையக வாழ்க்கை சுழற்சி

சிஸ்டம் நோடுடன் நேட்டிவ்-மாட்யூல் ABI பொருத்தமின்மையைத் தவிர்க்க,`main.js` Next.js ஸ்டாண்டலோன் மூட்டையை Electron நோட் இயக்க நேரத்துடன் நேரடியாக உருவாக்குகிறது:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

சிறப்பம்சங்கள்:

- `waitForServer()` சாளரத்தைக் காண்பிப்பதற்கு முன் 30 வினாடிகள் வரை URL ஐத் தேர்ந்தெடுக்கிறது (குளிர் தொடக்கத்தில் வெற்றுத் திரை இல்லை).
- `stdio: "pipe"` stdout/stderr ஐ கைப்பற்றுகிறது; தயாராக சொற்றொடர்கள் (`Ready` / `listening`) IPC மீது `server-status: running` வெளியிடுகின்றன.
- `before-quit` அழகான SIGTERM (WAL சோதனைச் சாவடி)க்காக 5 வினாடிகள் வரை காத்திருந்து SIGKILL அனுப்புகிறது.
- தட்டில் உள்ள போர்ட் மாற்றி (`20128`, `3000`, `8080`) சேவையகத்தை நிறுத்தி மறுதொடக்கம் செய்து, பின்னர் BrowserWindow ஐ மீண்டும் ஏற்றுகிறது.

### அடுத்த இலவச போர்ட் (தேர்வு)

முன்னிருப்பாக உட்பொதிக்கப்பட்ட சேவையகம் போர்ட் `20128` ஐக் கேட்டு அங்கேயே நிறுத்தப்படும். `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` உடன் (மறுதொடக்கம்-தேவையான அம்சக் கொடி, இயல்புநிலை ஆஃப்), பிஸியான `20128` ஆனது, `20129` `20133` க்கு ஒரு நேரத்தில் முயற்சித்து, அது பிணைக்கக்கூடிய முதல் ஒன்றைப் பயன்படுத்தச் செய்கிறது.

- **எங்கே கொடி வாசிக்கப்படுகிறது.** Electron முக்கிய செயல்முறை CommonJS மற்றும் எந்த தரவுத்தளம் அல்லது டாஷ்போர்டு இருக்கும் முன் சேவையகத்தைத் தொடங்குகிறது, எனவே அது அதன் சூழலில் இருந்து கொடியைப் படிக்கிறது: செயல்முறை சூழல், `<DATA_DIR>/.env`, அல்லது `<DATA_DIR>/server.env`. கொடியின் டாஷ்போர்டு மேலெழுதல் முக்கிய செயல்முறையால் படிக்கப்படாது; சூழல் மாறியை அமைத்து பயன்பாட்டை மறுதொடக்கம் செய்யவும். தொகுக்கப்பட்ட பயன்பாட்டில் zod சார்பு இல்லை, எனவே கொடி மதிப்பு மற்றும் IPC நிகழ்வுகள் `electron/lib/localServerStartup.js` இல் கைமுறையாக சரிபார்க்கப்படும் (கடுமையான வகை, போர்ட் வரம்பு, வரம்புக்குட்பட்ட குறியீடு, பொருந்தும் டோக்கன்).
- **உறுதிப்படுத்தப்பட்ட பிணைப்பு மட்டுமே கணக்கிடப்படுகிறது.** சர்வர் ரேப்பர் (`server-ws.mjs`) `listening` அல்லது ஒரு தனியார் IPC சேனலில் ஷெல்லுக்கு கேட்கும் பிழையைப் புகாரளிக்கிறது, ஷெல் சுற்றுச்சூழலைக் கடந்து செல்லும் (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) ஒரு முயற்சி டோக்கனுடன் குறியிடப்பட்டுள்ளது. `EADDRINUSE` குழந்தை மற்றும் குழந்தை வெளியேறிய பிறகு, ஷெல் அடுத்த துறைமுகத்திற்கு நகர்கிறது. `20128` இல் `200` க்கு பதிலளிக்கும் மற்றொரு நிரல் ஒருபோதும் எதையும் அங்கீகரிக்காது: சாளரம் URL, tray , `port-changed`, `server-status`, `get-app-info` மற்றும் சேவையகத்தின் `PORT`/`OMNIROUTE_PORT` அனைத்தும் செயலில் உள்ள குழந்தை உறுதிப்படுத்திய போர்ட்டைப் பின்தொடர்கின்றன (மற்றும் அதன் சுகாதார சோதனையை நிறைவேற்றியது).
- **நோக்கம்.** இயல்புநிலை போர்ட்டுடன் மட்டும் உள்ளூர் வரைகலை முறை. ஒரு வெளிப்படையான `PORT` அல்லது `OMNIROUTE_PORT`, ஒரு பிளவு `API_PORT`/`DASHBOARD_PORT`, தொலை சேவையகம், டெவ் பயன்முறை மற்றும் ஹெட்லெஸ் பயன்முறை ஆகியவை ஒற்றை-போர்ட் தொடக்கத்தை வைத்திருக்கின்றன. மறுதொடக்கம் மற்றும் ட்ரே போர்ட் மாற்றியானது உறுதிப்படுத்தப்பட்ட போர்ட்டைப் பயன்படுத்துகிறது மற்றும் மீண்டும் தேடாது. ரேண்டம்-போர்ட் ஃபால்பேக் இல்லை.
- **ஒவ்வொரு துறைமுகமும் பிஸியாக இருக்கும்போது** (அல்லது `EACCES` போன்ற மற்றொரு காரணத்திற்காக பைண்ட் தோல்வியடைகிறது) பயன்பாடு ஒரு பிழை பெட்டியைக் காட்டுகிறது மற்றும் சாளரத்தைத் திறப்பதற்குப் பதிலாக வெளியேறுகிறது.
- **மரபு மூட்டைகள்.** `server-ws.mjs` அதன் பிணைப்பைப் புகாரளிக்காத (பழைய உருவாக்கங்கள் அல்லது ஒரு வெற்று `server.js`) ஒரு போர்ட்டை உறுதிப்படுத்த முடியாது, எனவே தேடல் நிறுத்தப்படும் மற்றும் தொடக்கமானது மரபுவழி ஒன்றாகும்.

## Zero-config சீக்ரெட் பூட்ஸ்டார்ப்

முதல் துவக்கத்தில், முக்கிய செயல்முறை தானாக உருவாக்கி, காணாமல் போன ரகசியங்களைத் தொடரும்:

| இரகசியம்                  | ஆதாரம்                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                  |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (மறைகுறியாக்கப்பட்ட கடன்கள் ஏற்கனவே இருந்தால் மறுக்கிறது) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                  |

`<DATA_DIR>/server.env` வரை நீடித்தது. `DATA_DIR` தீர்க்கிறது:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` அல்லது `~/.omniroute`
- macOS: `~/.omniroute`

## சுற்றுச்சூழல் கோப்பு தேடல்

சேவையகத்தை உருவாக்குவதற்கு முன், முக்கிய செயல்முறை ( `electron/lib/envFileRules.js` இல்`readEnvFile()` ) தேர்ந்தெடுக்கப்படுகிறது** ஒன்று** `.env` கோப்பு: இதில் உள்ள முதலாவது.

1. `$DATA_DIR/.env`, சூழலில் `DATA_DIR` அமைக்கப்படும் போது பயன்பாடு தொடங்கப்பட்டது.
2. `<resolved DATA_DIR>/.env`, மேலே உள்ள அதே இயல்புநிலைகளைப் பயன்படுத்தி: Windows இல் `%APPDATA%\omniroute\.env`, `$XDG_CONFIG_HOME/omniroute/.env` அல்லது `~/.omniroute/.env` இல் Linux மற்றும் macOS.
3. செயலியில் செயல்படும் கோப்பகத்தில்`.env`, ஆப்ஸ் திறக்கப்பட்ட கோப்புறை.

முதல் இரண்டு ஒவ்வொரு மாறியையும் அமைக்கலாம். மூன்றாவது கட்டளை வரியின் அதே விதியைப் பின்பற்றுகிறது: இது `REQUIRE_API_KEY` (அதை இயக்க), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` மற்றும் `FORCE_COLOR` மட்டுமே அமைக்க முடியும். அது மற்ற வரிகளைக் கொண்டிருக்கும் போது, ஒரு செய்தி அவற்றைப் பெயரிடுகிறது மற்றும் அவற்றை நகர்த்துவதற்கான கோப்பைக் காட்டுகிறது. தலையில்லாத பயன்முறையில் பெயர்கள் பதிவிற்கு மட்டுமே செல்லும். வரிகளில் ஒன்று `DATA_DIR` என்றால், அந்த கோப்புறையின் முழு பாதையையும் புதிய கோப்பில் எழுதவும்.

முக்கிய செயல்முறை அது தேர்ந்தெடுத்த கோப்பை மட்டுமே படிக்கிறது; பின்னர் வேட்பாளர்கள் ஒன்றிணைக்கப்படவில்லை. சர்வர் சூழல் இந்த முன்னுரிமையுடன் கட்டமைக்கப்படுகிறது (அதிகமானது முதலில்):

1. Electron செயல்முறை சூழல் (பயன்பாடு தொடங்கப்பட்டவற்றிலிருந்து மாறிகள்).
2. தேர்ந்தெடுக்கப்பட்ட `.env` கோப்பு.
3. `<DATA_DIR>/server.env` (மேலே உள்ள பூட்ஸ்ட்ராப் ரகசியங்கள்).

ஒரு வெற்று மதிப்பு, குறைந்த மட்டத்திலிருந்து ஒன்றை மாற்றாது, எனவே `.env.example` இன் நகலில் உள்ள `JWT_SECRET=` சேமிக்கப்பட்ட ரகசியத்தை பயன்பாட்டில் விட்டுவிடும்.

ஆப்ஸ் தொடங்கும் போது செயல்முறை சூழல் படம்பிடிக்கப்படும், எனவே ஆப்ஸ் இயங்கும் போது அமைப்பு அல்லது பயனர் சூழல் மாறி அமைக்கப்பட்டது (சாளரம் மூடப்பட்ட பிறகு தட்டில் அமர்ந்திருப்பது உட்பட) ஆப்ஸ் முழுமையாக வெளியேறி மீண்டும் தொடங்கும் வரை சேவையகத்தை அடையாது. `CONTEXT_LENGTH_<PROVIDER>` போன்ற இயக்க நேர கைப்பிடிகளுக்கு ( [சுற்றுச்சூழல் மாறிகளைப் பார்க்கவும்: ஒவ்வொரு வழங்குநருக்கும் சூழல் நீளம்](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), `.env` கோப்பை விரும்பவும், பின்னர் முழுமையாக வெளியேறவும் (தட்டு,** வெளியேறு** ) மற்றும் மறுதொடக்கம்.

## ஜன்னல் & தட்டு

- `BrowserWindow`: 1400 × 900 (நிமிடம் 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, `{ x: 16, y: 16 }` இல் போக்குவரத்து விளக்கு.
- Windows/Linux: சொந்த தலைப்புப் பட்டி.
- மூடு பொத்தான் தட்டுக்கு குறைக்கிறது; தட்டு மெனு உள்ளது** OmniRoute திறக்கவும்** ,** டாஷ்போர்டைத் திற** (வெளி உலாவி),** சர்வர் போர்ட்** துணைமெனு,** புதுப்பிப்புகளைச் சரிபார்க்கவும்** ,** வெளியேறு** .

### ஜன்னல் இல்லாமல் இயங்கும்

சாளரம் மற்றும் தட்டு ஐகான் இல்லாமல் அதன் சேவையகத்தை இயக்க `--headless` உடன் பயன்பாட்டைத் தொடங்கவும். இது உங்களுக்கான உலாவியைத் திறக்காது: டாஷ்போர்டை `http://127.0.0.1:20128` இல் திறக்கவும். `OMNIROUTE_HEADLESS=true` டாஷ்போர்டையும் அணைக்கிறது ( [ஹெட்லெஸ் பயன்முறையைப்](./HEADLESS.md) பார்க்கவும்).

- **சரியாக `true` எழுதவும்.** சேவையகம் மற்றும் CLI ஆகியவை `1`, `yes` மற்றும் `on` ஆகியவற்றை ஏற்கின்றன. பயன்பாட்டில், அந்த மதிப்புகள் `{"error":"dashboard disabled (headless)"}`, a `404` இல் சாளரத்தைத் திறக்கும்.
- **பயன்பாடு தொடங்கப்பட்ட சூழலில் அதை அமைக்கவும்.** ஒரு `.env` கோப்பு சேவையகத்தை சென்றடைகிறது ஆனால் சாளரத்தை அடையவில்லை, எனவே `true` இல் கூட அதே பிழை தோன்றும்.
- **அது இயங்குகிறதா என்பதைச் சரிபார்க்க,** திறந்த `http://127.0.0.1:20128/api/monitoring/health`. பயன்பாட்டை மீண்டும் தொடங்குவது எதையும் காட்டாது.
- **அதை நிறுத்த,** பயன்பாட்டைத் தொடங்கிய முனையத்தைப் பயன்படுத்தவும். தட்டு இல்லாமல் இல்லை** வெளியேறு** மெனு, மற்றும் அதன் சர்வர் தயாராக இருக்கும் போது ஆப்ஸ் `Press Ctrl+C to terminate the process.` அச்சிடுகிறது.

## உள்ளடக்க பாதுகாப்பு கொள்கை

`session.defaultSession.webRequest.onHeadersReceived` வழியாக அமைக்கவும். குறிப்பிடத்தக்க வழிகாட்டுதல்கள்:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- தேவ் பயன்முறை `'unsafe-eval'` `script-src` உடன் மட்டுமே சேர்க்கிறது

## தானாக புதுப்பித்தல்

GitHub வழங்குநருடன் (`cheaper-inference/OmniRoute`) `electron-updater` பயன்படுத்துகிறது.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- `update-status` IPC வழியாக ரெண்டரருக்கு அனுப்பப்பட்ட நிகழ்வுகள்: `checking`, `available`, `not-available`, `downloading` ( `percent` உடன்), `downloaded`, `error`
- `installUpdate()` சேவையகத்தைக் கொன்று `autoUpdater.quitAndInstall()` அழைக்கிறது
- தேவ் பயன்முறையில் (`!app.isPackaged`) தவிர்க்கப்பட்டது

## குழாய் அமைக்க

1. `npm run build` → Next.js `.next/standalone` இல் தனித்தனியாக உள்ளது.
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` க்கு மீண்டும் நிலைகளை உருவாக்குகிறது மற்றும் `server.js` + `required-server-files.json` க்குள் முழுமையான பாதைகளை மீண்டும் எழுதுகிறது, எனவே தொகுப்பு இடமாற்றம் செய்யப்படுகிறது.
3. `electron-builder` தொகுப்புகள் `main.js`, `preload.js`, `node_modules` மற்றும் `extraResources: { ../.next/electron-standalone → app }`.

### லைஃப்சைக்கிள் ஸ்கிரிப்ட்கள் முடக்கப்பட்ட நிலையில் நிறுவவும்

`electron/` இல் `npm ci --ignore-scripts` இயக்கவும். டெஸ்க்டாப் லாக்ஃபைலில் அங்கீகரிக்கப்பட்ட நிறுவல் கொக்கிகள் இல்லை. வெளியீட்டு பணிப்பாய்வு அதே ஸ்கிரிப்ட்-இலவச ரூட் நிறுவலைப் பகிரப்பட்ட ஸ்டாண்டலோன் மற்றும் ஒரு ரன்னர் ஃபால்பேக்கிற்குப் பயன்படுத்துகிறது, பின்னர் பேக்கேஜிங்கிற்கு முன் இயங்குதள விருப்பங்களை ஹைட்ரேட் செய்கிறது.

`prepare:bundle` ஸ்டேஜ் செய்யப்பட்ட `better-sqlite3` தொகுப்பு மற்றும் ஹோஸ்டுக்கான Node-API ப்ரீபில்ட் தேவைப்படுகிறது. கிராஸ்-பேக்கேஜிங்கிற்கு, நிறுவி இலக்குகளுடன் பொருந்த `ELECTRON_TARGET_PLATFORM` மற்றும் `ELECTRON_TARGET_ARCHS` அமைக்கவும். Linux வெளியீடு `linux` மற்றும் `x64,arm64` இரண்டையும் glibc prebuilds ஐ சரிபார்க்க பயன்படுத்துகிறது.

### இலக்குகளை உருவாக்குங்கள்

| OS      | இலக்குகள்                              |
| ------- | ------------------------------------ |
| Windows | NSIS நிறுவி + போர்ட்டபிள் (x64)         |
| macOS   | DMG (Intel + arm64, இழுவை பயன்பாடுகள்) |
| Linux   | AppImage + DEB (x64 + arm64)         |

NSIS அமைப்புகள்: `oneClick: false`, நிறுவல் கோப்பகத்தைத் தேர்வுசெய்ய பயனரை அனுமதிக்கிறது, டெஸ்க்டாப் மற்றும் ஸ்டார்ட்-மெனு குறுக்குவழிகளை உருவாக்குகிறது.

### Microsoft ஸ்டோர் பதிப்பு

x64 MSIX Windows இல் உருவாக்கவும். கூட்டாளர் மையத்தில் பயன்பாட்டை முன்பதிவு செய்த பிறகு, பயன்பாட்டின் அடையாள விவரங்களிலிருந்து தொகுப்பு அடையாளப் பெயர், வெளியீட்டாளரின் சிறப்புப் பெயர் மற்றும் வெளியீட்டாளர் காட்சிப் பெயர் ஆகியவற்றை நகலெடுக்கவும். ரூட் மற்றும் Electron சார்புகள் நிறுவப்பட்ட நிலையில், இந்தக் கட்டளைகளை PowerShell இல் உள்ள repo ரூட்டிலிருந்து இயக்கவும்.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

ஸ்டோர் பில்ட் ஸ்டேட் அலோன் பேண்டில் மற்றும் `.msix` ஐ `.build/electron-store/` வரை எழுதுகிறது. கையொப்பமிடும் சான்றிதழ் வழங்கப்படாதபோது, சமர்ப்பிக்கப்பட்ட தொகுப்பில் ஸ்டோர் கையொப்பமிடுகிறது. `node scripts/build/generate-appx-tiles.mjs` உடன் பயன்பாட்டு ஐகானை மாற்றிய பின் டைல் படங்களை மீண்டும் உருவாக்கவும்.

ஸ்டோர் பேக்கேஜ்கள் இந்தப் பதிப்பை தானாக இயக்கும். வழக்கமான டெஸ்க்டாப் கட்டமைப்பில் ஸ்டோர் கட்டுப்பாடுகளை செயல்படுத்த, துவக்கத்திற்கு முன் Electron பிரதான செயல்முறை சூழலில் `OMNIROUTE_STORE_EDITION=1` அல்லது `true` அமைக்கவும். முக்கிய செயல்முறை அதன் உட்பொதிக்கப்பட்ட சேவையகத்திற்கான பதிப்பை அமைக்கிறது. இந்த கொடிக்கு `.env` அல்லது `server.env` பயன்படுத்தவும்.

ஸ்டோர் பதிப்பு டெஸ்க்டாப் ஆட்டோஸ்டார்ட், MITM மற்றும் ட்ராஃபிக் இடைமறிப்பு கட்டுப்பாடுகள், நிர்வகிக்கப்பட்ட கிளவுட்ஃப்ளேர்ட் டன்னல் (பைனரி பதிவிறக்கம் மற்றும் துவக்கம்) மற்றும் Tailscale நிறுவி ஆகியவற்றை முடக்குகிறது. ngrok மற்றும் ஏற்கனவே நிறுவப்பட்ட ஒரு Tailscale கிளையன்ட் கிடைக்கும். இது `/api/services` இன் கீழ் உட்பொதிக்கப்பட்ட சேவை ஹேண்ட்லர்களுக்கான அனைத்து கோரிக்கைகளையும் தடுக்கிறது, உட்பொதிக்கப்பட்ட சேவை ஆட்டோஸ்டார்ட்டைத் தவிர்க்கிறது மற்றும் அவற்றின் சேமிக்கப்பட்ட மாதிரிகள் கிடைக்கவில்லை என்பதைக் குறிக்கிறது. இது `/api/local` (உள்ளூர் சேவை துவக்கிகள்), `/api/vnc-session`, மற்றும் `/api/system/version` ஆகியவற்றின் கீழ் பிறழ்வுகளையும் தடுக்கிறது.

ஸ்டோர் பதிப்பு `POST /api/plugins/marketplace/install` வழியாக செருகுநிரல் சந்தை நிறுவல்களைத் தடுக்கிறது மற்றும் `GET` உட்பட மேலாண்மைக் கொள்கையால் கையாளப்படும் ஒவ்வொரு HTTP முறைக்கும் `/api/version-manager/check-update` இல் CLIProxyAPI புதுப்பிப்புத் தேடலைத் தடுக்கிறது. உள்ளூர் கோப்புறைகளிலிருந்து நிறுவப்பட்ட செருகுநிரல்கள் மற்றும் செருகுநிரல்கள் தொடர்ந்து கிடைக்கின்றன. கிளவுட்ஃப்ளேர்டு மற்றும் AgentBridge க்கான உள்ளூர் நிலை ரீட்கள் தொடர்ந்து கிடைக்கின்றன. உள்ளமைக்கப்பட்ட திறன்கள் `eval_code` மற்றும் `execute_command` ஒரு சாண்ட்பாக்ஸ் கொள்கலனைத் தொடங்கும் முன் கோரிக்கைகளை நிராகரிக்கின்றன.

கட்டுப்பாடு முடக்கப்பட்டால், டாஷ்போர்டு " Microsoft ஸ்டோர் பதிப்பில் கிடைக்கவில்லை" என்பதைக் காட்டுகிறது. செயலை தோல்வியடைய அனுமதிப்பதற்கு பதிலாக. அறிவிப்பு Antigravity MITM கார்டு, Cloudflare டன்னல் மற்றும் Tailscale நிறுவல் நடவடிக்கைகள், ஏஜென்ட் பிரிட்ஜ், ட்ராஃபிக் இன்ஸ்பெக்டர் மற்றும் உட்பொதிக்கப்பட்ட சேவைகள் பக்கங்கள் மற்றும் திறன்கள் சாண்ட்பாக்ஸில் தோன்றும்.

Microsoft ஸ்டோர் பயன்பாட்டு புதுப்பிப்புகளை வழங்குகிறது. டாஷ்போர்டு வெளியீட்டுத் தேடல்களைத் தவிர்த்து, அதன் புதுப்பிப்பு பேனர் மற்றும் பதிவிறக்க இணைப்பை மறைக்கிறது. [Microsoft ஸ்டோர் கொள்கைகள்](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

டாஷ்போர்டு பார்ட்னர் கார்டுகளை முகப்புப் பக்கத்தில் (Kimi, Cheaper Inference மற்றும் OmniCopilot) மற்றும் காம்போஸ் பக்கத்தில் Kimi கோடிங் முன்னமைவை மறைக்கிறது.

ஸ்டோர் பதிப்பில், Claude குறியீடு, GitHub Copilot CLI, மற்றும் Codex CLI ஆகியவற்றிற்கான தானியங்கி பதிப்பு தேடல்களுக்கு தொடர்புடைய வழங்குனருக்கான செயலில் இணைப்பு தேவைப்படுகிறது. OpenRouter வழங்குநரின் புள்ளிவிவரங்கள் தேவைக்கேற்ப புதுப்பிக்கின்றன, மேலும் ஸ்டார்ட்அப் மாடல்-கேட்டலாக் வார்ம்அப் லைவ் AI ஹோர்ட் புதுப்பிப்பைத் தவிர்க்கிறது. டாஷ்போர்டு மற்றும் ஆவண மொழி தேர்வாளர்கள் தொகுக்கப்பட்ட கொடிகளைப் பயன்படுத்துகின்றனர், மேலும் npm உலகளாவிய முன்னொட்டு கண்டறிதல் npm இன் புதுப்பிப்பு அறிவிப்பை முடக்குகிறது.

#### .msix கட்டுதல்

பணிப்பாய்வு களஞ்சியத்தின் இயல்புநிலை கிளையில் வந்ததும், திறக்கவும்** செயல்கள் → உருவாக்க Microsoft ஸ்டோர் MSIX → பணிப்பாய்வு இயக்கவும்** . உங்கள் பயன்பாட்டிலிருந்து மதிப்புகளை நகலெடுக்கவும்** தயாரிப்பு மேலாண்மை → தயாரிப்பு அடையாளம்** கூட்டாளர் மையத்தில் உள்ள பக்கம்.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

ரன் வெற்றியடைந்த பிறகு, இலிருந்து `omniroute-store-msix` பதிவிறக்கவும்** கலைப்பொருட்கள்** . இது கையொப்பமிடப்படாத x64 `.msix` ஐக் கொண்டுள்ளது மற்றும் மூன்று நாட்களுக்கு தக்கவைக்கப்படுகிறது.

## ஸ்மோக் டெஸ்டிங் பேக்கேஜ்டு பில்ட்

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- தற்போதைய இயங்குதளத்திற்கான `electron/dist-electron/` இல் தொகுக்கப்பட்ட பைனரியைத் தானாகக் கண்டறியும்.
- தனிமைப்படுத்தப்பட்ட `HOME`/`APPDATA`/`XDG_*` கோப்பகங்களுடன் தொடங்குகிறது, எனவே இது டெவலப்பர் தரவைத் தொடாது.
- 45 வினாடிகளுக்குள் HTTP 200க்கான வாக்கெடுப்புகள் `http://127.0.0.1:20128/login`.
- அபாயகரமான வடிவங்களுக்கான stderr/stdout கடிகாரங்கள் (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, முதலியன).
- தயார்நிலைக்குப் பிறகு நிலையான இயக்க நேரம் 2 வினாடிகள் காத்திருக்கிறது, பின்னர் SIGTERM வெளியிடுகிறது மற்றும் போர்ட் விடுவிக்கப்படும் வரை காத்திருக்கிறது.
- CI இல், தானாகவே `--no-sandbox --disable-gpu` (மற்றும் Linux இல் `--disable-dev-shm-usage` ) கடந்து செல்லும்.

என்வி மேலெழுகிறது: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## குறியீடு கையொப்பமிடுதல்

`electron/package.json` செய்கிறது** இல்லை** நேரடியாக கையொப்பமிடும் சான்றுகள். அவற்றை env vars வழியாக `electron-builder` க்கு அனுப்பவும்:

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

AppImage கையொப்பமிடுதல் விருப்பத்தேர்வு — அமைக்க `LINUX_GPG_KEY` கையொப்பமிட்டால்.

## விநியோகம்

கலைப்பொருட்கள் `electron/dist-electron/` இல் தரையிறங்குகின்றன:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

வெளியீடுகள் GitHub வெளியீடுகளில் வெளியிடப்படுகின்றன (`cheaper-inference/OmniRoute`), இது `electron-updater` புதிய பதிப்புகளை சரிபார்க்கிறது.

## சரிசெய்தல்

| அறிகுறி                                                        | சரி                                                                                                                                                                 |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electron முக்கிய பம்ப் பிறகு`Cannot find module 'better-sqlite3'` | better-sqlite3 v13 கப்பல்கள் Node-API ரூட் மற்றும் `prepare:bundle` இல் `npm install` மீண்டும் இயங்கும் — முன் கட்டமைக்கிறது (இது தற்போதைய இயங்குதளத்திற்கான முன்கட்டமைப்பை சரிபார்க்கிறது) |
| சொந்த தொகுதிக்கான `ERR_DLOPEN_FAILED`                            | `prepare:bundle` — மீண்டும் இயக்கவும், தற்போதைய இயங்குதளத்திற்கான Node-API ப்ரீபில்ட் இல்லாதபோது அது வேகமாக தோல்வியடையும்.                                                          |
| Linux இல் சாளரம் காலியாகத் தோன்றுகிறது                             | Next.js சர்வர் உண்மையில் PORT உடன் பிணைக்கப்பட்டுள்ளதை உறுதிப்படுத்தவும் ( `[Server]` பதிவுகளைச் சரிபார்க்கவும்)                                                                    |
| macOS நோட்டரைசேஷன் ஸ்டால்கள்                                        | `APPLE_*` vars ஏற்றுமதி செய்யப்படுவதை உறுதி செய்யவும், `.env` இல் மட்டும் அல்ல                                                                                               |
| Windows SmartScreen எச்சரிக்கை                                   | EV சான்றிதழுடன் கையொப்பமிடவும் அல்லது பயனர்கள் → "எப்படியும் இயக்கவும்" வலது கிளிக் செய்யவும்                                                                                     |
| போர்ட்-இன்-யூஸ் மூலம் புகை சோதனை தோல்வியடைந்தது                       | `electron:smoke:packaged` இயக்கும் முன் 20128 இல் எந்த உள்ளூர் தேவ் சேவையகத்தையும் நிறுத்தவும்                                                                                  |

## மேலும் பார்க்கவும்

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- ஆதாரம்: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- உதவியாளர்கள்: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
