# Compliance & Audit (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Orisun otitọ:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute ṣe igbasilẹ awọn iṣe iṣakoso, awọn iṣẹlẹ ijẹrisi, awọn ayipada igbesi aye ijẹrisi olupese, ati awọn ẹbẹ ohun elo MCP si awọn tabili iṣayẹwo ti SQLite ṣe atilẹyin. Oju-iwe yii ni wiwa ohun ti n wọle, nibiti o ngbe, bawo ni o ṣe pẹ to, bawo ni awọn bọtini API ṣe le jade, ati bii o ṣe le beere data naa.

Imuse n gbe ni `src/lib/compliance/index.ts` (T-43 — "Awọn iṣakoso Ibamu") ati `src/lib/compliance/providerAudit.ts`. Audit kọwe maṣe jabọ: ni eyikeyi ikuna ipe naa ti gbe ni idakẹjẹ nitorina gedu iṣayẹwo ko le fọ sisan ibeere akọkọ.

## Ohun ti n wọle

### Awọn iṣẹlẹ iṣayẹwo iṣakoso (`audit_log`)

Gbogbo ipe si `logAuditEvent({ action, actor, target, details, ... })` gbejade ila kan. Awọn gbolohun ọrọ iṣe tẹle ilana `domain.verb` (tabi `domain.verb.outcome`). Awọn iru iṣe-igi ti a fọwọsi pẹlu:

| Iṣe                                  | Orisun                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Akọsilẹ kọọkan n gba `action`, `actor` (aiyipada si `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, ati `timestamp`. Awọn bọtini ifarabalẹ (`apiKey`, `accessToken`, `refreshToken`, `password`, ohunkohun ti o baamu `*token`/`*secret`/`*apikey`, ati bẹbẹ lọ) ni a tun ṣe atunṣe leralera si `"[redacted]"` ṣaaju ki o to kọ ila naa.

awọn ori ila `api_key.auth.touch` ṣe igbasilẹ metadata bọtini API aṣeyọri ati awọn kika wiwa (GET/HEAD) ti ko de ọdọ iwe ibeere rara: bọtini wo, nigbawo, ati ọna deede, ti ṣajọpọ ati fipa ni awọn ori ila 1,000. Awọn bọtini pẹlu `noLog` ati bọtini ayika ti fo. Adirẹsi IP olupe ati aṣoju olumulo jẹ afikun nigbati asia ẹya `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` wa ni titan (pa nipasẹ aiyipada).

### Awọn ipe irinṣẹ MCP (`mcp_tool_audit`)

Gbogbo epe irinṣẹ MCP kọ ọna kan nipasẹ `open-sse/mcp-server/audit.ts`. Eto (lati `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Àwọ̀n             | Awọn akọsilẹ                                         |
| ---------------- | ---------------------------------------------------- |
| `id`             | autoincrement                                        |
| `tool_name`      | MCP ọpa idamo                                        |
| `input_hash`     | sha256 ti titẹ sii (ko si fifuye isanwo ti o fipamọ) |
| `output_summary` | kukuru, truncated Lakotan                            |
| `duration_ms`    | odi akoko                                            |
| `api_key_id`     | olupe (asan)                                         |
| `success`        | `1` / `0`                                            |
| `error_code`     | koodu aṣiṣe ebute lori ikuna                         |
| `created_at`     | ISO timestamp                                        |

### Awọn iwe ibeere / lilo

Iwọnyi jẹ telemetry iṣiṣẹ (kii ṣe iṣayẹwo abojuto ni muna) ṣugbọn pin opo gigun ti epo idaduro kanna:

- `usage_history` — fun-ibere lilo yipo
- `call_logs` — ni kikun iwe ibeere fun kọọkan (koko-ọrọ si fila-ila, wo isalẹ)
- iwe ijabọ aṣoju `proxy_logs` — (koko ọrọ si fila-ila)
- log alaye alaye `request_detail_logs` — ogún (a tun ge ti o ba wa)

## Ẹ̀dà Ìṣètò Ibi Ìpamọ́

A dá `audit_log` sílẹ̀ nígbà tí a bá kọ́kọ́ nílò rẹ̀ nípasẹ̀ `ensureAuditLogSchema()`:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

A dá àwọn atọ́ka sílẹ̀ lórí `timestamp`, `action`, `actor`, `resource_type`,
`status`, àti `request_id`. Àwọn àwọ̀n tí kò sí nínú àwọn DB àtijọ́ ni a máa ń
fi kún un nípasẹ̀ `ALTER TABLE` nígbà tí a bá nílò wọn.

## Idaduro & afọmọ

Awọn iṣakoso ayika fun idaduro log ati awọn opin ila ni:

| Env var                     | Aiyipada | Kan si                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Igi-fila gige fun `call_logs`                    |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Igi-fila gige fun `proxy_logs`                   |

Ibẹrẹ ati eto isọdọmọ-itan-itan lilo mejeeji lo `retention.usageHistory`, ti o gbooro sii bi o ti nilo lati bo awọn ferese opin lilo ti nṣiṣe lọwọ. Ti iwe-ibẹrẹ ibẹrẹ ko ba le ka eto imulo yẹn, o fo piparẹ lilo-itan.

`cleanupExpiredLogs()` nṣiṣẹ idaduro idaduro. O ti ṣe eto lẹhin ibẹrẹ olupin lati `src/instrumentation-node.ts` lai duro de, nitorinaa ibẹrẹ ko duro fun apoeyin `usage_history` ti o tobi lati yiyi ati paarẹ. Iwe-iwọle naa n ṣiṣẹ ni abẹlẹ ni ọjọ UTC kan fun alaye ati awọn eso laarin awọn ọjọ (yipo ọjọ kọọkan ati paarẹ si tun ṣiṣẹ ni iṣiṣẹpọ lori SQLite), ati idaduro idaduro ti a ṣeto ṣe tẹlera lẹhin rẹ dipo agbekọja. Ṣiṣe kọọkan ṣe igbasilẹ iṣẹlẹ iṣayẹwo `compliance.cleanup` kan pẹlu awọn iṣiro piparẹ fun tabili kọọkan, ati iwe-ipamọ itan-akọọlẹ lilo ṣe igbasilẹ laini ilọsiwaju kan fun ọjọ paarẹ. Aṣoju gige iwe aṣoju jẹ ipele (`BATCH_SIZE = 5000`) lati yago fun awọn titiipa kikọ gigun. Awọn ori ila `call_logs` ti o ti pari ati awọn ori ila lori fila `call_logs` ti paarẹ 500 ni akoko kan. Iwe-iwọle naa jẹ eso si iṣẹlẹ iṣẹlẹ lẹhin ọkọọkan awọn ipele wọnyi, nitorinaa awọn ibeere wa laarin.

Ibere ifọwọyi-itan mimọ jẹ iyatọ si idaduro. Oju-iwe Awọn iwe ibeere ibeere n pe `POST /api/settings/purge-request-history`, eyiti o npa `call_logs`, ogún `request_detail_logs`, ati awọn ohun-ini ibeere agbegbe labẹ `${DATA_DIR}/call_logs/`.

Awọn aiyipada ni asọye ni `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Jade-jade `noLog` (fun bọtini API )

awọn bọtini API le ṣe afihan nitoribẹẹ ijabọ ipe isalẹ wọn ko wọle. Flag naa n gbe lori tabili `api_keys` (`no_log INTEGER DEFAULT 0`) ati pe o ṣe afihan sinu eto-iranti fun awọn iwo oju-ọna gbona.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Awọn oluranlọwọ (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — yiyipada titẹsi inu-iranti
- `isNoLog(apiKeyId)` — ṣayẹwo lori ọna ibeere; ṣubu pada si 30 s cache kika lati `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, koma-yapa) — ti kojọ tẹlẹ sinu eto-iranti lori bata; wulo nigba ti o ko ba le yi awọn iwe taara

Awọn iṣẹlẹ iṣayẹwo iṣakoso (iwọle, awọn ayipada olupese, awọn ipe irinṣẹ MCP, ati bẹbẹ lọ) jẹ** kii ṣe** fowo nipasẹ `noLog` — nikan-ibeere ijabọ wiwakọ ti yọ kuro.

### Jade jade fun-ibere (`x-omniroute-no-log`)

Onibara le jade ibeere ifọkasi ẹyọkan kuro ninu itẹramọṣẹ fifuye isanwo laisi ṣiṣẹda bọtini iyasọtọ kan. Firanṣẹ `x-omniroute-no-log: true` lori ibeere (`1` ati `yes` tun jẹ itẹwọgba, ọran-aibikita). O kan si gbogbo ipa ọna-ẹbi iwiregbe ti o nṣiṣẹ nipasẹ oluṣakoso iwiregbe: Iwiregbe Ipari, Awọn idahun, Awọn ifiranṣẹ, Awọn ipari ati ọna ibaramu Gemini. Laini ipe-ipe ti wa ni kikọ pẹlu aami igba rẹ, awoṣe, olupese, ipo, iye akoko ati iye tokini, ṣugbọn `request_body`, `response_body`, awọn akojọpọ ibeere ati awọn ohun elo opo gigun ti yọkuro.

Akọsori naa jẹ ORed pẹlu asia bọtini: bọtini no-log kan duro ko si log laibikita akọsori, ati pe akọsori ko le tun mu gedu ṣiṣẹ fun bọtini no-log. Akọsori ti yọ kuro ṣaaju ki o to dari ibeere naa ni oke.

Akọsori yii ṣe** kii ṣe** mu isediwon Memory tabi kaṣe atunmọ. Firanṣẹ `x-omniroute-no-memory: true` ati `x-omniroute-no-cache: true` lẹgbẹẹ rẹ nigbati ibeere naa ko gbọdọ tẹsiwaju akoonu ninu awọn eto abẹlẹ yẹn boya.

## REST API

| Opin ojuami                 | Ọna   | Apejuwe                                               | Òótọ́      |
| --------------------------- | ----- | ----------------------------------------------------- | --------- |
| `/api/compliance/audit-log` | `GET` | Awọn titẹ sii iṣayẹwo abojuto paginated pẹlu awọn asẹ | isakoso   |
| `/api/mcp/audit`            | `GET` | Awọn titẹ sii iṣayẹwo irinṣẹ MCP paginated            | (ṣisi-se) |
| `/api/mcp/audit/stats`      | `GET` | Iṣiro iṣayẹwo MCP ti kojọpọ                           | (ṣisi-se) |

Ko si aaye ipari CSV okeere ti a firanṣẹ loni — okeere lati dasibodu tabi beere aaye data SQLite taara.

### Ibeere `/api/compliance/audit-log`

Awọn params ibeere ti o ṣe atilẹyin (gbogbo iyan, gbogbo lo ibaamu `LIKE %value%` fun awọn asẹ ọrọ):

- `action`, `actor`, `target`, `resourceType` (tabi `resource_type`), `status`, `requestId` (tabi `request_id`)
- `from` / `since`, `to` / `until` — ISO timestamps, tabi ọjọ kan nikan (`YYYY-MM-DD`). Ọjọ kan nikan bẹrẹ ni ọganjọ UTC ni `from` / `since` ati pẹlu gbogbo ọjọ yẹn, ni UTC, ni `to` / `until`
- `limit` (aiyipada `50`, min `1`, max `500`)
- `offset` (aiyipada `0`, max `10_000`)

Idahun naa jẹ ọna JSON kan. Metadata oju-iwe ti pada ni awọn akọle: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Dashboard náà ń ṣàfihàn dátà àyẹ̀wò ní **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Ojú-ìwé náà ní taabu méjì:

- **Ìbámu** (`ComplianceTab.tsx`) — àwọn ìṣẹ̀lẹ̀ àyẹ̀wò alábòójútó láti
  `/api/compliance/audit-log`. Ó ń ṣe àlẹ̀mọ́ nípasẹ̀ irú ìṣẹ̀lẹ̀, ìpele ewu (info / warning
  / critical, tí a mú jáde láti action + status), àti àyè ọjọ́. A ń ṣírò ìpele
  ewu ní ẹ̀gbẹ́ client láti àwọn ọ̀rọ̀ action/status.
- **MCP** (`McpAuditTab.tsx`) — àyẹ̀wò irinṣẹ́ MCP láti `/api/mcp/audit`, pẹ̀lú
  àwọn àsẹ̀ nípasẹ̀ orúkọ irinṣẹ́ àti àṣeyọrí/ìkùnà.

Àwọn taabu méjèèjì ń pín sí ojú-ìwé pẹ̀lú ìwọ̀n ojú-ìwé `50` (ìbámu) àti `25` (MCP).

## Àwọn Olùrànlọ́wọ́ Ẹ̀rí Ìwọlé Olùpèsè

`src/lib/compliance/providerAudit.ts` ń pèsè àwọn olùrànlọ́wọ́ ìṣètò tí àwọn
route ìṣàkóso olùpèsè ń lò nígbà tí wọ́n bá ń ṣẹ̀dá àwọn ìṣẹ̀lẹ̀ ẹ̀rí ìwọlé:

- `summarizeProviderConnectionForAudit(connection)` — yọ `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, àti
  `providerSpecificData.consoleApiKey` kúrò kí a tó kọ snapshot àsopọ̀ náà
  sí `details`.
- `getProviderAuditTarget(connection)` — ṣe àkópọ̀ ọ̀rọ̀
  `"<provider>:<name|id>"` tí ó dúró ṣinṣin fún pápá `target`.
- `extractProviderWarnings(...payloads)` — ṣàyẹ̀wò àwọn ìdáhùn olùpèsè fún
  àwọn ìkìlọ̀ ìlànà/ààbò (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ó sì
  ṣàfihàn tó ìbámu 5, tí a gé ọ̀kọ̀ọ̀kan kúrú sí àmì-lẹ́tà 400.

## Àwọn Ìlànà Tó Dára Jù

- Ṣàmì sí àwọn kọ́kọ́rọ́ API tó ń bójú tó PII (ọ̀ràn òfin, ìṣègùn, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ) pẹ̀lú `noLog: true`.
- Ṣàtúnṣe `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` láti bá ìlànà
  ìpamọ́ rẹ mu. Àwọn àìfọwọ́yí ọjọ́ 7 náà ṣọ́ra.
- Fi tábìlì àyẹ̀wò ránṣẹ́ síta kúrò lórí pẹpẹ (`sqlite3 dump`) ní gbogbo ìgbà
  tí ètò ìbámu rẹ bá béèrè — kò sí ibi ìpamọ́ àkóónú tí a kọ sínú rẹ̀.
- Tọpinpin iye `auth.login.failed` àti `auth.login.locked` fún ṣíṣàwárí
  ìkọlù brute-force.
- Nígbà fífikún àwọn endpoint alábòójútó tuntun, pe `logAuditEvent({ ... })` pẹ̀lú
  ọ̀rọ̀ action `domain.verb.outcome` tí ó dúró ṣinṣin, kí o sì fi àyíká ìbéèrè ránṣẹ́ nípasẹ̀
  `getAuditRequestContext(request)` kí IP àti `requestId` lè gba sílẹ̀
  láìfọwọ́ṣe.

## Wo Pẹ̀lú

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — ìbòjúbojú PII, ìfàṣẹwọlé àṣẹ ìtọ́ni
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — àkójọ irinṣẹ́ MCP àti àwọn ààlà ìlò
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — ìtọ́kasí kíkún fún àwọn oníyípadà àyíká
- Orísun: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
