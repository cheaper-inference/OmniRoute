# Compliance & Audit (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **සත්‍ය මූලාශ්‍රය:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute පරිපාලන ක්‍රියා, සත්‍යාපන සිදුවීම්, සැපයුම්කරුගේ අක්තපත්‍ර ජීවන චක්‍ර වෙනස්කම් සහ MCP මෙවලම් ආයාචනා SQLite පිටුබලය සහිත විගණන වගු වෙත වාර්තා කරයි. මෙම පිටුව ලොග් වන දේ, එය ජීවත් වන ස්ථානය, එය කොපමණ කාලයක් රඳවා තබා ගනීද, API යතුරු වලින් ඉවත් විය හැකි ආකාරය සහ දත්ත විමසන්නේ කෙසේද යන්න ආවරණය කරයි.

ක්‍රියාත්මක කිරීම `src/lib/compliance/index.ts` (T-43 — "අනුකූලතා පාලන") සහ `src/lib/compliance/providerAudit.ts` හි පවතී. විගණන ලිවීම් කිසි විටෙකත් විසි නොකරයි: කිසියම් අසාර්ථක වීමක් මත ඇමතුම නිහඬව ගිල දමනු ලැබේ, එබැවින් විගණන ලොග් වීම ප්‍රධාන ඉල්ලීම් ප්‍රවාහය බිඳ දැමිය නොහැක.

## ලොග් වෙන දේ

### පරිපාලන විගණන සිදුවීම් (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` වෙත සෑම ඇමතුමක්ම එක් පේළියක් නිපදවයි. ක්‍රියා තන්තු `domain.verb` (හෝ `domain.verb.outcome`) රටාවක් අනුගමනය කරයි. තහවුරු කරන ලද ගස තුළ ක්‍රියා වර්ගවලට ඇතුළත් වන්නේ:

| ක්‍රියාව                               | මූලාශ්රය                                                              |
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

සෑම ප්‍රවේශයක්ම `action`, `actor` ( `"system"` වෙත පෙරනිමි), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, සහ `timestamp` ග්‍රහණය කරයි. සංවේදී යතුරු (`apiKey`, `accessToken`, `refreshToken`, `password`, ඕනෑම දෙයක් ගැළපෙන `*token`/`*secret`/`*apikey`, ආදිය) පේළිය ලිවීමට පෙර `"[redacted]"` වෙත පුනරාවර්තනය වේ.

`api_key.auth.touch` පේළි සාර්ථක API-යතුරු පාර-දත්ත වාර්තා කරයි සහ සොයාගැනීම් කියවීම් (GET/HEAD) කිසි විටෙක ඉල්ලීම් ලොගය වෙත ළඟා නොවේ: කුමන යතුර, කවදාද සහ සාමාන්‍යකරණය කළ මාර්ගය, පේළි 1,000 කින් එකලස් කර ආවරණය කර ඇත. `noLog` සහිත යතුරු සහ පරිසර යතුර මඟ හරිනු ලැබේ. ඇමතුම්කරුගේ IP ලිපිනය සහ පරිශීලක නියෝජිතයා එකතු කරනු ලබන්නේ `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` විශේෂාංග ධජය ක්‍රියාත්මක වූ විට පමණි (පෙරනිමියෙන් අක්‍රිය).

### MCP මෙවලම් ඇමතුම් (`mcp_tool_audit`)

සෑම MCP මෙවලම් ආමන්ත්‍රණයක්ම `open-sse/mcp-server/audit.ts` හරහා පේළියක් ලියයි. යෝජනා ක්රමය ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` වෙතින්):

| තීරුව              | සටහන්                             |
| ---------------- | -------------------------------- |
| `id`             | ස්වයං වර්ධක                        |
| `tool_name`      | MCP මෙවලම් හඳුනාගැනීම               |
| `input_hash`     | ආදානයේ sha256 (ගෙවීම් ගබඩා කර නැත) |
| `output_summary` | කෙටි, කප්පාදු සාරාංශය               |
| `duration_ms`    | බිත්ති කාලය                         |
| `api_key_id`     | අමතන්නා (අවශ්‍ය)                   |
| `success`        | `1` / `0`                        |
| `error_code`     | අසමත් වීම මත ටර්මිනල් දෝෂ කේතය        |
| `created_at`     | ISO මුද්‍රාව                       |

### ඉල්ලීම් / භාවිත ලොග

මේවා ක්‍රියාකාරී ටෙලිමෙට්‍රි (දැඩි පරිපාලක විගණනය නොවේ) නමුත් එකම රඳවා ගැනීමේ නල මාර්ගය බෙදා ගනී:

- `usage_history` — එක් ඉල්ලීමකට භාවිතා කිරීම රෝල්-අප්
- `call_logs` — සම්පූර්ණ ඉල්ලීමකට ලොගය (පේළි-කැප් වලට යටත්ව, පහත බලන්න)
- `proxy_logs` — ප්‍රොක්සි ගමනාගමන ලොගය (පේලි-කැප් එකට යටත්ව)
- `request_detail_logs` — උරුමය සවිස්තරාත්මක ඉල්ලීම් ලොගය (තිබේ නම් තවමත් කප්පාදු කර ඇත)

## ගබඩා යෝජනා ක්රමය

පළමු භාවිතයේදී `ensureAuditLogSchema()` මඟින් `audit_log` අවශ්ය වූ විට නිර්මාණය කෙරේ:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, සහ `request_id` සඳහා දර්ශක නිර්මාණය කෙරේ. පැරණි DBවල නොමැති තීරු අවශ්ය වූ විට `ALTER TABLE` හරහා එකතු කෙරේ.

## රඳවා තබා ගැනීම සහ පිරිසිදු කිරීම

වෙනම රඳවා ගැනීමේ කවුළු දෙකක් ගෞරවයට පාත්‍ර වේ:

| Env var                     | පෙරනිමිය   | සඳහා අදාළ වේ                                                      |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` සඳහා පේළි-කැප් ටිම්                                       |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` සඳහා පේළි-කැප් ටිම්                                      |

`cleanupExpiredLogs()` රඳවා ගැනීමේ අවසර පත්‍රය ධාවනය කරයි. එය බලාපොරොත්තු නොවී `src/instrumentation-node.ts` වෙතින් සේවාදායක ආරම්භයෙන් පසුව කාලසටහන්ගත කර ඇත, එබැවින් ආරම්භය විශාල කල් ඉකුත් වූ `usage_history` පසුබෑමක් පෙරළීමට සහ මකා දැමීමට බලා නොසිටිනු ඇත. අවසර පත්‍රය පසුබිමේ එක් ප්‍රකාශයකට එක් UTC දිනක් ධාවනය වන අතර දින අතර අස්වැන්නක් ලබා දෙයි (සෑම දිනකම පෙරළීම සහ මකා දැමීම තවමත් SQLite මත සමමුහුර්තව ක්‍රියාත්මක වේ), සහ නියමිත රඳවා ගැනීමේ අවසර පත්‍රය අතිච්ඡාදනය වීම වෙනුවට එය පිටුපස අනුක්‍රමික වේ. සෑම ධාවනයක්ම `compliance.cleanup` විගණන ඉසව්වක් එක් වගුවකට මකාදැමීම් ගණන් සමඟ ලොග් කරයි, සහ භාවිත ඉතිහාසය අවසර පත්‍රය මකා දැමූ දිනකට එක් ප්‍රගති රේඛාවක් සටහන් කරයි. දිගු ලිවීම් අගුලු වළක්වා ගැනීම සඳහා ප්‍රොක්සි ලොග් කැපීම (`BATCH_SIZE = 5000`) කර ඇත. කල් ඉකුත් වූ `call_logs` පේළි සහ `call_logs` තොප්පියට ඉහළින් ඇති පේළි වරකට 500ක් මකා දමනු ලැබේ. මෙම එක් එක් කාණ්ඩවලට පසුව අවසර පත්‍රය සිදුවීම් පුඩුවට ලබා දෙයි, එබැවින් ඉල්ලීම් ඒ අතර ලබා දෙනු ලැබේ.

අතින් ඉල්ලීම්-ඉතිහාස පිරිසිදු කිරීම රඳවා තබා ගැනීමෙන් වෙන්ව පවතී. Request Logs පිටුව `POST /api/settings/purge-request-history` අමතයි, එය `call_logs`, legacy `request_detail_logs` සහ `${DATA_DIR}/call_logs/` යටතේ දේශීය ඉල්ලීම් කෞතුක වස්තු මකා දමයි.

පෙරනිමිය `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) හි අර්ථ දක්වා ඇත.

## `noLog` ඉවත් වීම ( API යතුරකට)

API යතුරු සලකුණු කළ හැකි බැවින් ඒවායේ පහළ ඇමතුම් ගමනාගමනය ලොග් වී නොමැත. ධජය `api_keys` වගුවේ (`no_log INTEGER DEFAULT 0`) ජීවත් වන අතර උණුසුම් මාර්ග සෙවීම් සඳහා මතකයේ ඇති කට්ටලයකට පිළිබිඹු වේ.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

සහායකයින් (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — මතකයේ ප්‍රවේශය ටොගල් කරන්න
- `isNoLog(apiKeyId)` — ඉල්ලීම් මාර්ගය මත පරීක්ෂා කර ඇත; `api_keys.no_log` වෙතින් තත්පර 30ක හැඹිලිගත කියවීමකට ආපසු වැටේ
- `NO_LOG_API_KEY_IDS` (env, කොමාවෙන් වෙන් කරන ලද) — ආරම්භයේදී මතකයේ ඇති කට්ටලයට පෙර පටවා ඇත; ඔබට තීරුව කෙලින්ම ටොගල් කළ නොහැකි විට ප්‍රයෝජනවත් වේ

පරිපාලන විගණන සිදුවීම් (පිවිසුම, සපයන්නාගේ වෙනස්කම්, MCP මෙවලම් ඇමතුම්, ආදිය)** නැත** `noLog` — මගින් බලපෑමට ලක් වූ එක් ඉල්ලීමකට පමණක් රථවාහන ලොග් වීම ඉවත් වේ.

### එක් ඉල්ලීමකට ඉවත් වීම (`x-omniroute-no-log`)

සේවාලාභියෙකුට කැපවූ යතුරක් සෑදීමෙන් තොරව ගෙවීමේ අඛණ්ඩ පැවැත්මෙන් තනි අනුමාන ඉල්ලීමක් තෝරාගත හැක. ඉල්ලීම මත `x-omniroute-no-log: true` යවන්න (`1` සහ `yes` ද පිළිගනු ලැබේ, සිද්ධි සංවේදී නොවේ). එය චැට් හසුරුවන්නා හරහා දිවෙන සෑම කතාබස්-පවුලේ මාර්ගයකටම අදාළ වේ: කතාබස් සම්පූර්ණ කිරීම්, ප්‍රතිචාර, පණිවිඩ, සම්පූර්ණ කිරීම් සහ මිථුන-අනුකූල මාර්ගය. ඇමතුම්-ලොග් පේළිය තවමත් එහි වේලා මුද්‍රාව, ආකෘතිය, සපයන්නා, තත්ත්‍වය, කාලසීමාව සහ ටෝකන් ගණන් සමඟ ලියා ඇත, නමුත් `request_body`, `response_body`, ඉල්ලීම් සාරාංශ සහ නල මාර්ග කෞතුක වස්තු මඟ හැර ඇත.

ශීර්ෂකය යතුරු ධජය සමඟ ORed වේ: ශීර්ෂකය කුමක් වුවත් ලොග් නොවන යතුරක් ලොග් නොවන ලෙස පවතින අතර ශීර්ෂයට ලොග් නොවන යතුරක් සඳහා ලොග් වීම නැවත සක්‍රිය කළ නොහැක. ඉල්ලීම ඉහළට යොමු කිරීමට පෙර ශීර්ෂකය ඉවත් කර ඇත.

මෙම ශීර්ෂකය එසේ කරයි** නැත** මතක නිස්සාරණය හෝ අර්ථකථන හැඹිලිය අබල කරන්න. ඉල්ලීම එම උප පද්ධතිවල අන්තර්ගතය නොපවතින විට එය සමඟ `x-omniroute-no-memory: true` සහ `x-omniroute-no-cache: true` යවන්න.

## REST API

| අන්ත ලක්ෂ්යය                   | ක්රමය  | විස්තරය                                  | සත්යාපනය    |
| --------------------------- | ----- | -------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | පෙරහන් සහිත පිටුගත කළ පරිපාලක විගණන ඇතුළත් කිරීම් | management |
| `/api/mcp/audit`            | `GET` | පිටුගත කළ MCP මෙවලම් විගණන ඇතුළත් කිරීම්        | (open-sse) |
| `/api/mcp/audit/stats`      | `GET` | සමුච්චිත MCP විගණන සංඛ්යාලේඛන               | (open-sse) |

දැනට CSV නිර්යාත අන්ත ලක්ෂ්යයක් සපයා නැත — උපකරණ පුවරුවෙන් නිර්යාත කරන්න හෝ
SQLite දත්ත සමුදාය සෘජුවම විමසන්න.

### `/api/compliance/audit-log` විමසීම

සහාය දක්වන විමසුම් පරාමිති (සියල්ල විකල්ප වන අතර, පෙළ පෙරහන් සඳහා සියල්ල
`LIKE %value%` ගැළපීම භාවිත කරයි):

- `action`, `actor`, `target`, `resourceType` (හෝ `resource_type`),
  `status`, `requestId` (හෝ `request_id`)
- `from` / `since`, `to` / `until` — ISO කාල මුද්රා
- `limit` (පෙරනිමිය `50`, අවමය `1`, උපරිමය `500`)
- `offset` (පෙරනිමිය `0`, උපරිමය `10_000`)

ප්රතිචාරය JSON අරාවකි. පිටුකරණ පාරදත්ත ශීර්ෂයන් තුළ ආපසු ලබා දේ:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## උපකරණ පුවරුව

උපකරණ පුවරුව **`/dashboard/audit`** හි විගණන දත්ත පෙන්වයි
(`src/app/(dashboard)/dashboard/audit/page.tsx`). පිටුවෙහි ටැබ් දෙකක් ඇත:

- **අනුකූලතාව** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` වෙතින්
  පරිපාලක විගණන සිදුවීම්. සිදුවීම් වර්ගය, බරපතළකම (තොරතුරු / අනතුරු ඇඟවීම
  / තීරණාත්මක, ක්රියාව + තත්ත්වය මඟින් ව්යුත්පන්න කර ඇත) සහ දින පරාසය අනුව පෙරහන් කරයි. බරපතළකම
  සේවාලාභී පාර්ශ්වයේදී ක්රියාව/තත්ත්ව පෙළවලින් ගණනය කරයි.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` වෙතින් MCP මෙවලම් විගණනය,
  මෙවලම් නාමය සහ සාර්ථකත්වය/අසාර්ථකත්වය අනුව පෙරහන් සහිතව.

ටැබ් දෙකම `50` (අනුකූලතාව) සහ `25` (MCP) යන පිටු ප්රමාණ සමඟ පිටුකරණය කරයි.

## සැපයුම්කරු අක්තපත්ර සහායක

`src/lib/compliance/providerAudit.ts` මඟින් සැපයුම්කරු-කළමනාකරණ මාර්ග
අක්තපත්ර සිදුවීම් නිකුත් කරන විට භාවිත කරන හැඩගැන්වීමේ සහායක සපයයි:

- `summarizeProviderConnectionForAudit(connection)` — සම්බන්ධතා සැණරුව
  `details` වෙත ලිවීමට පෙර `apiKey`, `accessToken`, `refreshToken`, `idToken`,
  සහ `providerSpecificData.consoleApiKey` ඉවත් කරයි.
- `getProviderAuditTarget(connection)` — `target` ක්ෂේත්රය සඳහා ස්ථාවර
  `"<provider>:<name|id>"` පෙළක් සකසයි.
- `extractProviderWarnings(...payloads)` — ප්රතිපත්ති/ආරක්ෂණ අනතුරු ඇඟවීම්
  (`[sanitizer]`, `prompt injection detected`, `content has been filtered`,
  `safety filter`, `policy violation`) සඳහා සැපයුම්කරු ප්රතිචාර පරිලෝකනය කර,
  ගැළපීම් 5ක් දක්වා පෙන්වයි; එක් එක් ගැළපීම අක්ෂර 400කට සීමා කරයි.

## හොඳම භාවිතයන්

- PII (නීතිමය, වෛද්යමය ආදිය) හසුරුවන API යතුරු `noLog: true` ලෙස සලකුණු කරන්න.
- ඔබේ රඳවාගැනීමේ ප්රතිපත්තිය සපුරාලීමට `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` සකසන්න. පෙරනිමි දින 7 සංරක්ෂණශීලී වේ.
- ඔබේ අනුකූලතා වැඩසටහනට අවශ්ය ඕනෑම කාලාන්තරයකදී විගණන වගුව වේදිකාවෙන් පිටතට
  (`sqlite3 dump`) නිර්යාත කරන්න — ඇතුළත් සංරක්ෂණ පහසුකමක් නොපවතී.
- බෘට්-ෆෝස් හඳුනාගැනීම සඳහා `auth.login.failed` සහ `auth.login.locked`
  ගණන් නිරීක්ෂණය කරන්න.
- නව පරිපාලක අන්ත ලක්ෂ්ය එක් කරන විට, ස්ථාවර `domain.verb.outcome` ක්රියා පෙළක්
  සමඟ `logAuditEvent({ ... })` කැඳවා, IP සහ `requestId` ස්වයංක්රීයව
  ග්රහණය කර ගැනීම සඳහා `getAuditRequestContext(request)` හරහා ඉල්ලීම් සන්දර්භය ලබා දෙන්න.

## තවද බලන්න

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII ආවරණය කිරීම, ප්රොම්ප්ට් එන්නත් කිරීම
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP මෙවලම් නාමාවලිය සහ විෂය පථ
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — සම්පූර්ණ පරිසර විචල්ය යොමුව
- මූලාශ්රය: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
