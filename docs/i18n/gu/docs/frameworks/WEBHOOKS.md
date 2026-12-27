# Webhooks (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **સત્યનો સ્ત્રોત:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute પ્લેટફોર્મ ઇવેન્ટ્સ પર HTTP વેબહુક્સને ફાયર કરી શકે છે. Slack, PagerDuty, Datadog, આંતરિક ચેતવણી સેવાઓ અથવા કોઈપણ HTTP રીસીવર સાથે સંકલિત કરવા માટે તેનો ઉપયોગ કરો.

ડિસ્પેચર દરેક ડિલિવરીને HMAC-SHA256 વડે સહી કરે છે, ક્ષણિક નિષ્ફળતાઓ પર ફરીથી પ્રયાસ કરે છે, વેબહૂક દીઠ ડિલિવરી આરોગ્યને ટ્રૅક કરે છે, અને નિષ્ફળ રહેતાં અંતિમ બિંદુઓને સ્વતઃ-અક્ષમ કરે છે.

## સપોર્ટેડ ઇવેન્ટ્સ

`WebhookEvent` પ્રકાર (`src/lib/webhooks/eventDescriptions.ts`) સમર્થિત ઘટનાઓને વ્યાખ્યાયિત કરે છે:

| ઘટના                      | જ્યારે આગ લાગે છે                                                                                  |
| ------------------------- | -------------------------------------------------------------------------------------------------- |
| `request.completed`       | પ્રોક્સી વિનંતી સફળતાપૂર્વક પૂર્ણ થાય છે                                                           |
| `request.failed`          | એક પ્રોક્સી વિનંતી બધા retries/fallback પછી નિષ્ફળ જાય છે                                          |
| `quota.exceeded`          | એક API કી budget/quota થ્રેશોલ્ડને પાર કરે છે                                                      |
| `proxy.set_aside`         | વારંવારના ઇનકાર પછી પ્રોક્સી પૂલ સભ્યને અલગ રાખવામાં આવે છે (ફક્ત સંક્રમણ)                         |
| `proxy.pool.exhausted`    | પ્રોક્સી પૂલ સ્કોપના દરેક સભ્યને અલગ રાખવામાં આવ્યા છે                                             |
| `provider.reset_redeemed` | રિસેટ ક્રેડિટ અથવા Claude સાપ્તાહિક સત્ર રીસેટ રિડીમ કરેલ બેંક્ડ રીસેટ્સ સ્વતઃ લાગુ કરો            |
| `provider.exhausted`      | પ્રદાતાનું દરેક એકાઉન્ટ ઠંડુ થઈ રહ્યું છે (દર 10 મિનિટે પ્રદાતા દીઠ વધુમાં વધુ એકવાર)              |
| `connection.auth_failed`  | એક એકાઉન્ટ પ્રમાણીકરણ નિષ્ફળ થયું અથવા ફરીથી પ્રમાણીકરણની જરૂર છે (સ્પષ્ટ સબ્સ્ક્રિપ્શન આવશ્યક છે) |
| `token.refresh_failed`    | પ્રદાતા કનેક્શન માટે OAuth ટોકન રિફ્રેશ નિષ્ફળ જાય છે (સ્પષ્ટ સબ્સ્ક્રિપ્શન આવશ્યક છે)             |
| `test.ping`               | ટેસ્ટ એન્ડપોઇન્ટ દ્વારા ઉપયોગમાં લેવાતી સિન્થેટિક ઇવેન્ટ                                           |

સબ્સ્ક્રિપ્શન્સ પ્રમાણભૂત ઇવેન્ટ્સ માટે `"*"` સ્વીકારે છે. `"*"` સાથે સબ્સ્ક્રાઇબ કરતી વખતે સહિત OAuth રિફ્રેશ ચેતવણીઓ મેળવવા માટે સ્પષ્ટપણે `"token.refresh_failed"` ઉમેરો. રિફ્રેશ ચેતવણીઓ પ્રદાતા, કનેક્શન ID અને નિશ્ચિત `refresh_failed` વર્ગીકરણ ધરાવે છે. ઓળખપત્ર અને અપસ્ટ્રીમ ભૂલ વિગતો બાકાત રાખવામાં આવી છે.

> નોંધ: ડિસ્પેચર API વાયર્ડ છે, પરંતુ કેટલીક બિન-`test.ping` ઇવેન્ટ્સ માટે પ્રોડક્શન કૉલ સાઇટ્સ હજુ પણ ઉતરી રહી છે. તમારા પ્રકાશનમાં હાલમાં કયા પાથ ડિસ્પેચરને બોલાવે છે તે જોવા માટે `grep dispatchEvent` તપાસો.

### `connection.auth_failed`

પ્રદાતા પૂલના એક એકાઉન્ટ (કનેક્શન) ને નામ આપે છે જે પ્રમાણીકરણમાં નિષ્ફળ જાય છે, તેથી ઓપરેટર રદ કરાયેલ લોગિન વિશે શીખે છે જ્યારે રાઉટર અન્ય એકાઉન્ટ્સમાંથી ક્લાયંટને સેવા આપવાનું ચાલુ રાખે છે. બે સ્ત્રોતો તેને મોકલે છે:

- `stage: "request"`: એક લાઇવ વિનંતીને આ એકાઉન્ટ માટે 401/403 પ્રમાણીકરણનો ચુકાદો મળ્યો અને રાઉટર આગળ વધ્યું. દર 10 મિનિટમાં એકાઉન્ટ દીઠ વધુમાં વધુ એકવાર. એક વિનંતી કે જેનું ટોકન સમયસર તાજું કરવામાં આવ્યું હતું અને જેનો ફરીથી પ્રયાસ સફળ થયો તે કંઈ મોકલતું નથી.
- `needsReauth: true`: એકાઉન્ટની સ્થિતિ `expired` પર ખસેડવામાં આવી છે (નકારવામાં આવેલ રીફ્રેશ ટોકન, ગુમ થયેલ રીફ્રેશ ટોકન, રદ કરાયેલ લોગિન). એપિસોડ દીઠ એકવાર મોકલવામાં આવે છે, ક્યારેય કમાણી કરવામાં આવી નથી; `stage` એ `"request"` છે જ્યારે લાઇવ વિનંતી એકાઉન્ટને પાર્ક કરે છે અને પૃષ્ઠભૂમિ રિફ્રેશ અને આરોગ્ય તપાસ માટે `"refresh"`. નિવૃત્ત પ્રદાતાની જાણ કરવામાં આવતી નથી.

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

`account` એ કનેક્શનનું ડિસ્પ્લે નામ છે, અથવા તેનો માસ્ક કરેલ ઈમેલ છે. `code` એ ટૂંકા મશીન કોડ છે (એક અપસ્ટ્રીમ એરર કોડ અથવા OmniRoute નો એરર ક્લાસ); મફત ટેક્સ્ટ છોડવામાં આવે છે. પેલોડ ક્યારેય ટોકન્સ, રિફ્રેશ ટોકન્સ અથવા અપસ્ટ્રીમ રિસ્પોન્સ બોડી ધરાવતું નથી.

`token.refresh_failed` ની જેમ, આ ઇવેન્ટ `*` સબ્સ્ક્રિપ્શન દ્વારા આવરી લેવામાં આવતી નથી: વેબહૂક તેને ત્યારે જ પ્રાપ્ત કરે છે જ્યારે તેની ઇવેન્ટ સૂચિનું નામ `connection.auth_failed` હોય.

## આર્કિટેક્ચર

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

કાર્યકર Node.js સર્વરથી શરૂ કરે છે અને પુનઃપ્રારંભ કર્યા પછી બાકી ડિલિવરી ફરી શરૂ કરે છે. દરેક કતારબદ્ધ ડિલિવરી તમામ પ્રયાસો પર સમાન `X-Webhook-Id` ધરાવે છે. રીસીવર વિનંતી સ્વીકારે પછી પુનઃપ્રારંભ કરો અને SQLite રેકોર્ડ કરે તે પહેલાં પરિણામ ડુપ્લિકેટનું કારણ બની શકે છે. રીસીવર્સ ID નો ઉપયોગ ડિડુપ્લિકેટ કરવા માટે કરી શકે છે.

## HMAC સાઇનિંગ

જ્યારે વેબહૂક પાસે `secret` હોય, ત્યારે OmniRoute JSON બૉડીને સાઇન કરે છે અને નીચેનું મોકલે છે:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> હેડર નામો `X-Webhook-*` પ્રીફિક્સનો ઉપયોગ કરે છે (`X-OmniRoute-*`નો નહીં). સિગ્નેચર
> મૂલ્ય `sha256=<hex>` છે — સંપૂર્ણ પ્રીફિક્સની ચકાસણી કરો.

જો `createWebhook`ને secret વિના કૉલ કરવામાં આવે, તો DB મોડ્યુલ એક secret જનરેટ કરે છે
(`whsec_<48 hex>`), જેથી ડિફૉલ્ટ રૂપે બધા વેબહૂક્સ સાઇન થયેલા હોય છે.

### રિસીવર પર ચકાસણી કરવી

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

કોઈપણ JSON પાર્સિંગ પહેલાં હંમેશાં **કાચી** રિક્વેસ્ટ બૉડી સામે ચકાસણી કરો.

## ફરીથી પ્રયાસ કરો અને નિષ્ફળતા નીતિ

કતારબદ્ધ ડિલિવરી નીચેની નીતિનો ઉપયોગ કરે છે:

- પ્રયાસ દીઠ 10 સેકન્ડ સમયસમાપ્તિ (`AbortController`).
- HTTP 2xx સફળતા તરીકે ગણાય છે.
- HTTP 4xx અને અવરોધિત સ્થળો ફરી પ્રયાસ કર્યા વિના નિષ્ફળ જાય છે. રીડાયરેક્ટ દરેક હોપ પર આઉટબાઉન્ડ URL ગાર્ડ દ્વારા તપાસવામાં આવે છે.
- HTTP 5xx અને નેટવર્ક ભૂલો ઘાતાંકીય બેકઓફ સાથે ફરીથી પ્રયાસ કરવામાં આવે છે: `2^attempt * 1000 ms` (1s, 2s, 4s).
- ચાર પ્રયાસો પછી, ડિલિવરી નિષ્ફળ તરીકે રેકોર્ડ કરવામાં આવે છે.
- દરેક ડિલિવરી `last_triggered_at`, `last_status` અપડેટ કરે છે અને કાં તો `failure_count` ફરીથી સેટ કરે છે અથવા વધારો કરે છે.
- `failure_count >= 10` સાથેનો વેબહૂક આપમેળે અક્ષમ થઈ જાય છે.

## ડેટાબેઝ

કોષ્ટક `webhooks` (માઇગ્રેશન `011_webhooks.sql`):

| કૉલમ                | પ્રકાર  | નોંધો                                           |
| ------------------- | ------- | ----------------------------------------------- |
| `id`                | TEXT PK | UUID                                            |
| `url`               | TEXT    | ગંતવ્ય URL                                      |
| `events`            | TEXT    | JSON એરે; મૂળભૂત `["*"]`                        |
| `secret`            | TEXT    | HMAC સિક્રેટ (જો આપવામાં ન આવે તો ઓટો-જનરેટ)    |
| `enabled`           | INT     | 0/1; 1 માટે ડિફોલ્ટ                             |
| `description`       | TEXT    | વૈકલ્પિક માનવ લેબલ                              |
| `created_at`        | TEXT    | `datetime('now')`                               |
| `last_triggered_at` | TEXT    | દરેક ડિલિવરી પ્રયાસ પર અપડેટ                    |
| `last_status`       | INT     | છેલ્લા પ્રયાસનીHTTP સ્થિતિ (0 = નેટવર્ક)        |
| `failure_count`     | INT     | સફળતા પર 0 પર ફરીથી સેટ થાય છે, નિષ્ફળતા પર + 1 |

ડિલિવરી ઇતિહાસ સમર્પિત `webhook_deliveries` ટેબલ (માઇગ્રેશન `069_webhook_deliveries.sql`) માં ચાલુ રહે છે જ્યારે ડિલિવરી અંતિમ પરિણામ પર પહોંચે છે, `webhooks` પંક્તિ પરના કુલ કાઉન્ટર્સ ઉપરાંત. `webhook_delivery_queue` ટેબલ બાકી પેલોડ્સ, પ્રયાસોની ગણતરી અને પૂર્ણ થાય ત્યાં સુધી ફરીથી પ્રયાસ શેડ્યૂલ સ્ટોર કરે છે. પ્રકારનો મેટાડેટા (Slack / Discord / Telegram / કસ્ટમ પેલોડ ટ્રાન્સફોર્મર્સ) `070_webhooks_kind_metadata.sql` દ્વારા ઉમેરવામાં આવ્યો હતો.

## REST API

બધા એન્ડપોઇન્ટ્સ માટે મેનેજમેન્ટ પ્રમાણીકરણ (`requireManagementAuth`) જરૂરી છે.

| એન્ડપોઇન્ટ                      | પદ્ધતિ | વર્ણન                                     |
| ------------------------------- | ------ | ----------------------------------------- |
| `/api/webhooks`                 | GET    | વેબહૂક્સની યાદી (સિક્રેટ્સ માસ્ક કરેલા)   |
| `/api/webhooks`                 | POST   | વેબહૂક બનાવો                              |
| `/api/webhooks/[id]`            | GET    | વેબહૂકની વિગતો (સંપૂર્ણ સિક્રેટ)          |
| `/api/webhooks/[id]`            | PUT    | ફીલ્ડ્સ અપડેટ કરો                         |
| `/api/webhooks/[id]`            | DELETE | દૂર કરો                                   |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` ટ્રિગર કરો (પુનઃપ્રયાસ વિના)  |
| `/api/webhooks/[id]/deliveries` | GET    | એક વેબહૂક માટેના તાજેતરના ડિલિવરી પ્રયાસો |
| `/api/webhooks/validate-url`    | POST   | પૂર્વ-પ્રયાસ URL માન્યતા (SSRF સુરક્ષા)   |

`GET /api/webhooks` યાદી પૃષ્ઠો પર સિક્રેટ લીક થતું ટાળવા માટે તેને
`<first 10 chars>...` સ્વરૂપે માસ્ક કરે છે. જ્યારે તમને ખરેખર સિક્રેટની જરૂર હોય ત્યારે
`[id]` GET નો ઉપયોગ કરો.

### વેબહૂક બનાવો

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

જો `secret` છોડવામાં આવે, તો સર્વર `whsec_<hex>` સિક્રેટ જનરેટ કરે છે અને તેને
પ્રતિસાદમાં પરત કરે છે.

### વેબહૂકનું પરીક્ષણ કરો

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` પરત કરે છે. કોઈ પુનઃપ્રયાસ કરવામાં આવતો નથી — રિસીવર
પેલોડ અને હસ્તાક્ષર સ્વીકારે છે કે નહીં તે ઝડપથી ચકાસવા માટે આ ઉપયોગી છે.

## ડેશબોર્ડ

`/dashboard/webhooks` પરનું ડેશબોર્ડ પૃષ્ઠ (જુઓ
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) નીચેની સુવિધાઓ પ્રદાન કરે છે:

- ઇવેન્ટ પિકર સાથે વેબહૂક્સ બનાવો/સંપાદિત કરો
- `enabled`, `failure_count` અને `last_status` પર આધારિત સ્થિતિ સૂચક (સક્રિય / નિષ્ક્રિય / ભૂલગ્રસ્ત)
- એક ક્લિકમાં પરીક્ષણ ડિલિવરી
- મેન્યુઅલ સક્ષમ/અક્ષમ ટૉગલ

## પેલોડ ઉદાહરણો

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

### ટેસ્ટ.પિંગ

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

બિન-`test.ping` ઇવેન્ટ્સ માટે ફીલ્ડ આકારો કૉલ સાઇટ્સ દ્વારા વ્યાખ્યાયિત કરવામાં આવે છે જે તેમને બહાર કાઢે છે; `data` ઑબ્જેક્ટને ફોરવર્ડ-સુસંગત તરીકે ગણો (ક્ષેત્રો ઉમેરો, ગેરહાજરી પર આધાર રાખશો નહીં).

## શ્રેષ્ઠ પ્રથાઓ

- **દરેક ડિલિવરી પર રૉ બૉડી સામે સહી ચકાસો** — આ તમારા વેબહૂક URL નો અંદાજ લગાવનાર કોઈપણ વ્યક્તિ તરફથી આવતા નકલી POST ને અટકાવે છે.
- **લગભગ 5 સેકન્ડમાં 2xx પ્રતિસાદ આપો** — ડિસ્પેચર 10 s પછી ટાઇમ આઉટ થાય છે. ધીમા રિસીવર્સ પુનઃપ્રયાસો વાપરી નાખશે અને `failure_count` વધારશે.
- **હેન્ડલર્સને આઇડેમ્પોટન્ટ બનાવો** — પુનઃપ્રયાસો અને ઓછામાં ઓછું એક વખત ડિલિવરીના સિમેન્ટિક્સનો અર્થ એ છે કે ડુપ્લિકેટ્સ શક્ય છે.
- **ન્યૂનતમ સબ્સ્ક્રાઇબ કરો** — ફક્ત તમે ખરેખર વાપરો છો તેવી ઇવેન્ટ્સની જ યાદી બનાવો; `"*"` તમારા નિયંત્રણ હેઠળ ન હોય તેવા રિસીવર્સ પર ખર્ચ વધારશે.
- **`failure_count` પર નજર રાખો** — સતત 10 નિષ્ફળતાઓ પછી એન્ડપોઇન્ટ્સ આપમેળે અક્ષમ થાય છે; રિસીવરને ઠીક કર્યા પછી `enabled: true` સાથે `PUT /api/webhooks/[id]` કૉલ કરીને તેને રીસેટ કરો.
- **સમયાંતરે સિક્રેટ્સ રોટેટ કરો** — નવું `secret` `PUT` કરો, નવું મૂલ્ય રિસીવર પર ડિપ્લોય કરો અને ટેસ્ટ એન્ડપોઇન્ટ દ્વારા પુષ્ટિ કરો.

## આ પણ જુઓ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — સંપૂર્ણ મેનેજમેન્ટ API સરફેસ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` દ્વારા દર્શાવાતી પ્રોવાઇડર નિષ્ફળતાઓ પાછળના સર્કિટ બ્રેકર / કૂલડાઉન સિમેન્ટિક્સ
- સ્રોત: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
