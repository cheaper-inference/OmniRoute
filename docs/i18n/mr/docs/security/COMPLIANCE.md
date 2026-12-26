# Compliance & Audit (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **सत्याचा स्रोत:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute प्रशासकीय कृती, प्रमाणीकरण इव्हेंट्स, प्रदाता क्रेडेन्शियल लाइफसायकल बदल आणि MCP टूल इनव्होकेशन्स SQLite-बॅक्ड ऑडिट टेबलवर रेकॉर्ड करते. या पृष्ठामध्ये काय लॉग केले जाते, ते कोठे राहते, किती काळ ते राखले जाते, API की निवड कशी रद्द करू शकतात आणि डेटाची क्वेरी कशी करावी हे समाविष्ट करते.

अंमलबजावणी `src/lib/compliance/index.ts` (T-43 — "अनुपालन नियंत्रणे") आणि `src/lib/compliance/providerAudit.ts` मध्ये असते. ऑडिट लिहितो नेव्हर थ्रो: कोणत्याही अपयशावर कॉल शांतपणे गिळला जातो त्यामुळे ऑडिट लॉगिंग मुख्य विनंती प्रवाह खंडित करू शकत नाही.

## काय लॉग केले जाते

### प्रशासकीय लेखापरीक्षण कार्यक्रम (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` ला प्रत्येक कॉल एक पंक्ती तयार करतो. ॲक्शन स्ट्रिंग्स `domain.verb` (किंवा `domain.verb.outcome`) पॅटर्न फॉलो करतात. पुष्टी केलेल्या इन-ट्री कृती प्रकारांमध्ये हे समाविष्ट आहे:

| कृती                                  | स्त्रोत                                                               |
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

प्रत्येक एंट्री `action`, `actor` ( `"system"` वर डीफॉल्ट), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, आणि `timestamp` कॅप्चर करते. पंक्ती लिहिण्यापूर्वी संवेदनशील की (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, इ.शी जुळणारी कोणतीही गोष्ट) `"[redacted]"` वर पुनरावृत्ती केली जाते.

`api_key.auth.touch` पंक्ती यशस्वी API-की मेटाडेटा रेकॉर्ड करतात आणि डिस्कवरी रीड्स (GET/HEAD) जे कधीही विनंती लॉगपर्यंत पोहोचत नाहीत: कोणती की, कधी, आणि सामान्यीकृत मार्ग, 1,000 पंक्तींवर एकत्रित आणि कॅप केलेले. `noLog` आणि पर्यावरण की सह की वगळल्या आहेत. कॉलरचा IP पत्ता आणि वापरकर्ता-एजंट केवळ `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` वैशिष्ट्य ध्वज चालू असताना (डिफॉल्टनुसार बंद) जोडले जातात.

### MCP टूल कॉल्स (`mcp_tool_audit`)

प्रत्येक MCP टूल इनव्होकेशन `open-sse/mcp-server/audit.ts` द्वारे एक पंक्ती लिहितो. स्कीमा ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` कडून):

| स्तंभ              | नोट्स                                    |
| ---------------- | --------------------------------------- |
| `id`             | स्वयंवृद्धी                                 |
| `tool_name`      | MCP टूल आयडेंटिफायर                        |
| `input_hash`     | इनपुटचा sha256 (कोणताही पेलोड संचयित नाही) |
| `output_summary` | लहान, कापलेला सारांश                      |
| `duration_ms`    | भिंत वेळ                                  |
| `api_key_id`     | कॉलर (नकारण्यायोग्य)                      |
| `success`        | `1` / `0`                               |
| `error_code`     | अयशस्वी झाल्यावर टर्मिनल त्रुटी कोड          |
| `created_at`     | ISO टाइमस्टॅम्प                            |

### विनंती / वापर नोंदी

हे ऑपरेशनल टेलिमेट्री आहेत (कठोरपणे प्रशासक ऑडिट नाही) परंतु समान धारणा पाइपलाइन सामायिक करतात:

- `usage_history` — प्रति-विनंती वापर रोल-अप
- `call_logs` — पूर्ण प्रति-विनंती लॉग (रो-कॅपच्या अधीन, खाली पहा)
- `proxy_logs` — प्रॉक्सी रहदारी लॉग (रो-कॅपच्या अधीन)
- `request_detail_logs` — लेगसी तपशीलवार विनंती लॉग (उपस्थित असल्यास अद्याप छाटणी)

## संचयन स्कीमा

पहिल्यांदा वापरल्यावर `ensureAuditLogSchema()` द्वारे `audit_log` आवश्यकतेनुसार तयार केले जाते:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, आणि `request_id` यांवर इंडेक्स तयार केले जातात. जुन्या DBs मध्ये नसलेले स्तंभ आवश्यकतेनुसार `ALTER TABLE` द्वारे जोडले जातात.

## धारणा आणि साफसफाई

दोन स्वतंत्र धारणा खिडक्यांचा सन्मान केला जातो:

| Env var                     | डीफॉल्ट   | ला लागू होते                                                        |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` साठी रो-कॅप ट्रिम                                       |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` साठी रो-कॅप ट्रिम                                      |

`cleanupExpiredLogs()` धारणा पास चालवते. हे प्रतीक्षा न करता `src/instrumentation-node.ts` वरून सर्व्हर स्टार्टअप नंतर शेड्यूल केले आहे, म्हणून स्टार्टअप मोठ्या कालबाह्य `usage_history` बॅकलॉग रोल अप आणि हटवण्याची प्रतीक्षा करत नाही. पास बॅकग्राउंडमध्ये प्रति स्टेटमेंट एक UTC दिवस चालतो आणि दिवसांमध्ये उत्पन्न मिळते (प्रत्येक दिवसाचे रोलअप आणि डिलीट अजूनही SQLite वर सिंक्रोनसपणे कार्यान्वित होते), आणि शेड्यूल केलेला रिटेन्शन पास ओव्हरलॅप करण्याऐवजी त्याच्या मागे अनुक्रमित होतो. प्रत्येक रन प्रति-टेबल डिलीट काउंटसह `compliance.cleanup` ऑडिट इव्हेंट लॉग करते आणि वापर-इतिहास पास प्रत्येक हटविलेल्या दिवसासाठी एक प्रगती ओळ लॉग करते. लांब लेखन लॉक टाळण्यासाठी प्रॉक्सी लॉग ट्रिमिंग बॅच (`BATCH_SIZE = 5000`) केले जाते. कालबाह्य `call_logs` पंक्ती आणि `call_logs` कॅपवरील पंक्ती एका वेळी 500 हटविल्या जातात. पास या प्रत्येक बॅचनंतर इव्हेंट लूपला मिळतो, त्यामुळे विनंत्या त्या दरम्यान दिल्या जातात.

मॅन्युअल विनंती-इतिहास साफ करणे हे धारणापासून वेगळे आहे. विनंती लॉग पृष्ठ `POST /api/settings/purge-request-history` कॉल करते, जे `${DATA_DIR}/call_logs/` अंतर्गत `call_logs`, लेगसी `request_detail_logs` आणि स्थानिक विनंती कलाकृती हटवते.

डीफॉल्ट `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) मध्ये परिभाषित केले आहेत.

## `noLog` निवड रद्द करा (प्रति API की)

API की ध्वजांकित केल्या जाऊ शकतात त्यामुळे त्यांचे डाउनस्ट्रीम कॉल ट्रॅफिक लॉग केलेले नाही. ध्वज `api_keys` टेबलवर (`no_log INTEGER DEFAULT 0`) राहतो आणि हॉट-पाथ लुकअपसाठी इन-मेमरी सेटमध्ये मिरर केला जातो.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

मदतनीस (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — इन-मेमरी एंट्री टॉगल करा
- `isNoLog(apiKeyId)` — विनंती मार्गावर तपासले; `api_keys.no_log` वरून 30 s कॅश्ड रीडवर परत येते
- `NO_LOG_API_KEY_IDS` (env, स्वल्पविरामाने विभक्त केलेले) — बूटवर इन-मेमरी सेटमध्ये प्रीलोड केलेले; जेव्हा तुम्ही स्तंभ थेट टॉगल करू शकत नाही तेव्हा उपयुक्त

प्रशासकीय लेखापरीक्षण कार्यक्रम (लॉगिन, प्रदाता बदल, MCP टूल कॉल इ.) आहेत** नाही** `noLog` — द्वारे प्रभावित फक्त प्रति-विनंती रहदारी लॉगिंगची निवड रद्द केली आहे.

### प्रति-विनंती निवड रद्द करा (`x-omniroute-no-log`)

एक क्लायंट समर्पित की तयार न करता पेलोड सातत्यातून एकल अनुमान विनंती निवडू शकतो. विनंतीवर `x-omniroute-no-log: true` पाठवा (`1` आणि `yes` देखील स्वीकारले जातात, केस-संवेदनशील). हे चॅट हँडलरद्वारे चालणाऱ्या प्रत्येक चॅट-फॅमिली मार्गावर लागू होते: चॅट पूर्णता, प्रतिसाद, संदेश, पूर्णता आणि मिथुन-सुसंगत मार्ग. कॉल-लॉग पंक्ती अद्याप टाइमस्टॅम्प, मॉडेल, प्रदाता, स्थिती, कालावधी आणि टोकन संख्यांसह लिहिलेली आहे, परंतु `request_body`, `response_body`, विनंती सारांश आणि पाइपलाइन कलाकृती वगळल्या आहेत.

हेडर की फ्लॅगसह ORed आहे: हेडरची पर्वा न करता नो-लॉग की नो-लॉग राहते आणि हेडर नो-लॉग कीसाठी लॉगिंग पुन्हा-सक्षम करू शकत नाही. विनंती अपस्ट्रीम फॉरवर्ड करण्यापूर्वी हेडर काढून टाकले जाते.

हे शीर्षलेख करतो** नाही** मेमरी एक्सट्रॅक्शन किंवा सिमेंटिक कॅशे अक्षम करा. जेव्हा विनंती त्या उपप्रणालींमध्ये सामग्री टिकून राहू नये तेव्हा `x-omniroute-no-memory: true` आणि `x-omniroute-no-cache: true` पाठवा.

## REST API

| एंडपॉइंट                      | पद्धत  | वर्णन                                | प्रमाणीकरण  |
| --------------------------- | ----- | ----------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | फिल्टर्ससह पृष्ठांकित प्रशासकीय ऑडिट नोंदी | व्यवस्थापन   |
| `/api/mcp/audit`            | `GET` | पृष्ठांकित MCP साधन ऑडिट नोंदी          | (open-sse) |
| `/api/mcp/audit/stats`      | `GET` | एकत्रित MCP ऑडिट आकडेवारी             | (open-sse) |

सध्या कोणताही CSV निर्यात एंडपॉइंट उपलब्ध नाही — डॅशबोर्डमधून निर्यात करा किंवा
SQLite डेटाबेसवर थेट क्वेरी करा.

### `/api/compliance/audit-log` ची क्वेरी करणे

समर्थित क्वेरी पॅरामीटर्स (सर्व ऐच्छिक, मजकूर फिल्टर्ससाठी सर्व
`LIKE %value%` जुळणी वापरतात):

- `action`, `actor`, `target`, `resourceType` (किंवा `resource_type`),
  `status`, `requestId` (किंवा `request_id`)
- `from` / `since`, `to` / `until` — ISO टाइमस्टॅम्प्स
- `limit` (डीफॉल्ट `50`, किमान `1`, कमाल `500`)
- `offset` (डीफॉल्ट `0`, कमाल `10_000`)

प्रतिसाद हा JSON अॅरे असतो. पृष्ठांकन मेटाडेटा हेडर्समध्ये परत केला जातो:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## डॅशबोर्ड

डॅशबोर्डमध्ये ऑडिट डेटा **`/dashboard/audit`** येथे उपलब्ध आहे
(`src/app/(dashboard)/dashboard/audit/page.tsx`). पृष्ठावर दोन टॅब आहेत:

- **अनुपालन** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` मधील
  प्रशासकीय ऑडिट इव्हेंट्स. इव्हेंट प्रकार, तीव्रता (माहिती / चेतावणी
  / गंभीर, action + status वरून व्युत्पन्न) आणि दिनांक श्रेणीनुसार फिल्टर करते. तीव्रता
  action/status स्ट्रिंग्सवरून क्लायंट-साइडवर मोजली जाते.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` मधील MCP साधन ऑडिट,
  साधनाचे नाव आणि यश/अपयश यानुसार फिल्टर्ससह.

दोन्ही टॅब अनुक्रमे `50` (अनुपालन) आणि `25` (MCP) या पृष्ठ आकारांसह पृष्ठांकन करतात.

## प्रोव्हायडर क्रेडेन्शियल सहाय्यक

`src/lib/compliance/providerAudit.ts` मध्ये प्रोव्हायडर-व्यवस्थापन रूट्सद्वारे
क्रेडेन्शियल इव्हेंट्स उत्सर्जित करताना वापरले जाणारे आकार-निर्धारण सहाय्यक उपलब्ध आहेत:

- `summarizeProviderConnectionForAudit(connection)` — कनेक्शन स्नॅपशॉट
  `details` मध्ये लिहिण्यापूर्वी `apiKey`, `accessToken`, `refreshToken`, `idToken` आणि
  `providerSpecificData.consoleApiKey` काढून टाकते.
- `getProviderAuditTarget(connection)` — `target` फील्डसाठी स्थिर
  `"<provider>:<name|id>"` स्ट्रिंग तयार करते.
- `extractProviderWarnings(...payloads)` — प्रोव्हायडर प्रतिसादांमध्ये
  धोरण/सुरक्षा चेतावण्यांसाठी (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) स्कॅन करते आणि
  जास्तीत जास्त 5 जुळण्या दर्शवते, ज्यांपैकी प्रत्येक 400 वर्णांपर्यंत संक्षिप्त केलेली असते.

## सर्वोत्तम पद्धती

- PII (कायदेशीर, वैद्यकीय इ.) हाताळणाऱ्या API कीजना `noLog: true` ने चिन्हांकित करा.
- आपल्या धारणा धोरणाची पूर्तता करण्यासाठी `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` समायोजित करा. 7 दिवसांची डीफॉल्ट मूल्ये सावधगिरीची आहेत.
- आपल्या अनुपालन कार्यक्रमासाठी आवश्यक असलेल्या वारंवारतेनुसार ऑडिट टेबल
  प्लॅटफॉर्मबाहेर (`sqlite3 dump`) निर्यात करा — कोणतेही अंगभूत संग्रहण उपलब्ध नाही.
- ब्रूट-फोर्स शोधण्यासाठी `auth.login.failed` आणि `auth.login.locked`
  यांच्या संख्येचा मागोवा घ्या.
- नवीन प्रशासकीय एंडपॉइंट्स जोडताना, स्थिर `domain.verb.outcome` action स्ट्रिंगसह
  `logAuditEvent({ ... })` कॉल करा आणि विनंतीचा संदर्भ
  `getAuditRequestContext(request)` द्वारे द्या, जेणेकरून IP आणि `requestId`
  स्वयंचलितपणे कॅप्चर केले जातील.

## हे देखील पहा

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII मास्किंग, प्रॉम्प्ट इंजेक्शन
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP साधन सूची आणि व्याप्ती
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — पर्यावरणीय चलांचा संपूर्ण संदर्भ
- स्रोत: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
