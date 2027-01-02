# Database Schema & Operations Guide (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute använder**SQLite med WAL journaling** som sin primära butik, med**AES-256-GCM** kryptering i vila för känsliga fält. Den här guiden täcker schemat, migreringarna, backup/recovery, och operativa runbooks.

**Källor:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (bastabeller)
- `src/lib/db/migrationRunner.ts` — versionerade migrationer
- `src/lib/db/migrations/` — versionerade SQL filer
- `src/lib/db/encryption.ts` — krypteringshjälpmedel
- `src/lib/db/backup.ts` — backup export/import
- `src/lib/db/healthCheck.ts` — hälsodiagnostik

---

## Varför SQLite?

OmniRoute valde SQLite framför PostgreSQL/MySQL av flera skäl:

| Faktor                 | SQLite                                         | PostgreSQL                                      |
| ---------------------- | ---------------------------------------------- | ----------------------------------------------- |
| **Driftsättning**      | Inbäddad — ingen separat server                | Kräver serverkonfiguration                      |
| **Kryptering**         | Applikationslager (AES-256-GCM)                | Inbyggd TDE                                     |
| **Prestanda**          | Snabbare för små/medelstora arbetsbelastningar | Bättre för enorma mängder samtidiga skrivningar |
| **Samtidighet**        | WAL-läge tillåter samtidiga läsningar          | Fullständig MVCC                                |
| **Säkerhetskopiering** | Kopiering av en enda fil                       | `pg_dump` eller ögonblicksbild av filsystemet   |
| **Användningsfall**    | Installation per användare, inbäddad           | SaaS med flera klientorganisationer             |

För driftsättningar med **en användare och en instans** (det primära användningsfallet för OmniRoute) är SQLite enklare och snabbare.

### WAL-journalföring

`core.ts` öppnar databasen i **WAL-läge (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL möjliggör **samtidiga läsningar** under skrivningar — viktigt för instrumentpanelen, som kör frågor medan förfrågningar registreras.

Standardstorleken för cachen är **65 536 KiB (64 MiB)**. SQLite tolkar ett negativt
`cache_size` som en ungefärlig övre gräns i KiB och allokerar sidor efter behov.
**Inställningar > System och lagring > Cachestorlek** accepterar heltalsvärden från **1 till
1 000 000 KiB**. När inställningen sparas tillämpas den på den aktiva databasanslutningen,
och OmniRoute återställer det sparade värdet vid start.

---

## Databasens plats

SQLite-filen lagras på:

| OS      | Sökväg                                                       |
| ------- | ------------------------------------------------------------ |
| Linux   | `~/.omniroute/storage.sqlite`                                |
| macOS   | `~/.omniroute/storage.sqlite`                                |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                    |
| Docker  | `/app/data/storage.sqlite` (kan konfigureras via `DATA_DIR`) |

Tillhörande filer:

- `storage.sqlite-wal` — write-ahead-logg
- `storage.sqlite-shm` — fil för delat minne
- `call_logs/` — artefakter för förfrågningars nyttolaster (om aktiverat)

**Åsidosätt platsen:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Domänmodularkitektur

OmniRoute databaskod finns i TypeScript-moduler på toppnivå i `src/lib/db/`. Varje domänmodul:

- Äger ett eller flera specifika bord
- Exporterar skrivna CRUD-funktioner
- Rör aldrig en annan moduls bord
- Använder `getDbInstance()` från `core.ts` för att komma åt DB

### Toppnivå DB-moduler

Nedan är ett urval av kärnmoduler; se `src/lib/db/`-katalogen för den fullständiga listan:

| Modul                   | Tabeller                                                       | Ansvar                                                                 |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API-nyckelleverantörsregistrering och autentiseringsuppgifter    |
| `models.ts`             | `key_value` (modelldata)                                       | Modelldefinitioner, möjligheter, prissättning                          |
| `combos.ts`             | `combos`                                                       | Combo routing konfigurationer och beställning                          |
| `apiKeys.ts`            | `api_keys`                                                     | API nyckellivscykel, omfattningar, kvotspårning                        |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Systemkonfiguration och delad KV butik                                 |
| `backup.ts`             | —                                                              | Säkerhetskopiera export/import-operationer                             |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Proxykonfigurationer och routingregler                                 |
| `prompts.ts`            | `prompt_templates`                                             | Återanvändbara promptmallar, versionshantering                         |
| `webhooks.ts`           | `webhooks`                                                     | Händelsedrivna webhook-prenumerationer och loggar                      |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Granskningsloggning per begäran (valfritt, hög volym)                  |
| `domainState.ts`        | `domain_*`                                                     | Domänbudgetar, strömbrytare, lockouter, reservkedjor, kostnadshistorik |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Vitlistade API-nycklar för MCP/A2A                                     |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Historisk kvotanvändning                                               |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Kartlägg modeller till kombinationsstandarder                          |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-specifikt beständigt tillstånd                                     |
| `encryption.ts`         | —                                                              | Hjälpare för encrypting/decrypting fält                                |
| `readCache.ts`          | —                                                              | In-memory cache för lästunga ops                                       |
| `secrets.ts`            | `key_value` (krypterade poster)                                | Krypterad hemlig lagring                                               |
| `stateReset.ts`         | —                                                              | Wipe/reset DB-tillstånd för testning                                   |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Sessionskontext för agentöverlämning                                   |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Användningsspårning                                                    |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Kompressionskonfiguration                                              |

### Modulgränser

En grundläggande arkitektonisk regel:** moduler kommer inte direkt åt varandras tabeller** . För att arbeta med en annan moduls data, importera funktionen från den modulen.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Den här regeln upprätthålls av kodgranskning — det finns ingen statisk kontroll, men överträdelser flaggas.

---

## Basschema

`core.ts` definierar bastabellerna i `SCHEMA_SQL` och skapar dem när den öppnar databasen, innan migreringarna körs. Migration `001_initial_schema.sql` registreras därför som redan tillämpad.

### Kärntabeller

| Tabell                     | Ändamål                                   | Nyckelkolumner                                                          |
| -------------------------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Leverantörsuppgifter (krypterad)          | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Information om routing för leverantörsnod | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | General KV butik                          | `namespace`, `key`, `value`                                             |
| `combos`                   | Routing combo definitioner                | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API-nycklar för gatewayen                 | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Databas metadata                          | `key`, `value`                                                          |
| `usage_history`            | Begär användningsregister                 | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Begär nyttolaster och svar                | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Loggar för proxyförfrågningar             | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Modell-till-leverantör kedjor             | `model`, `chain`                                                        |
| `domain_budgets`           | Utgiftsbudgetar per domän                 | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Budgetåterställningshistorik              | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Kostnadsspårning per domän                | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Domänhastighetsgränstillstånd             | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Strömbrytartillstånd per domän            | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM svarscache                            | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Historiska kvotbilder                     | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API nyckelmallar                          | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Ytterligare tabeller (läggs till vid senare migrering)

Efterföljande migreringar lägger till tabeller som:

- `cli_tool_state` (migrering 011) — CLI verktygstillstånd
- `mcp_*` tabeller — MCP servergranskning
- `a2a_*` tabeller — A2A-uppgiftstillstånd
- `usage_*` tabeller —-användningsspårning
- `plugin_*` tabeller — plugin-system
- `skill_executions` — färdighetsexekveringshistorik
- `memory_*` tabeller — minnessystem
- `compression_*` tabeller — komprimeringssystem
- `webhook_*` tabeller — webhook leveranslogg
- `acp_*` tabeller — Agent Client Protocol
- `oneproxy_*` tabeller — 1proxy marknadsplats
- `proxy_assignments` — proxy scope bindningar
- `detailed_call_artifacts` — samtalslogg artefakter metadata
- `quota_alert_history` — kvotvarningsrevision
- `command_code_auth_sessions` — Kommandokod OAuth sessioner

Den fullständiga listan över bord finns i `src/lib/db/migrations/`.

---

## Migrationer

OmniRoute använder** versionerade, idempotenta migrationer** i `src/lib/db/migrations/`. Varje migrering är en enda SQL fil. Två namngivningsformat samexisterar; versionen registrerad i `_omniroute_migrations` är det numeriska prefixet.

### Migration Namngivning

| Formatera                                          | Exempel                              | Används för                                                                                                                                                  |
| -------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NNN_description.sql` (exakt 3 siffror)            | `241_seen_models.sql`                | Den gamla serien `001`–`241`. Fryst när tidsstämpelformatet landade (`240` och `241` slogs ihop precis innan det): ingen ny fil får ett sekventiellt nummer. |
| `YYYYMMDDHHMMSS_description.sql` (14 siffror, UTC) | `20261113120000_add_usage_index.sql` | Varje migrering skapad från 2026-11-13 och framåt.                                                                                                           |

Varför ändringen: med sekventiella nummer valde parallell PRs samma nästa nummer och alla utom en var tvungna att numrera om innan de slogs samman. En UTC tidsstämpel ger varje PR sin egen version.

Regler för tidsstämpelformatet (tillämpas av `npm run check:migration-numbering`, delas med generatorn i `scripts/check/lib/migrationNaming.mjs`):

- Tidsstämpeln är ett riktigt UTC datum och -tid, inte tidigare än `20261113000000` och inte mer än 10 minuter i framtiden.
- Beskrivningen är gemen `snake_case` som börjar med en bokstav (`a-z`, `0-9`, enkel `_` mellan ord), högst 80 tecken.
- Två filer med samma tidsstämpel är en dubblett.
- No-gap-regeln gäller bara för den gamla serien: varje tal från `001` till `241` måste finnas, förutom de kända luckorna `026`, `055` och `121`. Att ta bort `241` (eller någon gammal fil) misslyckas med porten. `001` och `241` kan aldrig läggas till i `KNOWN_GAPS` -godkännandelistan. Tidsstämplade filer skapar aldrig en lucka.
- Varje post i `src/lib/db/migrations/` måste vara en vanlig fil med ett giltigt `.sql` namn med små bokstäver. En katalog, en symbollänk, en `.SQL` eller `.sql.bak` -fil, en dold fil eller ett namn med ett mellanslag misslyckas med grinden, eftersom löparen skulle hoppa över den tyst eller krascha vid start.

**Tillämpa beställning.** Löparen sorterar efter det numeriska värdet för prefixet, inte efter text: de gamla `001`–`241` filerna först, sedan de tidsstämplade filerna i tidsstämpelordning, sedan eventuella namnavgränsade kataloger registrerade med `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versioner som `ee-001`). En pågående migrering är vilken fil som helst vars version inte är i `_omniroute_migrations`, så en migrering från en äldre gren som slås samman efter en nyare gäller fortfarande på befintliga databaser.

**Tidsstämpeln är skapande ordning, inte sammanslagningsordning.** Om din migrering beror på en tabell eller kolumn skapad av en migrering med en** nyare** tidsstämpel (till exempel en från en annan PR som slogs samman först), skulle en ny databas köra din först och misslyckas. Medan din PR fortfarande är öppen, generera om filnamnet med `npm run db:new-migration` så att den får en nyare tidsstämpel, eller gör den oberoende. `npm run test:migrations:fresh` tillämpar varje migrering till en tom databas och fångar upp detta.

### En sammanslagen migrering tas aldrig bort eller byter namn

När en migreringsfil väl finns på en releasegren eller `main`, har den redan körts på homolog- och utvecklardatabaser, på VPS installationer och i Enterprise-sync. Från och med då:

- **Ta aldrig bort det.** Nyinstallationer skulle förlora sitt schema medan uppgraderade databaser behåller det.
- **Byt aldrig namn på den.** Versionen i `_omniroute_migrations` skulle inte längre matcha en fil, så varje databas som redan använde den skulle köra den igen. Icke-idempotent SQL duplicerar sedan data eller stoppar uppstarten.
- **Behöver du ett annat schema?** Skapa en ny migrering med `npm run db:new-migration`.

Att byta namn är säkert endast för en fil som inte är sammanfogad ännu, vilket är fallet som portens tips hänvisar till. En release-tagg ändrar ingenting här: varje push till en `release/v*` -gren publicerar Docker `:next` avbildningen och körs på homolog, VPS installationer och Enterprise sync, så en sammanslagen migrering har körts på riktiga databaser innan någon `vX.Y.Z` tagg existerar. Gaten misslyckas varje borttagning av en basfil, taggad eller inte.

- **Återställer en sammanslagen migrering.** En `git revert` som tar bort filen misslyckas med porten. Behåll filen och ångra dess schema i en ny migrering: `npm run db:new-migration -- <description>`, med `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` och så vidare. Uppgraderade och färska databaser slutar sedan med samma schema.
- **Den accepterade byta namn: en kompatibilitetspost och identiskt innehåll.** Om en sammanslagen fil måste flyttas (till exempel två sammanslagna filer delar en tidsstämpel och löparen slutar med en versionskollision), byt namn på den senare utan att röra dess SQL och lägg till `{ fromVersion, fromName, toVersion, toName }` till `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Databaser som tillämpade den gamla versionen får sin `_omniroute_migrations` rad flyttad istället för att köra filen igen. Porten varnar för ett sådant byte av namn och kör alltid kommuteringskontrollen på den, oavsett den nya tidsstämpeln: nya installationer tillämpar filen på sin nya position, uppgraderade databaser gör det inte, så välj en ny tidsstämpel nära den gamla. Gaten misslyckas med att byta namn om innehållet ändras (en schemaändring går fortfarande i en ny migrering), eller om postens målfil inte finns på disken.
- **Byt aldrig namn inom samma tidsstämpel.** Ett bytenamn som behåller tidsstämpeln och endast ändrar beskrivningen misslyckas med porten, med eller utan en post. Med en post vars `toVersion` är lika med dess `fromVersion`, tar löparen bort den gamla `_omniroute_migrations` raden och tillämpar filen igen på varje databas som redan körde den. Utan en post spårar löparen endast versionen: den hoppar över filen på dessa databaser (nytt innehåll körs aldrig där) och loggar ett omnumreringsfel vid varje start. Använd en annan tidsstämpel plus en kompatibilitetspost, eller behåll namnet.
- **Gaten kontrollerar att den omdöpta filen inte körs igen.** För varje täckt byte namn skickar grinden det nya filnamnet till kommuteringskontrollen med `--must-not-apply`. Kontrollen startar upp den uppgraderade databasen med den riktiga löparen, och om löparen applicerar den filen igen (till exempel för att posten har fel version eller namn, eller för att grindens textparser läste `constants.ts` annorlunda än TypeScript), misslyckas grinden med `migration renomeada rodaria de novo` och ber dig kontrollera postens gamla och nya versioner och namn.

### Vad grinden kontrollerar mot basen

Vid pull-begäran och sammanslagningskökörningar jämför `npm run check:migration-numbering` `src/lib/db/migrations/` på disk med samma katalog i basgrenen. Basen är, i denna ordning: `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` variabeln, eller, när `GITHUB_EVENT_NAME` är `pull_request`, `pull_request_target` eller `merge_group`, den första föräldern för sammanslagningscommiten, `merge_group.base_sha` för händelsens nyttolast, eller `git merge-base HEAD origin/$GITHUB_BASE_REF`. I en pull-begäran eller en sammanslagningskökörning utan någon lösbar bas misslyckas grinden. Utanför CI utan `--base` skriver den ut `comparação com a base: pulada (sem --base)` och hoppar över dessa regler.

`--base-latest-tag` jämförs med den senaste release-taggen (`vX.Y.Z` i semver-ordning; taggar med tillägg som nightlies räknas inte) som finns i historien om `HEAD`, med samma regler som `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) kör porten på det här sättet, eftersom push och schemalagda körningar inte har någon pull-begäranbas och en sammanslagning kan landa utan en ny CI körning. Utan någon release-tagg i historien misslyckas porten; kör `git fetch --tags` (i CI `actions/checkout` med `fetch-depth: 0` taggarna).

| Ändra på pull-begäran                                                                                               | Resultat                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| En fil som finns på basen döps om, med en `RENAMED_MIGRATION_COMPATIBILITY` post                                    | **Varning** om innehållet är identiskt och kommuteringskontrollen körs oavsett den nya tidsstämpeln; den misslyckas om den nya positionen ändrar det slutliga schemat (ångra namnbytet, eller välj en annan ny tidsstämpel där den pendlar) eller om löparen skulle tillämpa den omdöpta filen igen på en uppgraderad databas.** Misslyckas** om innehållet ändrats. |
| En fil som finns på basen döps om med sin tidsstämpel (endast beskrivningen ändras)                                 | **Misslyckas** , med eller utan en post: löparen skulle tillämpa den igen (med posten) eller hoppa över den efter version (utan en). Använd en annan tidsstämpel plus en kompatibilitetspost, eller behåll namnet.                                                                                                                                                   |
| En fil som finns på basen raderas eller byter namn utan en post                                                     | **Misslyckas** , oavsett om filen är i en release-tagg eller inte. För att ångra det, återställ filen med `git checkout <base> -- src/lib/db/migrations/<file>`; för att återställa dess schema, lägg till en ny migrering med `DROP ... IF EXISTS`.                                                                                                                 |
| En fil som finns på basen har ett annat innehåll                                                                    | **Varning** (en `::warning` -anteckning i GitHub Actions), och kommuteringskontrollen körs. Det misslyckas om redigeringen ändrar det slutliga schemat, eftersom uppgraderade databaser inte tillämpar den redigerade filen igen: lägg ändringen i en ny migrering. En ofarlig redigering (en kommentar, `IF NOT EXISTS`) varnar bara.                               |
| En tidsstämplad fil läggs till med en tidsstämpel som inte är nyare än basens senaste                               | Kör kommuteringskontrollen, som beskrivs nedan.                                                                                                                                                                                                                                                                                                                      |
| En `NNN_` fil i gammalt format läggs till med ett nummer under basens senaste fil i gammalt format                  | **Misslyckas** , även om `KNOWN_GAPS` redigeras i samma pull-begäran: den gamla serien är frusen, skapa migreringen med `npm run db:new-migration`. Filer i gammalt format ovanför basens senaste (en `release/v*` till `main` pull begäran) accepteras.                                                                                                             |
| En fil som inte fungerar, redigerad eller bytt namn innehåller `INSERT`, `UPDATE`, `DELETE` eller `REPLACE` -satser | **Varning** : kommuteringskontrollen jämför inte data, så kontrollera om ordningen i vilken uppgraderade och färska databaser tillämpar den ändrar resultatet.                                                                                                                                                                                                       |

En körning av kommuteringskontrollen täcker de out-of-order, de redigerade och de omdöpta filerna tillsammans.

Kommuteringskontrollen (`scripts/check/migration-commutation.ts`) bygger två temporära databaser med den verkliga installationssökvägen: an** uppgraderas** en (starta med basmigreringarna, starta sedan igen på samma fil med pull-begärans migrering) och en** färsk** en (en start med pull-begärans migrering). Den jämför de resulterande schemana: tabeller och kolumner (ignorerar kolumnordning), UNIQUE / PRIMARY KEY och FOREIGN KEY -begränsningar, den normaliserade `CREATE TABLE` texten för varje tabell (som täcker CHECK begränsningar, sammanställningar, genererade kolumner och tabellalternativ), index, utlösare och vyer. Raddata jämförs inte. Om de matchar, skriver porten ut att filen är ur funktion men pendlar och passerar. Om de skiljer sig, misslyckas porten med skillnaden och en ledtråd för fallet: för en fil som inte fungerar, återskapa dess namn med `npm run db:new-migration`, vilket är säkert eftersom filen inte är sammanfogad ännu; för en redigerad basfil, återställ basinnehållet och lägg ändringen i en ny migrering; för en omdöpt fil, ångra bytet namn eller välj en annan ny tidsstämpel där den pendlar, aldrig samma tidsstämpel med ett annat namn. Om själva kontrollen inte kan köras, misslyckas grinden i CI och varnar endast lokalt. För en redigerad basfil byggs den uppgraderade databasen med basens innehåll i den filen, och den andra uppstarten hoppar över den eftersom dess version redan är inspelad. För en omdöpt fil byggs den uppgraderade databasen med filen under sitt gamla namn, och den andra uppstarten flyttar sin `_omniroute_migrations` rad genom kompatibilitetsposten istället för att köra den igen; grinden skickar det nya namnet med `--must-not-apply`, så kontrollen misslyckas om den andra uppstarten tillämpar den. Om en migrering av pull-begäran inte kan tillämpas på den uppgraderade sökvägen, det vill säga efter varje basmigrering (oavsett om den också misslyckas vid en ny installation eller inte), rapporterar porten `migration do PR não aplica` och ber dig fixa SQL mot basens nuvarande schema; om filen är beroende av en annan migrering av pull-begäran med en senare tidsstämpel, återskapa dess namn med `npm run db:new-migration`.

För att köra samma jämförelse lokalt, skicka basen explicit, till exempel `npm run check:migration-numbering -- --base origin/<base-branch>`, eller `npm run check:migration-numbering -- --base-latest-tag` för att jämföra med den senaste versionen.

### Konvertera en öppen PR `NNN` -migrering

En pull-begäran som öppnas innan switchen kan fortfarande innehålla en sekventiell fil som `242_add_widgets.sql`. Gamla tal över `241` avvisas, så konvertera det innan du slår samman:

1. **Byt namn på filen med generatorn, behåll beskrivningen.** Kör `npm run db:new-migration -- <same description>` för att få det nya namnet, flytta SQL till den och ta bort den gamla `NNN_` filen. Beskrivningen måste förbli identisk: kompatibilitetsposten nedan matchar den.
2. **Lägg till en kompatibilitetspost om en beständig databas körde det gamla numret.** Om någon databas som hålls (homolog, en VPS, en bidragsgivares egen installation) körde en build av PR med `NNN_` filen, lägg till `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` till `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Detta är** krävs för `237` till `241`** : dessa platser innehåller nu de kanoniska `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` och `241_seen_models.sql`, och utan posten hoppar en sådan databas över den kanoniska migreringen för alltid och kör den konverterade igen. Det fungerar också för en plats som förblir tom, till exempel `242`, när destinationen är en tidsstämpel. Om du är osäker, lägg till posten. Var du lägger till det i arrayen spelar ingen roll: när en posts målplats fortfarande innehåller en rad som en annan post flyttas bort (till exempel `237` som håller en PR rad medan en äldre `usage_history_calculated_cost` rad väntar på att flytta in i `237`), låter löparen den posten vänta tills luckan är ledig. Endast en verklig konflikt, såsom en lucka som hålls av en rad no entry flyttar, eller två poster som byter luckor, stoppar uppstarten med `Cannot reconcile ...`.
3. **Håll SQL idempotent** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), eftersom den konverterade migreringen kan möta en databas där dess schema redan finns.
4. **Flytta versionsnycklade specialfall.** Om PR lagt till ett skiftläge för sitt gamla nummer i `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) eller i `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), ändra nyckeln till den nya tidsstämpeln.

`tests/unit/db/codex-fence-migration-rename.test.ts` är ett fungerande exempel på ett test för en omdöpt migrering.

### Backportar till filialer före bytet

Välj eller backportera aldrig en `YYYYMMDDHHMMSS_` fil till en gren som föregår växlingen (till exempel en äldre `release/v*` -gren). Löparen där sorterar filnamn som text, så en tidsstämplad fil skulle köras mellan `201_` och `202_` på en ny databas, och den gamla porten där förstår inte 14-siffriga prefix. På en sådan gren, skriv ändringen som den grenens egen nästa `NNN_` fil, idempotent, så det är en no-op när den tidsstämplade versionen kommer senare.

### Hur migrationer går

Vid start, `migrationRunner.ts`:

1. Skapar `_omniroute_migrations` tabell om den inte finns
2. Frågor om redan tillämpade migreringar
3. Tillämpar alla nya migreringar i ordning, var och en i en transaktion
4. Registrerar varje tillämpad migrering med tidsstämpel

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

### Idempotens

Migrationer måste vara** idempotent** — att köra dem två gånger borde vara en no-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Använd satserna `IF NOT EXISTS`, `IF EXISTS` och `OR IGNORE` / `OR REPLACE` rikligt.

### Lägger till en ny migrering

1. **Skapa filen med generatorn** : `npm run db:new-migration -- <description>` (till exempel `npm run db:new-migration -- add combo priority`). Den skriver `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` med den aktuella UTC tiden och en kommentarshuvud, går framåt en sekund om den tidsstämpeln tas och skriver aldrig över en fil. Välj inte ett nummer för hand.
2. **Använd säker DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Fyll i data noggrant** : använd `UPDATE ... WHERE ...` för att hantera befintliga rader
4. **Kontrollera ordning och namn** : `npm run test:migrations:fresh` (alla migreringar på en tom databas) och `npm run check:migration-numbering`. Den husky pre-commit hook kör `check:migration-numbering` på egen hand när commit arrangerar en fil under `src/lib/db/migrations/`, så ett handplockat eller dåligt format namn (till exempel `242_x.sql`) misslyckas med commit lokalt med samma meddelande CI skriver ut. Kroken kontrollerar endast namn, dubbletter och den frusna `001`–`241` serien; jämförelsen med PR basen (borttagen, döpt om eller ur funktion) körs fortfarande i CI
5. **Testa på en kopia** : kör aldrig oprövade migreringar på produktion
6. **En tabell skapad från kod behöver också en migrering** : om en modul också skapar tabellen lätt (`CREATE TABLE IF NOT EXISTS`, hålls som en självläkningsväg), måste en migrering skapa den med samma DDL. Annars slutar en ren installation och en uppgraderad installation med olika scheman, beroende på om den kodsökvägen gick. `tests/unit/db/lazy-table-migration-guard.test.ts` skannar `src/` och `open-sse/` och misslyckas på en lat `CREATE` utan migrering (#20557). Exempel: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Exempel:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Bakåt-inkompatibla ändringar** (t.ex. att ta bort kolumner) är knepigt. OmniRoute stöder NOT nedgradering av — när en migrering väl har tillämpats är schemaändringen permanent. Planera därefter.

---

## Kryptering i vila

Känsliga fält (API nycklar, OAuth tokens, anslutningssträngar) krypteras i vila med**AES-256-GCM** .

### Hur det fungerar

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Där den används

- `provider_connections.api_key` — krypterad på applikationsnivå
- `provider_connections.access_token`, `refresh_token`, `id_token` — krypterad på applikationsnivå
- `key_value` -poster med `namespace = "secrets"` — krypterade på applikationsnivå
- `proxy_registry.password` — krypterad på applikationsnivå
- `webhooks.secret` — krypterad på applikationsnivå (nyckeln som webhook-signaturen är gjord med)

Proxylösenord och webhook-hemligheter krypteras när de sparas med `STORAGE_ENCRYPTION_KEY` set. Rader som sparats innan nyckeln sattes skrivs inte om vid start: de förblir klartext tills de redigeras och sparas igen, och de fortsätter att fungera under tiden. För att kryptera en gammal rad, öppna proxyn eller webhook i instrumentpanelen och spara den igen.

### Krypteringsnyckel

Krypteringsnyckeln härleds från en** lösenordsfras** (inställt via `STORAGE_ENCRYPTION_KEY` env var) och en** salt** (lagrat i DB). Båda krävs för att dekryptera data.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritisk** : Att förlora krypteringsnyckeln innebär att du förlorar åtkomst till all krypterad data.** Säkerhetskopiera nyckeln separat från databasen** .

### Vad är NOT Encrypted

Av prestandaskäl lagras följande i klartext:

- Providers visningsnamn
- Modelldefinitioner (redan offentliga)
- Rutningsregler
- Användningsposter (ingen PII)

---

## Förbehåll för kryptering (v3.8.16+)

OmniRoute använder **`migrateLegacyEncryptedString()`** för att hantera två krypteringsmetoder transparent:

- **Äldre** (före v3.5.0): XOR-baserad ”kryptering” (inte riktig kryptografi)
- **Nuvarande**: AES-256-GCM med korrekt IV och autentiseringstagg

Migreringshjälparen identifierar det äldre formatet och krypterar om det med den nya metoden vid den första läsningen. Det innebär att du kan uppgradera en gammal databas utan att förlora autentiseringsuppgifter.

---

## Läscache

För data som läses ofta (modeller, leverantörer, inställningar) tillhandahåller `readCache.ts` en **minnesbaserad cache**:

```ts
// Cachad vid start, ogiltigförklaras vid skrivning
const providers = await getCachedProviders(); // Snabb, minnesbaserad
const fresh = await listProviders(); // Långsam, läser från databasen
```

| Cachad entitet         | Cachenyckel    | TTL                  |
| ---------------------- | -------------- | -------------------- |
| `models`               | `models:v1`    | Till nästa skrivning |
| `provider_connections` | `providers:v1` | Till nästa skrivning |
| `settings`             | `settings:v1`  | Till nästa skrivning |
| `combos`               | `combos:v1`    | Till nästa skrivning |

Cachen ogiltigförklaras vid varje skrivning till motsvarande tabell.

---

## Säkerhetskopiering och återställning

### Manuell säkerhetskopiering

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Säkerhetskopieringsfilen innehåller:

- Alla DB tabeller (serialiserade till JSON)
- Samtalsloggsartefakter (base64-encoded, valfritt)
- Inställningar + secrets (krypterad)
- Plugin-konfiguration

### Återställa

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Varning** : Återställ skriver över hela DB. Stoppa klienter och andra processer som använder den här datakatalogen, inklusive standby-instanser, innan du startar en återställning eller import av SQLite-säkerhetskopia. Håll dessa processer stoppade tills operationen är klar.

Online-återställningen (`POST /api/db-backups`) och SQLite-importen (`POST /api/db-backups/import`) returnerar HTTP 409 om de upptäcker en annan anslutning med hjälp av den inbyggda SQLite databasen i WAL läge (write-ahead-logg). Detta är en kontroll som görs bäst, inte ett exklusivt lås över filersättningen. Det kan missa en process som har öppnat filen men inte kört sin första SQL-sats, eller en process som öppnar filen efter den sista kontrollen. Det är inte tillgängligt för icke-WAL-filer eller `sql.js` drivrutinen. En lyckad återställning eller import är inte ett bevis på att andra processer har stoppats.

### Automatiserade säkerhetskopior

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Schemat exekveras på serversidan av ett bakgrundsjobb som tickar var 30:e sekund (standard) och utvärderar cron-uttrycket mot lokal servertid.

| Variabel                                    | Standard | Beskrivning                                                                                                                         |
| ------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`  | Tick-intervall i ms (min `5000`). Måste vara kortare än 60 s för att på ett tillförlitligt sätt landa i den matchande cron-minuten. |

### SQLite Hot Backup

För säkerhetskopiering utan driftstopp av en live DB:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Detta använder SQLite online backup API — säker att köra medan OmniRoute körs.

---

## Performance Tuning

### WAL-läge

WAL är aktiverat som standard. För högskrivande arbetsbelastningar, överväg:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ställer inte in `journal_size_limit`. En kontrollpunkt flyttar WAL ramar till huvudfilen, men WAL filen behåller sin största allokerade storlek. `OMNIROUTE_WAL_GUARD_MAX_MB` vakten varnar och kör bara `wal_checkpoint(RESTART)`, som den hoppar över medan en hälsokontroll, `VACUUM` eller read-arbetare har filen öppen; det är inte ett lock i diskstorlek.

### Index

Nyckelindex för prestanda (som skapas automatiskt av migrering):

- `idx_models_provider` —-modellsökningar efter leverantör
- `idx_combo_targets_combo_id` — combo målexpansion
- `idx_usage_history_api_key_timestamp` — användningsanalys
- `idx_quota_snapshots_api_key_window` — kvotspårning
- `idx_call_logs_timestamp` — samtalsloggfrågor

För att lägga till ett nytt index, skapa en migrering:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Minnesmappad I/O

För mycket stora databaser (> 10GB) kan minnesmapping justeras via SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Packning

Långvariga OmniRoute instanser drar nytta av enstaka `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Kör varje månad under fönster med låg trafik. (WAL läget minskar behovet, men eliminerar det inte.)

Servern kör också `VACUUM` själv, på schemat för lagringssidan eller från dess knapp (`src/lib/db/vacuumScheduler.ts`). En fullständig `VACUUM` körs i en underordnad process, så begäranden och `/healthz` fortsätter att fungera, men SQLite håller skrivlåset tills det slutar:** skriver misslyckas under tiden** , inklusive användningshistorik, förfrågningsloggar och inställningar. På grund av det:

- Uppdaterade autentiseringsuppgifter, token-begränsningsanvändning, budgetutgifter och nedkylningen eller det senaste felet för ett konto sparas när `VACUUM` avslutas. Tills dess räknar inte en gräns den användningen, och ett konto som avvisade en begäran kan prövas igen av nästa.
- USD-gränserna per nyckel läser användningshistoriken. Dess skrivningar görs om i cirka 30 sekunder och avbryts sedan, så det mesta av användningen från en längre `VACUUM` räknas aldrig mot dem.
- Den senaste användningen av ett konto eller API nyckel, sessionens affinitetsstift och modellen en kombination som används i en session sparas inte, så round-robin kan välja samma konto igen.
- Efter en `401` väntar en begäran upp till 30 sekunder på `VACUUM` innan den försöker nästa konto.
- En begäran som innehåller ett exklusivt anslutningsleasingavtal misslyckas, eftersom hyresavtalet inte kan kontrolleras.
- OAuth uppdateringar hålls tillbaka under en `VACUUM`, eftersom vissa leverantörer accepterar varje uppdateringstoken bara en gång och den nya kunde inte sparas. Ett konto vars åtkomsttoken löper ut under tiden kan inte användas förrän `VACUUM` tar slut.
- En `VACUUM` stoppas efter 24 timmar. SQLite kasserar sedan den partiella ombyggnaden.
- På en databas på 128 MiB eller mer startar schemat aldrig en full `VACUUM`. Den loggar en varning och lämnar begäran vilande. Starta den från lagringssidan i ett tyst fönster, eller kör den offline med servern stoppad, vilket inte förlorar några skrivningar. Sidan ber om bekräftelse först.
- En databas som redan är `auto_vacuum = INCREMENTAL`, utan något annat läge sparat, behöver ingen fullständig `VACUUM`; schemat återtar en avgränsad grupp sidor i valfri storlek.
- Att spara ett annat `auto_vacuum` läge bygger inte om filen. Ändringen registreras och tillämpas av nästa hela `VACUUM`; tills dess visar sidan Lagring vilket läge filen fortfarande använder. Så här konverterar du en stor databas offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- En ny sidstorlek tillämpas på spara endast under 128 MiB.

Tillåt ledigt diskutrymme på ungefär dubbelt så stor databasstorlek, för SQLite temporära kopia och WAL.

---

## Hälsokontroll

`src/lib/db/healthCheck.ts` tillhandahåller** Hälsodiagnostik på DB-nivå** :

Båda verben kräver autentisering ( annars `401` ). endast `GET`-diagnoser; `POST` kör samma kontroll med `autoRepair` aktiverat.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Svaret är `DbHealthCheckResult` som produceras av `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Fält              | Menande                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` när `issues` är tom. `driver` påverkar aldrig det.                                                                                          |
| `issues[].type`   | En av `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                             |
| `repairedCount`   | Rader reparerade under denna körning; alltid `0` när `autoRepair` är falskt.                                                                       |
| `backupCreated`   | Om en säkerhetskopia togs före reparation.                                                                                                         |
| `checkedAt`       | ISO tidsstämpel som delas av körningen och av eventuell reparationsanteckning som den skriver.                                                     |
| `driver.name`     | SQLite-drivrutinen som betjänar den kontrollerade databasen.                                                                                       |
| `driver.degraded` | `true` när skrivningar inte backas upp varaktigt av databasfilen — `sql.js` WASM fallback (beständighet för hela filen) eller en databas i minnet. |

Samma nyttolast returneras av `omniroute_db_health_check` MCP verktyget.

Kontrollen körs också vid start och, som standard, var 6:e timme. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` ändrar intervallet; `0` stänger av den periodiska kontrollen. Förutom vid start på en databas under 128 MiB, körs den i en underordnad process och stoppas efter 30 minuter. `sql.js` reserv- och minnesdatabaserna har ingen underordnad process: där blockerar kontrollen servern och har ingen tidsgräns. En `sql.js`-databas av valfri storlek kontrolleras före den första begäran, om inte `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` är på. Loggen visar start, databasstorlek, varaktighet och eventuella problem. En backup-återställning nekas medan en check eller en `VACUUM` körs.

Kör `PRAGMA integrity_check` för att upptäcka korruption:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Om det returnerar något annat än `ok`,** sluta använda databasen omedelbart** och återställ från säkerhetskopia.

---

## Katastrofåterställning

### Scenario 1: WAL fil förlorad

`-wal` filen saknas men `-shm` och main DB är intakta:

```bash
# Recovers automatically on next open
omniroute
```

Om SQLite inte kan återställa automatiskt:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scenario 2: Huvudfilen DB är skadad

När OmniRoute inte kan läsa `storage.sqlite` byter den namn på filen till `storage.sqlite.probe-failed-<timestamp>`, slutar öppna databasen och namnger den filen i felet. Ingenting raderas och ingen tom databas tar dess plats.

Om du har en säkerhetskopia gjord med `omniroute backup create` eller `omniroute backup auto enable`, stoppa OmniRoute och återställ den:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Annars använder du en av de automatiska kopiorna som servern behåller i `db_backups/`. Felet namnger den senaste som öppnas och har data. Med OmniRoute stoppad:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Behåll `storage.sqlite.probe-failed-*` filen tills du har kontrollerat dina data. För att börja med en tom databas istället, flytta den filen till en annan mapp och starta OmniRoute.

`omniroute sync pull [outPath]` laddar bara ner ett fullständigt `.tar.gz`-arkiv från en server som körs (`GET /api/db-backups/exportAll`, operatörsuppgifter krävs); den återställer ingenting.

### Scenario 3: Krypteringsnyckel förlorad

**Ingen återhämtning möjlig** utan nyckel. De krypterade fälten är oläsliga. Lägg till alla leverantörer igen manuellt med nya inloggningsuppgifter.

> **Begränsning** : Säkerhetskopiera alltid krypteringsnyckeln separat, helst i en lösenordshanterare eller KMS.

### Scenario 4: Disken full

SQLite kommer att returnera `SQLITE_FULL` fel. Frigör diskutrymme, då:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Gemensamma operationer

### Inspektera en tabell

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Räkna rader i alla tabeller

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Återställ (torka) all data

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

För en** selektiv** återställ (behåll leverantörer, radera användning):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Exportera enstaka tabell

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Felsökning

### "Databasen är låst"

En annan process håller ett skrivlås. Gör något av följande:

- Vänta tills den andra processen är klar (kontrollera med `lsof | grep storage.sqlite`)
- Avsluta den andra processen
- Starta om OmniRoute om problemet kvarstår

### "Begränsning för främmande nyckel misslyckades"

En domänmodul bryter mot referensintegriteten. Kontrollera:

- Föräldralösa rader i beroende tabeller
- Kaskaderande borttagningar som inte har spridits
- En nyligen genomförd migrering som ändrade en främmande nyckel

Kör `PRAGMA foreign_key_check;` för att hitta överträdelser.

### "Slut på minne"

SQLite:s minnesmappade I/O överskrider operativsystemets gräns. Minska värdet via ett SQLite-pragma:

```sql
PRAGMA mmap_size = 134217728;  -- 128 MB i stället för 256 MB
```

Eller inaktivera det:

```sql
PRAGMA mmap_size = 0;
```

### "Migreringen misslyckades halvvägs"

Migreringen kördes i en transaktion och bör därför ha återställts. Om inte:

1. **Stoppa OmniRoute** (förhindra ytterligare försök)
2. **Kontrollera databasens tillstånd** med `sqlite3`
3. **Korrigera manuellt** den ofullständiga migreringen
4. **Kör OmniRoute igen** (migreringen försöks på nytt)

För att förhindra detta bör du alltid testa migreringar på en kopia först.

---

## Se även

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — användningstabeller
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — hälsoövervakning
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — släppflöde
- Källa: `src/lib/db/`
