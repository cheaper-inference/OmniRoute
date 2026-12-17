# Plugin Marketplace (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **Tõe allikas:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`,
> `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`),
> `src/app/api/plugins/` ja
> `src/app/(dashboard)/dashboard/plugins/`

OmniRoute sisaldab WordPressi-laadset pluginate süsteemi. Pluginad on iseseisvad
kataloogid — igaühes `plugin.json` manifest ja sisenemisfail — mis haakuvad
päringutorustikuga (`onRequest` / `onResponse` / `onError`) ning
elutsükli sündmustega (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`).

**Pluginate turg** on selle süsteemi peale ehitatud avastamiskiht. See
avab sirvitava installitavate pluginate kataloogi. Vaikimisi on kataloog väike
sisseehitatud algregister; operaator võib suunata selle kohandatud kaugregistri
URL-ile, mille korral muudab päringu turvalisemaks DNS-i lahendav SSRF-kaitse
(vt [Turvalisus](#security)).

Iga plugina marsruut on **ainult loopbacki kaudu ligipääsetav** (1. tase —
`LOCAL_ONLY`): pluginad laadivad ja käivitavad koodi alamprotsessides, mistõttu
marsruudid ei ole autentimisest sõltumata mitte-loopbacki päritolust
ligipääsetavad. Vt
[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## Kuidas see sobib Together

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

- **Registrikiht** — `src/lib/plugins/marketplace.ts`: loetleb/otsib kataloogi, naases seemneregistrisse iga tõrke korral.
- **Elutsükli kiht** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): installimine, uuendamine, aktiveerimine, deaktiveerimine, desinstallimine, skannimine, käivituslaadimine.
- **Ilmne kiht** — `src/lib/plugins/manifest.ts`: Zod skeemi + vaikeseaded `plugin.json` jaoks.
- **Skänner** — `src/lib/plugins/scanner.ts`: avastab pistikprogrammide kataloogi alt kettalt pluginad.
- **Laadija** — `src/lib/plugins/loader.ts`: loob iga pistikprogrammi eraldi Node.js alamprotsessina ja vahendab kõnesid IPC kaudu. Laps ei ole liivakast (vt allpool "Plugina täitmise isoleerimine").

## Turuplatsi kataloog

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) tagastab loendi
`MarketplaceEntry` objektidest:

| Väli          | Tüüp     | Märkused                                      |
| ------------- | -------- | --------------------------------------------- |
| `name`        | string   | kebab-case-vormingus pistikprogrammi nimi     |
| `version`     | string   | semver                                        |
| `description` | string   | Lühikokkuvõte                                 |
| `author`      | string   | Autor / organisatsioon                        |
| `license`     | string   | SPDX-stiilis litsentsi ID                     |
| `downloadUrl` | string   | Lähtekoodi allalaadimise URL (võib olla tühi) |
| `repository`  | string?  | Valikuline hoidla URL                         |
| `tags`        | string[] | Otsingu-/filtreerimissildid                   |
| `downloads`   | number   | Allalaadimiste arv                            |
| `rating`      | number   | 0–5                                           |
| `verified`    | boolean  | Kas kirje on märgitud kontrollituks           |
| `lastUpdated` | string   | ISO-laadne kuupäevastring                     |

Kui kohandatud registri URL-i pole seadistatud, kasutatakse kataloogina sisseehitatud
`SEED_REGISTRY`-t (praegu `request-logger`, `rate-limiter`, `cost-tracker` ja
`theme-manager`). Algregister on alati saadaval — kui seadistatud kaugregister
pole kättesaadav, tagastab muu kui `200` oleku või tundmatu kehaga vastuse,
logib `listMarketplacePlugins()` hoiatuse ja kasutab algloendit.

> Märkus: turuplatsi **kataloog** (sirvimine/otsing) on täielikult ühendatud, kuid
> ühe klõpsuga turuplatsilt **installimine** pole veel rakendatud — turuplatsi kirje
> nupp „Installi“ kuvab praegu teate „peagi saadaval“. Praegu toimub installimine
> kohaliku tee installivoo (`POST /api/plugins`) ja kettalt tuvastamise
> (`POST /api/plugins/scan`) kaudu.

## REST API

Kõik lõpp-punktid nõuavad halduse autentimist (`requireManagementAuth`) **ja on
ainult loopback-liidese kaudu kättesaadavad** — `/api/plugins` ja
`/api/plugins/` on loetletud jaotises
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`).

| Lõpp-punkt                         | Meetod | Kirjeldus                                                                         |
| ---------------------------------- | ------ | --------------------------------------------------------------------------------- |
| `/api/plugins`                     | GET    | Installitud pluginate loetlemine (valikuline `?status=` filter)                   |
| `/api/plugins`                     | POST   | Plugina installimine pluginate lähtekoodide kataloogist                           |
| `/api/plugins/scan`                | POST   | Pluginate kataloogi skannimine ja uute pluginate registreerimine                  |
| `/api/plugins/marketplace`         | GET    | Turu kataloogi kirjete loetlemine                                                 |
| `/api/plugins/marketplace/install` | POST   | Turuplugina installimine nime (+ versiooni) järgi                                 |
| `/api/plugins/[name]`              | GET    | Installitud plugina üksikasjade hankimine                                         |
| `/api/plugins/[name]`              | DELETE | Plugina desinstallimine                                                           |
| `/api/plugins/[name]/activate`     | POST   | Aktiveerimine (laadimine + hook'ide registreerimine)                              |
| `/api/plugins/[name]/deactivate`   | POST   | Inaktiveerimine (`onDeactivate` käivitamine, hook'ide registreeringu tühistamine) |
| `/api/plugins/[name]/config`       | GET    | Plugina konfiguratsiooni + konfiguratsiooniskeemi hankimine                       |
| `/api/plugins/[name]/config`       | PUT    | Plugina konfiguratsiooni uuendamine (skeemi alusel valideerituna)                 |

`GET /api/plugins` `status`-filter aktsepteerib üht järgmistest väärtustest:
`installed` / `active` / `inactive` / `error`. Sobimatu väärtus tagastab
`400`.

### Installitud pluginate loetlemine

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### Installimine kohalikult teelt

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` peab olema **absoluutne** tee kataloogi, mis asub **pluginate
lähtekoodide kataloogis**: plugina juure kõrval asuv `plugin-sources`, seega
vaikimisi `~/.omniroute/plugin-sources/` või `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/`,
kui see muutuja on määratud (`getPluginSourcesDir()` failis
`src/lib/plugins/installSource.ts`). Kopeerige või kloonige plugin esmalt sinna. Installimine
keeldutakse, tagastades `400`, kui tee sisaldab `..` või nullbaidi, asub
väljaspool seda kataloogi, lahendub sümbollingi kaudu sellest väljapoole,
sisaldab sümbollinki, mille sihtkoht asub sellest väljaspool, või kui kataloogi
ei ole olemas. Lähtekoodide kataloog peab sisaldama kehtivat `plugin.json`-i
(või olema selle vanemkataloog). Edu korral on vastus `201` ja see sisaldab
installitud plugina rida.

Erinevalt teistest pluginate marsruutidest nõuab see halduse mandaati (töölaua
seanssi või manage-ulatusega API-võtit) isegi siis, kui sisselogimine on keelatud
(`requireLogin=false`): koodi installimine ei ole kunagi anonüümne toiming.
Sama kehtib ka `POST /api/plugins/marketplace/install` kohta (keha `{ "name": "<plugin>" }`).

### Turu sirvimine

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### Allkirjastatud installimine (valikuline)

Funktsioonilipu `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` taga (vaikimisi välja
lülitatud) installib `POST /api/plugins/marketplace/install` ainult **ametlikust
allkirjastatud registrist**. Kui lipp on välja lülitatud, ei rakendu allolev
miski ja algne leping (sh kohandatud registri URL) jääb muutumatuks.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

`version` on selles režiimis nõutav. Sammud asuvad kõik kataloogis `src/lib/plugins/`:

1. Registri ja selle eraldiseisva allkirja toomine (`marketplace.ts`), kasutades
   `safeOutboundFetch`-i koos `public-only`-kaitse, ajalõppude ja suurusepiirangutega.
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) kontrollib Ed25519
   allkirja vastuvõetud **täpsete baitide** üle mis tahes hetkel usaldatud võtmega
   ning parsib need alles seejärel suletud Zodi skeemi abil: HTTPS-i allalaadimise
   URL, iga paketi kohustuslik SHA-256, unikaalne nime ja versiooni kombinatsioon
   ning `issuedAt` / `expiresAt` ajavahemik, mis peab sisaldama praegust aega.
3. Täpset `name` + `version` kombinatsiooni otsitakse kinnitatud registrist.
4. Pakett laaditakse alla ja `verifyMarketplaceArchive()` võrdleb selle SHA-256
   räsi allkirjastatud registris loetletud kokkuvõttega.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) pakib samad baidid lahti
   privaatsesse ajutisse kataloogi. See kirjutab ainult tavalisi faile ja
   katalooge ning keeldub linkidest, absoluutsetest või `..`-teedest,
   kaldkriipsudest, NUL-baitidest, duplikaatsetest teedest, rohkem kui 2000
   kirjest ja rohkem kui 50 MiB lahtipakitud andmetest. Arhiiv peab sisaldama
   täpselt üht `plugin.json`-i juurkataloogis või ühe kataloogitaseme võrra
   allpool ning selle `name` ja `version` peavad võrduma allkirjastatud kirjega.
6. Alles seejärel kutsutakse välja `pluginManager.install()`, kasutades
   ekstraktitud kataloogi. See hõlmab ka juba installitud plugina uuendamise teed.

Kontrollisammu ebaõnnestumine tõstab `MarketplaceIntegrityError`-i enne manageri
väljakutsumist, mistõttu installitud plugin ja selle registreeritud versioon
jäävad endiseks. `pluginManager.install()`-i tõstatatud viga järgib manageri
olemasolevat käitumist ja võib jätta plugina registreerituks. Kontrollimise
ebaõnnestumise vastus on fikseeritud sõnumiga (`400` kontrollimise
ebaõnnestumine, `404` tundmatu nime ja versiooni kombinatsioon, `502`
registri või paketi kättesaamatus, `503` konfigureerimata), kus ebaõnnestunud
samm on väljal `error.reason`; ülesvoolu hoste, teid ja virnajälgi ei tagastata.
**Allkirjastatud režiimi ebaõnnestumine ei luba kunagi allkirjastamata installimist**:
see režiim ei loe seadet `pluginMarketplaceUrl` üldse.

#### Mida omanik peab enne lipu sisselülitamist esitama

Usaldusankur on `OFFICIAL_MARKETPLACE_TRUST` failis
`src/lib/plugins/marketplaceIntegrity.ts`. See tarnitakse **tühjana**:

- `keys`: ametlik(ud) Ed25519 avalik(ud) võti(võtmed), base64 SPKI-DER või PEM. Võtme
  roteerimiseks lisage uus võti ja määrake vanale kattuvusperioodiks `notAfter`;
  kasutuselt kõrvaldatud ja vigased võtmed jäetakse vahele. Hoidlas tohivad olla
  ainult avalikud võtmed.
- `indexUrl` ja `signatureUrl`: indeksi JSON-i ja selle eraldiseisva allkirja
  HTTPS-URL-id (base64 Ed25519 täpselt indeksi baitide kohta).

Kuni mõni neist on tühi, põhjustab lipu lubamine iga installimise nurjumise
olekuga `503` ("not configured"): lippu ei saa kasutada millestki
möödahiilimiseks.

#### Kohandatud registrid (tulevane samm)

Allkirjastatud kontrollimine hõlmab ainult ametlikku indeksit. Operaatori valitud
võtmega allkirjastatud kohandatud register on eraldi hilisem samm: see lisaks
teise `MarketplaceTrustSource`-i (indeksi URL, allkirja URL, võtmed), mis
valitakse installipäringu selgesõnalise välja abil. Laienduspunkti on kirjeldatud
failis `marketplaceIntegrity.ts`; seda pole rakendatud ning seadistust
`pluginMarketplaceUrl` ei käsitleta kunagi usaldusallikana.

### Plugina konfiguratsiooni uuendamine

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` valideerib keha plugina manifestis deklareeritud `configSchema`
vastu, kasutades funktsiooni `validatePluginConfig()` failist
`src/lib/plugins/manifest.ts`: iga võti peab olema skeemis deklareeritud, väärtused
peavad vastama deklareeritud tüübile, väljad `number` arvestavad väärtustega
`min`/`max` ning väljad `select` peavad vastama deklareeritud väärtusele `enum`.
Iga rikkumise korral tagastatakse `400` ja midagi ei salvestata. Pluginil, mis ei
deklareeri `configSchema`-i, pole seadistatavaid võtmeid, mistõttu päring lükatakse
tagasi olekuga `400` ("Plugin ei deklareeri ühtegi seadistatavat võtit").

## Konfiguratsioon

### Pluginate kataloog

Pluginad asuvad OmniRoute'i andmekataloogis:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (või mis tahes fail, millele manifest.main osutab)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) määrab selle kataloogi
kolmes etapis:

1. **`OMNIROUTE_PLUGINS_DIR`**, kui see on määratud — kasutatakse muutmata kujul sõltumata `HOME` väärtusest. See on
   selgesõnaline seadistus Docker/K8s-i jaoks, kus pluginate kataloogipuu on bind-mount'itud teele,
   millel pole tavaliselt konteineri kodukataloogiga mingit seost (#11827).
2. `<home>/.omniroute/plugins`, kus `<home>` pärineb keskkonnamuutujatest `HOME` / `USERPROFILE`.
3. `/tmp/.omniroute/plugins`, kui protsess ei ekspordi üldse kodukataloogi.

Määratud kataloog logitakse käivitamisel üks kord sündmusena `scanner.dir_resolved`, nimetades
valituks osutunud sisendi (`OMNIROUTE_PLUGINS_DIR`, `home` või `no-home-fallback`) — nii annab
vaikselt 3. etapile langev tõmmis sellest teada, selle asemel et teatada ainult tühjast pluginate loendist.
`POST /api/plugins/scan` leiab sealt kõik alamkataloogid, mis sisaldavad kehtivat
faili `plugin.json`, ja registreerib need; sama kataloog on juur, kuhu
`pluginManager.install()` pluginad kopeerib, seega teisaldab ülekirjutus nii tuvastamise kui ka
installimise.

> **`OMNIROUTE_PLUGINS_DIR` ei ole `OMNIROUTE_PLUGIN_PATH`.** Viimast loeb ainult
> CLI käsupluginate laadija (`bin/cli/plugins.mjs`), et leida `omniroute-cmd-*` npm-i
> pakette, mis lisavad `omniroute` alamkäske — see ei mõjuta siin kirjeldatud käitusaegset skannerit.
> Selle kohta vaadake [PLUGINS.md](./PLUGINS.md).

### Kohandatud turuplatsi registri URL

Turuplatsi kataloogi allikat loetakse sättest `pluginMarketplaceUrl`
(`src/lib/plugins/marketplace.ts` loeb väärtust `settings.pluginMarketplaceUrl`). Kui
selle väärtuseks on määratud `http(s)` URL, hangib `listMarketplacePlugins()` selle URL-i ja aktsepteerib
kas tipptaseme JSON-kirjete massiivi või objekti, millel on massiiv `plugins`;
kirjed, millel puudub string-tüüpi `name`, filtreeritakse välja. Kui väärtus on määramata (või kui päring
ei läbi SSRF-kaitset / tagastab sobimatu vastuse), kasutatakse sisseehitatud algregistrit.

Töölaua vahekaart „Turuplats” sisaldab selle URL-i välja (loetakse tagasi lõpp-punktist
`GET /api/settings`).

> Teostuse märkus: töölaua toiming „Salvesta” saadab väärtuse
> `pluginMarketplaceUrl` lõpp-punktile `PATCH /api/settings`. Kirjutamise ajal ei ole see
> võti deklareeritud skeemis `updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`), seega kontrollige enne sellele lootmist oma
> väljalaskes väärtuse püsimist — **lugemistee** (`getSettings()` →
> `listMarketplacePlugins()`) arvestab võtmega, kui see on sätete
> hoidlas olemas.

## Turvalisus

### Marsruudi tase — ainult loopback

Pluginad käivitavad koodi loodud alamprotsessides, seega kogu `/api/plugins`
liides on liigitatud `LOCAL_ONLY` (tase 1). Loopback-jõustamine toimub alati
**enne** mis tahes autentimiskontrolli, nii et isegi tunneli kaudu masinasse
jõudev lekkinud haldustoken ei saa pluginat installida, aktiveerida ega
desinstallida. Vt [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) ja
Hard Rules #15 / #17.

### Marketplace'i registri SSRF-kaitse

Kohandatud registri URL-i saab ründaja mõjutada, seega käivitab
`listMarketplacePlugins()` enne selle toomist URL-i läbi kahe kihi:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - Lükkab tagasi kõik, mis ei ole `http:` / `https:`.
   - Lükkab tagasi sõnasõnalised privaat-, loopback-, link-local- ja ULA-hostid (IPv4 **ja** IPv6,
     sealhulgas IPv4-ga vastendatud aadressid), kasutades kanoonilist `isPrivateHost`-i
     (`src/shared/network/outboundUrlGuard.ts`).
   - Lahendab nii `A` kui ka `AAAA` kirjed ja lükkab tagasi URL-i, kui **mis tahes** lahendatud
     aadress on privaatne — see sulgeb avaliku hostinime → privaatse IP-aadressi möödahiilimise.
   - **Keeldub vaikimisi**: DNS-i lahendamise tõrge lükkab URL-i tagasi.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`**
   (`src/shared/network/safeOutboundFetch.ts`): rakendab toomise ajal avalike
   aadressidega piirduva URL-kontrolli uuesti ja **blokeerib ümbersuunamised**
   (avalik → privaatne `30x`-üleminek puudub).

URL, mis kummagi kihi läbimist ei läbi, ei katkesta päringut — marketplace
langeb vaikselt tagasi sisseehitatud algregistrile ja logib hoiatuse.

> Seda kaitset tugevdati PR #3774 raames spetsiaalselt selleks, et lahendada A + AAAA
> kirjed ja kasutada IPv4-põhise kontrolli asemel kanoonilist `isPrivateHost`-i.

### Pluginate käivitamise isoleerimine

> **Pluginad ei ole vaikimisi liivakastis.** Alamprotsess on tavaline Node.js-i
> protsess, mis töötab OmniRoute'i kasutajana, ilma VM-konteksti ja Node.js-i
> õiguste lippudeta, seega saab plugina kood lugeda ja kirjutada kõiki faile,
> millele sellel kasutajal on juurdepääs, käivitada programme ja kasutada
> võrku. `requires.permissions` määrab ainult selle, millised
> keskkonnamuutujad alamprotsessile edastatakse; muid õigusi ei jõustata.
> Valikuline `PLUGIN_PERMISSION_MODEL_ENABLED`-i funktsioonilipp (vaikimisi
> välja lülitatud) käivitab iga plugina nende õiguste põhjal loodud Node.js-i
> õigustemudeli all, välja arvatud `network`, mida Node.js piirata ei saa (vt
> [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system)). Installige ainult
> pluginaid, mida usaldate. Allpool kirjeldatud protsessipiir isoleerib
> kokkujooksmised ja hangumised; see ei ole turvapiir.

- **Protsesside isoleerimine** — `loadPlugin()` (`src/lib/plugins/loader.ts`) käivitab
  iga plugina eraldi Node.js-i alamprotsessis ja suhtleb IPC kaudu.
  Hook-kutsetel on ajalõpp koos eskaleerimisega `SIGTERM` → `SIGKILL`.
- **Keskkonnamuutujate lubatud loend** — alamprotsess saab ainult lubatud
  keskkonnamuutujate hulga; laiem hulk antakse ainult siis, kui manifest taotleb
  `env`-õigust.
- **Installiallika piiramine** — `POST /api/plugins` loeb ainult pluginate
  allikate kataloogist (vt „Installimine kohalikult teelt”): tee kanooniseeritakse
  `realpath`-iga, see peab jääma rangelt selle kataloogi sisse ning sümboolset
  linki sisaldav allikapuu, mis sellest väljapoole viib, lükatakse enne kopeerimist
  tagasi.
- **Teede piiramine** — installimine, uuendamine ja desinstallimine kontrollivad,
  et plugina kataloog ja `manifest.main` lahenduksid enne mis tahes kopeerimist
  või rekursiivset kustutamist hallatava pluginate juurkataloogi **sisse**
  (kaitse muudetud andmebaasiteede ja `manifest.main`-is oleva `../` läbimise vastu).
  Aktiveerimisel lahendatakse sümboolsed lingid `realpath`-iga ja keeldutakse
  laadimast sisenemispunkti, mis plugina kataloogist välja viib.
- **Valikuline tervikluse kinnitus** — manifest võib deklareerida välja
  `integrity` (`sha256-<base64>`, SRI-vorming). Kui see on olemas, kontrollib
  laadija laadimise ajal sisenemisfaili räsi ja keeldub mittevastavuse korral
  aktiveerimast. See on valikuline manipuleerimise tuvastus, **mitte turvapiir**:
  see ei piira laaditud plugina tegevust.
- **Kliendi identimisteave hook'ides puudub** — `onRequest`-ile,
  `onResponse`-ile ja `onError`-ile edastatav kontekst sisaldab eemaldatud
  `authorization`, `x-api-key`, `proxy-authorization` ja `cookie` päiseid ning
  API võtme kirje ei sisalda võtme väärtust
  (`redactPluginContext()` failis `src/lib/plugins/hooks.ts`).

## Manifest (`plugin.json`)

Kinnitanud `PluginManifestSchema` (`src/lib/plugins/manifest.ts`):

| Väli               | Tüüp        | Märkmed                                                                   |
| ------------------ | ----------- | ------------------------------------------------------------------------- |
| `name`             | string      | Nõutav; kebabikarp (`^[a-z0-9-]+$`), 1–100 tähemärki                      |
| `version`          | string      | Nõutav; semver (`MAJOR.MINOR.PATCH`)                                      |
| `description`      | string?     | ≤ 500 tähemärki                                                           |
| `author`           | string?     | ≤ 200 tähemärki                                                           |
| `license`          | string?     | Vaikimisi `MIT`                                                           |
| `main`             | string?     | sisestusfail; vaikimisi `index.js`                                        |
| `source`           | enum?       | `local` \| `marketplace` (vaikimisi `local`)                              |
| `tags`             | string[]?   | Otsi silte                                                                |
| `requires`         | objekt?     | `{ omniroute?, permissions[] }`                                           |
| `hooks`            | objekt?     | Booleanid, mis deklareerivad, millised konksud pistikprogrammi rakendavad |
| `skills`           | objekt[]?   | Valikulised oskuste määratlused                                           |
| `enabledByDefault` | tõeväärtus? | Automaatne aktiveerimine installimisel                                    |
| `configSchema`     | objekt?     | Konfiguratsiooniväljade kaart (`string`/`number`/`boolean`/`select`)      |
| `integrity`        | string?     | Valikuline `sha256-<base64>` sisestusfaili tihvt                          |

Õigused saadakse loendist `network` / `file-read` / `file-write` / `env` / `exec`. Ainult `env` on käitusaegne efekt (lapse jaoks veidi suurem keskkonnamuutuja lubade loend); teised on deklaratsioonid ja neid ei täideta.

## Elutsükli voog

```
install (POST /api/plugins, tee)
  → manifesti skannimine/valideerimine → kopeerimine ettevalmistusalasse → kontroll, et main asuks kataloogis
  → atomaarne ümbernimetamine asukohta ~/.omniroute/plugins/<name> → rea lisamine andmebaasi
  → onInstall käivitamine → kui enabledByDefault: aktiveerimine

activate (POST /api/plugins/{name}/activate)
  → realpath-i põhine kataloogis püsimise kontroll → loadPlugin() (alamprotsessi käivitamine)
  → deklareeritud hook'ide registreerimine → status = "active" → onActivate käivitamine

deactivate (POST /api/plugins/{name}/deactivate)
  → onDeactivate käivitamine (ENNE registreeringute eemaldamist) → hook'ide registreeringute eemaldamine
  → alamprotsessi lõpetamine → status = "inactive"

uninstall (DELETE /api/plugins/{name})
  → kui aktiivne, siis deaktiveerimine → onUninstall käivitamine
  → kontrollitud kataloogikuuluvusega pluginakataloogi rekursiivne kustutamine → andmebaasirea kustutamine
```

Käsu `install` korduv käivitamine kataloogi jaoks, mille manifesti versioon on installitud versioonist **rangelt
uuem**, teeb automaatse versiooniuuenduse (puhas uuesti installimine; konfiguratsioon lähtestatakse
vaikeväärtustele). Sama või vanem versioon lükatakse tagasi.

## Andmebaas

Tabel `plugins` (migratsioon `076_create_plugins.sql`):

| Veerg           | Tüüp    | Märkused                                                   |
| --------------- | ------- | ---------------------------------------------------------- |
| `id`            | TEXT PK | UUID                                                       |
| `name`          | TEXT    | Unikaalne                                                  |
| `version`       | TEXT    | semver; vaikimisi `1.0.0`                                  |
| `description`   | TEXT    | Valikuline                                                 |
| `author`        | TEXT    | Valikuline                                                 |
| `license`       | TEXT    | Vaikimisi `MIT`                                            |
| `main`          | TEXT    | Käivitusfail; vaikimisi `index.js`                         |
| `source`        | TEXT    | Vaikimisi `local`                                          |
| `tags`          | TEXT    | JSON-massiiv; vaikimisi `[]`                               |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error`           |
| `enabled`       | INT     | 0/1; vaikimisi 0                                           |
| `manifest`      | TEXT    | Täielik manifest JSON-vormingus                            |
| `config`        | TEXT    | JSON; vaikimisi `{}`                                       |
| `config_schema` | TEXT    | JSON; vaikimisi `{}`                                       |
| `hooks`         | TEXT    | Deklareeritud hook'ide nimede JSON-massiiv; vaikimisi `[]` |
| `permissions`   | TEXT    | JSON-massiiv; vaikimisi `[]`                               |
| `plugin_dir`    | TEXT    | Absoluutne installikataloog                                |
| `error_message` | TEXT    | Määratakse, kui `status = "error"`                         |
| `installed_at`  | TEXT    | `datetime('now')`                                          |
| `updated_at`    | TEXT    | `datetime('now')`                                          |
| `activated_at`  | TEXT    | Määratakse aktiveerimisel                                  |

Pluginate mõõdikuid/analüütikat jälgitakse täiendavates tabelites
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## Armatuurlaud

Armatuurlaua lehel aadressil `/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) on kaks vahekaarti.

- **Paigaldatud** — loetleb installitud pistikprogrammid koos nende deklareeritud konksude, activate/deactivate lüliti, desinstallimisnupu ja toiminguga "Otsi pluginaid" (`POST /api/plugins/scan`).
- **Turg** — näitab kataloogi `GET /api/plugins/marketplace` -st koos väljaga kohandatud registri URL määramiseks.

Lehel kuvatakse alati hoiatus, et pistikprogrammid töötavad OmniRoute protsessi kõigi õigustega.

Pluginapõhine konfiguratsioonileht asub aadressil `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`).

## Vaata ka

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  miks `/api/plugins` on juurdepääsetav ainult loopback-liidese kaudu (1. tase)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — seotud oskuste raamistik
  (`src/lib/skills/`); pluginad võivad oma manifestis oskusi deklareerida
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — sündmuspõhised väljaminevad
  integratsioonid
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  muster `buildErrorBody()`, mida iga plugina marsruut veavastuste jaoks kasutab
