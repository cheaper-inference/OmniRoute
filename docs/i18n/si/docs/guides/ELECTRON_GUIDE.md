# Electron Desktop Guide (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **සත්‍ය මූලාශ්‍රය:** `electron/` වැඩබිම

OmniRoute විසින් ගොඩනගා ඇති හරස් වේදිකා ඩෙස්ක්ටොප් යෙදුමක් (Windows / macOS / Linux) නැව්ගත කරයි**Electron 45** +** ඉලෙක්ට්රෝන සාදන්නා 26.18** . ඩෙස්ක්ටොප් යෙදුම ළමා ක්‍රියාවලියක් ලෙස Next.js ස්වාධීන සේවාදායකයක් ඇති කරයි, එයට `BrowserWindow` පෙන්වා, සහ පද්ධති තැටියක්, ස්වයංක්‍රීය යාවත්කාලීන කරන්නා, IPC පාලම සහ ශුන්‍ය-වින්‍යාස රහස් බූට්ස්ට්‍රැප් එක් කරයි.

## ගෘහ නිර්මාණ ශිල්පය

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

## අනුවාද

`electron/package.json` වෙතින් තහවුරු කර ඇත:

| පැකේජය             | අනුවාදය                                                   |
| ------------------ | --------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                 |
| `electron-builder` | `^26.18.0`                                                |
| `electron-updater` | `^6.8.11`                                                 |
| `better-sqlite3`   | root `^13.0.3` (Node-API prebuilds — no Electron rebuild) |
| යෙදුම් අනුවාදය     | `3.8.56`                                                  |
| යෙදුම් id          | `online.omniroute.desktop`                                |
| නිෂ්පාදන නම        | `OmniRoute`                                               |

## ස්ක්‍රිප්ට් (root `package.json`)

| පිටපත                             | අරමුණ                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` + ආරම්භ කරයි `localhost:20128` + Electron දියත් කරන තෙක් බලා සිටී   |
| `npm run electron:build`          | Next.js ගොඩනඟා වත්මන් OS සඳහා `electron-builder` ධාවනය කරයි                       |
| `npm run electron:build:win`      | Windows NSIS ස්ථාපකය + අතේ ගෙන යා හැකි (x64) ගොඩනඟයි                              |
| `npm run electron:build:mac`      | macOS DMG (Intel + Apple Silicon) ගොඩනඟයි                                         |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) ගොඩනඟයි                                        |
| `npm run electron:smoke:packaged` | HTTP 200 සඳහා ඇසුරුම් කරන ලද ද්විමය සහ පරීක්ෂණ `/login` දියත් කරයි, පසුව වසා දමයි |

`electron/` වැඩබිම ද හෙලිදරව් කරයි:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` ධාවනය කරයි
- `npm run build:mac-x64` / `build:mac-arm64` — තනි-ආරුක්කු macOS ගොඩනැගීම
- `npm run pack` — නාමාවලිය-දේශීය පරීක්ෂණ සඳහා පමණක් ගොඩනැගීම (ස්ථාපකයක් නොමැත)

## විකල්ප ධාවන කාල ඇසුරුම්

ඩෙස්ක්ටොප් ගොඩනැගීම් වලට ඔවුන්ගේ ස්ථාපකයන් සමඟ විකල්ප ධාවන කාල ලේඛන ප්‍රකාශනය කළ හැක. ස්ථාපිත සේවාදායක ගෙවීමේ `optional-packs.index.json` ( Windows Linux `resources/app` යටතේ) අඩංගු වේ. `browser-runtime` ප්‍රවේශය සඳහා, `packs[].tarball` කියවා බාගන්න** එම නිකුතුවෙන්ම එම නිවැරදි ගොනු නාමය** . සංරක්ෂිත නම් වලට SHA-256 digest ඇතුළත් වේ; විවිධ ගොඩනැගීම් සඳහා විවිධ ලේඛනාගාර අවශ්‍ය විය හැක. බාගත කළ ගොනු නාමය නොවෙනස්ව තබා ගන්න.

ස්ථාපිත යෙදුමේ දර්ශකය සහ තෝරාගත් සංරක්ෂිතය එක් නාමාවලියකට පිටපත් කරන්න, ඉන්පසු එම නිකුතුවෙන් CLI භාවිතා කරන්න:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` සංරක්ෂිත ගොනු නාමය නොව, ස්ථාපනය සහ සත්‍යාපන තත්ත්වය පෙන්වයි. බණ්ඩල් කරන ලද දර්ශකය සංරක්ෂිතය තෝරා ගනී. ස්ථාපනය නිස්සාරණයට පෙර එහි සංරක්ෂිත චෙක්සම් සහ ස්ථාපිත ඇසුරුමක් ප්‍රතිස්ථාපනය කිරීමට පෙර එහි පැකේජ චෙක්සම් සත්‍යාපනය කරයි. එය දේශීය ගොනු කියවයි; එය නැතිවූ ලේඛනාගාර බාගත නොකරයි. ස්ථාපනය කිරීමෙන් පසු යෙදුම නැවත ආරම්භ කරන්න. නිකුතුවට ගැළපෙන වත්කමක් නොමැති නම්, එම නිකුතුවේ වත්කම් හරහා විකල්ප ඇසුරුම ලබා ගත නොහැක.

## නාමාවලි පිරිසැලසුම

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

`main.js` සහ `preload.js` දෙකම වේ**CommonJS `.js`** TypeScript නොවේ. විදැහුම්කරු පාර්ශ්වයේ යතුරු ලියනය `electron/types.d.ts` හි ජීවත් වේ.

## IPC පාලම (`preload.js`)

පූර්ව පැටවීම `contextIsolation: true` සහ `nodeIntegration: false` සමඟ `contextBridge` භාවිතයෙන් `window.electronAPI` මත සුදු ලැයිස්තුගත API නිරාවරණය කරයි.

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

නිරාවරණය වූ ක්රම:

| Renderer ඇමතුම                                                    | ටයිප් කරන්න                  |
| ----------------------------------------------------------------- | ---------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | ආයාචනා කරන්න                 |
| `openExternal(url)`                                               | ආයාචනා කරන්න                 |
| `getDataDir()`                                                    | ආයාචනා කරන්න                 |
| `restartServer()`                                                 | ආයාචනා කරන්න                 |
| `getAppVersion()`                                                 | ආයාචනා කරන්න                 |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | ආයාචනා කරන්න                 |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | යවන්න                        |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | ලබා ගන්න (ආපසු බැහැර කරන්නා) |

ලැබෙන සහායකයින් ආපසු ඒ** විසර්ජන කාර්යය** `removeAllListeners` — මත රඳා පවතිනවාට වඩා මෙය React සංරචක නැවත ගොඩනඟන විට සවන්දෙන්නන්ගේ සමුච්චය වීම වළක්වයි.

## සේවාදායක ජීවන චක්රය

පද්ධති Node සමඟ ස්වදේශීය-මොඩියුල ABI නොගැලපීම වැළැක්වීම සඳහා`main.js` Next.js ස්වාධීන බණ්ඩලය සෘජුවම Electron Node ධාවන කාලය සමඟ ඇති කරයි:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

විශේෂ අවස්ථා:

- `waitForServer()` කවුළුව පෙන්වීමට පෙර තත්පර 30ක් දක්වා URL ඡන්ද විමසීමක් කරයි (සීතල ආරම්භයේදී හිස් තිරයක් නැත).
- `stdio: "pipe"` stdout/stderr අල්ලා ගනී; සූදානම් වාක්‍ය ඛණ්ඩ (`Ready` / `listening`) IPC හරහා `server-status: running` නිකුත් කරයි.
- `before-quit` මනරම් SIGTERM (WAL මුරපොල) සඳහා තත්පර 5ක් බලා සිට පසුව SIGKILL යවයි.
- තැටියේ ඇති වරාය ස්විචරය (`20128`, `3000`, `8080`) නැවතී සේවාදායකය නැවත ආරම්භ කරයි, පසුව BrowserWindow නැවත පූරණය කරයි.

### මීළඟ නිදහස් තොට (තොරතුරු)

පෙරනිමියෙන් embedded සේවාදායකය port `20128` ඉල්ලා එහි නතර වේ. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` සමඟින් (නැවත ආරම්භ කිරීමට අවශ්‍ය විශේෂාංග ධජයක්, පෙරනිමියෙන් ක්‍රියා විරහිතයි), කාර්යබහුල `20128` යෙදුම `20129` ට `20133` කිරීමට උත්සාහ කරයි, එකින් එක, එය බැඳිය හැකි පළමු එක භාවිතා කරයි.

- **කොඩිය කියවන තැන.** Electron ප්‍රධාන ක්‍රියාවලිය CommonJS වන අතර ඕනෑම දත්ත සමුදායක් හෝ උපකරණ පුවරුවක් පැවතීමට පෙර සේවාදායකය ආරම්භ කරයි, එබැවින් එය එහි පරිසරයෙන් ධජය කියවයි: ක්‍රියාවලි පරිසරය, `<DATA_DIR>/.env`, හෝ `<DATA_DIR>/server.env`. ධජයේ උපකරණ පුවරුව ප්‍රතික්‍ෂේප කිරීම ප්‍රධාන ක්‍රියාවලිය මගින් කියවනු නොලැබේ; පරිසර විචල්‍යය සකසා යෙදුම නැවත ආරම්භ කරන්න. ඇසුරුම් කළ යෙදුමට zod පරායත්තතාවයක් නොමැත, එබැවින් ධජ අගය සහ IPC සිදුවීම් `electron/lib/localServerStartup.js` අතින් වලංගු වේ (දැඩි වර්ගය, වරාය පරාසය, සීමා සහිත කේතය, ගැලපෙන ටෝකනය).
- **තහවුරු කළ බැඳීමක් පමණක් ගණන් ගනී.** සේවාදායකයේ දවටනය (`server-ws.mjs`) `listening` හෝ කවචයට සවන්දීමේ දෝෂය පුද්ගලික IPC නාලිකාවක් හරහා වාර්තා කරයි, කවචය පරිසරය හරහා ගමන් කරන එක් උත්සාහයක ටෝකනයක් සමඟ ටැග් කර ඇත (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). කවචය ඊළඟ වරායට ගමන් කරන්නේ ක්‍රියාශීලී දරුවා සහ එම දරුවාගේ පිටවීමෙන් පසුව `EADDRINUSE` වාර්තා කිරීමෙන් පසුව පමණි. `20128` මත `200` පිළිතුරු දෙන තවත් වැඩසටහනක් කිසිවිටෙක කිසිවක් අනුමත නොකරයි: කවුළුව URL, tray , `port-changed`, `server-status`, `get-app-info` සහ සේවාදායකයේ `PORT`/`OMNIROUTE_PORT` සියල්ලම සක්‍රීය දරුවා තහවුරු කළ (සහ එහි සෞඛ්‍ය පරීක්‍ෂණය සමත් වූ) වරාය අනුගමනය කරයි.
- **විෂය පථය.** පෙරනිමි තොට සමඟ පමණක් දේශීය චිත්රක මාදිලිය. පැහැදිලි `PORT` හෝ `OMNIROUTE_PORT`, බෙදීමක් `API_PORT`/`DASHBOARD_PORT`, දුරස්ථ සේවාදායකයක්, dev මාදිලිය සහ හිස රහිත මාදිලිය තනි-වරාය ආරම්භය තබා ගන්න. නැවත ආරම්භ කිරීම සහ තැටි තොට ස්විචරය තහවුරු කළ තොට භාවිත කරමින් තබා ගන්නා අතර නැවත කිසිදා සොයන්නේ නැත. අහඹු-වරාය වැටීමක් නොමැත.
- **සෑම වරායක්ම කාර්යබහුල වන විට** (හෝ `EACCES` වැනි වෙනත් හේතුවක් නිසා බන්ධනය අසාර්ථක වේ) යෙදුම දෝෂ සහිත කොටුවක් පෙන්වන අතර කවුළුවක් විවෘත කිරීම වෙනුවට ඉවත් වේ.
- **උරුම මිටි.** `server-ws.mjs` එහි බැඳීම වාර්තා නොකරන (පැරණි ගොඩනැංවීම්, හෝ හිස් `server.js`) මිටියකට තොටක් තහවුරු කළ නොහැක, එබැවින් සෙවීම ක්‍රියා විරහිත වන අතර ආරම්භය උරුමය වේ.

## Zero-config Secret Bootstrap

පළමු දියත් කිරීමේදී, ප්‍රධාන ක්‍රියාවලිය ස්වයංක්‍රීයව උත්පාදනය වන අතර අතුරුදහන් වූ රහස් දිගටම පවතී:

| රහස                      | මූලාශ්රය                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                          |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (සංකේතනය කළ ක්‍රෙඩිට් දැනටමත් පවතී නම් ප්‍රතික්ෂේප කරයි) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                          |

`<DATA_DIR>/server.env` දක්වා දිගටම පැවතුනි. `DATA_DIR` විසඳන්නේ:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` හෝ `~/.omniroute`
- macOS: `~/.omniroute`

## පරිසර ගොනු සෙවීම

සේවාදායකය බිහි කිරීමට පෙර, ප්‍රධාන ක්‍රියාවලිය (`getPreferredEnvFilePath()` in `electron/main.js`) තෝරා ගනී** එකක්** `.env` ගොනුව: පවතින ඒවායින් පළමුවැන්න.

1. `$DATA_DIR/.env`, පරිසරය තුළ `DATA_DIR` සැකසූ විට යෙදුම දියත් කරන ලදී.
2. `<resolved DATA_DIR>/.env`, ඉහත ආකාරයටම පෙරනිමි භාවිතා කරමින්: Windows මත `%APPDATA%\omniroute\.env`, `$XDG_CONFIG_HOME/omniroute/.env` හෝ `~/.omniroute/.env` මත Linux සහ macOS.
3. `.env` ක්‍රියාවලියේ වැඩ කරන නාමාවලියෙහි.

ප්‍රධාන ක්‍රියාවලිය කියවන්නේ එම ගොනුව පමණි; පසුව අපේක්ෂකයින් ඒකාබද්ධ නොවේ. එවිට සේවාදායක පරිසරය මෙම ප්‍රමුඛතාවය සමඟ ගොඩනගා ඇත (ඉහළම පළමු):

1. Electron ක්‍රියාවලි පරිසරය (යෙදුම දියත් කරන ඕනෑම දෙයකින් විචල්‍යයන් උරුම වේ).
2. තෝරාගත් `.env` ගොනුව.
3. `<DATA_DIR>/server.env` (ඉහත බූට්ස්ට්‍රැප් රහස්).

යෙදුම ආරම්භ වන විට ක්‍රියාවලි පරිසරය ග්‍රහණය කර ගනී, එබැවින් යෙදුම ක්‍රියාත්මක වන විට පද්ධතියක් හෝ පරිශීලක පරිසර විචල්‍යයක් (එය එහි කවුළුව වැසූ පසු තැටියේ වාඩි වී සිටින විට ඇතුළුව) යෙදුම සම්පූර්ණයෙන්ම ඉවත් වී නැවත දියත් කරන තෙක් සේවාදායකය වෙත ළඟා නොවේ. `CONTEXT_LENGTH_<PROVIDER>` වැනි ධාවන කාල බොත්තම් සඳහා ( [පරිසර විචල්‍ය බලන්න: එක්-සැපයුම්කරු සන්දර්භය දිග](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), `.env` ගොනුවට කැමති, පසුව සම්පූර්ණයෙන්ම ඉවත් වන්න (තැටි,** ඉවත් වන්න** ) සහ නැවත දියත් කරන්න.

## කවුළුව සහ තැටි

- `BrowserWindow`: 1400 × 900 (මිනිත්තු 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, රථවාහන ආලෝකය `{ x: 16, y: 16 }` හිදී.
- Windows/Linux: ස්වදේශීය මාතෘකා තීරුව.
- වසන්න බොත්තම තැටියට අවම කරයි; තැටි මෙනුව ඇත** OmniRoute විවෘත කරන්න** ,** උපකරණ පුවරුව විවෘත කරන්න** (බාහිර බ්‍රව්සරය),** සේවාදායක වරාය** උප මෙනුව,** යාවත්කාලීන සඳහා පරීක්ෂා කරන්න** ,** ඉවත් වන්න** .

## අන්තර්ගත ආරක්ෂණ ප්‍රතිපත්තිය

`session.defaultSession.webRequest.onHeadersReceived` හරහා සකසන්න. කැපී පෙනෙන නියෝග:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev මාදිලිය `'unsafe-eval'` `script-src` වෙත පමණක් එකතු කරයි

## ස්වයංක්‍රීය යාවත්කාලීන කිරීම

GitHub සපයන්නා (`cheaper-inference/OmniRoute`) සමඟ `electron-updater` භාවිතා කරයි.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- සිදුවීම් `update-status` IPC හරහා විදැහුම්කරු වෙත යොමු කරන ලදී: `checking`, `available`, `not-available`, `downloading` ( `percent` සමඟ ), `downloaded`, `error`
- `installUpdate()` සේවාදායකය මරා දමා `autoUpdater.quitAndInstall()` අමතන්න
- dev මාතයෙන් මඟ හැරිය (`!app.isPackaged`)

## නල මාර්ගයක් සාදන්න

1. `npm run build` → Next.js `.next/standalone` ස්වාධීන.
2. `prepare-electron-standalone.mjs` → නැවත `.next/electron-standalone` බවට පත් කර `server.js` + `required-server-files.json` ඇතුළත නිරපේක්ෂ මාර්ග නැවත ලියයි, එවිට බණ්ඩලය නැවත ස්ථානගත කළ හැකිය.
3. `electron-builder` පැකේජ `main.js`, `preload.js`, `node_modules`, සහ `extraResources: { ../.next/electron-standalone → app }`.

### ජීවන චක්‍ර ස්ක්‍රිප්ට් අබල කර ස්ථාපනය කරන්න

`npm ci --ignore-scripts` `electron/` වලින් ධාවනය කරන්න. ඩෙස්ක්ටොප් අගුළු ගොනුවට අනුමත ස්ථාපන කොකු නොමැත. මුදා හැරීමේ කාර්ය ප්‍රවාහය බෙදාගත් ස්වාධීන සහ එක් ධාවකයෙකුගේ පසුබෑම සඳහා එකම ස්ක්‍රිප්ට්-රහිත මූල ස්ථාපනය භාවිතා කරයි, පසුව ඇසුරුම් කිරීමට පෙර වේදිකා විකල්ප හයිඩ්‍රේට් කරයි.

`prepare:bundle` සත්කාරක සඳහා වේදිකාගත `better-sqlite3` පැකේජය සහ Node-API prebuild අවශ්‍ය වේ. හරස් ඇසුරුම් සඳහා, ස්ථාපක ඉලක්ක වලට ගැලපෙන පරිදි `ELECTRON_TARGET_PLATFORM` සහ `ELECTRON_TARGET_ARCHS` සකසන්න. Linux නිකුතුව glibc prebuilds දෙකම පරීක්ෂා කිරීමට `linux` සහ `x64,arm64` භාවිතා කරයි.

### ඉලක්ක ගොඩනඟන්න

| OS      | ඉලක්ක                                    |
| ------- | ---------------------------------------- |
| Windows | NSIS ස්ථාපකය + අතේ ගෙන යා හැකි (x64)     |
| macOS   | DMG (Intel + arm64, යෙදුම් වෙත ඇද දමන්න) |
| Linux   | AppImage + DEB (x64 + arm64)             |

NSIS සැකසුම්: `oneClick: false`, පරිශීලකයාට ස්ථාපන නාමාවලිය තෝරා ගැනීමට ඉඩ දෙයි, ඩෙස්ක්ටොප් සහ ආරම්භක-මෙනු කෙටිමං සාදයි.

### Microsoft ගබඩා සංස්කරණය

Windows මත x64 MSIX ගොඩනඟන්න. හවුල්කාර මධ්‍යස්ථානයේ යෙදුම වෙන් කිරීමෙන් පසු, යෙදුමේ අනන්‍යතා විස්තරවලින් පැකේජ අනන්‍යතා නම, ප්‍රකාශක කැපී පෙනෙන නම සහ ප්‍රකාශක සංදර්ශක නම පිටපත් කරන්න. root සහ Electron පරායත්තයන් ස්ථාපනය කර ඇති විට, මෙම විධාන PowerShell හි repo root වෙතින් ක්‍රියාත්මක කරන්න.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

ගබඩාව ගොඩ නැගීම ස්වාධීන බණ්ඩලය අදියර කර `.msix` සිට `.build/electron-store/` දක්වා ලියයි. අත්සන් කිරීමේ සහතිකයක් සපයා නොමැති විට ගබඩාව ඉදිරිපත් කළ පැකේජයට අත්සන් කරයි. `node scripts/build/generate-appx-tiles.mjs` සමඟ යෙදුම් නිරූපකය වෙනස් කිරීමෙන් පසු ටයිල් පින්තූර නැවත උත්පාදනය කරන්න.

ගබඩා පැකේජ මෙම සංස්කරණය ස්වයංක්‍රීයව සක්‍රීය කරයි. සාමාන්‍ය ඩෙස්ක්ටොප් තැනීමක ගබඩා සීමාවන් ක්‍රියාත්මක කිරීමට, දියත් කිරීමට පෙර Electron ප්‍රධාන ක්‍රියාවලි පරිසරය තුළ `OMNIROUTE_STORE_EDITION=1` හෝ `true` සකසන්න. ප්‍රධාන ක්‍රියාවලිය එහි කාවැද්දූ සේවාදායකය සඳහා සංස්කරණය සකසයි. මෙම ධජය සඳහා `.env` හෝ `server.env` භාවිතා කරන්න, සේවාදායකය තනිවම ධාවනය කරන විට පමණි.

Store සංස්කරණය desktop autostart, MITM සහ traffic interception controls, Management cloudflared tunnel (binary download and launch) සහ Tailscale installer අබල කරයි. ngrok සහ දැනටමත් ස්ථාපනය කර ඇති Tailscale සේවාලාභියෙකු පවතී. එය `/api/services` යටතේ කාවැද්දූ සේවා හසුරුවන්නන් වෙත වන සියලුම ඉල්ලීම් අවහිර කරයි, කාවැද්දූ සේවා ස්වයංක්‍රීය ආරම්භය මඟ හරියි, සහ ඒවායේ ගබඩා කර ඇති මාදිලි නොමැති බව සලකුණු කරයි. එය `/api/local` (දේශීය සේවා දියත් කිරීම්), `/api/vnc-session`, සහ `/api/system/version` යටතේ විකෘති කිරීම් අවහිර කරයි.

Store සංස්කරණය `POST /api/plugins/marketplace/install` හරහා ප්ලගින වෙළඳපල ස්ථාපනය අවහිර කරන අතර `GET` ඇතුළුව කළමනාකරණ ප්‍රතිපත්තිය මගින් හසුරුවන සෑම HTTP ක්‍රමයක් සඳහාම `/api/version-manager/check-update` හි CLIProxyAPI යාවත්කාලීන සෙවීම අවහිර කරයි. ස්ථානීය ෆෝල්ඩරවලින් ස්ථාපිත ප්ලගීන සහ ප්ලගීන පවතී. cloudflared සහ AgentBridge සඳහා දේශීය තත්ත්‍වයේ කියවීම් පවතී. ගොඩනඟන ලද කුසලතා `eval_code` සහ `execute_command` වැලිපිල්ල බහාලුමක් ආරම්භ කිරීමට පෙර ඉල්ලීම් ප්‍රතික්ෂේප කරයි.

පාලනයක් අක්‍රිය කර ඇති විට, උපකරණ පුවරුව " Microsoft Store සංස්කරණයේ නොමැත" පෙන්වයි. ක්‍රියාව අසාර්ථක වීමට ඉඩ දෙනවා වෙනුවට. දැන්වීම Antigravity MITM කාඩ්පත, Cloudflare උමග සහ Tailscale ස්ථාපන ක්‍රියා, නියෝජිත පාලම, රථවාහන පරීක්ෂක සහ කාවැද්දූ සේවා පිටු සහ කුසලතා වැලිපිල්ල මත දිස් වේ.

Microsoft වෙළඳසැල යෙදුම් යාවත්කාලීන ලබා දෙයි. උපකරණ පුවරුව මුදා හැරීම් බැලීම් මඟහරින අතර එහි යාවත්කාලීන බැනරය සහ බාගත කිරීමේ සබැඳිය සඟවයි. [Microsoft ගබඩා ප්‍රතිපත්ති](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

උපකරණ පුවරුව මුල් පිටුවේ හවුල්කාර කාඩ්පත් (Kimi, ලාභ අනුමානය සහ OmniCopilot) සහ Combos පිටුවේ Kimi කේතීකරණ පෙරසැකසුම් ද සඟවයි.

Store සංස්කරණයේ, Claude Code, GitHub Copilot CLI, සහ Codex CLI සඳහා ස්වයංක්‍රීය අනුවාද සෙවීම් සඳහා අදාළ සැපයුම්කරු සඳහා සක්‍රිය සම්බන්ධතාවක් අවශ්‍ය වේ. OpenRouter සපයන්නාගේ සංඛ්‍යාලේඛන ඉල්ලුම මත නැවුම් කරයි, සහ ආරම්භක මාදිලි නාමාවලිය උණුසුම් කිරීම සජීවී AI හෝඩ් නැවුම් කිරීම මග හරියි. උපකරණ පුවරුව සහ ප්‍රලේඛන භාෂා තේරීම් කාරකයන් ඇසුරුම් කළ ධජ භාවිතා කරන අතර npm ගෝලීය-උපසර්ගය හඳුනාගැනීම npm හි යාවත්කාලීන දැනුම්දීම අක්‍රීය කරයි.

#### .msix ගොඩනැගීම

කාර්ය ප්‍රවාහය ගබඩාවේ පෙරනිමි ශාඛාව මත වූ පසු, විවෘත කරන්න** ක්‍රියා → Build Microsoft Store MSIX → වැඩ ප්‍රවාහය ධාවනය කරන්න** . ඔබගේ යෙදුමෙන් අගයන් පිටපත් කරන්න** නිෂ්පාදන කළමනාකරණය → නිෂ්පාදන අනන්‍යතාවය** හවුල්කාර මධ්‍යස්ථානයේ පිටුව.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

ධාවනය සාර්ථක වූ පසු, `omniroute-store-msix` බාගන්න** පුරාවස්තු** . එහි අත්සන් නොකළ x64 `.msix` අඩංගු වන අතර එය දින තුනක් සඳහා රඳවා තබා ගනී.

## දුම් පරීක්ෂණ ඇසුරුම් කළ ගොඩනැගීම

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- වත්මන් වේදිකාව සඳහා `electron/dist-electron/` හි ඇසුරුම් කරන ලද ද්විමය ස්වයංක්‍රීයව සොයා ගනී.
- හුදකලා `HOME`/`APPDATA`/`XDG_*` නාමාවලි සමඟ දියත් කරයි, එබැවින් එය සංවර්ධක දත්ත ස්පර්ශ නොකරයි.
- තත්පර 45ක් ඇතුළත HTTP 200 සඳහා ඡන්ද විමසීම් `http://127.0.0.1:20128/login`.
- මාරක රටා සඳහා ඔරලෝසු stderr/stdout (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, ආදිය).
- සූදානමෙන් පසු ස්ථායී ධාවන කාලය තත්පර 2ක් රැඳී සිට, පසුව SIGTERM නිකුත් කර වරාය නිදහස් වන තෙක් බලා සිටියි.
- CI හි, ස්වයංක්‍රීයව `--no-sandbox --disable-gpu` (සහ Linux මත `--disable-dev-shm-usage` ) පසු කරයි.

Env අභිබවා යයි: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## කේත අත්සන් කිරීම

`electron/package.json` කරයි** නැත** සෘජුවම අක්තපත්‍ර අත්සන් කිරීම. ඒවා env vars හරහා `electron-builder` වෙත යවන්න:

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

AppImage අත්සන් කිරීම වෛකල්පිත — සකසන්න `LINUX_GPG_KEY` අත්සන් කරන්නේ නම්.

## බෙදා හැරීම

කෞතුක වස්තු `electron/dist-electron/` හි ගොඩබසිනු ඇත:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

නිකුතු GitHub Releases (`cheaper-inference/OmniRoute`) වෙත ප්‍රකාශයට පත් කරනු ලැබේ, එය `electron-updater` නව අනුවාද සඳහා පරීක්ෂා කරයි.

## දෝෂගවේෂණය

| රෝග ලක්ෂණය                                                     | නිවැරදි කරන්න                                                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` පසු Electron ප්රධාන bump | better-sqlite3 v13 ships Node-API — re-run `npm install` root සහ `prepare:bundle` (එය වත්මන් වේදිකාව සඳහා prebuild සත්‍යාපනය කරයි) |
| ස්වදේශීය මොඩියුලය සඳහා`ERR_DLOPEN_FAILED`                      | `prepare:bundle` — නැවත ධාවනය කරන්න වත්මන් වේදිකාව සඳහා Node-API prebuild අස්ථානගත වූ විට එය වේගයෙන් අසාර්ථක වේ                    |
| Linux මත කවුළුව හිස්ව දිස්වේ                                   | Next.js සේවාදායකය ඇත්ත වශයෙන්ම PORT වෙත බැඳී ඇති බව තහවුරු කරන්න ( `[Server]` ලඝු-සටහන් පරීක්ෂා කරන්න)                             |
| macOS නොතාරිස්කරණ කුටි                                         | `APPLE_*` vars අපනයනය කරන බව සහතික කර ගන්න, `.env` හි පමණක් නොවේ                                                                   |
| Windows SmartScreen අනතුරු ඇඟවීම                               | EV සහතිකය සමඟ අත්සන් කරන්න, නැතහොත් පරිශීලකයන් → "කෙසේ හෝ ධාවනය කරන්න" දකුණු ක්ලික් කරන්න                                          |
| තොට-භාවිතය සමඟ දුම් පරීක්ෂණය අසාර්ථක වේ                        | `electron:smoke:packaged` ධාවනය කිරීමට පෙර 20128 ඕනෑම දේශීය dev සේවාදායකයක් නවත්වන්න                                               |

## එසේම බලන්න

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- මූලාශ්රය: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- සහායකයින්: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
