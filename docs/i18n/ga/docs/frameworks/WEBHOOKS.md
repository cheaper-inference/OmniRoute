# Webhooks (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Foinse na fírinne:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

is féidir le OmniRoute gréasán HTTP a chur ar imeachtaí ardáin. Úsáid iad chun comhtháthú le Slack, PagerDuty, Datadog , seirbhísí foláirimh inmheánacha, nó aon ghlacadóir HTTP.

Síníonn an seoltóir gach seachadadh le HMAC-SHA256, déanann sé athiarracht ar theipeanna neamhbhuan, rianaíonn sé sláinte an tseachadta in aghaidh na cuaiche gréasáin, agus díchumasaíonn sé críochphointí a leanann teip.

## Imeachtaí Tacaithe

Sainmhíníonn an cineál `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) na himeachtaí a dtacaítear leo:

| Imeacht                   | Tinte nuair                                                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Críochnaíonn iarratas seachfhreastalaí go rathúil                                                                                           |
| `request.failed`          | Teipeann ar iarratas seachfhreastalaí tar éis gach retries/fallback                                                                         |
| `quota.exceeded`          | Trasnaíonn eochair API tairseach budget/quota                                                                                               |
| `proxy.set_aside`         | Cuirtear ball comhthiomsaithe seachfhreastalaí ar leataobh tar éis diúltaithe arís agus arís eile (aistriú amháin)                          |
| `proxy.pool.exhausted`    | Cuirtear raon feidhme comhthiomsaithe seachfhreastalaí ar leataobh do gach ball                                                             |
| `provider.reset_redeemed` | D’fhuascail athshocraithe bainc a cuireadh i bhfeidhm go huathoibríoch creidmheas athshocraithe nó athshocrú seisiúin sheachtainiúil Claude |
| `provider.exhausted`      | Tá gach cuntas soláthraí ag fuarú síos (uair amháin ar a mhéad in aghaidh an tsoláthraí gach 10 nóiméad)                                    |
| `connection.auth_failed`  | Theip ar chuntas amháin fíordheimhnithe nó tá gá le hathfhíordheimhniú (ní mór síntiús follasach)                                           |
| `token.refresh_failed`    | Theip ar athnuachan comhartha OAuth do nasc soláthraí (tá síntiús follasach ag teastáil)                                                    |
| `test.ping`               | Ócáid shintéiseach a úsáideann críochphointe na tástála                                                                                     |

Glacann síntiúsóirí `"*"` le haghaidh imeachtaí caighdeánacha. Cuir `"token.refresh_failed"` leis go sainráite chun foláirimh athnuachana OAuth a fháil, lena n-áirítear agus tú ag liostáil le `"*"`. Iompraíonn foláirimh athnuachana an soláthraí, an nasc ID agus an t-aicmiú seasta `refresh_failed`. Eisiatar sonraí dintiúir agus earráidí réamhtheachtacha.

> Tabhair faoi deara: tá an seoltóir API sreangaithe, ach tá láithreacha glaonna táirgeachta do chuid de na himeachtaí neamh-`test.ping` fós ag teacht i dtír. Seiceáil `grep dispatchEvent` chun a fháil amach cé na cosáin a úsáideann an seoltóir i do scaoileadh faoi láthair.

### `connection.auth_failed`

Ainmníonn sé an cuntas amháin (nasc) de chomhthiomsú soláthraithe ar theip ar an bhfíordheimhniú, agus mar sin foghlaimíonn oibreoir faoi logáil isteach cúlghairthe agus an ródaire fós ag freastal ar chliaint ó na cuntais eile. Seolann dhá fhoinse é:

- `stage: "request"`: fuair iarratas beo fíorasc 401/403 auth don chuntas seo agus cuireadh an ródaire ar aghaidh. Uair amháin ar a mhéad in aghaidh an chuntais gach 10 nóiméad. Ní sheolann iarratas ar athnuadh a chomhartha in am agus ar éirigh leis atriail rud ar bith.
- `needsReauth: true`: aistríodh stádas an chuntais go `expired` (comhartha athnuachana diúltaithe, comhartha athnuachana in easnamh, logáil isteach cúlghairthe). Seolta uair amháin in aghaidh na heachtra, riamh deduped; `stage` is `"request"` nuair a chuir iarratas beo páirceáil ar an gcuntas agus `"refresh"` le haghaidh athnuachan cúlra agus seiceálacha sláinte. Ní thuairiscítear soláthraí scortha.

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

Is é `account` ainm taispeána an naisc, nó a ríomhphost folaithe. Is cód gearr meaisín é `code` (cód earráide in aghaidh an tsrutha nó aicme earráide OmniRoute); Tá an téacs saor in aisce a fhágáil. Ní iompraíonn an pálasta riamh comharthaí, comharthaí athnuachana ná comhlachtaí freagartha réamhtheachtacha.

Cosúil le `token.refresh_failed`, níl an t-imeacht seo clúdaithe ag síntiús `*` : ní fhaigheann gréasán é ach amháin nuair a ainmníonn liosta imeachtaí `connection.auth_failed`.

## Ailtireacht

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Tosaíonn an t-oibrí leis an bhfreastalaí Node.js agus atosú ar seachadtaí ar feitheamh tar éis atosú. Tá an `X-Webhook-Id` céanna ag gabháil le gach seachadadh scuaine ar gach iarracht. Má dhéantar atosú tar éis don ghlacadóir glacadh leis an iarratas agus sula dtaifeadann SQLite is féidir leis an toradh a bheith ina chúis le dúblach. Is féidir le glacadóirí an ID a úsáid chun dídhúbailt a dhéanamh.

## Síniú HMAC

Nuair a bhíonn `secret` ag glao gréasáin, síníonn OmniRoute an corp JSON agus seolann sé:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Úsáideann ainmneacha na gceanntásca an réimír `X-Webhook-*` (ní `X-OmniRoute-*`). Is é luach
> an tsínithe `sha256=<hex>` — fíoraigh an réimír iomlán.

Má ghlaoitear `createWebhook` gan rún, gineann modúl an bhunachair sonraí ceann
(`whsec_<48 hex>`) ionas go sínítear gach glao gréasáin de réir réamhshocraithe.

### Fíorú ar an nglacadóir

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Fíoraigh i gcónaí in aghaidh chorp **amh** an iarratais, roimh aon pharsáil JSON.

## Beartas Athiarrachta & Teip

Úsáideann seachadtaí scuaine an polasaí seo a leanas:

- Teorainn ama 10 soicind in aghaidh an iarracht (`AbortController`).
- Áirítear HTTP 2xx mar rath.
- HTTP 4xx agus ní theipeann ar na cinn scríbe bactha gan atriail. Seiceálann an garda URL amach athsheoltaí ag gach leann.
- déantar HTTP 5xx agus earráidí líonra a aisghabháil le cúl-aschur easpónantúil: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Tar éis ceithre iarracht, déantar an seachadadh a thaifeadadh mar theip.
- Nuashonraíonn gach seachadadh `last_triggered_at`, `last_status`, agus athshocraíonn nó incrimintí `failure_count`.
- Díchumasaítear cuaille gréasáin le `failure_count >= 10` go huathoibríoch.

## Bunachar Sonraí

Tábla `webhooks` (imirce `011_webhooks.sql`):

| Colún               | Cineál  | Nótaí                                           |
| ------------------- | ------- | ----------------------------------------------- |
| `id`                | TEXT PK | UUID                                            |
| `url`               | TEXT    | Ceann scríbe URL                                |
| `events`            | TEXT    | eagar JSON ; `["*"]` réamhshocraithe            |
| `secret`            | TEXT    | rún HMAC (uathghinte mura dtugtar é)            |
| `enabled`           | INT     | 0/1; réamhshocraithe go 1                       |
| `description`       | TEXT    | Lipéad daonna roghnach                          |
| `created_at`        | TEXT    | `datetime('now')`                               |
| `last_triggered_at` | TEXT    | Nuashonraithe ar gach iarracht seachadta        |
| `last_status`       | INT     | stádas HTTP na hiarrachta deiridh (líonra 0 = ) |
| `failure_count`     | INT     | Athshocraigh go 0 ar rath, + 1 ar theip         |

Tá stair seachadta fós sa tábla tiomnaithe `webhook_deliveries` (imirce `069_webhook_deliveries.sql`) nuair a shroicheann seachadadh toradh deiridh, chomh maith leis na cuntair chomhiomlána ar an tsraith `webhooks`. Stórálann an tábla `webhook_delivery_queue` ualaí pálasta, comhaireamh iarracht agus sceidil atriail go dtí go mbeidh siad críochnaithe. Cuireadh meiteashonraí cineálta (claochladáin pálasta Slack / Discord / Telegram / saincheaptha) leis ag `070_webhooks_kind_metadata.sql`.

## API REST

Teastaíonn fíordheimhniú bainistíochta (`requireManagementAuth`) ó gach críochphointe.

| Críochphointe                   | Modh   | Cur Síos                                         |
| ------------------------------- | ------ | ------------------------------------------------ |
| `/api/webhooks`                 | GET    | Liostaigh webhooks (rúin folaithe)               |
| `/api/webhooks`                 | POST   | Cruthaigh webhook                                |
| `/api/webhooks/[id]`            | GET    | Sonraí webhook (rún iomlán)                      |
| `/api/webhooks/[id]`            | PUT    | Nuashonraigh réimsí                              |
| `/api/webhooks/[id]`            | DELETE | Bain                                             |
| `/api/webhooks/[id]/test`       | POST   | Seol `test.ping` (gan atrialacha)                |
| `/api/webhooks/[id]/deliveries` | GET    | Iarrachtaí seachadta le déanaí do webhook amháin |
| `/api/webhooks/validate-url`    | POST   | Bailíochtú URL réamheitilte (cosaint SSRF)       |

Folaíonn `GET /api/webhooks` an rún mar `<first 10 chars>...` chun sceitheadh
ar leathanaigh liostaithe a sheachaint. Úsáid an GET `[id]` nuair a bhíonn an rún de dhíth ort i ndáiríre.

### Cruthaigh webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Foláirimh Slack"
  }'
```

Má fhágtar `secret` ar lár, gineann an freastalaí rún `whsec_<hex>` agus seolann
sé ar ais sa fhreagra é.

### Tástáil webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Seoltar `{ delivered, status, error }` ar ais. Ní dhéantar aon atrialacha — tá sé seo úsáideach chun
a dheimhniú go tapa go nglacann an glacadóir leis an bpálasta agus leis an síniú.

## Painéal

Soláthraíonn leathanach an phainéil ag `/dashboard/webhooks` (féach
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) na gnéithe seo a leanas:

- Crúcaí gréasáin a chruthú/a chur in eagar le roghnóir teagmhas
- Táscaire stádais (gníomhach / neamhghníomhach / earráideach) bunaithe ar `enabled`,
  `failure_count`, agus `last_status`
- Seachadadh tástála le clic amháin
- Scorán láimhe chun cumasú/díchumasú

## Samplaí de phárolla

### iarratas.críochnaithe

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

### tástáil.ping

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

Sainmhínítear cruthanna páirce le haghaidh imeachtaí neamh-`test.ping` ag na suíomhanna glaonna a astaíonn iad; caitheamh leis an oibiacht `data` mar rud atá comhoiriúnach chun tosaigh (cuir réimsí leis, ná bí ag brath ar neamhláithreacht).

## Dea-Chleachtais

- **Fíoraigh an síniú ar gach seachadadh** i gcoinne an amhchoirp — cuireann sé seo cosc ar
  iarratais POST bréagaithe ó dhuine ar bith a thomhaiseann URL do chrúca gréasáin.
- **Freagair le 2xx laistigh de ~5 shoicind** — téann an seoltóir thar am tar éis 10 s. Ídeoidh
  glacadóirí malla atrialacha agus méadóidh siad `failure_count`.
- **Déan láimhseálaithe idémpatach** — ciallaíonn atrialacha agus séimeantaic seachadta
  uair amháin ar a laghad go bhféadfadh dúblaigh a bheith ann.
- **Liostáil go híosmhéideach** — ná liostaigh ach na teagmhais a úsáideann tú i ndáiríre; cuirfidh `"*"`
  costas le glacadóirí nach bhfuil faoi do smacht.
- **Coinnigh súil ar `failure_count`** — díchumasaítear críochphointí go huathoibríoch tar éis 10
  dteip as a chéile; athshocraigh é trí `PUT /api/webhooks/[id]` a ghlaoch le `enabled: true`
  tar éis an glacadóir a dheisiú.
- **Rothlaigh rúin go tréimhsiúil** — déan `PUT` ar `secret` nua, imlonnaigh an luach nua
  chuig an nglacadóir, agus deimhnigh é tríd an gcríochphointe tástála.

## Féach Freisin

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — dromchla iomlán an API bainistíochta
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — séimeantaic an scoradáin chiorcaid / an fhuaraithe
  taobh thiar de theipeanna soláthraithe a nochtar trí `request.failed`
- Foinse: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
