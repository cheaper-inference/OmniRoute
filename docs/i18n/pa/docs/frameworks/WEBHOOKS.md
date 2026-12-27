# Webhooks (ਪੰਜਾਬੀ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **ਸੱਚ ਦਾ ਸਰੋਤ:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute ਪਲੇਟਫਾਰਮ ਇਵੈਂਟਾਂ 'ਤੇ HTTP ਵੈਬਹੁੱਕ ਨੂੰ ਫਾਇਰ ਕਰ ਸਕਦਾ ਹੈ। ਇਹਨਾਂ ਦੀ ਵਰਤੋਂ Slack, PagerDuty, Datadog, ਅੰਦਰੂਨੀ ਚੇਤਾਵਨੀ ਸੇਵਾਵਾਂ, ਜਾਂ ਕਿਸੇ ਵੀ HTTP ਰਿਸੀਵਰ ਨਾਲ ਏਕੀਕ੍ਰਿਤ ਕਰਨ ਲਈ ਕਰੋ।

ਡਿਸਪੈਚਰ HMAC-SHA256 ਨਾਲ ਹਰੇਕ ਡਿਲੀਵਰੀ 'ਤੇ ਹਸਤਾਖਰ ਕਰਦਾ ਹੈ, ਅਸਥਾਈ ਅਸਫਲਤਾਵਾਂ 'ਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ, ਪ੍ਰਤੀ ਵੈੱਬਹੁੱਕ ਡਿਲੀਵਰੀ ਸਿਹਤ ਨੂੰ ਟਰੈਕ ਕਰਦਾ ਹੈ, ਅਤੇ ਅੰਤਮ ਬਿੰਦੂਆਂ ਨੂੰ ਸਵੈ-ਅਯੋਗ ਕਰਦਾ ਹੈ ਜੋ ਅਸਫਲ ਹੁੰਦੇ ਰਹਿੰਦੇ ਹਨ।

## ਸਮਰਥਿਤ ਇਵੈਂਟਸ

`WebhookEvent` ਕਿਸਮ (`src/lib/webhooks/eventDescriptions.ts`) ਸਮਰਥਿਤ ਘਟਨਾਵਾਂ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦੀ ਹੈ:

| ਘਟਨਾ                      | ਜਦੋਂ ਅੱਗ ਲੱਗ ਜਾਂਦੀ ਹੈ                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `request.completed`       | ਇੱਕ ਪ੍ਰੌਕਸੀ ਬੇਨਤੀ ਸਫਲਤਾਪੂਰਵਕ ਪੂਰੀ ਹੋਈ                                                       |
| `request.failed`          | ਇੱਕ ਪ੍ਰੌਕਸੀ ਬੇਨਤੀ ਸਾਰੇ retries/fallback ਤੋਂ ਬਾਅਦ ਅਸਫਲ ਹੋ ਜਾਂਦੀ ਹੈ                           |
| `quota.exceeded`          | ਇੱਕ API ਕੁੰਜੀ ਇੱਕ budget/quota ਥ੍ਰੈਸ਼ਹੋਲਡ ਨੂੰ ਪਾਰ ਕਰਦੀ ਹੈ                                   |
| `proxy.set_aside`         | ਇੱਕ ਪ੍ਰੌਕਸੀ ਪੂਲ ਮੈਂਬਰ ਨੂੰ ਵਾਰ-ਵਾਰ ਇਨਕਾਰ ਕਰਨ ਤੋਂ ਬਾਅਦ ਇੱਕ ਪਾਸੇ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ (ਸਿਰਫ਼ ਤਬਦੀਲੀ) |
| `proxy.pool.exhausted`    | ਇੱਕ ਪ੍ਰੌਕਸੀ ਪੂਲ ਸਕੋਪ ਦੇ ਹਰ ਮੈਂਬਰ ਨੂੰ ਇੱਕ ਪਾਸੇ ਰੱਖਿਆ ਗਿਆ ਹੈ                                  |
| `provider.reset_redeemed` | ਸਵੈ-ਲਾਗੂ ਬੈਂਕਡ ਰੀਸੈੱਟਾਂ ਨੇ ਰੀਸੈਟ ਕ੍ਰੈਡਿਟ ਜਾਂ Claude ਹਫਤਾਵਾਰੀ ਸੈਸ਼ਨ ਰੀਸੈਟ ਨੂੰ ਰੀਡੀਮ ਕੀਤਾ     |
| `provider.exhausted`      | ਇੱਕ ਪ੍ਰਦਾਤਾ ਦਾ ਹਰ ਖਾਤਾ ਠੰਢਾ ਹੋ ਰਿਹਾ ਹੈ (ਪ੍ਰਦਾਤਾ ਪ੍ਰਤੀ 10 ਮਿੰਟਾਂ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਵਾਰ)   |
| `connection.auth_failed`  | ਇੱਕ ਖਾਤਾ ਪ੍ਰਮਾਣੀਕਰਨ ਅਸਫਲ ਰਿਹਾ ਜਾਂ ਮੁੜ-ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਲੋੜ ਹੈ (ਸਪੱਸ਼ਟ ਗਾਹਕੀ ਦੀ ਲੋੜ ਹੈ)         |
| `token.refresh_failed`    | ਇੱਕ OAuth ਟੋਕਨ ਰਿਫਰੈਸ਼ ਇੱਕ ਪ੍ਰਦਾਤਾ ਕਨੈਕਸ਼ਨ ਲਈ ਅਸਫਲ ਹੁੰਦਾ ਹੈ (ਸਪੱਸ਼ਟ ਗਾਹਕੀ ਦੀ ਲੋੜ ਹੈ)        |
| `test.ping`               | ਟੈਸਟ ਅੰਤਮ ਬਿੰਦੂ ਦੁਆਰਾ ਵਰਤੀ ਗਈ ਸਿੰਥੈਟਿਕ ਘਟਨਾ                                                 |

ਗਾਹਕੀ ਮਿਆਰੀ ਸਮਾਗਮਾਂ ਲਈ `"*"` ਸਵੀਕਾਰ ਕਰਦੇ ਹਨ। OAuth ਰਿਫਰੈਸ਼ ਅਲਰਟ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ `"token.refresh_failed"` ਸਪੱਸ਼ਟ ਤੌਰ 'ਤੇ ਸ਼ਾਮਲ ਕਰੋ, ਜਿਸ ਵਿੱਚ `"*"` ਨਾਲ ਗਾਹਕੀ ਲੈਣ ਵੇਲੇ ਵੀ ਸ਼ਾਮਲ ਹੈ। ਰਿਫ੍ਰੈਸ਼ ਅਲਰਟ ਪ੍ਰਦਾਤਾ, ਕਨੈਕਸ਼ਨ ID ਅਤੇ ਫਿਕਸਡ `refresh_failed` ਵਰਗੀਕਰਨ ਨੂੰ ਲੈ ਕੇ ਜਾਂਦੇ ਹਨ। ਪ੍ਰਮਾਣ ਪੱਤਰ ਅਤੇ ਅੱਪਸਟ੍ਰੀਮ ਗਲਤੀ ਵੇਰਵੇ ਬਾਹਰ ਰੱਖੇ ਗਏ ਹਨ।

> ਨੋਟ: ਡਿਸਪੈਚਰ API ਵਾਇਰਡ ਹੈ, ਪਰ ਕੁਝ ਗੈਰ-`test.ping` ਇਵੈਂਟਾਂ ਲਈ ਉਤਪਾਦਨ ਕਾਲ ਸਾਈਟਾਂ ਅਜੇ ਵੀ ਉਤਰ ਰਹੀਆਂ ਹਨ। ਇਹ ਦੇਖਣ ਲਈ `grep dispatchEvent` ਜਾਂਚ ਕਰੋ ਕਿ ਵਰਤਮਾਨ ਵਿੱਚ ਤੁਹਾਡੇ ਰੀਲੀਜ਼ ਵਿੱਚ ਕਿਹੜੇ ਮਾਰਗ ਡਿਸਪੈਚਰ ਨੂੰ ਬੁਲਾਉਂਦੇ ਹਨ।

### `connection.auth_failed`

ਇੱਕ ਪ੍ਰਦਾਤਾ ਪੂਲ ਦੇ ਇੱਕ ਖਾਤੇ (ਕੁਨੈਕਸ਼ਨ) ਨੂੰ ਨਾਮ ਦਿੰਦਾ ਹੈ ਜੋ ਪ੍ਰਮਾਣਿਕਤਾ ਵਿੱਚ ਅਸਫਲ ਹੁੰਦਾ ਹੈ, ਇਸਲਈ ਇੱਕ ਓਪਰੇਟਰ ਇੱਕ ਰੱਦ ਕੀਤੇ ਲੌਗਇਨ ਬਾਰੇ ਸਿੱਖਦਾ ਹੈ ਜਦੋਂ ਕਿ ਰਾਊਟਰ ਦੂਜੇ ਖਾਤਿਆਂ ਤੋਂ ਗਾਹਕਾਂ ਦੀ ਸੇਵਾ ਕਰਦਾ ਰਹਿੰਦਾ ਹੈ। ਦੋ ਸਰੋਤ ਇਸਨੂੰ ਭੇਜਦੇ ਹਨ:

- `stage: "request"`: ਇੱਕ ਲਾਈਵ ਬੇਨਤੀ ਨੂੰ ਇਸ ਖਾਤੇ ਲਈ ਇੱਕ 401/403 ਪ੍ਰਮਾਣਿਕਤਾ ਦਾ ਫੈਸਲਾ ਮਿਲਿਆ ਅਤੇ ਰਾਊਟਰ ਅੱਗੇ ਵਧਿਆ। ਹਰ 10 ਮਿੰਟਾਂ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਵਾਰ ਪ੍ਰਤੀ ਖਾਤਾ। ਇੱਕ ਬੇਨਤੀ ਜਿਸਦਾ ਟੋਕਨ ਸਮੇਂ ਵਿੱਚ ਤਾਜ਼ਾ ਕੀਤਾ ਗਿਆ ਸੀ ਅਤੇ ਜਿਸਦੀ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਸਫਲ ਹੋ ਗਈ ਸੀ, ਕੁਝ ਨਹੀਂ ਭੇਜਦਾ।
- `needsReauth: true`: ਖਾਤੇ ਦੀ ਸਥਿਤੀ ਨੂੰ `expired` (ਇੱਕ ਅਸਵੀਕਾਰ ਕੀਤਾ ਗਿਆ ਰਿਫਰੈਸ਼ ਟੋਕਨ, ਇੱਕ ਗੁੰਮ ਰਿਫਰੈਸ਼ ਟੋਕਨ, ਇੱਕ ਰੱਦ ਕੀਤਾ ਲੌਗਇਨ) ਵਿੱਚ ਤਬਦੀਲ ਕੀਤਾ ਗਿਆ ਹੈ। ਪ੍ਰਤੀ ਐਪੀਸੋਡ ਇੱਕ ਵਾਰ ਭੇਜਿਆ ਗਿਆ, ਕਦੇ ਵੀ ਕੱਟਿਆ ਨਹੀਂ ਗਿਆ; `stage` `"request"` ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਇੱਕ ਲਾਈਵ ਬੇਨਤੀ ਖਾਤੇ ਨੂੰ ਪਾਰਕ ਕਰਦੀ ਹੈ ਅਤੇ ਬੈਕਗ੍ਰਾਊਂਡ ਰਿਫਰੈਸ਼ ਅਤੇ ਸਿਹਤ ਜਾਂਚਾਂ ਲਈ `"refresh"` । ਸੇਵਾਮੁਕਤ ਪ੍ਰਦਾਤਾ ਦੀ ਰਿਪੋਰਟ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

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

`account` ਕੁਨੈਕਸ਼ਨ ਦਾ ਡਿਸਪਲੇ ਨਾਮ ਹੈ, ਜਾਂ ਇਸਦਾ ਮਾਸਕ ਕੀਤਾ ਈਮੇਲ ਹੈ। `code` ਇੱਕ ਛੋਟਾ ਮਸ਼ੀਨ ਕੋਡ ਹੈ (ਇੱਕ ਅੱਪਸਟ੍ਰੀਮ ਐਰਰ ਕੋਡ ਜਾਂ OmniRoute ਦੀ ਐਰਰ ਕਲਾਸ); ਮੁਫਤ ਟੈਕਸਟ ਛੱਡ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਪੇਲੋਡ ਵਿੱਚ ਕਦੇ ਵੀ ਟੋਕਨ, ਰਿਫ੍ਰੈਸ਼ ਟੋਕਨ ਜਾਂ ਅੱਪਸਟਰੀਮ ਰਿਸਪਾਂਸ ਬਾਡੀ ਨਹੀਂ ਹੁੰਦੇ ਹਨ।

`token.refresh_failed` ਦੀ ਤਰ੍ਹਾਂ, ਇਹ ਇਵੈਂਟ ਇੱਕ `*` ਗਾਹਕੀ ਦੁਆਰਾ ਕਵਰ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ ਹੈ: ਇੱਕ ਵੈਬਹੁੱਕ ਇਸਨੂੰ ਉਦੋਂ ਹੀ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਜਦੋਂ ਇਸਦੀ ਇਵੈਂਟ ਸੂਚੀ ਨੂੰ `connection.auth_failed` ਨਾਮ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।

## ਆਰਕੀਟੈਕਚਰ

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ਵਰਕਰ Node.js ਸਰਵਰ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਮੁੜ ਚਾਲੂ ਹੋਣ ਤੋਂ ਬਾਅਦ ਬਕਾਇਆ ਡਿਲੀਵਰੀ ਮੁੜ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਹਰ ਕਤਾਰਬੱਧ ਡਿਲੀਵਰੀ ਸਾਰੀਆਂ ਕੋਸ਼ਿਸ਼ਾਂ 'ਤੇ ਇੱਕੋ ਜਿਹੀ `X-Webhook-Id` ਰੱਖਦੀ ਹੈ। ਪ੍ਰਾਪਤਕਰਤਾ ਦੁਆਰਾ ਬੇਨਤੀ ਸਵੀਕਾਰ ਕਰਨ ਤੋਂ ਬਾਅਦ ਅਤੇ SQLite ਰਿਕਾਰਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਰੀਸਟਾਰਟ ਨਤੀਜਾ ਡੁਪਲੀਕੇਟ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦਾ ਹੈ। ਰਿਸੀਵਰ ਡਿਡਪਲੀਕੇਟ ਕਰਨ ਲਈ ID ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ।

## HMAC ਸਾਈਨਿੰਗ

ਜਦੋਂ ਕਿਸੇ ਵੈੱਬਹੁੱਕ ਕੋਲ `secret` ਹੁੰਦਾ ਹੈ, ਤਾਂ OmniRoute JSON ਬਾਡੀ ਨੂੰ ਸਾਈਨ ਕਰਦਾ ਹੈ ਅਤੇ ਇਹ ਭੇਜਦਾ ਹੈ:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ਹੈਡਰ ਨਾਮ `X-Webhook-*` ਪ੍ਰੀਫਿਕਸ ਵਰਤਦੇ ਹਨ (`X-OmniRoute-*` ਨਹੀਂ)। ਸਿਗਨੇਚਰ
> ਮੁੱਲ `sha256=<hex>` ਹੁੰਦਾ ਹੈ — ਪੂਰੇ ਪ੍ਰੀਫਿਕਸ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।

ਜੇ `createWebhook` ਨੂੰ secret ਤੋਂ ਬਿਨਾਂ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਤਾਂ DB ਮੋਡੀਊਲ ਇੱਕ
(`whsec_<48 hex>`) ਤਿਆਰ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਮੂਲ ਰੂਪ ਵਿੱਚ ਸਾਰੇ ਵੈੱਬਹੁੱਕ ਸਾਈਨ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।

### ਰਿਸੀਵਰ 'ਤੇ ਪੁਸ਼ਟੀ ਕਰਨਾ

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ਕਿਸੇ ਵੀ JSON ਪਾਰਸਿੰਗ ਤੋਂ ਪਹਿਲਾਂ, ਹਮੇਸ਼ਾ **ਕੱਚੀ** ਅਨੁਰੋਧ ਬਾਡੀ ਦੇ ਆਧਾਰ 'ਤੇ ਪੁਸ਼ਟੀ ਕਰੋ।

## ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਅਤੇ ਅਸਫਲਤਾ ਨੀਤੀ

ਕਤਾਰਬੱਧ ਡਿਲੀਵਰੀ ਹੇਠ ਦਿੱਤੀ ਨੀਤੀ ਦੀ ਵਰਤੋਂ ਕਰਦੀ ਹੈ:

- ਪ੍ਰਤੀ ਕੋਸ਼ਿਸ਼ 10 ਸਕਿੰਟ ਸਮਾਂ ਸਮਾਪਤ (`AbortController`)।
- HTTP 2xx ਨੂੰ ਸਫਲਤਾ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।
- HTTP 4xx ਅਤੇ ਬਲੌਕ ਕੀਤੀਆਂ ਮੰਜ਼ਿਲਾਂ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕੀਤੇ ਬਿਨਾਂ ਅਸਫਲ ਹੋ ਜਾਂਦੀਆਂ ਹਨ। ਰੀਡਾਇਰੈਕਟਸ ਨੂੰ ਹਰੇਕ ਹੌਪ 'ਤੇ ਆਊਟਬਾਉਂਡ URL ਗਾਰਡ ਦੁਆਰਾ ਜਾਂਚਿਆ ਜਾਂਦਾ ਹੈ।
- HTTP 5xx ਅਤੇ ਨੈੱਟਵਰਕ ਦੀਆਂ ਤਰੁੱਟੀਆਂ ਨੂੰ ਐਕਸਪੋਨੈਂਸ਼ੀਅਲ ਬੈਕਆਫ ਨਾਲ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ: `2^attempt * 1000 ms` (1s, 2s, 4s)।
- ਚਾਰ ਕੋਸ਼ਿਸ਼ਾਂ ਤੋਂ ਬਾਅਦ, ਡਿਲੀਵਰੀ ਨੂੰ ਅਸਫਲ ਵਜੋਂ ਦਰਜ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
- ਹਰੇਕ ਡਿਲੀਵਰੀ `last_triggered_at`, `last_status` ਅੱਪਡੇਟ ਕਰਦੀ ਹੈ, ਅਤੇ ਜਾਂ ਤਾਂ `failure_count` ਨੂੰ ਰੀਸੈੱਟ ਕਰਦੀ ਹੈ ਜਾਂ ਵਧਾਉਂਦੀ ਹੈ।
- `failure_count >= 10` ਨਾਲ ਇੱਕ ਵੈੱਬਹੁੱਕ ਆਪਣੇ ਆਪ ਹੀ ਅਯੋਗ ਹੋ ਜਾਂਦਾ ਹੈ।

## ਡਾਟਾਬੇਸ

ਟੇਬਲ `webhooks` (ਮਾਈਗ੍ਰੇਸ਼ਨ `011_webhooks.sql`):

| ਕਾਲਮ                | ਟਾਈਪ ਕਰੋ | ਨੋਟਸ                                                 |
| ------------------- | -------- | ---------------------------------------------------- |
| `id`                | TEXT PK  | UUID                                                 |
| `url`               | TEXT     | ਮੰਜ਼ਿਲ URL                                           |
| `events`            | TEXT     | JSON ਐਰੇ; ਡਿਫਾਲਟ `["*"]`                             |
| `secret`            | TEXT     | HMAC ਗੁਪਤ (ਜੇ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ ਤਾਂ ਸਵੈ-ਤਿਆਰ ਕੀਤਾ ਗਿਆ)  |
| `enabled`           | INT      | 0/1; 1 ਲਈ ਡਿਫਾਲਟ                                     |
| `description`       | TEXT     | ਵਿਕਲਪਿਕ ਮਨੁੱਖੀ ਲੇਬਲ                                  |
| `created_at`        | TEXT     | `datetime('now')`                                    |
| `last_triggered_at` | TEXT     | ਹਰ ਡਿਲੀਵਰੀ ਕੋਸ਼ਿਸ਼ 'ਤੇ ਅਪਡੇਟ ਕੀਤਾ ਗਿਆ                |
| `last_status`       | INT      | ਆਖਰੀ ਕੋਸ਼ਿਸ਼ ਦੀHTTP ਸਥਿਤੀ (0 = ਨੈੱਟਵਰਕ)              |
| `failure_count`     | INT      | ਸਫਲਤਾ 'ਤੇ 0, ਅਸਫਲਤਾ 'ਤੇ + 1 'ਤੇ ਰੀਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ |

ਡਿਲੀਵਰੀ ਇਤਿਹਾਸ ਨੂੰ ਸਮਰਪਿਤ `webhook_deliveries` ਟੇਬਲ (ਮਾਈਗ੍ਰੇਸ਼ਨ `069_webhook_deliveries.sql`) ਵਿੱਚ ਜਾਰੀ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ ਇੱਕ ਡਿਲੀਵਰੀ ਇੱਕ ਅੰਤਮ ਨਤੀਜੇ 'ਤੇ ਪਹੁੰਚਦੀ ਹੈ, `webhooks` ਕਤਾਰ 'ਤੇ ਕੁੱਲ ਕਾਉਂਟਰਾਂ ਤੋਂ ਇਲਾਵਾ। `webhook_delivery_queue` ਟੇਬਲ ਬਕਾਇਆ ਪੇਲੋਡਸ, ਕੋਸ਼ਿਸ਼ਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਮੁਕੰਮਲ ਹੋਣ ਤੱਕ ਮੁੜ-ਕੋਸ਼ਿਸ਼ ਸਮਾਂ-ਸਾਰਣੀਆਂ ਨੂੰ ਸਟੋਰ ਕਰਦਾ ਹੈ। ਕਿਸਮ ਦਾ ਮੈਟਾਡੇਟਾ (Slack / Discord / Telegram / ਕਸਟਮ ਪੇਲੋਡ ਟ੍ਰਾਂਸਫਾਰਮਰ) `070_webhooks_kind_metadata.sql` ਦੁਆਰਾ ਜੋੜਿਆ ਗਿਆ ਸੀ।

## REST API

ਸਾਰੇ ਐਂਡਪੌਇੰਟਾਂ ਲਈ ਪ੍ਰਬੰਧਨ ਪ੍ਰਮਾਣੀਕਰਨ (`requireManagementAuth`) ਲਾਜ਼ਮੀ ਹੈ।

| ਐਂਡਪੌਇੰਟ                        | ਢੰਗ    | ਵੇਰਵਾ                                       |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | webhooks ਦੀ ਸੂਚੀ (ਸੀਕ੍ਰੇਟ ਮਾਸਕ ਕੀਤੇ ਹੋਏ)    |
| `/api/webhooks`                 | POST   | webhook ਬਣਾਓ                                |
| `/api/webhooks/[id]`            | GET    | webhook ਵੇਰਵਾ (ਪੂਰਾ ਸੀਕ੍ਰੇਟ)                |
| `/api/webhooks/[id]`            | PUT    | ਫ਼ੀਲਡਾਂ ਅੱਪਡੇਟ ਕਰੋ                          |
| `/api/webhooks/[id]`            | DELETE | ਹਟਾਓ                                        |
| `/api/webhooks/[id]/test`       | POST   | ਇੱਕ `test.ping` ਚਲਾਓ (ਕੋਈ ਮੁੜ-ਕੋਸ਼ਿਸ਼ ਨਹੀਂ) |
| `/api/webhooks/[id]/deliveries` | GET    | ਇੱਕ webhook ਲਈ ਹਾਲੀਆ ਡਿਲੀਵਰੀ ਕੋਸ਼ਿਸ਼ਾਂ      |
| `/api/webhooks/validate-url`    | POST   | ਪੂਰਵ-ਜਾਂਚ URL ਪ੍ਰਮਾਣਿਕਤਾ (SSRF ਸੁਰੱਖਿਆ)     |

`GET /api/webhooks` ਸੂਚੀ ਵਾਲੇ ਪੰਨਿਆਂ 'ਤੇ ਸੀਕ੍ਰੇਟ ਲੀਕ ਹੋਣ ਤੋਂ ਬਚਾਉਣ ਲਈ ਇਸਨੂੰ
`<first 10 chars>...` ਦੇ ਰੂਪ ਵਿੱਚ ਮਾਸਕ ਕਰਦਾ ਹੈ। ਜਦੋਂ ਤੁਹਾਨੂੰ ਅਸਲ ਵਿੱਚ ਸੀਕ੍ਰੇਟ ਦੀ ਲੋੜ ਹੋਵੇ ਤਾਂ `[id]` GET ਵਰਤੋ।

### webhook ਬਣਾਓ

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

ਜੇ `secret` ਛੱਡ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਸਰਵਰ ਇੱਕ `whsec_<hex>` ਸੀਕ੍ਰੇਟ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ
ਇਸਨੂੰ ਜਵਾਬ ਵਿੱਚ ਵਾਪਸ ਕਰਦਾ ਹੈ।

### webhook ਦੀ ਜਾਂਚ ਕਰੋ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਕੋਈ ਮੁੜ-ਕੋਸ਼ਿਸ਼ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ — ਇਹ ਤੁਰੰਤ
ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ ਲਾਭਦਾਇਕ ਹੈ ਕਿ ਪ੍ਰਾਪਤਕਰਤਾ ਪੇਲੋਡ ਅਤੇ ਦਸਤਖਤ ਨੂੰ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ।

## ਡੈਸ਼ਬੋਰਡ

`/dashboard/webhooks` ਉੱਤੇ ਡੈਸ਼ਬੋਰਡ ਪੰਨਾ (ਵੇਖੋ
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) ਇਹ ਸੁਵਿਧਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ:

- ਇਵੈਂਟ ਪਿਕਰ ਨਾਲ ਵੈੱਬਹੁੱਕ ਬਣਾਉਣਾ/ਸੰਪਾਦਿਤ ਕਰਨਾ
- `enabled`, `failure_count`, ਅਤੇ `last_status` ਦੇ ਆਧਾਰ 'ਤੇ ਸਥਿਤੀ ਸੂਚਕ (ਸਰਗਰਮ / ਨਿਸ਼ਕਿਰਿਆ / ਤਰੁੱਟੀ ਵਾਲਾ)
- ਇੱਕ ਕਲਿੱਕ ਨਾਲ ਟੈਸਟ ਡਿਲਿਵਰੀ
- ਹੱਥੀਂ ਸਮਰੱਥ/ਅਸਮਰੱਥ ਕਰਨ ਲਈ ਟੌਗਲ

## ਪੇਲੋਡ ਉਦਾਹਰਨਾਂ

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
    "message": "OmniRoute ਤੋਂ ਟੈਸਟ ਵੈੱਬਹੁੱਕ ਡਿਲਿਵਰੀ",
    "webhookId": "<uuid>"
  }
}
```

ਗੈਰ-`test.ping` ਇਵੈਂਟਾਂ ਲਈ ਫ਼ੀਲਡਾਂ ਦੀ ਬਣਤਰ ਉਹਨਾਂ ਕਾਲ ਸਾਈਟਾਂ ਦੁਆਰਾ ਪਰਿਭਾਸ਼ਿਤ ਹੁੰਦੀ ਹੈ ਜੋ ਉਹਨਾਂ ਨੂੰ ਉਤਸਰਜਿਤ ਕਰਦੀਆਂ ਹਨ; `data` ਆਬਜੈਕਟ ਨੂੰ ਫਾਰਵਰਡ-ਅਨੁਕੂਲ ਸਮਝੋ (ਫ਼ੀਲਡ ਜੋੜੋ, ਉਹਨਾਂ ਦੀ ਗੈਰਹਾਜ਼ਰੀ 'ਤੇ ਨਿਰਭਰ ਨਾ ਕਰੋ)।

## ਸਰਵੋਤਮ ਅਭਿਆਸ

- **ਹਰੇਕ ਡਿਲਿਵਰੀ ਉੱਤੇ ਕੱਚੀ ਬਾਡੀ ਦੇ ਮੁਕਾਬਲੇ ਦਸਤਖ਼ਤ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ** — ਇਹ ਤੁਹਾਡੇ ਵੈੱਬਹੁੱਕ URL ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾਉਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਵਿਅਕਤੀ ਵੱਲੋਂ ਨਕਲੀ POST ਭੇਜੇ ਜਾਣ ਤੋਂ ਰੋਕਦਾ ਹੈ।
- **ਲਗਭਗ 5 ਸਕਿੰਟਾਂ ਅੰਦਰ 2xx ਜਵਾਬ ਦਿਓ** — ਡਿਸਪੈਚਰ ਦਾ ਸਮਾਂ 10 s ਉੱਤੇ ਸਮਾਪਤ ਹੋ ਜਾਂਦਾ ਹੈ। ਹੌਲੀ ਗਤੀ ਵਾਲੇ ਰਿਸੀਵਰ ਮੁੜ-ਕੋਸ਼ਿਸ਼ਾਂ ਵਰਤਣਗੇ ਅਤੇ `failure_count` ਵਧਾਉਣਗੇ।
- **ਹੈਂਡਲਰਾਂ ਨੂੰ ਆਈਡੈਂਪੋਟੈਂਟ ਬਣਾਓ** — ਮੁੜ-ਕੋਸ਼ਿਸ਼ਾਂ ਅਤੇ ਘੱਟੋ-ਘੱਟ-ਇੱਕ-ਵਾਰ ਡਿਲਿਵਰੀ ਦੇ ਅਰਥਾਂ ਕਾਰਨ ਡੁਪਲੀਕੇਟ ਸੰਭਵ ਹਨ।
- **ਘੱਟੋ-ਘੱਟ ਸਬਸਕ੍ਰਾਈਬ ਕਰੋ** — ਸਿਰਫ਼ ਉਹੀ ਇਵੈਂਟ ਸੂਚੀਬੱਧ ਕਰੋ ਜੋ ਤੁਸੀਂ ਅਸਲ ਵਿੱਚ ਵਰਤਦੇ ਹੋ; `"*"` ਉਹਨਾਂ ਰਿਸੀਵਰਾਂ ਉੱਤੇ ਲਾਗਤ ਵਧਾਏਗਾ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਨਿਯੰਤਰਿਤ ਨਹੀਂ ਕਰਦੇ।
- **`failure_count` ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ** — ਲਗਾਤਾਰ 10 ਅਸਫਲਤਾਵਾਂ ਉੱਤੇ ਐਂਡਪੌਇੰਟ ਆਪਣੇ ਆਪ ਅਸਮਰੱਥ ਹੋ ਜਾਂਦੇ ਹਨ; ਰਿਸੀਵਰ ਠੀਕ ਕਰਨ ਤੋਂ ਬਾਅਦ `enabled: true` ਨਾਲ `PUT /api/webhooks/[id]` ਨੂੰ ਕਾਲ ਕਰਕੇ ਰੀਸੈੱਟ ਕਰੋ।
- **ਸੀਕ੍ਰੇਟਾਂ ਨੂੰ ਸਮੇਂ-ਸਮੇਂ 'ਤੇ ਬਦਲੋ** — ਇੱਕ ਨਵਾਂ `secret` `PUT` ਕਰੋ, ਨਵਾਂ ਮੁੱਲ ਰਿਸੀਵਰ ਉੱਤੇ ਡਿਪਲੌਇ ਕਰੋ, ਅਤੇ ਟੈਸਟ ਐਂਡਪੌਇੰਟ ਰਾਹੀਂ ਪੁਸ਼ਟੀ ਕਰੋ।

## ਇਹ ਵੀ ਵੇਖੋ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ਪੂਰਾ ਪ੍ਰਬੰਧਨ API ਇੰਟਰਫੇਸ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` ਰਾਹੀਂ ਪ੍ਰਗਟ ਕੀਤੀਆਂ ਪ੍ਰਦਾਤਾ ਅਸਫਲਤਾਵਾਂ ਦੇ ਪਿੱਛੇ ਸਰਕਿਟ ਬ੍ਰੇਕਰ / ਕੂਲਡਾਊਨ ਦੇ ਅਰਥ
- ਸਰੋਤ: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
