# Database Schema & Operations Guide (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute ይጠቀማል**SQLite ከ WAL ጋዜጠኝነት ጋር** እንደ ዋናው መደብር, ከ ጋር**AES-256-GCM** ሚስጥራዊነት ላላቸው መስኮች በእረፍት ጊዜ ምስጠራ። ይህ መመሪያ የመርሃግብር፣ የስደት ጉዞዎች፣ backup/recovery እና የስራ ማስኬጃ መጽሃፎችን ይሸፍናል።

**ምንጮች፡-**

- `src/lib/db/core.ts` — ነጠላቶን + SCHEMA_SQL (መሰረታዊ ጠረጴዛዎች)
- `src/lib/db/migrationRunner.ts` — የተሻሻሉ ፍልሰቶች
- `src/lib/db/migrations/` — የተሻሻሉ SQL ፋይሎች
- `src/lib/db/encryption.ts` — ምስጠራ አጋዦች
- `src/lib/db/backup.ts` — ምትኬ export/import
- `src/lib/db/healthCheck.ts` — የጤና ምርመራዎች

---

## SQLite ለምን?

OmniRoute በPostgreSQL/MySQL ፈንታ SQLiteን የመረጠው በበርካታ ምክንያቶች ነው፦

| መለኪያ               | SQLite                       | PostgreSQL                         |
| ------------------ | ---------------------------- | ---------------------------------- |
| **ማሰማራት**          | የተካተተ — የተለየ server አያስፈልግም  | የserver ቅንብር ያስፈልገዋል               |
| **ምስጠራ**           | በመተግበሪያ ደረጃ (AES-256-GCM)    | አብሮገነብ TDE                         |
| **አፈጻጸም**          | ለአነስተኛ/መካከለኛ የሥራ ጫናዎች ፈጣን    | ለእጅግ ብዙ በአንድ ጊዜ ለሚከናወኑ ጽሑፎች የተሻለ   |
| **ተመሳሳይ ጊዜ አጠቃቀም** | WAL mode በአንድ ጊዜ ማንበብን ይፈቅዳል | ሙሉ MVCC                            |
| **Backup**         | የአንድ ፋይል ቅጂ                  | `pg_dump` ወይም የfilesystem snapshot |
| **የአጠቃቀም ሁኔታ**     | ለእያንዳንዱ ተጠቃሚ የሚጫን፣ የተካተተ     | ባለብዙ ተከራይ SaaS                     |

ለ**አንድ ተጠቃሚ፣ አንድ instance** deployments (የOmniRoute ዋና የአጠቃቀም ሁኔታ)፣ SQLite ቀላልና ፈጣን ነው።

### WAL Journaling

`core.ts` databaseን በ**WAL (Write-Ahead Logging) mode** ይከፍታል፦

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL በጽሑፍ ሥራዎች ወቅት **በአንድ ጊዜ ማንበብን** ይፈቅዳል — ጥያቄዎች እየተመዘገቡ ሳለ query ለሚያደርገው dashboard ይህ አስፈላጊ ነው።

ነባሪው የcache መጠን **65,536 KiB (64 MiB)** ነው። SQLite አሉታዊ
`cache_size`ን በKiB እንደ ግምታዊ ከፍተኛ ገደብ ይተረጉማል እና ገጾችን እንደ አስፈላጊነቱ ይመድባል።
**Settings > System & Storage > Cache Size** ከ**1 እስከ
1,000,000 KiB** ያሉ ኢንቲጀር እሴቶችን ይቀበላል፤ ቅንብሩን ማስቀመጥ በቀጥታ በሚሠራው database connection ላይ ይተገብረዋል፣
እና OmniRoute ሲጀመር የተቀመጠውን እሴት መልሶ ይጭናል።

---

## የDatabase አካባቢ

የSQLite ፋይሉ የሚቀመጠው በ፦

| OS      | ዱካ                                                 |
| ------- | -------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                      |
| macOS   | `~/.omniroute/storage.sqlite`                      |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`          |
| Docker  | `/app/data/storage.sqlite` (በ`DATA_DIR` ሊዋቀር ይችላል) |

ተጓዳኝ ፋይሎች፦

- `storage.sqlite-wal` — write-ahead log
- `storage.sqlite-shm` — የጋራ memory ፋይል
- `call_logs/` — የጥያቄ payload artifacts (ከነቃ)

**አካባቢውን መቀየር፦**

```bash
DATA_DIR=/custom/path omniroute
```

---

## የጎራ ሞዱል አርክቴክቸር

የ OmniRoute የውሂብ ጎታ ኮድ በ `src/lib/db/` ውስጥ በከፍተኛ ደረጃ TypeScript ሞጁሎች ውስጥ ይኖራል። እያንዳንዱ ጎራ ሞጁል፡-

- አንድ ወይም ከዚያ በላይ የተወሰኑ ጠረጴዛዎች ባለቤት ነው።
- የተተየቡ CRUD ተግባራትን ወደ ውጭ ይላካል
- የሌላ ሞጁል ጠረጴዛዎችን በጭራሽ አይንኩ
- ወደ DB ለመድረስ `getDbInstance()` ከ `core.ts` ይጠቀማል

### ከፍተኛ ደረጃ DB ሞጁሎች

ከዚህ በታች የኮር ሞጁሎች ናሙና ነው; ለሙሉ ዝርዝር የ `src/lib/db/` ማውጫውን ይመልከቱ፡-

| ሞጁል                     | ጠረጴዛዎች                                                         | ኃላፊነት                                               |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API ቁልፍ አቅራቢ ምዝገባ እና ምስክርነቶች                  |
| `models.ts`             | `key_value` (የአምሳያ ውሂብ)                                        | የሞዴል ትርጓሜዎች, ችሎታዎች, ዋጋ                              |
| `combos.ts`             | `combos`                                                       | ጥምር ማዘዋወር ውቅሮች እና ማዘዝ                               |
| `apiKeys.ts`            | `api_keys`                                                     | API ቁልፍ የሕይወት ዑደት፣ ወሰኖች፣ የኮታ ክትትል                   |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | የስርዓት ውቅር እና የተጋራ KV ማከማቻ                           |
| `backup.ts`             | —                                                              | ምትኬ export/import ክወናዎች                             |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | የተኪ ውቅሮች እና የማዘዋወር ህጎች                              |
| `prompts.ts`            | `prompt_templates`                                             | እንደገና ጥቅም ላይ ሊውሉ የሚችሉ መጠየቂያ አብነቶች፣ ስሪት ማውጣት         |
| `webhooks.ts`           | `webhooks`                                                     | በክስተት-ተኮር የድር መንጠቆ የደንበኝነት ምዝገባዎች እና ምዝግብ ማስታወሻዎች   |
| `detailedLogs.ts`       | `request_detail_logs`                                          | በጥያቄ የኦዲት ምዝገባ (አማራጭ፣ ከፍተኛ መጠን)                     |
| `domainState.ts`        | `domain_*`                                                     | የጎራ በጀት፣ የወረዳ የሚላተም፣ መቆለፊያዎች፣ የመመለሻ ሰንሰለቶች፣ የወጪ ታሪክ |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | ለ MCP/A2A የተፈቀደላቸው API ቁልፎች                         |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | ታሪካዊ የኮታ አጠቃቀም                                      |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | ነባሪዎችን ለማጣመር የካርታ ሞዴሎች                              |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-የተወሰነ ቋሚ ሁኔታ                                    |
| `encryption.ts`         | —                                                              | ለ encrypting/decrypting መስኮች ረዳቶች                   |
| `readCache.ts`          | —                                                              | የማህደረ ትውስታ መሸጎጫ ለንባብ ከባድ ኦፕስ                        |
| `secrets.ts`            | `key_value` (የተመሰጠሩ ምዝግቦች)                                     | የተመሰጠረ ሚስጥራዊ ማከማቻ                                   |
| `stateReset.ts`         | —                                                              | Wipe/reset DB ግዛት ለሙከራ                              |
| `contextHandoffs.ts`    | `context_handoffs`                                             | ለተወካይ እጅ ማጥፋት የክፍለ-ጊዜ አውድ                           |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | የአጠቃቀም ክትትል                                         |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | የመጭመቂያ ውቅረት                                         |

### የሞዱል ድንበሮች

ዋናው የሕንፃ ደንብ;** ሞጁሎች አንዳቸው የሌላውን ጠረጴዛ በቀጥታ አይደርሱም።** . ከሌላ ሞጁል ውሂብ ጋር ለመስራት ተግባሩን ከዚያ ሞጁል ያስመጡ።

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

ይህ ህግ በኮድ ግምገማ ተፈጻሚ ነው — ምንም የማይለወጥ ማረጋገጫ የለም፣ ነገር ግን ጥሰቶች ተጠቁመዋል።

---

## የመሠረት ንድፍ

`core.ts` በ `SCHEMA_SQL` ውስጥ ያሉትን የመሠረት ሠንጠረዦች ይገልፃል እና ዳታቤዙን ሲከፍት ይፈጥራል, ፍልሰቶቹ ከመሮጥ በፊት. ፍልሰት `001_initial_schema.sql` ስለዚህ አስቀድሞ እንደተተገበረ ነው።

### ዋና ጠረጴዛዎች

| ጠረጴዛ                       | ዓላማ                        | ቁልፍ አምዶች                                                                |
| -------------------------- | -------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | የአቅራቢ ምስክርነቶች (የተመሰጠሩ)     | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | የአቅራቢ መስቀለኛ መንገድ ማዘዋወር መረጃ | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | አጠቃላይ KV መደብር              | `namespace`, `key`, `value`                                             |
| `combos`                   | ጥምር ትርጓሜዎችን ማዘዋወር          | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | ለመግቢያው API ቁልፎች            | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | የውሂብ ጎታ ዲበ ውሂብ             | `key`, `value`                                                          |
| `usage_history`            | የአጠቃቀም መዝገቦችን ይጠይቁ         | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | ክፍያዎችን እና ምላሾችን ይጠይቁ       | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | የተኪ ጥያቄ ምዝግብ ማስታወሻዎች       | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | ሞዴል-ለአቅራቢ ሰንሰለቶች           | `model`, `chain`                                                        |
| `domain_budgets`           | የየጎራ ወጪ በጀት                | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | የበጀት ዳግም ማስጀመሪያ ታሪክ        | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | በየጎራ ወጪ መከታተል              | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | የጎራ ተመን-ገደብ ሁኔታ            | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | የወረዳ ተላላፊ ሁኔታ በየጎራ         | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM ምላሽ መሸጎጫ               | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | ታሪካዊ የኮታ ቅጽበታዊ ገጽ እይታዎች    | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API ቁልፍ አብነቶች              | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### ተጨማሪ ሰንጠረዦች (በኋላ ፍልሰት የተጨመረ)

ተከታይ ፍልሰቶች እንደ ሰንጠረዦችን ይጨምራሉ፡-

- `cli_tool_state` (ፍልሰት 011) — CLI መሣሪያ ሁኔታ
- `mcp_*` ጠረጴዛዎች — MCP አገልጋይ ኦዲት
- `a2a_*` ሰንጠረዦች — A2A ተግባር ሁኔታ
- `usage_*` ጠረጴዛዎች — አጠቃቀም መከታተያ
- `plugin_*` ሰንጠረዦች — ተሰኪ ስርዓት
- `skill_executions` — የክህሎት አፈፃፀም ታሪክ
- `memory_*` ጠረጴዛዎች — ትውስታ ሥርዓት
- `compression_*` ጠረጴዛዎች — መጭመቂያ ሥርዓት
- `webhook_*` ጠረጴዛዎች — webhook መላኪያ መዝገብ
- `acp_*` ጠረጴዛዎች — ወኪል ደንበኛ ፕሮቶኮል
- `oneproxy_*` ጠረጴዛዎች — 1proxy የገበያ ቦታ
- `proxy_assignments` — የተኪ ወሰን ማሰሪያዎች
- `detailed_call_artifacts` — የጥሪ መዝገብ አርቲፊክስ ሜታዳታ
- `quota_alert_history` — ኮታ ማንቂያ ኦዲት
- `command_code_auth_sessions` — የትእዛዝ ኮድ OAuth ክፍለ ጊዜዎች

የጠረጴዛዎች ሙሉ ዝርዝር በ `src/lib/db/migrations/` ውስጥ ነው.

---

## ፍልሰት

OmniRoute ይጠቀማል** የተሻሻለ፣ ኃይለኛ ፍልሰት** በ `src/lib/db/migrations/`. እያንዳንዱ ፍልሰት ነጠላ SQL ፋይል ነው። ሁለት የስም ቅርጸቶች አብረው ይኖራሉ; በ `_omniroute_migrations` ውስጥ የተመዘገበው እትም የቁጥር ቅድመ ቅጥያ ነው።

### የስደት ስያሜ

| ቅርጸት                                            | ለምሳሌ                                 | ጥቅም ላይ የዋለው ለ                                                                                                 |
| ----------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (በትክክል 3 አሃዞች)            | `241_seen_models.sql`                | የድሮው ተከታታይ `001`-`241`. የጊዜ ማህተም ቅርጸቱ ሲያርፍ የቀዘቀዘ (`240` እና `241` ከሱ በፊት ተዋህደዋል)፡ ምንም አዲስ ፋይል ተከታታይ ቁጥር አያገኝም። |
| `YYYYMMDDHHMMSS_description.sql` (14 አሃዞች፣ UTC) | `20261113120000_add_usage_index.sql` | ከ2026-11-13 የተፈጠረ እያንዳንዱ ፍልሰት።                                                                                |

ለምን ተለወጠ፡ በተከታታይ ቁጥሮች፣ ትይዩ PRs ተመሳሳይ ቀጣዩን ቁጥር መርጧል እና ከአንዱ በስተቀር ሁሉም ከመቀላቀል በፊት እንደገና መቁጠር ነበረበት። የ UTC የጊዜ ማህተም ለእያንዳንዱ PR የራሱን ስሪት ይሰጣል።

የጊዜ ማህተም ቅርጸት ደንቦች (በ `npm run check:migration-numbering` ተፈጻሚ፣ በ `scripts/check/lib/migrationNaming.mjs` ውስጥ ከጄነሬተር ጋር የተጋራ)

- የጊዜ ማህተሙ ትክክለኛ UTC ቀን እና ሰዓት ነው፣ ከ `20261113000000` ያልበለጠ እና ወደፊት ከ10 ደቂቃ ያልበለጠ።
- መግለጫው በደብዳቤ (`a-z`, `0-9`, በቃላት መካከል ነጠላ `_` ) የሚጀምር ትንሽ `snake_case` ነው, ቢበዛ 80 ቁምፊዎች.
- ተመሳሳይ የጊዜ ማህተም ያላቸው ሁለት ፋይሎች የተባዙ ናቸው።
- ክፍተት የሌለበት ህግ የሚተገበረው በአሮጌው ተከታታይ ላይ ብቻ ነው፡ እያንዳንዱ ቁጥር ከ `001` እስከ `241` መኖር አለበት፣ ከሚታወቁት ክፍተቶች `026`፣ `055` እና `121` በስተቀር። `241` (ወይም ማንኛውም የድሮ ፋይል) መሰረዝ በሩ አልተሳካም። `001` እና `241` በፍጹም ወደ `KNOWN_GAPS` የፈቃድ ዝርዝር ሊታከሉ አይችሉም። በጊዜ የታተሙ ፋይሎች በጭራሽ ክፍተት አይፈጥሩም።
- በ `src/lib/db/migrations/` ውስጥ ያለው እያንዳንዱ ግቤት ትክክለኛ የሆነ ትንሽ `.sql` ስም ያለው መደበኛ ፋይል መሆን አለበት። ማውጫ፣ ሲምሊንክ፣ `.SQL` ወይም `.sql.bak` ፋይል፣ የተደበቀ ፋይል ወይም ቦታ ያለው ስም በሩ ላይ ወድቋል፣ ምክንያቱም ሯጩ በፀጥታ ይዘለለው ወይም በሚነሳበት ጊዜ ይሰናከላል።

**ትእዛዝ ተግብር።** ሯጩ በጽሑፍ ሳይሆን በቅድመ-ቅጥያው የቁጥር እሴት ነው የሚለየው፡ የድሮ `001`–`241` ፋይሎች መጀመሪያ፣ ከዚያም በጊዜ ማህተም የታተሙትን ፋይሎች፣ ከዚያም በ `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (እንደ `ee-001` ያሉ ስሪቶች) የተመዘገቡ ማንኛውንም የስም ዝርዝር ማውጫዎች። በመጠባበቅ ላይ ያለ ፍልሰት ስሪቱ በ `_omniroute_migrations` ውስጥ የሌለ ማንኛውም ፋይል ነው፣ ስለዚህ ከአሮጌው ቅርንጫፍ የመጣ ፍልሰት ከአዲስ በኋላ የተዋሃደ አሁንም በነባር የውሂብ ጎታዎች ላይ ይተገበራል።

**የጊዜ ማህተሙ የፍጥረት ቅደም ተከተል እንጂ ቅደም ተከተል ውህደት አይደለም።** የእርስዎ ፍልሰት ከ ሀ ጋር በተፈጠረ ሠንጠረዥ ወይም አምድ ላይ የሚመረኮዝ ከሆነ** አዲስ** timestamp (ለምሳሌ፣ አንዱ ከሌላ PR መጀመሪያ የተዋሃደ)፣ ትኩስ ዳታቤዝ መጀመሪያ የእራስዎን ይሰራል እና አይሳካም። የእርስዎ PR ገና ክፍት ሆኖ ሳለ፣ የፋይሉን ስም በ `npm run db:new-migration` ያድሱ ስለዚህ አዲስ የጊዜ ማህተም እንዲያገኝ ወይም ራሱን የቻለ ያድርጉት። `npm run test:migrations:fresh` እያንዳንዱን ፍልሰት ወደ ባዶ ዳታቤዝ ይተገብራል እና ይህንን ይይዛል።

### የተዋሃደ ስደት በጭራሽ አይሰረዝም ወይም አልተሰየመም።

አንዴ የፍልሰት ፋይል በሚለቀቅበት ቅርንጫፍ ወይም `main` ላይ ካለ፣ ቀድሞውንም በሆሞሎግ እና በገንቢ ዳታቤዝ፣ በ VPS ጭነቶች እና በድርጅት ማመሳሰል ላይ ሰርቷል። ከዚያን ጊዜ ጀምሮ፡-

- **በጭራሽ አይሰርዙት።** የተሻሻሉ የውሂብ ጎታዎች ሲይዙት ትኩስ ጭነቶች ንድፉን ያጣሉ.
- **ዳግም አይሰይሙት።** በ `_omniroute_migrations` ውስጥ ያለው እትም ከአሁን በኋላ ከፋይል ጋር አይዛመድም፣ ስለዚህ ሁሉም አስቀድሞ የተገበረው ዳታቤዝ እንደገና ይሰራል። አቅም የሌለው SQL ከዚያ ዳታውን ያባዛል ወይም ማስነሳቱን ያቆማል።
- **የተለየ ንድፍ ይፈልጋሉ?** በ `npm run db:new-migration` አዲስ ፍልሰት ይፍጠሩ።

ዳግም መሰየም ደህንነቱ የተጠበቀው ገና ላልተዋሃደ ፋይል ብቻ ነው፣ ይህም የበሩን ፍንጭ የሚያመለክት ነው። የመልቀቂያ መለያ እዚህ ምንም አይለውጥም፡ እያንዳንዱ ወደ `release/v*` ቅርንጫፍ የሚገፋው የ Docker `:next` ምስል ያትማል እና በሆሞሎግ፣ VPS ጭነቶች እና በኢንተርፕራይዝ ማመሳሰል ላይ ይሰራል፣ ስለዚህ ምንም ዓይነት `vX.Y.Z` መለያ ከመኖሩ በፊት የተዋሃደ ፍልሰት በእውነተኛ ዳታቤዝ ላይ ይሰራል። በሩ የመሠረት ፋይልን ሁሉ ማስወገድ፣ መለያ የተደረገበትም ይሁን አልተሰጠም።

- **የተዋሃደ ፍልሰትን በመመለስ ላይ።** ፋይሉን የሚሰርዝ `git revert` በሩን ወድቋል። ፋይሉን አቆይ እና ንድፉን በአዲስ ፍልሰት ቀልብስ `npm run db:new-migration -- <description>`, `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` እና የመሳሰሉት። የተሻሻሉ እና ትኩስ የውሂብ ጎታዎች ከዚያም በተመሳሳይ ንድፍ ያበቃል.
- **ተቀባይነት ያለው ዳግም ስም፡ የተኳኋኝነት ግቤት እና ተመሳሳይ ይዘት።** የተዋሃደ ፋይል መንቀሳቀስ ካለበት (ለምሳሌ፣ ሁለት የተዋሃዱ ፋይሎች የጊዜ ማህተም ይጋራሉ እና ሯጩ በስሪት ግጭት ያቆማል) SQL ን ሳይነኩ የኋለኛውን ይሰይሙ እና `{ fromVersion, fromName, toVersion, toName }` ወደ `RENAMED_MIGRATION_COMPATIBILITY` በ `src/lib/db/migrationRunner/constants.ts` ይጨምሩ። የድሮውን ስሪት የተገበሩ የውሂብ ጎታዎች ፋይሉን እንደገና ከማሄድ ይልቅ `_omniroute_migrations` ረድፋቸውን ይንቀሳቀሳሉ። በሩ ስለ እንደዚህ ዓይነት ስም መቀየር ያስጠነቅቃል እና ሁልጊዜ የዝውውር ፍተሻውን በእሱ ላይ ያካሂዳል, አዲሱ የጊዜ ማህተም ምንም ይሁን ምን: ትኩስ ጭነቶች ፋይሉን በአዲሱ ቦታ ይተገብራሉ, የተሻሻሉ የውሂብ ጎታዎች አያደርጉም, ስለዚህ ከአሮጌው አጠገብ አዲስ የጊዜ ማህተም ይምረጡ. ይዘቱ ከተቀየረ (የመርሃግብሩ ለውጥ አሁንም በአዲስ ፍልሰት ውስጥ ከሄደ) ወይም የመግቢያው ዒላማ ፋይል በዲስክ ላይ ካልሆነ በሩ ዳግም መሰየሙን ይወድቃል።
- **በተመሳሳዩ የጊዜ ማህተም ውስጥ በጭራሽ አትሰይሙ።** የጊዜ ማህተሙን የሚይዝ እና መግለጫውን ብቻ የሚቀይር ዳግም መሰየም በመግቢያም ሆነ ያለ መግቢያ በሩ ላይ ወድቋል። ዝቃው `fromVersion` `toVersion` እኩል በሆነ ግቤት፣ ሯጩ የድሮውን `_omniroute_migrations` ረድፎችን ይሰርዛል እና ፋይሉን ቀድሞውኑ ባሰራው እያንዳንዱ ዳታቤዝ ላይ እንደገና ይተገበራል። ያለ መግቢያ፣ ሯጩ ስሪቱን ብቻ ይከታተላል፡ በእነዚያ የውሂብ ጎታዎች ላይ ያለውን ፋይል ይዘላል (አዲስ ይዘት በጭራሽ አይሄድም) እና በእያንዳንዱ ቡት ላይ የቁጥር ስህተትን ይመዘግባል። ሌላ የጊዜ ማህተም እና የተኳኋኝነት ግቤት ይጠቀሙ ወይም ስሙን ያስቀምጡ።
- **በሩ እንደገና የተሰየመው ፋይል እንደገና እንደማይሰራ ይፈትሻል።** ለእያንዳንዱ የተከደነ ዳግም ስም፣ በሩ አዲሱን የፋይል ስም ወደ መጓጓዣ ቼክ በ `--must-not-apply` ያስተላልፋል። ቼኩ የተሻሻለውን ዳታቤዝ ከእውነተኛው ሯጭ ጋር ያስጀምረዋል፣ እና ሯጩ ያንን ፋይል እንደገና ካመለከተ (ለምሳሌ ፣ መግቢያው የተሳሳተ ስሪት ወይም ስም ስላለው ፣ ወይም የበሩ ጽሑፍ ተንታኝ `constants.ts` ከ TypeScript በተለየ መልኩ ስላነበበ) ፣ በሩ በ `migration renomeada rodaria de novo` አልተሳካም እና የመግቢያውን የድሮ እና አዲስ ስሪቶች እና ስሞች እንዲመለከቱ ይጠይቅዎታል።

### በሩ ከመሠረቱ ምን እንደሚፈትሽ

በመጎተት ጥያቄ እና በማዋሃድ-ወረፋ ሩጫዎች ላይ፣ `npm run check:migration-numbering` `src/lib/db/migrations/` በዲስክ ላይ በመሠረት ቅርንጫፍ ላይ ካለው ተመሳሳይ ማውጫ ጋር ያወዳድራል። መሰረቱ በዚህ ቅደም ተከተል ነው `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` ተለዋዋጭ , ወይም `GITHUB_EVENT_NAME` `pull_request` ሲሆን `pull_request_target` ወይም `merge_group`, የውህደቱ የመጀመሪያ ወላጅ, የክስተቱ ጭነት `merge_group.base_sha` ወይም `git merge-base HEAD origin/$GITHUB_BASE_REF` ነው. ምንም ሊፈታ የሚችል መሠረት በሌለው የመሳብ ጥያቄ ወይም የውህደት ሩጫ በሩ አልተሳካም። ከ CI ውጪ ያለ `--base` `comparação com a base: pulada (sem --base)` ያትማል እና እነዚህን ደንቦች ይዘለላል።

`--base-latest-tag` ከአዲሱ የተለቀቀው መለያ (`vX.Y.Z` በሴምቨር ቅደም ተከተል፣ እንደ የምሽት ምሽት ያሉ ቅጥያ ስሞች አይቆጠሩም) በ `HEAD` ታሪክ ውስጥ ካለው፣ ከ `--base` ጋር ተመሳሳይ ህጎችን ያወዳድራል። መልቀቂያ-አረንጓዴ (`scripts/quality/validate-release-green.mjs`) በሩን በዚህ መንገድ ያስኬዳል፣ ምክንያቱም የግፊት እና የታቀዱ ሩጫዎች ምንም የመጎተቻ ጥያቄ መሰረት ስለሌላቸው እና ውህደት ያለ ትኩስ CI ሩጫ ሊያርፍ ይችላል። በታሪክ ውስጥ ምንም የመልቀቂያ መለያ ከሌለ በሩ አይሳካም; `git fetch --tags` አሂድ (በ CI፣ `actions/checkout` ከ `fetch-depth: 0` ጋር መለያዎቹን ያመጣል)።

| በመጎተት ጥያቄ ላይ ለውጥ                                                                              | ውጤት                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| በመሠረቱ ላይ ያለው ፋይል `RENAMED_MIGRATION_COMPATIBILITY` ግቤት ተሰይሟል                                  | **ማስጠንቀቂያ** ይዘቱ ተመሳሳይ ከሆነ እና የመጓጓዣ ቼክ አዲሱን የጊዜ ማህተም የሚያሄድ ከሆነ; አዲሱ ቦታ የመጨረሻውን መርሃ ግብር ከቀየረ (ስሙን ቢቀልብሰው ወይም ሌላ አዲስ የጊዜ ማህተም ከፈለገ) ወይም ሯጩ እንደገና የተሰየመውን ፋይል በተሻሻለ ዳታቤዝ ላይ ቢተገበር አይሳካም።** አልተሳካም።** ይዘቱ ከተቀየረ.                                   |
| በመሠረቱ ላይ ያለው ፋይል የጊዜ ማህተሙን ጠብቆ ይሰየማል (መግለጫው ብቻ ነው የሚለወጠው)                                     | **አልተሳካም።** , ከመግቢያ ጋር ወይም ያለ: ሯጩ እንደገና (ከመግቢያው ጋር) ይተገብራል ወይም በስሪት (ያለ አንድ) ይዝለለው. ሌላ የጊዜ ማህተም እና የተኳኋኝነት ግቤት ይጠቀሙ ወይም ስሙን ያስቀምጡ።                                                                                                            |
| በመሠረት ላይ ያለ ፋይል ይሰረዛል ወይም ያለ ግቤት እንደገና ይሰየማል                                                  | **አልተሳካም።** , ፋይሉ በመልቀቂያ መለያ ውስጥ ይሁን አይሁን. እሱን ለመቀልበስ ፋይሉን በ `git checkout <base> -- src/lib/db/migrations/<file>` ወደነበረበት ይመልሱ; እቅዱን ለመመለስ፣ በ `DROP ... IF EXISTS` አዲስ ፍልሰት ያክሉ።                                                             |
| በመሠረቱ ላይ ያለው ፋይል የተለያየ ይዘት አለው                                                                | **ማስጠንቀቂያ** (በ GitHub ድርጊቶች ውስጥ `::warning` ማብራሪያ)፣ እና የመጓጓዣ ፍተሻው ይሰራል። አርትዖቱ የመጨረሻውን እቅድ ቢቀይር አይሳካም, ምክንያቱም የተሻሻሉ የውሂብ ጎታዎች የተስተካከለውን ፋይል እንደገና አይተገበሩም: ለውጡን በአዲስ ፍልሰት ውስጥ ያስቀምጡት. ምንም ጉዳት የሌለው አርትዖት (አስተያየት, `IF NOT EXISTS`) ብቻ ያስጠነቅቃል. |
| በጊዜ ማህተም የተደረገ ፋይል በጊዜ ማህተም ይታከላል።                                                            | ከዚህ በታች የተገለጸውን የመጓጓዣ ፍተሻ ያካሂዳል።                                                                                                                                                                                                              |
| የድሮ ቅርፀት `NNN_` ፋይል ከመሠረቱ አዲሱ የድሮ ቅርጸት ፋይል በታች ካለው ቁጥር ጋር ታክሏል።                               | **አልተሳካም።** ምንም እንኳን `KNOWN_GAPS` በተመሳሳይ የመጎተት ጥያቄ ቢስተካከልም: የድሮው ተከታታዮች በረዶ ናቸው, ፍልሰትን በ `npm run db:new-migration` ይፍጠሩ. ከመሠረቱ አዲሱ በላይ የቆዩ ቅርጸቶች (ከ `release/v*` እስከ `main` ጎትት ጥያቄ) ተቀባይነት አላቸው።                                            |
| ከትዕዛዝ ውጪ፣ የተስተካከለ ወይም እንደገና የተሰየመ ፋይል `INSERT`፣ `UPDATE`፣ `DELETE` ወይም `REPLACE` መግለጫዎችን ይዟል። | **ማስጠንቀቂያ** የመቀየሪያ ቼክ መረጃን አያወዳድርም፣ ስለዚህ የተሻሻሉ እና ትኩስ የውሂብ ጎታዎች የሚተገበሩበት ቅደም ተከተል ውጤቱን ይቀይረው እንደሆነ ይገምግሙ።                                                                                                                                     |

የመጓጓዣ ቼክ አንድ አሂድ ከትዕዛዝ ውጪ፣ የተስተካከሉ እና የተሰየሙትን ፋይሎች በአንድ ላይ ይሸፍናል።

የመጓጓዣ ቼክ (`scripts/check/migration-commutation.ts`) ከእውነተኛው የመጫኛ መንገድ ጋር ሁለት ጊዜያዊ የውሂብ ጎታዎችን ይገነባል።** ተሻሽሏል።** አንድ (በመሰረታዊ ፍልሰቶች ቡት፣ከዚያም በተመሳሳይ ፋይል ላይ ከተጎትት ጥያቄ ፍልሰት ጋር እንደገና አስነሳ) እና ሀ** ትኩስ** አንድ (ከጎትት ጥያቄ ፍልሰት ጋር አንድ ቡት)። የተገኙትን ንድፎች ያወዳድራል፡ ሰንጠረዦች እና ዓምዶች (የአምድ ቅደም ተከተልን ችላ በማለት)፣ UNIQUE / PRIMARY KEY እና FOREIGN KEY ገደቦች፣ የእያንዳንዱ ሠንጠረዥ መደበኛ `CREATE TABLE` ጽሑፍ ( CHECK ገደቦችን፣ ስብስቦችን፣ የተፈጠሩ አምዶችን እና የሠንጠረዥ አማራጮችን የሚሸፍን)፣ ኢንዴክሶች፣ ቀስቅሴዎች እና እይታዎች። የረድፍ ውሂብ አይነጻጸርም። የሚዛመዱ ከሆነ በሩ ፋይሉ ከትዕዛዝ ውጪ መሆኑን ያትማል ነገር ግን ይጓዛል እና ያልፋል። ከተለያዩ, በሩ ከልዩነቱ እና ከጉዳዩ ፍንጭ ጋር አይሳካም: ከትዕዛዝ ውጪ ለሆነ ፋይል, ስሙን በ `npm run db:new-migration` ያድሱ, ይህም ፋይሉ ገና ስላልተዋሃደ ነው; ለተስተካከለው የመሠረት ፋይል, የመሠረቱን ይዘት ወደነበረበት ይመልሱ እና ለውጡን በአዲስ ፍልሰት ውስጥ ያስቀምጡት; ለተሰየመ ፋይል ፣ ስሙን ይቀልብሱ ወይም ሌላ አዲስ የጊዜ ማህተም ይምረጡ ፣ በሌላ ስም ተመሳሳይ ጊዜ ማህተም በጭራሽ። ቼኩ ራሱ መሮጥ ካልቻለ በሩ በ CI ውስጥ ይወድቃል እና በአካባቢው ብቻ ያስጠነቅቃል። ለአርትዖት ቤዝ ፋይል፣ የተሻሻለው ዳታቤዝ የተገነባው ከመሠረቱ የፋይሉ ይዘት ጋር ነው፣ እና ሁለተኛው ማስነሻ ስሪቱ አስቀድሞ ስለተመዘገበ ነው። ለተሰየመ ፋይል፣ የተሻሻለው ዳታቤዝ ከፋይሉ ጋር በአሮጌው ስሙ የተሰራ ነው፣ እና ሁለተኛው ቡት እንደገና ከማሄድ ይልቅ `_omniroute_migrations` ረድፉን በተኳሃኝነት ግቤት ውስጥ ያንቀሳቅሳል። በሩ አዲሱን ስም በ `--must-not-apply` ያልፋል, ስለዚህ ሁለተኛው ቡት ከተተገበረ ቼኩ አይሳካም. የመጎተት ጥያቄ ፍልሰት በተሻሻለው መንገድ ላይ መተግበር ካልቻለ፣ ማለትም፣ ከእያንዳንዱ የመሠረት ፍልሰት በኋላ (እንደ አዲስ መጫንም ባይሳካም)፣ በሩ `migration do PR não aplica` ሪፖርት ያደርጋል እና SQL ውን አሁን ካለው መሰረታዊ እቅድ ጋር እንዲያስተካክሉ ይጠይቅዎታል። ፋይሉ በሌላ የፍላጎት ጥያቄ ፍልሰት ላይ የሚመረኮዝ ከሆነ ከጊዜ ማህተም ጋር ስሙን በ `npm run db:new-migration` ያድሱ።

ተመሳሳዩን ንፅፅር በአገር ውስጥ ለማሄድ፣ መሰረቱን በግልፅ ያሳልፉ፣ ለምሳሌ `npm run check:migration-numbering -- --base origin/<base-branch>` ወይም `npm run check:migration-numbering -- --base-latest-tag` ከቅርቡ ልቀት ጋር ለማነፃፀር።

### ክፍት PR's `NNN` ስደትን በመቀየር ላይ

ከመቀየሪያው በፊት የተከፈተ የመሳብ ጥያቄ አሁንም እንደ `242_add_widgets.sql` ያለ ተከታታይ ፋይል ሊይዝ ይችላል። ከ `241` በላይ ያሉ የቆዩ ቁጥሮች ውድቅ ናቸው፣ ስለዚህ ከማዋሃድዎ በፊት ይለውጡት፡-

1. **መግለጫውን በመያዝ ፋይሉን በጄነሬተር ይሰይሙ።** አዲሱን ስም ለማግኘት `npm run db:new-migration -- <same description>` ያሂዱ፣ SQL ወደ እሱ ይውሰዱ እና የድሮውን `NNN_` ፋይል ይሰርዙ። መግለጫው አንድ አይነት መሆን አለበት፡ ከዚህ በታች ያለው የተኳኋኝነት ግቤት በእሱ ላይ ይዛመዳል።
2. **የማያቋርጥ የውሂብ ጎታ የድሮውን ቁጥር የሚያሄድ ከሆነ የተኳኋኝነት ግቤት ያክሉ።** ማንኛውም የውሂብ ጎታ የተቀመጠው (homolog, a VPS, የራሱ አስተዋጽዖ አበርካች መጫን) የ PR ግንባታን በ `NNN_` ፋይል ካካሄደ `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` ወደ `RENAMED_MIGRATION_COMPATIBILITY` በ `src/lib/db/migrationRunner/constants.ts` ይጨምሩ። ይህ ነው** ለ `237` እስከ `241` ያስፈልጋል** እነዚያ ክፍተቶች አሁን ቀኖናዊ `237_usage_history_calculated_cost.sql`፣ `238_codex_connection_fences.sql`፣ `239_call_logs_pending_detail_index.sql`፣ `240_provider_node_custom_json_config.sql` እና `241_seen_models.sql` ይይዛሉ ፣ እና ያለ መግቢያ እንደዚህ ያለ የመረጃ ቋት ቀኖናዊውን ፍልሰት ለዘለዓለም ይዘለላል እና የተለወጠውን እንደገና ያስኬዳል። እንዲሁም መድረሻው የጊዜ ማህተም በሚሆንበት ጊዜ እንደ `242` ላሉ ባዶ ለሚቆይ ማስገቢያ ይሰራል። በሚጠራጠሩበት ጊዜ መግቢያውን ያክሉ። በድርድር ውስጥ የጨመሩበት ቦታ ምንም ለውጥ አያመጣም፡ የመግቢያ ዒላማ ማስገቢያው አሁንም ረድፉን ሲይዝ ሌላ ግቤት ይርቃል (ለምሳሌ `237` የ PR ረድፍ ሲይዝ አንድ የቆየ `usage_history_calculated_cost` ረድፍ ወደ `237` ለመግባት ሲጠብቅ) ሯጩ ማስገቢያው ነፃ እስኪሆን ድረስ እንዲቆይ ያስችለዋል። እውነተኛ ግጭት ብቻ ነው፣ ለምሳሌ በመደዳ የተያዘ ማስገቢያ ምንም እንቅስቃሴ የለም፣ ወይም ሁለት ግቤቶች ቦታዎችን የሚለዋወጡ፣ ማስነሻውን በ `Cannot reconcile ...` ያቆመዋል።
3. **SQL አቅም ያቆዩት።** (`CREATE TABLE IF NOT EXISTS`፣ `CREATE INDEX IF NOT EXISTS`፣ `INSERT OR IGNORE`)፣ ምክንያቱም የተለወጠው ፍልሰት ፕላኑ ካለበት ዳታቤዝ ጋር ሊገናኝ ይችላል።
4. **በስሪት የተከፈቱ ልዩ ጉዳዮችን አንቀሳቅስ።** PR ለቀድሞ ቁጥሩ በ `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ወይም በ `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`) ውስጥ መያዣ ካከለ ቁልፉን ወደ አዲሱ የጊዜ ማህተም ይቀይሩት።

`tests/unit/db/codex-fence-migration-rename.test.ts` ለተለወጠው ፍልሰት የሙከራ ሥራ ምሳሌ ነው።

### ከመቀየሪያው በፊት ወደ ቅርንጫፎች ይመለሳሉ

`YYYYMMDDHHMMSS_` ፋይልን ከመቀየሪያው በፊት ወደነበረው ቅርንጫፍ (ለምሳሌ የቆየ `release/v*` ቅርንጫፍ) ቼሪ አይምረጡ ወይም ወደ ኋላ አይመልሱ። እዚያ ያለው ሯጭ የፋይል ስሞችን እንደ ጽሑፍ ይመድባል፣ ስለዚህ በጊዜ ማህተም የተደረገ ፋይል በአዲስ ዳታቤዝ ላይ በ `201_` እና `202_` መካከል ይሰራል፣ እና በዚያ ያለው የድሮ በር ባለ 14-አሃዝ ቅድመ ቅጥያዎችን አይረዳም። በእንደዚህ አይነት ቅርንጫፍ ላይ ለውጡን የዛ ቅርንጫፍ የራሱ ቀጣይ `NNN_` ፋይል፣ idempotent ብለው ይፃፉ፣ ስለዚህ በጊዜ ማህተም የተደረገው እትም በኋላ ሲመጣ ምንም-op ነው የሚሆነው።

### ስደት እንዴት እንደሚሮጥ

ሲጀመር `migrationRunner.ts`:

1. ከሌለ `_omniroute_migrations` ሰንጠረዥ ይፈጥራል
2. አስቀድመው ለተተገበሩ ፍልሰት ጥያቄዎች
3. ማንኛውም አዲስ ፍልሰት በቅደም ተከተል ይተገበራል፣ እያንዳንዱ በግብይት
4. እያንዳንዱን የተተገበረ ፍልሰት በጊዜ ማህተም ይመዘግባል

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

### አለመቻል

ስደት መሆን አለበት።** ኃይለኛ** — እነሱን ሁለት ጊዜ ማስኬድ ምንም-op መሆን የለበትም።

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

`IF NOT EXISTS`, `IF EXISTS`, እና `OR IGNORE` / `OR REPLACE` አንቀጾችን በብዛት ይጠቀሙ።

### አዲስ ስደት መጨመር

1. **ፋይሉን በጄነሬተር ይፍጠሩ** `npm run db:new-migration -- <description>` (ለምሳሌ `npm run db:new-migration -- add combo priority`)። አሁን ባለው UTC ጊዜ እና የአስተያየት ራስጌ `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` ይጽፋል፣ ያ የጊዜ ማህተም ከተወሰደ አንድ ሰከንድ ወደፊት ይንቀሳቀሳል እና መቼም ፋይል አይጽፍም። ቁጥር በእጅ አይምረጡ።
2. **ደህንነቱ የተጠበቀ DDL ይጠቀሙ** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **ውሂብ በጥንቃቄ ይሙሉ** ነባር ረድፎችን ለማስተናገድ `UPDATE ... WHERE ...` ይጠቀሙ
4. **ትዕዛዙን እና ስያሜውን ያረጋግጡ** `npm run test:migrations:fresh` (በባዶ ዳታቤዝ ላይ ያሉ ሁሉም ፍልሰቶች) እና `npm run check:migration-numbering`. የ husky ቅድመ-ኮሚት መንጠቆው በራሱ `check:migration-numbering` የሚሰራው ድርጊቱ በ `src/lib/db/migrations/` ስር ያለ ፋይል ደረጃ ላይ ሲደርስ ነው፣ ስለዚህ በእጅ የተመረጠ ወይም በመጥፎ የተሰራ ስም (ለምሳሌ `242_x.sql`) በተመሳሳይ CI ህትመቶች ቁርጠኝነትን በአገር ውስጥ ይከሽፋል። መንጠቆው ስሞችን፣ ብዜቶችን እና የቀዘቀዘውን `001`-`241` ተከታታይን ብቻ ይፈትሻል። ከ PR መሰረት (የተወገዱ፣ የተሰየሙ ወይም ከትዕዛዝ ውጪ የተደረጉ ፍልሰቶች) ጋር ያለው ንፅፅር አሁንም በ CI ውስጥ ይሰራል
5. **በአንድ ቅጂ ላይ ይሞክሩት** - በምርት ላይ ያልተሞከሩ ፍልሰትን በጭራሽ አያካሂዱ
6. **ከኮድ የተፈጠረ ሠንጠረዥ እንዲሁ ፍልሰት ያስፈልገዋል** : ሞጁል እንዲሁ በሰንጠረዡ ላይ ያለውን ጠረጴዛ ከፈጠረው (`CREATE TABLE IF NOT EXISTS`, እንደ እራስ-ፈውስ መንገድ ተይዟል), ፍልሰት በተመሳሳይ DDL መፍጠር አለበት. ያለበለዚያ ንጹህ ጫኝ እና የተሻሻለ ጫኝ በተለያዩ መርሃግብሮች ያበቃል፣ ይህም የኮድ ዱካ እየሰራ እንደሆነ ይወሰናል። `tests/unit/db/lazy-table-migration-guard.test.ts` `src/` እና `open-sse/` ይቃኛል እና ያለ ስደት (#20557) በሰነፍ `CREATE` ላይ ይወድቃል። ምሳሌ `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

ለምሳሌ፥

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **ወደ ኋላ-ተኳሃኝ ያልሆኑ ለውጦች** (ለምሳሌ፣ አምዶች መጣል) አስቸጋሪ ናቸው። OmniRoute አንድ ጊዜ ፍልሰት ከተተገበረ NOT — ን ዝቅ ለማድረግ ይደግፋል፣ የመርሃግብሩ ለውጥ ዘላቂ ነው። በዚህ መሠረት ያቅዱ.

---

## በእረፍት ጊዜ ምስጠራ

ሚስጥራዊነት ያላቸው መስኮች (API ቁልፎች፣ OAuth ቶከኖች፣ የግንኙነት ሕብረቁምፊዎች) በእረፍት ጊዜ የተመሰጠሩ ናቸው**AES-256-GCM** .

### እንዴት እንደሚሰራ

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### የት ጥቅም ላይ ይውላል

- `provider_connections.api_key` — በመተግበሪያ ደረጃ የተመሰጠረ
- `provider_connections.access_token`፣ `refresh_token`፣ `id_token` — በመተግበሪያ ደረጃ የተመሰጠረ
- `key_value` ግቤቶች ከ `namespace = "secrets"` — ጋር በመተግበሪያ ደረጃ የተመሰጠሩ
- `proxy_registry.password` — በመተግበሪያ ደረጃ የተመሰጠረ
- `webhooks.secret` — በመተግበሪያ ደረጃ የተመሰጠረ (የዌብ መንጠቆው ፊርማ የተሠራበት ቁልፍ)

የተኪ የይለፍ ቃሎች እና የዌብ መንጠቆ ሚስጥሮች በ `STORAGE_ENCRYPTION_KEY` ስብስብ ሲቀመጡ የተመሰጠሩ ናቸው። ቁልፉ ከመዘጋጀቱ በፊት የተቀመጡ ረድፎች በሚነሳበት ጊዜ እንደገና አይጻፉም፡ ተስተካክለው እና እንደገና እስኪቀመጡ ድረስ ግልጽ ሆነው ይቆያሉ፣ እና እስከዚያው ድረስ መስራታቸውን ይቀጥላሉ። የድሮውን ረድፍ ለማመስጠር በዳሽቦርዱ ውስጥ ፕሮክሲውን ወይም የድር መንጠቆውን ይክፈቱ እና እንደገና ያስቀምጡት።

### የምስጠራ ቁልፍ

የምስጠራ ቁልፉ ከ ሀ** የይለፍ ሐረግ** ( `STORAGE_ENCRYPTION_KEY` env var በኩል የተዘጋጀ) እና ሀ** ጨው** (በ DB ውስጥ ተከማችቷል). ሁለቱም መረጃዎችን ዲክሪፕት ለማድረግ ይጠየቃሉ።

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **ወሳኝ** የምስጠራ ቁልፉን ማጣት ማለት ሁሉንም የተመሰጠረ መረጃ ማግኘትን ማጣት ማለት ነው።** ቁልፉን ከመረጃ ቋቱ ለየብቻ ያስቀምጡ** .

### NOT ምንድን ነው የተመሰጠረው።

ለአፈጻጸም ምክንያቶች፣ የሚከተሉት በግልጽ ጽሑፍ ውስጥ ይቀመጣሉ፡

- የአቅራቢዎች ማሳያ ስሞች
- የሞዴል ትርጓሜዎች (ቀድሞውኑ ይፋዊ)
- የማስተላለፊያ ደንቦች
- የአጠቃቀም መዝገቦች ( PII የለም)

---

## የምስጠራ ጥንቃቄዎች (v3.8.16+)

OmniRoute ሁለት የምስጠራ ዘዴዎችን በግልጽነት ለማስተናገድ **`migrateLegacyEncryptedString()`**ን ይጠቀማል፦

- **የቀድሞ** (ከ-v3.5.0 በፊት)፦ በXOR ላይ የተመሠረተ "ምስጠራ" (እውነተኛ ክሪፕቶግራፊ አይደለም)
- **የአሁኑ**፦ AES-256-GCM ከትክክለኛ IV እና የማረጋገጫ መለያ ጋር

የፍልሰት አጋዡ የቀድሞውን ቅርጸት በመለየት በመጀመሪያው ንባብ በአዲሱ ዘዴ እንደገና ያመሰጥረዋል። ይህም ማረጋገጫ መረጃዎችን ሳያጡ የቆየ የውሂብ ጎታን ማሻሻል እንዲችሉ ያደርጋል።

---

## የንባብ መሸጎጫ

በተደጋጋሚ ለሚነበብ ውሂብ (ሞዴሎች፣ አቅራቢዎች፣ ቅንብሮች)፣ `readCache.ts` **በማህደረ ትውስታ ውስጥ የሚገኝ መሸጎጫ** ያቀርባል፦

```ts
// ሲጀመር ይሸጎጣል፣ ሲጻፍ ዋጋ አልባ ይሆናል
const providers = await getCachedProviders(); // ፈጣን፣ በማህደረ ትውስታ ውስጥ
const fresh = await listProviders(); // ዘገምተኛ፣ DBን ይደርሳል
```

| የተሸጎጠ አካል              | የመሸጎጫ ቁልፍ      | TTL        |
| ---------------------- | -------------- | ---------- |
| `models`               | `models:v1`    | እስከሚጻፍ ድረስ |
| `provider_connections` | `providers:v1` | እስከሚጻፍ ድረስ |
| `settings`             | `settings:v1`  | እስከሚጻፍ ድረስ |
| `combos`               | `combos:v1`    | እስከሚጻፍ ድረስ |

በተዛማጁ ሰንጠረዥ ላይ በሚደረግ እያንዳንዱ ጽሑፍ መሸጎጫው ዋጋ አልባ ይደረጋል።

---

## ምትኬ እና መልሶ ማግኛ

### በእጅ ምትኬ

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

የመጠባበቂያ ፋይሉ የሚከተሉትን ያጠቃልላል

- ሁሉም DB ሠንጠረዦች (ተከታታይ ወደ JSON)
- የጥሪ ሎግ ቅርሶች (base64-encoded፣ አማራጭ)
- ቅንብሮች + ሚስጥሮች (የተመሰጠሩ)
- ተሰኪ ውቅር

### እነበረበት መልስ

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **ማስጠንቀቂያ** ወደነበረበት መመለስ ሙሉውን DB ይተካል። ወደነበረበት መመለስ ወይም የ SQLite ምትኬ ማስመጣት ከመጀመርዎ በፊት ይህንን የውሂብ ማውጫ በመጠቀም ደንበኞችን እና ሌሎች ሂደቶችን ያቁሙ። ክዋኔው እስኪጠናቀቅ ድረስ እነዚያን ሂደቶች ቆመው ያቆዩ።

የመስመር ላይ መልሶ ማግኛ (`POST /api/db-backups`) እና SQLite ማስመጣት (`POST /api/db-backups/import`) HTTP 409ን ይመለሳሉ የቤተኛ SQLite ዳታቤዝ በ WAL (የፊት መዝገብ) ሁነታን በመጠቀም ሌላ ግንኙነት ካገኙ። ይህ ምርጥ ጥረት ፍተሻ ነው፣ በፋይል ምትክ ላይ ብቻ የተወሰነ መቆለፊያ አይደለም። ፋይሉን የከፈተ ነገር ግን የመጀመሪያውን SQL መግለጫውን ያላከናወነ ወይም ከመጨረሻው ቼክ በኋላ ፋይሉን የሚከፍት ሂደት ሊያመልጠው ይችላል። የWAL ላልሆኑ ፋይሎች ወይም ለ `sql.js` ሾፌር አይገኝም። በተሳካ ሁኔታ ወደነበረበት መመለስ ወይም ማስመጣት ሌሎች ሂደቶች መቆሙን ማረጋገጫ አይደለም።

### ራስ-ሰር ምትኬዎች

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

መርሃግብሩ በየ 30 ሰከንድ (በነባሪ) እና የክሮን አገላለፅን ከአካባቢው አገልጋይ ጊዜ ጋር በሚገመግም የጀርባ ስራ በአገልጋይ-ጎን ይከናወናል።

| ተለዋዋጭ                                       | ነባሪ     | መግለጫ                                                                                                 |
| ------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | በ ms (min `5000`) ውስጥ ያለውን ክፍተት ምልክት ያድርጉ። በተዛማጅ ክሮን ደቂቃ ውስጥ በአስተማማኝ ሁኔታ ለማረፍ ከ60 ሰከንድ ያነሰ መሆን አለበት። |

### SQLite ትኩስ ምትኬ

የቀጥታ DB ለዜሮ-ጊዜ መጠባበቂያ፡-

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

ይህ OmniRoute በሚሰራበት ጊዜ ለማስኬድ SQLite የመስመር ላይ ምትኬ API — ደህንነቱን ይጠቀማል።

---

## የአፈጻጸም ማስተካከያ

### WAL ሁነታ

WAL በነባሪነት ነቅቷል። ለከፍተኛ-ጽሑፍ የሥራ ጫናዎች፣ አስቡበት፡-

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute `journal_size_limit` አያቀናብርም . የፍተሻ ነጥብ WAL ፍሬሞችን ወደ ዋናው ፋይል ያንቀሳቅሳል፣ ነገር ግን የ WAL ፋይል የተመደበውን ትልቅ መጠን ይይዛል። የ `OMNIROUTE_WAL_GUARD_MAX_MB` ጠባቂው ያስጠነቅቃል እና ያስኬዳል `wal_checkpoint(RESTART)`, ይህም የጤና ምርመራ, `VACUUM` ወይም አንባቢ ሰራተኛ ፋይሉን ሲከፍት ይዘለላል; የዲስክ መጠን ካፕ አይደለም።

### ኢንዴክሶች

የአፈጻጸም ቁልፍ ኢንዴክሶች (በስደት በራስ-የተፈጠረ)

- `idx_models_provider` — ሞዴል ፍለጋዎች በአቅራቢ
- `idx_combo_targets_combo_id` — ጥምር ኢላማ መስፋፋት።
- `idx_usage_history_api_key_timestamp` — የአጠቃቀም ትንተና
- `idx_quota_snapshots_api_key_window` — ኮታ መከታተል
- `idx_call_logs_timestamp` — የጥሪ ማስታወሻ መጠይቆች

አዲስ መረጃ ጠቋሚ ለመጨመር ፍልሰት ይፍጠሩ፡

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### ትውስታ-ካርታ I/O

በጣም ትልቅ ለሆኑ የውሂብ ጎታዎች (> 10GB)፣ የማህደረ ትውስታ ካርታ በ SQLite pragma በኩል ማስተካከል ይቻላል

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### መጨናነቅ

የረጅም ጊዜ OmniRoute አጋጣሚዎች ከዚ `VACUUM` ጥቅም ያገኛሉ፡-

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

በዝቅተኛ ትራፊክ መስኮቶች ውስጥ በየወሩ ያሂዱ። (WAL ሁነታ ፍላጎቱን ይቀንሳል, ግን አያስወግደውም.)

አገልጋዩ በራሱ `VACUUM` ፣ በማከማቻ ገጽ መርሐግብር ወይም ከአዝራሩ (`src/lib/db/vacuumScheduler.ts`) ላይ ይሰራል። ሙሉ `VACUUM` በልጁ ሂደት ውስጥ ይሰራል፣ ስለዚህ ጥያቄ እና `/healthz` መስራታቸውን ይቀጥላሉ፣ ነገር ግን SQLite እስኪያልቅ ድረስ የመፃፍ መቆለፊያውን ይይዛል** እስከዚያው አለመሳካቱን ይጽፋል** የአጠቃቀም ታሪክን፣ የጥያቄ ምዝግብ ማስታወሻዎችን እና መቼቶችን ጨምሮ። በዚህ ምክንያት፡-

- የታደሰ ምስክርነቶች፣ የማስመሰያ አጠቃቀም ገደብ፣ የበጀት ወጪ እና የመለያው ማቀዝቀዝ ወይም የመጨረሻ ስህተት `VACUUM` ሲያልቅ ይቀመጣሉ። እስከዚያ ድረስ ገደብ ያንን አጠቃቀም አይቆጠርም እና አንድ ጥያቄ ውድቅ የተደረገ መለያ በሚቀጥለው ጊዜ እንደገና መሞከር ይችላል።
- በአንድ ቁልፍ USD ገደቦች የአጠቃቀም ታሪክን ያንብቡ። ጽሁፎቹ ለ30 ሰከንድ ያህል እንደገና ይሞከራሉ እና ይወድቃሉ፣ ስለዚህ አብዛኛው የረጅም `VACUUM` አጠቃቀም ለእነሱ አይቆጠርም።
- የመለያ ወይም API ቁልፍ የመጨረሻ አጠቃቀም፣ የክፍለ ጊዜ አፊኒቲ ፒን እና በአንድ ክፍለ ጊዜ ውስጥ ጥቅም ላይ የዋለው ጥምር ሞዴል አልተቀመጡም፣ ስለዚህ ክብ-ሮቢን ያንኑ መለያ እንደገና መምረጥ ይችላል።
- ከ `401` በኋላ ጥያቄው ቀጣዩን መለያ ከመሞከርዎ በፊት ለ `VACUUM` እስከ 30 ሰከንድ ድረስ ይጠብቃል።
- ልዩ የግንኙነት ኪራይ ውልን የያዘ ጥያቄ አይሳካም ፣ ምክንያቱም ውሉ ሊረጋገጥ አይችልም።
- OAuth እድሳት በ `VACUUM` ጊዜ ይቆያሉ፣ ምክንያቱም አንዳንድ አቅራቢዎች እያንዳንዱን የማደስ ማስመሰያ አንድ ጊዜ ብቻ ስለሚቀበሉ እና አዲሱ ሊድን አልቻለም። የመዳረሻ ቶክ ጊዜው የሚያበቃበት መለያ `VACUUM` እስኪያልቅ ድረስ መጠቀም አይቻልም።
- አንድ `VACUUM` ከ24 ሰአት በኋላ ይቆማል። SQLite ከዚያ በከፊል መልሶ መገንባትን ያስወግዳል.
- በ 128 MiB ወይም ከዚያ በላይ ባለው የውሂብ ጎታ መርሃ ግብሩ ሙሉ `VACUUM` በጭራሽ አይጀምርም። ማስጠንቀቂያ ይመዘግባል እና ጥያቄውን በመጠባበቅ ላይ ይተወዋል። ጸጥ ባለ መስኮት ከማጠራቀሚያ ገጹ ያስጀምሩት ወይም አገልጋዩ ቆሞ ከመስመር ውጭ ያሂዱት ይህም ምንም አይነት መፃፍ አያጣም። ገጹ መጀመሪያ ማረጋገጫ ይጠይቃል።
- አስቀድሞ `auto_vacuum = INCREMENTAL` የሆነ ዳታቤዝ፣ ሌላ ምንም ሁነታ ሳይቀመጥ፣ ምንም ሙሉ `VACUUM` አያስፈልገውም። የጊዜ ሰሌዳው በማንኛውም መጠን የታሰሩ ገጾችን ይመልሳል።
- የተለየ `auto_vacuum` ሁነታን ማስቀመጥ ፋይሉን እንደገና አይገነባም. ለውጡ በሚቀጥለው ሙሉ `VACUUM` ይመዘገባል እና ይተገበራል; እስከዚያ ድረስ የማከማቻ ገጹ ፋይሉ አሁንም የሚጠቀምበትን ሁነታ ያሳያል. ከመስመር ውጭ ትልቅ የውሂብ ጎታ ለመለወጥ፡-

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- አዲስ የገጽ መጠን የሚተገበረው ከ128 MiB በታች ባለው ቆጣቢ ነው።

ለ SQLite ጊዜያዊ ቅጂ እና ለ WAL ከመረጃ ቋቱ መጠን ሁለት እጥፍ የሚሆን ነፃ የዲስክ ቦታ ፍቀድ።

---

## የጤና ምርመራ

`src/lib/db/healthCheck.ts` ያቀርባል** DB-ደረጃ የጤና ምርመራዎች** :

ሁለቱም ግሦች ማረጋገጫ ያስፈልጋቸዋል (`401` አለበለዚያ)። `GET` ምርመራዎች ብቻ; `POST` `autoRepair` ጋር ተመሳሳይ ቼክ ይሰራል።

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

ምላሹ በ `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`) የተሰራ `DbHealthCheckResult` ነው፡-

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

| መስክ               | ትርጉም                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `issues` ባዶ በሚሆንበት ጊዜ `true`. `driver` በጭራሽ አይነካውም።                                               |
| `issues[].type`   | አንድ `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.              |
| `repairedCount`   | በዚህ ሩጫ ወቅት የተስተካከሉ ረድፎች; `autoRepair` ሐሰት በሚሆንበት ጊዜ ሁል ጊዜ `0` ።                                   |
| `backupCreated`   | ከመጠገኑ በፊት ምትኬ ተወስዶ እንደሆነ።                                                                         |
| `checkedAt`       | ISO የጊዜ ማህተም በሩጫው የተጋራ እና በማንኛውም የጥገና ማስታወሻ ይጽፋል።                                                 |
| `driver.name`     | የተፈተሸውን ዳታቤዝ የሚያገለግል SQLite ነጂ።                                                                   |
| `driver.degraded` | `true` በሚጽፍበት ጊዜ በመረጃ ቋቱ ፋይል — የ `sql.js` WASM ውድቀት (ሙሉ-ፋይል ጽናት) ወይም ውስጠ-ማስታወሻ ዳታቤዝ በጥንካሬ አይደገፍም። |

ተመሳሳይ ጭነት በ `omniroute_db_health_check` MCP መሣሪያ ይመለሳል።

ቼኩ በሚነሳበት ጊዜ እና በነባሪነት በየ6 ሰዓቱ ይሰራል። `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` ክፍተቱን ይለውጣል; `0` በየጊዜው ቼክን ያጠፋል. ከ 128 MiB በታች ባለው የውሂብ ጎታ ላይ ከመጀመር በስተቀር በልጅ ሂደት ውስጥ ይሰራል እና ከ 30 ደቂቃዎች በኋላ ይቆማል። የ `sql.js` ውድቀት እና የውስጠ-ማህደረ ትውስታ ዳታቤዝ ምንም የልጅ ሂደት የላቸውም፡ እዚያ ቼክ አገልጋዩን ያግዳል እና የጊዜ ገደብ የለውም። `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` ካልበራ በስተቀር ማንኛውም መጠን ያለው የ `sql.js` ዳታቤዝ ከመጀመሪያው ጥያቄ በፊት ምልክት ይደረግበታል። ምዝግብ ማስታወሻው ጅምርን ፣ የውሂብ ጎታውን መጠን ፣ የቆይታ ጊዜ እና ማንኛውንም የተገኘ ችግር ያሳያል። ቼክ ወይም `VACUUM` በሚሰሩበት ጊዜ ምትኬን ወደነበረበት መመለስ ውድቅ ተደርጓል።

ሙስናን ለመለየት `PRAGMA integrity_check` ያሂዱ፡-

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

`ok` ውጭ ሌላ ነገር ቢመልስ** የውሂብ ጎታውን ወዲያውኑ መጠቀም ያቁሙ** እና ከመጠባበቂያ እነበረበት መልስ.

---

## የአደጋ ማገገም

### ሁኔታ 1 WAL ፋይል ጠፍቷል

የ `-wal` ፋይል ይጎድላል ግን `-shm` እና ዋና DB ሳይበላሹ ናቸው፡-

```bash
# Recovers automatically on next open
omniroute
```

SQLite በራስ ሰር መመለስ ካልቻለ፡-

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### ሁኔታ 2፡ ዋና DB ፋይል ተበላሽቷል።

OmniRoute `storage.sqlite` ማንበብ በማይችልበት ጊዜ ፋይሉን ወደ `storage.sqlite.probe-failed-<timestamp>` ይለውጠዋል፣ ዳታቤዙን መክፈት ያቆማል እና ስህተቱን ያስገቡ። ምንም ነገር አልተሰረዘም, እና ምንም ባዶ የውሂብ ጎታ ቦታውን አይወስድም.

በ `omniroute backup create` ወይም `omniroute backup auto enable` የተሰራ ምትኬ ካለዎት OmniRoute ያቁሙ እና ወደነበረበት ይመልሱት፡-

```bash
omniroute restore --list
omniroute restore <backup-id>
```

አለበለዚያ አገልጋዩ በ `db_backups/` ውስጥ ከሚያስቀምጣቸው አውቶማቲክ ቅጂዎች አንዱን ይጠቀሙ። ስህተቱ አዲሱን የሚከፍተው እና ውሂብ ያለው ነው. በ OmniRoute ቆሟል

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

ውሂብዎን እስኪያረጋግጡ ድረስ የ `storage.sqlite.probe-failed-*` ፋይልን ያስቀምጡ። በምትኩ በባዶ ዳታቤዝ ለመጀመር ፋይሉን ወደ ሌላ አቃፊ ይውሰዱት እና OmniRoute ያስጀምሩ።

`omniroute sync pull [outPath]` ሙሉ `.tar.gz` ማህደርን ከሚሰራ አገልጋይ ብቻ ያወርዳል (`GET /api/db-backups/exportAll`፣ ከዋኝ ምስክርነት ያስፈልጋል)። ምንም ነገር አይመልስም.

### ሁኔታ 3፡ የምስጠራ ቁልፍ ጠፋ

**ማገገም አይቻልም** ያለ ቁልፉ. የተመሰጠሩት መስኮች የማይነበቡ ናቸው። ሁሉንም አቅራቢዎች ከአዲስ ምስክርነቶች ጋር እንደገና ያክሉ።

> **ቅነሳ** የምስጠራ ቁልፉን ሁል ጊዜ በተናጥል ያስቀምጡ ፣ በይለፍ ቃል አስተዳዳሪ ወይም KMS ውስጥ።

### ሁኔታ 4፡ ዲስክ ሙሉ

SQLite `SQLITE_FULL` ስህተቶችን ይመልሳል። ነፃ የዲስክ ቦታ፣ ከዚያ፡-

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## የተለመዱ ተግባራት

### ጠረጴዛን ይፈትሹ

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### በሁሉም ጠረጴዛዎች ውስጥ ረድፎችን ይቁጠሩ

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### ሁሉንም ውሂብ እንደገና ያስጀምሩ (ያጽዱ)

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

ለ** መራጭ** ዳግም ማስጀመር (አቅራቢዎችን ያስቀምጡ፣ አጠቃቀሙን ያጽዱ)

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### ነጠላ ጠረጴዛን ወደ ውጪ ላክ

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## ችግር ፍቺ

### "የውሂብ ጎታው ተቆልፏል"

ሌላ ሂደት የመጻፍ መቆለፊያ ይዟል። ከሚከተሉት አንዱን ያድርጉ፦

- ሌላው ሂደት እስኪጠናቀቅ ይጠብቁ (`lsof | grep storage.sqlite`ን ይፈትሹ)
- ሌላውን ሂደት ያቋርጡ
- ችግሩ ከቀጠለ OmniRouteን እንደገና ያስጀምሩ

### "የውጭ ቁልፍ ገደብ አልተሳካም"

አንድ የጎራ ሞጁል የማጣቀሻ ታማኝነትን እየጣሰ ነው። የሚከተሉትን ይፈትሹ፦

- በጥገኛ ሰንጠረዦች ውስጥ ያሉ ወላጅ-አልባ ረድፎች
- ያልተሰራጩ ተከታታይ ስረዛዎች
- የውጭ ቁልፍን የቀየረ የቅርብ ጊዜ ፍልሰት

ጥሰቶችን ለማግኘት `PRAGMA foreign_key_check;`ን ያስኪዱ።

### "የማህደረ ትውስታ እጥረት"

የSQLite በማህደረ ትውስታ ላይ የተመሠረተ I/O የOS ገደቡን እያለፈ ነው። በSQLite pragma በኩል ይቀንሱት፦

```sql
PRAGMA mmap_size = 134217728;  -- ከ256MB ይልቅ 128MB
```

ወይም ያሰናክሉት፦

```sql
PRAGMA mmap_size = 0;
```

### "ፍልሰቱ በመካከል አልተሳካም"

ፍልሰቱ በግብይት ውስጥ የተከናወነ ስለሆነ ወደ ነበረበት መመለስ ነበረበት። ካልተመለሰ፦

1. **OmniRouteን ያቁሙ** (ተጨማሪ ሙከራዎችን ለመከላከል)
2. **የDBውን ሁኔታ ይፈትሹ** `sqlite3`ን በመጠቀም
3. **በእጅ ያስተካክሉ** ከፊል ፍልሰቱን
4. **እንደገና ያስኪዱ** OmniRouteን (ፍልሰቱ እንደገና ይሞከራል)

ይህን ለመከላከል ሁልጊዜ ፍልሰቶችን መጀመሪያ በቅጂ ላይ ይፈትሹ።

---

## በተጨማሪም ተመልከት

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — አጠቃቀም ጠረጴዛዎች
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — የጤና ክትትል
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — የመልቀቂያ ፍሰት
- ምንጭ `src/lib/db/`
