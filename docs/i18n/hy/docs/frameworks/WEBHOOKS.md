# Webhooks (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Ճշմարտության աղբյուրը.** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute կարող է գործարկել HTTP վեբ-կեռիկներ հարթակի իրադարձությունների վրա: Օգտագործեք դրանք Slack, PagerDuty, Datadog-ի, ներքին ահազանգման ծառայությունների կամ HTTP ստացողի հետ ինտեգրվելու համար:

Դիսպետչերը ստորագրում է յուրաքանչյուր առաքում HMAC-SHA256 ով, կրկնում է անցողիկ ձախողումները, հետևում է առաքման առողջությանը յուրաքանչյուր վեբ-կապիկի համար և ավտոմատ անջատում է վերջնակետերը, որոնք անընդհատ ձախողվում են:

## Աջակցվող իրադարձություններ

`WebhookEvent` տեսակը (`src/lib/webhooks/eventDescriptions.ts`) սահմանում է աջակցվող իրադարձությունները.

| Իրադարձություն            | Հրդեհներ, երբ                                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Վստահված հարցումը հաջողությամբ ավարտվում է                                                                      |
| `request.failed`          | Վստահված հարցումը ձախողվում է բոլոր retries/fallback հետո                                                       |
| `quota.exceeded`          | API բանալին անցնում է budget/quota շեմը                                                                         |
| `proxy.set_aside`         | Վստահված խմբի անդամը մի կողմ է դրվում կրկնակի մերժումներից հետո (միայն անցումային)                              |
| `proxy.pool.exhausted`    | Վստահված անձի լողավազանի շրջանակի յուրաքանչյուր անդամ մի կողմ է դրված                                           |
| `provider.reset_redeemed` | Ավտոմատ կիրառման բանկային վերակայումները մարեցին վերակայված վարկը կամ Claude շաբաթական աշխատաշրջանի վերակայումը |
| `provider.exhausted`      | Պրովայդերի յուրաքանչյուր հաշիվ սառչում է (առավելագույնը մեկ մատակարարի յուրաքանչյուր 10 րոպեն մեկ)              |
| `connection.auth_failed`  | Մեկ հաշվի նույնականացումը ձախողվեց կամ նորից նույնականացման կարիք ունի (պահանջվում է հստակ բաժանորդագրություն)  |
| `token.refresh_failed`    | OAuth նշանի թարմացումը ձախողվում է մատակարարի միացման համար (պահանջվում է հստակ բաժանորդագրություն)             |
| `test.ping`               | Սինթետիկ իրադարձություն, որն օգտագործվում է թեստի վերջնակետի կողմից                                             |

Բաժանորդագրություններն ընդունում են `"*"` ստանդարտ իրադարձությունների համար: Պարզապես ավելացրեք `"token.refresh_failed"` OAuth թարմացման ծանուցումներ ստանալու համար, ներառյալ `"*"` ով բաժանորդագրվելիս: Թարմացման ազդանշանները կրում են մատակարարի, կապի ID և ֆիքսված `refresh_failed` դասակարգումը: Հավատարմագրերը և վերին հոսքի սխալի մանրամասները բացառված են:

> Նշում. dispatcher API լարով է միացված, սակայն որոշ ոչ `test.ping` իրադարձությունների արտադրական զանգերի կայքերը դեռևս վայրէջք են կատարում: Ստուգեք `grep dispatchEvent` ՝ տեսնելու, թե որ ուղիներն են ներկայումս կանչում դիսպետչերին ձեր թողարկման մեջ:

### `connection.auth_failed`

Անվանում է մատակարարի լողավազանի մեկ հաշիվը (միացումը), որի նույնականացումը ձախողվել է, այնպես որ օպերատորն իմանում է չեղյալ համարվող մուտքի մասին, մինչդեռ երթուղիչը շարունակում է սպասարկել մյուս հաշիվներից հաճախորդներին: Երկու աղբյուր ուղարկում են.

- `stage: "request"`. ուղիղ հարցումը ստացել է 401/403 վավերացման վճիռ այս հաշվի համար, և երթուղիչը շարժվել է: Ամեն 10 րոպեն մեկ հաշվի համար առավելագույնը մեկ անգամ: Հարցումը, որի նշանը ժամանակին թարմացվել է, և որի կրկնությունը հաջողվել է, ոչինչ չի ուղարկում:
- `needsReauth: true`. հաշվի կարգավիճակը տեղափոխվել է `expired` (մերժված թարմացման նշան, բացակայող թարմացման նշան, չեղարկված մուտք): Ուղարկվել է մեկ դրվագում, երբեք չի խաբվել; `stage` `"request"` է, երբ կենդանի հարցումը կայանել է հաշիվը և `"refresh"` ֆոնային թարմացումների և առողջության ստուգումների համար: Թոշակի անցած մատակարարը չի հաղորդվում:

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

`account` կապի ցուցադրվող անունն է կամ դրա դիմակավորված էլ. `code` մեքենայի կարճ կոդ է (վերընթաց սխալի կոդ կամ OmniRoute ի սխալի դաս); ազատ տեքստը հանվել է: Օգտակար բեռը երբեք չի կրում խորհրդանիշներ, թարմացման նշաններ կամ արձագանքման մարմիններ:

Ինչպես `token.refresh_failed`, այս իրադարձությունը չի ծածկվում `*` բաժանորդագրությամբ. վեբ-կապը ստանում է այն միայն այն ժամանակ, երբ իր իրադարձությունների ցանկը անվանում է `connection.auth_failed`:

## Ճարտարապետություն

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Աշխատողը սկսում է Node.js սերվերից և վերագործարկումից հետո վերսկսում է սպասող առաքումները: Յուրաքանչյուր հերթագրված առաքում կրում է նույն `X-Webhook-Id` բոլոր փորձերի ժամանակ: Վերագործարկվելուց հետո ստացողի կողմից հարցումն ընդունելուց և մինչ SQLite գրանցումը, արդյունքը կարող է կրկնօրինակ առաջացնել: Ստացողները կարող են օգտագործել ID կրկնօրինակելու համար:

## HMAC ստորագրում

Երբ վեբհուկն ունի `secret`, OmniRoute-ը ստորագրում է JSON մարմինը և ուղարկում՝

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Վերնագրերի անուններն օգտագործում են `X-Webhook-*` նախածանցը (ոչ թե `X-OmniRoute-*`)։ Ստորագրության
> արժեքը `sha256=<hex>` է․ ստուգեք ամբողջ նախածանցը։

Եթե `createWebhook`-ը կանչվում է առանց secret-ի, DB մոդուլը ստեղծում է այն
(`whsec_<48 hex>`), ուստի բոլոր վեբհուկները լռելյայն ստորագրվում են։

### Ստուգում ստացողի կողմում

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Միշտ ստուգեք հարցման **չմշակված** մարմնի հիման վրա՝ նախքան JSON-ի որևէ վերլուծում։

## Կրկին փորձեր և ձախողման քաղաքականություն

Հերթագրված առաքումները օգտագործում են հետևյալ քաղաքականությունը.

- 10 վայրկյան թայմաութ յուրաքանչյուր փորձից (`AbortController`):
- HTTP 2xx-ը համարվում է հաջողություն:
- HTTP 4xx և արգելափակված ուղղությունները ձախողվում են առանց կրկնելու: Վերահղումները ստուգվում են ելքային URL պահակի կողմից յուրաքանչյուր ցատկում:
- HTTP 5xx և ցանցային սխալները կրկին փորձարկվում են էքսպոնենցիալ հետադարձ անջատմամբ՝ `2^attempt * 1000 ms` (1s, 2s, 4s):
- Չորս փորձից հետո առաքումը գրանցվում է որպես ձախողված:
- Յուրաքանչյուր առաքում թարմացնում է `last_triggered_at`, `last_status` և կամ վերակայում կամ ավելացնում է `failure_count`:
- `failure_count >= 10` ով վեբ-կապը ավտոմատ կերպով անջատված է:

## Տվյալների բազա

Աղյուսակ `webhooks` (միգրացիա `011_webhooks.sql`):

| Սյունակ             | Տեսակ   | Նշումներ                                                    |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | Նպատակակետ URL                                              |
| `events`            | TEXT    | JSON զանգված; լռելյայն `["*"]`                              |
| `secret`            | TEXT    | HMAC գաղտնիք (ավտոմատ ստեղծվում է, եթե տրված չէ)            |
| `enabled`           | INT     | 0/1; կանխադրված է 1                                         |
| `description`       | TEXT    | Ընտրովի մարդկային պիտակ                                     |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | Թարմացվում է առաքման յուրաքանչյուր փորձի ժամանակ            |
| `last_status`       | INT     | Վերջին փորձի HTTP կարգավիճակը (0 = ցանց)                    |
| `failure_count`     | INT     | Հաջողության դեպքում վերականգնվում է 0, ձախողման դեպքում + 1 |

Առաքման պատմությունը պահպանվում է հատուկ `webhook_deliveries` աղյուսակում (միգրացիոն `069_webhook_deliveries.sql`), երբ առաքումը հասնում է վերջնական արդյունքի՝ ի լրումն `webhooks` շարքի համախառն հաշվիչների: `webhook_delivery_queue` աղյուսակը պահում է սպասող ծանրաբեռնվածությունները, փորձերի հաշվումները և նորից փորձերի ժամանակացույցերը մինչև ավարտը: Բարի մետատվյալներ (Slack / Discord / Telegram / հարմարեցված բեռնվածքի տրանսֆորմատորներ) ավելացվել է `070_webhooks_kind_metadata.sql` կողմից:

## REST API

Բոլոր վերջնակետերը պահանջում են կառավարման auth (`requireManagementAuth`):

| Վերջնակետ                       | Մեթոդ  | Նկարագրություն                                   |
| ------------------------------- | ------ | ------------------------------------------------ |
| `/api/webhooks`                 | GET    | Ցուցակել վեբ-կեռիկներ (գաղտնիքները դիմակավորված) |
| `/api/webhooks`                 | POST   | Ստեղծեք վեբ կեռիկ                                |
| `/api/webhooks/[id]`            | GET    | Webhook մանրամասները (ամբողջական գաղտնիք)        |
| `/api/webhooks/[id]`            | PUT    | Թարմացնել դաշտերը                                |
| `/api/webhooks/[id]`            | DELETE | Հեռացնել                                         |
| `/api/webhooks/[id]/test`       | POST   | Կրակել `test.ping` (կրկնելուց չկա)               |
| `/api/webhooks/[id]/deliveries` | GET    | Մեկ վեբ-կեռիկի առաքման վերջին փորձերը            |
| `/api/webhooks/validate-url`    | POST   | Թռիչքից առաջ URL վավերացում (SSRF պահակ)         |

`GET /api/webhooks` թաքցնում է `<first 10 chars>...` ի գաղտնիքը՝ ցուցակման էջերում արտահոսքից խուսափելու համար: Օգտագործեք `[id]` GET ն, երբ իրականում ձեզ անհրաժեշտ է գաղտնիքը:

### Ստեղծեք վեբ կեռիկ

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

Եթե `secret` բաց թողնված է, սերվերը ստեղծում է `whsec_<hex>` գաղտնիք և վերադարձնում այն պատասխանում:

### Փորձնական վեբ-կեռիկ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Վերադարձնում է `{ delivered, status, error }`. Կրկին փորձեր չեն կատարվում — օգտակար է արագ հաստատելու համար, որ ստացողը ընդունում է օգտակար բեռը և ստորագրությունը:

## Կառավարման վահանակ

`/dashboard/webhooks` հասցեում գտնվող կառավարման վահանակի էջը (տե՛ս
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) տրամադրում է՝

- Իրադարձությունների ընտրիչով վեբհուքերի ստեղծում/խմբագրում
- Կարգավիճակի ցուցիչ (ակտիվ / ոչ ակտիվ / սխալով)՝ հիմնված `enabled`,
  `failure_count` և `last_status` դաշտերի վրա
- Թեստային առաքում մեկ սեղմումով
- Ձեռքով միացնելու/անջատելու փոխարկիչ

## Օգտակար բեռի օրինակներ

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

Ոչ `test.ping` իրադարձությունների դաշտերի կառուցվածքները սահմանվում են դրանք
արձակող կանչի վայրերով․ `data` օբյեկտը դիտարկեք որպես հետագա փոփոխությունների
հետ համատեղելի (դաշտեր ավելացրեք, մի՛ հիմնվեք դրանց բացակայության վրա)։

## Լավագույն գործելակերպեր

- **Յուրաքանչյուր առաքման ժամանակ ստուգեք ստորագրությունը**՝ համեմատելով այն
  չմշակված մարմնի հետ․ սա կանխում է կեղծված POST հարցումները յուրաքանչյուրից,
  ով կռահել է ձեր վեբհուքի URL-ը։
- **Պատասխանեք 2xx կոդով մոտավորապես 5 վայրկյանի ընթացքում**․ դիսպետչերի
  սպասման ժամանակը սպառվում է 10 վրկ անց։ Դանդաղ ընդունիչները կսպառեն
  կրկնափորձերը և կմեծացնեն `failure_count`-ը։
- **Մշակիչները դարձրեք իդեմպոտենտ**․ կրկնափորձերը և առնվազն մեկ անգամ
  առաքման սեմանտիկան նշանակում են, որ կրկնօրինակներ հնարավոր են։
- **Բաժանորդագրվեք նվազագույն ծավալով**․ նշեք միայն այն իրադարձությունները,
  որոնք իրականում օգտագործում եք․ `"*"`-ը ծախս կավելացնի ձեր կողմից
  չվերահսկվող ընդունիչների վրա։
- **Հետևեք `failure_count`-ին**․ վերջնակետերն ավտոմատ անջատվում են 10
  հաջորդական ձախողումից հետո։ Ընդունիչը շտկելուց հետո զրոյացրեք այն՝ կանչելով
  `PUT /api/webhooks/[id]`՝ `enabled: true` արժեքով։
- **Պարբերաբար փոխեք գաղտնիքները**․ `PUT` հարցմամբ սահմանեք նոր `secret`,
  նոր արժեքը տեղակայեք ընդունիչում և հաստատեք թեստային վերջնակետի միջոցով։

## Տե՛ս նաև

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — կառավարման API-ի ամբողջական մակերեսը
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — մատակարարի ձախողումների հիմքում ընկած circuit breaker / cooldown
  սեմանտիկան, որը ցուցադրվում է `request.failed`-ի միջոցով
- Աղբյուր՝ `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
