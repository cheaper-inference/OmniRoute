# Electron Desktop Guide (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Vir resnice:** delovni prostor `electron/`

OmniRoute pošilja namizno aplikacijo za več platform (Windows / macOS / Linux), zgrajeno na**Electron 45** +** elektron-graditelj 26.18** . Namizna aplikacija ustvari samostojni strežnik Next.js kot podrejeni proces, nanj usmeri `BrowserWindow` in doda sistemsko vrstico, samodejno posodabljanje, most IPC in skrivni zagon z ničelno konfiguracijo.

## Arhitektura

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

## Različice

Potrjeno z `electron/package.json`:

| Paket                | Različica                                                                   |
| -------------------- | --------------------------------------------------------------------------- |
| `electron`           | `^45.8.2`                                                                   |
| `electron-builder`   | `^26.18.0`                                                                  |
| `electron-updater`   | `^6.8.11`                                                                   |
| `better-sqlite3`     | root `^13.0.3` (Node-API vnaprej zgradi — brez vnovične izdelave Electron ) |
| Različica aplikacije | `3.8.56`                                                                    |
| ID aplikacije        | `online.omniroute.desktop`                                                  |
| Ime izdelka          | `OmniRoute`                                                                 |

## Skripti (koren `package.json`)

| Skripta                           | Namen                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Zažene `npm run dev` + čaka na `localhost:20128` + zažene Electron                      |
| `npm run electron:build`          | Zgradi Next.js in nato zažene `electron-builder` za trenutni OS                         |
| `npm run electron:build:win`      | Zgradi namestitveni program Windows NSIS + portable (x64)                               |
| `npm run electron:build:mac`      | Gradi macOS DMG (Intel + Apple Silicon)                                                 |
| `npm run electron:build:linux`    | Zgradi Linux AppImage + DEB (x64 + arm64)                                               |
| `npm run electron:smoke:packaged` | Zažene paketno dvojiško datoteko in preizkusi `/login` za HTTP 200, nato pa se zaustavi |

Delovni prostor `electron/` izpostavlja tudi:

- `npm run prepare:bundle` — izvaja `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — zgradbe z enim lokom macOS
- `npm run pack` — samo imenik gradnje za lokalno testiranje (brez namestitvenega programa)

## Izbirni izvajalni paketi

Graditve namizja lahko poleg svojih namestitvenih programov objavijo izbirne arhive izvajalnega okolja. Koristni tovor nameščenega strežnika vsebuje `optional-packs.index.json` (pod `resources/app` na Windows in Linux). Za vnos `browser-runtime` preberite `packs[].tarball` in prenesite** to točno ime datoteke iz iste izdaje** . Imena arhivov vključujejo izvleček SHA-256 ; različne zgradbe lahko zahtevajo različne arhive. Ime prenesene datoteke naj ostane nespremenjeno.

Kopirajte indeks nameščene aplikacije in izbrani arhiv v en imenik, nato pa uporabite CLI iz iste izdaje:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` prikaže stanje namestitve in preverjanja, ne imena arhivske datoteke. Priloženo kazalo izbere arhiv. Namestitev preveri kontrolno vsoto arhiva pred ekstrakcijo in kontrolne vsote paketa pred zamenjavo nameščenega paketa. Bere lokalne datoteke; ne prenaša manjkajočih arhivov. Po namestitvi znova zaženite aplikacijo. Če izdaja nima ujemajočega se sredstva, izbirni paket ni na voljo prek sredstev te izdaje.

## Postavitev imenika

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

Tako `main.js` kot `preload.js` sta**CommonJS `.js`** , ne TypeScript. Tipkanje na strani upodabljalnika je v `electron/types.d.ts`.

## IPC (`preload.js`)

Prednalaganje razkrije API na seznamu dovoljenih na `window.electronAPI` z uporabo `contextBridge` z `contextIsolation: true` in `nodeIntegration: false`.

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

Izpostavljene metode:

| Klic upodabljalnika                                               | Vrsta                         |
| ----------------------------------------------------------------- | ----------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | priklicati                    |
| `openExternal(url)`                                               | priklicati                    |
| `getDataDir()`                                                    | priklicati                    |
| `restartServer()`                                                 | priklicati                    |
| `getAppVersion()`                                                 | priklicati                    |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | priklicati                    |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | poslati                       |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | prejem (odstranjevalnik vrne) |

Pomočniki za sprejem vrnejo a** funkcija odstranjevalca** namesto da bi se zanašal na `removeAllListeners` — to prepreči kopičenje poslušalcev, ko komponente React znova namestite.

## Življenjski cikel strežnika

`main.js` ustvari samostojni sveženj Next.js neposredno z izvajalnim okoljem vozlišča Electron, da se izogne neujemanju izvornega modula ABI s sistemskim vozliščem:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Poudarki:

- `waitForServer()` anketira URL do 30 s, preden prikaže okno (brez praznega zaslona pri hladnem zagonu).
- `stdio: "pipe"` zajame stdout/stderr; pripravljene fraze (`Ready` / `listening`) oddajajo `server-status: running` nad IPC.
- `before-quit` čaka do 5 s na eleganten SIGTERM (kontrolna točka WAL ), nato pa pošlje SIGKILL.
- Preklopnik vrat v pladnju (`20128`, `3000`, `8080`) ustavi in znova zažene strežnik, nato pa znova naloži BrowserWindow.

### Naslednja brezplačna vrata (priglasitev)

Vgrajeni strežnik privzeto zahteva vrata `20128` in se tam ustavi. Z `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (zastavica funkcije, ki zahteva ponovni zagon, privzeto izklopljena), zaseden `20128` povzroči, da aplikacija poskusi `20129` na `20133`, enega za drugim, in uporabi prvega, ki ga lahko poveže.

- **Kjer se bere zastava.** Glavni proces Electron je CommonJS in zažene strežnik, preden obstaja katera koli baza podatkov ali nadzorna plošča, tako da prebere zastavico iz svojega okolja: okolja procesa, `<DATA_DIR>/.env` ali `<DATA_DIR>/server.env`. Glavni proces ne prebere preglasitve zastavice na nadzorni plošči; nastavite spremenljivko okolja in znova zaženite aplikacijo. Pakirana aplikacija nima odvisnosti od zod, zato so vrednost zastavice in dogodki IPC potrjeni ročno v `electron/lib/localServerStartup.js` (strogi tip, obseg vrat, omejena koda, ujemajoči se žeton).
- **Šteje le potrjena vezava.** Ovoj strežnika (`server-ws.mjs`) lupini sporoči `listening` ali napako pri poslušanju preko zasebnega kanala IPC, označenega z žetonom za vsak poskus, ki ga lupina prenese skozi okolje (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). Lupina se premakne na naslednja vrata šele po `EADDRINUSE`, ki ga prijavi aktivni otrok, in po izhodu tega otroka. Drug program, ki odgovarja `200` na `20128` nikoli ne avtorizira ničesar: okno URL, pladenj, `port-changed`, `server-status`, `get-app-info` in strežnikov `PORT`/`OMNIROUTE_PORT` vsi sledijo vratom, ki jih je potrdil aktivni otrok (in opravil pregled zdravja).
- **Področje uporabe.** Lokalni grafični način samo s privzetimi vrati. Eksplicitni `PORT` ali `OMNIROUTE_PORT`, razdeljeni `API_PORT`/`DASHBOARD_PORT`, oddaljeni strežnik, način za razvijalce in brezglavi način ohranjajo zagon z enimi vrati. Ponovni zagon in preklopnik vrat pladnja še naprej uporablja potrjena vrata in nikoli več ne išče. Ni nadomestnih naključnih vrat.
- **Ko so vsa vrata zasedena** (ali povezovanje ne uspe iz drugega razloga, kot je `EACCES`) aplikacija prikaže polje z napako in se zapre, namesto da odpre okno.
- **Podedovani paketi.** Sveženj, katerega `server-ws.mjs` ne poroča o svoji vezavi (starejše zgradbe ali goli `server.js`), ne more potrditi vrat, zato iskanje ostane izklopljeno in zagon je podedovan.

## Zero-config Secret Bootstrap

Ob prvem zagonu glavni proces samodejno ustvari in ohrani manjkajoče skrivnosti:

| Skrivnost                | Vir                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                 |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (zavrne, če že obstajajo šifrirane poverilnice) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                 |

Vztrajal pri `<DATA_DIR>/server.env`. `DATA_DIR` se razreši na:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` ali `~/.omniroute`
- macOS: `~/.omniroute`

## Iskanje okoljske datoteke

Pred ustvarjanjem strežnika glavni proces (`readEnvFile()` in `electron/lib/envFileRules.js`) izbere** eno** datoteka `.env` : prva od teh, ki obstaja.

1. `$DATA_DIR/.env`, ko je `DATA_DIR` nastavljen v okolju, s katerim je bila aplikacija zagnana.
2. `<resolved DATA_DIR>/.env` z enakimi privzetimi nastavitvami kot zgoraj: `%APPDATA%\omniroute\.env` na Windows, `$XDG_CONFIG_HOME/omniroute/.env` ali `~/.omniroute/.env` na Linux in macOS.
3. `.env` v delovnem imeniku procesa, mapa, iz katere je bila odprta aplikacija.

Prva dva lahko nastavita vsako spremenljivko. Tretji sledi istemu pravilu kot ukazna vrstica: nastavi lahko samo `REQUIRE_API_KEY` (za vklop), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` in `FORCE_COLOR`. Ko ima druge vrstice, jih sporočilo poimenuje in prikaže datoteko, v katero jih želite premakniti. V načinu brez glave gredo imena samo v dnevnik. Če je ena od vrstic `DATA_DIR`, zapišite celotno pot te mape v novo datoteko.

Glavni proces bere samo datoteko, ki jo je izbral; poznejši kandidati niso združeni. Strežniško okolje je nato zgrajeno s to prednostjo (najvišji prvi):

1. Procesno okolje Electron (spremenljivke, podedovane od tistega, kar je zagnalo aplikacijo).
2. Izbrana datoteka `.env`.
3. `<DATA_DIR>/server.env` (skrivnosti zagonskega sistema zgoraj).

Prazna vrednost nikoli ne nadomesti tiste z nižje ravni, zato `JWT_SECRET=` v kopiji `.env.example` pusti shranjeno skrivnost v uporabi.

Okolje procesa se zajame, ko se aplikacija zažene, tako da spremenljivka sistemskega ali uporabniškega okolja, nastavljena med izvajanjem aplikacije (vključno s tem, ko je v pladnju, potem ko je njeno okno zaprto), ne doseže strežnika, dokler aplikacija ni v celoti zaprta in znova zagnana. Za gumbe izvajalnega okolja, kot je `CONTEXT_LENGTH_<PROVIDER>` (glejte [Okoljske spremenljivke: dolžina konteksta na ponudnika](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), izberite datoteko `.env` in nato popolnoma zaprite (pladenj,** Odnehaj** ) in znova zaženite.

## Okno in pladenj

- `BrowserWindow`: 1400 × 900 (najmanj 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, semafor pri `{ x: 16, y: 16 }`.
- Windows/Linux: izvorna naslovna vrstica.
- Gumb za zapiranje minimizira na pladenj; meni pladnja ima** Odprite OmniRoute** ,** Odpri nadzorno ploščo** (zunanji brskalnik),** Vrata strežnika** podmeni,** Preverite posodobitve** ,** Odnehaj** .

### Tek brez okna

Zaženite aplikacijo z `--headless`, da zaženete njen strežnik brez okna in ikone na pladnju. Ne odpre vam brskalnika: odprite nadzorno ploščo na `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` izklopi tudi nadzorno ploščo (glejte [Brezglavi način](./HEADLESS.md) ).

- **Napišite točno `true`.** Strežnik in CLI sprejemata tudi `1`, `yes` in `on`. V aplikaciji te vrednosti odprejo okno na `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Nastavite ga v okolju, iz katerega se aplikacija zažene.** Datoteka `.env` doseže strežnik, ne pa tudi okna, zato se pojavi ista napaka, tudi z `true`.
- **Če želite preveriti, ali deluje,** odpri `http://127.0.0.1:20128/api/monitoring/health`. Ponovni zagon aplikacije ne pokaže ničesar.
- **Da bi ga ustavil,** uporabite terminal, ki je zagnal aplikacijo. Brez pladnja ni** Odnehaj** in aplikacija tam natisne `Press Ctrl+C to terminate the process.` ko je njen strežnik pripravljen.

## Politika varnosti vsebine

Nastavite prek `session.defaultSession.webRequest.onHeadersReceived`. Pomembne direktive:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- Način za razvijalce doda `'unsafe-eval'` samo `script-src`

## Samodejno posodabljanje

Uporablja `electron-updater` s ponudnikom GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Dogodki, posredovani upodabljalniku prek `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (z `percent`), `downloaded`, `error`
- `installUpdate()` ubije strežnik in nato pokliče `autoUpdater.quitAndInstall()`
- Preskočeno v načinu za razvijalce (`!app.isPackaged`)

## Zgradite cevovod

1. `npm run build` → Next.js samostojno v `.next/standalone`.
2. `prepare-electron-standalone.mjs` → prestavi v `.next/electron-standalone` in prepiše absolutne poti znotraj `server.js` + `required-server-files.json` tako da je sveženj mogoče premestiti.
3. `electron-builder` paketi `main.js`, `preload.js`, `node_modules` in `extraResources: { ../.next/electron-standalone → app }`.

### Namestite z onemogočenimi skripti življenjskega cikla

Zaženite `npm ci --ignore-scripts` v `electron/`. Zaklepna datoteka namizja nima odobrenih namestitvenih kavljev. Delovni tok izdaje uporablja isto korensko namestitev brez skripta za samostojno in nadomestno različico za posameznega izvajalca v skupni rabi, nato pa hidrira možnosti platforme pred pakiranjem.

`prepare:bundle` zahteva postopni paket `better-sqlite3` in predizgradnjo Node-API za gostitelja. Za navzkrižno pakiranje nastavite `ELECTRON_TARGET_PLATFORM` in `ELECTRON_TARGET_ARCHS`, da se ujemata s cilji namestitvenega programa. Izdaja Linux uporablja `linux` in `x64,arm64` za preverjanje obeh predizdelkov glibc.

### Zgradite cilje

| OS      | Tarče                                      |
| ------- | ------------------------------------------ |
| Windows | namestitveni program NSIS + portable (x64) |
| macOS   | DMG (Intel + arm64, povleci v aplikacije)  |
| Linux   | AppImage + DEB (x64 + arm64)               |

nastavitve NSIS : `oneClick: false`, uporabniku omogoča izbiro namestitvenega imenika, ustvarjanje bližnjic na namizju in meniju Start.

### izdaja trgovine Microsoft

Zgradite x64 MSIX na Windows. Po rezervaciji aplikacije v Partnerskem središču kopirajte ime identitete paketa, razločevalno ime založnika in prikazno ime založnika iz podrobnosti o identiteti aplikacije. Ko sta nameščeni odvisnosti root in Electron, zaženite te ukaze iz korena repoja v PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

Zgradba trgovine stopnjuje samostojni sveženj in zapisuje `.msix` v `.build/electron-store/`. Trgovina podpiše predloženi paket, če potrdilo za podpis ni bilo predloženo. Znova ustvarite slike ploščic po spremembi ikone aplikacije z `node scripts/build/generate-appx-tiles.mjs`.

Paketi Store samodejno omogočijo to izdajo. Če želite izvajati omejitve trgovine v običajni zgradbi namizja, pred zagonom nastavite `OMNIROUTE_STORE_EDITION=1` ali `true` v okolju glavnega procesa Electron. Glavni proces nastavi izdajo za svoj vgrajeni strežnik. Uporabite `.env` ali `server.env` za to zastavico samo, ko se strežnik izvaja sam.

Izdaja Store onemogoči samodejni zagon namizja, nadzor MITM in prestrezanja prometa, upravljani tunel v oblaku (binarni prenos in zagon) in namestitveni program Tailscale. ngrok in odjemalec Tailscale, ki je že nameščen, ostaneta na voljo. Blokira vse zahteve za obdelovalce vdelanih storitev pod `/api/services`, preskoči samodejni zagon vdelanih storitev in označi njihove shranjene modele kot nedostopne. Blokira tudi mutacije pod `/api/local` (zaganjalniki lokalnih storitev), `/api/vnc-session` in `/api/system/version`.

Izdaja Store blokira namestitve tržnice vtičnikov prek `POST /api/plugins/marketplace/install` in blokira iskanje posodobitev CLIProxyAPI pri `/api/version-manager/check-update` za vsako metodo HTTP, ki jo obravnava politika upravljanja, vključno `GET`. Nameščeni vtičniki in vtičniki iz lokalnih map ostanejo na voljo. Lokalni odčitki stanja za cloudflared in AgentBridge ostajajo na voljo. Vgrajeni spretnosti `eval_code` in `execute_command` zavrneta zahteve pred zagonom vsebnika peskovnika.

Če je kontrolnik onemogočen, se na nadzorni plošči prikaže »Ni na voljo v izdaji trgovine Microsoft «. namesto da dovolite, da dejanje spodleti. Obvestilo se pojavi na kartici Antigravity MITM, dejanjih namestitve Cloudflare tunnel in Tailscale, straneh Agent Bridge, Traffic Inspector in vdelanih storitev ter peskovniku veščin.

Trgovina Microsoft ponuja posodobitve aplikacij. Nadzorna plošča preskoči iskanje izdaj ter skrije pasico za posodobitev in povezavo za prenos. [Politike trgovine Microsoft](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

Na nadzorni plošči so prav tako skrite partnerske kartice na domači strani (Kimi, Cheaper Inference in OmniCopilot) in prednastavitev kodiranja Kimi na strani Combos.

V izdaji Store samodejno iskanje različic za kodo Claude, GitHub Copilot CLI in Codex CLI zahteva aktivno povezavo za ustreznega ponudnika. Statistika ponudnika OpenRouter se osveži na zahtevo, ogrevanje kataloga zagonskih modelov pa preskoči osvežitev AI Horde v živo. Izbirniki jezika nadzorne plošče in dokumentacije uporabljajo zapakirane zastavice, zaznavanje globalne predpone npm pa onemogoči obvestilo o posodobitvi npm.

#### Gradnja .msix

Ko je potek dela na privzeti veji skladišča, odprite** Dejanja → Zgradi Microsoft Shrani MSIX → Zaženi potek dela** . Kopirajte vrednosti iz vaše aplikacije** Vodenje izdelkov → Identiteta izdelka** strani v Partnerskem središču.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Ko zagon uspe, prenesite `omniroute-store-msix` iz** Artefakti** . Vsebuje nepodpisan x64 `.msix` in se hrani tri dni.

## Pakirana zgradba za testiranje dima

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Samodejno odkrije pakirano dvojiško datoteko v `electron/dist-electron/` za trenutno platformo.
- Zažene se z izoliranimi imeniki `HOME`/`APPDATA`/`XDG_*`, tako da se ne dotika podatkov razvijalca.
- Ankete `http://127.0.0.1:20128/login` za HTTP 200 v 45 s.
- Opazuje stderr/stdout za usodne vzorce (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server` itd.).
- Čaka 2 s stabilnega časa izvajanja po pripravljenosti, nato izda SIGTERM in počaka, da se vrata sprostijo.
- V CI samodejno prenese `--no-sandbox --disable-gpu` (in `--disable-dev-shm-usage` na Linux).

Env preglasi: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Podpisovanje kode

`electron/package.json` počne** ne** neposredno podpisovanje poverilnic. Posredujte jih prek env vars v `electron-builder`:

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

podpisovanje AppImage je neobvezno — nastavite `LINUX_GPG_KEY` če je podpisovanje.

## Distribucija

Artefakti pristanejo v `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Izdaje so objavljene v GitHub Releases (`cheaper-inference/OmniRoute`), kjer `electron-updater` tudi preverja, ali so na voljo nove različice.

## Odpravljanje težav

| Simptom                                                        | Popravi                                                                                                                                                   |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` po Electron večji udarec | better-sqlite3 v13 pošilja predizdelke Node-API — znova zaženite `npm install` v korenu in `prepare:bundle` (preveri predizgradnjo za trenutno platformo) |
| `ERR_DLOPEN_FAILED` za izvorni modul                           | Znova zaženite `prepare:bundle` — hitro odpove, če manjka predizdelava Node-API za trenutno platformo                                                     |
| Na Linux je okno prazno                                        | Potrdite, da je strežnik Next.js dejansko povezan z PORT (preverite dnevnike `[Server]` )                                                                 |
| macOS notarsko overitev stoji                                  | Zagotovite, da so spremenljive `APPLE_*` izvožene, ne samo v `.env`                                                                                       |
| Windows SmartScreen opozorilo                                  | Podpišite se s certifikatom EV ali uporabniki z desno miškino tipko kliknite → »Vseeno zaženi«                                                            |
| Preizkus dima ni uspel z vrati v uporabi                       | Preden zaženete `electron:smoke:packaged` zaustavite kateri koli lokalni strežnik razvijalcev na 20128                                                    |

## Glej tudi

- [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md)
- Vir: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Pomočniki: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
