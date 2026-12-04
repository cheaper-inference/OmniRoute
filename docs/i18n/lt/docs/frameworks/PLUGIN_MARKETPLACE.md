# Plugin Marketplace (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **Tiesos šaltinis:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`, `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`), `src/app/api/plugins/` ir `src/app/(dashboard)/dashboard/plugins/`

OmniRoute pristato „WordPress“ stiliaus papildinių sistemą. Įskiepiai yra savarankiški katalogai — kurių kiekvienas turi `plugin.json` manifestą ir įvesties failą —, kurie prisijungia prie užklausų konvejerio (`onRequest` / `onResponse` / `onError`) ir gyvavimo ciklo įvykių (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`).

The** Papildinių prekyvietė** yra atradimo sluoksnis ant tos sistemos. Atskleidžiamas naršomas įdiegiamų papildinių katalogas. Pagal numatytuosius nustatymus katalogas yra nedidelis integruotas sėklų registras; operatorius gali nukreipti jį į pasirinktinį nuotolinį registrą URL, tokiu atveju gavimą sustiprina DNS sprendžianti SSRF apsauga (žr. [Sauga](#security) ).

Kiekvienas papildinio maršrutas yra** tik grįžtamasis ryšys** (1 pakopa — `LOCAL_ONLY`): įskiepiai įkelia ir vykdo kodą antriniuose procesuose, todėl maršrutai nepasiekiami iš neciklinės kilmės, nepaisant autentifikavimo. Žiūrėkite [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## Kaip tai tinka Together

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

- **Registro sluoksnis** — `src/lib/plugins/marketplace.ts`: išvardija / ieško kataloge ir grįžta į sėklų registrą dėl bet kokių gedimų.
- **Gyvenimo ciklo sluoksnis** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): įdiegti, atnaujinti, suaktyvinti, išjungti, pašalinti, nuskaityti, paleisties įkėlimas.
- **Akivaizdus sluoksnis** — `src/lib/plugins/manifest.ts`: Zod schema + numatytieji `plugin.json` nustatymai.
- **Skaitytuvas** — `src/lib/plugins/scanner.ts`: aptinka papildinius diske pagal papildinių katalogą.
- **Krautuvas** — `src/lib/plugins/loader.ts`: sukuria kiekvieną papildinį atskirame Node.js antriniame procese ir tarpininkai sujungia skambučius per IPC. Vaikas nėra smėlio dėžė (žr. toliau „Įskiepių vykdymo izoliavimas“).

## Prekyvietės katalogas

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) grąžina
`MarketplaceEntry` objektų sąrašą:

| Laukas        | Tipas    | Pastabos                                      |
| ------------- | -------- | --------------------------------------------- |
| `name`        | string   | kebab-case formato papildinio pavadinimas     |
| `version`     | string   | semver                                        |
| `description` | string   | Trumpa santrauka                              |
| `author`      | string   | Autorius / organizacija                       |
| `license`     | string   | SPDX formato licencijos identifikatorius      |
| `downloadUrl` | string   | Šaltinio atsisiuntimo URL (gali būti tuščias) |
| `repository`  | string?  | Pasirinktinis saugyklos URL                   |
| `tags`        | string[] | Paieškos / filtravimo žymos                   |
| `downloads`   | number   | Atsisiuntimų skaičius                         |
| `rating`      | number   | 0–5                                           |
| `verified`    | boolean  | Ar įrašas pažymėtas kaip patvirtintas         |
| `lastUpdated` | string   | Apytikslio ISO formato datos eilutė           |

Kai nepasirinktas pasirinktinio registro URL, naudojamas integruotas
`SEED_REGISTRY` katalogas (šiuo metu `request-logger`, `rate-limiter`, `cost-tracker` ir
`theme-manager`). Pradinis registras pasiekiamas visada — jei sukonfigūruotas nuotolinis
registras nepasiekiamas, grąžina ne `200` būseną arba neatpažįstamo formato
turinį, `listMarketplacePlugins()` užregistruoja įspėjimą ir grįžta prie pradinio sąrašo.

> Pastaba: prekyvietės **katalogas** (naršymas / paieška) visiškai prijungtas prie sistemos, tačiau
> diegimas vienu spustelėjimu iš prekyvietės **katalogo** dar neįgyvendintas —
> valdymo skydelio mygtukas „Įdiegti“ prekyvietės įraše šiuo metu rodo pranešimą
> „netrukus“. Šiuo metu diegiama naudojant diegimo iš vietinio kelio procesą
> (`POST /api/plugins`) ir aptikimą diske (`POST /api/plugins/scan`).

## REST API

Visiems galiniams taškams reikalingas valdymo autentifikavimas (`requireManagementAuth`)** ir** yra tik grįžtamojo ryšio — `/api/plugins` ir `/api/plugins/` yra išvardyti `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`).

| Galutinis taškas                   | Metodas | Aprašymas                                                            |
| ---------------------------------- | ------- | -------------------------------------------------------------------- |
| `/api/plugins`                     | GET     | Įdiegtų papildinių sąrašas (pasirenkamas `?status=` filtras)         |
| `/api/plugins`                     | POST    | Įdiekite papildinį iš papildinio šaltinių katalogo                   |
| `/api/plugins/scan`                | POST    | Nuskaitykite įskiepių katalogą ir užregistruokite naujus papildinius |
| `/api/plugins/marketplace`         | GET     | Išvardykite prekyvietės katalogo įrašus                              |
| `/api/plugins/marketplace/install` | POST    | Įdiekite prekyvietės papildinį pagal pavadinimą (+ versija)          |
| `/api/plugins/[name]`              | GET     | Gaukite išsamią įdiegto papildinio informaciją                       |
| `/api/plugins/[name]`              | DELETE  | Pašalinkite papildinį                                                |
| `/api/plugins/[name]/activate`     | POST    | Suaktyvinti (įkelti + registro kabliukus)                            |
| `/api/plugins/[name]/deactivate`   | POST    | Išjungti (uždegti `onDeactivate`, išregistruoti kabliukus)           |
| `/api/plugins/[name]/config`       | GET     | Gaukite papildinio config + config schemą                            |
| `/api/plugins/[name]/config`       | PUT     | Atnaujinti papildinio konfigūraciją (patvirtinta pagal schemą)       |

Filtras `GET /api/plugins` `status` priima vieną iš `installed` / `active` / `inactive` / `error`. Netinkama reikšmė grąžina `400`.

### Įdiegtų priedų sąrašas

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### Įdiegti iš vietinio kelio

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` turi būti an** absoliutus** kelias į katalogą** įskiepių šaltinių kataloge** : `plugin-sources` šalia papildinio šaknies, taigi `~/.omniroute/plugin-sources/` pagal numatytuosius nustatymus arba `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` kai šis kintamasis nustatytas (`getPluginSourcesDir()` in `src/lib/plugins/installSource.ts`). Pirmiausia ten nukopijuokite arba klonuokite papildinį. Diegimas atmetamas naudojant `400` kai kelyje yra `..` arba nulinis baitas, jis yra už šio katalogo ribų, išsprendžiamas už jo ribų naudojant simbolinę nuorodą, yra simbolio nuoroda, kurios tikslas yra už jo ribų, arba kai katalogo nėra. Šaltinio kataloge turi būti galiojantis `plugin.json` (arba jis turi būti pirminis). Sėkmės atveju atsakymas yra `201` su įdiegto papildinio eilute.

Skirtingai nuo kitų įskiepių maršrutų, šiam reikalingas valdymo kredencialas (prietaisų skydelio seansas arba valdymo apimties API raktas), net kai prisijungimas išjungtas (`requireLogin=false`): kodo įdiegimas niekada nėra anoniminis veiksmas. Tas pats pasakytina ir apie `POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`).

### Naršykite turgavietėje

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### Diegimas pasirašytas (pasirinkimas)

Už `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` funkcijos vėliavėlės (pagal numatytuosius nustatymus išjungta) `POST /api/plugins/marketplace/install` diegia tik iš** oficialus pasirašytas indeksas** . Kai vėliavėlė išjungta, toliau niekas netaikomas, o pradinė sutartis (įskaitant pasirinktinį registrą URL) nesikeičia.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

Šiame režime reikalingas `version`. Žingsniai, visi `src/lib/plugins/`:

1. Gaukite indeksą ir jo atskirtą parašą (`marketplace.ts`, per `safeOutboundFetch` su `public-only` apsauga, skirtojo laiko ir dydžio ribos).
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) patikrina Ed25519 parašą per** tikslūs baitai** gauti su bet kuriuo šiuo metu patikimu raktu, ir tik tada analizuojami naudojant uždarą Zod schemą: HTTPS download URL, privalomas SHA-256 kiekvienam paketui, unikalus pavadinimas + versija ir `issuedAt` / `expiresAt` langas, kuriame turi būti dabartinis laikas.
3. Patikrintame rodyklėje suraskite tikslų `name` + `version`.
4. Atsisiųskite paketą ir `verifyMarketplaceArchive()` palygina savo SHA-256 su pasirašytų indeksų sąrašų santrauka.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) išpakuoja tuos pačius baitus į privatų sustojimo katalogą. Jis rašo tik įprastus failus ir katalogus ir atsisako nuorodų, absoliučių ar `..` takų, pasvirųjų brūkšnių, NUL baitų, kelių pasikartojančių, daugiau nei 2000 įrašų ir daugiau nei 50 išpakuotų MiB. Archyve turi būti tiksliai vienas `plugin.json`, esantis šaknyje arba vienu katalogu žemyn, kurio `name` ir `version` yra lygūs pasirašytam įrašui.
6. Tik tada iškviečiamas `pluginManager.install()` su ištrauktu katalogu. Tai apima jau įdiegto papildinio atnaujinimo kelią.

Patvirtinimo veiksmo gedimas padidina `MarketplaceIntegrityError` prieš pasiekiant valdytoją, todėl įdiegtas papildinys ir jo registruota versija lieka tokie, kokie buvo. `pluginManager.install()` iškelta klaida atitinka esamą valdytojo elgesį ir gali palikti papildinį užregistruotą. Atsakymas į patvirtinimo gedimą yra fiksuotas pranešimas (`400` patvirtinimo klaida, `404` nežinomas pavadinimas + versija, `502` indeksas arba paketas nepasiekiamas, `503` nesukonfigūruotas) su nesėkmingu žingsniu `error.reason`; prieš srovę esantys šeimininkai, takai ir krūvos pėdsakai niekada negrąžinami.** Pasirašyto režimo gedimas niekada neįgalina nepasirašyto diegimo** : šis režimas visiškai neskaito `pluginMarketplaceUrl` nustatymo.

#### Ką savininkas pateikia prieš įjungdamas vėliavą

Pasitikėjimo inkaras yra `OFFICIAL_MARKETPLACE_TRUST` in `src/lib/plugins/marketplaceIntegrity.ts`. Jis siunčia** tuščias** :

- `keys`: oficialus Ed25519 viešasis raktas (-ai), base64 SPKI-DER arba PEM. Norėdami pasukti, pridėkite naują raktą ir suteikite senajam `notAfter` persidengimo langui; nebenaudojami ir netinkamai suformuoti raktai praleidžiami. Saugyklai priklauso tik viešieji raktai.
- `indexUrl` ir `signatureUrl`: HTTPS URLs indekso JSON ir jo atskirto parašo (base64 Ed25519 per tikslius indekso baitus).

Nors bet kuris iš jų yra tuščias, įjungus vėliavėlę, kiekvienas diegimas nepavyksta naudojant `503` („nesukonfigūruota“): vėliava negali būti naudojama nieko apeiti.

#### Priskirti registrai (būsimas veiksmas)

Pasirašytas patvirtinimas apima tik oficialų indeksą. Pasirinktinis registras, pasirašytas operatoriaus pasirinktu raktu, yra atskiras, vėlesnis veiksmas: jame būtų pridėtas antrasis `MarketplaceTrustSource` (indeksas URL, parašas URL, raktai), pasirinktas pagal aiškų diegimo užklausos lauką. Išplėtimo taškas dokumentuojamas `marketplaceIntegrity.ts`; jis neįdiegtas, o `pluginMarketplaceUrl` nustatymas niekada nelaikomas pasitikėjimo šaltiniu.

### Atnaujinti papildinio konfigūraciją

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` patvirtina turinį pagal papildinio `configSchema` (deklaruotą manifeste) su `validatePluginConfig()` iš `src/lib/plugins/manifest.ts`: kiekvienas raktas turi būti deklaruotas schemoje, reikšmės turi atitikti deklaruotą tipą, `number` laukai turi atitikti `min`/`max`, o `select` laukai turi atitikti deklaruotą `enum`. Bet koks pažeidimas grąžina `400` ir nieko neišsaugoma. Papildinys, kuris deklaruoja, kad nėra `configSchema` neturi konfigūruojamų raktų, todėl užklausa atmetama naudojant `400` ("Papildinys nedeklaruoja jokių konfigūruojamų raktų").

## Konfigūracija

### Papildinių katalogas

Papildiniai laikomi OmniRoute duomenų kataloge:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (arba failas, į kurį nurodo manifest.main)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) šį katalogą nustato
trimis etapais:

1. **`OMNIROUTE_PLUGINS_DIR`**, jei nustatytas — naudojamas pažodžiui,
   neatsižvelgiant į `HOME` reikšmę. Tai aiški Docker/K8s parinktis, kai papildinių
   medis prijungiamas prie kelio, kuris paprastai neturi nieko bendra su konteinerio
   namų katalogu (#11827).
2. `<home>/.omniroute/plugins`, kur `<home>` gaunamas iš `HOME` / `USERPROFILE`
   aplinkos kintamųjų.
3. `/tmp/.omniroute/plugins`, kai procesas apskritai neeksportuoja namų katalogo.

Nustatytas katalogas vieną kartą paleidimo metu įrašomas į žurnalą kaip
`scanner.dir_resolved`, nurodant pasirinktą įvestį (`OMNIROUTE_PLUGINS_DIR`,
`home` arba `no-home-fallback`) — todėl atvaizdas, tyliai pasirinkęs 3 etapą, apie
tai praneša, užuot rodęs tik tuščią papildinių sąrašą.
`POST /api/plugins/scan` aptinka kiekvieną jame esantį pakatalogį, kuriame yra
tinkamas `plugin.json`, ir jį užregistruoja; tas pats katalogas yra šakninis
katalogas, į kurį `pluginManager.install()` kopijuoja papildinius, todėl pakeitus
katalogą kartu perkeliamos ir aptikimo, ir diegimo vietos.

> **`OMNIROUTE_PLUGINS_DIR` nėra `OMNIROUTE_PLUGIN_PATH`.** Pastarąjį nuskaito tik
> CLI komandų papildinių įkėliklis (`bin/cli/plugins.mjs`), kad rastų `omniroute-cmd-*`
> npm paketus, pridedančius `omniroute` antrines komandas — jis neturi jokios įtakos
> čia aprašytam vykdymo aplinkos skaitytuvui. Apie tai žr. [PLUGINS.md](./PLUGINS.md).

### Pasirinktinis prekyvietės registro URL

Prekyvietės katalogo šaltinis nuskaitomas iš `pluginMarketplaceUrl` nustatymo
(`src/lib/plugins/marketplace.ts` nuskaito `settings.pluginMarketplaceUrl`). Kai
nustatytas `http(s)` URL, `listMarketplacePlugins()` gauna duomenis iš to URL ir
priima arba aukščiausio lygio JSON įrašų masyvą, arba objektą su `plugins` masyvu;
įrašai, kurių `name` nėra eilutė, atmetami. Kai reikšmė nenustatyta (arba kai
užklausa nepraeina SSRF apsaugos / grąžina netinkamą atsakymą), naudojamas
integruotasis pradinis registras.

Valdymo skydelio kortelėje „Prekyvietė“ pateikiamas šio URL laukas (reikšmė
nuskaitoma iš `GET /api/settings`).

> Įgyvendinimo pastaba: valdymo skydelio veiksmas „Išsaugoti“ siunčia
> `pluginMarketplaceUrl` į `PATCH /api/settings`. Šio teksto rašymo metu šis
> raktas nėra deklaruotas `updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`), todėl prieš juo pasikliaudami
> savo laidoje patikrinkite, ar reikšmė išsaugoma — **skaitymo** kelias
> (`getSettings()` → `listMarketplacePlugins()`) atsižvelgia į šį raktą, kai jis
> yra nustatymų saugykloje.

## Saugumas

### Tik maršruto pakopos — kilpa

Papildiniai vykdo kodą sukurtuose antriniuose procesuose, todėl visas `/api/plugins` paviršius klasifikuojamas `LOCAL_ONLY` (1 pakopa). Atgalinis vykdymas vykdomas besąlygiškai** prieš** bet koks autentifikavimo patikrinimas, todėl nutekėjęs valdymo prieigos raktas, pasiekiantis langelį per tunelį, vis tiek negali įdiegti, suaktyvinti arba pašalinti papildinio. Žr. [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) ir griežtos taisyklės #15 / #17.

### Prekyvietės registro SSRF apsauga

Tinkintas registras URL yra konfigūracija, kurią gali paveikti užpuolikai, todėl prieš jį paimdamas `listMarketplacePlugins()` paleidžia jį per du sluoksnius:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - Atmeta viską, kas nėra `http:` / `https:`.
   - Atmeta pažodinius private/loopback/link-local/ULA pagrindinius kompiuterius (IPv4** ir** IPv6, įskaitant IPv4-mapped) per kanoninį `isPrivateHost` (`src/shared/network/outboundUrlGuard.ts`).
   - Išsprendžia** tiek** `A` ir `AAAA` įrašo ir atmeta, jei** bet koks** Išspręstas adresas yra privatus — uždarantis viešąjį pagrindinio kompiuterio pavadinimą → privatų IP apėjimą.
   - **Nepavyksta uždaryti** : DNS skyros gedimas atmeta URL.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`** (`src/shared/network/safeOutboundFetch.ts`): iš naujo pritaiko tik viešą URL apsaugą gavimo metu ir** blokuoja peradresavimus** (jokio viešojo → privataus `30x` sukimosi).

Jei URL nepavyksta bet kurio sluoksnio, prašymas neatšaukiamas. — prekyvietė tyliai grįžta į integruotą sėklų registrą ir registruoja įspėjimą.

> Ši apsauga buvo sutvirtinta PR #3774 specialiai siekiant išspręsti A + AAAA ir naudoti kanoninį `isPrivateHost` vietoj IPv4-only patikrinimo.

### Papildinio vykdymo izoliavimas

> **Papildiniai pagal numatytuosius nustatymus nėra smėlio dėžės.** Vaikas yra įprastas Node.js procesas, veikiantis kaip OmniRoute vartotojas, be VM konteksto ir Node.js leidimo vėliavėlių, todėl papildinio kodas gali nuskaityti ir rašyti bet kokį vartotojo galimą failą, paleisti programas ir pasiekti tinklą. `requires.permissions` tik nusprendžia, kokius aplinkos kintamuosius gauna vaikas; kiti leidimai nevykdomi. Pasirinktos `PLUGIN_PERMISSION_MODEL_ENABLED` funkcijos vėliavėlė (pagal numatytuosius nustatymus išjungta) paleidžia kiekvieną papildinį pagal Node.js leidimo modelį, sukurtą iš tų leidimų, išskyrus `network`, kurio Node.js negali apriboti (žr. [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system) ). Įdiekite tik tuos papildinius, kuriais pasitikite. Toliau pateiktoje proceso riboje yra gedimų ir užstrigimų; tai nėra saugumo riba.

- **Proceso izoliacija** — `loadPlugin()` (`src/lib/plugins/loader.ts`) sukuria kiekvieną papildinį atskirame Node.js antriniame procese ir bendrauja per IPC. Pakabinamų skambučių skirtasis laikas baigiasi su `SIGTERM` → `SIGKILL` eskalavimu.
- **Env leidimų sąrašas** — vaikas gauna tik leistiną aplinkos kintamųjų rinkinį; platesnis rinkinys suteikiamas tik tada, kai manifeste prašoma `env` leidimo.
- **Įdiekite šaltinio izoliaciją** — `POST /api/plugins` skaito tik iš įskiepių šaltinių katalogo (žr. „Įdiegti iš vietinio kelio“): kelias yra kanonizuotas naudojant `realpath`, turi likti griežtai tame kataloge, o šaltinio medis, turintis simbolinę nuorodą, išeinančią iš jos, atmetamas prieš nieko nukopijuojant.
- **Kelio suvaržymas** — install/upgrade/uninstall teigia, kad papildinio katalogas ir `manifest.main` išsprendžia** viduje** valdomo papildinio šaknį prieš bet kokį kopijavimą ar rekursinį trynimą (apsaugo nuo sugadintų DB kelių ir `../` perėjimo `manifest.main`). Aktyvinimas išsprendžia simbolių nuorodas per `realpath` ir atsisako įkelti įvesties tašką, kuris išeina iš papildinio katalogo.
- **Pasirenkamas vientisumo kaištis** — manifeste gali būti nurodytas `integrity` (`sha256-<base64>`, SRI formato) laukas. Kai yra, įkroviklis patikrina įvesties failo maišą įkėlimo metu ir atsisako suaktyvinti, kai nesutampa. Tai pasirenkamas klastojimo aptikimas,** ne** saugumo riba: ji neriboja, ką gali padaryti įkeltas papildinys.
- **Nėra kliento kredencialų** — kontekstas, perduotas `onRequest`, `onResponse` ir `onError` pašalina `authorization`, `x-api-key`, `proxy-authorization` ir `cookie` antraštes, o API rakto įraše nėra rakto reikšmės (`redactPluginContext()` in `src/lib/plugins/hooks.ts`).

## Manifestas (`plugin.json`)

Patvirtino `PluginManifestSchema` (`src/lib/plugins/manifest.ts`):

| Laukas             | Tipas        | Pastabos                                                              |
| ------------------ | ------------ | --------------------------------------------------------------------- |
| `name`             | styga        | Reikalingas; kebabo dėklas (`^[a-z0-9-]+$`), 1–100 simbolių           |
| `version`          | styga        | Reikalingas; semveris (`MAJOR.MINOR.PATCH`)                           |
| `description`      | styga?       | ≤ 500 simbolių                                                        |
| `author`           | styga?       | ≤ 200 simbolių                                                        |
| `license`          | styga?       | Pagal numatytuosius nustatymus `MIT`                                  |
| `main`             | styga?       | Įvesties failas; numatytasis `index.js`                               |
| `source`           | enum?        | `local` \| `marketplace` (numatytasis nustatymas į `local`)           |
| `tags`             | eilutė []?   | Ieškoti žymų                                                          |
| `requires`         | objektas?    | `{ omniroute?, permissions[] }`                                       |
| `hooks`            | objektas?    | Būlio vertės, nurodančios, kurios kabliukais įgyvendina papildinį     |
| `skills`           | objektas []? | Neprivalomi įgūdžių apibrėžimai                                       |
| `enabledByDefault` | loginis?     | Automatiškai suaktyvinti įdiegus                                      |
| `configSchema`     | objektas?    | Konfigūracijos laukų žemėlapis (`string`/`number`/`boolean`/`select`) |
| `integrity`        | styga?       | Pasirenkamas `sha256-<base64>` įvesties failo kaištis                 |

Leidimai paimti iš sąrašo `network` / `file-read` / `file-write` / `env` / `exec`. Tik `env` turi vykdymo efektą (šiek tiek didesnis aplinkos kintamųjų leidimų sąrašas vaikui); kiti yra pareiškimai ir nėra vykdomi.

## Gyvavimo ciklo eiga

```
diegimas (POST /api/plugins, kelias)
  → nuskaityti / patikrinti manifestą → nukopijuoti į tarpinę sritį → užtikrinti, kad pagrindinis failas yra kataloge
  → atomiškai pervadinti į ~/.omniroute/plugins/<name> → įterpti eilutę į DB
  → iškviesti onInstall → jei enabledByDefault: aktyvuoti

aktyvavimas (POST /api/plugins/{name}/activate)
  → realpath aprėpties patikra → loadPlugin() (paleisti antrinį procesą)
  → užregistruoti deklaruotus kablius → būsena = "active" → iškviesti onActivate

išaktyvinimas (POST /api/plugins/{name}/deactivate)
  → iškviesti onDeactivate (PRIEŠ išregistruojant) → išregistruoti kablius
  → nutraukti antrinį procesą → būsena = "inactive"

pašalinimas (DELETE /api/plugins/{name})
  → išaktyvinti, jei aktyvus → iškviesti onUninstall
  → patikrinus aprėptį rekursyviai ištrinti papildinio katalogą → ištrinti DB eilutę
```

Pakartotinai vykdant `install` katalogui, kurio manifesto versija yra **griežtai
naujesnė** už įdiegtą versiją, papildinys automatiškai atnaujinamas (švarus
perdiegimas; konfigūracija atkuriama į numatytąsias reikšmes). Tokia pati arba
senesnė versija atmetama.

## Duomenų bazė

Lentelė `plugins` (migracija `076_create_plugins.sql`):

| Stulpelis       | Tipas   | Pastabos                                                           |
| --------------- | ------- | ------------------------------------------------------------------ |
| `id`            | TEXT PK | UUID                                                               |
| `name`          | TEXT    | Unikalus                                                           |
| `version`       | TEXT    | semver; numatytoji reikšmė `1.0.0`                                 |
| `description`   | TEXT    | Neprivalomas                                                       |
| `author`        | TEXT    | Neprivalomas                                                       |
| `license`       | TEXT    | Numatytoji reikšmė `MIT`                                           |
| `main`          | TEXT    | Įvesties failas; numatytoji reikšmė `index.js`                     |
| `source`        | TEXT    | Numatytoji reikšmė `local`                                         |
| `tags`          | TEXT    | JSON masyvas; numatytoji reikšmė `[]`                              |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error`                   |
| `enabled`       | INT     | 0/1; numatytoji reikšmė 0                                          |
| `manifest`      | TEXT    | Visas manifesto JSON                                               |
| `config`        | TEXT    | JSON; numatytoji reikšmė `{}`                                      |
| `config_schema` | TEXT    | JSON; numatytoji reikšmė `{}`                                      |
| `hooks`         | TEXT    | Deklaruotų kablių pavadinimų JSON masyvas; numatytoji reikšmė `[]` |
| `permissions`   | TEXT    | JSON masyvas; numatytoji reikšmė `[]`                              |
| `plugin_dir`    | TEXT    | Absoliutus diegimo katalogas                                       |
| `error_message` | TEXT    | Nustatoma, kai `status = "error"`                                  |
| `installed_at`  | TEXT    | `datetime('now')`                                                  |
| `updated_at`    | TEXT    | `datetime('now')`                                                  |
| `activated_at`  | TEXT    | Nustatoma aktyvuojant                                              |

Papildinių metrika ir analizės duomenys sekami papildomose lentelėse
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## Prietaisų skydelis

Prietaisų skydelio puslapyje `/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) yra du skirtukai:

- **Įdiegta** — pateikia įdiegtų įskiepių sąrašą su jų deklaruotais kabliais, activate/deactivate perjungikliu, pašalinimo mygtuku ir veiksmu „Ieškoti papildinių“ (`POST /api/plugins/scan`).
- **Turgavietė** — rodo katalogą iš `GET /api/plugins/marketplace` su lauku, skirtu pasirinktiniam registrui URL nustatyti.

Puslapyje visada rodomas įspėjimas, kad papildiniai veikia su visomis OmniRoute proceso privilegijomis.

Papildinio konfigūracijos puslapis yra adresu `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`).

## Taip pat žr.

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  kodėl `/api/plugins` pasiekiamas tik per grįžtamojo ryšio sąsają (1 lygis)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — susijusi gebėjimų sistema
  (`src/lib/skills/`); papildiniai gali deklaruoti gebėjimus savo manifeste
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — įvykiais grindžiamos išeinančiosios
  integracijos
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  `buildErrorBody()` šablonas, kurį klaidų atsakams naudoja kiekvienas papildinio maršrutas
