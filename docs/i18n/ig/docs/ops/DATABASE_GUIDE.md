# Database Schema & Operations Guide (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute**SQLite na akwụkwọ akụkọ WAL** dị ka ụlọ ahịa mbụ ya, na**AES-256-GCM** ezoro ezo na izu ike maka mpaghara nwere mmetụta. Ntuziaka a kpuchiri schema, mbugharị, backup/recovery, na akwụkwọ ịgba ọsọ arụ ọrụ.

**Isi mmalite:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tebụl ntọala)
- `src/lib/db/migrationRunner.ts` — ụdị migrations
- `src/lib/db/migrations/` — mbipute SQL faịlụ
- `src/lib/db/encryption.ts` — ndị enyemaka nzuzo
- `src/lib/db/backup.ts` — ndabere export/import
- `src/lib/db/healthCheck.ts` — ahụike diagnostic

---

## Gịnị mere SQLite?

OmniRoute họọrọ SQLite kama PostgreSQL/MySQL n'ihi ọtụtụ ihe:

| Ihe               | SQLite                                        | PostgreSQL                                |
| ----------------- | --------------------------------------------- | ----------------------------------------- |
| **Mbugharị**      | Etinyere n'ime ya — sava ọzọ adịghị mkpa      | Ọ chọrọ nhazi sava                        |
| **Nzuzo**         | N'ogo ngwa (AES-256-GCM)                      | TDE arụnyere n'ime ya                     |
| **Ọsọ ọrụ**       | Ọsọ karịa maka ibu ọrụ nta/ọkara              | Ka mma maka nnukwu odide na-eme n'otu oge |
| **Ọrụ n'otu oge** | Ọnọdụ WAL na-enye ohere ọgụgụ n'otu oge       | MVCC zuru oke                             |
| **Ndabere**       | Nṅomi otu faịlụ                               | `pg_dump` ma ọ bụ snapshot sistemụ faịlụ  |
| **Ojiji**         | Nrụnye nke onye ọrụ ọ bụla, etinyere n'ime ya | SaaS nwere ọtụtụ ndị ahịa                 |

Maka mbugharị **nke otu onye ọrụ, otu instance** (ojiji bụ isi nke OmniRoute), SQLite dị mfe ma dịkwa ngwa karịa.

### Ndekọ WAL

`core.ts` na-emepe ọdụ data site na **ọnọdụ WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL na-enye ohere **ọgụgụ na-eme n'otu oge** mgbe a na-ede ihe — nke a dị mkpa maka dashboard, nke na-eme ajụjụ mgbe a na-edekọ arịrịọ.

Nha cache ndabara bụ **65,536 KiB (64 MiB)**. SQLite na-ewere
`cache_size` na-adịghị mma dịka oke elu a tụlere na KiB ma na-ekenye peeji dịka mkpa si dị.
**Settings > System & Storage > Cache Size** na-anabata ọnụọgụ integer sitere na **1 ruo
1,000,000 KiB**; ichekwa ntọala ahụ na-etinye ya ozugbo na njikọ ọdụ data dị ndụ,
OmniRoute na-eweghachikwa uru echekwara mgbe ọ na-amalite.

---

## Ebe Ọdụ Data Dị

A na-echekwa faịlụ SQLite na:

| OS      | Ụzọ                                                                 |
| ------- | ------------------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                                       |
| macOS   | `~/.omniroute/storage.sqlite`                                       |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                           |
| Docker  | `/app/data/storage.sqlite` (enwere ike ịhazi ya site na `DATA_DIR`) |

Faịlụ ndị na-eso ya:

- `storage.sqlite-wal` — ndekọ write-ahead
- `storage.sqlite-shm` — faịlụ ebe nchekwa a na-ekekọrịta
- `call_logs/` — ihe ndị metụtara payload arịrịọ (ọ bụrụ na agbanyere ya)

**Gbanwee ebe ahụ:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Nhazi Module ngalaba

Koodu nchekwa data OmniRoute bi na modul TypeScript kacha elu na `src/lib/db/`. Modul ngalaba ọ bụla:

- Nwere otu tebụl ma ọ bụ karịa akọwapụtara
- Mbupu pịnyere ọrụ CRUD
- Emetụla tebụl modul ọzọ aka
- Na-eji `getDbInstance()` si `core.ts` nweta DB

### Modul DB dị elu

N'okpuru bụ nlele nke modul isi; hụ akwụkwọ ndekọ aha `src/lib/db/` maka ndepụta zuru ezu:

| Modul                   | Tebụl                                                          | Ọrụ                                                                                |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | ndebanye aha onye na-eweta OAuth/API na nzere                                      |
| `models.ts`             | `key_value` (data ihe nlereanya)                               | Nkọwa nlereanya, ikike, ọnụahịa                                                    |
| `combos.ts`             | `combos`                                                       | Ngwakọta ụzọ ụzọ na ịtụ                                                            |
| `apiKeys.ts`            | `api_keys`                                                     | API igodo ndụ okirikiri, oghere, nsochi oke                                        |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Nhazi sistemu yana ụlọ ahịa KV nkekọrịta                                           |
| `backup.ts`             | —                                                              | Ndabere ọrụ export/import                                                          |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Nhazi proxy na iwu ụzọ ụzọ                                                         |
| `prompts.ts`            | `prompt_templates`                                             | Ndebiri ozugbo enwere ike ijikwa ya, mbipute                                       |
| `webhooks.ts`           | `webhooks`                                                     | Ndebanye aha webhook na ndekọ na-eme emume                                         |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Ndekọ ndekọ nyocha kwa otu (nhọrọ, oke olu)                                        |
| `domainState.ts`        | `domain_*`                                                     | Usoro mmefu ego ngalaba, ndị na-agbaji sekit, mkpọchi, ụdọ azụ azụ, akụkọ ọnụ ahịa |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Igodo API akwadoro maka MCP/A2A                                                    |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Ojiji oke n'akụkọ ihe mere eme                                                     |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Ụdị maapụ iji jikọta ndabara                                                       |
| `cliToolState.ts`       | `cli_tool_state`                                               | Ọnọdụ na-adịgide adịgide kpọmkwem CLI                                              |
| `encryption.ts`         | —                                                              | Ndị enyemaka maka ubi encrypting/decrypting                                        |
| `readCache.ts`          | —                                                              | Cache ebe nchekwa maka ops dị oke ọgụgụ                                            |
| `secrets.ts`            | `key_value` (ntinye ezoro ezo)                                 | Nchekwa nzuzo ezoro ezo                                                            |
| `stateReset.ts`         | —                                                              | Wipe/reset DB steeti maka ule                                                      |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Ọnọdụ nnọkọ maka inyefe onye nnọchi anya                                           |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Nchicha ojiji                                                                      |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Nhazi mkpakọ                                                                       |

### Oke modul

Isi iwu ụkpụrụ ụlọ:** modul anaghị abanye na tebụl ibe ha ozugbo** . Iji rụọ ọrụ na data modul ọzọ, bubata ọrụ site na modul ahụ.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

A na-amanye iwu a site na nyocha koodu — enweghị nlele kwụ ọtọ, mana etinyere mmebi iwu.

---

## Atụmatụ ntọala

`core.ts` na-akọwapụta tebụl ndị dị na `SCHEMA_SQL` wee mepụta ha mgbe ọ meghere nchekwa data, tupu ịkwaga na-agba ọsọ. Ya mere e dekọrọ mbugharị `001_initial_schema.sql` dị ka etinyere ya.

### Tebụl isi

| Tebụl                      | Ebumnuche                              | Ogidi igodo                                                             |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Asambodo onye na-eweta (ezoro ezo)     | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Ozi okporo ụzọ onye na-eweta           | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Ụlọ ahịa KV izugbe                     | `namespace`, `key`, `value`                                             |
| `combos`                   | Nkọwa combo ụzọ ụzọ                    | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | igodo API maka ọnụ ụzọ ámá             | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | metadata database                      | `key`, `value`                                                          |
| `usage_history`            | Rịọ ndekọ ojiji                        | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Rịọ ibu ugwo & nzaghachi               | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Ndekọ arịrịọ proxy                     | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Agbụ ihe atụ-na-enye                   | `model`, `chain`                                                        |
| `domain_budgets`           | Na-emefu mmefu ego nke otu ngalaba     | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Akụkọ nrụpụta mmefu ego                | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Nleba ọnụ ahịa kwa ngalaba             | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Oke ngalaba-oke steeti                 | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Steeti emebi sekit kwa ngalaba         | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache nzaghachi LLM                    | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Ihe nhọpụta nke oke akụkọ ihe mere eme | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | ndebiri igodo API                      | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tebụl ndị ọzọ (nke mbugharị ndị ọzọ gbakwunyere)

Mbugharị ndị na-esote na-agbakwunye tebụl dị ka:

- `cli_tool_state` (mbugharị 011) — CLI ngwá ọrụ steeti
- `mcp_*` tebụl — MCP ihe nkesa nyocha
- `a2a_*` tebụl — A2A ọrụ steeti
- `usage_*` tebụl — ojiji nsuso
- `plugin_*` tebụl — ngwa mgbakwunye usoro
- `skill_executions` — nkà igbu akụkọ ihe mere eme
- `memory_*` tebụl — ebe nchekwa usoro
- `compression_*` tebụl — usoro mkpakọ
- `webhook_*` tebụl — webhook ndekọ nnyefe
- `acp_*` tebụl — Agent Client Protocol
- `oneproxy_*` tebụl — 1proxy ahịa
- `proxy_assignments` — proxy scope njikọ
- `detailed_call_artifacts` — oku log artifacts metadata
- `quota_alert_history` — quota alert audit
- `command_code_auth_sessions` — Koodu iwu OAuth sessions

Ndepụta tebụl zuru ezu dị na `src/lib/db/migrations/`.

---

## Mbugharị

OmniRoute na-eji** versioned, idempotent migrations** na `src/lib/db/migrations/`. Mbugharị ọ bụla bụ otu faịlụ SQL. Ụdị aha abụọ na-ebikọ ọnụ; ụdị e dekọrọ na `_omniroute_migrations` bụ nganiihu ọnụọgụ.

### Mbugharị aha

| Usoro                                                     | Ọmụmaatụ                             | Eji maka                                                                                                                                     |
| --------------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (kpọmkwem ọnụọgụ 3)                 | `241_seen_models.sql`                | Usoro ochie `001`-`241`. Oyiyi mgbe usoro timestamp rutere (`240` na `241` jikọtara ya tupu ya): ọ nweghị faịlụ ọhụrụ na-enweta nọmba usoro. |
| `YYYYMMDDHHMMSS_description.sql` (ọnụọgụ iri na anọ, UTC) | `20261113120000_add_usage_index.sql` | Mbugharị ọ bụla emepụtara site na 2026-11-13 na.                                                                                             |

Ihe kpatara mgbanwe a: na ọnụọgụ usoro, PRs yiri ya ahọrọla otu nọmba na-esote ma ihe niile ma otu ga-enwerịrị nọmba tupu ijikọta. Ihe stampụ UTC na-enye PR nke ọ bụla ụdị nke ya.

Iwu maka usoro stampụ oge (nke `npm run check:migration-numbering` manyere ya, nke a na-ekekọrịta ya na onye nrụpụta na `scripts/check/lib/migrationNaming.mjs`):

- Oge stampụ bụ ezigbo ụbọchị na oge UTC, ọ bụghị tupu `20261113000000` na ọ bụghị ihe karịrị nkeji iri n'ọdịnihu.
- Nkọwa bụ obere obere `snake_case` malite na mkpụrụedemede (`a-z`, `0-9`, otu `_` n'etiti okwu), na kacha 80 mkpụrụedemede.
- Faịlụ abụọ nwere otu akara oge bụ oyiri.
- Iwu enweghị oghere na-emetụta naanị usoro ochie: ọnụọgụ ọ bụla sitere na `001` ruo `241` ga-adị, ma ewezuga oghere ndị ama ama `026`, `055` na `121`. Ihichapụ `241` (ma ọ bụ faịlụ ochie ọ bụla) dara ọnụ ụzọ ámá. `001` na `241` enweghị ike ịgbakwunye na ndepụta ikike `KNOWN_GAPS`. Faịlụ akara oge anaghị emepụta oghere.
- Ntinye ọ bụla na `src/lib/db/migrations/` ga-abụrịrị faịlụ oge niile nwere aha `.sql` obere obere. Akwụkwọ ndekọ aha, symlink, faịlụ `.SQL` ma ọ bụ `.sql.bak`, faịlụ zoro ezo ma ọ bụ aha nwere oghere na-adaba n'ọnụ ụzọ ámá ahụ, n'ihi na onye na-agba ọsọ ga-amali ya na nzuzo ma ọ bụ daa na buut.

**Tinye iwu.** Onye na-agba ọsọ na-eji uru ọnụọgụ nke prefix, ọ bụghị site na ederede: faịlụ `001` ochie -`241` nke mbụ, mgbe ahụ faịlụ ndị nwere akara n'usoro timestamp, mgbe ahụ akwụkwọ ndekọ aha ọ bụla edebanyere aha na `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (ụdị dị ka `ee-001`). Mbugharị na-echere bụ faịlụ ọ bụla nke ụdị ya na-adịghị na `_omniroute_migrations`, ya mere mwegharị sitere na alaka ochie nke na-ejikọta mgbe nke ọhụrụ gasịrị ka na-emetụta na ọdụ data dị.

**Ihe akara oge bụ usoro okike, ọ bụghị usoro njikọta.** Ọ bụrụ na njem gị dabere na tebụl ma ọ bụ kọlụm nke mbugharị nwere a** nke ọhụrụ** timestamp (dịka ọmụmaatụ, otu sitere na PR ọzọ jikọtara na mbụ), nchekwa data ọhụrụ ga-ebu ụzọ mee nke gị wee daa. Mgbe PR gị ka na-emeghe, megharịa aha faịlụ na `npm run db:new-migration` ka ọ nweta akara ngosi ọhụrụ, ma ọ bụ mee ka ọ nọrọ onwe ya. `npm run test:migrations:fresh` na-etinye njem ọ bụla na nchekwa data efu wee jide nke a.

### Agaghị ehichapụ ma ọ bụ nyegharịa aha Mbugharị jikọrọ ọnụ

Ozugbo faịlụ mbugharị dị na ngalaba ntọhapụ ma ọ bụ `main`, ọ na-agba ọsọ na homolog na ọdụ data onye nrụpụta, na nrụnye VPS yana na mmekọrịta Enterprise. Site na mgbe ahụ gawa:

- **Adịla mgbe ihichapụ ya.** Nrụnye ọhụrụ ga-atụfu atụmatụ ya ebe nchekwa data emelitere na-edobe ya.
- **Agbanwela aha ya.** Ụdị dị na `_omniroute_migrations` agakwaghị adaba na faịlụ, yabụ nchekwa data ọ bụla etinyegoro ya ga-agbakwa ya ọzọ. SQL na-enweghị ike imezigharị data ma ọ bụ kwụsị buut.
- **Achọrọ atụmatụ dị iche?** Jiri `npm run db:new-migration` mepụta njem ọhụrụ.

Ịgbanwe aha dị mma naanị maka faịlụ na-ejikọtabeghị, nke bụ ihe nrịbama ọnụ ụzọ ámá na-ezo aka. Mkpado ntọhapụ agbanweghị ihe ọ bụla ebe a: ntinye ọ bụla na ngalaba `release/v*` na-ebipụta onyonyo Docker `:next` wee na-aga na homolog, VPS installs na mmekọrịta ụlọ ọrụ, yabụ nbugharị ejikọtala agbagoro na ezigbo ọdụ data tupu mkpado `vX.Y.Z` ọ bụla adị. Ọnụ ụzọ ámá na-ada nkwụsị ọ bụla nke faịlụ ntọala, akara ma ọ bụ na ọ bụghị.

- **Na-atụgharị mbugharị ejikọtara ọnụ.** A `git revert` nke na-ehichapụ faịlụ na-ada n'ọnụ ụzọ ámá. Debe faịlụ ma megharịa atụmatụ ya na mbugharị ọhụrụ: `npm run db:new-migration -- <description>`, ya na `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` na ndị ọzọ. Ebe nchekwa data emelitere na nke ọhụrụ wee jiri otu atụmatụ kwụsị.
- **Nke anabatara nyegharị aha: ntinye ndakọrịta yana ọdịnaya yiri ya.** Ọ bụrụ na faịlụ merged ga-ebugharị (dịka ọmụmaatụ, faịlụ abụọ jikọtara ọnụ na-ekekọrịta stampụ oge ma onye na-agba ọsọ na-akwụsị na ndakọrịta ụdị), nyegharịa aha nke ọzọ na-emetụghị SQL ya ma tinye `{ fromVersion, fromName, toVersion, toName }` na `RENAMED_MIGRATION_COMPATIBILITY` na `src/lib/db/migrationRunner/constants.ts`. Ebe nchekwa data etinyere ụdị ochie ahụ na-emegharị ahịrị `_omniroute_migrations` ha kama ịmegharị faịlụ ahụ ọzọ. Ọnụ ụzọ ámá na-adọ aka ná ntị banyere ụdị aha a ma na-agba ọsọ nlele mgbe niile na ya, ihe ọ bụla ọhụrụ timestamp: ọhụrụ installs na-etinye faịlụ n'ọkwa ọhụrụ ya, nchekwa data kwalite adịghị, ya mere, họrọ a timestamp ọhụrụ nso nke ochie. Ọnụ ụzọ ámá na-adaba aha ma ọ bụrụ na ọdịnaya gbanwere (mgbanwe atụmatụ ka na-aga na njem ọhụrụ), ma ọ bụ ọ bụrụ na faịlụ ebumnobi nke ntinye adịghị na diski.
- **Ewegharịala aha n'ime otu timestamp.** Mgbanwe aha na-edobe stampụ oge ma gbanwee naanị nkọwa na-adaba ọnụ ụzọ ámá, yana ma ọ bụ na-enweghị ntinye. Site na ntinye nke `toVersion` nhata `fromVersion` ya, onye na-agba ọsọ na-ehichapụ ahịrị `_omniroute_migrations` ochie wee tinye faịlụ ahụ ọzọ na nchekwa data ọ bụla agbagoro ya. Na-enweghị ntinye, onye na-agba ọsọ na-egwu naanị ụdị: ọ na-awụpụ faịlụ ahụ na ọdụ data ndị ahụ (ọdịnaya ọhụrụ anaghị agba ọsọ ebe ahụ) wee dekọọ njehie renumbering na akpụkpọ ụkwụ ọ bụla. Jiri stampụ oge ọzọ gbakwunyere ntinye ndakọrịta, ma ọ bụ debe aha ahụ.
- **Ọnụ ụzọ ámá na-enyocha na faịlụ akpọgharịrị aha anaghị agba ọsọ ọzọ.** Maka aha ọ bụla ekpuchiri ekpuchi, ọnụ ụzọ ámá na-enyefe aha faịlụ ọhụrụ na nlele mbugharị na `--must-not-apply`. Ihe nlele ahụ na-ebulite nchekwa data kwalite ya na onye na-agba ọsọ n'ezie, ma ọ bụrụ na onye na-agba ọsọ na-etinye faịlụ ahụ ọzọ (dịka ọmụmaatụ, n'ihi na ntinye ahụ nwere nsụgharị ma ọ bụ aha na-ezighị ezi, ma ọ bụ n'ihi na ntinye ederede nke ọnụ ụzọ agụ `constants.ts` dị iche na TypeScript), ọnụ ụzọ ámá na-ada na `migration renomeada rodaria de novo` ma rịọ gị ka ịlele ntinye ochie na nsụgharị ọhụrụ na aha.

### Ihe Ọnụ Ụzọ Ámá Na-enyocha Megide Isi

Na arịrịọ ịdọrọ na njikọ kwụ n'ahịrị na-agba ọsọ, `npm run check:migration-numbering` na-atụnyere `src/lib/db/migrations/` na diski na otu akwụkwọ ndekọ aha na ngalaba ntọala. Ihe ndabere bụ, n'usoro a: `--base-latest-tag`, `--base <ref>`, mgbanwe `MIGRATION_BASE_REF`, ma ọ bụ, mgbe `GITHUB_EVENT_NAME` bụ `pull_request`, `pull_request_target` ma ọ bụ `merge_group`, nne na nna mbụ nke njikọta, `merge_group.base_sha` nke ihe omume ugwo, ma ọ bụ `git merge-base HEAD origin/$GITHUB_BASE_REF`. N'ime arịrịọ ịdọrọ ma ọ bụ njikọ kwụ n'ahịrị na-agba ọsọ na-enweghị ntọala enwere ike idozi ọnụ ụzọ ámá ahụ ada ada. N'èzí CI na-enweghị `--base` ọ na-ebipụta `comparação com a base: pulada (sem --base)` ma na-amafe iwu ndị a.

`--base-latest-tag` tụnyere mkpado ntọhapụ Kacha ọhụrụ (`vX.Y.Z` n'usoro semver; mkpado suffixed dị ka abalị anaghị agụta) nke dị na akụkọ ihe mere eme nke `HEAD`, nwere otu iwu dị ka `--base`. Ntọhapụ-Green (`scripts/quality/validate-release-green.mjs`) na-agba ọnụ ụzọ ahụ n'ụzọ dị otú a, n'ihi na ntinye na agba ọsọ na-agba ọsọ enweghị ntọala arịrịọ ịdọrọ na njikọ nwere ike ịdaba na-enweghị ọsọ CI ọhụrụ. Na-enweghị mkpado ntọhapụ na akụkọ ihe mere eme ọnụ ụzọ ahụ ada ada; na-agba `git fetch --tags` (na CI, `actions/checkout` na `fetch-depth: 0` na-eweta mkpado).

| Gbanwee na arịrịọ ịdọrọ                                                                                           | Nsonaazụ                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A na-akpọgharị faịlụ nke dị na ntọala, yana ntinye `RENAMED_MIGRATION_COMPATIBILITY`                              | **Ịdọ aka ná ntị** ma ọ bụrụ na ọdịnaya bụ otu, na commutation nlele na-agba ọsọ ọ bụla ọhụrụ timestamp; ọ na-ada ma ọ bụrụ na ọnọdụ ọhụrụ ahụ gbanwere atụmatụ ikpeazụ (megharịa aha ahụ, ma ọ bụ họrọ timestamp ọhụrụ ọzọ ebe ọ na-aga) ma ọ bụ ọ bụrụ na onye na-agba ọsọ ga-etinye faịlụ aha ọzọ na nchekwa data emelitere.** Ọ daa** ọ bụrụ na ọdịnaya gbanwere. |
| A na-akpọgharị faịlụ nke dị na ntọala na-edobe stampụ oge ya (naanị nkọwa na-agbanwe)                             | **Ọ daa** , na ma ọ bụ na-enweghị ntinye: onye na-agba ọsọ ga-etinye ya ọzọ (na ntinye) ma ọ bụ gbanye ya site na nsụgharị (na-enweghị otu). Jiri stampụ oge ọzọ gbakwunyere ntinye ndakọrịta, ma ọ bụ debe aha ahụ.                                                                                                                                                  |
| A na-ehichapụ faịlụ dị na ntọala, ma ọ bụ tinyegharịa aha na-enweghị ntinye                                       | **Ọ daa** , ma faịlụ ahụ ọ nọ na mkpado ntọhapụ ma ọ bụ na ọ nọghị. Iji megharịa ya, weghachite faịlụ na `git checkout <base> -- src/lib/db/migrations/<file>`; ka iweghachite atụmatụ ya, jiri `DROP ... IF EXISTS` tinye njem ọhụrụ.                                                                                                                                |
| Otu faịlụ dị na ntọala nwere ọdịnaya dị iche iche                                                                 | **Ịdọ aka ná ntị** (nkọwa `::warning` na GitHub Actions), na nlele mbugharị na-agba ọsọ. Ọ na-ada ma ọ bụrụ na ndezi gbanwere atụmatụ ikpeazụ, n'ihi na ọdụ data emelitere anaghị etinye faịlụ edeziri ọzọ: tinye mgbanwe ahụ na njem ọhụrụ. Ihe ndezi adịghị emerụ ahụ (okwu, `IF NOT EXISTS`) na-adọ aka ná ntị.                                                    |
| A na-agbakwunye faịlụ akara oge yana akara timestamp na-abụghị nke ọhụrụ karịa nke kacha ọhụrụ nke ntọala         | Na-eme nlele mbugharị, akọwara n'okpuru.                                                                                                                                                                                                                                                                                                                              |
| A na-agbakwunye faịlụ `NNN_` nke ochie yana nọmba dị n'okpuru faịlụ usoro ochie kachasị ọhụrụ nke ntọala ahụ      | **Ọ daa** , ọ bụrụgodị na a na-edezi `KNOWN_GAPS` n'otu arịrịọ ahụ ịdọrọ: usoro ochie a jụrụ oyi, mepụta njem na `npm run db:new-migration`. A na-anabata faịlụ ndị ochie nke dị n'elu nke kachasị ọhụrụ (arịrịọ `release/v*` ruo `main` ).                                                                                                                           |
| Faịlụ anaghị akwụ ụgwọ, dezie ma ọ bụ degharịrị aha nwere nkwupụta `INSERT`, `UPDATE`, `DELETE` ma ọ bụ `REPLACE` | **Ịdọ aka ná ntị** : nlele mbugharị anaghị atụnyere data, yabụ nyochaa ma usoro nchekwa data emelitere na nke ọhụrụ etinye ya na-agbanwe nsonaazụ ya.                                                                                                                                                                                                                 |

Otu ọsọ nke nlele mbugharị na-ekpuchi faịlụ ndị na-adịghị, ndị deziri na ndị degharịrị aha ha ọnụ.

Nlele ntugharị (`scripts/check/migration-commutation.ts`) na-ewulite ọdụ data abụọ nwa oge na ezigbo ụzọ wụnye: an** kwalitere** otu (bọọt na mbugharị isi, wee bugharịa ọzọ n'otu faịlụ ahụ yana mbugharị arịrịọ ndọta) na a** ọhụrụ** otu (otu buut nwere mbugharị arịrịọ ahụ). Ọ na-atụnyere atụmatụ ndị a ga-esi na ya pụta: tebụl na ogidi (na-eleghara usoro kọlụm), UNIQUE / PRIMARY KEY na FOREIGN KEY mgbochi, ederede `CREATE TABLE` nke tebụl ọ bụla (nke na-ekpuchi ihe mgbochi CHECK, nchịkọta, ogidi ndị emepụtara na nhọrọ tebụl), indexes, akpali na echiche. A naghị atụnyere data ahịrị. Ọ bụrụ na ha dakọtara, ọnụ ụzọ ámá na-ebipụta na faịlụ anọghị n'usoro mana ọ na-aga, wee gafee. Ọ bụrụ na ha dị iche, ọnụ ụzọ ámá ahụ na-adaba na ọdịiche dị iche iche na ihe ngosi maka ikpe ahụ: maka faịlụ na-adịghị na ya, megharịa aha ya na `npm run db:new-migration`, nke dị mma n'ihi na faịlụ ahụ ejikọtaghị ya; maka faịlụ isi edeziri, weghachite ọdịnaya nke isi ma tinye mgbanwe na njem ọhụrụ; maka faịlụ akpọgharịrị aha, megharịa aha ọzọ ma ọ bụ họrọ stampụ ọhụrụ ọzọ ebe ọ na-aga, ọ dịghị mgbe otu timestamp nwere aha ọzọ. Ọ bụrụ na ego n'onwe ya enweghị ike ịgba ọsọ, ọnụ ụzọ ámá na-ada na CI na-adọ aka ná ntị na mpaghara. Maka faịlụ ntọala edezigharịrị, a na-eji ọdịnaya ntọala nke faịlụ ahụ wulite nchekwa data ahụ, na buut nke abụọ na-amafe ya n'ihi na edekọlarị ụdị ya. Maka faịlụ akpọgharịrị aha, a na-eji faịlụ ahụ wulite nchekwa data n'okpuru aha ochie ya, na akpụkpọ ụkwụ nke abụọ na-ebugharị ahịrị `_omniroute_migrations` ya site na ntinye ndakọrịta kama ịmegharị ya ọzọ; ọnụ ụzọ ámá na-agafe aha ọhụrụ na `--must-not-apply`, ya mere nlele ahụ ada ada ma ọ bụrụ na akpụkpọ ụkwụ nke abụọ na-etinye ya. Ọ bụrụ na mwepu arịrịọ adọtaghị itinye n'ọrụ n'ụzọ kwalitere, ya bụ, mgbe ọ bụla isi mbugharị (ma ọ ga-adakwa na ntinye ọhụrụ), ọnụ ụzọ ámá na-akọ `migration do PR não aplica` ma rịọ gị ka ị dozie SQL megide atụmatụ nke isi ugbu a; Ọ bụrụ na faịlụ ahụ dabere na mbugharị arịrịọ ndọta ọzọ nwere akara timestamp ọzọ, megharịa aha ya na `npm run db:new-migration`.

Iji mee otu ntụnyere ahụ na mpaghara, gafere ntọala ahụ nke ọma, dịka ọmụmaatụ `npm run check:migration-numbering -- --base origin/<base-branch>`, ma ọ bụ `npm run check:migration-numbering -- --base-latest-tag` iji tụnyere ntọhapụ ọhụrụ.

### Na-atụgharị Mbugharị PR's `NNN` mepere emepe

Arịrịọ ịdọrọ meghere tupu mgba ọkụ ahụ ka nwere ike iburu faịlụ usoro dịka `242_add_widgets.sql`. Ajụrụ nọmba ochie n'elu `241`, yabụ tụgharịa ya tupu ijikọ:

1. **Nyegharịa faịlụ ahụ na generator, na-edobe nkọwa ahụ.** Gbaa `npm run db:new-migration -- <same description>` ka ị nweta aha ọhụrụ, bugharịa SQL n'ime ya, ma hichapụ faịlụ `NNN_` ochie. Nkọwa ga-adịrịrị otu: ntinye ndakọrịta n'okpuru dakọtara na ya.
2. **Tinye ntinye ndakọrịta ma ọ bụrụ na nchekwa data na-adịgide adịgide nwere nọmba ochie.** Ọ bụrụ na nchekwa data ọ bụla echekwara (homolog, a VPS, onye ntinye aka n'onwe ya) ji faịlụ `NNN_` jiri wuo PR, tinye `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` na `RENAMED_MIGRATION_COMPATIBILITY` na `src/lib/db/migrationRunner/constants.ts`. Nke a bụ** achọrọ maka `237` ka `241`** : oghere ndị ahụ ugbu a na-ejide canonical `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` na `241_seen_models.sql`, na na-enweghị ntinye data dị otú ahụ na-amafe njem njem canonical ruo mgbe ebighị ebi ma na-agbagharị onye gbanwere ọzọ. Ọ na-arụkwa ọrụ maka oghere nke na-anọ efu, dị ka `242`, mgbe ebe a na-aga bụ akara oge. Mgbe obi abụọ adịghị ya, tinye ntinye. Ebe ị na-agbakwunye ya na nhazi ahụ adịghị mkpa: mgbe oghere ntinye ntinye ka na-ejide ahịrị na ntinye ọzọ na-apụ (dịka ọmụmaatụ `237` na-ejide ahịrị PR mgbe ahịrị `usage_history_calculated_cost` nke okenye na-echere ịkwaga n'ime `237`), onye na-agba ọsọ na-ahapụ ntinye ahụ chere ruo mgbe oghere ahụ nweere onwe ya. Naanị ezigbo esemokwu, dị ka oghere ejiri n'ahịrị enweghị mmegharị, ma ọ bụ ntinye abụọ na-agbanwe oghere, na-akwụsị buut na `Cannot reconcile ...`.
3. **Debe SQL idem ike** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), n'ihi na mgbanwe mgbanwe nwere ike izute nchekwa data ebe atụmatụ ya dịlarị.
4. **Bugharịa ikpe pụrụ iche nwere igodo ụdị.** Ọ bụrụ na PR gbakwunyere ikpe maka nọmba ochie ya na `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ma ọ bụ na `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), gbanwee igodo na akara ngosi oge ọhụrụ.

`tests/unit/db/codex-fence-migration-rename.test.ts` bụ ihe atụ na-arụ ọrụ nke ule maka mbugharị akpọgharịrị aha.

### Ndaghachi na alaka tupu mgbanwe

Ya adịla mgbe cherry-kpọọ ma ọ bụ bughachi faịlụ `YYYYMMDDHHMMSS_` n'alaka na-ebu ụzọ gbanwee (dịka ọmụmaatụ alaka `release/v*` ochie). Onye na-agba ọsọ ebe ahụ na-ahazi aha faịlụ dị ka ederede, yabụ faịlụ nwere akara oge ga-aga n'etiti `201_` na `202_` na nchekwa data ọhụrụ, ọnụ ụzọ ochie ebe ahụ aghọtaghị prefixes ọnụọgụ iri na anọ. Na ngalaba dị otú ahụ, dee mgbanwe dịka faịlụ `NNN_` nke alaka ahụ na-esote, idempotent, ya mere ọ bụ enweghị-op mgbe ụdị timestamped rutere ma emechaa.

### Ka Mbugharị na-agba ọsọ

Na mmalite, `migrationRunner.ts`:

1. Na-emepụta tebụl `_omniroute_migrations` ma ọ bụrụ na ọ dịghị
2. Ajuju maka mbugharị etinyegoro
3. Na-etinye mbugharị ọhụrụ ọ bụla n'usoro, nke ọ bụla na azụmahịa
4. Na-edekọ mkpagharị ọ bụla etinyere ya na timestamp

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

### Enweghị ike

Mbugharị ga-abụ** ike** — na-agba ha ugboro abụọ kwesịrị ịbụ enweghị-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Jiri nkeji okwu `IF NOT EXISTS`, `IF EXISTS`, na `OR IGNORE` / `OR REPLACE` mee ihe.

### Na-agbakwụnye Mbugharị Ọhụrụ

1. **Mepụta faịlụ na generator** : `npm run db:new-migration -- <description>` (dịka ọmụmaatụ `npm run db:new-migration -- add combo priority`). Ọ na-eji oge UTC dị ugbu a na isi okwu na-ede `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql`, na-aga n'ihu otu nkeji ma ọ bụrụ na ewere akara oge ahụ, ọ nweghịkwa idegharị faịlụ. Ejikwala aka were nọmba nọmba.
2. **Jiri nchekwa DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Mejupụta data nke ọma** : jiri `UPDATE ... WHERE ...` jikwaa ahịrị ndị dị adị
4. **Lelee usoro na ịkpọ aha** : `npm run test:migrations:fresh` (mbugharị niile na nchekwa data efu) na `npm run check:migration-numbering`. Nko husky pre-commit na-agba `check:migration-numbering` n'onwe ya mgbe mmebe nke faịlụ n'okpuru `src/lib/db/migrations/`, yabụ aha ejiri aka họrọ ma ọ bụ nke emebere nke ọma (dịka ọmụmaatụ `242_x.sql`) daa n'ime ime obodo na otu ozi CI. nko a na-enyocha aha, oyiri na usoro `001`-`241` oyi kpọnwụrụ naanị; ntụnyere na ntọala PR (wepụrụ, nyegharịa aha ma ọ bụ na-enweghị usoro) ka na-aga n'ihu na CI
5. **Nwalee na otu** : ọ dịghị mgbe ọ bụla na-agba ọsọ na-anwaleghị migrations na mmepụta
6. **Tebụl emepụtara na koodu chọkwara mbugharị** : ma ọ bụrụ na modul na-emepụtakwa tebụl dị umengwụ (`CREATE TABLE IF NOT EXISTS`, nke a na-edebe dị ka ụzọ ọgwụgwọ onwe ya), ịkwaga ga-eji otu DDL mee ya. Ma ọ bụghị ya, nrụnye dị ọcha na nrụnye kwalitere na-ejedebe na atụmatụ dị iche iche, dabere ma ụzọ koodu ahụ na-aga. `tests/unit/db/lazy-table-migration-guard.test.ts` na-enyocha `src/` na `open-sse/` wee daa na `CREATE` umengwụ na-enweghị mbugharị (#20557). Ọmụmaatụ: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Ọmụmaatụ:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Mgbanwe na-adaghachi azụ-anaghị ekwekọ** (dịka ọmụmaatụ, idobe kọlụm) dị aghụghọ. OmniRoute na-akwado NOT wedata — ozugbo etinyere mbugharị, mgbanwe schema na-adịgide adịgide. Mee atụmatụ ya.

---

## Izo ya ezo na ezumike

A na-ezobe mpaghara ndị nwere mmetụta (igodo API, akara OAuth, eriri njikọ) na iji izu ike.**AES-256-GCM** .

### Ka o si arụ ọrụ

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Ebe eji ya

- `provider_connections.api_key` — ezoro ezo na ọkwa ngwa
- `provider_connections.access_token`, `refresh_token`, `id_token` — ezoro ezo na ọkwa ngwa
- ndenye `key_value` nwere `namespace = "secrets"` — ezoro ezo na ọkwa ngwa
- `proxy_registry.password` — ezoro ezo na ọkwa ngwa
- `webhooks.secret` — ezoro ezo na ọkwa ngwa (a na-eji igodo mbinye aka webụ)

A na-ezobe okwuntughe proxy na nzuzo webụ mgbe ejiri `STORAGE_ENCRYPTION_KEY` setịpụ chekwaa ha. A naghị edegharị ahịrị ndị echekwara tupu edobe igodo ahụ na mmalite: ha na-anọ n'edemede edoghị anya ruo mgbe edezigharịrị ma chekwaa ọzọ, ma ha na-aga n'ihu na-arụ ọrụ ugbu a. Iji zoo ahiri ochie, mepee proxy ma ọ bụ webhook na dashboard wee chekwaa ya ọzọ.

### Igodo nzuzo

Isi igodo ezoro ezo site na a** okwu ngafe** (set site `STORAGE_ENCRYPTION_KEY` env var) na a** nnu** (echekwara na DB). Ha abụọ a chọrọ iji decrypt data.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Dị oke egwu** : Itufu igodo ezoro ezo pụtara ịhapụ ịnweta data niile ezoro ezo.** Kwado igodo ahụ iche na nchekwa data** .

### Gịnị bụ NOT ezoro ezo

Maka ebumnuche arụmọrụ, a na-echekwa ihe ndị a na ederede doro anya:

- Aha ngosi ndị na-eweta
- Nkọwa ụdị (ọha adịlarị)
- Iwu nhazi ụzọ
- Ndekọ ojiji (enweghị PII)

---

## Ihe Ị Kwesịrị Ịma Banyere Izo Ozi (v3.8.16+)

OmniRoute na-eji **`migrateLegacyEncryptedString()`** ejikwa usoro izo ozi abụọ n'ụzọ na-enweghị onye ọrụ ịhụ mgbanwe:

- **Nke ochie** (tupu v3.5.0): “izo ozi” dabere na XOR (ọ bụghị ezigbo kriptografi)
- **Nke ugbu a**: AES-256-GCM nwere IV kwesịrị ekwesị na mkpado nkwado izi ezi

Ngwa enyemaka mbugharị ahụ na-achọpụta usoro ochie ahụ ma jiri usoro ọhụrụ zochie data ahụ ọzọ mgbe mbụ a gụrụ ya. Nke a pụtara na ị nwere ike imelite ọdụ data ochie n’efughị ozi nzere.

---

## Ebe Nchekwa Ọgụgụ

Maka data a na-agụ ugboro ugboro (ụdị, ndị na-eweta ọrụ, ntọala), `readCache.ts` na-enye **ebe nchekwa dị n'ime memori**:

```ts
// A na-echekwa ya mgbe usoro malitere, a na-akagbu ya mgbe e dere ihe
const providers = await getCachedProviders(); // Ọsọ, dị n'ime memori
const fresh = await listProviders(); // Nwayọ, na-agakwuru DB
```

| Ihe e debere na cache  | Igodo cache    | TTL                 |
| ---------------------- | -------------- | ------------------- |
| `models`               | `models:v1`    | Ruo mgbe e dere ihe |
| `provider_connections` | `providers:v1` | Ruo mgbe e dere ihe |
| `settings`             | `settings:v1`  | Ruo mgbe e dere ihe |
| `combos`               | `combos:v1`    | Ruo mgbe e dere ihe |

A na-akagbu cache mgbe ọ bụla e dere ihe na tebụl kwekọrọ na ya.

---

## Ndabere na Iweghachite

### Ndabere akwụkwọ ntuziaka

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Faịlụ ndabere gụnyere:

- Tebụl DB niile (nke edobere ruo JSON)
- Ihe ndekọ ndekọ oku (base64-encoded, nhọrọ)
- Ntọala + nzuzo (ezoro ezo)
- Nhazi ngwa mgbakwunye

### Weghachite

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Ịdọ aka ná ntị** : Iweghachi na-edegharị DB dum. Kwụsị ndị ahịa na usoro ọ bụla ọzọ site na iji ndekọ data a, gụnyere oge nọrọ na njikere, tupu ịmalite iweghachite ma ọ bụ mbubata ndabere SQLite. Debe usoro ndị ahụ ruo mgbe arụ ọrụ zuru oke.

Mweghachi n'ịntanetị (`POST /api/db-backups`) na SQLite mbubata (`POST /api/db-backups/import`) weghachi HTTP 409 ma ọ bụrụ na ha achọpụta njikọ ọzọ site na iji nchekwa data SQLite nwa afọ na ọnọdụ WAL (dere-n'ihu log). Nke a bụ nlele mbọ kacha mma, ọ bụghị mkpọchi pụrụ iche n'ofe nnọchi faịlụ. Ọ nwere ike tufuo usoro meghere faịlụ ahụ mana o mebeghị nkwupụta SQL mbụ ya, ma ọ bụ nke mepere faịlụ ahụ mgbe nlele ikpeazụ gasịrị. Ọ dịghị maka faịlụ ndị na-abụghị WAL ma ọ bụ ọkwọ ụgbọala `sql.js`. Mweghachi ma ọ bụ mbubata na-aga nke ọma abụghị ihe akaebe na a kwụsịrị usoro ndị ọzọ.

### Ndabere akpaghị aka

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

A na-eme usoro ihe nkesa-n'akụkụ nkesa site na ọrụ ndabere nke na-etinye akara sekọnd 30 ọ bụla (ndabere) ma na-enyocha okwu cron megide oge nkesa mpaghara.

| Na-agbanwe agbanwe                          | Ọdabara | Nkọwa                                                                                                                   |
| ------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Tinye akara na nkeji na ms (min `5000`). Ga-adị mkpụmkpụ karịa 60s iji rute ntụkwasị obi n'ime nkeji cron dabara adaba. |

### SQLite Hot ndabere

Maka nkwado ndabere oge efu nke DB dị ndụ:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Nke a na-eji SQLite's online ndabere API — safe na-agba ọsọ mgbe OmniRoute na-agba ọsọ.

---

## Ntugharị arụmọrụ

### WAL Mode

agbanyere WAL na ndabara. Maka ibu ọrụ ederede dị elu, tụlee:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute anaghị edobe `journal_size_limit`. Ebe nleba anya na-ebuga okpokolo agba WAL n'ime faịlụ bụ isi, mana faịlụ WAL na-edobe nha ya kacha ukwuu. Onye nche `OMNIROUTE_WAL_GUARD_MAX_MB` na-adọ aka ná ntị ma na-agba ọsọ `wal_checkpoint(RESTART)`, nke ọ na-awụpụ mgbe nlele ahụike, `VACUUM` ma ọ bụ onye na-agụ akwụkwọ nwere faịlụ na-emeghe; ọ bụghị okpu nke nha disk.

### Index

Ndekọ mkpịsị ugodi maka arụmọrụ (nke mbugharị mebere na akpaghị aka):

- `idx_models_provider` — ihe nleba anya nke onye na-eweta ya
- `idx_combo_targets_combo_id` — combo ebumnuche mgbasawanye
- `idx_usage_history_api_key_timestamp` — ojiji nyocha
- `idx_quota_snapshots_api_key_window` — nsochi oke
- `idx_call_logs_timestamp` — ajụjụ ndekọ oku

Ka ịgbakwunye ndeksi ọhụrụ, mepụta mbugharị:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Ebe nchekwa-Mapped I/O

Maka nnukwu ọdụ data (> 10GB), enwere ike gbanwee maapụ ebe nchekwa site na SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Mgbakọ

Ihe atụ OmniRoute na-eme ogologo oge na-erite uru site na `VACUUM` mgbe ụfọdụ:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Na-agba ọsọ kwa ọnwa n'oge windo ndị nwere obere okporo ụzọ. (ụdị WAL na-ebelata mkpa ahụ, mana ọ naghị ewepụ ya.)

Ihe nkesa na-agbakwa `VACUUM` n'onwe ya, na nhazi ibe nke nchekwa ma ọ bụ site na bọtịnụ ya (`src/lib/db/vacuumScheduler.ts`). `VACUUM` zuru ezu na-agba ọsọ na usoro nwatakịrị, ya mere arịrịọ na `/healthz` na-arụ ọrụ, mana SQLite na-ejide mkpọchi ederede ruo mgbe ọ kwụsịrị:** na-ede ada n'oge** , gụnyere akụkọ ojiji, ndekọ arịrịọ na ntọala. N'ihi ya:

- A na-echekwa nzere eweghachitere, iji oke akara akara, mmefu mmefu ego yana nkwụsị ma ọ bụ njehie ikpeazụ nke akaụntụ mgbe `VACUUM` kwụsịrị. Ruo mgbe ahụ oke anaghị agụta ojiji ahụ, yana akaụntụ jụrụ otu arịrịọ nwere ike ịnwale ọzọ site na nke ọzọ.
- Oke USD kwa-igodo gụọ akụkọ ojiji. A na-anwalegharị ihe odide ya maka ihe dị ka sekọnd 30 wee daa, yabụ ọtụtụ ojiji sitere na ogologo `VACUUM` anaghị agụta ha.
- Ejighị akaụntụ ma ọ bụ igodo API ikpeazụ, ntụtụ mmekọ na ihe nlereanya a na-eji mee ihe na nnọkọ, ya mere round-robin nwere ike iburu otu akaụntụ ahụ ọzọ.
- Mgbe `401` gasịrị, arịrịọ na-echere ihe ruru 30 sekọnd maka `VACUUM` tupu ọ nwaa akaụntụ ọzọ.
- Arịrịọ nke na-ejide ụgwọ mgbazinye naanị njikọ ada ada, n'ihi na enweghị ike ịlele mgbazinye ahụ.
- A na-ejide azụ azụ OAuth n'oge `VACUUM`, n'ihi na ụfọdụ ndị na-enye ihe na-anabata akara ngosi ume ọhụrụ ọ bụla naanị otu ugboro na nke ọhụrụ enweghị ike ịchekwa ya. Akaụntụ nke ohere ịnweta ya kubie ume ka ọ dị ugbu a enweghị ike iji ya ruo mgbe `VACUUM` kwụsịrị.
- A kwụsịrị `VACUUM` mgbe awa 24 gachara. SQLite wee tụfuo nrụgharị akụkụ ahụ.
- Na nchekwa data nke 128 MiB ma ọ bụ karịa usoro ahụ anaghị amalite `VACUUM` zuru ezu. Ọ na-edekọ ịdọ aka ná ntị wee hapụ arịrịọ ahụ ka ọ nọrọ. Malite ya site na ibe Nchekwa na windo dị jụụ, ma ọ bụ mee ya na-anọghị n'ịntanetị na ihe nkesa kwụsịrị, nke na-efunahụ ọ dịghị ede. Ibe ahụ na-arịọ maka nkwenye mbụ.
- Ebe nchekwa data nke adịlarị `auto_vacuum = INCREMENTAL`, na-enweghị ọnọdụ ọzọ echekwara, ọ dịghị mkpa `VACUUM` zuru ezu; usoro nhazi ahụ na-eweghachite batch nke ibe n'oke ọ bụla.
- Ịchekwa ụdị `auto_vacuum` dị iche anaghị ewughachi faịlụ ahụ. A na-edekọ mgbanwe ahụ ma tinye ya na `VACUUM` na-esote; ruo mgbe ahụ ibe nchekwa na-egosi ọnọdụ faịlụ ka na-eji. Ka ịgbanwee nnukwu nchekwa data na-anọghị n'ịntanetị:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- A na-etinye nha ibe ọhụrụ na nchekwa naanị n'okpuru 128 MiB.

Nye ohere diski efu ihe dị ka okpukpu abụọ nke nchekwa data, maka nnomi SQLite nwa oge yana WAL.

---

## Nyocha ahụike

`src/lib/db/healthCheck.ts` na-enye** Nchọpụta ahụike ọkwa ọkwa DB** :

Ngwaa abụọ a chọrọ nyocha (`401` ma ọ bụghị). `GET` nchoputa naanị; `POST` na-agba otu nlele ahụ site na ịgbanyere `autoRepair`.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Nzaghachi bụ `DbHealthCheckResult` mepụtara `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Ubi               | Pụtara                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` mgbe `issues` tọgbọ chakoo. `driver` anaghị emetụta ya.                                                                                    |
| `issues[].type`   | Otu n'ime `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                        |
| `repairedCount`   | Ahịrị arụziri n'oge ọsọ a; mgbe `0` mgbe `autoRepair` bụ ụgha.                                                                                    |
| `backupCreated`   | Ma ọ bụ nkwado ndabere na mpaghara ewepụtara tupu arụkwa ya.                                                                                      |
| `checkedAt`       | ISO timestamp na-ekekọrịta site na ọsọ na site na ndetu mmezi ọ bụla ọ na-ede.                                                                    |
| `driver.name`     | SQLite ọkwọ ụgbọ ala na-eje ozi nchekwa data enyochala.                                                                                           |
| `driver.degraded` | `true` mgbe edere anaghị akwado ya site na faịlụ nchekwa data — `sql.js` WASM fallback (nnọgidesi ike na faịlụ dum) ma ọ bụ nchekwa data nchekwa. |

Otu ugwo a na-eweghachi site na ngwa `omniroute_db_health_check` MCP.

Nlele nlele ahụ na-agbakwa na mmalite yana, na ndabara, kwa awa 6 ọ bụla. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` na-agbanwe oge; `0` na-atụgharị nlele oge oge. Ewezuga na mmalite na nchekwa data n'okpuru 128 MiB, ọ na-agba ọsọ na usoro nwatakịrị ma kwụsị mgbe nkeji 30 gasịrị. Ndaghachi azụ `sql.js` na nchekwa data nchekwa enweghị usoro ụmụaka: n'ebe ahụ nlele na-egbochi ihe nkesa na enweghị oke oge. A na-enyocha nchekwa data `sql.js` nke nha ọ bụla tupu arịrịọ nke mbụ, belụsọ na agbanyere `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED`. Ndekọ ndekọ ahụ na-egosi mmalite, nha nchekwa data, ogologo oge na okwu ọ bụla achọtara. Ajụ iweghachite ndabere mgbe nlele ma ọ bụ `VACUUM` na-agba ọsọ.

Gbaa `PRAGMA integrity_check` ka ịchọpụta nrụrụ aka:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Ọ bụrụ na ọ na-eweghachi ihe ọ bụla ọzọ karịa `ok`,** kwụsị iji nchekwa data ozugbo** ma weghachite site na nkwado ndabere.

---

## Iweghachite Ọdachi

### Ihe atụ 1: faịlụ WAL

Faịlụ `-wal` na-efu mana `-shm` na isi DB adịghị:

```bash
# Recovers automatically on next open
omniroute
```

Ọ bụrụ na SQLite enweghị ike weghachite onwe ya:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Ihe dị n'ọnọdụ 2: Faịlụ DB mebiri emebi

Mgbe OmniRoute enweghị ike ịgụ `storage.sqlite`, ọ na-akpọgharị faịlụ ahụ ka ọ bụrụ `storage.sqlite.probe-failed-<timestamp>`, kwụsị imeghe nchekwa data, na aha faịlụ na njehie ahụ. Ọ dịghị ihe na-ehichapụ, na ọ dịghị ihe nchekwa data na-ewere ọnọdụ ya.

Ọ bụrụ na ị nwere nkwado ndabere na mpaghara `omniroute backup create` ma ọ bụ `omniroute backup auto enable`, kwụsị OmniRoute wee weghachi ya:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Ma ọ bụghị ya, jiri otu n'ime mbipụta akpaka nke ihe nkesa na-edobere na `db_backups/`. Njehie ahụ na-akpọ nke kachasị ọhụrụ nke mepere ma nwee data. Na OmniRoute kwụsịrị:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Debe faịlụ `storage.sqlite.probe-failed-*` ruo mgbe ịlelela data gị. Iji malite na nchekwa data efu kama, bugharịa faịlụ ahụ na nchekwa ọzọ wee malite OmniRoute.

`omniroute sync pull [outPath]` na-ebudata ebe nchekwa `.tar.gz` zuru ezu site na sava na-agba ọsọ (`GET /api/db-backups/exportAll`, nzere onye ọrụ chọrọ); ọ dịghị eweghachi ihe ọ bụla.

### Ihe atụ nke 3: Igodo nzuzo furu efu

**Enweghị mgbake ga-ekwe omume** enweghị igodo. Enweghị ike ịgụpụta mpaghara ezoro ezo. Tinyegharịa ndị na-eweta niile na aka jiri nzere ọhụrụ.

> **Mbelata** : Na-akwado igodo ezoro ezo mgbe ọ bụla iche, dị mma na njikwa okwuntughe ma ọ bụ KMS.

### Ihe atụ 4: Disk zuru ezu

SQLite ga-eweghachite mperi `SQLITE_FULL`. Oghere diski efu, wee:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Ọrụ nkịtị

### Nyochaa Tebụl

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Gụọ ahịrị na tebụl niile

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Tọgharịa (Hichapụ) Data niile

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Maka a** nhọrọ** tọgharịa (dobe ndị na-eweta ya, hichapụ ojiji):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Mbupu Otu Tebụl

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Nchọpụta na Ndozi Nsogbu

### "Akpọchiela nchekwa data"

Usoro ọzọ jidere mkpọchi ide ihe. Mee otu n'ime ndị a:

- Chere ka usoro nke ọzọ rụchaa (lelee `lsof | grep storage.sqlite`)
- Kwụsị usoro nke ọzọ
- Ọ bụrụ na ọ na-adịgide, malitegharịa OmniRoute

### "Mmachi igodo mba ọzọ dara"

Modul ngalaba na-emebi iguzosi ike n'ezi ihe nke njikọ. Lelee:

- Ahịrị ndị na-enweghị njikọ n'ime tebụl ndị dabere na ha
- Nhichapụ na-agbaso ibe ha nke na-agbasaghị
- Mbugharị e mere n'oge na-adịbeghị anya nke gbanwere igodo mba ọzọ

Mee `PRAGMA foreign_key_check;` iji chọta mmebi ndị ahụ.

### "Nchekwa ebe nchekwa agwụla"

I/O SQLite e kenyere na ebe nchekwa agafela oke OS. Belata ya site na pragma SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB kama 256MB
```

Ma ọ bụ gbanyụọ ya:

```sql
PRAGMA mmap_size = 0;
```

### "Mbugharị dara mgbe ọ ruru ọkara"

Mbugharị ahụ gara n'ime azụmahịa, ya mere o kwesịrị ịlaghachi n'ọnọdụ mbụ. Ọ bụrụ na ọ laghachighị:

1. **Kwụsị OmniRoute** (gbochie mbọ ndị ọzọ)
2. **Lelee ọnọdụ DB** site na iji `sqlite3`
3. **Jiri aka dozie** mbugharị ahụ na-ezughị ezu
4. **Malitegharịa** OmniRoute (a ga-anwa mbugharị ahụ ọzọ)

Iji gbochie nke a, buru ụzọ nwalee mbugharị mgbe niile na otu oyiri.

---

## Hụkwa

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — tebụl ojiji
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — nlekọta ahụike
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — ntọhapụ eruba
- Isi mmalite: `src/lib/db/`
