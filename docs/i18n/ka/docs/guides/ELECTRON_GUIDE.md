# Electron Desktop Guide (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **სიმართლის წყარო:** `electron/` სამუშაო სივრცე

OmniRoute აგზავნის პლატფორმაზე დაფუძნებულ დესკტოპის აპლიკაციას (Windows / macOS / Linux)**Electron 45** +** ელექტრონმაშენებელი 26.18** . დესკტოპის აპი წარმოქმნის Next.js დამოუკიდებელ სერვერს, როგორც ბავშვური პროცესი, მიუთითებს `BrowserWindow` ზე და ამატებს სისტემის უჯრას, ავტომატურ განახლებას, IPC bridge-ს და ნულოვანი კონფიგურაციის საიდუმლო ჩამტვირთველს.

## არქიტექტურა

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

## ვერსიები

დადასტურებულია `electron/package.json` დან:

| პაკეტი               | ვერსია                                                                   |
| -------------------- | ------------------------------------------------------------------------ |
| `electron`           | `^45.8.2`                                                                |
| `electron-builder`   | `^26.18.0`                                                               |
| `electron-updater`   | `^6.8.11`                                                                |
| `better-sqlite3`     | root `^13.0.3` (Node-API წინასწარ აშენებს — არა Electron რეკონსტრუქციას) |
| აპლიკაციის ვერსია    | `3.8.56`                                                                 |
| აპლიკაციის ID        | `online.omniroute.desktop`                                               |
| პროდუქტის დასახელება | `OmniRoute`                                                              |

## სკრიპტები (root `package.json`)

| სკრიპტი                           | მიზანი                                                                      |
| --------------------------------- | --------------------------------------------------------------------------- |
| `npm run electron:dev`            | იწყებს `npm run dev` + ელოდება `localhost:20128` + გაშვებას Electron        |
| `npm run electron:build`          | აშენებს Next.js და აწარმოებს `electron-builder` მიმდინარე OS სთვის          |
| `npm run electron:build:win`      | აშენებს Windows NSIS ინსტალერი + პორტატული (x64)                            |
| `npm run electron:build:mac`      | აშენებს macOS DMG (Intel + Apple Silicon)                                   |
| `npm run electron:build:linux`    | აშენებს Linux AppImage + DEB (x64 + arm64)                                  |
| `npm run electron:smoke:packaged` | ამუშავებს შეფუთულ ორობით და ზონდებს `/login` სთვის HTTP 200, შემდეგ ითიშება |

`electron/` სამუშაო სივრცე ასევე ასახავს:

- `npm run prepare:bundle` — გადის `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — ერთთაღოვანი macOS აშენებს
- `npm run pack` — დირექტორია მხოლოდ ადგილობრივი ტესტირებისთვის (ინსტალატორის გარეშე)

## არჩევითი გაშვების პაკეტები

Desktop build-ებს შეუძლიათ გამოაქვეყნონ არჩევითი გაშვების არქივები თავიანთ ინსტალერებთან ერთად. დაინსტალირებული სერვერის დატვირთვა შეიცავს `optional-packs.index.json` ( `resources/app` ზე Windows ზე და Linux). `browser-runtime` ჩანაწერისთვის წაიკითხეთ `packs[].tarball` და გადმოწერეთ** ფაილის ზუსტად ეს სახელი იმავე გამოშვებიდან** . არქივის სახელები მოიცავს SHA-256 დაიჯესტს; სხვადასხვა კონსტრუქციებს შეიძლება დასჭირდეთ სხვადასხვა არქივები. შეინახეთ გადმოწერილი ფაილის სახელი უცვლელი.

დააკოპირეთ დაინსტალირებული აპლიკაციის ინდექსი და არჩეული არქივი ერთ დირექტორიაში, შემდეგ გამოიყენეთ CLI იმავე გამოშვებიდან:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` აჩვენებს ინსტალაციისა და გადამოწმების მდგომარეობას და არა არქივის ფაილის სახელს. შეფუთული ინდექსი ირჩევს არქივს. ინსტალაცია ამოწმებს არქივის საკონტროლო ჯამს ამოღებამდე და პაკეტის შემოწმებამდე დაინსტალირებული პაკეტის შეცვლამდე. ის კითხულობს ადგილობრივ ფაილებს; ის არ ჩამოტვირთავს დაკარგული არქივებს. გადატვირთეთ აპლიკაცია ინსტალაციის შემდეგ. თუ გამოშვებას არ აქვს შესაბამისი აქტივი, არჩევითი პაკეტი მიუწვდომელია ამ გამოშვების აქტივების მეშვეობით.

## დირექტორია განლაგება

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

`main.js` და `preload.js` არის**CommonJS `.js` ფაილები** , არა TypeScript. რენდერის მხარის აკრეფა ცხოვრობს `electron/types.d.ts` ში.

## IPC ხიდი (`preload.js`)

წინასწარ ჩატვირთვა ავლენს თეთრ სიაში შეტანილ API `window.electronAPI` ზე `contextBridge` გამოყენებით `contextIsolation: true` თან და `nodeIntegration: false` ერთად.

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

გამოვლენილი მეთოდები:

| რენდერის ზარი                                                     | ტიპი                         |
| ----------------------------------------------------------------- | ---------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | გამოძახება                   |
| `openExternal(url)`                                               | გამოძახება                   |
| `getDataDir()`                                                    | გამოძახება                   |
| `restartServer()`                                                 | გამოძახება                   |
| `getAppVersion()`                                                 | გამოძახება                   |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | გამოძახება                   |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | გაგზავნა                     |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | მიღება (აბრუნებს გამყიდველი) |

მიმღები დამხმარეები ბრუნდებიან ა** განკარგვის ფუნქცია** ვიდრე `removeAllListeners` — ზე დაყრდნობით, ეს ხელს უშლის მსმენელის დაგროვებას React კომპონენტების ხელახლა დამონტაჟებისას.

## სერვერის სიცოცხლის ციკლი

`main.js` აყალიბებს Next.js დამოუკიდებელ პაკეტს პირდაპირ Electron Node-ის გაშვებასთან ერთად, რათა თავიდან აიცილოს მშობლიური მოდულის ABI შეუსაბამობა სისტემის Node-თან:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

მაჩვენებლები:

- `waitForServer()` გამოკითხავს URL ს 30 წამამდე ფანჯრის ჩვენებამდე (ცივი დაწყებისას ცარიელი ეკრანი არ არის).
- `stdio: "pipe"` იჭერს stdout/stderr; მზა ფრაზები (`Ready` / `listening`) ასხივებენ `server-status: running` IPC ზე.
- `before-quit` ელოდება 5 წამამდე მოხდენილ SIGTERM (WAL გამშვები პუნქტი), შემდეგ აგზავნის SIGKILL.
- პორტის გადამრთველი უჯრაში (`20128`, `3000`, `8080`) აჩერებს და გადატვირთავს სერვერს, შემდეგ გადატვირთავს BrowserWindow ს.

### შემდეგი უფასო პორტი (ჩართვა)

ნაგულისხმევად, ჩაშენებული სერვერი ითხოვს პორტს `20128` და იქ ჩერდება. `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` ით (გადატვირთვის საჭირო ფუნქციის დროშა, ნაგულისხმევად გამორთულია), დაკავებული `20128` აიძულებს აპს სცადოს `20133` ზე `20129` თითო-თითო და გამოიყენოს პირველი, რომლის დაკავშირებაც შეუძლია.

- **სადაც დროშა იკითხება.** Electron მთავარი პროცესი არის CommonJS და იწყებს სერვერს რაიმე მონაცემთა ბაზის ან დაფის არსებობამდე, ამიტომ ის კითხულობს დროშას თავისი გარემოდან: პროცესის გარემოდან, `<DATA_DIR>/.env` ან `<DATA_DIR>/server.env`. დროშის დაფის გადაფარვა არ იკითხება ძირითადი პროცესით; დააყენეთ გარემოს ცვლადი და გადატვირთეთ აპლიკაცია. შეფუთულ აპს არ აქვს Zod დამოკიდებულება, ამიტომ დროშის მნიშვნელობა და IPC მოვლენები დამოწმებულია ხელით `electron/lib/localServerStartup.js` ში (მკაცრი ტიპი, პორტის დიაპაზონი, შემოსაზღვრული კოდი, შესატყვისი ჟეტონი).
- **ითვლება მხოლოდ დადასტურებული კავშირი.** სერვერის შეფუთვა (`server-ws.mjs`) აცნობებს `listening` ან მოსმენის შეცდომას shell-ზე კერძო IPC არხზე, მონიშნული თითო მცდელობის ნიშნით, რომ გარსი გადის გარემოში (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). ჭურვი გადადის შემდეგ პორტში მხოლოდ აქტიური ბავშვის მიერ მოხსენებული `EADDRINUSE` და ამ ბავშვის გასვლის შემდეგ. სხვა პროგრამა, რომელიც პასუხობს `200` `20128` ზე არასოდეს არაფერზე არ იძლევა უფლებას: ფანჯარა URL, უჯრა, `port-changed`, `server-status`, `get-app-info` და სერვერის `PORT`/`OMNIROUTE_PORT` ყველა მიჰყვება პორტს, რომელიც აქტიურმა ბავშვმა დაადასტურა (და გაიარა ჯანმრთელობის შემოწმება).
- **ფარგლები.** ადგილობრივი გრაფიკული რეჟიმი მხოლოდ ნაგულისხმევი პორტით. აშკარა `PORT` ან `OMNIROUTE_PORT`, გაყოფილი `API_PORT`/`DASHBOARD_PORT`, დისტანციური სერვერი, dev რეჟიმი და უთავო რეჟიმი ინარჩუნებს ერთი პორტის გაშვებას. გადაიტვირთება და უჯრის პორტის გადამრთველი აგრძელებს დადასტურებული პორტის გამოყენებას და აღარასოდეს ეძებს. არ არის შემთხვევითი პორტის გამობრუნება.
- **როცა ყველა პორტი დაკავებულია** (ან დაკავშირება ვერ ხერხდება სხვა მიზეზის გამო, როგორიცაა `EACCES`) აპლიკაცია აჩვენებს შეცდომის ველს და ტოვებს ფანჯრის გახსნის ნაცვლად.
- **მემკვიდრეობითი პაკეტები.** პაკეტს, რომლის `server-ws.mjs` არ აცნობებს მის დაკავშირებას (ძველი builds, ან შიშველი `server.js`) არ შეუძლია დაადასტუროს პორტი, ამიტომ ძიება შეჩერებულია და გაშვება არის მემკვიდრეობითი.

## ნულოვანი კონფიგურაციის საიდუმლო ჩამტვირთავი

პირველი გაშვებისას, მთავარი პროცესი ავტომატურად წარმოქმნის საიდუმლოებებს და აგრძელებს გამოტოვებულ საიდუმლოებებს:

| საიდუმლო                 | წყარო                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                     |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (უარს ამბობს, თუ დაშიფრული კრედიტები უკვე არსებობს) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                     |

აგრძელებდა `<DATA_DIR>/server.env`. `DATA_DIR` გადაწყვეტს:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` ან `~/.omniroute`
- macOS: `~/.omniroute`

## გარემოს ფაილების ძებნა

სერვერის ქვირითობის დაწყებამდე არჩევს ძირითად პროცესს (`readEnvFile()` in `electron/lib/envFileRules.js`).** ერთი** `.env` ფაილი: პირველი მათგანი, რომელიც არსებობს.

1. `$DATA_DIR/.env`, როდესაც `DATA_DIR` დაყენებულია გარემოში, რომლითაც აპლიკაცია გაშვებული იყო.
2. `<resolved DATA_DIR>/.env`, იგივე ნაგულისხმევის გამოყენებით, როგორც ზემოთ: `%APPDATA%\omniroute\.env` Windows ზე, `$XDG_CONFIG_HOME/omniroute/.env` ან `~/.omniroute/.env` Linux ზე და macOS.
3. `.env` პროცესის სამუშაო დირექტორიაში, საქაღალდე, საიდანაც გაიხსნა აპლიკაცია.

პირველ ორს შეუძლია დააყენოს ყველა ცვლადი. მესამე მიჰყვება იგივე წესს, როგორც ბრძანების სტრიქონი: მას შეუძლია დააყენოს მხოლოდ `REQUIRE_API_KEY` (მისი ჩართვა), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` და `FORCE_COLOR`. როდესაც მას აქვს სხვა ხაზები, შეტყობინება ასახელებს მათ და აჩვენებს ფაილს მათ გადასატანად. უთავო რეჟიმში სახელები მიდის მხოლოდ ჟურნალში. თუ ერთ-ერთი ხაზი არის `DATA_DIR`, ჩაწერეთ ამ საქაღალდის სრული გზა ახალ ფაილში.

ძირითადი პროცესი კითხულობს მხოლოდ მის მიერ შერჩეულ ფაილს; მოგვიანებით კანდიდატები არ არის გაერთიანებული. შემდეგ სერვერის გარემო აგებულია ამ პრიორიტეტით (პირველი უმაღლესი):

1. Electron პროცესის გარემო (ცვლადები, რომლებიც მემკვიდრეობით მიიღება აპის გაშვებისგან).
2. არჩეული `.env` ფაილი.
3. `<DATA_DIR>/server.env` (ზემოთ ჩატვირთვის საიდუმლოებები).

ცარიელი მნიშვნელობა არასოდეს ცვლის ერთს ქვედა დონიდან, ამიტომ `JWT_SECRET=` `.env.example` ის ასლში ტოვებს შენახულ საიდუმლოს გამოყენებაში.

პროცესის გარემო აღირიცხება აპლიკაციის გაშვებისას, ამიტომ სისტემის ან მომხმარებლის გარემოს ცვლადი დაყენებულია აპის გაშვებისას (მათ შორის, როცა ის უჯრაში ზის მისი ფანჯრის დახურვის შემდეგ) ვერ აღწევს სერვერს, სანამ აპი სრულად არ გამორთულია და ხელახლა გაშვება. სამუშაო დროის ღილაკებისთვის, როგორიცაა `CONTEXT_LENGTH_<PROVIDER>` (იხ. [გარემოს ცვლადები: თითო პროვაიდერის კონტექსტის სიგრძე](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), უპირატესობა მიანიჭეთ `.env` ფაილს, შემდეგ კი სრულად გამორთვა (უჯრა,** თავი დაანებე** ) და ხელახლა გაშვება.

## ფანჯარა და უჯრა

- `BrowserWindow`: 1400 × 900 (მინ. 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, შუქნიშანი `{ x: 16, y: 16 }` ზე.
- Windows/Linux: მშობლიური სათაურის ზოლი.
- დახურვის ღილაკი ამცირებს უჯრას; უჯრის მენიუს აქვს** გახსენით OmniRoute** ,** გახსენით დაფა** (გარე ბრაუზერი),** სერვერის პორტი** ქვემენიუ,** შეამოწმეთ განახლებები** ,** თავი დაანებე** .

### სირბილი ფანჯრის გარეშე

გაუშვით აპი `--headless` ით, რათა გაუშვათ მისი სერვერი ფანჯრისა და უჯრის ხატის გარეშე. ის არ გიხსნის ბრაუზერს: გახსენით დაფა `http://127.0.0.1:20128` ზე. `OMNIROUTE_HEADLESS=true` ასევე გამორთავს დაფას (იხ. [უთავო რეჟიმი](./HEADLESS.md) ).

- **დაწერე ზუსტად `true`.** სერვერი და CLI ასევე იღებენ `1`, `yes` და `on`. აპში ეს მნიშვნელობები ხსნის ფანჯარას `{"error":"dashboard disabled (headless)"}`, a `404`.
- **დააყენეთ ის გარემოში, საიდანაც აპი გაშვებულია.** `.env` ფაილი აღწევს სერვერს, მაგრამ არა ფანჯარაში, ამიტომ იგივე შეცდომა ჩნდება, თუნდაც `true`.
- **იმის შესამოწმებლად, რომ ის მუშაობს,** გახსენით `http://127.0.0.1:20128/api/monitoring/health`. აპის ხელახლა გაშვება არაფერს აჩვენებს.
- **მის შესაჩერებლად,** გამოიყენეთ ტერმინალი, რომელმაც დაიწყო აპლიკაცია. უჯრის გარეშე არ არსებობს** თავი დაანებე** მენიუ და აპლიკაცია ბეჭდავს `Press Ctrl+C to terminate the process.` იქ, როდესაც მისი სერვერი მზად იქნება.

## კონტენტის უსაფრთხოების პოლიტიკა

დააყენეთ `session.defaultSession.webRequest.onHeadersReceived` მეშვეობით. აღსანიშნავია დირექტივები:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Dev რეჟიმი ამატებს `'unsafe-eval'` მხოლოდ `script-src` ს

## ავტომატური განახლება

იყენებს `electron-updater` GitHub პროვაიდერთან (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- მოვლენები გადაგზავნილი რენდერისთვის `update-status` IPC მეშვეობით: `checking`, `available`, `not-available`, `downloading` ( `percent`), `downloaded`, `error`
- `installUpdate()` კლავს სერვერს და შემდეგ რეკავს `autoUpdater.quitAndInstall()`
- გამოტოვებული Dev-ის რეჟიმში (`!app.isPackaged`)

## მილსადენის აშენება

1. `npm run build` → Next.js დამოუკიდებელი in `.next/standalone`.
2. `prepare-electron-standalone.mjs` → ხელახლა გადადის `.next/electron-standalone` ში და ხელახლა წერს აბსოლუტურ ბილიკებს `server.js` + `required-server-files.json` ში, ასე რომ, ნაკრები შეიძლება გადაადგილდეს.
3. `electron-builder` პაკეტები `main.js`, `preload.js`, `node_modules` და `extraResources: { ../.next/electron-standalone → app }`.

### ინსტალაცია გამორთულია სასიცოცხლო ციკლის სკრიპტებით

გაუშვით `npm ci --ignore-scripts` `electron/` ში. დესკტოპის ჩაკეტვის ფაილს არ აქვს დამტკიცებული ინსტალაციის კაკვები. გამოშვების სამუშაო ნაკადი იყენებს იგივე სკრიპტის გარეშე root ინსტალაციას საზიარო დამოუკიდებელ და თითო მორბენალზე დასაბრუნებლად, შემდეგ ატენიანებს პლატფორმის არჩევანს შეფუთვამდე.

`prepare:bundle` მოითხოვს დადგმულ `better-sqlite3` პაკეტს და Node-API-ს წინასწარ აშენებას ჰოსტისთვის. ჯვარედინი შეფუთვისთვის დააყენეთ `ELECTRON_TARGET_PLATFORM` და `ELECTRON_TARGET_ARCHS` ინსტალერის მიზნებთან შესატყვისად. Linux გამოშვება იყენებს `linux` და `x64,arm64` ორივე glibc-ის წინასწარ აშენების შესამოწმებლად.

### ააშენეთ მიზნები

| OS      | სამიზნეები                                   |
| ------- | -------------------------------------------- |
| Windows | NSIS ინსტალერი + პორტატული (x64)             |
| macOS   | DMG (Intel + arm64, გადაათრიეთ აპლიკაციებში) |
| Linux   | AppImage + DEB (x64 + arm64)                 |

NSIS პარამეტრები: `oneClick: false`, საშუალებას აძლევს მომხმარებელს აირჩიოს ინსტალაციის დირექტორია, შექმნას Desktop და Start-Menu მალსახმობები.

### Microsoft Store გამოცემა

შექმენით x64 MSIX Windows ზე. აპის პარტნიორ ცენტრში დაჯავშნის შემდეგ, დააკოპირეთ პაკეტის იდენტიფიკაციის სახელი, გამომცემლის გამორჩეული სახელი და გამომცემლის საჩვენებელი სახელი აპის იდენტიფიკაციის დეტალებიდან. დაყენებული root და Electron დამოკიდებულებებით, გაუშვით ეს ბრძანებები repo root-დან PowerShell ში.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Store build ეტაპებს ცალკე პაკეტს და წერს `.msix` `.build/electron-store/` ში. მაღაზია ხელს აწერს წარდგენილ პაკეტს, როდესაც ხელმოწერის მოწმობა არ იყო მიწოდებული. განაახლეთ ფილების სურათები `node scripts/build/generate-appx-tiles.mjs` ით აპლიკაციის ხატის შეცვლის შემდეგ.

მაღაზიის პაკეტები ავტომატურად რთავს ამ გამოცემას. იმისათვის, რომ განახორციელოთ შენახვის შეზღუდვები დესკტოპის რეგულარულ ნაგებობაში, დააყენეთ `OMNIROUTE_STORE_EDITION=1` ან `true` Electron ძირითადი პროცესის გარემოში გაშვებამდე. ძირითადი პროცესი ადგენს გამოცემას მისი ჩაშენებული სერვერისთვის. გამოიყენეთ `.env` ან `server.env` ამ დროშისთვის მხოლოდ სერვერის დამოუკიდებლად გაშვებისას.

Store-ის გამოცემა თიშავს დესკტოპის ავტომატურ დაწყებას, MITM და ტრაფიკის ჩარევის კონტროლს, მართულ ღრუბლოვანი გვირაბის (ორობითი ჩამოტვირთვა და გაშვება) და Tailscale ინსტალერს. ngrok და Tailscale კლიენტი, რომელიც უკვე დაინსტალირებულია, რჩება ხელმისაწვდომი. ის ბლოკავს ყველა მოთხოვნას ჩაშენებული სერვისის დამმუშავებლების მიმართ `/api/services`, გამოტოვებს ჩაშენებულ სერვისის ავტომატურ დაწყებას და აღნიშნავს მათ შენახულ მოდელებს მიუწვდომელად. ის ასევე ბლოკავს მუტაციებს `/api/local` (ლოკალური სერვისის გამშვები), `/api/vnc-session` და `/api/system/version` ქვეშ.

მაღაზიის გამოცემა ბლოკავს დანამატების ბაზარს დაინსტალირებს `POST /api/plugins/marketplace/install` მეშვეობით და ბლოკავს CLIProxyAPI განახლების ძიებას `/api/version-manager/check-update` ზე ყველა HTTP მეთოდისთვის, რომელსაც ამუშავებს მენეჯმენტის პოლიტიკა, მათ შორის `GET`. დაინსტალირებული დანამატები და დანამატები ადგილობრივი საქაღალდეებიდან რჩება ხელმისაწვდომი. ლოკალური სტატუსის წაკითხვა cloudflared-ისთვის და AgentBridge რჩება ხელმისაწვდომი. ჩაშენებული უნარები `eval_code` და `execute_command` უარყოფენ მოთხოვნებს sandbox კონტეინერის დაწყებამდე.

სადაც კონტროლი გამორთულია, საინფორმაციო დაფაზე გამოჩნდება „მიუწვდომელია Microsoft Store-ის გამოცემაში“. იმის ნაცვლად, რომ მოქმედება წარუმატებელი იყოს. შეტყობინება გამოჩნდება Antigravity MITM ბარათზე, Cloudflare გვირაბის და Tailscale ინსტალაციის ქმედებებზე, Agent Bridge, Traffic Inspector და ჩაშენებული სერვისების გვერდებზე და უნარების სავარჯიშოში.

Microsoft Store აწვდის აპის განახლებებს. დაფა გამოტოვებს გამოშვების ძიებას და მალავს განახლების ბანერს და ჩამოტვირთვის ბმულს. [Microsoft მაღაზიის პოლიტიკა](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

დაფა ასევე მალავს პარტნიორის ბარათებს მთავარ გვერდზე (Kimi, უფრო იაფი დასკვნა და OmniCopilot) და Kimi კოდირების წინასწარ დაყენებულ კომბინაციურ გვერდზე.

მაღაზიის გამოცემაში, Claude Code, GitHub Copilot CLI და Codex CLI ვერსიების ავტომატური ძიება მოითხოვს აქტიურ კავშირს შესაბამისი პროვაიდერისთვის. OpenRouter პროვაიდერის სტატისტიკა განახლდება მოთხოვნისამებრ, ხოლო გაშვების მოდელის კატალოგის გახურება გამოტოვებს ცოცხალი AI Horde განახლებას. დაფის და დოკუმენტაციის ენის სელექტორები იყენებენ შეფუთულ დროშებს, ხოლო npm გლობალური პრეფიქსის ამოცნობა გამორთავს npm-ის განახლების შეტყობინებებს.

#### .msix-ის აგება

მას შემდეგ, რაც სამუშაო ნაკადი იქნება საცავის ნაგულისხმევ ფილიალში, გახსენით** მოქმედებები → შექმენით Microsoft მაღაზია MSIX → გაუშვით სამუშაო პროცესი** . დააკოპირეთ მნიშვნელობები თქვენი აპიდან** პროდუქტის მართვა → პროდუქტის იდენტურობა** გვერდი პარტნიორ ცენტრში.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

გაშვების წარმატებით დასრულების შემდეგ, გადმოწერეთ `omniroute-store-msix` დან** არტეფაქტები** . ის შეიცავს ხელმოუწერელ x64 `.msix` და ინახება სამი დღის განმავლობაში.

## კვამლის ტესტირების შეფუთული აგება

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- ავტომატურად აღმოაჩენს შეფუთულ ბინარს `electron/dist-electron/` ში მიმდინარე პლატფორმისთვის.
- გაშვება იზოლირებული `HOME`/`APPDATA`/`XDG_*` დირექტორიებით, რათა არ შეეხოს დეველოპერის მონაცემებს.
- გამოკითხვა `http://127.0.0.1:20128/login` HTTP 200-ზე 45 წამში.
- საათები stderr/stdout ფატალური ნიმუშებისთვის (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` და ა.შ.).
- მზადყოფნის შემდეგ ელოდება სტაბილურ გაშვებას 2 წმ, შემდეგ გამოსცემს SIGTERM და ელოდება პორტის გათავისუფლებას.
- CI ში ავტომატურად გადის `--no-sandbox --disable-gpu` (და `--disable-dev-shm-usage` Linux ზე).

Env აჭარბებს: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## კოდის ხელმოწერა

`electron/package.json` აკეთებს** არა** მავთულის ხელმოწერის რწმუნებათა სიგელები პირდაპირ. გადაიტანეთ ისინი env vars-ით `electron-builder` ზე:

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

AppImage ხელმოწერა არის სურვილისამებრ — მითითებული `LINUX_GPG_KEY` ხელმოწერის შემთხვევაში.

## დისტრიბუცია

არტეფაქტები ჩამოდის `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

რელიზები ქვეყნდება GitHub Releases-ში (`cheaper-inference/OmniRoute`), სადაც `electron-updater` ამოწმებს ახალ ვერსიებს.

## პრობლემების მოგვარება

| სიმპტომი                                                            | გაასწორე                                                                                                                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Cannot find module 'better-sqlite3'` შემდეგ Electron ძირითადი bump | better-sqlite3 v13 აგზავნის Node-API-ს წინასწარ აშენებს — ხელახლა აწარმოებს `npm install` root-ში და `prepare:bundle` (ის ამოწმებს წინასწარ აშენებას მიმდინარე პლატფორმისთვის) |
| `ERR_DLOPEN_FAILED` მშობლიური მოდულისთვის                           | ხელახლა გაუშვით `prepare:bundle` — ის სწრაფად ვერ ხერხდება, როდესაც Node-API prebuild მიმდინარე პლატფორმისთვის აკლია                                                           |
| ფანჯარა ცარიელი ჩანს Linux ზე                                       | დაადასტურეთ Next.js სერვერი, რომელიც რეალურად არის დაკავშირებული PORT (შეამოწმეთ `[Server]` ჟურნალები)                                                                         |
| macOS სანოტარო დამოწმების სადგომები                                 | დარწმუნდით, რომ `APPLE_*` vars ექსპორტირებულია და არა მხოლოდ `.env` ში                                                                                                         |
| Windows SmartScreen გაფრთხილება                                     | შედით EV cert-ით, ან მომხმარებლებმა დააწკაპუნეთ მაუსის მარჯვენა ღილაკით → „მაინც გაუშვით“                                                                                      |
| კვამლის ტესტი ვერ ხერხდება გამოყენების პორტით                       | შეაჩერე ნებისმიერი ადგილობრივი დეველ სერვერი 20128-ზე `electron:smoke:packaged` გაშვებამდე                                                                                     |

## აგრეთვე

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- წყარო: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- დამხმარეები: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
