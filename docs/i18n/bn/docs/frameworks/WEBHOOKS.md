# Webhooks (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **সত্যের উত্স:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute প্ল্যাটফর্ম ইভেন্টে HTTP ওয়েবহুক ফায়ার করতে পারে। Slack, PagerDuty, Datadog, অভ্যন্তরীণ সতর্কতা পরিষেবা, বা যেকোনো HTTP রিসিভারের সাথে একীভূত করতে এগুলি ব্যবহার করুন৷

প্রেরক প্রতিটি ডেলিভারি HMAC-SHA256 দিয়ে স্বাক্ষর করে, ক্ষণস্থায়ী ব্যর্থতার উপর পুনরায় চেষ্টা করে, প্রতি ওয়েবহুক ডেলিভারি স্বাস্থ্য ট্র্যাক করে এবং ব্যর্থ হতে থাকা শেষ পয়েন্টগুলি স্বয়ংক্রিয়ভাবে অক্ষম করে।

## সমর্থিত ইভেন্ট

`WebhookEvent` টাইপ (`src/lib/webhooks/eventDescriptions.ts`) সমর্থিত ইভেন্টগুলিকে সংজ্ঞায়িত করে:

| ঘটনা                      | আগুন লাগে যখন                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `request.completed`       | একটি প্রক্সি অনুরোধ সফলভাবে সম্পন্ন হয়েছে৷                                                               |
| `request.failed`          | একটি প্রক্সি অনুরোধ সব retries/fallback পরে ব্যর্থ হয়                                                    |
| `quota.exceeded`          | একটি API কী একটি budget/quota থ্রেশহোল্ড অতিক্রম করে                                                      |
| `proxy.set_aside`         | একটি প্রক্সি পুল সদস্য বারবার প্রত্যাখ্যানের পরে আলাদা করা হয় (শুধুমাত্র পরিবর্তন)                       |
| `proxy.pool.exhausted`    | একটি প্রক্সি পুল সুযোগের প্রত্যেক সদস্যকে আলাদা করে রাখা হয়েছে                                           |
| `provider.reset_redeemed` | স্বয়ংক্রিয়ভাবে প্রয়োগ করা ব্যাঙ্কড রিসেট একটি রিসেট ক্রেডিট বা Claude সাপ্তাহিক সেশন রিসেট রিডিম করেছে |
| `provider.exhausted`      | একটি প্রদানকারীর প্রতিটি অ্যাকাউন্ট শীতল হচ্ছে (প্রতি 10 মিনিটে প্রদানকারীর প্রতি একবারে)                 |
| `connection.auth_failed`  | একটি অ্যাকাউন্ট প্রমাণীকরণ ব্যর্থ হয়েছে বা পুনরায় প্রমাণীকরণ প্রয়োজন (স্পষ্ট সাবস্ক্রিপশন প্রয়োজন)    |
| `token.refresh_failed`    | একটি OAuth টোকেন রিফ্রেশ একটি প্রদানকারী সংযোগের জন্য ব্যর্থ হয় (স্পষ্ট সাবস্ক্রিপশন প্রয়োজন)           |
| `test.ping`               | পরীক্ষার এন্ডপয়েন্ট দ্বারা ব্যবহৃত সিন্থেটিক ইভেন্ট                                                      |

সাবস্ক্রিপশন স্ট্যান্ডার্ড ইভেন্টের জন্য `"*"` গ্রহণ করে। `"*"` সাথে সাবস্ক্রাইব করার সময় সহ OAuth রিফ্রেশ সতর্কতা পেতে স্পষ্টভাবে `"token.refresh_failed"` যোগ করুন। রিফ্রেশ সতর্কতা প্রদানকারী, সংযোগ ID এবং নির্দিষ্ট `refresh_failed` শ্রেণীবিভাগ বহন করে। শংসাপত্র এবং আপস্ট্রিম ত্রুটি বিবরণ বাদ দেওয়া হয়.

> দ্রষ্টব্য: প্রেরণকারী API তারযুক্ত, কিন্তু কিছু নন-`test.ping` ইভেন্টের জন্য উত্পাদন কল সাইটগুলি এখনও অবতরণ করছে৷ আপনার রিলিজে বর্তমানে কোন পাথগুলি প্রেরণকারীকে আমন্ত্রণ জানিয়েছে তা দেখতে `grep dispatchEvent` পরীক্ষা করুন৷

### `connection.auth_failed`

একটি প্রদানকারী পুলের একটি অ্যাকাউন্টের (সংযোগ) নাম দেয় যা প্রমাণীকরণ ব্যর্থ হয়, তাই রাউটার অন্যান্য অ্যাকাউন্ট থেকে ক্লায়েন্টদের পরিবেশন করার সময় একজন অপারেটর একটি প্রত্যাহার করা লগইন সম্পর্কে জানতে পারে। দুটি উত্স এটি পাঠায়:

- `stage: "request"`: একটি লাইভ অনুরোধ এই অ্যাকাউন্টের জন্য একটি 401/403 প্রমাণীকরণের রায় পেয়েছে এবং রাউটারটি এগিয়ে গেছে। প্রতি 10 মিনিটে প্রতি অ্যাকাউন্টে সর্বাধিক একবার। একটি অনুরোধ যার টোকেন সময়মতো রিফ্রেশ করা হয়েছিল এবং যার পুনঃপ্রচেষ্টা সফল হয়েছে কিছুই পাঠায় না৷
- `needsReauth: true`: অ্যাকাউন্টের স্থিতি `expired` এ সরানো হয়েছে (একটি প্রত্যাখ্যাত রিফ্রেশ টোকেন, একটি অনুপস্থিত রিফ্রেশ টোকেন, একটি প্রত্যাহার করা লগইন)। প্রতি পর্বে একবার পাঠানো হয়েছে, কখনও ডিডুড করা হয়নি; `stage` হল `"request"` যখন একটি লাইভ অনুরোধ অ্যাকাউন্ট পার্ক করে এবং ব্যাকগ্রাউন্ড রিফ্রেশ এবং স্বাস্থ্য পরীক্ষার জন্য `"refresh"` । একজন অবসরপ্রাপ্ত প্রদানকারীর রিপোর্ট করা হয় না।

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

`account` হল কানেকশনের ডিসপ্লে নাম, অথবা এর মাস্কড ইমেল। `code` হল একটি ছোট মেশিন কোড (একটি আপস্ট্রিম এরর কোড বা OmniRoute এর এরর ক্লাস); বিনামূল্যে পাঠ্য বাদ দেওয়া হয়. পেলোড কখনই টোকেন, রিফ্রেশ টোকেন বা আপস্ট্রিম রেসপন্স বডি বহন করে না।

`token.refresh_failed` মতো, এই ইভেন্টটি `*` সদস্যতা দ্বারা আচ্ছাদিত নয়: একটি ওয়েবহুক শুধুমাত্র তখনই এটি গ্রহণ করে যখন এর ইভেন্ট তালিকার নাম `connection.auth_failed`।

## স্থাপত্য

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

কর্মী Node.js সার্ভার দিয়ে শুরু করে এবং পুনরায় আরম্ভ করার পরে মুলতুবি ডেলিভারি পুনরায় শুরু করে। প্রতিটি সারিবদ্ধ ডেলিভারি সমস্ত প্রচেষ্টায় একই `X-Webhook-Id` বহন করে। রিসিভার অনুরোধটি গ্রহণ করার পরে এবং SQLite রেকর্ড করার আগে একটি পুনরায় চালু হলে ফলাফলটি একটি সদৃশ হতে পারে। রিসিভার ডিডপ্লিকেট করতে ID ব্যবহার করতে পারে।

## HMAC স্বাক্ষর

কোনো webhook-এর `secret` থাকলে OmniRoute JSON body-তে স্বাক্ষর করে এবং পাঠায়:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Header-এর নামগুলোতে `X-Webhook-*` prefix ব্যবহৃত হয় (`X-OmniRoute-*` নয়)। স্বাক্ষরের মান হলো `sha256=<hex>` — সম্পূর্ণ prefix-টি যাচাই করুন।

কোনো secret ছাড়া `createWebhook` কল করা হলে DB module একটি secret তৈরি করে (`whsec_<48 hex>`), ফলে ডিফল্টভাবে সব webhook স্বাক্ষরিত হয়।

### receiver-এ যাচাই করা

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

যেকোনো JSON parsing-এর আগে সর্বদা **raw** request body-এর বিপরীতে যাচাই করুন।

## পুনরায় চেষ্টা করুন এবং ব্যর্থতার নীতি

সারিবদ্ধ বিতরণ নিম্নলিখিত নীতি ব্যবহার করে:

- প্রতি প্রচেষ্টায় 10 সেকেন্ড টাইমআউট (`AbortController`)।
- HTTP 2xx সাফল্য হিসাবে গণনা করে।
- HTTP 4xx এবং অবরুদ্ধ গন্তব্যগুলি পুনরায় চেষ্টা না করে ব্যর্থ হয়৷ পুনঃনির্দেশ প্রতিটি হপে আউটবাউন্ড URL গার্ড দ্বারা চেক করা হয়।
- HTTP 5xx এবং নেটওয়ার্ক ত্রুটিগুলি এক্সপোনেনশিয়াল ব্যাকঅফের সাথে পুনরায় চেষ্টা করা হয়: `2^attempt * 1000 ms` (1s, 2s, 4s)।
- চারটি প্রচেষ্টার পরে, ডেলিভারি ব্যর্থ হিসাবে রেকর্ড করা হয়।
- প্রতিটি ডেলিভারি `last_triggered_at`, `last_status` আপডেট করে এবং হয় রিসেট করে বা `failure_count` বৃদ্ধি করে।
- `failure_count >= 10` সহ একটি ওয়েবহুক স্বয়ংক্রিয়ভাবে নিষ্ক্রিয় হয়৷

## ডাটাবেস

টেবিল `webhooks` (মাইগ্রেশন `011_webhooks.sql`):

| কলাম                | টাইপ    | নোট                                         |
| ------------------- | ------- | ------------------------------------------- |
| `id`                | TEXT PK | UUID                                        |
| `url`               | TEXT    | গন্তব্য URL                                 |
| `events`            | TEXT    | JSON অ্যারে; ডিফল্ট `["*"]`                 |
| `secret`            | TEXT    | HMAC গোপন (না দিলে স্বয়ংক্রিয়ভাবে তৈরি)   |
| `enabled`           | INT     | 0/1; ডিফল্ট 1                               |
| `description`       | TEXT    | ঐচ্ছিক মানব লেবেল                           |
| `created_at`        | TEXT    | `datetime('now')`                           |
| `last_triggered_at` | TEXT    | প্রতিটি ডেলিভারি প্রচেষ্টা আপডেট            |
| `last_status`       | INT     | শেষ প্রচেষ্টার HTTP স্থিতি (0 = নেটওয়ার্ক) |
| `failure_count`     | INT     | সাফল্যের উপর 0, ব্যর্থতার উপর + 1 রিসেট করে |

ডেলিভারি ইতিহাস ডেডিকেটেড `webhook_deliveries` টেবিলে (মাইগ্রেশন `069_webhook_deliveries.sql`) বজায় থাকে যখন একটি ডেলিভারি চূড়ান্ত ফলাফলে পৌঁছায়, `webhooks` সারিতে মোট কাউন্টার ছাড়াও। `webhook_delivery_queue` টেবিলটি মুলতুবি থাকা পেলোড, প্রচেষ্টা গণনা এবং সম্পূর্ণ না হওয়া পর্যন্ত পুনরায় চেষ্টা করার সময়সূচী সংরক্ষণ করে। ধরনের মেটাডেটা (Slack / Discord / Telegram / কাস্টম পেলোড ট্রান্সফরমার) `070_webhooks_kind_metadata.sql` দ্বারা যোগ করা হয়েছে।

## REST API

সব এন্ডপয়েন্টের জন্য ম্যানেজমেন্ট অথেন্টিকেশন (`requireManagementAuth`) প্রয়োজন।

| এন্ডপয়েন্ট                     | মেথড   | বিবরণ                                         |
| ------------------------------- | ------ | --------------------------------------------- |
| `/api/webhooks`                 | GET    | webhook-এর তালিকা দেখায় (সিক্রেট মাস্ক করা)  |
| `/api/webhooks`                 | POST   | webhook তৈরি করে                              |
| `/api/webhooks/[id]`            | GET    | webhook-এর বিস্তারিত তথ্য (সম্পূর্ণ সিক্রেট)  |
| `/api/webhooks/[id]`            | PUT    | ফিল্ড আপডেট করে                               |
| `/api/webhooks/[id]`            | DELETE | অপসারণ করে                                    |
| `/api/webhooks/[id]/test`       | POST   | একটি `test.ping` পাঠায় (পুনঃচেষ্টা ছাড়া)    |
| `/api/webhooks/[id]/deliveries` | GET    | একটি webhook-এর সাম্প্রতিক ডেলিভারি প্রচেষ্টা |
| `/api/webhooks/validate-url`    | POST   | প্রি-ফ্লাইট URL যাচাইকরণ (SSRF সুরক্ষা)       |

তালিকা পাতায় সিক্রেট ফাঁস হওয়া এড়াতে `GET /api/webhooks` সিক্রেটটিকে `<first 10 chars>...` হিসেবে মাস্ক করে। যখন সত্যিই সিক্রেটটির প্রয়োজন হয়, তখন `[id]` GET ব্যবহার করুন।

### webhook তৈরি করা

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

`secret` বাদ দেওয়া হলে, সার্ভার একটি `whsec_<hex>` সিক্রেট তৈরি করে এবং রেসপন্সে সেটি ফেরত দেয়।

### webhook পরীক্ষা করা

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ফেরত দেয়। কোনো পুনঃচেষ্টা করা হয় না — রিসিভার পেলোড ও স্বাক্ষর গ্রহণ করে কি না তা দ্রুত যাচাই করতে এটি কার্যকর।

## ড্যাশবোর্ড

`/dashboard/webhooks`-এ থাকা ড্যাশবোর্ড পেজটি (`src/app/(dashboard)/dashboard/webhooks/page.tsx` দেখুন) যে সুবিধাগুলো প্রদান করে:

- ইভেন্ট পিকার ব্যবহার করে ওয়েবহুক তৈরি/সম্পাদনা
- `enabled`, `failure_count`, এবং `last_status`-এর ভিত্তিতে স্ট্যাটাস নির্দেশক (সক্রিয় / নিষ্ক্রিয় / ত্রুটিগ্রস্ত)
- এক ক্লিকে পরীক্ষামূলক ডেলিভারি
- ম্যানুয়াল সক্রিয়/নিষ্ক্রিয় টগল

## পেলোডের উদাহরণ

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
    "message": "OmniRoute থেকে পরীক্ষামূলক ওয়েবহুক ডেলিভারি",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` ছাড়া অন্যান্য ইভেন্টের ফিল্ডের গঠন সেগুলো নির্গতকারী কল সাইট দ্বারা নির্ধারিত হয়; `data` অবজেক্টটিকে ফরোয়ার্ড-কম্প্যাটিবল হিসেবে বিবেচনা করুন (ফিল্ড যোগ করুন, কোনো ফিল্ডের অনুপস্থিতির ওপর নির্ভর করবেন না)।

## সর্বোত্তম অনুশীলন

- **প্রতিটি ডেলিভারিতে কাঁচা বডির বিপরীতে স্বাক্ষর যাচাই করুন** — এতে আপনার ওয়েবহুক URL অনুমান করতে পারা যেকোনো ব্যক্তির নকল POST প্রতিরোধ করা যায়।
- **~5 সেকেন্ডের মধ্যে 2xx দিয়ে সাড়া দিন** — ডিসপ্যাচার 10 s-এ টাইম-আউট করে। ধীরগতির রিসিভার রিট্রাই খরচ করবে এবং `failure_count` বাড়াবে।
- **হ্যান্ডলারগুলোকে আইডেমপোটেন্ট করুন** — রিট্রাই এবং অন্তত-একবার ডেলিভারির সেমান্টিকসের কারণে ডুপ্লিকেট তৈরি হতে পারে।
- **ন্যূনতম সাবস্ক্রাইব করুন** — শুধু আপনি বাস্তবে ব্যবহার করেন এমন ইভেন্টগুলো তালিকাভুক্ত করুন; `"*"` আপনার নিয়ন্ত্রণে নেই এমন রিসিভারগুলোর ব্যয় বাড়াবে।
- **`failure_count` পর্যবেক্ষণ করুন** — পরপর 10 বার ব্যর্থ হলে এন্ডপয়েন্ট স্বয়ংক্রিয়ভাবে নিষ্ক্রিয় হয়; রিসিভার ঠিক করার পর `enabled: true` সহ `PUT /api/webhooks/[id]` কল করে এটি রিসেট করুন।
- **নিয়মিত সিক্রেট রোটেট করুন** — একটি নতুন `secret` দিয়ে `PUT` করুন, নতুন মানটি রিসিভারে ডিপ্লয় করুন এবং টেস্ট এন্ডপয়েন্টের মাধ্যমে নিশ্চিত করুন।

## আরও দেখুন

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — সম্পূর্ণ ম্যানেজমেন্ট API সারফেস
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed`-এর মাধ্যমে প্রকাশিত প্রোভাইডার ব্যর্থতার অন্তর্নিহিত সার্কিট ব্রেকার / কুলডাউন সেমান্টিকস
- সোর্স: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
