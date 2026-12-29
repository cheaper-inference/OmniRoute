# Webhooks (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **ସତ୍ୟର ଉତ୍ସ:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute ପ୍ଲାଟଫର୍ମ ଇଭେଣ୍ଟରେ HTTP ୱେବହକ୍ସକୁ ଅଗ୍ନି ଦେଇପାରେ। Slack, PagerDuty, Datadog, ଆଭ୍ୟନ୍ତରୀଣ ସତର୍କତା ସେବା କିମ୍ବା ଯେକ any ଣସି HTTP ରିସିଭର୍ ସହିତ ଏକୀଭୂତ ହେବା ପାଇଁ ସେମାନଙ୍କୁ ବ୍ୟବହାର କରନ୍ତୁ।

ଡିସପେକ୍ଟର ପ୍ରତ୍ୟେକ ବିତରଣକୁ HMAC-SHA256 ସହିତ ଦସ୍ତଖତ କରେ, କ୍ଷଣସ୍ଥାୟୀ ବିଫଳତା ଉପରେ ପୁନ ries ଚେଷ୍ଟା କରେ, ୱେବହୋକ୍ ପ୍ରତି ଡେଲିଭରି ସ୍ health ାସ୍ଥ୍ୟକୁ ଟ୍ରାକ୍ କରେ, ଏବଂ ଶେଷ ପଏଣ୍ଟଗୁଡ଼ିକୁ ଅଟୋ-ଅକ୍ଷମ କରେ ଯାହା ବିଫଳ ହୁଏ।

## ସମର୍ଥିତ ଇଭେଣ୍ଟଗୁଡିକ।

`WebhookEvent` ପ୍ରକାର (`src/lib/webhooks/eventDescriptions.ts`) ସମର୍ଥିତ ଘଟଣାଗୁଡ଼ିକୁ ବ୍ୟାଖ୍ୟା କରେ:

| ଘଟଣା                      | କେତେବେଳେ ଅଗ୍ନିକାଣ୍ଡ।                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `request.completed`       | ଏକ ପ୍ରକ୍ସିଡ୍ ଅନୁରୋଧ ସଫଳତାର ସହିତ ସମାପ୍ତ ହୁଏ।                                                               |
| `request.failed`          | ସମସ୍ତ retries/fallback ପରେ ଏକ ପ୍ରକ୍ସିଡ୍ ଅନୁରୋଧ ବିଫଳ ହୁଏ।                                                  |
| `quota.exceeded`          | ଏକ API କି ଏକ budget/quota ସୀମା ଅତିକ୍ରମ କରେ।                                                               |
| `proxy.set_aside`         | ବାରମ୍ବାର ପ୍ରତ୍ୟାଖ୍ୟାନ ପରେ କେବଳ ଏକ ପ୍ରକ୍ସି ପୁଲ୍ ସଦସ୍ୟଙ୍କୁ ପୃଥକ କରାଯାଇଛି।                                   |
| `proxy.pool.exhausted`    | ଏକ ପ୍ରକ୍ସି ପୁଲ୍ ପରିସରର ପ୍ରତ୍ୟେକ ସଦସ୍ୟଙ୍କୁ ପୃଥକ କରାଯାଇଛି।                                                  |
| `provider.reset_redeemed` | ବ୍ୟାଙ୍କ-ରିସେଟଗୁଡିକ ଅଟୋ-ପ୍ରୟୋଗ କରନ୍ତୁ ଏକ ପୁନ et ସେଟ୍ କ୍ରେଡିଟ୍ କିମ୍ବା Claude ସାପ୍ତାହିକ ଅଧିବେଶନ ପୁନ et ସେଟ୍। |
| `provider.exhausted`      | ଏକ ପ୍ରଦାନକାରୀଙ୍କର ପ୍ରତ୍ୟେକ ଆକାଉଣ୍ଟ୍ ଥଣ୍ଡା ହେଉଛି (ପ୍ରତି 10 ମିନିଟରେ ପ୍ରତି ପ୍ରଦାନକାରୀ ଥରେ)                   |
| `connection.auth_failed`  | ଗୋଟିଏ ଖାତା ପ୍ରାମାଣିକିକରଣରେ ବିଫଳ ହେଲା କିମ୍ବା ପୁନ - ପ୍ରାମାଣିକରଣ ଆବଶ୍ୟକ କରେ (ସ୍ପଷ୍ଟ ସଦସ୍ୟତା ଆବଶ୍ୟକ)          |
| `token.refresh_failed`    | ଏକ ପ୍ରଦାନକାରୀ ସଂଯୋଗ ପାଇଁ ଏକ OAuth ଟୋକେନ୍ ସତେଜ ବିଫଳ ହୁଏ (ସ୍ପଷ୍ଟ ସଦସ୍ୟତା ଆବଶ୍ୟକ)                            |
| `test.ping`               | ପରୀକ୍ଷା ଶେଷ ପଏଣ୍ଟ ଦ୍ୱାରା ବ୍ୟବହୃତ ସିନ୍ଥେଟିକ୍ ଇଭେଣ୍ଟ।                                                       |

ମାନକ ଘଟଣାଗୁଡ଼ିକ ପାଇଁ ସଦସ୍ୟତା `"*"` ଗ୍ରହଣ କରେ। `"*"` ସହିତ ସବସ୍କ୍ରିପସନ୍ କରିବା ସହିତ OAuth ସତେଜ ଆଲର୍ଟ ଗ୍ରହଣ କରିବାକୁ `"token.refresh_failed"` ସ୍ପଷ୍ଟ ଭାବରେ ଯୋଡନ୍ତୁ। ସତେଜ ଆଲର୍ଟ ପ୍ରଦାନକାରୀ, ସଂଯୋଗ ID ଏବଂ ସ୍ଥିର `refresh_failed` ଶ୍ରେଣୀକରଣ ବହନ କରେ। ପରିଚୟପତ୍ର ଏବଂ ଅପଷ୍ଟ୍ରିମ ତ୍ରୁଟି ବିବରଣୀକୁ ବାଦ ଦିଆଯାଇଛି।

> ଟିପନ୍ତୁ: ଡିସପେକ୍ଟର API ତାରଯୁକ୍ତ, କିନ୍ତୁ କିଛି ଅଣ-`test.ping` ଇଭେଣ୍ଟ ପାଇଁ ଉତ୍ପାଦନ କଲ୍ ସାଇଟ୍ ଅବତରଣ କରୁଛି। ଆପଣଙ୍କ ପ୍ରକାଶନରେ କେଉଁ ପଥଗୁଡିକ ବର୍ତ୍ତମାନ ପ୍ରେରଣକର୍ତ୍ତାଙ୍କୁ ଆହ୍ .ାନ କରିବାକୁ `grep dispatchEvent` ଯାଞ୍ଚ କରନ୍ତୁ।

### `connection.auth_failed`

ଏକ ପ୍ରଦାନକାରୀ ପୁଲ୍ର ଗୋଟିଏ ଆକାଉଣ୍ଟ୍ (ସଂଯୋଗ) ନାମକରଣ କରେ ଯାହା ପ୍ରାମାଣିକିକରଣରେ ବିଫଳ ହେଲା, ତେଣୁ ଏକ ଅପରେଟର ଏକ ପ୍ରତ୍ୟାହାର ହୋଇଥିବା ଲଗଇନ୍ ବିଷୟରେ ଜାଣେ ଯେତେବେଳେ ରାଉଟର ଅନ୍ୟ ଆକାଉଣ୍ଟରୁ ଗ୍ରାହକମାନଙ୍କୁ ସେବା ଜାରି ରଖେ। ଦୁଇଟି ଉତ୍ସ ଏହାକୁ ପଠାଏ:

- `stage: "request"`: ଏହି ଆକାଉଣ୍ଟ୍ ପାଇଁ ଏକ ଲାଇଭ୍ ଅନୁରୋଧ ଏକ 401/403 auth ରାୟ ପାଇଲା ଏବଂ ରାଉଟର ଆଗକୁ ବ .ିଲା। ପ୍ରତି 10 ମିନିଟରେ ପ୍ରତି ଆକାଉଣ୍ଟରେ ଥରେ। ଏକ ଅନୁରୋଧ ଯାହାର ଟୋକନ୍ ସମୟ ସମୟରେ ସତେଜ ହୋଇଥିଲା ଏବଂ ଯାହାର ପୁନ ry ଚେଷ୍ଟା ସଫଳ ହେଲା କିଛି ପଠାଏ ନାହିଁ।
- `needsReauth: true`: ଖାତାର ସ୍ଥିତି `expired` କୁ ଘୁଞ୍ଚିଗଲା (ଏକ ପ୍ରତ୍ୟାଖ୍ୟାନ ସତେଜ ଟୋକେନ୍, ଏକ ନିଖୋଜ ସତେଜ ଟୋକେନ୍, ପ୍ରତ୍ୟାହାର ହୋଇଥିବା ଲଗଇନ୍)। ପ୍ରତି ଏପିସୋଡରେ ଥରେ ପଠାଯାଏ, କେବେ ବି କଟାଯାଇ ନାହିଁ; `stage` ହେଉଛି `"request"` ଯେତେବେଳେ ଏକ ଲାଇଭ୍ ଅନୁରୋଧ ଖାତା ଏବଂ ପୃଷ୍ଠଭୂମି ସତେଜ ଏବଂ ସ୍ୱାସ୍ଥ୍ୟ ଯାଞ୍ଚ ପାଇଁ `"refresh"` ପାର୍କ କରେ। ଜଣେ ଅବସରପ୍ରାପ୍ତ ପ୍ରଦାନକାରୀ ରିପୋର୍ଟ କରାଯାଇ ନାହିଁ।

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

`account` ହେଉଛି ସଂଯୋଗର ପ୍ରଦର୍ଶନ ନାମ, କିମ୍ବା ଏହାର ମାସ୍କେଡ୍ ଇମେଲ୍। `code` ହେଉଛି ଏକ କ୍ଷୁଦ୍ର ମେସିନ୍ କୋଡ୍ (ଏକ ଅପଷ୍ଟ୍ରିମ୍ ତ୍ରୁଟି କୋଡ୍ କିମ୍ବା OmniRoute ର ତ୍ରୁଟି ଶ୍ରେଣୀ); ମାଗଣା ପାଠ ଡ୍ରପ୍ ହୋଇଛି। ପେଲୋଡ୍ କଦାପି ଟୋକେନ୍, ସତେଜ ଟୋକେନ୍ କିମ୍ବା ଅପଷ୍ଟ୍ରିମ୍ ପ୍ରତିକ୍ରିୟା ସଂସ୍ଥାଗୁଡ଼ିକୁ ବହନ କରେ ନାହିଁ।

`token.refresh_failed` ପରି, ଏହି ଇଭେଣ୍ଟଟି `*` ସବସ୍କ୍ରିପସନ୍ ଦ୍ୱାରା ଅନ୍ତର୍ଭୁକ୍ତ ନୁହେଁ: ଯେତେବେଳେ ଏକ ଇଭେଣ୍ଟ ତାଲିକା `connection.auth_failed` ନାମ କରେ ସେତେବେଳେ ଏକ ୱେବହୋକ୍ ଏହାକୁ ଗ୍ରହଣ କରେ।

## ସ୍ଥାପତ୍ୟ

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ଶ୍ରମିକ Node.js ସର୍ଭରରୁ ଆରମ୍ଭ ହୁଏ ଏବଂ ପୁନ art ଆରମ୍ଭ ପରେ ବିଚାରାଧୀନ ବିତରଣକୁ ପୁନ umes ଆରମ୍ଭ କରେ। ପ୍ରତ୍ୟେକ ଧାଡ଼ିରେ ବିତରଣ ସମସ୍ତ ପ୍ରୟାସରେ ସମାନ `X-Webhook-Id` ବହନ କରେ। ରିସିଭର୍ ଅନୁରୋଧ ଗ୍ରହଣ କରିବା ପରେ ଏବଂ SQLite ରେକର୍ଡ କରିବା ପୂର୍ବରୁ ଫଳାଫଳ ଏକ ନକଲ ସୃଷ୍ଟି କରିପାରେ। ରିସିଭର୍ମାନେ ନକଲ କରିବାକୁ ID ବ୍ୟବହାର କରିପାରିବେ।

## HMAC ସାଇନିଂ

କୌଣସି ୱେବହୁକ୍ରେ `secret` ଥିଲେ, OmniRoute JSON ବଡିକୁ ସାଇନ୍ କରେ ଏବଂ ନିମ୍ନଲିଖିତଗୁଡ଼ିକ ପଠାଏ:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ହେଡର୍ ନାମଗୁଡ଼ିକ `X-Webhook-*` ପ୍ରିଫିକ୍ସ ବ୍ୟବହାର କରେ (`X-OmniRoute-*` ନୁହେଁ)। ସିଗ୍ନେଚର୍
> ମୂଲ୍ୟ ହେଉଛି `sha256=<hex>` — ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରିଫିକ୍ସକୁ ଯାଞ୍ଚ କରନ୍ତୁ।

ଯଦି `createWebhook`କୁ କୌଣସି ସିକ୍ରେଟ୍ ବିନା ଆହ୍ୱାନ କରାଯାଏ, DB ମଡ୍ୟୁଲ୍ ଗୋଟିଏ ସିକ୍ରେଟ୍ ସୃଷ୍ଟି କରେ
(`whsec_<48 hex>`), ତେଣୁ ଡିଫଲ୍ଟ ଭାବେ ସମସ୍ତ ୱେବହୁକ୍ ସାଇନ୍ କରାଯାଏ।

### ରିସିଭର୍ରେ ଯାଞ୍ଚ କରିବା

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

କୌଣସି JSON ପାର୍ସିଂ ପୂର୍ବରୁ ସର୍ବଦା **raw** ଅନୁରୋଧ ବଡି ସହିତ ଯାଞ୍ଚ କରନ୍ତୁ।

## ପୁନ ry ଚେଷ୍ଟା ଏବଂ ବିଫଳତା ନୀତି।

ଧାଡି ବିତରଣ ନିମ୍ନଲିଖିତ ନୀତି ବ୍ୟବହାର କରେ:

- ପ୍ରତି ପ୍ରୟାସରେ 10 ଦ୍ୱିତୀୟ ସମୟ ସମାପ୍ତ (`AbortController`)।
- HTTP 2xx ସଫଳତା ଭାବରେ ଗଣନା କରେ।
- HTTP 4xx ଏବଂ ଅବରୋଧିତ ଗନ୍ତବ୍ୟସ୍ଥଳ ପୁନ ry ଚେଷ୍ଟା ନକରି ବିଫଳ ହୁଏ। ପ୍ରତ୍ୟେକ ହୋପରେ ଆଉଟବାଉଣ୍ଡ URL ଗାର୍ଡ ଦ୍ୱାରା ପୁନ ir ନିର୍ଦ୍ଦେଶ ଯାଞ୍ଚ କରାଯାଏ।
- HTTP 5xx ଏବଂ ନେଟୱର୍କ ତ୍ରୁଟିଗୁଡିକ ଏକ୍ସପୋନ୍ସନାଲ ବ୍ୟାକଅଫ୍ ସହିତ ପୁନ ry ଚେଷ୍ଟା କରାଯାଏ: `2^attempt * 1000 ms` (1s, 2s, 4s)।
- ଚାରୋଟି ଚେଷ୍ଟା ପରେ, ବିତରଣ ବିଫଳ ହୋଇଥିବା ରେକର୍ଡ କରାଯାଇଛି।
- ପ୍ରତ୍ୟେକ ବିତରଣ `last_triggered_at`, `last_status`, ଏବଂ `failure_count` କୁ ପୁନ res ସେଟ୍ କିମ୍ବା ବୃଦ୍ଧି କରିଥାଏ।
- `failure_count >= 10` ସହିତ ଏକ ୱେବହୋକ୍ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଅକ୍ଷମ ହୋଇଥାଏ।

## ଡାଟାବେସ୍

ଟେବୁଲ୍ `webhooks` (ସ୍ଥାନାନ୍ତରଣ `011_webhooks.sql`):

| ସ୍ତମ୍ଭ              | ଟାଇପ୍ କରନ୍ତୁ। | ଟିପ୍ପଣୀ।                                           |
| ------------------- | ------------- | -------------------------------------------------- |
| `id`                | TEXT PK       | UUID                                               |
| `url`               | TEXT          | ଗନ୍ତବ୍ୟସ୍ଥଳ URL                                    |
| `events`            | TEXT          | JSON ଆରେ; ଡିଫଲ୍ଟ `["*"]`                           |
| `secret`            | TEXT          | HMAC ଗୁପ୍ତ (ଯଦି ଦିଆଯାଇନଥାଏ ଅଟୋ-ଜେନେରେଟ୍)           |
| `enabled`           | INT           | 0/1; 1 କୁ ଡିଫଲ୍ଟ କରେ।                              |
| `description`       | TEXT          | ବ human କଳ୍ପିକ ମାନବ ଲେବଲ୍।                         |
| `created_at`        | TEXT          | `datetime('now')`                                  |
| `last_triggered_at` | TEXT          | ପ୍ରତ୍ୟେକ ବିତରଣ ପ୍ରୟାସରେ ଅଦ୍ୟତନ କରାଯାଇଛି।           |
| `last_status`       | INT           | ଶେଷ ପ୍ରୟାସର HTTP ସ୍ଥିତି (0 = ନେଟୱାର୍କ)             |
| `failure_count`     | INT           | ସଫଳତା ଉପରେ 0, ବିଫଳତା ଉପରେ + 1 କୁ ପୁନ ets ସେଟ୍ କରେ। |

ଉତ୍ସର୍ଗୀକୃତ `webhook_deliveries` ସାରଣୀ (ସ୍ଥାନାନ୍ତରଣ `069_webhook_deliveries.sql`) ରେ ବିତରଣ ଇତିହାସ ସ୍ଥିର ରହିଥାଏ ଯେତେବେଳେ `webhooks` ଧାଡିରେ ଏଗ୍ରିଗେଟ୍ କାଉଣ୍ଟର ସହିତ ଏକ ବିତରଣ ଏକ ଚୂଡ଼ାନ୍ତ ଫଳାଫଳରେ ପହଞ୍ଚେ। `webhook_delivery_queue` ଟେବୁଲ୍ ପେଡ୍ ଲୋଡ୍, ଚେଷ୍ଟା ଗଣନା ଏବଂ ସମାପ୍ତି ପର୍ଯ୍ୟନ୍ତ ପୁନ ret ଚେଷ୍ଟା କାର୍ଯ୍ୟ ସଂରକ୍ଷଣ କରେ। ଦୟାକରି ମେଟାଡାଟା (Slack / Discord / Telegram / କଷ୍ଟମ୍ ପେଲୋଡ୍ ଟ୍ରାନ୍ସଫର୍ମର) `070_webhooks_kind_metadata.sql` ଦ୍ୱାରା ଯୋଗ କରାଯାଇଥିଲା।

## REST API

ସମସ୍ତ ଏଣ୍ଡପଏଣ୍ଟ ପାଇଁ ପରିଚାଳନା ପ୍ରମାଣୀକରଣ (`requireManagementAuth`) ଆବଶ୍ୟକ।

| ଏଣ୍ଡପଏଣ୍ଟ                       | ପଦ୍ଧତି | ବର୍ଣ୍ଣନା                                                       |
| ------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/webhooks`                 | GET    | ୱେବହୁକ୍ଗୁଡ଼ିକର ତାଲିକା ଦେଖାନ୍ତୁ (ସିକ୍ରେଟ୍ଗୁଡ଼ିକ ମାସ୍କ କରାଯାଇଛି) |
| `/api/webhooks`                 | POST   | ୱେବହୁକ୍ ସୃଷ୍ଟି କରନ୍ତୁ                                          |
| `/api/webhooks/[id]`            | GET    | ୱେବହୁକ୍ ବିବରଣୀ (ସମ୍ପୂର୍ଣ୍ଣ ସିକ୍ରେଟ୍)                           |
| `/api/webhooks/[id]`            | PUT    | ଫିଲ୍ଡଗୁଡ଼ିକ ଅଦ୍ୟତନ କରନ୍ତୁ                                      |
| `/api/webhooks/[id]`            | DELETE | ଅପସାରଣ କରନ୍ତୁ                                                  |
| `/api/webhooks/[id]/test`       | POST   | ଏକ `test.ping` ପ୍ରେରଣ କରନ୍ତୁ (କୌଣସି ପୁନଃପ୍ରୟାସ ନାହିଁ)          |
| `/api/webhooks/[id]/deliveries` | GET    | ଗୋଟିଏ ୱେବହୁକ୍ର ସାମ୍ପ୍ରତିକ ବିତରଣ ପ୍ରୟାସଗୁଡ଼ିକ                   |
| `/api/webhooks/validate-url`    | POST   | ପୂର୍ବ-ଉଡ଼ାଣ URL ବୈଧତା ଯାଞ୍ଚ (SSRF ସୁରକ୍ଷା)                     |

ତାଲିକା ପୃଷ୍ଠାଗୁଡ଼ିକରେ ସିକ୍ରେଟ୍ ଫାଶ ହେବା ଏଡ଼ାଇବା ପାଇଁ `GET /api/webhooks` ସିକ୍ରେଟ୍କୁ
`<first 10 chars>...` ଭାବେ ମାସ୍କ କରେ। ପ୍ରକୃତରେ ସିକ୍ରେଟ୍ ଆବଶ୍ୟକ ହେଲେ `[id]` GET ବ୍ୟବହାର କରନ୍ତୁ।

### ୱେବହୁକ୍ ସୃଷ୍ଟି କରନ୍ତୁ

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

`secret` ବାଦ ଦିଆଗଲେ, ସର୍ଭର୍ ଏକ `whsec_<hex>` ସିକ୍ରେଟ୍ ସୃଷ୍ଟି କରେ ଏବଂ
ପ୍ରତିକ୍ରିୟାରେ ତାହା ଫେରାଏ।

### ୱେବହୁକ୍ ପରୀକ୍ଷା କରନ୍ତୁ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ଫେରାଏ। କୌଣସି ପୁନଃପ୍ରୟାସ କରାଯାଏ ନାହିଁ — ରିସିଭର୍ ପେଲୋଡ୍ ଏବଂ ସ୍ୱାକ୍ଷର ଗ୍ରହଣ କରୁଛି କି ନାହିଁ ଶୀଘ୍ର ଯାଞ୍ଚ କରିବା ପାଇଁ ଏହା ଉପଯୋଗୀ।

## ଡ୍ୟାଶବୋର୍ଡ

`/dashboard/webhooks` ଠାରେ ଥିବା ଡ୍ୟାଶବୋର୍ଡ ପୃଷ୍ଠା (`src/app/(dashboard)/dashboard/webhooks/page.tsx` ଦେଖନ୍ତୁ) ନିମ୍ନଲିଖିତ ସୁବିଧା ପ୍ରଦାନ କରେ:

- ଇଭେଣ୍ଟ ପିକର୍ ସହିତ ୱେବହୁକ୍ ସୃଷ୍ଟି/ସମ୍ପାଦନ
- `enabled`, `failure_count`, ଏବଂ `last_status` ଆଧାରିତ ସ୍ଥିତି ସୂଚକ (ସକ୍ରିୟ / ନିଷ୍କ୍ରିୟ / ତ୍ରୁଟିଯୁକ୍ତ)
- ଏକ-କ୍ଲିକ୍ ପରୀକ୍ଷାମୂଳକ ଡେଲିଭରି
- ମାନୁଆଲ୍ ସକ୍ଷମ/ଅକ୍ଷମ ଟଗଲ୍

## ପେଲୋଡ୍ ଉଦାହରଣ।

### ଅନୁରୋଧ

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

ଅଣ-`test.ping` ଇଭେଣ୍ଟଗୁଡିକ ପାଇଁ ଫିଲ୍ଡ ଆକୃତିଗୁଡିକ ସେମାନଙ୍କୁ ନିର୍ଗତ କରୁଥିବା କଲ୍ ସାଇଟ୍ ଦ୍ୱାରା ବ୍ୟାଖ୍ୟା କରାଯାଇଥାଏ। `data` ବସ୍ତୁକୁ ଅଗ୍ରଗାମୀ-ସୁସଙ୍ଗତ ଭାବରେ ବ୍ୟବହାର କରନ୍ତୁ (କ୍ଷେତ୍ର ଯୋଡନ୍ତୁ, ଅନୁପସ୍ଥିତି ଉପରେ ନିର୍ଭର କରନ୍ତୁ ନାହିଁ)।

## ସର୍ବୋତ୍ତମ ପ୍ରଚଳନ

- **ପ୍ରତ୍ୟେକ ଡେଲିଭରିରେ କଞ୍ଚା ବଡି ବିପକ୍ଷରେ ସ୍ୱାକ୍ଷର ଯାଞ୍ଚ କରନ୍ତୁ** — ଏହା ଆପଣଙ୍କ ୱେବହୁକ୍ URL ଅନୁମାନ କରିପାରୁଥିବା ଯେକୌଣସି ବ୍ୟକ୍ତିଙ୍କ ଦ୍ୱାରା ନକଲି POST ପଠାଯିବାକୁ ପ୍ରତିରୋଧ କରେ।
- **~5 ସେକେଣ୍ଡ ମଧ୍ୟରେ 2xx ସହିତ ପ୍ରତିକ୍ରିୟା ଦିଅନ୍ତୁ** — ଡିସ୍ପାଚର୍ 10 s ପରେ ଟାଇମ୍ ଆଉଟ୍ ହୁଏ। ଧୀର ରିସିଭର୍ଗୁଡ଼ିକ ପୁନଃପ୍ରୟାସ ବ୍ୟୟ କରିବେ ଏବଂ `failure_count` ବଢ଼ାଇବେ।
- **ହ୍ୟାଣ୍ଡଲର୍ଗୁଡ଼ିକୁ ଆଇଡେମ୍ପୋଟେଣ୍ଟ କରନ୍ତୁ** — ପୁନଃପ୍ରୟାସ ଏବଂ ଅତିକମରେ-ଥରେ-ଡେଲିଭରି ଅର୍ଥତତ୍ତ୍ୱ କାରଣରୁ ଡୁପ୍ଲିକେଟ୍ ସମ୍ଭବ।
- **ସର୍ବନିମ୍ନ ସବ୍ସ୍କ୍ରାଇବ୍ କରନ୍ତୁ** — କେବଳ ଆପଣ ବାସ୍ତବରେ ବ୍ୟବହାର କରୁଥିବା ଇଭେଣ୍ଟଗୁଡ଼ିକୁ ତାଲିକାଭୁକ୍ତ କରନ୍ତୁ; `"*"` ଆପଣ ନିୟନ୍ତ୍ରଣ କରୁନଥିବା ରିସିଭର୍ଗୁଡ଼ିକରେ ଖର୍ଚ୍ଚ ବଢ଼ାଇବ।
- **`failure_count` ଉପରେ ନଜର ରଖନ୍ତୁ** — କ୍ରମାଗତ 10ଟି ବିଫଳତା ପରେ ଏଣ୍ଡପଏଣ୍ଟଗୁଡ଼ିକ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଅକ୍ଷମ ହୁଅନ୍ତି; ରିସିଭର୍କୁ ଠିକ୍ କରିବା ପରେ `enabled: true` ସହିତ `PUT /api/webhooks/[id]` କଲ୍ କରି ପୁନଃସେଟ୍ କରନ୍ତୁ।
- **ନିୟମିତ ଭାବେ ସିକ୍ରେଟ୍ଗୁଡ଼ିକୁ ରୋଟେଟ୍ କରନ୍ତୁ** — ଏକ ନୂତନ `secret`କୁ `PUT` କରନ୍ତୁ, ନୂତନ ମୂଲ୍ୟକୁ ରିସିଭର୍ରେ ଡିପ୍ଲୟ କରନ୍ତୁ, ଏବଂ ପରୀକ୍ଷା ଏଣ୍ଡପଏଣ୍ଟ ମାଧ୍ୟମରେ ନିଶ୍ଚିତ କରନ୍ତୁ।

## ଏହା ମଧ୍ୟ ଦେଖନ୍ତୁ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ସମ୍ପୂର୍ଣ୍ଣ ପରିଚାଳନା API ପରିସର
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` ମାଧ୍ୟମରେ ପ୍ରକାଶିତ ପ୍ରଦାନକାରୀ ବିଫଳତା ପଛରେ ଥିବା ସର୍କିଟ୍ ବ୍ରେକର୍ / କୁଲ୍ଡାଉନ୍ ଅର୍ଥତତ୍ତ୍ୱ
- ଉତ୍ସ: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
