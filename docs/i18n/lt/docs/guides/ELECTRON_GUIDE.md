# Electron Desktop Guide (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Tiesos šaltinis:** `electron/` darbo vieta

OmniRoute pristato kelių platformų darbalaukio programą (Windows / macOS / Linux), sukurtą**Electron 45** +** elektronų statytojas 26.18** . Staliniams kompiuteriams skirta programa sukuria atskirą Next.js serverį kaip antrinį procesą, nukreipia į jį `BrowserWindow` ir prideda sistemos dėklą, automatinį naujinimo priemonę, IPC tiltą ir nulinės konfigūracijos slaptą įkrovos juostą.

## Architektūra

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

## Versijos

Patvirtinta iš `electron/package.json`:

| Paketas              | Versija                                                              |
| -------------------- | -------------------------------------------------------------------- |
| `electron`           | `^45.8.2`                                                            |
| `electron-builder`   | `^26.18.0`                                                           |
| `electron-updater`   | `^6.8.11`                                                            |
| `better-sqlite3`     | root `^13.0.3` (mazgas API iš anksto sukuria — be Electron atkūrimo) |
| Programos versija    | `3.8.56`                                                             |
| Programos ID         | `online.omniroute.desktop`                                           |
| Produkto pavadinimas | `OmniRoute`                                                          |

## Scenarijai (root `package.json`)

| Scenarijus                        | Tikslas                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run electron:dev`            | Paleidžia `npm run dev` + laukia `localhost:20128` + paleidžia Electron              |
| `npm run electron:build`          | Sukuria Next.js, tada paleidžia `electron-builder` dabartiniam OS                    |
| `npm run electron:build:win`      | Sukuria Windows NSIS diegimo programą + portable (x64)                               |
| `npm run electron:build:mac`      | Sukuria macOS DMG („Intel + Apple Silicon“)                                          |
| `npm run electron:build:linux`    | Sukuria Linux AppImage + DEB (x64 + arm64)                                           |
| `npm run electron:smoke:packaged` | Paleidžia supakuotą dvejetainį failą ir patikrina `/login` HTTP 200, tada išsijungia |

`electron/` darbo sritis taip pat rodo:

- `npm run prepare:bundle` — veikia `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — vienos arkos macOS versijos
- `npm run pack` — tik katalogo kūrimas vietiniam testavimui (be diegimo programos)

## Pasirenkami vykdymo laiko paketai

Stalinių kompiuterių versijos gali skelbti pasirenkamus vykdymo laiko archyvus kartu su diegimo programomis. Įdiegtoje serverio naudingojoje apkrovoje yra `optional-packs.index.json` (po `resources/app` Windows ir Linux). Norėdami gauti `browser-runtime` įrašą, perskaitykite `packs[].tarball` ir atsisiųskite** tikslus to paties leidimo failo pavadinimas** . Archyvo pavadinimuose yra SHA-256 santrauka; skirtingoms konstrukcijoms gali prireikti skirtingų archyvų. Atsisiųsto failo pavadinimą palikite nepakeistą.

Nukopijuokite įdiegtos programos indeksą ir pasirinktą archyvą į vieną katalogą, tada naudokite CLI iš to paties leidimo:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` rodo diegimo ir patikrinimo būseną, o ne archyvo failo pavadinimą. Sugrupuota rodyklė pasirenka archyvą. Diegimas patikrina savo archyvo kontrolinę sumą prieš ištraukimą ir paketo kontrolines sumas prieš pakeičiant įdiegtą paketą. Jis skaito vietinius failus; ji neatsisiunčia trūkstamų archyvų. Įdiegę programą iš naujo paleiskite programą. Jei leidimas neturi atitinkamo ištekliaus, pasirenkamas paketas nepasiekiamas naudojant to leidimo išteklius.

## Katalogo išdėstymas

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

Ir `main.js`, ir `preload.js` yra**CommonJS `.js` failus** , ne TypeScript. Atvaizduotojo pusės rašymas yra `electron/types.d.ts`.

## IPC tiltas (`preload.js`)

Išankstinis įkėlimas rodo į baltąjį sąrašą įtrauktą API `window.electronAPI` naudojant `contextBridge` su `contextIsolation: true` ir `nodeIntegration: false`.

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

Atskleisti metodai:

| Rendererio skambutis                                              | Tipas                     |
| ----------------------------------------------------------------- | ------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | prisišaukti               |
| `openExternal(url)`                                               | prisišaukti               |
| `getDataDir()`                                                    | prisišaukti               |
| `restartServer()`                                                 | prisišaukti               |
| `getAppVersion()`                                                 | prisišaukti               |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | prisišaukti               |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | siųsti                    |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | gauti (grąžina tvarkyklę) |

Priimantys pagalbininkai grąžina a** šalinimo funkcija** o ne pasikliauti `removeAllListeners` —, tai apsaugo nuo klausytojų kaupimosi, kai React komponentai vėl montuojami.

## Serverio gyvavimo ciklas

`main.js` sukuria atskirą Next.js paketą tiesiogiai su Electron mazgo vykdymo laiku, kad išvengtų vietinio modulio ABI neatitikimo sistemos mazgui:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Svarbiausi dalykai:

- `waitForServer()` apklausia URL iki 30 s prieš parodydama langą (nėra tuščio ekrano šalto paleidimo metu).
- `stdio: "pipe"` fiksuoja stdout/stderr; paruoštos frazės (`Ready` / `listening`) skleidžia `server-status: running` per IPC.
- `before-quit` laukia iki 5 s grakštaus SIGTERM (WAL checkpoint), tada siunčia SIGKILL.
- Dėkle esantis prievadų perjungiklis (`20128`, `3000`, `8080`) sustabdo ir iš naujo paleidžia serverį, tada iš naujo įkelia BrowserWindow.

### Kitas nemokamas prievadas (pasirinkite)

Pagal numatytuosius nustatymus įterptinis serveris prašo prievado `20128` ir ten sustoja. Naudojant `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (reikalaujama iš naujo paleisti funkcijos vėliavėlę, numatytoji išjungta), užimtas `20128` priverčia programą po vieną išbandyti `20129` to `20133` ir naudoti pirmąjį, kurį gali susieti.

- **Kur skaitoma vėliava.** Pagrindinis Electron procesas yra CommonJS ir paleidžia serverį, kol dar neegzistuoja duomenų bazė arba prietaisų skydelis, todėl jis nuskaito vėliavėlę iš savo aplinkos: proceso aplinkos, `<DATA_DIR>/.env` arba `<DATA_DIR>/server.env`. Pagrindinis procesas neskaito prietaisų skydelio vėliavos nepaisymo; nustatykite aplinkos kintamąjį ir paleiskite programą iš naujo. Supakuota programa neturi priklausomybės nuo zod, todėl vėliavėlės reikšmė ir IPC įvykiai patvirtinami ranka `electron/lib/localServerStartup.js` (griežtas tipas, prievado diapazonas, ribojamas kodas, atitikimo prieigos raktas).
- **Skaičiuojamas tik patvirtintas susiejimas.** Serverio paketas (`server-ws.mjs`) praneša apie `listening` arba klausymo klaidą apvalkalui per privatų IPC kanalą, pažymėtą kiekvieno bandymo prieigos raktu, kad apvalkalas praeina per aplinką (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Apvalkalas juda į kitą prievadą tik po aktyvaus vaiko pranešto `EADDRINUSE` ir to vaiko išėjimo. Kita programa, atsakanti į `200` `20128` niekada nieko neįgalioja: langas URL, dėklas, `port-changed`, `server-status`, `get-app-info` ir serverio `PORT`/`OMNIROUTE_PORT` seka prievadą, kurį patvirtino aktyvus vaikas (ir išlaikė sveikatos patikrinimą).
- **Taikymo sritis.** Vietinis grafinis režimas tik su numatytuoju prievadu. Aiškus `PORT` arba `OMNIROUTE_PORT`, padalintas `API_PORT`/`DASHBOARD_PORT`, nuotolinis serveris, kūrimo režimas ir režimas be galvos palaiko vieno prievado paleidimą. Paleidžiama iš naujo, o dėklo prievado perjungiklis naudoja patvirtintą prievadą ir daugiau niekada neieško. Nėra atsitiktinio prievado atsarginio atšaukimo.
- **Kai kiekvienas uostas užimtas** (arba susiejimas nepavyksta dėl kitos priežasties, pvz., `EACCES`) programa parodo klaidos laukelį ir išjungiama, o ne atidaro langą.
- **Palikimo paketai.** Grupė, kurios `server-ws.mjs` nepraneša apie savo susiejimą (senesnės versijos arba tuščias `server.js`), negali patvirtinti prievado, todėl paieška lieka išjungta, o paleidimas yra senasis.

## Nulinės konfigūracijos slaptas įkrovos diržas

Pirmą kartą paleidus, pagrindinis procesas automatiškai sugeneruojamas ir lieka trūkstamų paslapčių:

| Paslaptis                | Šaltinis                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                             |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (atsisako, jei jau yra užšifruoti kreditai) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                             |

Išliko iki `<DATA_DIR>/server.env`. `DATA_DIR` išsprendžia:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` arba `~/.omniroute`
- macOS: `~/.omniroute`

## Aplinkos failų paieška

Prieš sukuriant serverį, pasirenkamas pagrindinis procesas (`readEnvFile()` in `electron/lib/envFileRules.js`).** vienas** `.env` failas: pirmasis iš jų egzistuojantis.

1. `$DATA_DIR/.env`, kai `DATA_DIR` nustatytas aplinkoje, kurioje programa buvo paleista.
2. `<resolved DATA_DIR>/.env`, naudojant tuos pačius numatytuosius nustatymus, kaip ir anksčiau: `%APPDATA%\omniroute\.env` Windows, `$XDG_CONFIG_HOME/omniroute/.env` arba `~/.omniroute/.env` Linux ir macOS.
3. `.env` proceso darbo kataloge, aplanke, iš kurio buvo atidaryta programa.

Pirmieji du gali nustatyti kiekvieną kintamąjį. Trečioji vadovaujasi ta pačia taisykle, kaip ir komandų eilutėje: ji gali nustatyti tik `REQUIRE_API_KEY` (kad ją įjungtų), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` ir `FORCE_COLOR`. Kai jame yra kitų eilučių, pranešimas joms įvardija ir parodo failą, į kurį jas reikia perkelti. Be galvos režimu vardai patenka tik į žurnalą. Jei viena iš eilučių yra `DATA_DIR`, naujame faile parašykite visą to aplanko kelią.

Pagrindinis procesas skaito tik pasirinktą failą; vėlesni kandidatai nėra sujungiami. Tada serverio aplinka kuriama su tokia pirmenybe (aukščiausia pirmiausia):

1. Electron proceso aplinka (kintamieji paveldėti iš to, kas paleido programą).
2. Pasirinktas `.env` failas.
3. `<DATA_DIR>/server.env` (aukščiau pateiktos įkrovos paslaptys).

Tuščia reikšmė niekada nepakeičia žemesnio lygio reikšmės, todėl `JWT_SECRET=` `.env.example` kopijoje palieka panaudotą išsaugotą paslaptį.

Proceso aplinka užfiksuojama, kai programa paleidžiama, todėl sistemos arba vartotojo aplinkos kintamasis, nustatytas programai veikiant (įskaitant tada, kai ji yra dėkle uždarius langą), nepasiekia serverio, kol programa visiškai uždaroma ir nepaleidžiama iš naujo. Vykdymo laiko rankenėlėms, pvz., `CONTEXT_LENGTH_<PROVIDER>` (žr. [Aplinkos kintamieji: konteksto ilgis pagal teikėją](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), pirmenybę teikite `.env` failui, tada visiškai uždarykite (dėklas,** Išeik** ) ir paleiskite iš naujo.

## Langas ir padėklas

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, šviesoforas ties `{ x: 16, y: 16 }`.
- Windows/Linux: vietinė pavadinimo juosta.
- Uždaryti mygtuką sumažina iki dėklo; dėklo meniu yra** Atidarykite OmniRoute** ,** Atidarykite prietaisų skydelį** (išorinė naršyklė),** Serverio prievadas** submeniu,** Patikrinkite, ar nėra atnaujinimų** ,** Išeik** .

### Bėga be lango

Paleiskite programą naudodami `--headless`, kad paleistumėte jos serverį be lango ir dėklo piktogramos. Tai neatidaro naršyklės už jus: atidarykite prietaisų skydelį adresu `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` taip pat išjungia prietaisų skydelį (žr. [režimas be galvos](./HEADLESS.md) ).

- **Parašykite tiksliai `true`.** Serveris ir CLI taip pat priima `1`, `yes` ir `on`. Programoje šios reikšmės atveria langą `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Nustatykite jį aplinkoje, iš kurios paleidžiama programa.** `.env` failas pasiekia serverį, bet ne langą, todėl pasirodo ta pati klaida, net naudojant `true`.
- **Norėdami patikrinti, ar jis veikia,** atidaryti `http://127.0.0.1:20128/api/monitoring/health`. Dar kartą paleidus programą nieko nerodo.
- **Norėdami tai sustabdyti,** naudokite terminalą, kuris paleido programą. Be padėklo nėra** Išeik** meniu, o programėlė ten išspausdina `Press Ctrl+C to terminate the process.` kai jos serveris yra paruoštas.

## Turinio saugos politika

Nustatyti per `session.defaultSession.webRequest.onHeadersReceived`. Svarbios instrukcijos:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Kūrėjo režimas prideda tik `'unsafe-eval'` prie `script-src`

## Automatinis atnaujinimas

Naudoja `electron-updater` su GitHub teikėju (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Įvykiai, persiųsti į atvaizduotoją per `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (su `percent`), `downloaded`, `error`
- `installUpdate()` nužudo serverį, tada iškviečia `autoUpdater.quitAndInstall()`
- Praleista kūrimo režimu (`!app.isPackaged`)

## Statyti vamzdyną

1. `npm run build` → Next.js autonominis `.next/standalone`.
2. `prepare-electron-standalone.mjs` → iš naujo pereina į `.next/electron-standalone` ir perrašo absoliučiuosius kelius `server.js` + `required-server-files.json` viduje, kad rinkinį būtų galima perkelti.
3. `electron-builder` paketai `main.js`, `preload.js`, `node_modules` ir `extraResources: { ../.next/electron-standalone → app }`.

### Įdiekite išjungę gyvavimo ciklo scenarijus

Paleiskite `npm ci --ignore-scripts` į `electron/`. Darbalaukio užrakinimo faile nėra patvirtintų diegimo kabliukų. Išleidimo darbo eiga naudoja tą patį pagrindinį diegimą be scenarijaus, skirtą bendrinamam savarankiškam ir atskiram vykdytojui, tada prieš supakuojant hidratuoja pasirenkamus platformos elementus.

`prepare:bundle` reikalingas pakopinis `better-sqlite3` paketas ir mazgo API išankstinė kūrimo priegloba. Jei norite pakuoti kryžminį paketą, nustatykite `ELECTRON_TARGET_PLATFORM` ir `ELECTRON_TARGET_ARCHS` kad jie atitiktų diegimo programos tikslus. Linux leidimas naudoja `linux` ir `x64,arm64` abiem glibc prebuildams patikrinti.

### Sukurkite taikinius

| OS      | Taikiniai                                   |
| ------- | ------------------------------------------- |
| Windows | NSIS diegimo programa + portable (x64)      |
| macOS   | DMG („Intel + arm64“, vilkimas į programas) |
| Linux   | AppImage + DEB (x64 + arm64)                |

NSIS nustatymai: `oneClick: false`, leidžia vartotojui pasirinkti diegimo katalogą, sukuria darbalaukio ir pradžios meniu nuorodas.

### Microsoft Store leidimas

Sukurkite x64 MSIX ant Windows. Rezervavę programą Partnerių centre, iš išsamios programos tapatybės informacijos nukopijuokite paketo tapatybės pavadinimą, išskirtinį leidėjo pavadinimą ir leidėjo rodomą pavadinimą. Įdiegę šakninę ir Electron priklausomybę, paleiskite šias komandas iš repo šaknies PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Parduotuvės kūrimas sujungia atskirą paketą ir įrašo `.msix` į `.build/electron-store/`. Parduotuvė pasirašo pateiktą pakuotę, kai nebuvo pateiktas pasirašymo sertifikatas. Pakeitę programos piktogramą naudodami `node scripts/build/generate-appx-tiles.mjs`, iš naujo sugeneruokite plytelių vaizdus.

Parduotuvės paketai įgalina šį leidimą automatiškai. Norėdami naudoti parduotuvės apribojimus įprastoje darbalaukio versijoje, prieš paleisdami Electron pagrindinio proceso aplinkoje nustatykite `OMNIROUTE_STORE_EDITION=1` arba `true`. Pagrindinis procesas nustato įterptojo serverio leidimą. Šiai vėliavai naudokite `.env` arba `server.env` tik tada, kai veikia vienas serveris.

„Store“ leidimas išjungia darbalaukio automatinį paleidimą, MITM ir eismo perėmimo valdiklius, valdomą „cloudflared“ tunelį (dvejetainį atsisiuntimą ir paleidimą) ir Tailscale diegimo programą. ngrok ir Tailscale klientas, kuris jau įdiegtas, lieka pasiekiami. Jis blokuoja visas užklausas įterptųjų paslaugų tvarkytojams pagal `/api/services`, praleidžia įterptosios paslaugos automatinį paleidimą ir pažymi, kad jų saugomi modeliai nepasiekiami. Jis taip pat blokuoja mutacijas pagal `/api/local` (vietinių paslaugų paleidimo priemonės), `/api/vnc-session` ir `/api/system/version`.

„Store“ leidimas blokuoja papildinių prekyvietės diegimus per `POST /api/plugins/marketplace/install` ir blokuoja CLIProxyAPI naujinimų paiešką `/api/version-manager/check-update` kiekvienam HTTP metodui, kurį tvarko valdymo politika, įskaitant `GET`. Įdiegti papildiniai ir papildiniai iš vietinių aplankų lieka prieinami. Vietos „Cloudflared“ ir AgentBridge būsenos skaitymai išlieka pasiekiami. Integruoti įgūdžiai `eval_code` ir `execute_command` atmeta užklausas prieš paleidžiant smėlio dėžės konteinerį.

Kai valdiklis išjungtas, prietaisų skydelyje rodoma „Nepasiekiama Microsoft Store leidime“. užuot leidę veiksmui žlugti. Pranešimas rodomas Antigravity MITM kortelėje, Cloudflare tunelyje ir Tailscale diegimo veiksmuose, Agent Bridge, Eismo inspektoriaus ir įterptųjų paslaugų puslapiuose bei įgūdžių smėlio dėžėje.

Microsoft Store“ pristato programų naujinius. Prietaisų skydelis praleidžia leidimų paieškas ir paslepia atnaujinimo reklamjuostę bei atsisiuntimo nuorodą. [Microsoft parduotuvės politika](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Prietaisų skydelyje taip pat slepiasi partnerių kortelės pagrindiniame puslapyje (Kimi, Cheaper Inference ir OmniCopilot) ir Kimi kodavimo iš anksto nustatytas Combos puslapyje.

„Store“ leidime norint automatiškai ieškoti Claude Code“, GitHub Copilot CLI ir Codex CLI versijų, reikalingas aktyvus atitinkamo teikėjo ryšys. OpenRouter teikėjo statistika atnaujinama pagal poreikį, o paleidimo modelio-katalogo apšilimas praleidžia tiesioginį AI Horde atnaujinimą. Prietaisų skydelyje ir dokumentacijos kalbos parinkikliuose naudojamos supakuotos vėliavėlės, o npm visuotinio priešdėlio aptikimas išjungia npm naujinimo pranešiklį.

#### .msix kūrimas

Kai darbo eiga yra numatytojoje saugyklos šakoje, atidarykite** Veiksmai → Build Microsoft Store MSIX → Vykdykite darbo eigą** . Nukopijuokite reikšmes iš savo programos** Produkto valdymas → Produkto tapatybė** puslapyje Partnerių centre.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Kai bėgimas pavyks, atsisiųskite `omniroute-store-msix` iš** Artefaktai** . Jame yra nepasirašytas x64 `.msix` ir jis saugomas tris dienas.

## Dūmų bandymo supakuota konstrukcija

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Automatiškai atranda supakuotą dvejetainį failą `electron/dist-electron/` dabartinei platformai.
- Paleidžiama naudojant izoliuotus `HOME`/`APPDATA`/`XDG_*` katalogus, todėl jis neliečia kūrėjo duomenų.
- Apklausos `http://127.0.0.1:20128/login` už HTTP 200 per 45 s.
- Laikrodžiai stderr/stdout dėl mirtinų modelių (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` ir kt.).
- Po parengties laukia 2 s stabilaus veikimo laiko, tada išduoda SIGTERM ir laukia, kol prievadas atsilaisvins.
- CI automatiškai perduoda `--no-sandbox --disable-gpu` (ir `--disable-dev-shm-usage` Linux).

Env nepaiso: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Kodo pasirašymas

`electron/package.json` daro** ne** laidų pasirašymo kredencialus tiesiogiai. Perduokite juos per env vars į `electron-builder`:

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

AppImage pasirašymas yra neprivalomas, jei pasirašoma, — nustatyti `LINUX_GPG_KEY`.

## Paskirstymas

Artefaktai patenka į `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Leidimai skelbiami GitHub Releases (`cheaper-inference/OmniRoute`), kur `electron-updater` taip pat tikrina, ar nėra naujų versijų.

## Trikčių šalinimas

| Simptomas                                                       | Pataisyti                                                                                                                                                               |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` po Electron didysis guzas | better-sqlite3 v13“ pristato „Node-API“ prebuilds — “ iš naujo paleiskite `npm install` šaknyje ir `prepare:bundle` (jis patikrina esamos platformos išankstinį kūrimą) |
| `ERR_DLOPEN_FAILED` vietiniam moduliui                          | Iš naujo paleiskite `prepare:bundle` — greitai nepavyksta, kai trūksta dabartinės platformos mazgo API išankstinio kūrimo                                               |
| Langas ant Linux atrodo tuščias                                 | Patvirtinkite, kad Next.js serveris iš tikrųjų susietas su PORT (patikrinkite `[Server]` žurnalus)                                                                      |
| macOS notaro tvirtinimo prekystaliai                            | Užtikrinkite, kad `APPLE_*` vars būtų eksportuojami, o ne tik `.env`                                                                                                    |
| Windows SmartScreen įspėjimas                                   | Pasirašykite naudodami EV sertifikatą arba vartotojai dešiniuoju pelės mygtuku spustelėkite → „Vykdyti vis tiek“                                                        |
| Dūmų bandymas nepavyksta naudojant prievadą                     | Prieš paleisdami `electron:smoke:packaged` sustabdykite bet kurį vietinį kūrėjo serverį 20128 m                                                                         |

## Taip pat žr

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Šaltinis: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Pagalbininkai: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
