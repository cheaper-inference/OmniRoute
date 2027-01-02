# Compliance & Audit (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **உண்மையின் ஆதாரம்:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute நிர்வாக நடவடிக்கைகள், அங்கீகார நிகழ்வுகள், வழங்குநரின் நற்சான்றிதழ் வாழ்க்கை சுழற்சி மாற்றங்கள் மற்றும் SQLite-ஆதரவு தணிக்கை அட்டவணைகளுக்கு MCP கருவி அழைப்புகளை பதிவு செய்கிறது. இந்தப் பக்கம் என்ன உள்நுழைகிறது, அது எங்கு வாழ்கிறது, எவ்வளவு காலம் தக்கவைக்கப்படுகிறது, API விசைகள் எவ்வாறு விலகலாம் மற்றும் தரவை எவ்வாறு வினவலாம் என்பதை உள்ளடக்கியது.

செயல்படுத்தல் `src/lib/compliance/index.ts` (T-43 — "இணக்கக் கட்டுப்பாடுகள்") மற்றும் `src/lib/compliance/providerAudit.ts` இல் உள்ளது. தணிக்கை எழுதுவது ஒருபோதும் வீசாது: எந்த தோல்வியிலும் அழைப்பு அமைதியாக விழுங்கப்படும், எனவே தணிக்கை பதிவு முக்கிய கோரிக்கை ஓட்டத்தை உடைக்க முடியாது.

## என்ன உள்நுழைகிறது

### நிர்வாக தணிக்கை நிகழ்வுகள் (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` க்கான ஒவ்வொரு அழைப்பும் ஒரு வரிசையை உருவாக்குகிறது. செயல் சரங்கள் `domain.verb` (அல்லது `domain.verb.outcome`) வடிவத்தைப் பின்பற்றுகின்றன. உறுதிப்படுத்தப்பட்ட மரத்தில் உள்ள நடவடிக்கை வகைகள்:

| செயல்                                 | ஆதாரம்                                                               |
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

ஒவ்வொரு உள்ளீடும் `action`, `actor` ( `"system"` க்கு இயல்புநிலை), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` மற்றும் `timestamp` ஆகியவற்றைப் பிடிக்கும். உணர்திறன் விசைகள் (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, முதலியன பொருந்தக்கூடிய எதுவும் ) வரிசை எழுதப்படுவதற்கு முன்பு `"[redacted]"` க்கு மீண்டும் மீண்டும் மாற்றப்படும்.

`api_key.auth.touch` வரிசைகள் வெற்றிகரமான ஏபிஐ-விசை மெட்டாடேட்டாவை பதிவு செய்கின்றன மற்றும் கண்டுபிடிப்பு ரீட்கள் (GET/HEAD) கோரிக்கைப் பதிவை எட்டாது: எந்த விசை, எப்போது, மற்றும் இயல்பாக்கப்பட்ட பாதை, 1,000 வரிசைகளில் ஒருங்கிணைக்கப்பட்டு மூடப்பட்டிருக்கும். `noLog` மற்றும் சுற்றுச்சூழல் விசையுடன் கூடிய விசைகள் தவிர்க்கப்பட்டன. `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` அம்சக் கொடி இயக்கத்தில் (இயல்புநிலையாக) இருக்கும் போது மட்டுமே அழைப்பாளரின் IP முகவரி மற்றும் பயனர் முகவர் சேர்க்கப்படும்.

### MCP கருவி அழைப்புகள் (`mcp_tool_audit`)

ஒவ்வொரு MCP கருவி அழைப்பும் `open-sse/mcp-server/audit.ts` மூலம் ஒரு வரிசையை எழுதுகிறது. ஸ்கீமா ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` இலிருந்து):

| நெடுவரிசை        | குறிப்புகள்                           |
| ---------------- | ----------------------------------- |
| `id`             | தன்னியக்க அதிகரிப்பு                   |
| `tool_name`      | MCP கருவி அடையாளங்காட்டி              |
| `input_hash`     | sha256 உள்ளீடு (பேலோட் சேமிக்கப்படவில்லை) |
| `output_summary` | குறுகிய, துண்டிக்கப்பட்ட சுருக்கம்        |
| `duration_ms`    | சுவர் நேரம்                           |
| `api_key_id`     | அழைப்பவர் (செல்லக்கூடியது)              |
| `success`        | `1` / `0`                           |
| `error_code`     | தோல்வியில் முனைய பிழை குறியீடு         |
| `created_at`     | ISO நேர முத்திரை                     |

### கோரிக்கை / பயன்பாட்டு பதிவுகள்

இவை செயல்பாட்டு டெலிமெட்ரி (கண்டிப்பாக நிர்வாக தணிக்கை அல்ல) ஆனால் அதே தக்கவைப்பு பைப்லைனைப் பகிர்ந்து கொள்கின்றன:

- `usage_history` — ஒரு கோரிக்கை பயன்பாட்டு ரோல்-அப்
- `call_logs` — முழு கோரிக்கை பதிவு (வரிசை-தொப்பிக்கு உட்பட்டது, கீழே பார்க்கவும்)
- `proxy_logs` — ப்ராக்ஸி போக்குவரத்து பதிவு (வரிசை தொப்பிக்கு உட்பட்டது)
- `request_detail_logs` — மரபு விவரமான கோரிக்கைப் பதிவு (இருந்தால் இன்னும் சீரமைக்கப்படும்)

## சேமிப்பகத் திட்டவடிவம்

முதன்முறையாகப் பயன்படுத்தும்போது `ensureAuditLogSchema()` மூலம் `audit_log` தேவைக்கேற்ப உருவாக்கப்படுகிறது:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, மற்றும் `request_id` ஆகியவற்றில் அட்டவணைக் குறியீடுகள் உருவாக்கப்படுகின்றன. பழைய தரவுத்தளங்களில் இல்லாத நிரல்கள், தேவைப்படும்போது `ALTER TABLE` மூலம் சேர்க்கப்படுகின்றன.

## தக்கவைத்தல் மற்றும் சுத்தம் செய்தல்

பதிவுத் தக்கவைப்பு மற்றும் வரிசை வரம்புகளுக்கான சுற்றுச்சூழல் கட்டுப்பாடுகள்:

| Env var                     | இயல்புநிலை | க்கு பொருந்தும்                                     |
| --------------------------- | --------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`       | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`       | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`  | `call_logs` க்கான வரிசை-தொப்பி டிரிம்               |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`  | `proxy_logs` க்கான வரிசை-தொப்பி டிரிம்              |

தொடக்க மற்றும் திட்டமிடப்பட்ட பயன்பாடு-வரலாறு சுத்தப்படுத்துதல் இரண்டும் `retention.usageHistory` பயன்படுத்துகின்றன, செயலில் உள்ள பயன்பாட்டு வரம்பு சாளரங்களை மறைப்பதற்குத் தேவைக்கேற்ப நீட்டிக்கப்பட்டுள்ளது. ஸ்டார்ட்அப் பாஸால் அந்தக் கொள்கையைப் படிக்க முடியவில்லை என்றால், அது பயன்பாட்டு வரலாற்றை நீக்குவதைத் தவிர்க்கிறது.

`cleanupExpiredLogs()` தக்கவைப்பு பாஸை இயக்குகிறது. காத்திருக்காமல் `src/instrumentation-node.ts` இலிருந்து சர்வர் ஸ்டார்ட்அப் செய்யப்பட்ட பிறகு இது திட்டமிடப்பட்டது, எனவே ஒரு பெரிய காலாவதியான `usage_history` பேக்லாக் உருட்டப்பட்டு நீக்கப்படும் வரை ஸ்டார்ட்அப் காத்திருக்காது. பாஸ் ஒரு அறிக்கைக்கு ஒரு UTC நாள் பின்னணியில் இயங்குகிறது மற்றும் நாட்களுக்கு இடையே விளைகிறது (ஒவ்வொரு நாளின் ரோல்அப் மற்றும் டெலிட் இன்னும் SQLite இல் ஒத்திசைவாக இயங்குகிறது), மேலும் திட்டமிடப்பட்ட தக்கவைப்பு பாஸ் அதன் பின்னால் ஒன்றுடன் ஒன்று சேருவதற்குப் பதிலாக வரிசைப்படுத்துகிறது. ஒவ்வொரு ஓட்டமும் ஒரு `compliance.cleanup` தணிக்கை நிகழ்வை ஒவ்வொரு டேபிளுக்கும் நீக்குதல் எண்ணிக்கையுடன் பதிவு செய்கிறது, மேலும் பயன்பாட்டு-வரலாறு நீக்கப்பட்ட நாளுக்கு ஒரு முன்னேற்றக் கோட்டைப் பதிவு செய்கிறது. நீண்ட எழுத்துப் பூட்டுகளைத் தவிர்க்க பதிலாள் பதிவு டிரிம்மிங் (`BATCH_SIZE = 5000`) தொகுக்கப்பட்டுள்ளது. காலாவதியான `call_logs` வரிசைகள் மற்றும் `call_logs` தொப்பியின் மேல் உள்ள வரிசைகள் ஒரே நேரத்தில் 500 நீக்கப்படும். இந்த ஒவ்வொரு பேட்சுக்குப் பிறகும் நிகழ்வு லூப்பிற்கு பாஸ் கிடைக்கும், எனவே கோரிக்கைகள் இடையில் வழங்கப்படுகின்றன.

கைமுறை கோரிக்கை-வரலாற்றை சுத்தம் செய்வது தனித்தனியாக உள்ளது. கோரிக்கை பதிவுகள் பக்கம் `POST /api/settings/purge-request-history` அழைக்கிறது, இது `call_logs`, மரபு `request_detail_logs` மற்றும் `${DATA_DIR}/call_logs/` இன் கீழ் உள்ள உள்ளூர் கோரிக்கை கலைப்பொருட்களை நீக்குகிறது.

இயல்புநிலைகள் `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) இல் வரையறுக்கப்படுகின்றன.

## `noLog` விலகல் (ஒரு API விசைக்கு)

API விசைகள் கொடியிடப்படலாம், எனவே அவற்றின் கீழ்நிலை அழைப்பு போக்குவரத்து பதிவு செய்யப்படவில்லை. கொடியானது `api_keys` டேபிளில் (`no_log INTEGER DEFAULT 0`) வாழ்கிறது மற்றும் ஹாட்-பாத் லுக்அப்களுக்கான இன்-மெமரி தொகுப்பில் பிரதிபலிக்கிறது.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

உதவியாளர்கள் (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — நினைவகத்தில் உள்ள நுழைவை மாற்றவும்
- `isNoLog(apiKeyId)` — கோரிக்கை பாதையில் சரிபார்க்கப்பட்டது; `api_keys.no_log` இலிருந்து 30 வினாடிகள் தேக்ககப்படுத்தப்பட்ட வாசிப்புக்குத் திரும்புகிறது
- `NO_LOG_API_KEY_IDS` (env, காற்புள்ளியால் பிரிக்கப்பட்ட) — துவக்கத்தில் உள்ள நினைவகத்தில் முன்பே ஏற்றப்பட்டது; நெடுவரிசையை நேரடியாக மாற்ற முடியாத போது பயனுள்ளதாக இருக்கும்

நிர்வாக தணிக்கை நிகழ்வுகள் (உள்நுழைவு, வழங்குநர் மாற்றங்கள், MCP கருவி அழைப்புகள் போன்றவை)** இல்லை** `noLog` — ஆல் பாதிக்கப்பட்டது ஒரு கோரிக்கைக்கான போக்குவரத்து பதிவு மட்டும் விலக்கப்பட்டது.

### ஒரு கோரிக்கை விலகல் (`x-omniroute-no-log`)

ஒரு வாடிக்கையாளர் ஒரு பிரத்யேக விசையை உருவாக்காமல் பேலோட் நிலைத்தன்மையிலிருந்து ஒற்றை அனுமானக் கோரிக்கையைத் தேர்ந்தெடுக்கலாம். கோரிக்கையின் பேரில் `x-omniroute-no-log: true` அனுப்பவும் (`1` மற்றும் `yes` ஆகியவை ஏற்கப்படும், கேஸ்-சென்சிட்டிவ் அல்ல). அரட்டை ஹேண்ட்லர் மூலம் இயங்கும் ஒவ்வொரு அரட்டை-குடும்ப வழிக்கும் இது பொருந்தும்: அரட்டை நிறைவுகள், பதில்கள், செய்திகள், நிறைவுகள் மற்றும் ஜெமினிக்கு இணக்கமான பாதை. அழைப்பு பதிவு வரிசை இன்னும் அதன் நேர முத்திரை, மாதிரி, வழங்குநர், நிலை, கால அளவு மற்றும் டோக்கன் எண்ணிக்கையுடன் எழுதப்பட்டுள்ளது, ஆனால் `request_body`, `response_body`, கோரிக்கை சுருக்கங்கள் மற்றும் பைப்லைன் கலைப்பொருட்கள் தவிர்க்கப்பட்டுள்ளன.

தலைப்பு முக்கியக் கொடியுடன் ORed ஆகும்: தலைப்பைப் பொருட்படுத்தாமல் ஒரு பதிவு இல்லாத விசையானது பதிவாகாது, மேலும் தலைப்பால் நோ-லாக் விசைக்கான உள்நுழைவை மீண்டும் இயக்க முடியாது. கோரிக்கையை அப்ஸ்ட்ரீம் அனுப்புவதற்கு முன் தலைப்பு அகற்றப்பட்டது.

இந்த தலைப்பு செய்கிறது** இல்லை** நினைவக பிரித்தெடுத்தல் அல்லது சொற்பொருள் தற்காலிக சேமிப்பை முடக்கு. அந்த துணை அமைப்புகளில் உள்ளடக்கம் தொடர்ந்து இருக்கக்கூடாது என்ற கோரிக்கையின் போது அதனுடன் `x-omniroute-no-memory: true` மற்றும் `x-omniroute-no-cache: true` அனுப்பவும்.

## REST API

| இறுதிப்புள்ளி                 | முறை  | விளக்கம்                                 | அங்கீகாரம்    |
| --------------------------- | ----- | -------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | வடிப்பான்களுடன் பக்க நிர்வாக தணிக்கை உள்ளீடுகள் | மேலாண்மை    |
| `/api/mcp/audit`            | `GET` | பக்க MCP கருவி தணிக்கை உள்ளீடுகள்           | (open-sse) |
| `/api/mcp/audit/stats`      | `GET` | ஒருங்கிணைக்கப்பட்ட MCP தணிக்கை புள்ளிவிவரங்கள் | (open-sse) |

டேஷ்போர்டில் இருந்து — ஏற்றுமதி அல்லது SQLite தரவுத்தளத்தை நேரடியாக வினவ CSV ஏற்றுமதி இறுதிப்புள்ளி இன்று அனுப்பப்படவில்லை.

### `/api/compliance/audit-log` வினவுதல்

ஆதரிக்கப்படும் வினவல் அளவுருக்கள் (அனைத்தும் விருப்பமானது, அனைத்தும் உரை வடிப்பான்களுக்கு `LIKE %value%` பொருத்தத்தைப் பயன்படுத்துகின்றன):

- `action`, `actor`, `target`, `resourceType` (அல்லது `resource_type`), `status`, `requestId` (அல்லது `request_id`)
- `from` / `since`, `to` / `until` — ISO நேர முத்திரைகள் அல்லது ஒரு தேதி மட்டும் (`YYYY-MM-DD`). ஒரு தேதி மட்டும் நள்ளிரவு UTC இல் `from` / `since` இல் தொடங்குகிறது மற்றும் அந்த முழு நாளையும் உள்ளடக்கியது, UTC இல் , `to` / `until` இல்
- `limit` (இயல்புநிலை `50`, நிமிடம் `1`, அதிகபட்சம் `500`)
- `offset` (இயல்புநிலை `0`, அதிகபட்சம் `10_000`)

பதில் ஒரு JSON வரிசை. பேஜினேஷன் மெட்டாடேட்டா தலைப்புகளில் வழங்கப்படுகிறது: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## முகப்புப்பலகை

முகப்புப்பலகை, தணிக்கைத் தரவை **`/dashboard/audit`**-இல்
(`src/app/(dashboard)/dashboard/audit/page.tsx`) வழங்குகிறது. இந்தப் பக்கத்தில் இரண்டு தாவல்கள் உள்ளன:

- **இணக்கப்பாடு** (`ComplianceTab.tsx`) — `/api/compliance/audit-log`-இலிருந்து
  நிர்வாகத் தணிக்கை நிகழ்வுகள். நிகழ்வு வகை, தீவிரத்தன்மை (தகவல் / எச்சரிக்கை
  / முக்கியமானது; செயல் + நிலையிலிருந்து பெறப்பட்டது), மற்றும் தேதி வரம்பு ஆகியவற்றின்படி வடிகட்டுகிறது. தீவிரத்தன்மை,
  செயல்/நிலைச் சரங்களிலிருந்து கிளையன்ட் பக்கத்தில் கணக்கிடப்படுகிறது.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit`-இலிருந்து MCP கருவித் தணிக்கை;
  கருவிப் பெயர் மற்றும் வெற்றி/தோல்வி ஆகியவற்றின்படி வடிப்பான்களுடன்.

இரண்டு தாவல்களும் முறையே `50` (இணக்கப்பாடு) மற்றும் `25` (MCP) என்ற பக்க அளவுகளுடன் பக்கமிடுகின்றன.

## வழங்குநர் நற்சான்று உதவிச் செயல்பாடுகள்

`src/lib/compliance/providerAudit.ts`, நற்சான்று நிகழ்வுகளை வெளியிடும்போது
வழங்குநர்-மேலாண்மை வழித்தடங்கள் பயன்படுத்தும் வடிவமைப்பு உதவிச் செயல்பாடுகளை வழங்குகிறது:

- `summarizeProviderConnectionForAudit(connection)` — இணைப்பின் நகல்
  `details`-இல் எழுதப்படுவதற்கு முன் `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, மற்றும்
  `providerSpecificData.consoleApiKey` ஆகியவற்றை நீக்குகிறது.
- `getProviderAuditTarget(connection)` — `target` புலத்திற்காக நிலையான
  `"<provider>:<name|id>"` சரத்தை உருவாக்குகிறது.
- `extractProviderWarnings(...payloads)` — வழங்குநர் பதில்களில் உள்ள
  கொள்கை/பாதுகாப்பு எச்சரிக்கைகளை (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) தேடி,
  அதிகபட்சமாக 5 பொருத்தங்களை வெளிப்படுத்துகிறது; ஒவ்வொன்றும் 400 எழுத்துகளாகக் குறுக்கப்படும்.

## சிறந்த நடைமுறைகள்

- PII-ஐ (சட்டம், மருத்துவம் போன்றவை) கையாளும் API விசைகளை `noLog: true` கொண்டு குறியிடவும்.
- உங்கள் தரவுத் தக்கவைப்புக் கொள்கையைப் பூர்த்திசெய்ய `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` ஆகியவற்றைச் சரிசெய்யவும். இயல்புநிலையான 7 நாட்கள் எச்சரிக்கையானவை.
- உங்கள் இணக்கப்பாட்டுத் திட்டம் கோரும் கால இடைவெளியில் தணிக்கை அட்டவணையைத் தளத்திற்கு வெளியே
  (`sqlite3 dump`) ஏற்றுமதி செய்யவும் — உள்ளமைந்த காப்பக வசதி இல்லை.
- முரட்டுவலுத் தாக்குதல் கண்டறிதலுக்காக `auth.login.failed` மற்றும்
  `auth.login.locked` எண்ணிக்கைகளைக் கண்காணிக்கவும்.
- புதிய நிர்வாக முனைப்புள்ளிகளைச் சேர்க்கும்போது, நிலையான
  `domain.verb.outcome` செயல் சரத்துடன் `logAuditEvent({ ... })`-ஐ அழைத்து,
  கோரிக்கைச் சூழலை `getAuditRequestContext(request)` வழியாக அனுப்பவும்; இதனால் IP மற்றும்
  `requestId` தானாகப் பதிவுசெய்யப்படும்.

## மேலும் காண்க

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII மறைத்தல், prompt injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP கருவிப் பட்டியல் மற்றும் வரம்புகள்
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — முழுமையான env var குறிப்பு
- மூலம்: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
