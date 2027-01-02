# Database Schema & Operations Guide (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute koristi**SQLite sa WAL vođenjem dnevnika** kao svoju glavnu trgovinu, sa**AES-256-GCM** šifriranje u mirovanju za osjetljiva polja. Ovaj vodič pokriva shemu, migracije, backup/recovery i operativne runbookove.

**Izvori:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (bazne tablice)
- `src/lib/db/migrationRunner.ts` — verzirane migracije
- `src/lib/db/migrations/` — verzionirane SQL datoteke
- `src/lib/db/encryption.ts` — pomoćnici šifriranja
- `src/lib/db/backup.ts` — sigurnosna export/import
- `src/lib/db/healthCheck.ts` — zdravstvena dijagnostika

---

## Zašto SQLite?

OmniRoute je odabrao SQLite umjesto PostgreSQL-a/MySQL-a iz nekoliko razloga:

| Čimbenik              | SQLite                                      | PostgreSQL                                 |
| --------------------- | ------------------------------------------- | ------------------------------------------ |
| **Implementacija**    | Ugrađen — nije potreban zaseban poslužitelj | Zahtijeva postavljanje poslužitelja        |
| **Enkripcija**        | Na razini aplikacije (AES-256-GCM)          | Ugrađeni TDE                               |
| **Performanse**       | Brži za mala/srednja radna opterećenja      | Bolji za golem broj istodobnih zapisivanja |
| **Istodobnost**       | WAL način omogućuje istodobna čitanja       | Potpuni MVCC                               |
| **Sigurnosna kopija** | Kopiranje jedne datoteke                    | `pg_dump` ili snimka datotečnog sustava    |
| **Slučaj uporabe**    | Instalacija po korisniku, ugrađeno rješenje | Višekorisnički SaaS                        |

Za implementacije s **jednim korisnikom i jednom instancom** (primarni slučaj uporabe za OmniRoute), SQLite je jednostavniji i brži.

### WAL dnevnik

`core.ts` otvara bazu podataka u načinu rada **WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL omogućuje **istodobna čitanja** tijekom zapisivanja — što je važno za nadzornu ploču koja izvršava upite dok se zahtjevi bilježe.

Zadana veličina predmemorije iznosi **65,536 KiB (64 MiB)**. SQLite negativnu vrijednost
`cache_size` tumači kao približnu gornju granicu u KiB i dodjeljuje stranice prema potrebi.
**Postavke > Sustav i pohrana > Veličina predmemorije** prihvaća cijele brojeve od **1 do
1,000,000 KiB**; spremanjem postavke ona se primjenjuje na aktivnu vezu s bazom podataka,
a OmniRoute pri pokretanju vraća pohranjenu vrijednost.

---

## Lokacija baze podataka

SQLite datoteka pohranjena je na sljedećoj lokaciji:

| OS      | Putanja                                                             |
| ------- | ------------------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                                       |
| macOS   | `~/.omniroute/storage.sqlite`                                       |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                           |
| Docker  | `/app/data/storage.sqlite` (može se konfigurirati putem `DATA_DIR`) |

Prateće datoteke:

- `storage.sqlite-wal` — dnevnik zapisivanja unaprijed
- `storage.sqlite-shm` — datoteka dijeljene memorije
- `call_logs/` — artefakti sadržaja zahtjeva (ako je omogućeno)

**Promjena lokacije:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Arhitektura modula domene

OmniRoute-in kod baze podataka živi u TypeScript modulima najviše razine u `src/lib/db/`. Svaki modul domene:

- Posjeduje jednu ili više specifičnih tablica
- Izvoz unesenih CRUD funkcija
- Nikada ne dodiruje stolove drugog modula
- Koristi `getDbInstance()` iz `core.ts` za pristup DB

### DB moduli najviše razine

Ispod je uzorak osnovnih modula; pogledajte direktorij `src/lib/db/` za potpuni popis:

| Modul                   | Stolovi                                                        | Odgovornost                                                                                  |
| ----------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | registracija i vjerodajnice pružatelja OAuth/API ključa                                      |
| `models.ts`             | `key_value` (podaci o modelu)                                  | Definicije modela, mogućnosti, cijene                                                        |
| `combos.ts`             | `combos`                                                       | Kombinirane konfiguracije i redoslijed usmjeravanja                                          |
| `apiKeys.ts`            | `api_keys`                                                     | životni ciklus API ključa, opseg, praćenje kvota                                             |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Konfiguracija sustava i dijeljena KV trgovina                                                |
| `backup.ts`             | —                                                              | Sigurnosne kopije export/import operacija                                                    |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Proxy konfiguracije i pravila usmjeravanja                                                   |
| `prompts.ts`            | `prompt_templates`                                             | Predlošci upita za višekratnu upotrebu, verzija                                              |
| `webhooks.ts`           | `webhooks`                                                     | Webhook pretplate i zapisnici vođeni događajima                                              |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Revizijsko bilježenje po zahtjevu (izborno, velika količina)                                 |
| `domainState.ts`        | `domain_*`                                                     | Proračuni domene, prekidači strujnog kruga, zaključavanja, povratni lanci, povijest troškova |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | API ključevi za MCP/A2A na popisu dopuštenih                                                 |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Povijesna upotreba kvote                                                                     |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapirajte modele na zadane kombinacije                                                       |
| `cliToolState.ts`       | `cli_tool_state`                                               | Stalno stanje specifično za CLI                                                              |
| `encryption.ts`         | —                                                              | Pomoćnici za encrypting/decrypting polja                                                     |
| `readCache.ts`          | —                                                              | Predmemorija u memoriji za operacije koje zahtijevaju puno čitanja                           |
| `secrets.ts`            | `key_value` (kriptirani unosi)                                 | Šifrirana tajna pohrana                                                                      |
| `stateReset.ts`         | —                                                              | Wipe/reset DB stanje za testiranje                                                           |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Kontekst sesije za primopredaju agenta                                                       |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Praćenje korištenja                                                                          |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Konfiguracija kompresije                                                                     |

### Granice modula

Osnovno arhitektonsko pravilo:** moduli ne pristupaju izravno jedni drugima tablicama** . Za rad s podacima drugog modula, uvezite funkciju iz tog modula.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Ovo se pravilo provodi pregledom koda — nema statičke provjere, ali se kršenja označavaju.

---

## Osnovna shema

`core.ts` definira osnovne tablice u `SCHEMA_SQL` i stvara ih kada otvori bazu podataka, prije pokretanja migracija. Migracija `001_initial_schema.sql` se stoga bilježi kao već primijenjena.

### Osnovne tablice

| Stol                       | Svrha                                              | Ključni stupci                                                          |
| -------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Vjerodajnice davatelja (kriptirane)                | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informacije o usmjeravanju čvora pružatelja usluga | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Opća trgovina KV                                   | `namespace`, `key`, `value`                                             |
| `combos`                   | Kombinirane definicije usmjeravanja                | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API ključevi za gateway                            | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metapodaci baze podataka                           | `key`, `value`                                                          |
| `usage_history`            | Zatražite evidenciju korištenja                    | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Zahtjev za korisni teret i odgovore                | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Dnevnici zahtjeva za proxy                         | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Lanci od modela do pružatelja usluga               | `model`, `chain`                                                        |
| `domain_budgets`           | Proračuni potrošnje po domeni                      | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Povijest resetiranja proračuna                     | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Praćenje troškova po domeni                        | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Stanje ograničenja brzine domene                   | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Stanje prekidača po domeni                         | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM predmemorija odgovora                          | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Povijesne snimke kvota                             | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API predlošci ključeva                             | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Dodatne tablice (dodane kasnijim migracijama)

Naknadne migracije dodaju tablice kao što su:

- `cli_tool_state` (migracija 011) — CLI stanje alata
- `mcp_*` tablice — MCP revizija poslužitelja
- `a2a_*` tablice — A2A stanje zadatka
- `usage_*` tablice — praćenje korištenja
- `plugin_*` tablice — sustav dodataka
- `skill_executions` — povijest izvršenja vještine
- `memory_*` tablice — memorijski sustav
- `compression_*` tablice — sustav kompresije
- `webhook_*` tablice dnevnik isporuke — webhooka
- `acp_*` tablice — Agent Client Protocol
- `oneproxy_*` tablice — 1proxy tržište
- `proxy_assignments` — povezivanja opsega proxyja
- `detailed_call_artifacts` — artefakti zapisnika poziva metapodaci
- `quota_alert_history` — revizija upozorenja o kvoti
- `command_code_auth_sessions` — naredbeni kod OAuth sesije

Potpuni popis tablica nalazi se u `src/lib/db/migrations/`.

---

## Migracije

OmniRoute koristi** verzirane, idempotentne migracije** u `src/lib/db/migrations/`. Svaka migracija je jedna SQL datoteka. Dva formata imenovanja koegzistiraju; verzija zabilježena u `_omniroute_migrations` je numerički prefiks.

### Imenovanje migracije

| Format                                              | Primjer                              | Koristi se za                                                                                                                                                             |
| --------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (točno 3 znamenke)            | `241_seen_models.sql`                | Stara serija `001`–`241`. Zamrznuto kada je format vremenske oznake stigao (`240` i `241` su spojeni neposredno prije njega): nijedna nova datoteka ne dobiva redni broj. |
| `YYYYMMDDHHMMSS_description.sql` (14 znamenki, UTC) | `20261113120000_add_usage_index.sql` | Svaka migracija stvorena od 13.11.2026.                                                                                                                                   |

Zašto promjena: sa sekvencijalnim brojevima, paralelni PRs odabrao je isti sljedeći broj i svi osim jednog morali su ponovno numerirati prije spajanja. UTC vremenska oznaka svakom PR daje vlastitu verziju.

Pravila za format vremenske oznake (provodi `npm run check:migration-numbering`, dijeli se s generatorom u `scripts/check/lib/migrationNaming.mjs`):

- Vremenska oznaka je pravi UTC datum i vrijeme, ne prije `20261113000000` i ne više od 10 minuta u budućnosti.
- Opis je mala `snake_case` koja počinje slovom (`a-z`, `0-9`, jedan `_` između riječi), najviše 80 znakova.
- Dvije datoteke s istom vremenskom oznakom su duplikat.
- Pravilo bez praznina primjenjuje se samo na stare nizove: svaki broj od `001` do `241` mora postojati, osim poznatih praznina `026`, `055` i `121`. Brisanje `241` (ili bilo koje stare datoteke) ne uspijeva. `001` i `241` nikada se ne mogu dodati na popis dopuštenih `KNOWN_GAPS`. Datoteke s vremenskom oznakom nikada ne stvaraju prazninu.
- Svaki unos u `src/lib/db/migrations/` mora biti obična datoteka s važećim imenom `.sql` malim slovima. Direktorij, simbolička veza, `.SQL` ili `.sql.bak` datoteka, skrivena datoteka ili ime s razmakom ne prolaze vrata, jer bi ih trkač tiho preskočio ili bi se srušio pri dizanju.

**Primijeni narudžbu.** Trkač razvrstava prema numeričkoj vrijednosti prefiksa, a ne prema tekstu: prvo stare `001`–`241` datoteke, zatim datoteke s vremenskom oznakom prema redoslijedu vremenske oznake, zatim svi direktoriji s prostorom imena registrirani sa `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (verzije kao što je `ee-001`). Migracija na čekanju je svaka datoteka čija verzija nije u `_omniroute_migrations`, tako da se migracija iz starije grane koja se spaja nakon novije još uvijek primjenjuje na postojeće baze podataka.

**Vremenska oznaka je redoslijed stvaranja, a ne redoslijed spajanja.** Ako vaša migracija ovisi o tablici ili stupcu stvorenom migracijom s a** noviji** timestamp (na primjer, jedan iz drugog PR koji se prvi spojio), nova baza podataka bi prva pokrenula vašu i ne bi uspjela. Dok je vaš PR još otvoren, ponovno generirajte naziv datoteke pomoću `npm run db:new-migration` tako da dobije noviju vremensku oznaku ili ga učinite neovisnim. `npm run test:migrations:fresh` primjenjuje svaku migraciju na praznu bazu podataka i hvata ovo.

### Spojena migracija nikada se ne briše niti preimenuje

Jednom kada je datoteka za migraciju na grani izdanja ili `main`, već je pokrenuta na homolognim bazama podataka i bazama podataka razvojnih programera, na VPS instalacijama i u Enterprise sync-u. Od tada nadalje:

- **Nikad ga nemojte brisati.** Svježe instalacije izgubile bi svoju shemu dok je nadograđene baze podataka zadržavaju.
- **Nikada ga ne preimenujte.** Verzija u `_omniroute_migrations` više ne bi odgovarala datoteci, pa bi je svaka baza podataka koja ju je već primijenila ponovno pokrenula. Neidempotentni SQL zatim duplicira podatke ili zaustavlja pokretanje.
- **Trebate drugačiju shemu?** Kreirajte novu migraciju sa `npm run db:new-migration`.

Preimenovanje je sigurno samo za datoteku koja još nije spojena, što je slučaj na koji se odnose naputci vrata. Oznaka izdanja ovdje ne mijenja ništa: svaki pritisak na `release/v*` granu objavljuje Docker `:next` sliku i radi na homologu, VPS instalacijama i Enterprise sinkronizaciji, tako da je spojena migracija pokrenuta na pravim bazama podataka prije nego što postoji bilo kakva `vX.Y.Z` oznaka. Vrata ne uspijevaju svako uklanjanje osnovne datoteke, označene ili ne.

- **Vraćanje spojene migracije.** `git revert` koja briše datoteku ne uspijeva pristupiti vratima. Zadržite datoteku i poništite njezinu shemu u novoj migraciji: `npm run db:new-migration -- <description>`, sa `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` i tako dalje. Nadograđene i svježe baze podataka tada završavaju s istom shemom.
- **Jedno prihvaćeno preimenovanje: unos kompatibilnosti i identičan sadržaj.** Ako se spojena datoteka mora premjestiti (na primjer, dvije spojene datoteke dijele vremensku oznaku i pokretač se zaustavlja zbog sudara verzija), preimenujte kasniju bez dodirivanja njenog SQL i dodajte `{ fromVersion, fromName, toVersion, toName }` u `RENAMED_MIGRATION_COMPATIBILITY` u `src/lib/db/migrationRunner/constants.ts`. Baze podataka koje su primijenile staru verziju premještaju `_omniroute_migrations` redak umjesto ponovnog pokretanja datoteke. Vrata upozoravaju na takvo preimenovanje i uvijek izvode provjeru komutacije na njemu, bez obzira na novu vremensku oznaku: nove instalacije primjenjuju datoteku na njenoj novoj poziciji, nadograđene baze podataka ne, stoga odaberite novu vremensku oznaku blizu stare. Vrata ne uspijevaju preimenovati ako se sadržaj promijenio (promjena sheme i dalje ide u novu migraciju) ili ako ciljna datoteka unosa nije na disku.
- **Nikada nemojte preimenovati unutar iste vremenske oznake.** Preimenovanje koje zadržava vremensku oznaku i mijenja samo opis ne prolazi vrata, sa ili bez unosa. S unosom čiji je `toVersion` jednak `fromVersion`, pokretač briše stari `_omniroute_migrations` red i ponovno primjenjuje datoteku na svaku bazu podataka koja ju je već pokrenula. Bez unosa, pokretač prati samo verziju: preskače datoteku u tim bazama podataka (novi sadržaj se tamo nikada ne pokreće) i bilježi pogrešku ponovnog numeriranja pri svakom pokretanju. Upotrijebite drugu vremensku oznaku i unos kompatibilnosti ili zadržite naziv.
- **Vrata provjeravaju da se preimenovana datoteka ne pokreće ponovno.** Za svako pokriveno preimenovanje, vrata prosljeđuju novi naziv datoteke u provjeru komutacije pomoću `--must-not-apply`. Provjera pokreće nadograđenu bazu podataka s pravim pokretačem, a ako pokretač ponovno primijeni tu datoteku (na primjer, zato što unos ima pogrešnu verziju ili naziv, ili zato što parser teksta vrata čita `constants.ts` drugačije od TypeScript), vrata ne uspijevaju sa `migration renomeada rodaria de novo` i traži od vas da provjerite stare i nove verzije i imena unosa.

### Što vrata uspoređuju s bazom

Prilikom pokretanja zahtjeva za povlačenjem i reda čekanja spajanja, `npm run check:migration-numbering` uspoređuje `src/lib/db/migrations/` na disku s istim direktorijem u osnovnoj grani. Baza je, ovim redoslijedom: `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` varijabla ili, kada je `GITHUB_EVENT_NAME` `pull_request`, `pull_request_target` ili `merge_group`, prvi roditelj predaje spajanja, `merge_group.base_sha` sadržaja događaja ili `git merge-base HEAD origin/$GITHUB_BASE_REF`. U zahtjevu za povlačenjem ili izvođenju reda čekanja spajanja bez razrješive baze, vrata ne uspijevaju. Izvan CI bez `--base` ispisuje `comparação com a base: pulada (sem --base)` i preskače ova pravila.

`--base-latest-tag` se uspoređuje s najnovijom oznakom izdanja (`vX.Y.Z` prema semverskom redoslijedu; sufiksirane oznake kao što su nightlies se ne računaju) koja je u povijesti `HEAD`, s istim pravilima kao i `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) pokreće vrata na ovaj način, jer push i planirana izvođenja nemaju bazu zahtjeva za povlačenjem i spajanje može sletjeti bez novog CI izvođenja. Bez oznake izdanja u povijesti vrata ne uspijevaju; pokrenite `git fetch --tags` (u CI, `actions/checkout` sa `fetch-depth: 0` donosi oznake).

| Promjena na zahtjevu za povlačenjem                                                                          | Proizlaziti                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Datoteka koja postoji na bazi je preimenovana, sa `RENAMED_MIGRATION_COMPATIBILITY` unosom                   | **Upozorenje** ako je sadržaj identičan, a provjera komutacije radi bez obzira na novu vremensku oznaku; ne uspijeva ako nova pozicija promijeni konačnu shemu (poništi preimenovanje ili odabere drugu novu vremensku oznaku na kojoj putuje) ili ako bi pokretač ponovno primijenio preimenovanu datoteku na nadograđenu bazu podataka.** ne uspijeva** ako se promijeni sadržaj. |
| Datoteka koja postoji na bazi se preimenuje zadržavajući svoju vremensku oznaku (mijenja se samo opis)       | **ne uspijeva** , sa ili bez unosa: trkač bi ga ponovno primijenio (s unosom) ili preskočio po verziji (bez njega). Upotrijebite drugu vremensku oznaku i unos kompatibilnosti ili zadržite naziv.                                                                                                                                                                                  |
| Datoteka koja postoji na bazi se briše ili preimenuje bez unosa                                              | **ne uspijeva** , bez obzira nalazi li se datoteka u oznaci izdanja. Da biste to poništili, vratite datoteku pomoću `git checkout <base> -- src/lib/db/migrations/<file>`; da vratite njegovu shemu, dodajte novu migraciju sa `DROP ... IF EXISTS`.                                                                                                                                |
| Datoteka koja postoji na bazi ima drugačiji sadržaj                                                          | **Upozorenje** ( `::warning` napomena u GitHub akcijama), i pokreće se provjera komutacije. Ne uspijeva ako uređivanje mijenja konačnu shemu, jer nadograđene baze podataka ne primjenjuju ponovno uređenu datoteku: stavite promjenu u novu migraciju. Bezopasna izmjena (komentar, `IF NOT EXISTS`) samo upozorava.                                                               |
| Datoteka s vremenskom oznakom dodaje se s vremenskom oznakom koja nije novija od najnovije u bazi            | Pokreće provjeru komutacije, opisanu u nastavku.                                                                                                                                                                                                                                                                                                                                    |
| `NNN_` datoteka starog formata dodaje se s brojem ispod najnovije datoteke starog formata baze               | **ne uspijeva** , čak i ako je `KNOWN_GAPS` uređen u istom zahtjevu za povlačenjem: stara serija je zamrznuta, kreirajte migraciju pomoću `npm run db:new-migration`. Prihvaćaju se datoteke starog formata iznad najnovije baze (zahtjev za povlačenjem `release/v*` u `main` ).                                                                                                   |
| Datoteka koja nije u redu, uređena ili preimenovana sadrži `INSERT`, `UPDATE`, `DELETE` ili `REPLACE` izjave | **Upozorenje** : provjera komutacije ne uspoređuje podatke, stoga provjerite mijenja li rezultat redoslijed kojim se primjenjuju nadograđene i svježe baze podataka.                                                                                                                                                                                                                |

Jedno pokretanje provjere komutacije pokriva zajedno datoteke koje nisu u redu, uređene i preimenovane datoteke.

Provjera komutacije (`scripts/check/migration-commutation.ts`) gradi dvije privremene baze podataka sa stvarnim putem instalacije:** nadograđeno** jedan (pokretanje s osnovnim migracijama, zatim ponovno pokretanje na istoj datoteci s migracijama zahtjeva za povlačenjem) i** svježe** jedan (jedno pokretanje s migracijama zahtjeva za povlačenjem). Uspoređuje dobivene sheme: tablice i stupce (zanemarujući redoslijed stupaca), UNIQUE / PRIMARY KEY i FOREIGN KEY ograničenja, normalizirani `CREATE TABLE` tekst svake tablice (koji pokriva CHECK ograničenja, uspoređivanja, generirane stupce i opcije tablice), indekse, okidače i prikaze. Podaci retka se ne uspoređuju. Ako se poklapaju, vrata ispisuju da datoteka nije u redu, ali prelazi na posao i prolazi. Ako se razlikuju, vrata ne uspijevaju s razlikom i savjetom za slučaj: za datoteku koja nije u redu, ponovno generirajte njezino ime sa `npm run db:new-migration`, što je sigurno jer datoteka još nije spojena; za uređenu osnovnu datoteku, vratite osnovni sadržaj i stavite promjenu u novu migraciju; za preimenovanu datoteku, poništite preimenovanje ili odaberite drugu novu vremensku oznaku gdje se mijenja, nikada istu vremensku oznaku s drugim nazivom. Ako se sama provjera ne može pokrenuti, vrata ne uspijevaju u CI i upozoravaju samo lokalno. Za uređenu osnovnu datoteku, nadograđena baza podataka izgrađena je sa sadržajem baze te datoteke, a drugo pokretanje je preskače jer je njezina verzija već snimljena. Za preimenovanu datoteku, nadograđena baza podataka izgrađena je s datotekom pod njezinim starim imenom, a drugo pokretanje pomiče njezin `_omniroute_migrations` redak kroz unos kompatibilnosti umjesto ponovnog pokretanja; vrata prosljeđuju novo ime sa `--must-not-apply`, tako da provjera ne uspijeva ako ga primijeni drugo dizanje. Ako se migracija zahtjeva za povlačenjem ne uspije primijeniti na nadograđenoj stazi, to jest, nakon svake migracije baze (bez obzira na to ne uspije li ili ne pri novoj instalaciji), vrata izvješćuju `migration do PR não aplica` i traže od vas da popravite SQL prema trenutnoj shemi baze; ako datoteka ovisi o drugoj migraciji zahtjeva za povlačenjem s kasnijom vremenskom oznakom, ponovno generirajte njezino ime pomoću `npm run db:new-migration`.

Za lokalno pokretanje iste usporedbe, izričito proslijedite bazu, na primjer `npm run check:migration-numbering -- --base origin/<base-branch>` ili `npm run check:migration-numbering -- --base-latest-tag` za usporedbu s najnovijim izdanjem.

### Pretvaranje Open PR's `NNN` migracije

Zahtjev za povlačenjem otvoren prije preklopnika još uvijek može sadržavati sekvencijalnu datoteku kao što je `242_add_widgets.sql`. Stari brojevi iznad `241` su odbijeni, stoga ih pretvorite prije spajanja:

1. **Preimenujte datoteku pomoću generatora, zadržavajući opis.** Pokrenite `npm run db:new-migration -- <same description>` da dobijete novi naziv, premjestite SQL u njega i izbrišite staru `NNN_` datoteku. Opis mora ostati identičan: unos kompatibilnosti u nastavku odgovara njemu.
2. **Dodajte unos kompatibilnosti ako je trajna baza podataka pokretala stari broj.** Ako je bilo koja baza podataka koja se čuva (homolog, VPS, vlastita instalacija suradnika) pokrenula izgradnju PR sa `NNN_` datotekom, dodajte `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` u `RENAMED_MIGRATION_COMPATIBILITY` u `src/lib/db/migrationRunner/constants.ts`. Ovo je** potreban za `237` do `241`** : ti utori sada drže kanonske `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` i `241_seen_models.sql`, a bez unosa takva baza podataka zauvijek preskače kanonsku migraciju i ponovno pokreće pretvorenu. Također radi za utor koji ostaje prazan, kao što je `242`, kada je odredište vremenska oznaka. Ako ste u nedoumici, dodajte unos. Gdje ćete ga dodati u nizu nije važno: kada ciljni utor unosa još uvijek sadrži red koji drugi unos pomiče (na primjer `237` drži PR red dok stariji `usage_history_calculated_cost` red čeka da pređe u `237`), pokretač dopušta tom unosu da čeka dok se utor ne oslobodi. Samo stvarni sukob, kao što je utor koji drži red bez unosa koji se pomiče, ili dva unosa koji zamjenjuju utore, zaustavlja pokretanje s `Cannot reconcile ...`.
3. **Držite SQL idempotentnim** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), jer konvertirana migracija može susresti bazu podataka u kojoj njezina shema već postoji.
4. **Premjestite posebne slučajeve s ključem verzije.** Ako je PR dodao velika i mala slova za svoj stari broj u `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ili u `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), promijenite ključ u novu vremensku oznaku.

`tests/unit/db/codex-fence-migration-rename.test.ts` je radni primjer testa za preimenovanu migraciju.

### Povratak na grane prije preklopnika

Nikada ne birajte ili vraćajte `YYYYMMDDHHMMSS_` datoteku u ogranak koji je prethodio prebacivanju (na primjer, stariji ogranak `release/v*` ). Tamošnji pokretač razvrstava nazive datoteka kao tekst, tako da bi se datoteka s vremenskom oznakom izvodila između `201_` i `202_` na novoj bazi podataka, a stara vrata tamo ne razumiju 14-znamenkasti prefikse. Na takvoj grani zapišite promjenu kao vlastitu sljedeću `NNN_` datoteku te grane, idempotentnu, tako da je bez operacije kada verzija s vremenskom oznakom stigne kasnije.

### Kako se odvijaju migracije

Pri pokretanju, `migrationRunner.ts`:

1. Stvara `_omniroute_migrations` tablicu ako ne postoji
2. Upiti za već primijenjene migracije
3. Primjenjuje sve nove migracije redom, svaku u transakciji
4. Bilježi svaku primijenjenu migraciju s vremenskom oznakom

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

### Idempotencija

Migracije moraju biti** idempotentan** — njihovo pokretanje dvaput bi trebalo biti bez operacije:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Koristite klauzule `IF NOT EXISTS`, `IF EXISTS` i `OR IGNORE` / `OR REPLACE` slobodno.

### Dodavanje nove migracije

1. **Stvorite datoteku s generatorom** : `npm run db:new-migration -- <description>` (na primjer `npm run db:new-migration -- add combo priority`). Zapisuje `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` s trenutnim UTC vremenom i zaglavljem komentara, pomiče se jednu sekundu naprijed ako se ta vremenska oznaka uzme i nikada ne prepisuje datoteku. Ne birajte broj rukom.
2. **Koristite siguran DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Pažljivo ispunite podatke** : koristite `UPDATE ... WHERE ...` za rukovanje postojećim redovima
4. **Provjerite redoslijed i imenovanje** : `npm run test:migrations:fresh` (sve migracije na praznoj bazi podataka) i `npm run check:migration-numbering`. Husky pre-commit hook samostalno pokreće `check:migration-numbering` kada commit postavlja datoteku pod `src/lib/db/migrations/`, tako da ručno odabrano ili loše oblikovano ime (na primjer `242_x.sql`) ne uspije u commitu lokalno s istom porukom koju CI ispisuje. Udica provjerava samo imena, duplikate i smrznutu seriju `001`–`241` ; usporedba s bazom PR (uklonjene, preimenovane ili migracije izvan redoslijeda) i dalje se izvodi u CI
5. **Test na kopiji** : nikada ne izvodite neprovjerene migracije na proizvodnju
6. **Tablica stvorena iz koda također treba migraciju** : ako modul također stvara tablicu lijeno (`CREATE TABLE IF NOT EXISTS`, čuva se kao staza samoiscjeljivanja), migracija je mora kreirati s istim DDL. U suprotnom čista instalacija i nadograđena instalacija završe s različitim shemama, ovisno o tome je li se ta staza koda izvodila. `tests/unit/db/lazy-table-migration-guard.test.ts` skenira `src/` i `open-sse/` i ne uspijeva na lijenom `CREATE` bez migracije (#20557). Primjer: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Primjer:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Unatrag nekompatibilne promjene** (npr. ispuštanje stupaca) su lukavi. OmniRoute podržava li NOT stariju verziju — nakon što se primijeni migracija, promjena sheme je trajna. Planirajte u skladu s tim.

---

## Šifriranje u mirovanju

Osjetljiva polja (ključevi API, tokeni OAuth, nizovi veze) šifriraju se u mirovanju pomoću**AES-256-GCM** .

### Kako to radi

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Gdje se koristi

- `provider_connections.api_key` — šifriran na razini aplikacije
- `provider_connections.access_token`, `refresh_token`, `id_token` — šifrirano na razini aplikacije
- `key_value` unosi sa `namespace = "secrets"` — šifriranim na razini aplikacije
- `proxy_registry.password` — šifriran na razini aplikacije
- `webhooks.secret` — šifriran na razini aplikacije (ključ s kojim je napravljen potpis webhooka)

Proxy lozinke i tajne web-dojavnika šifriraju se kada se spremaju pomoću `STORAGE_ENCRYPTION_KEY` skupa. Redovi spremljeni prije postavljanja ključa ne prepisuju se pri pokretanju: oni ostaju čisti tekst dok se ponovno ne urede i spreme, au međuvremenu nastavljaju raditi. Za šifriranje starog retka otvorite proxy ili webhook na nadzornoj ploči i ponovno ga spremite.

### Ključ šifriranja

Ključ za šifriranje je izveden iz a** lozinka** (postavljeno putem `STORAGE_ENCRYPTION_KEY` env var) i a** sol** (pohranjeno u DB). Oba su potrebna za dešifriranje podataka.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritično** : Gubitak ključa za šifriranje znači gubitak pristupa svim šifriranim podacima.** Sigurnosno kopirajte ključ odvojeno od baze podataka** .

### Što je NOT šifrirano

Zbog izvedbe, sljedeće se pohranjuje u otvorenom tekstu:

- Imena za prikaz davatelja usluga
- Definicije modela (već javno)
- Pravila usmjeravanja
- Evidencija korištenja (bez PII)

---

## Napomene o šifriranju (v3.8.16+)

OmniRoute koristi **`migrateLegacyEncryptedString()`** za transparentno rukovanje dvjema shemama šifriranja:

- **Naslijeđena** (prije v3.5.0): „šifriranje” temeljeno na XOR-u (nije prava kriptografija)
- **Trenutačna**: AES-256-GCM s odgovarajućim IV-om i autentifikacijskom oznakom

Pomoćna funkcija za migraciju otkriva naslijeđeni format i pri prvom čitanju ponovno šifrira podatke novom shemom. To znači da možete nadograditi staru bazu podataka bez gubitka vjerodajnica.

---

## Predmemorija za čitanje

Za podatke koji se često čitaju (modele, pružatelje usluga, postavke), `readCache.ts` pruža **predmemoriju u memoriji**:

```ts
// Predmemorirano pri pokretanju, poništava se pri zapisivanju
const providers = await getCachedProviders(); // Brzo, iz memorije
const fresh = await listProviders(); // Sporo, pristupa bazi podataka
```

| Predmemorirani entitet | Ključ predmemorije | TTL            |
| ---------------------- | ------------------ | -------------- |
| `models`               | `models:v1`        | Do zapisivanja |
| `provider_connections` | `providers:v1`     | Do zapisivanja |
| `settings`             | `settings:v1`      | Do zapisivanja |
| `combos`               | `combos:v1`        | Do zapisivanja |

Predmemorija se poništava pri svakom zapisivanju u odgovarajuću tablicu.

---

## Sigurnosno kopiranje i oporavak

### Ručna sigurnosna kopija

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Datoteka sigurnosne kopije uključuje:

- Sve DB tablice (serializirane u JSON)
- Artefakti zapisnika poziva (base64-encoded, izborno)
- Postavke + tajne (kriptirane)
- Konfiguracija dodatka

### Vratiti

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Upozorenje** : Restore prepisuje cijeli DB. Zaustavite klijente i sve druge procese koji koriste ovaj podatkovni direktorij, uključujući instance u stanju pripravnosti, prije pokretanja vraćanja ili uvoza SQLite sigurnosne kopije. Držite te procese zaustavljene dok operacija ne završi.

Mrežno vraćanje (`POST /api/db-backups`) i SQLite uvoz (`POST /api/db-backups/import`) vraćaju HTTP 409 ako otkriju drugu vezu pomoću izvorne SQLite baze podataka u WAL (zapisnik pisanja unaprijed). Ovo je najbolja provjera, a ne isključivo zaključavanje zamjene datoteke. Može propustiti proces koji je otvorio datoteku, ali nije pokrenuo svoju prvu SQL naredbu, ili onaj koji otvara datoteku nakon konačne provjere. Nije dostupan za datoteke koje nisu WAL ili `sql.js` upravljački program. Uspješno vraćanje ili uvoz nije dokaz da su drugi procesi zaustavljeni.

### Automatizirano sigurnosno kopiranje

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Raspored se izvršava na strani poslužitelja pozadinskim poslom koji otkucava svakih 30 sekundi (zadano) i procjenjuje cron izraz u odnosu na vrijeme lokalnog poslužitelja.

| Varijabilna                                 | Zadano  | Opis                                                                                                              |
| ------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Tick interval u ms (min `5000`). Mora biti kraće od 60 s da bi pouzdano sletjelo unutar odgovarajuće cron minute. |

### SQLite Hot Backup

Za sigurnosno kopiranje živog DB bez prekida rada:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Ovo koristi SQLite-inu mrežnu sigurnosnu kopiju API — siguran za rad dok OmniRoute radi.

---

## Podešavanje performansi

### način WAL

WAL je omogućen prema zadanim postavkama. Za velika opterećenja pisanja, razmotrite sljedeće:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ne postavlja `journal_size_limit`. Kontrolna točka premješta WAL okvire u glavnu datoteku, ali WAL datoteka zadržava najveću dodijeljenu veličinu. `OMNIROUTE_WAL_GUARD_MAX_MB` čuvar samo upozorava i pokreće `wal_checkpoint(RESTART)`, koji preskače dok radnik provjere zdravlja, `VACUUM` ili read ima otvorenu datoteku; to nije ograničenje veličine diska.

### Indeksi

Ključni indeksi za izvedbu (automatski stvoreni migracijama):

- `idx_models_provider` — traženje modela po pružatelju
- `idx_combo_targets_combo_id` — kombo ciljno proširenje
- `idx_usage_history_api_key_timestamp` — analitika korištenja
- `idx_quota_snapshots_api_key_window` — praćenje kvote
- `idx_call_logs_timestamp` — upiti zapisnika poziva

Za dodavanje novog indeksa kreirajte migraciju:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Memorijski preslikan I/O

Za vrlo velike baze podataka (> 10GB), mapiranje memorije može se prilagoditi preko SQLite pragme:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Zbijanje

Dugotrajne OmniRoute instance imaju koristi od povremenog `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Pokretanje mjesečno tijekom prozora s malim prometom. (WAL način rada smanjuje potrebu, ali je ne uklanja.)

Poslužitelj također sam pokreće `VACUUM`, na rasporedu stranice Storage ili sa svog gumba (`src/lib/db/vacuumScheduler.ts`). Puni `VACUUM` radi u podređenom procesu, tako da zahtjevi i `/healthz` nastavljaju raditi, ali SQLite zadržava zaključavanje pisanja dok ne završi:** piše fail u međuvremenu** , uključujući povijest korištenja, zapisnike zahtjeva i postavke. Zbog toga:

- Osvježene vjerodajnice, ograničenje upotrebe tokena, potrošnja proračuna i vrijeme hlađenja ili zadnja pogreška računa spremaju se kada `VACUUM` završi. Do tada ograničenje ne računa tu upotrebu, a račun koji je odbio jedan zahtjev može se ponovno pokušati na sljedećem.
- Ograničenja USD po ključu čitaju povijest korištenja. Njegova se pisanja pokušavaju ponoviti oko 30 sekundi i zatim se ispuštaju, tako da se većina korištenja s duljeg `VACUUM` nikada ne računa u njih.
- Posljednja upotreba računa ili API ključa, pin afiniteta sesije i model kombinacije korišten u sesiji se ne spremaju, tako da kružni postupak može ponovno odabrati isti račun.
- Nakon `401` zahtjev čeka do 30 sekundi za `VACUUM` prije nego što pokuša sa sljedećim računom.
- Zahtjev koji sadrži ekskluzivni zakup veze ne uspijeva jer se zakup ne može provjeriti.
- OAuth osvježavanja se zadržavaju tijekom `VACUUM` jer neki pružatelji prihvaćaju svaki token osvježavanja samo jednom i novi se ne može spremiti. Račun čiji pristupni token u međuvremenu istekne ne može se koristiti dok `VACUUM` ne završi.
- `VACUUM` se zaustavlja nakon 24 sata. SQLite tada odbacuje djelomičnu ponovnu izgradnju.
- Na bazi podataka od 128 MiB ili više, raspored nikada ne pokreće puni `VACUUM`. Zapisuje upozorenje i ostavlja zahtjev na čekanju. Pokrenite ga sa stranice za pohranu u tihom prozoru ili ga pokrenite izvanmrežno sa zaustavljenim poslužiteljem, što ne gubi zapise. Stranica prvo traži potvrdu.
- Baza podataka koja je već `auto_vacuum = INCREMENTAL`, bez spremljenog drugog načina, ne treba puni `VACUUM`; raspored vraća ograničenu skupinu stranica bilo koje veličine.
- Spremanje drugog `auto_vacuum` načina ne obnavlja datoteku. Promjena se bilježi i primjenjuje sljedećim punim `VACUUM`; do tada stranica za pohranu prikazuje način rada koji datoteka još uvijek koristi. Za izvanmrežnu konverziju velike baze podataka:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Nova veličina stranice primjenjuje se samo na spremanje ispod 128 MiB.

Dopustite slobodan prostor na disku približno dvostruko veći od veličine baze podataka, za SQLite privremenu kopiju i WAL.

---

## Provjera zdravlja

`src/lib/db/healthCheck.ts` pruža** Zdravstvena dijagnostika na razini DB** :

Oba glagola zahtijevaju autentifikaciju (`401` inače). `GET` samo dijagnoze; `POST` pokreće istu provjeru s uključenim `autoRepair`.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Odgovor je `DbHealthCheckResult` koji proizvodi `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Polje             | Značenje                                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` kada je `issues` prazan. `driver` nikad ne utječe na to.                                                                                      |
| `issues[].type`   | Jedan od `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                            |
| `repairedCount`   | Redovi popravljeni tijekom ove vožnje; uvijek `0` kada je `autoRepair` lažan.                                                                        |
| `backupCreated`   | Je li napravljena sigurnosna kopija prije popravka.                                                                                                  |
| `checkedAt`       | ISO vremenska oznaka koju dijeli izvođenje i bilo koja bilješka o popravku koju piše.                                                                |
| `driver.name`     | SQLite drajver koji poslužuje provjerenu bazu podataka.                                                                                              |
| `driver.degraded` | `true` kada zapisi nisu trajno podržani datotekom baze podataka — rezervni `sql.js` WASM (postojanost cijele datoteke) ili baza podataka u memoriji. |

Isti korisni teret vraća i alat `omniroute_db_health_check` MCP.

Provjera se također izvodi pri pokretanju i, prema zadanim postavkama, svakih 6 sati. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` mijenja interval; `0` isključuje periodičku provjeru. Osim pri pokretanju baze podataka pod 128 MiB, radi se u podređenom procesu i zaustavlja se nakon 30 minuta. Zamjenske `sql.js` baze podataka i baze podataka u memoriji nemaju podređeni proces: tamo provjera blokira poslužitelj i nema vremensko ograničenje. `sql.js` baza podataka bilo koje veličine provjerava se prije prvog zahtjeva, osim ako je `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` uključen. Dnevnik prikazuje početak, veličinu baze podataka, trajanje i sve pronađene probleme. Vraćanje sigurnosne kopije je odbijeno dok se izvodi provjera ili `VACUUM`.

Pokrenite `PRAGMA integrity_check` za otkrivanje oštećenja:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Ako vrati bilo što osim `ok`,** odmah prestanite koristiti bazu podataka** i vratiti iz sigurnosne kopije.

---

## Oporavak od katastrofe

### Scenarij 1: WAL datoteka izgubljena

`-wal` datoteka nedostaje, ali `-shm` i glavni DB su netaknuti:

```bash
# Recovers automatically on next open
omniroute
```

Ako SQLite ne može automatski oporaviti:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scenarij 2: Glavna DB datoteka oštećena

Kada OmniRoute ne može čitati `storage.sqlite`, preimenuje datoteku u `storage.sqlite.probe-failed-<timestamp>`, zaustavlja otvaranje baze podataka i imenuje tu datoteku u pogrešci. Ništa se ne briše, niti prazna baza podataka zauzima njegovo mjesto.

Ako imate sigurnosnu kopiju napravljenu pomoću `omniroute backup create` ili `omniroute backup auto enable`, zaustavite OmniRoute i vratite je:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

U suprotnom, koristite jednu od automatskih kopija koje poslužitelj čuva u `db_backups/`. Pogreška imenuje najnoviji koji se otvara i ima podatke. Sa zaustavljenim OmniRoute :

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Čuvajte `storage.sqlite.probe-failed-*` datoteku dok ne provjerite svoje podatke. Za početak s praznom bazom podataka, premjestite tu datoteku u drugu mapu i pokrenite OmniRoute.

`omniroute sync pull [outPath]` preuzima samo punu `.tar.gz` arhivu s poslužitelja koji radi (`GET /api/db-backups/exportAll`, potrebna je vjerodajnica operatera); ništa ne obnavlja.

### Scenarij 3: Izgubljen ključ šifriranja

**Oporavak nije moguć** bez ključa. Šifrirana polja su nečitljiva. Ponovno dodajte sve pružatelje ručno s novim vjerodajnicama.

> **Smanjenje** : Uvijek napravite sigurnosnu kopiju ključa za šifriranje zasebno, idealno u upravitelju lozinki ili KMS.

### Scenarij 4: Disk pun

SQLite će vratiti `SQLITE_FULL` pogreške. Oslobodite prostor na disku, zatim:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Uobičajene operacije

### Pregledajte stol

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Broji retke u svim tablicama

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Reset (brisanje) svih podataka

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Za a** selektivno** resetiraj (zadrži pružatelje usluga, izbriši korištenje):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Izvezi jednu tablicu

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Rješavanje problema

### "Baza podataka je zaključana"

Drugi proces drži zaključavanje za pisanje. Možete:

- Pričekati da drugi proces završi (provjerite pomoću `lsof | grep storage.sqlite`)
- Prekinuti drugi proces
- Ako problem potraje, ponovno pokrenuti OmniRoute

### "Ograničenje stranog ključa nije zadovoljeno"

Modul domene narušava referencijalni integritet. Provjerite:

- Retke bez povezanog nadređenog retka u ovisnim tablicama
- Kaskadna brisanja koja se nisu propagirala
- Nedavnu migraciju kojom je promijenjen strani ključ

Pokrenite `PRAGMA foreign_key_check;` kako biste pronašli nepravilnosti.

### "Nema dovoljno memorije"

SQLiteov memorijski mapirani U/I premašuje ograničenje operacijskog sustava. Smanjite ga pomoću SQLiteove pragme:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB umjesto 256MB
```

Ili ga onemogućite:

```sql
PRAGMA mmap_size = 0;
```

### "Migracija nije uspjela tijekom izvođenja"

Migracija se izvodila unutar transakcije, pa su promjene trebale biti poništene. Ako nisu:

1. **Zaustavite OmniRoute** (spriječite daljnje pokušaje)
2. **Provjerite stanje baze podataka** pomoću alata `sqlite3`
3. **Ručno ispravite** djelomičnu migraciju
4. **Ponovno pokrenite** OmniRoute (migracija će se ponovno pokušati izvršiti)

Kako biste to spriječili, migracije uvijek najprije testirajte na kopiji.

---

## Vidi također

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — tablice korištenja
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — praćenje zdravlja
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — protok otpuštanja
- Izvor: `src/lib/db/`
