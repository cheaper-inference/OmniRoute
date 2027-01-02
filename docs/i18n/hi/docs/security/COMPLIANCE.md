# Compliance & Audit (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **सत्य का स्रोत:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute प्रशासनिक कार्रवाइयों, प्रमाणीकरण घटनाओं, प्रदाता क्रेडेंशियल जीवनचक्र परिवर्तनों और MCP टूल इनवोकेशन को SQLite-समर्थित ऑडिट तालिकाओं में रिकॉर्ड करता है। यह पृष्ठ कवर करता है कि क्या लॉग किया जाता है, यह कहाँ रहता है, इसे कितने समय तक रखा जाता है, API कुंजियाँ कैसे ऑप्ट आउट कर सकती हैं, और डेटा को कैसे क्वेरी करें।

कार्यान्वयन `src/lib/compliance/index.ts` (T-43 — "अनुपालन नियंत्रण") और `src/lib/compliance/providerAudit.ts` में रहता है। ऑडिट लिखता है कि कभी भी थ्रो न करें: किसी भी विफलता पर कॉल को चुपचाप निगल लिया जाता है ताकि ऑडिट लॉगिंग मुख्य अनुरोध प्रवाह को तोड़ न सके।

## क्या लॉग किया जाता है

### प्रशासनिक लेखापरीक्षा घटनाएँ (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` पर प्रत्येक कॉल एक पंक्ति उत्पन्न करती है। क्रिया स्ट्रिंग्स `domain.verb` (या `domain.verb.outcome`) पैटर्न का अनुसरण करती हैं। पुष्टि किए गए इन-ट्री कार्रवाई प्रकारों में शामिल हैं:

| कार्रवाई                              | स्रोत                                                                |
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

प्रत्येक प्रविष्टि `action`, `actor` (डिफ़ॉल्ट रूप से `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, और `timestamp` को कैप्चर करती है। संवेदनशील कुंजियाँ (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, आदि से मेल खाने वाली कोई भी चीज़) को पंक्ति लिखने से पहले `"[redacted]"` में पुनरावर्ती रूप से संपादित किया जाता है।

`api_key.auth.touch` पंक्तियाँ सफल एपीआई-कुंजी मेटाडेटा और डिस्कवरी रीड्स (GET/HEAD) को रिकॉर्ड करती हैं जो कभी भी अनुरोध लॉग तक नहीं पहुंचती हैं: कौन सी कुंजी, कब, और सामान्यीकृत पथ, 1,000 पंक्तियों में एकत्रित और छाया हुआ है। `noLog` वाली कुंजियाँ और पर्यावरण कुंजी छोड़ दी गई हैं। कॉलर का IP पता और उपयोगकर्ता-एजेंट केवल तभी जोड़ा जाता है जब `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` सुविधा ध्वज चालू (डिफ़ॉल्ट रूप से बंद) होता है।

### MCP टूल कॉल (`mcp_tool_audit`)

प्रत्येक MCP टूल इनवोकेशन `open-sse/mcp-server/audit.ts` के माध्यम से एक पंक्ति लिखता है। स्कीमा ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` से):

| स्तंभ              | टिप्पणियाँ                             |
| ---------------- | ------------------------------------ |
| `id`             | स्वत: वेतनवृद्धि                         |
| `tool_name`      | MCP उपकरण पहचानकर्ता                  |
| `input_hash`     | इनपुट का sha256 (कोई पेलोड संग्रहीत नहीं) |
| `output_summary` | संक्षिप्त, संक्षिप्त सारांश                 |
| `duration_ms`    | दीवार का समय                         |
| `api_key_id`     | कॉल करने वाला (शून्य)                   |
| `success`        | `1` / `0`                            |
| `error_code`     | विफलता पर टर्मिनल त्रुटि कोड            |
| `created_at`     | ISO टाइमस्टैम्प                         |

### अनुरोध/उपयोग लॉग

ये ऑपरेशनल टेलीमेट्री हैं (सख्ती से एडमिन ऑडिट नहीं) लेकिन समान रिटेंशन पाइपलाइन साझा करते हैं:

- `usage_history` — प्रति-अनुरोध उपयोग रोल-अप
- `call_logs` — पूर्ण प्रति-अनुरोध लॉग (पंक्ति-कैप के अधीन, नीचे देखें)
- `proxy_logs` — प्रॉक्सी ट्रैफ़िक लॉग (पंक्ति-कैप के अधीन)
- `request_detail_logs` — विरासत विस्तृत अनुरोध लॉग (यदि मौजूद है तो अभी भी काट दिया गया है)

## स्टोरेज स्कीमा

पहली बार उपयोग किए जाने पर `audit_log` को `ensureAuditLogSchema()` द्वारा विलंबित रूप से बनाया जाता है:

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

इंडेक्स `timestamp`, `action`, `actor`, `resource_type`,
`status`, और `request_id` पर बनाए जाते हैं। लेगेसी DBs में अनुपलब्ध कॉलम
आवश्यकतानुसार `ALTER TABLE` के माध्यम से जोड़े जाते हैं।

## प्रतिधारण एवं सफ़ाई

लॉग अवधारण और पंक्ति सीमा के लिए पर्यावरण नियंत्रण हैं:

| पर्यावरण संस्करण               | गलती करना | पर लागू होता है                                    |
| --------------------------- | --------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`       | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`       | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`  | `call_logs` के लिए रो-कैप ट्रिम                     |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`  | `proxy_logs` के लिए रो-कैप ट्रिम                    |

स्टार्टअप और शेड्यूल्ड उपयोग-इतिहास क्लीनअप दोनों `retention.usageHistory` का उपयोग करते हैं, जिसे सक्रिय उपयोग-सीमा विंडो को कवर करने के लिए आवश्यकतानुसार बढ़ाया जाता है। यदि स्टार्टअप पास उस नीति को नहीं पढ़ सकता है, तो यह उपयोग-इतिहास विलोपन को छोड़ देता है।

`cleanupExpiredLogs()` रिटेंशन पास चलाता है। इसे बिना प्रतीक्षा किए `src/instrumentation-node.ts` से सर्वर स्टार्टअप के बाद शेड्यूल किया जाता है, इसलिए स्टार्टअप एक बड़े समय सीमा समाप्त `usage_history` बैकलॉग को रोल अप करने और हटाए जाने की प्रतीक्षा नहीं करता है। पास पृष्ठभूमि में प्रति कथन एक UTC दिन चलता है और दिनों के बीच उत्पन्न होता है (प्रत्येक दिन का रोलअप और डिलीट अभी भी SQLite पर समकालिक रूप से निष्पादित होता है), और निर्धारित प्रतिधारण पास ओवरलैपिंग के बजाय इसके पीछे क्रमबद्ध होता है। प्रत्येक रन प्रति-टेबल डिलीट काउंट के साथ एक `compliance.cleanup` ऑडिट इवेंट लॉग करता है, और उपयोग-इतिहास पास प्रति हटाए गए दिन एक प्रगति लाइन लॉग करता है। लंबे राइट लॉक से बचने के लिए प्रॉक्सी लॉग ट्रिमिंग को बैच (`BATCH_SIZE = 5000`) किया जाता है। समाप्त हो चुकी `call_logs` पंक्तियाँ और `call_logs` कैप के ऊपर की पंक्तियाँ एक बार में 500 हटा दी जाती हैं। इनमें से प्रत्येक बैच के बाद पास इवेंट लूप को प्राप्त होता है, इसलिए अनुरोधों को बीच में परोसा जाता है।

मैन्युअल अनुरोध-इतिहास सफ़ाई अवधारण से अलग है। अनुरोध लॉग पृष्ठ `POST /api/settings/purge-request-history` कॉल करता है, जो `${DATA_DIR}/call_logs/` के अंतर्गत `call_logs`, लीगेसी `request_detail_logs` और स्थानीय अनुरोध कलाकृतियों को हटा देता है।

डिफ़ॉल्ट को `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) में परिभाषित किया गया है।

## `noLog` ऑप्ट-आउट (प्रति API कुंजी)

API कुंजियों को फ़्लैग किया जा सकता है ताकि उनका डाउनस्ट्रीम कॉल ट्रैफ़िक लॉग न हो। ध्वज `api_keys` तालिका (`no_log INTEGER DEFAULT 0`) पर रहता है और हॉट-पाथ लुकअप के लिए इन-मेमोरी सेट में प्रतिबिंबित होता है।

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

सहायक (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — इन-मेमोरी प्रविष्टि को टॉगल करें
- अनुरोध पथ पर `isNoLog(apiKeyId)` — की जाँच की गई; `api_keys.no_log` से 30 s कैश्ड रीड पर वापस आ जाता है
- `NO_LOG_API_KEY_IDS` (env, अल्पविराम से अलग) — बूट पर इन-मेमोरी सेट में पहले से लोड किया गया है; तब उपयोगी जब आप कॉलम को सीधे टॉगल नहीं कर सकते

प्रशासनिक ऑडिट इवेंट (लॉगिन, प्रदाता परिवर्तन, MCP टूल कॉल, आदि) हैं** नहीं** `noLog` — से प्रभावित केवल प्रति-अनुरोध ट्रैफ़िक लॉगिंग को ऑप्ट आउट किया गया है।

### प्रति-अनुरोध ऑप्ट-आउट (`x-omniroute-no-log`)

एक ग्राहक एक समर्पित कुंजी बनाए बिना पेलोड दृढ़ता से एकल अनुमान अनुरोध का विकल्प चुन सकता है। अनुरोध पर `x-omniroute-no-log: true` भेजें (`1` और `yes` भी स्वीकार किए जाते हैं, केस-असंवेदनशील)। यह चैट हैंडलर के माध्यम से चलने वाले प्रत्येक चैट-फ़ैमिली रूट पर लागू होता है: चैट पूर्णताएं, प्रतिक्रियाएं, संदेश, पूर्णताएं और मिथुन-संगत पथ। कॉल-लॉग पंक्ति अभी भी इसके टाइमस्टैम्प, मॉडल, प्रदाता, स्थिति, अवधि और टोकन गणना के साथ लिखी गई है, लेकिन `request_body`, `response_body`, अनुरोध सारांश और पाइपलाइन कलाकृतियों को छोड़ दिया गया है।

हेडर कुंजी ध्वज के साथ ORed है: हेडर की परवाह किए बिना नो-लॉग कुंजी नो-लॉग रहती है, और हेडर नो-लॉग कुंजी के लिए लॉगिंग को फिर से सक्षम नहीं कर सकता है। अनुरोध को अपस्ट्रीम में अग्रेषित करने से पहले हेडर हटा दिया जाता है।

यह हेडर करता है** नहीं** मेमोरी एक्सट्रैक्शन या सिमेंटिक कैश को अक्षम करें। जब अनुरोध उन सबसिस्टमों में सामग्री को जारी नहीं रखना चाहिए तो इसके साथ `x-omniroute-no-memory: true` और `x-omniroute-no-cache: true` भेजें।

## REST API

| endpoint                    | तरीका | विवरण                                       | प्रमाणीकरण   |
| --------------------------- | ----- | ------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | फ़िल्टर के साथ पृष्ठांकित व्यवस्थापक ऑडिट प्रविष्टियाँ | प्रबंध        |
| `/api/mcp/audit`            | `GET` | पृष्ठांकित MCP टूल ऑडिट प्रविष्टियाँ               | (ओपन-एसएसई) |
| `/api/mcp/audit/stats`      | `GET` | एकत्रित MCP ऑडिट आँकड़े                         | (ओपन-एसएसई) |

आज कोई CSV निर्यात समापन बिंदु नहीं भेजा गया है, डैशबोर्ड से — निर्यात करें या सीधे SQLite डेटाबेस को क्वेरी करें।

### `/api/compliance/audit-log` पूछताछ

समर्थित क्वेरी पैरामीटर (सभी वैकल्पिक, सभी टेक्स्ट फ़िल्टर के लिए `LIKE %value%` मिलान का उपयोग करते हैं):

- `action`, `actor`, `target`, `resourceType` (या `resource_type`), `status`, `requestId` (या `request_id`)
- `from` / `since`, `to` / `until` — ISO टाइमस्टैम्प, या केवल एक तारीख (`YYYY-MM-DD`)। केवल एक तारीख `from` / `since` में आधी रात UTC शुरू होती है और इसमें UTC में, `to` / `until` में पूरा दिन शामिल होता है।
- `limit` (डिफ़ॉल्ट `50`, न्यूनतम `1`, अधिकतम `500`)
- `offset` (डिफ़ॉल्ट `0`, अधिकतम `10_000`)

प्रतिक्रिया एक JSON सरणी है। पेजिनेशन मेटाडेटा हेडर में लौटाया जाता है: `x-total-count`, `x-page-limit`, `x-page-offset`।

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## डैशबोर्ड

डैशबोर्ड पर ऑडिट डेटा **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) पर उपलब्ध है। पेज में दो टैब हैं:

- **अनुपालन** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` से एडमिन
  ऑडिट इवेंट। इवेंट प्रकार, गंभीरता (जानकारी / चेतावनी / गंभीर, जो action +
  status से प्राप्त होती है) और तारीख़ की सीमा के आधार पर फ़िल्टर करता है। गंभीरता की गणना
  action/status स्ट्रिंग से क्लाइंट-साइड पर की जाती है।
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` से MCP टूल ऑडिट, जिसमें
  टूल नाम और सफलता/विफलता के आधार पर फ़िल्टर उपलब्ध हैं।

दोनों टैब क्रमशः `50` (अनुपालन) और `25` (MCP) के पेज आकार के साथ पृष्ठांकन करते हैं।

## प्रोवाइडर क्रेडेंशियल हेल्पर

`src/lib/compliance/providerAudit.ts` ऐसे संरचना-निर्माण हेल्पर प्रदान करता है जिनका उपयोग
प्रोवाइडर-प्रबंधन रूट द्वारा क्रेडेंशियल इवेंट उत्सर्जित करते समय किया जाता है:

- `summarizeProviderConnectionForAudit(connection)` — कनेक्शन स्नैपशॉट को
  `details` में लिखे जाने से पहले `apiKey`, `accessToken`, `refreshToken`,
  `idToken` और `providerSpecificData.consoleApiKey` को हटा देता है।
- `getProviderAuditTarget(connection)` — `target` फ़ील्ड के लिए एक स्थिर
  `"<provider>:<name|id>"` स्ट्रिंग बनाता है।
- `extractProviderWarnings(...payloads)` — नीति/सुरक्षा चेतावनियों
  (`[sanitizer]`, `prompt injection detected`, `content has been filtered`,
  `safety filter`, `policy violation`) के लिए प्रोवाइडर प्रतिक्रियाओं को स्कैन करता है और
  अधिकतम 5 मिलान सामने लाता है, जिनमें से प्रत्येक को 400 वर्णों तक सीमित किया जाता है।

## सर्वोत्तम अभ्यास

- PII (कानूनी, चिकित्सा आदि) संभालने वाली API कुंजियों को `noLog: true` से चिह्नित करें।
- अपनी अवधारण नीति पूरी करने के लिए `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` को समायोजित करें। 7-दिन के डिफ़ॉल्ट रूढ़िवादी हैं।
- अपने अनुपालन कार्यक्रम द्वारा आवश्यक आवृत्ति पर ऑडिट तालिका को प्लेटफ़ॉर्म से बाहर
  (`sqlite3 dump`) एक्सपोर्ट करें — कोई अंतर्निहित संग्रहण सुविधा मौजूद नहीं है।
- ब्रूट-फ़ोर्स पहचान के लिए `auth.login.failed` और `auth.login.locked` की
  संख्याओं को ट्रैक करें।
- नए एडमिन एंडपॉइंट जोड़ते समय, एक स्थिर `domain.verb.outcome` action स्ट्रिंग के साथ
  `logAuditEvent({ ... })` को कॉल करें और अनुरोध संदर्भ को
  `getAuditRequestContext(request)` के माध्यम से पास करें, ताकि IP और
  `requestId` स्वतः कैप्चर हो जाएँ।

## यह भी देखें

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII मास्किंग, प्रॉम्प्ट इंजेक्शन
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP टूल कैटलॉग और स्कोप
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — पर्यावरण वेरिएबल का संपूर्ण संदर्भ
- स्रोत: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
