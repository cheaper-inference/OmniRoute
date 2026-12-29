# Webhooks (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Tushen gaskiya:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, za, `src/app/api/webhooks/`

OmniRoute na iya kashe HTTP webhooks akan abubuwan dandali. Yi amfani da su don haɗawa tare da Slack, PagerDuty, Datadog, sabis na faɗakarwa na ciki, ko kowane mai karɓar HTTP.

Mai aikawa yana sanya alamar kowane bayarwa tare da HMAC-SHA256, yana sake gwada gazawar wucin gadi, yana bin lafiyar isar da saƙon kowane gidan yanar gizo, kuma yana hana ƙarshen ƙarshen abubuwan da ke ci gaba da kasawa.

## Abubuwan Taimako

Nau'in `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) yana bayyana abubuwan da aka goyan baya:

| Lamarin                   | Wuta lokacin                                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | An kammala buƙatun wakili cikin nasara                                                                                 |
| `request.failed`          | Neman wakili ya gaza bayan duk retries/fallback                                                                        |
| `quota.exceeded`          | Maɓallin API ya ketare madaidaicin budget/quota                                                                        |
| `proxy.set_aside`         | An keɓe memba na tafkin wakili bayan an ƙi maimaitawa (canji kawai)                                                    |
| `proxy.pool.exhausted`    | An keɓe kowane memba na keɓan wurin wurin wakilta                                                                      |
| `provider.reset_redeemed` | Sake saitin banki da aka yi amfani da shi ta atomatik ya fanshi ƙimar sake saiti ko sake saitin zaman mako-mako Claude |
| `provider.exhausted`      | Kowane asusu na mai badawa yana sanyaya (akalla sau ɗaya kowane mai bayarwa kowane minti 10)                           |
| `connection.auth_failed`  | Asusu ɗaya ya gaza tantancewa ko yana buƙatar sake tabbatarwa (ana buƙatar biyan kuɗi bayyane)                         |
| `token.refresh_failed`    | Warkar da alamar OAuth ta kasa don haɗin mai bayarwa (ana buƙatar biyan kuɗi bayyane)                                  |
| `test.ping`               | Lamarin da aka yi amfani da shi ta hanyar ƙarshen gwajin                                                               |

Biyan kuɗi suna karɓar `"*"` don daidaitattun abubuwan da suka faru. Ƙara `"token.refresh_failed"` a sarari don karɓar faɗakarwar wartsakewa OAuth, gami da lokacin biyan kuɗi tare da `"*"`. Fadakarwa na wartsake suna ɗaukar mai bayarwa, haɗin ID da ƙayyadaddun ƙayyadaddun `refresh_failed`. An keɓe takaddun shaida da cikakkun bayanan kuskure.

> Lura: mai aikawa API yana da waya, amma wuraren samarwa don wasu abubuwan da ba na `test.ping` ba har yanzu suna sauka. Bincika `grep dispatchEvent` don ganin waɗanne hanyoyi a halin yanzu ke kiran mai aikawa a cikin sakin ku.

### `connection.auth_failed`

Suna sunan asusu ɗaya (haɗin) na tafkin mai bada da ya gaza tantancewa, don haka ma'aikaci ya koyi game da soke shiga yayin da na'ura mai ba da hanya tsakanin hanyoyin sadarwa ke ci gaba da yiwa abokan ciniki hidima daga sauran asusun. Majiyoyi biyu sun aiko da shi:

- `stage: "request"`: buƙatun kai tsaye ya sami hukunci 401/403 auth na wannan asusun kuma na'ura mai ba da hanya tsakanin hanyoyin sadarwa ya ci gaba. Aƙalla sau ɗaya a cikin asusun kowane minti 10. Buƙatar wadda alamar ta sami wartsake cikin lokaci kuma wanda sake gwadawa ya yi nasara ba ya aika da komai.
- `needsReauth: true`: Matsayin asusun ya koma `expired` (alamar wartsakewa da aka ƙi, alamar refresh ta ɓace, shiga da aka soke). An aika sau ɗaya a kowane episode, ba a taɓa cirewa ba; `stage` shine `"request"` lokacin da buƙatun kai tsaye yayi fakin asusu da `"refresh"` don wartsakewa da duba lafiya. Ba a bayar da rahoton mai bada ritaya ba.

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

`account` shine sunan nunin haɗin, ko imel ɗin sa wanda aka rufe. `code` gajeriyar lambar inji ce (lambar kuskure na sama ko ajin kuskuren OmniRoute); an jefar da rubutu kyauta. Nauyin kuɗin da ake biya baya ɗaukar alamu, alamun wartsakewa ko ƙungiyoyin mayar da martani.

Kamar `token.refresh_failed`, wannan taron ba a rufe shi ta hanyar biyan kuɗin `*` : ƙugiya ta yanar gizo tana karɓar sa ne kawai idan jerin abubuwan da suka faru suna `connection.auth_failed`.

## Gine-gine

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Ma'aikacin yana farawa da uwar garken Node.js kuma yana ci gaba da isar da saƙon bayan an sake farawa. Kowane isar da layi yana ɗaukar `X-Webhook-Id` iri ɗaya akan duk ƙoƙarin. Sake farawa bayan mai karɓa ya karɓi buƙatar kuma kafin SQLite ya rubuta sakamakon zai iya haifar da kwafi. Masu karɓa za su iya amfani da ID don cirewa.

## Sa Hannun HMAC

Lokacin da webhook yake da `secret`, OmniRoute yana sanya wa JSON body hannu sannan ya aika:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Sunayen headers suna amfani da prefix na `X-Webhook-*` (ba `X-OmniRoute-*` ba). Ƙimar sa hannun
> ita ce `sha256=<hex>` — tabbatar da cikakken prefix.

Idan an kira `createWebhook` ba tare da secret ba, module na DB yana ƙirƙirar ɗaya
(`whsec_<48 hex>`) domin haka duk webhooks suna da sa hannu ta tsohuwa.

### Tabbatarwa a kan mai karɓa

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Koyaushe tabbatar ta amfani da **raw** request body, kafin duk wani JSON parsing.

## Sake gwadawa & Manufar gazawa

Isar da sahu na amfani da manufofin mai zuwa:

- 10 daƙiƙa ya ƙare a kowane ƙoƙari (`AbortController`).
- HTTP 2xx kirga kamar nasara.
- HTTP 4xx kuma wuraren da aka toshe sun kasa ba tare da sake gwadawa ba. Mai gadin URL mai fita yana duba turawa a kowane bulo.
- HTTP 5xx da kurakurai na cibiyar sadarwa ana sake gwada su tare da bayanan baya: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Bayan ƙoƙari huɗu, ana yin rikodin isar da abin da ya kasa.
- Kowane bayarwa yana ɗaukaka `last_triggered_at`, `last_status`, kuma ko dai ya sake saiti ko ƙara `failure_count`.
- Ana kashe ƙugiyar gidan yanar gizo mai `failure_count >= 10` ta atomatik.

## Database

Table `webhooks` (hijira `011_webhooks.sql`):

| Rukunin             | Nau'in  | Bayanan kula                                               |
| ------------------- | ------- | ---------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                       |
| `url`               | TEXT    | Makoma URL                                                 |
| `events`            | TEXT    | JSON tsararru; tsoho `["*"]`                               |
| `secret`            | TEXT    | sirrin HMAC (wanda aka yi ta atomatik idan ba a ba shi ba) |
| `enabled`           | INT     | 0/1; gazawar zuwa 1                                        |
| `description`       | TEXT    | Tambarin ɗan adam na zaɓi                                  |
| `created_at`        | TEXT    | `datetime('now')`                                          |
| `last_triggered_at` | TEXT    | An sabunta akan kowane ƙoƙarin bayarwa                     |
| `last_status`       | INT     | Matsayin HTTP na ƙoƙari na ƙarshe (0 = cibiyar sadarwa)    |
| `failure_count`     | INT     | Yana sake saitawa zuwa 0 akan nasara, + 1 akan gazawa      |

Tarihin isarwa yana dawwama a cikin keɓaɓɓen tebur `webhook_deliveries` ( ƙaura `069_webhook_deliveries.sql`) lokacin da isarwa ta kai ga sakamako na ƙarshe, ban da jimlar ƙididdiga akan jeri `webhooks`. Teburin `webhook_delivery_queue` yana adana kayan aiki masu jiran gado, ƙididdige ƙoƙari da sake gwada jadawalin har sai an gama. Nau'in metadata (Slack / Discord / Telegram / na'ura mai ɗaukar nauyi na al'ada) an ƙara ta `070_webhooks_kind_metadata.sql`.

## REST API

Duk endpoints suna buƙatar tabbatarwar gudanarwa (`requireManagementAuth`).

| Endpoint                        | Hanya  | Bayani                                            |
| ------------------------------- | ------ | ------------------------------------------------- |
| `/api/webhooks`                 | GET    | Jera webhooks (an ɓoye sirrika)                   |
| `/api/webhooks`                 | POST   | Ƙirƙiri webhook                                   |
| `/api/webhooks/[id]`            | GET    | Cikakken bayani na webhook (cikakken sirri)       |
| `/api/webhooks/[id]`            | PUT    | Sabunta filaye                                    |
| `/api/webhooks/[id]`            | DELETE | Cire                                              |
| `/api/webhooks/[id]/test`       | POST   | Aika `test.ping` (ba tare da sake gwadawa ba)     |
| `/api/webhooks/[id]/deliveries` | GET    | Yunƙuran isarwa na baya-bayan nan na webhook ɗaya |
| `/api/webhooks/validate-url`    | POST   | Tabbatar da URL kafin aikawa (kariyar SSRF)       |

`GET /api/webhooks` yana ɓoye sirrin zuwa `<first 10 chars>...` domin hana fallasa shi
a shafukan jeri. Yi amfani da GET na `[id]` lokacin da kake buƙatar sirrin a zahiri.

### Ƙirƙiri webhook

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

Idan ba a saka `secret` ba, sabar tana ƙirƙirar sirrin `whsec_<hex>` sannan ta mayar
da shi a cikin amsar.

### Gwada webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Yana mayar da `{ delivered, status, error }`. Ba a yin sake gwadawa — wannan yana da amfani wajen
tabbatarwa cikin sauri cewa mai karɓa yana amincewa da payload da sa hannun.

## Dashboard

Shafin dashboard da ke `/dashboard/webhooks` (duba
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) yana samar da:

- Ƙirƙira/gyara webhooks tare da mai zaɓen event
- Alamar matsayi (mai aiki / mara aiki / mai kuskure) bisa `enabled`,
  `failure_count`, da `last_status`
- Isarwar gwaji da dannawa sau ɗaya
- Sauya kunna/kashewa da hannu

## Misalan Payload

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
    "message": "Isarwar webhook ta gwaji daga OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Tsarin filaye na events waɗanda ba `test.ping` ba ana bayyana su ne ta wuraren kiran da ke fitar
da su; ɗauki abin `data` a matsayin mai dacewa da nau'ikan gaba (ƙara filaye, kada a dogara da
rashinsu).

## Ingantattun Hanyoyin Aiki

- **Tabbatar da signature a kowace isarwa** ta hanyar kwatanta shi da ainihin body — wannan yana hana
  POSTs na bogi daga duk wanda ya iya hasashen URL na webhook ɗinka.
- **Amsa da 2xx cikin ~daƙiƙa 5** — dispatcher yana dakatar da jira bayan 10 s. Masu karɓa
  masu jinkiri za su cinye retries kuma su ƙara `failure_count`.
- **Sanya handlers su zama idempotent** — retries da tsarin isarwa na aƙalla sau ɗaya
  suna nufin yiwuwar samun kwafi.
- **Yi subscribe kaɗan kawai** — lissafa events da kake amfani da su kawai; `"*"` zai
  ƙara wa masu karɓar da ba ka sarrafa su kuɗin aiki.
- **Sa ido kan `failure_count`** — ana kashe endpoints ta atomatik bayan gazawa 10 a jere;
  sake saita shi ta hanyar kiran `PUT /api/webhooks/[id]` tare da `enabled: true`
  bayan gyara mai karɓar.
- **Sauya secrets lokaci-lokaci** — yi `PUT` na sabon `secret`, tura sabuwar ƙimar
  zuwa mai karɓar, sannan ka tabbatar ta hanyar endpoint na gwaji.

## Duba Kuma

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — cikakken tsarin API na gudanarwa
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ma'anonin circuit breaker / cooldown
  da ke bayan gazawar provider da ake nunawa ta `request.failed`
- Tushe: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
