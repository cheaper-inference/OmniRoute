# Webhooks (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Pinagmulan ng katotohanan:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute can fire HTTP webhooks on platform events. Gamitin ang mga ito upang isama sa Slack, PagerDuty, Datadog, panloob na mga serbisyo sa pag-aalerto, o anumang HTTP receiver.

Pipirmahan ng dispatcher ang bawat paghahatid gamit ang HMAC-SHA256, muling sumusubok sa mga lumilipas na pagkabigo, sinusubaybayan ang kalusugan ng paghahatid sa bawat webhook, at awtomatikong idi-disable ang mga endpoint na patuloy na nabigo.

## Mga Sinusuportahang Kaganapan

Ang uri ng `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) ay tumutukoy sa mga sinusuportahang kaganapan:

| Kaganapan                 | Sunog kapag                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Matagumpay na nakumpleto ang isang proxy na kahilingan                                                                      |
| `request.failed`          | Ang isang proxy na kahilingan ay nabigo pagkatapos ng lahat ng retries/fallback                                             |
| `quota.exceeded`          | Ang isang API key ay tumatawid sa isang budget/quota threshold                                                              |
| `proxy.set_aside`         | Ang isang miyembro ng proxy pool ay isinantabi pagkatapos ng paulit-ulit na pagtanggi (transition lang)                     |
| `proxy.pool.exhausted`    | Ang bawat miyembro ng saklaw ng proxy pool ay inilalaan                                                                     |
| `provider.reset_redeemed` | Ang awtomatikong pag-apply ng mga banked reset ay nag-redeem ng reset credit o ang Claude weekly session reset              |
| `provider.exhausted`      | Ang bawat account ng isang provider ay lumalamig (hindi hihigit sa isang beses bawat provider bawat 10 minuto)              |
| `connection.auth_failed`  | Nabigo ang isang account sa pagpapatotoo o nangangailangan ng muling pagpapatotoo (kinakailangan ang tahasang subscription) |
| `token.refresh_failed`    | Nabigo ang pag-refresh OAuth token para sa koneksyon ng provider (kinakailangan ang tahasang subscription)                  |
| `test.ping`               | Sintetikong kaganapan na ginamit ng endpoint ng pagsubok                                                                    |

Tumatanggap ang mga subscription `"*"` para sa mga karaniwang kaganapan. Idagdag `"token.refresh_failed"` nang tahasan upang makatanggap ng mga alerto sa pag-refresh OAuth, kabilang ang kapag nag-subscribe sa `"*"`. Ang mga alerto sa pag-refresh ay nagdadala ng provider, ID ng koneksyon at nakapirming pag-uuri ng `refresh_failed`. Ang mga kredensyal at upstream na mga detalye ng error ay hindi kasama.

> Tandaan: ang dispatcher API ay naka-wire, ngunit ang mga production call site para sa ilan sa mga hindi `test.ping` na kaganapan ay lumalapag pa rin. Suriin ang `grep dispatchEvent` upang makita kung aling mga landas ang kasalukuyang humihimok sa dispatcher sa iyong paglabas.

### `connection.auth_failed`

Pinangalanan ang isang account (koneksyon) ng isang provider pool na nabigo sa pag-authenticate, upang malaman ng isang operator ang tungkol sa isang binawi na pag-login habang ang router ay patuloy na nagsisilbi sa mga kliyente mula sa iba pang mga account. Dalawang mapagkukunan ang nagpapadala nito:

- `stage: "request"`: isang live na kahilingan ang nakakuha ng 401/403 auth verdict para sa account na ito at lumipat ang router. Hindi hihigit sa isang beses bawat account bawat 10 minuto. Ang isang kahilingan na ang token ay na-refresh sa oras at ang muling pagsubok ay nagtagumpay ay walang ipapadala.
- `needsReauth: true`: ang status ng account ay inilipat sa `expired` (isang tinanggihang refresh token, isang nawawalang refresh token, isang binawi na pag-login). Ipinadala nang isang beses bawat episode, hindi na-deduped; `stage` ay `"request"` kapag ipinarada ng isang live na kahilingan ang account at `"refresh"` para sa mga pag-refresh ng background at mga pagsusuri sa kalusugan. Hindi iniuulat ang isang retiradong provider.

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

`account` ay ang display name ng koneksyon, o ang naka-mask na email nito. `code` ay isang maikling machine code (isang upstream na error code o OmniRoute's error class); ang libreng text ay bumaba. Ang payload ay hindi kailanman nagdadala ng mga token, refresh token, o upstream na mga katawan ng pagtugon.

Tulad ng `token.refresh_failed`, ang kaganapang ito ay hindi sakop ng isang `*` na subscription: matatanggap lamang ito ng isang webhook kapag ang listahan ng kaganapan nito ay may pangalang `connection.auth_failed`.

## Arkitektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Magsisimula ang manggagawa sa Node.js server at ipagpatuloy ang mga nakabinbing paghahatid pagkatapos mag-restart. Ang bawat nakapila na paghahatid ay nagdadala ng parehong `X-Webhook-Id` sa lahat ng mga pagtatangka. Ang pag-restart pagkatapos tanggapin ng receiver ang kahilingan at bago itala SQLite ang resulta ay maaaring magdulot ng duplicate. Maaaring gamitin ng mga tatanggap ang ID para i-deduplicate.

## Paglagda gamit ang HMAC

Kapag may `secret` ang isang webhook, nilalagdaan ng OmniRoute ang JSON body at ipinapadala ang:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Ginagamit ng mga pangalan ng header ang prefix na `X-Webhook-*` (hindi `X-OmniRoute-*`). Ang value ng signature
> ay `sha256=<hex>` — i-verify ang buong prefix.

Kung tinawag ang `createWebhook` nang walang secret, bubuo ang DB module ng isa
(`whsec_<48 hex>`) kaya nilalagdaan bilang default ang lahat ng webhook.

### Pag-verify sa receiver

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Palaging mag-verify gamit ang **raw** na request body bago magsagawa ng anumang JSON parsing.

## Subukan muli at Patakaran sa Pagkabigo

Ang mga nakapila na paghahatid ay gumagamit ng sumusunod na patakaran:

- 10 segundong timeout bawat pagsubok (`AbortController`).
- HTTP 2xx ay binibilang bilang tagumpay.
- HTTP 4xx at ang mga naka-block na destinasyon ay nabigo nang hindi sinusubukang muli. Ang mga pag-redirect ay sinusuri ng papalabas URL guard sa bawat hop.
- HTTP 5xx at mga error sa network ay muling sinusubukang may exponential backoff: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Pagkatapos ng apat na pagtatangka, ang paghahatid ay naitala bilang nabigo.
- Ang bawat paghahatid ay nag-a-update `last_triggered_at`, `last_status`, at alinman sa pag-reset o pagtaas `failure_count`.
- Awtomatikong hindi pinagana ang webhook na may `failure_count >= 10`.

## Database

Table `webhooks` (migration `011_webhooks.sql`):

| Kolum               | Uri     | Mga Tala                                             |
| ------------------- | ------- | ---------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                 |
| `url`               | TEXT    | Patutunguhan URL                                     |
| `events`            | TEXT    | hanay JSON ; default `["*"]`                         |
| `secret`            | TEXT    | HMAC secret (awtomatikong nabuo kung hindi ibinigay) |
| `enabled`           | INT     | 0/1; default sa 1                                    |
| `description`       | TEXT    | Opsyonal na label ng tao                             |
| `created_at`        | TEXT    | `datetime('now')`                                    |
| `last_triggered_at` | TEXT    | Na-update sa bawat pagtatangka sa paghahatid         |
| `last_status`       | INT     | HTTP status ng huling pagsubok (0 = network)         |
| `failure_count`     | INT     | Nire-reset sa 0 sa tagumpay, + 1 sa pagkabigo        |

Ang history ng paghahatid ay nananatili sa nakalaang `webhook_deliveries` table (migration `069_webhook_deliveries.sql`) kapag ang isang paghahatid ay umabot sa panghuling resulta, bilang karagdagan sa mga pinagsama-samang counter sa `webhooks` row. Ang `webhook_delivery_queue` table ay nag-iimbak ng mga nakabinbing payload, mga pagbibilang ng pagsubok at mga iskedyul ng muling pagsubok hanggang sa makumpleto. Ang uri ng metadata (Slack / Discord / Telegram / custom na payload transformer) ay idinagdag ng `070_webhooks_kind_metadata.sql`.

## REST API

Ang lahat ng endpoint ay nangangailangan ng management auth (`requireManagementAuth`).

| Endpoint                        | Pamamaraan | Paglalarawan                                                    |
| ------------------------------- | ---------- | --------------------------------------------------------------- |
| `/api/webhooks`                 | GET        | Maglista ng mga webhook (nakamaskara ang mga lihim)             |
| `/api/webhooks`                 | POST       | Lumikha ng webhook                                              |
| `/api/webhooks/[id]`            | GET        | Detalye ng webhook (buong sikreto)                              |
| `/api/webhooks/[id]`            | PUT        | I-update ang mga field                                          |
| `/api/webhooks/[id]`            | DELETE     | Alisin                                                          |
| `/api/webhooks/[id]/test`       | POST       | Paganahin ang isang `test.ping` (walang muling pagsubok)        |
| `/api/webhooks/[id]/deliveries` | GET        | Kamakailang mga pagtatangka sa paghahatid para sa isang webhook |
| `/api/webhooks/validate-url`    | POST       | Pagpapatunay URL bago ang paglipad (SSRF guard)                 |

Tinatakpan `GET /api/webhooks` ang sikreto sa `<first 10 chars>...` upang maiwasan ang pagtulo sa mga pahina ng listahan. Gamitin ang `[id]` GET kapag talagang kailangan mo ang sikreto.

### Lumikha ng webhook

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

Kung aalisin ang `secret`, bubuo ang server ng lihim `whsec_<hex>` at ibabalik ito sa tugon.

### Subukan ang webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Nagbabalik `{ delivered, status, error }`. Walang muling pagsubok na tinangka — na kapaki-pakinabang para sa mabilis na pagpapatunay na tinatanggap ng receiver ang payload at lagda.

## Dashboard

Ang pahina ng dashboard sa `/dashboard/webhooks` (tingnan ang
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) ay nagbibigay ng:

- Paggawa/pag-edit ng mga webhook gamit ang event picker
- Indicator ng status (aktibo / hindi aktibo / may error) batay sa `enabled`,
  `failure_count`, at `last_status`
- Test delivery sa isang pag-click
- Manu-manong toggle para i-enable/i-disable

## Mga Halimbawa ng Payload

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

Ang mga anyo ng field para sa mga event na hindi `test.ping` ay tinutukoy ng mga call site na
naglalabas ng mga ito; ituring ang object na `data` bilang forward-compatible (magdagdag ng mga field, huwag umasa sa
kawalan ng mga ito).

## Pinakamahuhusay na Kasanayan

- **I-verify ang signature sa bawat delivery** laban sa raw body — pinipigilan nito ang mga
  spoofed POST mula sa sinumang makahula sa URL ng iyong webhook.
- **Tumugon ng 2xx sa loob ng ~5 segundo** — nagti-timeout ang dispatcher pagkalipas ng 10 s. Uubusin ng mababagal na
  receiver ang mga retry at palalakihin ang `failure_count`.
- **Gawing idempotent ang mga handler** — dahil sa mga retry at at-least-once delivery semantics,
  posibleng magkaroon ng mga duplicate.
- **Mag-subscribe nang minimal** — ilista lamang ang mga event na aktwal mong ginagamit; magdaragdag ang `"*"` ng
  gastos sa mga receiver na hindi mo kontrolado.
- **Subaybayan ang `failure_count`** — awtomatikong dini-disable ang mga endpoint pagkatapos ng 10 magkakasunod na
  pagkabigo; i-reset sa pamamagitan ng pagtawag sa `PUT /api/webhooks/[id]` gamit ang `enabled: true`
  pagkatapos ayusin ang receiver.
- **Pana-panahong palitan ang mga secret** — mag-`PUT` ng bagong `secret`, i-deploy ang bagong value
  sa receiver, at kumpirmahin gamit ang test endpoint.

## Tingnan Din

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — kumpletong saklaw ng management API
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — mga semantics ng circuit breaker / cooldown
  sa likod ng mga pagkabigo ng provider na inilalantad sa pamamagitan ng `request.failed`
- Source: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
