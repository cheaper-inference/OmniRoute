# Database Schema & Operations Guide (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute kasutab**SQLite koos WAL ajakirjandusega** selle peamise kauplusena, koos**AES-256-GCM** tundlike väljade krüpteerimine puhkeolekus. See juhend hõlmab skeemi, migratsioone, backup/recovery ja tööjuhendeid.

**Allikad:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (baastabelid)
- `src/lib/db/migrationRunner.ts` — versioonidega migratsioonid
- `src/lib/db/migrations/` — versiooniga SQL failid
- `src/lib/db/encryption.ts` — krüptimise abilised
- `src/lib/db/backup.ts` — varundus export/import
- `src/lib/db/healthCheck.ts` — tervisediagnostika

---

## Miks SQLite?

OmniRoute valis PostgreSQL-i/MySQL-i asemel SQLite'i mitmel põhjusel:

| Tegur             | SQLite                                   | PostgreSQL                                           |
| ----------------- | ---------------------------------------- | ---------------------------------------------------- |
| **Juurutamine**   | Sisseehitatud — eraldi serverit pole     | Vajab serveri seadistamist                           |
| **Krüpteerimine** | Rakenduse tasemel (AES-256-GCM)          | Sisseehitatud TDE                                    |
| **Jõudlus**       | Kiirem väikese/keskmise koormuse korral  | Parem väga suure hulga samaaegsete kirjutuste korral |
| **Samaaegsus**    | WAL-režiim võimaldab samaaegset lugemist | Täielik MVCC                                         |
| **Varundamine**   | Ühe faili kopeerimine                    | `pg_dump` või failisüsteemi hetktõmmis               |
| **Kasutusjuht**   | Kasutajapõhine paigaldus, sisseehitatud  | Mitme rentnikuga SaaS                                |

**Ühe kasutaja ja ühe eksemplariga** juurutuste puhul (OmniRoute'i peamine kasutusjuht) on SQLite lihtsam ja kiirem.

### WAL-logimine

`core.ts` avab andmebaasi **WAL-režiimis (Write-Ahead Logging ehk ette kirjutav logimine)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL võimaldab kirjutamise ajal **samaaegset lugemist** — see on oluline töölaua jaoks, mis teeb päringuid samal ajal, kui taotlusi salvestatakse.

Vaikimisi vahemälu suurus on **65,536 KiB (64 MiB)**. SQLite tõlgendab negatiivset
`cache_size` väärtust ligikaudse ülempiirina KiB-des ja eraldab lehti vastavalt vajadusele.
**Seaded > Süsteem ja salvestusruum > Vahemälu suurus** aktsepteerib täisarve vahemikus **1 kuni
1,000,000 KiB**; sätte salvestamisel rakendatakse see aktiivsele andmebaasiühendusele
ning OmniRoute taastab püsivalt salvestatud väärtuse käivitamisel.

---

## Andmebaasi asukoht

SQLite'i fail asub järgmises kohas:

| OS      | Tee                                                       |
| ------- | --------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                             |
| macOS   | `~/.omniroute/storage.sqlite`                             |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                 |
| Docker  | `/app/data/storage.sqlite` (seadistatav `DATA_DIR` kaudu) |

Kaasnevad failid:

- `storage.sqlite-wal` — ette kirjutav logi
- `storage.sqlite-shm` — ühismälu fail
- `call_logs/` — päringute sisu artefaktid (kui lubatud)

**Asukoha alistamine:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Domeenimooduli arhitektuur

OmniRoute andmebaasi kood elab `src/lib/db/` tipptasemel TypeScript moodulites. Iga domeeni moodul:

- Omab ühte või mitut konkreetset tabelit
- Ekspordib trükitud CRUD funktsioonid
- Ei puuduta kunagi teise mooduli tabeleid
- Kasutab `getDbInstance()` juurdepääsuks `core.ts`-st DB

### Tipptasemel DB moodulid

Allpool on põhimoodulite näidised; täieliku loendi leiate `src/lib/db/` kataloogist:

| Moodul                  | Tabelid                                                        | Vastutus                                                              |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API võtme pakkuja registreerimine ja mandaadid                  |
| `models.ts`             | `key_value` (mudeli andmed)                                    | Mudeli määratlused, võimalused, hinnakujundus                         |
| `combos.ts`             | `combos`                                                       | Kombineeritud marsruutimise konfiguratsioonid ja tellimine            |
| `apiKeys.ts`            | `api_keys`                                                     | API võtme elutsükkel, ulatused, kvoodi jälgimine                      |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Süsteemi konfiguratsioon ja jagatud KV pood                           |
| `backup.ts`             | —                                                              | Varundage export/import toiminguid                                    |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Puhverserveri konfiguratsioonid ja marsruutimise reeglid              |
| `prompts.ts`            | `prompt_templates`                                             | Korduvkasutatavad viipade mallid, versioonide koostamine              |
| `webhooks.ts`           | `webhooks`                                                     | Sündmuspõhised veebihaagi tellimused ja logid                         |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Päringupõhine auditi logimine (valikuline, suur maht)                 |
| `domainState.ts`        | `domain_*`                                                     | Domeeni eelarved, kaitselülitid, blokeeringud, varuketid, kuluajalugu |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Lubatud loendisse kantud API klahvid MCP/A2A jaoks                    |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Ajalooline kvoodikasutus                                              |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Kaardista mudelid kombineeritud vaikeseadetele                        |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-spetsiifiline püsiv olek                                          |
| `encryption.ts`         | —                                                              | Abilised encrypting/decrypting põldudele                              |
| `readCache.ts`          | —                                                              | Mälusisene vahemälu suure lugemisega operatsioonide jaoks             |
| `secrets.ts`            | `key_value` (krüpteeritud kirjed)                              | Krüpteeritud salajane salvestusruum                                   |
| `stateReset.ts`         | —                                                              | Wipe/reset DB olek testimiseks                                        |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Agendi üleandmise seansi kontekst                                     |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Kasutamise jälgimine                                                  |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Tihendamise konfiguratsioon                                           |

### Mooduli piirid

Arhitektuuri põhireegel:** moodulid ei pääse otse üksteise tabelitele juurde** . Teise mooduli andmetega töötamiseks importige funktsioon sellest moodulist.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Seda reeglit jõustab koodiülevaatus. — staatiline kontroll puudub, kuid rikkumised märgitakse.

---

## Põhiskeem

`core.ts` määratleb `SCHEMA_SQL` baastabelid ja loob need andmebaasi avamisel enne migratsiooni käivitamist. Seetõttu registreeritakse migratsioon `001_initial_schema.sql` juba rakendatuna.

### Põhitabelid

| Tabel                      | Eesmärk                                 | Võtmeveerud                                                             |
| -------------------------- | --------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Pakkuja mandaadid (krüpteeritud)        | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Pakkuja sõlme marsruutimise teave       | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Üldine KV pood                          | `namespace`, `key`, `value`                                             |
| `combos`                   | Marsruutimise kombineeritud määratlused | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API võtmed lüüsi jaoks                  | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Andmebaasi metaandmed                   | `key`, `value`                                                          |
| `usage_history`            | Taotlege kasutusandmeid                 | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Taotlege koormat ja vastuseid           | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Puhverserveri taotluste logid           | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Mudelilt pakkujani ketid                | `model`, `chain`                                                        |
| `domain_budgets`           | Domeenipõhised kulueelarved             | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Eelarve lähtestamise ajalugu            | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Domeeni kulude jälgimine                | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Domeeni intressipiirangu olek           | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Kaitselüliti olek domeeni kohta         | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM vastuse vahemälu                    | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Ajaloolised kvoodi hetktõmmised         | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API võtmemallid                         | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Täiendavad tabelid (lisatud hilisemate migratsioonidega)

Järgnevad migratsioonid lisavad tabeleid, näiteks:

- `cli_tool_state` (migratsioon 011) — CLI tööriista olek
- `mcp_*` tabelid — MCP serveri audit
- `a2a_*` tabelid — A2A ülesande olek
- `usage_*` tabelid — kasutamise jälgimine
- `plugin_*` tabelid — pistikprogrammide süsteem
- `skill_executions` — oskuste teostamise ajalugu
- `memory_*` tabelid — mälusüsteem
- `compression_*` tabelid — tihendussüsteem
- `webhook_*` tabelid — veebihaagi kohaletoimetamise logi
- `acp_*` tabelid — Agent Client Protocol
- `oneproxy_*` tabelid — 1 puhverserveri turg
- `proxy_assignments` — puhverserveri ulatuse sidumised
- `detailed_call_artifacts` — kõnelogi artefaktide metaandmed
- `quota_alert_history` — kvoodihoiatuse audit
- `command_code_auth_sessions` — käsukoodi OAuth seansid

Täielik tabelite loend on `src/lib/db/migrations/`.

---

## Ränded

OmniRoute kasutab** versioonidega, idempotentsed migratsioonid** `src/lib/db/migrations/`. Iga migratsioon on üks SQL fail. Kaks nimevormingut eksisteerivad koos; `_omniroute_migrations` s salvestatud versioon on numbriline eesliide.

### Migratsiooni nimetamine

| Vorming                                            | Näide                                | Kasutatud                                                                                                                                                |
| -------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (täpselt 3 numbrit)          | `241_seen_models.sql`                | Vana seeria `001`–`241`. Külmutatud ajatempli vormingu maandumisel (`240` ja `241` liideti vahetult enne seda): ükski uus fail ei saa järjekorranumbrit. |
| `YYYYMMDDHHMMSS_description.sql` (14 numbrit, UTC) | `20261113120000_add_usage_index.sql` | Iga migratsioon, mis on loodud alates 2026-11-13.                                                                                                        |

Miks muutus: järjestikuste numbritega valis paralleelne PRs sama järgmise numbri ja kõik peale ühe pidid enne ühendamist ümber nummerdama. UTC ajatempel annab igale PR oma versiooni.

Ajatempli vormingu reeglid (jõustab `npm run check:migration-numbering`, jagab `scripts/check/lib/migrationNaming.mjs` generaatoriga):

- Ajatempel on tõeline UTC kuupäev ja kellaaeg, mitte varem kui `20261113000000` ja mitte rohkem kui 10 minutit tulevikus.
- Kirjeldus on väiketähtedega `snake_case` mis algab tähega (`a-z`, `0-9`, üksik `_` sõnade vahel), maksimaalselt 80 tähemärki.
- Kaks sama ajatempliga faili on duplikaat.
- Vahede puudumise reegel kehtib ainult vanade seeriate puhul: kõik numbrid alates `001` kuni `241` peavad olemas olema, välja arvatud teadaolevad lüngad `026`, `055` ja `121`. `241` (või mis tahes vana faili) kustutamine ebaõnnestub. `001` ja `241` ei saa kunagi lisada `KNOWN_GAPS` lubatud loendisse. Ajatempliga failid ei tekita kunagi tühimikku.
- Iga `src/lib/db/migrations/` kirje peab olema tavaline fail, millel on kehtiv väiketähtedega `.sql` nimi. Kataloog, sümlink, `.SQL` või `.sql.bak` -fail, peidetud fail või tühikuga nimi rikub väravat, sest jooksja jätab selle vaikselt vahele või jookseb alglaadimisel kokku.

**Rakenda tellimus.** Jooksja sorteerib eesliite arvväärtuse, mitte teksti järgi: kõigepealt vanad `001`–`241` failid, seejärel ajatempliga failid ajatempli järjekorras, seejärel kõik `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` -ga registreeritud nimeruumiga kataloogid (versioonid nagu `ee-001`). Ootel migreerumine on mis tahes fail, mille versioon ei ole `_omniroute_migrations`, nii et migratsioon vanemast harust, mis liidetakse uuema järel, kehtib ka olemasolevates andmebaasides.

**Ajatempel on loomise järjekord, mitte liitmisjärjekord.** Kui teie üleviimine sõltub tabelist või veerust, mis on loodud migratsiooniga koos a** uuem** ajatempel (nt üks teisest PR, mis esimesena liideti), käivitaks värske andmebaas kõigepealt teie oma ja see ebaõnnestub. Kui teie PR on endiselt avatud, taastage failinimi `npm run db:new-migration`, et see saaks uuema ajatempli, või muutke see iseseisvaks. `npm run test:migrations:fresh` rakendab iga migratsiooni tühjale andmebaasile ja püüab selle kinni.

### Ühendatud migratsiooni ei kustutata ega nimetata ümber

Kui migratsioonifail on väljalaskeharus või `main`, on see juba homoloogide ja arendajate andmebaasides, VPS installides ja ettevõtte sünkroonimises jooksnud. Sellest ajast alates:

- **Ärge kunagi kustutage seda.** Värsked installid kaotaksid oma skeemi, samas kui täiendatud andmebaasid säilitavad selle.
- **Ärge kunagi nimetage seda ümber.** `_omniroute_migrations` versioon ei vastaks enam failile, nii et iga andmebaas, mis seda juba rakendas, käivitaks selle uuesti. Mitte-idempotentne SQL dubleerib seejärel andmed või peatab alglaadimise.
- **Kas vajate teistsugust skeemi?** Looge `npm run db:new-migration` abil uus migratsioon.

Ümbernimetamine on ohutu ainult faili puhul, mis pole veel ühendatud, millele viitavad värava vihjed. Väljalaskemärgend ei muuda siin midagi: iga tõuge `release/v*` harule avaldab Docker `:next` kujutise ja töötab homoloogil, VPS installidel ja ettevõtte sünkroonimisel, nii et liidetud migratsioon on käivitatud tõelistes andmebaasides enne `vX.Y.Z` märgendi olemasolu. Värav ebaõnnestub iga põhifaili eemaldamisel, olenemata sellest, kas see on märgistatud või mitte.

- **Ühendatud migratsiooni ennistamine.** Faili kustutav `git revert` rikub väravat. Hoidke faili alles ja tühistage selle skeem uues migratsioonis: `npm run db:new-migration -- <description>`, koos `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` ja nii edasi. Täiendatud ja värsked andmebaasid lõpevad seejärel sama skeemiga.
- **Üks aktsepteeritud ümbernimetamine: ühilduvuskirje ja identne sisu.** Kui liidetud fail peab liikuma (näiteks kahel liidetud failil on ajatempel ja jooksja peatub versiooni kokkupõrkega), nimetage hilisem fail ümber ilma selle SQL puudutamata ja lisage `{ fromVersion, fromName, toVersion, toName }` `RENAMED_MIGRATION_COMPATIBILITY` -le `src/lib/db/migrationRunner/constants.ts`. Vana versiooni rakendanud andmebaaside `_omniroute_migrations` rida teisaldatakse selle asemel, et faili uuesti käivitada. Värav hoiatab sellise ümbernimetamise eest ja käivitab selle alati kommutatsioonikontrolli, olenemata uuest ajatemplist: värsked installid rakendavad faili uude asukohta, täiendatud andmebaasid mitte, seega valige uus ajatempel vana lähedal. Värava ümbernimetamine ebaõnnestub, kui sisu muudetakse (skeemi muudatus toimub ikka uuel migreerimisel) või kui kirje sihtfail pole kettal.
- **Ärge kunagi nimetage ümber sama ajatempli jooksul.** Ümbernimetamine, mis säilitab ajatempli ja muudab ainult kirjeldust, ei toimi, kas sisestusega või ilma. Kirjega, mille `toVersion` võrdub selle `fromVersion`, kustutab jooksja vana `_omniroute_migrations` rea ja rakendab faili uuesti igas andmebaasis, mis seda juba käivitas. Ilma kirjeta jälgib jooksja ainult versiooni: see jätab nendes andmebaasides faili vahele (uut sisu seal kunagi ei käivitata) ja logib igal alglaadimisel ümber nummerdamisvea. Kasutage teist ajatemplit ja ühilduvuskirjet või jätke nimi alles.
- **Värav kontrollib, et ümbernimetatud fail ei töötaks uuesti.** Iga hõlmatud ümbernimetamise korral edastab värav kommutatsioonikontrollile uue failinime `--must-not-apply` abil. Kontroll käivitab uuendatud andmebaasi tõelise jooksjaga ja kui jooksja rakendab selle faili uuesti (näiteks seetõttu, et kirjel on vale versioon või nimi või kuna värava tekstiparser luges `constants.ts` erinevalt TypeScript), siis värav `migration renomeada rodaria de novo` ebaõnnestub ja palub teil kontrollida kirje vana ja uut versiooni ja nimesid.

### Mida värav baasi vastu kontrollib

Tõmbepäringu ja ühendamisjärjekorra käitamisel võrdleb `npm run check:migration-numbering` kettal olevat `src/lib/db/migrations/` sama kataloogiga põhiharus. Alus on järgmises järjekorras: `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` muutuja või kui `GITHUB_EVENT_NAME` on `pull_request`, `pull_request_target` või `merge_group`, ühendamise kohustuse esimene ülem, sündmuse kasuliku koormuse `merge_group.base_sha` või `git merge-base HEAD origin/$GITHUB_BASE_REF`. Tõmbepäringu või ühendamisjärjekorra käivitamisel ilma lahendatava aluseta värav ebaõnnestub. Väljaspool CI ilma `--base` prindib see `comparação com a base: pulada (sem --base)` ja jätab need reeglid vahele.

`--base-latest-tag` võrdleb uusima väljalaskesildiga (`vX.Y.Z` semveri järjekorras; sufikseeritud silte , nagu ööbrändid , ei arvestata ), mis on `HEAD` ajaloos samade reeglitega kui `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) käivitab värava sel viisil, kuna tõuke- ja ajastatud käitamistel pole tõmbetaotluste baasi ja liitmine võib maanduda ilma värske CI käitamiseta. Kui ajaloos pole vabastamise silti, värav ebaõnnestub; käivitage `git fetch --tags` (in CI, `actions/checkout` koos `fetch-depth: 0` -ga toob sildid).

| Tõmbetaotluse muutmine                                                                                   | Tulemus                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alusel olev fail nimetatakse ümber `RENAMED_MIGRATION_COMPATIBILITY` kirjega                             | **Hoiatus** kui sisu on identne ja kommutatsioonikontroll käitatakse olenemata uuest ajatemplist; see nurjub, kui uus asukoht muudab lõplikku skeemi (võta ümbernimetamine tagasi või vali teine uus ajatempel, kus see pendeldab) või kui jooksja rakendab ümbernimetatud faili uuesti täiendatud andmebaasis.** Ebaõnnestunud** kui sisu muutub. |
| Alusel olev fail nimetatakse ümber, säilitades selle ajatempli (muutub ainult kirjeldus)                 | **Ebaõnnestunud** , kirjega või ilma: jooksja rakendab selle uuesti (koos kirjega) või jätab selle versiooni järgi vahele (ilma üheta). Kasutage teist ajatemplit ja ühilduvuskirjet või jätke nimi alles.                                                                                                                                         |
| Aluses olev fail kustutatakse või nimetatakse ümber ilma kirjeta                                         | **Ebaõnnestunud** , olenemata sellest, kas fail on väljalaskesildis või mitte. Selle tagasivõtmiseks taastage fail käsuga `git checkout <base> -- src/lib/db/migrations/<file>`; selle skeemi ennistamiseks lisage `DROP ... IF EXISTS`-ga uus migratsioon.                                                                                        |
| Alusel oleval failil on erinev sisu                                                                      | **Hoiatus** ( `::warning` -märkus GitHub toimingutes) ja kommutatsioonikontroll käivitub. See nurjub, kui redigeerimine muudab lõplikku skeemi, kuna täiendatud andmebaasid ei rakenda redigeeritud faili uuesti: pange muudatus uude migratsiooni. Kahjutu muudatus (kommentaar, `IF NOT EXISTS`) ainult hoiatab.                                 |
| Ajatempliga fail lisatakse ajatempliga, mis ei ole uuem kui baasi uusim                                  | Käivitab kommutatsioonikontrolli, mida kirjeldatakse allpool.                                                                                                                                                                                                                                                                                      |
| Vanas vormingus `NNN_` fail lisatakse numbriga baasi uusima vanas vormingus faili alla                   | **Ebaõnnestunud** , isegi kui `KNOWN_GAPS` on redigeeritud samas tõmbetaotluses: vana seeria on külmutatud, looge migratsioon käsuga `npm run db:new-migration`. Aktsepteeritakse vanas vormingus faile, mis on kõrgemad kui baasi uusim fail ( `release/v*` kuni `main` tõmbamistaotlus).                                                         |
| Ebasoodne, muudetud või ümbernimetatud fail sisaldab `INSERT`, `UPDATE`, `DELETE` või `REPLACE` avaldusi | **Hoiatus** : kommutatsioonikontroll ei võrdle andmeid, seega vaadake, kas uuendatud ja värskete andmebaaside rakendamise järjekord muudab tulemust.                                                                                                                                                                                               |

Kommutatsioonikontrolli üks käitamine hõlmab korrast ära, redigeeritud ja ümbernimetatud failid koos.

Kommutatsioonikontroll (`scripts/check/migration-commutation.ts`) loob kaks ajutist andmebaasi tegeliku installiteega: an** täiendatud** üks (käivitage põhimigratsioonidega, seejärel käivitage uuesti samast failist koos tõmbepäringu migreerimisega) ja** värske** üks (üks buut koos tõmbepäringu migreerimisega). See võrdleb saadud skeeme: tabeleid ja veerge (eirates veergude järjekorda), UNIQUE / PRIMARY KEY ja FOREIGN KEY piiranguid, iga tabeli normaliseeritud `CREATE TABLE` teksti (mis hõlmab CHECK piiranguid, võrdlusi, genereeritud veerge ja tabelivalikuid), indekseid, päästikuid ja vaateid. Rea andmeid ei võrrelda. Kui need ühtivad, prindib värav, et fail on korrast ära, kuid liigub tööle ja läheb mööda. Kui need erinevad, siis värav ebaõnnestub koos erinevuse ja vihjega: korrast ära faili puhul genereerige selle nimi `npm run db:new-migration` abil, mis on ohutu, kuna fail pole veel ühendatud; redigeeritud põhifaili puhul taastage põhisisu ja asetage muudatus uude migratsiooni; ümbernimetatud faili puhul võtke ümbernimetamine tagasi või valige selle edasi-tagasi liikumise kohta uus ajatempel, mitte kunagi sama ajatempel teise nimega. Kui kontroll ise ei käivitu, siis värav CI ebaõnnestub ja hoiatab ainult lokaalselt. Redigeeritud baasfaili puhul koostatakse täiendatud andmebaas selle faili baasi sisuga ja teine alglaadimine jätab selle vahele, kuna selle versioon on juba salvestatud. Ümbernimetatud faili puhul luuakse täiendatud andmebaas failiga selle vana nime all ja teine alglaadimine liigutab selle uuesti käivitamise asemel selle `_omniroute_migrations` rea läbi ühilduvuskirje; värav edastab uue nime koodiga `--must-not-apply`, nii et kontroll nurjub, kui teine alglaadimine seda rakendab. Kui tõmbepäringu migreerimine ei rakendu uuendatud teele, st pärast iga baasmigreerimist (olenemata sellest, kas see ka uuel installimisel ebaõnnestub või mitte), teatab värav `migration do PR não aplica` ja palub teil SQL baasi praeguse skeemi alusel parandada; kui fail sõltub teisest hilisema ajatempliga tõmbepäringu migratsioonist, genereerige selle nimi käsuga `npm run db:new-migration`.

Sama võrdluse lokaalseks käivitamiseks edastage otse põhi, näiteks `npm run check:migration-numbering -- --base origin/<base-branch>` või `npm run check:migration-numbering -- --base-latest-tag` et võrrelda uusima versiooniga.

### Avatud PR `NNN` migratsiooni teisendamine

Enne lülitit avatud tõmbamistaotlus võib siiski sisaldada järjestikust faili, näiteks `242_add_widgets.sql`. Vanad numbrid `241` kohal lükatakse tagasi, seega teisendage see enne ühendamist:

1. **Nimetage fail ümber generaatoriga, säilitades kirjelduse.** Uue nime saamiseks käivitage `npm run db:new-migration -- <same description>`, teisaldage SQL sellesse ja kustutage vana `NNN_` fail. Kirjeldus peab jääma identseks: allolev ühilduvuskirje vastab sellele.
2. **Add a compatibility entry if a persistent database ran the old number.** If any database that is kept (homolog, a VPS, a contributor's own install) ran a build of the PR with the `NNN_` file, add `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` to `RENAMED_MIGRATION_COMPATIBILITY` in `src/lib/db/migrationRunner/constants.ts`. This is **required for `237` to `241`**: those slots now hold the canonical `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` and `241_seen_models.sql`, and without the entry such a database skips the canonical migration forever and runs the converted one again. It also works for a slot that stays empty, such as `242`, when the destination is a timestamp. When in doubt, add the entry. Where you add it in the array does not matter: when an entry's target slot still holds a row that another entry moves away (for example `237` holding a PR row while an older `usage_history_calculated_cost` row waits to move into `237`), the runner lets that entry wait until the slot is free. Only a real conflict, such as a slot held by a row no entry moves, or two entries that swap slots, stops the boot with `Cannot reconcile ...`.
3. **Hoidke SQL idempotent** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), sest teisendatud migratsioon võib kohtuda andmebaasiga, kus selle skeem on juba olemas.
4. **Teisaldage versioonivõtmega erijuhtumeid.** Kui PR lisas oma vanale numbrile tähtede `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) või `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), muutke võti uue ajatempli vastu.

`tests/unit/db/codex-fence-migration-rename.test.ts` on toimiv näide ümbernimetatud migratsiooni testist.

### Tagasiportides filiaalidesse enne vahetust

Ärge kunagi valige või teisaldage `YYYYMMDDHHMMSS_` faili harusse, mis on varasem lülitile (nt vanem `release/v*` haru). Sealne jooksja sorteerib failinimed tekstina, nii et ajatempliga fail jookseks värskes andmebaasis `201_` ja `202_` vahel ning sealne vana värav ei mõista 14-kohalisi eesliiteid. Kirjutage sellisele harule muudatus selle haru järgmise `NNN_` failina idempotent, nii et ajatempliga versiooni saabumisel on see no-op.

### Kuidas migratsioonid kulgevad

Käivitamisel `migrationRunner.ts`:

1. Loob `_omniroute_migrations` tabeli, kui seda pole olemas
2. Päringud juba rakendatud migratsioonide kohta
3. Rakendab kõik uued migratsioonid järjekorras, igaüks tehingus
4. Salvestab iga rakendatud migratsiooni ajatempliga

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotentsus

Ränded peavad olema** idempotentne** — nende kaks korda käivitamine peaks olema no-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Kasutage `IF NOT EXISTS`, `IF EXISTS` ja `OR IGNORE` / `OR REPLACE` klausleid.

### Uue migratsiooni lisamine

1. **Looge fail generaatoriga** : `npm run db:new-migration -- <description>` (näiteks `npm run db:new-migration -- add combo priority`). See kirjutab `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` praeguse UTC ajaga ja kommentaari päisega, liigub ühe sekundi edasi, kui see ajatempel võetakse, ega kirjuta kunagi faili üle. Ära vali numbrit käsitsi.
2. **Kasutage turvalist DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Täitke andmed hoolikalt** : kasutage `UPDATE ... WHERE ...` olemasolevate ridade käsitlemiseks
4. **Kontrolli järjekorda ja nimesid** : `npm run test:migrations:fresh` (kõik migratsioonid tühjas andmebaasis) ja `npm run check:migration-numbering`. Husky pre-commit hook käivitab `check:migration-numbering` iseseisvalt, kui sisseviimine etapib faili `src/lib/db/migrations/` all, nii et käsitsi valitud või halvasti moodustatud nimi (näiteks `242_x.sql`) nurjub kohapeal kinnistamine sama sõnumiga, mille CI prindib. Konks kontrollib ainult nimesid, duplikaate ja külmutatud `001`–`241` seeriaid; võrdlus PR baasiga (eemaldatud, ümbernimetatud või korrast ära migratsioonid) käib endiselt CI
5. **Test koopia peal** : ärge kunagi käivitage tootmises testimata migratsioone
6. **Ka koodist loodud tabel vajab migreerimist** : kui moodul loob tabeli ka laisalt (`CREATE TABLE IF NOT EXISTS`, hoitakse eneseparandusteena), peab migratsioon selle looma sama DDL. Vastasel juhul lõpeb puhas installimine ja täiendatud installimine erinevate skeemidega, olenevalt sellest, kas see kooditee jooksis. `tests/unit/db/lazy-table-migration-guard.test.ts` skannib `src/` ja `open-sse/` ning ebaõnnestub laisal `CREATE` ilma migratsioonita (#20557). Näide: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Näide:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Tagasiühildumatud muudatused** (nt veergude kukutamine) on keerulised. OmniRoute kas NOT toetab — alandamist, kui migratsioon on rakendatud, on skeemi muudatus püsiv. Planeerige vastavalt.

---

## Krüpteerimine puhkeolekus

Tundlikud väljad (API võtmed, OAuth märgid, ühendusstringid) krüpteeritakse puhkeolekus kasutades**AES-256-GCM** .

### Kuidas see töötab

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Kus seda kasutatakse

- `provider_connections.api_key` — krüptitud rakenduse tasemel
- `provider_connections.access_token`, `refresh_token`, `id_token` — krüptitud rakenduse tasemel
- `key_value` kirjed, mille `namespace = "secrets"` — on krüpteeritud rakenduse tasemel
- `proxy_registry.password` — krüptitud rakenduse tasemel
- `webhooks.secret` — krüptitud rakenduse tasemel (võti, millega veebihaagi allkiri tehakse)

Puhverserveri paroolid ja veebihaagi saladused krüpteeritakse, kui need salvestatakse `STORAGE_ENCRYPTION_KEY` komplektiga. Enne võtme määramist salvestatud ridu käivitamisel ümber ei kirjutata: need jäävad lihttekstina seni, kuni neid redigeeritakse ja uuesti salvestatakse, ning jätkavad vahepeal töötamist. Vana rea krüptimiseks avage armatuurlaual puhverserver või veebihaak ja salvestage see uuesti.

### Krüpteerimisvõti

Krüpteerimisvõti on tuletatud a** paroolifraas** (seadistatud `STORAGE_ENCRYPTION_KEY` env var kaudu) ja a** soola** (salvestatud DB). Mõlemad on vajalikud andmete dekrüpteerimiseks.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kriitiline** : krüpteerimisvõtme kaotamine tähendab juurdepääsu kaotamist kõigile krüptitud andmetele.** Varundage võti andmebaasist eraldi** .

### Mis on NOT krüptitud

Toimivuse huvides salvestatakse lihttekstina järgmised andmed:

- Pakkuja kuvatavad nimed
- Mudeli määratlused (juba avalikud)
- Marsruutimise reeglid
- Kasutuskirjed (ilma PII)

---

## Krüptimise eripärad (v3.8.16+)

OmniRoute kasutab funktsiooni **`migrateLegacyEncryptedString()`**, et käsitleda läbipaistvalt kahte krüptimisskeemi:

- **Pärandvorming** (enne versiooni v3.5.0): XOR-põhine „krüptimine” (pole tegelik krüptograafia)
- **Praegune**: AES-256-GCM koos korrektse IV ja autentimismärgendiga

Migreerimisabiline tuvastab pärandvormingu ja krüptib andmed esimesel lugemisel uue skeemiga uuesti. See tähendab, et saate vana andmebaasi täiendada ilma autentimisandmeid kaotamata.

---

## Lugemisvahemälu

Sageli loetavate andmete (mudelid, pakkujad, sätted) jaoks pakub `readCache.ts` **mälusisest vahemälu**:

```ts
// Käivitamisel vahemällu salvestatud, kirjutamisel kehtetuks muudetud
const providers = await getCachedProviders(); // Kiire, mälusisene
const fresh = await listProviders(); // Aeglane, pöördub andmebaasi poole
```

| Vahemällu salvestatud olem | Vahemälu võti  | TTL                |
| -------------------------- | -------------- | ------------------ |
| `models`                   | `models:v1`    | Kuni kirjutamiseni |
| `provider_connections`     | `providers:v1` | Kuni kirjutamiseni |
| `settings`                 | `settings:v1`  | Kuni kirjutamiseni |
| `combos`                   | `combos:v1`    | Kuni kirjutamiseni |

Vahemälu muudetakse kehtetuks iga vastavasse tabelisse kirjutamise korral.

---

## Varundamine ja taastamine

### Käsitsi varundamine

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Varundusfail sisaldab:

- Kõik DB tabelid (serialiseeritud JSON)
- Kõnelogi artefaktid (base64-encoded, valikuline)
- Seadistused + secrets (krüpteeritud)
- Plugina konfiguratsioon

### Taasta

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Hoiatus** : Restore kirjutab kogu DB üle. Enne taastamise või SQLite-varukoopia importimist peatage kliendid ja muud seda andmekataloogi kasutavad protsessid, sealhulgas ooterežiimi eksemplarid. Hoidke need protsessid peatatud, kuni toiming on lõpetatud.

Võrgutaaste (`POST /api/db-backups`) ja SQLite import (`POST /api/db-backups/import`) tagastavad HTTP 409, kui nad tuvastavad WAL (ettekirjutamise logi) režiimis SQLite algandmebaasi kasutades teise ühenduse. See on parima pingutuse kontroll, mitte faili asendamise eksklusiivne lukk. See võib vahele jätta protsessi, mis on faili avanud, kuid ei ole käivitanud esimest SQL lauset, või protsessi, mis avab faili pärast viimast kontrolli. See pole saadaval mitte-WAL-failide ega `sql.js` draiveri jaoks. Edukas taastamine või importimine ei tõenda, et muud protsessid peatati.

### Automatiseeritud varukoopiad

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Ajakava käivitab serveripoolne tausttöö, mis tiksub iga 30 sekundi järel (vaikimisi) ja hindab cron-avaldist kohaliku serveri aja järgi.

| Muutuv                                      | Vaikimisi | Kirjeldus                                                                                                                  |
| ------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`   | Tikimise intervall ms (min `5000`). Peab olema lühem kui 60 sekundit, et usaldusväärselt maanduda sobiva kroonminuti sees. |

### SQLite Hot Backup

Reaalajas DB varundamiseks ilma seisakuta:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

See kasutab SQLite võrgus varukoopiat API — mis on OmniRoute töötamise ajal ohutu.

---

## Jõudluse häälestamine

### WAL režiim

WAL on vaikimisi lubatud. Suure kirjutamiskoormuse korral kaaluge järgmist.

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ei määra `journal_size_limit`. Kontrollpunkt teisaldab WAL kaadreid põhifaili, kuid WAL fail säilitab oma suurima eraldatud suuruse. `OMNIROUTE_WAL_GUARD_MAX_MB` valve ainult hoiatab ja käivitab `wal_checkpoint(RESTART)`, mille ta jätab vahele, kui tervisekontrollis, `VACUUM` või lugemistöötajas on fail avatud; see ei ole kettasuurune kork.

### Indeksid

Peamised jõudluse indeksid (migreerimisega automaatselt loodud):

- `idx_models_provider` — mudeli otsingud pakkuja järgi
- `idx_combo_targets_combo_id` — kombineeritud sihtmärgi laiendus
- `idx_usage_history_api_key_timestamp` — kasutusanalüüs
- `idx_quota_snapshots_api_key_window` — kvoodi jälgimine
- `idx_call_logs_timestamp` — kõnelogi päringud

Uue indeksi lisamiseks looge migratsioon.

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Mälukaardistatud I/O

Väga suurte andmebaaside (> 10GB) puhul saab mälu kaardistamist reguleerida SQLite pragma kaudu:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Tihendamine

Pikaajalised OmniRoute eksemplarid saavad aeg-ajalt `VACUUM` kasu:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Käivitage igakuiselt vähese liiklusega akende ajal. (WAL režiim vähendab vajadust, kuid ei kõrvalda seda.)

Server käivitab ka `VACUUM` ise, salvestuslehe ajakava alusel või selle nupu (`src/lib/db/vacuumScheduler.ts`) abil. Täielik `VACUUM` töötab alamprotsessis, nii et päringud ja `/healthz` töötavad edasi, kuid SQLite hoiab kirjutuslukku kuni selle lõpuni:** kirjutamine ebaõnnestub vahepeal** , sealhulgas kasutusajalugu, taotluste logid ja seaded. Selle tõttu:

- Värskendatud mandaadid, loa kasutamise limiit, eelarvekulu ja konto jahtumine või viimane viga salvestatakse `VACUUM` lõppedes. Kuni selle ajani limiit seda kasutust arvesse ei võta ja ühest taotlusest keeldunud kontot saab järgmisel korral uuesti proovida.
- Klahvipõhised USD piirangud loevad kasutusajalugu. Selle kirjutamist proovitakse uuesti umbes 30 sekundit ja seejärel katkestatakse, nii et enamikku pikema `VACUUM` kasutust ei võeta kunagi arvesse.
- Konto või API klahvi viimast kasutust, seansi afiinsusnõela ja seansil kasutatud kombineeritud mudelit ei salvestata, nii et ringtöö saab sama konto uuesti valida.
- Pärast `401` ootab päring `VACUUM` kuni 30 sekundit, enne kui see proovib järgmist kontot.
- Eksklusiivset liitumislepingut omav päring nurjub, kuna rendilepingut ei saa kontrollida.
- OAuth värskendusi hoitakse `VACUUM` ajal tagasi, kuna mõned pakkujad aktsepteerivad iga värskendusluba ainult üks kord ja uut ei saanud salvestada. Kontot, mille juurdepääsuluba vahepeal aegub, ei saa kasutada enne `VACUUM` lõppu.
- `VACUUM` peatatakse 24 tunni pärast. SQLite loobub seejärel osalisest ümberehitusest.
- 128 MiB või enama andmebaasi puhul ei alga ajakava kunagi täielikku `VACUUM`. See logib hoiatuse ja jätab taotluse ootele. Käivitage see vaikses aknas lehel Salvestus või käivitage see võrguühenduseta, kui server on peatatud, mis ei kaota kirjutusi. Leht küsib esmalt kinnitust.
- Andmebaas, mis on juba `auto_vacuum = INCREMENTAL` ja millel pole muud režiimi salvestatud, ei vaja täielikku `VACUUM`; ajakava nõuab tagasi piiratud hulga lehti mis tahes suuruses.
- Teise `auto_vacuum`-režiimi salvestamine ei taasta faili. Muudatus salvestatakse ja rakendatakse järgmise täispika `VACUUM`; kuni selle ajani näitab leht Storage režiimi, mida fail endiselt kasutab. Suure andmebaasi võrguühenduseta teisendamiseks tehke järgmist.

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Uus lehe suurus rakendatakse ainult alla 128 MiB salvestamisel.

Jätke SQLite ajutise koopia ja WAL jaoks umbes kaks korda suuremat vaba kettaruumi.

---

## Tervisekontroll

`src/lib/db/healthCheck.ts` pakub** DB-taseme tervisediagnostika** :

Mõlemad verbid nõuavad autentimist (muidu `401` ). ainult `GET` diagnoosid; `POST` käivitab sama kontrolli, kui `autoRepair` on lubatud.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Vastuseks on `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`) tekitatud `DbHealthCheckResult` :

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Väli              | Tähendus                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` kui `issues` on tühi. `driver` ei mõjuta seda kunagi.                                                                  |
| `issues[].type`   | Üks `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                          |
| `repairedCount`   | Selle jooksu ajal parandatud read; alati `0` kui `autoRepair` on vale.                                                        |
| `backupCreated`   | Kas enne parandamist tehti varukoopia.                                                                                        |
| `checkedAt`       | ISO ajatempel, mida jagab käitamine ja mis tahes parandusmärkus, mida see kirjutab.                                           |
| `driver.name`     | SQLite draiver, mis teenindab kontrollitud andmebaasi.                                                                        |
| `driver.degraded` | `true` kui kirjutusi ei toeta püsivalt andmebaasifail — `sql.js` WASM tagavara (kogu faili püsivus) või mälusisene andmebaas. |

Sama kasuliku koormuse tagastab tööriist `omniroute_db_health_check` MCP.

Kontroll käib ka käivitamisel ja vaikimisi iga 6 tunni järel. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` muudab intervalli; `0` lülitab perioodilise kontrolli välja. Välja arvatud käivitamisel andmebaasis alla 128 MiB, töötab see alamprotsessis ja peatatakse 30 minuti pärast. `sql.js` varuandmebaasidel ja mälusisestel andmebaasidel pole alamprotsessi: seal blokeerib kontroll serveri ja sellel pole ajalimiiti. Enne esimest päringut kontrollitakse mis tahes suurusega `sql.js` andmebaasi, välja arvatud juhul, kui `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` on sisse lülitatud. Logi näitab algust, andmebaasi suurust, kestust ja leitud probleeme. Varukoopia taastamisest keeldutakse kontrolli või `VACUUM` töötamise ajal.

Korruptsiooni tuvastamiseks käivitage `PRAGMA integrity_check` :

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Kui see tagastab midagi muud peale `ok`,** lõpetage kohe andmebaasi kasutamine** ja taastage varukoopiast.

---

## Katastroofitaaste

### 1. stsenaarium: WAL fail on kadunud

`-wal` fail puudub, kuid `-shm` ja peamine DB on puutumata:

```bash
# Recovers automatically on next open
omniroute
```

Kui SQLite ei saa automaatset taastamist:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### 2. stsenaarium: DB põhifail on rikutud

Kui OmniRoute ei saa lugeda `storage.sqlite`, nimetab see faili ümber `storage.sqlite.probe-failed-<timestamp>`, peatab andmebaasi avamise ja nimetab failile vea. Midagi ei kustutata ja tühja andmebaasi ei asendata.

Kui teil on `omniroute backup create` või `omniroute backup auto enable` abil tehtud varukoopia, peatage OmniRoute ja taastage see.

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Vastasel juhul kasutage ühte automaatsetest koopiatest, mida server hoiab `db_backups/`. Viga nimetab uusima, mis avaneb ja millel on andmed. Kui OmniRoute on peatatud:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Hoidke `storage.sqlite.probe-failed-*` faili alles seni, kuni olete oma andmeid kontrollinud. Selle asemel tühja andmebaasiga alustamiseks teisaldage see fail teise kausta ja käivitage OmniRoute.

`omniroute sync pull [outPath]` laadib töötavast serverist alla ainult täieliku `.tar.gz` arhiivi (`GET /api/db-backups/exportAll`, nõutav operaatori mandaat); see ei taasta midagi.

### 3. stsenaarium: krüpteerimisvõti on kadunud

**Taastumine pole võimalik** ilma võtmeta. Krüpteeritud väljad on loetamatud. Lisage kõik pakkujad uute mandaatidega käsitsi uuesti.

> **Leevendus** : varundage krüpteerimisvõti alati eraldi, ideaaljuhul paroolihalduris või KMS.

### 4. stsenaarium: ketas on täis

SQLite tagastab `SQLITE_FULL` vead. Vaba kettaruumi, siis:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Ühised toimingud

### Kontrollige lauda

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Loendage ridu kõigis tabelites

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Lähtestage (pühkige) kõik andmed

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

a** valikuline** lähtestamine (jätke pakkujad alles, kustutage kasutus):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Ekspordi ühtne tabel

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Tõrkeotsing

### „Andmebaas on lukustatud“

Teine protsess hoiab kirjutuslukku. Tehke üht järgmistest:

- Oodake, kuni teine protsess lõpetab (kontrollige käsuga `lsof | grep storage.sqlite`)
- Lõpetage teine protsess
- Kui probleem püsib, taaskäivitage OmniRoute

### „Välisvõtme piirangu kontroll ebaõnnestus“

Domeenimoodul rikub viiteterviklust. Kontrollige järgmist:

- Sõltuvates tabelites olevad orvuks jäänud read
- Kaskaadkustutused, mis ei levinud edasi
- Hiljutine migratsioon, mis muutis välisvõtit

Rikkumiste leidmiseks käivitage `PRAGMA foreign_key_check;`.

### „Mälu on otsas“

SQLite'i mällu vastendatud sisend/väljund ületab operatsioonisüsteemi piirangut. Vähendage seda SQLite'i pragma abil:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB 256MB asemel
```

Või keelake see:

```sql
PRAGMA mmap_size = 0;
```

### „Migratsioon ebaõnnestus poole pealt“

Migratsioon käivitati transaktsioonis, seega oleks see pidanud tagasi pöörduma. Kui seda ei juhtunud:

1. **Peatage OmniRoute** (et vältida edasisi katseid)
2. **Kontrollige andmebaasi olekut** tööriistaga `sqlite3`
3. **Parandage osaline migratsioon** käsitsi
4. **Käivitage OmniRoute uuesti** (migratsiooni proovitakse uuesti)

Selle vältimiseks testige migratsioone alati esmalt andmebaasi koopial.

---

## Vaata ka

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — kasutustabelid
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — tervise jälgimine
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — vabastusvool
- Allikas: `src/lib/db/`
