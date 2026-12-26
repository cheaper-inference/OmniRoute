# Webhooks (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sors tal-verità:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute jista' jispara HTTP webhooks fuq avvenimenti tal-pjattaforma. Użahom biex tintegra ma' Slack, PagerDuty, Datadog, servizzi interni ta' twissija, jew kwalunkwe riċevitur HTTP.

Id-dispaċċ jiffirma kull konsenja HMAC-SHA256, jerġa' jipprova fuq fallimenti temporanji, isegwi s-saħħa tal-kunsinna għal kull webhook, u jiddiżattiva awtomatikament l-endpoints li jibqgħu jonqsu.

## Avvenimenti Appoġġjati

It-tip `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) jiddefinixxi l-avvenimenti appoġġjati:

| Avveniment                | Nirien meta                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Talba b'prokura titlesta b'suċċess                                                                                        |
| `request.failed`          | Talba prokura jonqos wara kollox retries/fallback                                                                         |
| `quota.exceeded`          | Ċavetta API taqsam limitu budget/quota                                                                                    |
| `proxy.set_aside`         | Membru tal-grupp ta' prokura jitwarrab wara rifjuti ripetuti (tranżizzjoni biss)                                          |
| `proxy.pool.exhausted`    | Kull membru ta' ambitu ta' pool ta' prokura jitwarrab                                                                     |
| `provider.reset_redeemed` | L-applikazzjoni awtomatika ta' resets bankarji mifdija kreditu ta' reset jew ir-reset tas-sessjoni ta' kull ġimgħa Claude |
| `provider.exhausted`      | Kull kont ta' fornitur qed jonqos (l-aktar darba għal kull fornitur kull 10 minuti)                                       |
| `connection.auth_failed`  | Kont wieħed falla awtentikazzjoni jew jeħtieġ awtentikazzjoni mill-ġdid (abbonament espliċitu meħtieġ)                    |
| `token.refresh_failed`    | Aġġornar token OAuth ifalli għal konnessjoni tal-fornitur (abbonament espliċitu meħtieġ)                                  |
| `test.ping`               | Avveniment sintetiku użat mill-endpoint tat-test                                                                          |

Abbonamenti jaċċettaw `"*"` għal avvenimenti standard. Żid `"token.refresh_failed"` b'mod espliċitu biex tirċievi twissijiet ta' aġġornament OAuth, inkluż meta tissottoskrivi ma' `"*"`. It-twissijiet ta 'aġġornament iġorru l-fornitur, il-konnessjoni ID u l-klassifikazzjoni `refresh_failed` fissa. Il-kredenzjali u d-dettalji tal-iżball upstream huma esklużi.

> Nota: id-dispatcher API huwa bil-fili, iżda s-siti tas-sejħiet tal-produzzjoni għal xi wħud mill-avvenimenti mhux `test.ping` għadhom qed jinżlu. Iċċekkja `grep dispatchEvent` biex tara liema mogħdijiet bħalissa jinvokaw lid-dispaċċ fir-rilaxx tiegħek.

### `connection.auth_failed`

Isem il-kont wieħed (konnessjoni) ta 'grupp ta' fornituri li falla l-awtentikazzjoni, sabiex operatur jitgħallem dwar login revokat filwaqt li r-router jibqa 'jservi lill-klijenti mill-kontijiet l-oħra. Żewġ sorsi jibagħtuh:

- `stage: "request"`: talba diretta kisbet verdett ta' awtorizzazzjoni 401/403 għal dan il-kont u r-router kompla. L-iktar darba għal kull kont kull 10 minuti. Talba li t-token tagħha ġie aggornat fil-ħin u li l-prova mill-ġdid tagħha rnexxielha ma tibgħat xejn.
- `needsReauth: true`: l-istatus tal-kont imċaqlaq għal `expired` (token ta' aġġornament miċħud, token ta' aġġornament nieqes, login revokat). Mibgħuta darba għal kull episodju, qatt ma deduppjat; `stage` huwa `"request"` meta talba diretta ipparkjat il-kont u `"refresh"` għal refreshes fl-isfond u kontrolli tas-saħħa. Fornitur irtirat mhux irrappurtat.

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

`account` huwa l-isem tal-wiri tal-konnessjoni, jew l-email mgħottija tagħha. `code` huwa kodiċi qasir tal-magna (kodiċi ta' żball upstream jew klassi ta' żball ta' OmniRoute); test liberu jintrema. It-tagħbija qatt ma ġġorr tokens, tokens ta 'aġġornament jew korpi ta' rispons upstream.

Bħal `token.refresh_failed`, dan l-avveniment mhuwiex kopert minn abbonament `*` : webhook jirċevih biss meta l-lista tal-avvenimenti tiegħu ismijiet `connection.auth_failed`.

## Arkitettura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Il-ħaddiem jibda bis-server Node.js u jerġa’ jibda bil-konsenji pendenti wara li jerġa’ jibda. Kull konsenja fil-kju ġġorr l-istess `X-Webhook-Id` fuq kull tentattiv. Restart wara li r-riċevitur jaċċetta t-talba u qabel ma SQLite jirreġistra r-riżultat jista 'jikkawża duplikat. Ir-riċevituri jistgħu jużaw l- ID biex jiddeduplikaw.

## Iffirmar HMAC

Meta webhook ikollu `secret`, OmniRoute jiffirma l-body JSON u jibgħat:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> L-ismijiet tal-headers jużaw il-prefiss `X-Webhook-*` (mhux `X-OmniRoute-*`). Il-valur tal-firma
> huwa `sha256=<hex>` — ivverifika l-prefiss sħiħ.

Jekk `createWebhook` jissejjaħ mingħajr secret, il-modulu DB jiġġenera wieħed
(`whsec_<48 hex>`) sabiex il-webhooks kollha jkunu ffirmati awtomatikament.

### Verifika min-naħa tar-riċevitur

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Dejjem ivverifika billi tuża l-body **mhux ipproċessat** tat-talba, qabel kwalunkwe parsing ta’ JSON.

## Ipprova mill-ġdid u Politika ta' Falliment

Kunsinni fil-kju jużaw il-politika li ġejja:

- 10 second timeout kull tentattiv (`AbortController`).
- HTTP 2xx jghodd bhala success.
- HTTP 4xx u destinazzjonijiet imblukkati jfallu mingħajr ma jerġgħu jippruvaw. Ir-ridirezzjonijiet huma ċċekkjati mill-gwardja URL barra f'kull hop.
- HTTP 5xx u żbalji tan-netwerk jerġgħu jiġu ppruvati b'backoff esponenzjali: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Wara erba' tentattivi, il-kunsinna tiġi rreġistrata bħala falluta.
- Kull kunsinna taġġorna `last_triggered_at`, `last_status`, u jew reset jew iżid `failure_count`.
- Webhook `failure_count >= 10` huwa awtomatikament diżattivat.

## Database

Tabella `webhooks` (migrazzjoni `011_webhooks.sql`):

| Kolonna             | Tip     | Noti                                                    |
| ------------------- | ------- | ------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                    |
| `url`               | TEXT    | Destinazzjoni URL                                       |
| `events`            | TEXT    | JSON array; default `["*"]`                             |
| `secret`            | TEXT    | HMAC sigriet (ġenerat awtomatikament jekk ma jingħatax) |
| `enabled`           | INT     | 0/1; default għal 1                                     |
| `description`       | TEXT    | Tikketta umana mhux obbligatorja                        |
| `created_at`        | TEXT    | `datetime('now')`                                       |
| `last_triggered_at` | TEXT    | Aġġornat fuq kull tentattiv ta' kunsinna                |
| `last_status`       | INT     | HTTP status tal-aħħar tentattiv (0 = network)           |
| `failure_count`     | INT     | Resets għal 0 fuq suċċess, + 1 fuq falliment            |

L-istorja tal-konsenja tibqa' tippersisti fit-tabella `webhook_deliveries` ddedikata (migrazzjoni `069_webhook_deliveries.sql`) meta konsenja tilħaq riżultat finali, flimkien mal-counters aggregati fuq il-filliera `webhooks`. It-tabella `webhook_delivery_queue` taħżen it-tagħbija pendenti, l-għadd ta' tentattivi u l-iskedi ta' prova mill-ġdid sakemm jitlestew. Metadata tip (Slack / Discord / Telegram / custom payload transformers) ġiet miżjuda minn `070_webhooks_kind_metadata.sql`.

## API REST

L-endpoints kollha jeħtieġu awtentikazzjoni tal-ġestjoni (`requireManagementAuth`).

| Endpoint                        | Metodu | Deskrizzjoni                                        |
| ------------------------------- | ------ | --------------------------------------------------- |
| `/api/webhooks`                 | GET    | Elenka l-webhooks (sigrieti moħbija)                |
| `/api/webhooks`                 | POST   | Oħloq webhook                                       |
| `/api/webhooks/[id]`            | GET    | Dettalji tal-webhook (sigriet sħiħ)                 |
| `/api/webhooks/[id]`            | PUT    | Aġġorna l-oqsma                                     |
| `/api/webhooks/[id]`            | DELETE | Neħħi                                               |
| `/api/webhooks/[id]/test`       | POST   | Skatta `test.ping` (mingħajr tentattivi mill-ġdid)  |
| `/api/webhooks/[id]/deliveries` | GET    | Tentattivi riċenti ta’ twassil għal webhook wieħed  |
| `/api/webhooks/validate-url`    | POST   | Validazzjoni preliminari tal-URL (protezzjoni SSRF) |

`GET /api/webhooks` jaħbi s-sigriet bħala `<first 10 chars>...` sabiex jevita li
jiġi żvelat fil-paġni tal-listi. Uża l-GET ta’ `[id]` meta fil-fatt ikollok bżonn is-sigriet.

### Oħloq webhook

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

Jekk `secret` jitħalla barra, is-server jiġġenera sigriet `whsec_<hex>` u jirritornah
fir-rispons.

### Ittestja l-webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Jirritorna `{ delivered, status, error }`. Ma jsir l-ebda tentattiv mill-ġdid — utli biex
tivvalida malajr li r-riċevitur jaċċetta l-payload u l-firma.

## Dashboard

Il-paġna tad-dashboard f’`/dashboard/webhooks` (ara
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) tipprovdi:

- Il-ħolqien/editjar ta’ webhooks b’selettur tal-avvenimenti
- Indikatur tal-istatus (attiv / inattiv / bi żball) ibbażat fuq `enabled`,
  `failure_count`, u `last_status`
- Twassil tat-test bi klikk waħda
- Swiċċ manwali għall-attivazzjoni/diżattivazzjoni

## Eżempji ta’ Payloads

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
    "message": "Twassil ta’ webhook tat-test minn OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

L-istrutturi tal-kampijiet għal avvenimenti li mhumiex `test.ping` huma definiti mis-siti tas-sejħiet li jemettuhom; ittratta l-oġġett `data` bħala kompatibbli ma’ verżjonijiet futuri (żid kampijiet, tiddependix fuq in-nuqqas tagħhom).

## L-Aħjar Prattiki

- **Ivverifika l-firma ma’ kull twassil** billi tqabbilha mal-korp mhux ipproċessat — dan jipprevjeni POSTs iffalsifikati minn kull min jaqta’ l-URL tal-webhook tiegħek.
- **Irrispondi b’2xx fi żmien ~5 sekondi** — id-distributur jiskadi wara 10 s. Riċevituri bil-mod jikkunsmaw it-tentattivi mill-ġdid u jżidu `failure_count`.
- **Agħmel il-handlers idempotenti** — it-tentattivi mill-ġdid u s-semantika ta’ twassil mill-inqas darba jfissru li huma possibbli duplikati.
- **Abbona biss għal dak li teħtieġ** — elenka biss l-avvenimenti li fil-fatt tuża; `"*"` iżid l-ispiża għar-riċevituri li ma tikkontrollax.
- **Immonitorja `failure_count`** — l-endpoints jiġu diżattivati awtomatikament wara 10 fallimenti konsekuttivi; issettjah mill-ġdid billi ssejjaħ `PUT /api/webhooks/[id]` b’`enabled: true` wara li tirranġa r-riċevitur.
- **Ibdel is-sigrieti perjodikament** — ibgħat `PUT` b’`secret` ġdid, iddistribwixxi l-valur il-ġdid lir-riċevitur, u kkonferma permezz tal-endpoint tat-test.

## Ara Wkoll

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — is-superfiċje sħiħa tal-API tal-ġestjoni
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — is-semantika taċ-circuit breaker / cooldown wara l-fallimenti tal-fornitur esposti permezz ta’ `request.failed`
- Sors: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
