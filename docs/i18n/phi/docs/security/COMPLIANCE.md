# Compliance & Audit (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Pinagmulan ng katotohanan:** `src/lib/compliance/`, `src/app/api/compliance/`

Itinatala OmniRoute ang mga administratibong aksyon, mga kaganapan sa pagpapatotoo, mga pagbabago sa lifecycle ng kredensyal ng provider, at mga invocation MCP tool sa mga talahanayan ng audit na sinusuportahan ng SQLite. Sinasaklaw ng page na ito kung ano ang nala-log, kung saan ito nakatira, gaano katagal ito pinananatili, paano maaaring mag-opt out ang mga API key, at kung paano i-query ang data.

Ang pagpapatupad ay nabubuhay sa `src/lib/compliance/index.ts` (T-43 — "Mga Kontrol sa Pagsunod") at `src/lib/compliance/providerAudit.ts`. Ang pag-audit ay nagsusulat na hindi kailanman magtapon: sa anumang pagkabigo ang tawag ay tahimik na nilamon kaya ang pag-log ng audit ay hindi maaaring masira ang pangunahing daloy ng kahilingan.

## Ano ang Naka-log

### Mga kaganapan sa pag-audit ng administratibo (`audit_log`)

Ang bawat tawag sa `logAuditEvent({ action, actor, target, details, ... })` ay gumagawa ng isang row. Ang mga string ng pagkilos ay sumusunod sa isang `domain.verb` (o `domain.verb.outcome`) na pattern. Kasama sa mga kumpirmadong in-tree na uri ng pagkilos ang:

| Aksyon                               | Pinagmulan                                                          |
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

Ang bawat entry ay kumukuha ng `action`, `actor` (default sa `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, at `timestamp`. Ang mga sensitibong key (`apiKey`, `accessToken`, `refreshToken`, `password`, anumang bagay na tumutugma `*token`/`*secret`/`*apikey`, atbp.) ay recursively redacted sa `"[redacted]"` bago isulat ang row.

Ang mga `api_key.auth.touch` row ay nagtatala ng matagumpay na API-key metadata at mga discovery reads (GET/HEAD) na hindi kailanman umabot sa log ng kahilingan: kung aling key, kailan, at ang na-normalize na path, pinagsama at nilimitahan sa 1,000 row. Nilaktawan ang mga key na may `noLog` at environment key. Ang IP address ng tumatawag at user-agent ay idinaragdag lamang kapag ang `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` feature flag ay naka-on (naka-off bilang default).

### MCP tool na tawag (`mcp_tool_audit`)

Ang bawat MCP tool invocation ay nagsusulat ng isang row sa pamamagitan ng `open-sse/mcp-server/audit.ts`. Schema (mula sa `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolum            | Mga Tala                                       |
| ---------------- | ---------------------------------------------- |
| `id`             | autoincrement                                  |
| `tool_name`      | MCP tool identifier                            |
| `input_hash`     | sha256 ng input (walang naka-imbak na payload) |
| `output_summary` | maikli, pinutol na buod                        |
| `duration_ms`    | oras sa dingding                               |
| `api_key_id`     | tumatawag (nullable)                           |
| `success`        | `1` / `0`                                      |
| `error_code`     | terminal error code sa pagkabigo               |
| `created_at`     | ISO timestamp                                  |

### Mga log ng kahilingan / paggamit

Ito ay operational telemetry (hindi mahigpit na admin audit) ngunit pareho ang pipeline ng pagpapanatili:

- `usage_history` — per-request na roll-up sa paggamit
- `call_logs` — full per-request log (napapailalim sa row-cap, tingnan sa ibaba)
- `proxy_logs` — proxy traffic log (napapailalim sa row-cap)
- `request_detail_logs` — legacy na detalyadong log ng kahilingan (pinutol pa rin kung mayroon)

## Schema ng Storage

Ang `audit_log` ay ginagawa nang lazy ng `ensureAuditLogSchema()` sa unang paggamit:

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

Ginagawa ang mga index sa `timestamp`, `action`, `actor`, `resource_type`,
`status`, at `request_id`. Ang mga nawawalang column sa mga legacy DB ay idinaragdag sa pamamagitan ng
`ALTER TABLE` kapag kinakailangan.

## Pagpapanatili at Paglilinis

Ang mga kontrol sa kapaligiran para sa pagpapanatili ng log at mga limitasyon ng row ay:

| Env var                     | Default  | Nalalapat sa                                     |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Row-cap trim para sa `call_logs`                 |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Row-cap trim para sa `proxy_logs`                |

Ang startup at naka-iskedyul na paglilinis sa kasaysayan ng paggamit ay parehong gumagamit `retention.usageHistory`, pinalawig kung kinakailangan upang masakop ang mga aktibong window ng limitasyon sa paggamit. Kung hindi mabasa ng startup pass ang patakarang iyon, nilalaktawan nito ang pagtanggal sa kasaysayan ng paggamit.

pinapatakbo `cleanupExpiredLogs()` ang retention pass. Ito ay naka-iskedyul pagkatapos ng pagsisimula ng server mula sa `src/instrumentation-node.ts` nang hindi hinihintay, kaya ang startup ay hindi naghihintay para sa isang malaking expired `usage_history` backlog na ma-roll up at matanggal. Ang pass ay tumatakbo sa background ng isang UTC araw bawat statement at magbubunga sa pagitan ng mga araw (ang bawat araw na rollup at delete ay gumaganap pa rin nang sabay-sabay sa SQLite), at ang naka-iskedyul na retention pass ay nagse-serialize sa likod nito sa halip na mag-overlap. Ang bawat pagtakbo ay nagla-log ng isang `compliance.cleanup` audit event na may per-table delete counts, at ang usage-history pass ay nag-log ng isang progress line bawat natanggal na araw. Ang proxy log trimming ay batched (`BATCH_SIZE = 5000`) upang maiwasan ang mahabang write lock. Ang mga nag-expire na `call_logs` na row at row sa ibabaw ng `call_logs` cap ay tinatanggal nang 500 sa bawat pagkakataon. Ang pass ay magbubunga sa loop ng kaganapan pagkatapos ng bawat isa sa mga batch na ito, kaya ang mga kahilingan ay inihahatid sa pagitan.

Ang manu-manong kahilingan-paglilinis ng kasaysayan ay hiwalay sa pagpapanatili. Ang pahina ng Mga Log ng Kahilingan ay tumatawag ng `POST /api/settings/purge-request-history`, na nagtatanggal ng `call_logs`, legacy `request_detail_logs`, at mga artifact ng lokal na kahilingan sa ilalim ng `${DATA_DIR}/call_logs/`.

Ang mga default ay tinukoy sa `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (bawat API key)

Ang mga API key ay maaaring i-flag upang ang kanilang downstream na trapiko ng tawag ay hindi naka-log. Nakatira ang flag sa `api_keys` table (`no_log INTEGER DEFAULT 0`) at naka-mirror sa isang in-memory set para sa mga hot-path lookup.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Mga Katulong (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — i-toggle ang in-memory na entry
- `isNoLog(apiKeyId)` — na naka-check sa path ng kahilingan; bumabalik sa 30 s na naka-cache na read mula sa `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, comma-separated) — na paunang na-load sa in-memory set sa boot; kapaki-pakinabang kapag hindi mo maaaring direktang i-toggle ang column

Ang mga kaganapan sa administratibong pag-audit (pag-login, mga pagbabago sa provider, mga tawag MCP tool, atbp.) ay** hindi** apektado ng `noLog` — lamang sa bawat kahilingan sa pag-log ng trapiko ang hindi pinasali.

### Bawat kahilingan sa pag-opt out (`x-omniroute-no-log`)

Ang isang kliyente ay maaaring mag-opt ng isang kahilingan sa paghihinuha mula sa pagtitiyaga ng payload nang hindi gumagawa ng nakalaang key. Ipadala `x-omniroute-no-log: true` sa kahilingan (`1` at `yes` ay tinatanggap din, case-insensitive). Nalalapat ito sa bawat ruta ng chat-family na tumatakbo sa tagapangasiwa ng chat: Mga Pagkumpleto ng Chat, Mga Tugon, Mga Mensahe, Mga Pagkumpleto at ang landas na tugma sa Gemini. Ang row ng call-log ay nakasulat pa rin kasama ang timestamp, modelo, provider, status, tagal at mga bilang ng token nito, ngunit inalis `request_body`, `response_body`, mga buod ng kahilingan at pipeline artifact.

Ang header ay ORed na may key na flag: ang isang walang-log na key ay mananatiling walang-log anuman ang header, at ang header ay hindi maaaring muling paganahin ang pag-log para sa isang walang-log na key. Ang header ay tinanggal bago ang kahilingan ay ipasa sa upstream.

Ginagawa ng header na ito** hindi** huwag paganahin ang Memory extraction o ang semantic cache. Magpadala `x-omniroute-no-memory: true` at `x-omniroute-no-cache: true` sa tabi nito kapag ang kahilingan ay hindi dapat magpatuloy sa nilalaman sa mga subsystem na iyon.

## REST API

| Endpoint                    | Pamamaraan | Paglalarawan                                  | Awth       |
| --------------------------- | ---------- | --------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`      | Paginated admin audit entry na may mga filter | pamamahala |
| `/api/mcp/audit`            | `GET`      | Mga entry sa pag-audit MCP tool na may pahina | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`      | Pinagsama-samang MCP audit stats              | (open-sse) |

Walang CSV export endpoint na ipinadala ngayon — export mula sa dashboard o direktang i-query ang SQLite database.

### Nagtatanong `/api/compliance/audit-log`

Mga sinusuportahang query params (lahat ng opsyonal, lahat ay gumagamit ng `LIKE %value%` na pagtutugma para sa mga filter ng teksto):

- `action`, `actor`, `target`, `resourceType` (o `resource_type`), `status`, `requestId` (o `request_id`)
- `from` / `since`, `to` / `until` — ISO timestamp, o isang petsa lamang (`YYYY-MM-DD`). Magsisimula ang isang petsa sa hatinggabi UTC sa `from` / `since` at kasama ang buong araw na iyon, sa UTC, sa `to` / `until`
- `limit` (default `50`, min `1`, max `500`)
- `offset` (default `0`, max `10_000`)

Ang tugon ay isang JSON array. Ang metadata ng pagbilang ng pahina ay ibinalik sa mga header: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Inilalantad ng dashboard ang audit data sa **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). May dalawang tab ang pahina:

- **Pagsunod** (`ComplianceTab.tsx`) — mga admin audit event mula sa
  `/api/compliance/audit-log`. Nagfi-filter ayon sa uri ng event, kalubhaan (info / warning
  / critical, na hinango mula sa action + status), at saklaw ng petsa. Ang kalubhaan ay
  kinukuwenta sa client-side mula sa mga action/status string.
- **MCP** (`McpAuditTab.tsx`) — MCP tool audit mula sa `/api/mcp/audit`, na may
  mga filter ayon sa pangalan ng tool at tagumpay/pagkabigo.

Parehong gumagamit ng pagination ang mga tab, na may mga laki ng pahina na `50` (pagsunod) at `25` (MCP).

## Mga Helper para sa Kredensyal ng Provider

Nagbibigay ang `src/lib/compliance/providerAudit.ts` ng mga shaping helper na ginagamit ng mga
route sa pamamahala ng provider kapag naglalabas ang mga ito ng mga credential event:

- `summarizeProviderConnectionForAudit(connection)` — inaalis ang `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, at
  `providerSpecificData.consoleApiKey` bago isulat ang snapshot ng koneksyon sa
  `details`.
- `getProviderAuditTarget(connection)` — bumubuo ng stable na
  `"<provider>:<name|id>"` string para sa field na `target`.
- `extractProviderWarnings(...payloads)` — sinusuri ang mga tugon ng provider para sa
  mga babala sa patakaran/kaligtasan (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) at
  inilalantad ang hanggang 5 tugma, na ang bawat isa ay pinaikli sa 400 character.

## Mga Pinakamahusay na Kasanayan

- Markahan ang mga API key na humahawak ng PII (legal, medikal, atbp.) gamit ang `noLog: true`.
- I-tune ang `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` upang matugunan ang inyong
  patakaran sa pagpapanatili. Konserbatibo ang mga default na 7 araw.
- I-export ang audit table sa labas ng platform (`sqlite3 dump`) ayon sa anumang iskedyul na
  kinakailangan ng inyong programa sa pagsunod — walang built-in na pag-archive.
- Subaybayan ang bilang ng `auth.login.failed` at `auth.login.locked` para sa pagtukoy ng
  brute-force.
- Kapag nagdaragdag ng mga bagong admin endpoint, tawagin ang `logAuditEvent({ ... })` gamit ang isang stable na
  `domain.verb.outcome` action string at ipasa ang request context sa pamamagitan ng
  `getAuditRequestContext(request)` upang awtomatikong makuha ang IP at `requestId`.

## Tingnan Din

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — pagtatakip ng PII, prompt injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalogo at mga saklaw ng MCP tool
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — kumpletong sanggunian ng mga environment variable
- Pinagmulan: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
