# Database Schema & Operations Guide (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute**SQLite pẹlu WAL akọọlẹ** bi awọn jc re itaja, pẹlu**AES-256-GCM** ìsekóòdù ni isinmi fun kókó aaye. Itọsọna yii ni wiwa eto, awọn ijira, backup/recovery, ati awọn iwe ṣiṣe ṣiṣe.

**Awọn orisun:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (awọn tabili ipilẹ)
- `src/lib/db/migrationRunner.ts` — versioned migrations
- `src/lib/db/migrations/` — ti ikede SQL awọn faili
- `src/lib/db/encryption.ts` — ìsekóòdù olùrànlọwọ
- `src/lib/db/backup.ts` — afẹyinti export/import
- `src/lib/db/healthCheck.ts` — ilera aisan

---

## Kí nìdí tí a fi yan SQLite?

OmniRoute yan SQLite dípò PostgreSQL/MySQL fún ọ̀pọ̀ ìdí:

| Kókó         | SQLite                              | PostgreSQL                            |
| ------------ | ----------------------------------- | ------------------------------------- |
| **Ìmúṣiṣẹ́**  | Ó wà nínú ètò — kò nílò olupin ọ̀tọ̀  | Ó nílò ìṣètò olupin                   |
| **Ìfipamọ́**  | Ní ipele ohun èlò (AES-256-GCM)     | TDE tó wà nínú rẹ̀                     |
| **Ìṣiṣẹ́**    | Yára fún ẹrù iṣẹ́ kékeré/alábọ̀ọ́dé    | Dára jù fún ọ̀pọ̀lọpọ̀ ìkọ̀wé lẹ́ẹ̀kan náà  |
| **Ìṣiṣẹ́pọ̀**  | Ipò WAL ń gba kíkà lẹ́ẹ̀kan náà láàyè | MVCC kíkún                            |
| **Àfẹ́yìntì** | Ìdàkọ fáìlì kan ṣoṣo                | `pg_dump` tàbí àwòrán-ìpamọ́ ètò fáìlì |
| **Ìlò**      | Fífìdí rẹ̀ múlẹ̀ fún aṣàmúlò kọ̀ọ̀kan   | SaaS olùgbé-ọ̀pọ̀                       |

Fún àwọn ìmúṣiṣẹ́ **aṣàmúlò kan, instance kan** (èyí tí ó jẹ́ ìlò pàtàkì OmniRoute), SQLite rọrùn sí i, ó sì yára sí i.

### Ìkọ̀wé Àkọsílẹ̀ WAL

`core.ts` ṣí ibi ìpamọ́ dátà náà pẹ̀lú **ipò WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL ń gba **kíkà lẹ́ẹ̀kan náà** láàyè nígbà ìkọ̀wé — èyí ṣe pàtàkì fún dashboard, tó ń ṣe ìbéèrè nígbà tí a ń ṣe àkọsílẹ̀ àwọn ìbéèrè.

Ìwọ̀n cache àkọ́kọ́ jẹ́ **65,536 KiB (64 MiB)**. SQLite ń túmọ̀
`cache_size` tí ó jẹ́ òdì gẹ́gẹ́ bí ààlà òkè ìsúnmọ́ ní KiB, ó sì ń pín àwọn ojú-ewé bí a ṣe nílò wọn.
**Ètò > Ètò àti Ìpamọ́ > Ìwọ̀n Cache** ń gba àwọn iye odidi láti **1 sí
1,000,000 KiB**; fífi ètò náà pamọ́ máa lò ó fún ìsopọ̀ ibi ìpamọ́ dátà tó ń ṣiṣẹ́,
OmniRoute sì máa mú iye tí a ti fi pamọ́ padà nígbà ìbẹ̀rẹ̀.

---

## Ibi tí Ibi Ìpamọ́ Dátà Wà

Fáìlì SQLite náà wà ní:

| OS      | Ọ̀nà                                                         |
| ------- | ----------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                               |
| macOS   | `~/.omniroute/storage.sqlite`                               |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                   |
| Docker  | `/app/data/storage.sqlite` (a lè ṣètò rẹ̀ nípasẹ̀ `DATA_DIR`) |

Àwọn fáìlì alábàákẹ́gbẹ́:

- `storage.sqlite-wal` — àkọsílẹ̀ ìkọ̀wé ṣáájú
- `storage.sqlite-shm` — fáìlì ìrántí alájọpín
- `call_logs/` — àwọn ohun èlò payload ìbéèrè (tí a bá mú un ṣiṣẹ́)

**Yí ibi náà padà:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Ašẹ Module Architecture

OmniRoute's database koodu ngbe ni oke-ipele TypeScript module ni `src/lib/db/`. Modulu agbegbe kọọkan:

- Ti o ni ọkan tabi diẹ ẹ sii pato tabili
- Awọn okeere ti tẹ awọn iṣẹ CRUD
- Kò fọwọkan miiran module ká tabili
- Nlo `getDbInstance()` lati `core.ts` lati wọle si DB naa

### Top-Level DB Modules

Ni isalẹ ni a iṣapẹẹrẹ ti mojuto modulu; wo itọsọna `src/lib/db/` fun atokọ pipe:

| Modulu                  | Awọn tabili                                                    | Ojuse                                                                                  |
| ----------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | iforukọsilẹ bọtini olupese OAuth/API ati awọn iwe-ẹri                                  |
| `models.ts`             | `key_value` (data awoṣe)                                       | Awọn asọye awoṣe, awọn agbara, idiyele                                                 |
| `combos.ts`             | `combos`                                                       | Konbo afisona configs ati ibere                                                        |
| `apiKeys.ts`            | `api_keys`                                                     | igbesi aye bọtini API, awọn aaye, ipasẹ ipin                                           |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Iṣeto eto ati ibi ipamọ KV pinpin                                                      |
| `backup.ts`             | —                                                              | Afẹyinti export/import                                                                 |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Awọn atunto aṣoju ati awọn ofin ipa-ọna                                                |
| `prompts.ts`            | `prompt_templates`                                             | Awọn awoṣe kiakia ti a tun lo, ti ikede                                                |
| `webhooks.ts`           | `webhooks`                                                     | Awọn ṣiṣe alabapin webhook ti o ṣakoso iṣẹlẹ ati awọn akọọlẹ                           |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Gbigbasilẹ iṣayẹwo fun-kọọkan (aṣayan, iwọn didun giga)                                |
| `domainState.ts`        | `domain_*`                                                     | Awọn iṣuna owo agbegbe, awọn fifọ iyika, awọn titiipa, awọn ẹwọn ipadabọ, itan idiyele |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Awọn bọtini API ti a ṣe funfun fun MCP/A2A                                             |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Lilo ipin-itan                                                                         |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Awọn awoṣe maapu lati kopọ awọn aiyipada                                               |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-pato ipo itẹramọṣẹ                                                                 |
| `encryption.ts`         | —                                                              | Awọn oluranlọwọ fun awọn aaye encrypting/decrypting                                    |
| `readCache.ts`          | —                                                              | Kaṣe iranti-iranti fun awọn ops ti o wuwo                                              |
| `secrets.ts`            | `key_value` (awọn titẹ sii ti paroko)                          | Ti paroko ipamọ ipamọ                                                                  |
| `stateReset.ts`         | —                                                              | Wipe/reset DB ipinle fun igbeyewo                                                      |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Ipilẹ akoko fun handoff oluranlowo                                                     |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Titele lilo                                                                            |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | atunto funmorawon                                                                      |

### Module aala

Ofin ayaworan pataki kan:** modulu ko wọle si kọọkan miiran ká tabili taara** . Lati ṣiṣẹ pẹlu data module miiran, gbe iṣẹ naa wọle lati inu module yẹn.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Ofin yii ni imuse nipasẹ atunyẹwo koodu — ko si ayẹwo aimi, ṣugbọn awọn irufin jẹ aami.

---

## Eto ipilẹ

`core.ts` n ṣalaye awọn tabili ipilẹ ni `SCHEMA_SQL` ati ṣẹda wọn nigbati o ṣii ibi ipamọ data, ṣaaju ki awọn iṣiwa to ṣiṣẹ. Iṣilọ `001_initial_schema.sql` nitorina ni igbasilẹ bi a ti lo tẹlẹ.

### mojuto Tables

| Tabili                     | Idi                                    | Awọn ọwọn bọtini                                                        |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Awọn iwe-ẹri olupese (ti paroko)       | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Alaye ipa ọna olupese                  | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Gbogbogbo KV itaja                     | `namespace`, `key`, `value`                                             |
| `combos`                   | Awọn itumọ konbo ipa-ọna               | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | awọn bọtini API fun ẹnu-ọna            | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Awọn metadata aaye data                | `key`, `value`                                                          |
| `usage_history`            | Beere awọn igbasilẹ lilo               | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Beere awọn fifuye isanwo & awọn idahun | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Aṣoju ìbéèrè àkọọlẹ                    | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Awoṣe-si-olupese dè                    | `model`, `chain`                                                        |
| `domain_budgets`           | Fun-ašẹ inawo inawo                    | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Itan atunto isuna                      | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Titọpa iye owo-ašẹ fun-ašẹ             | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Iwọn-ašẹ ipo-ipin                      | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Circuit fifọ ipinle fun domain         | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM idahun kaṣe                        | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Awọn aworan iwoye ipin itan            | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API bọtini awọn awoṣe                  | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Awọn tabili afikun (fikun nipasẹ awọn iṣikiri nigbamii)

Awọn iṣiwa ti o tẹle fi awọn tabili kun bii:

- `cli_tool_state` (ijira 011) — CLI ipinle
- `mcp_*` tabili — MCP se ayewo
- `a2a_*` tabili — A2A ipinle iṣẹ-ṣiṣe
- `usage_*` tabili — ipasẹ lilo
- `plugin_*` tabili — itanna eto
- `skill_executions` — olorijori ipaniyan itan
- `memory_*` tabili — iranti eto
- `compression_*` tabili — funmorawon eto
- `webhook_*` tabili — webhook ifijiṣẹ log
- `acp_*` tabili — Agent Client Protocol
- `oneproxy_*` tabili — 1aṣoju ọjà
- `proxy_assignments` — aṣoju dopin abuda
- `detailed_call_artifacts` — ipe log artifacts metadata
- `quota_alert_history` — kota gbigbọn se ayewo
- `command_code_auth_sessions` — Òfin koodu OAuth igba

Akojọ kikun ti awọn tabili wa ni `src/lib/db/migrations/`.

---

## Awọn aṣikiri

OmniRoute** versioned, idempotent migrations** ninu `src/lib/db/migrations/`. Iṣilọ kọọkan jẹ faili SQL kan. Awọn ọna kika orukọ meji wa papọ; ẹya ti o gbasilẹ ni `_omniroute_migrations` ni ìpele nomba.

### Migration Name

| Ọna kika                                              | Apeere                               | Ti a lo fun                                                                                                                                           |
| ----------------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (gangan awọn nọmba 3)           | `241_seen_models.sql`                | Atijọ jara `001`–`241`. Didi nigbati ọna kika timestamp ba de (`240` ati `241` ni a dapọ ṣaaju ki o to): ko si faili titun ti o gba nọmba lẹsẹsẹ kan. |
| `YYYYMMDDHHMMSS_description.sql` (awọn nọmba 14, UTC) | `20261113120000_add_usage_index.sql` | Gbogbo ijira ti a ṣẹda lati 2026-11-13 lori.                                                                                                          |

Kini idi ti iyipada: pẹlu awọn nọmba lẹsẹsẹ, PRs ti o jọra mu nọmba kanna ti o tẹle ati pe gbogbo ṣugbọn ọkan ni lati tun nọmba ṣaaju ki o to dapọ. A UTC timestamp fun kọọkan PR awọn oniwe-ara version.

Awọn ofin fun ọna kika timestamp (ti fi agbara mu nipasẹ `npm run check:migration-numbering`, ti a pin pẹlu olupilẹṣẹ ni `scripts/check/lib/migrationNaming.mjs`):

- Awọn timestamp jẹ ọjọ ati akoko UTC gidi kan, ko ṣaju `20261113000000` ati pe ko ju iṣẹju mẹwa 10 lọ ni ọjọ iwaju.
- Apejuwe naa jẹ `snake_case` kekere ti o bẹrẹ pẹlu lẹta kan (`a-z`, `0-9`, `_` kan laarin awọn ọrọ), ni pupọ julọ awọn ohun kikọ 80.
- Awọn faili meji pẹlu aami-akoko kanna jẹ ẹda-ẹda.
- Ofin ti ko si aafo kan nikan si jara atijọ: gbogbo nọmba lati `001` si `241` gbọdọ wa, ayafi awọn ela ti a mọ `026`, `055` ati `121`. Piparẹ `241` (tabi eyikeyi faili atijọ) kuna ẹnu-bode naa. `001` ati `241` ko le ṣe afikun si akojọ iyọọda `KNOWN_GAPS`. Awọn faili ti o ni akoko ko ṣẹda aafo kan.
- Gbogbo titẹ sii ni `src/lib/db/migrations/` gbọdọ jẹ faili deede pẹlu orukọ `.sql` kekere kekere ti o wulo. Liana kan, symlink kan, faili `.SQL` tabi `.sql.bak`, faili ti o farapamọ tabi orukọ kan ti o ni aaye kan kuna ẹnu-bode naa, nitori olusare yoo fo ni idakẹjẹ tabi jamba ni bata.

**Waye ibere.** Olusare naa ṣe iyatọ nipasẹ iye nomba ti ìpele, kii ṣe nipasẹ ọrọ: `001` atijọ – awọn faili `241` akọkọ, lẹhinna awọn faili ti o ni aami akoko ni ilana akoko, lẹhinna eyikeyi awọn ilana ti a fi orukọ silẹ ti a forukọsilẹ pẹlu `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (awọn ẹya bii `ee-001`). Iṣilọ isunmọtosi jẹ eyikeyi faili ti ẹya rẹ ko si ni `_omniroute_migrations`, nitorina iṣiwa lati ẹka ti o ti dagba ti o dapọ lẹhin ti tuntun kan ṣi kan lori awọn apoti isura data ti o wa tẹlẹ.

**Awọn timestamp jẹ aṣẹ ẹda, kii ṣe aṣẹ apapọ.** Ti iṣiwa rẹ ba da lori tabili tabi ọwọn ti a ṣẹda nipasẹ ijira pẹlu a** titun** timestamp (fun apẹẹrẹ, ọkan lati PR miiran ti o dapọ akọkọ), aaye data tuntun yoo ṣiṣẹ tirẹ ni akọkọ yoo kuna. Lakoko ti PR rẹ ṣi ṣi silẹ, tun orukọ faili tun ṣe pẹlu `npm run db:new-migration` ki o le ni aami igba tuntun, tabi jẹ ki o ni ominira. `npm run test:migrations:fresh` kan gbogbo ijira si ibi ipamọ data ṣofo ati mu eyi.

### A ti dapọ Iṣilọ Ko Parẹ tabi Tunrukọ

Ni kete ti faili iṣiwa kan wa lori ẹka itusilẹ tabi `main`, o ti ṣiṣẹ tẹlẹ lori homolog ati awọn apoti isura infomesonu olupilẹṣẹ, lori awọn fifi sori VPS ati ni amuṣiṣẹpọ Idawọlẹ. Lati igbanna lọ:

- **Maṣe pa a rẹ.** Awọn fifi sori ẹrọ titun yoo padanu eto rẹ lakoko ti awọn apoti isura infomesonu ti o ni ilọsiwaju tọju rẹ.
- **Maṣe tunrukọ rẹ rara.** Ẹya ti o wa ni `_omniroute_migrations` ko ni baramu faili kan mọ, nitorinaa gbogbo data data ti o ti lo tẹlẹ yoo tun ṣiṣẹ lẹẹkansi. SQL ti kii-idempotent lẹhinna ṣe ẹda data tabi da bata naa duro.
- **Ṣe o nilo eto ti o yatọ?** Ṣẹda ijira tuntun pẹlu `npm run db:new-migration`.

Fun lorukọ mii jẹ ailewu nikan fun faili ti ko dapọ sibẹsibẹ, eyiti o jẹ ọran ti awọn itọka ẹnu-bode tọka si. Aami itusilẹ ko yipada ohunkohun nibi: gbogbo titari si ẹka `release/v*` kan ṣe atẹjade aworan Docker `:next` ati ṣiṣe lori homolog, awọn fifi sori ẹrọ VPS ati amuṣiṣẹpọ Idawọlẹ, nitorinaa iṣiwa ti dapọ ti ṣiṣẹ lori awọn apoti isura data gidi ṣaaju ami `vX.Y.Z` eyikeyi wa. Ẹnu-ọna kuna gbogbo yiyọ faili ipilẹ, ti samisi tabi rara.

- **Npadabọ iṣiwa ti a dapọ.** `git revert` ti o npa faili naa kuna ẹnu-bode naa. Tọju faili naa ki o mu ero rẹ pada ni iṣiwa titun kan: `npm run db:new-migration -- <description>`, pẹlu `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` ati bẹbẹ lọ. Igbegasoke ati awọn apoti isura infomesonu tuntun lẹhinna pari pẹlu ero kanna.
- **Eyi ti o gba lorukọmii: titẹsi ibamu ati akoonu kanna.** Ti faili ti o dapọ gbọdọ gbe (fun apẹẹrẹ, awọn faili ti o dapọ meji pin pin akoko kan ati pe olusare duro pẹlu ijamba ẹya), tunrukọ ti nigbamii lai fi ọwọ kan SQL ki o si fi `{ fromVersion, fromName, toVersion, toName }` kun `RENAMED_MIGRATION_COMPATIBILITY` ni `src/lib/db/migrationRunner/constants.ts`. Awọn apoti isura infomesonu ti o lo ẹya atijọ gba ila `_omniroute_migrations` wọn gbe dipo ṣiṣiṣẹ faili naa lẹẹkansi. Ẹnu naa kilọ nipa iru lorukọ ati nigbagbogbo ṣiṣe ayẹwo commutation lori rẹ, ohunkohun ti igba tuntun: awọn fifi sori ẹrọ titun lo faili naa ni ipo tuntun rẹ, awọn apoti isura infomesonu ko ṣe, nitorinaa mu akoko tuntun kan nitosi eyi atijọ. Ẹnu-ọna naa kuna fun lorukọ ti akoonu naa ba yipada (iyipada ero kan tun lọ ni ijira tuntun), tabi ti faili ibi-afẹde titẹsi ko ba si lori disiki.
- **Maṣe fun lorukọ mii laarin aami akoko kanna.** Fun lorukọ mii ti o tọju ontẹ akoko ati iyipada apejuwe nikan kuna ẹnu-ọna, pẹlu tabi laisi titẹ sii. Pẹlu titẹ sii ti `toVersion` dọgba si `fromVersion` rẹ, olusare yoo paarẹ laini `_omniroute_migrations` atijọ ati tun lo faili naa lẹẹkansi lori gbogbo ibi ipamọ data ti o ti ṣiṣẹ tẹlẹ. Laisi titẹ sii, olusare naa tọpa ẹya nikan: o fo faili naa lori awọn apoti isura infomesonu wọnyẹn (akoonu tuntun ko ṣiṣẹ nibẹ) ati ṣe igbasilẹ aṣiṣe atunlo lori gbogbo bata. Lo timestamp miiran pẹlu titẹ sii ibaramu, tabi tọju orukọ naa.
- **Ẹnu naa ṣayẹwo pe faili ti a tunrukọ ko ṣiṣẹ lẹẹkansi.** Fun lorukọ kọọkan ti o bo, ẹnu-bode naa kọja orukọ faili titun si ayẹwo commutation pẹlu `--must-not-apply`. Ṣiṣayẹwo bata aaye data igbegasoke pẹlu olusare gidi, ati pe ti olusare ba tun kan faili yẹn lẹẹkansi (fun apẹẹrẹ, nitori titẹ sii ni ẹya ti ko tọ tabi orukọ, tabi nitori ọrọ parser ti ẹnu-bode ka `constants.ts` yatọ si TypeScript), ẹnu-bode naa kuna pẹlu `migration renomeada rodaria de novo` ati pe o beere lọwọ rẹ lati ṣayẹwo iwọle atijọ ati awọn ẹya tuntun ati awọn orukọ.

### Ohun ti Ẹnubodè Sọwedowo Lodi si awọn mimọ

Lori ibeere fifa ati awọn ṣiṣe isinyi, `npm run check:migration-numbering` ṣe afiwe `src/lib/db/migrations/` lori disiki pẹlu itọsọna kanna lori ẹka ipilẹ. Ipilẹ jẹ, ni aṣẹ yii: `--base-latest-tag`, `--base <ref>`, oniyipada `MIGRATION_BASE_REF`, tabi, nigbati `GITHUB_EVENT_NAME` jẹ `pull_request`, `pull_request_target` tabi `merge_group`, obi akọkọ ti idapọpọ, `merge_group.base_sha` ti isanwo iṣẹlẹ, tabi `git merge-base HEAD origin/$GITHUB_BASE_REF`. Ni a fa ìbéèrè tabi dapọ-ti isinyi run pẹlu ko si resolvable mimọ ẹnu-bode kuna. Ni ita CI laisi `--base` o tẹ `comparação com a base: pulada (sem --base)` o si fo awọn ofin wọnyi.

`--base-latest-tag` ṣe afiwe pẹlu aami itusilẹ tuntun (`vX.Y.Z` ni aṣẹ semver; awọn ami isunmọ gẹgẹbi awọn irọlẹ alẹ ko ka) ti o wa ninu itan-akọọlẹ `HEAD`, pẹlu awọn ofin kanna bi `--base`. Tu-Green (`scripts/quality/validate-release-green.mjs`) gba ẹnu-bode ni ọna yii, nitori titari ati awọn ṣiṣe eto ko ni ipilẹ ibeere fa ati idapọ le de laisi ṣiṣiṣẹ CI tuntun. Laisi aami itusilẹ ninu itan-akọọlẹ ẹnu-bode naa kuna; ṣiṣe `git fetch --tags` (ni CI, `actions/checkout` pẹlu `fetch-depth: 0` mu awọn afi).

| Yi pada lori fa ìbéèrè                                                                                   | Abajade                                                                                                                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Faili ti o wa lori ipilẹ ti wa ni lorukọmii, pẹlu titẹ sii `RENAMED_MIGRATION_COMPATIBILITY`             | **Ikilo** ti akoonu naa ba jẹ aami, ati ṣayẹwo commutation nṣiṣẹ ohunkohun ti igba tuntun; o kuna ti ipo tuntun ba yipada ero ikẹhin (pada lorukọ mii, tabi mu akoko tuntun miiran nibiti o ti n lọ) tabi ti olusare yoo tun lo faili ti a tun lorukọ lẹẹkansii lori aaye data igbegasoke.** Ikuna** ti akoonu ba yipada.    |
| Faili kan ti o wa lori ipilẹ ti wa ni lorukọ mii titọju akoko akoko rẹ (apejuwe nikan ni o yipada)       | **Ikuna** , pẹlu tabi laisi titẹ sii: olusare yoo tun lo (pẹlu titẹ sii) tabi foo nipasẹ ẹya (laisi ọkan). Lo timestamp miiran pẹlu titẹ sii ibaramu, tabi tọju orukọ naa.                                                                                                                                                   |
| Faili ti o wa lori ipilẹ ti paarẹ, tabi tunrukọ laisi titẹ sii                                           | **Ikuna** , boya tabi kii ṣe faili naa wa ninu aami idasilẹ. Lati mu pada, mu faili pada pẹlu `git checkout <base> -- src/lib/db/migrations/<file>`; lati yi ero rẹ pada, ṣafikun ijira tuntun pẹlu `DROP ... IF EXISTS`.                                                                                                    |
| Faili ti o wa lori ipilẹ ni akoonu oriṣiriṣi                                                             | **Ikilo** (akọsilẹ `::warning` kan ninu Awọn iṣe GitHub ), ati ṣayẹwo commutation nṣiṣẹ. O kuna ti satunkọ naa ba yipada ero ikẹhin, nitori awọn apoti isura infomesonu ti a ṣe igbesoke ko tun lo faili ti a ṣatunkọ lẹẹkansi: fi iyipada sinu iṣiwa tuntun kan. Atunṣe ti ko lewu (ọrọ asọye, `IF NOT EXISTS`) kilo nikan. |
| Fáìlì ìgbà àkọ́kọ́ jẹ́ àfikún pẹ̀lú àmì àkọ́kọ́ kan tí kò jẹ́ tuntun ju tuntun tuntun lọ                        | Ṣiṣe ayẹwo commutation, ti a ṣalaye ni isalẹ.                                                                                                                                                                                                                                                                                |
| Faili `NNN_` ọna kika atijọ ti wa ni afikun pẹlu nọmba kan ni isalẹ ipilẹ tuntun faili ọna kika atijọ    | **Ikuna** , Paapaa ti o ba ṣatunkọ `KNOWN_GAPS` ni ibeere fifa kanna: jara atijọ ti di didi, ṣẹda ijira pẹlu `npm run db:new-migration`. Awọn faili kika atijọ ti o wa loke tuntun tuntun ti ipilẹ ( `release/v*` kan si ibeere fa `main` ) jẹ itẹwọgba.                                                                     |
| Faili ti ko ni aṣẹ, ṣatunkọ tabi tunrukọ ni awọn alaye `INSERT`, `UPDATE`, `DELETE` tabi `REPLACE` ninu. | **Ikilo** : Ayẹwo commutation ko ṣe afiwe data, nitorinaa ṣe ayẹwo boya aṣẹ ti iṣagbega ati awọn apoti isura infomesonu tuntun lo o yipada abajade.                                                                                                                                                                          |

Ṣiṣe kan ti iṣayẹwo commutation ni wiwa aṣẹ-jade, ti satunkọ ati awọn faili ti a tunrukọ papọ.

Ayẹwo commutation (`scripts/check/migration-commutation.ts`) kọ awọn data data igba diẹ meji pẹlu ọna fifi sori ẹrọ gidi: an** igbegasoke** ọkan (bata pẹlu awọn iṣiwa ipilẹ, lẹhinna bata lẹẹkansi lori faili kanna pẹlu awọn gbigbe ibeere fa) ati** alabapade** ọkan (ọkan bata pẹlu awọn migrations ìbéèrè fa). O ṣe afiwe awọn igbero abajade: awọn tabili ati awọn ọwọn (aibikita aṣẹ iwe), UNIQUE / PRIMARY KEY ati awọn ihamọ FOREIGN KEY, ọrọ deede `CREATE TABLE` ti tabili kọọkan (eyiti o ni wiwa awọn ihamọ CHECK, awọn akojọpọ, awọn ọwọn ti ipilẹṣẹ ati awọn aṣayan tabili), awọn atọka, awọn okunfa ati awọn iwo. Data kana ko ni akawe. Ti wọn ba baramu, ẹnu-bode naa tẹ jade pe faili ko ni aṣẹ ṣugbọn commutes, o si kọja. Ti wọn ba yatọ, ẹnu-bode naa kuna pẹlu iyatọ ati itọka fun ọran naa: fun faili ti ko ni aṣẹ, tun tun orukọ rẹ ṣe pẹlu `npm run db:new-migration`, eyi ti o jẹ ailewu nitori pe faili ko ti dapọ sibẹsibẹ; fun faili ipilẹ ti a ṣatunkọ, mu akoonu ipilẹ pada ki o fi iyipada si iṣiwa tuntun; fun lorukọmii faili, mu lorukọ mii tabi mu akoko tuntun miiran nibiti o ti n lọ, kii ṣe timestamp kanna pẹlu orukọ miiran. Ti ayẹwo funrararẹ ko ba le ṣiṣẹ, ẹnu-bode naa kuna ni CI ati pe o kilọ nikan ni agbegbe. Fun faili ipilẹ ti a ṣatunkọ, aaye data ti o ni igbega ti wa ni itumọ pẹlu akoonu ipilẹ ti faili yẹn, ati pe bata keji fo nitori pe ẹya rẹ ti gba silẹ tẹlẹ. Fun faili ti a tun lorukọmii, aaye data ti o ni igbega ti wa ni itumọ pẹlu faili labẹ orukọ atijọ rẹ, ati bata keji n gbe ila `_omniroute_migrations` rẹ nipasẹ titẹsi ibamu dipo ti ṣiṣiṣẹ lẹẹkansi; ẹnu-bode naa kọja orukọ titun pẹlu `--must-not-apply`, nitorina ayẹwo naa kuna ti bata keji ba lo. Ti gbigbe ibeere fa kan ba kuna lati lo lori ọna igbega, iyẹn ni, lẹhin gbogbo ijira ipilẹ (boya tabi rara o tun kuna lori fifi sori ẹrọ tuntun), ẹnu-bode naa jabo `migration do PR não aplica` ati beere lọwọ rẹ lati ṣatunṣe SQL lodi si ero lọwọlọwọ ipilẹ; ti faili naa ba da lori iṣiwa ibeere fa miiran pẹlu aami-akoko kan nigbamii, tun orukọ rẹ ṣe pẹlu `npm run db:new-migration`.

Lati ṣiṣe lafiwe kanna ni agbegbe, kọja ipilẹ ni gbangba, fun apẹẹrẹ `npm run check:migration-numbering -- --base origin/<base-branch>`, tabi `npm run check:migration-numbering -- --base-latest-tag` lati ṣe afiwe pẹlu idasilẹ tuntun.

### Yiyipada Iṣilọ PR's `NNN` Ṣii

Ibere faili ti o ṣii ṣaaju iyipada le tun gbe faili ti o tẹle gẹgẹbi `242_add_widgets.sql`. Awọn nọmba atijọ loke `241` jẹ kọ, nitorina yi pada ṣaaju ki o to dapọ:

1. **Fun lorukọ mii faili pẹlu olupilẹṣẹ, fifi apejuwe naa pamọ.** Ṣiṣe `npm run db:new-migration -- <same description>` lati gba orukọ titun, gbe SQL sinu rẹ, ki o si pa faili `NNN_` atijọ rẹ. Apejuwe naa gbọdọ duro ni aami: titẹsi ibamu ni isalẹ awọn ere lori rẹ.
2. **Ṣafikun titẹ sii ibaramu ti data data ti o tẹpẹlẹ ba ran nọmba atijọ naa.** Ti eyikeyi data ti o wa ni ipamọ (homolog, a VPS, fifi sori ẹrọ olùkópa kan) ti ṣiṣẹ kikọ PR pẹlu faili `NNN_`, ṣafikun `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` si `RENAMED_MIGRATION_COMPATIBILITY` ni `src/lib/db/migrationRunner/constants.ts`. Eyi ni** beere fun `237` si `241`** : awon iho bayi mu canonical `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` ati `241_seen_models.sql`, ati laisi awọn titẹsi iru a database foo awọn Canonical ijira lailai ati ki o nṣiṣẹ awọn iyipada ọkan lẹẹkansi. O tun ṣiṣẹ fun Iho ti o duro sofo, gẹgẹ bi `242`, nigbati awọn nlo ni a timestamp. Nigbati o ba wa ni iyemeji, ṣafikun titẹ sii. Ibi ti o ti fi kun ni titobi ko ṣe pataki: nigbati aaye ibi-afẹde titẹsi kan tun di ọna kan ti titẹ sii miiran lọ kuro (fun apẹẹrẹ `237` ti o ni ila PR nigba ti ogbo `usage_history_calculated_cost` nduro lati gbe sinu `237`), olusare jẹ ki titẹsi naa duro titi ti Iho yoo jẹ ọfẹ. Nikan ija gidi kan, gẹgẹbi Iho ti o waye nipasẹ ọna kan ko si awọn gbigbe titẹsi, tabi awọn titẹ sii meji ti o paarọ awọn iho, da bata bata pẹlu `Cannot reconcile ...`.
3. **Jeki SQL idem agbara** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), nitori iyipada iyipada le pade aaye data nibiti eto rẹ ti wa tẹlẹ.
4. **Gbe awọn ọran pataki ti o ni bọtini ikede.** Ti PR ba ṣafikun ọran kan fun nọmba atijọ rẹ ni `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) tabi ni `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), yi bọtini si aami igba tuntun.

`tests/unit/db/codex-fence-migration-rename.test.ts` jẹ apẹẹrẹ iṣiṣẹ ti idanwo fun ijira ti a tunrukọ.

### Awọn ẹhin si Awọn ẹka Ṣaaju Yipada

Maṣe gbe ṣẹẹri tabi gbe faili `YYYYMMDDHHMMSS_` pada si ẹka ti o ṣaju iyipada (fun apẹẹrẹ ẹka `release/v*` agbalagba). Olusare ti o wa nibẹ to awọn orukọ faili gẹgẹbi ọrọ, nitorinaa faili ti o ni aami-akoko yoo ṣiṣẹ laarin `201_` ati `202_` lori aaye data tuntun, ati pe ẹnu-bode atijọ ti o wa nibẹ ko loye awọn ami-iṣaaju oni-nọmba 14. Lori iru ẹka kan, kọ iyipada gẹgẹbi faili `NNN_` ti ẹka yẹn ti o tẹle, idempotent, nitorinaa o jẹ ko si-op nigbati ẹya akoko ti a fiweranṣẹ ba de nigbamii.

### Bawo ni Migrations Run

Ni ibẹrẹ, `migrationRunner.ts`:

1. Ṣẹda tabili `_omniroute_migrations` ti ko ba si
2. Awọn ibeere fun awọn iṣiwa ti a ti lo tẹlẹ
3. Kan eyikeyi awọn ijira tuntun ni ibere, ọkọọkan ni idunadura kan
4. Ṣe igbasilẹ ijira kọọkan ti a lo pẹlu timestamp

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

### Ailagbara

Awọn aṣikiri gbọdọ jẹ** ara alagbara** — ṣiṣe wọn lẹẹmeji yẹ ki o jẹ aisi-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Lo `IF NOT EXISTS`, `IF EXISTS`, ati awọn gbolohun ọrọ `OR IGNORE` / `OR REPLACE` ni ominira.

### Fifi a New Migration

1. **Ṣẹda faili pẹlu monomono** : `npm run db:new-migration -- <description>` (fun apẹẹrẹ `npm run db:new-migration -- add combo priority`). O kọ `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` pẹlu akoko UTC lọwọlọwọ ati akọsori asọye, gbe siwaju ni iṣẹju-aaya kan ti akoko yẹn ba gba, ati pe ko tun atunkọ faili rara. Ma ṣe mu nọmba pẹlu ọwọ.
2. **DDL ailewu** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Pada data fara** : lo `UPDATE ... WHERE ...` lati mu awọn ori ila ti o wa tẹlẹ
4. **Ṣayẹwo ibere ati lorukọ** : `npm run test:migrations:fresh` (gbogbo awọn ijira lori aaye data ti o ṣofo) ati `npm run check:migration-numbering`. Awọn husky pre-commit kio nṣiṣẹ `check:migration-numbering` lori ara rẹ nigbati awọn ipele awọn ipele faili kan labẹ `src/lib/db/migrations/`, ki a ọwọ-mu tabi koṣe orukọ akoso (fun apẹẹrẹ `242_x.sql`) kuna awọn ifaramo ni agbegbe pẹlu kanna ifiranṣẹ CI tẹ jade. Awọn kio sọwedowo awọn orukọ, pidánpidán ati awọn tutunini `001`–`241` jara nikan; lafiwe pẹlu ipilẹ PR (yiyọ, tunrukọ tabi awọn iṣikiri ti ko ni aṣẹ) ṣi nṣiṣẹ ni CI
5. **Idanwo lori ẹda kan** : ko ṣiṣe awọn iṣiwa ti ko ni idanwo lori iṣelọpọ
6. **Tabili ti a ṣẹda lati koodu nilo ijira paapaa** : ti module ba tun ṣẹda tabili ni ọlẹ (`CREATE TABLE IF NOT EXISTS`, ti a tọju bi ọna imularada ti ara ẹni), ijira gbọdọ ṣẹda pẹlu DDL kanna. Bibẹẹkọ fifi sori ẹrọ ti o mọ ati fifi sori ẹrọ igbesoke pari pẹlu awọn eto oriṣiriṣi, da lori boya ọna koodu yẹn ṣiṣẹ. `tests/unit/db/lazy-table-migration-guard.test.ts` ṣe ayẹwo `src/` ati `open-sse/` o kuna lori `CREATE` ọlẹ laisi ijira (#20557). Apeere: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Apeere:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Awọn iyipada ti ko ni ibaramu sẹhin** (fun apẹẹrẹ, sisọ awọn ọwọn) jẹ ẹtan. OmniRoute ṣe atilẹyin NOT downgrade — ni kete ti a ti lo ijira kan, iyipada ero jẹ ayeraye. Gbero ni ibamu.

---

## Ìsekóòdù ni Isinmi

Awọn aaye ifarabalẹ (awọn bọtini API, awọn ami ami OAuth, awọn okun asopọ) jẹ fifipamọ ni isinmi ni lilo**AES-256-GCM** .

### Bawo ni O Nṣiṣẹ

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Ibi Ti O Lo

- `provider_connections.api_key` — ti paroko ni ipele ohun elo
- `provider_connections.access_token`, `refresh_token`, `id_token` — ti paroko ni ipele ohun elo
- awọn titẹ sii `key_value` pẹlu `namespace = "secrets"` — ti paroko ni ipele ohun elo
- `proxy_registry.password` — ti paroko ni ipele ohun elo
- `webhooks.secret` — ti paroko ni ipele ohun elo (bọtini ti ibuwọlu webhook jẹ pẹlu)

Awọn ọrọ igbaniwọle aṣoju ati awọn aṣiri webhook jẹ fifipamọ nigba ti wọn wa ni fipamọ pẹlu eto `STORAGE_ENCRYPTION_KEY`. Awọn ori ila ti o fipamọ ṣaaju ki o to ṣeto bọtini ko ni tunkọ ni ibẹrẹ: wọn duro ni itara titi ti wọn yoo fi ṣatunkọ ati fipamọ lẹẹkansii, ati pe wọn tẹsiwaju lati ṣiṣẹ lakoko. Lati encrypt kana atijọ kan, ṣii aṣoju tabi webhook ninu dasibodu ki o si fi pamọ lẹẹkansi.

### Bọtini ìsekóòdù

Bọtini fifi ẹnọ kọ nkan jẹ lati inu a** gbolohun ọrọ** (ṣeto nipasẹ `STORAGE_ENCRYPTION_KEY` env var) ati a** iyọ** (ti a fipamọ sinu DB). Mejeeji ni a nilo lati ge data.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Lominu ni** : Pipadanu bọtini fifi ẹnọ kọ nkan tumọ si sisọnu wiwọle si gbogbo data fifi ẹnọ kọ nkan.** Ṣe afẹyinti bọtini lọtọ lati ibi ipamọ data** .

### Kini NOT ti paroko

Fun awọn idi iṣẹ ṣiṣe, atẹle naa ti wa ni ipamọ sinu ọrọ-ọrọ:

- Awọn orukọ ifihan olupese
- Awọn itumọ awoṣe (tẹlẹ ti gbogbo eniyan)
- Awọn ofin ipa ọna
- Awọn igbasilẹ lilo (ko si PII)

---

## Àwọn Ìkìlọ̀ Nípa Ìfipamọ́ Pẹ̀lú Ìṣàkọ́lé (v3.8.16+)

OmniRoute ń lo **`migrateLegacyEncryptedString()`** láti bójú tó àwọn ọ̀nà ìṣàkọ́lé méjì láìsí ìdíwọ́:

- **Ti àtijọ́** (ṣáájú v3.5.0): “ìṣàkọ́lé” tó dá lórí XOR (kì í ṣe ìṣàkọ́lé gidi)
- **Tìsinsìnyí**: AES-256-GCM pẹ̀lú IV àti àmì ìfàṣẹ̀sí tó péye

Olùrànlọ́wọ́ ìṣíkiri náà máa ń ṣàwárí ọ̀nà àtijọ́, yóò sì tún un ṣe ìṣàkọ́lé pẹ̀lú ọ̀nà tuntun nígbà tí a bá kọ́kọ́ kà á. Èyí túmọ̀ sí pé o lè ṣe ìgbésókè ibi ìpamọ́ dátà àtijọ́ láìpàdánù àwọn ẹ̀rí ìdánimọ̀.

---

## Kaṣe Kíkà

Fún dátà tí a máa ń kà léraléra (àwọn àwòṣe, àwọn olupèsè, àwọn ètò), `readCache.ts` pèsè **kaṣe inú ìrántí**:

```ts
// A fi sínú kaṣe nígbà ìbẹ̀rẹ̀, a sì sọ ọ́ di asán nígbà ìkọ̀wé
const providers = await getCachedProviders(); // Yára, inú ìrántí
const fresh = await listProviders(); // Lọ́ra, ó ń wọ DB
```

| Ohun tó wà nínú kaṣe   | Kọ́kọ́rọ́ kaṣe    | TTL           |
| ---------------------- | -------------- | ------------- |
| `models`               | `models:v1`    | Títí di ìkọ̀wé |
| `provider_connections` | `providers:v1` | Títí di ìkọ̀wé |
| `settings`             | `settings:v1`  | Títí di ìkọ̀wé |
| `combos`               | `combos:v1`    | Títí di ìkọ̀wé |

A máa ń sọ kaṣe di asán ní gbogbo ìgbà tí a bá kọ ohun kan sínú tábìlì tó bá a mu.

---

## Afẹyinti ati Gbigba

### Afẹyinti Afowoyi

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Faili afẹyinti pẹlu:

- Gbogbo awọn tabili DB (ti a ṣe lẹsẹsẹ si JSON)
- Awọn ohun-ọṣọ akọọlẹ ipe (base64-encoded, iyan)
- Awọn eto asiri + (ti paroko)
- Iṣeto ni itanna

### Mu pada

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Ikilo** : pada sipo atunkọ gbogbo DB. Da awọn alabara duro ati awọn ilana miiran nipa lilo itọsọna data yii, pẹlu awọn iṣẹlẹ imurasilẹ, ṣaaju ki o to bẹrẹ imupadabọ tabi agbewọle afẹyinti SQLite. Jeki awọn ilana naa duro titi iṣẹ naa yoo fi pari.

Imupadabọ lori ayelujara (`POST /api/db-backups`) ati agbewọle SQLite (`POST /api/db-backups/import`) pada HTTP 409 ti wọn ba rii asopọ miiran nipa lilo ibi ipamọ data SQLite abinibi ni ipo WAL (akọsilẹ-iwaju). Eyi jẹ ayẹwo-igbiyanju ti o dara julọ, kii ṣe titiipa iyasoto kọja iyipada faili. O le padanu ilana kan ti o ṣi faili ṣugbọn ko ṣiṣẹ alaye SQL akọkọ rẹ, tabi ọkan ti o ṣi faili naa lẹhin ayẹwo ikẹhin. Ko si fun awọn faili ti kii ṣe WAL tabi awakọ `sql.js`. Aṣeyọri imupadabọ tabi gbe wọle kii ṣe ẹri pe awọn ilana miiran ti duro.

### Awọn afẹyinti adaṣe

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Iṣeto naa jẹ ṣiṣe-ẹgbẹ olupin nipasẹ iṣẹ abẹlẹ ti o fi ami si ni gbogbo iṣẹju-aaya 30 (aiyipada) ati ṣe iṣiro ikosile cron lodi si akoko olupin agbegbe.

| Ayípadà                                     | Aiyipada | Apejuwe                                                                                                   |
| ------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`  | Fi ami si aarin ni ms (min `5000`). Gbọdọ kuru ju 60 s lati gbe ni igbẹkẹle laarin iṣẹju cron ti o baamu. |

### SQLite Hot Afẹyinti

Fun afẹyinti akoko-idasile ti DB ifiwe kan:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Eyi nlo afẹyinti lori ayelujara SQLite's API — ailewu lati ṣiṣẹ lakoko ti OmniRoute nṣiṣẹ.

---

## Tuning Performance

### WAL Ipo

WAL ti ṣiṣẹ nipasẹ aiyipada. Fun awọn ẹru iṣẹ-kikọ giga, ronu:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ko ṣeto `journal_size_limit`. Aaye ayẹwo kan n gbe awọn fireemu WAL sinu faili akọkọ, ṣugbọn faili WAL tọju iwọn ti a pin si. Ẹṣọ `OMNIROUTE_WAL_GUARD_MAX_MB` nikan kilọ ati ṣiṣe `wal_checkpoint(RESTART)`, eyiti o fo lakoko ayẹwo ilera, `VACUUM` tabi oṣiṣẹ kika ni faili ṣii; kii ṣe fila iwọn disk.

### Awọn atọka

Awọn atọka bọtini fun iṣẹ ṣiṣe (ti a ṣẹda laifọwọyi nipasẹ awọn iṣikiri):

- `idx_models_provider` — awoṣe wiwa nipasẹ olupese
- `idx_combo_targets_combo_id` — konbo afojusun imugboroosi
- `idx_usage_history_api_key_timestamp` — atupale lilo
- `idx_quota_snapshots_api_key_window` — ipin titele
- `idx_call_logs_timestamp` — ipe log ibeere

Lati ṣafikun atọka tuntun, ṣẹda ijira kan:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Iranti-Mapped I/O

Fun awọn apoti isura data ti o tobi pupọ (> 10GB), maapu iranti le ṣe atunṣe nipasẹ SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Iwapọ

Awọn apẹẹrẹ OmniRoute ti n ṣiṣẹ pipẹ ni anfani lati `VACUUM` lẹẹkọọkan:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Ṣiṣe awọn oṣooṣu lakoko awọn ferese kekere-ijabọ. (Ipo WAL dinku iwulo, ṣugbọn ko ṣe imukuro rẹ.)

Olupin naa tun nṣiṣẹ `VACUUM` funrararẹ, lori iṣeto oju-iwe Ibi ipamọ tabi lati bọtini rẹ (`src/lib/db/vacuumScheduler.ts`). `VACUUM` ni kikun nṣiṣẹ ni ilana ọmọde, nitorina awọn ibeere ati `/healthz` tẹsiwaju ṣiṣẹ, ṣugbọn SQLite di titiipa kikọ silẹ titi yoo fi pari:** Levin kuna ni àkókò** , pẹlu itan lilo, awọn iwe ibeere ati awọn eto. Nitori eyi:

- Awọn iwe-ẹri isọdọtun, lilo iye tokini, inawo isuna ati itutu agbaiye tabi aṣiṣe ti o kẹhin ti akọọlẹ kan ti wa ni fipamọ nigbati `VACUUM` ba pari. Titi di igba naa opin ko ka lilo yẹn, ati pe akọọlẹ kan ti o kọ ibeere kan le tun gbiyanju lẹẹkansi nipasẹ atẹle.
- Awọn ifilelẹ lọ-bọtini USD ka itan lilo. Awọn kikọ rẹ ni a tun gbiyanju fun bii ọgbọn aaya 30 lẹhinna lọ silẹ, nitorinaa lilo pupọ julọ lati `VACUUM` gigun ko ka si wọn.
- Lilo ikẹhin ti akọọlẹ kan tabi bọtini API, PIN ijora igba ati awoṣe konbo ti a lo ninu igba kan ko ni fipamọ, nitorinaa-robin le tun mu akọọlẹ kanna lẹẹkansi.
- Lẹhin `401` kan ibeere kan n duro de ọgbọn aaya 30 fun `VACUUM` ṣaaju ki o to gbiyanju akọọlẹ atẹle.
- Ibeere ti o di iyalo asopọ iyasoto kan kuna, nitori iyalo ko le ṣayẹwo.
- OAuth refreshes ti wa ni idaduro pada nigba kan `VACUUM`, nitori diẹ ninu awọn olupese gba kọọkan isọdọtun àmi ni ẹẹkan ati awọn titun kan ko le wa ni fipamọ. Iwe akọọlẹ kan ti ami iraye si dopin lakoko yii ko le ṣee lo titi `VACUUM` yoo fi pari.
- A ti da `VACUUM` duro lẹhin awọn wakati 24. SQLite lẹhinna sọ atunkọ apa kan silẹ.
- Lori aaye data ti 128 MiB tabi diẹ sii iṣeto ko bẹrẹ `VACUUM` ni kikun. O ṣe igbasilẹ ikilọ ati fi ibeere silẹ ni isunmọtosi. Bẹrẹ lati oju-iwe Ibi ipamọ ni window idakẹjẹ, tabi ṣiṣẹ ni aisinipo pẹlu olupin duro, eyiti ko padanu kikọ. Oju-iwe naa beere fun idaniloju ni akọkọ.
- Ibi ipamọ data ti o ti wa tẹlẹ `auto_vacuum = INCREMENTAL`, laisi ipo miiran ti o fipamọ, ko nilo `VACUUM` ni kikun; iṣeto naa tun gba ipele ti awọn oju-iwe ti o ni opin ni iwọn eyikeyi.
- Fifipamọ ipo `auto_vacuum` ti o yatọ ko ṣe atunṣe faili naa. Iyipada naa ti gbasilẹ ati lo nipasẹ atẹle kikun `VACUUM`; titi lẹhinna oju-iwe Ibi ipamọ fihan ipo ti faili naa tun nlo. Lati ṣe iyipada data nla kan ni aisinipo:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Iwọn oju-iwe tuntun kan ni a lo lori fifipamọ nikan ni isalẹ 128 MiB.

Gba aaye disk ọfẹ laaye ti o to bii ilọpo meji iwọn data data, fun ẹda igba diẹ SQLite ati WAL naa.

---

## Ṣayẹwo Ilera

`src/lib/db/healthCheck.ts` pese** Awọn iwadii ilera ti ipele DB** :

Awọn ọrọ-ìse mejeeji nilo ìfàṣẹsí (`401` bibẹẹkọ). `GET` ṣe iwadii nikan; `POST` nṣiṣẹ ayẹwo kanna pẹlu `autoRepair` ṣiṣẹ.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Idahun naa ni `DbHealthCheckResult` ti a ṣe nipasẹ `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Aaye              | Itumo                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` nigbati `issues` ba ṣofo. `driver` ko ni ipa lori rẹ.                                                                                       |
| `issues[].type`   | Ọkan ninu `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                         |
| `repairedCount`   | Awọn ori ila ti tunṣe lakoko ṣiṣe; nigbagbogbo `0` nigbati `autoRepair` jẹ eke.                                                                    |
| `backupCreated`   | Boya a ṣe afẹyinti ṣaaju atunṣe.                                                                                                                   |
| `checkedAt`       | ISO timestamp pín nipasẹ ṣiṣe ati nipasẹ akọsilẹ atunṣe eyikeyi ti o kọ.                                                                           |
| `driver.name`     | SQLite iwakọ sìn awọn ẹnikeji database.                                                                                                            |
| `driver.degraded` | `true` nigba kikọ ko ṣe atilẹyin ni pipe nipasẹ faili ibi ipamọ data — fallback `sql.js` WASM (iduro gbogbo faili) tabi ibi ipamọ data inu-iranti. |

Isanwo isanwo kanna ni a da pada nipasẹ ohun elo `omniroute_db_health_check` MCP.

Ṣayẹwo tun nṣiṣẹ ni ibẹrẹ ati, nipasẹ aiyipada, ni gbogbo wakati 6. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` yipada aarin; `0` pa ayẹwo igbakọọkan kuro. Ayafi ni ibẹrẹ lori aaye data labẹ 128 MiB, o nṣiṣẹ ni ilana ọmọde ati pe o duro lẹhin awọn iṣẹju 30. Ipadabọ `sql.js` ati awọn apoti isura data inu-iranti ko ni ilana ọmọ: nibẹ ni ayẹwo ṣe idiwọ olupin naa ko si ni opin akoko. A ṣayẹwo aaye data `sql.js` ti iwọn eyikeyi ṣaaju ibere akọkọ, ayafi ti `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` ba wa ni titan. Akọọlẹ naa fihan ibẹrẹ, iwọn data data, iye akoko ati eyikeyi ọran ti a rii. Imupadabọ afẹyinti jẹ kọ lakoko ayẹwo tabi `VACUUM` kan n ṣiṣẹ.

Ṣiṣe `PRAGMA integrity_check` lati ṣawari ibajẹ:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Ti o ba da ohun miiran pada yatọ si `ok`,** da lilo awọn database lẹsẹkẹsẹ** ati mu pada lati afẹyinti.

---

## Imularada Ajalu

### Oju iṣẹlẹ 1: WAL Faili Ti sọnu

Faili `-wal` nsọnu ṣugbọn `-shm` ati DB akọkọ wa ni mimule:

```bash
# Recovers automatically on next open
omniroute
```

Ti SQLite ko ba le ṣe atunṣe laifọwọyi:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Oju iṣẹlẹ 2: Faili DB akọkọ ti bajẹ

Nigbati OmniRoute ko le ka `storage.sqlite`, yoo tunrukọ faili naa si `storage.sqlite.probe-failed-<timestamp>`, da duro ṣiṣi ibi ipamọ data, ati awọn orukọ ti o faili ni aṣiṣe. Ko si ohun ti paarẹ, ko si si aaye data ṣofo ti o gba aaye rẹ.

Ti o ba ni afẹyinti ti a ṣe pẹlu `omniroute backup create` tabi `omniroute backup auto enable`, da OmniRoute duro ki o mu pada:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Bibẹẹkọ, lo ọkan ninu awọn adakọ adaṣe ti olupin ntọju ni `db_backups/`. Aṣiṣe naa fun orukọ tuntun tuntun ti o ṣii ati pe o ni data. Pẹlu OmniRoute duro:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Jeki faili `storage.sqlite.probe-failed-*` naa titi ti o fi ṣayẹwo data rẹ. Lati bẹrẹ pẹlu aaye data ṣofo dipo, gbe faili yẹn lọ si folda miiran ki o bẹrẹ OmniRoute.

`omniroute sync pull [outPath]` ṣe igbasilẹ iwe-ipamọ `.tar.gz` ni kikun lati ọdọ olupin ti nṣiṣẹ (`GET /api/db-backups/exportAll`, ijẹrisi oniṣẹ nilo); ko da nkankan pada.

### Oju iṣẹlẹ 3: Ti sọnu bọtini fifi ẹnọ kọ nkan

**Ko si imularada ṣee ṣe** laisi bọtini. Awọn aaye ti paroko ko ṣee ka. Tun-fi gbogbo awọn olupese kun pẹlu ọwọ pẹlu awọn iwe eri titun.

> **Idinku** : Ṣe afẹyinti bọtini fifi ẹnọ kọ nkan nigbagbogbo, ni pipe ni oluṣakoso ọrọ igbaniwọle tabi KMS.

### Oju iṣẹlẹ 4: Disk ni kikun

SQLite yoo da awọn aṣiṣe `SQLITE_FULL` pada. Aaye disk ọfẹ, lẹhinna:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Awọn isẹ ti o wọpọ

### Ṣayẹwo tabili kan

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Ka awọn ori ila ni Gbogbo Tabili

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Tun (Mu ese) Gbogbo Data

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Fun a** yiyan** tunto (tọju awọn olupese, mu ese lilo):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Okeere Single Table

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Yíyanjú Ìṣòro

### "Database is locked"

Ìlànà mìíràn ń di títẹ̀sílẹ̀ mọ́. Ṣe ọ̀kan nínú àwọn wọ̀nyí:

- Dúró kí ìlànà kejì parí (ṣàyẹ̀wò `lsof | grep storage.sqlite`)
- Dá ìlànà kejì náà dúró
- Tí ìṣòro náà bá ń bá a lọ, tún OmniRoute bẹ̀rẹ̀

### "Foreign key constraint failed"

Módùùlù dóméènì kan ń rú ìṣọ̀kan àwọn ìtọ́kasí. Ṣàyẹ̀wò:

- Àwọn ìlà tí kò ní òbí nínú àwọn tábìlì tó gbára lé wọn
- Àwọn ìparẹ́ alásẹ̀sẹ̀ tí kò tàn dé ibi tó yẹ
- Ìṣíkiri tuntun tó yí kọ́kọ́rọ́ òkèèrè kan padà

Ṣiṣe `PRAGMA foreign_key_check;` láti rí àwọn ìrúfin náà.

### "Out of memory"

I/O tí SQLite so mọ́ ìrántí ti kọjá òpin OS. Dín in kù nípasẹ̀ pragma SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB dípò 256MB
```

Tàbí pa á:

```sql
PRAGMA mmap_size = 0;
```

### "Migration failed mid-way"

Ìṣíkiri náà ṣiṣẹ́ nínú ìdúnàdúrà, nítorí náà ó yẹ kí ó ti yí àwọn àyípadà padà. Tí kò bá ṣe bẹ́ẹ̀:

1. **Dá OmniRoute dúró** (láti dènà àwọn ìgbìyànjú míì)
2. **Ṣàyẹ̀wò ipò DB** pẹ̀lú `sqlite3`
3. **Ṣàtúnṣe ìṣíkiri aláìpé náà pẹ̀lú ọwọ́**
4. **Tún OmniRoute ṣiṣẹ́** (a ó tún gbìyànjú ìṣíkiri náà)

Láti dènà èyí, máa kọ́kọ́ dán àwọn ìṣíkiri wò lórí ẹ̀dà kan ní gbogbo ìgbà.

---

## Wo Tun

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — awọn tabili lilo
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — ilera monitoring
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — itusilẹ sisan
- Orisun: `src/lib/db/`
