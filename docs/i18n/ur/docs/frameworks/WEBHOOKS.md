# Webhooks (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **سچائی کا ماخذ:** `src/lib/webhookDispatcher.ts`، `src/lib/db/webhooks.ts`، `src/app/api/webhooks/`

OmniRoute پلیٹ فارم ایونٹس پر HTTP ویب ہکس کو فائر کر سکتا ہے۔ انہیں Slack، PagerDuty، Datadog، اندرونی الرٹنگ سروسز، یا کسی بھی HTTP وصول کنندہ کے ساتھ ضم کرنے کے لیے استعمال کریں۔

ڈسپیچر ہر ڈیلیوری پر HMAC-SHA256 کے ساتھ دستخط کرتا ہے، عارضی ناکامیوں پر دوبارہ کوشش کرتا ہے، فی ویب ہک ڈیلیوری کی صحت کو ٹریک کرتا ہے، اور ناکام ہونے والے اینڈ پوائنٹس کو خودکار طور پر غیر فعال کرتا ہے۔

## تعاون یافتہ واقعات

`WebhookEvent` قسم (`src/lib/webhooks/eventDescriptions.ts`) تعاون یافتہ واقعات کی وضاحت کرتا ہے:

| واقعہ                     | جب آگ لگتی ہے۔                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `request.completed`       | ایک پراکسی درخواست کامیابی کے ساتھ مکمل ہو جاتی ہے۔                                            |
| `request.failed`          | ایک پراکسی درخواست تمام retries/fallback کے بعد ناکام ہوجاتی ہے۔                               |
| `quota.exceeded`          | ایک API کلید budget/quota حد کو عبور کرتی ہے۔                                                  |
| `proxy.set_aside`         | ایک پراکسی پول ممبر کو بار بار انکار کے بعد الگ کر دیا جاتا ہے (صرف منتقلی)                    |
| `proxy.pool.exhausted`    | پراکسی پول اسکوپ کے ہر ممبر کو الگ کر دیا گیا ہے۔                                              |
| `provider.reset_redeemed` | خودکار طور پر لاگو بینک شدہ ری سیٹس نے ری سیٹ کریڈٹ یا Claude ہفتہ وار سیشن ری سیٹ کو چھڑا لیا |
| `provider.exhausted`      | فراہم کنندہ کا ہر اکاؤنٹ ٹھنڈا ہو رہا ہے (زیادہ سے زیادہ ایک بار فی فراہم کنندہ ہر 10 منٹ میں) |
| `connection.auth_failed`  | ایک اکاؤنٹ کی توثیق ناکام ہوگئی یا دوبارہ تصدیق کی ضرورت ہے (واضح رکنیت درکار ہے)              |
| `token.refresh_failed`    | ایک OAuth ٹوکن ریفریش فراہم کنندہ کنکشن کے لیے ناکام ہو جاتا ہے (واضح رکنیت درکار ہے)          |
| `test.ping`               | ٹیسٹ اینڈ پوائنٹ کے ذریعے استعمال ہونے والا مصنوعی واقعہ                                       |

سبسکرپشنز معیاری واقعات کے لیے `"*"` قبول کرتی ہیں۔ OAuth ریفریش الرٹس حاصل کرنے کے لیے واضح طور پر `"token.refresh_failed"` شامل کریں، بشمول `"*"` کے ساتھ سبسکرائب کرتے وقت۔ ریفریش الرٹس فراہم کنندہ، کنکشن ID اور فکسڈ `refresh_failed` درجہ بندی کے ساتھ ہیں۔ اسناد اور اپ اسٹریم خرابی کی تفصیلات کو خارج کر دیا گیا ہے۔

> نوٹ: ڈسپیچر API وائرڈ ہے، لیکن کچھ غیر `test.ping` واقعات کے لیے پروڈکشن کال سائٹس اب بھی اتر رہی ہیں۔ یہ دیکھنے کے لیے `grep dispatchEvent` چیک کریں کہ فی الحال آپ کی ریلیز میں کون سے راستے ڈسپیچر کو پکارتے ہیں۔

### `connection.auth_failed`

فراہم کنندہ پول کے ایک اکاؤنٹ (کنکشن) کا نام دیتا ہے جس کی توثیق میں ناکامی ہوتی ہے، لہذا آپریٹر کو منسوخ شدہ لاگ ان کے بارے میں معلوم ہوتا ہے جب کہ روٹر دوسرے اکاؤنٹس سے کلائنٹس کی خدمت کرتا رہتا ہے۔ دو ذرائع اسے بھیجتے ہیں:

- `stage: "request"`: ایک لائیو درخواست کو اس اکاؤنٹ کے لیے 401/403 کی تصدیق کا فیصلہ ملا اور راؤٹر آگے بڑھ گیا۔ زیادہ سے زیادہ ایک بار فی اکاؤنٹ ہر 10 منٹ میں۔ ایک درخواست جس کا ٹوکن وقت پر تازہ کیا گیا تھا اور جس کی دوبارہ کوشش کامیاب ہوئی کچھ بھی نہیں بھیجتا ہے۔
- `needsReauth: true`: اکاؤنٹ کی حیثیت `expired` میں منتقل ہوگئی (ایک مسترد شدہ ریفریش ٹوکن، ایک غائب ریفریش ٹوکن، ایک منسوخ شدہ لاگ ان)۔ فی ایپیسوڈ ایک بار بھیجا گیا، کبھی کم نہیں کیا گیا۔ `stage` `"request"` ہوتا ہے جب ایک لائیو درخواست اکاؤنٹ کو پارک کرتی ہے اور بیک گراؤنڈ ریفریش اور صحت کی جانچ کے لیے `"refresh"` ۔ ریٹائرڈ فراہم کنندہ کی اطلاع نہیں دی جاتی ہے۔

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

`account` کنکشن کا ڈسپلے نام، یا اس کا نقاب پوش ای میل ہے۔ `code` ایک مختصر مشین کوڈ ہے (ایک اپ اسٹریم ایرر کوڈ یا OmniRoute کی ایرر کلاس)؛ مفت متن چھوڑ دیا گیا ہے۔ پے لوڈ میں کبھی بھی ٹوکن، ریفریش ٹوکن یا اپ اسٹریم رسپانس باڈیز نہیں ہوتے ہیں۔

`token.refresh_failed` کی طرح، اس ایونٹ کا احاطہ `*` سبسکرپشن کے ذریعے نہیں کیا گیا ہے: ویب ہک اسے صرف اس وقت وصول کرتا ہے جب اس کی ایونٹ کی فہرست میں `connection.auth_failed` کا نام آتا ہے۔

## فن تعمیر

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

کارکن Node.js سرور کے ساتھ شروع ہوتا ہے اور دوبارہ شروع کرنے کے بعد زیر التواء ترسیل دوبارہ شروع کرتا ہے۔ ہر قطار والی ڈیلیوری تمام کوششوں پر ایک ہی `X-Webhook-Id` رکھتی ہے۔ وصول کنندہ کے درخواست قبول کرنے کے بعد دوبارہ شروع کرنا اور SQLite ریکارڈ کرنے سے پہلے نتیجہ ڈپلیکیٹ کا سبب بن سکتا ہے۔ وصول کنندگان ID کو نقل کرنے کے لیے استعمال کر سکتے ہیں۔

## HMAC دستخط

جب کسی ویب ہک کے پاس `secret` ہو، تو OmniRoute JSON باڈی پر دستخط کرتا ہے اور یہ بھیجتا ہے:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ہیڈر کے نام `X-Webhook-*` سابقہ استعمال کرتے ہیں (`X-OmniRoute-*` نہیں)۔ دستخط کی قدر `sha256=<hex>` ہے — مکمل سابقے کی تصدیق کریں۔

اگر `createWebhook` کو secret کے بغیر کال کیا جائے، تو DB ماڈیول ایک secret (`whsec_<48 hex>`) تیار کرتا ہے، اس لیے بطور ڈیفالٹ تمام ویب ہکس پر دستخط ہوتے ہیں۔

### وصول کنندہ پر تصدیق کرنا

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

کسی بھی JSON پارسنگ سے پہلے، ہمیشہ **خام** درخواست باڈی کے مقابلے میں تصدیق کریں۔

## دوبارہ کوشش کریں اور ناکامی کی پالیسی

قطار میں ڈلیوری درج ذیل پالیسی کا استعمال کرتی ہے:

- 10 سیکنڈ ٹائم آؤٹ فی کوشش (`AbortController`)۔
- HTTP 2xx کامیابی کے طور پر شمار ہوتا ہے۔
- HTTP 4xx اور بلاک شدہ منزلیں دوبارہ کوشش کے بغیر ناکام ہوجاتی ہیں۔ ری ڈائریکٹ ہر ہاپ پر آؤٹ باؤنڈ URL گارڈ کے ذریعے چیک کیا جاتا ہے۔
- HTTP 5xx اور نیٹ ورک کی خرابیوں کو ایکسپونینشل بیک آف کے ساتھ دوبارہ آزمایا جاتا ہے: `2^attempt * 1000 ms` (1s، 2s، 4s)۔
- چار کوششوں کے بعد، ڈیلیوری کو ناکام کے طور پر ریکارڈ کیا جاتا ہے۔
- ہر ڈیلیوری `last_triggered_at`, `last_status` اپ ڈیٹ کرتی ہے اور یا تو `failure_count` ری سیٹ کرتی ہے یا انکریمنٹ کرتی ہے۔
- `failure_count >= 10` کے ساتھ ایک ویب ہک خود بخود غیر فعال ہو جاتا ہے۔

## ڈیٹا بیس

جدول `webhooks` (ہجرت `011_webhooks.sql`):

| کالم                | قسم     | نوٹس                                                 |
| ------------------- | ------- | ---------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                 |
| `url`               | TEXT    | منزل URL                                             |
| `events`            | TEXT    | JSON صف؛ پہلے سے طے شدہ `["*"]`                      |
| `secret`            | TEXT    | HMAC راز (اگر نہیں دیا گیا تو خود کار طریقے سے تیار) |
| `enabled`           | INT     | 0/1 پہلے سے طے شدہ 1                                 |
| `description`       | TEXT    | اختیاری انسانی لیبل                                  |
| `created_at`        | TEXT    | `datetime('now')`                                    |
| `last_triggered_at` | TEXT    | ترسیل کی ہر کوشش پر اپ ڈیٹ                           |
| `last_status`       | INT     | آخری کوشش کی HTTP حیثیت (0 = نیٹ ورک)                |
| `failure_count`     | INT     | کامیابی پر 0، ناکامی پر + 1 پر سیٹ کرتا ہے۔          |

ڈیلیوری کی سرگزشت وقف شدہ `webhook_deliveries` ٹیبل (مائیگریشن `069_webhook_deliveries.sql`) میں برقرار رہتی ہے جب کوئی ڈیلیوری حتمی نتیجے تک پہنچ جاتی ہے، `webhooks` قطار میں مجموعی کاؤنٹرز کے علاوہ۔ `webhook_delivery_queue` ٹیبل زیر التواء پے لوڈز، کوششوں کی گنتی اور مکمل ہونے تک دوبارہ کوشش کے نظام الاوقات کو اسٹور کرتا ہے۔ قسم کا میٹا ڈیٹا (Slack / Discord / Telegram / کسٹم پے لوڈ ٹرانسفارمرز) `070_webhooks_kind_metadata.sql` کے ذریعہ شامل کیا گیا تھا۔

## REST API

تمام اینڈ پوائنٹس کے لیے مینجمنٹ توثیق (`requireManagementAuth`) درکار ہے۔

| اینڈ پوائنٹ                     | طریقہ  | تفصیل                                      |
| ------------------------------- | ------ | ------------------------------------------ |
| `/api/webhooks`                 | GET    | webhooks کی فہرست (راز چھپائے ہوئے)        |
| `/api/webhooks`                 | POST   | webhook بنائیں                             |
| `/api/webhooks/[id]`            | GET    | webhook کی تفصیل (مکمل راز)                |
| `/api/webhooks/[id]`            | PUT    | فیلڈز اپ ڈیٹ کریں                          |
| `/api/webhooks/[id]`            | DELETE | ہٹائیں                                     |
| `/api/webhooks/[id]/test`       | POST   | ایک `test.ping` چلائیں (دوبارہ کوشش نہیں)  |
| `/api/webhooks/[id]/deliveries` | GET    | ایک webhook کے لیے حالیہ ڈیلیوری کی کوششیں |
| `/api/webhooks/validate-url`    | POST   | پیشگی URL توثیق (SSRF تحفظ)                |

`GET /api/webhooks` راز کو `<first 10 chars>...` کی شکل میں چھپاتا ہے تاکہ فہرست والے
صفحات پر اس کے افشا ہونے سے بچا جا سکے۔ جب آپ کو واقعی راز درکار ہو تو `[id]` والا GET استعمال کریں۔

### webhook بنائیں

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

اگر `secret` شامل نہ کیا جائے تو سرور ایک `whsec_<hex>` راز تیار کرتا ہے اور اسے
جواب میں واپس کر دیتا ہے۔

### webhook کی جانچ کریں

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` واپس کرتا ہے۔ دوبارہ کوئی کوشش نہیں کی جاتی — یہ فوری طور پر
اس بات کی توثیق کرنے کے لیے مفید ہے کہ وصول کنندہ پے لوڈ اور دستخط قبول کرتا ہے۔

## ڈیش بورڈ

`/dashboard/webhooks` پر موجود ڈیش بورڈ صفحہ (دیکھیں
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) درج ذیل سہولیات فراہم کرتا ہے:

- ایونٹ پکر کے ساتھ ویب ہُکس بنانا/ترمیم کرنا
- `enabled`، `failure_count`، اور `last_status` کی بنیاد پر اسٹیٹس اشارہ (فعال / غیرفعال / خرابی کا شکار)
- ایک کلک سے آزمائشی ڈیلیوری
- دستی طور پر فعال/غیرفعال کرنے کا ٹوگل

## پے لوڈ کی مثالیں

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
    "message": "OmniRoute سے آزمائشی ویب ہُک ڈیلیوری",
    "webhookId": "<uuid>"
  }
}
```

غیر `test.ping` ایونٹس کے فیلڈ اسٹرکچرز کی تعریف انہیں خارج کرنے والی کال سائٹس کے ذریعے ہوتی ہے؛ `data` آبجیکٹ کو فارورڈ کمپیٹیبل سمجھیں (فیلڈز شامل کریں، ان کی عدم موجودگی پر انحصار نہ کریں)۔

## بہترین طریقۂ کار

- **ہر ڈیلیوری پر خام باڈی کے مقابلے میں دستخط کی توثیق کریں** — یہ ایسے کسی بھی شخص کی جعلی POST درخواستوں کو روکتا ہے جو آپ کے ویب ہُک URL کا اندازہ لگا لے۔
- **تقریباً 5 سیکنڈ کے اندر 2xx جواب دیں** — ڈسپیچر 10 s پر ٹائم آؤٹ ہو جاتا ہے۔ سست ریسیورز دوبارہ کوششوں کو استعمال کریں گے اور `failure_count` میں اضافہ کریں گے۔
- **ہینڈلرز کو آئیڈیم پوٹنٹ بنائیں** — دوبارہ کوششوں اور کم از کم ایک بار ڈیلیوری کی سیمینٹکس کا مطلب ہے کہ نقلیں ممکن ہیں۔
- **کم سے کم سبسکرائب کریں** — صرف انہی ایونٹس کو درج کریں جنہیں آپ واقعی استعمال کرتے ہیں؛ `"*"` ایسے ریسیورز پر لاگت بڑھائے گا جنہیں آپ کنٹرول نہیں کرتے۔
- **`failure_count` کی نگرانی کریں** — مسلسل 10 ناکامیوں پر اینڈ پوائنٹس خودکار طور پر غیرفعال ہو جاتے ہیں؛ ریسیور درست کرنے کے بعد `enabled: true` کے ساتھ `PUT /api/webhooks/[id]` کال کرکے اسے ری سیٹ کریں۔
- **سیکرٹس کو وقتاً فوقتاً تبدیل کریں** — ایک نیا `secret` بذریعہ `PUT` سیٹ کریں، نئی ویلیو ریسیور پر ڈیپلائے کریں، اور ٹیسٹ اینڈ پوائنٹ کے ذریعے تصدیق کریں۔

## مزید دیکھیں

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — مکمل مینجمنٹ API سرفیس
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` کے ذریعے ظاہر ہونے والی پرووائیڈر ناکامیوں کے پس منظر میں سرکٹ بریکر / کول ڈاؤن سیمینٹکس
- ماخذ: `src/lib/webhookDispatcher.ts`، `src/lib/db/webhooks.ts`
