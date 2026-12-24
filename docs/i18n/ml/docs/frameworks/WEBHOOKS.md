# Webhooks (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **സത്യത്തിൻ്റെ ഉറവിടം:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

പ്ലാറ്റ്ഫോം ഇവൻ്റുകളിൽ OmniRoute HTTP വെബ്ഹുക്കുകൾ വെടിവയ്ക്കാൻ കഴിയും. Slack, PagerDuty, Datadog, ആന്തരിക അലേർട്ടിംഗ് സേവനങ്ങൾ അല്ലെങ്കിൽ ഏതെങ്കിലും HTTP റിസീവർ എന്നിവയുമായി സംയോജിപ്പിക്കാൻ അവ ഉപയോഗിക്കുക.

ഡിസ്പാച്ചർ ഓരോ ഡെലിവറിയിലും HMAC-SHA256 ഒപ്പിടുന്നു, താൽക്കാലിക പരാജയങ്ങളിൽ വീണ്ടും ശ്രമിക്കുന്നു, ഓരോ വെബ്ഹുക്കിലും ഡെലിവറി ആരോഗ്യം ട്രാക്ക് ചെയ്യുന്നു, പരാജയപ്പെടുന്ന എൻഡ് പോയിൻ്റുകൾ സ്വയമേവ പ്രവർത്തനരഹിതമാക്കുന്നു.

## പിന്തുണയ്ക്കുന്ന ഇവൻ്റുകൾ

`WebhookEvent` തരം (`src/lib/webhooks/eventDescriptions.ts`) പിന്തുണയ്ക്കുന്ന ഇവൻ്റുകൾ നിർവചിക്കുന്നു:

| സംഭവം                     | എപ്പോൾ തീപിടിക്കുന്നു                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | ഒരു പ്രോക്സിഡ് അഭ്യർത്ഥന വിജയകരമായി പൂർത്തിയായി                                                                        |
| `request.failed`          | എല്ലാ retries/fallback കഴിഞ്ഞും ഒരു പ്രോക്സിഡ് അഭ്യർത്ഥന പരാജയപ്പെടുന്നു                                               |
| `quota.exceeded`          | ഒരു API കീ ഒരു budget/quota പരിധി കടക്കുന്നു                                                                           |
| `proxy.set_aside`         | ആവർത്തിച്ചുള്ള നിരസിച്ചതിന് ശേഷം ഒരു പ്രോക്സി പൂൾ അംഗം മാറ്റിവെക്കുന്നു (പരിവർത്തനം മാത്രം)                            |
| `proxy.pool.exhausted`    | ഒരു പ്രോക്സി പൂൾ സ്കോപ്പിലെ എല്ലാ അംഗങ്ങളെയും മാറ്റി വെച്ചിരിക്കുന്നു                                                  |
| `provider.reset_redeemed` | സ്വയമേവ പ്രയോഗിക്കുന്ന ബാങ്ക് റീസെറ്റുകൾ ഒരു റീസെറ്റ് ക്രെഡിറ്റ് അല്ലെങ്കിൽ Claude പ്രതിവാര സെഷൻ റീസെറ്റ് റിഡീം ചെയ്തു |
| `provider.exhausted`      | ഒരു ദാതാവിൻ്റെ എല്ലാ അക്കൗണ്ടുകളും തണുക്കുന്നു (ഓരോ 10 മിനിറ്റിലും ഒരു ദാതാവിന് ഒരു തവണയെങ്കിലും)                      |
| `connection.auth_failed`  | ഒരു അക്കൗണ്ട് പ്രാമാണീകരണം പരാജയപ്പെട്ടു അല്ലെങ്കിൽ വീണ്ടും പ്രാമാണീകരണം ആവശ്യമാണ് (വ്യക്തമായ സബ്സ്ക്രിപ്ഷൻ ആവശ്യമാണ്) |
| `token.refresh_failed`    | ഒരു ദാതാവിൻ്റെ കണക്ഷനായി ഒരു OAuth ടോക്കൺ പുതുക്കൽ പരാജയപ്പെടുന്നു (വ്യക്തമായ സബ്സ്ക്രിപ്ഷൻ ആവശ്യമാണ്)                 |
| `test.ping`               | ടെസ്റ്റ് എൻഡ് പോയിൻ്റ് ഉപയോഗിക്കുന്ന സിന്തറ്റിക് ഇവൻ്റ്                                                                |

സാധാരണ ഇവൻ്റുകൾക്കായി സബ്സ്ക്രിപ്ഷനുകൾ `"*"` സ്വീകരിക്കുന്നു. `"*"` ഉപയോഗിച്ച് സബ്സ്ക്രൈബുചെയ്യുമ്പോൾ ഉൾപ്പെടെ, OAuth പുതുക്കൽ അലേർട്ടുകൾ ലഭിക്കുന്നതിന് `"token.refresh_failed"` വ്യക്തമായി ചേർക്കുക. റിഫ്രഷ് അലേർട്ടുകൾ പ്രൊവൈഡർ, കണക്ഷൻ ID, ഫിക്സഡ് `refresh_failed` വർഗ്ഗീകരണം എന്നിവ വഹിക്കുന്നു. ക്രെഡൻഷ്യലുകളും അപ്സ്ട്രീം പിശക് വിശദാംശങ്ങളും ഒഴിവാക്കിയിരിക്കുന്നു.

> ശ്രദ്ധിക്കുക: ഡിസ്പാച്ചർ API വയർ ചെയ്തതാണ്, എന്നാൽ ചില `test.ping` ഇതര ഇവൻ്റുകളുടെ പ്രൊഡക്ഷൻ കോൾ സൈറ്റുകൾ ഇപ്പോഴും ലാൻഡിംഗ് തുടരുകയാണ്. നിങ്ങളുടെ റിലീസിൽ നിലവിൽ ഏതൊക്കെ പാതകളാണ് ഡിസ്പാച്ചറിനെ അഭ്യർത്ഥിക്കുന്നതെന്ന് കാണാൻ `grep dispatchEvent` പരിശോധിക്കുക.

### `connection.auth_failed`

പ്രാമാണീകരണം പരാജയപ്പെട്ട ഒരു പ്രൊവൈഡർ പൂളിൻ്റെ ഒരു അക്കൗണ്ടിന് (കണക്ഷൻ) പേരിടുന്നു, അതിനാൽ റൂട്ടർ മറ്റ് അക്കൗണ്ടുകളിൽ നിന്ന് ക്ലയൻ്റുകൾക്ക് സേവനം നൽകുമ്പോൾ ഒരു അസാധുവാക്കപ്പെട്ട ലോഗിൻ സംബന്ധിച്ച് ഒരു ഓപ്പറേറ്റർ മനസ്സിലാക്കുന്നു. രണ്ട് ഉറവിടങ്ങൾ ഇത് അയയ്ക്കുന്നു:

- `stage: "request"`: ഒരു തത്സമയ അഭ്യർത്ഥനയ്ക്ക് ഈ അക്കൗണ്ടിന് 401/403 auth വിധി ലഭിച്ചു, റൂട്ടർ നീങ്ങി. ഓരോ 10 മിനിറ്റിലും ഒരു അക്കൗണ്ടിൽ ഒരു തവണയെങ്കിലും. കൃത്യസമയത്ത് ടോക്കൺ പുതുക്കിയതും വീണ്ടും ശ്രമിച്ച് വിജയിച്ചതുമായ ഒരു അഭ്യർത്ഥന ഒന്നും അയയ്ക്കുന്നില്ല.
- `needsReauth: true`: അക്കൗണ്ടിൻ്റെ സ്റ്റാറ്റസ് `expired` ലേക്ക് മാറ്റി (നിരസിച്ച പുതുക്കൽ ടോക്കൺ, നഷ്ടപ്പെട്ട പുതുക്കിയ ടോക്കൺ, അസാധുവാക്കപ്പെട്ട ലോഗിൻ). ഓരോ എപ്പിസോഡിലും ഒരിക്കൽ അയച്ചു, ഒരിക്കലും ഒഴിവാക്കിയിട്ടില്ല; ഒരു തത്സമയ അഭ്യർത്ഥന അക്കൗണ്ട് പാർക്ക് ചെയ്യുമ്പോൾ `stage` എന്നത് `"request"` ആണ്, കൂടാതെ പശ്ചാത്തല പുതുക്കലിനും ആരോഗ്യ പരിശോധനകൾക്കുമായി `"refresh"`. വിരമിച്ച ദാതാവിനെ റിപ്പോർട്ട് ചെയ്തിട്ടില്ല.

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

`account` എന്നത് കണക്ഷൻ്റെ പ്രദർശന നാമം അല്ലെങ്കിൽ അതിൻ്റെ മാസ്ക് ചെയ്ത ഇമെയിൽ ആണ്. `code` എന്നത് ഒരു ചെറിയ മെഷീൻ കോഡാണ് (ഒരു അപ്സ്ട്രീം പിശക് കോഡ് അല്ലെങ്കിൽ OmniRoute യുടെ പിശക് ക്ലാസ്); സ്വതന്ത്ര വാചകം ഉപേക്ഷിച്ചു. പേലോഡ് ഒരിക്കലും ടോക്കണുകളോ പുതുക്കിയ ടോക്കണുകളോ അപ്സ്ട്രീം റെസ്പോൺസ് ബോഡികളോ വഹിക്കുന്നില്ല.

`token.refresh_failed` പോലെ, ഈ ഇവൻ്റ് ഒരു `*` സബ്സ്ക്രിപ്ഷൻ്റെ പരിധിയിൽ വരുന്നതല്ല: ഒരു വെബ്ഹുക്ക് അതിൻ്റെ ഇവൻ്റ് ലിസ്റ്റിൻ്റെ പേര് `connection.auth_failed` നൽകുമ്പോൾ മാത്രമേ അത് സ്വീകരിക്കുകയുള്ളൂ.

## വാസ്തുവിദ്യ

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

തൊഴിലാളി Node.js സെർവറിൽ ആരംഭിക്കുകയും പുനരാരംഭിച്ചതിന് ശേഷം തീർപ്പുകൽപ്പിക്കാത്ത ഡെലിവറികൾ പുനരാരംഭിക്കുകയും ചെയ്യുന്നു. ക്യൂവിലുള്ള ഓരോ ഡെലിവറിയും എല്ലാ ശ്രമങ്ങളിലും ഒരേ `X-Webhook-Id` വഹിക്കുന്നു. റിസീവർ അഭ്യർത്ഥന സ്വീകരിച്ചതിന് ശേഷവും SQLite റെക്കോർഡ് ചെയ്യുന്നതിനുമുമ്പ് ഒരു പുനരാരംഭിക്കൽ ഫലം ഒരു ഡ്യൂപ്ലിക്കേറ്റിന് കാരണമാകും. ഡ്യൂപ്ലിക്കേറ്റ് ചെയ്യാൻ സ്വീകർത്താക്കൾക്ക് ID ഉപയോഗിക്കാം.

## HMAC സൈനിംഗ്

ഒരു വെബ്ഹുക്കിന് `secret` ഉണ്ടായിരിക്കുമ്പോൾ, OmniRoute JSON ബോഡി സൈൻ ചെയ്ത് ഇനിപ്പറയുന്നവ അയയ്ക്കുന്നു:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <ഇവന്റ്>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<ഹെക്സ് HMAC-SHA256(രഹസ്യം, ബോഡി)>
```

> ഹെഡർ നാമങ്ങൾ `X-Webhook-*` പ്രിഫിക്സ് ഉപയോഗിക്കുന്നു (`X-OmniRoute-*` അല്ല). സിഗ്നേച്ചർ
> മൂല്യം `sha256=<hex>` ആണ് — പൂർണ്ണമായ പ്രിഫിക്സ് പരിശോധിച്ചുറപ്പിക്കുക.

ഒരു രഹസ്യം ഇല്ലാതെ `createWebhook` വിളിക്കുകയാണെങ്കിൽ, DB മൊഡ്യൂൾ ഒരെണ്ണം സൃഷ്ടിക്കുന്നു
(`whsec_<48 hex>`), അതിനാൽ എല്ലാ വെബ്ഹുക്കുകളും ഡിഫോൾട്ടായി സൈൻ ചെയ്യപ്പെടുന്നു.

### റിസീവറിൽ പരിശോധിക്കൽ

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ഏതെങ്കിലും JSON പാഴ്സിങ്ങിന് മുമ്പ്, എല്ലായ്പ്പോഴും **റോ** റിക്വസ്റ്റ് ബോഡിയുമായി ഒത്തുനോക്കി പരിശോധിക്കുക.

## വീണ്ടും ശ്രമിക്കൂ & പരാജയം നയം

ക്യൂവിലുള്ള ഡെലിവറികൾ ഇനിപ്പറയുന്ന നയം ഉപയോഗിക്കുന്നു:

- ഓരോ ശ്രമത്തിനും 10 സെക്കൻഡ് ടൈംഔട്ട് (`AbortController`).
- HTTP 2xx വിജയമായി കണക്കാക്കുന്നു.
- HTTP 4xx, തടഞ്ഞ ലക്ഷ്യസ്ഥാനങ്ങൾ വീണ്ടും ശ്രമിക്കാതെ പരാജയപ്പെടുന്നു. റീഡയറക്ടുകൾ ഓരോ ഹോപ്പിലും ഔട്ട്ബൗണ്ട് URL ഗാർഡ് പരിശോധിക്കുന്നു.
- HTTP 5xx, നെറ്റ്വർക്ക് പിശകുകൾ എന്നിവ എക്സ്പോണൻഷ്യൽ ബാക്ക്ഓഫ് ഉപയോഗിച്ച് വീണ്ടും പരീക്ഷിക്കുന്നു: `2^attempt * 1000 ms` (1സെ, 2സെ, 4സെ).
- നാല് ശ്രമങ്ങൾക്ക് ശേഷം, ഡെലിവറി പരാജയപ്പെട്ടതായി രേഖപ്പെടുത്തുന്നു.
- ഓരോ ഡെലിവറിയും `last_triggered_at`, `last_status` അപ്ഡേറ്റ് ചെയ്യുന്നു, കൂടാതെ `failure_count` പുനഃസജ്ജമാക്കുകയോ വർദ്ധിപ്പിക്കുകയോ ചെയ്യുന്നു.
- `failure_count >= 10` ഉള്ള ഒരു webhook സ്വയമേ പ്രവർത്തനരഹിതമാക്കുന്നു.

## ഡാറ്റാബേസ്

പട്ടിക `webhooks` (മൈഗ്രേഷൻ `011_webhooks.sql`):

| കോളം                | ടൈപ്പ് ചെയ്യുക | കുറിപ്പുകൾ                                                     |
| ------------------- | -------------- | -------------------------------------------------------------- |
| `id`                | TEXT PK        | UUID                                                           |
| `url`               | TEXT           | ലക്ഷ്യസ്ഥാനം URL                                               |
| `events`            | TEXT           | JSON അറേ; സ്ഥിരസ്ഥിതി `["*"]`                                  |
| `secret`            | TEXT           | HMAC രഹസ്യം (നൽകിയില്ലെങ്കിൽ സ്വയമേവ സൃഷ്ടിച്ചത്)              |
| `enabled`           | INT            | 0/1; സ്ഥിരസ്ഥിതി 1                                             |
| `description`       | TEXT           | ഓപ്ഷണൽ ഹ്യൂമൻ ലേബൽ                                             |
| `created_at`        | TEXT           | `datetime('now')`                                              |
| `last_triggered_at` | TEXT           | ഓരോ ഡെലിവറി ശ്രമത്തിലും അപ്ഡേറ്റ് ചെയ്യുന്നു                   |
| `last_status`       | INT            | അവസാന ശ്രമത്തിൻ്റെHTTP നില (0 = നെറ്റ്വർക്ക്)                  |
| `failure_count`     | INT            | വിജയിക്കുമ്പോൾ 0 ആയും പരാജയത്തിൽ + 1 ആയും പുനഃക്രമീകരിക്കുന്നു |

`webhooks` വരിയിലെ മൊത്തം കൗണ്ടറുകൾക്ക് പുറമേ, ഡെലിവറി അന്തിമ ഫലത്തിൽ എത്തുമ്പോൾ ഡെലിവറി ചരിത്രം ഡെഡിക്കേറ്റഡ് `webhook_deliveries` പട്ടികയിൽ (മൈഗ്രേഷൻ `069_webhook_deliveries.sql`) നിലനിൽക്കുന്നു. `webhook_delivery_queue` പട്ടികയിൽ തീർപ്പുകൽപ്പിക്കാത്ത പേലോഡുകൾ, ശ്രമങ്ങളുടെ എണ്ണങ്ങൾ, പൂർത്തിയാകുന്നതുവരെ ഷെഡ്യൂളുകൾ എന്നിവ സംഭരിക്കുന്നു. തരത്തിലുള്ള മെറ്റാഡാറ്റ (Slack / Discord / Telegram / ഇഷ്ടാനുസൃത പേലോഡ് ട്രാൻസ്ഫോർമറുകൾ) `070_webhooks_kind_metadata.sql` ചേർത്തു.

## REST API

എല്ലാ എൻഡ്പോയിന്റുകൾക്കും മാനേജ്മെന്റ് ഓതന്റിക്കേഷൻ (`requireManagementAuth`) ആവശ്യമാണ്.

| എൻഡ്പോയിന്റ്                    | മെത്തഡ് | വിവരണം                                            |
| ------------------------------- | ------- | ------------------------------------------------- |
| `/api/webhooks`                 | GET     | വെബ്ഹുക്കുകൾ ലിസ്റ്റ് ചെയ്യുക (രഹസ്യങ്ങൾ മറച്ചത്) |
| `/api/webhooks`                 | POST    | വെബ്ഹുക്ക് സൃഷ്ടിക്കുക                            |
| `/api/webhooks/[id]`            | GET     | വെബ്ഹുക്ക് വിശദാംശങ്ങൾ (പൂർണ്ണ രഹസ്യം)            |
| `/api/webhooks/[id]`            | PUT     | ഫീൽഡുകൾ അപ്ഡേറ്റ് ചെയ്യുക                         |
| `/api/webhooks/[id]`            | DELETE  | നീക്കം ചെയ്യുക                                    |
| `/api/webhooks/[id]/test`       | POST    | ഒരു `test.ping` അയയ്ക്കുക (പുനഃശ്രമങ്ങളില്ല)      |
| `/api/webhooks/[id]/deliveries` | GET     | ഒരു വെബ്ഹുക്കിന്റെ സമീപകാല ഡെലിവറി ശ്രമങ്ങൾ       |
| `/api/webhooks/validate-url`    | POST    | മുൻകൂർ URL സാധൂകരണം (SSRF സംരക്ഷണം)               |

ലിസ്റ്റിംഗ് പേജുകളിൽ രഹസ്യം ചോരുന്നത് ഒഴിവാക്കാൻ `GET /api/webhooks`, രഹസ്യം
`<first 10 chars>...` എന്ന രീതിയിൽ മറയ്ക്കുന്നു. രഹസ്യം യഥാർത്ഥത്തിൽ ആവശ്യമുള്ളപ്പോൾ
`[id]` GET ഉപയോഗിക്കുക.

### വെബ്ഹുക്ക് സൃഷ്ടിക്കുക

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

`secret` ഒഴിവാക്കിയാൽ, സെർവർ ഒരു `whsec_<hex>` രഹസ്യം സൃഷ്ടിച്ച്
പ്രതികരണത്തിൽ തിരികെ നൽകുന്നു.

### വെബ്ഹുക്ക് പരിശോധിക്കുക

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` തിരികെ നൽകുന്നു. പുനഃശ്രമങ്ങളൊന്നും നടത്തില്ല — റിസീവർ
പേലോഡും സിഗ്നേച്ചറും സ്വീകരിക്കുന്നുണ്ടെന്ന് വേഗത്തിൽ സാധൂകരിക്കാൻ ഇത് ഉപകാരപ്രദമാണ്.

## ഡാഷ്ബോർഡ്

`/dashboard/webhooks` എന്നതിലെ ഡാഷ്ബോർഡ് പേജ് (`src/app/(dashboard)/dashboard/webhooks/page.tsx` കാണുക) ഇനിപ്പറയുന്നവ നൽകുന്നു:

- ഇവന്റ് പിക്കർ ഉപയോഗിച്ച് വെബ്ഹുക്കുകൾ സൃഷ്ടിക്കുക/തിരുത്തുക
- `enabled`, `failure_count`, `last_status` എന്നിവയെ അടിസ്ഥാനമാക്കിയുള്ള സ്റ്റാറ്റസ് സൂചകം (സജീവം / നിഷ്ക്രിയം / പിശക് സംഭവിച്ചത്)
- ഒറ്റ ക്ലിക്കിലൂടെയുള്ള ടെസ്റ്റ് ഡെലിവറി
- മാനുവൽ പ്രവർത്തനക്ഷമമാക്കൽ/പ്രവർത്തനരഹിതമാക്കൽ ടോഗിൾ

## പേലോഡ് ഉദാഹരണങ്ങൾ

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
    "message": "OmniRoute-ൽ നിന്നുള്ള ടെസ്റ്റ് വെബ്ഹുക്ക് ഡെലിവറി",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` അല്ലാത്ത ഇവന്റുകളുടെ ഫീൽഡ് ഘടനകൾ അവ പുറപ്പെടുവിക്കുന്ന കോൾ സൈറ്റുകളാണ് നിർവചിക്കുന്നത്; `data` ഒബ്ജക്റ്റിനെ ഫോർവേഡ്-കംപാറ്റിബിൾ ആയി പരിഗണിക്കുക (ഫീൽഡുകൾ ചേർക്കാം, അവയുടെ അഭാവത്തെ ആശ്രയിക്കരുത്).

## മികച്ച രീതികൾ

- **ഓരോ ഡെലിവറിയിലും റോ ബോഡിയുമായി സിഗ്നേച്ചർ പരിശോധിക്കുക** — നിങ്ങളുടെ വെബ്ഹുക്ക് URL ഊഹിച്ചറിയുന്ന ആരെങ്കിലും വ്യാജ POST-കൾ അയയ്ക്കുന്നത് ഇത് തടയുന്നു.
- **ഏകദേശം 5 സെക്കൻഡിനുള്ളിൽ 2xx ഉപയോഗിച്ച് പ്രതികരിക്കുക** — ഡിസ്പാച്ചർ 10 s-ൽ ടൈംഔട്ട് ചെയ്യും. മന്ദഗതിയിലുള്ള റിസീവറുകൾ റീട്രൈകൾ ഉപയോഗിച്ചുതീർക്കുകയും `failure_count` വർധിപ്പിക്കുകയും ചെയ്യും.
- **ഹാൻഡ്ലറുകൾ ഐഡംപൊട്ടന്റ് ആക്കുക** — റീട്രൈകളും കുറഞ്ഞത് ഒരിക്കലെങ്കിലും ഡെലിവർ ചെയ്യുമെന്ന സെമാന്റിക്സും കാരണം ഡ്യൂപ്ലിക്കേറ്റുകൾ ഉണ്ടാകാം.
- **ആവശ്യമായവയ്ക്ക് മാത്രം സബ്സ്ക്രൈബ് ചെയ്യുക** — നിങ്ങൾ യഥാർത്ഥത്തിൽ ഉപയോഗിക്കുന്ന ഇവന്റുകൾ മാത്രം പട്ടികപ്പെടുത്തുക; `"*"` നിങ്ങൾ നിയന്ത്രിക്കാത്ത റിസീവറുകളിൽ ചെലവ് കൂട്ടും.
- **`failure_count` നിരീക്ഷിക്കുക** — തുടർച്ചയായ 10 പരാജയങ്ങളിൽ എൻഡ്പോയിന്റുകൾ സ്വയമേവ പ്രവർത്തനരഹിതമാക്കപ്പെടും; റിസീവർ പരിഹരിച്ചശേഷം `enabled: true` സഹിതം `PUT /api/webhooks/[id]` വിളിച്ച് ഇത് പുനഃസജ്ജമാക്കുക.
- **സീക്രട്ടുകൾ കാലാകാലങ്ങളിൽ റൊട്ടേറ്റ് ചെയ്യുക** — ഒരു പുതിയ `secret` `PUT` ചെയ്യുക, പുതിയ മൂല്യം റിസീവറിലേക്ക് ഡിപ്ലോയ് ചെയ്യുക, തുടർന്ന് ടെസ്റ്റ് എൻഡ്പോയിന്റ് വഴി സ്ഥിരീകരിക്കുക.

## ഇതും കാണുക

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — സമ്പൂർണ്ണ മാനേജ്മെന്റ് API ഉപരിതലം
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` വഴി ദൃശ്യമാകുന്ന പ്രൊവൈഡർ പരാജയങ്ങൾക്ക് പിന്നിലെ സർക്യൂട്ട് ബ്രേക്കർ / കൂൾഡൗൺ സെമാന്റിക്സ്
- സോഴ്സ്: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
