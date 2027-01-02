# Compliance & Audit (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **የእውነት ምንጭ፡-** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute አስተዳደራዊ እርምጃዎችን፣ የማረጋገጫ ክንውኖችን፣ የአገልግሎት አቅራቢዎችን የህይወት ኡደት ለውጦችን እና MCP መሳሪያ ጥሪዎችን በSQLite የሚደገፉ የኦዲት ሠንጠረዦችን ይመዘግባል። ይህ ገጽ ምን እንደሚመዘገብ፣ የት እንደሚኖር፣ ለምን ያህል ጊዜ እንደሚቆይ፣ API ቁልፎች እንዴት መርጠው መውጣት እንደሚችሉ እና ውሂቡን እንዴት እንደሚጠይቁ ይሸፍናል።

አተገባበሩ በ `src/lib/compliance/index.ts` ውስጥ ይኖራል (T-43 — "ተገዢነት መቆጣጠሪያዎች") እና `src/lib/compliance/providerAudit.ts`. ኦዲት ፈጽሞ አይጣሉ ይጽፋል፡ በማንኛውም ውድቀት ላይ ጥሪው በጸጥታ ስለሚዋጥ የኦዲት ምዝግብ ማስታወሻ ዋናውን የጥያቄ ፍሰት ሊሰብር አይችልም።

## ምን እንደሚመዘገብ

### አስተዳደራዊ የኦዲት ዝግጅቶች (`audit_log`)

እያንዳንዱ ወደ `logAuditEvent({ action, actor, target, details, ... })` ጥሪ አንድ ረድፍ ያወጣል። የድርጊት ሕብረቁምፊዎች `domain.verb` (ወይም `domain.verb.outcome`) ጥለት ይከተላሉ። የተረጋገጡ በዛፎች ውስጥ የእርምጃ ዓይነቶች የሚከተሉትን ያካትታሉ:

| ድርጊት                                 | ምንጭ                                                                 |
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

እያንዳንዱ ግቤት `action`, `actor` (ነባሪ ለ `"system"`) , `target`, `details`/`metadata` (JSON) `ip_address`, `resource_type`, `status`, `request_id` እና `timestamp` ይይዛል. ረድፉ ከመጻፉ በፊት ሚስጥራዊነት ያላቸው ቁልፎች (`apiKey`፣ `accessToken`፣ `refreshToken`፣ `password`፣ ማንኛውም የሚዛመድ `*token`/`*secret`/`*apikey`፣ ወዘተ.) በተከታታይ ወደ `"[redacted]"` ተቀይረዋል።

`api_key.auth.touch` ረድፎች የተሳካ የኤፒአይ-ቁልፍ ሜታዳታ እና የግኝት ንባቦች (GET/HEAD) የጥያቄ ምዝግብ ማስታወሻው ላይ ፈጽሞ የማይደርሱ ናቸው፡ የትኛው ቁልፍ፣ መቼ እና መደበኛው መንገድ በ1,000 ረድፎች ተጣምረው እና ተዘግተዋል። `noLog` ያላቸው ቁልፎች እና የአካባቢ ቁልፍ ተዘለዋል. የደዋዩ IP አድራሻ እና የተጠቃሚ-ወኪሉ የሚታከሉት የ `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` ባህሪ ባንዲራ ሲበራ ብቻ ነው (በነባሪ ጠፍቷል)።

### MCP የመሳሪያ ጥሪዎች (`mcp_tool_audit`)

እያንዳንዱ MCP መሣሪያ ጥሪ በ `open-sse/mcp-server/audit.ts` በኩል አንድ ረድፍ ይጽፋል። እቅድ (ከ `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| አምድ              | ማስታወሻዎች                         |
| ---------------- | ------------------------------- |
| `id`             | ራስን መጨመር                        |
| `tool_name`      | MCP መሣሪያ መለያ                    |
| `input_hash`     | sha256 የግቤት (ምንም የተከማቸ ጭነት የለም) |
| `output_summary` | አጭር፣ የተቆረጠ ማጠቃለያ                |
| `duration_ms`    | የግድግዳ ጊዜ                        |
| `api_key_id`     | ደዋይ (የማይቻል)                     |
| `success`        | `1` / `0`                       |
| `error_code`     | ተርሚናል ስህተት ኮድ ውድቀት ላይ           |
| `created_at`     | ISO timestamp                   |

### የጥያቄ/የአጠቃቀም ምዝግብ ማስታወሻዎች

እነዚህ ኦፕሬሽናል ቴሌሜትሪ ናቸው (በአስተዳዳሪ ኦዲት ጥብቅ ያልሆነ) ነገር ግን ተመሳሳይ የማቆያ ቧንቧ መስመር ይጋራሉ፡

- `usage_history` — በጥያቄ የአጠቃቀም ጥቅል
- `call_logs` — ሙሉ የጥያቄ ምዝግብ ማስታወሻ (በረድፍ ካፕ የሚወሰን፣ ከታች ይመልከቱ)
- `proxy_logs` — የተኪ ትራፊክ መዝገብ (በረድፍ ካፕ የሚወሰን)
- `request_detail_logs` — ቅርስ ዝርዝር የጥያቄ መዝገብ (አሁንም ካለ ተቆርጧል)

## የማከማቻ መዋቅር

`audit_log` ለመጀመሪያ ጊዜ ጥቅም ላይ ሲውል በ`ensureAuditLogSchema()` ቀስ ብሎ ይፈጠራል፦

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

ኢንዴክሶች በ`timestamp`፣ `action`፣ `actor`፣ `resource_type`፣
`status` እና `request_id` ላይ ይፈጠራሉ። በቀድሞ DBዎች ላይ የጎደሉ ዓምዶች እንደ አስፈላጊነቱ
በ`ALTER TABLE` በኩል ይጨመራሉ።

## ማቆየት እና ማጽዳት

የምዝግብ ማስታወሻ መያዝ እና የረድፍ ገደቦች የአካባቢ ቁጥጥር እነዚህ ናቸው፡-

| ኢንቭ var                     | ነባሪ      | የሚመለከተው                                          |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | የረድፍ ቆብ `call_logs`                              |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | የረድፍ ቆብ `proxy_logs`                             |

ጅምር እና የታቀዱ የአጠቃቀም ታሪክ ማፅዳት ሁለቱም `retention.usageHistory` ይጠቀማሉ፣ እንደ አስፈላጊነቱ የተራዘመ የአጠቃቀም-ገደብ መስኮቶችን ለመሸፈን። የጀማሪው ማለፊያ ያንን ፖሊሲ ማንበብ ካልቻለ፣ የአጠቃቀም ታሪክ ስረዛን ይዘላል።

`cleanupExpiredLogs()` የማቆያ ማለፊያውን ይሰራል። ሳይጠበቅ ከ `src/instrumentation-node.ts` ሰርቨር ከጀመረ በኋላ መርሐግብር ተይዞለታል፣ ስለዚህ ጅምር ትልቅ የአገልግሎት ጊዜው ያለፈበት `usage_history` መዝገብ ተጠቀልሎ እስኪሰረዝ ድረስ አይጠብቅም። ማለፊያው በአንድ መግለጫ አንድ UTC ቀን ከበስተጀርባ ይሰራል እና በቀናት መካከል ምርት ይሰጣል (የእያንዳንዱ ቀን ጥቅል እና ሰርዝ አሁንም በ SQLite ላይ በተመሳሳይ መልኩ ይፈፀማል) እና የታቀደው የማቆያ ማለፊያ ከመደራረብ ይልቅ ከኋላው ተከታታይነት ይኖረዋል። እያንዳንዱ ሩጫ የ `compliance.cleanup` ኦዲት ክስተትን በየጠረጴዛው መሰረዝ ይቆጥራል፣ እና የአጠቃቀም ታሪክ ማለፊያ በተሰረዘ ቀን አንድ የሂደት መስመር ይመዘግባል። ረጅም የመጻፍ መቆለፊያዎችን ለማስወገድ የተኪ ሎግ መከርከም (`BATCH_SIZE = 5000`) ተዘጋጅቷል። ጊዜው ያለፈባቸው `call_logs` ረድፎች እና ረድፎች በ `call_logs` ካፕ ላይ 500 በአንድ ጊዜ ይሰረዛሉ። ማለፊያው ከእያንዳንዱ እነዚህ ስብስቦች በኋላ ለክስተቱ ዑደት ይሰጣል፣ ስለዚህ ጥያቄዎች በመካከላቸው ይቀርባሉ።

በእጅ ጥያቄ-ታሪክ ማጽዳት ከማቆየት የተለየ ነው። የጥያቄ ምዝግብ ማስታወሻው ገጽ `POST /api/settings/purge-request-history` ይጠራል፣ ይህም `call_logs`፣ ውርስ `request_detail_logs` እና በ `${DATA_DIR}/call_logs/` ስር ያሉ ቅርሶችን ይሰርዛል።

ነባሪዎች በ `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) ውስጥ ተገልጸዋል.

## `noLog` መርጦ ውጣ (በ API ቁልፍ)

API ቁልፎች ሊጠቁሙ ስለሚችሉ የእነሱ የታችኛው የጥሪ ትራፊክ እንዳይገባ። ባንዲራ በ `api_keys` ጠረጴዛ ላይ ይኖራል (`no_log INTEGER DEFAULT 0`) እና ለሞቅ-መንገድ እይታዎች በማስታወሻ ውስጥ ተንጸባርቋል።

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

ረዳቶች (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — የማህደረ ትውስታ ግቤት ቀይር
- `isNoLog(apiKeyId)` — በጥያቄው መንገድ ላይ ምልክት የተደረገበት; ከ `api_keys.no_log` ወደ 30 ሰከንድ መሸጎጫ ንባብ ይመለሳል
- `NO_LOG_API_KEY_IDS` (env፣ በነጠላ ሰረዝ-የተለየ) — በቡት ላይ ባለው የማህደረ ትውስታ ስብስብ ውስጥ ቀድሞ ተጭኗል። ዓምዱን በቀጥታ መቀየር ካልቻሉ ጠቃሚ ነው።

አስተዳደራዊ የኦዲት ዝግጅቶች (መግቢያ፣ የአቅራቢ ለውጦች፣ MCP የመሳሪያ ጥሪዎች፣ ወዘተ) ናቸው።** አይደለም** በ `noLog` — የተጎዳው በጥያቄ ብቻ የትራፊክ ምዝግብ ማስታወሻ ነው የወጣው።

### በጥያቄ መውጣት (`x-omniroute-no-log`)

አንድ ደንበኛ የተወሰነ ቁልፍ ሳይፈጥር አንድ ነጠላ የጥቆማ ጥያቄን ከክፍያ ጭነት ጽናት መምረጥ ይችላል። በጥያቄው ላይ `x-omniroute-no-log: true` ይላኩ (`1` እና `yes` እንዲሁ ተቀባይነት አላቸው፣ ለጉዳይ የማይታወቅ)። በቻት ተቆጣጣሪው በኩል በሚያልፈው እያንዳንዱ የቻት-ቤተሰብ መንገድ ላይ ተፈጻሚ ይሆናል፡ የውይይት ማጠናቀቂያዎች፣ ምላሾች፣ መልዕክቶች፣ ማጠናቀቂያዎች እና ከጌሚኒ ጋር ተኳሃኝ በሆነ መንገድ። የጥሪ ሎግ ረድፉ አሁንም በጊዜ ማህተም፣ ሞዴሉ፣ አቅራቢው፣ ሁኔታው፣ የቆይታ ጊዜው እና የማስመሰያ ቁጥሮቹ ይጻፋል፣ ነገር ግን `request_body`, `response_body`, የጥያቄ ማጠቃለያዎች እና የቧንቧ መስመር ቅርሶች ተትተዋል።

ራስጌው ORed ከቁልፍ ባንዲራ ጋር ነው፡ የኖ-ሎግ ቁልፍ ራስጌው ምንም ይሁን ምን ምንም ሎግ አይቆይም እና ራስጌው ለምዝግብ ማስታወሻ ቁልፍ መግባትን እንደገና ማንቃት አይችልም። ጥያቄው ወደላይ ከመተላለፉ በፊት ራስጌው ተነቅሏል።

ይህ ራስጌ ያደርጋል** አይደለም** የማህደረ ትውስታ ማውጣትን ወይም የትርጉም መሸጎጫውን አሰናክል። ጥያቄው በነዚያ ንኡስ ስርዓቶች ውስጥ ያለውን ይዘት መቀጠል በማይኖርበት ጊዜ `x-omniroute-no-memory: true` እና `x-omniroute-no-cache: true` ከጎኑ ይላኩ።

## REST API

| የመጨረሻ ነጥብ                   | ዘዴ    | መግለጫ                        | እውነት    |
| --------------------------- | ----- | --------------------------- | ------- |
| `/api/compliance/audit-log` | `GET` | የአስተዳዳሪ ኦዲት ግቤቶች ከማጣሪያዎች ጋር | አስተዳደር  |
| `/api/mcp/audit`            | `GET` | የታሸገ MCP መሣሪያ ኦዲት ግቤቶች      | (ክፍት-ሴ) |
| `/api/mcp/audit/stats`      | `GET` | የተዋሃደ MCP ኦዲት ስታቲስቲክስ       | (ክፍት-ሴ) |

ዛሬ ምንም CSV ኤክስፖርት የመጨረሻ ነጥብ አልተላከም — ከዳሽቦርድ ወደ ውጭ መላክ ወይም የ SQLite ዳታቤዝ በቀጥታ ይጠይቁ።

### `/api/compliance/audit-log` በመጠየቅ ላይ

የሚደገፉ መጠይቅ ፓራሞች (ሁሉም አማራጭ፣ ሁሉም ለጽሑፍ ማጣሪያዎች `LIKE %value%` ማዛመድን ይጠቀማሉ)

- `action`፣ `actor`፣ `target`፣ `resourceType` (ወይም `resource_type`) ፣ `status`፣ `requestId` (ወይም `request_id`)
- `from` / `since`፣ `to` / `until` — ISO የጊዜ ማህተሞች፣ ወይም አንድ ቀን ብቻ (`YYYY-MM-DD`)። አንድ ቀን ብቻ እኩለ ሌሊት UTC በ `from` / `since` ይጀምራል እና ቀኑን ሙሉ፣ በ UTC፣ `to` / `until` ውስጥ ያካትታል።
- `limit` (ነባሪ `50`፣min `1`፣max `500`)
- `offset` (ነባሪ `0`፣max `10_000`)

ምላሹ JSON ድርድር ነው። የገጽታ ዲበ ዳታ በራስጌዎች ተመልሷል `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ዳሽቦርድ

ዳሽቦርዱ የኦዲት ውሂብን በ**`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) ላይ ያቀርባል። ገጹ ሁለት ትሮች አሉት:

- **ተገዢነት** (`ComplianceTab.tsx`) — ከ
  `/api/compliance/audit-log` የሚመጡ የአስተዳዳሪ ኦዲት ክስተቶች። በክስተት ዓይነት፣ የክብደት ደረጃ (መረጃ / ማስጠንቀቂያ
  / ወሳኝ፣ ከaction + status የሚወጣ) እና በቀን ክልል ያጣራል። የክብደት ደረጃው
  ከaction/status ሕብረቁምፊዎች በደንበኛ በኩል ይሰላል።
- **MCP** (`McpAuditTab.tsx`) — ከ`/api/mcp/audit` የሚመጣ የMCP መሣሪያ ኦዲት፣
  በመሣሪያ ስም እና በስኬት/ውድቀት ማጣሪያዎች ያሉት።

ሁለቱም ትሮች በ`50` (ተገዢነት) እና `25` (MCP) የገጽ መጠኖች
የገጽ ክፍፍል ያደርጋሉ።

## የአቅራቢ ማረጋገጫ መረጃ አጋዥ ተግባራት

`src/lib/compliance/providerAudit.ts` የአቅራቢ አስተዳደር መስመሮች
የማረጋገጫ መረጃ ክስተቶችን ሲለቁ የሚጠቀሙባቸውን የቅርጽ ማዘጋጃ አጋዥ ተግባራት ያቀርባል:

- `summarizeProviderConnectionForAudit(connection)` — የግንኙነቱ ቅጽበታዊ ገጽታ
  ወደ`details` ከመጻፉ በፊት `apiKey`፣
  `accessToken`፣ `refreshToken`፣ `idToken` እና
  `providerSpecificData.consoleApiKey`ን ያስወግዳል።
- `getProviderAuditTarget(connection)` — ለ`target` መስክ የማይለዋወጥ
  `"<provider>:<name|id>"` ሕብረቁምፊ ያቀናብራል።
- `extractProviderWarnings(...payloads)` — የአቅራቢ ምላሾችን ለፖሊሲ/ደህንነት
  ማስጠንቀቂያዎች (`[sanitizer]`፣ `prompt injection detected`፣
  `content has been filtered`፣ `safety filter`፣ `policy violation`) ይቃኛል እና
  እያንዳንዱ እስከ 400 ቁምፊዎች የተቆረጠ እስከ 5 ውጤቶችን ያሳያል።

## ምርጥ ልምዶች

- PIIን (የሕግ፣ የሕክምና ወዘተ) የሚያስተናግዱ የAPI ቁልፎችን በ`noLog: true` ምልክት ያድርጉ።
- የማቆያ ፖሊሲዎን ለማሟላት `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`ን
  ያስተካክሉ። የ7-ቀን ነባሪ ቅንብሮች ጥንቃቄ የተሞላባቸው ናቸው።
- የተገዢነት ፕሮግራምዎ በሚጠይቀው ማንኛውም የጊዜ ሰሌዳ መሠረት የኦዲት ሰንጠረዡን ከመድረኩ ውጭ
  (`sqlite3 dump`) ይላኩ — አብሮ የተሰራ ማህደር ማከማቻ የለም።
- የጉልበት-ጥቃት ሙከራዎችን ለመለየት የ`auth.login.failed` እና `auth.login.locked`
  ብዛቶችን ይከታተሉ።
- አዲስ የአስተዳዳሪ መጨረሻ ነጥቦችን ሲጨምሩ፣ በማይለዋወጥ
  `domain.verb.outcome` የaction ሕብረቁምፊ `logAuditEvent({ ... })`ን ይጥሩ እና IP እና `requestId`
  በራስ-ሰር እንዲቀረጹ የጥያቄውን አውድ በ
  `getAuditRequestContext(request)` ያስተላልፉ።

## በተጨማሪ ይመልከቱ

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — የPII መሸፈኛ፣ የፕሮምፕት ማስገባት ጥቃት
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — የMCP መሣሪያዎች ዝርዝር እና ወሰኖች
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — ሙሉ የአካባቢ ተለዋዋጮች ማጣቀሻ
- ምንጭ፦ `src/lib/compliance/`፣ `src/app/api/compliance/`፣
  `src/app/api/mcp/audit/`፣ `src/lib/logEnv.ts`
