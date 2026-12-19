# Webhooks (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Isi mmalite nke eziokwu:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute nwere ike gbaa HTTP webhooks na mmemme ikpo okwu. Jiri ha jikọọ na Slack, PagerDuty, Datadog, ọrụ ịdọ aka na ntị ime, ma ọ bụ onye nnata HTTP ọ bụla.

Onye na-ezipụ na-edebanye aha nnyefe ọ bụla na HMAC-SHA256, na-emegharị na ọdịda na-adịru nwa oge, na-akwado ahụike nnyefe kwa webhook, na akpaaka na-ewepụ njedebe njedebe na-aga n'ihu na-ada.

## Ihe omume akwadoro

Ụdị `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) na-akọwapụta mmemme akwadoro:

| Ihe omume                 | Ọkụ mgbe                                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Arịrịọ proxied mezuru nke ọma                                                                           |
| `request.failed`          | Arịrịọ proxied na-ada mgbe niile retries/fallback                                                       |
| `quota.exceeded`          | Igodo API gafere nzọ budget/quota                                                                       |
| `proxy.set_aside`         | Ewepụrụ onye otu ọdọ mmiri proxy ka ọ jụrụ ugboro ugboro (naanị mgbanwe)                                |
| `proxy.pool.exhausted`    | A na-ewepụta onye ọ bụla so na mpaghara proxy ọdọ mmiri                                                 |
| `provider.reset_redeemed` | Ntọgharị ụlọ akụ etinyere na-akpaghị aka gbapụtara kredit nrụpụta ma ọ bụ ntọgharị nnọkọ Claude kwa izu |
| `provider.exhausted`      | Akaụntụ ọ bụla nke onye na-eweta na-ajụ oyi (opekata mpe otu onye na-eweta ya kwa nkeji 10 ọ bụla)      |
| `connection.auth_failed`  | Otu akaụntụ dara nyocha ma ọ bụ chọrọ nyocha ọzọ (ndenye aha doro anya achọrọ)                          |
| `token.refresh_failed`    | Ntugharị OAuth token ada ada maka njikọ ndị na-eweta (ndenye aha doro anya achọrọ)                      |
| `test.ping`               | Ihe omume sịntetik nke ebe njedebe ule ji                                                               |

Ndebanye aha na-anabata `"*"` maka mmemme ọkọlọtọ. Tinye `"token.refresh_failed"` n'ụzọ doro anya iji nata ọkwa ume ọhụrụ OAuth, gụnyere mgbe ị na-edebanye aha na `"*"`. Ngosipụta ume ọhụrụ na-ebu onye na-eweta, njikọ ID na nhazi `refresh_failed` edoziri. Ewepula nzere na nkọwa njehie elu.

> Rịba ama: a na-ekesa API onye na-ezipụ ya, mana saịtị ịkpọ oku maka ụfọdụ mmemme na-abụghị `test.ping` ka na-agbadata. Lelee `grep dispatchEvent` ka ịhụ ụzọ ndị na-akpọku onye na-ezipụ ozi ugbu a na ntọhapụ gị.

### `connection.auth_failed`

Na-akpọ otu akaụntụ (njikọ) nke ọdọ mmiri na-eweta nke dara nyocha, yabụ onye ọrụ na-amụta maka nbanye ewepụrụ ebe rawụta na-ejigide ndị ahịa na akaụntụ ndị ọzọ. Ebe abụọ na-eziga ya:

- `stage: "request"`: arịrịọ dị ndụ nwetara mkpebi 401/403 auth maka akaụntụ a ma rawụta gawa n'ihu. Kachasị otu ugboro kwa akaụntụ kwa nkeji iri. Arịrịọ nke akara ngosi emelitere n'oge na nke nnwagharị ya mere nke ọma anaghị ezite ihe ọ bụla.
- `needsReauth: true`: ọkwa akaụntụ ahụ kwagara `expired` (ihe mgbama ume ọhụrụ jụrụ, akara ume ọhụrụ na-efu efu, nbanye ewepụrụ). Ezitere otu ugboro n'otu ihe omume, ewepụghị ya; `stage` bụ `"request"` mgbe arịrịọ dị ndụ dobere akaụntụ na `"refresh"` maka ume ọhụrụ ndabere na nlele ahụike. Agaghị ekwupụta onye na-eweta ezumike nka.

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

`account` bụ aha ngosipụta njikọ, ma ọ bụ ozi-e kpuchie ya. `code` bụ koodu igwe dị mkpụmkpụ (koodu njehie elu ma ọ bụ klas njehie OmniRoute); ewepụrụ ederede efu. Ibu a na-akwụ ụgwọ anaghị ebu akara, akara ume ọhụrụ ma ọ bụ akụkụ nzaghachi elu.

Dị ka `token.refresh_failed`, ndebanye aha `*` ekpuchighị ihe omume a: webhook na-enweta ya naanị mgbe ndepụta mmemme ya `connection.auth_failed`.

## Nrụpụta ihe owuwu

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Onye ọrụ na-amalite na ihe nkesa Node.js wee maliteghachi nnyefe na-echere ka ọ malitegharịrị. Nbufe ọ bụla kwụ n'ahịrị na-ebu otu `X-Webhook-Id` na mbọ niile. Malitegharịa ekwentị mgbe onye nnata nabatachara arịrịọ ahụ na tupu SQLite dekọọ nsonaazụ nwere ike bute oyiri. Ndị nnata nwere ike iji ID wepụta ya.

## Ịbịanye Aka na HMAC

Mgbe webhook nwere `secret`, OmniRoute na-abịanye aka na JSON body ma zipụ:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Aha header na-eji prefix `X-Webhook-*` (ọ bụghị `X-OmniRoute-*`). Uru signature
> bụ `sha256=<hex>` — nyochaa prefix ahụ n'uju.

Ọ bụrụ na a kpọọ `createWebhook` na-enweghị secret, modul DB ahụ na-emepụta otu
(`whsec_<48 hex>`) ka e wee bịanye aka na webhooks niile na ndabara.

### Inyocha ya n'akụkụ receiver

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Na-enyocha mgbe niile site na iji **raw** request body, tupu parsing JSON ọ bụla.

## Nwaagharịa & Iwu ọdịda

Mbufe ndị kwụ n'ahịrị na-eji amụma ndị a:

- Oge 10 nke abụọ kwa mgbalị (`AbortController`).
- HTTP 2xx gua ka oganiru.
- HTTP 4xx na ebe egbochiri ga-ada na-agbalighị ọzọ. Onye nche URL na-apụ apụ na-enyocha ntụgharịgharị n'oge ọ bụla.
- HTTP 5xx na mperi netwọk ka a na-anwale ya site na iji nkwụghachi azụ azụ: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Mgbe mgbalị anọ gasịrị, a na-edekọ nnyefe ahụ ka ọ dara.
- Mbufe ọ bụla na-emelite `last_triggered_at`, `last_status`, ma megharịa ma ọ bụ nwekwuo `failure_count`.
- A ga-enwe nkwarụ na-akpaghị aka na nko webụ nwere `failure_count >= 10`.

## Ebe nchekwa data

Tebụl `webhooks` (mbugharị `011_webhooks.sql`):

| Ogidi               | Ụdị     | Ihe ndetu                                           |
| ------------------- | ------- | --------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                |
| `url`               | TEXT    | Ebe URL                                             |
| `events`            | TEXT    | JSON uzo; ndabara `["*"]`                           |
| `secret`            | TEXT    | HMAC nzuzo (nke emebere ya ma ọ bụrụ na enyeghị ya) |
| `enabled`           | INT     | 0/1; ndabara na 1                                   |
| `description`       | TEXT    | akara mmadụ nhọrọ                                   |
| `created_at`        | TEXT    | `datetime('now')`                                   |
| `last_triggered_at` | TEXT    | Emelitere na mbọ mbufe ọ bụla                       |
| `last_status`       | INT     | ọkwa HTTP nke mbọ ikpeazụ (0 = netwọk)              |
| `failure_count`     | INT     | Tụgharịa na 0 na ịga nke ọma, + 1 na ọdịda          |

A na-aga n'ihu na akụkọ nnyefe na tebụl `webhook_deliveries` raara onwe ya nye (mmigrashọn `069_webhook_deliveries.sql`) mgbe nnyefe ruru njedebe ikpeazụ, na mgbakwunye na nchịkọta nchịkọta na ahịrị `webhooks`. Tebụl `webhook_delivery_queue` ahụ na-echekwa ibu akwụ ụgwọ na-echere, nwaa ngụkọ wee nwagharịa usoro ihe omume ruo mgbe emechara. `070_webhooks_kind_metadata.sql` gbakwunyere ụdị metadata (Slack / Discord / Telegram / ihe ntụgharị ụgwọ akwụ ụgwọ omenala).

## REST API

Ebe njedebe niile chọrọ nyocha njikwa (`requireManagementAuth`).

| Ebe njedebe                     | Usoro  | Nkọwa                                      |
| ------------------------------- | ------ | ------------------------------------------ |
| `/api/webhooks`                 | GET    | Ndepụta webhooks (ihe nzuzo kpuchie)       |
| `/api/webhooks`                 | POST   | Mepụta nko weebụ                           |
| `/api/webhooks/[id]`            | GET    | Nkọwa Webhook (nzuzo zuru oke)             |
| `/api/webhooks/[id]`            | PUT    | Melite mpaghara                            |
| `/api/webhooks/[id]`            | DELETE | Wepu                                       |
| `/api/webhooks/[id]/test`       | POST   | Ọkụ a `test.ping` (enweghị mbigharịa)      |
| `/api/webhooks/[id]/deliveries` | GET    | Mgbalị mbufe na nso nso a maka otu webhook |
| `/api/webhooks/validate-url`    | POST   | Nkwado URL tupu ụgbọ elu (onye nche SSRF ) |

`GET /api/webhooks` na-ekpuchi ihe nzuzo dị na `<first 10 chars>...` ka ịzenarị ntanye na ibe ndepụta. Jiri `[id]` GET mgbe ịchọrọ nzuzo.

### Mepụta nko weebụ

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

Ọ bụrụ na ewepụrụ `secret`, ihe nkesa na-ewepụta ihe nzuzo `whsec_<hex>` wee weghachi ya na nzaghachi.

### Nwalee nko webụ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

na-eweghachi `{ delivered, status, error }`. Ọ nweghị nnwale a nwara — bara uru maka ịkwado ngwa ngwa na onye nnata na-anabata ụgwọ na mbinye aka.

## Dashboard

Ihu dashboard dị na `/dashboard/webhooks` (lee
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) na-enye:

- Ịmepụta/idezi webhooks site na onye nhọpụta mmemme
- Ihe ngosi ọnọdụ (na-arụ ọrụ / anaghị arụ ọrụ / nwere njehie) dabere na `enabled`,
  `failure_count`, na `last_status`
- Nnyefe nnwale site n’otu ọpịpị
- Mgbanwe aka iji mee ka ọ rụọ ọrụ/kwụsị ịrụ ọrụ

## Ọmụmaatụ ịkwụ ụgwọ

### arịrịọ.mechara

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

### nwale.ping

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

A na-akọwapụta ụdị mpaghara maka mmemme ndị na-abụghị `test.ping` site na saịtị oku na-ebupụta ha; na-emeso ihe `data` dị ka ihe na-aga n'ihu (tinye ubi, adaberela na enweghị).

## Omume Kachasị Mma

- **Nyochaa mbinye aka na nnyefe ọ bụla** megide raw body — nke a na-egbochi
  POSTs adịgboroja sitere n’aka onye ọ bụla chọpụtara URL webhook gị.
- **Zaghachi 2xx n’ime ihe dịka sekọnd 5** — dispatcher na-akwụsị ichere mgbe 10 s gachara. Ndị nnata
  dị nwayọ ga-emefusị retries ma bulie `failure_count`.
- **Mee ka handlers bụrụ idempotent** — retries na usoro nnyefe at-least-once
  pụtara na duplicates nwere ike ịdị.
- **Debanye aha naanị n’ihe ndị dị mkpa** — depụta naanị mmemme ndị ị na-eji n’ezie; `"*"` ga-
  agbakwunye ụgwọ n’ebe ndị nnata ị na-adịghị achị nọ.
- **Lezie `failure_count` anya** — a na-akwụsị endpoints na-akpaghị aka mgbe ọdịda 10 mere n’usoro;
  tọgharịa ya site n’ịkpọ `PUT /api/webhooks/[id]` na `enabled: true`
  mgbe ị mezichara onye nnata.
- **Na-agbanwe secrets kwa oge** — jiri `PUT` tinye `secret` ọhụrụ, deploy uru ọhụrụ ahụ
  n’ebe onye nnata nọ, wee jiri test endpoint kwenye na ọ na-arụ ọrụ.

## Hụkwa

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — API njikwa zuru ezu
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — usoro circuit breaker / cooldown
  dị n’azụ ọdịda provider ndị a na-egosi site na `request.failed`
- Isi mmalite: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
