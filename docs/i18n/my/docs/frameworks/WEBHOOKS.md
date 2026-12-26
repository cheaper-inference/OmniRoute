# Webhooks (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **အမှန်တရားအရင်းအမြစ်-** `src/lib/webhookDispatcher.ts`၊ `src/lib/db/webhooks.ts`၊ `src/app/api/webhooks/`

OmniRoute ပလက်ဖောင်းဖြစ်ရပ်များပေါ်တွင် HTTP webhooks များကို ပစ်ခတ်နိုင်သည်။ Slack၊ PagerDuty၊ Datadog ၊ အတွင်းသတိပေးဝန်ဆောင်မှုများ သို့မဟုတ် HTTP လက်ခံသူတစ်ခုခုနှင့် ပေါင်းစပ်ရန် ၎င်းတို့ကို အသုံးပြုပါ။

ပေးပို့သူသည် ပေးပို့မှုတစ်ခုစီတိုင်းကို HMAC-SHA256 ဖြင့် အမှတ်အသားပြုပြီး၊ ယာယီကျရှုံးမှုများအပေါ် ထပ်မံကြိုးစားခြင်း၊ webhook တစ်ခုလျှင် ပေးပို့မှုကျန်းမာရေးကို ခြေရာခံကာ မပြတ်လပ်သော အဆုံးမှတ်များကို အလိုအလျောက်ပိတ်ပေးသည်။

## ထောက်ခံပွဲများ

`WebhookEvent` အမျိုးအစား (`src/lib/webhooks/eventDescriptions.ts`) သည် ပံ့ပိုးထားသော ဖြစ်ရပ်များကို သတ်မှတ်သည်-

| ပွဲ                       | မီးလောင်လိုက်တာ                                                                                                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | ပရောက်စီတောင်းဆိုမှုတစ်ခု အောင်မြင်စွာပြီးမြောက်သည်။                                                                                                                    |
| `request.failed`          | retries/fallback အားလုံးပြီးနောက် proxyed တောင်းဆိုမှု မအောင်မြင်ပါ။                                                                                                    |
| `quota.exceeded`          | API သော့တစ်ခုသည် budget/quota သတ်မှတ်ချက်တစ်ခုကို ဖြတ်သွားသည်                                                                                                           |
| `proxy.set_aside`         | ထပ်ခါတလဲလဲ ငြင်းဆိုမှုများ ပြုလုပ်ပြီးနောက်တွင် ပရောက်စီပူးလ်အဖွဲ့ဝင်ကို ဘေးဖယ်ထားပါသည် (အကူးအပြောင်းအတွက်သာ)                                                           |
| `proxy.pool.exhausted`    | proxy pool ၏ အဖွဲ့ဝင်တိုင်းကို ဘေးဖယ်ထားသည်။                                                                                                                            |
| `provider.reset_redeemed` | ဘဏ်စနစ်ဖြင့် ပြန်လည်သတ်မှတ်မှုများကို အလိုအလျောက်လျှောက်ထားပါက ခရက်ဒစ်ပြန်လည်သတ်မှတ်ခြင်း သို့မဟုတ် Claude အပတ်စဉ် စက်ရှင်ပြန်လည်သတ်မှတ်ခြင်းကို ကူပွန်ဖြင့် ထုတ်ယူသည်။ |
| `provider.exhausted`      | ဝန်ဆောင်မှုပေးသူ၏ အကောင့်တိုင်းသည် အေးနေပါသည် (10 မိနစ်တိုင်း ဝန်ဆောင်မှုပေးသူ တစ်ဦးလျှင် တစ်ကြိမ်)                                                                     |
| `connection.auth_failed`  | အကောင့်တစ်ခုသည် စစ်မှန်ကြောင်းအထောက်အထားပြခြင်း မအောင်မြင်ခဲ့ပါ သို့မဟုတ် ပြန်လည်စစ်မှန်ကြောင်းအထောက်အထား လိုအပ်သည် (ရှင်းလင်းပြတ်သားစွာ စာရင်းသွင်းရန်လိုအပ်သည်)       |
| `token.refresh_failed`    | ဝန်ဆောင်မှုပေးသူချိတ်ဆက်မှုအတွက် OAuth တိုကင်ပြန်လည်ဆန်းသစ်မှု မအောင်မြင်ပါ (ရှင်းလင်းစွာ စာရင်းသွင်းရန်လိုအပ်သည်)                                                      |
| `test.ping`               | စမ်းသပ်မှု အဆုံးမှတ်မှ အသုံးပြုသည့် ပေါင်းစပ်ဖြစ်ရပ်                                                                                                                    |

စာရင်းသွင်းမှုများသည် ပုံမှန်ဖြစ်ရပ်များအတွက် `"*"` လက်ခံသည်။ `"*"` ဖြင့် စာရင်းသွင်းသည့်အခါ အပါအဝင် OAuth ပြန်လည်ဆန်းသစ်မှုသတိပေးချက်များကို လက်ခံရရှိရန် `"token.refresh_failed"` အတိအလင်းထည့်ပါ။ ပြန်လည်ဆန်းသစ်ခြင်းသတိပေးချက်များသည် ဝန်ဆောင်မှုပေးသူ၊ ချိတ်ဆက်မှု ID နှင့် ပုံသေ `refresh_failed` အမျိုးအစားခွဲခြင်းကို သယ်ဆောင်သည်။ အထောက်အထားများနှင့် အထက်ရေစီးကြောင်း အမှားအယွင်း အသေးစိတ်အချက်အလက်များကို ဖယ်ထုတ်ထားသည်။

> မှတ်ချက်- dispatcher API သည် ကြိုးတပ်ထားသော်လည်း`test.ping` မဟုတ်သော ဖြစ်ရပ်အချို့အတွက် ထုတ်လုပ်ရေး ခေါ်ဆိုမှုဆိုက်များသည် ဆင်းသက်ဆဲဖြစ်သည်။ သင့်ထုတ်လွှတ်မှုတွင် ပေးပို့သူအား လက်ရှိတောင်းဆိုနေသည့် လမ်းကြောင်းများကို ကြည့်ရန် `grep dispatchEvent` စစ်ဆေးပါ။

### `connection.auth_failed`

အထောက်အထားစိစစ်ခြင်း မအောင်မြင်သော ဝန်ဆောင်မှုပေးသူပေါင်းစု၏ အကောင့်တစ်ခု (ချိတ်ဆက်မှု) ကို အမည်ပေးသည်၊ ထို့ကြောင့် router သည် အခြားအကောင့်များမှ သုံးစွဲသူများကို ဆက်လက်ဝန်ဆောင်မှုပေးနေချိန်တွင် အော်ပရေတာတစ်ခုမှ အကောင့်ဝင်ခြင်းအား ရုတ်သိမ်းလိုက်ခြင်းအကြောင်း လေ့လာပါသည်။ အရင်းအမြစ်နှစ်ခုက ပေးပို့သည်-

- `stage: "request"`: တိုက်ရိုက်တောင်းဆိုမှုတစ်ခုသည် ဤအကောင့်အတွက် 401/403 စစ်မှန်ကြောင်း စီရင်ချက်ရခဲ့ပြီး router သည် ဖွင့်ခဲ့သည်။ အကောင့်တစ်ခုလျှင် 10 မိနစ်တိုင်းတွင် အများဆုံးတစ်ကြိမ်။ တိုကင်ကို အချိန်မီ ပြန်လည်ဆန်းသစ်ပြီး ပြန်လည်ကြိုးစားမှု အောင်မြင်သွားသော တောင်းဆိုချက်သည် မည်သည့်အရာမှ မပေးပို့ပါ။
- `needsReauth: true`: အကောင့်၏ အခြေအနေကို `expired` သို့ ရွှေ့လိုက်သည် (ပယ်ချထားသော ပြန်လည်ဆန်းသစ်သည့် တိုကင်၊ ပျောက်ဆုံးနေသော ပြန်လည်ဆန်းသစ်သည့် တိုကင်၊ အကောင့်ကို ရုတ်သိမ်းလိုက်သည်)။ အပိုင်းတစ်ခုလျှင် တစ်ကြိမ် ပေးပို့သည်၊ ဘယ်တော့မှ မဖော်ပြပါနှင့်။ တိုက်ရိုက်တောင်းဆိုချက်တစ်ခုက အကောင့်ကိုရပ်ထားသည့်အခါ `stage` `"refresh"` နောက်ခံပြန်လည်ဆန်းသစ်ခြင်းနှင့် ကျန်းမာရေးစစ်ဆေးမှုများအတွက် `"request"` ဖြစ်သည်။ အငြိမ်းစားဝန်ဆောင်မှုပေးသူကို အစီရင်ခံမထားပါ။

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

`account` သည် ချိတ်ဆက်မှု၏ ဖော်ပြအမည် သို့မဟုတ် ၎င်း၏ မျက်နှာဖုံးစွပ်ထားသော အီးမေးလ်ဖြစ်သည်။ `code` သည် စက်ကုဒ်တို (ရေစီးကြောင်းအမှားကုဒ် သို့မဟုတ် OmniRoute's အမှားအတန်းအစား); အခမဲ့ စာသား ပြုတ်ကျသွားသည်။ payload သည် တိုကင်များ၊ တိုကင်များကို ပြန်လည်ဆန်းသစ်ခြင်း သို့မဟုတ် ရေစီးကြောင်းတုံ့ပြန်မှုကောင်များကို ဘယ်တော့မှ မသယ်ဆောင်ပါ။

`token.refresh_failed` ကဲ့သို့ပင်၊ ဤအစီအစဉ်ကို `*` စာရင်းသွင်းမှုဖြင့် အကျုံးမဝင်ပါ- webhook သည် ၎င်း၏ အစီအစဉ်စာရင်းတွင် `connection.auth_failed` အမည်ပေးမှသာ ၎င်းကို လက်ခံရရှိမည်ဖြစ်သည်။

## ဗိသုကာပညာ

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

အလုပ်သမားသည် Node.js ဆာဗာဖြင့် စတင်ပြီး ပြန်လည်စတင်ပြီးနောက် စောင့်ဆိုင်းနေသော ပို့ဆောင်မှုများကို ပြန်လည်လုပ်ဆောင်သည်။ စီတန်းထားသော ပို့ဆောင်မှုတစ်ခုစီသည် ကြိုးစားမှုအားလုံးတွင် တူညီသော `X-Webhook-Id` ကို သယ်ဆောင်သည်။ လက်ခံသူသည် တောင်းဆိုချက်ကို လက်ခံပြီးနောက် ပြန်လည်စတင်ခြင်းနှင့် SQLite မှတ်တမ်းမတင်မီ ရလဒ်သည် ပွားခြင်းကို ဖြစ်စေနိုင်သည်။ လက်ခံသူသည် ပွားရန် ID ကို သုံးနိုင်သည်။

## HMAC လက်မှတ်ထိုးခြင်း

Webhook တစ်ခုတွင် `secret` ရှိသည့်အခါ OmniRoute သည် JSON body ကို လက်မှတ်ထိုးပြီး အောက်ပါတို့ကို ပေးပို့သည်-

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Header အမည်များသည် `X-Webhook-*` prefix ကို အသုံးပြုသည် (`X-OmniRoute-*` မဟုတ်ပါ)။ Signature
> တန်ဖိုးမှာ `sha256=<hex>` ဖြစ်သည် — prefix အပြည့်အစုံကို စစ်ဆေးအတည်ပြုပါ။

Secret မပါဘဲ `createWebhook` ကို ခေါ်ယူပါက DB module က secret တစ်ခု
(`whsec_<48 hex>`) ကို ထုတ်ပေးသဖြင့် webhook အားလုံးကို မူလသတ်မှတ်ချက်အရ လက်မှတ်ထိုးထားသည်။

### လက်ခံသည့်စနစ်တွင် စစ်ဆေးအတည်ပြုခြင်း

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

JSON parsing မလုပ်မီ **မူရင်း** request body နှင့် အမြဲတမ်း စစ်ဆေးအတည်ပြုပါ။

## ထပ်ကြိုးစားပြီး ပျက်ကွက်မူဝါဒ

တန်းစီထားသော ပို့ဆောင်မှုများသည် အောက်ပါမူဝါဒကို အသုံးပြုသည်-

- ကြိုးစားမှုတစ်ခုလျှင် 10 စက္ကန့် အချိန်ကုန်သည် (`AbortController`)။
- HTTP 2xx ကို အောင်မြင်မှုအဖြစ် ရေတွက်သည်။
- HTTP 4xx နှင့် ပိတ်ဆို့ထားသည့်နေရာများကို ပြန်ကြိုးစားစရာမလိုဘဲ မအောင်မြင်ပါ။ ပြန်ညွှန်းချက်များကို ခုန်တစ်ခုစီတွင် အပြင်ဘက် URL အစောင့်က စစ်ဆေးသည်။
- HTTP 5xx နှင့် ကွန်ရက်အမှားအယွင်းများကို ထပ်ကိန်းပြန်ပိတ်ခြင်းဖြင့် `2^attempt * 1000 ms` (1s၊ 2s၊ 4s) ဖြင့် ပြန်ကြည့်ပါ။
- လေးကြိမ်ကြိုးစားပြီးနောက်၊ ပေးပို့မှုကို မအောင်မြင်ကြောင်း မှတ်တမ်းတင်ထားသည်။
- ပို့ဆောင်မှုတစ်ခုစီသည် `last_triggered_at`၊ `last_status` တို့ကို အပ်ဒိတ်လုပ်ကာ ပြန်လည်သတ်မှတ်ခြင်း သို့မဟုတ် `failure_count` တိုးခြင်းများ ပြုလုပ်သည်။
- `failure_count >= 10` ပါသော webhook ကို အလိုအလျောက် ပိတ်ထားသည်။

## ဒေတာဘေ့စ်

ဇယား `webhooks` (ရွှေ့ပြောင်းခြင်း `011_webhooks.sql`):

| ကော်လံ              | ရိုက်ပါ။ | မှတ်စုများ                                                    |
| ------------------- | -------- | ------------------------------------------------------------- |
| `id`                | TEXT PK  | UUID                                                          |
| `url`               | TEXT     | ဦးတည်ရာ URL                                                   |
| `events`            | TEXT     | JSON ခင်းကျင်းမှု; မူရင်း `["*"]`                             |
| `secret`            | TEXT     | HMAC လျှို့ဝှက် (မပေးပါက အလိုအလျောက်ထုတ်ပေးသည်)               |
| `enabled`           | INT      | 0/1; 1 သို့ ပုံသေသတ်မှတ်ထားသည်။                               |
| `description`       | TEXT     | ရွေးချယ်နိုင်သော လူသားတံဆိပ်                                  |
| `created_at`        | TEXT     | `datetime('now')`                                             |
| `last_triggered_at` | TEXT     | ပေးပို့ရန် ကြိုးစားမှုတိုင်းတွင် အပ်ဒိတ်လုပ်ထားသည်။           |
| `last_status`       | INT      | နောက်ဆုံးကြိုးစားမှု၏HTTP အခြေအနေ (0 = ကွန်ရက်)               |
| `failure_count`     | INT      | အောင်မြင်မှုတွင် 0 သို့ ပြန်လည်သတ်မှတ်သည်၊ ကျရှုံးမှုတွင် + 1 |

`webhooks` အတန်းရှိ အစုလိုက်ကောင်တာများအပြင် ပေးပို့မှုတစ်ခုနောက်ဆုံးရလဒ်ရောက်ရှိသည့်အခါ ပေးပို့မှုမှတ်တမ်းသည် သီးခြား `webhook_deliveries` ဇယား (migration `069_webhook_deliveries.sql`) တွင် ဆက်လက်ရှိနေပါသည်။ `webhook_delivery_queue` ဇယားသည် ဆိုင်းငံ့ပေးချေမှုများ၊ ကြိုးစားမှုရေတွက်မှုများနှင့် ပြီးစီးသည်အထိ ထပ်စမ်းကြည့်သည့်အချိန်ဇယားများကို သိမ်းဆည်းထားသည်။ အမျိုးအစား မက်တာဒေတာ (Slack / Discord / Telegram / စိတ်ကြိုက် payload ထရန်စဖော်မာများ) ကို `070_webhooks_kind_metadata.sql` မှ ထည့်ထားသည်။

## REST API

endpoint အားလုံးသည် စီမံခန့်ခွဲမှုဆိုင်ရာ authentication (`requireManagementAuth`) လိုအပ်သည်။

| Endpoint                        | Method | ဖော်ပြချက်                                                     |
| ------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/webhooks`                 | GET    | webhook များကို စာရင်းပြုစုရန် (secret များကို ဖုံးကွယ်ထားသည်) |
| `/api/webhooks`                 | POST   | webhook ဖန်တီးရန်                                              |
| `/api/webhooks/[id]`            | GET    | webhook အသေးစိတ် (secret အပြည့်အစုံ)                           |
| `/api/webhooks/[id]`            | PUT    | field များကို အပ်ဒိတ်လုပ်ရန်                                   |
| `/api/webhooks/[id]`            | DELETE | ဖယ်ရှားရန်                                                     |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` တစ်ခု ပေးပို့ရန် (ပြန်လည်ကြိုးစားမှုမရှိ)          |
| `/api/webhooks/[id]/deliveries` | GET    | webhook တစ်ခုအတွက် မကြာသေးမီ ပေးပို့ရန်ကြိုးစားမှုများ         |
| `/api/webhooks/validate-url`    | POST   | ကြိုတင် URL စစ်ဆေးအတည်ပြုမှု (SSRF ကာကွယ်မှု)                  |

`GET /api/webhooks` သည် စာရင်းစာမျက်နှာများတွင် ပေါက်ကြားခြင်းမှ ကာကွယ်ရန် secret ကို
`<first 10 chars>...` အဖြစ် ဖုံးကွယ်ထားသည်။ secret ကို အမှန်တကယ် လိုအပ်သည့်အခါ `[id]` GET ကို အသုံးပြုပါ။

### webhook ဖန်တီးခြင်း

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

`secret` ကို ချန်လှပ်ထားပါက server သည် `whsec_<hex>` secret တစ်ခုကို ထုတ်ပေးပြီး
response တွင် ပြန်ပေးသည်။

### webhook စမ်းသပ်ခြင်း

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ကို ပြန်ပေးသည်။ ပြန်လည်ကြိုးစားမှု မလုပ်ဆောင်ပါ — receiver က payload နှင့် signature ကို လက်ခံကြောင်း
လျင်မြန်စွာ စစ်ဆေးအတည်ပြုရန် အသုံးဝင်သည်။

## ဒက်ရှ်ဘုတ်

`/dashboard/webhooks` ရှိ ဒက်ရှ်ဘုတ်စာမျက်နှာ (`src/app/(dashboard)/dashboard/webhooks/page.tsx` ကိုကြည့်ပါ) တွင် အောက်ပါတို့ကို လုပ်ဆောင်နိုင်ပါသည်-

- အဖြစ်အပျက်ရွေးချယ်ကိရိယာဖြင့် webhooks များ ဖန်တီးခြင်း/တည်းဖြတ်ခြင်း
- `enabled`၊ `failure_count` နှင့် `last_status` တို့အပေါ် အခြေခံသည့် အခြေအနေညွှန်ပြချက် (အသုံးပြုနေ / အသုံးမပြု / အမှားဖြစ်)
- ကလစ်တစ်ချက်ဖြင့် စမ်းသပ်ပေးပို့ခြင်း
- ကိုယ်တိုင် ဖွင့်/ပိတ် ပြောင်းလဲနိုင်ခြင်း

## Payload နမူနာများ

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
    "message": "OmniRoute မှ စမ်းသပ် webhook ပေးပို့မှု",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` မဟုတ်သော အဖြစ်အပျက်များအတွက် field ပုံစံများကို ၎င်းတို့အား ထုတ်လွှတ်သည့် call site များက သတ်မှတ်ပါသည်။ `data` object ကို ရှေ့ဆက်သဟဇာတဖြစ်သည့်ပုံစံဖြင့် ကိုင်တွယ်ပါ (field များ ထပ်ထည့်နိုင်ပြီး၊ မပါဝင်ခြင်းအပေါ် မမှီခိုပါနှင့်)။

## အကောင်းဆုံး လုပ်ထုံးလုပ်နည်းများ

- **ပေးပို့မှုတိုင်းတွင် signature ကို အတည်ပြုပါ** — raw body နှင့် တိုက်စစ်ခြင်းဖြင့် သင်၏ webhook URL ကို ခန့်မှန်းသိရှိသူတိုင်းထံမှ အတုလုပ်ထားသော POST များကို ကာကွယ်ပေးသည်။
- **~5 စက္ကန့်အတွင်း 2xx ဖြင့် တုံ့ပြန်ပါ** — dispatcher သည် 10 s တွင် အချိန်ကုန်ဆုံးသည်။ နှေးကွေးသော လက်ခံစနစ်များကြောင့် ပြန်လည်ကြိုးစားမှုများ ကုန်ဆုံးပြီး `failure_count` မြင့်တက်လာမည်။
- **Handler များကို idempotent ဖြစ်အောင် ပြုလုပ်ပါ** — ပြန်လည်ကြိုးစားမှုများနှင့် အနည်းဆုံးတစ်ကြိမ် ပေးပို့သည့် semantics ကြောင့် ထပ်နေသော ပေးပို့မှုများ ဖြစ်နိုင်သည်။
- **လိုအပ်သလောက်သာ subscribe လုပ်ပါ** — သင် အမှန်တကယ် အသုံးပြုသော အဖြစ်အပျက်များကိုသာ စာရင်းပြုစုပါ။ `"*"` သည် သင်မထိန်းချုပ်သော လက်ခံစနစ်များအတွက် ကုန်ကျစရိတ် တိုးစေမည်။
- **`failure_count` ကို စောင့်ကြည့်ပါ** — ဆက်တိုက် 10 ကြိမ် မအောင်မြင်ပါက endpoint များကို အလိုအလျောက် ပိတ်မည်။ လက်ခံစနစ်ကို ပြင်ဆင်ပြီးနောက် `enabled: true` ဖြင့် `PUT /api/webhooks/[id]` ကို ခေါ်၍ ပြန်လည်သတ်မှတ်ပါ။
- **Secret များကို အခါအားလျော်စွာ လဲလှယ်ပါ** — `secret` အသစ်ကို `PUT` လုပ်ပါ၊ တန်ဖိုးအသစ်ကို လက်ခံစနစ်သို့ deploy လုပ်ပြီး test endpoint မှတစ်ဆင့် အတည်ပြုပါ။

## ထပ်မံကြည့်ရှုရန်

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — စီမံခန့်ခွဲမှု API မျက်နှာပြင် အပြည့်အစုံ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` မှတစ်ဆင့် ဖော်ပြသည့် provider ပျက်ကွက်မှုများ၏ နောက်ကွယ်ရှိ circuit breaker / cooldown semantics
- Source: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
