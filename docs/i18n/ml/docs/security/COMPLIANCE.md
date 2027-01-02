# Compliance & Audit (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **സത്യത്തിൻ്റെ ഉറവിടം:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute അഡ്മിനിസ്ട്രേറ്റീവ് പ്രവർത്തനങ്ങൾ, പ്രാമാണീകരണ ഇവൻ്റുകൾ, ദാതാവിൻ്റെ ക്രെഡൻഷ്യൽ ലൈഫ് സൈക്കിൾ മാറ്റങ്ങൾ, MCP ടൂൾ ഇൻവോക്കേഷനുകൾ എന്നിവ SQLite പിന്തുണയുള്ള ഓഡിറ്റ് പട്ടികകളിലേക്ക് രേഖപ്പെടുത്തുന്നു. ഈ പേജ് എന്താണ് ലോഗിൻ ചെയ്യപ്പെടുന്നത്, അത് എവിടെയാണ് ജീവിക്കുന്നത്, എത്രത്തോളം നിലനിർത്തുന്നു, API കീകൾ എങ്ങനെ ഒഴിവാക്കാം, ഡാറ്റ എങ്ങനെ അന്വേഷിക്കാം എന്നിവ ഉൾക്കൊള്ളുന്നു.

`src/lib/compliance/index.ts` (T-43 — "കംപ്ലയൻസ് കൺട്രോൾസ്"), `src/lib/compliance/providerAudit.ts` എന്നിവയിലാണ് നടപ്പിലാക്കൽ. ഓഡിറ്റ് റൈറ്റുകൾ ഒരിക്കലും എറിയരുത്: ഏതെങ്കിലും പരാജയത്തിൽ കോൾ നിശബ്ദമായി വിഴുങ്ങുന്നു, അതിനാൽ ഓഡിറ്റ് ലോഗിംഗിന് പ്രധാന അഭ്യർത്ഥന ഫ്ലോ തകർക്കാൻ കഴിയില്ല.

## എന്താണ് ലോഗിൻ ചെയ്യുന്നത്

### അഡ്മിനിസ്ട്രേറ്റീവ് ഓഡിറ്റ് ഇവൻ്റുകൾ (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` ലേക്കുള്ള ഓരോ കോളും ഒരു വരി സൃഷ്ടിക്കുന്നു. ആക്ഷൻ സ്ട്രിംഗുകൾ ഒരു `domain.verb` (അല്ലെങ്കിൽ `domain.verb.outcome`) പാറ്റേൺ പിന്തുടരുന്നു. സ്ഥിരീകരിച്ച ഇൻ-ട്രീ പ്രവർത്തന തരങ്ങളിൽ ഇവ ഉൾപ്പെടുന്നു:

| ആക്ഷൻ                                 | ഉറവിടം                                                              |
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

ഓരോ എൻട്രിയും `action`, `actor` ( `"system"` ലേക്കുള്ള സ്ഥിരസ്ഥിതി), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, `timestamp` എന്നിവ ക്യാപ്ചർ ചെയ്യുന്നു. സെൻസിറ്റീവ് കീകൾ (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` മുതലായവയുമായി പൊരുത്തപ്പെടുന്ന എന്തും) വരി എഴുതുന്നതിന് മുമ്പ് ആവർത്തിച്ച് `"[redacted]"` ലേക്ക് പുനർനിർമ്മിക്കുന്നു.

`api_key.auth.touch` വരികൾ വിജയകരമായ API-കീ മെറ്റാഡാറ്റയും ഡിസ്കവറി റീഡുകളും (GET/HEAD) രേഖപ്പെടുത്തുന്നു, അത് ഒരിക്കലും അഭ്യർത്ഥന ലോഗിൽ എത്തില്ല: ഏത് കീ, എപ്പോൾ, നോർമലൈസ് ചെയ്ത പാത്ത്, 1,000 വരികളിൽ സംയോജിപ്പിച്ച് അടച്ചിരിക്കുന്നു. `noLog` ഉള്ള കീകളും പരിസ്ഥിതി കീയും ഒഴിവാക്കി. `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` ഫീച്ചർ ഫ്ലാഗ് ഓണായിരിക്കുമ്പോൾ മാത്രമേ വിളിക്കുന്നയാളുടെ IP വിലാസവും ഉപയോക്തൃ-ഏജൻ്റും ചേർക്കൂ (സ്ഥിരസ്ഥിതിയായി ഓഫ്).

### MCP ടൂൾ കോളുകൾ (`mcp_tool_audit`)

എല്ലാ MCP ടൂൾ ഇൻവോക്കേഷനും `open-sse/mcp-server/audit.ts` വഴി ഒരു വരി എഴുതുന്നു. സ്കീമ ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` യിൽ നിന്ന്):

| കോളം             | കുറിപ്പുകൾ                            |
| ---------------- | ---------------------------------- |
| `id`             | സ്വയം വർദ്ധനവ്                        |
| `tool_name`      | MCP ടൂൾ ഐഡൻ്റിഫയർ                    |
| `input_hash`     | sha256 ഇൻപുട്ട് (പേലോഡ് സംഭരിച്ചിട്ടില്ല) |
| `output_summary` | ഹ്രസ്വവും വെട്ടിച്ചുരുക്കിയതുമായ സംഗ്രഹം     |
| `duration_ms`    | മതിൽ സമയം                          |
| `api_key_id`     | വിളിക്കുന്നയാൾ (അസാധുവാക്കാവുന്ന)         |
| `success`        | `1` / `0`                          |
| `error_code`     | പരാജയത്തിൽ ടെർമിനൽ പിശക് കോഡ്         |
| `created_at`     | ISO ടൈംസ്റ്റാമ്പ്                      |

### അഭ്യർത്ഥന / ഉപയോഗ ലോഗുകൾ

ഇവ പ്രവർത്തന ടെലിമെട്രിയാണ് (കർശനമായി അഡ്മിൻ ഓഡിറ്റ് അല്ല) എന്നാൽ ഒരേ നിലനിർത്തൽ പൈപ്പ്ലൈൻ പങ്കിടുന്നു:

- ഓരോ അഭ്യർത്ഥനയിലും`usage_history` — ഉപയോഗ റോൾ-അപ്പ്
- `call_logs` — പൂർണ്ണമായ ഓരോ അഭ്യർത്ഥന ലോഗ് (റോ-ക്യാപ്പിന് വിധേയമായി, താഴെ കാണുക)
- `proxy_logs` — പ്രോക്സി ട്രാഫിക് ലോഗ് (റോ-ക്യാപ്പിന് വിധേയമായി)
- `request_detail_logs` — ലെഗസി വിശദമായ അഭ്യർത്ഥന ലോഗ് (ഉണ്ടെങ്കിൽ ഇപ്പോഴും വെട്ടിമാറ്റും)

## സ്റ്റോറേജ് സ്കീമ

ആദ്യ ഉപയോഗത്തിൽ `ensureAuditLogSchema()` വഴി `audit_log` ആവശ്യാനുസരണം സൃഷ്ടിക്കപ്പെടുന്നു:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, `request_id` എന്നിവയിൽ ഇൻഡെക്സുകൾ സൃഷ്ടിക്കപ്പെടുന്നു. പഴയ DB-കളിൽ കാണാത്ത കോളങ്ങൾ ആവശ്യാനുസരണം `ALTER TABLE` വഴി ചേർക്കപ്പെടുന്നു.

## നിലനിർത്തലും വൃത്തിയാക്കലും

ലോഗ് നിലനിർത്തൽ, വരി പരിധികൾ എന്നിവയ്ക്കുള്ള പരിസ്ഥിതി നിയന്ത്രണങ്ങൾ ഇവയാണ്:

| Env var                     | സ്ഥിരസ്ഥിതി | എന്നിവയ്ക്ക് ബാധകമാണ്                                 |
| --------------------------- | --------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`       | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`       | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`  | `call_logs` റോ-ക്യാപ് ട്രിം                         |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`  | `proxy_logs` റോ-ക്യാപ് ട്രിം                        |

സ്റ്റാർട്ടപ്പും ഷെഡ്യൂൾ ചെയ്ത ഉപയോഗ-ചരിത്ര ക്ലീനപ്പും `retention.usageHistory` ഉപയോഗിക്കുന്നു, സജീവമായ ഉപയോഗ-പരിധി വിൻഡോകൾ മറയ്ക്കുന്നതിന് ആവശ്യാനുസരണം വിപുലീകരിച്ചിരിക്കുന്നു. സ്റ്റാർട്ടപ്പ് പാസിന് ആ നയം വായിക്കാൻ കഴിയുന്നില്ലെങ്കിൽ, അത് ഉപയോഗ-ചരിത്രം ഇല്ലാതാക്കുന്നത് ഒഴിവാക്കുന്നു.

`cleanupExpiredLogs()` നിലനിർത്തൽ പാസ് പ്രവർത്തിപ്പിക്കുന്നു. കാത്തിരിക്കാതെ തന്നെ `src/instrumentation-node.ts` ൽ നിന്നുള്ള സെർവർ സ്റ്റാർട്ടപ്പിന് ശേഷം ഇത് ഷെഡ്യൂൾ ചെയ്യുന്നു, അതിനാൽ കാലഹരണപ്പെട്ട ഒരു വലിയ `usage_history` ബാക്ക്ലോഗ് റോൾ അപ്പ് ചെയ്യാനും ഇല്ലാതാക്കാനും സ്റ്റാർട്ടപ്പ് കാത്തിരിക്കുന്നില്ല. പാസ്സ്റ്റേറ്റ്മെൻ്റിന് ഒരു UTC ദിവസം പശ്ചാത്തലത്തിൽ പ്രവർത്തിക്കുകയും ദിവസങ്ങൾക്കിടയിൽ ഫലം നൽകുകയും ചെയ്യുന്നു (ഓരോ ദിവസത്തെ റോളപ്പും ഡിലീറ്റും ഇപ്പോഴും SQLite ൽ സമന്വയിപ്പിക്കുന്നു), കൂടാതെ ഷെഡ്യൂൾ ചെയ്ത നിലനിർത്തൽ പാസ് ഓവർലാപ്പുചെയ്യുന്നതിന് പകരം അതിൻ്റെ പിന്നിൽ സീരിയലൈസ് ചെയ്യുന്നു. ഓരോ റണ്ണും ഓരോ ടേബിളിനും ഡിലീറ്റ് കൗണ്ടുകൾ ഉപയോഗിച്ച് ഒരു `compliance.cleanup` ഓഡിറ്റ് ഇവൻ്റ് ലോഗ് ചെയ്യുന്നു, കൂടാതെ യൂസേജ്-ഹിസ്റ്ററി പാസ് ഇല്ലാതാക്കിയ ദിവസത്തിൽ ഒരു പ്രോഗ്രസ് ലൈൻ രേഖപ്പെടുത്തുന്നു. ലോംഗ് റൈറ്റ് ലോക്കുകൾ ഒഴിവാക്കാൻ പ്രോക്സി ലോഗ് ട്രിമ്മിംഗ് ബാച്ച് ചെയ്തിരിക്കുന്നു (`BATCH_SIZE = 5000`). കാലഹരണപ്പെട്ട `call_logs` വരികളും `call_logs` ക്യാപ്പിന് മുകളിലുള്ള വരികളും ഒരു സമയം 500 ഇല്ലാതാക്കും. ഈ ഓരോ ബാച്ചുകൾക്കുശേഷവും പാസ് ഇവൻ്റ് ലൂപ്പിലേക്ക് ലഭിക്കുന്നു, അതിനാൽ അഭ്യർത്ഥനകൾ അതിനിടയിലാണ് നൽകുന്നത്.

സ്വമേധയാലുള്ള അഭ്യർത്ഥന-ചരിത്രം വൃത്തിയാക്കൽ നിലനിർത്തുന്നതിൽ നിന്ന് വ്യത്യസ്തമാണ്. അഭ്യർത്ഥന ലോഗുകൾ പേജ് `POST /api/settings/purge-request-history` എന്ന് വിളിക്കുന്നു, അത് `call_logs`, ലെഗസി `request_detail_logs`, `${DATA_DIR}/call_logs/` ന് കീഴിലുള്ള പ്രാദേശിക അഭ്യർത്ഥന ആർട്ടിഫാക്റ്റുകൾ എന്നിവ ഇല്ലാതാക്കുന്നു.

സ്ഥിരസ്ഥിതികൾ `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) ൽ നിർവചിച്ചിരിക്കുന്നു.

## `noLog` ഒഴിവാക്കുക (ഓരോ API കീയിലും)

API കീകൾ ഫ്ലാഗ് ചെയ്യാൻ കഴിയുന്നതിനാൽ അവയുടെ ഡൗൺസ്ട്രീം കോൾ ട്രാഫിക് ലോഗ് ചെയ്യപ്പെടില്ല. ഫ്ലാഗ് `api_keys` ടേബിളിൽ (`no_log INTEGER DEFAULT 0`) വസിക്കുന്നു, ഹോട്ട്-പാത്ത് ലുക്കപ്പുകൾക്കായി ഒരു ഇൻ-മെമ്മറി സെറ്റിലേക്ക് മിറർ ചെയ്യുന്നു.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

സഹായികൾ (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — ഇൻ-മെമ്മറി എൻട്രി ടോഗിൾ ചെയ്യുക
- അഭ്യർത്ഥന പാതയിൽ `isNoLog(apiKeyId)` — പരിശോധിച്ചു; `api_keys.no_log` യിൽ നിന്ന് 30 സെക്കൻഡ് കാഷെ ചെയ്ത വായനയിലേക്ക് മടങ്ങുന്നു
- `NO_LOG_API_KEY_IDS` (env, കോമ കൊണ്ട് വേർതിരിച്ച) — ബൂട്ടിലെ ഇൻ-മെമ്മറി സെറ്റിലേക്ക് പ്രീലോഡ് ചെയ്തു; നിങ്ങൾക്ക് കോളം നേരിട്ട് ടോഗിൾ ചെയ്യാൻ കഴിയാത്തപ്പോൾ ഉപയോഗപ്രദമാണ്

അഡ്മിനിസ്ട്രേറ്റീവ് ഓഡിറ്റ് ഇവൻ്റുകൾ (ലോഗിൻ, പ്രൊവൈഡർ മാറ്റങ്ങൾ, MCP ടൂൾ കോളുകൾ മുതലായവ)** അല്ല** `noLog` — ബാധിച്ചത് ഓരോ അഭ്യർത്ഥനയിലും മാത്രം ട്രാഫിക് ലോഗിംഗ് ഒഴിവാക്കിയിരിക്കുന്നു.

### ഓരോ അഭ്യർത്ഥനയും ഒഴിവാക്കുക (`x-omniroute-no-log`)

ഒരു സമർപ്പിത കീ സൃഷ്ടിക്കാതെ തന്നെ പേലോഡ് സ്ഥിരതയിൽ നിന്ന് ഒരു ക്ലയൻ്റിന് ഒരൊറ്റ അനുമാന അഭ്യർത്ഥന തിരഞ്ഞെടുക്കാനാകും. അഭ്യർത്ഥനയിൽ `x-omniroute-no-log: true` അയയ്ക്കുക (`1`, `yes` എന്നിവയും അംഗീകരിക്കപ്പെടുന്നു, കേസ്-ഇൻസെൻസിറ്റീവ് അല്ല). ചാറ്റ് ഹാൻഡ്ലറിലൂടെ പ്രവർത്തിക്കുന്ന എല്ലാ ചാറ്റ്-ഫാമിലി റൂട്ടിനും ഇത് ബാധകമാണ്: ചാറ്റ് പൂർത്തിയാക്കലുകൾ, പ്രതികരണങ്ങൾ, സന്ദേശങ്ങൾ, പൂർത്തിയാക്കലുകൾ, ജെമിനി-അനുയോജ്യമായ പാത. കോൾ-ലോഗ് വരി ഇപ്പോഴും അതിൻ്റെ ടൈംസ്റ്റാമ്പ്, മോഡൽ, ദാതാവ്, സ്റ്റാറ്റസ്, ദൈർഘ്യം, ടോക്കൺ എണ്ണം എന്നിവ ഉപയോഗിച്ചാണ് എഴുതിയിരിക്കുന്നത്, എന്നാൽ `request_body`, `response_body`, അഭ്യർത്ഥന സംഗ്രഹങ്ങളും പൈപ്പ്ലൈൻ ആർട്ടിഫാക്റ്റുകളും ഒഴിവാക്കിയിരിക്കുന്നു.

ഹെഡർ കീ ഫ്ലാഗ് ഉള്ള ORed ആണ്: ഒരു നോ-ലോഗ് കീ തലക്കെട്ട് പരിഗണിക്കാതെ തന്നെ ലോഗ് ആയി തുടരും, കൂടാതെ ഒരു നോ-ലോഗ് കീയ്ക്കായി ഹെഡറിന് ലോഗിംഗ് വീണ്ടും പ്രവർത്തനക്ഷമമാക്കാൻ കഴിയില്ല. അഭ്യർത്ഥന അപ്സ്ട്രീം ഫോർവേഡ് ചെയ്യുന്നതിന് മുമ്പ് തലക്കെട്ട് നീക്കം ചെയ്തിരിക്കുന്നു.

ഈ തലക്കെട്ട് ചെയ്യുന്നു** അല്ല** മെമ്മറി എക്സ്ട്രാക്ഷൻ അല്ലെങ്കിൽ സെമാൻ്റിക് കാഷെ പ്രവർത്തനരഹിതമാക്കുക. അഭ്യർത്ഥന ആ ഉപസിസ്റ്റങ്ങളിലും ഉള്ളടക്കം നിലനിൽക്കാൻ പാടില്ലാത്തപ്പോൾ അതിനോടൊപ്പം `x-omniroute-no-memory: true`, `x-omniroute-no-cache: true` അയയ്ക്കുക.

## REST API

| അവസാന പോയിൻ്റ്                | രീതി  | വിവരണം                                      | ഓത്ത്        |
| --------------------------- | ----- | ------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | ഫിൽട്ടറുകൾക്കൊപ്പം പേജ് ചെയ്ത അഡ്മിൻ ഓഡിറ്റ് എൻട്രികൾ | മാനേജ്മെൻ്റ്  |
| `/api/mcp/audit`            | `GET` | പേജ് ചെയ്ത MCP ടൂൾ ഓഡിറ്റ് എൻട്രികൾ               | (ഓപ്പൺ-സെസ്) |
| `/api/mcp/audit/stats`      | `GET` | സമാഹരിച്ച MCP ഓഡിറ്റ് സ്ഥിതിവിവരക്കണക്കുകൾ         | (ഓപ്പൺ-സെസ്) |

ഡാഷ്ബോർഡിൽ നിന്ന് CSV എക്സ്പോർട്ട് — SQLite ഡാറ്റാബേസിൽ നേരിട്ട് അന്വേഷിക്കുകയോ ചെയ്യുക.

### `/api/compliance/audit-log` അന്വേഷിക്കുന്നു

പിന്തുണയ്ക്കുന്ന അന്വേഷണ പാരാമുകൾ (എല്ലാം ഓപ്ഷണൽ, എല്ലാം ടെക്സ്റ്റ് ഫിൽട്ടറുകൾക്കായി `LIKE %value%` പൊരുത്തപ്പെടുത്തൽ ഉപയോഗിക്കുക):

- `action`, `actor`, `target`, `resourceType` (അല്ലെങ്കിൽ `resource_type`), `status`, `requestId` (അല്ലെങ്കിൽ `request_id`)
- `from` / `since`, `to` / `until` — ISO ടൈംസ്റ്റാമ്പുകൾ, അല്ലെങ്കിൽ ഒരു തീയതി മാത്രം (`YYYY-MM-DD`). ഒരു തീയതി മാത്രം അർദ്ധരാത്രി UTC ൽ `from` / `since` ൽ ആരംഭിക്കുന്നു, ആ ദിവസം മുഴുവൻ UTC ൽ `to` / `until` ൽ ഉൾപ്പെടുന്നു.
- `limit` (ഡിഫോൾട്ട് `50`, മിനിറ്റ് `1`, max `500`)
- `offset` (ഡിഫോൾട്ട് `0`, പരമാവധി `10_000`)

പ്രതികരണം ഒരു JSON അറേയാണ്. പേജിനേഷൻ മെറ്റാഡാറ്റ തലക്കെട്ടുകളിൽ നൽകുന്നു: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ഡാഷ്ബോർഡ്

ഡാഷ്ബോർഡ് ഓഡിറ്റ് ഡാറ്റ **`/dashboard/audit`** എന്നതിൽ ലഭ്യമാക്കുന്നു
(`src/app/(dashboard)/dashboard/audit/page.tsx`). പേജിൽ രണ്ട് ടാബുകളുണ്ട്:

- **കംപ്ലയൻസ്** (`ComplianceTab.tsx`) — `/api/compliance/audit-log`-ൽ നിന്നുള്ള
  അഡ്മിൻ ഓഡിറ്റ് ഇവന്റുകൾ. ഇവന്റ് തരം, തീവ്രത (വിവരം / മുന്നറിയിപ്പ്
  / ഗുരുതരം; ആക്ഷൻ + സ്റ്റാറ്റസിൽ നിന്ന് നിർണ്ണയിക്കുന്നത്), തീയതി പരിധി എന്നിവ പ്രകാരം ഫിൽട്ടർ ചെയ്യുന്നു. തീവ്രത
  ആക്ഷൻ/സ്റ്റാറ്റസ് സ്ട്രിങ്ങുകളിൽ നിന്ന് ക്ലയന്റ് ഭാഗത്ത് കണക്കാക്കുന്നു.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit`-ൽ നിന്നുള്ള MCP ടൂൾ ഓഡിറ്റ്,
  ടൂളിന്റെ പേര്, വിജയം/പരാജയം എന്നിവ പ്രകാരമുള്ള ഫിൽട്ടറുകളോടെ.

രണ്ട് ടാബുകളും യഥാക്രമം `50` (കംപ്ലയൻസ്), `25` (MCP) എന്ന പേജ് വലുപ്പത്തിൽ പേജിനേറ്റ് ചെയ്യുന്നു.

## പ്രൊവൈഡർ ക്രെഡൻഷ്യൽ ഹെൽപ്പറുകൾ

ക്രെഡൻഷ്യൽ ഇവന്റുകൾ പുറപ്പെടുവിക്കുമ്പോൾ പ്രൊവൈഡർ-മാനേജ്മെന്റ് റൂട്ടുകൾ ഉപയോഗിക്കുന്ന
രൂപപ്പെടുത്തൽ ഹെൽപ്പറുകൾ `src/lib/compliance/providerAudit.ts` നൽകുന്നു:

- `summarizeProviderConnectionForAudit(connection)` — കണക്ഷൻ സ്നാപ്പ്ഷോട്ട്
  `details`-ലേക്ക് എഴുതുന്നതിന് മുമ്പ് `apiKey`, `accessToken`, `refreshToken`, `idToken`,
  `providerSpecificData.consoleApiKey` എന്നിവ നീക്കംചെയ്യുന്നു.
- `getProviderAuditTarget(connection)` — `target` ഫീൽഡിനായി സ്ഥിരതയുള്ള
  `"<provider>:<name|id>"` സ്ട്രിങ് തയ്യാറാക്കുന്നു.
- `extractProviderWarnings(...payloads)` — പ്രൊവൈഡർ പ്രതികരണങ്ങളിൽ
  പോളിസി/സുരക്ഷാ മുന്നറിയിപ്പുകൾ (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) തിരയുകയും
  പരമാവധി 5 പൊരുത്തങ്ങൾ പുറത്തെടുക്കുകയും ചെയ്യുന്നു; ഓരോന്നും 400 പ്രതീകങ്ങളായി ചുരുക്കുന്നു.

## മികച്ച രീതികൾ

- PII (നിയമപരം, മെഡിക്കൽ മുതലായവ) കൈകാര്യം ചെയ്യുന്ന API കീകളെ `noLog: true` ഉപയോഗിച്ച് അടയാളപ്പെടുത്തുക.
- നിങ്ങളുടെ നിലനിർത്തൽ നയം പാലിക്കുന്നതിന് `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` ക്രമീകരിക്കുക. ഡിഫോൾട്ട് 7 ദിവസം യാഥാസ്ഥിതികമാണ്.
- നിങ്ങളുടെ കംപ്ലയൻസ് പ്രോഗ്രാം ആവശ്യപ്പെടുന്ന ഇടവേളയിൽ ഓഡിറ്റ് പട്ടിക പ്ലാറ്റ്ഫോമിന് പുറത്തേക്ക്
  (`sqlite3 dump`) എക്സ്പോർട്ട് ചെയ്യുക — ബിൽറ്റ്-ഇൻ ആർക്കൈവിംഗ് നിലവിലില്ല.
- ബ്രൂട്ട്-ഫോഴ്സ് കണ്ടെത്തലിനായി `auth.login.failed`, `auth.login.locked`
  എന്നിവയുടെ എണ്ണം നിരീക്ഷിക്കുക.
- പുതിയ അഡ്മിൻ എൻഡ്പോയിന്റുകൾ ചേർക്കുമ്പോൾ, സ്ഥിരതയുള്ള
  `domain.verb.outcome` ആക്ഷൻ സ്ട്രിങ്ങോടെ `logAuditEvent({ ... })` വിളിക്കുകയും,
  IP-യും `requestId`-യും സ്വയമേവ ശേഖരിക്കാൻ
  `getAuditRequestContext(request)` വഴി റിക്വസ്റ്റ് കോൺടെക്സ്റ്റ് നൽകുകയും ചെയ്യുക.

## ഇതും കാണുക

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII മാസ്കിംഗ്, പ്രോംപ്റ്റ് ഇൻജെക്ഷൻ
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP ടൂൾ കാറ്റലോഗും സ്കോപ്പുകളും
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — പൂർണ്ണമായ എൻവയോൺമെന്റ് വേരിയബിൾ റഫറൻസ്
- ഉറവിടം: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
