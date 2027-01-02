# Database Schema & Operations Guide (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute používa**SQLite s žurnálovaním WAL** ako jeho primárny obchod, s**AES-256-GCM** pokojové šifrovanie pre citlivé polia. Táto príručka sa zaoberá schémou, migráciami, backup/recovery a prevádzkovými runbookmi.

**Zdroje:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (základné tabuľky)
- migrácie verzie `src/lib/db/migrationRunner.ts` —
- `src/lib/db/migrations/` — verzie SQL súborov
- pomocníci šifrovania `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — zálohovanie export/import
- `src/lib/db/healthCheck.ts` — diagnostika zdravia

---

## Prečo SQLite?

OmniRoute si namiesto PostgreSQL/MySQL zvolil SQLite z niekoľkých dôvodov:

| Faktor              | SQLite                                                | PostgreSQL                                      |
| ------------------- | ----------------------------------------------------- | ----------------------------------------------- |
| **Nasadenie**       | Vstavané — bez samostatného servera                   | Vyžaduje nastavenie servera                     |
| **Šifrovanie**      | Na aplikačnej vrstve (AES-256-GCM)                    | Vstavané TDE                                    |
| **Výkon**           | Rýchlejšie pri malých/stredných pracovných záťažiach  | Lepšie pri obrovskom množstve súbežných zápisov |
| **Súbežnosť**       | Režim WAL umožňuje súbežné čítanie                    | Plné MVCC                                       |
| **Zálohovanie**     | Kopírovanie jedného súboru                            | `pg_dump` alebo snímka súborového systému       |
| **Prípad použitia** | Inštalácia pre jedného používateľa, vstavané použitie | SaaS s viacerými nájomníkmi                     |

Pre nasadenia s **jedným používateľom a jednou inštanciou** (primárny prípad použitia OmniRoute) je SQLite jednoduchšie a rýchlejšie.

### Žurnálovanie WAL

`core.ts` otvára databázu v **režime WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL umožňuje **súbežné čítanie** počas zápisov — čo je dôležité pre ovládací panel, ktorý vykonáva dotazy počas zaznamenávania požiadaviek.

Predvolená veľkosť vyrovnávacej pamäte je **65 536 KiB (64 MiB)**. SQLite interpretuje zápornú hodnotu
`cache_size` ako približnú hornú hranicu v KiB a stránky prideľuje podľa potreby.
Nastavenie **Nastavenia > Systém a úložisko > Veľkosť vyrovnávacej pamäte** prijíma celé čísla od **1 do
1 000 000 KiB**; uložením nastavenia sa táto hodnota použije pre aktívne databázové pripojenie
a OmniRoute pri spustení obnoví uloženú hodnotu.

---

## Umiestnenie databázy

Súbor SQLite je uložený na tomto mieste:

| OS      | Cesta                                                                    |
| ------- | ------------------------------------------------------------------------ |
| Linux   | `~/.omniroute/storage.sqlite`                                            |
| macOS   | `~/.omniroute/storage.sqlite`                                            |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                                |
| Docker  | `/app/data/storage.sqlite` (konfigurovateľné prostredníctvom `DATA_DIR`) |

Sprievodné súbory:

- `storage.sqlite-wal` — denník predbežného zápisu
- `storage.sqlite-shm` — súbor zdieľanej pamäte
- `call_logs/` — artefakty dát požiadaviek (ak sú povolené)

**Zmena umiestnenia:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Architektúra doménových modulov

Databázový kód OmniRoute žije v moduloch TypeScript najvyššej úrovne v `src/lib/db/`. Každý modul domény:

- Vlastní jednu alebo viac konkrétnych tabuliek
- Exportuje zadané funkcie CRUD
- Nikdy sa nedotýka stolov iného modulu
- Používa `getDbInstance()` z `core.ts` na prístup k DB

### Moduly DB najvyššej úrovne

Nižšie je vzorka základných modulov; úplný zoznam nájdete v adresári `src/lib/db/` :

| modul                   | Tabuľky                                                        | Zodpovednosť                                                       |
| ----------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| `providers.ts`          | `provider_connections`                                         | registrácia a poverenia poskytovateľa kľúčov OAuth/API             |
| `models.ts`             | `key_value` (údaje modelu)                                     | Definície modelov, možnosti, ceny                                  |
| `combos.ts`             | `combos`                                                       | Kombinované konfigurácie smerovania a objednávanie                 |
| `apiKeys.ts`            | `api_keys`                                                     | životný cyklus kľúča API, rozsahy, sledovanie kvót                 |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Konfigurácia systému a zdieľaný obchod KV                          |
| `backup.ts`             | —                                                              | Zálohovanie operácií export/import                                 |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Konfigurácie proxy a pravidlá smerovania                           |
| `prompts.ts`            | `prompt_templates`                                             | Opätovne použiteľné šablóny výziev, verzovanie                     |
| `webhooks.ts`           | `webhooks`                                                     | Predplatné a denníky webhooku riadené udalosťami                   |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Protokolovanie auditu podľa požiadavky (voliteľné, veľký objem)    |
| `domainState.ts`        | `domain_*`                                                     | Rozpočty domén, ističe, výluky, záložné reťazce, história nákladov |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Klávesy API na bielej listine pre MCP/A2A                          |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Historické využitie kvóty                                          |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapovať modely na kombinované predvolené hodnoty                   |
| `cliToolState.ts`       | `cli_tool_state`                                               | Trvalý stav špecifický pre CLI                                     |
| `encryption.ts`         | —                                                              | Pomocníci pre polia encrypting/decrypting                          |
| `readCache.ts`          | —                                                              | Vyrovnávacia pamäť v pamäti pre operácie náročné na čítanie        |
| `secrets.ts`            | `key_value` (šifrované záznamy)                                | Šifrované tajné úložisko                                           |
| `stateReset.ts`         | —                                                              | stav Wipe/reset DB na testovanie                                   |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Kontext relácie pre odovzdanie agenta                              |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Sledovanie používania                                              |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Konfigurácia kompresie                                             |

### Hranice modulu

Základné architektonické pravidlo:** moduly nepristupujú priamo k svojim tabuľkám** . Ak chcete pracovať s údajmi iného modulu, importujte funkciu z tohto modulu.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Toto pravidlo je vynútené kontrolou kódu — neexistuje žiadna statická kontrola, ale porušenia sú označené.

---

## Základná schéma

`core.ts` definuje základné tabuľky v `SCHEMA_SQL` a vytvára ich pri otvorení databázy, pred spustením migrácií. Migrácia `001_initial_schema.sql` je preto zaznamenaná ako už použitá.

### Základné tabuľky

| Tabuľka                    | Účel                                        | Kľúčové stĺpce                                                          |
| -------------------------- | ------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Poverenia poskytovateľa (šifrované)         | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informácie o smerovaní uzla poskytovateľa   | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Obchod General KV                           | `namespace`, `key`, `value`                                             |
| `combos`                   | Definície kombinácií smerovania             | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API kľúče pre bránu                         | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadáta databázy                           | `key`, `value`                                                          |
| `usage_history`            | Vyžiadajte si záznamy o používaní           | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Vyžiadajte si užitočné zaťaženie a odpovede | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Protokoly žiadostí proxy                    | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Reťazce medzi modelmi a poskytovateľmi      | `model`, `chain`                                                        |
| `domain_budgets`           | Rozpočty výdavkov na jednotlivé domény      | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | História resetovania rozpočtu               | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Sledovanie nákladov na doménu               | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Stav obmedzenia sadzby domény               | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Stav ističa na doménu                       | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | vyrovnávacia pamäť odpovedí LLM             | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Historické snímky kvót                      | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | šablóny kľúčov API                          | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Ďalšie tabuľky (pridané neskoršími migráciami)

Následné migrácie pridávajú tabuľky, ako napríklad:

- stav nástroja `cli_tool_state` (migrácia 011) — CLI
- `mcp_*` tabuľky — MCP audit servera
- `a2a_*` tabuľky — A2A stav úlohy
- `usage_*` tabuľky sledovanie používania —
- `plugin_*` tables — plugin systém
- História vykonávania zručností `skill_executions` —
- `memory_*` tabuľky — pamäťový systém
- `compression_*` tabuľky — kompresný systém
- `webhook_*` tables — webhook delivery log
- `acp_*` tabuľky — Agent Client Protocol
- `oneproxy_*` tables — 1proxy marketplace
- `proxy_assignments` — proxy rozsah väzby
- `detailed_call_artifacts` — metadáta artefaktov protokolu hovorov
- `quota_alert_history` — audit upozornení na kvóty
- `command_code_auth_sessions` — príkazový kód OAuth relácie

Úplný zoznam stolov je v `src/lib/db/migrations/`.

---

## Migrácie

OmniRoute používa** verzované, idempotentné migrácie** v `src/lib/db/migrations/`. Každá migrácia je jeden súbor SQL. Existujú dva formáty názvov; verzia zaznamenaná v `_omniroute_migrations` je číselná predpona.

### Pomenovanie migrácie

| Formátovať                                        | Príklad                              | Používa sa na                                                                                                                                                    |
| ------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (presne 3 číslice)          | `241_seen_models.sql`                | Stará séria `001`–`241`. Zamrznuté, keď formát časovej pečiatky pristál (`240` a `241` boli zlúčené tesne pred ním): žiadny nový súbor nedostane poradové číslo. |
| `YYYYMMDDHHMMSS_description.sql` (14 číslic, UTC) | `20261113120000_add_usage_index.sql` | Každá migrácia vytvorená od 13. 11. 2026.                                                                                                                        |

Prečo tá zmena: pri sekvenčných číslach paralelné PRs vybralo rovnaké ďalšie číslo a všetky okrem jedného sa museli pred zlúčením prečíslovať. Časová pečiatka UTC dáva každému PR vlastnú verziu.

Pravidlá pre formát časovej pečiatky (vynútené `npm run check:migration-numbering`, zdieľané s generátorom v `scripts/check/lib/migrationNaming.mjs`):

- Časová pečiatka je skutočný dátum a čas UTC, nie skôr ako `20261113000000` a nie viac ako 10 minút v budúcnosti.
- Popis je malým písmenom `snake_case` začínajúcim písmenom (`a-z`, `0-9`, jedno `_` medzi slovami), maximálne 80 znakov.
- Dva súbory s rovnakou časovou pečiatkou sú duplikáty.
- Pravidlo bez medzier platí len pre starú sériu: musí existovať každé číslo od `001` po `241`, okrem známych medzier `026`, `055` a `121`. Odstránenie `241` (alebo akéhokoľvek starého súboru) zlyhá. `001` a `241` nemožno nikdy pridať do zoznamu povolených `KNOWN_GAPS`. Súbory s časovou pečiatkou nikdy nevytvárajú medzeru.
- Každá položka v `src/lib/db/migrations/` musí byť bežný súbor s platným názvom `.sql` malými písmenami. Adresár, symbolický odkaz, súbor `.SQL` alebo `.sql.bak`, skrytý súbor alebo názov s medzerou zlyhá bránou, pretože bežec by ho ticho preskočil alebo by sa zrútil pri štarte.

**Použiť objednávku.** Bežec triedi podľa číselnej hodnoty predpony, nie podľa textu: najprv staré súbory `001`–`241`, potom súbory s časovou pečiatkou v poradí podľa časových pečiatok, potom ľubovoľné adresáre s menným priestorom registrované pod `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (verzie ako `ee-001`). Čakajúca migrácia je akýkoľvek súbor, ktorého verzia nie je v `_omniroute_migrations`, takže migrácia zo staršej vetvy, ktorá sa zlúči po novšej, stále platí pre existujúce databázy.

**Časová pečiatka je poradie vytvorenia, nie poradie zlúčenia.** Ak vaša migrácia závisí od tabuľky alebo stĺpca vytvorenej migráciou s a** novšie** časovej pečiatky (napríklad z inej PR, ktorá sa zlúčila ako prvá), nová databáza by najprv spustila vašu a zlyhala. Kým je váš PR stále otvorený, vygenerujte názov súboru pomocou `npm run db:new-migration`, aby získal novšiu časovú pečiatku, alebo ho urobte nezávislým. `npm run test:migrations:fresh` aplikuje každú migráciu na prázdnu databázu a zachytí ju.

### Zlúčená migrácia sa nikdy neodstráni ani nepremenuje

Keď je súbor migrácie vo vetve vydania alebo `main`, už bežal na homologických a vývojárskych databázach, na inštaláciách VPS a v podnikovej synchronizácii. Odvtedy:

- **Nikdy ho nemažte.** Čerstvé inštalácie by stratili svoju schému, zatiaľ čo inovované databázy si ju ponechajú.
- **Nikdy ho nepremenovávajte.** Verzia v `_omniroute_migrations` by sa už nezhodovala so súborom, takže každá databáza, ktorá ju už použila, by ju spustila znova. Neidempotentný SQL potom duplikuje dáta alebo zastaví bootovanie.
- **Potrebujete inú schému?** Vytvorte novú migráciu pomocou `npm run db:new-migration`.

Premenovanie je bezpečné iba pre súbor, ktorý ešte nie je zlúčený, čo je prípad, na ktorý odkazujú rady brány. Značka vydania tu nič nezmení: každé zatlačenie do vetvy `release/v*` publikuje obraz Docker `:next` a beží na homológu, inštalácii VPS a synchronizácii Enterprise, takže zlúčená migrácia prebehla v skutočných databázach skôr, ako existuje značka `vX.Y.Z`. Brána zlyhá pri každom odstránení základného súboru, či už označeného alebo nie.

- **Vrátenie zlúčenej migrácie.** `git revert`, ktorý vymaže súbor, zlyhá pri bráne. Ponechajte súbor a zrušte jeho schému pri novej migrácii: `npm run db:new-migration -- <description>`, s `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` atď. Aktualizované a čerstvé databázy potom končia s rovnakou schémou.
- **Akceptované premenovanie: záznam kompatibility a rovnaký obsah.** Ak sa zlúčený súbor musí presunúť (napríklad dva zlúčené súbory zdieľajú časovú pečiatku a bežec sa zastaví s kolíziou verzie), premenujte neskorší súbor bez toho, aby ste sa dotkli jeho SQL a pridajte `{ fromVersion, fromName, toVersion, toName }` k `RENAMED_MIGRATION_COMPATIBILITY` v `src/lib/db/migrationRunner/constants.ts`. Databázy, ktoré použili starú verziu, presunú svoj riadok `_omniroute_migrations` namiesto opätovného spustenia súboru. Brána upozorní na takéto premenovanie a vždy na ňom spustí kontrolu komutácie, bez ohľadu na novú časovú pečiatku: čerstvé inštalácie použijú súbor na jeho novej pozícii, inovované databázy nie, takže vyberte novú časovú pečiatku blízko starej. Premenovanie brány zlyhá, ak sa obsah zmenil (zmena schémy stále prebieha pri novej migrácii), alebo ak cieľový súbor položky nie je na disku.
- **Nikdy nepremenovávajte v rámci rovnakej časovej pečiatky.** Premenovanie, ktoré zachová časovú pečiatku a zmení iba popis, zlyhá, či už so záznamom alebo bez neho. Pri položke, ktorej `toVersion` sa rovná jej `fromVersion`, bežec vymaže starý riadok `_omniroute_migrations` a použije súbor znova na každú databázu, ktorá ho už spustila. Bez zadania bežec sleduje iba verziu: preskočí súbor v týchto databázach (nový obsah sa tam nikdy nespustí) a pri každom spustení zaznamená chybu prečíslovania. Použite inú časovú pečiatku plus záznam kompatibility alebo ponechajte názov.
- **Brána skontroluje, či sa premenovaný súbor znova nespustí.** Pre každé zakryté premenovanie odovzdá brána nový názov súboru kontrole komutácie pomocou `--must-not-apply`. Kontrola spustí aktualizovanú databázu so skutočným bežcom a ak runner použije tento súbor znova (napríklad preto, že záznam má nesprávnu verziu alebo názov, alebo preto, že analyzátor textu brány číta `constants.ts` inak ako TypeScript), brána zlyhá so `migration renomeada rodaria de novo` a požiada vás, aby ste skontrolovali staré a nové verzie a názvy záznamu.

### Čo Brána kontroluje proti základni

Pri žiadosti o stiahnutie a spustení zlučovacieho frontu `npm run check:migration-numbering` porovnáva `src/lib/db/migrations/` na disku s rovnakým adresárom v základnej vetve. Základom je v tomto poradí: `--base-latest-tag`, `--base <ref>`, premenná `MIGRATION_BASE_REF`, alebo, keď `GITHUB_EVENT_NAME` je `pull_request`, `pull_request_target` alebo `merge_group`, prvý rodič zlučovacieho odovzdania, `merge_group.base_sha` užitočného zaťaženia udalosti alebo `git merge-base HEAD origin/$GITHUB_BASE_REF`. Pri požiadavke na stiahnutie alebo spustení zlučovacieho frontu bez rozlíšiteľného základu brána zlyhá. Mimo CI bez `--base` vytlačí `comparação com a base: pulada (sem --base)` a preskočí tieto pravidlá.

`--base-latest-tag` sa porovnáva s najnovšou značkou vydania (`vX.Y.Z` v poradí semver; značky s príponou, ako napríklad nočné sa nepočítajú), ktorá je v histórii `HEAD`, s rovnakými pravidlami ako `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) spúšťa bránu týmto spôsobom, pretože push a plánované spustenia nemajú žiadnu základňu požiadaviek na stiahnutie a zlúčenie môže dopadnúť bez nového spustenia CI. Bez uvoľnenia v histórii brána zlyhá; spustiť `git fetch --tags` (v CI, `actions/checkout` so `fetch-depth: 0` prinesie značky).

| Zmena na žiadosť o stiahnutie                                                                             | Výsledok                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Súbor, ktorý existuje na základni, sa premenuje so záznamom `RENAMED_MIGRATION_COMPATIBILITY`             | **POZOR** ak je obsah identický a kontrola komutácie prebieha bez ohľadu na novú časovú pečiatku; zlyhá, ak nová pozícia zmení konečnú schému (zrušte premenovanie alebo vyberiete inú novú časovú pečiatku, kde dochádza k dochádzke), alebo ak by bežec znova použil premenovaný súbor na inovovanú databázu.** Zlyhá** ak sa obsah zmenil. |
| Súbor, ktorý existuje na základni, sa premenuje so zachovaním jeho časovej pečiatky (zmení sa iba popis)  | **Zlyhá** , so záznamom alebo bez neho: bežec ho použije znova (so záznamom) alebo ho preskočí podľa verzie (bez záznamu). Použite inú časovú pečiatku plus záznam kompatibility alebo ponechajte názov.                                                                                                                                      |
| Súbor, ktorý existuje na základni, sa vymaže alebo premenuje bez záznamu                                  | **Zlyhá** bez ohľadu na to, či súbor je alebo nie je v značke vydania. Ak to chcete vrátiť späť, obnovte súbor pomocou `git checkout <base> -- src/lib/db/migrations/<file>`; ak chcete vrátiť jej schému, pridajte novú migráciu pomocou `DROP ... IF EXISTS`.                                                                               |
| Súbor, ktorý existuje na základni, má iný obsah                                                           | **POZOR** (anotácia `::warning` v akciách GitHub ) a spustí sa kontrola komutácie. Zlyhá, ak úprava zmení konečnú schému, pretože inovované databázy znova nepoužijú upravený súbor: vložte zmenu do novej migrácie. Neškodná úprava (komentár, `IF NOT EXISTS`) iba varuje.                                                                  |
| Súbor s časovou pečiatkou sa pridá s časovou pečiatkou, ktorá nie je novšia ako najnovšia základňa        | Spustí kontrolu komutácie popísanú nižšie.                                                                                                                                                                                                                                                                                                    |
| Pridá sa súbor `NNN_` v starom formáte s číslom pod najnovším súborom starého formátu základne            | **Zlyhá** , aj keď je `KNOWN_GAPS` upravený v rovnakej požiadavke na stiahnutie: stará séria je zmrazená, vytvorte migráciu pomocou `npm run db:new-migration`. Súbory starého formátu nad najnovším súborom základne (požiadavka na stiahnutie `release/v*` na `main` ) sú akceptované.                                                      |
| Nefunkčný, upravený alebo premenovaný súbor obsahuje príkazy `INSERT`, `UPDATE`, `DELETE` alebo `REPLACE` | **POZOR** : kontrola komutácie neporovnáva údaje, preto skontrolujte, či poradie, v ktorom sa použijú aktualizované a nové databázy, nezmení výsledok.                                                                                                                                                                                        |

Jedno spustenie kontroly komutácie zahŕňa spolu nefunkčné, upravené a premenované súbory.

Kontrola komutácie (`scripts/check/migration-commutation.ts`) vytvorí dve dočasné databázy so skutočnou inštalačnou cestou: an** inovované** jeden (zaviesť pomocou základných migrácií, potom znova spustiť na rovnakom súbore s migráciami požiadavky na stiahnutie) a** čerstvé** jeden (jedno zavedenie s migráciami požiadavky na stiahnutie). Porovnáva výsledné schémy: tabuľky a stĺpce (ignoruje poradie stĺpcov), obmedzenia UNIQUE / PRIMARY KEY a FOREIGN KEY, normalizovaný text `CREATE TABLE` každej tabuľky (ktorý pokrýva obmedzenia CHECK, zoradenia, generované stĺpce a možnosti tabuliek), indexy, spúšťače a zobrazenia. Údaje riadkov sa neporovnávajú. Ak sa zhodujú, brána vypíše, že súbor je mimo prevádzky, ale dochádza k nemu a prejde. Ak sa líšia, brána zlyhá s rozdielom a tipom pre prípad: pre súbor mimo poradia vygenerujte jeho názov pomocou `npm run db:new-migration`, čo je bezpečné, pretože súbor ešte nie je zlúčený; v prípade upraveného základného súboru obnovte základný obsah a vložte zmenu do novej migrácie; v prípade premenovaného súboru zrušte premenovanie alebo vyberte inú novú časovú pečiatku, kde bude dochádzať, nikdy nie rovnakú časovú pečiatku s iným názvom. Ak samotná kontrola nemôže spustiť, brána zlyhá v CI a varuje iba lokálne. V prípade upraveného základného súboru sa aktualizovaná databáza vytvorí so základným obsahom tohto súboru a druhé spustenie ho preskočí, pretože jeho verzia je už zaznamenaná. V prípade premenovaného súboru sa aktualizovaná databáza vytvorí so súborom pod jeho starým názvom a druhé zavedenie presunie svoj riadok `_omniroute_migrations` cez položku kompatibility namiesto opätovného spustenia; brána odovzdá nový názov s `--must-not-apply`, takže kontrola zlyhá, ak ho použije druhé zavedenie. Ak sa migrácia žiadosti o stiahnutie nepodarí aplikovať na aktualizovanej ceste, to znamená po každej migrácii základne (bez ohľadu na to, či zlyhá aj pri novej inštalácii), brána ohlási `migration do PR não aplica` a požiada vás o opravu SQL oproti aktuálnej schéme základne; ak súbor závisí od ďalšej migrácie žiadosti o stiahnutie s neskoršou časovou pečiatkou, vygenerujte jeho názov pomocou `npm run db:new-migration`.

Ak chcete spustiť rovnaké porovnanie lokálne, odovzdajte základ explicitne, napríklad `npm run check:migration-numbering -- --base origin/<base-branch>` alebo `npm run check:migration-numbering -- --base-latest-tag` na porovnanie s najnovším vydaním.

### Konverzia migrácie `NNN` Open PR

Požiadavka na stiahnutie otvorená pred prepínačom môže stále niesť sekvenčný súbor, ako napríklad `242_add_widgets.sql`. Staré čísla nad `241` sú odmietnuté, preto ich pred zlúčením preveďte:

1. **Premenujte súbor s generátorom, ponechajte popis.** Spustite `npm run db:new-migration -- <same description>`, aby ste získali nový názov, presuňte doň SQL a odstráňte starý súbor `NNN_`. Popis musí zostať rovnaký: zhoduje sa s ním nižšie uvedená položka o kompatibilite.
2. **Pridajte položku kompatibility, ak trvalá databáza spustila staré číslo.** Ak akákoľvek uchovávaná databáza (homológ, VPS, vlastná inštalácia prispievateľa) spustila zostavenie PR so súborom `NNN_`, pridajte `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` k `RENAMED_MIGRATION_COMPATIBILITY` v `src/lib/db/migrationRunner/constants.ts`. Toto je** potrebné pre `237` až `241`** : tieto sloty teraz obsahujú kanonické `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` a `241_seen_models.sql` a bez tohto záznamu takáto databáza navždy preskočí kanonickú migráciu a znova spustí konvertovanú. Funguje to aj pre slot, ktorý zostane prázdny, ako napríklad `242`, keď je cieľom časová pečiatka. Ak máte pochybnosti, pridajte záznam. Nezáleží na tom, kde ho pridáte do poľa: keď cieľový slot položky stále obsahuje riadok, ktorý iná položka posúva preč (napríklad `237` drží riadok PR, zatiaľ čo starší riadok `usage_history_calculated_cost` čaká na presun do `237`), runner nechá tento záznam počkať, kým sa slot neuvoľní. Iba skutočný konflikt, ako napríklad slot držaný riadkom bez pohybu, alebo dva záznamy, ktoré si vymenia sloty, zastaví bootovanie pomocou `Cannot reconcile ...`.
3. **Udržujte SQL idempotentné** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), pretože konvertovaná migrácia sa môže stretnúť s databázou, v ktorej už existuje jej schéma.
4. **Presuňte špeciálne prípady s kľúčom verzie.** Ak PR pridal malé a veľké písmená pre svoje staré číslo v `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) alebo v `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), zmeňte kľúč na novú časovú pečiatku.

`tests/unit/db/codex-fence-migration-rename.test.ts` je pracovným príkladom testu premenovanej migrácie.

### Backporty do pobočiek pred prepnutím

Nikdy nevyberajte ani neportujte súbor `YYYYMMDDHHMMSS_` do vetvy, ktorá predchádza prepínaču (napríklad staršia vetva `release/v*` ). Bežec tam triedi názvy súborov ako text, takže súbor s časovou pečiatkou by bežal medzi `201_` a `202_` na novej databáze a stará brána tam nerozumie 14-miestnym prefixom. Na takejto vetve zapíšte zmenu ako ďalší vlastný `NNN_` súbor tejto vetvy, idempotent, takže keď verzia s časovou pečiatkou príde neskôr, nebude to možné.

### Ako prebiehajú migrácie

Pri spustení `migrationRunner.ts`:

1. Vytvorí tabuľku `_omniroute_migrations`, ak neexistuje
2. Dotazy na už aplikované migrácie
3. Aplikuje všetky nové migrácie v poradí, každú v transakcii
4. Zaznamenáva každú použitú migráciu s časovou pečiatkou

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

### Idempotencia

Migrácia musí byť** idempotentný** — ich spustenie dvakrát by malo byť nefunkčné:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Voľne používajte klauzuly `IF NOT EXISTS`, `IF EXISTS` a `OR IGNORE` / `OR REPLACE`.

### Pridanie novej migrácie

1. **Vytvorte súbor pomocou generátora** : `npm run db:new-migration -- <description>` (napríklad `npm run db:new-migration -- add combo priority`). Zapíše `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` s aktuálnym časom UTC a hlavičkou komentára, posunie sa o jednu sekundu dopredu, ak sa táto časová pečiatka použije, a nikdy neprepíše súbor. Nevyberajte číslo ručne.
2. **Použite bezpečné DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Údaje doplňte opatrne** : použite `UPDATE ... WHERE ...` na spracovanie existujúcich riadkov
4. **Skontrolujte poradie a pomenovanie** : `npm run test:migrations:fresh` (všetky migrácie na prázdnu databázu) a `npm run check:migration-numbering`. Husky pre-commit hook spustí `check:migration-numbering` sám o sebe, keď odovzdanie vytvorí súbor pod `src/lib/db/migrations/`, takže ručne vybraný alebo zle vytvorený názov (napríklad `242_x.sql`) zlyhá pri lokálnom odovzdaní s rovnakou správou, ktorá sa vypíše CI. Hák kontroluje iba mená, duplikáty a zmrazené série `001`–`241` ; porovnanie so základňou PR (odstránená, premenovaná alebo migrácia mimo poradia) stále prebieha v CI
5. **Test na kópii** : nikdy nespúšťajte netestované migrácie na produkciu
6. **Tabuľka vytvorená z kódu tiež potrebuje migráciu** : ak modul tiež vytvorí tabuľku lenivo (`CREATE TABLE IF NOT EXISTS`, udržiavaná ako cesta samoliečenia), migrácia ju musí vytvoriť s rovnakým DDL. V opačnom prípade čistá inštalácia a inovovaná inštalácia skončia s rôznymi schémami v závislosti od toho, či cesta kódu prebehla. `tests/unit/db/lazy-table-migration-guard.test.ts` skenuje `src/` a `open-sse/` a zlyhá na lenivom `CREATE` bez migrácie (#20557). Príklad: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Príklad:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Spätne nekompatibilné zmeny** (napr. vypustenie stĺpcov) sú zložité. OmniRoute podporuje NOT downgrade — akonáhle je aplikovaná migrácia, zmena schémy je trvalá. Podľa toho plánujte.

---

## Šifrovanie v pokoji

Citlivé polia (kľúče API, tokeny OAuth, reťazce pripojenia) sú v pokoji šifrované pomocou**AES-256-GCM** .

### Ako to funguje

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Kde sa používa

- `provider_connections.api_key` — zašifrované na úrovni aplikácie
- `provider_connections.access_token`, `refresh_token`, `id_token` — šifrované na úrovni aplikácie
- položky `key_value` so `namespace = "secrets"` — zašifrované na úrovni aplikácie
- `proxy_registry.password` — zašifrované na úrovni aplikácie
- `webhooks.secret` — šifrované na úrovni aplikácie (kľúč, pomocou ktorého je vytvorený webhook podpis)

Heslá proxy a tajomstvá webhooku sú pri ukladaní pomocou sady `STORAGE_ENCRYPTION_KEY` šifrované. Riadky uložené pred nastavením kľúča sa pri spustení neprepisujú: zostávajú ako obyčajný text, kým sa znova neupravia a neuložia, a medzitým fungujú. Ak chcete zašifrovať starý riadok, otvorte proxy alebo webhook na informačnom paneli a znova ho uložte.

### Šifrovací kľúč

Šifrovací kľúč je odvodený od a** prístupová fráza** (nastavené cez `STORAGE_ENCRYPTION_KEY` env var) a a** soľ** (uložené v DB). Oba sú potrebné na dešifrovanie údajov.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritické** : Strata šifrovacieho kľúča znamená stratu prístupu ku všetkým zašifrovaným údajom.** Zálohujte kľúč oddelene od databázy** .

### Čo je šifrované NOT

Z výkonnostných dôvodov sú nasledujúce položky uložené ako obyčajný text:

- Zobrazované mená poskytovateľa
- Definície modelov (už verejné)
- Pravidlá smerovania
- Záznamy o používaní (bez PII)

---

## Upozornenia k šifrovaniu (v3.8.16+)

OmniRoute používa **`migrateLegacyEncryptedString()`** na transparentné spracovanie dvoch schém šifrovania:

- **Pôvodná** (pred v3.5.0): „šifrovanie“ založené na XOR (nejde o skutočnú kryptografiu)
- **Aktuálna**: AES-256-GCM so správnym IV a autentifikačným tagom

Pomocná funkcia migrácie rozpozná pôvodný formát a pri prvom načítaní údaje znova zašifruje pomocou novej schémy. To znamená, že môžete aktualizovať starú databázu bez straty prihlasovacích údajov.

---

## Vyrovnávacia pamäť na čítanie

Pre často načítavané údaje (modely, poskytovateľov, nastavenia) poskytuje `readCache.ts` **vyrovnávaciu pamäť v operačnej pamäti**:

```ts
// Uložené do vyrovnávacej pamäte pri spustení, zneplatnené pri zápise
const providers = await getCachedProviders(); // Rýchle, z operačnej pamäte
const fresh = await listProviders(); // Pomalé, pristupuje k DB
```

| Entita vo vyrovnávacej pamäti | Kľúč vyrovnávacej pamäte | TTL       |
| ----------------------------- | ------------------------ | --------- |
| `models`                      | `models:v1`              | Do zápisu |
| `provider_connections`        | `providers:v1`           | Do zápisu |
| `settings`                    | `settings:v1`            | Do zápisu |
| `combos`                      | `combos:v1`              | Do zápisu |

Vyrovnávacia pamäť sa zneplatní pri každom zápise do príslušnej tabuľky.

---

## Zálohovanie a obnova

### Manuálne zálohovanie

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Záložný súbor obsahuje:

- Všetky tabuľky DB (serializované na JSON)
- Artefakty denníka hovorov (base64-encoded, voliteľné)
- Nastavenia + secrets (šifrované)
- Konfigurácia pluginu

### Obnoviť

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **POZOR** : Obnovenie prepíše celý DB. Pred spustením obnovy alebo importu zálohy SQLite zastavte klientov a všetky ostatné procesy používajúce tento adresár údajov, vrátane pohotovostných inštancií. Ponechajte tieto procesy zastavené, kým sa operácia nedokončí.

Online obnova (`POST /api/db-backups`) a import SQLite (`POST /api/db-backups/import`) vrátia HTTP 409, ak zistia ďalšie pripojenie pomocou natívnej databázy SQLite v režime WAL (zápis dopredu). Toto je kontrola maximálneho úsilia, nie exkluzívny zámok nahradenia súboru. Môže vynechať proces, ktorý otvoril súbor, ale nespustil svoj prvý príkaz SQL, alebo proces, ktorý súbor otvorí po poslednej kontrole. Nie je k dispozícii pre súbory iné ako WAL alebo ovládač `sql.js`. Úspešná obnova alebo import nie je dôkazom toho, že ostatné procesy boli zastavené.

### Automatické zálohy

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Plán sa vykonáva na strane servera úlohou na pozadí, ktorá tiká každých 30 sekúnd (predvolené) a vyhodnocuje výraz cron oproti miestnemu času servera.

| Variabilné                                  | Predvolené | Popis                                                                                                                     |
| ------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`    | Interval tikania v ms (min `5000`). Musí byť kratší ako 60 s, aby spoľahlivo pristál v rámci zodpovedajúcej minúty cronu. |

### SQLite Hot Backup

Pre zálohovanie živého DB bez výpadkov:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Toto používa online zálohu SQLite API — safe na spustenie, kým je spustený OmniRoute.

---

## Ladenie výkonu

### Režim WAL

WAL je predvolene povolená. Pre veľké pracovné zaťaženie pri zápise zvážte:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute nenastavuje `journal_size_limit`. Kontrolný bod presúva snímky WAL do hlavného súboru, ale súbor WAL si zachováva svoju najväčšiu pridelenú veľkosť. Strážca `OMNIROUTE_WAL_GUARD_MAX_MB` iba varuje a spúšťa `wal_checkpoint(RESTART)`, ktorý preskočí, keď má súbor otvorený pracovník kontroly stavu, `VACUUM` alebo čítania; nie je to uzáver veľkosti disku.

### Indexy

Kľúčové indexy pre výkon (automaticky vytvorené migráciami):

- `idx_models_provider` — vyhľadávanie modelov podľa poskytovateľa
- `idx_combo_targets_combo_id` — combo target expanzia
- analýza používania `idx_usage_history_api_key_timestamp` —
- sledovanie kvót `idx_quota_snapshots_api_key_window` —
- `idx_call_logs_timestamp` — otázky denníka hovorov

Ak chcete pridať nový index, vytvorte migráciu:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Memory-Mapped I/O

Pre veľmi veľké databázy (> 10GB) je možné mapovanie pamäte upraviť pomocou SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Zhutňovanie

Dlhodobé inštancie OmniRoute ťažia z príležitostných `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Spúšťajte mesačne počas okien s nízkou návštevnosťou. (Režim WAL znižuje potrebu, ale neodstraňuje ju.)

Server tiež spúšťa samotný `VACUUM`, na pláne stránky Storage alebo z jeho tlačidla (`src/lib/db/vacuumScheduler.ts`). Úplné `VACUUM` beží v podradenom procese, takže požiadavky a `/healthz` naďalej fungujú, ale SQLite drží zámok zápisu, kým sa neskončí:** zápisy medzitým zlyhávajú** vrátane histórie používania, denníkov požiadaviek a nastavení. Kvôli tomu:

- Po skončení `VACUUM` sa uložia obnovené prihlasovacie údaje, používanie limitu tokenov, výdavky rozpočtu a cooldown alebo posledná chyba účtu. Dovtedy limit nezapočítava toto použitie a účet, ktorý odmietol jednu požiadavku, môže byť vyskúšaný znova pri ďalšej.
- Limity USD na kľúč čítajú históriu používania. Jeho zápisy sa opakujú asi 30 sekúnd a potom sa zahodí, takže väčšina použitia z dlhšieho `VACUUM` sa do nich nikdy nezapočítava.
- Posledné použitie účtu alebo kľúča API, špendlík afinity relácie a model kombinovanej kombinácie použitej v relácii sa neuložia, takže opakovane môže znova vybrať ten istý účet.
- Po `401` požiadavka čaká až 30 sekúnd na `VACUUM`, kým sa pokúsi o ďalší účet.
- Požiadavka, ktorá má výhradný prenájom pripojenia, zlyhá, pretože prenájom nemožno skontrolovať.
- Obnovenia OAuth sú počas `VACUUM` pozastavené, pretože niektorí poskytovatelia akceptujú každý obnovovací token iba raz a nový sa nepodarilo uložiť. Účet, ktorého prístupový token medzitým vyprší, nie je možné použiť, kým sa neskončí `VACUUM`.
- `VACUUM` sa zastaví po 24 hodinách. SQLite potom zahodí čiastočnú prestavbu.
- V databáze 128 MiB alebo viac plán nikdy nespustí celý `VACUUM`. Zaznamená varovanie a nechá požiadavku čakajúcu. Spustite ho zo stránky Úložisko v tichom okne alebo ho spustite offline so zastaveným serverom, ktorý nestratí žiadne zápisy. Stránka si najprv vyžiada potvrdenie.
- Databáza, ktorá je už `auto_vacuum = INCREMENTAL`, bez uloženia iného režimu, nepotrebuje úplné `VACUUM`; plán obnoví ohraničenú dávku strán akejkoľvek veľkosti.
- Uložením iného režimu `auto_vacuum` sa súbor znova nevytvorí. Zmena je zaznamenaná a aplikovaná ďalším úplným `VACUUM`; dovtedy sa na stránke Storage zobrazuje režim, ktorý súbor stále používa. Ak chcete previesť veľkú databázu offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Nová veľkosť stránky sa použije pri ukladaní iba pod 128 MiB.

Pre dočasnú kópiu SQLite a WAL ponechajte voľné miesto na disku s približne dvojnásobnou veľkosťou databázy.

---

## Kontrola zdravotného stavu

`src/lib/db/healthCheck.ts` poskytuje** Diagnostika zdravia na úrovni DB** :

Obe slovesá vyžadujú autentifikáciu (v opačnom prípade `401` ). len diagnózy `GET` ; `POST` spustí rovnakú kontrolu so zapnutým `autoRepair`.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Odpoveď je `DbHealthCheckResult` produkovaná `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Pole              | Význam                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` keď je `issues` prázdny. `driver` to nikdy neovplyvní.                                                                                 |
| `issues[].type`   | Jeden z `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                      |
| `repairedCount`   | Riadky opravené počas tohto chodu; vždy `0` keď `autoRepair` je nepravdivé.                                                                   |
| `backupCreated`   | Či bola pred opravou vytvorená záloha.                                                                                                        |
| `checkedAt`       | časová pečiatka ISO zdieľaná behom a akoukoľvek poznámkou o oprave, ktorú zapíše.                                                             |
| `driver.name`     | ovládač SQLite obsluhujúci kontrolovanú databázu.                                                                                             |
| `driver.degraded` | `true` keď zápisy nie sú trvalo podporované databázovým súborom — záložný `sql.js` WASM (pretrvávanie celého súboru) alebo databáza v pamäti. |

Rovnaké užitočné zaťaženie vráti nástroj `omniroute_db_health_check` MCP.

Kontrola prebieha aj pri spustení a štandardne každých 6 hodín. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` mení interval; `0` vypne pravidelnú kontrolu. S výnimkou spustenia v databáze pod 128 MiB beží v podradenom procese a zastaví sa po 30 minútach. Záložné databázy `sql.js` a databázy v pamäti nemajú podriadený proces: tam kontrola blokuje server a nemá žiadne časové obmedzenie. Databáza `sql.js` akejkoľvek veľkosti sa skontroluje pred prvou požiadavkou, pokiaľ nie je zapnuté `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED`. Protokol zobrazuje začiatok, veľkosť databázy, trvanie a akýkoľvek nájdený problém. Obnova zálohy je odmietnutá, keď je spustená kontrola alebo `VACUUM`.

Spustite `PRAGMA integrity_check` na zistenie korupcie:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Ak vráti niečo iné ako `ok`,** okamžite prestať používať databázu** a obnoviť zo zálohy.

---

## Obnova po katastrofe

### Scenár 1: Stratený súbor WAL

Súbor `-wal` chýba, ale `-shm` a hlavný DB sú nedotknuté:

```bash
# Recovers automatically on next open
omniroute
```

Ak sa SQLite nemôže automaticky obnoviť:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scenár 2: Hlavný súbor DB je poškodený

Keď OmniRoute nedokáže prečítať `storage.sqlite`, premenuje súbor na `storage.sqlite.probe-failed-<timestamp>`, zastaví otváranie databázy a pomenuje tento súbor v chybe. Nič sa neodstráni a nenahradí ho žiadna prázdna databáza.

Ak máte zálohu vytvorenú pomocou `omniroute backup create` alebo `omniroute backup auto enable`, zastavte OmniRoute a obnovte ju:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

V opačnom prípade použite jednu z automatických kópií, ktoré server uchováva v `db_backups/`. Chyba pomenúva najnovšiu, ktorá sa otvára a obsahuje údaje. So zastaveným OmniRoute :

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Ponechajte si súbor `storage.sqlite.probe-failed-*`, kým neskontrolujete svoje údaje. Ak chcete začať s prázdnou databázou, presuňte tento súbor do iného priečinka a spustite OmniRoute.

`omniroute sync pull [outPath]` stiahne iba celý archív `.tar.gz` zo spusteného servera (`GET /api/db-backups/exportAll`, vyžaduje sa poverenie operátora); nič neobnovuje.

### Scenár 3: Stratený šifrovací kľúč

**Nie je možné zotavenie** bez kľúča. Zašifrované polia sú nečitateľné. Znova pridajte všetkých poskytovateľov manuálne s novými povereniami.

> **Zmiernenie** : Vždy zálohujte šifrovací kľúč samostatne, ideálne v správcovi hesiel alebo KMS.

### Scenár 4: Disk je plný

SQLite vráti chyby `SQLITE_FULL`. Uvoľnite miesto na disku, potom:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Bežné operácie

### Skontrolujte tabuľku

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Počítajte riadky vo všetkých tabuľkách

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Obnoviť (vymazať) všetky údaje

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Pre a** selektívne** resetovať (ponechať poskytovateľov, vymazať využitie):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Export jednej tabuľky

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Riešenie problémov

### „Databáza je uzamknutá“

Iný proces drží zámok na zápis. Môžete:

- Počkať, kým sa druhý proces dokončí (skontrolujte pomocou `lsof | grep storage.sqlite`)
- Ukončiť druhý proces
- Ak problém pretrváva, reštartovať OmniRoute

### „Obmedzenie cudzieho kľúča zlyhalo“

Doménový modul porušuje referenčnú integritu. Skontrolujte:

- Osirelé riadky v závislých tabuľkách
- Kaskádové odstránenia, ktoré sa nepropagovali
- Nedávnu migráciu, ktorá zmenila cudzí kľúč

Spustením `PRAGMA foreign_key_check;` vyhľadajte porušenia.

### „Nedostatok pamäte“

Pamäťovo mapované I/O databázy SQLite prekračuje limit operačného systému. Znížte ho pomocou príkazu pragma databázy SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB namiesto 256MB
```

Alebo ho zakážte:

```sql
PRAGMA mmap_size = 0;
```

### „Migrácia zlyhala v priebehu vykonávania“

Migrácia prebehla v transakcii, preto by sa mala vrátiť späť. Ak sa tak nestalo:

1. **Zastavte OmniRoute** (zabránite ďalším pokusom)
2. **Skontrolujte stav databázy** pomocou `sqlite3`
3. **Manuálne opravte** čiastočne vykonanú migráciu
4. **Znova spustite** OmniRoute (migrácia sa zopakuje)

Aby ste tomu predišli, migrácie vždy najprv otestujte na kópii.

---

## Pozri tiež

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) tabuľky použitia —
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — monitorovanie zdravia
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — uvoľňovací tok
- Zdroj: `src/lib/db/`
