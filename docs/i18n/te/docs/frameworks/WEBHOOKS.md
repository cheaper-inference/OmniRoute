# Webhooks (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **సత్యానికి మూలం:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute ప్లాట్ఫారమ్ ఈవెంట్లలో HTTP వెబ్హూక్లను కాల్చగలదు. Slack, PagerDuty, Datadog, అంతర్గత హెచ్చరిక సేవలు లేదా ఏదైనా HTTP రిసీవర్తో ఇంటిగ్రేట్ చేయడానికి వాటిని ఉపయోగించండి.

డిస్పాచర్ ప్రతి డెలివరీని HMAC-SHA256 తో సంతకం చేస్తాడు, తాత్కాలిక వైఫల్యాలపై మళ్లీ ప్రయత్నిస్తాడు, ప్రతి వెబ్హుక్కు డెలివరీ ఆరోగ్యాన్ని ట్రాక్ చేస్తాడు మరియు విఫలమయ్యే ముగింపు పాయింట్లను ఆటో-డిజేబుల్ చేస్తాడు.

## మద్దతు ఉన్న ఈవెంట్లు

`WebhookEvent` రకం (`src/lib/webhooks/eventDescriptions.ts`) మద్దతు ఉన్న ఈవెంట్లను నిర్వచిస్తుంది:

| ఈవెంట్                    | ఎప్పుడు మంటలు                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------- |
| `request.completed`       | ప్రాక్సీ అభ్యర్థన విజయవంతంగా పూర్తయింది                                                                  |
| `request.failed`          | అన్ని retries/fallback తర్వాత ప్రాక్సీడ్ అభ్యర్థన విఫలమవుతుంది                                           |
| `quota.exceeded`          | ఒక API కీ budget/quota థ్రెషోల్డ్ను దాటుతుంది                                                            |
| `proxy.set_aside`         | ప్రాక్సీ పూల్ సభ్యుడు పదే పదే తిరస్కరణల తర్వాత పక్కన పెట్టబడతారు (పరివర్తన మాత్రమే)                      |
| `proxy.pool.exhausted`    | ప్రాక్సీ పూల్ స్కోప్లోని ప్రతి సభ్యుడు పక్కన పెట్టబడతారు                                                 |
| `provider.reset_redeemed` | స్వయంచాలకంగా వర్తించే బ్యాంకింగ్ రీసెట్లు రీసెట్ క్రెడిట్ లేదా Claude వారపు సెషన్ రీసెట్ను రీడీమ్ చేశాయి |
| `provider.exhausted`      | ప్రొవైడర్ యొక్క ప్రతి ఖాతా చల్లబడుతోంది (ప్రతి ప్రొవైడర్కి ప్రతి 10 నిమిషాలకు ఒకసారి)                    |
| `connection.auth_failed`  | ఒక ఖాతా ప్రామాణీకరణ విఫలమైంది లేదా తిరిగి ప్రామాణీకరణ అవసరం (స్పష్టమైన సభ్యత్వం అవసరం)                   |
| `token.refresh_failed`    | ప్రొవైడర్ కనెక్షన్ కోసం OAuth టోకెన్ రిఫ్రెష్ విఫలమైంది (స్పష్టమైన సభ్యత్వం అవసరం)                       |
| `test.ping`               | పరీక్ష ముగింపు బిందువు ఉపయోగించే సింథటిక్ ఈవెంట్                                                         |

ప్రామాణిక ఈవెంట్ల కోసం సబ్స్క్రిప్షన్లు `"*"` అంగీకరిస్తాయి. `"*"` తో సబ్స్క్రయిబ్ చేసేటప్పుడు సహా OAuth రిఫ్రెష్ హెచ్చరికలను స్వీకరించడానికి `"token.refresh_failed"` స్పష్టంగా జోడించండి. రిఫ్రెష్ హెచ్చరికలు ప్రొవైడర్, కనెక్షన్ ID మరియు స్థిర `refresh_failed` వర్గీకరణను కలిగి ఉంటాయి. ఆధారాలు మరియు అప్స్ట్రీమ్ ఎర్రర్ వివరాలు మినహాయించబడ్డాయి.

> గమనిక: డిస్పాచర్ API వైర్ చేయబడింది, అయితే కొన్ని`test.ping` కాని ఈవెంట్ల కోసం ప్రొడక్షన్ కాల్ సైట్లు ఇప్పటికీ ల్యాండింగ్లో ఉన్నాయి. ప్రస్తుతం మీ విడుదలలో డిస్పాచర్ను ఏ పాత్లు అమలు చేస్తున్నాయో చూడటానికి `grep dispatchEvent` తనిఖీ చేయండి.

### `connection.auth_failed`

ప్రామాణీకరణ విఫలమైన ప్రొవైడర్ పూల్ యొక్క ఒక ఖాతా (కనెక్షన్)కి పేరు పెట్టింది, తద్వారా రౌటర్ ఇతర ఖాతాల నుండి క్లయింట్లకు సేవలందిస్తున్నప్పుడు ఉపసంహరించబడిన లాగిన్ గురించి ఆపరేటర్ తెలుసుకుంటారు. రెండు మూలాధారాలు దీన్ని పంపుతాయి:

- `stage: "request"`: లైవ్ అభ్యర్థన ఈ ఖాతా కోసం 401/403 auth తీర్పును పొందింది మరియు రూటర్ ముందుకు వెళ్లింది. ప్రతి 10 నిమిషాలకు ఒక్కో ఖాతాకు గరిష్టంగా ఒకసారి. టోకెన్ సకాలంలో రిఫ్రెష్ చేయబడి, మళ్లీ ప్రయత్నించిన అభ్యర్థన ఏమీ పంపదు.
- `needsReauth: true`: ఖాతా స్థితి `expired` కి తరలించబడింది (తిరస్కరించబడిన రిఫ్రెష్ టోకెన్, తప్పిపోయిన రిఫ్రెష్ టోకెన్, రద్దు చేయబడిన లాగిన్). ప్రతి ఎపిసోడ్కు ఒకసారి పంపబడింది, ఎప్పుడూ తగ్గించబడలేదు; ప్రత్యక్ష అభ్యర్థన ఖాతాను పార్క్ చేసినప్పుడు `stage` `"request"` మరియు బ్యాక్గ్రౌండ్ రిఫ్రెష్లు మరియు ఆరోగ్య తనిఖీల కోసం `"refresh"`. రిటైర్డ్ ప్రొవైడర్ గురించి నివేదించబడలేదు.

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

`account` అనేది కనెక్షన్ యొక్క ప్రదర్శన పేరు లేదా దాని ముసుగు ఇమెయిల్. `code` అనేది చిన్న మెషిన్ కోడ్ (అప్స్ట్రీమ్ ఎర్రర్ కోడ్ లేదా OmniRoute యొక్క ఎర్రర్ క్లాస్); ఉచిత వచనం తొలగించబడింది. పేలోడ్ ఎప్పుడూ టోకెన్లు, రిఫ్రెష్ టోకెన్లు లేదా అప్స్ట్రీమ్ రెస్పాన్స్ బాడీలను కలిగి ఉండదు.

`token.refresh_failed` వలె, ఈ ఈవెంట్ `*` సబ్స్క్రిప్షన్ ద్వారా కవర్ చేయబడదు: వెబ్హూక్ దాని ఈవెంట్ జాబితా పేరు `connection.auth_failed` ఉన్నప్పుడు మాత్రమే దాన్ని స్వీకరిస్తుంది.

## ఆర్కిటెక్చర్

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

కార్మికుడు Node.js సర్వర్తో ప్రారంభించి, పునఃప్రారంభించిన తర్వాత పెండింగ్లో ఉన్న డెలివరీలను తిరిగి ప్రారంభిస్తాడు. ప్రతి క్యూలో ఉన్న డెలివరీ అన్ని ప్రయత్నాలపై ఒకే `X-Webhook-Id` కలిగి ఉంటుంది. రిసీవర్ అభ్యర్థనను అంగీకరించిన తర్వాత పునఃప్రారంభించబడుతుంది మరియు SQLite రికార్డ్ చేయడానికి ముందు ఫలితం నకిలీకి కారణం కావచ్చు. రిసీవర్లు నకలు చేయడానికి ID ని ఉపయోగించవచ్చు.

## HMAC సంతకం

వెబ్హుక్కు `secret` ఉన్నప్పుడు, OmniRoute JSON బాడీపై సంతకం చేసి కింది వాటిని పంపుతుంది:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> హెడర్ పేర్లు `X-Webhook-*` ప్రిఫిక్స్ను ఉపయోగిస్తాయి (`X-OmniRoute-*` కాదు). సంతకం
> విలువ `sha256=<hex>` — పూర్తి ప్రిఫిక్స్ను ధృవీకరించండి.

`createWebhook`ను సీక్రెట్ లేకుండా కాల్ చేస్తే, DB మాడ్యూల్ ఒకదాన్ని ఉత్పత్తి చేస్తుంది
(`whsec_<48 hex>`), కాబట్టి డిఫాల్ట్గా అన్ని వెబ్హుక్లు సంతకం చేయబడతాయి.

### రిసీవర్ వద్ద ధృవీకరించడం

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ఏదైనా JSON పార్సింగ్ చేయడానికి ముందు, ఎల్లప్పుడూ **ముడి** రిక్వెస్ట్ బాడీతోనే ధృవీకరించండి.

## మళ్లీ ప్రయత్నించండి & వైఫల్యం పాలసీ

క్రమబద్ధమైన డెలివరీలు క్రింది విధానాన్ని ఉపయోగిస్తాయి:

- ప్రతి ప్రయత్నానికి 10 సెకన్ల సమయం ముగిసింది (`AbortController`).
- HTTP 2xx విజయంగా పరిగణించబడుతుంది.
- HTTP 4xx మరియు బ్లాక్ చేయబడిన గమ్యస్థానాలు మళ్లీ ప్రయత్నించకుండానే విఫలమవుతాయి. ప్రతి హాప్ వద్ద అవుట్బౌండ్ URL గార్డ్ ద్వారా దారి మళ్లింపులు తనిఖీ చేయబడతాయి.
- HTTP 5xx మరియు నెట్వర్క్ లోపాలు ఎక్స్పోనెన్షియల్ బ్యాక్ఆఫ్తో మళ్లీ ప్రయత్నించబడతాయి: `2^attempt * 1000 ms` (1s, 2s, 4s).
- నాలుగు ప్రయత్నాల తర్వాత, డెలివరీ విఫలమైనట్లు నమోదు చేయబడుతుంది.
- ప్రతి డెలివరీ `last_triggered_at`, `last_status` మరియు రీసెట్లు లేదా ఇంక్రిమెంట్ `failure_count` ని అప్డేట్ చేస్తుంది.
- `failure_count >= 10` తో వెబ్హుక్ స్వయంచాలకంగా నిలిపివేయబడుతుంది.

## డేటాబేస్

టేబుల్ `webhooks` (మైగ్రేషన్ `011_webhooks.sql`):

| కాలమ్               | టైప్ చేయండి | గమనికలు                                              |
| ------------------- | ----------- | ---------------------------------------------------- |
| `id`                | TEXT PK     | UUID                                                 |
| `url`               | TEXT        | గమ్యం URL                                            |
| `events`            | TEXT        | JSON శ్రేణి; డిఫాల్ట్ `["*"]`                        |
| `secret`            | TEXT        | HMAC రహస్యం (ఇవ్వకపోతే స్వయంచాలకంగా రూపొందించబడింది) |
| `enabled`           | INT         | 0/1; డిఫాల్ట్లు 1                                    |
| `description`       | TEXT        | ఐచ్ఛిక మానవ లేబుల్                                   |
| `created_at`        | TEXT        | `datetime('now')`                                    |
| `last_triggered_at` | TEXT        | ప్రతి డెలివరీ ప్రయత్నంలో నవీకరించబడింది              |
| `last_status`       | INT         | చివరి ప్రయత్నం యొక్క HTTP స్థితి (0 = నెట్వర్క్)     |
| `failure_count`     | INT         | విజయంపై 0కి, వైఫల్యంపై + 1కి రీసెట్ చేయబడుతుంది      |

డెలివరీ తుది ఫలితాన్ని చేరుకున్నప్పుడు డెలివరీ చరిత్ర అంకితమైన `webhook_deliveries` పట్టికలో (మైగ్రేషన్ `069_webhook_deliveries.sql`) కొనసాగుతుంది, `webhooks` వరుసలోని మొత్తం కౌంటర్లతో పాటు. `webhook_delivery_queue` పట్టిక పెండింగ్లో ఉన్న పేలోడ్లు, ప్రయత్నాల గణనలు మరియు పూర్తి అయ్యే వరకు మళ్లీ ప్రయత్నించండి షెడ్యూల్లను నిల్వ చేస్తుంది. రకమైన మెటాడేటా (Slack / Discord / Telegram /కస్టమ్ పేలోడ్ ట్రాన్స్ఫార్మర్లు) `070_webhooks_kind_metadata.sql` ద్వారా జోడించబడింది.

## REST API

అన్ని ముగింపు బిందువులకు నిర్వహణ auth (`requireManagementAuth`) అవసరం.

| ఎండ్ పాయింట్                    | పద్ధతి | వివరణ                                          |
| ------------------------------- | ------ | ---------------------------------------------- |
| `/api/webhooks`                 | GET    | వెబ్హూక్ల జాబితా (రహస్యాలు ముసుగు)             |
| `/api/webhooks`                 | POST   | వెబ్హుక్ని సృష్టించండి                         |
| `/api/webhooks/[id]`            | GET    | Webhook వివరాలు (పూర్తి రహస్యం)                |
| `/api/webhooks/[id]`            | PUT    | ఫీల్డ్లను నవీకరించండి                          |
| `/api/webhooks/[id]`            | DELETE | తొలగించు                                       |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` కాల్చండి (మళ్లీ ప్రయత్నించడం లేదు) |
| `/api/webhooks/[id]/deliveries` | GET    | ఒక వెబ్హుక్ కోసం ఇటీవలి డెలివరీ ప్రయత్నాలు     |
| `/api/webhooks/validate-url`    | POST   | ప్రీ-ఫ్లైట్ URL ధ్రువీకరణ (SSRF గార్డ్)        |

లిస్టింగ్ పేజీలలో లీక్ అవ్వకుండా ఉండటానికి`GET /api/webhooks` `<first 10 chars>...` రహస్యాన్ని ముసుగు చేస్తుంది. మీకు నిజంగా రహస్యం అవసరమైనప్పుడు `[id]` GET ని ఉపయోగించండి.

### వెబ్హుక్ని సృష్టించండి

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

`secret` విస్మరించబడితే, సర్వర్ `whsec_<hex>` రహస్యాన్ని ఉత్పత్తి చేస్తుంది మరియు ప్రతిస్పందనలో దాన్ని అందిస్తుంది.

### వెబ్హుక్ని పరీక్షించండి

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` తిరిగి ఇస్తుంది. రిసీవర్ పేలోడ్ మరియు సంతకాన్ని అంగీకరిస్తున్నట్లు త్వరగా ధృవీకరించడానికి — ఉపయోగకరమని మళ్లీ ప్రయత్నించలేదు.

## డ్యాష్బోర్డ్

`/dashboard/webhooks` వద్ద ఉన్న డ్యాష్బోర్డ్ పేజీ (`src/app/(dashboard)/dashboard/webhooks/page.tsx` చూడండి) కింది సదుపాయాలను అందిస్తుంది:

- ఈవెంట్ పికర్తో వెబ్హుక్లను సృష్టించడం/సవరించడం
- `enabled`, `failure_count`, మరియు `last_status` ఆధారంగా స్థితి సూచిక (సక్రియం / నిష్క్రియం / లోపం సంభవించింది)
- ఒకే క్లిక్తో పరీక్ష డెలివరీ
- మాన్యువల్గా ప్రారంభించడం/నిలిపివేయడం కోసం టాగుల్

## పేలోడ్ ఉదాహరణలు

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
    "message": "OmniRoute నుండి పరీక్ష వెబ్హుక్ డెలివరీ",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` కాని ఈవెంట్ల ఫీల్డ్ నిర్మాణాలు వాటిని విడుదల చేసే కాల్ సైట్ల ద్వారా నిర్వచించబడతాయి; `data` ఆబ్జెక్ట్ను భవిష్యత్-అనుకూలమైనదిగా పరిగణించండి (ఫీల్డ్లను జోడించండి, అవి లేకపోవడంపై ఆధారపడవద్దు).

## ఉత్తమ పద్ధతులు

- **ప్రతి డెలివరీపై సంతకాన్ని ధృవీకరించండి** — ముడి బాడీతో పోల్చి ధృవీకరించడం ద్వారా మీ వెబ్హుక్ URLను ఊహించిన ఎవరైనా పంపే నకిలీ POSTలను నిరోధించవచ్చు.
- **~5 సెకన్లలోపు 2xxతో ప్రతిస్పందించండి** — డిస్పాచర్ 10 s వద్ద టైమ్ అవుట్ అవుతుంది. నెమ్మదైన రిసీవర్లు పునఃప్రయత్నాలను వినియోగించి `failure_count`ను పెంచుతాయి.
- **హ్యాండ్లర్లను ఐడెంపొటెంట్గా రూపొందించండి** — పునఃప్రయత్నాలు మరియు కనీసం-ఒక్కసారైనా డెలివరీ సెమాంటిక్స్ కారణంగా నకళ్లు సంభవించవచ్చు.
- **కనిష్ఠంగా సబ్స్క్రైబ్ చేయండి** — మీరు వాస్తవంగా వినియోగించే ఈవెంట్లను మాత్రమే జాబితా చేయండి; `"*"` మీరు నియంత్రించని రిసీవర్లపై ఖర్చును పెంచుతుంది.
- **`failure_count`ను గమనించండి** — వరుసగా 10 వైఫల్యాలు సంభవించినప్పుడు ఎండ్పాయింట్లు స్వయంచాలకంగా నిలిపివేయబడతాయి; రిసీవర్ను సరిచేసిన తర్వాత `enabled: true`తో `PUT /api/webhooks/[id]`ను కాల్ చేసి రీసెట్ చేయండి.
- **సీక్రెట్లను క్రమానుగతంగా మార్చండి** — కొత్త `secret`ను `PUT` చేయండి, రిసీవర్కు కొత్త విలువను డిప్లాయ్ చేయండి, ఆపై పరీక్ష ఎండ్పాయింట్ ద్వారా నిర్ధారించండి.

## ఇవి కూడా చూడండి

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — పూర్తి నిర్వహణ API పరిధి
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` ద్వారా వెల్లడయ్యే ప్రొవైడర్ వైఫల్యాల వెనుక ఉన్న సర్క్యూట్ బ్రేకర్ / కూల్డౌన్ సెమాంటిక్స్
- మూలం: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
