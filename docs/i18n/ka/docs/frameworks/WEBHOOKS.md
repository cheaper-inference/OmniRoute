# Webhooks (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **სიმართლის წყარო:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute შეუძლია HTTP webhook-ების გაშვება პლატფორმის ღონისძიებებზე. გამოიყენეთ ისინი Slack, PagerDuty, Datadog, შიდა სიგნალიზაციის სერვისებთან ან HTTP მიმღებთან ინტეგრირებისთვის.

დისპეტჩერი ხელს აწერს თითოეულ მიწოდებას HMAC-SHA256 ით, ხელახლა ცდის გარდამავალ წარუმატებლობებს, თვალყურს ადევნებს მიწოდების სიჯანსაღეს თითო webhook-ზე და ავტომატურად გამორთავს საბოლოო წერტილებს, რომლებიც მუდმივად მარცხდებიან.

## მხარდაჭერილი ღონისძიებები

`WebhookEvent` ტიპი (`src/lib/webhooks/eventDescriptions.ts`) განსაზღვრავს მხარდაჭერილ მოვლენებს:

| ღონისძიება                | ხანძარი როცა                                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | პროქსიირებული მოთხოვნა წარმატებით სრულდება                                                                             |
| `request.failed`          | მარიონეტული მოთხოვნა ჩაიშლება ყველა retries/fallback შემდეგ                                                            |
| `quota.exceeded`          | API გასაღები კვეთს budget/quota ბარიერს                                                                                |
| `proxy.set_aside`         | მარიონეტული ჯგუფის წევრი განიხილება განმეორებითი უარის შემდეგ (მხოლოდ გარდამავალი)                                     |
| `proxy.pool.exhausted`    | პროქსი აუზის ფარგლების ყველა წევრი განზეა გამოყოფილი                                                                   |
| `provider.reset_redeemed` | საბანკო გადატვირთვის ავტომატური გამოყენება, გამოისყიდა გადატვირთვის კრედიტი ან Claude ყოველკვირეული სესიის გადატვირთვა |
| `provider.exhausted`      | პროვაიდერის ყველა ანგარიში კლებულობს (ყველა პროვაიდერზე მაქსიმუმ ერთხელ ყოველ 10 წუთში)                                |
| `connection.auth_failed`  | ერთი ანგარიშის ავტორიზაცია ვერ მოხერხდა ან საჭიროებს ხელახლა ავთენტიფიკაციას (საჭიროა აშკარა გამოწერა)                 |
| `token.refresh_failed`    | OAuth ტოკენის განახლება ვერ ხერხდება პროვაიდერთან კავშირისთვის (საჭიროა აშკარა გამოწერა)                               |
| `test.ping`               | სინთეტიკური მოვლენა, რომელიც გამოიყენება ტესტის საბოლოო წერტილის მიერ                                                  |

გამოწერები იღებს `"*"` სტანდარტული ღონისძიებებისთვის. დაუმატეთ `"token.refresh_failed"` ცალსახად, რათა მიიღოთ OAuth განახლების გაფრთხილებები, მათ შორის `"*"` ით გამოწერისას. განახლების სიგნალები ატარებს პროვაიდერს, კავშირი ID და ფიქსირებული `refresh_failed` კლასიფიკაცია. სერთიფიკატები და შეცდომის დეტალები გამორიცხულია.

> შენიშვნა: დისპეჩერი API არის სადენიანი, მაგრამ წარმოების გამოძახების ადგილები ზოგიერთი არა-`test.ping` მოვლენისთვის ჯერ კიდევ დაშვებულია. შეამოწმეთ `grep dispatchEvent` რომ ნახოთ, რომელი ბილიკები მიმართავს ამჟამად დისპეტჩერს თქვენს გამოშვებაში.

### `connection.auth_failed`

ასახელებს პროვაიდერის ფონდის ერთ ანგარიშს (კავშირს), რომელმაც ვერ გაიარა ავტორიზაცია, ასე რომ, ოპერატორი გაიგებს გაუქმებული შესვლის შესახებ, ხოლო როუტერი განაგრძობს კლიენტების მომსახურებას სხვა ანგარიშებიდან. მას ორი წყარო აგზავნის:

- `stage: "request"`: პირდაპირ მოთხოვნამ მიიღო 401/403 ავტორიზაციის განაჩენი ამ ანგარიშისთვის და როუტერი გადავიდა. მაქსიმუმ ერთხელ თითო ანგარიშზე ყოველ 10 წუთში. მოთხოვნა, რომლის ჟეტონი დროულად განახლდა და ხელახალი ცდა წარმატებით დასრულდა, არაფერს აგზავნის.
- `needsReauth: true`: ანგარიშის სტატუსი გადატანილია `expired` ზე (უარყოფილი განახლების ჟეტონი, გამოტოვებული განახლების ნიშანი, გაუქმებული შესვლა). იგზავნება ერთხელ ეპიზოდში, არასოდეს მოტყუებული; `stage` არის `"request"`, როდესაც პირდაპირი მოთხოვნა აჩერებს ანგარიშს და `"refresh"` ფონური განახლებისთვის და ჯანმრთელობის შემოწმებისთვის. პენსიაზე გასული პროვაიდერი არ არის მოხსენებული.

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

`account` არის კავშირის საჩვენებელი სახელი ან მისი ნიღბიანი ელფოსტა. `code` არის მანქანის მოკლე კოდი (upstream შეცდომის კოდი ან OmniRoute ის შეცდომის კლასი); თავისუფალი ტექსტი გამორთულია. ტვირთამწეობა არასოდეს ატარებს ჟეტონებს, განახლების ტოკენებს ან ზედა დინების რეაგირების ორგანოებს.

`token.refresh_failed` მსგავსად, ეს ღონისძიება არ არის დაფარული `*` გამოწერით: ვებჰუკი მას იღებს მხოლოდ მაშინ, როდესაც მისი მოვლენების სია დაასახელებს `connection.auth_failed`.

## არქიტექტურა

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

მუშაკი იწყებს Node.js სერვერს და განაახლებს მომლოდინე მიწოდებას გადატვირთვის შემდეგ. თითოეული რიგში მიწოდება ატარებს ერთსა და იმავე `X-Webhook-Id` ყველა მცდელობისას. გადატვირთვა მას შემდეგ, რაც მიმღები მიიღებს მოთხოვნას და სანამ SQLite ჩაწერს, შედეგი შეიძლება გამოიწვიოს დუბლიკატი. მიმღებებს შეუძლიათ გამოიყენონ ID დუბლიკატისთვის.

## HMAC ხელმოწერა

როდესაც ვებჰუკს აქვს `secret`, OmniRoute JSON სხეულს ხელს აწერს და აგზავნის:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <მოვლენა>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> სათაურების სახელები იყენებს `X-Webhook-*` პრეფიქსს (და არა `X-OmniRoute-*`-ს). ხელმოწერის
> მნიშვნელობაა `sha256=<hex>` — გადაამოწმეთ სრული პრეფიქსი.

თუ `createWebhook` გამოძახებულია საიდუმლოს გარეშე, DB მოდული თავად აგენერირებს მას
(`whsec_<48 hex>`), ამიტომ ყველა ვებჰუკს ნაგულისხმევად აქვს ხელმოწერა.

### მიმღებზე გადამოწმება

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ყოველთვის გადაამოწმეთ მოთხოვნის **დაუმუშავებელი** სხეული, JSON-ის ნებისმიერ გარჩევამდე.

## ხელახლა ცდა და წარუმატებლობის პოლიტიკა

რიგში მიწოდება იყენებს შემდეგ პოლიტიკას:

- 10 წამი თითო მცდელობაზე (`AbortController`).
- HTTP 2xx ითვლება წარმატებად.
- HTTP 4xx და დაბლოკილი მიმართულებები ვერ ხერხდება ხელახალი ცდის გარეშე. გადამისამართებებს ამოწმებს გამავალი URL მცველი ყოველი ჰოპის დროს.
- HTTP 5xx და ქსელის შეცდომები ხელახლა განიხილება ექსპონენციალური უკან დახევით: `2^attempt * 1000 ms` (1s, 2s, 4s).
- ოთხი მცდელობის შემდეგ, მიწოდება ჩაიწერება, როგორც წარუმატებელი.
- თითოეული მიწოდება განაახლებს `last_triggered_at`, `last_status` და ან გადატვირთავს ან ზრდის `failure_count`.
- ვებჰუკი `failure_count >= 10` ით ავტომატურად გამორთულია.

## მონაცემთა ბაზა

ცხრილი `webhooks` (მიგრაცია `011_webhooks.sql`):

| სვეტი               | ტიპი    | შენიშვნები                                                    |
| ------------------- | ------- | ------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                          |
| `url`               | TEXT    | დანიშნულება URL                                               |
| `events`            | TEXT    | JSON მასივი; ნაგულისხმევი `["*"]`                             |
| `secret`            | TEXT    | HMAC საიდუმლო (ავტომატურად გენერირებული, თუ არ არის მოცემული) |
| `enabled`           | INT     | 0/1; ნაგულისხმევად არის 1                                     |
| `description`       | TEXT    | პირობითი ადამიანის ეტიკეტი                                    |
| `created_at`        | TEXT    | `datetime('now')`                                             |
| `last_triggered_at` | TEXT    | განახლებულია მიწოდების ყოველი მცდელობისას                     |
| `last_status`       | INT     | ბოლო მცდელობის HTTP სტატუსი (0 = ქსელი)                       |
| `failure_count`     | INT     | გადადის 0-ზე წარმატების შემთხვევაში, + 1 წარუმატებლობისას     |

მიწოდების ისტორია შენარჩუნებულია გამოყოფილ `webhook_deliveries` ცხრილში (მიგრაცია `069_webhook_deliveries.sql`), როდესაც მიწოდება მიაღწევს საბოლოო შედეგს, გარდა `webhooks` მწკრივის საერთო მრიცხველებისა. `webhook_delivery_queue` ცხრილი ინახავს მომლოდინე დატვირთვას, მცდელობების დათვლას და განმეორებით ცდის გრაფიკებს დასრულებამდე. სახის მეტამონაცემები (Slack / Discord / Telegram / მორგებული დატვირთვის ტრანსფორმატორები) დაემატა `070_webhooks_kind_metadata.sql`.

## REST API

ყველა endpoint მოითხოვს მართვის ავტორიზაციას (`requireManagementAuth`).

| Endpoint                        | მეთოდი | აღწერა                                                    |
| ------------------------------- | ------ | --------------------------------------------------------- |
| `/api/webhooks`                 | GET    | webhook-ების სია (საიდუმლოები შენიღბულია)                 |
| `/api/webhooks`                 | POST   | webhook-ის შექმნა                                         |
| `/api/webhooks/[id]`            | GET    | webhook-ის დეტალები (სრული საიდუმლო)                      |
| `/api/webhooks/[id]`            | PUT    | ველების განახლება                                         |
| `/api/webhooks/[id]`            | DELETE | წაშლა                                                     |
| `/api/webhooks/[id]/test`       | POST   | `test.ping`-ის გაგზავნა (განმეორებითი მცდელობების გარეშე) |
| `/api/webhooks/[id]/deliveries` | GET    | ერთი webhook-ის მიწოდების ბოლო მცდელობები                 |
| `/api/webhooks/validate-url`    | POST   | URL-ის წინასწარი ვალიდაცია (SSRF-ისგან დაცვა)             |

`GET /api/webhooks` სიების გვერდებზე გაჟონვის თავიდან ასაცილებლად საიდუმლოს
`<first 10 chars>...` ფორმატში ნიღბავს. როდესაც საიდუმლო ნამდვილად გჭირდებათ, გამოიყენეთ `[id]` GET.

### webhook-ის შექმნა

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

თუ `secret` გამოტოვებულია, სერვერი ქმნის `whsec_<hex>` საიდუმლოს და მას
პასუხში აბრუნებს.

### webhook-ის ტესტირება

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

აბრუნებს `{ delivered, status, error }`-ს. განმეორებითი მცდელობები არ სრულდება — ეს სასარგებლოა
იმის სწრაფად შესამოწმებლად, მიმღები იღებს თუ არა payload-სა და ხელმოწერას.

## მართვის პანელი

მართვის პანელის გვერდი მისამართზე `/dashboard/webhooks` (იხილეთ
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) უზრუნველყოფს:

- ვებჰუკების შექმნას/რედაქტირებას მოვლენების ამრჩევით
- სტატუსის ინდიკატორს (აქტიური / არააქტიური / შეცდომიანი), რომელიც ეფუძნება `enabled`,
  `failure_count` და `last_status` მნიშვნელობებს
- სატესტო მიწოდებას ერთი დაწკაპუნებით
- ხელით ჩართვის/გამორთვის გადამრთველს

## სასარგებლო დატვირთვის მაგალითები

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
    "message": "სატესტო ვებჰუკის მიწოდება OmniRoute-იდან",
    "webhookId": "<uuid>"
  }
}
```

არა-`test.ping` მოვლენების ველების სტრუქტურა განისაზღვრება მათი გამომგზავნი გამოძახების ადგილებით;
`data` ობიექტი განიხილეთ, როგორც მომავალ ცვლილებებთან თავსებადი (დაამატეთ ველები და ნუ დაეყრდნობით
მათ არარსებობას).

## საუკეთესო პრაქტიკები

- **ყოველი მიწოდებისას გადაამოწმეთ ხელმოწერა** დაუმუშავებელ სხეულთან მიმართებით — ეს ხელს უშლის
  ყალბ POST მოთხოვნებს ნებისმიერი პირისგან, ვინც თქვენს ვებჰუკის URL-ს გამოიცნობს.
- **დააბრუნეთ 2xx პასუხი დაახლოებით 5 წამში** — დისპეტჩერის მოლოდინის ვადა 10 წამში იწურება. ნელი
  მიმღებები განმეორებით მცდელობებს დახარჯავენ და `failure_count` მნიშვნელობას გაზრდიან.
- **ჰენდლერები იდემპოტენტური გახადეთ** — განმეორებითი მცდელობები და სულ მცირე ერთხელ მიწოდების სემანტიკა
  ნიშნავს, რომ დუბლიკატები შესაძლებელია.
- **გამოიწერეთ მინიმალურად** — ჩამოთვალეთ მხოლოდ ის მოვლენები, რომლებსაც რეალურად ამუშავებთ; `"*"`
  დამატებით ხარჯს წარმოშობს მიმღებებზე, რომლებსაც თქვენ არ აკონტროლებთ.
- **თვალი ადევნეთ `failure_count`-ს** — ენდპოინტები ზედიზედ 10 წარუმატებლობის შემდეგ ავტომატურად
  ითიშება; მიმღების გამოსწორების შემდეგ მრიცხველი გაანულეთ `PUT /api/webhooks/[id]` გამოძახებით,
  სადაც მითითებულია `enabled: true`.
- **პერიოდულად განაახლეთ საიდუმლოები** — `PUT` მოთხოვნით დააყენეთ ახალი `secret`, ახალი მნიშვნელობა
  განათავსეთ მიმღებზე და სატესტო ენდპოინტის მეშვეობით დაადასტურეთ.

## აგრეთვე იხილეთ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — მართვის API-ის სრული ზედაპირი
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — პროვაიდერის იმ შეფერხებების უკან არსებული circuit breaker / cooldown
  სემანტიკა, რომლებიც `request.failed`-ის მეშვეობით არის წარმოდგენილი
- წყარო: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
