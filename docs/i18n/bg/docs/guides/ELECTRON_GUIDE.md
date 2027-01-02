# Electron Desktop Guide (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Източник на истината:** `electron/` работно пространство

OmniRoute доставя междуплатформено настолно приложение (Windows / macOS / Linux), изградено на**Electron 45** +** електрон-строител 26.18** . Приложението за настолни компютри създава Next.js самостоятелния сървър като дъщерен процес, насочва `BrowserWindow` към него и добавя системен трей, програма за автоматично актуализиране, IPC мост и секретно зареждане с нулева конфигурация.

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

## Версии

Потвърдено от `electron/package.json`:

| Пакет                  | Версия                                                                         |
| ---------------------- | ------------------------------------------------------------------------------ |
| `electron`             | `^45.8.2`                                                                      |
| `electron-builder`     | `^26.18.0`                                                                     |
| `electron-updater`     | `^6.8.11`                                                                      |
| `better-sqlite3`       | root `^13.0.3` (Node-API изгражда предварително — без преизграждане Electron ) |
| Версия на приложението | `3.8.56`                                                                       |
| ID на приложението     | `online.omniroute.desktop`                                                     |
| Име на продукта        | `OmniRoute`                                                                    |

## Скриптове (корен `package.json`)

| Скрипт                            | Цел                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Стартира `npm run dev` + чака `localhost:20128` + стартира Electron                     |
| `npm run electron:build`          | Създава Next.js след което изпълнява `electron-builder` за текущия OS                   |
| `npm run electron:build:win`      | Изгражда Windows NSIS инсталатор + portable (x64)                                       |
| `npm run electron:build:mac`      | Изгражда macOS DMG (Intel + Apple Silicon)                                              |
| `npm run electron:build:linux`    | Изгражда Linux AppImage + DEB (x64 + arm64)                                             |
| `npm run electron:smoke:packaged` | Стартира пакетиран двоичен файл и изследва `/login` за HTTP 200, след което се изключва |

Работното пространство `electron/` също излага:

- `npm run prepare:bundle` — изпълнява `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — macOS компилации с една арка
- `npm run pack` — компилация само за директория за локално тестване (без инсталатор)

## Опционални пакети за изпълнение

Десктоп компилациите могат да публикуват незадължителни архиви по време на изпълнение заедно със своите инсталатори. Полезният товар на инсталирания сървър съдържа `optional-packs.index.json` (под `resources/app` на Windows и Linux). За записа `browser-runtime` прочетете `packs[].tarball` и изтеглете** това точно име на файл от същата версия** . Имената на архивите включват SHA-256 дайджест; различните компилации могат да изискват различни архиви. Запазете името на изтегления файл непроменено.

Копирайте индекса на инсталираното приложение и избрания архив в една директория, след което използвайте CLI от същата версия:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` показва състоянието на инсталация и проверка, а не името на архивния файл. Пакетният индекс избира архива. Инсталацията проверява своята архивна контролна сума преди извличане и своите контролни суми на пакети, преди да замени инсталиран пакет. Той чете локални файлове; не изтегля липсващи архиви. Рестартирайте приложението след инсталиране. Ако изданието няма съответстващ актив, незадължителният пакет не е наличен чрез активите на това издание.

## Оформление на директория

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

И `main.js`, и `preload.js` са**CommonJS `.js` файлове** , не TypeScript. Въвеждането от страната на рендера се намира в `electron/types.d.ts`.

## IPC мост (`preload.js`)

Предварителното зареждане излага API в белия списък на `window.electronAPI` използвайки `contextBridge` с `contextIsolation: true` и `nodeIntegration: false`.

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

Изложени методи:

| Извикване на Renderer                                             | Тип                         |
| ----------------------------------------------------------------- | --------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | извиквам                    |
| `openExternal(url)`                                               | извиквам                    |
| `getDataDir()`                                                    | извиквам                    |
| `restartServer()`                                                 | извиквам                    |
| `getAppVersion()`                                                 | извиквам                    |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | извиквам                    |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | изпрати                     |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | получавам (изхвърлящ връща) |

Помощниците за получаване връщат a** функция диспозер** вместо да разчита на `removeAllListeners` — това предотвратява натрупването на слушатели, когато React компонентите се монтират отново.

## Жизнен цикъл на сървъра

`main.js` ражда самостоятелния пакет Next.js директно със средата за изпълнение Electron Node, за да избегне несъответствието ABI основния модул със системния възел:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Акценти:

- `waitForServer()` анкетира URL до 30 секунди, преди да покаже прозореца (без празен екран при студен старт).
- `stdio: "pipe"` улавя stdout/stderr; готови фрази (`Ready` / `listening`) излъчват `server-status: running` над IPC.
- `before-quit` чака до 5 секунди за грациозен SIGTERM (контролна точка WAL ), след което изпраща SIGKILL.
- Превключвателят на портове в трея (`20128`, `3000`, `8080`) спира и рестартира сървъра, след което презарежда BrowserWindow.

### Следващ безплатен порт (включване)

По подразбиране вграденият сървър пита за порт `20128` и спира там. С `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (флаг за функция, изискващ рестартиране, изключен по подразбиране), зает `20128` кара приложението да опита `20129` към `20133`, един по един, и да използва първия, който може да свърже.

- **Където се чете знамето.** Основният процес Electron е CommonJS и стартира сървъра преди да съществува база данни или табло за управление, така че той чете флага от своята среда: средата на процеса, `<DATA_DIR>/.env` или `<DATA_DIR>/server.env`. Замяната на флага на таблото за управление не се чете от главния процес; задайте променливата на средата и рестартирайте приложението. Пакетираното приложение няма зависимост от zod, така че стойността на флага и IPC събитията се валидират ръчно в `electron/lib/localServerStartup.js` (строг тип, обхват на портове, ограничен код, съответстващ токен).
- **Само потвърдено свързване се брои.** Обвивката на сървъра (`server-ws.mjs`) докладва `listening` или грешката при слушане на обвивката през частен IPC канал, маркиран с токен за опит, който обвивката преминава през средата (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Черупката се премества към следващия порт само след `EADDRINUSE`, докладван от активното дете и изхода на това дете. Друга програма, отговаряща на `200` на `20128` никога не разрешава нищо: прозорецът URL, tray, `port-changed`, `server-status`, `get-app-info` и `PORT`/`OMNIROUTE_PORT` на сървъра следват порта, който активното дъщерно устройство е потвърдило (и е преминало неговата проверка на здравето).
- **Обхват.** Локален графичен режим само с порт по подразбиране. Явен `PORT` или `OMNIROUTE_PORT`, разделен `API_PORT`/`DASHBOARD_PORT`, отдалечен сървър, режим на разработка и режим без глава запазват стартирането от един порт. Рестартира се и превключвателят на трей портове продължава да използва потвърдения порт и никога повече не търси. Няма произволен резервен порт.
- **Когато всеки порт е зает** (или обвързването е неуспешно поради друга причина, като например `EACCES`) приложението показва поле за грешка и излиза, вместо да отвори прозорец.
- **Наследени пакети.** Пакет, чийто `server-ws.mjs` не отчита свързването си (по-стари компилации или гол `server.js`), не може да потвърди порт, така че търсенето остава изключено и стартирането е наследеното.

## Zero-config Secret Bootstrap

При първото стартиране основният процес автоматично генерира и запазва липсващите тайни:

| Тайна                    | Източник                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                    |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (отказва, ако вече съществуват криптирани кредити) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                    |

Упорства до `<DATA_DIR>/server.env`. `DATA_DIR` разрешава на:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` или `~/.omniroute`
- macOS: `~/.omniroute`

## Търсене на файлове в средата

Преди да създаде сървъра, главният процес (`readEnvFile()` в `electron/lib/envFileRules.js`) избира** един** `.env` файл: първият от тях, който съществува.

1. `$DATA_DIR/.env`, когато `DATA_DIR` е зададен в средата, с която е стартирано приложението.
2. `<resolved DATA_DIR>/.env`, използвайки същите настройки по подразбиране като по-горе: `%APPDATA%\omniroute\.env` на Windows, `$XDG_CONFIG_HOME/omniroute/.env` или `~/.omniroute/.env` на Linux и macOS.
3. `.env` в работната директория на процеса, папката, от която е отворено приложението.

Първите две могат да задават всяка променлива. Третият следва същото правило като командния ред: може да задава само `REQUIRE_API_KEY` (за да го включи), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` и `FORCE_COLOR`. Когато има други редове, съобщение ги наименува и показва файла, в който да ги преместите. В режим без глава имената отиват само в дневника. Ако един от редовете е `DATA_DIR`, напишете пълния път на тази папка в новия файл.

Основният процес чете само файла, който е избрал; по-късните кандидати не се обединяват. След това сървърната среда се изгражда с този приоритет (най-високият първи):

1. Процесната среда Electron (променливи, наследени от това, което стартира приложението).
2. Избраният `.env` файл.
3. `<DATA_DIR>/server.env` (тайните на bootstrap по-горе).

Празна стойност никога не замества такава от по-ниско ниво, така че `JWT_SECRET=` в копие на `.env.example` оставя запазената тайна в употреба.

Средата на процеса се улавя при стартиране на приложението, така че системна или потребителска променлива на средата, зададена, докато приложението работи (включително докато стои в трея, след като прозорецът му е затворен), не достига до сървъра, докато приложението не бъде напълно затворено и стартирано отново. За копчета за изпълнение, като например `CONTEXT_LENGTH_<PROVIDER>` (вижте [Променливи на средата: Дължина на контекста за всеки доставчик](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), предпочитайте `.env` файла, след което излезте напълно (тава,** Откажете се** ) и рестартирайте.

## Прозорец и табла

- `BrowserWindow`: 1400 × 900 (мин. 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, светофар при `{ x: 16, y: 16 }`.
- Windows/Linux: естествена заглавна лента.
- Бутонът за затваряне минимизира в трея; менюто на тавата има** Отворете OmniRoute** ,** Отворете таблото за управление** (външен браузър),** Сървърен порт** подменю,** Проверете за актуализации** ,** Откажете се** .

### Работи без прозорец

Стартирайте приложението с `--headless`, за да стартира сървъра му без прозорец и без икона в областта. Не ви отваря браузър: отворете таблото за управление на `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` също така изключва таблото (вижте [Headless Mode](./HEADLESS.md) ).

- **Напишете точно `true`.** Сървърът и CLI също приемат `1`, `yes` и `on`. В приложението тези стойности отварят прозореца на `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Задайте го в средата, от която се стартира приложението.** `.env` файл достига до сървъра, но не и до прозореца, така че се появява същата грешка, дори и при `true`.
- **За да проверите дали работи,** отворете `http://127.0.0.1:20128/api/monitoring/health`. Стартирането на приложението отново не показва нищо.
- **за да го спреш,** използвайте терминала, който стартира приложението. Без поднос няма** Откажете се** меню и приложението отпечатва `Press Ctrl+C to terminate the process.` там, когато сървърът му е готов.

## Политика за сигурност на съдържанието

Задайте чрез `session.defaultSession.webRequest.onHeadersReceived`. Забележителни директиви:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Режимът Dev добавя `'unsafe-eval'` само към `script-src`

## Автоматична актуализация

Използва `electron-updater` с доставчика GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Събития, препратени към рендъра чрез `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (с `percent`), `downloaded`, `error`
- `installUpdate()` убива сървъра, след което извиква `autoUpdater.quitAndInstall()`
- Пропуснато в режим за разработка (`!app.isPackaged`)

## Изграждане на тръбопровод

1. `npm run build` → Next.js самостоятелен в `.next/standalone`.
2. `prepare-electron-standalone.mjs` → преминава отново в `.next/electron-standalone` и пренаписва абсолютните пътища вътре в `server.js` + `required-server-files.json` така че пакетът може да се премести.
3. `electron-builder` пакети `main.js`, `preload.js`, `node_modules` и `extraResources: { ../.next/electron-standalone → app }`.

### Инсталирайте с деактивирани скриптове за жизнения цикъл

Стартирайте `npm ci --ignore-scripts` в `electron/`. Файлът за заключване на работния плот няма одобрени куки за инсталиране. Работният процес на пускане използва една и съща руут инсталация без скриптове за споделения самостоятелен и резервния вариант за изпълнение, след което хидратира опциите на платформата преди опаковането.

`prepare:bundle` изисква поетапния пакет `better-sqlite3` и предварителна компилация на Node-API за хоста. За кръстосано опаковане, задайте `ELECTRON_TARGET_PLATFORM` и `ELECTRON_TARGET_ARCHS` за да съответстват на целите на инсталатора. Изданието Linux използва `linux` и `x64,arm64` за проверка на двете предварителни компилации на glibc.

### Изграждане на цели

| OS      | Цели                                         |
| ------- | -------------------------------------------- |
| Windows | NSIS инсталатор + portable (x64)             |
| macOS   | DMG (Intel + arm64, плъзгане към приложения) |
| Linux   | AppImage + DEB (x64 + arm64)                 |

NSIS настройки: `oneClick: false`, позволява на потребителя да избере директорията за инсталиране, създава преки пътища на работния плот и менюто "Старт".

### Microsoft Store издание

Изградете x64 MSIX върху Windows. След като резервирате приложението в Партньорския център, копирайте идентификационното име на пакета, отличителното име на издателя и показваното име на издателя от подробностите за самоличността на приложението. С инсталирани зависимости на root и Electron, изпълнете тези команди от root на репо в PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Компилацията на Store етапи на самостоятелния пакет и записва `.msix` в `.build/electron-store/`. Магазинът подписва изпратения пакет, когато не е предоставен сертификат за подписване. Регенерирайте изображенията на плочки след промяна на иконата на приложението с `node scripts/build/generate-appx-tiles.mjs`.

Пакетите за магазини активират това издание автоматично. За да упражните ограниченията на Store в обикновена компилация на работния плот, задайте `OMNIROUTE_STORE_EDITION=1` или `true` в средата на основния процес Electron преди стартиране. Основният процес задава изданието за своя вграден сървър. Използвайте `.env` или `server.env` за този флаг само когато сървърът работи сам.

Изданието Store деактивира автоматичното стартиране на работния плот, MITM и контролите за прихващане на трафик, управлявания тунел с облачен пламък (двоично изтегляне и стартиране) и инсталатора Tailscale. ngrok и Tailscale клиент, който вече е инсталиран, остават налични. Той блокира всички заявки към манипулатори на вградени услуги под `/api/services`, пропуска автоматично стартиране на вградени услуги и маркира съхранените им модели като недостъпни. Той също така блокира мутации под `/api/local` (локални програми за стартиране на услуги), `/api/vnc-session` и `/api/system/version`.

Изданието Store блокира инсталирането на пазара на плъгини чрез `POST /api/plugins/marketplace/install` и блокира търсенето на актуализация на CLIProxyAPI в `/api/version-manager/check-update` за всеки HTTP метод, управляван от правилата за управление, включително `GET`. Инсталираните приставки и приставките от локалните папки остават налични. Локалните показания за състояние за cloudflared и AgentBridge остават налични. Вградените умения `eval_code` и `execute_command` отхвърлят заявки преди стартиране на контейнер в пясъчник.

Когато дадена контрола е деактивирана, таблото за управление показва „Недостъпно в изданието на Microsoft Store“. вместо да оставите действието да се провали. Известието се появява на Antigravity MITM картата, Cloudflare тунела и действията за инсталиране на Tailscale, Agent Bridge, Traffic Inspector и страниците с вградени услуги и пясъчника на уменията.

Магазинът Microsoft доставя актуализации на приложения. Таблото за управление пропуска търсенето на издания и скрива своя банер за актуализиране и връзка за изтегляне. [Microsoft Store политики](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Таблото също скрива картите на партньорите на началната страница (Kimi, Cheaper Inference и OmniCopilot) и предварително зададеното Kimi кодиране на страницата с комбинации.

В изданието Store автоматичните търсения на версия за Claude Code, GitHub Copilot CLI и Codex CLI изискват активна връзка за съответния доставчик. Статистиката на доставчика на OpenRouter се опреснява при поискване и загряването на каталога на модела при стартиране пропуска опресняването на живо AI Horde. Селекторите на таблото за управление и езика на документацията използват пакетирани флагове, а откриването на глобален префикс на npm деактивира уведомителя за актуализация на npm.

#### Изграждане на .msix

След като работният процес е в клона по подразбиране на хранилището, отворете** Действия → Build Microsoft Store MSIX → Изпълнение на работен процес** . Копирайте стойностите от вашето приложение** Продуктово управление → Идентичност на продукта** страница в Партньорския център.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

След като изпълнението успее, изтеглете `omniroute-store-msix` от** Артефакти** . Той съдържа неподписания x64 `.msix` и се съхранява три дни.

## Опакована конструкция за тестване на дим

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Автоматично открива пакетирания двоичен файл в `electron/dist-electron/` за текущата платформа.
- Стартира с изолирани `HOME`/`APPDATA`/`XDG_*` директории, така че да не докосва данните на разработчиците.
- Анкети `http://127.0.0.1:20128/login` за HTTP 200 в рамките на 45 s.
- Следи stderr/stdout за фатални модели (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` и др.).
- Изчаква 2 s стабилно време на изпълнение след готовност, след което издава SIGTERM и изчаква портът да се освободи.
- В CI автоматично преминава `--no-sandbox --disable-gpu` (и `--disable-dev-shm-usage` на Linux).

Env отменя: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Подписване на код

`electron/package.json` прави** не** директно подписване на идентификационни данни. Предайте ги чрез env vars към `electron-builder`:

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

AppImage подписването не е задължително — set `LINUX_GPG_KEY` ако се подписва.

## Разпределение

Артефактите се приземяват в `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Изданията се публикуват в GitHub Releases (`cheaper-inference/OmniRoute`), където също `electron-updater` проверява за нови версии.

## Отстраняване на неизправности

| Симптом                                                        | Поправете                                                                                                                                                                                             |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` след Electron голям удар | better-sqlite3 v13 изпраща предварителни компилации на Node-API — повторно стартиране на `npm install` в основата и `prepare:bundle` (той проверява предварителната компилация за текущата платформа) |
| `ERR_DLOPEN_FAILED` за собствен модул                          | Стартирайте отново `prepare:bundle` — той се проваля бързо, когато липсва предварителното компилиране на Node-API за текущата платформа                                                               |
| Прозорецът изглежда празен на Linux                            | Потвърдете, че Next.js сървърът действително е свързан към PORT (проверете `[Server]` регистрационните файлове)                                                                                       |
| macOS нотариална заверка                                       | Уверете се, `APPLE_*` vars се експортират, а не само в `.env`                                                                                                                                         |
| Windows SmartScreen предупреждение                             | Подпишете с EV сертификат или потребителите щракнете с десния бутон върху → „Изпълни въпреки това“                                                                                                    |
| Тестът за дим е неуспешен с порт в употреба                    | Спрете всеки локален сървър за разработка на 20128, преди да стартирате `electron:smoke:packaged`                                                                                                     |

## Вижте също

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Източник: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Помощници: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
