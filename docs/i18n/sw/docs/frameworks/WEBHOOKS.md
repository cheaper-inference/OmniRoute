# Webhooks (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Chanzo cha ukweli:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute inaweza kurusha HTTP weboks kwenye matukio ya jukwaa. Zitumie kujumuika na Slack, PagerDuty, Datadog, huduma za arifa za ndani, au kipokezi chochote HTTP.

Mtumaji hutia sahihi kila uwasilishaji kwa HMAC-SHA256, hujaribu tena matatizo ya muda mfupi, hufuatilia afya ya uwasilishaji kwa kila mtandao, na kuzima kiotomatiki sehemu za mwisho ambazo huendelea kutofaulu.

## Matukio Yanayotumika

Aina ya `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) inafafanua matukio yanayotumika:

| Tukio                     | Moto wakati                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Ombi la proksi linakamilika kwa mafanikio                                                                                            |
| `request.failed`          | Ombi la wakala halifaulu baada ya retries/fallback zote                                                                              |
| `quota.exceeded`          | Kitufe cha API kinavuka kizingiti cha budget/quota                                                                                   |
| `proxy.set_aside`         | Mwanachama wa hifadhi ya wakala huwekwa kando baada ya kukataa mara kwa mara (mpito pekee)                                           |
| `proxy.pool.exhausted`    | Kila mwanachama wa wigo wa bwawa la wakala ametengwa                                                                                 |
| `provider.reset_redeemed` | Kutuma otomatiki uwekaji upya uliowekwa kwenye benki kumekomboa mkopo wa kuweka upya au uwekaji upya wa kipindi cha Claude kila wiki |
| `provider.exhausted`      | Kila akaunti ya mtoa huduma inapunguza kasi (mara moja kwa kila mtoa huduma kila baada ya dakika 10)                                 |
| `connection.auth_failed`  | Akaunti moja imeshindwa uthibitishaji au inahitaji uthibitishaji upya (usajili wa wazi unahitajika)                                  |
| `token.refresh_failed`    | Uonyeshaji upya wa tokeni OAuth haukufaulu kwa muunganisho wa mtoa huduma (usajili wa wazi unahitajika)                              |
| `test.ping`               | Tukio la usanifu linalotumiwa na sehemu ya mwisho ya jaribio                                                                         |

Usajili unakubali `"*"` kwa matukio ya kawaida. Ongeza `"token.refresh_failed"` kwa uwazi ili kupokea arifa za kuonyesha upya OAuth, ikiwa ni pamoja na wakati wa kujisajili kwa `"*"`. Arifa za kuonyesha upya hubeba mtoa huduma, ID ya muunganisho na uainishaji usiobadilika `refresh_failed`. Kitambulisho na maelezo ya hitilafu ya mkondo wa juu hayajajumuishwa.

> Kumbuka: kisambazaji API kimefungwa, lakini tovuti za simu za uzalishaji kwa baadhi ya matukio yasiyo ya `test.ping` bado zinatua. Angalia `grep dispatchEvent` ili kuona ni njia zipi zinazoomba mtumaji kwa sasa katika toleo lako.

### `connection.auth_failed`

Hutaja akaunti moja (muunganisho) wa kundi la watoa huduma ambao umeshindwa uthibitishaji, kwa hivyo opereta hupata maelezo kuhusu kuingia kwa njia iliyobatilishwa huku kipanga njia kikiendelea kuwahudumia wateja kutoka kwa akaunti nyingine. Vyanzo viwili vinatuma:

- `stage: "request"`: ombi la moja kwa moja lilipata uamuzi wa uthibitisho wa 401/403 kwa akaunti hii na kipanga njia kiliendelea. Aghalabu mara moja kwa akaunti kila baada ya dakika 10. Ombi ambalo tokeni yake ilionyeshwa upya kwa wakati na ambayo jaribio lake lilifanikiwa halitumi chochote.
- `needsReauth: true`: hali ya akaunti imehamishwa hadi `expired` (tokeni ya kuonyesha upya iliyokataliwa, tokeni ya kuonyesha upya haipo, kuingia kubatilishwa). Imetumwa mara moja kwa kila kipindi, haijatolewa; `stage` ni `"request"` wakati ombi la moja kwa moja liliegesha akaunti na `"refresh"` kwa viburudisho vya chinichini na ukaguzi wa afya. Mtoa huduma aliyestaafu hajaripotiwa.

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

`account` ni jina la kuonyesha la muunganisho, au barua pepe yake iliyofichwa. `code` ni msimbo mfupi wa mashine (msimbo wa makosa ya mkondo au darasa la makosa la OmniRoute); maandishi ya bure yameshuka. Upakiaji haubebi tokeni, onyesha upya tokeni au mashirika ya kukabiliana na mkondo.

Kama `token.refresh_failed`, tukio hili halijashughulikiwa na usajili wa `*` : webhook huipokea tu wakati orodha yake ya matukio inapotaja `connection.auth_failed`.

## Usanifu

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Mfanyikazi anaanza na seva Node.js na anaanza tena akisubiri uwasilishaji baada ya kuanza tena. Kila uwasilishaji kwenye foleni hubeba `X-Webhook-Id` sawa kwa majaribio yote. Kuanzisha upya baada ya mpokeaji kukubali ombi na kabla ya SQLite kurekodi matokeo yanaweza kusababisha nakala. Wapokeaji wanaweza kutumia ID kutoa nakala.

## Utiaji Saini wa HMAC

Webhook inapokuwa na `secret`, OmniRoute hutia saini body ya JSON na kutuma:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <tukio>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256 ya heksadesimali(secret, body)>
```

> Majina ya headers hutumia kiambishi awali cha `X-Webhook-*` (si `X-OmniRoute-*`). Thamani ya saini
> ni `sha256=<hex>` — thibitisha kiambishi awali chote.

Ikiwa `createWebhook` itaitwa bila secret, moduli ya DB hutengeneza moja
(`whsec_<48 hex>`) ili webhooks zote zitiwe saini kwa chaguo-msingi.

### Kuthibitisha kwenye kipokeaji

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Daima thibitisha dhidi ya body **ghafi** ya ombi, kabla ya uchanganuzi wowote wa JSON.

## Sera ya Kujaribu tena na Kushindwa

Uwasilishaji kwenye foleni hutumia sera ifuatayo:

- Muda wa kuisha kwa sekunde 10 kwa kila jaribio (`AbortController`).
- HTTP 2xx huhesabiwa kuwa mafanikio.
- HTTP 4xx na maeneo yaliyozuiwa yanashindwa bila kujaribu tena. Maelekezo mengine yanakaguliwa na walinzi URL wanaotoka nje kwenye kila hop.
- HTTP 5xx na hitilafu za mtandao zinajaribiwa tena kwa urejesho wa kielelezo: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Baada ya majaribio manne, uwasilishaji unarekodiwa kama umeshindwa.
- Kila utoaji husasisha `last_triggered_at`, `last_status`, na ama kuweka upya au kuongeza `failure_count`.
- Mtandao wenye `failure_count >= 10` huzimwa kiotomatiki.

## Hifadhidata

Jedwali `webhooks` (uhamiaji `011_webhooks.sql`):

| Safu                | Aina    | Vidokezo                                               |
| ------------------- | ------- | ------------------------------------------------------ |
| `id`                | TEXT PK | UUID                                                   |
| `url`               | TEXT    | Marudio URL                                            |
| `events`            | TEXT    | safu ya JSON ; `["*"]` chaguo-msingi                   |
| `secret`            | TEXT    | HMAC siri (inayozalishwa otomatiki ikiwa haijatolewa)  |
| `enabled`           | INT     | 0/1; chaguo-msingi kwa 1                               |
| `description`       | TEXT    | Lebo ya hiari ya binadamu                              |
| `created_at`        | TEXT    | `datetime('now')`                                      |
| `last_triggered_at` | TEXT    | Inasasishwa kwa kila jaribio la uwasilishaji           |
| `last_status`       | INT     | HTTP hali ya jaribio la mwisho (mtandao = 0)           |
| `failure_count`     | INT     | Huweka upya hadi 0 kwenye mafanikio, + 1 kwa kutofaulu |

Historia ya uwasilishaji huendelezwa katika jedwali maalum `webhook_deliveries` (uhamiaji `069_webhook_deliveries.sql`) wakati uwasilishaji unafikia matokeo ya mwisho, pamoja na kaunta za jumla kwenye safu mlalo `webhooks`. Jedwali `webhook_delivery_queue` huhifadhi mizigo inayosubiri, hesabu za majaribio na ratiba za kujaribu tena hadi kukamilika. Metadata ya aina (Slack / Discord / Telegram / transfoma maalum ya upakiaji) iliongezwa na `070_webhooks_kind_metadata.sql`.

## API ya REST

Vituo vyote vinahitaji uthibitishaji wa usimamizi (`requireManagementAuth`).

| Kituo                           | Mbinu  | Maelezo                                                     |
| ------------------------------- | ------ | ----------------------------------------------------------- |
| `/api/webhooks`                 | GET    | Orodhesha webhook (siri zimefichwa)                         |
| `/api/webhooks`                 | POST   | Unda webhook                                                |
| `/api/webhooks/[id]`            | GET    | Maelezo ya webhook (siri kamili)                            |
| `/api/webhooks/[id]`            | PUT    | Sasisha sehemu                                              |
| `/api/webhooks/[id]`            | DELETE | Ondoa                                                       |
| `/api/webhooks/[id]/test`       | POST   | Tuma `test.ping` (hakuna majaribio ya kurudia)              |
| `/api/webhooks/[id]/deliveries` | GET    | Majaribio ya hivi karibuni ya uwasilishaji kwa webhook moja |
| `/api/webhooks/validate-url`    | POST   | Uthibitishaji wa awali wa URL (ulinzi wa SSRF)              |

`GET /api/webhooks` huficha siri kuwa `<first 10 chars>...` ili kuepuka kuivujisha
kwenye kurasa za orodha. Tumia GET ya `[id]` unapohitaji siri hiyo kwa hakika.

### Unda webhook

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

Ikiwa `secret` imeachwa, seva huzalisha siri ya `whsec_<hex>` na kuirejesha
katika jibu.

### Jaribu webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Hurejesha `{ delivered, status, error }`. Hakuna majaribio ya kurudia yanayofanywa — ni muhimu kwa
kuthibitisha kwa haraka kwamba kipokezi kinakubali payload na sahihi.

## Dashibodi

Ukurasa wa dashibodi katika `/dashboard/webhooks` (angalia
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) hutoa:

- Kuunda/kuhariri webhooks kwa kutumia kiteua tukio
- Kiashiria cha hali (inatumika / haitumiki / ina hitilafu) kulingana na `enabled`,
  `failure_count`, na `last_status`
- Uwasilishaji wa majaribio kwa mbofyo mmoja
- Kitufe cha kuwezesha/kuzima kwa mikono

## Mifano ya Upakiaji

### ombi.limekamilika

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

### mtihani.ping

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

Maumbo ya uwanja kwa matukio yasiyo ya `test.ping` yanafafanuliwa na tovuti za simu zinazozitoa; chukulia kitu cha `data` kama kinachoendana mbele (ongeza uwanja, usitegemee kutokuwepo).

## Mbinu Bora

- **Thibitisha sahihi katika kila uwasilishaji** dhidi ya mwili ghafi — hii huzuia
  maombi bandia ya POST kutoka kwa yeyote anayekisia URL ya webhook yako.
- **Jibu kwa 2xx ndani ya takriban sekunde 5** — kisambazaji hukatiza baada ya sekunde 10. Vipokezi
  vya polepole vitatumia majaribio ya kurudia na kuongeza `failure_count`.
- **Fanya vishughulikiaji viwe idempotent** — majaribio ya kurudia na semantiki za uwasilishaji
  wa angalau mara moja humaanisha kuwa nakala rudufu zinaweza kutokea.
- **Jisajili kwa kiwango cha chini** — orodhesha tu matukio unayotumia; `"*"` itaongeza
  gharama kwa vipokezi usivyovidhibiti.
- **Fuatilia `failure_count`** — endpoints huzimwa kiotomatiki baada ya hitilafu 10
  mfululizo; iweke upya kwa kuita `PUT /api/webhooks/[id]` ukiwa na `enabled: true`
  baada ya kurekebisha kipokezi.
- **Badilisha siri mara kwa mara** — tumia `PUT` kuweka `secret` mpya, peleka thamani mpya
  kwa kipokezi, na uthibitishe kupitia endpoint ya majaribio.

## Angalia Pia

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — kiolesura kamili cha API ya usimamizi
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantiki za circuit breaker / cooldown
  zinazosababisha hitilafu za watoa huduma kuonyeshwa kupitia `request.failed`
- Chanzo: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
