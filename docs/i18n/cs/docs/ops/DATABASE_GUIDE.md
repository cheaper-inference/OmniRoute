# Database Schema & Operations Guide (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute používá**SQLite s žurnálováním WAL** jako jeho primární obchod, s**AES-256-GCM** šifrování v klidu pro citlivá pole. Tato příručka pokrývá schéma, migrace, backup/recovery a provozní sady Runbook.

**Zdroje:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (základní tabulky)
- migrace verze `src/lib/db/migrationRunner.ts` —
- `src/lib/db/migrations/` — verze SQL soubory
- pomocníci šifrování `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — záložní export/import
- `src/lib/db/healthCheck.ts` — zdravotní diagnostika

---

## Proč SQLite?

OmniRoute zvolil SQLite namísto PostgreSQL/MySQL z několika důvodů:

| Faktor         | SQLite                                     | PostgreSQL                                    |
| -------------- | ------------------------------------------ | --------------------------------------------- |
| **Nasazení**   | Vestavěné — není potřeba samostatný server | Vyžaduje nastavení serveru                    |
| **Šifrování**  | Na aplikační vrstvě (AES-256-GCM)          | Vestavěné TDE                                 |
| **Výkon**      | Rychlejší pro malé/střední zátěže          | Lepší pro obrovské množství souběžných zápisů |
| **Souběžnost** | Režim WAL umožňuje souběžná čtení          | Plné MVCC                                     |
| **Zálohování** | Kopie jediného souboru                     | `pg_dump` nebo snímek souborového systému     |
| **Použití**    | Instalace pro jednoho uživatele, vestavěné | SaaS s více tenanty                           |

Pro nasazení s **jedním uživatelem a jednou instancí** (primární případ použití OmniRoute) je SQLite jednodušší a rychlejší.

### Žurnálování WAL

`core.ts` otevírá databázi v **režimu WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL umožňuje **souběžná čtení** během zápisů — což je důležité pro řídicí panel, který provádí dotazy během zaznamenávání požadavků.

Výchozí velikost mezipaměti je **65 536 KiB (64 MiB)**. SQLite interpretuje zápornou
hodnotu `cache_size` jako přibližnou horní mez v KiB a stránky přiděluje podle potřeby.
Nastavení **Nastavení > Systém a úložiště > Velikost mezipaměti** přijímá celočíselné hodnoty od **1 do
1 000 000 KiB**; uložením nastavení se hodnota použije pro aktivní databázové připojení
a OmniRoute při spuštění obnoví uloženou hodnotu.

---

## Umístění databáze

Soubor SQLite je uložen zde:

| OS      | Cesta                                                           |
| ------- | --------------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                                   |
| macOS   | `~/.omniroute/storage.sqlite`                                   |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                       |
| Docker  | `/app/data/storage.sqlite` (lze konfigurovat pomocí `DATA_DIR`) |

Doprovodné soubory:

- `storage.sqlite-wal` — žurnál zápisů s předstihem
- `storage.sqlite-shm` — soubor sdílené paměti
- `call_logs/` — artefakty dat požadavků (pokud jsou povoleny)

**Změna umístění:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Architektura doménového modulu

Databázový kód OmniRoute žije v modulech TypeScript nejvyšší úrovně v `src/lib/db/`. Každý doménový modul:

- Vlastní jednu nebo více konkrétních tabulek
- Exportuje zadané funkce CRUD
- Nikdy se nedotýká stolů jiného modulu
- Používá `getDbInstance()` z `core.ts` pro přístup k DB

### Moduly DB nejvyšší úrovně

Níže je ukázka základních modulů; úplný seznam naleznete v adresáři `src/lib/db/` :

| Modul                   | Tabulky                                                        | Odpovědnost                                                        |
| ----------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| `providers.ts`          | `provider_connections`                                         | registrace a přihlašovací údaje poskytovatele klíčů OAuth/API      |
| `models.ts`             | `key_value` (údaje o modelu)                                   | Definice modelů, možnosti, cena                                    |
| `combos.ts`             | `combos`                                                       | Kombinované konfigurace směrování a objednávání                    |
| `apiKeys.ts`            | `api_keys`                                                     | Životní cyklus klíče API, rozsahy, sledování kvót                  |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Konfigurace systému a sdílené úložiště KV                          |
| `backup.ts`             | —                                                              | Zálohování operací export/import                                   |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Konfigurace proxy a pravidla směrování                             |
| `prompts.ts`            | `prompt_templates`                                             | Opakovaně použitelné šablony výzev, verzování                      |
| `webhooks.ts`           | `webhooks`                                                     | Předplatné a protokoly webhooku řízené událostmi                   |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Protokolování auditu na žádost (volitelné, velký objem)            |
| `domainState.ts`        | `domain_*`                                                     | Rozpočty domén, jističe, výluky, záložní řetězce, historie nákladů |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Klíče API na seznamu povolených pro MCP/A2A                        |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Historické využití kvóty                                           |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapovat modely na výchozí hodnoty kombinace                        |
| `cliToolState.ts`       | `cli_tool_state`                                               | Trvalý stav specifický pro CLI                                     |
| `encryption.ts`         | —                                                              | Pomocníci pro pole encrypting/decrypting                           |
| `readCache.ts`          | —                                                              | Mezipaměť v paměti pro operace náročné na čtení                    |
| `secrets.ts`            | `key_value` (zašifrované záznamy)                              | Šifrované tajné úložiště                                           |
| `stateReset.ts`         | —                                                              | stav Wipe/reset DB pro testování                                   |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Kontext relace pro předání agenta                                  |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Sledování využití                                                  |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Konfigurace komprese                                               |

### Hranice modulu

Základní architektonické pravidlo:** moduly nepřistupují přímo ke svým tabulkám** . Chcete-li pracovat s daty jiného modulu, importujte funkci z tohoto modulu.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Toto pravidlo je vynuceno kontrolou kódu — neexistuje žádná statická kontrola, ale porušení jsou označena.

---

## Základní schéma

`core.ts` definuje základní tabulky v `SCHEMA_SQL` a vytvoří je, když otevře databázi, před spuštěním migrace. Migrace `001_initial_schema.sql` je proto zaznamenána jako již použitá.

### Základní tabulky

| Tabulka                    | Účel                                         | Klíčové sloupce                                                         |
| -------------------------- | -------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Přihlašovací údaje poskytovatele (šifrované) | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informace o směrování uzlu poskytovatele     | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Obecný obchod KV                             | `namespace`, `key`, `value`                                             |
| `combos`                   | Definice kombo směrování                     | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API klíče pro bránu                          | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadata databáze                            | `key`, `value`                                                          |
| `usage_history`            | Vyžádejte si záznamy o použití               | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Vyžádejte si užitečné zatížení a odpovědi    | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Protokoly požadavků proxy                    | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Řetězce mezi modelem a poskytovatelem        | `model`, `chain`                                                        |
| `domain_budgets`           | Rozpočty útraty pro jednotlivé domény        | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Historie resetování rozpočtu                 | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Sledování nákladů na doménu                  | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Stav omezení sazby domény                    | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Stav jističe na doménu                       | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | mezipaměť odpovědí LLM                       | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Snímky historických kvót                     | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | šablony klíčů API                            | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Další tabulky (přidané pozdější migrací)

Následné migrace přidávají tabulky jako:

- stav nástroje `cli_tool_state` (migrace 011) — CLI
- `mcp_*` tabulky — MCP audit serveru
- `a2a_*` tabulky — A2A stav úlohy
- tabulky `usage_*` sledování využití —
- `plugin_*` tabulky — plugin systém
- historie provádění dovedností `skill_executions` —
- `memory_*` tabulky — paměťový systém
- `compression_*` tabulky — kompresní systém
- `webhook_*` tabulky — webhook delivery log
- `acp_*` tabulky — Agent Client Protocol
- `oneproxy_*` tabulky — 1proxy marketplace
- `proxy_assignments` — proxy rozsah vazby
- `detailed_call_artifacts` — metadata protokolu volání artefaktů
- audit kvóty `quota_alert_history` —
- `command_code_auth_sessions` — příkazový kód OAuth relace

Úplný seznam stolů je v `src/lib/db/migrations/`.

---

## Migrace

OmniRoute používá** verzované, idempotentní migrace** v `src/lib/db/migrations/`. Každá migrace je jeden soubor SQL. Existují dva formáty pojmenování; verze zaznamenaná v `_omniroute_migrations` je číselná předpona.

### Pojmenování migrace

| Formát                                            | Příklad                              | Používá se pro                                                                                                                                                   |
| ------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (přesně 3 číslice)          | `241_seen_models.sql`                | Stará řada `001`–`241`. Zmrazeno, když formát časového razítka přistál (`240` a `241` byly sloučeny těsně před ním): žádný nový soubor nedostane pořadové číslo. |
| `YYYYMMDDHHMMSS_description.sql` (14 číslic, UTC) | `20261113120000_add_usage_index.sql` | Každá migrace vytvořená od 2026-11-13 dále.                                                                                                                      |

Proč ta změna: u sekvenčních čísel paralelní PRs vybralo stejné další číslo a všichni kromě jednoho se museli před sloučením přečíslovat. Časové razítko UTC dává každému PR jeho vlastní verzi.

Pravidla pro formát časového razítka (vynucená `npm run check:migration-numbering`, sdílená s generátorem v `scripts/check/lib/migrationNaming.mjs`):

- Časové razítko je skutečné datum a čas UTC, ne dříve než `20261113000000` a ne více než 10 minut v budoucnosti.
- Popis je malými písmeny `snake_case` začínajícími písmenem (`a-z`, `0-9`, jedno `_` mezi slovy), maximálně 80 znaků.
- Dva soubory se stejným časovým razítkem jsou duplicitní.
- Pravidlo bez mezer platí pouze pro starou řadu: každé číslo od `001` do `241` musí existovat, kromě známých mezer `026`, `055` a `121`. Odstranění `241` (nebo jakéhokoli starého souboru) selže. `001` a `241` nelze nikdy přidat do seznamu povolených `KNOWN_GAPS`. Soubory s časovým razítkem nikdy nevytvářejí mezeru.
- Každý záznam v `src/lib/db/migrations/` musí být běžný soubor s platným názvem `.sql` malými písmeny. Adresář, symbolický odkaz, soubor `.SQL` nebo `.sql.bak`, skrytý soubor nebo název s mezerou selžou bránu, protože by je běžec tiše přeskočil nebo spadl při bootování.

**Použít objednávku.** Běžec třídí podle číselné hodnoty předpony, nikoli podle textu: nejprve staré soubory `001`–`241`, poté soubory s časovým razítkem v pořadí podle časových razítek a poté libovolné adresáře s prostorem názvů registrované u `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (verze jako `ee-001`). Nevyřízená migrace je jakýkoli soubor, jehož verze není v `_omniroute_migrations`, takže migrace ze starší větve, která se sloučí za novější, stále platí pro existující databáze.

**Časové razítko je pořadí vytvoření, nikoli pořadí sloučení.** Pokud vaše migrace závisí na tabulce nebo sloupci vytvořené migrací pomocí a** novější** časové razítko (například jeden z jiného PR, který se sloučil jako první), nová databáze by nejprve spustila vaši a selhala. Zatímco je váš PR stále otevřený, přegenerujte název souboru pomocí `npm run db:new-migration`, aby získal novější časové razítko, nebo jej udělejte nezávislým. `npm run test:migrations:fresh` aplikuje každou migraci na prázdnou databázi a zachytí ji.

### Sloučená migrace se nikdy neodstraní ani nepřejmenuje

Jakmile je soubor migrace ve větvi vydání nebo `main`, již běží na homologních a vývojářských databázích, na instalacích VPS a v podnikové synchronizaci. Od té doby:

- **Nikdy to nemažte.** Čerstvé instalace by ztratily své schéma, zatímco upgradované databáze si je ponechají.
- **Nikdy to nepřejmenovávejte.** Verze v `_omniroute_migrations` by již neodpovídala souboru, takže každá databáze, která ji již použila, by ji spustila znovu. Neidempotentní SQL pak duplikuje data nebo zastaví bootování.
- **Potřebujete jiné schéma?** Vytvořte novou migraci pomocí `npm run db:new-migration`.

Přejmenování je bezpečné pouze pro soubor, který ještě není sloučen, což je případ, na který odkazují rady brány. Značka vydání zde nic nemění: každý přesun do větve `release/v*` publikuje obraz Docker `:next` a běží na homologu, instalaci VPS a synchronizaci Enterprise, takže sloučená migrace proběhla na skutečných databázích dříve, než existuje jakákoli značka `vX.Y.Z`. Brána selže při každém odstranění základního souboru, ať už označeného nebo ne.

- **Vrácení sloučené migrace.** `git revert`, která odstraní soubor, selže bránu. Ponechte soubor a zrušte jeho schéma při nové migraci: `npm run db:new-migration -- <description>`, s `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` atd. Upgradované a čerstvé databáze pak končí stejným schématem.
- **Jedno přijaté přejmenování: záznam kompatibility a identický obsah.** Pokud se sloučený soubor musí přesunout (například dva sloučené soubory sdílejí časové razítko a běžec se zastaví s kolizí verzí), přejmenujte pozdější soubor, aniž byste se dotkli jeho SQL a přidejte `{ fromVersion, fromName, toVersion, toName }` k `RENAMED_MIGRATION_COMPATIBILITY` v `src/lib/db/migrationRunner/constants.ts`. Databáze, které aplikovaly starou verzi, místo opětovného spuštění souboru přesunou svůj řádek `_omniroute_migrations`. Brána na takové přejmenování upozorní a vždy na něm spustí kontrolu komutace bez ohledu na nové časové razítko: čerstvé instalace aplikují soubor na jeho novou pozici, upgradované databáze nikoli, takže vyberte nové časové razítko poblíž starého. Přejmenování brány se nezdaří, pokud se obsah změnil (změna schématu stále probíhá při nové migraci) nebo pokud cílový soubor položky není na disku.
- **Nikdy nepřejmenovávejte v rámci stejného časového razítka.** Přejmenování, které zachová časové razítko a změní pouze popis, neprojde bránou, se záznamem nebo bez něj. Se záznamem, jehož `toVersion` se rovná jeho `fromVersion`, běžec odstraní starý řádek `_omniroute_migrations` a použije soubor znovu na každou databázi, která jej již spustila. Bez zadání sleduje běžec pouze verzi: přeskočí soubor v těchto databázích (nový obsah se tam nikdy nespustí) a při každém spuštění zaznamená chybu přečíslování. Použijte jiné časové razítko a záznam kompatibility nebo ponechte název.
- **Brána zkontroluje, zda se přejmenovaný soubor znovu nespustí.** Pro každé zakryté přejmenování předá brána nový název souboru kontrole komutace pomocí `--must-not-apply`. Kontrola zavede upgradovanou databázi se skutečným běžcem, a pokud běžec znovu použije tento soubor (například proto, že záznam má špatnou verzi nebo jméno, nebo protože textový analyzátor brány četl `constants.ts` jinak než TypeScript), brána selže s `migration renomeada rodaria de novo` a požádá vás, abyste zkontrolovali staré a nové verze a názvy záznamu.

### Co brána kontroluje proti základně

Při požadavku na stažení a spuštění slučovací fronty `npm run check:migration-numbering` porovnává `src/lib/db/migrations/` na disku se stejným adresářem v základní větvi. Základem je v tomto pořadí: `--base-latest-tag`, `--base <ref>`, proměnná `MIGRATION_BASE_REF`, nebo, když `GITHUB_EVENT_NAME` je `pull_request`, `pull_request_target` nebo `merge_group`, první rodič slučovacího commitu, `merge_group.base_sha` datové části události nebo `git merge-base HEAD origin/$GITHUB_BASE_REF`. Při požadavku na stažení nebo při spuštění fronty sloučení bez řešitelného základu brána selže. Mimo CI bez `--base` vytiskne `comparação com a base: pulada (sem --base)` a tato pravidla přeskočí.

`--base-latest-tag` se porovnává s nejnovějším tagem vydání (`vX.Y.Z` v pořadí semver; tagy s příponou jako nightlies se nepočítají), který je v historii `HEAD`, se stejnými pravidly jako `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) spouští bránu tímto způsobem, protože push a plánované běhy nemají žádnou základnu požadavků na stažení a sloučení může dopadnout bez nového spuštění CI. Bez známek uvolnění v historii brána selže; spustit `git fetch --tags` (v CI, `actions/checkout` s `fetch-depth: 0` přinese značky).

| Změňte požadavek na stažení                                                                               | Výsledek                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Soubor, který existuje na základně, je přejmenován se záznamem `RENAMED_MIGRATION_COMPATIBILITY`          | **Varování** pokud je obsah identický a kontrola komutace probíhá bez ohledu na nové časové razítko; selže, pokud nová pozice změní konečné schéma (zruší přejmenování nebo vybere jiné nové časové razítko, kde dojíždí) nebo pokud by běžec znovu použil přejmenovaný soubor na upgradovanou databázi.** Selže** pokud se obsah změnil. |
| Soubor, který existuje na základně, se přejmenuje a zachová se jeho časové razítko (změní se pouze popis) | **Selže** , se záznamem nebo bez něj: běžec by jej použil znovu (se záznamem) nebo by jej přeskočil podle verze (bez záznamu). Použijte jiné časové razítko a záznam kompatibility nebo ponechte název.                                                                                                                                   |
| Soubor, který existuje na základně, je odstraněn nebo přejmenován bez záznamu                             | **Selže** , zda soubor je či není ve značce vydání. Chcete-li to vrátit zpět, obnovte soubor pomocí `git checkout <base> -- src/lib/db/migrations/<file>`; chcete-li vrátit jeho schéma, přidejte novou migraci pomocí `DROP ... IF EXISTS`.                                                                                              |
| Soubor, který existuje na základně, má jiný obsah                                                         | **Varování** (anotace `::warning` v akcích GitHub ) a spustí se kontrola komutace. Selže, pokud úprava změní konečné schéma, protože upgradované databáze znovu nepoužijí upravený soubor: vložte změnu do nové migrace. Neškodná úprava (komentář, `IF NOT EXISTS`) pouze varuje.                                                        |
| Je přidán soubor s časovým razítkem s časovým razítkem, který není novější než nejnovější na základně     | Spustí kontrolu komutace, popsanou níže.                                                                                                                                                                                                                                                                                                  |
| Je přidán soubor `NNN_` ve starém formátu s číslem pod nejnovějším souborem starého formátu základny      | **Selže** , i když je `KNOWN_GAPS` upraveno ve stejném požadavku na stažení: stará řada je zmrazena, vytvořte migraci pomocí `npm run db:new-migration`. Soubory starého formátu nad nejnovějším souborem základny (žádost o stažení `release/v*` na `main` ) jsou přijímány.                                                             |
| Nefunkční, upravený nebo přejmenovaný soubor obsahuje příkazy `INSERT`, `UPDATE`, `DELETE` nebo `REPLACE` | **Varování** : kontrola komutace neporovnává data, proto zkontrolujte, zda pořadí, ve kterém se použijí upgradované a nové databáze, nemění výsledek.                                                                                                                                                                                     |

Jedno spuštění kontroly komutace pokryje společně neuspořádané, upravené a přejmenované soubory.

Kontrola komutace (`scripts/check/migration-commutation.ts`) vytvoří dvě dočasné databáze se skutečnou instalační cestou: an** upgradován** jeden (zavést se základními migracemi a poté znovu spustit ze stejného souboru s migracemi požadavku na stažení) a** čerstvý** jeden (jedno zavedení s migrací požadavku na stažení). Porovnává výsledná schémata: tabulky a sloupce (ignoruje pořadí sloupců), omezení UNIQUE / PRIMARY KEY a FOREIGN KEY, normalizovaný text `CREATE TABLE` každé tabulky (který pokrývá omezení CHECK, kolace, generované sloupce a možnosti tabulky), indexy, spouštěče a pohledy. Data řádku se neporovnávají. Pokud se shodují, brána vytiskne, že soubor je mimo provoz, ale dojíždí a projde. Pokud se liší, brána selže s rozdílem a nápovědou pro případ: u souboru mimo pořadí přegenerujte jeho název pomocí `npm run db:new-migration`, což je bezpečné, protože soubor ještě není sloučen; pro upravený základní soubor obnovte základní obsah a vložte změnu do nové migrace; u přejmenovaného souboru vraťte přejmenování zpět nebo vyberte jiné nové časové razítko, kde bude dojíždět, nikdy stejné časové razítko s jiným názvem. Pokud samotná kontrola nemůže spustit, brána selže v CI a varuje pouze lokálně. U upraveného základního souboru je upgradovaná databáze sestavena s obsahem základního souboru a druhé spuštění jej přeskočí, protože jeho verze je již zaznamenána. U přejmenovaného souboru je upgradovaná databáze vytvořena se souborem pod jeho starým názvem a druhé zavádění přesune svůj řádek `_omniroute_migrations` přes položku kompatibility místo toho, aby jej znovu spustilo; brána předá nové jméno pomocí `--must-not-apply`, takže kontrola selže, pokud ji použije druhé spuštění. Pokud se migrace požadavku na stažení nepodaří použít na upgradované cestě, to znamená po každé migraci základny (bez ohledu na to, zda selže i při nové instalaci), brána ohlásí `migration do PR não aplica` a požádá vás o opravu SQL proti aktuálnímu schématu základny; pokud soubor závisí na další migraci požadavku na stažení s pozdějším časovým razítkem, vygenerujte jeho název pomocí `npm run db:new-migration`.

Chcete-li provést stejné porovnání lokálně, předejte základ explicitně, například `npm run check:migration-numbering -- --base origin/<base-branch>` nebo `npm run check:migration-numbering -- --base-latest-tag` pro porovnání s nejnovější verzí.

### Konverze migrace PR Open `NNN`

Požadavek na stažení otevřený před přepínačem může stále nést sekvenční soubor, jako je `242_add_widgets.sql`. Stará čísla nad `241` jsou odmítnuta, proto je před sloučením převeďte:

1. **Přejmenujte soubor pomocí generátoru a zachovejte popis.** Spusťte `npm run db:new-migration -- <same description>`, abyste získali nový název, přesuňte do něj SQL a odstraňte starý soubor `NNN_`. Popis musí zůstat identický: níže uvedený záznam o kompatibilitě se s ním shoduje.
2. **Přidejte položku kompatibility, pokud trvalá databáze provozovala staré číslo.** Pokud nějaká uchovávaná databáze (homolog, VPS, vlastní instalace přispěvatele) spustila sestavení PR se souborem `NNN_`, přidejte `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` k `RENAMED_MIGRATION_COMPATIBILITY` v `src/lib/db/migrationRunner/constants.ts`. Tohle je** požadované pro `237` až `241`** : tyto sloty nyní obsahují kanonické `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` a `241_seen_models.sql` a bez tohoto záznamu taková databáze navždy přeskočí kanonickou migraci a znovu spustí převedenou. Funguje také pro slot, který zůstává prázdný, jako je `242`, když je cílem časové razítko. V případě pochybností přidejte záznam. Nezáleží na tom, kde jej přidáte do pole: když cílový slot položky stále obsahuje řádek, který jiný záznam odsune (například `237` drží řádek PR zatímco starší řádek `usage_history_calculated_cost` čeká na přesun do `237`), runner nechá tento záznam počkat, dokud se slot neuvolní. Pouze skutečný konflikt, jako je slot držený řádkem bez pohybu, nebo dva záznamy, které prohodí sloty, zastaví zavádění pomocí `Cannot reconcile ...`.
3. **Udržujte idempotentní SQL** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), protože převedená migrace se může setkat s databází, kde její schéma již existuje.
4. **Přesunout speciální případy označené verzí.** Pokud PR přidal případ pro své staré číslo v `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) nebo v `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), změňte klíč na nové časové razítko.

`tests/unit/db/codex-fence-migration-rename.test.ts` je funkční příklad testu pro přejmenovanou migraci.

### Backporty do poboček před přepnutím

Nikdy nevybírejte ani neportujte soubor `YYYYMMDDHHMMSS_` do větve, která předchází přechodu (například starší větev `release/v*` ). Běžec tam třídí názvy souborů jako text, takže soubor s časovým razítkem by běžel mezi `201_` a `202_` na čerstvé databázi a stará brána tam nerozumí 14místným prefixům. Na takové větvi zapište změnu jako vlastní další `NNN_` soubor dané větve, idempotent, takže když verze s časovým razítkem dorazí později, nebude to fungovat.

### Jak migrace běží

Při spuštění `migrationRunner.ts`:

1. Vytvoří tabulku `_omniroute_migrations`, pokud neexistuje
2. Dotazy na již použité migrace
3. Použije všechny nové migrace v pořadí, každou v transakci
4. Zaznamenává každou použitou migraci s časovým razítkem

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

### Idempotence

Migrace musí být** idempotentní** — když je spustíte dvakrát, by to nemělo být:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Volně používejte klauzule `IF NOT EXISTS`, `IF EXISTS` a `OR IGNORE` / `OR REPLACE`.

### Přidání nové migrace

1. **Vytvořte soubor pomocí generátoru** : `npm run db:new-migration -- <description>` (například `npm run db:new-migration -- add combo priority`). Zapíše `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` s aktuálním časem UTC a záhlavím komentáře, posune se o jednu sekundu vpřed, pokud je toto časové razítko přijato, a nikdy nepřepíše soubor. Nevybírejte číslo ručně.
2. **Použijte bezpečné DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Pečlivě doplňte data** : použijte `UPDATE ... WHERE ...` ke zpracování existujících řádků
4. **Zkontrolujte pořadí a pojmenování** : `npm run test:migrations:fresh` (všechny migrace na prázdnou databázi) a `npm run check:migration-numbering`. Husky pre-commit hook spustí `check:migration-numbering` sám o sobě, když odevzdání připraví soubor pod `src/lib/db/migrations/`, takže ručně vybraný nebo špatně vytvořený název (například `242_x.sql`) selže při odevzdání lokálně se stejnou zprávou vytištěnou CI. Hák kontroluje pouze jména, duplikáty a zmrazené série `001`–`241` ; porovnání se základnou PR (odstraněné, přejmenované nebo migrace mimo pořadí) stále běží v CI
5. **Test na kopii** : nikdy nespouštějte netestované migrace na produkci
6. **Tabulka vytvořená z kódu také potřebuje migraci** : pokud modul také vytvoří tabulku líně (`CREATE TABLE IF NOT EXISTS`, vedená jako cesta k samoopravování), migrace ji musí vytvořit se stejným DDL. V opačném případě čistá instalace a upgradovaná instalace skončí s různými schématy v závislosti na tom, zda tato cesta kódu běžela. `tests/unit/db/lazy-table-migration-guard.test.ts` skenuje `src/` a `open-sse/` a selže na líném `CREATE` bez migrace (#20557). Příklad: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Příklad:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Zpětně nekompatibilní změny** (např. vypuštění sloupců) jsou složité. OmniRoute podporuje NOT downgrade —, jakmile je použita migrace, změna schématu je trvalá. Podle toho plánujte.

---

## Šifrování v klidu

Citlivá pole (klíče API, tokeny OAuth, připojovací řetězce) jsou v klidu šifrována pomocí**AES-256-GCM** .

### Jak to funguje

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Kde se používá

- `provider_connections.api_key` — zašifrované na úrovni aplikace
- `provider_connections.access_token`, `refresh_token`, `id_token` — šifrované na úrovni aplikace
- Záznamy `key_value` s kódováním `namespace = "secrets"` — na úrovni aplikace
- `proxy_registry.password` — zašifrované na úrovni aplikace
- `webhooks.secret` — zašifrované na úrovni aplikace (klíč, pomocí kterého je podpis webhooku vytvořen)

Hesla proxy a tajemství webhooku jsou při ukládání pomocí sady `STORAGE_ENCRYPTION_KEY` šifrována. Řádky uložené před nastavením klíče se při spuštění nepřepisují: zůstávají jako prostý text, dokud nejsou znovu upraveny a uloženy, a mezitím fungují. Chcete-li zašifrovat starý řádek, otevřete proxy nebo webhook na řídicím panelu a znovu jej uložte.

### Šifrovací klíč

Šifrovací klíč je odvozen od a** přístupová fráze** (nastaveno přes `STORAGE_ENCRYPTION_KEY` env var) a a** sůl** (uloženo v DB). Oba jsou vyžadovány k dešifrování dat.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritické** : Ztráta šifrovacího klíče znamená ztrátu přístupu ke všem šifrovaným datům.** Zálohujte klíč odděleně od databáze** .

### Co je NOT Encrypted

Z důvodů výkonu jsou následující uloženy v prostém textu:

- Zobrazovaná jména poskytovatelů
- Definice modelů (již veřejné)
- Pravidla směrování
- Záznamy o použití (bez PII)

---

## Omezení šifrování (v3.8.16+)

OmniRoute používá **`migrateLegacyEncryptedString()`** k transparentní práci se dvěma schématy šifrování:

- **Starší** (před v3.5.0): „šifrování“ založené na XOR (nejde o skutečnou kryptografii)
- **Aktuální**: AES-256-GCM s řádným inicializačním vektorem a autentizačním tagem

Pomocná migrační funkce rozpozná starší formát a při prvním načtení data znovu zašifruje pomocí nového schématu. Díky tomu můžete upgradovat starou databázi bez ztráty přihlašovacích údajů.

---

## Mezipaměť pro čtení

Pro často načítaná data (modely, poskytovatele, nastavení) poskytuje `readCache.ts` **mezipaměť v operační paměti**:

```ts
// Uloženo do mezipaměti při spuštění, zneplatněno při zápisu
const providers = await getCachedProviders(); // Rychlé, z operační paměti
const fresh = await listProviders(); // Pomalé, přistupuje k DB
```

| Entita v mezipaměti    | Klíč mezipaměti | TTL       |
| ---------------------- | --------------- | --------- |
| `models`               | `models:v1`     | Do zápisu |
| `provider_connections` | `providers:v1`  | Do zápisu |
| `settings`             | `settings:v1`   | Do zápisu |
| `combos`               | `combos:v1`     | Do zápisu |

Mezipaměť se zneplatní při každém zápisu do odpovídající tabulky.

---

## Zálohování a obnova

### Ruční zálohování

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Záložní soubor obsahuje:

- Všechny tabulky DB (serializované na JSON)
- Artefakty protokolu hovorů (base64-encoded, volitelné)
- Nastavení + secrets (šifrované)
- Konfigurace pluginu

### Obnovit

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Varování** : Obnovení přepíše celé DB. Před zahájením obnovy nebo importu zálohy SQLite zastavte klienty a jakékoli další procesy používající tento datový adresář, včetně pohotovostních instancí. Ponechte tyto procesy zastavené, dokud nebude operace dokončena.

Online obnova (`POST /api/db-backups`) a import SQLite (`POST /api/db-backups/import`) vrátí HTTP 409, pokud detekují jiné připojení pomocí nativní databáze SQLite v režimu WAL (protokol zápisu napřed). Toto je kontrola maximálního úsilí, nikoli výhradní zámek náhrady souboru. Může zmeškat proces, který soubor otevřel, ale nespustil svůj první příkaz SQL, nebo proces, který soubor otevře po poslední kontrole. Není k dispozici pro soubory bez WAL nebo ovladač `sql.js`. Úspěšné obnovení nebo import není důkazem, že byly zastaveny jiné procesy.

### Automatické zálohování

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Plán se provádí na straně serveru úlohou na pozadí, která tiká každých 30 sekund (výchozí) a vyhodnocuje výraz cron oproti místnímu času serveru.

| Variabilní                                  | Výchozí | Popis                                                                                                                |
| ------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Interval tikání v ms (min `5000`). Musí být kratší než 60 s, aby spolehlivě přistál uvnitř odpovídající cron minuty. |

### SQLite Hot Backup

Pro zálohování živého DB bez výpadků:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Toto používá online zálohu SQLite API — safe ke spuštění, když je spuštěn OmniRoute.

---

## Ladění výkonu

### Režim WAL

WAL je ve výchozím nastavení povoleno. Pro velké pracovní zatížení zápisu zvažte:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute nenastavuje `journal_size_limit`. Kontrolní bod přesune snímky WAL do hlavního souboru, ale soubor WAL si zachová největší přidělenou velikost. Strážce `OMNIROUTE_WAL_GUARD_MAX_MB` pouze varuje a spouští `wal_checkpoint(RESTART)`, které přeskočí, když má soubor otevřený pracovník kontroly stavu, `VACUUM` nebo čtení; není to omezení velikosti disku.

### Indexy

Klíčové indexy pro výkon (automaticky vytvořené migrací):

- `idx_models_provider` — vyhledávání modelů podle poskytovatele
- `idx_combo_targets_combo_id` — combo target expanze
- Analýza využití `idx_usage_history_api_key_timestamp` —
- sledování kvót `idx_quota_snapshots_api_key_window` —
- `idx_call_logs_timestamp` — dotazy na protokol hovorů

Chcete-li přidat nový index, vytvořte migraci:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Paměťově mapovaná I/O

U velmi velkých databází (> 10GB) lze mapování paměti upravit pomocí SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Zhutňování

Dlouhotrvající instance OmniRoute těží z příležitostných `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Spouštět měsíčně během oken s nízkou návštěvností. (režim WAL snižuje potřebu, ale neeliminuje ji.)

Server také spouští samotný `VACUUM`, na plánu stránky úložiště nebo z jeho tlačítka (`src/lib/db/vacuumScheduler.ts`). Úplné `VACUUM` běží v podřízeném procesu, takže požadavky a `/healthz` nadále fungují, ale SQLite drží zámek zápisu, dokud neskončí:** zápisy mezitím selžou** , včetně historie použití, protokolů požadavků a nastavení. Kvůli tomu:

- Obnovené přihlašovací údaje, použití limitu tokenů, útrata rozpočtu a cooldown nebo poslední chyba účtu se uloží, když `VACUUM` skončí. Do té doby se do limitu toto použití nezapočítává a účet, který odmítl jeden požadavek, lze zkusit znovu dalším.
- Limity USD na klíč čtou historii použití. Jeho zápisy se opakují asi 30 sekund a pak se zahodí, takže většina využití z delšího `VACUUM` se do nich nikdy nezapočítává.
- Poslední použití účtu nebo klíče API, pin afinity relace a model a combo použité v relaci se neuloží, takže systém round-robin může znovu vybrat stejný účet.
- Po `401` požadavek čeká až 30 sekund na `VACUUM`, než se pokusí o další účet.
- Požadavek, který má výhradní zapůjčení připojení, se nezdaří, protože zapůjčení nelze zkontrolovat.
- Aktualizace OAuth jsou během `VACUUM` pozdrženy, protože někteří poskytovatelé přijímají každý obnovovací token pouze jednou a nový nelze uložit. Účet, jehož přístupový token mezitím vyprší, nelze použít, dokud neskončí `VACUUM`.
- `VACUUM` se zastaví po 24 hodinách. SQLite pak zahodí částečnou přestavbu.
- Na databázi 128 MiB nebo více plán nikdy nespustí celý `VACUUM`. Zaprotokoluje varování a ponechá požadavek čekající na vyřízení. Spusťte jej ze stránky Úložiště v tichém okně nebo jej spusťte offline se zastaveným serverem, který neztratí žádné zápisy. Stránka nejprve požádá o potvrzení.
- Databáze, která je již `auto_vacuum = INCREMENTAL`, bez jiného uloženého režimu, nepotřebuje úplné `VACUUM`; plán obnoví omezenou dávku stránek libovolné velikosti.
- Uložením jiného režimu `auto_vacuum` nedojde k opětovnému sestavení souboru. Změna je zaznamenána a aplikována dalším úplným `VACUUM`; do té doby stránka Storage zobrazuje režim, který soubor stále používá. Chcete-li převést velkou databázi offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Nová velikost stránky se použije při uložení pouze pod 128 MiB.

Pro dočasnou kopii SQLite a WAL povolte volné místo na disku o velikosti přibližně dvojnásobku velikosti databáze.

---

## Kontrola stavu

`src/lib/db/healthCheck.ts` poskytuje** Diagnostika zdraví na úrovni DB** :

Obě slovesa vyžadují ověření (jinak `401` ). pouze diagnózy `GET` ; `POST` spustí stejnou kontrolu s povoleným `autoRepair`.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Odezvou je `DbHealthCheckResult` vytvořená `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Pole              | Význam                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` když je `issues` prázdné. `driver` to nikdy neovlivní.                                                                                |
| `issues[].type`   | Jeden z `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                     |
| `repairedCount`   | Řádky opravené během tohoto běhu; vždy `0` když `autoRepair` je nepravdivé.                                                                  |
| `backupCreated`   | Zda byla před opravou provedena záloha.                                                                                                      |
| `checkedAt`       | časové razítko ISO sdílené během a jakoukoli poznámkou o opravě, kterou zapíše.                                                              |
| `driver.name`     | ovladač SQLite obsluhující kontrolovanou databázi.                                                                                           |
| `driver.degraded` | `true` když zápisy nejsou trvale podporovány databázovým souborem, — záložní `sql.js` WASM (trvalost celého souboru) nebo databáze v paměti. |

Stejné užitečné zatížení vrací nástroj `omniroute_db_health_check` MCP.

Kontrola probíhá také při spuštění a ve výchozím nastavení každých 6 hodin. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` mění interval; `0` vypne pravidelnou kontrolu. S výjimkou spuštění v databázi pod 128 MiB běží v podřízeném procesu a je zastaven po 30 minutách. Záložní databáze `sql.js` a databáze v paměti nemají žádný podřízený proces: tam kontrola blokuje server a nemá žádné časové omezení. Databáze `sql.js` jakékoli velikosti je zkontrolována před prvním požadavkem, pokud není zapnuto `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED`. Protokol zobrazuje začátek, velikost databáze, trvání a jakýkoli nalezený problém. Obnovení zálohy je odmítnuto, když je spuštěna kontrola nebo `VACUUM`.

Spusťte `PRAGMA integrity_check` a zjistěte korupci:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Pokud vrátí něco jiného než `ok`,** okamžitě přestaňte databázi používat** a obnovit ze zálohy.

---

## Obnova po havárii

### Scénář 1: Ztráta souboru WAL

Soubor `-wal` chybí, ale `-shm` a hlavní DB jsou nedotčené:

```bash
# Recovers automatically on next open
omniroute
```

Pokud SQLite nemůže automaticky obnovit:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scénář 2: Hlavní soubor DB je poškozen

Když OmniRoute nemůže přečíst `storage.sqlite`, přejmenuje soubor na `storage.sqlite.probe-failed-<timestamp>`, zastaví otevírání databáze a pojmenuje tento soubor v chybě. Nic se nesmaže a nenahradí ho žádná prázdná databáze.

Pokud máte zálohu vytvořenou pomocí `omniroute backup create` nebo `omniroute backup auto enable`, zastavte OmniRoute a obnovte ji:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

V opačném případě použijte jednu z automatických kopií, které server uchovává v `db_backups/`. Chyba jmenuje nejnovější, která se otevře a obsahuje data. Se zastaveným OmniRoute :

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Uchovávejte soubor `storage.sqlite.probe-failed-*`, dokud nezkontrolujete svá data. Chcete-li začít s prázdnou databází, přesuňte tento soubor do jiné složky a spusťte OmniRoute.

`omniroute sync pull [outPath]` stáhne pouze celý archiv `.tar.gz` ze spuštěného serveru (`GET /api/db-backups/exportAll`, vyžadováno pověření operátora); nic neobnovuje.

### Scénář 3: Ztráta šifrovacího klíče

**Není možné zotavení** bez klíče. Zašifrovaná pole jsou nečitelná. Znovu ručně přidejte všechny poskytovatele s novými přihlašovacími údaji.

> **Zmírnění** : Vždy zálohujte šifrovací klíč samostatně, ideálně ve správci hesel nebo KMS.

### Scénář 4: Disk plný

SQLite vrátí chyby `SQLITE_FULL`. Uvolněte místo na disku a poté:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Běžné operace

### Prohlédněte si stůl

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Počítání řádků ve všech tabulkách

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Resetovat (vymazat) všechna data

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Pro a** selektivní** resetovat (zachovat poskytovatele, vymazat využití):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Exportovat jednu tabulku

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Řešení problémů

### „Databáze je uzamčena“

Jiný proces drží zámek pro zápis. Proveďte jednu z následujících akcí:

- Počkejte, až druhý proces skončí (zkontrolujte pomocí `lsof | grep storage.sqlite`)
- Ukončete druhý proces
- Pokud problém přetrvává, restartujte OmniRoute

### „Omezení cizího klíče selhalo“

Doménový modul porušuje referenční integritu. Zkontrolujte:

- Osiřelé řádky v závislých tabulkách
- Kaskádová odstranění, která se nepropagovala
- Nedávnou migraci, která změnila cizí klíč

Porušení vyhledejte spuštěním `PRAGMA foreign_key_check;`.

### „Nedostatek paměti“

Paměťově mapované I/O systému SQLite překračuje limit operačního systému. Snižte jej pomocí pragmatu SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB namísto 256MB
```

Nebo jej zakažte:

```sql
PRAGMA mmap_size = 0;
```

### „Migrace selhala v průběhu“

Migrace proběhla v transakci, takže by měla být vrácena zpět. Pokud se tak nestalo:

1. **Zastavte OmniRoute** (zabraňte dalším pokusům)
2. **Zkontrolujte stav databáze** pomocí `sqlite3`
3. **Ručně opravte** částečně provedenou migraci
4. **Znovu spusťte** OmniRoute (migrace se zopakuje)

Abyste tomu předešli, vždy migrace nejprve otestujte na kopii.

---

## Viz také

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) tabulky použití —
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) sledování zdraví —
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — uvolnit tok
- Zdroj: `src/lib/db/`
