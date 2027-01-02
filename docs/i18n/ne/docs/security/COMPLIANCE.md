# Compliance & Audit (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **सत्यको स्रोत:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute प्रशासनिक कार्यहरू, प्रमाणीकरण घटनाहरू, प्रदायक प्रमाणिक जीवनचक्र परिवर्तनहरू, र SQLite-समर्थित अडिट तालिकाहरूमा MCP उपकरण आह्वानहरू रेकर्ड गर्दछ। यो पृष्ठले के लग इन हुन्छ, यो कहाँ बस्छ, कति समयसम्म राखिन्छ, API कुञ्जीहरूले कसरी अप्ट आउट गर्न सक्छन्, र डाटा कसरी सोध्ने भन्ने कुराहरू समावेश गर्दछ।

कार्यान्वयन `src/lib/compliance/index.ts` (T-43 — "अनुपालन नियन्त्रण") र `src/lib/compliance/providerAudit.ts` मा रहन्छ। लेखापरीक्षणले कहिल्यै थ्रो नगर्ने लेख्छ: कुनै पनि असफलतामा कल चुपचाप निलिएको छ त्यसैले अडिट लगिङले मुख्य अनुरोध प्रवाहलाई तोड्न सक्दैन।

## के लग इन हुन्छ

### प्रशासनिक लेखापरीक्षण घटनाक्रम (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` लाई प्रत्येक कलले एउटा पङ्क्ति उत्पादन गर्छ। एक्शन स्ट्रिङहरूले `domain.verb` (वा `domain.verb.outcome`) ढाँचा पछ्याउँछन्। इन-ट्री कार्यका प्रकारहरू पुष्टि गरिएका छन्:

| कार्य                                 | स्रोत                                                                |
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

प्रत्येक प्रविष्टिले `action`, `actor` ( `"system"` मा पूर्वनिर्धारित), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, र `timestamp` क्याप्चर गर्दछ। संवेदनशील कुञ्जीहरू (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, आदि) लाई पङ्क्ति लेख्नु अघि पुनरावर्ती रूपमा `"[redacted]"` मा रिडेक्ट गरिन्छ।

`api_key.auth.touch` पङ्क्तिहरूले सफल एपीआई-कुञ्जी मेटाडेटा र खोज पढ्ने (GET/HEAD) रेकर्ड गर्दछ जुन कहिले पनि अनुरोध लगमा पुग्दैन: कुन कुञ्जी, कहिले, र सामान्यीकृत मार्ग, 1,000 पङ्क्तिहरूमा एकसाथ र क्याप गरियो। `noLog` र वातावरण कुञ्जीको साथ कुञ्जीहरू छोडिएका छन्। कलरको IP ठेगाना र प्रयोगकर्ता-एजेन्ट `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` सुविधा झण्डा सक्रिय हुँदा मात्र थपिन्छन् (पूर्वनिर्धारित रूपमा बन्द)।

### MCP उपकरण कल (`mcp_tool_audit`)

प्रत्येक MCP उपकरण आह्वानले `open-sse/mcp-server/audit.ts` मार्फत पङ्क्ति लेख्छ। योजना ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` बाट):

| स्तम्भ             | नोटहरू                                    |
| ---------------- | ---------------------------------------- |
| `id`             | स्वत: वृद्धि                                |
| `tool_name`      | MCP उपकरण पहिचानकर्ता                     |
| `input_hash`     | इनपुटको sha256 (कुनै पेलोड भण्डारण गरिएको छैन) |
| `output_summary` | छोटो, काटिएको सारांश                      |
| `duration_ms`    | पर्खाल समय                                |
| `api_key_id`     | कलर (अशक्त)                               |
| `success`        | `1` / `0`                                |
| `error_code`     | असफलतामा टर्मिनल त्रुटि कोड                 |
| `created_at`     | ISO टाइमस्ट्याम्प                           |

### अनुरोध / प्रयोग लगहरू

यी परिचालन टेलिमेट्री हुन् (कडा रूपमा व्यवस्थापक लेखा परीक्षण होइन) तर समान रिटेन्सन पाइपलाइन साझेदारी गर्नुहोस्:

- `usage_history` — प्रति-अनुरोध उपयोग रोल-अप
- `call_logs` — पूर्ण प्रति-अनुरोध लग (पङ्क्ति-क्यापको अधीनमा, तल हेर्नुहोस्)
- `proxy_logs` — प्रोक्सी ट्राफिक लग (पङ्क्ति-क्यापको अधीनमा)
- `request_detail_logs` — लिगेसी विस्तृत अनुरोध लग (अझै पनि छिटै यदि उपस्थित छ)

## भण्डारण स्किमा

`audit_log` पहिलो पटक प्रयोग गर्दा `ensureAuditLogSchema()` द्वारा आवश्यकताअनुसार सिर्जना गरिन्छ:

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

`timestamp`, `action`, `actor`, `resource_type`, `status`, र `request_id` मा अनुक्रमणिकाहरू सिर्जना गरिन्छ। पुराना DB हरूमा छुटेका स्तम्भहरू आवश्यकताअनुसार `ALTER TABLE` मार्फत थपिन्छन्।

## अवधारण र सफाई

लग रिटेन्सन र पङ्क्ति सीमाहरूको लागि वातावरण नियन्त्रणहरू निम्न हुन्:

| Env var                     | पूर्वनिर्धारित | मा लागू हुन्छ                                       |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | `call_logs` को लागि रो-क्याप ट्रिम                 |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | `proxy_logs` को लागि रो-क्याप ट्रिम                |

स्टार्टअप र अनुसूचित उपयोग-इतिहास सफाई दुवैले `retention.usageHistory` प्रयोग गर्दछ, सक्रिय उपयोग-सीमा विन्डोहरू कभर गर्नको लागि विस्तारित। यदि स्टार्टअप पासले त्यो नीति पढ्न सक्दैन भने, यसले उपयोग-इतिहास मेटाउने कार्य छोड्छ।

`cleanupExpiredLogs()` रिटेन्सन पास चलाउँछ। यो `src/instrumentation-node.ts` बाट सर्भर स्टार्टअप पछि प्रतिक्षा नगरी निर्धारित गरिएको छ, त्यसैले स्टार्टअपले ठूलो म्याद सकिएको `usage_history` ब्याकलग रोल अप र मेटाउनको लागि पर्खदैन। पास पृष्ठभूमिमा प्रति कथन एक UTC दिन चल्छ र दिनहरू बीचको उत्पादन हुन्छ (प्रत्येक दिनको रोलअप र मेटाउने अझै पनि SQLite मा सिंक्रोनस रूपमा कार्यान्वयन हुन्छ), र निर्धारित रिटेन्सन पास ओभरल्यापिंगको सट्टा पछाडि क्रमबद्ध हुन्छ। प्रत्येक रनले प्रति-तालिका मेटाउने गणनाहरूको साथ `compliance.cleanup` अडिट घटना लग गर्दछ, र उपयोग-इतिहास पासले मेटाइएको दिन प्रति एक प्रगति रेखा लग गर्दछ। प्रोक्सी लग ट्रिमिङ ब्याच गरिएको छ (`BATCH_SIZE = 5000`) लामो लेखन लकहरूबाट बच्न। म्याद सकिएको `call_logs` पङ्क्तिहरू र `call_logs` क्यापमा पङ्क्तिहरू एक पटकमा 500 मेटाइन्छ। पास यी प्रत्येक ब्याचहरू पछि घटना लुपमा उत्पन्न हुन्छ, त्यसैले अनुरोधहरू बीचमा सेवा गरिन्छ।

म्यानुअल अनुरोध-इतिहास सफाई अवधारणबाट अलग छ। अनुरोध लग पृष्ठले `POST /api/settings/purge-request-history` कल गर्दछ, जसले `${DATA_DIR}/call_logs/` अन्तर्गत `call_logs`, लिगेसी `request_detail_logs`, र स्थानीय अनुरोध कलाकृतिहरू मेटाउँछ।

पूर्वनिर्धारितहरू `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) मा परिभाषित छन्।

## `noLog` अप्ट-आउट (प्रति API कुञ्जी)

API कुञ्जीहरू फ्ल्याग गर्न सकिन्छ त्यसैले तिनीहरूको डाउनस्ट्रीम कल ट्राफिक लग इन गरिएको छैन। झण्डा `api_keys` टेबल (`no_log INTEGER DEFAULT 0`) मा रहन्छ र हट-पाथ लुकअपहरूको लागि इन-मेमोरी सेटमा मिरर गरिएको छ।

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

सहयोगीहरू (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — इन-मेमोरी प्रविष्टि टगल गर्नुहोस्
- `isNoLog(apiKeyId)` — अनुरोध मार्गमा जाँच गरियो; `api_keys.no_log` बाट पढिएको 30 s क्यासमा फर्किन्छ
- `NO_LOG_API_KEY_IDS` (env, अल्पविराम-विभाजित) — बुटमा इन-मेमोरी सेटमा प्रिलोड गरियो; उपयोगी छ जब तपाईं स्तम्भ सीधा टगल गर्न सक्नुहुन्न

प्रशासनिक अडिट घटनाहरू (लगइन, प्रदायक परिवर्तनहरू, MCP उपकरण कलहरू, आदि) हुन्।** होइन** `noLog` — द्वारा प्रभावित प्रति-अनुरोध ट्राफिक लगिङ अप्ट आउट गरिएको छ।

### प्रति-अनुरोध अप्ट-आउट (`x-omniroute-no-log`)

एक ग्राहकले समर्पित कुञ्जी सिर्जना नगरी पेलोड दृढताबाट एकल अनुमान अनुरोध रोज्न सक्छ। अनुरोधमा `x-omniroute-no-log: true` पठाउनुहोस् (`1` र `yes` पनि स्वीकार गरिन्छ, केस-संवेदनशील)। यो च्याट ह्यान्डलर मार्फत चल्ने हरेक च्याट-पारिवारिक मार्गमा लागू हुन्छ: च्याट पूरा, प्रतिक्रियाहरू, सन्देशहरू, पूराहरू र मिथुन-संगत मार्ग। कल-लग पङ्क्ति अझै पनि यसको टाइमस्ट्याम्प, मोडेल, प्रदायक, स्थिति, अवधि र टोकन गणनाहरू लेखिएको छ, तर `request_body`, `response_body`, अनुरोध सारांशहरू र पाइपलाइन कलाकृतिहरू हटाइएका छन्।

हेडर कुञ्जी झण्डाको साथ ORed हो: कुनै-लग कुञ्जी हेडरको ख्याल नगरी नो-लग रहन्छ, र हेडरले नो-लग कुञ्जीको लागि लगिङ पुन: सक्षम गर्न सक्दैन। अनुरोध अपस्ट्रीम फर्वार्ड गर्नु अघि हेडर हटाइयो।

यो हेडर गर्छ** होइन** मेमोरी निकासी वा सिमेन्टिक क्यास असक्षम गर्नुहोस्। `x-omniroute-no-memory: true` र `x-omniroute-no-cache: true` सँगसँगै पठाउनुहोस् जब अनुरोधले ती उपप्रणालीहरूमा पनि सामग्री रहनु हुँदैन।

## REST API

| अन्तिम बिन्दु                  | विधि  | विवरण                                                     | प्रमाण     |
| --------------------------- | ----- | --------------------------------------------------------- | --------- |
| `/api/compliance/audit-log` | `GET` | फिल्टरहरूको साथ पृष्ठांकन गरिएको व्यवस्थापक लेखा परीक्षा प्रविष्टिहरू | व्यवस्थापन  |
| `/api/mcp/audit`            | `GET` | पृष्ठांकन गरिएको MCP उपकरण अडिट प्रविष्टिहरू                    | (खुला-sse) |
| `/api/mcp/audit/stats`      | `GET` | समग्र MCP लेखा परीक्षा तथ्याङ्कहरू                              | (खुला-sse) |

आज कुनै CSV निर्यात अन्त्य बिन्दु ड्यासबोर्डबाट — निर्यात वा सीधा SQLite डाटाबेस क्वेरी पठाइएको छैन।

### `/api/compliance/audit-log` सोध्दै

समर्थित क्वेरी प्यारामहरू (सबै वैकल्पिक, सबै पाठ फिल्टरहरूको लागि `LIKE %value%` मिल्दो प्रयोग गर्नुहोस्):

- `action`, `actor`, `target`, `resourceType` (वा `resource_type`), `status`, `requestId` (वा `request_id`)
- `from` / `since`, `to` / `until` — ISO टाइमस्ट्याम्पहरू, वा एक्लै मिति (`YYYY-MM-DD`)। एक मिति एक्लै `from` / `since` मा UTC मा मध्यरातमा सुरु हुन्छ र त्यो पूरै दिन, UTC मा, `to` / `until` मा समावेश हुन्छ।
- `limit` (पूर्वनिर्धारित `50`, न्यूनतम `1`, अधिकतम `500`)
- `offset` (पूर्वनिर्धारित `0`, अधिकतम `10_000`)

प्रतिक्रिया एक JSON एरे हो। पृष्ठांकन मेटाडेटा हेडरहरूमा फर्काइन्छ: `x-total-count`, `x-page-limit`, `x-page-offset`।

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ड्यासबोर्ड

ड्यासबोर्डले **`/dashboard/audit`** मा अडिट डेटा उपलब्ध गराउँछ
(`src/app/(dashboard)/dashboard/audit/page.tsx`)। यस पृष्ठमा दुईवटा ट्याब छन्:

- **अनुपालन** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` बाट प्रशासकीय अडिट घटनाहरू।
  घटना प्रकार, गम्भीरता (जानकारी / चेतावनी / गम्भीर, action + status बाट
  व्युत्पन्न), र मिति दायराअनुसार फिल्टर गर्छ। गम्भीरता action/status स्ट्रिङहरूबाट
  क्लाइन्ट-साइडमा गणना गरिन्छ।
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` बाट MCP उपकरण अडिट,
  उपकरणको नाम र सफलता/असफलताअनुसार फिल्टरहरूसहित।

दुवै ट्याबले क्रमशः `50` (अनुपालन) र `25` (MCP) का पृष्ठ आकारहरू प्रयोग गरेर पृष्ठाङ्कन गर्छन्।

## प्रदायक क्रेडेन्सियल सहायकहरू

`src/lib/compliance/providerAudit.ts` ले प्रदायक-व्यवस्थापन रुटहरूले
क्रेडेन्सियल घटनाहरू उत्सर्जन गर्दा प्रयोग गर्ने आकार निर्धारण सहायकहरू प्रदान गर्छ:

- `summarizeProviderConnectionForAudit(connection)` — जडान स्न्यापसट
  `details` मा लेखिनुअघि `apiKey`, `accessToken`, `refreshToken`, `idToken`, र
  `providerSpecificData.consoleApiKey` हटाउँछ।
- `getProviderAuditTarget(connection)` — `target` फिल्डका लागि स्थिर
  `"<provider>:<name|id>"` स्ट्रिङ बनाउँछ।
- `extractProviderWarnings(...payloads)` — प्रदायकका प्रतिक्रियाहरूमा
  नीति/सुरक्षा चेतावनीहरू (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) खोज्छ र
  बढीमा 5 वटा मिलान देखाउँछ, प्रत्येकलाई 400 अक्षरमा छोट्याइएको हुन्छ।

## उत्कृष्ट अभ्यासहरू

- PII (कानुनी, चिकित्सा आदि) सम्हाल्ने API कुञ्जीहरूलाई `noLog: true` द्वारा चिन्ह लगाउनुहोस्।
- आफ्नो अवधारण नीतिअनुसार `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`
  समायोजन गर्नुहोस्। पूर्वनिर्धारित 7-दिने अवधि सतर्कतापूर्वक राखिएको हो।
- तपाईंको अनुपालन कार्यक्रमले मागेको अन्तरालमा अडिट तालिकालाई प्लेटफर्मबाहिर
  (`sqlite3 dump`) निर्यात गर्नुहोस् — कुनै अन्तर्निर्मित अभिलेखीकरण उपलब्ध छैन।
- ब्रुट-फोर्स पत्ता लगाउन `auth.login.failed` र `auth.login.locked` का सङ्ख्याहरू
  ट्र्याक गर्नुहोस्।
- नयाँ प्रशासकीय अन्त्यबिन्दुहरू थप्दा, स्थिर `domain.verb.outcome` action स्ट्रिङसहित
  `logAuditEvent({ ... })` कल गर्नुहोस् र `getAuditRequestContext(request)` मार्फत
  अनुरोध सन्दर्भ पठाउनुहोस्, ताकि IP र `requestId` स्वचालित रूपमा सङ्कलन होऊन्।

## यो पनि हेर्नुहोस्

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII मास्किङ, प्रम्प्ट इन्जेक्सन
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP उपकरण सूची र स्कोपहरू
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — वातावरण चलसम्बन्धी पूर्ण सन्दर्भ
- स्रोत: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
