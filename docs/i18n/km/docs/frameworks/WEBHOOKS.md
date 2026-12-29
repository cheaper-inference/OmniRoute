# Webhooks (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **ប្រភពនៃការពិត៖** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute អាចបាញ់ HTTP webhooks នៅលើព្រឹត្តិការណ៍វេទិកា។ ប្រើពួកវាដើម្បីរួមបញ្ចូលជាមួយ Slack, PagerDuty, Datadog , សេវាកម្មជូនដំណឹងខាងក្នុង ឬអ្នកទទួល HTTP ណាមួយ។

អ្នកបញ្ជូនចុះហត្ថលេខាលើការដឹកជញ្ជូននីមួយៗជាមួយ HMAC-SHA256 ព្យាយាមម្តងទៀតលើការបរាជ័យបណ្តោះអាសន្ន តាមដានសុខភាពនៃការដឹកជញ្ជូនក្នុងមួយ webhook និងបិទដោយស្វ័យប្រវត្តិនូវចំណុចបញ្ចប់ដែលបន្តបរាជ័យ។

## ព្រឹត្តិការណ៍ដែលបានគាំទ្រ

ប្រភេទ `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) កំណត់ព្រឹត្តិការណ៍ដែលគាំទ្រ៖

| ព្រឹត្តិការណ៍             | ឆេះនៅពេល                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | សំណើប្រូកស៊ីបានបញ្ចប់ដោយជោគជ័យ                                                                                 |
| `request.failed`          | សំណើប្រូកស៊ីបរាជ័យបន្ទាប់ពី retries/fallback ទាំងអស់។                                                          |
| `quota.exceeded`          | គ្រាប់ចុច API ឆ្លងកាត់កម្រិត budget/quota                                                                      |
| `proxy.set_aside`         | សមាជិកក្រុមប្រូកស៊ីត្រូវបានទុកមួយឡែកបន្ទាប់ពីការបដិសេធម្តងហើយម្តងទៀត (ការផ្លាស់ប្តូរប៉ុណ្ណោះ)                  |
| `proxy.pool.exhausted`    | សមាជិកនីមួយៗនៃវិសាលភាពអាងប្រូកស៊ីត្រូវបានកំណត់ឡែក                                                              |
| `provider.reset_redeemed` | អនុវត្តការកំណត់ឡើងវិញតាមធនាគារដោយស្វ័យប្រវត្តិបានប្តូរយកឥណទានកំណត់ឡើងវិញ ឬកំណត់វគ្គប្រចាំសប្តាហ៍ Claude ឡើងវិញ |
| `provider.exhausted`      | រាល់គណនីរបស់អ្នកផ្តល់សេវាកំពុងត្រជាក់ (យ៉ាងហោចណាស់ម្តងសម្រាប់អ្នកផ្តល់សេវារៀងរាល់ 10 នាទីម្តង)                 |
| `connection.auth_failed`  | គណនីមួយបានបរាជ័យក្នុងការផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវ ឬត្រូវការការផ្ទៀងផ្ទាត់ឡើងវិញ (តម្រូវឱ្យមានការជាវជាក់លាក់)    |
| `token.refresh_failed`    | ការធ្វើឱ្យស្រស់និមិត្តសញ្ញា OAuth បរាជ័យសម្រាប់ការតភ្ជាប់អ្នកផ្តល់សេវា (តម្រូវឱ្យមានការជាវច្បាស់លាស់)          |
| `test.ping`               | ព្រឹត្តិការណ៍សំយោគដែលប្រើដោយចំណុចបញ្ចប់នៃការធ្វើតេស្ត                                                          |

ការជាវទទួលយក `"*"` សម្រាប់ព្រឹត្តិការណ៍ស្តង់ដារ។ បន្ថែម `"token.refresh_failed"` យ៉ាងជាក់លាក់ដើម្បីទទួលបានការជូនដំណឹងអំពីការធ្វើឱ្យស្រស់ OAuth រួមទាំងនៅពេលជាវជាមួយ `"*"`។ ការដាស់តឿនធ្វើឱ្យស្រស់មានអ្នកផ្តល់សេវា ការតភ្ជាប់ ID និងការចាត់ថ្នាក់ `refresh_failed` ថេរ។ ព័ត៌មានបញ្ជាក់អត្តសញ្ញាណ និងព័ត៌មានលម្អិតអំពីបញ្ហាខាងលើត្រូវបានដកចេញ។

> ចំណាំ៖ អ្នកបញ្ជូន API មានខ្សែ ប៉ុន្តែកន្លែងហៅទូរសព្ទផលិតកម្មសម្រាប់ព្រឹត្តិការណ៍ដែលមិនមែនជា`test.ping` មួយចំនួននៅតែចុះចត។ ពិនិត្យមើល `grep dispatchEvent` ដើម្បីមើលផ្លូវណាដែលបច្ចុប្បន្នហៅអ្នកបញ្ជូននៅក្នុងការចេញផ្សាយរបស់អ្នក។

### `connection.auth_failed`

ដាក់ឈ្មោះគណនីតែមួយ (ការតភ្ជាប់) នៃក្រុមអ្នកផ្តល់សេវាដែលបរាជ័យក្នុងការផ្ទៀងផ្ទាត់ ដូច្នេះប្រតិបត្តិកររៀនអំពីការចូលដែលត្រូវបានដកហូត ខណៈដែលរ៉ោតទ័រនៅតែបន្តបម្រើអតិថិជនពីគណនីផ្សេងទៀត។ ប្រភពពីរផ្ញើមក៖

- `stage: "request"`: សំណើបន្តផ្ទាល់ទទួលបានសាលក្រមផ្ទៀងផ្ទាត់ 401/403 សម្រាប់គណនីនេះ ហើយរ៉ោតទ័របានបន្ត។ ច្រើនបំផុតម្តងក្នុងមួយគណនីរៀងរាល់ 10 នាទីម្តង។ សំណើដែលសញ្ញាសម្ងាត់ត្រូវបានផ្ទុកឡើងវិញទាន់ពេល ហើយការព្យាយាមម្ដងទៀតបានជោគជ័យមិនបានផ្ញើអ្វីឡើយ។
- `needsReauth: true`: ស្ថានភាពគណនីបានផ្លាស់ទីទៅ `expired` (និមិត្តសញ្ញាធ្វើឱ្យស្រស់ដែលត្រូវបានច្រានចោល និមិត្តសញ្ញាធ្វើឱ្យស្រស់ដែលបាត់ ការចូលដែលត្រូវបានដកហូត)។ ផ្ញើម្តងក្នុងមួយវគ្គ, មិនដែលលុបចោល; `stage` គឺ `"request"` នៅពេលសំណើបន្តផ្ទាល់បានបញ្ឈប់គណនី និង `"refresh"` សម្រាប់ការធ្វើឱ្យស្រស់ផ្ទៃខាងក្រោយ និងការពិនិត្យសុខភាព។ អ្នកផ្តល់សេវាចូលនិវត្តន៍មិនត្រូវបានរាយការណ៍ទេ។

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

`account` គឺជាឈ្មោះបង្ហាញនៃការតភ្ជាប់ ឬអ៊ីមែលបិទបាំងរបស់វា។ `code` គឺជាកូដម៉ាស៊ីនខ្លី (កូដកំហុសឡើងលើ ឬថ្នាក់កំហុសរបស់ OmniRoute); អត្ថបទឥតគិតថ្លៃត្រូវបានទម្លាក់។ បន្ទុកមិនដែលផ្ទុកថូខឹន ផ្ទុកឡើងវិញនូវថូខឹន ឬអង្គធាតុឆ្លើយតបខាងលើឡើយ។

ដូច `token.refresh_failed` ព្រឹត្តិការណ៍នេះមិនត្រូវបានគ្របដណ្តប់ដោយការជាវ `*` ទេ៖ webhook ទទួលបានវាតែនៅពេលដែលបញ្ជីព្រឹត្តិការណ៍របស់វាមានឈ្មោះ `connection.auth_failed`។

## ស្ថាបត្យកម្ម

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

បុគ្គលិកចាប់ផ្តើមជាមួយម៉ាស៊ីនមេ Node.js ហើយបន្តការដឹកជញ្ជូនដែលមិនទាន់សម្រេចបន្ទាប់ពីចាប់ផ្តើមឡើងវិញ។ ការចែកចាយតាមជួរនីមួយៗមាន `X-Webhook-Id` ដូចគ្នាលើការព្យាយាមទាំងអស់។ ការចាប់ផ្តើមឡើងវិញបន្ទាប់ពីអ្នកទទួលទទួលយកសំណើ ហើយមុនពេល SQLite កត់ត្រាលទ្ធផលអាចបណ្តាលឱ្យស្ទួន។ អ្នកទទួលអាចប្រើ ID ដើម្បីដកស្ទួន។

## ការចុះហត្ថលេខា HMAC

នៅពេល webhook មួយមាន `secret` OmniRoute ចុះហត្ថលេខាលើ JSON body ហើយផ្ញើ៖

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ឈ្មោះ header ប្រើបុព្វបទ `X-Webhook-*` (មិនមែន `X-OmniRoute-*`)។ តម្លៃហត្ថលេខា
> គឺ `sha256=<hex>` — សូមផ្ទៀងផ្ទាត់បុព្វបទពេញលេញ។

ប្រសិនបើ `createWebhook` ត្រូវបានហៅដោយគ្មាន secret ម៉ូឌុល DB នឹងបង្កើតវាមួយ
(`whsec_<48 hex>`) ដូច្នេះ webhook ទាំងអស់ត្រូវបានចុះហត្ថលេខាតាមលំនាំដើម។

### ការផ្ទៀងផ្ទាត់នៅផ្នែកអ្នកទទួល

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ត្រូវផ្ទៀងផ្ទាត់ជានិច្ចដោយប្រើ body សំណើ **ដើម** មុនពេលធ្វើការបំបែក JSON ណាមួយ។

## ព្យាយាមម្តងទៀត & គោលការណ៍បរាជ័យ

ការដឹកជញ្ជូនតាមជួរប្រើគោលការណ៍ដូចខាងក្រោមៈ

- អស់ពេល 10 វិនាទីក្នុងមួយប៉ុនប៉ង (`AbortController`) ។
- HTTP 2xx រាប់ជាជោគជ័យ។
- HTTP 4xx និងគោលដៅដែលបានទប់ស្កាត់បរាជ័យដោយមិនបាច់ព្យាយាមម្ដងទៀត។ ការបញ្ជូនបន្តត្រូវបានត្រួតពិនិត្យដោយអ្នកយាម URL ខាងក្រៅនៅ hop នីមួយៗ។
- HTTP 5xx និងកំហុសបណ្ដាញត្រូវបានព្យាយាមម្ដងទៀតជាមួយនឹងការត្រឡប់ថយក្រោយអិចស្ប៉ូណង់ស្យែល៖ `2^attempt * 1000 ms` (1s, 2s, 4s)។
- បន្ទាប់ពីការព្យាយាមចំនួនបួនដង ការដឹកជញ្ជូនត្រូវបានកត់ត្រាថាបរាជ័យ។
- ការចែកចាយនីមួយៗធ្វើបច្ចុប្បន្នភាព `last_triggered_at`, `last_status` និងកំណត់ឡើងវិញ ឬបង្កើន `failure_count`។
- webhook ជាមួយ `failure_count >= 10` ត្រូវបានបិទដោយស្វ័យប្រវត្តិ។

## មូលដ្ឋានទិន្នន័យ

តារាង `webhooks` (ការធ្វើចំណាកស្រុក `011_webhooks.sql`):

| ជួរឈរ               | ប្រភេទ  | កំណត់ចំណាំ                                                  |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | ទិសដៅ URL                                                   |
| `events`            | TEXT    | អារេJSON ; `["*"]` លំនាំដើម                                 |
| `secret`            | TEXT    | HMAC សម្ងាត់ (បង្កើតដោយស្វ័យប្រវត្តិប្រសិនបើមិនបានផ្តល់ឱ្យ) |
| `enabled`           | INT     | 0/1; លំនាំដើមទៅ 1                                           |
| `description`       | TEXT    | ស្លាកមនុស្សស្រេចចិត្ត                                       |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | បានធ្វើបច្ចុប្បន្នភាពរាល់ការព្យាយាមដឹកជញ្ជូន                |
| `last_status`       | INT     | ស្ថានភាព HTTP នៃការប៉ុនប៉ងចុងក្រោយ (បណ្តាញ 0 = )            |
| `failure_count`     | INT     | កំណត់ឡើងវិញទៅ 0 នៅលើជោគជ័យ, + 1 នៅលើការបរាជ័យ               |

ប្រវត្តិនៃការដឹកជញ្ជូនត្រូវបានបន្តនៅក្នុងតារាង `webhook_deliveries` ដែលឧទ្ទិស (ការផ្លាស់ប្តូរ `069_webhook_deliveries.sql`) នៅពេលដែលការដឹកជញ្ជូនឈានដល់លទ្ធផលចុងក្រោយ បន្ថែមពីលើបញ្ជរសរុបនៅលើជួរ `webhooks` ។ តារាង `webhook_delivery_queue` រក្សាទុកការផ្ទុកបន្ទុកដែលមិនទាន់សម្រេច ចំនួនការព្យាយាម និងកាលវិភាគម្តងទៀតរហូតដល់ការបញ្ចប់។ ទិន្នន័យមេតាប្រភេទ (Slack / Discord / Telegram / custom payload transformers) ត្រូវបានបន្ថែមដោយ `070_webhooks_kind_metadata.sql`។

## REST API

endpoint ទាំងអស់តម្រូវឱ្យមានការផ្ទៀងផ្ទាត់សិទ្ធិគ្រប់គ្រង (`requireManagementAuth`)។

| Endpoint                        | វិធីសាស្ត្រ | ការពិពណ៌នា                                   |
| ------------------------------- | ----------- | -------------------------------------------- |
| `/api/webhooks`                 | GET         | រាយបញ្ជី webhook (កូដសម្ងាត់ត្រូវបានបិទបាំង) |
| `/api/webhooks`                 | POST        | បង្កើត webhook                               |
| `/api/webhooks/[id]`            | GET         | ព័ត៌មានលម្អិតរបស់ webhook (កូដសម្ងាត់ពេញលេញ) |
| `/api/webhooks/[id]`            | PUT         | ធ្វើបច្ចុប្បន្នភាពវាល                        |
| `/api/webhooks/[id]`            | DELETE      | លុបចេញ                                       |
| `/api/webhooks/[id]/test`       | POST        | បញ្ជូន `test.ping` មួយ (មិនសាកល្បងឡើងវិញ)    |
| `/api/webhooks/[id]/deliveries` | GET         | ការសាកល្បងបញ្ជូនថ្មីៗសម្រាប់ webhook មួយ     |
| `/api/webhooks/validate-url`    | POST        | ផ្ទៀងផ្ទាត់ URL ជាមុន (ការពារ SSRF)          |

`GET /api/webhooks` បិទបាំងកូដសម្ងាត់ជា `<first 10 chars>...` ដើម្បីជៀសវាងការលេចធ្លាយ
នៅលើទំព័ររាយបញ្ជី។ ប្រើ `[id]` GET នៅពេលអ្នកពិតជាត្រូវការកូដសម្ងាត់។

### បង្កើត webhook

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

ប្រសិនបើមិនបានបញ្ចូល `secret` ម៉ាស៊ីនមេនឹងបង្កើតកូដសម្ងាត់ `whsec_<hex>` ហើយត្រឡប់
វានៅក្នុងការឆ្លើយតប។

### សាកល្បង webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

ត្រឡប់ `{ delivered, status, error }`។ មិនមានការសាកល្បងឡើងវិញទេ — មានប្រយោជន៍សម្រាប់
ផ្ទៀងផ្ទាត់យ៉ាងរហ័សថា កម្មវិធីទទួលយក payload និងហត្ថលេខា។

## ផ្ទាំងគ្រប់គ្រង

ទំព័រផ្ទាំងគ្រប់គ្រងនៅ `/dashboard/webhooks` (សូមមើល
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) ផ្តល់នូវ៖

- បង្កើត/កែសម្រួល webhooks ជាមួយកម្មវិធីជ្រើសរើសព្រឹត្តិការណ៍
- សូចនាករស្ថានភាព (សកម្ម / អសកម្ម / មានកំហុស) ដោយផ្អែកលើ `enabled`,
  `failure_count` និង `last_status`
- ការផ្ញើសាកល្បងដោយចុចតែម្តង
- ប៊ូតុងបិទ/បើកដោយដៃ

## ឧទាហរណ៍ Payload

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
    "message": "ការផ្ញើ webhook សាកល្បងពី OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

ទម្រង់វាលសម្រាប់ព្រឹត្តិការណ៍ដែលមិនមែនជា `test.ping` ត្រូវបានកំណត់ដោយកន្លែងហៅដែលបញ្ចេញ
ព្រឹត្តិការណ៍ទាំងនោះ។ ចាត់ទុកវត្ថុ `data` ថាអាចត្រូវគ្នាជាមួយការផ្លាស់ប្តូរនាពេលអនាគត (បន្ថែមវាល កុំពឹងផ្អែកលើ
អវត្តមានរបស់វាល)។

## ការអនុវត្តល្អបំផុត

- **ផ្ទៀងផ្ទាត់ហត្ថលេខារាល់ការផ្ញើ** ជាមួយ body ដើម — វាការពារ
  POSTs ក្លែងក្លាយពីអ្នកណាម្នាក់ដែលទាយត្រូវ URL របស់ webhook របស់អ្នក។
- **ឆ្លើយតបដោយ 2xx ក្នុងរយៈពេល ~5 វិនាទី** — dispatcher នឹងអស់ពេលរង់ចាំនៅ 10 s។ Receiver
  ដែលយឺតនឹងប្រើអស់ការព្យាយាមម្តងទៀត និងបង្កើន `failure_count`។
- **ធ្វើឱ្យ handlers មាន idempotency** — ការព្យាយាមម្តងទៀត និងន័យនៃការផ្ញើយ៉ាងហោចណាស់ម្តង
  មានន័យថាអាចមានទិន្នន័យស្ទួន។
- **ជាវតែអ្វីដែលចាំបាច់** — រាយតែព្រឹត្តិការណ៍ដែលអ្នកពិតជាប្រើប្រាស់ប៉ុណ្ណោះ។ `"*"` នឹង
  បន្ថែមចំណាយលើ receivers ដែលអ្នកមិនគ្រប់គ្រង។
- **តាមដាន `failure_count`** — endpoints នឹងត្រូវបានបិទដោយស្វ័យប្រវត្តិបន្ទាប់ពីបរាជ័យជាប់ៗគ្នា
  10 ដង។ កំណត់ឡើងវិញដោយហៅ `PUT /api/webhooks/[id]` ជាមួយ `enabled: true`
  បន្ទាប់ពីជួសជុល receiver រួច។
- **ប្តូរ secrets ជាប្រចាំ** — ប្រើ `PUT` ដើម្បីកំណត់ `secret` ថ្មី ដាក់ពង្រាយតម្លៃថ្មី
  ទៅកាន់ receiver ហើយបញ្ជាក់តាមរយៈ endpoint សាកល្បង។

## សូមមើលផងដែរ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ផ្ទៃ API គ្រប់គ្រងពេញលេញ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ន័យនៃ circuit breaker / cooldown
  នៅពីក្រោយការបរាជ័យរបស់ provider ដែលត្រូវបានបង្ហាញតាមរយៈ `request.failed`
- ប្រភព៖ `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
