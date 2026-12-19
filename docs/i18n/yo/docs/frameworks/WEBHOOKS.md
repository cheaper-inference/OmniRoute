# Webhooks (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Orisun otitọ:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute le ina HTTP webhooks lori awọn iṣẹlẹ Syeed. Lo wọn lati ṣepọ pẹlu Slack, PagerDuty, Datadog, awọn iṣẹ titaniji inu, tabi eyikeyi HTTP olugba.

Olupin naa ṣe ami ifijiṣẹ kọọkan pẹlu HMAC-SHA256, tun gbiyanju lori awọn ikuna igba diẹ, awọn orin ilera ifijiṣẹ fun webhook, ati adaṣe-pa awọn opin opin ti o tọju kuna.

## Awọn iṣẹlẹ atilẹyin

Iru `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) n ṣalaye awọn iṣẹlẹ atilẹyin:

| Iṣẹlẹ                     | Ina nigbati                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `request.completed`       | Ibere asoju kan pari ni aṣeyọri                                                             |
| `request.failed`          | Ibere asoju kan kuna lẹhin gbogbo retries/fallback                                          |
| `quota.exceeded`          | Bọtini API kan kọja iloro budget/quota kan                                                  |
| `proxy.set_aside`         | Ọmọ ẹgbẹ adagun-aṣoju kan ti ya sọtọ lẹhin awọn ikẹda leralera (iyipada nikan)              |
| `proxy.pool.exhausted`    | Gbogbo ọmọ ẹgbẹ ti aaye adagun aṣoju aṣoju ti ṣeto si apakan                                |
| `provider.reset_redeemed` | Awọn atunto ile-ifowo lo ni aifọwọyi ṣe irapada kirẹditi atunto tabi atunto igba ọsẹ Claude |
| `provider.exhausted`      | Gbogbo akọọlẹ ti olupese kan n tutu (ni pupọ julọ lẹẹkan fun olupese ni gbogbo iṣẹju 10)    |
| `connection.auth_failed`  | Akọọlẹ kan kuna ìfàṣẹsí tabi nilo ìfàṣẹsí-àtúnṣe (ṣe alabapin ti o fojuhan nilo)            |
| `token.refresh_failed`    | Isọdọtun ami OAuth kuna fun asopọ olupese (ṣiṣe alabapin ti o fojuhan nilo)                 |
| `test.ping`               | Iṣẹlẹ sintetiki ti a lo nipasẹ aaye ipari idanwo                                            |

Awọn iforukọsilẹ gba `"*"` fun awọn iṣẹlẹ boṣewa. Ṣafikun `"token.refresh_failed"` ni ṣoki lati gba awọn itaniji sọtun OAuth, pẹlu nigba ṣiṣe alabapin pẹlu `"*"`. Awọn itaniji sọtun n gbe olupese, asopọ ID ati iyasọtọ `refresh_failed` ti o wa titi. Awọn iwe-ẹri ati awọn alaye aṣiṣe ti oke ni a yọkuro.

> Akiyesi: API dispatcher ti wa ni ti firanṣẹ, ṣugbọn awọn aaye ipe ti iṣelọpọ fun diẹ ninu awọn iṣẹlẹ ti kii ṣe `test.ping` tun wa ni ibalẹ. Ṣayẹwo `grep dispatchEvent` lati rii iru awọn ipa-ọna ti o pe olufiranṣẹ lọwọlọwọ ninu itusilẹ rẹ.

### `connection.auth_failed`

Darukọ akọọlẹ kan (asopọ) ti adagun olupese kan ti o kuna ijẹrisi, nitorinaa oniṣẹ kan kọ ẹkọ nipa iwọle fagile lakoko ti olulana n tọju awọn alabara ṣiṣẹ lati awọn akọọlẹ miiran. Awọn orisun meji firanṣẹ:

- `stage: "request"`: ibeere ifiwe kan ni idajo 401/403 auth fun akọọlẹ yii ati pe olulana naa tẹsiwaju. Ni pupọ julọ lẹẹkan fun akọọlẹ ni gbogbo iṣẹju mẹwa 10. Ìbéèrè tí àmì ìtura bá lákòókò tí ó sì ṣàṣeyọrí rẹ̀ kò fi ohunkóhun ránṣẹ́.
- `needsReauth: true`: ipo akọọlẹ naa ti gbe lọ si `expired` (aami isọdọtun ti a kọ silẹ, ami isọdọtun ti nsọnu, iwọle ti fagile). Rán ni kete ti fun isele, kò deduped; `stage` jẹ `"request"` nigbati ibeere ifiwe kan duro si akọọlẹ naa ati `"refresh"` fun awọn isọdọtun abẹlẹ ati awọn sọwedowo ilera. Olupese ti o ti fẹhinti ko ṣe ijabọ.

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

`account` jẹ orukọ ifihan asopọ, tabi imeeli ti o boju-boju. `code` jẹ koodu ẹrọ kukuru (koodu aṣiṣe ti oke tabi kilasi aṣiṣe OmniRoute); free ọrọ silẹ. Ẹru isanwo ko gbe awọn ami ami, awọn ami isọdọtun tabi awọn ara idahun ti oke.

Bii `token.refresh_failed`, iṣẹlẹ yii ko ni aabo nipasẹ ṣiṣe alabapin `*` : webhook kan gba a nikan nigbati atokọ iṣẹlẹ rẹ ni orukọ `connection.auth_failed`.

## Faaji

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Osise naa bẹrẹ pẹlu olupin Node.js ati tun bẹrẹ awọn ifijiṣẹ ni isunmọtosi lẹhin atunbẹrẹ. Ifijiṣẹ ti ila kọọkan n gbe `X-Webhook-Id` kanna lori gbogbo awọn igbiyanju. Tun bẹrẹ lẹhin ti olugba gba ibeere ati ṣaaju ki SQLite ṣe igbasilẹ abajade le fa ẹda-ẹda kan. Awọn olugba le lo ID lati yọkuro.

## Ìfọwọ́sí HMAC

Nígbà tí webhook kan bá ní `secret`, OmniRoute máa ń fọwọ́ sí JSON body, yóò sì fi èyí ránṣẹ́:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Àwọn orúkọ header ń lo ìpele `X-Webhook-*` (kì í ṣe `X-OmniRoute-*`). Iye signature
> jẹ́ `sha256=<hex>` — ṣàyẹ̀wò gbogbo ìpele náà.

Bí a bá pe `createWebhook` láìsí secret, module DB máa dá ọ̀kan sílẹ̀
(`whsec_<48 hex>`) nítorí náà, a máa ń fọwọ́ sí gbogbo webhook ní àìpé.

### Ṣíṣàyẹ̀wò lórí olùgbà

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Ṣàyẹ̀wò lòdì sí **raw** request body nígbà gbogbo, kí parsing JSON èyíkéyìí tó wáyé.

## Tun gbiyanju & Ilana Ikuna

Awọn ifijiṣẹ laini lo ilana atẹle yii:

- 10 aago iṣẹju-aaya fun igbiyanju (`AbortController`).
- HTTP 2xx ka bi aseyori.
- HTTP 4xx ati awọn ibi idinamọ kuna laisi atunwo. Awọn àtúnjúwe ni a ṣayẹwo nipasẹ ẹṣọ URL ti njade ni hop kọọkan.
- HTTP 5xx ati awọn aṣiṣe nẹtiwọọki ni a tun gbiyanju pẹlu ifẹhinti ipari: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Lẹhin awọn igbiyanju mẹrin, ifijiṣẹ ti wa ni igbasilẹ bi kuna.
- Ifijiṣẹ kọọkan ṣe imudojuiwọn `last_triggered_at`, `last_status`, ati boya tunto tabi awọn afikun `failure_count`.
- Asopọ wẹẹbu pẹlu `failure_count >= 10` jẹ alaabo laifọwọyi.

## Aaye data

Tabili `webhooks` (iṣikiri `011_webhooks.sql`):

| Àwọ̀n                | Iru     | Awọn akọsilẹ                                   |
| ------------------- | ------- | ---------------------------------------------- |
| `id`                | TEXT PK | UUID                                           |
| `url`               | TEXT    | URL                                            |
| `events`            | TEXT    | JSON orun; aiyipada `["*"]`                    |
| `secret`            | TEXT    | asiri HMAC (ti ipilẹṣẹ laifọwọyi ti ko ba fun) |
| `enabled`           | INT     | 0/1; aipe si 1                                 |
| `description`       | TEXT    | Iyan eniyan aami                               |
| `created_at`        | TEXT    | `datetime('now')`                              |
| `last_triggered_at` | TEXT    | Imudojuiwọn lori gbogbo igbiyanju ifijiṣẹ      |
| `last_status`       | INT     | ipo HTTP ti igbiyanju to kẹhin (nẹtiwọọki = 0) |
| `failure_count`     | INT     | Tunto si 0 lori aṣeyọri, + 1 lori ikuna        |

Itan ifijiṣẹ wa ni iduro ni tabili `webhook_deliveries` igbẹhin (migration `069_webhook_deliveries.sql`) nigbati ifijiṣẹ ba de abajade ipari, ni afikun si awọn iṣiro apapọ lori ila `webhooks`. Tabili `webhook_delivery_queue` n tọju awọn ẹru isanwo ni isunmọtosi, awọn iṣiro igbiyanju ati tun awọn iṣeto gbiyanju titi di ipari. Awọn metadata oninuure (Slack / Discord / Telegram / awọn oluyipada isanwo isanwo aṣa) jẹ afikun nipasẹ `070_webhooks_kind_metadata.sql`.

## API REST

Gbogbo àwọn endpoint nílò ìfàṣẹsí ìṣàkóso (`requireManagementAuth`).

| Endpoint                        | Ọ̀nà    | Àpèjúwe                                       |
| ------------------------------- | ------ | --------------------------------------------- |
| `/api/webhooks`                 | GET    | Ṣe àtòjọ àwọn webhook (a bo àwọn àṣírí mọ́lẹ̀)  |
| `/api/webhooks`                 | POST   | Ṣẹ̀dá webhook                                  |
| `/api/webhooks/[id]`            | GET    | Àlàyé webhook (àṣírí kíkún)                   |
| `/api/webhooks/[id]`            | PUT    | Ṣe ìmúdójúìwọ̀n àwọn ààyè                      |
| `/api/webhooks/[id]`            | DELETE | Yọ ọ́ kúrò                                     |
| `/api/webhooks/[id]/test`       | POST   | Fi `test.ping` ránṣẹ́ (láìsí àtúngbìyànjú)     |
| `/api/webhooks/[id]/deliveries` | GET    | Àwọn ìgbìyànjú fífi jíṣẹ́ àìpẹ́ fún webhook kan |
| `/api/webhooks/validate-url`    | POST   | Ìfàṣẹsí URL ṣáájú ìbéèrè (ààbò SSRF)          |

`GET /api/webhooks` máa ń bo àṣírí náà mọ́lẹ̀ sí `<first 10 chars>...` láti dènà
jíjò ó jáde lórí àwọn ojú-ewé àtòjọ. Lo GET `[id]` nígbà tí o bá nílò àṣírí náà gan-an.

### Ṣẹ̀dá webhook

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

Bí a bá yọ `secret` sílẹ̀, server náà máa dá àṣírí `whsec_<hex>` sílẹ̀, yóò sì dá
a padà nínú èsì náà.

### Dán webhook wò

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Ó dá `{ delivered, status, error }` padà. Kò sí àtúngbìyànjú tí a ṣe — èyí wúlò fún
ṣíṣàyẹ̀wò ní kíákíá pé olùgbà náà gba payload àti ìbuwọ́lu náà.

## Pátákó Ìṣàkóso

Ojú-ìwé pátákó ìṣàkóso ní `/dashboard/webhooks` (wo
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) pèsè:

- Ṣíṣẹ̀dá/ṣíṣàtúnṣe àwọn webhook pẹ̀lú ohun-yan ìṣẹ̀lẹ̀
- Atọ́ka ipò (ń ṣiṣẹ́ / kò ṣiṣẹ́ / ní àṣìṣe) tí a gbé karí `enabled`,
  `failure_count`, àti `last_status`
- Ìfijiṣẹ́ àdánwò pẹ̀lú ẹ̀ẹ̀kan-tẹ̀
- Yíyan láti mú ṣiṣẹ́/mú kúrò ní ṣíṣe pẹ̀lú ọwọ́

## Àwọn Àpẹẹrẹ Payload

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

Àwọn ìrísí field fún àwọn ìṣẹ̀lẹ̀ tí kì í ṣe `test.ping` ni àwọn ibi ìpè tí ń ṣe
àgbéjáde wọn ń ṣàlàyé; ka object `data` sí èyí tó bá ìbámu-ọjọ́-iwaju mu (ṣàfikún àwọn field, má ṣe gbára lé
àìsí wọn).

## Àwọn Ìlànà Tó Dára Jù

- **Ṣàyẹ̀wò signature lórí gbogbo ìfijiṣẹ́** pẹ̀lú raw body — èyí ń dènà
  àwọn POST èké láti ọ̀dọ̀ ẹnikẹ́ni tó bá mọ̀ URL webhook rẹ.
- **Fèsì pẹ̀lú 2xx láàárín ~5 ìṣẹ́jú-àáyá** — dispatcher máa dáwọ́ dúró lẹ́yìn 10 s. Àwọn
  receiver tó lọ́ra yóò jẹ àwọn ìgbìyànjú-àtúnṣe, wọn yóò sì mú `failure_count` pọ̀.
- **Mú kí àwọn handler jẹ́ idempotent** — àwọn ìgbìyànjú-àtúnṣe àti ìtumọ̀ ìfijiṣẹ́
  ó-kéré-tán-ẹ̀ẹ̀kan túmọ̀ sí pé àwọn ẹ̀dà àdáwò lè wáyé.
- **Ṣe subscription níwọ̀nba díẹ̀** — ṣe àkójọ àwọn ìṣẹ̀lẹ̀ tí o ń lò nìkan; `"*"` yóò
  ṣàfikún ìnáwó lórí àwọn receiver tí o kò ṣàkóso.
- **Ṣọ́ `failure_count`** — endpoints máa di pípa láìfọwọ́ṣe lẹ́yìn àwọn ìkùnà
  mẹ́wàá léraléra; tún un ṣe nípa pípè `PUT /api/webhooks/[id]` pẹ̀lú `enabled: true`
  lẹ́yìn títún receiver náà ṣe.
- **Máa yí secrets padà lẹ́ẹ̀kọ̀ọ̀kan** — fi `PUT` ránṣẹ́ pẹ̀lú `secret` tuntun, deploy iye tuntun náà
  sí receiver, kí o sì fi endpoint àdánwò mú un dájú.

## Tún Wo

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — gbogbo ààyè API ìṣàkóso
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ìtumọ̀ circuit breaker / cooldown
  lẹ́yìn àwọn ìkùnà provider tí a fi hàn nípasẹ̀ `request.failed`
- Source: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
