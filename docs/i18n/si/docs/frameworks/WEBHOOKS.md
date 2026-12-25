# Webhooks (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **සත්‍ය මූලාශ්‍රය:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute වේදිකා සිදුවීම් මත HTTP webhooks වෙඩි තැබිය හැක. Slack, PagerDuty, Datadog, අභ්‍යන්තර අනතුරු ඇඟවීමේ සේවා, හෝ ඕනෑම HTTP ග්‍රාහකයක් සමඟ ඒකාබද්ධ වීමට ඒවා භාවිතා කරන්න.

පිටත් කරන්නා සෑම බෙදාහැරීමක්ම HMAC-SHA256 සමඟ අත්සන් කරයි, තාවකාලික අසාර්ථකවීම් නැවත උත්සාහ කරයි, webhook එකකට බෙදා හැරීමේ සෞඛ්‍යය නිරීක්ෂණය කරයි, සහ අසාර්ථක වන අන්ත ලක්ෂ්‍ය ස්වයංක්‍රීයව අක්‍රීය කරයි.

## සහාය දක්වන සිදුවීම්

`WebhookEvent` වර්ගය (`src/lib/webhooks/eventDescriptions.ts`) සහාය දක්වන සිදුවීම් නිර්වචනය කරයි:

| සිදුවීම                   | විට ගිනි                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | ප්‍රොක්සි ඉල්ලීමක් සාර්ථකව සම්පූර්ණ වේ                                                                       |
| `request.failed`          | සියලුම retries/fallback වලින් පසුව ප්‍රොක්සි ඉල්ලීමක් අසාර්ථක වේ                                             |
| `quota.exceeded`          | API යතුරක් budget/quota සීමාවක් තරණය කරයි                                                                    |
| `proxy.set_aside`         | ප්‍රොක්සි සංචිත සාමාජිකයෙකු නැවත නැවත ප්‍රතික්ෂේප කිරීමෙන් පසු වෙන් කරනු ලැබේ (සංක්‍රමණය පමණි)               |
| `proxy.pool.exhausted`    | ප්‍රොක්සි සංචිත විෂය පථයක සෑම සාමාජිකයෙකුම වෙන් කර ඇත                                                        |
| `provider.reset_redeemed` | ස්වයංක්‍රීයව යොදන බැංකු යළි පිහිටුවීම් යළි පිහිටුවීමේ ණයක් හෝ Claude සතිපතා සැසි යළි පිහිටුවීම මුදා හරින ලදී |
| `provider.exhausted`      | සපයන්නෙකුගේ සෑම ගිණුමක්ම සිසිලනය වෙමින් පවතී (උපරිම වශයෙන් සෑම විනාඩි 10 කට වරක් සපයන්නාට වරක්)              |
| `connection.auth_failed`  | එක් ගිණුමක් අසාර්ථක වූ සත්‍යාපනය හෝ නැවත සත්‍යාපනය අවශ්‍යයි (පැහැදිලි දායකත්වයක් අවශ්‍යයි)                   |
| `token.refresh_failed`    | සපයන්නාගේ සම්බන්ධතාවයක් සඳහා OAuth ටෝකන් නැවුම් කිරීමක් අසාර්ථක වේ (පැහැදිලි දායකත්වයක් අවශ්‍ය වේ)           |
| `test.ping`               | පරීක්ෂණ අන්ත ලක්ෂ්‍යයෙන් භාවිතා කරන කෘතිම සිදුවීම                                                            |

දායකත්වයන් සම්මත සිදුවීම් සඳහා `"*"` පිළිගනී. `"*"` සමඟ දායක වන විට ඇතුළුව, OAuth නැවුම් කිරීමේ ඇඟවීම් ලබා ගැනීමට පැහැදිලිවම `"token.refresh_failed"` එක් කරන්න. නැවුම් ඇඟවීම් සපයන්නා, සම්බන්ධතා ID සහ ස්ථාවර `refresh_failed` වර්ගීකරණය දරයි. අක්තපත්‍ර සහ ඉහළ ප්‍රවාහ දෝෂ විස්තර බැහැර කර ඇත.

> සටහන: ඩිස්පචර් API රැහැන්ගත කර ඇත, නමුත් සමහර `test.ping` නොවන සිදුවීම් සඳහා නිෂ්පාදන ඇමතුම් අඩවි තවමත් ගොඩබසිමින් පවතී. ඔබගේ නිකුතුවේ දැනට ඩිස්පෑචර් ඉල්ලා සිටින්නේ කුමන මාර්ගදැයි බැලීමට `grep dispatchEvent` පරීක්ෂා කරන්න.

### `connection.auth_failed`

සත්‍යාපනය අසාර්ථක වූ සැපයුම්කරුවන්ගේ සංචිතයක එක් ගිණුමක් (සම්බන්ධතාවයක්) නම් කරයි, එබැවින් රවුටරය අනෙක් ගිණුම් වලින් සේවාදායකයින්ට සේවය කරන අතරතුර ක්‍රියාකරු අවලංගු කළ පිවිසුමක් ගැන ඉගෙන ගනී. මූලාශ්‍ර දෙකක් එය යවයි:

- `stage: "request"`: සජීවී ඉල්ලීමකට මෙම ගිණුම සඳහා 401/403 auth තීන්දුවක් ලැබුණු අතර රවුටරය ඉදිරියට ගියේය. සෑම විනාඩි 10 කට වරක්ම ගිණුමකට එක් වරක්. නියමිත වේලාවට ටෝකනය නැවුම් වූ සහ නැවත උත්සාහ කිරීම සාර්ථක වූ ඉල්ලීමක් කිසිවක් නොයවයි.
- `needsReauth: true`: ගිණුමේ තත්ත්වය `expired` වෙත ගෙන යන ලදී (ප්‍රතික්ෂේප කරන ලද නැවුම් ටෝකනයක්, නැතිවූ නැවුම් ටෝකනයක්, අවලංගු කළ පිවිසුමක්). කථාංගයකට එක් වරක් යවන ලදී, කිසි විටෙක අඩු නොකළ; සජීවී ඉල්ලීමක් ගිණුම නවතා ඇති විට `stage` යනු `"request"` වන අතර පසුබිම් නැවුම් කිරීම් සහ සෞඛ්‍ය පරීක්ෂණ සඳහා `"refresh"`. විශ්‍රාමික සැපයුම්කරුවෙකු වාර්තා නොවේ.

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

`account` යනු සම්බන්ධතාවයේ සංදර්ශක නාමය හෝ එහි වෙස් මුහුණු සහිත විද්‍යුත් තැපෑල වේ. `code` යනු කෙටි යන්ත්‍ර කේතයකි (උසස් ප්‍රවාහ දෝෂ කේතයක් හෝ OmniRoute හි දෝෂ පන්තිය); නිදහස් පෙළ අත්හරිනු ලැබේ. ගෙවීමේ බර කිසි විටෙක ටෝකන, නැවුම් ටෝකන හෝ උඩුගං ප්‍රතිචාර ආයතන රැගෙන නොයයි.

`token.refresh_failed` මෙන්, මෙම සිදුවීම `*` දායකත්වයකින් ආවරණය නොවේ: webhook එය ලබා ගන්නේ එහි සිදුවීම් ලැයිස්තුව `connection.auth_failed` නම් කළ විට පමණි.

## ගෘහ නිර්මාණ ශිල්පය

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

සේවකයා Node.js සේවාදායකයෙන් ආරම්භ වන අතර නැවත ආරම්භ කිරීමෙන් පසු අපේක්ෂිත බෙදාහැරීම් නැවත ආරම්භ කරයි. සෑම පෝලිම්ගත බෙදාහැරීමක්ම සියලු උත්සාහයන්හිදී එකම `X-Webhook-Id` රැගෙන යයි. ග්‍රාහකයා ඉල්ලීම පිළිගත් පසු නැවත ආරම්භ කිරීම සහ SQLite වාර්තා කිරීමට පෙර ප්‍රතිඵලය අනුපිටපතක් ඇති කළ හැක. අනුපිටපත් කිරීමට ග්‍රාහකයින්ට ID භාවිතා කළ හැක.

## HMAC අත්සන් කිරීම

webhook එකකට `secret` එකක් ඇති විට, OmniRoute විසින් JSON body එක අත්සන් කර පහත දෑ යවයි:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Header නම් `X-OmniRoute-*` වෙනුවට `X-Webhook-*` උපසර්ගය භාවිත කරයි. signature
> අගය `sha256=<hex>` වේ — සම්පූර්ණ උපසර්ගය සත්යාපනය කරන්න.

secret එකක් නොමැතිව `createWebhook` කැඳවනු ලැබුවහොත්, සියලු webhooks පෙරනිමියෙන් අත්සන් වන පරිදි DB module එක විසින් එකක් (`whsec_<48 hex>`) ජනනය කරයි.

### ප්රතිග්රාහකයේදී සත්යාපනය කිරීම

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

කිසියම් JSON parsing කිරීමකට පෙර, සෑම විටම **අමු** request body එකට එරෙහිව සත්යාපනය කරන්න.

## නැවත උත්සාහ කිරීම සහ අසාර්ථක වීමේ ප්‍රතිපත්තිය

පෝලිම්ගත බෙදාහැරීම් පහත ප්‍රතිපත්තිය භාවිතා කරයි:

- උත්සාහයකට තත්පර 10ක් කල් ඉකුත්වීම (`AbortController`).
- HTTP 2xx සාර්ථකත්වය ලෙස ගණන් ගනී.
- HTTP 4xx සහ අවහිර කළ ගමනාන්ත නැවත උත්සාහයකින් තොරව අසාර්ථක වේ. එක් එක් හොප් එකකදී පිටතට යන URL ආරක්ෂකයා විසින් යළි-යොමුවීම් පරීක්ෂා කරනු ලැබේ.
- HTTP 5xx සහ ජාල දෝෂ ඝාතීය පසුබෑම සමඟ නැවත උත්සාහ කරනු ලැබේ: `2^attempt * 1000 ms` (1s, 2s, 4s).
- උත්සාහයන් හතරකට පසු, භාරදීම අසාර්ථක වූ බව සටහන් වේ.
- සෑම බෙදාහැරීමක්ම `last_triggered_at`, `last_status` යාවත්කාලීන කරයි, සහ `failure_count` යළි පිහිටුවීම හෝ වැඩි කිරීම.
- `failure_count >= 10` සහිත webhook ස්වයංක්‍රීයව අක්‍රිය වේ.

## දත්ත සමුදාය

වගුව `webhooks` (සංක්‍රමණ `011_webhooks.sql`):

| තීරුව               | ටයිප් කරන්න | සටහන්                                               |
| ------------------- | ----------- | --------------------------------------------------- |
| `id`                | TEXT PK     | UUID                                                |
| `url`               | TEXT        | ගමනාන්තය URL                                        |
| `events`            | TEXT        | JSON අරාව; පෙරනිමි `["*"]`                          |
| `secret`            | TEXT        | HMAC රහස (නොදුන්නේ නම් ස්වයංක්‍රීයව ජනනය වේ)        |
| `enabled`           | INT         | 0/1; පෙරනිමි 1 වෙත                                  |
| `description`       | TEXT        | විකල්ප මානව ලේබලය                                   |
| `created_at`        | TEXT        | `datetime('now')`                                   |
| `last_triggered_at` | TEXT        | සෑම බෙදා හැරීමේ උත්සාහයකම යාවත්කාලීන වේ             |
| `last_status`       | INT         | අවසාන උත්සාහයේHTTP තත්ත්වය (0 = ජාලය)               |
| `failure_count`     | INT         | සාර්ථක වූ විට 0 ට, අසාර්ථක වූ විට + 1 වෙත යළි සකසයි |

`webhooks` පේළියේ ඇති සමස්ථ කවුන්ටරවලට අමතරව, බෙදාහැරීමක් අවසාන ප්‍රතිඵලයකට ළඟා වූ විට, බෙදාහැරීමේ ඉතිහාසය කැප වූ `webhook_deliveries` වගුවේ (සංක්‍රමණය `069_webhook_deliveries.sql`) පවතී. `webhook_delivery_queue` වගුව අවසන් වන තෙක් අපේක්ෂිත ගෙවීම්, උත්සාහ ගණන් සහ නැවත උත්සාහ කාලසටහන් ගබඩා කරයි. කාරුණික පාරදත්ත (Slack / Discord / Telegram / අභිරුචි ගෙවීමේ ට්‍රාන්ස්ෆෝමර්) `070_webhooks_kind_metadata.sql` විසින් එකතු කරන ලදී.

## REST API

සියලු endpoint සඳහා කළමනාකරණ සත්යාපනය (`requireManagementAuth`) අවශ්ය වේ.

| Endpoint                        | ක්රමය  | විස්තරය                                     |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | webhook ලැයිස්තුගත කරන්න (රහස් ආවරණය කර ඇත) |
| `/api/webhooks`                 | POST   | webhook එකක් සාදන්න                         |
| `/api/webhooks/[id]`            | GET    | webhook විස්තර (සම්පූර්ණ රහස)               |
| `/api/webhooks/[id]`            | PUT    | ක්ෂේත්ර යාවත්කාලීන කරන්න                    |
| `/api/webhooks/[id]`            | DELETE | ඉවත් කරන්න                                  |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` එකක් යවන්න (නැවත උත්සාහ නොකරයි) |
| `/api/webhooks/[id]/deliveries` | GET    | එක් webhook එකක මෑත බෙදාහැරීමේ උත්සාහ       |
| `/api/webhooks/validate-url`    | POST   | පෙර-පරීක්ෂණ URL වලංගුකරණය (SSRF ආරක්ෂාව)    |

ලැයිස්තුගත කිරීමේ පිටු හරහා රහස හෙළිවීම වැළැක්වීමට `GET /api/webhooks` එය
`<first 10 chars>...` ලෙස ආවරණය කරයි. ඔබට සැබවින්ම රහස අවශ්ය වූ විට `[id]` GET භාවිත කරන්න.

### webhook එකක් සාදන්න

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

`secret` අත්හැර තිබේ නම්, සේවාදායකය `whsec_<hex>` රහසක් ජනනය කර එය ප්රතිචාරය තුළ ආපසු ලබා දෙයි.

### webhook එකක් පරීක්ෂා කරන්න

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ආපසු ලබා දෙයි. නැවත උත්සාහ නොකෙරේ — ග්රාහකයා payload එක සහ අත්සන පිළිගන්නේදැයි ඉක්මනින් තහවුරු කිරීමට මෙය ප්රයෝජනවත් වේ.

## උපකරණ පුවරුව

`/dashboard/webhooks` හි ඇති උපකරණ පුවරු පිටුව (`src/app/(dashboard)/dashboard/webhooks/page.tsx` බලන්න) පහත පහසුකම් සපයයි:

- සිදුවීම් තේරීම්කාරකයක් සමඟ webhooks සෑදීම/සංස්කරණය කිරීම
- `enabled`, `failure_count`, සහ `last_status` මත පදනම් වූ තත්ත්ව දර්ශකය (සක්රිය / අක්රිය / දෝෂ සහිත)
- එක් ක්ලික් කිරීමකින් පරීක්ෂණ බෙදාහැරීම
- අතින් සක්රිය/අක්රිය කිරීමේ ටොගලය

## Payload උදාහරණ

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
    "message": "OmniRoute වෙතින් පරීක්ෂණ webhook බෙදාහැරීම",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` නොවන සිදුවීම් සඳහා ක්ෂේත්රවල හැඩයන් ඒවා නිකුත් කරන ඇමතුම් ස්ථාන මඟින් නිර්වචනය වේ; `data` වස්තුව ඉදිරි අනුවාද සමඟ ගැළපෙන ලෙස සලකන්න (ක්ෂේත්ර එක් කරන්න, ඒවා නොමැති වීම මත රඳා නොපවතින්න).

## හොඳම භාවිතයන්

- **සෑම බෙදාහැරීමකදීම අත්සන සත්යාපනය කරන්න** — raw body එකට එරෙහිව සත්යාපනය කිරීම, ඔබේ webhook URL එක අනුමාන කරන ඕනෑම අයෙකුගෙන් ලැබෙන ව්යාජ POST ඉල්ලීම් වළක්වයි.
- **තත්පර ~5ක් ඇතුළත 2xx ප්රතිචාරයක් ලබා දෙන්න** — dispatcher එක තත්පර 10කදී කල් ඉකුත් වේ. මන්දගාමී receivers නැවත උත්සාහ වැය කර `failure_count` වැඩි කරයි.
- **Handlers idempotent ලෙස සකසන්න** — නැවත උත්සාහ කිරීම් සහ අවම වශයෙන් එක් වරක්වත් බෙදාහැරීමේ semantics නිසා අනුපිටපත් ඇති විය හැක.
- **අවම වශයෙන් දායක වන්න** — ඔබ සැබවින්ම භාවිත කරන සිදුවීම් පමණක් ලැයිස්තුගත කරන්න; `"*"` මඟින් ඔබ පාලනය නොකරන receivers මත පිරිවැය එක් වේ.
- **`failure_count` නිරීක්ෂණය කරන්න** — අඛණ්ඩ අසාර්ථකවීම් 10කදී endpoints ස්වයංක්රීයව අක්රිය කෙරේ; receiver එක නිවැරදි කිරීමෙන් පසු `enabled: true` සමඟ `PUT /api/webhooks/[id]` ඇමතීමෙන් යළි සකසන්න.
- **Secrets වරින් වර මාරු කරන්න** — නව `secret` එකක් `PUT` කරන්න, නව අගය receiver වෙත deploy කරන්න, සහ test endpoint එක හරහා තහවුරු කරන්න.

## මෙයද බලන්න

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — සම්පූර්ණ කළමනාකරණ API පරාසය
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` හරහා නිරාවරණය වන provider අසාර්ථකවීම් පිටුපස ඇති circuit breaker / cooldown semantics
- මූලාශ්රය: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
