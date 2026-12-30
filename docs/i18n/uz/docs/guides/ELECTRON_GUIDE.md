# Electron Desktop Guide (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Haqiqat manbai:** `electron/` ish maydoni

OmniRoute oʻzaro platformali ish stoli ilovasini (Windows / macOS / Linux) joʻnatadi.**Electron 45** +** elektron quruvchi 26.18** . Ish stoli ilovasi Next.js mustaqil serverini bola jarayon sifatida yaratadi, unga `BrowserWindow` ko'rsatadi va tizim tepsisi, avtomatik yangilash, IPC ko'prigi va nol konfiguratsiyali maxfiy yuklash blokini qo'shadi.

## Arxitektura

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

## Versiyalar

`electron/package.json` dan tasdiqlangan:

| Paket                | Versiya                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `electron`           | `^45.8.2`                                                               |
| `electron-builder`   | `^26.18.0`                                                              |
| `electron-updater`   | `^6.8.11`                                                               |
| `better-sqlite3`     | root `^13.0.3` (tugun-API — oldindan quradi, Electron qayta qurilmaydi) |
| Ilova versiyasi      | `3.8.56`                                                                |
| Ilova identifikatori | `online.omniroute.desktop`                                              |
| Mahsulot nomi        | `OmniRoute`                                                             |

## Skriptlar (root `package.json`)

| Skript                            | Maqsad                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `npm run electron:dev`            | `npm run dev` boshlanadi + kutadi `localhost:20128` + ishga Electron            |
| `npm run electron:build`          | Next.js quradi, so'ngra joriy OS uchun `electron-builder` ishga tushiradi       |
| `npm run electron:build:win`      | Windows NSIS o'rnatuvchi + portativ (x64) quradi                                |
| `npm run electron:build:mac`      | macOS DMG (Intel + Apple Silicon) quradi                                        |
| `npm run electron:build:linux`    | Linux AppImage + DEB (x64 + arm64) quradi                                       |
| `npm run electron:smoke:packaged` | HTTP 200 uchun qadoqlangan ikkilik va `/login` ishga tushiradi, so‘ngra o‘chadi |

`electron/` ish maydoni ham quyidagilarni ochib beradi:

- `npm run prepare:bundle` — `scripts/build/prepare-electron-standalone.mjs` ishlaydi
- `npm run build:mac-x64` / `build:mac-arm64` — bitta arch macOS quradi
- `npm run pack` — katalogi faqat mahalliy sinov uchun tuziladi (o'rnatuvchi yo'q)

## Ixtiyoriy ish vaqti paketlari

Ish stoli tuzilmalari o'rnatuvchilari bilan birga ixtiyoriy ish vaqti arxivlarini nashr etishi mumkin. O'rnatilgan server yuki `optional-packs.index.json` ( Windows Linux `resources/app` ostida) o'z ichiga oladi. `browser-runtime` yozuvi uchun `packs[].tarball` o'qing va yuklab oling** xuddi shu versiyadagi aniq fayl nomi** . Arxiv nomlari SHA-256 dayjestini o'z ichiga oladi; turli tuzilmalar turli arxivlarni talab qilishi mumkin. Yuklab olingan fayl nomini o'zgarishsiz saqlang.

O'rnatilgan ilova indeksini va tanlangan arxivni bitta katalogga nusxalang, so'ngra bir xil versiyadagi CLI foydalaning:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` arxiv fayl nomini emas, balki o'rnatish va tekshirish holatini ko'rsatadi. Birlashtirilgan indeks arxivni tanlaydi. O'rnatish arxivni olib tashlashdan oldin nazorat summasini va o'rnatilgan paketni almashtirishdan oldin paketni tekshirish summasini tekshiradi. Mahalliy fayllarni o'qiydi; u etishmayotgan arxivlarni yuklab olmaydi. O'rnatishdan so'ng dasturni qayta ishga tushiring. Agar nashrda mos keladigan aktiv bo'lmasa, ixtiyoriy paketni ushbu reliz aktivlari orqali ishlatib bo'lmaydi.

## Katalog tartibi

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

`main.js`, `preload.js` ham**CommonJS `.js` fayllari** , TypeScript emas. Renderer tomonidagi yozuvlar `electron/types.d.ts` da yashaydi.

## IPC ko'prigi (`preload.js`)

Oldindan yuklash `contextIsolation: true` va `nodeIntegration: false` bilan `contextBridge` yordamida `window.electronAPI` da oq roʻyxatga kiritilgan API koʻrsatadi.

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

Ochiq usullar:

| Renderer qo'ng'irog'i                                             | Turi                                |
| ----------------------------------------------------------------- | ----------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | chaqirish                           |
| `openExternal(url)`                                               | chaqirish                           |
| `getDataDir()`                                                    | chaqirish                           |
| `restartServer()`                                                 | chaqirish                           |
| `getAppVersion()`                                                 | chaqirish                           |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | chaqirish                           |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | yuborish                            |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | qabul qilish (disposerni qaytaradi) |

Qabul qiluvchi yordamchilar a qaytaradi** disposer funktsiyasi** `removeAllListeners` — ga tayanishdan ko'ra, bu React komponentlari qayta o'rnatilganda tinglovchilar to'planishining oldini oladi.

## Serverning hayot aylanishi

`main.js` Next.js mustaqil to‘plamini to‘g‘ridan-to‘g‘ri Electron Node ish vaqti bilan tugatadi, ABI modulining tizim tuguniga mos kelmasligi uchun:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Diqqatga sazovor joylar:

- `waitForServer()` oynani ko'rsatishdan oldin URL 30 soniyagacha so'raydi (sovuq ishga tushirishda bo'sh ekran yo'q).
- `stdio: "pipe"` stdout/stderr ni oladi; tayyor iboralar (`Ready` / `listening`) IPC ustidan `server-status: running` chiqaradi.
- `before-quit` oqlangan SIGTERM (WAL nazorat punkti) uchun 5 soniyagacha kutadi, keyin SIGKILL yuboradi.
- Tovoqdagi port almashtirgich (`20128`, `3000`, `8080`) serverni to'xtatadi va qayta ishga tushiradi, so'ngra BrowserWindow ni qayta yuklaydi.

### Keyingi bepul port (ro'yxatdan o'tish)

Odatiy bo'lib, o'rnatilgan server `20128` portini so'raydi va u erda to'xtaydi. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (qayta ishga tushirish talab qilinadigan xususiyat bayrog'i, sukut bo'yicha o'chirilgan) bilan band `20128` ilovani `20129` to `20133` ni birma-bir sinab ko'rishga majbur qiladi va u bog'lashi mumkin bo'lgan birinchisini ishlatadi.

- **Bayroq o'qilgan joyda.** Electron asosiy jarayoni CommonJS bo'lib, serverni har qanday ma'lumotlar bazasi yoki asboblar paneli mavjud bo'lgunga qadar ishga tushiradi, shuning uchun u bayroqni o'z muhitidan o'qiydi: jarayon muhiti, `<DATA_DIR>/.env` yoki `<DATA_DIR>/server.env`. Bayroqning boshqaruv panelini bekor qilish asosiy jarayon tomonidan o'qilmaydi; muhit o'zgaruvchisini o'rnating va ilovani qayta ishga tushiring. Paketlangan ilovada zodga bog'liqlik yo'q, shuning uchun bayroq qiymati va IPC hodisalari `electron/lib/localServerStartup.js` (qat'iy turdagi, port diapazoni, chegaralangan kod, mos keladigan token) qo'lda tekshiriladi.
- **Faqat tasdiqlangan bog'lanish hisobga olinadi.** Server o'rami (`server-ws.mjs`) `listening` yoki qobiqni tinglash xatosi haqida shaxsiy IPC kanali orqali xabar beradi, bu qobiq atrof-muhitdan o'tishi (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) uchun har bir urinish belgisi bilan belgilanadi. Qobiq keyingi portga faqat faol bola tomonidan bildirilgan `EADDRINUSE` va u bolaning chiqishidan keyin o'tadi. `20128` da `200` javob beradigan boshqa dastur hech qachon hech narsaga ruxsat bermaydi: oyna URL, tray, `port-changed`, `server-status`, `get-app-info` va serverning `PORT`/`OMNIROUTE_PORT` hammasi faol bola tasdiqlagan (va sog‘lig‘ini tekshirishdan o‘tgan) portga amal qiladi.
- **Qo'llash doirasi.** Faqat standart port bilan mahalliy grafik rejimi. Aniq `PORT` yoki `OMNIROUTE_PORT`, split `API_PORT`/`DASHBOARD_PORT`, masofaviy server, dev rejimi va boshsiz rejim bitta portli ishga tushirishni saqlaydi. Qayta ishga tushadi va laganda portini almashtirgich tasdiqlangan portdan foydalanishda davom etadi va boshqa hech qachon qidirmaydi. Tasodifiy portni qaytarish yo'q.
- **Har bir port band bo'lganda** (yoki bog'lanish `EACCES` kabi boshqa sababga ko'ra bajarilmaydi) ilova xato oynasini ko'rsatadi va oynani ochish o'rniga o'chadi.
- **Eski to'plamlar.** `server-ws.mjs` o'zining bog'langanligi haqida xabar bermaydigan to'plam (eski tuzilmalar yoki yalang'och `server.js`) portni tasdiqlay olmaydi, shuning uchun qidiruv o'chiriladi va ishga tushirish eski hisoblanadi.

## Nolinchi konfiguratsiyali maxfiy yuklash

Birinchi ishga tushirilganda, asosiy jarayon etishmayotgan sirlarni avtomatik ravishda yaratadi va davom ettiradi:

| Sir                      | Manba                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                       |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (agar shifrlangan kreditlar mavjud bo'lsa, rad etadi) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                       |

`<DATA_DIR>/server.env` uchun davom etdi. `DATA_DIR` quyidagilarni hal qiladi:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` yoki `~/.omniroute`
- macOS: `~/.omniroute`

## Atrof-muhit fayllarini qidirish

Serverni yaratishdan oldin asosiy jarayon (`getPreferredEnvFilePath()` in `electron/main.js`) tanlanadi** bitta** `.env` fayli: ulardan birinchisi mavjud.

1. `$DATA_DIR/.env`, `DATA_DIR` ilova ishga tushirilgan muhitda o'rnatilganda.
2. `<resolved DATA_DIR>/.env`, yuqoridagi kabi bir xil standart sozlamalardan foydalanish: `%APPDATA%\omniroute\.env` da Windows, `$XDG_CONFIG_HOME/omniroute/.env` va Linux da macOS yoki `~/.omniroute/.env`.
3. jarayonning ishchi katalogida `.env`.

Asosiy jarayon faqat o'sha faylni o'qiydi; keyinroq nomzodlar birlashtirilmaydi. Keyin server muhiti shu ustuvorlik bilan quriladi (avval eng yuqori):

1. Electron jarayoni muhiti (ilovani ishga tushirgan har qanday narsadan meros bo'lgan o'zgaruvchilar).
2. Tanlangan `.env` fayli.
3. `<DATA_DIR>/server.env` (yuqoridagi yuklash sirlari).

Jarayon muhiti ilova ishga tushganda yozib olinadi, shuning uchun ilova ishlayotgan vaqtda oʻrnatilgan tizim yoki foydalanuvchi muhiti oʻzgaruvchisi (jumladan, uning oynasi yopilgandan soʻng laganda ichida oʻtirishi) ilova toʻliq oʻchirilmaguncha va qayta ishga tushirilmaguncha serverga etib bormaydi. `CONTEXT_LENGTH_<PROVIDER>` kabi ish vaqti tugmalari uchun ( [Atrof-muhit o'zgaruvchilari: Har bir provayder uchun kontekst uzunligi ga](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) qarang), `.env` faylini afzal ko'ring, so'ngra to'liq o'chiring (tovoq,** Chiqish** ) va qayta ishga tushiring.

## Deraza va laganda

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, traffic-light at `{ x: 16, y: 16 }`.
- Windows/Linux: asl sarlavha satri.
- Yopish tugmasi laganda uchun kichraytiradi; laganda menyusi mavjud** OmniRoute ni oching** ,** Boshqaruv panelini oching** (tashqi brauzer),** Server porti** pastki menyu,** Yangilanishlarni tekshiring** ,** Chiqish** .

## Kontent xavfsizligi siyosati

`session.defaultSession.webRequest.onHeadersReceived` orqali o'rnating. Muhim ko'rsatmalar:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev rejimi faqat `script-src` ga `'unsafe-eval'` qo'shadi

## Avtomatik yangilash

GitHub provayderi (`cheaper-inference/OmniRoute`) bilan `electron-updater` foydalanadi.

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Voqealar `update-status` IPC orqali rendererga yoʻnaltirildi: `checking`, `available`, `not-available`, `downloading` ( `percent` bilan), `downloaded`, `error`
- `installUpdate()` serverni o'ldiradi, keyin `autoUpdater.quitAndInstall()` qo'ng'iroq qiladi
- Dev rejimida oʻtkazib yuborildi (`!app.isPackaged`)

## Quvurni qurish

1. `npm run build` → Next.js `.next/standalone` ichida mustaqil.
2. `prepare-electron-standalone.mjs` → `.next/electron-standalone` ga qayta bosqichga o‘tadi va `server.js` + `required-server-files.json` ichidagi mutlaq yo‘llarni qayta yozadi, shuning uchun to‘plam o‘zgartirilishi mumkin.
3. `electron-builder` paketlari `main.js`, `preload.js`, `node_modules` va `extraResources: { ../.next/electron-standalone → app }`.

### Hayotiy tsikl skriptlari o'chirilgan holda o'rnating

`npm ci --ignore-scripts` `electron/` da ishga tushiring. Ish stoli blokirovka faylida tasdiqlangan oʻrnatish ilgaklari yoʻq. Chiqarish ish jarayoni umumiy mustaqil va har bir yuguruvchi uchun bir xil skriptsiz ildiz o'rnatishdan foydalanadi, so'ngra qadoqlashdan oldin platforma ixtiyoriylarini namlaydi.

`prepare:bundle` uchun bosqichli `better-sqlite3` paketi va xost uchun oldindan tuzilgan Node-API talab qilinadi. Oʻzaro oʻrash uchun `ELECTRON_TARGET_PLATFORM` va `ELECTRON_TARGET_ARCHS` oʻrnatuvchi maqsadlariga mos keladigan qilib oʻrnating. Linux versiyasi ikkala glibc prebuildlarini tekshirish uchun `linux` va `x64,arm64` foydalanadi.

### Maqsadlarni yaratish

| OS      | Maqsadlar                               |
| ------- | --------------------------------------- |
| Windows | NSIS o'rnatuvchisi + portativ (x64)     |
| macOS   | DMG (Intel + arm64, ilovalarga torting) |
| Linux   | AppImage + DEB (x64 + arm64)            |

NSIS sozlamalari: `oneClick: false`, foydalanuvchiga o'rnatish katalogini tanlash imkonini beradi, Ish stoli va Boshlash menyusi yorliqlarini yaratadi.

### Microsoft Store nashri

Windows da x64 MSIX ni yarating. Ilovani Hamkorlar markazida zahiraga qoʻygandan soʻng, ilova identifikatori maʼlumotlaridan paket identifikatori nomini, noshirning taniqli nomini va nashriyotning koʻrsatiladigan nomini nusxalang. Ildiz va Electron bog'liqliklari o'rnatilgan bo'lsa, ushbu buyruqlarni PowerShell da repo rootdan ishga tushiring.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Do'kon qurilishi mustaqil to'plamni bosqichma-bosqich amalga oshiradi va `.msix` ni `.build/electron-store/` ga yozadi. Imzo sertifikati berilmagan bo'lsa, do'kon yuborilgan paketni imzolaydi. Ilova belgisini `node scripts/build/generate-appx-tiles.mjs` bilan o'zgartirgandan so'ng, plitka tasvirlarini qayta tiklang.

Do'kon paketlari ushbu nashrni avtomatik ravishda yoqadi. Oddiy ish stoli qurilmasida saqlash cheklovlarini qo'llash uchun ishga tushirishdan oldin Electron asosiy jarayon muhitida `OMNIROUTE_STORE_EDITION=1` yoki `true` ni o'rnating. Asosiy jarayon o'rnatilgan server uchun nashrni o'rnatadi. Bu bayroq uchun `.env` yoki `server.env` faqat serverni o'zi ishga tushirganda foydalaning.

Do'kon nashri ish stolida avtomatik ishga tushirish, MITM va trafikni ushlab turish boshqaruvlarini, boshqariladigan bulutli tunnelni (ikkilik yuklash va ishga tushirish) va Tailscale o'rnatuvchisini o'chirib qo'yadi. ngrok va allaqachon o'rnatilgan Tailscale mijozi mavjud bo'lib qoladi. U `/api/services` ostida o'rnatilgan xizmat ko'rsatuvchilarga barcha so'rovlarni bloklaydi, o'rnatilgan xizmatni avtomatik ishga tushirishni o'tkazib yuboradi va ularning saqlangan modellarini mavjud emas deb belgilaydi. Shuningdek, u `/api/local` (mahalliy xizmatni ishga tushiruvchilar), `/api/vnc-session` va `/api/system/version` ostidagi mutatsiyalarni bloklaydi.

Do'kon nashri plaginlar bozorini `POST /api/plugins/marketplace/install` orqali o'rnatishni bloklaydi va boshqaruv siyosati tomonidan boshqariladigan har bir HTTP usuli, shu jumladan `GET` uchun `/api/version-manager/check-update` da CLIProxyAPI yangilanishini qidirishni bloklaydi. Mahalliy papkalardan o'rnatilgan plaginlar va plaginlar mavjud bo'lib qoladi. Cloudflared uchun mahalliy holat o'qiladi va AgentBridge mavjud bo'lib qoladi. O'rnatilgan `eval_code` va `execute_command` ko'nikmalari qum qutisi konteynerini ishga tushirishdan oldin so'rovlarni rad etadi.

Boshqaruv o'chirilgan bo'lsa, asboblar panelida " Microsoft Store nashrida mavjud emas" ko'rsatiladi. harakatning muvaffaqiyatsiz bo'lishiga yo'l qo'ymaslik o'rniga. Bildirishnoma Antigravity MITM kartasida, Cloudflare tunnel va Tailscale o‘rnatish amallarida, Agent Bridge, Traffic Inspector va o‘rnatilgan xizmatlar sahifalarida va ko‘nikmalar sinov maydonida paydo bo‘ladi.

Microsoft Store ilova yangilanishlarini yetkazib beradi. Boshqaruv paneli nashrlarni qidirishni o'tkazib yuboradi va yangilanish bannerini va yuklab olish havolasini yashiradi. [Microsoft do'kon qoidalari](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Boshqaruv paneli, shuningdek, bosh sahifadagi hamkor kartalarini (Kimi, Cheaper Inference va OmniCopilot) va Combos sahifasidagi Kimi Kodlash sozlamalarini yashiradi.

Do'kon nashrida Claude Code, GitHub Copilot CLI va Codex CLI uchun avtomatik versiyalarni qidirish tegishli provayder uchun faol ulanishni talab qiladi. OpenRouter provayderi statistikasi soʻralganda yangilanadi va ishga tushirish modeli-katalogini isitish jonli AI Horde yangilanishini oʻtkazib yuboradi. Boshqaruv paneli va hujjat tilini tanlash vositalari paketlangan bayroqlardan foydalanadi va npm global-prefiksni aniqlash npm yangilash bildirishnomasini o'chirib qo'yadi.

#### .msix yaratish

Ish jarayoni omborning standart bo'limida bo'lgandan so'ng, oching** Harakatlar → Build Microsoft Store MSIX → Ish jarayonini ishga tushirish** . Ilovangizdagi qiymatlarni nusxalash** Mahsulotni boshqarish → Mahsulot identifikatori** Hamkorlar markazidagi sahifa.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Yugurish muvaffaqiyatli bo'lgandan so'ng, `omniroute-store-msix` yuklab oling** Artefaktlar** . Unda imzosiz x64 `.msix` mavjud va uch kun davomida saqlanadi.

## Tutun sinovi uchun qadoqlangan qurilish

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Joriy platforma uchun `electron/dist-electron/` da paketlangan ikkilik faylni avtomatik ravishda topadi.
- Izolyatsiya qilingan `HOME`/`APPDATA`/`XDG_*` kataloglari bilan ishga tushiriladi, shuning uchun u ishlab chiquvchi ma'lumotlariga tegmaydi.
- 45 soniya ichida HTTP 200 uchun `http://127.0.0.1:20128/login` so'rovlari.
- Fatal naqshlar uchun stderr/stdout soatlari (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` va boshqalar).
- Tayyor bo'lgandan keyin 2 soniya barqaror ish vaqtini kutadi, keyin SIGTERM chiqaradi va portning bo'shashini kutadi.
- CI da `--no-sandbox --disable-gpu` avtomatik ravishda o'tadi (va `--disable-dev-shm-usage` da Linux).

Env bekor qiladi: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Kod imzolash

`electron/package.json` qiladi** emas** hisob ma'lumotlarini to'g'ridan-to'g'ri imzolash. Ularni env vars orqali `electron-builder` ga o'tkazing:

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

AppImage imzolash, agar imzolansa, ixtiyoriy — to'plami `LINUX_GPG_KEY`.

## Tarqatish

Artefaktlar `electron/dist-electron/` tushadi:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Relizlar GitHub Releases (`cheaper-inference/OmniRoute`) da chop etiladi, bu yerda `electron-updater` yangi versiyalarni tekshiradi.

## Muammolarni bartaraf qilish; nosozliklarni TUZATISH

| Alomat                                                              | Tuzatish                                                                                                                                                                          |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electron katta zarbadan keyin `Cannot find module 'better-sqlite3'` | better-sqlite3 v13 tugun-API — `npm install` ni ildizda qayta ishga tushiradi va `prepare:bundle` oldindan yaratadi (u joriy platforma uchun oldindan tuzilganligini tasdiqlaydi) |
| Mahalliy modul uchun `ERR_DLOPEN_FAILED`                            | `prepare:bundle` — ni qayta ishga tushiring, agar joriy platforma uchun Node-API oldindan tuzilgani yo'q bo'lsa, u tezda ishlamay qoladi.                                         |
| Linux da oyna bo'sh ko'rinadi                                       | Next.js serverining PORT ga bog'langanligini tasdiqlang ( `[Server]` jurnallarini tekshiring)                                                                                     |
| macOS notarial tasdiqlash do'konlari                                | Faqat `.env` emas, balki `APPLE_*` varslari eksport qilinishiga ishonch hosil qiling                                                                                              |
| Windows SmartScreen ogohlantirish                                   | EV sertifikati bilan tizimga kiring yoki foydalanuvchilar → "Baribir ishga tushirish" tugmasini o'ng tugmasini bosing.                                                            |
| Port-in-foydalanishda tutun sinovi muvaffaqiyatsiz tugadi           | `electron:smoke:packaged` ishga tushirishdan oldin har qanday mahalliy ishlab chiqaruvchi serverni 20128-da to'xtating                                                            |

## Shuningdek qarang

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Manba: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Yordamchilar: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
