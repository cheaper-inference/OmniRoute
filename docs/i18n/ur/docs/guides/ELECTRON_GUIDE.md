# Electron Desktop Guide (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **سچائی کا ماخذ:** `electron/` کام کی جگہ

OmniRoute ایک کراس پلیٹ فارم ڈیسک ٹاپ ایپ (Windows / macOS / Linux) بھیجتا ہے**Electron 45** +** الیکٹران بلڈر 26.18** . ڈیسک ٹاپ ایپ Next.js اسٹینڈ اسٹون سرور کو چائلڈ پروسیس کے طور پر تیار کرتی ہے، اس پر `BrowserWindow` پوائنٹ کرتی ہے، اور سسٹم ٹرے، آٹو اپڈیٹر، IPC برج، اور زیرو کنفگ سیکرٹ بوٹسٹریپ شامل کرتی ہے۔

## فن تعمیر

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

## ورژنز

`electron/package.json` سے تصدیق شدہ:

| پیکج               | ورژن                                                                         |
| ------------------ | ---------------------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                                    |
| `electron-builder` | `^26.18.0`                                                                   |
| `electron-updater` | `^6.8.11`                                                                    |
| `better-sqlite3`   | روٹ `^13.0.3` (Node-API پہلے سے بناتا ہے — no Electron دوبارہ تعمیر کرتا ہے) |
| ایپ ورژن           | `3.8.56`                                                                     |
| ایپ آئی ڈی         | `online.omniroute.desktop`                                                   |
| پروڈکٹ کا نام      | `OmniRoute`                                                                  |

## اسکرپٹ (روٹ `package.json`)

| اسکرپٹ                            | مقصد                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` شروع ہوتا ہے + انتظار کرتا ہے `localhost:20128` + Electron کے آغاز کا       |
| `npm run electron:build`          | Next.js بناتا ہے پھر موجودہ OS کے لیے `electron-builder` چلاتا ہے۔                        |
| `npm run electron:build:win`      | Windows NSIS انسٹالر + پورٹیبل بناتا ہے (x64)                                             |
| `npm run electron:build:mac`      | macOS DMG بناتا ہے (Intel + Apple Silicon)                                                |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) بناتا ہے                                               |
| `npm run electron:smoke:packaged` | پیکڈ بائنری لانچ کرتا ہے اور HTTP 200 کے لیے `/login` تحقیقات کرتا ہے، پھر بند ہوجاتا ہے۔ |

`electron/` ورک اسپیس بھی بے نقاب کرتا ہے:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` چلاتا ہے۔
- `npm run build:mac-x64` / `build:mac-arm64` — سنگل آرچ macOS بناتا ہے۔
- `npm run pack` — ڈائرکٹری صرف مقامی جانچ کے لیے تعمیر (کوئی انسٹالر نہیں)

## اختیاری رن ٹائم پیک

ڈیسک ٹاپ بلڈز اپنے انسٹالرز کے ساتھ اختیاری رن ٹائم آرکائیوز شائع کر سکتے ہیں۔ انسٹال شدہ سرور پے لوڈ میں `optional-packs.index.json` ( Windows اور Linux پر `resources/app` کے تحت) ہوتا ہے۔ `browser-runtime` اندراج کے لیے، `packs[].tarball` پڑھیں اور ڈاؤن لوڈ کریں۔** اسی ریلیز سے عین مطابق فائل کا نام** . آرکائیو کے ناموں میں ایک SHA-256 ڈائجسٹ شامل ہے۔ مختلف تعمیرات کو مختلف آرکائیوز کی ضرورت ہو سکتی ہے۔ ڈاؤن لوڈ کردہ فائل کا نام تبدیل نہ کریں۔

انسٹال کردہ ایپ کے انڈیکس اور منتخب شدہ آرکائیو کو ایک ڈائرکٹری میں کاپی کریں، پھر اسی ریلیز سے CLI استعمال کریں:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` انسٹالیشن اور تصدیقی حالت کو ظاہر کرتا ہے، آرکائیو فائل کا نام نہیں۔ بنڈل انڈیکس آرکائیو کو منتخب کرتا ہے۔ انسٹالیشن نکالنے سے پہلے اپنے آرکائیو چیکسم کی تصدیق کرتی ہے اور انسٹال شدہ پیک کو تبدیل کرنے سے پہلے اس کے پیکج چیکسم کی تصدیق کرتی ہے۔ یہ مقامی فائلوں کو پڑھتا ہے۔ یہ گمشدہ آرکائیوز کو ڈاؤن لوڈ نہیں کرتا ہے۔ تنصیب کے بعد ایپلیکیشن کو دوبارہ شروع کریں۔ اگر ریلیز کا کوئی مماثل اثاثہ نہیں ہے، تو اختیاری پیک اس ریلیز کے اثاثوں کے ذریعے دستیاب نہیں ہے۔

## ڈائرکٹری لے آؤٹ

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

`main.js` اور `preload.js` دونوں ہیں۔**CommonJS `.js` فائلیں** , TypeScript نہیں . رینڈرر سائیڈ ٹائپنگز `electron/types.d.ts` میں رہتی ہیں۔

## IPC پل (`preload.js`)

پری لوڈ `contextIsolation: true` اور `nodeIntegration: false` کے ساتھ `contextBridge` کا استعمال کرتے ہوئے `window.electronAPI` پر وائٹ لسٹ شدہ API ظاہر کرتا ہے۔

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

بے نقاب طریقے:

| پیش کنندہ کال                                                     | قسم                      |
| ----------------------------------------------------------------- | ------------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | پکارنا                   |
| `openExternal(url)`                                               | پکارنا                   |
| `getDataDir()`                                                    | پکارنا                   |
| `restartServer()`                                                 | پکارنا                   |
| `getAppVersion()`                                                 | پکارنا                   |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | پکارنا                   |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | بھیجیں                   |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | وصول کریں (واپسی ڈسپوزر) |

وصول کنندگان کی واپسی a** ڈسپوزر فنکشن** `removeAllListeners` — پر بھروسہ کرنے کے بجائے یہ سننے والوں کو جمع ہونے سے روکتا ہے جب React اجزاء دوبارہ ماؤنٹ ہوتے ہیں۔

## سرور لائف سائیکل

`main.js` نظام نوڈ کے ساتھ مقامی ماڈیول ABI مماثلت سے بچنے کے لیے Next.js اسٹینڈ اسٹون بنڈل کو براہ راست Electron نوڈ رن ٹائم کے ساتھ بناتا ہے:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

جھلکیاں:

- `waitForServer()` ونڈو دکھانے سے پہلے URL کو 30 سیکنڈ تک پول کرتا ہے (کولڈ اسٹارٹ پر کوئی خالی اسکرین نہیں)۔
- `stdio: "pipe"` stdout/stderr پر قبضہ کرتا ہے؛ تیار جملے (`Ready` / `listening`) IPC پر `server-status: running` خارج کرتے ہیں۔
- `before-quit` خوبصورت SIGTERM (WAL چیک پوائنٹ) کے لیے 5 s تک انتظار کرتا ہے پھر SIGKILL بھیجتا ہے۔
- ٹرے میں پورٹ سوئچر (`20128`, `3000`, `8080`) رک جاتا ہے اور سرور کو دوبارہ شروع کرتا ہے، پھر BrowserWindow کو دوبارہ لوڈ کرتا ہے۔

### اگلا مفت پورٹ (آپٹ ان)

ڈیفالٹ کے طور پر ایمبیڈڈ سرور پورٹ `20128` کے لیے پوچھتا ہے اور وہیں رک جاتا ہے۔ `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (دوبارہ شروع کرنے کے لیے مطلوبہ خصوصیت کا جھنڈا، ڈیفالٹ آف) کے ساتھ، ایک مصروف `20128` ایپ کو `20129` کو `20133` کی کوشش کرنے پر مجبور کرتا ہے، ایک وقت میں ایک، اور اس کو باندھنے والا پہلا استعمال کریں۔

- **جہاں جھنڈا پڑھا جاتا ہے۔** Electron مرکزی عمل CommonJS ہے اور کسی بھی ڈیٹا بیس یا ڈیش بورڈ کے موجود ہونے سے پہلے سرور کو شروع کرتا ہے، لہذا یہ اپنے ماحول سے جھنڈے کو پڑھتا ہے: عمل کا ماحول، `<DATA_DIR>/.env`، یا `<DATA_DIR>/server.env`۔ جھنڈے کے ڈیش بورڈ کو مرکزی عمل کے ذریعے نہیں پڑھا جاتا ہے۔ ماحولیاتی متغیر سیٹ کریں اور ایپ کو دوبارہ شروع کریں۔ پیکڈ ایپ میں زوڈ انحصار نہیں ہے، لہذا پرچم کی قدر اور IPC ایونٹس کی تصدیق ہاتھ سے `electron/lib/localServerStartup.js` میں کی جاتی ہے (سخت قسم، پورٹ رینج، باؤنڈڈ کوڈ، مماثل ٹوکن)۔
- **صرف ایک تصدیق شدہ پابند شمار ہوتا ہے۔** سرور ریپر (`server-ws.mjs`) ایک نجی IPC چینل پر شیل میں `listening` یا سننے کی غلطی کی اطلاع دیتا ہے، جسے فی کوشش ٹوکن کے ساتھ ٹیگ کیا جاتا ہے کہ شیل ماحول (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) سے گزرتا ہے۔ ایکٹیو `EADDRINUSE` اور اس بچے کے باہر نکلنے کے بعد ہی شیل اگلی پورٹ پر منتقل ہوتا ہے۔ `20128` پر `200` جواب دینے والا ایک اور پروگرام کبھی بھی کسی چیز کی اجازت نہیں دیتا: ونڈو URL، ٹرے، `port-changed`، `server-status`، `get-app-info` اور سرور کا `PORT`/`OMNIROUTE_PORT` سبھی اس پورٹ کی پیروی کرتے ہیں جس کی تصدیق فعال بچے نے کی ہے (اور اس کی صحت کی جانچ پڑتال کی ہے)۔
- **دائرہ کار۔** مقامی گرافیکل موڈ صرف ڈیفالٹ پورٹ کے ساتھ۔ ایک واضح `PORT` یا `OMNIROUTE_PORT`، ایک سپلٹ `API_PORT`/`DASHBOARD_PORT`، ایک ریموٹ سرور، دیو موڈ اور ہیڈ لیس موڈ سنگل پورٹ اسٹارٹ اپ کو برقرار رکھتے ہیں۔ دوبارہ شروع ہوتا ہے اور ٹرے پورٹ سوئچر تصدیق شدہ پورٹ کا استعمال کرتا رہتا ہے اور دوبارہ کبھی تلاش نہیں کرتا ہے۔ کوئی بے ترتیب پورٹ فال بیک نہیں ہے۔
- **جب ہر بندرگاہ مصروف ہو۔** (یا بائنڈ کسی اور وجہ سے ناکام ہو جاتا ہے جیسے کہ `EACCES`) ایپ ایک ایرر باکس دکھاتی ہے اور ونڈو کھولنے کے بجائے چھوڑ دیتی ہے۔
- **میراثی بنڈلز۔** ایک بنڈل جس کا `server-ws.mjs` اس کے پابند کی اطلاع نہیں دیتا ہے (پرانی تعمیرات، یا ایک ننگی `server.js`) بندرگاہ کی تصدیق نہیں کر سکتی، اس لیے تلاش بند رہتی ہے اور آغاز ہی میراث ہے۔

## زیرو تشکیل خفیہ بوٹسٹریپ

پہلی لانچ پر، مرکزی عمل خود کار طریقے سے پیدا کرتا ہے اور گمشدہ رازوں کو برقرار رکھتا ہے:

| خفیہ                     | ماخذ                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------ |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                         |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (انکرپٹ شدہ کریڈٹس پہلے سے موجود ہونے سے انکار کرتا ہے) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                         |

`<DATA_DIR>/server.env` پر قائم رہا۔ `DATA_DIR` حل کرتا ہے:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` یا `~/.omniroute`
- macOS: `~/.omniroute`

## ماحولیاتی فائل کی تلاش

سرور پیدا کرنے سے پہلے، مرکزی عمل (`readEnvFile()` in `electron/lib/envFileRules.js`) چنتا ہے۔** ایک** `.env` فائل: ان میں سے پہلی جو موجود ہے۔

1. `$DATA_DIR/.env`، جب `DATA_DIR` ماحول میں سیٹ ہوتا ہے تو اس ایپ کو لانچ کیا گیا تھا۔
2. `<resolved DATA_DIR>/.env`، اوپر کی طرح ڈیفالٹس کا استعمال کرتے ہوئے: Windows پر `%APPDATA%\omniroute\.env`، `$XDG_CONFIG_HOME/omniroute/.env` یا `~/.omniroute/.env` Linux اور macOS پر۔
3. پروسیس ورکنگ ڈائرکٹری میں `.env`، جس فولڈر سے ایپ کھولی گئی تھی۔

پہلے دو ہر متغیر کو سیٹ کر سکتے ہیں۔ تیسرا کمانڈ لائن کے اسی اصول کی پیروی کرتا ہے: یہ صرف `REQUIRE_API_KEY` (اسے آن کرنے کے لیے) سیٹ کر سکتا ہے، `LANG`، `LANGUAGE`، `LC_ALL`، `LC_MESSAGES`، `TZ`، `NO_COLOR` اور `FORCE_COLOR`۔ جب اس میں دوسری لائنیں ہوتی ہیں، تو ایک پیغام ان کے نام رکھتا ہے اور فائل کو دکھاتا ہے جس میں انہیں منتقل کیا جائے۔ ہیڈ لیس موڈ میں نام صرف لاگ پر جاتے ہیں۔ اگر لائنوں میں سے ایک ہے `DATA_DIR`، نئی فائل میں اس فولڈر کا پورا راستہ لکھیں۔

مرکزی عمل صرف اس فائل کو پڑھتا ہے جسے اس نے اٹھایا تھا۔ بعد میں امیدواروں کو ضم نہیں کیا جاتا۔ پھر سرور کا ماحول اس ترجیح کے ساتھ بنایا جاتا ہے (سب سے زیادہ پہلے):

1. Electron عمل کا ماحول (متغیرات جو بھی ایپ لانچ کیا اس سے وراثت میں ملے)۔
2. منتخب کردہ `.env` فائل۔
3. `<DATA_DIR>/server.env` (اوپر بوٹسٹریپ راز)۔

خالی قدر کبھی بھی نچلی سطح سے کسی کی جگہ نہیں لیتی، لہذا `.env.example` کی ایک کاپی میں `JWT_SECRET=` محفوظ شدہ راز کو استعمال میں چھوڑ دیتا ہے۔

جب ایپ شروع ہوتی ہے تو عمل کا ماحول پکڑا جاتا ہے، اس لیے ایپ کے چلنے کے دوران سسٹم یا صارف کے ماحول کا متغیر سیٹ ہوتا ہے (بشمول اس کے ونڈو بند ہونے کے بعد ٹرے میں بیٹھنے کے دوران) سرور تک نہیں پہنچتا جب تک کہ ایپ مکمل طور پر بند نہ ہو جائے اور دوبارہ لانچ نہ ہو۔ رن ٹائم نوبس جیسے کہ `CONTEXT_LENGTH_<PROVIDER>` کے لیے ( [ماحولیاتی متغیرات دیکھیں: فی فراہم کنندہ سیاق و سباق کی لمبائی](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) )، `.env` فائل کو ترجیح دیں، پھر مکمل طور پر چھوڑ دیں (ٹرے،** چھوڑو** ) اور دوبارہ لانچ کریں۔

## ونڈو اور ٹرے

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`
- macOS: `titleBarStyle: "hiddenInset"`، `{ x: 16, y: 16 }` پر ٹریفک لائٹ۔
- Windows/Linux: مقامی ٹائٹل بار۔
- بند کریں بٹن ٹرے کو کم سے کم کرتا ہے۔ ٹرے مینو ہے** OmniRoute کھولیں۔** ,** ڈیش بورڈ کھولیں۔** (بیرونی براؤزر)** سرور پورٹ** ذیلی مینیو** اپ ڈیٹس کے لیے چیک کریں۔** ,** چھوڑو** .

### کھڑکی کے بغیر چل رہا ہے۔

بغیر ونڈو اور بغیر ٹرے آئیکن کے اپنے سرور کو چلانے کے لیے ایپ کو `--headless` سے شروع کریں۔ یہ آپ کے لیے براؤزر نہیں کھولتا: `http://127.0.0.1:20128` پر ڈیش بورڈ کھولیں۔ `OMNIROUTE_HEADLESS=true` ڈیش بورڈ کو بھی آف کر دیتا ہے (دیکھیں [ہیڈ لیس موڈ](./HEADLESS.md) )۔

- **بالکل `true` لکھیں۔** سرور اور CLI بھی `1`، `yes` اور `on` قبول کرتے ہیں۔ ایپ میں، وہ اقدار `{"error":"dashboard disabled (headless)"}`، a `404` پر ونڈو کھولتی ہیں۔
- **اسے اس ماحول میں سیٹ کریں جہاں سے ایپ لانچ کی گئی ہے۔** `.env` فائل سرور تک پہنچتی ہے لیکن ونڈو تک نہیں، اس لیے وہی ایرر ظاہر ہوتا ہے، یہاں تک کہ `true` کے ساتھ۔
- **یہ چیک کرنے کے لیے کہ یہ چل رہا ہے،** `http://127.0.0.1:20128/api/monitoring/health` کھولیں ایپ کو دوبارہ لانچ کرنے سے کچھ نہیں دکھائی دیتا ہے۔
- **اسے روکنے کے لیے،** وہ ٹرمینل استعمال کریں جس نے ایپ شروع کی تھی۔ ایک ٹرے کے بغیر کوئی نہیں ہے** چھوڑو** مینو، اور ایپ وہاں `Press Ctrl+C to terminate the process.` پرنٹ کرتی ہے جب اس کا سرور تیار ہوتا ہے۔

## مواد کی حفاظت کی پالیسی

`session.defaultSession.webRequest.onHeadersReceived` کے ذریعے سیٹ کریں۔ قابل ذکر ہدایات:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- ڈیو موڈ `'unsafe-eval'` کو صرف `script-src` میں شامل کرتا ہے۔

## خودکار اپ ڈیٹ

`electron-updater` GitHub فراہم کنندہ (`cheaper-inference/OmniRoute`) کے ساتھ استعمال کرتا ہے۔

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- واقعات `update-status` IPC کے ذریعے پیش کنندہ کو بھیجے گئے: `checking`, `available`, `not-available`, `downloading` ( `percent` کے ساتھ), `downloaded`, `error`
- `installUpdate()` سرور کو مار ڈالتا ہے پھر `autoUpdater.quitAndInstall()` کو کال کرتا ہے۔
- دیو موڈ میں چھوڑ دیا گیا (`!app.isPackaged`)

## پائپ لائن بنائیں

1. `npm run build` → Next.js اسٹینڈ `.next/standalone` میں
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` میں دوبارہ مراحل طے کرتا ہے اور `server.js` + `required-server-files.json` کے اندر مطلق راستوں کو دوبارہ لکھتا ہے تاکہ بنڈل کو دوبارہ منتقل کیا جا سکے۔
3. `electron-builder` پیکیجز `main.js`, `preload.js`, `node_modules`, اور `extraResources: { ../.next/electron-standalone → app }`

### لائف سائیکل اسکرپٹس کو غیر فعال کرکے انسٹال کریں۔

`npm ci --ignore-scripts` `electron/` میں چلائیں۔ ڈیسک ٹاپ لاک فائل میں کوئی منظور شدہ انسٹال ہکس نہیں ہے۔ ریلیز ورک فلو مشترکہ اسٹینڈ اور فی رنر فال بیک کے لیے ایک ہی اسکرپٹ فری روٹ انسٹال کا استعمال کرتا ہے، پھر پیکیجنگ سے پہلے پلیٹ فارم آپشنز کو ہائیڈریٹ کرتا ہے۔

`prepare:bundle` میزبان کے لیے اسٹیجڈ `better-sqlite3` پیکیج اور نوڈ-API پری بلڈ کی ضرورت ہے۔ کراس پیکجنگ کے لیے، انسٹالر کے اہداف سے ملنے کے لیے `ELECTRON_TARGET_PLATFORM` اور `ELECTRON_TARGET_ARCHS` سیٹ کریں۔ Linux ریلیز `linux` اور `x64,arm64` دونوں glibc prebuilds کو چیک کرنے کے لیے استعمال کرتی ہے۔

### اہداف بنائیں

| OS      | اہداف                                    |
| ------- | ---------------------------------------- |
| Windows | NSIS انسٹالر + پورٹیبل (x64)             |
| macOS   | DMG (Intel + arm64، ڈریگ ٹو ایپلی کیشنز) |
| Linux   | AppImage + DEB (x64 + arm64)             |

NSIS ترتیبات: `oneClick: false`، صارف کو انسٹال ڈائرکٹری کا انتخاب کرنے دیتا ہے، ڈیسک ٹاپ اور اسٹارٹ مینو شارٹ کٹ بناتا ہے۔

### Microsoft اسٹور ایڈیشن

Windows پر x64 MSIX بنائیں۔ پارٹنر سینٹر میں ایپ کو ریزرو کرنے کے بعد، ایپ کی شناختی تفصیلات سے پیکیج کا شناختی نام، پبلشر کا ممتاز نام، اور پبلشر کا ڈسپلے نام کاپی کریں۔ روٹ اور Electron انحصار انسٹال ہونے کے ساتھ، ان کمانڈز کو ریپو روٹ سے PowerShell میں چلائیں۔

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

اسٹور کی تعمیر اسٹینڈ اسٹون بنڈل کو اسٹیج کرتا ہے اور `.msix` کو `.build/electron-store/` لکھتا ہے۔ جب کوئی دستخطی سرٹیفکیٹ فراہم نہیں کیا گیا تھا تو اسٹور جمع کرائے گئے پیکیج پر دستخط کرتا ہے۔ `node scripts/build/generate-appx-tiles.mjs` کے ساتھ ایپ آئیکن کو تبدیل کرنے کے بعد ٹائل امیجز کو دوبارہ تخلیق کریں۔

اسٹور پیکجز اس ایڈیشن کو خود بخود فعال کرتے ہیں۔ باقاعدہ ڈیسک ٹاپ کی تعمیر میں اسٹور کی پابندیوں کو استعمال کرنے کے لیے، لانچ سے پہلے Electron مین پروسیس ماحول میں `OMNIROUTE_STORE_EDITION=1` یا `true` سیٹ کریں۔ مرکزی عمل اپنے ایمبیڈڈ سرور کے لیے ایڈیشن کا تعین کرتا ہے۔ اس جھنڈے کے لیے `.env` یا `server.env` صرف اس وقت استعمال کریں جب سرور خود چلا رہے ہوں۔

اسٹور ایڈیشن ڈیسک ٹاپ آٹو اسٹارٹ، MITM اور ٹریفک انٹرسیپشن کنٹرولز، مینیجڈ کلاؤڈ فلارڈ ٹنل (بائنری ڈاؤن لوڈ اور لانچ)، اور Tailscale انسٹالر کو غیر فعال کرتا ہے۔ ngrok اور ایک Tailscale کلائنٹ جو پہلے سے انسٹال ہے دستیاب رہتے ہیں۔ یہ `/api/services` کے تحت ایمبیڈڈ سروس ہینڈلرز کی تمام درخواستوں کو روکتا ہے، ایمبیڈڈ سروس آٹو اسٹارٹ کو چھوڑ دیتا ہے، اور ان کے اسٹور کردہ ماڈلز کو غیر دستیاب نشان زد کرتا ہے۔ یہ `/api/local` (لوکل سروس لانچرز)، `/api/vnc-session`، اور `/api/system/version` کے تحت ہونے والے تغیرات کو بھی روکتا ہے۔

اسٹور ایڈیشن `POST /api/plugins/marketplace/install` کے ذریعے پلگ ان مارکیٹ پلیس انسٹال کو روکتا ہے اور `GET` سمیت مینجمنٹ پالیسی کے زیر انتظام ہر HTTP طریقہ کے لیے `/api/version-manager/check-update` پر CLIProxyAPI اپ ڈیٹ کی تلاش کو روکتا ہے۔ مقامی فولڈرز سے انسٹال شدہ پلگ ان اور پلگ ان دستیاب رہتے ہیں۔ کلاؤڈ فلارڈ اور AgentBridge کے لیے لوکل سٹیٹس دستیاب ہیں۔ بلٹ ان اسکلز `eval_code` اور `execute_command` سینڈ باکس کنٹینر شروع کرنے سے پہلے درخواستوں کو مسترد کر دیتے ہیں۔

جہاں کنٹرول کو غیر فعال کیا جاتا ہے، ڈیش بورڈ " Microsoft اسٹور ایڈیشن میں دستیاب نہیں" دکھاتا ہے۔ کارروائی کو ناکام ہونے کی بجائے۔ نوٹس Antigravity MITM کارڈ، Cloudflare ٹنل اور Tailscale انسٹال ایکشنز، ایجنٹ برج، ٹریفک انسپکٹر اور ایمبیڈڈ سروسز کے صفحات، اور سکلز سینڈ باکس پر ظاہر ہوتا ہے۔

Microsoft اسٹور ایپ اپ ڈیٹس فراہم کرتا ہے۔ ڈیش بورڈ تلاش کو چھوڑ دیتا ہے اور اپنے اپ ڈیٹ بینر اور ڈاؤن لوڈ لنک کو چھپاتا ہے۔ [Microsoft اسٹور کی پالیسیاں](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

ڈیش بورڈ ہوم پیج پر پارٹنر کارڈز کو بھی چھپاتا ہے (Kimi, Cheaper Inference and OmniCopilot) اور Kimi کوڈنگ پری سیٹ کومبوس پیج پر۔

اسٹور ایڈیشن میں، Claude کوڈ، GitHub Copilot CLI اور Codex CLI کے لیے خودکار ورژن تلاش کرنے کے لیے متعلقہ فراہم کنندہ کے لیے ایک فعال کنکشن کی ضرورت ہوتی ہے۔ OpenRouter فراہم کنندہ کے اعداد و شمار طلب پر تازہ ہوجاتے ہیں، اور اسٹارٹ اپ ماڈل-کیٹلاگ وارم اپ لائیو AI Horde ریفریش کو چھوڑ دیتا ہے۔ ڈیش بورڈ اور دستاویزی زبان کے انتخاب کنندگان پیکیجڈ جھنڈوں کا استعمال کرتے ہیں، اور npm گلوبل-پریفکس کا پتہ لگانے سے npm کے اپ ڈیٹ نوٹیفائر کو غیر فعال کر دیا جاتا ہے۔

#### .msix کی تعمیر

ایک بار جب ورک فلو ریپوزٹری کی ڈیفالٹ برانچ پر آجائے تو کھولیں۔** اعمال → Microsoft اسٹور MSIX → چلائیں ورک فلو بنائیں** . اپنی ایپ کی اقدار کو کاپی کریں۔** پروڈکٹ مینجمنٹ → پروڈکٹ کی شناخت** پارٹنر سینٹر میں صفحہ۔

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

رن کامیاب ہونے کے بعد، سے `omniroute-store-msix` ڈاؤن لوڈ کریں۔** نمونے** . یہ غیر دستخط شدہ x64 `.msix` پر مشتمل ہے اور اسے تین دن تک برقرار رکھا جاتا ہے۔

## سموک ٹیسٹنگ پیکڈ بلڈ

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- موجودہ پلیٹ فارم کے لیے `electron/dist-electron/` میں پیک شدہ بائنری کو خود بخود دریافت کرتا ہے۔
- الگ تھلگ `HOME`/`APPDATA`/`XDG_*` ڈائریکٹریز کے ساتھ لانچ ہوتا ہے تاکہ یہ ڈویلپر ڈیٹا کو نہ چھوئے۔
- 45 سیکنڈ کے اندر HTTP 200 کے لیے پولز `http://127.0.0.1:20128/login` ۔
- مہلک نمونوں (`Cannot find module`، `MODULE_NOT_FOUND`، `ERR_DLOPEN_FAILED`، `Failed to start server`، وغیرہ) کے لیے stderr/stdout گھڑیاں۔
- تیاری کے بعد 2 سیکنڈ کے مستحکم رن ٹائم کا انتظار کرتا ہے، پھر SIGTERM جاری کرتا ہے اور پورٹ کے خالی ہونے کا انتظار کرتا ہے۔
- CI میں، خود بخود `--no-sandbox --disable-gpu` (اور Linux پر `--disable-dev-shm-usage` ) گزر جاتا ہے۔

Env اوور رائیڈز: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`۔

## کوڈ پر دستخط کرنا

`electron/package.json` کرتا ہے۔** نہیں** تار پر دستخط کرنے کی اسناد براہ راست۔ انہیں env vars کے ذریعے `electron-builder` میں منتقل کریں :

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

AppImage دستخط اختیاری ہے — سیٹ `LINUX_GPG_KEY` اگر دستخط کرتے ہیں۔

## تقسیم

نمونے `electron/dist-electron/` میں اترتے ہیں:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

ریلیزز GitHub ریلیزز (`cheaper-inference/OmniRoute`) پر شائع کی جاتی ہیں، یہ وہ جگہ ہے جہاں `electron-updater` نئے ورژن کی جانچ کرتا ہے۔

## خرابی کا سراغ لگانا

| علامت                                                            | درست کریں۔                                                                                                                                                                    |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` کے بعد Electron اہم ٹکرانا | better-sqlite3 v13 ships Node-API — کو پہلے سے بناتا ہے `npm install` جڑ میں دوبارہ چلاتا ہے اور `prepare:bundle` (یہ موجودہ پلیٹ فارم کے لیے پہلے سے تعمیر کی تصدیق کرتا ہے) |
| مقامی ماڈیول کے لیے `ERR_DLOPEN_FAILED`                          | `prepare:bundle` — دوبارہ چلائیں یہ تیزی سے ناکام ہو جاتا ہے جب موجودہ پلیٹ فارم کے لیے نوڈ-API پری بلڈ غائب ہو                                                               |
| Linux پر ونڈو خالی نظر آتی ہے۔                                   | تصدیق کریں کہ Next.js سرور اصل میں PORT کا پابند ہے ( `[Server]` لاگز چیک کریں)                                                                                               |
| macOS نوٹرائزیشن اسٹالز                                          | یقینی بنائیں کہ `APPLE_*` vars برآمد کیے گئے ہیں، نہ کہ صرف `.env` میں                                                                                                        |
| Windows SmartScreen وارننگ                                       | EV سرٹیفکیٹ کے ساتھ سائن کریں، یا صارفین → دائیں کلک کریں "بہرحال چلائیں"                                                                                                     |
| پورٹ میں استعمال کے ساتھ دھواں ٹیسٹ ناکام ہوجاتا ہے۔             | `electron:smoke:packaged` چلانے سے پہلے 20128 پر کسی بھی لوکل ڈیو سرور کو روک دیں۔                                                                                            |

## یہ بھی دیکھیں

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- ماخذ: `electron/main.js`، `electron/preload.js`، `electron/package.json`
- مددگار: `scripts/build/prepare-electron-standalone.mjs`، `scripts/dev/smoke-electron-packaged.mjs`
