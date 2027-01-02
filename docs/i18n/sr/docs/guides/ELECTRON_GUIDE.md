# Electron Desktop Guide (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Извор истине:** `electron/` радни простор

OmniRoute испоручује десктоп апликацију за више платформи (Windows / macOS / Linux) изграђену на**Electron 45** +** градитељ електрона 26.18** . Апликација за десктоп рачунаре покреће Next.js самостални сервер као подређени процес, усмерава `BrowserWindow` на њега и додаје системску палету, аутоматско ажурирање, IPC бридге и тајни стартер са нултом конфигурацијом.

## Архитектура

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

## Верзије

Потврђено од `electron/package.json`:

| Пакет              | Версион                                                           |
| ------------------ | ----------------------------------------------------------------- |
| `electron`         | `^45.8.2`                                                         |
| `electron-builder` | `^26.18.0`                                                        |
| `electron-updater` | `^6.8.11`                                                         |
| `better-sqlite3`   | роот `^13.0.3` (Ноде-АПИ унапред гради — без обнављања Electron ) |
| Верзија апликације | `3.8.56`                                                          |
| ИД апликације      | `online.omniroute.desktop`                                        |
| Назив производа    | `OmniRoute`                                                       |

## Скрипте (роот `package.json`)

| Скрипта                           | Сврха                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Покреће `npm run dev` + чека `localhost:20128` + покреће Electron                   |
| `npm run electron:build`          | Гради Next.js а затим покреће `electron-builder` за тренутни OS                     |
| `npm run electron:build:win`      | Израђује Windows NSIS инсталатер + портабле (к64)                                   |
| `npm run electron:build:mac`      | Израђује macOS DMG (Интел + Аппле Силицон)                                          |
| `npm run electron:build:linux`    | Прави Linux AppImage + DEB (к64 + арм64)                                            |
| `npm run electron:smoke:packaged` | Покреће упаковану бинарну датотеку и испитује `/login` за HTTP 200, а затим се гаси |

`electron/` радни простор такође излаже:

- `npm run prepare:bundle` — покреће `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — једнолучне macOS граде
- `npm run pack` — верзија само за директоријум за локално тестирање (без инсталатера)

## Опциони пакети за време извршавања

Десктоп верзије могу да објаве опционе архиве времена извршавања заједно са својим инсталатерима. Инсталирани сервер садржи `optional-packs.index.json` (под `resources/app` на Windows и Linux). За унос `browser-runtime`, прочитајте `packs[].tarball` и преузмите** то тачно име датотеке из истог издања** . Имена архива укључују SHA-256 сажетак; различите грађе могу захтевати различите архиве. Задржите назив преузете датотеке непромењен.

Копирајте индекс инсталиране апликације и изабрану архиву у један директоријум, а затим користите CLI из истог издања:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` приказује стање инсталације и верификације, а не име архивске датотеке. Индекс у пакету бира архиву. Инсталација верификује контролну суму архиве пре екстракције и контролну суму свог пакета пре замене инсталираног пакета. Чита локалне датотеке; не преузима архиве које недостају. Поново покрените апликацију након инсталације. Ако издање нема одговарајуће средство, опциони пакет није доступан преко средстава тог издања.

## Изглед директоријума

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

И `main.js` и `preload.js` су**CommonJS `.js` датотеке** , не TypeScript. Откуцаји на страни рендерера живе у `electron/types.d.ts`.

## IPC мост (`preload.js`)

Предучитавање излаже API са беле листе на `window.electronAPI` користећи `contextBridge` са `contextIsolation: true` и `nodeIntegration: false`.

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

Изложене методе:

| Рендерер цалл                                                     | Тип                      |
| ----------------------------------------------------------------- | ------------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | призивати                |
| `openExternal(url)`                                               | призивати                |
| `getDataDir()`                                                    | призивати                |
| `restartServer()`                                                 | призивати                |
| `getAppVersion()`                                                 | призивати                |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | призивати                |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | послати                  |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | примити (враћа диспосер) |

Примаоци враћају а** функција диспозера** уместо ослањања на `removeAllListeners` — ово спречава акумулацију слушалаца када се React компоненте поново монтирају.

## Животни циклус сервера

`main.js` покреће Next.js самостални пакет директно са Electron ноде рунтиме-ом да би се избегло неслагање ABI изворног модула са системским чвором:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Најважније:

- `waitForServer()` анкетира URL до 30 с пре него што прикаже прозор (нема празног екрана при хладном старту).
- `stdio: "pipe"` хвата stdout/stderr; спремне фразе (`Ready` / `listening`) емитују `server-status: running` преко IPC.
- `before-quit` чека до 5 с на грациозан SIGTERM (WAL контролна тачка), а затим шаље SIGKILL.
- Пребацивач портова у траи (`20128`, `3000`, `8080`) зауставља и поново покреће сервер, а затим поново учитава BrowserWindow.

### Следећи бесплатни порт (укључите се)

Подразумевано, уграђени сервер тражи порт `20128` и ту се зауставља. Са `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (ознака функције која захтева поновно покретање, подразумевано искључена), заузети `20128` чини да апликација покуша `20129` на `20133`, једну по једну, и користи прву коју може да повеже.

- **Где се чита застава.** Главни процес Electron је CommonJS и покреће сервер пре него што постоји било која база података или контролна табла, тако да чита заставу из свог окружења: окружење процеса, `<DATA_DIR>/.env` или `<DATA_DIR>/server.env`. Главни процес не чита замену заставе на контролној табли; подесите променљиву окружења и поново покрените апликацију. Упакована апликација нема зод зависност, тако да се вредност заставице и IPC догађаји проверавају ручно у `electron/lib/localServerStartup.js` (строги тип, опсег портова, ограничени код, одговарајући токен).
- **Рачуна се само потврђено везивање.** Омотач сервера (`server-ws.mjs`) пријављује `listening` или грешку слушања љусци преко приватног IPC канала, означеног токеном по покушају да љуска пролази кроз окружење (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Схелл се помера на следећи порт тек након `EADDRINUSE` који је пријавио активно дете и излаз тог детета. Други програм који одговара на `200` на `20128` никада ништа не овлашћује: прозор URL, траи, `port-changed`, `server-status`, `get-app-info` и `PORT`/`OMNIROUTE_PORT` сервера прате порт који је активно дете потврдило (и прошло проверу здравља).
- **Обим.** Локални графички режим само са подразумеваним портом. Експлицитни `PORT` или `OMNIROUTE_PORT`, подељени `API_PORT`/`DASHBOARD_PORT`, удаљени сервер, дев мод и хеадлесс режим задржавају покретање са једним портом. Рестартује се и мењач портова на траци наставља да користи потврђени порт и никада више не тражи. Не постоји резервни порт за случајни порт.
- **Када је свака лука заузета** (или повезивање не успе из неког другог разлога као што је `EACCES`) апликација приказује оквир са грешком и затвара се уместо отварања прозора.
- **Наслеђени пакети.** Пакет чији `server-ws.mjs` не извештава о свом повезивању (старије верзије или голи `server.js`) не може да потврди порт, тако да претрага остаје искључена и покретање је застарело.

## Тајни Боотстрап са нултом конфигурацијом

Приликом првог покретања, главни процес аутоматски генерише и задржава тајне које недостају:

| Тајна                    | Извор                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                            |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (одбија ако шифровани кредити већ постоје) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                            |

Упорно `<DATA_DIR>/server.env`. `DATA_DIR` решава на:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` или `~/.omniroute`
- macOS: `~/.omniroute`

## Тражење датотеке окружења

Пре покретања сервера, главни процес (`readEnvFile()` у `electron/lib/envFileRules.js`) бира** један** `.env` датотека: прва од ових која постоји.

1. `$DATA_DIR/.env`, када је `DATA_DIR` подешен у окружењу са којим је апликација покренута.
2. `<resolved DATA_DIR>/.env`, користећи исте подразумеване вредности као горе: `%APPDATA%\omniroute\.env` на Windows, `$XDG_CONFIG_HOME/omniroute/.env` или `~/.omniroute/.env` на Linux и macOS.
3. `.env` у радном директоријуму процеса, фасцикли из које је апликација отворена.

Прва два могу поставити сваку променљиву. Трећи прати исто правило као и командна линија: може да подеси само `REQUIRE_API_KEY` (да га укључи), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` и `FORCE_COLOR`. Када има друге линије, порука им даје имена и приказује датотеку у коју их треба преместити. У режиму без главе имена иду само у дневник. Ако је један од редова `DATA_DIR`, напишите пуну путању те фасцикле у нову датотеку.

Главни процес чита само датотеку коју је изабрао; каснији кандидати се не спајају. Серверско окружење се тада гради са овим приоритетом (прво највише):

1. Electron процесно окружење (варијабле наслеђене од онога што је покренуло апликацију).
2. Изабрана `.env` датотека.
3. `<DATA_DIR>/server.env` (горе тајне за покретање).

Празна вредност никада не замењује вредност са нижег нивоа, тако да `JWT_SECRET=` у копији `.env.example` оставља сачувану тајну у употреби.

Процесно окружење се снима када се апликација покрене, тако да променљива системског или корисничког окружења постављена док је апликација покренута (укључујући и док се налази у траци након што је прозор затворен) не стиже до сервера док се апликација потпуно не затвори и поново покрене. За дугмад за време извршавања као што је `CONTEXT_LENGTH_<PROVIDER>` (погледајте [Променљиве окружења: дужина контекста по добављачима](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), дајте предност `.env` фајлу, а затим га потпуно затворите (треј,** Одустани** ) и поново покрените.

## Прозор и лежиште

- `BrowserWindow`: 1400 × 900 (мин 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, семафор на `{ x: 16, y: 16 }`.
- Windows/Linux: изворна насловна трака.
- Дугме за затварање минимизира у лежиште; мени на траци има** Отвори OmniRoute** ,** Отворите контролну таблу** (спољни претраживач),** Порт сервера** подмени,** Проверите ажурирања** ,** Одустани** .

### Трчање без прозора

Покрените апликацију помоћу `--headless` да бисте покренули њен сервер без прозора и иконе у траци. Не отвара претраживач уместо вас: отворите контролну таблу на `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` такође искључује контролну таблу (погледајте [Режим без главе](./HEADLESS.md) ).

- **Напиши тачно `true`.** Сервер и CLI такође прихватају `1`, `yes` и `on`. У апликацији, те вредности отварају прозор на `{"error":"dashboard disabled (headless)"}`, а `404`.
- **Поставите га у окружење из којег се апликација покреће.** `.env` датотека стиже до сервера, али не и до прозора, тако да се појављује иста грешка, чак и са `true`.
- **Да бисте проверили да ли ради,** опен `http://127.0.0.1:20128/api/monitoring/health`. Поново покретање апликације не показује ништа.
- **да то зауставим,** користите терминал који је покренуо апликацију. Без послужавника нема** Одустани** мени, а апликација тамо штампа `Press Ctrl+C to terminate the process.` када је њен сервер спреман.

## Политика безбедности садржаја

Поставите преко `session.defaultSession.webRequest.onHeadersReceived`. Значајне директиве:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Дев режим додаје `'unsafe-eval'` само у `script-src`

## Аутоматско ажурирање

Користи `electron-updater` са GitHub провајдером (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Догађаји се прослеђују рендереру преко `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (са `percent`), `downloaded`, `error`
- `installUpdate()` убија сервер, а затим позива `autoUpdater.quitAndInstall()`
- Прескочено у дев моду (`!app.isPackaged`)

## Буилд Пипелине

1. `npm run build` → Next.js самостално у `.next/standalone`.
2. `prepare-electron-standalone.mjs` → се поново поставља у `.next/electron-standalone` и поново пише апсолутне путање унутар `server.js` + `required-server-files.json` тако да је пакет преместив.
3. `electron-builder` пакети `main.js`, `preload.js`, `node_modules` и `extraResources: { ../.next/electron-standalone → app }`.

### Инсталирајте са онемогућеним скриптама животног циклуса

Покрените `npm ci --ignore-scripts` у `electron/`. Датотека закључавања радне површине нема одобрене инсталационе куке. Радни ток издања користи исту роот инсталацију без скрипти за дељене самосталне и резервне опције по покретачу, а затим хидрира опционе платформе пре паковања.

`prepare:bundle` захтева инсценирани `better-sqlite3` пакет и Ноде-АПИ пребуилд за хост. За унакрсно паковање, подесите `ELECTRON_TARGET_PLATFORM` и `ELECTRON_TARGET_ARCHS` да одговарају циљевима инсталатера. Linux издање користи `linux` и `x64,arm64` за проверу обе глибц пребуилд-ове.

### Изградите мете

| OS      | Циљеви                                      |
| ------- | ------------------------------------------- |
| Windows | NSIS инсталатер + портабле (к64)            |
| macOS   | DMG (Интел + арм64, превуците у апликације) |
| Linux   | AppImage + DEB (к64 + арм64)                |

NSIS подешавања: `oneClick: false`, омогућава кориснику да изабере директоријум за инсталацију, креира пречице за радну површину и мени Старт.

### Microsoft Сторе издање

Направите к64 MSIX на Windows. Након што резервишете апликацију у Партнерском центру, копирајте назив идентитета пакета, препознатљиво име издавача и име за приказ издавача из података о идентитету апликације. Са инсталираним роот и Electron зависностима, покрените ове команде из репо корена у PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Градња Сторе поставља самостални пакет и уписује `.msix` у `.build/electron-store/`. Продавница потписује послати пакет када није достављен ниједан сертификат за потписивање. Регенеришите слике плочица након промене иконе апликације помоћу `node scripts/build/generate-appx-tiles.mjs`.

Пакети продавнице аутоматски омогућавају ово издање. Да бисте применили ограничења продавнице у обичној верзији десктопа, поставите `OMNIROUTE_STORE_EDITION=1` или `true` у Electron главно процесно окружење пре покретања. Главни процес поставља издање за свој уграђени сервер. Користите `.env` или `server.env` за ову заставицу само када се сервер покреће самостално.

Издање Сторе онемогућава аутоматско покретање радне површине, контроле MITM и пресретања саобраћаја, управљани тунел у облаку (бинарно преузимање и покретање) и Tailscale инсталатер. ngrok и Tailscale клијент који је већ инсталиран остају доступни. Блокира све захтеве за руковаоце уграђеним услугама под `/api/services`, прескаче аутоматско покретање уграђене услуге и означава њихове ускладиштене моделе као недоступне. Такође блокира мутације под `/api/local` (покретачи локалних услуга), `/api/vnc-session` и `/api/system/version`.

Издање Сторе блокира инсталацију тржишта додатака преко `POST /api/plugins/marketplace/install` и блокира тражење CLIProxyAPI ажурирања на `/api/version-manager/check-update` за сваки HTTP метод којим управља политика управљања, укључујући `GET`. Инсталирани додаци и додаци из локалних фасцикли остају доступни. Очитавања локалног статуса за цлоудфларед и AgentBridge остају доступна. Уграђене вештине `eval_code` и `execute_command` одбијају захтеве пре покретања сандбок контејнера.

Када је контрола онемогућена, контролна табла приказује „Недоступно у издању Microsoft Сторе-а“. уместо да дозволи да акција пропадне. Обавештење се појављује на Antigravity MITM картици, Cloudflare тунелу и радњама инсталације Tailscale, страницама Агент Бридге, Траффиц Инспецтор и уграђених услуга, и заштићеном окружењу вештина.

Microsoft Сторе испоручује ажурирања апликација. Контролна табла прескаче тражење издања и сакрива свој банер за ажурирање и везу за преузимање. [Microsoft Политике продавнице](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Контролна табла такође сакрива партнерске картице на почетној страници (Kimi, Цхеапер Инференце и OmniCopilot) и унапред подешено Kimi кодирање на страници Цомбос.

У издању Сторе, аутоматско тражење верзија за Claude Цоде, GitHub Copilot CLI и Codex CLI захтевају активну везу за одговарајућег провајдера. Статистика OpenRouter провајдера се освежава на захтев, а загревање каталога модела покретања прескаче уживо AI Хорде освежавање. Селектори језика за контролну таблу и документацију користе упаковане заставице, а откривање глобалног префикса нпм онемогућава нпм-ов обавештавач ажурирања.

#### Изградња .мсик

Када је ток посла на подразумеваној грани спремишта, отворите** Акције → Буилд Microsoft Сторе MSIX → Покрени радни ток** . Копирајте вредности из апликације** Управљање производом → Идентитет производа** страницу у Партнерском центру.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Након што покретање успе, преузмите `omniroute-store-msix` са** Артефакти** . Садржи непотписани к64 `.msix` и чува се три дана.

## Упакована верзија за тестирање дима

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Аутоматски открива упаковану бинарну датотеку у `electron/dist-electron/` за тренутну платформу.
- Покреће се са изолованим директоријумима `HOME`/`APPDATA`/`XDG_*` тако да не додирује податке програмера.
- Анкете `http://127.0.0.1:20128/login` за HTTP 200 у року од 45 с.
- Гледа stderr/stdout на фаталне обрасце (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, итд.).
- Чека 2 с стабилног времена рада након спремности, затим издаје SIGTERM и чека да се порт ослободи.
- У CI, аутоматски прослеђује `--no-sandbox --disable-gpu` (и `--disable-dev-shm-usage` на Linux).

Енв замењује: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Потписивање кода

`electron/package.json` доес** не** директно потписивање акредитива. Проследите их преко енв варс у `electron-builder`:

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

AppImage потписивање је опционо — сет `LINUX_GPG_KEY` ако потписује.

## Дистрибуција

Артефакти слете у `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Издања се објављују у GitHub издањима (`cheaper-inference/OmniRoute`), где `electron-updater` такође проверава да ли постоје нове верзије.

## Решавање проблема

| Симптом                                                          | Поправи                                                                                                                                                       |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` после Electron главни удар | better-sqlite3 в13 испоручује ноде-АПИ пре-буилдс — поново покрените `npm install` у корену и `prepare:bundle` (он верификује пребуилд за тренутну платформу) |
| `ERR_DLOPEN_FAILED` за изворни модул                             | Поново покрените `prepare:bundle` — брзо не успева када недостаје Ноде-АПИ унапред изграђен за тренутну платформу                                             |
| Прозор је празан на Linux                                        | Потврдите Next.js сервер стварно везан за PORT (проверите `[Server]` евиденције)                                                                              |
| macOS оверавање тезги                                            | Уверите се да се `APPLE_*` варс извозе, не само у `.env`                                                                                                      |
| Windows SmartScreen упозорење                                    | Потпишите се са EV цертом или корисници кликну десним тастером → „Ипак покрени“                                                                               |
| Тест дима не успева са прикључком у употреби                     | Зауставите било који локални дев сервер на 20128 пре него што покренете `electron:smoke:packaged`                                                             |

## Види такође

- [SETUP_GUIDE.мд](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.мд](../ops/RELEASE_CHECKLIST.md)
- Извор: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Помоћници: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
