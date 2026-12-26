# Compliance & Audit (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **સત્યનો સ્ત્રોત:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute વહીવટી ક્રિયાઓ, પ્રમાણીકરણ ઇવેન્ટ્સ, પ્રદાતા ઓળખપત્ર જીવનચક્ર ફેરફારો અને MCP ટૂલ ઇન્વોકેશનને SQLite-સમર્થિત ઓડિટ કોષ્ટકો પર રેકોર્ડ કરે છે. આ પૃષ્ઠ આવરી લે છે કે શું લોગ થાય છે, તે ક્યાં રહે છે, તે કેટલા સમય સુધી જાળવી રાખવામાં આવે છે, API કી કેવી રીતે નાપસંદ કરી શકે છે અને ડેટાની ક્વેરી કેવી રીતે કરવી.

અમલીકરણ `src/lib/compliance/index.ts` (T-43 — "અનુપાલન નિયંત્રણો") અને `src/lib/compliance/providerAudit.ts` માં રહે છે. ઑડિટ લખે છે નેવર થ્રો: કોઈપણ નિષ્ફળતા પર કૉલ શાંતિપૂર્વક ગળી જાય છે તેથી ઑડિટ લોગિંગ મુખ્ય વિનંતી પ્રવાહને તોડી શકતું નથી.

## શું લોગ થાય છે

### વહીવટી ઓડિટ ઇવેન્ટ્સ (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` ને દરેક કૉલ એક પંક્તિ ઉત્પન્ન કરે છે. એક્શન સ્ટ્રિંગ્સ `domain.verb` (અથવા `domain.verb.outcome`) પેટર્નને અનુસરે છે. પુષ્ટિ થયેલ ઇન-ટ્રી ક્રિયાના પ્રકારોમાં નીચેનાનો સમાવેશ થાય છે:

| ક્રિયા                                | સ્ત્રોત                                                               |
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

દરેક એન્ટ્રી `action`, `actor` ( `"system"` માં ડિફોલ્ટ્સ), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, અને `timestamp` ને કૅપ્ચર કરે છે. પંક્તિ લખાય તે પહેલાં સંવેદનશીલ કીઓ (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, વગેરે સાથે મેળ ખાતી કોઈપણ વસ્તુ) `"[redacted]"` પર પુનરાવર્તિત રીતે સંપાદિત કરવામાં આવે છે.

`api_key.auth.touch` પંક્તિઓ સફળ API-કી મેટાડેટા રેકોર્ડ કરે છે અને શોધ વાંચે છે (GET/HEAD) જે ક્યારેય વિનંતી લૉગ સુધી પહોંચતું નથી: કઈ કી, ક્યારે અને નોર્મલાઇઝ્ડ પાથ, 1,000 પંક્તિઓ પર એકીકૃત અને કેપ થયેલ છે. `noLog` અને પર્યાવરણ કી સાથેની કીઓ છોડવામાં આવી છે. કૉલરનું IP સરનામું અને વપરાશકર્તા-એજન્ટ ફક્ત ત્યારે જ ઉમેરવામાં આવે છે જ્યારે `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` સુવિધા ફ્લેગ ચાલુ હોય (ડિફૉલ્ટ રૂપે બંધ).

### MCP ટૂલ કોલ્સ (`mcp_tool_audit`)

દરેક MCP ટૂલ ઇન્વોકેશન `open-sse/mcp-server/audit.ts` દ્વારા પંક્તિ લખે છે. સ્કીમા ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` માંથી):

| કૉલમ             | નોંધો                               |
| ---------------- | ---------------------------------- |
| `id`             | સ્વતઃ વૃદ્ધિ                          |
| `tool_name`      | MCP સાધન ઓળખકર્તા                   |
| `input_hash`     | ઇનપુટનું sha256 (કોઈ પેલોડ સંગ્રહિત નથી) |
| `output_summary` | ટૂંકો, કપાયેલ સારાંશ                   |
| `duration_ms`    | દિવાલ સમય                          |
| `api_key_id`     | કૉલર (રક્ત)                         |
| `success`        | `1` / `0`                          |
| `error_code`     | નિષ્ફળતા પર ટર્મિનલ ભૂલ કોડ           |
| `created_at`     | ISO ટાઇમસ્ટેમ્પ                       |

### વિનંતી / ઉપયોગ લોગ

આ ઓપરેશનલ ટેલિમેટ્રી છે (કડક એડમિન ઓડિટ નથી) પરંતુ સમાન રીટેન્શન પાઇપલાઇન શેર કરે છે:

- `usage_history` — પ્રતિ-વિનંતી વપરાશ રોલ-અપ
- `call_logs` — સંપૂર્ણ પ્રતિ-વિનંતી લોગ (રો-કેપને આધીન, નીચે જુઓ)
- `proxy_logs` — પ્રોક્સી ટ્રાફિક લોગ (રો-કેપને આધીન)
- `request_detail_logs` — લેગસી વિગતવાર વિનંતિ લોગ (જો હાજર હોય તો પણ કાપણી)

## સ્ટોરેજ સ્કીમા

પ્રથમ ઉપયોગ વખતે `ensureAuditLogSchema()` દ્વારા `audit_log` જરૂર પડ્યે બનાવવામાં આવે છે:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, અને `request_id` પર ઇન્ડેક્સ બનાવવામાં આવે છે. લેગસી DBમાં ખૂટતી કૉલમ જરૂર પડ્યે `ALTER TABLE` દ્વારા ઉમેરવામાં આવે છે.

## રીટેન્શન અને સફાઈ

બે અલગ રીટેન્શન વિન્ડો સન્માનિત કરવામાં આવે છે:

| Env var                     | ડિફૉલ્ટ   | પર લાગુ થાય છે                                                      |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` માટે રો-કેપ ટ્રીમ                                        |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` માટે રો-કેપ ટ્રીમ                                       |

`cleanupExpiredLogs()` રીટેન્શન પાસ ચલાવે છે. તે રાહ જોયા વિના `src/instrumentation-node.ts` થી સર્વર સ્ટાર્ટઅપ પછી સુનિશ્ચિત થયેલ છે, તેથી સ્ટાર્ટઅપ મોટા સમય સમાપ્ત થયેલ `usage_history` બેકલોગને રોલ અપ કરવા અને કાઢી નાખવાની રાહ જોતું નથી. પાસ બેકગ્રાઉન્ડમાં સ્ટેટમેન્ટ દીઠ એક UTC દિવસ ચાલે છે અને દિવસો વચ્ચે ઉપજ આપે છે (દરેક દિવસનું રોલઅપ અને ડિલીટ હજુ પણ SQLite પર સિંક્રનસ રીતે એક્ઝિક્યુટ થાય છે), અને સુનિશ્ચિત રીટેન્શન પાસ ઓવરલેપ થવાને બદલે તેની પાછળ સીરીયલાઇઝ થાય છે. દરેક રન પ્રતિ-ટેબલ ડિલીટ કાઉન્ટ સાથે `compliance.cleanup` ઑડિટ ઇવેન્ટને લૉગ કરે છે, અને વપરાશ-ઇતિહાસ પાસ કાઢી નાખેલા દિવસ દીઠ એક પ્રોગ્રેસ લાઇન લૉગ કરે છે. લાંબા લખાણના તાળાઓ ટાળવા માટે પ્રોક્સી લોગ ટ્રિમિંગ બેચ કરેલ છે (`BATCH_SIZE = 5000`) સમાપ્ત થયેલ `call_logs` પંક્તિઓ અને `call_logs` કેપ પરની પંક્તિઓ એક સમયે 500 કાઢી નાખવામાં આવે છે. પાસ આ દરેક બેચ પછી ઇવેન્ટ લૂપમાં આવે છે, તેથી વિનંતીઓ વચ્ચે આપવામાં આવે છે.

મેન્યુઅલ વિનંતી-ઇતિહાસ સફાઈ રીટેન્શનથી અલગ છે. વિનંતી લૉગ્સ પૃષ્ઠ `POST /api/settings/purge-request-history` કૉલ કરે છે, જે `${DATA_DIR}/call_logs/` હેઠળ `call_logs`, લેગસી `request_detail_logs` અને સ્થાનિક વિનંતી આર્ટિફેક્ટ્સને કાઢી નાખે છે.

ડિફોલ્ટ્સ `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) માં વ્યાખ્યાયિત થયેલ છે.

## `noLog` નાપસંદ ( API કી દીઠ)

API કી ફ્લેગ કરી શકાય છે જેથી તેમનો ડાઉનસ્ટ્રીમ કોલ ટ્રાફિક લોગ થયેલ ન હોય. ધ્વજ `api_keys` ટેબલ (`no_log INTEGER DEFAULT 0`) પર રહે છે અને હોટ-પાથ લુકઅપ માટે ઇન-મેમરી સેટમાં પ્રતિબિંબિત થાય છે.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

મદદગારો (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — ઇન-મેમરી એન્ટ્રીને ટૉગલ કરો
- વિનંતી પાથ પર `isNoLog(apiKeyId)` — ચકાસાયેલ; `api_keys.no_log` થી 30 સે કેશ્ડ રીડ પર પાછા આવે છે
- `NO_LOG_API_KEY_IDS` (env, અલ્પવિરામથી અલગ) — બૂટ પર ઇન-મેમરી સેટમાં પ્રીલોડ થયેલ છે; જ્યારે તમે કૉલમને સીધા ટૉગલ કરી શકતા નથી ત્યારે ઉપયોગી

વહીવટી ઓડિટ ઇવેન્ટ્સ (લોગિન, પ્રદાતા ફેરફારો, MCP ટૂલ કૉલ્સ, વગેરે) છે** નથી** `noLog` — દ્વારા પ્રભાવિત માત્ર પ્રતિ-વિનંતી ટ્રાફિક લોગીંગ નાપસંદ કરેલ છે.

### પ્રતિ-વિનંતી નાપસંદ કરો (`x-omniroute-no-log`)

ક્લાયંટ સમર્પિત કી બનાવ્યા વિના પેલોડ દ્રઢતામાંથી એક અનુમાન વિનંતી પસંદ કરી શકે છે. વિનંતી પર `x-omniroute-no-log: true` મોકલો (`1` અને `yes` પણ સ્વીકારવામાં આવે છે, કેસ-સંવેદનશીલ). તે દરેક ચેટ-ફેમિલી રૂટ પર લાગુ થાય છે જે ચેટ હેન્ડલર દ્વારા ચાલે છે: ચેટ પૂર્ણતાઓ, પ્રતિભાવો, સંદેશાઓ, પૂર્ણતાઓ અને જેમિની-સુસંગત પાથ. કૉલ-લોગ પંક્તિ હજુ પણ તેના ટાઇમસ્ટેમ્પ, મોડેલ, પ્રદાતા, સ્થિતિ, અવધિ અને ટોકન ગણતરીઓ સાથે લખાયેલ છે, પરંતુ `request_body`, `response_body`, વિનંતી સારાંશ અને પાઇપલાઇન આર્ટિફેક્ટ્સ અવગણવામાં આવ્યા છે.

હેડર કી ફ્લેગ સાથે ORed છે: હેડરને ધ્યાનમાં લીધા વિના નો-લોગ કી નો-લોગ રહે છે, અને હેડર નો-લોગ કી માટે લોગીંગને ફરીથી સક્ષમ કરી શકતું નથી. વિનંતીને અપસ્ટ્રીમ ફોરવર્ડ કરવામાં આવે તે પહેલાં હેડર છીનવી લેવામાં આવે છે.

આ હેડર કરે છે** નથી** મેમરી નિષ્કર્ષણ અથવા સિમેન્ટીક કેશને અક્ષમ કરો. `x-omniroute-no-memory: true` અને `x-omniroute-no-cache: true` તેની સાથે મોકલો જ્યારે વિનંતિ તે સબસિસ્ટમ્સમાં પણ સામગ્રી ચાલુ ન હોવી જોઈએ.

## REST API

| એન્ડપોઇન્ટ                    | પદ્ધતિ | વર્ણન                                 | પ્રમાણીકરણ  |
| --------------------------- | ----- | ------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET` | ફિલ્ટર્સ સાથે પૃષ્ઠાંકિત એડમિન ઑડિટ એન્ટ્રીઓ | મેનેજમેન્ટ     |
| `/api/mcp/audit`            | `GET` | પૃષ્ઠાંકિત MCP ટૂલ ઑડિટ એન્ટ્રીઓ           | (open-sse) |
| `/api/mcp/audit/stats`      | `GET` | એકત્રિત MCP ઑડિટ આંકડા                 | (open-sse) |

હાલમાં કોઈ CSV નિકાસ એન્ડપોઇન્ટ આપવામાં આવતું નથી — ડૅશબોર્ડમાંથી નિકાસ કરો અથવા
સીધો SQLite ડેટાબેઝ ક્વેરી કરો.

### `/api/compliance/audit-log` ને ક્વેરી કરવું

સમર્થિત ક્વેરી પરિમાણો (બધા વૈકલ્પિક છે અને ટેક્સ્ટ ફિલ્ટર્સ માટે બધા
`LIKE %value%` મેચિંગનો ઉપયોગ કરે છે):

- `action`, `actor`, `target`, `resourceType` (અથવા `resource_type`),
  `status`, `requestId` (અથવા `request_id`)
- `from` / `since`, `to` / `until` — ISO ટાઇમસ્ટૅમ્પ
- `limit` (ડિફૉલ્ટ `50`, ન્યૂનતમ `1`, મહત્તમ `500`)
- `offset` (ડિફૉલ્ટ `0`, મહત્તમ `10_000`)

પ્રતિસાદ એક JSON ઍરે છે. પૃષ્ઠાંકન મેટાડેટા હેડર્સમાં પરત કરવામાં આવે છે:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ડૅશબોર્ડ

ડૅશબોર્ડ ઑડિટ ડેટાને **`/dashboard/audit`** પર ઉપલબ્ધ કરાવે છે
(`src/app/(dashboard)/dashboard/audit/page.tsx`). પેજમાં બે ટૅબ છે:

- **અનુપાલન** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` માંથી
  એડમિન ઑડિટ ઇવેન્ટ્સ. ઇવેન્ટ પ્રકાર, ગંભીરતા (માહિતી / ચેતવણી
  / ગંભીર, action + status પરથી નિર્ધારિત), અને તારીખ શ્રેણી દ્વારા ફિલ્ટર કરે છે. ગંભીરતા
  action/status સ્ટ્રિંગ્સ પરથી ક્લાયન્ટ-સાઇડ પર ગણવામાં આવે છે.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` માંથી MCP ટૂલ ઑડિટ, જેમાં
  ટૂલ નામ અને સફળતા/નિષ્ફળતા મુજબ ફિલ્ટર્સ છે.

બંને ટૅબ અનુક્રમે `50` (અનુપાલન) અને `25` (MCP) પેજ સાઇઝ સાથે પૃષ્ઠાંકન કરે છે.

## પ્રોવાઇડર ક્રેડેન્શિયલ હેલ્પર્સ

`src/lib/compliance/providerAudit.ts` પ્રોવાઇડર-મેનેજમેન્ટ રૂટ્સ દ્વારા
ક્રેડેન્શિયલ ઇવેન્ટ્સ ઉત્સર્જિત કરતી વખતે ઉપયોગમાં લેવાતા શેપિંગ હેલ્પર્સ પ્રદાન કરે છે:

- `summarizeProviderConnectionForAudit(connection)` — કનેક્શન સ્નૅપશૉટ
  `details` માં લખાય તે પહેલાં `apiKey`, `accessToken`, `refreshToken`, `idToken`, અને
  `providerSpecificData.consoleApiKey` દૂર કરે છે.
- `getProviderAuditTarget(connection)` — `target` ફીલ્ડ માટે સ્થિર
  `"<provider>:<name|id>"` સ્ટ્રિંગ બનાવે છે.
- `extractProviderWarnings(...payloads)` — નીતિ/સુરક્ષા ચેતવણીઓ
  (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) માટે પ્રોવાઇડર પ્રતિસાદોને સ્કૅન કરે છે અને
  વધુમાં વધુ 5 મેળ દર્શાવે છે, જેમાંથી દરેકને 400 અક્ષરો સુધી મર્યાદિત કરવામાં આવે છે.

## શ્રેષ્ઠ પ્રથાઓ

- PII (કાનૂની, તબીબી વગેરે) સંભાળતી API કીઝને `noLog: true` વડે ફ્લૅગ કરો.
- તમારી રિટેન્શન નીતિ પૂરી કરવા `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`
  ટ્યૂન કરો. 7-દિવસના ડિફૉલ્ટ્સ સાવધાનીપૂર્ણ છે.
- તમારા અનુપાલન કાર્યક્રમને જરૂરી હોય તે સમયાંતરે ઑડિટ ટેબલને પ્લેટફોર્મની બહાર
  (`sqlite3 dump`) નિકાસ કરો — કોઈ બિલ્ટ-ઇન આર્કાઇવલ ઉપલબ્ધ નથી.
- બ્રૂટ-ફોર્સ શોધ માટે `auth.login.failed` અને `auth.login.locked` ની સંખ્યાઓ
  ટ્રૅક કરો.
- નવા એડમિન એન્ડપોઇન્ટ્સ ઉમેરતી વખતે, સ્થિર `domain.verb.outcome` action સ્ટ્રિંગ સાથે
  `logAuditEvent({ ... })` કૉલ કરો અને `getAuditRequestContext(request)` દ્વારા
  રિક્વેસ્ટ કોન્ટેક્સ્ટ પાસ કરો જેથી IP અને `requestId` આપમેળે કૅપ્ચર થાય.

## આ પણ જુઓ

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII માસ્કિંગ, પ્રોમ્પ્ટ ઇન્જેક્શન
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP ટૂલ કેટલોગ અને સ્કોપ્સ
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — env varનો સંપૂર્ણ સંદર્ભ
- સ્રોત: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
