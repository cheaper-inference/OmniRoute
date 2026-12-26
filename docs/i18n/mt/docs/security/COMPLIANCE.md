# Compliance & Audit (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sors tal-verità:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute jirreġistra azzjonijiet amministrattivi, avvenimenti ta’ awtentikazzjoni, bidliet fiċ-ċiklu tal-ħajja tal-kredenzjali tal-fornitur, u invokazzjonijiet tal-għodda MCP għal tabelli ta’ verifika sostnuti minn SQLite. Din il-paġna tkopri dak li jiġi illoggjat, fejn jgħix, kemm idum jinżamm, kif iċ-ċwievet API jistgħu jagħżlu barra, u kif tistaqsi d-dejta.

L-implimentazzjoni tgħix `src/lib/compliance/index.ts` (T-43 — "Kontrolli ta' Konformità") u `src/lib/compliance/providerAudit.ts`. Il-kitba tal-awditjar qatt ma tarmi: fuq kwalunkwe falliment is-sejħa tinbela’ fis-skiet sabiex il-logging tal-awditjar ma jkunx jista’ jkisser il-fluss tat-talba prinċipali.

## What Gets Logged

### Avvenimenti ta' verifika amministrattiva (`audit_log`)

Kull sejħa għal `logAuditEvent({ action, actor, target, details, ... })` tipproduċi ringiela waħda. Kordi ta' azzjoni jsegwu mudell `domain.verb` (jew `domain.verb.outcome`). Tipi ta’ azzjoni ikkonfermati fis-siġra jinkludu:

| Azzjoni                              | Sors                                                                |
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

Kull dħul jaqbad `action`, `actor` (defaults għal `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, u `timestamp`. Iċ-ċwievet sensittivi (`apiKey`, `accessToken`, `refreshToken`, `password`, kull ħaġa li taqbel `*token`/`*secret`/`*apikey`, eċċ.) huma rediġjati b'mod rikorsiv għal `"[redacted]"` qabel ma tinkiteb ir-ringiela.

ringieli `api_key.auth.touch` jirreġistraw metadata ta 'ċavetta API u qari ta' skoperta b'suċċess (GET/HEAD) li qatt ma jilħqu l-ġurnal tat-talba: liema ċavetta, meta, u l-mogħdija normalizzata, ngħaqdu u b'limitu ta '1,000 ringiela. Iċ-ċwievet `noLog` u ċ-ċavetta tal-ambjent jinqabżu. L-indirizz IP ta' min iċempel u l-utent-aġent huma miżjuda biss meta l-bandiera tal-karatteristika `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` tkun mixgħula (mitfi b'mod awtomatiku).

### MCP tool calls (`mcp_tool_audit`)

Kull invokazzjoni għodda MCP tikteb ringiela permezz `open-sse/mcp-server/audit.ts`. Skema (minn `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolonna          | Noti                                        |
| ---------------- | ------------------------------------------- |
| `id`             | awtoinkrement                               |
| `tool_name`      | MCP għodda identifikatur                    |
| `input_hash`     | sha256 tal-input (l-ebda tagħbija maħżuna)  |
| `output_summary` | sommarju qasir u maqtugħ                    |
| `duration_ms`    | ħin tal-ħajt                                |
| `api_key_id`     | min iċempel (nullable)                      |
| `success`        | `1` / `0`                                   |
| `error_code`     | kodiċi ta 'żball tat-terminal mal-falliment |
| `created_at`     | ISO timestamp                               |

### Talba / zkuk tal-użu

Dawn huma telemetrija operattiva (mhux strettament verifika amministrattiva) iżda jaqsmu l-istess pipeline ta 'żamma:

- `usage_history` — per-request usage roll-up
- `call_logs` — reġistru sħiħ għal kull talba (suġġett għal row-cap, ara hawn taħt)
- `proxy_logs` — proxy traffic log (suġġett għal row-cap)
- `request_detail_logs` — wirt reġistru dettaljat tar-rikjesta (għadu maqtugħ jekk preżenti)

## Skema tal-Ħażna

`audit_log` tinħoloq b’mod differit minn `ensureAuditLogSchema()` mal-ewwel użu:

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

Jinħolqu indiċijiet fuq `timestamp`, `action`, `actor`, `resource_type`,
`status`, u `request_id`. Kolonni neqsin f’DBs antiki jiżdiedu permezz ta’
`ALTER TABLE` meta jkun meħtieġ.

## Żamma u Tindif

Żewġ twieqi separati taż-żamma huma onorati:

| Env var                     | Default  | Japplika għal                                                     |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Row-cap trim for `call_logs`                                      |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Row-cap trim for `proxy_logs`                                     |

`cleanupExpiredLogs()` runs retention pass. Huwa skedat wara l-istartjar tas-server minn `src/instrumentation-node.ts` mingħajr ma jkun mistenni, għalhekk l-istartjar ma jistenna li `usage_history` backlog kbir skadut jiġi rrumblat u mħassar. Il-pass jimxi fl-isfond UTC jum għal kull dikjarazzjoni u jrendi bejn il-jiem (ir-rollup u t-tħassir ta 'kull jum għadhom jeżegwixxu b'mod sinkroniku fuq SQLite), u l-pass ta' żamma skedat jisserilizza warajh minflok ma jikkoinċidi. Kull ġirja tirreġistra avveniment ta' verifika `compliance.cleanup` bl-għadd tat-tħassir għal kull tabella, u l-pass tal-istorja tal-użu jirreġistra linja ta' progress għal kull jum imħassra. It-tirqim tal-log tal-prokura huwa miġbur (`BATCH_SIZE = 5000`) biex jiġu evitati serraturi tal-kitba fit-tul. Ringieli `call_logs` skaduti u ringieli fuq il-kappa `call_logs` jitħassru 500 kull darba. Il-pass iwassal għal-linja tal-avvenimenti wara kull wieħed minn dawn il-lottijiet, għalhekk it-talbiet jiġu moqdija bejniethom.

It-tindif manwali tal-istorja tat-talba huwa separat miż-żamma. Il-paġna Request Logs issejjaħ `POST /api/settings/purge-request-history`, li tħassar `call_logs`, legacy `request_detail_logs`, u artifacts ta' rikjesta lokali taħt `${DATA_DIR}/call_logs/`.

Id-defaults huma definiti `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (għal kull ċavetta API )

API keys jistgħu jiġu mmarkati sabiex it-traffiku downstream tas-sejħa tagħhom ma jiġix irreġistrat. Il-bandiera tgħix fuq it-tabella `api_keys` (`no_log INTEGER DEFAULT 0`) u hija riflessa f'sett fil-memorja għal lookups hot-path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Helpers (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — toggle l-entrata fil-memorja
- `isNoLog(apiKeyId)` — iċċekkjat fuq il-mogħdija tat-talba; jaqa 'lura għal 30 s cached jinqara minn `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, comma-separated) — mgħobbi minn qabel fis-sett fil-memorja fuq il-boot; utli meta ma tistax taqleb il-kolonna direttament

Avvenimenti ta 'awditjar amministrattiv (login, bidliet fil-fornitur, sejħiet għall-għodda MCP, eċċ.) huma** le** affettwati minn `noLog` — illoggjar tat-traffiku għal kull talba biss huwa opt out.

### Opt-out għal kull talba (`x-omniroute-no-log`)

Klijent jista' jagħżel talba ta' inferenza waħda mill-persistenza tat-tagħbija mingħajr ma joħloq ċavetta ddedikata. Ibgħat `x-omniroute-no-log: true` fuq it-talba (`1` u `yes` huma aċċettati wkoll, mhux sensittivi għall-każi). Japplika għal kull rotta tal-familja taċ-chat li tgħaddi mill-immaniġġjar taċ-chat: Tlestija taċ-Chat, Risposti, Messaġġi, Tlestiriet u l-mogħdija kompatibbli ma 'Gemini. Ir-ringiela tar-reġistru tas-sejħiet għadha miktuba bil-timestamp, il-mudell, il-fornitur, l-istatus, it-tul u l-għadd tat-tokens tagħha, iżda `request_body`, `response_body`, is-sommarji tat-talbiet u l-artifacts tal-pipeline jitħallew barra.

L-header huwa ORed bil-bandiera taċ-ċavetta: ċavetta no-log tibqa 'no-log irrispettivament mill-header, u l-header ma jistax jerġa' jippermetti logging għal ċavetta no-log. L-intestatura hija mqaxxar qabel it-talba tintbagħat upstream.

Dan header jagħmel** le** tiddiżattiva l-estrazzjoni tal-memorja jew il-cache semantiku. Ibgħat `x-omniroute-no-memory: true` u `x-omniroute-no-cache: true` maġenbu meta t-talba lanqas ma trid tippersisti kontenut f'dawk is-subsistemi.

## API REST

| Endpoint                    | Metodu | Deskrizzjoni                                                 | Awtorizzazzjoni |
| --------------------------- | ------ | ------------------------------------------------------------ | --------------- |
| `/api/compliance/audit-log` | `GET`  | Entrati amministrattivi tal-awditjar b'paġinazzjoni u filtri | management      |
| `/api/mcp/audit`            | `GET`  | Entrati tal-awditjar tal-għodod MCP b'paġinazzjoni           | (open-sse)      |
| `/api/mcp/audit/stats`      | `GET`  | Statistika aggregata tal-awditjar MCP                        | (open-sse)      |

Bħalissa ma jiġi pprovdut l-ebda endpoint għall-esportazzjoni CSV — esporta mid-dashboard jew agħmel query
direttament fid-database SQLite.

### Kif tagħmel query fuq `/api/compliance/audit-log`

Il-parametri tal-query appoġġjati (kollha fakultattivi, u kollha jużaw tqabbil
`LIKE %value%` għall-filtri tat-test):

- `action`, `actor`, `target`, `resourceType` (jew `resource_type`),
  `status`, `requestId` (jew `request_id`)
- `from` / `since`, `to` / `until` — timestamps ISO
- `limit` (valur predefinit `50`, minimu `1`, massimu `500`)
- `offset` (valur predefinit `0`, massimu `10_000`)

Ir-risposta hija array JSON. Il-metadejta tal-paġinazzjoni tintbagħat fl-headers:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Id-dashboard juri d-dejta tal-awditjar f'**`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Il-paġna għandha żewġ tabs:

- **Konformità** (`ComplianceTab.tsx`) — avvenimenti amministrattivi tal-awditjar minn
  `/api/compliance/audit-log`. Iffiltrati skont it-tip ta' avveniment, is-severità (informazzjoni / twissija
  / kritika, derivata minn azzjoni + status), u l-medda tad-dati. Is-severità tiġi
  kkalkulata fuq in-naħa tal-klijent mill-strings tal-azzjoni/status.
- **MCP** (`McpAuditTab.tsx`) — awditjar tal-għodod MCP minn `/api/mcp/audit`, b'
  filtri skont l-isem tal-għodda u s-suċċess/falliment.

Iż-żewġ tabs jużaw paġinazzjoni b'daqsijiet ta' paġna ta' `50` (konformità) u `25` (MCP).

## Funzjonijiet ta' Għajnuna għall-Kredenzjali tal-Fornitur

`src/lib/compliance/providerAudit.ts` jipprovdi funzjonijiet ta' għajnuna għall-iffurmar użati mir-rotot
tal-ġestjoni tal-fornituri meta jiġġeneraw avvenimenti tal-kredenzjali:

- `summarizeProviderConnectionForAudit(connection)` — ineħħi `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, u
  `providerSpecificData.consoleApiKey` qabel ma l-istampa istantanja tal-konnessjoni
  tinkiteb f'`details`.
- `getProviderAuditTarget(connection)` — jikkomponi string stabbli
  `"<provider>:<name|id>"` għall-field `target`.
- `extractProviderWarnings(...payloads)` — jiskennja r-risposti tal-fornitur għal
  twissijiet ta' politika/sikurezza (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) u
  juri sa 5 riżultati, kull wieħed imqassar għal 400 karattru.

## L-Aħjar Prattiki

- Immarka ċ-ċwievet API li jimmaniġġjaw PII (legali, mediċi, eċċ.) b'`noLog: true`.
- Irfina `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` biex tissodisfa l-politika
  taż-żamma tiegħek. Il-valuri predefiniti ta' 7 ijiem huma konservattivi.
- Esporta t-tabella tal-awditjar barra mill-pjattaforma (`sqlite3 dump`) skont il-frekwenza
  meħtieġa mill-programm ta' konformità tiegħek — ma jeżisti l-ebda arkivjar integrat.
- Issegwi l-għadd ta' `auth.login.failed` u `auth.login.locked` biex tidentifika
  tentattivi ta' forza bruta.
- Meta żżid endpoints amministrattivi ġodda, sejjaħ `logAuditEvent({ ... })` bi string
  stabbli tal-azzjoni `domain.verb.outcome` u għaddi l-kuntest tat-talba permezz ta'
  `getAuditRequestContext(request)` sabiex l-IP u `requestId` jinqabdu
  awtomatikament.

## Ara Wkoll

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskraġġ tal-PII, injezzjoni ta’ prompts
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalgu tal-għodod MCP u l-ambiti
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referenza sħiħa tal-varjabbli tal-ambjent
- Sors: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
