# Plugin Marketplace (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **Az igazság forrása:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`,
> `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`),
> `src/app/api/plugins/`, valamint
> `src/app/(dashboard)/dashboard/plugins/`

Az OmniRoute WordPress-stílusú bővítményrendszert biztosít. A bővítmények önálló
könyvtárak — mindegyik egy `plugin.json` manifestfájlt és egy belépési fájlt
tartalmaz —, amelyek csatlakoznak a kérésfeldolgozási folyamatba
(`onRequest` / `onResponse` / `onError`), valamint az életciklus-eseményekhez
(`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`).

A **Bővítménypiactér** ennek a rendszernek a felül található felfedezési rétege.
Telepíthető bővítmények böngészhető katalógusát teszi elérhetővé. Alapértelmezés
szerint a katalógus egy kis beépített kezdeti regisztrációs adatbázis; egy
üzemeltető egyéni távoli regisztrációs URL-re is beállíthatja, amely esetben a
lekérést egy DNS-feloldást végző SSRF-védelem erősíti meg (lásd:
[Biztonság](#security)).

Minden bővítményútvonal **csak loopbackről érhető el** (1. réteg — `LOCAL_ONLY`):
a bővítmények gyermekfolyamatokban töltenek be és futtatnak kódot, ezért az
útvonalak hitelesítéstől függetlenül nem érhetők el nem loopback eredetű
kérésekkel. Lásd:
[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## Hogyan illik Together hoz

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **Registry réteg** — `src/lib/plugins/marketplace.ts`: listázza/keresi a katalógust, és minden meghibásodás esetén visszatér a magnyilvántartásba.
- **Életciklus réteg** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): telepítés, frissítés, aktiválás, deaktiválás, eltávolítás, vizsgálat, indítási betöltés.
- **Manifest réteg** — `src/lib/plugins/manifest.ts`: Zod séma + alapértékei a `plugin.json`.
- **Scanner** — `src/lib/plugins/scanner.ts`: felfedezi a bővítményeket a lemezen a plugin könyvtárban.
- **Rakodó** — `src/lib/plugins/loader.ts`: minden beépülő modult egy külön Node.js gyermekfolyamatban hoz létre, és a közvetítők IPC keresztül kapcsolják össze a hívásokat. A gyermek nem homokozó (lásd alább a „Plugin-végrehajtás elkülönítése” részt).

## Piactéri katalógus

A `listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) `MarketplaceEntry`
objektumok listáját adja vissza:

| Mező          | Típus    | Megjegyzés                                   |
| ------------- | -------- | -------------------------------------------- |
| `name`        | string   | kebab-case formátumú bővítménynév            |
| `version`     | string   | semver                                       |
| `description` | string   | Rövid összefoglaló                           |
| `author`      | string   | Szerző / szervezet                           |
| `license`     | string   | SPDX-stílusú licencazonosító                 |
| `downloadUrl` | string   | A forrás letöltési URL-je (üres is lehet)    |
| `repository`  | string?  | Opcionális adattár-URL                       |
| `tags`        | string[] | Keresési/szűrési címkék                      |
| `downloads`   | number   | Letöltések száma                             |
| `rating`      | number   | 0–5                                          |
| `verified`    | boolean  | A bejegyzés ellenőrzöttként van-e megjelölve |
| `lastUpdated` | string   | ISO-szerű dátumkarakterlánc                  |

Ha nincs egyéni regisztrációs URL beállítva, a katalógus a beépített
`SEED_REGISTRY` értéket használja (jelenleg `request-logger`, `rate-limiter`, `cost-tracker` és
`theme-manager`). A kezdeti regisztrációs adatbázis mindig elérhető — ha egy beállított távoli
regisztrációs adatbázis nem érhető el, nem `200` állapotkódot ad vissza, vagy nem felismerhető
törzset küld vissza, a `listMarketplacePlugins()` figyelmeztetést naplóz, és tartalékként a
kezdeti listát használja.

> Megjegyzés: a piactéri **katalógus** (böngészés/keresés) teljes egészében össze van kötve, de
> a katalógusból történő egykattintásos piactéri **telepítés** még nincs megvalósítva — a
> vezérlőpulton egy piactéri bejegyzés „Telepítés” gombja jelenleg egy
> „hamarosan elérhető” értesítést jelenít meg. A telepítés jelenleg a helyi elérési utas telepítési
> folyamaton (`POST /api/plugins`) és a lemezen történő felderítésen (`POST /api/plugins/scan`) keresztül történik.

## REST API

Minden végpont kezelési hitelesítést igényel (`requireManagementAuth`), **és**
kizárólag loopbackről érhető el — az `/api/plugins` és az `/api/plugins/`
szerepel a `LOCAL_ONLY_API_PREFIXES` listában (`src/server/authz/routeGuard.ts`).

| Végpont                            | Metódus | Leírás                                                                            |
| ---------------------------------- | ------- | --------------------------------------------------------------------------------- |
| `/api/plugins`                     | GET     | Telepített bővítmények listázása (opcionális `?status=` szűrővel)                 |
| `/api/plugins`                     | POST    | Bővítmény telepítése a bővítményforrások könyvtárából                             |
| `/api/plugins/scan`                | POST    | A bővítménykönyvtár átvizsgálása és az új bővítmények regisztrálása               |
| `/api/plugins/marketplace`         | GET     | A piactér katalógusbejegyzéseinek listázása                                       |
| `/api/plugins/marketplace/install` | POST    | Piactéri bővítmény telepítése név (+ verzió) alapján                              |
| `/api/plugins/[name]`              | GET     | Telepített bővítmény részleteinek lekérése                                        |
| `/api/plugins/[name]`              | DELETE  | Bővítmény eltávolítása                                                            |
| `/api/plugins/[name]/activate`     | POST    | Aktiválás (betöltés + hookok regisztrálása)                                       |
| `/api/plugins/[name]/deactivate`   | POST    | Deaktiválás (az `onDeactivate` meghívása, hookok regisztrációjának megszüntetése) |
| `/api/plugins/[name]/config`       | GET     | A bővítmény konfigurációjának + konfigurációs sémájának lekérése                  |
| `/api/plugins/[name]/config`       | PUT     | A bővítmény konfigurációjának frissítése (séma alapján ellenőrizve)               |

A `GET /api/plugins` `status` szűrője az alábbi értékek egyikét fogadja el:
`installed` / `active` / `inactive` / `error`. Érvénytelen érték esetén `400` a válasz.

### Telepített bővítmények listázása

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### Telepítés helyi elérési útról

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

A `path` értékének egy, a **bővítményforrások könyvtárán belüli** könyvtárra
mutató **abszolút** elérési útnak kell lennie: ez a bővítmények gyökérkönyvtára
melletti `plugin-sources`, tehát alapértelmezés szerint
`~/.omniroute/plugin-sources/`, illetve a változó beállítása esetén
`<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` (`getPluginSourcesDir()` a
`src/lib/plugins/installSource.ts` fájlban). Először másolja vagy klónozza oda a
bővítményt. A rendszer `400` válasszal megtagadja a telepítést, ha az elérési út
`..` elemet vagy nullbájtot tartalmaz, a könyvtáron kívül található, szimbolikus
linken keresztül a könyvtáron kívülre oldódik fel, olyan szimbolikus linket
tartalmaz, amelynek célja azon kívül van, vagy ha a könyvtár nem létezik. A
forráskönyvtárnak érvényes `plugin.json` fájlt kell tartalmaznia (vagy egy ilyen
fájl szülőkönyvtárának kell lennie). Siker esetén a válasz `201`, benne a
telepített bővítmény rekordjával.

A többi bővítményútvonaltól eltérően ez akkor is megköveteli a kezelési
hitelesítő adatot (egy vezérlőpulti munkamenetet vagy kezelési hatókörű API-kulcsot),
ha a bejelentkezés le van tiltva (`requireLogin=false`): kód telepítése soha nem
lehet névtelen művelet. Ugyanez vonatkozik a
`POST /api/plugins/marketplace/install` végpontra is (törzs:
`{ "name": "<plugin>" }`).

### A piactér böngészése

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### Aláírt telepítés (külön engedélyezendő)

A `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` funkciójelző mögött (alapértelmezés
szerint kikapcsolva) a `POST /api/plugins/marketplace/install` kizárólag a
**hivatalos, aláírt indexből** telepít. Kikapcsolt jelző esetén az alábbiak
egyike sem érvényes, és az eredeti szerződés (beleértve az egyéni
regisztrációs URL-t is) változatlan marad.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

Ebben a módban a `version` megadása kötelező. A lépések — mindegyik a
`src/lib/plugins/` könyvtárban:

1. Az index és a hozzá tartozó leválasztott aláírás lekérése (`marketplace.ts`, a
   `safeOutboundFetch` használatával, a `public-only` védelemmel, időkorlátokkal
   és méretkorlátokkal).
2. A `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) ellenőrzi a fogadott
   **pontos bájtsorozat** Ed25519-aláírását bármely jelenleg megbízhatónak tekintett
   kulccsal, és csak ezután elemzi azt zárt Zod-sémával: HTTPS-letöltési URL,
   csomagonként kötelező SHA-256, egyedi név+verzió, valamint olyan `issuedAt` /
   `expiresAt` időablak, amelynek tartalmaznia kell az aktuális időpontot.
3. A pontos `name` + `version` megkeresése az ellenőrzött indexben.
4. A csomag letöltése, majd a `verifyMarketplaceArchive()` összehasonlítja annak
   SHA-256 értékét az aláírt indexben szereplő kivonattal.
5. Az `extractMarketplaceArchive()` (`marketplaceArchive.ts`) ugyanazokat a
   bájtokat egy privát előkészítési könyvtárba csomagolja ki. Kizárólag normál
   fájlokat és könyvtárakat ír, és elutasítja a linkeket, az abszolút vagy `..`
   elemet tartalmazó elérési utakat, a fordított törtvonalakat, a NUL-bájtokat,
   az ismétlődő elérési utakat, a 2000-nél több bejegyzést és az 50 MiB-nál
   nagyobb kicsomagolt méretet. Az archívumnak pontosan egy `plugin.json` fájlt
   kell tartalmaznia a gyökérben vagy egy könyvtárszinttel lejjebb, amelynek
   `name` és `version` értéke megegyezik az aláírt bejegyzéssel.
6. Csak ezután történik meg a `pluginManager.install()` meghívása a kicsomagolt
   könyvtárral. Ez a már telepített bővítmények frissítési útvonalára is
   vonatkozik.

Ha egy ellenőrzési lépés sikertelen, a rendszer még a kezelő elérése előtt
`MarketplaceIntegrityError` hibát vált ki, így a telepített bővítmény és annak
regisztrált verziója változatlan marad. A `pluginManager.install()` által kiváltott
hiba a kezelő meglévő viselkedését követi, és a bővítmény regisztrálva maradhat.
Ellenőrzési hiba esetén a válasz rögzített üzenet (`400` ellenőrzési hiba, `404`
ismeretlen név+verzió, `502` az index vagy a csomag nem érhető el, `503` nincs
konfigurálva), a sikertelen lépéssel az `error.reason` mezőben; a felsőbb szintű
gazdagépek, elérési utak és veremnyomkövetések soha nem kerülnek bele a válaszba.
**Az aláírt mód hibája soha nem engedélyezi az aláírás nélküli telepítést**: ez
a mód egyáltalán nem olvassa a `pluginMarketplaceUrl` beállítást.

#### Amit a tulajdonosnak biztosítania kell a jelző bekapcsolása előtt

A bizalmi horgony az `OFFICIAL_MARKETPLACE_TRUST` a
`src/lib/plugins/marketplaceIntegrity.ts` fájlban. Alapértelmezés szerint
**üres**:

- `keys`: a hivatalos Ed25519 nyilvános kulcs(ok), base64 SPKI-DER vagy PEM formátumban. Rotáció esetén adja hozzá az új kulcsot, a réginek pedig adjon meg egy `notAfter` értéket az átfedési időablakhoz; a visszavont és hibás kulcsokat a rendszer kihagyja. A tárolóban csak nyilvános kulcsok szerepelhetnek.
- `indexUrl` és `signatureUrl`: az index JSON, illetve a hozzá tartozó leválasztott aláírás HTTPS-URL-jei (base64 formátumú Ed25519-aláírás az index pontos bájtjai felett).

Amíg ezek bármelyike üres, a jelző engedélyezése minden telepítést sikertelenné tesz `503` („nincs konfigurálva”) hibával: a jelző nem használható semmi megkerülésére.

#### Egyéni regisztrációs adatbázisok (későbbi lépés)

Az aláírással végzett ellenőrzés csak a hivatalos indexre terjed ki. Egy üzemeltető által kiválasztott kulccsal aláírt egyéni regisztrációs adatbázis különálló, későbbi lépés: ehhez egy második `MarketplaceTrustSource` (index URL, aláírási URL, kulcsok) kerülne hozzáadásra, amelyet a telepítési kérelem explicit mezője választana ki. A bővítési pont dokumentációja a `marketplaceIntegrity.ts` fájlban található; nincs implementálva, és a `pluginMarketplaceUrl` beállítást a rendszer soha nem kezeli megbízhatósági forrásként.

### Bővítménykonfiguráció frissítése

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

A `PUT .../config` a törzset a bővítmény `configSchema` sémája alapján ellenőrzi (amely a manifestben van deklarálva) a `src/lib/plugins/manifest.ts` fájlból származó `validatePluginConfig()` használatával: minden kulcsot deklarálni kell a sémában, az értékeknek meg kell felelniük a deklarált típusnak, a `number` mezők figyelembe veszik a `min`/`max` értékeket, a `select` mezőknek pedig meg kell egyezniük a deklarált `enum` értékével. Bármely eltérés `400` választ eredményez, és semmi nem kerül tárolásra. Az a bővítmény, amely nem deklarál `configSchema` sémát, nem rendelkezik konfigurálható kulcsokkal, ezért a rendszer a kérelmet `400` válasszal („A bővítmény nem deklarál konfigurálható kulcsokat”) elutasítja.

## Konfiguráció

### Bővítménykönyvtár

A bővítmények az OmniRoute adatkönyvtárában találhatók:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (vagy amire a manifest.main mutat)
```

A `getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) három lépésben oldja fel
ezt a könyvtárat:

1. **`OMNIROUTE_PLUGINS_DIR`**, ha be van állítva — változtatás nélkül használja, függetlenül a `HOME` értékétől. Ez a
   Docker/K8s explicit beállítási lehetősége, ahol a bővítményfa bind mounttal olyan elérési útra
   van csatolva, amelynek általában semmi köze a konténer saját könyvtárához (#11827).
2. `<home>/.omniroute/plugins`, ahol a `<home>` értéke a `HOME` / `USERPROFILE`
   környezeti változókból származik.
3. `/tmp/.omniroute/plugins`, ha a folyamat egyáltalán nem exportál saját könyvtárat.

A feloldott könyvtárat a rendszer indításkor egyszer naplózza `scanner.dir_resolved`
néven, megjelölve a kiválasztott bemenetet (`OMNIROUTE_PLUGINS_DIR`, `home` vagy
`no-home-fallback`) — így egy olyan image, amely észrevétlenül a 3. lépést használja,
ezt is jelzi, ahelyett hogy csak egy üres bővítménylistáról számolna be.
A `POST /api/plugins/scan` felderíti az itt található, érvényes `plugin.json`
fájlt tartalmazó alkönyvtárakat, és regisztrálja őket; ugyanez a könyvtár az a
gyökérkönyvtár, amelybe a `pluginManager.install()` bemásolja a bővítményeket,
így a felülbírálás a felderítést és a telepítést együtt helyezi át.

> **Az `OMNIROUTE_PLUGINS_DIR` nem azonos az `OMNIROUTE_PLUGIN_PATH` változóval.** Az utóbbit csak
> a CLI parancsbővítmény-betöltője (`bin/cli/plugins.mjs`) olvassa az `omniroute-cmd-*` npm
> csomagok megtalálásához, amelyek `omniroute` alparancsokat adnak hozzá — nincs hatással az itt
> ismertetett futásidejű szkennerre. Erről az oldalról lásd a [PLUGINS.md](./PLUGINS.md) fájlt.

### Egyéni piactéri nyilvántartás URL-je

A piactér katalógusának forrása a `pluginMarketplaceUrl` beállításból származik
(a `src/lib/plugins/marketplace.ts` a `settings.pluginMarketplaceUrl` értéket olvassa).
Ha egy `http(s)` URL-re van beállítva, a `listMarketplacePlugins()` lekéri ezt az
URL-t, és vagy egy felső szintű, bejegyzéseket tartalmazó JSON-tömböt, vagy egy
`plugins` tömböt tartalmazó objektumot fogad el; a karakterlánc típusú `name`
mezővel nem rendelkező bejegyzéseket kiszűri. Ha nincs beállítva (vagy ha a
lekérés meghiúsul az SSRF-védelem miatt / hibás választ ad), a beépített kezdeti
nyilvántartást használja.

Az irányítópult „Piactér” lapján található egy mező ehhez az URL-hez (az értéket
a `GET /api/settings` végpontról olvassa vissza).

> Megvalósítási megjegyzés: az irányítópult „Mentés” művelete a
> `pluginMarketplaceUrl` értéket küldi el a `PATCH /api/settings` végpontnak. A
> dokumentum írásakor ez a kulcs nincs deklarálva az `updateSettingsSchema`
> sémában (`src/shared/validation/settingsSchemas.ts`), ezért ellenőrizze az érték
> megőrzését az Ön kiadásában, mielőtt támaszkodna rá — az **olvasási** útvonal
> (`getSettings()` → `listMarketplacePlugins()`) figyelembe veszi a kulcsot, amint
> az szerepel a beállítástárban.

## Biztonság

### Útvonalszint — csak loopback

A bővítmények kódot futtatnak létrehozott gyermekfolyamatokban, ezért a teljes `/api/plugins`
felület `LOCAL_ONLY` (1. szint) besorolású. A loopback-kényszerítés feltétel nélkül **minden**
hitelesítési ellenőrzés **előtt** lefut, így egy alagúton keresztül a gépre eljuttatott
kiszivárgott kezelési tokennel sem lehet bővítményt telepíteni, aktiválni vagy eltávolítani.
Lásd: [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) és
a Hard Rules #15 / #17 szabályt.

### A Marketplace-regisztráció SSRF-védelme

Az egyéni regisztrációs URL támadó által befolyásolható konfiguráció, ezért a lekérése előtt
a `listMarketplacePlugins()` két rétegen futtatja át:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - Elutasít mindent, ami nem `http:` / `https:`.
   - Elutasítja a szó szerinti privát/loopback/link-local/ULA-állomásokat (IPv4 **és** IPv6,
     beleértve az IPv4-leképezésű címeket is) a kanonikus `isPrivateHost`
     (`src/shared/network/outboundUrlGuard.ts`) használatával.
   - Feloldja mind az `A`, mind az `AAAA` rekordokat, és elutasítja az URL-t, ha **bármelyik**
     feloldott cím privát — ezzel megszünteti a nyilvános állomásnév → privát IP megkerülési lehetőséget.
   - **Zárt hibamóddal működik**: a DNS-feloldás sikertelensége elutasítja az URL-t.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`**
   (`src/shared/network/safeOutboundFetch.ts`): a lekérés időpontjában ismét alkalmazza a
   csak nyilvános URL-ekre vonatkozó védelmet, és **blokkolja az átirányításokat**
   (nincs nyilvános → privát `30x` átirányítási fordulat).

Egyik rétegen sem átmenő URL nem szakítja meg a kérést — a Marketplace csendben visszatér
a beépített seed-regisztrációhoz, és figyelmeztetést naplóz.

> Ezt a védelmet a #3774 PR-ban erősítették meg kifejezetten az A + AAAA feloldására és a
> kanonikus `isPrivateHost` használatára az IPv4-alapú ellenőrzés helyett.

### A bővítmények futtatásának elszigetelése

> **A bővítmények alapértelmezés szerint nincsenek sandboxban.** A gyermek egy közönséges Node.js
> folyamatként fut az OmniRoute felhasználójaként, VM-környezet és Node.js jogosultságjelzők
> nélkül, ezért a bővítménykód olvashat és írhat minden olyan fájlt, amelyhez az adott felhasználónak
> hozzáférése van, programokat futtathat, és elérheti a hálózatot. A `requires.permissions` csak azt
> határozza meg, hogy a gyermek mely környezeti változókat kapja meg; a többi jogosultság nincs
> érvényesítve. Az opcionális `PLUGIN_PERMISSION_MODEL_ENABLED` funkciójelző (alapértelmezés szerint
> kikapcsolva) minden bővítményt az adott jogosultságokból felépített Node.js jogosultsági modell alatt
> futtat, kivéve a `network` jogosultságot, amelyet a Node.js nem tud korlátozni (lásd:
> [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system)). Csak olyan bővítményeket telepítsen,
> amelyekben megbízik. Az alábbi folyamat-határ kezeli az összeomlásokat és a lefagyásokat; ez nem
> biztonsági határ.

- **Folyamat-elszigetelés** — a `loadPlugin()` (`src/lib/plugins/loader.ts`) minden bővítményt
  külön Node.js gyermekfolyamatban indít el, és IPC-n keresztül kommunikál vele.
  A hook-hívások időkorláttal rendelkeznek, amely `SIGTERM` → `SIGKILL` fokozatos kényszerítést alkalmaz.
- **Környezeti változók engedélyezési listája** — a gyermek csak a környezeti változók engedélyezett
  készletét kapja meg; a bővebb készlet csak akkor jár, ha a manifest kéri az `env` jogosultságot.
- **A telepítési forrás korlátozása** — a `POST /api/plugins` csak a bővítmények forráskönyvtárából
  olvas (lásd: „Telepítés helyi elérési útról”): az útvonalat `realpath` segítségével kanonizálja,
  szigorúan ezen a könyvtáron belül kell maradnia, és a rajta kívülre mutató szimbolikus hivatkozást
  tartalmazó forrásfát a rendszer még a másolás előtt elutasítja.
- **Elérési utak korlátozása** — a telepítés/frissítés/eltávolítás ellenőrzi, hogy a bővítmény
  könyvtára és a `manifest.main` a kezelt bővítménygyökéren **belülre** oldódik-e fel, még bármilyen
  másolás vagy rekurzív törlés előtt (védelmet nyújtva a módosított adatbázis-útvonalak és a
  `manifest.main` értékében szereplő `../` bejárás ellen). Az aktiválás a szimbolikus hivatkozásokat
  `realpath` segítségével oldja fel, és megtagadja a bővítménykönyvtáron kívülre mutató belépési pont
  betöltését.
- **Opcionális integritási rögzítés** — a manifest deklarálhat egy `integrity`
  (`sha256-<base64>`, SRI-formátum) mezőt. Ha jelen van, a betöltő betöltéskor ellenőrzi a belépési
  fájl hashét, és eltérés esetén megtagadja az aktiválást. Ez opcionális manipulációészlelés,
  **nem** biztonsági határ: nem korlátozza, hogy egy betöltött bővítmény mire képes.
- **Nincsenek ügyfél-hitelesítő adatok a hookokban** — az `onRequest`,
  `onResponse` és `onError` számára átadott környezetből eltávolításra kerülnek az
  `authorization`, `x-api-key`, `proxy-authorization` és `cookie` fejlécek, az API-kulcs rekordja
  pedig nem tartalmaz kulcsértéket (`redactPluginContext()` a `src/lib/plugins/hooks.ts` fájlban).

## Manifest (`plugin.json`)

`PluginManifestSchema` (`src/lib/plugins/manifest.ts`) által hitelesített:

| Mező               | Írja be        | Megjegyzések                                                               |
| ------------------ | -------------- | -------------------------------------------------------------------------- |
| `name`             | húr            | Kívánt; kebabtartó (`^[a-z0-9-]+$`), 1-100 karakter                        |
| `version`          | húr            | Kívánt; semver (`MAJOR.MINOR.PATCH`)                                       |
| `description`      | húr?           | ≤ 500 karakter                                                             |
| `author`           | húr?           | ≤ 200 karakter                                                             |
| `license`          | húr?           | Alapértelmezésben a `MIT`                                                  |
| `main`             | húr?           | Belépési fájl; alapértelmezés szerint `index.js`                           |
| `source`           | enum?          | `local` \| `marketplace` (alapértelmezett: `local`)                        |
| `tags`             | húr[]?         | Címkék keresése                                                            |
| `requires`         | objektum?      | `{ omniroute?, permissions[] }`                                            |
| `hooks`            | objektum?      | Booleans, amely deklarálja, hogy a beépülő modul mely horgokat tartalmazza |
| `skills`           | objektum[]?    | Választható készségdefiníciók                                              |
| `enabledByDefault` | logikai érték? | Automatikus aktiválás telepítéskor                                         |
| `configSchema`     | objektum?      | A konfigurációs mezők térképe (`string`/`number`/`boolean`/`select`)       |
| `integrity`        | húr?           | Opcionális `sha256-<base64>` belépőfájl tű                                 |

Az engedélyek a `network` / `file-read` / `file-write` / `env` / `exec` enumból származnak. Csak `env` van futásidejű hatása (kicsit nagyobb környezeti változók engedélyezési listája a gyermek számára); a többi nyilatkozat, és nem érvényesül.

## Életciklus folyamata

```
telepítés (POST /api/plugins, elérési út)
  → manifeszt ellenőrzése/érvényesítése → másolás az előkészítési területre → annak ellenőrzése, hogy a main a könyvtáron belül van
  → atomi átnevezés a ~/.omniroute/plugins/<name> helyre → adatbázissor beszúrása
  → onInstall meghívása → ha enabledByDefault: aktiválás

aktiválás (POST /api/plugins/{name}/activate)
  → realpath-alapú elérésiút-ellenőrzés → loadPlugin() (gyermekfolyamat indítása)
  → deklarált hookok regisztrálása → status = "active" → onActivate meghívása

deaktiválás (POST /api/plugins/{name}/deactivate)
  → onDeactivate meghívása (a regisztráció megszüntetése ELŐTT) → hookok regisztrációjának megszüntetése
  → gyermekfolyamat leállítása → status = "inactive"

eltávolítás (DELETE /api/plugins/{name})
  → deaktiválás, ha aktív → onUninstall meghívása
  → a bővítménykönyvtár elérésiút-ellenőrzött rekurzív törlése → adatbázissor törlése
```

Az `install` újbóli futtatása olyan könyvtáron, amelynek manifesztverziója **szigorúan
újabb** a telepített verziónál, automatikus frissítést végez (tiszta újratelepítés; a konfiguráció
visszaáll az alapértelmezett értékekre). Az azonos vagy régebbi verzió elutasításra kerül.

## Adatbázis

A `plugins` tábla (`076_create_plugins.sql` migráció):

| Oszlop          | Típus   | Megjegyzések                                             |
| --------------- | ------- | -------------------------------------------------------- |
| `id`            | TEXT PK | UUID                                                     |
| `name`          | TEXT    | Egyedi                                                   |
| `version`       | TEXT    | semver; alapértelmezett: `1.0.0`                         |
| `description`   | TEXT    | Opcionális                                               |
| `author`        | TEXT    | Opcionális                                               |
| `license`       | TEXT    | Alapértelmezett: `MIT`                                   |
| `main`          | TEXT    | Belépési fájl; alapértelmezett: `index.js`               |
| `source`        | TEXT    | Alapértelmezett: `local`                                 |
| `tags`          | TEXT    | JSON-tömb; alapértelmezett: `[]`                         |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error`         |
| `enabled`       | INT     | 0/1; alapértelmezett: 0                                  |
| `manifest`      | TEXT    | Teljes manifeszt JSON                                    |
| `config`        | TEXT    | JSON; alapértelmezett: `{}`                              |
| `config_schema` | TEXT    | JSON; alapértelmezett: `{}`                              |
| `hooks`         | TEXT    | A deklarált hooknevek JSON-tömbje; alapértelmezett: `[]` |
| `permissions`   | TEXT    | JSON-tömb; alapértelmezett: `[]`                         |
| `plugin_dir`    | TEXT    | Abszolút telepítési könyvtár                             |
| `error_message` | TEXT    | Akkor kerül beállításra, ha `status = "error"`           |
| `installed_at`  | TEXT    | `datetime('now')`                                        |
| `updated_at`    | TEXT    | `datetime('now')`                                        |
| `activated_at`  | TEXT    | Aktiváláskor kerül beállításra                           |

A bővítmények metrikáit és analitikai adatait további táblák követik nyomon
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## Műszerfal

A `/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) irányítópult oldala két lapot kínál:

- **Telepítve** — felsorolja a telepített beépülő modulokat a deklarált hookkal, egy activate/deactivate kapcsolóval, egy eltávolítás gombbal és egy "Beépülő modulok keresése" művelettel (`POST /api/plugins/scan`).
- **Piactér** — a `GET /api/plugins/marketplace` katalógusát jeleníti meg egy mezővel az egyéni URL beállításjegyzék beállításához.

Az oldalon mindig megjelenik egy figyelmeztetés, hogy a bővítmények a OmniRoute folyamat teljes jogosultságával futnak.

A beépülő modulonkénti konfigurációs oldal `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`) címen található.

## Lásd még

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  miért csak visszacsatolási címről érhető el az `/api/plugins` (1. szint)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — a kapcsolódó képességkeretrendszer
  (`src/lib/skills/`); a bővítmények képességeket deklarálhatnak a jegyzékfájljukban
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — eseményvezérelt kimenő
  integrációk
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  a `buildErrorBody()` minta, amelyet minden bővítmény-útvonal használ a hibaválaszokhoz
