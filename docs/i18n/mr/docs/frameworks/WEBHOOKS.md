# Webhooks (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **सत्याचा स्रोत:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute प्लॅटफॉर्म इव्हेंटवर HTTP वेबहुक फायर करू शकते. Slack, PagerDuty, Datadog, अंतर्गत सूचना सेवा किंवा कोणत्याही HTTP रिसीव्हरसह एकत्रित करण्यासाठी त्यांचा वापर करा.

डिस्पॅचर प्रत्येक डिलिव्हरीवर HMAC-SHA256 सह स्वाक्षरी करतो, क्षणिक अपयशांवर पुन्हा प्रयत्न करतो, प्रति वेबहुक वितरण आरोग्याचा मागोवा घेतो आणि अयशस्वी होणारे एंडपॉइंट स्वयं-अक्षम करतो.

## समर्थीत कार्यक्रम

`WebhookEvent` प्रकार (`src/lib/webhooks/eventDescriptions.ts`) समर्थित कार्यक्रम परिभाषित करतो:

| कार्यक्रम                 | जेव्हा आग लागते                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `request.completed`       | प्रॉक्सी विनंती यशस्वीरित्या पूर्ण होते                                                     |
| `request.failed`          | एक प्रॉक्सी विनंती सर्व retries/fallback नंतर अयशस्वी                                       |
| `quota.exceeded`          | API की budget/quota थ्रेशोल्ड ओलांडते                                                       |
| `proxy.set_aside`         | वारंवार नकार दिल्यानंतर प्रॉक्सी पूल सदस्य बाजूला ठेवला जातो (केवळ संक्रमण)                 |
| `proxy.pool.exhausted`    | प्रॉक्सी पूल स्कोपचा प्रत्येक सदस्य बाजूला ठेवला आहे                                        |
| `provider.reset_redeemed` | स्वयं-लागू बँक केलेले रीसेट रीसेट क्रेडिट किंवा Claude साप्ताहिक सत्र रीसेट रिडीम केले      |
| `provider.exhausted`      | प्रदात्याचे प्रत्येक खाते थंड होत आहे (दर 10 मिनिटांनी प्रत्येक प्रदाता जास्तीत जास्त एकदा) |
| `connection.auth_failed`  | एक खाते प्रमाणीकरण अयशस्वी झाले किंवा पुन्हा प्रमाणीकरण आवश्यक आहे (स्पष्ट सदस्यता आवश्यक)  |
| `token.refresh_failed`    | प्रदाता कनेक्शनसाठी OAuth टोकन रिफ्रेश अयशस्वी होते (स्पष्ट सदस्यता आवश्यक)                 |
| `test.ping`               | चाचणी एंडपॉइंटद्वारे वापरलेली सिंथेटिक घटना                                                 |

सदस्यता मानक कार्यक्रमांसाठी `"*"` स्वीकारतात. `"*"` सह सदस्यत्व घेत असताना OAuth रिफ्रेश अलर्ट प्राप्त करण्यासाठी स्पष्टपणे `"token.refresh_failed"` जोडा. रिफ्रेश ॲलर्टमध्ये प्रदाता, कनेक्शन ID आणि निश्चित `refresh_failed` वर्गीकरण असते. क्रेडेन्शियल्स आणि अपस्ट्रीम त्रुटी तपशील वगळण्यात आले आहेत.

> टीप: डिस्पॅचर API वायर्ड आहे, परंतु`test.ping` नसलेल्या काही इव्हेंटसाठी उत्पादन कॉल साइट अजूनही उतरत आहेत. तुमच्या रिलीझमध्ये सध्या कोणते पथ डिस्पॅचरला आमंत्रित करतात हे पाहण्यासाठी `grep dispatchEvent` तपासा.

### `connection.auth_failed`

प्रमाणीकरण अयशस्वी झालेल्या प्रदाता पूलच्या एका खात्याला (कनेक्शन) नाव देते, त्यामुळे राउटर इतर खात्यांमधून ग्राहकांना सेवा देत असताना ऑपरेटरला रद्द केलेल्या लॉगिनबद्दल माहिती मिळते. दोन स्त्रोत ते पाठवतात:

- `stage: "request"`: थेट विनंतीला या खात्यासाठी 401/403 प्रमाणीकरणाचा निर्णय मिळाला आणि राउटर पुढे सरकला. दर 10 मिनिटांनी प्रत्येक खात्यात जास्तीत जास्त एकदा. ज्याचे टोकन वेळेत रीफ्रेश केले गेले आणि ज्याचा पुन्हा प्रयत्न यशस्वी झाला अशी विनंती काहीही पाठवत नाही.
- `needsReauth: true`: खात्याची स्थिती `expired` वर हलवली (नाकारलेले रीफ्रेश टोकन, गहाळ रिफ्रेश टोकन, एक रद्द केलेले लॉगिन). प्रति एपिसोड एकदा पाठवलेला, कधीही कमी केला नाही; जेव्हा थेट विनंती खाते पार्क करते तेव्हा `stage` `"request"` असते आणि पार्श्वभूमी रिफ्रेश आणि आरोग्य तपासणीसाठी `"refresh"`. सेवानिवृत्त प्रदात्याचा अहवाल दिला जात नाही.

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

`account` हे कनेक्शनचे डिस्प्ले नाव किंवा त्याचा मुखवटा असलेला ईमेल आहे. `code` हा एक लहान मशीन कोड आहे (अपस्ट्रीम त्रुटी कोड किंवा OmniRoute चा त्रुटी वर्ग); मुक्त मजकूर टाकला आहे. पेलोडमध्ये टोकन, रिफ्रेश टोकन किंवा अपस्ट्रीम रिस्पॉन्स बॉडी कधीही नसतात.

`token.refresh_failed` प्रमाणे, हा इव्हेंट `*` सबस्क्रिप्शनद्वारे कव्हर केला जात नाही: वेबहुक जेव्हा त्याच्या इव्हेंट सूचीला `connection.auth_failed` नाव देते तेव्हाच ते प्राप्त होते.

## आर्किटेक्चर

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

कार्यकर्ता Node.js सर्व्हरसह प्रारंभ करतो आणि रीस्टार्ट केल्यानंतर प्रलंबित वितरण पुन्हा सुरू करतो. प्रत्येक रांगेत असलेल्या डिलिव्हरीमध्ये सर्व प्रयत्नांवर समान `X-Webhook-Id` असते. प्राप्तकर्त्याने विनंती स्वीकारल्यानंतर आणि SQLite रेकॉर्ड करण्यापूर्वी रीस्टार्ट केल्याने परिणाम डुप्लिकेट होऊ शकतो. रिसीव्हर्स ID डुप्लिकेट करण्यासाठी वापरू शकतात.

## HMAC स्वाक्षरी

जेव्हा वेबहुकमध्ये `secret` असतो, तेव्हा OmniRoute JSON बॉडीवर स्वाक्षरी करून
पुढील गोष्टी पाठवते:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> हेडरची नावे `X-Webhook-*` उपसर्ग वापरतात (`X-OmniRoute-*` नाही). स्वाक्षरीचे
> मूल्य `sha256=<hex>` आहे — संपूर्ण उपसर्गाची पडताळणी करा.

`createWebhook` ला secret शिवाय कॉल केल्यास, DB मॉड्यूल एक secret
(`whsec_<48 hex>`) व्युत्पन्न करते, त्यामुळे डीफॉल्टनुसार सर्व वेबहुक्सवर स्वाक्षरी केली जाते.

### रिसीव्हरवर पडताळणी करणे

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

कोणतेही JSON पार्सिंग करण्यापूर्वी नेहमी **मूळ** विनंती बॉडी वापरून पडताळणी करा.

## पुन्हा प्रयत्न करा आणि अयशस्वी धोरण

रांगेत वितरण खालील धोरण वापरते:

- प्रति प्रयत्न 10 सेकंद कालबाह्य (`AbortController`).
- HTTP 2xx यशस्वी म्हणून गणले जाते.
- HTTP 4xx आणि अवरोधित गंतव्ये पुन्हा प्रयत्न न करता अयशस्वी. प्रत्येक हॉपवर आउटबाउंड URL गार्डद्वारे पुनर्निर्देशन तपासले जातात.
- HTTP 5xx आणि नेटवर्क त्रुटींचा घातांकीय बॅकऑफसह पुन्हा प्रयत्न केला जातो: `2^attempt * 1000 ms` (1s, 2s, 4s).
- चार प्रयत्नांनंतर, डिलिव्हरी अयशस्वी म्हणून रेकॉर्ड केली जाते.
- प्रत्येक डिलिव्हरी `last_triggered_at`, `last_status` अपडेट करते आणि `failure_count` रीसेट करते किंवा वाढवते.
- `failure_count >= 10` सह वेबहुक आपोआप अक्षम केला जातो.

## डेटाबेस

टेबल `webhooks` (स्थलांतर `011_webhooks.sql`):

| स्तंभ               | प्रकार  | नोट्स                                           |
| ------------------- | ------- | ----------------------------------------------- |
| `id`                | TEXT PK | UUID                                            |
| `url`               | TEXT    | गंतव्य URL                                      |
| `events`            | TEXT    | JSON ॲरे; डीफॉल्ट `["*"]`                       |
| `secret`            | TEXT    | HMAC गुप्त (दिले नसल्यास स्वयं-व्युत्पन्न)      |
| `enabled`           | INT     | 0/1; डीफॉल्ट 1                                  |
| `description`       | TEXT    | पर्यायी मानवी लेबल                              |
| `created_at`        | TEXT    | `datetime('now')`                               |
| `last_triggered_at` | TEXT    | प्रत्येक डिलिव्हरी प्रयत्नावर अपडेट केले        |
| `last_status`       | INT     | शेवटच्या प्रयत्नाचीHTTP स्थिती (0 = नेटवर्क)    |
| `failure_count`     | INT     | यशापयशावर 0, अयशस्वी झाल्यावर + 1 वर रीसेट होते |

डिलिव्हरी इतिहास समर्पित `webhook_deliveries` टेबलमध्ये (स्थलांतर `069_webhook_deliveries.sql`) कायम ठेवला जातो जेव्हा वितरण अंतिम परिणामापर्यंत पोहोचते, `webhooks` पंक्तीवरील एकूण काउंटर व्यतिरिक्त. `webhook_delivery_queue` टेबल प्रलंबित पेलोड, प्रयत्नांची संख्या आणि पूर्ण होईपर्यंत पुन्हा प्रयत्न शेड्यूल संग्रहित करते. प्रकारचा मेटाडेटा (Slack / Discord / Telegram / सानुकूल पेलोड ट्रान्सफॉर्मर) `070_webhooks_kind_metadata.sql` द्वारे जोडला गेला.

## REST API

सर्व एंडपॉइंट्सना व्यवस्थापन प्रमाणीकरण (`requireManagementAuth`) आवश्यक आहे.

| एंडपॉइंट                        | पद्धत  | वर्णन                                       |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | webhooks ची यादी (गुपिते लपवलेली)           |
| `/api/webhooks`                 | POST   | webhook तयार करा                            |
| `/api/webhooks/[id]`            | GET    | webhook तपशील (संपूर्ण गुपित)               |
| `/api/webhooks/[id]`            | PUT    | फील्ड्स अद्ययावत करा                        |
| `/api/webhooks/[id]`            | DELETE | काढून टाका                                  |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` ट्रिगर करा (पुनर्प्रयत्न नाहीत) |
| `/api/webhooks/[id]/deliveries` | GET    | एका webhook साठी अलीकडील वितरण प्रयत्न      |
| `/api/webhooks/validate-url`    | POST   | पूर्व-विनंती URL प्रमाणीकरण (SSRF सुरक्षा)  |

सूची पृष्ठांवर गुपित उघड होऊ नये म्हणून `GET /api/webhooks` गुपिताला
`<first 10 chars>...` या स्वरूपात लपवते. तुम्हाला खरोखर गुपित आवश्यक असेल तेव्हा `[id]` GET वापरा.

### webhook तयार करा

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

`secret` वगळल्यास, सर्व्हर `whsec_<hex>` गुपित तयार करतो आणि ते प्रतिसादात परत करतो.

### webhook ची चाचणी करा

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` परत करते. कोणतेही पुनर्प्रयत्न केले जात नाहीत — प्राप्तकर्ता पेलोड आणि स्वाक्षरी स्वीकारतो की नाही हे त्वरीत पडताळण्यासाठी हे उपयुक्त आहे.

## डॅशबोर्ड

`/dashboard/webhooks` वरील डॅशबोर्ड पृष्ठ (पहा
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) पुढील सुविधा प्रदान करते:

- इव्हेंट पिकरसह वेबहुक तयार करणे/संपादित करणे
- `enabled`, `failure_count`, आणि `last_status` यांवर आधारित स्थिती निर्देशक (सक्रिय / निष्क्रिय / त्रुटीयुक्त)
- एका क्लिकने चाचणी डिलिव्हरी
- मॅन्युअल सक्षम/अक्षम टॉगल

## पेलोडची उदाहरणे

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
    "message": "OmniRoute कडून चाचणी वेबहुक डिलिव्हरी",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` व्यतिरिक्त इतर इव्हेंटसाठी फील्डची रचना त्यांना उत्सर्जित करणाऱ्या कॉल साइट्सद्वारे परिभाषित केली जाते; `data` ऑब्जेक्टला पुढील आवृत्त्यांशी सुसंगत माना (फील्ड जोडा, त्यांच्या अनुपस्थितीवर अवलंबून राहू नका).

## सर्वोत्तम पद्धती

- **प्रत्येक डिलिव्हरीवरील स्वाक्षरी कच्च्या बॉडीच्या आधारे सत्यापित करा** — यामुळे तुमच्या वेबहुक URL चा अंदाज लावणाऱ्या कोणाकडूनही होणारे बनावट POST टाळले जातात.
- **सुमारे 5 सेकंदांच्या आत 2xx प्रतिसाद द्या** — डिस्पॅचर 10 s नंतर टाइम आउट होतो. धीमे रिसीव्हर्स पुनर्प्रयत्न वापरून टाकतील आणि `failure_count` वाढवतील.
- **हँडलर्स आयडेम्पोटंट बनवा** — पुनर्प्रयत्न आणि किमान-एकदा डिलिव्हरीची अर्थवत्ता यांमुळे डुप्लिकेट्स शक्य आहेत.
- **कमीत कमी सदस्यता घ्या** — फक्त तुम्ही प्रत्यक्षात वापरत असलेले इव्हेंट सूचीबद्ध करा; `"*"` मुळे तुमच्या नियंत्रणात नसलेल्या रिसीव्हर्सवरील खर्च वाढेल.
- **`failure_count` वर लक्ष ठेवा** — सलग 10 अपयशांनंतर एंडपॉइंट्स आपोआप अक्षम होतात; रिसीव्हर दुरुस्त केल्यानंतर `enabled: true` सह `PUT /api/webhooks/[id]` कॉल करून ते रीसेट करा.
- **सिक्रेट्स वेळोवेळी रोटेट करा** — नवीन `secret` `PUT` करा, नवीन मूल्य रिसीव्हरवर डिप्लॉय करा आणि चाचणी एंडपॉइंटद्वारे पुष्टी करा.

## हे देखील पहा

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — संपूर्ण व्यवस्थापन API पृष्ठभाग
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` द्वारे दर्शविलेल्या प्रोव्हायडर अपयशांमागील सर्किट ब्रेकर / कूलडाउन अर्थवत्ता
- स्रोत: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
