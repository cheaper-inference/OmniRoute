# Webhooks (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **የእውነት ምንጭ፡-** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute በመድረክ ዝግጅቶች ላይ HTTP webhooksን ማቃጠል ይችላል። Slack፣ PagerDuty፣ Datadog፣ የውስጥ ማንቂያ አገልግሎቶች ወይም ማንኛውም HTTP ተቀባይ ጋር ለማዋሃድ ይጠቀሙባቸው።

ላኪው እያንዳንዱን መላኪያ በ HMAC-SHA256 ይፈርማል፣ ጊዜያዊ ውድቀቶችን እንደገና ይሞክራል፣ የመላኪያ ጤናን በዌብ መንጠቆ ይከታተላል፣ እና አለመሳካቱን የሚቀጥሉ የመጨረሻ ነጥቦችን በራስሰር ያሰናክላል።

## የሚደገፉ ክስተቶች

`WebhookEvent` አይነት (`src/lib/webhooks/eventDescriptions.ts`) የሚደገፉትን ክስተቶች ይገልጻል፡-

| ክስተት                      | ሲቃጠል                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `request.completed`       | የተኪ ጥያቄ በተሳካ ሁኔታ ይጠናቀቃል                                                                  |
| `request.failed`          | ከሁሉም retries/fallback በኋላ የተኪ ጥያቄ አልተሳካም።                                                |
| `quota.exceeded`          | API ቁልፍ የ budget/quota ገደብ ያልፋል                                                          |
| `proxy.set_aside`         | የፕሮክሲ ገንዳ አባል ከተደጋጋሚ እምቢታ በኋላ ወደ ጎን ተቀምጧል (ሽግግር ብቻ)                                      |
| `proxy.pool.exhausted`    | እያንዳንዱ የፕሮክሲ ገንዳ ወሰን አባል ወደ ጎን ተቀምጧል                                                     |
| `provider.reset_redeemed` | በራስ-የተተገበሩ የባንክ ዳግም ማስጀመሪያዎች ዳግም ማስጀመሪያ ክሬዲት ወይም የ Claude ሳምንታዊ ክፍለ ጊዜ ዳግም ማስጀመር ተወስደዋል። |
| `provider.exhausted`      | እያንዳንዱ የአቅራቢው መለያ እየቀዘቀዘ ነው (በአንድ አቅራቢ ቢበዛ በየ10 ደቂቃው አንድ ጊዜ)                             |
| `connection.auth_failed`  | አንድ መለያ ማረጋገጥ አልተሳካም ወይም እንደገና ማረጋገጥ ያስፈልገዋል (ግልጽ የደንበኝነት ምዝገባ ያስፈልጋል)                   |
| `token.refresh_failed`    | ለአቅራቢ ግንኙነት OAuth ማስመሰያ ማደስ አልተሳካም (ግልጽ የደንበኝነት ምዝገባ ያስፈልጋል)                             |
| `test.ping`               | በሙከራ መጨረሻ ነጥብ ጥቅም ላይ የዋለ ሰው ሠራሽ ክስተት                                                     |

የደንበኝነት ምዝገባዎች ለመደበኛ ክስተቶች `"*"` ይቀበላሉ። በ `"*"` ሲመዘገቡም ጨምሮ OAuth ማደስ ማንቂያዎችን ለመቀበል `"token.refresh_failed"` ይጨምሩ። የማደስ ማንቂያዎች አቅራቢውን፣ የግንኙነት ID እና ቋሚ `refresh_failed` ምደባን ይይዛሉ። ምስክርነቶች እና ወደላይ የስህተት ዝርዝሮች አይካተቱም።

> ማስታወሻ፡ ላኪ API በሽቦ ነው፣ ነገር ግን ለአንዳንድ `test.ping` ያልሆኑ ክስተቶች የምርት ጥሪ ጣቢያዎች አሁንም እያረፉ ነው። በአሁኑ ጊዜ ልቀትህ ውስጥ ላኪውን የሚጠራው የትኛው ዱካ እንደሆነ ለማየት `grep dispatchEvent` ፈትሽ።

### `connection.auth_failed`

ማረጋገጥ ያልተሳካውን የአቅራቢ ገንዳውን አንድ መለያ (ግንኙነት) ይሰይማል፣ ስለዚህ ኦፕሬተሩ ስለተሰረዘ መግቢያ ሲያውቅ ራውተር ከሌላው መለያ ደንበኞችን ሲያገለግል ይማራል። ሁለት ምንጮች ይልካሉ፡-

- `stage: "request"`: የቀጥታ ጥያቄ ለዚህ መለያ የ 401/403 ማረጋገጫ ፍርድ አግኝቷል እና ራውተር ቀጠለ። በየ 10 ደቂቃው ቢበዛ በሂሳብ አንድ ጊዜ። ማስመሰያው በጊዜ የታደሰ እና ዳግም ሙከራው የተሳካለት ጥያቄ ምንም አይልክም።
- `needsReauth: true`: የመለያው ሁኔታ ወደ `expired` ተወስዷል ( ውድቅ የተደረገ የማደስ ማስመሰያ፣ የጎደለ የማደሻ ማስመሰያ፣ የተሻረ መግቢያ)። በክፍል አንድ ጊዜ ተልኳል ፣ በጭራሽ አልተቀነሰም; `stage` የቀጥታ ጥያቄ አካውንቱን ሲያቆም እና `"request"` ለጀርባ ማደስ እና የጤና ምርመራ `"refresh"` ። ጡረታ የወጣ አገልግሎት አቅራቢ ሪፖርት አይደረግም።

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

`account` የግንኙነቱ ማሳያ ስም ወይም ጭንብል የተደረገ ኢሜል ነው። `code` አጭር የማሽን ኮድ ነው (የላይኛው የስህተት ኮድ ወይም የ OmniRoute ስህተት ክፍል)። ነፃ ጽሑፍ ተጥሏል። ጭነቱ ቶከኖችን፣ ቶከኖችን አድስ ወይም ወደላይ ምላሽ ሰጪ አካላትን በጭራሽ አይሸከምም።

ልክ እንደ `token.refresh_failed`፣ ይህ ክስተት በ `*` የደንበኝነት ምዝገባ አይሸፈንም፡ ዌብ መንጠቆ የሚቀበለው የክስተቱ ዝርዝር `connection.auth_failed` ሲለው ብቻ ነው።

## አርክቴክቸር

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ሰራተኛው በ Node.js አገልጋይ ይጀምር እና እንደገና ከጀመረ በኋላ በመጠባበቅ ላይ ያሉ አቅርቦቶችን ይቀጥላል። እያንዳንዱ ወረፋ መላኪያ በሁሉም ሙከራዎች ላይ ተመሳሳይ `X-Webhook-Id` ይይዛል። ተቀባዩ ጥያቄውን ከተቀበለ በኋላ እንደገና መጀመር እና SQLite ከመመዝገቡ በፊት ውጤቱ ብዜት ሊያስከትል ይችላል። ተቀባዮች ለማባዛት ID መጠቀም ይችላሉ።

## HMAC ፊርማ

አንድ webhook `secret` ሲኖረው፣ OmniRoute የJSON bodyውን ፈርሞ የሚከተለውን ይልካል፦

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> የheader ስሞች የ`X-Webhook-*` ቅድመ ቅጥያን ይጠቀማሉ (`X-OmniRoute-*` አይደለም)። የፊርማው
> እሴት `sha256=<hex>` ነው — ሙሉውን ቅድመ ቅጥያ ያረጋግጡ።

`createWebhook` ያለ secret ከተጠራ፣ የDB ሞጁሉ አንድ ያመነጫል
(`whsec_<48 hex>`)፣ ስለዚህ ሁሉም webhooks በነባሪነት የተፈረሙ ናቸው።

### በተቀባዩ ላይ ማረጋገጥ

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ማንኛውም የJSON ትንተና ከመደረጉ በፊት ሁልጊዜ **ጥሬውን** የጥያቄ body በመጠቀም ያረጋግጡ።

## ድጋሚ ሞክር እና ውድቀት ፖሊሲ

በወረፋ የተያዙ ማቅረቢያዎች የሚከተለውን መመሪያ ይጠቀማሉ።

- በአንድ ሙከራ 10 ሰከንድ ጊዜ አልቋል (`AbortController`)።
- HTTP 2xx እንደ ስኬት ይቆጠራል።
- HTTP 4xx እና የታገዱ መድረሻዎች እንደገና ሳይሞክሩ አይሳኩም። ማዞሪያዎች በእያንዳንዱ ሆፕ ላይ በሚወጣው URL ጠባቂ ምልክት ይደረግባቸዋል።
- HTTP 5xx እና የአውታረ መረብ ስህተቶች ከአርቢ ጀርባ ጋር እንደገና ይሞከራሉ `2^attempt * 1000 ms` (1s፣ 2s፣ 4s)።
- ከአራት ሙከራዎች በኋላ መላኪያው ያልተሳካ ሆኖ ተመዝግቧል።
- እያንዳንዱ ማድረስ `last_triggered_at`፣ `last_status` እና ወይ እንደገና ያስጀምራል ወይም `failure_count` ይጨምራል።
- `failure_count >= 10` ያለው የድር መንጠቆ በራስ-ሰር ይሰናከላል።

## የውሂብ ጎታ

ሰንጠረዥ `webhooks` (ስደት `011_webhooks.sql`):

| አምድ                 | ዓይነት    | ማስታወሻዎች                            |
| ------------------- | ------- | ---------------------------------- |
| `id`                | TEXT PK | UUID                               |
| `url`               | TEXT    | መድረሻ URL                           |
| `events`            | TEXT    | JSON ድርድር; ነባሪ `["*"]`             |
| `secret`            | TEXT    | HMAC ሚስጥር (ካልተሰጠ በራስ-ሰር የተፈጠረ)     |
| `enabled`           | INT     | 0/1; ነባሪዎች ወደ 1                    |
| `description`       | TEXT    | አማራጭ የሰው መለያ                       |
| `created_at`        | TEXT    | `datetime('now')`                  |
| `last_triggered_at` | TEXT    | በእያንዳንዱ የማድረስ ሙከራ ተዘምኗል            |
| `last_status`       | INT     | የመጨረሻው ሙከራ HTTP ሁኔታ (0 = አውታረ መረብ) |
| `failure_count`     | INT     | በስኬት ወደ 0፣ + 1 በውድቀት ላይ            |

የማድረስ ታሪክ በ `webhooks` ረድፍ ላይ ካሉ ድምር ቆጣሪዎች በተጨማሪ ማድረስ የመጨረሻ ውጤት ላይ ሲደርስ በተዘጋጀው `webhook_deliveries` ሠንጠረዥ (ሚግሬሽን `069_webhook_deliveries.sql`) ላይ ይቆያል። የ `webhook_delivery_queue` ሠንጠረዥ በመጠባበቅ ላይ ያሉ ጭነቶችን፣ ሙከራዎችን በመሞከር እና እስኪጠናቀቅ ድረስ መርሃ ግብሮችን ያከማቻል። ዓይነት ሜታዳታ (Slack / Discord / Telegram /ብጁ የሚጫኑ ትራንስፎርመሮች) በ `070_webhooks_kind_metadata.sql` ታክለዋል።

## REST API

ሁሉም የመጨረሻ ነጥቦች የአስተዳደር ማረጋገጫ (`requireManagementAuth`) ያስፈልጋቸዋል።

| የመጨረሻ ነጥብ                       | ዘዴ     | መግለጫ                              |
| ------------------------------- | ------ | --------------------------------- |
| `/api/webhooks`                 | GET    | የድር መንጠቆዎችን ይዘርዝሩ (ምስጢሮች ጭንብል)    |
| `/api/webhooks`                 | POST   | የድር መንጠቆን ይፍጠሩ                    |
| `/api/webhooks/[id]`            | GET    | Webhook ዝርዝር (ሙሉ ሚስጥር)            |
| `/api/webhooks/[id]`            | PUT    | መስኮችን አዘምን                        |
| `/api/webhooks/[id]`            | DELETE | አስወግድ                             |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` ማቃጠል (ዳግም ሙከራዎች የሉም)  |
| `/api/webhooks/[id]/deliveries` | GET    | ለአንድ የድር መንጠቆ የቅርብ ጊዜ የማድረስ ሙከራዎች |
| `/api/webhooks/validate-url`    | POST   | የቅድመ በረራ URL ማረጋገጫ (SSRF ጠባቂ)     |

በዝርዝር ገፆች ላይ እንዳይፈስ `GET /api/webhooks` የ `<first 10 chars>...` ሚስጥርን ይሸፍናል። ሚስጥሩን በሚፈልጉበት ጊዜ `[id]` GET ይጠቀሙ።

### የድር መንጠቆን ይፍጠሩ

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

`secret` ከተተወ፣ አገልጋዩ የ `whsec_<hex>` ሚስጥር ያመነጫል እና በምላሹ ይመልሳል።

### የድር መንጠቆን ይሞክሩ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ይመልሳል። ምንም ሙከራዎች አልተሞከሩም — ተቀባዩ ክፍያውን እና ፊርማውን መቀበሉን በፍጥነት ለማረጋገጥ ይጠቅማል።

## ዳሽቦርድ

በ `/dashboard/webhooks` የሚገኘው የዳሽቦርድ ገጽ (`src/app/(dashboard)/dashboard/webhooks/page.tsx` ይመልከቱ) የሚከተሉትን ያቀርባል፦

- የክስተት መራጭ በመጠቀም webhooks መፍጠር/ማርትዕ
- በ `enabled`፣ `failure_count` እና `last_status` ላይ የተመሠረተ የሁኔታ አመልካች (ንቁ / ንቁ ያልሆነ / ስህተት ያጋጠመው)
- በአንድ ጠቅታ የሙከራ ማድረስ
- በእጅ የማንቃት/የማሰናከል መቀያየሪያ

## የመጫኛ ምሳሌዎች

### ጥያቄ. ተጠናቅቋል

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

### ሙከራ.ping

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

`test.ping` ላልሆኑ ክስተቶች የመስክ ቅርጾች የሚገለጹት በሚለቁት የጥሪ ጣቢያዎች ነው፤ የ `data` ነገርን ወደፊት የሚስማማ አድርገው ይያዙት (መስኮችን ያክሉ፣ በሌለበት ላይ የተመኩ አይደሉም)።

## ምርጥ ልምዶች

- **በእያንዳንዱ ማድረስ ላይ ፊርማውን ያረጋግጡ** ከጥሬው body ጋር በማነጻጸር — ይህ የwebhook URLዎን ከሚገምት ማንኛውም ሰው የሚላኩ የተጭበረበሩ POSTsን ይከላከላል።
- **በ~5 ሰከንዶች ውስጥ 2xx ምላሽ ይስጡ** — አሰራጩ በ10 s ጊዜው ያልቃል። ዘገምተኛ ተቀባዮች ድጋሚ ሙከራዎችን ይጨርሳሉ እና `failure_count`ን ያሳድጋሉ።
- **Handlersን idempotent ያድርጉ** — ድጋሚ ሙከራዎች እና ቢያንስ-አንድ-ጊዜ የማድረስ ባህሪ የተባዙ መልዕክቶች ሊኖሩ እንደሚችሉ ያመለክታሉ።
- **በትንሹ ይመዝገቡ** — በትክክል የሚጠቀሙባቸውን ክስተቶች ብቻ ይዘርዝሩ፤ `"*"` እርስዎ በማይቆጣጠሯቸው ተቀባዮች ላይ ወጪ ይጨምራል።
- **`failure_count`ን ይከታተሉ** — endpoints 10 ተከታታይ ውድቀቶች ሲያጋጥሙ በራስ-ሰር ይሰናከላሉ፤ ተቀባዩን ካስተካከሉ በኋላ `PUT /api/webhooks/[id]`ን ከ `enabled: true` ጋር በመጥራት ዳግም ያስጀምሩት።
- **ሚስጥሮችን በየጊዜው ይቀይሩ** — አዲስ `secret` በ `PUT` ይላኩ፣ አዲሱን እሴት ወደ ተቀባዩ ያሰማሩ እና በሙከራ endpoint በኩል ያረጋግጡ።

## በተጨማሪ ይመልከቱ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ሙሉ የአስተዳደር API ወሰን
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — በ `request.failed` በኩል ከሚታዩ የአቅራቢ ውድቀቶች ጀርባ ያሉ የcircuit breaker / cooldown ባህሪያት
- ምንጭ፦ `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
