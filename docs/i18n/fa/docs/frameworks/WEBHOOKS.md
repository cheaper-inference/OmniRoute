# Webhooks (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **منبع حقیقت:** `src/lib/webhookDispatcher.ts`، `src/lib/db/webhooks.ts`، `src/app/api/webhooks/`

OmniRoute می تواند وب هوک های HTTP را در رویدادهای پلت فرم شلیک کند. از آنها برای ادغام با Slack، PagerDuty، Datadog، خدمات هشدار داخلی یا هر گیرنده HTTP استفاده کنید.

توزیعکننده هر تحویل را با HMAC-SHA256 امضا میکند، خطاهای گذرا را مجدداً امتحان میکند، سلامت تحویل را در هر وبقلاب ردیابی میکند، و نقاط پایانی را که مدام با شکست مواجه میشوند، بهطور خودکار غیرفعال میکند.

## رویدادهای پشتیبانی شده

نوع `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) رویدادهای پشتیبانی شده را تعریف می کند:

| رویداد                    | آتش سوزی زمانی که                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `request.completed`       | یک درخواست پروکسی با موفقیت تکمیل شد                                                           |
| `request.failed`          | یک درخواست پروکسی بعد از همه retries/fallback با شکست مواجه می شود                             |
| `quota.exceeded`          | یک کلید API از آستانه budget/quota عبور می کند                                                 |
| `proxy.set_aside`         | یک عضو استخر پروکسی پس از امتناع های مکرر کنار گذاشته می شود (فقط انتقال)                      |
| `proxy.pool.exhausted`    | هر عضوی از محدوده استخر پروکسی کنار گذاشته می شود                                              |
| `provider.reset_redeemed` | بازنشانیهای بانکی با اعمال خودکار اعتبار بازنشانی یا بازنشانی جلسه هفتگی Claude را بازخرید کرد |
| `provider.exhausted`      | هر حساب یک ارائه دهنده در حال خنک شدن است (حداکثر هر ارائه دهنده هر 10 دقیقه یک بار)           |
| `connection.auth_failed`  | یک حساب احراز هویت نشد یا نیاز به احراز هویت مجدد دارد (اشتراک صریح لازم است)                  |
| `token.refresh_failed`    | بازخوانی رمز OAuth برای اتصال ارائه دهنده ناموفق است (اشتراک صریح لازم است)                    |
| `test.ping`               | رویداد مصنوعی که توسط نقطه پایانی آزمون استفاده میشود                                          |

اشتراکها `"*"` برای رویدادهای استاندارد میپذیرند. `"token.refresh_failed"` به صراحت اضافه کنید تا هشدارهای تازه سازی OAuth را دریافت کنید، از جمله هنگام اشتراک با `"*"`. هشدارهای تازه سازی ارائه دهنده، اتصال ID و طبقه بندی `refresh_failed` ثابت را حمل می کنند. اعتبارنامه ها و جزئیات خطای بالادستی مستثنی هستند.

> توجه: توزیع کننده API سیمی است، اما سایت های فراخوان تولید برای برخی از رویدادهای غیر `test.ping` هنوز در حال فرود هستند. `grep dispatchEvent` را بررسی کنید تا ببینید کدام مسیرها در حال حاضر توزیع کننده را در نسخه شما فراخوانی می کنند.

### `connection.auth_failed`

یک حساب (اتصال) یک مجموعه ارائه دهنده را نام می برد که احراز هویت ناموفق بود، بنابراین یک اپراتور از ورود باطل شده مطلع می شود در حالی که روتر به سرویس گیرندگان از حساب های دیگر ادامه می دهد. دو منبع آن را ارسال می کنند:

- `stage: "request"`: یک درخواست زنده حکم تأیید 401/403 را برای این حساب دریافت کرد و روتر به کار خود ادامه داد. حداکثر هر 10 دقیقه یک بار برای هر حساب. درخواستی که توکن آن به موقع رفرش شد و تلاش مجدد آن با موفقیت انجام شد، چیزی ارسال نمی کند.
- `needsReauth: true`: وضعیت اکانت به `expired` منتقل شد (یک نشانه بازخوانی رد شده، یک نشانه بازخوانی از دست رفته، یک ورود به سیستم لغو شده). یک بار در هر قسمت ارسال می شود، هرگز فریب نمی خورد. هنگامی که یک درخواست زنده حساب و `"refresh"` را برای بازخوانی پسزمینه و بررسی سلامت پارک میکند، `stage` `"request"` است. ارائه دهنده بازنشسته گزارش نشده است.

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

`account` نام نمایشی اتصال یا ایمیل پوشانده شده آن است. `code` یک کد ماشین کوتاه (یک کد خطای بالادستی یا کلاس خطای OmniRoute) است. متن آزاد حذف شده است. محموله هرگز توکنها، توکنهای تازهسازی یا بدنههای پاسخ بالادستی را حمل نمیکند.

مانند `token.refresh_failed`، این رویداد تحت پوشش اشتراک `*` نیست: یک وب هوک تنها زمانی آن را دریافت میکند که فهرست رویداد آن `connection.auth_failed` را نامگذاری کند.

## معماری

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

کارگر با سرور Node.js شروع به کار می کند و پس از راه اندازی مجدد تحویل های معلق را از سر می گیرد. هر تحویل در صف در تمام تلاشها همان `X-Webhook-Id` را دارد. راه اندازی مجدد پس از پذیرش درخواست توسط گیرنده و قبل از ثبت SQLite نتیجه می تواند باعث تکرار شود. گیرنده ها می توانند از ID برای کپی کردن استفاده کنند.

## امضای HMAC

وقتی یک وبهوک دارای `secret` باشد، OmniRoute بدنه JSON را امضا میکند و موارد زیر را میفرستد:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> نام هدرها از پیشوند `X-Webhook-*` استفاده میکنند (نه `X-OmniRoute-*`). مقدار امضا
> بهشکل `sha256=<hex>` است — کل پیشوند را اعتبارسنجی کنید.

اگر `createWebhook` بدون secret فراخوانی شود، ماژول DB یک secret تولید میکند
(`whsec_<48 hex>`)؛ بنابراین همه وبهوکها بهطور پیشفرض امضا میشوند.

### اعتبارسنجی در دریافتکننده

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

همیشه پیش از هرگونه تجزیه JSON، اعتبارسنجی را در برابر بدنه **خام** درخواست انجام دهید.

## سیاست تلاش مجدد و شکست

تحویل در صف از خط مشی زیر استفاده می کند:

- 10 ثانیه تایم اوت در هر تلاش (`AbortController`).
- HTTP 2xx موفقیت محسوب می شود.
- HTTP 4xx و مقصدهای مسدود شده بدون تلاش مجدد با شکست مواجه می شوند. تغییر مسیرها توسط محافظ URL خروجی در هر پرش بررسی می شود.
- HTTP 5xx و خطاهای شبکه با backoff تصاعدی دوباره امتحان می شوند: `2^attempt * 1000 ms` (1s, 2s, 4s).
- پس از چهار بار تلاش، تحویل به عنوان ناموفق ثبت می شود.
- هر تحویل `last_triggered_at`، `last_status` را به روز می کند و `failure_count` را بازنشانی یا افزایش می دهد.
- یک وب هوک با `failure_count >= 10` به طور خودکار غیرفعال می شود.

## پایگاه داده

جدول `webhooks` (مهاجرت `011_webhooks.sql`):

| ستون                | تایپ کنید | یادداشت ها                                                |
| ------------------- | --------- | --------------------------------------------------------- |
| `id`                | TEXT PK   | UUID                                                      |
| `url`               | TEXT      | مقصد URL                                                  |
| `events`            | TEXT      | آرایه JSON ; پیش فرض `["*"]`                              |
| `secret`            | TEXT      | مخفی HMAC (در صورت عدم ارائه به صورت خودکار تولید می شود) |
| `enabled`           | INT       | 0/1; پیش فرض 1 است                                        |
| `description`       | TEXT      | برچسب انسانی اختیاری                                      |
| `created_at`        | TEXT      | `datetime('now')`                                         |
| `last_triggered_at` | TEXT      | در هر تلاش برای تحویل به روز می شود                       |
| `last_status`       | INT       | وضعیت HTTP آخرین تلاش (0 شبکه = )                         |
| `failure_count`     | INT       | در صورت موفقیت به 0 بازنشانی می شود، در صورت شکست + 1     |

تاریخچه تحویل در جدول اختصاصی `webhook_deliveries` (مهاجرت `069_webhook_deliveries.sql`) باقی میماند که یک تحویل به نتیجه نهایی میرسد، علاوه بر شمارندههای کل در ردیف `webhooks`. جدول `webhook_delivery_queue` محمولههای معلق، تعداد تلاشها و برنامههای امتحان مجدد را تا زمان تکمیل ذخیره میکند. فراداده نوع (Slack / Discord / Telegram / ترانسفورماتورهای بار سفارشی) توسط `070_webhooks_kind_metadata.sql` اضافه شد.

## API مبتنی بر REST

همه endpointها به احراز هویت مدیریتی (`requireManagementAuth`) نیاز دارند.

| Endpoint                        | متد    | توضیحات                                        |
| ------------------------------- | ------ | ---------------------------------------------- |
| `/api/webhooks`                 | GET    | فهرست وبهوکها (کلیدهای محرمانه پوشانده میشوند) |
| `/api/webhooks`                 | POST   | ایجاد وبهوک                                    |
| `/api/webhooks/[id]`            | GET    | جزئیات وبهوک (کلید محرمانه کامل)               |
| `/api/webhooks/[id]`            | PUT    | بهروزرسانی فیلدها                              |
| `/api/webhooks/[id]`            | DELETE | حذف                                            |
| `/api/webhooks/[id]/test`       | POST   | ارسال یک `test.ping` (بدون تلاش مجدد)          |
| `/api/webhooks/[id]/deliveries` | GET    | تلاشهای اخیر تحویل برای یک وبهوک               |
| `/api/webhooks/validate-url`    | POST   | اعتبارسنجی URL پیش از ارسال (محافظ SSRF)       |

`GET /api/webhooks` برای جلوگیری از افشای کلید محرمانه در صفحات فهرست،
آن را بهشکل `<first 10 chars>...` میپوشاند. هنگامی که واقعاً به کلید محرمانه
نیاز دارید، از درخواست GET مربوط به `[id]` استفاده کنید.

### ایجاد وبهوک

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

اگر `secret` حذف شود، سرور یک کلید محرمانه با قالب `whsec_<hex>` تولید میکند و
آن را در پاسخ برمیگرداند.

### آزمایش وبهوک

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

مقدار `{ delivered, status, error }` را برمیگرداند. هیچ تلاش مجددی انجام نمیشود — این قابلیت برای
اعتبارسنجی سریع پذیرش payload و امضا توسط گیرنده مفید است.

## داشبورد

صفحهٔ داشبورد در `/dashboard/webhooks` (رجوع کنید به
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) امکانات زیر را فراهم میکند:

- ایجاد/ویرایش وبهوکها با انتخابگر رویداد
- نشانگر وضعیت (فعال / غیرفعال / خطادار) بر اساس `enabled`،
  `failure_count` و `last_status`
- ارسال آزمایشی با یک کلیک
- کلید تغییر وضعیت دستی برای فعال/غیرفعالکردن

## نمونههای Payload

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
    "message": "ارسال آزمایشی وبهوک از OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

ساختار فیلدهای رویدادهای غیر از `test.ping` توسط محلهای فراخوانیای که آنها را منتشر میکنند تعریف میشود؛ شیء `data` را سازگار با تغییرات آتی در نظر بگیرید (فیلد اضافه کنید و به نبود فیلدها متکی نباشید).

## بهترین شیوهها

- **امضای هر ارسال را اعتبارسنجی کنید** و آن را با بدنهٔ خام مطابقت دهید — این کار از POSTهای جعلشده توسط هر کسی که URL وبهوک شما را حدس بزند جلوگیری میکند.
- **ظرف حدود ۵ ثانیه با 2xx پاسخ دهید** — مهلت زمانی توزیعکننده ۱۰ ثانیه است. گیرندههای کند باعث مصرف تلاشهای مجدد و افزایش `failure_count` میشوند.
- **هندلرها را idempotent پیادهسازی کنید** — تلاشهای مجدد و معناشناسی تحویل حداقل یکباره به این معناست که امکان دریافت موارد تکراری وجود دارد.
- **اشتراکها را به حداقل برسانید** — فقط رویدادهایی را فهرست کنید که واقعاً مصرف میکنید؛ `"*"` هزینهٔ گیرندههایی را که کنترل نمیکنید افزایش میدهد.
- **`failure_count` را زیر نظر بگیرید** — endpointها پس از ۱۰ شکست متوالی بهطور خودکار غیرفعال میشوند؛ پس از رفع مشکل گیرنده، با فراخوانی `PUT /api/webhooks/[id]` و مقدار `enabled: true` آن را بازنشانی کنید.
- **secretها را بهصورت دورهای تعویض کنید** — یک `secret` جدید را با `PUT` تنظیم کنید، مقدار جدید را روی گیرنده مستقر کنید و از طریق endpoint آزمایشی صحت آن را تأیید کنید.

## همچنین ببینید

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — سطح کامل API مدیریت
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — معناشناسی circuit breaker / cooldown مربوط به شکستهای ارائهدهنده که از طریق `request.failed` نمایش داده میشوند
- منبع: `src/lib/webhookDispatcher.ts`، `src/lib/db/webhooks.ts`
