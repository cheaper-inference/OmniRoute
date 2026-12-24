# Webhooks (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **सत्यको स्रोत:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute प्लेटफर्म घटनाहरूमा HTTP वेबहुकहरू फायर गर्न सक्छ। तिनीहरूलाई Slack, PagerDuty, Datadog, आन्तरिक चेतावनी सेवाहरू, वा कुनै पनि HTTP रिसीभरसँग एकीकृत गर्न प्रयोग गर्नुहोस्।

डिस्प्याचरले प्रत्येक डेलिभरीलाई HMAC-SHA256 मार्फत हस्ताक्षर गर्दछ, क्षणिक विफलताहरूमा पुन: प्रयास गर्दछ, प्रति वेबहुक डेलिभरी स्वास्थ्य ट्र्याक गर्दछ, र असफल भइरहने अन्तबिन्दुहरूलाई स्वत: असक्षम पार्छ।

## समर्थित घटनाहरू

`WebhookEvent` प्रकार (`src/lib/webhooks/eventDescriptions.ts`) ले समर्थित घटनाहरू परिभाषित गर्दछ:

| घटना                      | जब आगो लाग्छ                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `request.completed`       | प्रोक्सी अनुरोध सफलतापूर्वक पूरा भयो                                                     |
| `request.failed`          | एक प्रोक्सी अनुरोध सबै retries/fallback पछि असफल हुन्छ                                   |
| `quota.exceeded`          | एक API कुञ्जीले budget/quota थ्रेसहोल्ड पार गर्दछ                                        |
| `proxy.set_aside`         | एक प्रोक्सी पूल सदस्य बारम्बार अस्वीकार पछि अलग गरिएको छ (संक्रमण मात्र)                 |
| `proxy.pool.exhausted`    | प्रोक्सी पूल स्कोपको प्रत्येक सदस्यलाई अलग गरिएको छ                                      |
| `provider.reset_redeemed` | स्वत: लागू बैंक रिसेट रिसेट क्रेडिट वा Claude साप्ताहिक सत्र रिसेट रिडिम गरियो           |
| `provider.exhausted`      | प्रदायकको प्रत्येक खाता चिसो हुँदैछ (अधिकतम एक पटक प्रत्येक प्रदायक प्रत्येक १० मिनेटमा) |
| `connection.auth_failed`  | एउटा खाता प्रमाणीकरण असफल भयो वा पुन: प्रमाणीकरण आवश्यक छ (स्पष्ट सदस्यता आवश्यक)        |
| `token.refresh_failed`    | एक OAuth टोकन रिफ्रेस प्रदायक जडानको लागि असफल हुन्छ (स्पष्ट सदस्यता आवश्यक)             |
| `test.ping`               | परीक्षण अन्तिम बिन्दु द्वारा प्रयोग गरिएको सिंथेटिक घटना                                 |

सदस्यताहरूले मानक घटनाहरूको लागि `"*"` स्वीकार गर्दछ। `"*"` को साथ सदस्यता लिँदा सहित, OAuth रिफ्रेस अलर्टहरू प्राप्त गर्न स्पष्ट रूपमा `"token.refresh_failed"` थप्नुहोस्। रिफ्रेस अलर्टहरूले प्रदायक, जडान ID र निश्चित `refresh_failed` वर्गीकरण बोक्छ। प्रमाणहरू र अपस्ट्रीम त्रुटि विवरणहरू बहिष्कृत छन्।

> नोट: डिस्प्याचर API तार गरिएको छ, तर केही गैर-`test.ping` घटनाहरूको लागि उत्पादन कल साइटहरू अझै अवतरण भइरहेका छन्। `grep dispatchEvent` जाँच गर्नुहोस् कि कुन पथहरूले हाल तपाईंको रिलीजमा प्रेषकलाई आह्वान गर्दछ।

### `connection.auth_failed`

प्रमाणीकरण असफल भएको प्रदायक पूलको एउटा खाता (जडान) लाई नाम दिन्छ, त्यसैले राउटरले अन्य खाताहरूबाट ग्राहकहरूलाई सेवा दिंदा अपरेटरले रद्द गरिएको लगइनको बारेमा जान्दछ। दुई स्रोतहरू पठाउँछन्:

- `stage: "request"`: लाइभ अनुरोधले यस खाताको लागि 401/403 प्रमाणीकरणको निर्णय पायो र राउटर अघि बढ्यो। प्रत्येक 10 मिनेटमा एक पटक प्रति खाता। एउटा अनुरोध जसको टोकन समयमै रिफ्रेस गरिएको थियो र जसको पुन: प्रयास सफल भयो केही पनि पठाउँदैन।
- `needsReauth: true`: खाताको स्थिति `expired` मा सारियो (एक अस्वीकृत रिफ्रेस टोकन, हराएको रिफ्रेस टोकन, एक खारेज लगइन)। प्रति एपिसोड एक पटक पठाइयो, कहिल्यै घटाइएको छैन; `stage` लाई `"request"` भनिन्छ जब लाइभ अनुरोधले खाता पार्क गर्यो र पृष्ठभूमि रिफ्रेस र स्वास्थ्य जाँचको लागि `"refresh"` । सेवानिवृत्त प्रदायक रिपोर्ट गरिएको छैन।

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` जडानको प्रदर्शन नाम, वा यसको मास्क गरिएको इमेल हो। `code` छोटो मेसिन कोड हो (अपस्ट्रीम त्रुटि कोड वा OmniRoute को त्रुटि वर्ग); नि: शुल्क पाठ छोडियो। पेलोडले टोकन, रिफ्रेस टोकन वा अपस्ट्रीम प्रतिक्रिया निकायहरू कहिल्यै बोक्दैन।

`token.refresh_failed` जस्तै, यो घटना `*` सदस्यता द्वारा कभर गरिएको छैन: वेबहुकले यसलाई तब मात्र प्राप्त गर्दछ जब यसको घटना सूची नाम `connection.auth_failed`।

## वास्तुकला

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

कार्यकर्ताले Node.js सर्भरबाट सुरु गर्छ र पुन: सुरु गरेपछि पेन्डिङ डेलिभरीहरू पुनः सुरु गर्छ। प्रत्येक लामबद्ध डेलिभरीले सबै प्रयासहरूमा समान `X-Webhook-Id` बोक्छ। रिसीभरले अनुरोध स्वीकार गरेपछि र SQLite रेकर्ड गर्नु अघि रिस्टार्ट गर्दा नतिजा नक्कल हुन सक्छ। प्राप्तकर्ताहरूले dplicate गर्न ID प्रयोग गर्न सक्छन्।

## HMAC हस्ताक्षर

वेबहुकमा `secret` हुँदा OmniRoute ले JSON बडीमा हस्ताक्षर गर्छ र निम्न पठाउँछ:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> हेडर नामहरूले `X-Webhook-*` उपसर्ग प्रयोग गर्छन् (`X-OmniRoute-*` होइन)। हस्ताक्षरको
> मान `sha256=<hex>` हो — पूर्ण उपसर्ग प्रमाणित गर्नुहोस्।

यदि `createWebhook` लाई secret बिना कल गरियो भने, DB मोड्युलले एउटा
(`whsec_<48 hex>`) उत्पन्न गर्छ, त्यसैले पूर्वनिर्धारित रूपमा सबै वेबहुकहरू हस्ताक्षरित हुन्छन्।

### रिसिभरमा प्रमाणीकरण

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

कुनै पनि JSON पार्सिङ गर्नुअघि, सधैँ **कच्चा** अनुरोध बडीसँग तुलना गरेर प्रमाणीकरण गर्नुहोस्।

## पुन: प्रयास र विफलता नीति

लामबद्ध डेलिभरीहरूले निम्न नीतिहरू प्रयोग गर्छन्:

- 10 सेकेन्ड टाइमआउट प्रति प्रयास (`AbortController`)।
- HTTP 2xx सफलताको रूपमा गणना गर्दछ।
- HTTP 4xx र अवरुद्ध गन्तव्यहरू पुन: प्रयास बिना असफल। प्रत्येक हपमा आउटबाउन्ड URL गार्डद्वारा रिडिरेक्टहरू जाँच गरिन्छ।
- HTTP 5xx र नेटवर्क त्रुटिहरू घातीय ब्याकअफसँग पुन: प्रयास गरिन्छ: `2^attempt * 1000 ms` (1s, 2s, 4s)।
- चार प्रयास पछि, डेलिभरी असफल भएको रूपमा रेकर्ड गरिएको छ।
- प्रत्येक डेलिभरीले `last_triggered_at`, `last_status`, र या त रिसेट वा `failure_count` लाई वृद्धि गर्दछ।
- `failure_count >= 10` भएको वेबहुक स्वतः असक्षम हुन्छ।

## डाटाबेस

तालिका `webhooks` (माइग्रेसन `011_webhooks.sql`):

| स्तम्भ              | टाइप गर्नुहोस् | नोटहरू                                    |
| ------------------- | -------------- | ----------------------------------------- |
| `id`                | TEXT PK        | UUID                                      |
| `url`               | TEXT           | गन्तव्य URL                               |
| `events`            | TEXT           | JSON array; पूर्वनिर्धारित `["*"]`        |
| `secret`            | TEXT           | HMAC गोप्य (दिईएको छैन भने स्वत: उत्पन्न) |
| `enabled`           | INT            | 0/1; 1 मा पूर्वनिर्धारित                  |
| `description`       | TEXT           | वैकल्पिक मानव लेबल                        |
| `created_at`        | TEXT           | `datetime('now')`                         |
| `last_triggered_at` | TEXT           | हरेक डेलिभरी प्रयासमा अद्यावधिक गरियो     |
| `last_status`       | INT            | अन्तिम प्रयासकोHTTP स्थिति (0 = नेटवर्क)  |
| `failure_count`     | INT            | सफलतामा 0, असफलतामा + 1 मा रिसेट हुन्छ    |

डिलिवरी इतिहास समर्पित `webhook_deliveries` तालिका (माइग्रेसन `069_webhook_deliveries.sql`) मा रहन्छ जब डेलिभरी अन्तिम परिणाममा पुग्छ, `webhooks` पङ्क्तिमा जम्मा काउन्टरहरूको अतिरिक्त। `webhook_delivery_queue` तालिकाले बाँकी पेलोडहरू, प्रयास गणनाहरू र पूरा नभएसम्म पुन: प्रयास तालिकाहरू भण्डार गर्दछ। प्रकारको मेटाडेटा (Slack / Discord / Telegram / अनुकूलन पेलोड ट्रान्सफर्मरहरू) `070_webhooks_kind_metadata.sql` द्वारा थपिएको थियो।

## REST API

सबै अन्तिम बिन्दुहरूलाई व्यवस्थापन प्रमाणीकरण (`requireManagementAuth`) आवश्यक छ।

| अन्तिम बिन्दु                   | विधि   | विवरण                                                     |
| ------------------------------- | ------ | --------------------------------------------------------- |
| `/api/webhooks`                 | GET    | वेबहुकहरू सूचीबद्ध गर्नुहोस् (गोप्य कुराहरू मास्क गरिएको) |
| `/api/webhooks`                 | POST   | वेबहुक सिर्जना गर्नुहोस्                                  |
| `/api/webhooks/[id]`            | GET    | वेबहुक विवरण (पूर्ण गोप्य)                                |
| `/api/webhooks/[id]`            | PUT    | फिल्डहरू अपडेट गर्नुहोस्                                  |
| `/api/webhooks/[id]`            | DELETE | हटाउनुहोस्                                                |
| `/api/webhooks/[id]/test`       | POST   | आगो एक `test.ping` (कुनै पुन: प्रयास छैन)                 |
| `/api/webhooks/[id]/deliveries` | GET    | एउटा वेबहुकको लागि हालैको डेलिभरी प्रयासहरू               |
| `/api/webhooks/validate-url`    | POST   | पूर्व उडान URL प्रमाणीकरण (SSRF गार्ड)                    |

`GET /api/webhooks` लिस्टिङ पृष्ठहरूमा लीक हुनबाट जोगिनको लागि `<first 10 chars>...` को रहस्य मास्क गर्दछ। `[id]` GET प्रयोग गर्नुहोस् जब तपाईलाई वास्तवमा गोप्य चाहिन्छ।

### वेबहुक सिर्जना गर्नुहोस्

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

यदि `secret` हटाइयो भने, सर्भरले `whsec_<hex>` गोप्य उत्पन्न गर्दछ र प्रतिक्रियामा फिर्ता गर्दछ।

### वेबहुक परीक्षण गर्नुहोस्

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` फर्काउँछ। प्रापकले पेलोड र हस्ताक्षर स्वीकार गर्छ भनी द्रुत रूपमा प्रमाणित गर्नको लागि कुनै पनि पुन: प्रयासहरू — उपयोगी छ।

## ड्यासबोर्ड

`/dashboard/webhooks` मा रहेको ड्यासबोर्ड पृष्ठ (हेर्नुहोस्
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) ले निम्न सुविधाहरू प्रदान गर्छ:

- इभेन्ट चयनकर्तासहित वेबहुक सिर्जना/सम्पादन
- `enabled`, `failure_count`, र `last_status` का आधारमा स्थिति सूचक (सक्रिय / निष्क्रिय / त्रुटियुक्त)
- एक क्लिकमा परीक्षण डेलिभरी
- म्यानुअल रूपमा सक्षम/असक्षम गर्ने टगल

## पेलोड उदाहरणहरू

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

गैर-`test.ping` घटनाहरूका लागि क्षेत्र आकारहरू तिनीहरूलाई उत्सर्जन गर्ने कल साइटहरूद्वारा परिभाषित गरिन्छ; `data` वस्तुलाई अगाडि-कम्प्याटिबलको रूपमा व्यवहार गर्नुहोस् (फिल्डहरू थप्नुहोस्, अनुपस्थितिमा निर्भर नगर्नुहोस्)।

## उत्कृष्ट अभ्यासहरू

- **हरेक डेलिभरीमा कच्चा बडीसँग हस्ताक्षर प्रमाणीकरण गर्नुहोस्** — यसले तपाईंको वेबहुक URL अनुमान गर्ने जोसुकैले पठाउन सक्ने नक्कली POST अनुरोधहरू रोक्छ।
- **करिब ५ सेकेन्डभित्र 2xx प्रतिक्रिया दिनुहोस्** — डिस्प्याचर १० सेकेन्डमा टाइम आउट हुन्छ। ढिला रिसिभरहरूले पुनःप्रयासहरू खपत गर्नेछन् र `failure_count` बढाउनेछन्।
- **ह्यान्डलरहरूलाई आइडेम्पोटेन्ट बनाउनुहोस्** — पुनःप्रयास र कम्तीमा-एक-पटक डेलिभरीको अर्थ डुप्लिकेटहरू सम्भव छन्।
- **आवश्यक इभेन्टहरूमा मात्र सदस्यता लिनुहोस्** — तपाईंले वास्तवमै प्रयोग गर्ने इभेन्टहरू मात्र सूचीबद्ध गर्नुहोस्; `"*"` ले तपाईंको नियन्त्रणमा नभएका रिसिभरहरूमा लागत थप्नेछ।
- **`failure_count` निगरानी गर्नुहोस्** — लगातार १० पटक असफल भएपछि एन्डपोइन्टहरू स्वतः असक्षम हुन्छन्; रिसिभर ठीक गरेपछि `enabled: true` सहित `PUT /api/webhooks/[id]` कल गरेर रिसेट गर्नुहोस्।
- **गोप्य मानहरू आवधिक रूपमा परिवर्तन गर्नुहोस्** — नयाँ `secret` लाई `PUT` गर्नुहोस्, नयाँ मान रिसिभरमा डिप्लोय गर्नुहोस्, र परीक्षण एन्डपोइन्टमार्फत पुष्टि गर्नुहोस्।

## थप हेर्नुहोस्

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — पूर्ण व्यवस्थापन API सतह
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` मार्फत देखाइएका प्रदायक विफलताहरू पछाडिको सर्किट ब्रेकर / कूलडाउन
  व्यवहार
- स्रोत: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
