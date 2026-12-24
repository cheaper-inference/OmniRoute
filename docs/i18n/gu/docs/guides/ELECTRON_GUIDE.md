# Electron Desktop Guide (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **સત્યનો સ્ત્રોત:** `electron/` વર્કસ્પેસ

OmniRoute એક ક્રોસ-પ્લેટફોર્મ ડેસ્કટોપ એપ (Windows / macOS / Linux) પર બિલ્ટ**Electron 45** +** ઇલેક્ટ્રોન-બિલ્ડર 26.18** . ડેસ્કટોપ એપ Next.js સ્ટેન્ડઅલોન સર્વરને બાળ પ્રક્રિયા તરીકે બનાવે છે, તેના પર `BrowserWindow` નિર્દેશ કરે છે અને સિસ્ટમ ટ્રે, ઓટો-અપડેટર, IPC બ્રિજ અને ઝીરો-કોન્ફિગ સિક્રેટ બુટસ્ટ્રેપ ઉમેરે છે.

## આર્કિટેક્ચર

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

## આવૃત્તિઓ

`electron/package.json` થી પુષ્ટિ:

| પેકેજ              | સંસ્કરણ                                                 |
| ------------------ | ------------------------------------------------------- |
| `electron`         | `^45.8.2`                                               |
| `electron-builder` | `^26.18.0`                                              |
| `electron-updater` | `^6.8.11`                                               |
| `better-sqlite3`   | રુટ `^13.0.3` (નોડ-API પ્રીબિલ્ડ — નો Electron રિબિલ્ડ) |
| એપ્લિકેશન સંસ્કરણ  | `3.8.56`                                                |
| એપ્લિકેશન આઈડી     | `online.omniroute.desktop`                              |
| ઉત્પાદન નામ        | `OmniRoute`                                             |

## સ્ક્રિપ્ટ્સ (રુટ `package.json`)

| સ્ક્રિપ્ટ                         | હેતુ                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` શરૂ થાય છે + `localhost:20128` + Electron લોન્ચ થવાની રાહ જુએ છે     |
| `npm run electron:build`          | Next.js બનાવે છે પછી વર્તમાન OS માટે `electron-builder` ચલાવે છે                   |
| `npm run electron:build:win`      | Windows NSIS ઇન્સ્ટોલર + પોર્ટેબલ (x64) બનાવે છે                                   |
| `npm run electron:build:mac`      | macOS DMG બનાવે છે (Intel + Apple Silicon)                                         |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) બનાવે છે                                        |
| `npm run electron:smoke:packaged` | પેકેજ્ડ બાઈનરી લોન્ચ કરે છે અને HTTP 200 માટે `/login` તપાસ કરે છે, પછી બંધ થાય છે |

`electron/` વર્કસ્પેસ પણ છતી કરે છે:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` ચલાવે છે
- `npm run build:mac-x64` / `build:mac-arm64` — સિંગલ-કમાન macOS બિલ્ડ્સ
- સ્થાનિક પરીક્ષણ માટે`npm run pack` — ડિરેક્ટરી-માત્ર બિલ્ડ (કોઈ ઇન્સ્ટોલર નથી)

## વૈકલ્પિક રનટાઇમ પેક

ડેસ્કટોપ બિલ્ડ્સ તેમના ઇન્સ્ટોલર્સની સાથે વૈકલ્પિક રનટાઇમ આર્કાઇવ્સ પ્રકાશિત કરી શકે છે. ઇન્સ્ટોલ કરેલ સર્વર પેલોડમાં `optional-packs.index.json` ( Windows અને Linux પર `resources/app` હેઠળ) છે. `browser-runtime` એન્ટ્રી માટે, `packs[].tarball` વાંચો અને ડાઉનલોડ કરો** તે જ પ્રકાશનમાંથી ચોક્કસ ફાઇલનામ** . આર્કાઇવ નામોમાં SHA-256 ડાયજેસ્ટનો સમાવેશ થાય છે; વિવિધ બિલ્ડ્સને વિવિધ આર્કાઇવ્સની જરૂર પડી શકે છે. ડાઉનલોડ કરેલ ફાઇલનામને યથાવત રાખો.

ઇન્સ્ટોલ કરેલ એપ્લિકેશનની અનુક્રમણિકા અને પસંદ કરેલ આર્કાઇવને એક નિર્દેશિકામાં કૉપિ કરો, પછી સમાન પ્રકાશનમાંથી CLI ઉપયોગ કરો:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` સ્થાપન અને ચકાસણી સ્થિતિ દર્શાવે છે, આર્કાઇવ ફાઇલનામ નહીં. બંડલ કરેલ ઇન્ડેક્સ આર્કાઇવ પસંદ કરે છે. સ્થાપન નિષ્કર્ષણ પહેલાં તેના આર્કાઇવ ચેકસમ અને ઇન્સ્ટોલ કરેલ પેકને બદલતા પહેલા તેના પેકેજ ચેકસમની ચકાસણી કરે છે. તે સ્થાનિક ફાઇલો વાંચે છે; તે ગુમ થયેલ આર્કાઇવ્સ ડાઉનલોડ કરતું નથી. ઇન્સ્ટોલેશન પછી એપ્લિકેશનને ફરીથી પ્રારંભ કરો. જો રિલીઝમાં કોઈ મેળ ખાતી સંપત્તિ નથી, તો તે રિલીઝની સંપત્તિઓ દ્વારા વૈકલ્પિક પૅક ઉપલબ્ધ નથી.

## ડિરેક્ટરી લેઆઉટ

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

`main.js` અને `preload.js` બંને છે**CommonJS `.js` ફાઇલો** , TypeScript નહીં . રેન્ડરર-સાઇડ ટાઇપિંગ્સ `electron/types.d.ts` માં રહે છે.

## IPC બ્રિજ (`preload.js`)

પ્રીલોડ `contextIsolation: true` અને `nodeIntegration: false` સાથે `contextBridge` નો ઉપયોગ કરીને `window.electronAPI` પર વ્હાઇટલિસ્ટેડ API એક્સપોઝ કરે છે.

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

ખુલ્લી પદ્ધતિઓ:

| રેન્ડરર કૉલ                                                       | પ્રકાર                        |
| ----------------------------------------------------------------- | ----------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | બોલાવવું                      |
| `openExternal(url)`                                               | બોલાવવું                      |
| `getDataDir()`                                                    | બોલાવવું                      |
| `restartServer()`                                                 | બોલાવવું                      |
| `getAppVersion()`                                                 | બોલાવવું                      |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | બોલાવવું                      |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | મોકલો                         |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | પ્રાપ્ત કરો (રિટર્ન ડિસ્પોઝર) |

પ્રાપ્ત સહાયકો પરત કરે છે a** નિકાલ કરનાર કાર્ય** `removeAllListeners` — પર આધાર રાખવાને બદલે જ્યારે React ઘટકો ફરીથી માઉન્ટ થાય છે ત્યારે આ સાંભળનારને સંચય અટકાવે છે.

## સર્વર જીવનચક્ર

`main.js` સિસ્ટમ નોડ સાથે નેટિવ-મોડ્યુલ ABI મિસમેચ ટાળવા માટે Electron નોડ રનટાઇમ સાથે Next.js સ્ટેન્ડઅલોન બંડલને સીધું બનાવે છે:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

હાઇલાઇટ્સ:

- `waitForServer()` વિન્ડો બતાવતા પહેલા URL ને 30 સેકન્ડ સુધી પોલ કરે છે (કોલ્ડ સ્ટાર્ટ પર કોઈ ખાલી સ્ક્રીન નહીં).
- `stdio: "pipe"` stdout/stderr મેળવે છે; તૈયાર શબ્દસમૂહો (`Ready` / `listening`) IPC ઉપર `server-status: running` બહાર કાઢે છે.
- `before-quit` આકર્ષક SIGTERM (WAL ચેકપોઇન્ટ) માટે 5 સેકંડ સુધી રાહ જુએ છે પછી SIGKILL મોકલે છે.
- ટ્રેમાં પોર્ટ સ્વિચર (`20128`, `3000`, `8080`) અટકે છે અને સર્વરને પુનઃપ્રારંભ કરે છે, પછી BrowserWindow ને ફરીથી લોડ કરે છે.

### આગલું મફત પોર્ટ (ઓપ્ટ-ઇન)

મૂળભૂત રીતે એમ્બેડેડ સર્વર પોર્ટ `20128` માટે પૂછે છે અને ત્યાં અટકી જાય છે. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` સાથે (પુનઃપ્રારંભ-જરૂરી સુવિધા ફ્લેગ, ડિફોલ્ટ બંધ), વ્યસ્ત `20128` એપ્લિકેશનને `20129` થી `20133` કરવાનો પ્રયાસ કરે છે, એક સમયે એક, અને તે બાંધી શકે તે પ્રથમનો ઉપયોગ કરે છે.

- **જ્યાં ધ્વજ વંચાય છે.** Electron મુખ્ય પ્રક્રિયા CommonJS છે અને કોઈપણ ડેટાબેઝ અથવા ડેશબોર્ડ અસ્તિત્વમાં હોય તે પહેલાં સર્વર શરૂ કરે છે, તેથી તે તેના પર્યાવરણમાંથી ધ્વજ વાંચે છે: પ્રક્રિયા પર્યાવરણ, `<DATA_DIR>/.env`, અથવા `<DATA_DIR>/server.env`. ધ્વજનું ડેશબોર્ડ ઓવરરાઇડ મુખ્ય પ્રક્રિયા દ્વારા વાંચવામાં આવતું નથી; પર્યાવરણ વેરીએબલ સેટ કરો અને એપને રીસ્ટાર્ટ કરો. પેકેજ્ડ એપમાં કોઈ ઝોડ ડિપેન્ડન્સી નથી, તેથી ફ્લેગ વેલ્યુ અને IPC ઈવેન્ટ્સને `electron/lib/localServerStartup.js` (કડક પ્રકાર, પોર્ટ રેન્જ, બાઉન્ડેડ કોડ, મેચિંગ ટોકન) માં હાથથી માન્ય કરવામાં આવે છે.
- **માત્ર પુષ્ટિ થયેલ બાઈન્ડ ગણાય છે.** સર્વર રેપર (`server-ws.mjs`) ખાનગી IPC ચેનલ પર શેલને `listening` અથવા સાંભળવાની ભૂલની જાણ કરે છે, પ્રતિ-પ્રયાસ ટોકન સાથે ટૅગ કરેલ છે કે શેલ પર્યાવરણ (`OMNIROUTE_EMBEDDED_BIND_TOKEN`)માંથી પસાર થાય છે. સક્રિય બાળક દ્વારા `EADDRINUSE` અને તે બાળકની બહાર નીકળ્યા પછી જ શેલ આગળના પોર્ટ પર જાય છે. `20128` પર `200` જવાબ આપતો બીજો પ્રોગ્રામ ક્યારેય કંઈપણ અધિકૃત કરતું નથી: વિન્ડો URL, ટ્રે, `port-changed`, `server-status`, `get-app-info` અને સર્વરના `PORT`/`OMNIROUTE_PORT` બધા પોર્ટને અનુસરે છે જે સક્રિય બાળકે પુષ્ટિ કરી છે (અને તેની આરોગ્ય તપાસ પાસ કરી છે).
- **અવકાશ.** માત્ર ડિફોલ્ટ પોર્ટ સાથે સ્થાનિક ગ્રાફિકલ મોડ. સ્પષ્ટ `PORT` અથવા `OMNIROUTE_PORT`, સ્પ્લિટ `API_PORT`/`DASHBOARD_PORT`, રિમોટ સર્વર, ડેવ મોડ અને હેડલેસ મોડ સિંગલ-પોર્ટ સ્ટાર્ટઅપ રાખે છે. પુનઃપ્રારંભ થાય છે અને ટ્રે પોર્ટ સ્વિચર પુષ્ટિ થયેલ પોર્ટનો ઉપયોગ કરવાનું ચાલુ રાખે છે અને ફરી ક્યારેય શોધશો નહીં. ત્યાં કોઈ રેન્ડમ-પોર્ટ ફોલબેક નથી.
- **જ્યારે દરેક પોર્ટ વ્યસ્ત છે** (અથવા `EACCES` જેવા અન્ય કારણસર બાઈન્ડ નિષ્ફળ જાય છે) એપ એરર બોક્સ બતાવે છે અને વિન્ડો ખોલવાને બદલે બહાર નીકળી જાય છે.
- **લેગસી બંડલ્સ.** એક બંડલ કે જેનું `server-ws.mjs` તેના બાઈન્ડની જાણ કરતું નથી (જૂના બિલ્ડ્સ, અથવા એકદમ `server.js`) પોર્ટની પુષ્ટિ કરી શકતું નથી, તેથી શોધ બંધ રહે છે અને સ્ટાર્ટઅપ એ વારસો છે.

## શૂન્ય-રૂપરેખા ગુપ્ત બુટસ્ટ્રેપ

પ્રથમ પ્રક્ષેપણ પર, મુખ્ય પ્રક્રિયા સ્વતઃ જનરેટ કરે છે અને ગુમ થયેલ રહસ્યોને ચાલુ રાખે છે:

| ગુપ્ત                    | સ્ત્રોત                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                               |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (જો એન્ક્રિપ્ટેડ ક્રેડિટ પહેલેથી અસ્તિત્વમાં હોય તો નકારે છે) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                               |

`<DATA_DIR>/server.env` માટે ચાલુ રાખ્યું. `DATA_DIR` ઉકેલે છે:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` અથવા `~/.omniroute`
- macOS: `~/.omniroute`

## પર્યાવરણ ફાઇલ લુકઅપ

સર્વર બનાવતા પહેલા, મુખ્ય પ્રક્રિયા (`getPreferredEnvFilePath()` in `electron/main.js`) પસંદ કરે છે** એક** `.env` ફાઇલ: આમાંથી પ્રથમ અસ્તિત્વમાં છે.

1. `$DATA_DIR/.env`, જ્યારે `DATA_DIR` પર્યાવરણમાં સેટ હોય ત્યારે એપ સાથે લોન્ચ કરવામાં આવી હતી.
2. `<resolved DATA_DIR>/.env`, ઉપરના સમાન ડિફોલ્ટનો ઉપયોગ કરીને: Windows પર `%APPDATA%\omniroute\.env`, `$XDG_CONFIG_HOME/omniroute/.env` અથવા Linux અને macOS પર `~/.omniroute/.env`.
3. પ્રક્રિયા વર્કિંગ ડિરેક્ટરીમાં`.env`.

મુખ્ય પ્રક્રિયા ફક્ત તે જ ફાઇલને વાંચે છે; પછીના ઉમેદવારોને મર્જ કરવામાં આવ્યાં નથી. સર્વર પર્યાવરણ પછી આ અગ્રતા સાથે બનાવવામાં આવે છે (સૌથી વધુ પ્રથમ):

1. Electron પ્રક્રિયા પર્યાવરણ (એપને જે કંઈપણ લોન્ચ કર્યું તેમાંથી વારસામાં મળેલ ચલ).
2. પસંદ કરેલ `.env` ફાઇલ.
3. `<DATA_DIR>/server.env` (ઉપરના બુટસ્ટ્રેપ રહસ્યો).

જ્યારે એપ શરૂ થાય છે ત્યારે પ્રોસેસ એન્વાયર્નમેન્ટ કેપ્ચર થાય છે, તેથી એપ ચાલી રહી હોય ત્યારે સિસ્ટમ અથવા યુઝર એન્વાયરમેન્ટ વેરીએબલ સેટ કરે છે (તેની વિન્ડો બંધ થયા પછી તે ટ્રેમાં બેસે છે તે સહિત) જ્યાં સુધી એપ સંપૂર્ણપણે બંધ ન થાય અને ફરીથી લોંચ ન થાય ત્યાં સુધી સર્વર સુધી પહોંચતું નથી. રનટાઇમ નોબ્સ જેમ કે `CONTEXT_LENGTH_<PROVIDER>` માટે ( [પર્યાવરણ વેરીએબલ્સ જુઓ: પ્રતિ-પ્રદાતા સંદર્ભ લંબાઈ](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), `.env` ફાઇલને પ્રાધાન્ય આપો, પછી સંપૂર્ણપણે બહાર નીકળો (ટ્રે,** છોડો** ) અને ફરીથી લોંચ કરો.

## વિન્ડો અને ટ્રે

- `BrowserWindow`: 1400 × 900 (મિનિટ 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, `{ x: 16, y: 16 }` પર ટ્રાફિક-લાઇટ.
- Windows/Linux: મૂળ શીર્ષક પટ્ટી.
- બંધ કરો બટન ટ્રેમાં નાનું કરે છે; ટ્રે મેનુ છે** OmniRoute ખોલો** ,** ડેશબોર્ડ ખોલો** (બાહ્ય બ્રાઉઝર),** સર્વર પોર્ટ** સબમેનુ** અપડેટ્સ માટે તપાસો** ,** છોડો** .

## સામગ્રી સુરક્ષા નીતિ

`session.defaultSession.webRequest.onHeadersReceived` દ્વારા સેટ કરો. નોંધપાત્ર નિર્દેશો:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- દેવ મોડ ફક્ત `script-src` માં `'unsafe-eval'` ઉમેરે છે

## સ્વતઃ અપડેટ

GitHub પ્રદાતા (`cheaper-inference/OmniRoute`) સાથે `electron-updater` ઉપયોગ કરે છે.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- `update-status` IPC દ્વારા રેન્ડરરને મોકલેલ ઇવેન્ટ્સ : `checking`, `available`, `not-available`, `downloading` ( `percent` સાથે), `downloaded`, `error`
- `installUpdate()` સર્વરને મારી નાખે છે પછી `autoUpdater.quitAndInstall()` ને કૉલ કરે છે
- દેવ મોડમાં છોડ્યું (`!app.isPackaged`)

## પાઇપલાઇન બનાવો

1. `.next/standalone` માં`npm run build` → Next.js સ્ટેન્ડઅલોન .
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` માં ફરીથી તબક્કામાં આવે છે અને `server.js` + `required-server-files.json` અંદર સંપૂર્ણ પાથને ફરીથી લખે છે જેથી બંડલ પુનઃસ્થાપિત કરી શકાય.
3. `electron-builder` પેકેજો `main.js`, `preload.js`, `node_modules`, અને `extraResources: { ../.next/electron-standalone → app }`.

### લાઇફસાઇકલ સ્ક્રિપ્ટ્સ અક્ષમ કરીને ઇન્સ્ટોલ કરો

`electron/` માં `npm ci --ignore-scripts` ચલાવો. ડેસ્કટૉપ લૉકફાઇલમાં કોઈ મંજૂર ઇન્સ્ટોલ હૂક નથી. રીલીઝ વર્કફ્લો શેર કરેલ સ્ટેન્ડઅલોન અને પ્રતિ-રનર ફોલબેક માટે સમાન સ્ક્રિપ્ટ-ફ્રી રૂટ ઇન્સ્ટોલનો ઉપયોગ કરે છે, પછી પેકેજિંગ પહેલાં પ્લેટફોર્મ વિકલ્પોને હાઇડ્રેટ કરે છે.

`prepare:bundle` સ્ટેજ કરેલ `better-sqlite3` પેકેજ અને યજમાન માટે નોડ-API પ્રીબિલ્ડની જરૂર છે. ક્રોસ-પેકેજિંગ માટે, ઇન્સ્ટોલર લક્ષ્યો સાથે મેળ કરવા માટે `ELECTRON_TARGET_PLATFORM` અને `ELECTRON_TARGET_ARCHS` સેટ કરો. Linux રિલીઝ બંને glibc પ્રીબિલ્ડને તપાસવા માટે `linux` અને `x64,arm64` ઉપયોગ કરે છે.

### લક્ષ્યો બનાવો

| OS      | લક્ષ્યો                                   |
| ------- | ----------------------------------------- |
| Windows | NSIS ઇન્સ્ટોલર + પોર્ટેબલ (x64)           |
| macOS   | DMG (Intel + arm64, ડ્રેગ-ટુ-એપ્લિકેશન્સ) |
| Linux   | AppImage + DEB (x64 + arm64)              |

NSIS સેટિંગ્સ: `oneClick: false`, વપરાશકર્તાને ઇન્સ્ટોલ ડિરેક્ટરી પસંદ કરવા દે છે, ડેસ્કટોપ અને સ્ટાર્ટ-મેનુ શોર્ટકટ્સ બનાવે છે.

### Microsoft સ્ટોર આવૃત્તિ

Windows પર x64 MSIX બનાવો. પાર્ટનર સેન્ટરમાં એપ્લિકેશન આરક્ષિત કર્યા પછી, એપ્લિકેશનની ઓળખ વિગતોમાંથી પેકેજ ઓળખ નામ, પ્રકાશકનું વિશિષ્ટ નામ અને પ્રકાશક પ્રદર્શન નામની નકલ કરો. રુટ અને Electron અવલંબન સ્થાપિત સાથે, આ આદેશોને PowerShell માં રેપો રૂટમાંથી ચલાવો.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

સ્ટોર બિલ્ડ સ્ટેન્ડઅલોન બંડલ બનાવે છે અને `.msix` ને `.build/electron-store/` લખે છે. જ્યારે કોઈ હસ્તાક્ષર પ્રમાણપત્ર પૂરું પાડવામાં આવ્યું ન હતું ત્યારે સ્ટોર સબમિટ કરેલા પેકેજ પર સહી કરે છે. `node scripts/build/generate-appx-tiles.mjs` સાથે એપ્લિકેશન આઇકોન બદલ્યા પછી ટાઇલ છબીઓને ફરીથી બનાવો.

સ્ટોર પેકેજો આ આવૃત્તિને આપમેળે સક્ષમ કરે છે. નિયમિત ડેસ્કટોપ બિલ્ડમાં સ્ટોર પ્રતિબંધોનો ઉપયોગ કરવા માટે, લોન્ચ કરતા પહેલા `OMNIROUTE_STORE_EDITION=1` અથવા `true` Electron મુખ્ય પ્રક્રિયા વાતાવરણમાં સેટ કરો. મુખ્ય પ્રક્રિયા તેના એમ્બેડેડ સર્વર માટે આવૃત્તિ સેટ કરે છે. આ ફ્લેગ માટે માત્ર ત્યારે જ `.env` અથવા `server.env` ઉપયોગ કરો જ્યારે સર્વર તેની પોતાની રીતે ચલાવો.

સ્ટોર એડિશન ડેસ્કટૉપ ઑટોસ્ટાર્ટ, MITM અને ટ્રાફિક ઇન્ટરસેપ્શન કંટ્રોલ, મેનેજ્ડ ક્લાઉડફ્લેર્ડ ટનલ (બાઈનરી ડાઉનલોડ અને લૉન્ચ), અને Tailscale ઇન્સ્ટોલરને અક્ષમ કરે છે. ngrok અને Tailscale ક્લાયંટ કે જે પહેલાથી ઇન્સ્ટોલ કરેલ છે તે ઉપલબ્ધ રહે છે. તે `/api/services` હેઠળ એમ્બેડેડ સર્વિસ હેન્ડલર્સની તમામ વિનંતીઓને અવરોધિત કરે છે, એમ્બેડેડ સેવા ઑટોસ્ટાર્ટને છોડી દે છે અને તેમના સંગ્રહિત મોડલ્સને અનુપલબ્ધ તરીકે ચિહ્નિત કરે છે. તે `/api/local` (સ્થાનિક સેવા લૉન્ચર્સ), `/api/vnc-session` અને `/api/system/version` હેઠળ પરિવર્તનોને પણ અવરોધે છે.

સ્ટોર એડિશન `POST /api/plugins/marketplace/install` દ્વારા પ્લગઇન માર્કેટપ્લેસ ઇન્સ્ટોલને અવરોધે છે અને `GET` સહિત મેનેજમેન્ટ પોલિસી દ્વારા હેન્ડલ કરવામાં આવતી દરેક HTTP પદ્ધતિ માટે `/api/version-manager/check-update` પર CLIProxyAPI અપડેટ લુકઅપને અવરોધિત કરે છે. સ્થાનિક ફોલ્ડર્સમાંથી ઇન્સ્ટોલ કરેલ પ્લગઇન્સ અને પ્લગઇન્સ ઉપલબ્ધ રહે છે. ક્લાઉડફ્લેર્ડ અને AgentBridge માટે સ્થાનિક સ્ટેટસ રીડ ઉપલબ્ધ રહે છે. સેન્ડબોક્સ કન્ટેનર શરૂ કરતા પહેલા બિલ્ટ-ઇન કુશળતા `eval_code` અને `execute_command` વિનંતીઓને નકારી કાઢે છે.

જ્યાં નિયંત્રણ અક્ષમ હોય, ત્યાં ડેશબોર્ડ " Microsoft સ્ટોર આવૃત્તિમાં અનુપલબ્ધ" બતાવે છે. ક્રિયાને નિષ્ફળ જવા દેવાને બદલે. નોટિસ Antigravity MITM કાર્ડ, Cloudflare ટનલ અને Tailscale ઇન્સ્ટોલ ક્રિયાઓ, એજન્ટ બ્રિજ, ટ્રાફિક ઇન્સ્પેક્ટર અને એમ્બેડેડ સેવાઓ પૃષ્ઠો અને કુશળતા સેન્ડબોક્સ પર દેખાય છે.

Microsoft સ્ટોર એપ અપડેટ્સ પહોંચાડે છે. ડેશબોર્ડ લુકઅપને છોડે છે અને તેના અપડેટ બેનર અને ડાઉનલોડ લિંકને છુપાવે છે. [Microsoft સ્ટોર નીતિઓ](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

ડેશબોર્ડ પાર્ટનર કાર્ડને હોમ પેજ પર પણ છુપાવે છે (Kimi, સસ્તું અનુમાન અને OmniCopilot) અને કોમ્બોસ પેજ પર Kimi કોડિંગ પ્રીસેટ.

સ્ટોર એડિશનમાં, Claude કોડ, GitHub Copilot CLI અને Codex CLI માટે સ્વચાલિત સંસ્કરણ લુકઅપને સંબંધિત પ્રદાતા માટે સક્રિય કનેક્શનની જરૂર છે. OpenRouter પ્રદાતાના આંકડા માંગ પર રિફ્રેશ થાય છે અને સ્ટાર્ટઅપ મોડલ-કેટલોગ વોર્મઅપ લાઇવ AI હોર્ડ રિફ્રેશને છોડી દે છે. ડેશબોર્ડ અને દસ્તાવેજીકરણ ભાષા પસંદગીકારો પેકેજ્ડ ફ્લેગ્સનો ઉપયોગ કરે છે, અને npm વૈશ્વિક-ઉપસર્ગ શોધ npm ના અપડેટ સૂચકને અક્ષમ કરે છે.

#### .msix બિલ્ડીંગ

એકવાર વર્કફ્લો રિપોઝીટરીની ડિફોલ્ટ શાખા પર થઈ જાય, પછી ખોલો** ક્રિયાઓ → બિલ્ડ Microsoft સ્ટોર MSIX → વર્કફ્લો ચલાવો** . તમારી એપ્લિકેશનમાંથી મૂલ્યોની નકલ કરો** ઉત્પાદન સંચાલન → ઉત્પાદન ઓળખ** પાર્ટનર સેન્ટરમાં પેજ.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

રન સફળ થયા પછી, `omniroute-store-msix` ડાઉનલોડ કરો** કલાકૃતિઓ** . તેમાં સહી વિનાનું x64 `.msix` છે અને તેને ત્રણ દિવસ માટે જાળવી રાખવામાં આવે છે.

## સ્મોક ટેસ્ટિંગ પેકેજ્ડ બિલ્ડ

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- વર્તમાન પ્લેટફોર્મ માટે `electron/dist-electron/` માં પેકેજ્ડ બાઈનરી સ્વતઃ શોધે છે.
- આઇસોલેટેડ `HOME`/`APPDATA`/`XDG_*` ડિરેક્ટરીઓ સાથે લોન્ચ થાય છે જેથી તે ડેવલપર ડેટાને સ્પર્શતું નથી.
- 45 સે.ની અંદર HTTP 200 માટે મતદાન `http://127.0.0.1:20128/login`.
- ઘાતક પેટર્ન માટે ઘડિયાળો stderr/stdout (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, વગેરે).
- તત્પરતા પછી સ્થિર રનટાઇમની 2 સેકંડ રાહ જુએ છે, પછી SIGTERM જારી કરે છે અને પોર્ટ મુક્ત થવાની રાહ જુએ છે.
- CI માં, `--no-sandbox --disable-gpu` (અને Linux પર `--disable-dev-shm-usage` ) આપમેળે પસાર થાય છે.

Env ઓવરરાઇડ કરે છે: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## કોડ સહી

`electron/package.json` કરે છે** નથી** વાયર હસ્તાક્ષર પ્રમાણપત્રો સીધા. તેમને env vars દ્વારા `electron-builder` પર પસાર કરો :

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

AppImage હસ્તાક્ષર વૈકલ્પિક છે — સેટ `LINUX_GPG_KEY` જો સહી કરી રહ્યા હોય.

## વિતરણ

કલાકૃતિઓ `electron/dist-electron/` માં ઉતરે છે:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

પ્રકાશનોને GitHub રીલીઝ (`cheaper-inference/OmniRoute`) પર પ્રકાશિત કરવામાં આવે છે, જ્યાં `electron-updater` નવા સંસ્કરણો માટે તપાસ કરે છે.

## મુશ્કેલીનિવારણ

| લક્ષણ                                                        | ઠીક કરો                                                                                                                                   |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` પછી Electron મેજર બમ્પ | better-sqlite3 v13 જહાજો નોડ-API રૂટ પર — પુનઃ-રન `npm install` `prepare:bundle` કરે છે (તે વર્તમાન પ્લેટફોર્મ માટે પ્રીબિલ્ડને ચકાસે છે) |
| મૂળ મોડ્યુલ માટે`ERR_DLOPEN_FAILED`                          | જ્યારે વર્તમાન પ્લેટફોર્મ માટે નોડ-એપીઆઈ પ્રીબિલ્ડ ખૂટે છે ત્યારે `prepare:bundle` — ફરીથી ચલાવો તે ઝડપથી નિષ્ફળ જાય છે                   |
| Linux પર વિન્ડો ખાલી દેખાય છે                                | Next.js સર્વર ખરેખર PORT સાથે બંધાયેલ છે તેની પુષ્ટિ કરો ( `[Server]` લોગ તપાસો)                                                          |
| macOS નોટરાઇઝેશન સ્ટોલ                                       | ખાતરી કરો કે `APPLE_*` vars નિકાસ કરવામાં આવે છે, માત્ર `.env` માં જ નહીં                                                                 |
| Windows SmartScreen ચેતવણી                                   | EV પ્રમાણપત્ર સાથે સાઇન કરો, અથવા વપરાશકર્તાઓ → પર રાઇટ-ક્લિક કરો "કોઈપણ રીતે ચલાવો"                                                      |
| પોર્ટ-ઇન-ઉપયોગ સાથે સ્મોક ટેસ્ટ નિષ્ફળ જાય છે                | `electron:smoke:packaged` ચલાવતા પહેલા 20128 પર કોઈપણ સ્થાનિક ડેવ સર્વરને રોકો                                                            |

## આ પણ જુઓ

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- સ્ત્રોત: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- સહાયકો: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
