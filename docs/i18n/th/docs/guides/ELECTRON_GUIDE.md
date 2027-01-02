# Electron Desktop Guide (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **ที่มาของความจริง:** พื้นที่ทำงาน `electron/`

OmniRoute จัดส่งแอปเดสก์ท็อปข้ามแพลตฟอร์ม (Windows / macOS / Linux) ที่สร้างขึ้น**Electron 45** +** ผู้สร้างอิเล็กตรอน 26.18** . แอปเดสก์ท็อปสร้างเซิร์ฟเวอร์ Next.js แบบสแตนด์อโลนเป็นกระบวนการย่อย ชี้ `BrowserWindow` ไปที่เซิร์ฟเวอร์ และเพิ่มถาดระบบ ตัวอัปเดตอัตโนมัติ บริดจ์ IPC และบูตสแตรปลับแบบกำหนดค่าเป็นศูนย์

## สถาปัตยกรรม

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

## รุ่นต่างๆ

ยืนยันจาก `electron/package.json`:

| บรรจุุภัณฑ์            | เวอร์ชัน                                                        |
| ------------------ | ------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                     |
| `electron-builder` | `^26.18.0`                                                    |
| `electron-updater` | `^6.8.11`                                                     |
| `better-sqlite3`   | root `^13.0.3` (Node-API สร้างไว้ล่วงหน้า — ไม่มี Electron สร้างใหม่) |
| เวอร์ชันแอป          | `3.8.56`                                                      |
| รหัสแอป             | `online.omniroute.desktop`                                    |
| ชื่อสินค้า             | `OmniRoute`                                                   |

## สคริปต์ (รูท `package.json`)

| สคริปต์                             | วัตถุประสงค์                                                          |
| --------------------------------- | ------------------------------------------------------------------ |
| `npm run electron:dev`            | เริ่ม `npm run dev` + รอ `localhost:20128` + เปิดตัว Electron          |
| `npm run electron:build`          | สร้าง Next.js จากนั้นรัน `electron-builder` สำหรับ OS ปัจจุบัน             |
| `npm run electron:build:win`      | สร้างตัวติดตั้ง Windows NSIS + แบบพกพา (x64)                            |
| `npm run electron:build:mac`      | สร้าง macOS DMG (Intel + Apple Silicon)                             |
| `npm run electron:build:linux`    | สร้าง Linux AppImage + DEB (x64 + arm64)                            |
| `npm run electron:smoke:packaged` | เรียกใช้ไบนารีและโพรบที่ทำแพ็กเกจแล้ว `/login` สำหรับ HTTP 200 จากนั้นปิดตัวลง |

พื้นที่ทำงาน `electron/` ยังเปิดเผย:

- `npm run prepare:bundle` — รัน `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — การสร้าง macOS แบบโค้งเดียว
- `npm run pack` — บิลด์เฉพาะไดเร็กทอรีสำหรับการทดสอบในเครื่อง (ไม่มีตัวติดตั้ง)

## แพ็กรันไทม์เสริม

รุ่นเดสก์ท็อปสามารถเผยแพร่ไฟล์เก็บถาวรรันไทม์เสริมควบคู่ไปกับโปรแกรมติดตั้ง เพย์โหลดเซิร์ฟเวอร์ที่ติดตั้งประกอบด้วย `optional-packs.index.json` (ภายใต้ `resources/app` บน Windows และ Linux) สำหรับรายการ `browser-runtime` ให้อ่าน `packs[].tarball` และดาวน์โหลด** ชื่อไฟล์นั้นมาจากรีลีสเดียวกัน** . ชื่อไฟล์เก็บถาวรประกอบด้วย SHA-256 digest; บิลด์ที่แตกต่างกันอาจต้องใช้ไฟล์เก็บถาวรที่แตกต่างกัน คงชื่อไฟล์ที่ดาวน์โหลดไว้ไม่เปลี่ยนแปลง

คัดลอกดัชนีของแอปที่ติดตั้งและไฟล์เก็บถาวรที่เลือกลงในไดเร็กทอรีเดียว จากนั้นใช้ CLI จากรีลีสเดียวกัน:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` แสดงสถานะการติดตั้งและการตรวจสอบ ไม่ใช่ชื่อไฟล์เก็บถาวร ดัชนีที่รวมจะเลือกไฟล์เก็บถาวร การติดตั้งจะตรวจสอบการตรวจสอบผลรวมของไฟล์เก็บถาวรก่อนทำการแตกไฟล์ และการตรวจสอบผลรวมของแพ็คเกจก่อนที่จะเปลี่ยนแพ็คที่ติดตั้ง มันอ่านไฟล์ในเครื่อง มันไม่ดาวน์โหลดไฟล์เก็บถาวรที่ขาดหายไป รีสตาร์ทแอปพลิเคชันหลังการติดตั้ง หากการเผยแพร่ไม่มีเนื้อหาที่ตรงกัน แพ็กเสริมจะไม่สามารถใช้ได้ผ่านเนื้อหาของการเผยแพร่นั้น

## เค้าโครงไดเร็กทอรี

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

มีทั้ง `main.js` และ `preload.js`** ไฟล์CommonJS `.js`** ไม่ใช่ TypeScript การพิมพ์ฝั่งตัวแสดงผลอยู่ใน `electron/types.d.ts`

## สะพาน IPC (`preload.js`)

การโหลดล่วงหน้าจะแสดง API ที่ไวท์ลิสต์บน `window.electronAPI` โดยใช้ `contextBridge` พร้อมด้วย `contextIsolation: true` และ `nodeIntegration: false`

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

วิธีการเปิดเผย:

| โทรเรนเดอร์                                                        | พิมพ์          |
| ----------------------------------------------------------------- | ------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | วิงวอน        |
| `openExternal(url)`                                               | วิงวอน        |
| `getDataDir()`                                                    | วิงวอน        |
| `restartServer()`                                                 | วิงวอน        |
| `getAppVersion()`                                                 | วิงวอน        |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | วิงวอน        |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | ส่ง           |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | รับ (ผู้กำจัดคืน) |

ผู้ช่วยเหลือรับกลับก** ฟังก์ชั่นการกำจัด** แทนที่จะอาศัย `removeAllListeners` — สิ่งนี้จะป้องกันการสะสมของผู้ฟังเมื่อส่วนประกอบ React ติดตั้งใหม่

## วงจรการใช้งานเซิร์ฟเวอร์

`main.js` จะสร้างบันเดิลแบบสแตนด์อโลน Next.js โดยตรงกับรันไทม์ของโหนด Electron เพื่อหลีกเลี่ยงไม่ให้ ABI ของโมดูลเนทิฟไม่ตรงกับโหนดของระบบ:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

ไฮไลท์:

- `waitForServer()` สำรวจ URL สูงสุด 30 วินาทีก่อนที่จะแสดงหน้าต่าง (ไม่มีหน้าจอว่างเมื่อสตาร์ทเย็น)
- `stdio: "pipe"` จับ stdout/stderr; วลีพร้อม (`Ready` / `listening`) ปล่อย `server-status: running` มากกว่า IPC
- `before-quit` รอนานถึง 5 วินาทีสำหรับ SIGTERM ที่สง่างาม (จุดตรวจ WAL ) จากนั้นส่ง SIGKILL
- ตัวสลับพอร์ตในถาด (`20128`, `3000`, `8080`) จะหยุดและรีสตาร์ทเซิร์ฟเวอร์ จากนั้นโหลด BrowserWindow อีกครั้ง

### พอร์ตฟรีถัดไป (เลือกใช้)

ตามค่าเริ่มต้น เซิร์ฟเวอร์ฝังตัวจะขอพอร์ต `20128` และหยุดอยู่ที่นั่น ด้วย `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (แฟล็กคุณลักษณะที่ต้องรีสตาร์ท ปิดค่าเริ่มต้น) `20128` ที่ไม่ว่างทำให้แอปลอง `20129` ถึง `20133` ทีละครั้ง และใช้อันแรกที่สามารถผูกได้

- **ตำแหน่งที่อ่านธง** กระบวนการหลัก Electron คือ CommonJS และสตาร์ทเซิร์ฟเวอร์ก่อนที่จะมีฐานข้อมูลหรือแดชบอร์ดใดๆ อยู่ ดังนั้นจึงอ่านแฟล็กจากสภาพแวดล้อม: สภาพแวดล้อมของกระบวนการ `<DATA_DIR>/.env` หรือ `<DATA_DIR>/server.env` การแทนที่แดชบอร์ดของแฟล็กไม่ได้ถูกอ่านโดยกระบวนการหลัก ตั้งค่าตัวแปรสภาพแวดล้อมและรีสตาร์ทแอป แอปแพ็กเกจไม่มีการขึ้นต่อกันของ zod ดังนั้นค่าแฟล็กและเหตุการณ์ IPC จึงได้รับการตรวจสอบด้วยมือใน `electron/lib/localServerStartup.js` (ประเภทที่เข้มงวด ช่วงพอร์ต โค้ดที่มีขอบเขต โทเค็นที่ตรงกัน)
- **มีเพียงการผูกที่ยืนยันแล้วเท่านั้นที่นับ** wrapper เซิร์ฟเวอร์ (`server-ws.mjs`) รายงาน `listening` หรือข้อผิดพลาดในการฟังไปยังเชลล์ผ่านช่องทาง IPC ส่วนตัว โดยแท็กด้วยโทเค็นต่อความพยายามที่เชลล์ผ่านสภาพแวดล้อม (`OMNIROUTE_EMBEDDED_BIND_TOKEN`) เชลล์จะย้ายไปยังพอร์ตถัดไปหลังจาก `EADDRINUSE` รายงานโดยรายการย่อยที่ใช้งานอยู่และทางออกของเด็กนั้นเท่านั้น โปรแกรมอื่นที่ตอบรับ `200` บน `20128` ไม่เคยอนุญาตสิ่งใดเลย: หน้าต่าง URL, Tray, `port-changed`, `server-status`, `get-app-info` และ `PORT`/`OMNIROUTE_PORT` ของเซิร์ฟเวอร์ทั้งหมดติดตามพอร์ตที่ลูกที่ใช้งานอยู่ได้รับการยืนยัน (และผ่านการตรวจสุขภาพ)
- **ขอบเขต.** โหมดกราฟิกโลคัลพร้อมพอร์ตเริ่มต้นเท่านั้น ชัดเจน `PORT` หรือ `OMNIROUTE_PORT`, split `API_PORT`/`DASHBOARD_PORT`, เซิร์ฟเวอร์ระยะไกล, โหมด dev และโหมด headless จะคงการเริ่มต้นพอร์ตเดียว รีสตาร์ทและตัวสลับพอร์ตถาดจะใช้พอร์ตที่ยืนยันต่อไปและไม่ต้องค้นหาอีก ไม่มีทางเลือกสำรองพอร์ตสุ่ม
- **เมื่อทุกพอร์ตมีงานยุ่ง** (หรือการผูกล้มเหลวด้วยเหตุผลอื่นเช่น `EACCES`) แอปจะแสดงกล่องข้อผิดพลาดและออกแทนที่จะเปิดหน้าต่าง
- **ชุดรวมแบบเดิม** บันเดิลที่ `server-ws.mjs` ไม่รายงานการเชื่อมโยง (บิลด์เก่าหรือเปลือย `server.js`) ไม่สามารถยืนยันพอร์ตได้ ดังนั้นการค้นหาจึงยังคงอยู่และการสตาร์ทอัพจะเป็นแบบเดิม

## Bootstrap ลับที่กำหนดค่าเป็นศูนย์

ในการเปิดตัวครั้งแรก กระบวนการหลักจะสร้างโดยอัตโนมัติและยังคงเป็นความลับที่หายไป:

| ความลับ                   | แหล่งที่มา                                                               |
| ------------------------ | --------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                              |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (ปฏิเสธหากมีเครดิตที่เข้ารหัสอยู่แล้ว) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                              |

ยังคงอยู่ที่ `<DATA_DIR>/server.env` `DATA_DIR` แก้ไขเป็น:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` หรือ `~/.omniroute`
- macOS: `~/.omniroute`

## การค้นหาไฟล์สภาพแวดล้อม

ก่อนที่จะวางไข่เซิร์ฟเวอร์ กระบวนการหลัก (`readEnvFile()` ใน `electron/lib/envFileRules.js`) จะเลือก** หนึ่ง** `.env` : ไฟล์แรกที่มีอยู่

1. `$DATA_DIR/.env` เมื่อตั้งค่า `DATA_DIR` ในสภาพแวดล้อมที่แอปเปิดตัวด้วย
2. `<resolved DATA_DIR>/.env` โดยใช้ค่าเริ่มต้นเดียวกันกับด้านบน: `%APPDATA%\omniroute\.env` บน Windows, `$XDG_CONFIG_HOME/omniroute/.env` หรือ `~/.omniroute/.env` บน Linux และ macOS
3. `.env` ในไดเร็กทอรีการทำงานของกระบวนการ ซึ่งเป็นโฟลเดอร์ที่ใช้เปิดแอป

สองตัวแรกสามารถตั้งค่าได้ทุกตัวแปร ประการที่สามเป็นไปตามกฎเดียวกันกับบรรทัดคำสั่ง: มันสามารถตั้งค่าได้เฉพาะ `REQUIRE_API_KEY` (เพื่อเปิดใช้งาน), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` และ `FORCE_COLOR` เมื่อมีบรรทัดอื่น ข้อความจะตั้งชื่อและแสดงไฟล์ที่จะย้ายไป ในโหมดไม่มีหัว ชื่อจะอยู่ในบันทึกเท่านั้น หากบรรทัดใดบรรทัดหนึ่งคือ `DATA_DIR` ให้เขียนเส้นทางแบบเต็มของโฟลเดอร์นั้นในไฟล์ใหม่

กระบวนการหลักจะอ่านเฉพาะไฟล์ที่เลือกเท่านั้น ผู้สมัครในภายหลังจะไม่ถูกรวมเข้าด้วยกัน สภาพแวดล้อมเซิร์ฟเวอร์จะถูกสร้างขึ้นโดยมีความสำคัญนี้ (สูงสุดก่อน):

1. สภาพแวดล้อมกระบวนการ Electron (ตัวแปรที่สืบทอดมาจากอะไรก็ตามที่เปิดตัวแอป)
2. ไฟล์ `.env` ที่เลือก
3. `<DATA_DIR>/server.env` (ความลับของบูตสแตรปด้านบน)

ค่าว่างจะไม่แทนที่ค่าหนึ่งจากระดับที่ต่ำกว่า ดังนั้น `JWT_SECRET=` ในสำเนาของ `.env.example` จึงปล่อยให้ความลับที่บันทึกไว้ใช้งานอยู่

สภาพแวดล้อมของกระบวนการจะถูกบันทึกเมื่อแอปเริ่มทำงาน ดังนั้นตัวแปรสภาพแวดล้อมของระบบหรือผู้ใช้ที่ตั้งค่าในขณะที่แอปกำลังทำงาน (รวมถึงในขณะที่แอปอยู่ในถาดหลังจากปิดหน้าต่าง) จะไม่เข้าถึงเซิร์ฟเวอร์จนกว่าแอปจะออกโดยสมบูรณ์และเปิดใช้งานใหม่อีกครั้ง สำหรับปุ่มรันไทม์ เช่น `CONTEXT_LENGTH_<PROVIDER>` (ดู [ตัวแปรสภาพแวดล้อม: ความยาวบริบทต่อผู้ให้บริการ](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ) เลือกใช้ไฟล์ `.env` จากนั้นออกโดยสมบูรณ์ (ถาด** ล้มเลิก** ) และเปิดใหม่อีกครั้ง

## หน้าต่างและถาด

- `BrowserWindow`: 1400 × 900 (ขั้นต่ำ 1,024 × 700), `backgroundColor: "#0a0a0a"`
- macOS: `titleBarStyle: "hiddenInset"`, สัญญาณไฟจราจรที่ `{ x: 16, y: 16 }`
- Windows/Linux: แถบหัวเรื่องดั้งเดิม
- ปุ่มปิดย่อเล็กสุดไปที่ถาด เมนูถาดก็มี** เปิด OmniRoute** ,** เปิดแดชบอร์ด** (เบราว์เซอร์ภายนอก)** พอร์ตเซิร์ฟเวอร์** เมนูย่อย** ตรวจสอบการอัปเดต** ,** ล้มเลิก** .

### วิ่งโดยไม่มีหน้าต่าง

เริ่มแอปด้วย `--headless` เพื่อรันเซิร์ฟเวอร์โดยไม่มีหน้าต่างและไม่มีไอคอนถาด มันไม่ได้เปิดเบราว์เซอร์ให้คุณ: เปิดแดชบอร์ดที่ `http://127.0.0.1:20128` `OMNIROUTE_HEADLESS=true` จะปิดแดชบอร์ดด้วย (ดู [โหมดไร้ศีรษะ](./HEADLESS.md) )

- **เขียนให้ตรงทั้งหมด `true`** เซิร์ฟเวอร์และ CLI ยังยอมรับ `1`, `yes` และ `on` ในแอป ค่าเหล่านั้นจะเปิดหน้าต่างบน `{"error":"dashboard disabled (headless)"}` หรือ `404`
- **ตั้งค่าในสภาพแวดล้อมที่แอปเปิดใช้งาน** ไฟล์ `.env` เข้าถึงเซิร์ฟเวอร์แต่ไม่ถึงหน้าต่าง ดังนั้นจึงมีข้อผิดพลาดเดียวกันนี้ปรากฏขึ้น แม้ว่าจะเป็น `true` ก็ตาม
- **เพื่อตรวจสอบว่ากำลังทำงานอยู่** เปิด `http://127.0.0.1:20128/api/monitoring/health` การเปิดแอปอีกครั้งไม่แสดงอะไรเลย
- **เพื่อหยุดมัน** ใช้เทอร์มินัลที่เริ่มแอป หากไม่มีถาดก็ไม่มี** ล้มเลิก** เมนูและแอปจะพิมพ์ `Press Ctrl+C to terminate the process.` ที่นั่นเมื่อเซิร์ฟเวอร์พร้อม

## นโยบายการรักษาความปลอดภัยของเนื้อหา

ตั้งค่าผ่าน `session.defaultSession.webRequest.onHeadersReceived` คำสั่งเด่น:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- โหมด Dev จะเพิ่ม `'unsafe-eval'` ให้กับ `script-src` เท่านั้น

## อัปเดตอัตโนมัติ

ใช้ `electron-updater` กับผู้ให้บริการ GitHub (`cheaper-inference/OmniRoute`)

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- เหตุการณ์ที่ส่งต่อไปยัง renderer ผ่าน `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (กับ `percent`), `downloaded`, `error`
- `installUpdate()` ฆ่าเซิร์ฟเวอร์แล้วเรียก `autoUpdater.quitAndInstall()`
- ข้ามไปในโหมด dev (`!app.isPackaged`)

## สร้างท่อ

1. `npm run build` → Next.js แบบสแตนด์อโลนใน `.next/standalone`
2. `prepare-electron-standalone.mjs` → สเตจใหม่เป็น `.next/electron-standalone` และเขียนพาธสัมบูรณ์ภายใน `server.js` + `required-server-files.json` ดังนั้นบันเดิลจึงสามารถย้ายตำแหน่งได้
3. แพ็คเกจ `electron-builder` `main.js`, `preload.js`, `node_modules` และ `extraResources: { ../.next/electron-standalone → app }`

### ติดตั้งโดยปิดใช้งานสคริปต์วงจรการใช้งาน

เรียกใช้ `npm ci --ignore-scripts` ใน `electron/` lockfile บนเดสก์ท็อปไม่มี hook การติดตั้งที่ได้รับอนุมัติ เวิร์กโฟลว์การเผยแพร่ใช้การติดตั้งรูทแบบไม่มีสคริปต์เดียวกันสำหรับสแตนด์อโลนที่ใช้ร่วมกันและทางเลือกสำรองต่อรันเนอร์ จากนั้นไฮเดรตตัวเลือกแพลตฟอร์มก่อนบรรจุภัณฑ์

`prepare:bundle` ต้องการแพ็กเกจ `better-sqlite3` แบบเป็นขั้นและ Node-API ที่สร้างไว้ล่วงหน้าสำหรับโฮสต์ สำหรับการทำแพ็กเกจข้าม ให้ตั้งค่า `ELECTRON_TARGET_PLATFORM` และ `ELECTRON_TARGET_ARCHS` ให้ตรงกับเป้าหมายของตัวติดตั้ง รุ่น Linux ใช้ `linux` และ `x64,arm64` เพื่อตรวจสอบทั้ง glibc ที่สร้างไว้ล่วงหน้า

### สร้างเป้าหมาย

| OS      | เป้าหมาย                               |
| ------- | ------------------------------------- |
| Windows | ตัวติดตั้ง NSIS + แบบพกพา (x64)           |
| macOS   | DMG (Intel + arm64, ลากไปยังแอปพลิเคชัน) |
| Linux   | AppImage + DEB (x64 + arm64)          |

การตั้งค่า NSIS : `oneClick: false` อนุญาตให้ผู้ใช้เลือกไดเร็กทอรีการติดตั้ง สร้างทางลัดบนเดสก์ท็อปและเมนูเริ่ม

### ฉบับร้านค้า Microsoft

สร้าง x64 MSIX บน Windows หลังจากจองแอปใน Partner Center แล้ว ให้คัดลอกชื่อข้อมูลประจำตัวของแพ็กเกจ ชื่อเฉพาะของผู้จัดพิมพ์ และชื่อที่แสดงของผู้จัดพิมพ์จากรายละเอียดข้อมูลระบุตัวตนของแอป เมื่อติดตั้งการพึ่งพา root และ Electron แล้ว ให้รันคำสั่งเหล่านี้จาก repo root ใน PowerShell

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store build แบ่งสเตจบันเดิลแบบสแตนด์อโลนและเขียน `.msix` ไปที่ `.build/electron-store/` ร้านค้าจะลงนามในแพ็คเกจที่ส่งมาเมื่อไม่มีการมอบใบรับรองการลงนาม สร้างภาพไทล์ใหม่หลังจากเปลี่ยนไอคอนแอปด้วย `node scripts/build/generate-appx-tiles.mjs`

แพ็คเกจร้านค้าเปิดใช้งานรุ่นนี้โดยอัตโนมัติ หากต้องการใช้ข้อจำกัดของ Store ในเวอร์ชันเดสก์ท็อปทั่วไป ให้ตั้งค่า `OMNIROUTE_STORE_EDITION=1` หรือ `true` ในสภาพแวดล้อมกระบวนการหลัก Electron ก่อนเปิดตัว กระบวนการหลักจะกำหนดรุ่นสำหรับเซิร์ฟเวอร์แบบฝัง ใช้ `.env` หรือ `server.env` สำหรับแฟล็กนี้เมื่อรันเซิร์ฟเวอร์ด้วยตัวเองเท่านั้น

รุ่น Store ปิดการใช้งานเดสก์ท็อปอัตโนมัติ, MITM และการควบคุมการสกัดกั้นการรับส่งข้อมูล, cloudflared tunnel ที่ได้รับการจัดการ (การดาวน์โหลดและเปิดใช้งานไบนารี) และตัวติดตั้ง Tailscale ngrok และไคลเอ็นต์ Tailscale ที่ติดตั้งไว้แล้วจะยังคงใช้งานได้ โดยบล็อกคำขอทั้งหมดไปยังตัวจัดการบริการแบบฝังภายใต้ `/api/services` ข้ามการเริ่มบริการแบบฝังอัตโนมัติ และทำเครื่องหมายว่าโมเดลที่เก็บไว้ไม่พร้อมใช้งาน นอกจากนี้ยังบล็อกการกลายพันธุ์ภายใต้ `/api/local` (ตัวเรียกใช้งานบริการท้องถิ่น), `/api/vnc-session` และ `/api/system/version`

รุ่น Store จะบล็อกการติดตั้งตลาดปลั๊กอินผ่าน `POST /api/plugins/marketplace/install` และบล็อกการค้นหาการอัปเดต CLIProxyAPI ที่ `/api/version-manager/check-update` สำหรับทุกวิธี HTTP ที่จัดการโดยนโยบายการจัดการ รวมถึง `GET` ปลั๊กอินและปลั๊กอินที่ติดตั้งจากโฟลเดอร์ในเครื่องยังคงใช้งานได้ สถานะท้องถิ่นอ่านว่า cloudflared และ AgentBridge ยังคงพร้อมใช้งาน ทักษะในตัว `eval_code` และ `execute_command` ปฏิเสธคำขอก่อนที่จะเริ่มคอนเทนเนอร์แซนด์บ็อกซ์

ในกรณีที่ปิดใช้งานการควบคุม แดชบอร์ดจะแสดง "ไม่พร้อมใช้งานในรุ่น Microsoft Store" แทนที่จะปล่อยให้การกระทำล้มเหลว ประกาศจะปรากฏบนการ์ด Antigravity MITM, การดำเนินการติดตั้ง Cloudflare tunnel และ Tailscale, Agent Bridge, Traffic Inspector และหน้าบริการแบบฝัง และแซนด์บ็อกซ์ทักษะ

Microsoft Store มอบการอัปเดตแอป แดชบอร์ดจะข้ามการค้นหารุ่นและซ่อนแบนเนอร์อัปเดตและลิงก์ดาวน์โหลด [นโยบายร้านค้า Microsoft](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

แดชบอร์ดยังซ่อนการ์ดพันธมิตรในหน้าแรก (Kimi, Cheaper Inference และ OmniCopilot) และการตั้งค่าล่วงหน้าการเข้ารหัส Kimi บนหน้า Combos

ในรุ่น Store การค้นหาเวอร์ชันอัตโนมัติสำหรับรหัส Claude, GitHub Copilot CLI และ Codex CLI จำเป็นต้องมีการเชื่อมต่อที่ใช้งานได้สำหรับผู้ให้บริการที่เกี่ยวข้อง สถิติผู้ให้บริการ OpenRouter รีเฟรชตามความต้องการ และการอุ่นเครื่องแคตตาล็อกโมเดลเริ่มต้นจะข้ามการรีเฟรช AI Horde แบบสด ตัวเลือกภาษาของแดชบอร์ดและเอกสารใช้แฟล็กแบบแพ็กเกจ และการตรวจหาคำนำหน้าส่วนกลางของ npm จะปิดใช้งานตัวแจ้งเตือนการอัปเดตของ npm

#### การสร้าง .msix

เมื่อเวิร์กโฟลว์อยู่ในสาขาเริ่มต้นของที่เก็บ ให้เปิด** การดำเนินการ → Build Microsoft Store MSIX → รันเวิร์กโฟลว์** . คัดลอกค่าจากแอปของคุณ** การจัดการผลิตภัณฑ์ → เอกลักษณ์ของผลิตภัณฑ์** หน้าในศูนย์พันธมิตร

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

หลังจากการรันสำเร็จ ให้ดาวน์โหลด `omniroute-store-msix` จาก** สิ่งประดิษฐ์** . ประกอบด้วย x64 `.msix` ที่ไม่ได้ลงชื่อ และจะถูกเก็บไว้เป็นเวลาสามวัน

## การทดสอบควันที่บรรจุในแพ็คเกจ

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- ค้นหาไบนารีที่แพ็กเกจไว้โดยอัตโนมัติใน `electron/dist-electron/` สำหรับแพลตฟอร์มปัจจุบัน
- เปิดตัวด้วยไดเร็กทอรี `HOME`/`APPDATA`/`XDG_*` ที่แยกออกมา จึงไม่กระทบกับข้อมูลของนักพัฒนา
- โพล `http://127.0.0.1:20128/login` สำหรับ HTTP 200 ภายใน 45 วินาที
- เฝ้าดู stderr/stdout สำหรับรูปแบบที่ร้ายแรง (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` ฯลฯ )
- รอรันไทม์ที่เสถียร 2 วินาทีหลังจากพร้อม จากนั้นออก SIGTERM และรอให้พอร์ตว่าง
- ใน CI จะส่งผ่าน `--no-sandbox --disable-gpu` โดยอัตโนมัติ (และ `--disable-dev-shm-usage` บน Linux)

การแทนที่ Env: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`

## การลงนามรหัส

`electron/package.json` ทำ** ไม่** ข้อมูลรับรองการลงนามแบบลวดโดยตรง ส่งผ่านพวกเขาผ่าน env vars ไปที่ `electron-builder`:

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

การลงนาม AppImage เป็นทางเลือก — ตั้งค่า `LINUX_GPG_KEY` หากลงนาม

## การกระจาย

สิ่งประดิษฐ์ลงจอดใน `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

มีการเผยแพร่การเผยแพร่ไปยัง GitHub Releases (`cheaper-inference/OmniRoute`) ซึ่งเป็นที่ที่ `electron-updater` ตรวจสอบเวอร์ชันใหม่

## การแก้ไขปัญหา

| อาการ                                                             | แก้ไข                                                                                                                                      |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` หลังจาก Electron การชนครั้งใหญ่ | better-sqlite3 v13 จัดส่ง Node-API ที่สร้างไว้ล่วงหน้า — รัน `npm install` อีกครั้งที่รูทและ `prepare:bundle` (จะตรวจสอบการสร้างล่วงหน้าสำหรับแพลตฟอร์มปัจจุบัน) |
| `ERR_DLOPEN_FAILED` สำหรับโมดูลดั้งเดิม                                | รัน `prepare:bundle` — อีกครั้งซึ่งจะล้มเหลวอย่างรวดเร็วเมื่อ Node-API prebuild สำหรับแพลตฟอร์มปัจจุบันหายไป                                              |
| หน้าต่างปรากฏว่างเปล่าบน Linux                                        | ยืนยันว่าเซิร์ฟเวอร์ Next.js เชื่อมโยงกับ PORT จริง ๆ (ตรวจสอบบันทึก `[Server]` )                                                                     |
| แผงลอยรับรองเอกสาร macOS                                           | ตรวจสอบให้แน่ใจว่าได้ส่งออก `APPLE_*` vars ไม่ใช่แค่ใน `.env`                                                                                     |
| คำเตือน Windows SmartScreen                                        | ลงชื่อด้วยใบรับรอง EV หรือผู้ใช้คลิกขวาที่ → "Run ต่อไป"                                                                                              |
| การทดสอบควันล้มเหลวเมื่อมีการใช้งานพอร์ต                                 | หยุดเซิร์ฟเวอร์ dev ภายในเครื่องในปี 20128 ก่อนที่จะรัน `electron:smoke:packaged`                                                                    |

## ดูเพิ่มเติม

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- ที่มา: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- ผู้ช่วย: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
