# Compliance & Audit (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Isi mmalite nke eziokwu:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute na-edekọ omume nhazi, mmemme nyocha, mgbanwe okirikiri ndụ onye na-eweta, yana arịrịọ MCP na tebụl nyocha nke SQLite kwadoro. Ibe a na-ekpuchi ihe a na-abanye, ebe ọ dị ndụ, ogologo oge ọ na-ejigide, ka igodo API nwere ike isi pụọ, yana otu esi ajụ data ahụ.

Mmejuputa a na-ebi na `src/lib/compliance/index.ts` (T-43 — "Njikwa Nkwekọrịta") na `src/lib/compliance/providerAudit.ts`. Audit na-ede, ọ dịghị mgbe ị ga-atụfu: na ọdịda ọ bụla a na-eloda oku a n'ime jụụ ka ndekọ nyocha enweghị ike imebi isi arịrịọ.

## Ihe Edebanyere

### Ihe omume nyocha nchịkwa (`audit_log`)

Oku ọ bụla na-akpọ `logAuditEvent({ action, actor, target, details, ... })` na-emepụta otu ahịrị. Ụdọ ihe omume na-agbaso ụkpụrụ `domain.verb` (ma ọ bụ `domain.verb.outcome`). Ụdị omume akwadoro n'ime osisi gụnyere:

| Omume                                | Isi mmalite                                                         |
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

Ntinye ọ bụla na-ejide `action`, `actor` (ndabara na `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, na `timestamp`. Igodo nwere mmetụta (`apiKey`, `accessToken`, `refreshToken`, `password`, ihe ọ bụla dabara `*token`/`*secret`/`*apikey`, wdg) na-emegharị ugboro ugboro na `"[redacted]"` tupu e dee ahịrị ahụ.

ahịrị `api_key.auth.touch` na-edekọ metadata igodo API na-aga nke ọma na nchọta na-agụ (GET/HEAD) nke na-eruteghị ndekọ arịrịọ: igodo, mgbe, yana ụzọ ahaziri ahazi, jikọtara ya ma kpuchie ya na ahịrị 1,000. Awụpụ igodo nwere `noLog` na igodo gburugburu. A na-agbakwunye adreesị IP onye na-akpọ oku na onye nnọchite ọrụ naanị mgbe ọkọlọtọ njirimara `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` dị (gbanyụọ na ndabara).

### oku ngwá ọrụ MCP (`mcp_tool_audit`)

Akpọku ngwa ọrụ MCP ọ bụla na-ede ahịrị site na `open-sse/mcp-server/audit.ts`. Atụmatụ (sitere na `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Ogidi            | Ihe ndetu                                         |
| ---------------- | ------------------------------------------------- |
| `id`             | autoincrement                                     |
| `tool_name`      | MCP njirimara ngwaọrụ                             |
| `input_hash`     | sha256 nke ntinye (anaghị echekwa ụgwọ akwụ ụgwọ) |
| `output_summary` | mkpirisi, mkpirisi mkpirisi                       |
| `duration_ms`    | oge mgbidi                                        |
| `api_key_id`     | onye na-akpọ oku (enweghị ike ime)                |
| `success`        | `1` / `0`                                         |
| `error_code`     | koodu njehie ọnụ na ọdịda                         |
| `created_at`     | ISO timestamp                                     |

### Ndekọ arịrịọ / ojiji

Ndị a bụ telemetry na-arụ ọrụ (ọ bụghị nyocha nke ọma) mana kekọrịta otu ọkpọkọ njide:

- `usage_history` — mpịakọta kwa-arịọ arịrịọ
- `call_logs` — zuru ndekọ ndekọ arịrịọ ọ bụla (n'okpuru okpu ahịrị, lee n'okpuru)
- ndekọ okporo ụzọ `proxy_logs` — proxy (nke dị n'ahịrị-okpu)
- ndekọ arịrịọ zuru ezu `request_detail_logs` — legacy (ka na-akwacha ma ọ bụrụ na ọ dị)

## Atụmatụ Nchekwa

A na-emepụta `audit_log` naanị mgbe ọ dị mkpa site na `ensureAuditLogSchema()` n'oge mbụ e ji ya mee ihe:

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

A na-emepụta ndeksi na `timestamp`, `action`, `actor`, `resource_type`,
`status`, na `request_id`. A na-agbakwunye kọlụm ndị na-adịghị na DB ochie site na
`ALTER TABLE` mgbe ọ dị mkpa.

## Ndobe & Nhicha

Njikwa gburugburu maka njide log na oke ahịrị bụ:

| Env var                     | Ọdabara  | Na-emetụta                                       |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Mkpụbelata okpu ahịrị maka `call_logs`           |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Mkpụbelata okpu ahịrị maka `proxy_logs`          |

Mmalite na ahaziri ojiji- akụkọ ihe mere eme ha na-eji `retention.usageHistory`, gbatịpụrụ ka achọrọ iji kpuchie windo oke ojiji na-arụ ọrụ. Ọ bụrụ na ngafe mmalite enweghị ike ịgụ amụma ahụ, ọ na-amachapụ mkpochapụ ojiji-akụkọ ihe mere eme.

`cleanupExpiredLogs()` na-agba ngafe njide. A na-ahazi ya ka ịmalitere ihe nkesa site na `src/instrumentation-node.ts` na-echeghị ya, yabụ mmalite anaghị echere ka atụgharị ma ihichapụ nnukwu azụ azụ `usage_history` kubiela. Nfefe ahụ na-agba n'azụ otu ụbọchị UTC kwa nkwupụta wee na-amịpụta n'etiti ụbọchị (mkpokọta na ihichapụ ụbọchị ọ bụla ka na-arụ ọrụ synchronously na SQLite), na ngafe njide akwadoro na-aga n'azụ ya kama ịgbakọta. Ọsọ ọ bụla na-edekọ mmemme nyocha `compliance.cleanup` yana ọnụ ọgụgụ ihichapụ tebụl kwa, yana ngafe-akụkọ ihe mere eme na-edekọ otu ahịrị ọganihu kwa ụbọchị ehichapụ. A na-akpụkọta ihe ndekọ aha proxy (`BATCH_SIZE = 5000`) iji zere mkpọchi ide ogologo. Ahịrị na ahịrị `call_logs` kubiela n'elu okpu `call_logs` na-ehichapụ 500 n'otu oge. Nfefe ahụ na-ebute akaghị mmemme mgbe nke ọ bụla n'ime ihe ndị a gasịrị, ya mere a na-enye arịrịọ n'etiti.

Arịrịọ akwụkwọ ntuziaka-nhicha akụkọ ihe mere eme dị iche na njigide. Ibe ndekọ arịrịọ a na-akpọ `POST /api/settings/purge-request-history`, nke na-ehichapụ `call_logs`, ihe nketa `request_detail_logs`, yana ngwa arịrịọ mpaghara n'okpuru `${DATA_DIR}/call_logs/`.

A kọwapụtara ndapụta na `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Nwepu (kwa igodo API )

Enwere ike ịdeba igodo API ka abanyeghị na okporo ụzọ oku ala ha. Ọkọlọtọ na-ebi na tebụl `api_keys` (`no_log INTEGER DEFAULT 0`) ma na-egosipụta ya n'ime ebe nchekwa edobere maka nlele ụzọ ọkụ.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Ndị enyemaka (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — tụgharịa ntinye ebe nchekwa
- `isNoLog(apiKeyId)` — enyocha na ụzọ arịrịọ; daa azụ na skịta 30 echekwara na `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, rikoma-kewapụrụ) — ebugoro n'ime ebe nchekwa edobere na buut; bara uru mgbe ị nweghị ike ịgbanwuo kọlụm ozugbo

Ihe omume nyocha nchịkwa (nbanye, mgbanwe ndị na-eweta, oku ngwá ọrụ MCP, wdg) bụ** ọ bụghị** nke `noLog` — metụtara bụ naanị ndenye okporo ụzọ ọ bụla ka a na-ewepụ.

### Mpụpụ maka arịrịọ ọ bụla (`x-omniroute-no-log`)

Onye ahịa nwere ike ịhọrọ otu arịrịọ ntinye aka na nkwụsi ike n'ịkwụ ụgwọ na-emepụtaghị igodo raara onwe ya nye. Ziga `x-omniroute-no-log: true` na arịrịọ (`1` na `yes` na-anabatakwa, ikpe enweghị mmetụta). Ọ na-emetụta ụzọ nkata-ezinaụlọ ọ bụla na-aga site na onye na-ahụ maka nkata: Mmecha nkata, nzaghachi, ozi, mmecha na ụzọ Gemini dakọtara. A ka na-ede ahịrị ndekọ oku na akara oge ya, ihe nlere anya, onye na-eweta ya, ọkwa ya, ogologo oge na ọnụ ọgụgụ akara ya, mana `request_body`, `response_body`, nchịkọta arịrịọ na ihe arụrụ arụ ọrụ pipeline ka ewepụrụ.

Ihe nkụnye eji isi mee bụ ORed nwere ọkọlọtọ igodo: igodo enweghị ndekọ na-adịgide na-enweghị ndekọ n'agbanyeghị nkụnye eji isi mee, na nkụnye eji isi mee enweghị ike ịmeghachi ndekọ ndekọ maka igodo enweghị ndekọ. A na-ewepụ nkụnye eji isi mee tupu ebuga arịrịọ a n'elu mmiri.

nkụnye eji isi mee** ọ bụghị** gbanyụọ mmịpụta ebe nchekwa ma ọ bụ cache semantic. Ziga `x-omniroute-no-memory: true` na `x-omniroute-no-cache: true` n'akụkụ ya mgbe arịrịọ ahụ agaghị adịgide n'ime ọdịnaya na sistemụ ndị ahụ.

## REST API

| Ebe njedebe                 | Usoro | Nkọwa                                           | Auth       |
| --------------------------- | ----- | ----------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | Ntinye nyocha nke onye nlekọta nwere ihe nzacha | njikwa     |
| `/api/mcp/audit`            | `GET` | Ndenye nyocha ngwa MCP nke emechiri emechi      | (oghe-sse) |
| `/api/mcp/audit/stats`      | `GET` | Ngụkọta MCP nyocha stats                        | (oghe-sse) |

Enweghị ebe ngwụcha mbupụ CSV ka ebupugoro taa — mbupụ site na dashboard ma ọ bụ jụọ SQLite nchekwa data ozugbo.

### Na-ajụ `/api/compliance/audit-log`

Ngwa ajụjụ akwadoro (nhọrọ niile, ha niile na-eji `LIKE %value%` dakọtara maka nzacha ederede):

- `action`, `actor`, `target`, `resourceType` (ma ọ bụ `resource_type`), `status`, `requestId` (ma ọ bụ `request_id`)
- `from` / `since`, `to` / `until` — ISO timestamps, ma ọ bụ ụbọchị naanị (`YYYY-MM-DD`). Ụbọchị naanị na-amalite n'etiti abalị UTC na `from` / `since` na-agụnye ụbọchị ahụ dum, na UTC, na `to` / `until`
- `limit` (nke bu `50`, min `1`, max `500`)
- `offset` (nke bu `0`, max `10_000`)

Nzaghachi bụ usoro JSON. A na-eweghachite metadata pagination na nkụnye eji isi mee: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Dashboard ahụ na-egosi data nyocha na **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Ibe ahụ nwere taabụ abụọ:

- **Nrubeisi** (`ComplianceTab.tsx`) — mmemme nyocha nchịkwa sitere na
  `/api/compliance/audit-log`. Ọ na-enyocha site n’ụdị mmemme, ogo ịdị njọ (ozi / ịdọ aka ná ntị
  / dị oke egwu, nke e si na action + status nweta), na oke ụbọchị. A na-agbakọ
  ogo ịdị njọ n’akụkụ client site na eriri action/status.
- **MCP** (`McpAuditTab.tsx`) — nyocha ngwa MCP sitere na `/api/mcp/audit`, nwere
  nzacha site n’aha ngwa na ihe ịga nke ọma/ọdịda.

Taabụ abụọ ahụ na-ekewa ibe site n’iji nha ibe `50` (nrubeisi) na `25` (MCP).

## Ihe Enyemaka Maka Nzere Provider

`src/lib/compliance/providerAudit.ts` na-enye ihe enyemaka nhazi ndị routes
njikwa provider na-eji mgbe ha na-ewepụta mmemme nzere:

- `summarizeProviderConnectionForAudit(connection)` — na-ewepụ `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, na
  `providerSpecificData.consoleApiKey` tupu e dee snapshot njikọ ahụ na
  `details`.
- `getProviderAuditTarget(connection)` — na-emepụta eriri kwụsiri ike
  `"<provider>:<name|id>"` maka mpaghara `target`.
- `extractProviderWarnings(...payloads)` — na-enyocha nzaghachi provider maka
  ịdọ aka ná ntị gbasara amụma/nchekwa (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ma
  gosipụta ihe ruru nsonaazụ 5, ebe a na-ebiri nke ọ bụla ka ọ bụrụ mkpụrụedemede 400.

## Omume Kachasị Mma

- Kanye igodo API ndị na-ejikwa PII (iwu, ahụike, wdg.) akara site na `noLog: true`.
- Hazie `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` ka ha kwekọọ na
  amụma njigide gị. Ndabara ụbọchị 7 ahụ na-akpachapụ anya.
- Bupụ tebụl nyocha ahụ pụọ na nyiwe (`sqlite3 dump`) n’usoro oge ọ bụla
  mmemme nrubeisi gị chọrọ — enweghị nchekwa ogologo oge arụnyere n’ime ya.
- Soro ọnụọgụ `auth.login.failed` na `auth.login.locked` iji chọpụta
  mwakpo nnwale okwuntughe ugboro ugboro.
- Mgbe ị na-agbakwụnye ebe njedebe nchịkwa ọhụrụ, kpọọ `logAuditEvent({ ... })` site n’iji
  eriri action `domain.verb.outcome` kwụsiri ike ma nyefee ọnọdụ request site na
  `getAuditRequestContext(request)` ka e wee weghara IP na `requestId`
  na-akpaghị aka.

## Hụkwa

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — izochi PII, ntinye prompt
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalọgụ ngwá ọrụ MCP na oke ikike
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — ntụaka zuru ezu nke mgbanwe env
- Ebe mmalite: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
