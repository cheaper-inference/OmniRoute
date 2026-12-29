# Webhooks (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **உண்மையின் ஆதாரம்:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute இயங்குதள நிகழ்வுகளில் HTTP வெப்ஹூக்குகளை இயக்க முடியும். Slack, PagerDuty, Datadog, உள் எச்சரிக்கை சேவைகள் அல்லது ஏதேனும் HTTP ரிசீவருடன் ஒருங்கிணைக்க அவற்றைப் பயன்படுத்தவும்.

அனுப்பியவர் ஒவ்வொரு டெலிவரிக்கும் HMAC-SHA256 உடன் கையொப்பமிடுகிறார், தற்காலிக தோல்விகளை மீண்டும் முயற்சிக்கிறார், வெப்ஹூக்கிற்கான டெலிவரி ஆரோக்கியத்தைக் கண்காணிக்கிறார் மற்றும் தொடர்ந்து தோல்வியடையும் முனைப்புள்ளிகளைத் தானாக முடக்குகிறார்.

## ஆதரிக்கப்படும் நிகழ்வுகள்

`WebhookEvent` வகை (`src/lib/webhooks/eventDescriptions.ts`) ஆதரிக்கப்படும் நிகழ்வுகளை வரையறுக்கிறது:

| நிகழ்வு                   | எப்போது சுடுகிறது                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | ப்ராக்ஸி கோரிக்கை வெற்றிகரமாக முடிந்தது                                                                                        |
| `request.failed`          | அனைத்து retries/fallback க்குப் பிறகும் ஒரு ப்ராக்ஸி கோரிக்கை தோல்வியடைகிறது                                                   |
| `quota.exceeded`          | ஒரு API விசை ஒரு budget/quota வாசலைக் கடக்கிறது                                                                                |
| `proxy.set_aside`         | ப்ராக்ஸி பூல் உறுப்பினர் மீண்டும் மீண்டும் மறுத்த பிறகு ஒதுக்கி வைக்கப்படுகிறார் (மாற்றம் மட்டும்)                             |
| `proxy.pool.exhausted`    | ப்ராக்ஸி பூல் ஸ்கோப்பின் ஒவ்வொரு உறுப்பினரும் ஒதுக்கப்பட்டுள்ளனர்                                                              |
| `provider.reset_redeemed` | தானாக விண்ணப்பிக்கும் வங்கி மீட்டமைப்புகள் மீட்டமைக்கப்பட்ட கிரெடிட்டை அல்லது Claude வாராந்திர அமர்வு மீட்டமைப்பை மீட்டெடுத்தன |
| `provider.exhausted`      | வழங்குநரின் ஒவ்வொரு கணக்கும் குளிர்ச்சியடைகிறது (ஒவ்வொரு வழங்குநருக்கும் ஒவ்வொரு 10 நிமிடங்களுக்கும் ஒரு முறை)                 |
| `connection.auth_failed`  | ஒரு கணக்கின் அங்கீகாரம் தோல்வியடைந்தது அல்லது மறு அங்கீகாரம் தேவை (வெளிப்படையான சந்தா தேவை)                                    |
| `token.refresh_failed`    | வழங்குநர் இணைப்பிற்கு OAuth டோக்கன் புதுப்பிப்பு தோல்வியடைந்தது (வெளிப்படையான சந்தா தேவை)                                      |
| `test.ping`               | சோதனை முடிவுப் புள்ளியால் பயன்படுத்தப்படும் செயற்கை நிகழ்வு                                                                    |

நிலையான நிகழ்வுகளுக்கு சந்தாக்கள் `"*"` வை ஏற்கின்றன. `"*"` உடன் குழுசேரும் போது உட்பட OAuth புதுப்பிப்பு விழிப்பூட்டல்களைப் பெற `"token.refresh_failed"` வெளிப்படையாகச் சேர்க்கவும். புதுப்பிப்பு விழிப்பூட்டல்கள் வழங்குநர், இணைப்பு ID மற்றும் நிலையான `refresh_failed` வகைப்பாடு ஆகியவற்றைக் கொண்டு செல்லும். நற்சான்றிதழ்கள் மற்றும் அப்ஸ்ட்ரீம் பிழை விவரங்கள் விலக்கப்பட்டுள்ளன.

> குறிப்பு: அனுப்புபவர் API கம்பியில் இணைக்கப்பட்டுள்ளது, ஆனால்`test.ping` அல்லாத சில நிகழ்வுகளுக்கான தயாரிப்பு அழைப்பு தளங்கள் இன்னும் இறங்குகின்றன. உங்கள் வெளியீட்டில் தற்போது எந்தெந்த பாதைகள் அனுப்புபவரை அழைக்கின்றன என்பதைப் பார்க்க `grep dispatchEvent` சரிபார்க்கவும்.

### `connection.auth_failed`

அங்கீகரிப்பதில் தோல்வியுற்ற ஒரு வழங்குநர் குழுவின் ஒரு கணக்கை (இணைப்பு) பெயரிடுகிறது, எனவே ஒரு ஆபரேட்டர் திரும்பப்பெறப்பட்ட உள்நுழைவைப் பற்றி அறிந்துகொள்கிறார், அதே நேரத்தில் திசைவி மற்ற கணக்குகளிலிருந்து வாடிக்கையாளர்களுக்கு சேவை செய்யும். இரண்டு ஆதாரங்கள் அதை அனுப்புகின்றன:

- `stage: "request"`: இந்தக் கணக்கிற்கான நேரடிக் கோரிக்கை 401/403 அங்கீகாரத் தீர்ப்பைப் பெற்றுள்ளது, மேலும் ரூட்டர் இயக்கப்பட்டது. ஒவ்வொரு 10 நிமிடங்களுக்கும் ஒரு கணக்கிற்கு அதிகபட்சம் ஒருமுறை. சரியான நேரத்தில் டோக்கன் புதுப்பிக்கப்பட்டு, மீண்டும் முயற்சி வெற்றியடைந்த கோரிக்கை எதையும் அனுப்பாது.
- `needsReauth: true`: கணக்கின் நிலை `expired` க்கு நகர்த்தப்பட்டது (நிராகரிக்கப்பட்ட புதுப்பிப்பு டோக்கன், விடுபட்ட புதுப்பிப்பு டோக்கன், திரும்பப் பெறப்பட்ட உள்நுழைவு). ஒரு எபிசோடில் ஒரு முறை அனுப்பப்பட்டது, ஒருபோதும் குறைக்கப்படவில்லை; `stage` என்பது `"request"` `"refresh"` ஒரு ஓய்வு பெற்ற வழங்குநர் புகாரளிக்கப்படவில்லை.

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

`account` என்பது இணைப்பின் காட்சிப் பெயர் அல்லது அதன் முகமூடி மின்னஞ்சல். `code` என்பது ஒரு குறுகிய இயந்திரக் குறியீடு (ஒரு அப்ஸ்ட்ரீம் பிழைக் குறியீடு அல்லது OmniRoute இன் பிழை வகுப்பு); இலவச உரை கைவிடப்பட்டது. பேலோடு ஒருபோதும் டோக்கன்கள், புதுப்பிப்பு டோக்கன்கள் அல்லது அப்ஸ்ட்ரீம் ரெஸ்பான்ஸ் பாடிகளைக் கொண்டு செல்லாது.

`token.refresh_failed` ஐப் போலவே, இந்த நிகழ்வு `*` சந்தாவால் மூடப்படவில்லை: ஒரு webhook அதன் நிகழ்வுப் பட்டியலின் பெயர் `connection.auth_failed` போது மட்டுமே அதைப் பெறுகிறது.

## கட்டிடக்கலை

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

பணியாளர் Node.js சேவையகத்துடன் தொடங்குகிறார் மற்றும் மறுதொடக்கம் செய்த பிறகு நிலுவையில் உள்ள டெலிவரிகளை மீண்டும் தொடங்குகிறார். ஒவ்வொரு வரிசை டெலிவரியும் அனைத்து முயற்சிகளிலும் ஒரே `X-Webhook-Id` ஐக் கொண்டுள்ளது. ரிசீவர் கோரிக்கையை ஏற்றுக்கொண்ட பிறகு மறுதொடக்கம் செய்து, SQLite பதிவு செய்வதற்கு முன், முடிவு நகலெடுக்கலாம். பெறுநர்கள் ID ஐப் பயன்படுத்தி நகலெடுக்கலாம்.

## HMAC கையொப்பமிடுதல்

ஒரு வெப்ஹுக்கில் `secret` இருக்கும்போது, OmniRoute JSON உடலுக்குக் கையொப்பமிட்டு பின்வருவனவற்றை அனுப்புகிறது:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> தலைப்புப் பெயர்கள் `X-Webhook-*` முன்னொட்டைப் பயன்படுத்துகின்றன (`X-OmniRoute-*` அல்ல). கையொப்ப
> மதிப்பு `sha256=<hex>` — முழு முன்னொட்டையும் சரிபார்க்கவும்.

ரகசியம் இல்லாமல் `createWebhook` அழைக்கப்பட்டால், DB தொகுதி ஒன்றை உருவாக்குகிறது
(`whsec_<48 hex>`); எனவே இயல்பாக எல்லா வெப்ஹுக்குகளும் கையொப்பமிடப்படுகின்றன.

### பெறுநரில் சரிபார்த்தல்

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

எந்தவொரு JSON பகுப்பாய்வுக்கும் முன், எப்போதும் **மூல** கோரிக்கை உடலைக் கொண்டு சரிபார்க்கவும்.

## மீண்டும் முயற்சி & தோல்வி கொள்கை

வரிசைப்படுத்தப்பட்ட விநியோகங்கள் பின்வரும் கொள்கையைப் பயன்படுத்துகின்றன:

- ஒரு முயற்சிக்கு 10 வினாடி நேரம் முடிந்தது (`AbortController`).
- HTTP 2xx வெற்றியாகக் கருதப்படுகிறது.
- HTTP 4xx மற்றும் தடுக்கப்பட்ட இடங்கள் மீண்டும் முயற்சிக்காமல் தோல்வியடைந்தன. ஒவ்வொரு ஹாப்பிலும் வெளிச்செல்லும் URL காவலரால் வழிமாற்றுகள் சரிபார்க்கப்படுகின்றன.
- HTTP 5xx மற்றும் நெட்வொர்க் பிழைகள் அதிவேக பேக்ஆஃப் மூலம் மீண்டும் முயற்சிக்கப்படுகின்றன: `2^attempt * 1000 ms` (1s, 2s, 4s).
- நான்கு முயற்சிகளுக்குப் பிறகு, பிரசவம் தோல்வியடைந்ததாக பதிவு செய்யப்பட்டது.
- ஒவ்வொரு டெலிவரியும் `last_triggered_at`, `last_status` மேம்படுத்துகிறது மற்றும் `failure_count` மீட்டமைக்கிறது அல்லது அதிகரிக்கிறது.
- `failure_count >= 10` உடன் ஒரு webhook தானாகவே முடக்கப்படும்.

## தரவுத்தளம்

அட்டவணை `webhooks` (இடம்பெயர்வு `011_webhooks.sql`):

| நெடுவரிசை           | வகை     | குறிப்புகள்                                               |
| ------------------- | ------- | --------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                      |
| `url`               | TEXT    | இலக்கு URL                                                |
| `events`            | TEXT    | JSON வரிசை; இயல்புநிலை `["*"]`                            |
| `secret`            | TEXT    | HMAC ரகசியம் (கொடுக்கப்படாவிட்டால் தானாக உருவாக்கப்படும்) |
| `enabled`           | INT     | 0/1; இயல்புநிலை 1                                         |
| `description`       | TEXT    | விருப்ப மனித லேபிள்                                       |
| `created_at`        | TEXT    | `datetime('now')`                                         |
| `last_triggered_at` | TEXT    | ஒவ்வொரு டெலிவரி முயற்சியிலும் புதுப்பிக்கப்படும்          |
| `last_status`       | INT     | கடைசி முயற்சியின்HTTP நிலை (0 = நெட்வொர்க்)               |
| `failure_count`     | INT     | வெற்றியில் 0, தோல்வியில் + 1 என மீட்டமைக்கப்படும்         |

`webhooks` வரிசையில் உள்ள மொத்த கவுண்டர்களுக்கு கூடுதலாக, டெலிவரி இறுதி முடிவை அடையும் போது டெலிவரி வரலாறு பிரத்யேக `webhook_deliveries` அட்டவணையில் (இடம்பெயர்வு `069_webhook_deliveries.sql`) தொடரும். `webhook_delivery_queue` டேபிள் நிலுவையில் உள்ள பேலோடுகள், முயற்சி எண்ணிக்கைகள் மற்றும் மீண்டும் முயற்சி அட்டவணைகள் முடியும் வரை சேமிக்கிறது. வகையான மெட்டாடேட்டா (Slack / Discord / Telegram / தனிப்பயன் பேலோட் டிரான்ஸ்பார்மர்கள்) `070_webhooks_kind_metadata.sql` ஆல் சேர்க்கப்பட்டது.

## REST API

அனைத்து இறுதிப்புள்ளிகளுக்கும் மேலாண்மை அங்கீகாரம் (`requireManagementAuth`) தேவை.

| இறுதிப்புள்ளி                   | முறை   | விளக்கம்                                              |
| ------------------------------- | ------ | ----------------------------------------------------- |
| `/api/webhooks`                 | GET    | வெப்ஹூக்குகளைப் பட்டியலிடு (மறைக்கப்பட்ட இரகசியங்கள்) |
| `/api/webhooks`                 | POST   | வெப்ஹூக்கை உருவாக்கவும்                               |
| `/api/webhooks/[id]`            | GET    | Webhook விவரம் (முழு ரகசியம்)                         |
| `/api/webhooks/[id]`            | PUT    | புலங்களைப் புதுப்பிக்கவும்                            |
| `/api/webhooks/[id]`            | DELETE | அகற்று                                                |
| `/api/webhooks/[id]/test`       | POST   | ஒரு `test.ping` சுடு (மீண்டும் முயற்சி இல்லை)         |
| `/api/webhooks/[id]/deliveries` | GET    | ஒரு webhook க்கான சமீபத்திய டெலிவரி முயற்சிகள்        |
| `/api/webhooks/validate-url`    | POST   | விமானத்திற்கு முந்தைய URL சரிபார்ப்பு (SSRF காவலர்)   |

பட்டியல் பக்கங்களில் கசிவதைத் தவிர்க்க `GET /api/webhooks` `<first 10 chars>...` இன் ரகசியத்தை மறைக்கிறது. உங்களுக்கு உண்மையில் ரகசியம் தேவைப்படும்போது `[id]` GET ஐப் பயன்படுத்தவும்.

### வெப்ஹூக்கை உருவாக்கவும்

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

`secret` தவிர்க்கப்பட்டால், சேவையகம் ஒரு `whsec_<hex>` ரகசியத்தை உருவாக்கி, அதை மறுமொழியாக வழங்கும்.

### சோதனை வெப்ஹூக்

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` திரும்பும். ரிசீவர் பேலோட் மற்றும் கையொப்பத்தை ஏற்றுக்கொள்கிறார் என்பதை விரைவாக சரிபார்ப்பதற்கு — எந்த மறு முயற்சிகளும் பயன்படுத்தப்படவில்லை.

## டாஷ்போர்டு

`/dashboard/webhooks` இல் உள்ள டாஷ்போர்டு பக்கம் (`src/app/(dashboard)/dashboard/webhooks/page.tsx` ஐப் பார்க்கவும்) பின்வருவனவற்றை வழங்குகிறது:

- நிகழ்வுத் தேர்வியுடன் webhooks-ஐ உருவாக்குதல்/திருத்துதல்
- `enabled`, `failure_count` மற்றும் `last_status` ஆகியவற்றின் அடிப்படையில் நிலைக் காட்டி (செயலில் / செயலற்றது / பிழை ஏற்பட்டது)
- ஒரே கிளிக்கில் சோதனை அனுப்புகை
- கைமுறையாகச் செயல்படுத்தும்/முடக்கும் நிலைமாற்றி

## Payload எடுத்துக்காட்டுகள்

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
    "message": "OmniRoute இலிருந்து சோதனை webhook அனுப்புகை",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` அல்லாத நிகழ்வுகளுக்கான புலங்களின் வடிவங்கள், அவற்றை வெளியிடும் அழைப்பிடங்களால் வரையறுக்கப்படுகின்றன; `data` பொருளை எதிர்கால இணக்கத்தன்மை கொண்டதாகக் கருதவும் (புலங்களைச் சேர்க்கலாம், அவை இல்லாதிருப்பதைச் சார்ந்திருக்க வேண்டாம்).

## சிறந்த நடைமுறைகள்

- **ஒவ்வொரு அனுப்புகையிலும் raw body-க்கு எதிராகக் கையொப்பத்தைச் சரிபார்க்கவும்** — உங்கள் webhook URL-ஐ ஊகிக்கும் எவரிடமிருந்தும் வரும் போலியான POST கோரிக்கைகளை இது தடுக்கிறது.
- **~5 வினாடிகளுக்குள் 2xx பதிலளிக்கவும்** — dispatcher 10 s-இல் காலாவதியாகும். மெதுவான பெறுநர்கள் மறுமுயற்சிகளைப் பயன்படுத்தி `failure_count`-ஐ அதிகரிப்பார்கள்.
- **Handlers-ஐ idempotent ஆக உருவாக்கவும்** — மறுமுயற்சிகளும் குறைந்தது ஒருமுறையாவது அனுப்பப்படும் நடைமுறையும் நகல்கள் ஏற்படக்கூடும் என்பதைக் குறிக்கின்றன.
- **தேவையானவற்றுக்கு மட்டும் subscribe செய்யவும்** — நீங்கள் உண்மையில் பயன்படுத்தும் நிகழ்வுகளை மட்டும் பட்டியலிடவும்; `"*"` நீங்கள் கட்டுப்படுத்தாத பெறுநர்களுக்கான செலவை அதிகரிக்கும்.
- **`failure_count`-ஐக் கண்காணிக்கவும்** — தொடர்ச்சியாக 10 தோல்விகள் ஏற்பட்டால் endpoints தானாக முடக்கப்படும்; பெறுநரைச் சரிசெய்த பிறகு `enabled: true` உடன் `PUT /api/webhooks/[id]`-ஐ அழைப்பதன் மூலம் மீட்டமைக்கவும்.
- **Secrets-ஐ அவ்வப்போது மாற்றவும்** — புதிய `secret`-ஐ `PUT` செய்து, புதிய மதிப்பைப் பெறுநருக்குப் deploy செய்து, சோதனை endpoint வழியாக உறுதிப்படுத்தவும்.

## மேலும் காண்க

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — முழுமையான மேலாண்மை API பரப்பு
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` வழியாக வெளிப்படுத்தப்படும் provider தோல்விகளுக்குப் பின்னுள்ள circuit breaker / cooldown நடைமுறைகள்
- மூலம்: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
