# Webhooks (ಕನ್ನಡ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **ಸತ್ಯದ ಮೂಲ:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute ಪ್ಲಾಟ್ಫಾರ್ಮ್ ಈವೆಂಟ್ಗಳಲ್ಲಿ HTTP ವೆಬ್ಹೂಕ್ಗಳನ್ನು ಹಾರಿಸಬಹುದು. Slack, PagerDuty, Datadog, ಆಂತರಿಕ ಎಚ್ಚರಿಕೆ ಸೇವೆಗಳು ಅಥವಾ ಯಾವುದೇ HTTP ರಿಸೀವರ್ನೊಂದಿಗೆ ಸಂಯೋಜಿಸಲು ಅವುಗಳನ್ನು ಬಳಸಿ.

ರವಾನೆದಾರರು ಪ್ರತಿ ವಿತರಣೆಯನ್ನು HMAC-SHA256 ನೊಂದಿಗೆ ಸಹಿ ಮಾಡುತ್ತಾರೆ, ಅಸ್ಥಿರ ವೈಫಲ್ಯಗಳನ್ನು ಮರುಪ್ರಯತ್ನಿಸುತ್ತಾರೆ, ಪ್ರತಿ ವೆಬ್ಹೂಕ್ಗೆ ವಿತರಣಾ ಆರೋಗ್ಯವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತಾರೆ ಮತ್ತು ವಿಫಲಗೊಳ್ಳುವ ಅಂತ್ಯಬಿಂದುಗಳನ್ನು ಸ್ವಯಂ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತಾರೆ.

## ಬೆಂಬಲಿತ ಈವೆಂಟ್ಗಳು

`WebhookEvent` ಪ್ರಕಾರವು (`src/lib/webhooks/eventDescriptions.ts`) ಬೆಂಬಲಿತ ಈವೆಂಟ್ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ:

| ಈವೆಂಟ್                    | ಯಾವಾಗ ಬೆಂಕಿ                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | ಪ್ರಾಕ್ಸಿಡ್ ವಿನಂತಿಯು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಂಡಿದೆ                                                                           |
| `request.failed`          | ಎಲ್ಲಾ retries/fallback ನಂತರ ಪ್ರಾಕ್ಸಿಡ್ ವಿನಂತಿಯು ವಿಫಲಗೊಳ್ಳುತ್ತದೆ                                                       |
| `quota.exceeded`          | API ಕೀಲಿಯು budget/quota ಮಿತಿಯನ್ನು ದಾಟುತ್ತದೆ                                                                           |
| `proxy.set_aside`         | ಪುನರಾವರ್ತಿತ ನಿರಾಕರಣೆಗಳ ನಂತರ ಪ್ರಾಕ್ಸಿ ಪೂಲ್ ಸದಸ್ಯರನ್ನು ಪಕ್ಕಕ್ಕೆ ಹಾಕಲಾಗುತ್ತದೆ (ಪರಿವರ್ತನೆ ಮಾತ್ರ)                          |
| `proxy.pool.exhausted`    | ಪ್ರಾಕ್ಸಿ ಪೂಲ್ ಸ್ಕೋಪ್ನ ಪ್ರತಿಯೊಬ್ಬ ಸದಸ್ಯರನ್ನು ಪಕ್ಕಕ್ಕೆ ಹಾಕಲಾಗಿದೆ                                                        |
| `provider.reset_redeemed` | ಸ್ವಯಂ-ಅನ್ವಯಿಸುವ ಬ್ಯಾಂಕಿನ ಮರುಹೊಂದಿಕೆಗಳು ಮರುಹೊಂದಿಸುವ ಕ್ರೆಡಿಟ್ ಅಥವಾ Claude ಸಾಪ್ತಾಹಿಕ ಸೆಶನ್ ರೀಸೆಟ್ ಅನ್ನು ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ |
| `provider.exhausted`      | ಪೂರೈಕೆದಾರರ ಪ್ರತಿಯೊಂದು ಖಾತೆಯು ತಂಪಾಗುತ್ತಿದೆ (ಪ್ರತಿ 10 ನಿಮಿಷಗಳಿಗೊಮ್ಮೆ ಪ್ರತಿ ಪೂರೈಕೆದಾರರಿಗೆ ಒಮ್ಮೆ)                         |
| `connection.auth_failed`  | ಒಂದು ಖಾತೆಯ ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ ಅಥವಾ ಮರು-ದೃಢೀಕರಣದ ಅಗತ್ಯವಿದೆ (ಸ್ಪಷ್ಟ ಚಂದಾದಾರಿಕೆ ಅಗತ್ಯವಿದೆ)                               |
| `token.refresh_failed`    | ಒದಗಿಸುವವರ ಸಂಪರ್ಕಕ್ಕಾಗಿ OAuth ಟೋಕನ್ ರಿಫ್ರೆಶ್ ವಿಫಲಗೊಳ್ಳುತ್ತದೆ (ಸ್ಪಷ್ಟ ಚಂದಾದಾರಿಕೆ ಅಗತ್ಯವಿದೆ)                             |
| `test.ping`               | ಪರೀಕ್ಷಾ ಅಂತಿಮ ಬಿಂದು ಬಳಸಿದ ಸಂಶ್ಲೇಷಿತ ಘಟನೆ                                                                              |

ಪ್ರಮಾಣಿತ ಈವೆಂಟ್ಗಳಿಗಾಗಿ ಚಂದಾದಾರಿಕೆಗಳು `"*"` ಸ್ವೀಕರಿಸುತ್ತವೆ. `"*"` ನೊಂದಿಗೆ ಚಂದಾದಾರರಾಗುವುದು ಸೇರಿದಂತೆ OAuth ರಿಫ್ರೆಶ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು `"token.refresh_failed"` ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಿ. ರಿಫ್ರೆಶ್ ಎಚ್ಚರಿಕೆಗಳು ಒದಗಿಸುವವರು, ಸಂಪರ್ಕ ID ಮತ್ತು ಸ್ಥಿರ `refresh_failed` ವರ್ಗೀಕರಣವನ್ನು ಒಯ್ಯುತ್ತವೆ. ರುಜುವಾತುಗಳು ಮತ್ತು ಅಪ್ಸ್ಟ್ರೀಮ್ ದೋಷ ವಿವರಗಳನ್ನು ಹೊರತುಪಡಿಸಲಾಗಿದೆ.

> ಗಮನಿಸಿ: ರವಾನೆದಾರ API ವೈರ್ಡ್ ಆಗಿದೆ, ಆದರೆ ಕೆಲವು`test.ping` ಅಲ್ಲದ ಈವೆಂಟ್ಗಳಿಗೆ ಉತ್ಪಾದನಾ ಕರೆ ಸೈಟ್ಗಳು ಇನ್ನೂ ಇಳಿಯುತ್ತಿವೆ. ನಿಮ್ಮ ಬಿಡುಗಡೆಯಲ್ಲಿ ಪ್ರಸ್ತುತ ಯಾವ ಮಾರ್ಗಗಳು ರವಾನೆದಾರರನ್ನು ಆಹ್ವಾನಿಸುತ್ತವೆ ಎಂಬುದನ್ನು ನೋಡಲು `grep dispatchEvent` ಪರಿಶೀಲಿಸಿ.

### `connection.auth_failed`

ದೃಢೀಕರಣ ವಿಫಲವಾದ ಪೂರೈಕೆದಾರರ ಪೂಲ್ನ ಒಂದು ಖಾತೆಯನ್ನು (ಸಂಪರ್ಕ) ಹೆಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ರೂಟರ್ ಇತರ ಖಾತೆಗಳಿಂದ ಕ್ಲೈಂಟ್ಗಳಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿರುವಾಗ ನಿರ್ವಾಹಕರು ಹಿಂತೆಗೆದುಕೊಂಡ ಲಾಗಿನ್ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳುತ್ತಾರೆ. ಎರಡು ಮೂಲಗಳು ಅದನ್ನು ಕಳುಹಿಸುತ್ತವೆ:

- `stage: "request"`: ಲೈವ್ ವಿನಂತಿಯು ಈ ಖಾತೆಗೆ 401/403 ದೃಢೀಕರಣದ ತೀರ್ಪನ್ನು ಪಡೆದುಕೊಂಡಿದೆ ಮತ್ತು ರೂಟರ್ ಚಲಿಸಿದೆ. ಪ್ರತಿ 10 ನಿಮಿಷಗಳಿಗೊಮ್ಮೆ ಪ್ರತಿ ಖಾತೆಗೆ ಹೆಚ್ಚೆಂದರೆ ಒಮ್ಮೆ. ಟೋಕನ್ ಅನ್ನು ಸಮಯಕ್ಕೆ ರಿಫ್ರೆಶ್ ಮಾಡಿದ ಮತ್ತು ಮರುಪ್ರಯತ್ನ ಯಶಸ್ವಿಯಾದ ವಿನಂತಿಯು ಏನನ್ನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.
- `needsReauth: true`: ಖಾತೆಯ ಸ್ಥಿತಿಯನ್ನು `expired` ಗೆ ಸರಿಸಲಾಗಿದೆ (ತಿರಸ್ಕರಿಸಿದ ರಿಫ್ರೆಶ್ ಟೋಕನ್, ಕಾಣೆಯಾದ ರಿಫ್ರೆಶ್ ಟೋಕನ್, ಹಿಂತೆಗೆದುಕೊಂಡ ಲಾಗಿನ್). ಪ್ರತಿ ಸಂಚಿಕೆಗೆ ಒಮ್ಮೆ ಕಳುಹಿಸಲಾಗಿದೆ, ಎಂದಿಗೂ ಕಡಿತಗೊಳಿಸಲಾಗಿಲ್ಲ; ಲೈವ್ ವಿನಂತಿಯು ಖಾತೆಯನ್ನು ನಿಲುಗಡೆ ಮಾಡಿದಾಗ `stage` `"request"` ಆಗಿದೆ ಮತ್ತು ಹಿನ್ನೆಲೆ ರಿಫ್ರೆಶ್ಗಳು ಮತ್ತು ಆರೋಗ್ಯ ತಪಾಸಣೆಗಾಗಿ `"refresh"`. ನಿವೃತ್ತ ಪೂರೈಕೆದಾರರು ವರದಿಯಾಗಿಲ್ಲ.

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

`account` ಎಂಬುದು ಸಂಪರ್ಕದ ಪ್ರದರ್ಶನದ ಹೆಸರು ಅಥವಾ ಅದರ ಮುಖವಾಡದ ಇಮೇಲ್ ಆಗಿದೆ. `code` ಒಂದು ಚಿಕ್ಕ ಯಂತ್ರ ಸಂಕೇತವಾಗಿದೆ (ಅಪ್ಸ್ಟ್ರೀಮ್ ದೋಷ ಕೋಡ್ ಅಥವಾ OmniRoute ನ ದೋಷ ವರ್ಗ); ಉಚಿತ ಪಠ್ಯವನ್ನು ಕೈಬಿಡಲಾಗಿದೆ. ಪೇಲೋಡ್ ಎಂದಿಗೂ ಟೋಕನ್ಗಳು, ರಿಫ್ರೆಶ್ ಟೋಕನ್ಗಳು ಅಥವಾ ಅಪ್ಸ್ಟ್ರೀಮ್ ಪ್ರತಿಕ್ರಿಯೆ ಕಾಯಗಳನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ.

`token.refresh_failed` ನಂತೆ, ಈ ಈವೆಂಟ್ `*` ಚಂದಾದಾರಿಕೆಯಿಂದ ಆವರಿಸಲ್ಪಟ್ಟಿಲ್ಲ: ವೆಬ್ಹೂಕ್ ತನ್ನ ಈವೆಂಟ್ ಪಟ್ಟಿಯನ್ನು `connection.auth_failed` ಎಂದು ಹೆಸರಿಸಿದಾಗ ಮಾತ್ರ ಅದನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ.

## ವಾಸ್ತುಶಿಲ್ಪ

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

ಕೆಲಸಗಾರನು Node.js ಸರ್ವರ್ನೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸುತ್ತಾನೆ ಮತ್ತು ಮರುಪ್ರಾರಂಭಿಸಿದ ನಂತರ ಬಾಕಿ ಇರುವ ವಿತರಣೆಗಳನ್ನು ಪುನರಾರಂಭಿಸುತ್ತಾನೆ. ಪ್ರತಿ ಸರತಿಯಲ್ಲಿರುವ ವಿತರಣೆಯು ಎಲ್ಲಾ ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಒಂದೇ `X-Webhook-Id` ಹೊಂದಿರುತ್ತದೆ. ರಿಸೀವರ್ ವಿನಂತಿಯನ್ನು ಸ್ವೀಕರಿಸಿದ ನಂತರ ಮರುಪ್ರಾರಂಭಿಸಿ ಮತ್ತು SQLite ರೆಕಾರ್ಡ್ ಮಾಡುವ ಮೊದಲು ಫಲಿತಾಂಶವು ನಕಲಿಗೆ ಕಾರಣವಾಗಬಹುದು. ರಿಸೀವರ್ಗಳು ನಕಲು ಮಾಡಲು ID ಅನ್ನು ಬಳಸಬಹುದು.

## HMAC ಸಹಿ ಮಾಡುವಿಕೆ

ವೆಬ್ಹುಕ್ `secret` ಹೊಂದಿರುವಾಗ, OmniRoute JSON ಬಾಡಿಗೆ ಸಹಿ ಮಾಡಿ ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> ಹೆಡರ್ ಹೆಸರುಗಳು `X-Webhook-*` ಪೂರ್ವಪ್ರತ್ಯಯವನ್ನು ಬಳಸುತ್ತವೆ (`X-OmniRoute-*` ಅಲ್ಲ). ಸಹಿಯ
> ಮೌಲ್ಯವು `sha256=<hex>` ಆಗಿದೆ — ಸಂಪೂರ್ಣ ಪೂರ್ವಪ್ರತ್ಯಯವನ್ನು ಪರಿಶೀಲಿಸಿ.

`createWebhook` ಅನ್ನು ಸೀಕ್ರೆಟ್ ಇಲ್ಲದೆ ಕರೆ ಮಾಡಿದರೆ, DB ಮಾಡ್ಯೂಲ್ ಒಂದನ್ನು
(`whsec_<48 hex>`) ರಚಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಡೀಫಾಲ್ಟ್ ಆಗಿ ಎಲ್ಲಾ ವೆಬ್ಹುಕ್ಗಳಿಗೆ ಸಹಿ ಮಾಡಲಾಗುತ್ತದೆ.

### ರಿಸೀವರ್ನಲ್ಲಿ ಪರಿಶೀಲಿಸುವುದು

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

ಯಾವುದೇ JSON ಪಾರ್ಸಿಂಗ್ ಮಾಡುವ ಮೊದಲು, ಯಾವಾಗಲೂ **ಕಚ್ಚಾ** ವಿನಂತಿ ಬಾಡಿ ವಿರುದ್ಧ ಪರಿಶೀಲಿಸಿ.

## ಮರುಪ್ರಯತ್ನಿಸಿ ಮತ್ತು ವೈಫಲ್ಯ ನೀತಿ

ಸರತಿಯಲ್ಲಿರುವ ವಿತರಣೆಗಳು ಈ ಕೆಳಗಿನ ನೀತಿಯನ್ನು ಬಳಸುತ್ತವೆ:

- ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೆ 10 ಸೆಕೆಂಡುಗಳ ಕಾಲಾವಧಿ (`AbortController`).
- HTTP 2xx ಯಶಸ್ಸು ಎಂದು ಪರಿಗಣಿಸುತ್ತದೆ.
- HTTP 4xx ಮತ್ತು ನಿರ್ಬಂಧಿಸಲಾದ ಗಮ್ಯಸ್ಥಾನಗಳು ಮರುಪ್ರಯತ್ನವಿಲ್ಲದೆ ವಿಫಲಗೊಳ್ಳುತ್ತವೆ. ಪ್ರತಿ ಹಾಪ್ನಲ್ಲಿ ಹೊರಹೋಗುವ URL ಗಾರ್ಡ್ನಿಂದ ಮರುನಿರ್ದೇಶನಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.
- HTTP 5xx ಮತ್ತು ನೆಟ್ವರ್ಕ್ ದೋಷಗಳನ್ನು ಘಾತೀಯ ಬ್ಯಾಕ್ಆಫ್ನೊಂದಿಗೆ ಮರುಪ್ರಯತ್ನಿಸಲಾಗಿದೆ: `2^attempt * 1000 ms` (1s, 2s, 4s).
- ನಾಲ್ಕು ಪ್ರಯತ್ನಗಳ ನಂತರ, ವಿತರಣೆಯು ವಿಫಲವಾಗಿದೆ ಎಂದು ದಾಖಲಿಸಲಾಗಿದೆ.
- ಪ್ರತಿ ವಿತರಣೆಯು `last_triggered_at`, `last_status` ನವೀಕರಿಸುತ್ತದೆ ಮತ್ತು ಮರುಹೊಂದಿಸುತ್ತದೆ ಅಥವಾ `failure_count` ಹೆಚ್ಚಿಸುತ್ತದೆ.
- `failure_count >= 10` ನೊಂದಿಗೆ ವೆಬ್ಹೂಕ್ ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತದೆ.

## ಡೇಟಾಬೇಸ್

ಟೇಬಲ್ `webhooks` (ವಲಸೆ `011_webhooks.sql`):

| ಅಂಕಣ                | ಟೈಪ್ ಮಾಡಿ | ಟಿಪ್ಪಣಿಗಳು                                         |
| ------------------- | --------- | -------------------------------------------------- |
| `id`                | TEXT PK   | UUID                                               |
| `url`               | TEXT      | ಗಮ್ಯಸ್ಥಾನ URL                                      |
| `events`            | TEXT      | JSON ಅರೇ; ಡೀಫಾಲ್ಟ್ `["*"]`                         |
| `secret`            | TEXT      | HMAC ರಹಸ್ಯ (ನೀಡದಿದ್ದಲ್ಲಿ ಸ್ವಯಂ-ರಚಿಸಲಾಗಿದೆ)         |
| `enabled`           | INT       | 0/1; 1 ಗೆ ಡಿಫಾಲ್ಟ್                                 |
| `description`       | TEXT      | ಐಚ್ಛಿಕ ಮಾನವ ಲೇಬಲ್                                  |
| `created_at`        | TEXT      | `datetime('now')`                                  |
| `last_triggered_at` | TEXT      | ಪ್ರತಿ ವಿತರಣಾ ಪ್ರಯತ್ನದಲ್ಲಿ ನವೀಕರಿಸಲಾಗಿದೆ            |
| `last_status`       | INT       | ಕೊನೆಯ ಪ್ರಯತ್ನದ HTTP ಸ್ಥಿತಿ (0 = ನೆಟ್ವರ್ಕ್)         |
| `failure_count`     | INT       | ಯಶಸ್ಸಿನ ಮೇಲೆ 0, ವೈಫಲ್ಯದಲ್ಲಿ + 1 ಗೆ ಮರುಹೊಂದಿಸುತ್ತದೆ |

ಡೆಲಿವರಿ ಇತಿಹಾಸವು ಡೆಡಿಕೇಟೆಡ್ `webhook_deliveries` ಟೇಬಲ್ನಲ್ಲಿ (ವಲಸೆ `069_webhook_deliveries.sql`) ನಿರಂತರವಾಗಿರುತ್ತದೆ, ವಿತರಣೆಯು ಅಂತಿಮ ಫಲಿತಾಂಶವನ್ನು ತಲುಪಿದಾಗ, `webhooks` ಸಾಲಿನಲ್ಲಿನ ಒಟ್ಟು ಕೌಂಟರ್ಗಳ ಜೊತೆಗೆ. `webhook_delivery_queue` ಟೇಬಲ್ ಬಾಕಿಯಿರುವ ಪೇಲೋಡ್ಗಳು, ಪ್ರಯತ್ನಗಳ ಎಣಿಕೆಗಳು ಮತ್ತು ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ ಮರುಪ್ರಯತ್ನ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ರೀತಿಯ ಮೆಟಾಡೇಟಾ (Slack / Discord / Telegram / ಕಸ್ಟಮ್ ಪೇಲೋಡ್ ಟ್ರಾನ್ಸ್ಫಾರ್ಮರ್ಗಳು) ಅನ್ನು `070_webhooks_kind_metadata.sql` ನಿಂದ ಸೇರಿಸಲಾಗಿದೆ.

## REST API

ಎಲ್ಲಾ endpointsಗಳಿಗೆ management auth (`requireManagementAuth`) ಅಗತ್ಯವಿದೆ.

| Endpoint                        | ವಿಧಾನ  | ವಿವರಣೆ                                       |
| ------------------------------- | ------ | -------------------------------------------- |
| `/api/webhooks`                 | GET    | webhooks ಪಟ್ಟಿ (secrets ಮರೆಮಾಡಲಾಗಿರುತ್ತವೆ)   |
| `/api/webhooks`                 | POST   | webhook ರಚಿಸಿ                                |
| `/api/webhooks/[id]`            | GET    | webhook ವಿವರ (ಸಂಪೂರ್ಣ secret)                |
| `/api/webhooks/[id]`            | PUT    | fields ನವೀಕರಿಸಿ                              |
| `/api/webhooks/[id]`            | DELETE | ತೆಗೆದುಹಾಕಿ                                   |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` ಅನ್ನು ಕಳುಹಿಸಿ (ಮರುಪ್ರಯತ್ನಗಳಿಲ್ಲ) |
| `/api/webhooks/[id]/deliveries` | GET    | ಒಂದು webhookಗಾಗಿ ಇತ್ತೀಚಿನ ವಿತರಣಾ ಪ್ರಯತ್ನಗಳು  |
| `/api/webhooks/validate-url`    | POST   | ಪೂರ್ವ-ವಿನಂತಿ URL ಮೌಲ್ಯಮಾಪನ (SSRF ರಕ್ಷಣೆ)     |

ಪಟ್ಟಿ ಪುಟಗಳಲ್ಲಿ secret ಸೋರಿಕೆಯಾಗುವುದನ್ನು ತಪ್ಪಿಸಲು `GET /api/webhooks` ಅದನ್ನು
`<first 10 chars>...` ರೂಪದಲ್ಲಿ ಮರೆಮಾಡುತ್ತದೆ. ನಿಮಗೆ ನಿಜವಾಗಿಯೂ secret ಅಗತ್ಯವಿದ್ದಾಗ `[id]` GET ಅನ್ನು ಬಳಸಿ.

### webhook ರಚಿಸಿ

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

`secret` ಅನ್ನು ಬಿಟ್ಟಿದ್ದರೆ, server ಒಂದು `whsec_<hex>` secret ಅನ್ನು ರಚಿಸಿ
responseನಲ್ಲಿ ಅದನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.

### webhook ಪರೀಕ್ಷಿಸಿ

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಯಾವುದೇ ಮರುಪ್ರಯತ್ನಗಳನ್ನು ಮಾಡಲಾಗುವುದಿಲ್ಲ — receiver payload ಮತ್ತು signature ಅನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆಯೇ ಎಂಬುದನ್ನು ತ್ವರಿತವಾಗಿ ಪರಿಶೀಲಿಸಲು ಇದು ಉಪಯುಕ್ತವಾಗಿದೆ.

## ಡ್ಯಾಶ್ಬೋರ್ಡ್

`/dashboard/webhooks` ನಲ್ಲಿರುವ ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಪುಟವು (ನೋಡಿ
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) ಈ ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ:

- ಈವೆಂಟ್ ಆಯ್ಕೆಕಾರದೊಂದಿಗೆ ವೆಬ್ಹುಕ್ಗಳನ್ನು ರಚಿಸುವುದು/ತಿದ್ದುಪಡಿ ಮಾಡುವುದು
- `enabled`, `failure_count`, ಮತ್ತು `last_status` ಆಧರಿಸಿದ ಸ್ಥಿತಿ ಸೂಚಕ (ಸಕ್ರಿಯ / ನಿಷ್ಕ್ರಿಯ / ದೋಷಪೂರಿತ)
- ಒಂದೇ ಕ್ಲಿಕ್ನಲ್ಲಿ ಪರೀಕ್ಷಾ ವಿತರಣೆ
- ಹಸ್ತಚಾಲಿತ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ/ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವಿಕೆ ಟಾಗಲ್

## ಪೇಲೋಡ್ ಉದಾಹರಣೆಗಳು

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

`test.ping` ಅಲ್ಲದ ಈವೆಂಟ್ಗಳ ಕ್ಷೇತ್ರ ರಚನೆಗಳನ್ನು ಅವುಗಳನ್ನು ಹೊರಸೂಸುವ ಕರೆ ಸ್ಥಳಗಳು
ವ್ಯಾಖ್ಯಾನಿಸುತ್ತವೆ; `data` ಆಬ್ಜೆಕ್ಟ್ ಅನ್ನು ಮುಂಬರುವ ಬದಲಾವಣೆಗಳೊಂದಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವಂತೆ ಪರಿಗಣಿಸಿ (ಕ್ಷೇತ್ರಗಳನ್ನು ಸೇರಿಸಿ, ಅವುಗಳ
ಅನುಪಸ್ಥಿತಿಯನ್ನು ಅವಲಂಬಿಸಬೇಡಿ).

## ಉತ್ತಮ ಅಭ್ಯಾಸಗಳು

- **ಪ್ರತಿ ವಿತರಣೆಯಲ್ಲೂ ಸಹಿಯನ್ನು ಪರಿಶೀಲಿಸಿ** — ಕಚ್ಚಾ ಬಾಡಿಯ ವಿರುದ್ಧ ಪರಿಶೀಲಿಸುವುದರಿಂದ
  ನಿಮ್ಮ ವೆಬ್ಹುಕ್ URL ಅನ್ನು ಊಹಿಸುವ ಯಾರಾದರೂ ಕಳುಹಿಸಬಹುದಾದ ನಕಲಿ POST ವಿನಂತಿಗಳನ್ನು ತಡೆಯಬಹುದು.
- **~5 ಸೆಕೆಂಡುಗಳೊಳಗೆ 2xx ಪ್ರತಿಕ್ರಿಯಿಸಿ** — ಡಿಸ್ಪ್ಯಾಚರ್ 10 s ನಲ್ಲಿ ಸಮಯ ಮೀರುತ್ತದೆ. ನಿಧಾನಗತಿಯ
  ಸ್ವೀಕರಿಸುವವರು ಮರುಪ್ರಯತ್ನಗಳನ್ನು ಬಳಸಿಕೊಳ್ಳುತ್ತಾರೆ ಮತ್ತು `failure_count` ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತಾರೆ.
- **ಹ್ಯಾಂಡ್ಲರ್ಗಳನ್ನು ಐಡೆಂಪೊಟೆಂಟ್ ಆಗಿ ಮಾಡಿ** — ಮರುಪ್ರಯತ್ನಗಳು ಮತ್ತು ಕನಿಷ್ಠ-ಒಮ್ಮೆ ವಿತರಣೆ ಸೆಮ್ಯಾಂಟಿಕ್ಸ್ನಿಂದಾಗಿ
  ನಕಲುಗಳು ಸಂಭವಿಸಬಹುದು.
- **ಅಗತ್ಯವಿರುವಷ್ಟಕ್ಕೆ ಮಾತ್ರ ಚಂದಾದಾರರಾಗಿ** — ನೀವು ನಿಜವಾಗಿಯೂ ಬಳಸುವ ಈವೆಂಟ್ಗಳನ್ನು ಮಾತ್ರ ಪಟ್ಟಿ ಮಾಡಿ; `"*"` ನೀವು
  ನಿಯಂತ್ರಿಸದ ಸ್ವೀಕರಿಸುವವರ ವೆಚ್ಚವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.
- **`failure_count` ಅನ್ನು ಗಮನಿಸಿ** — ಸತತ 10 ವೈಫಲ್ಯಗಳಾದಾಗ ಎಂಡ್ಪಾಯಿಂಟ್ಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಷ್ಕ್ರಿಯಗೊಳ್ಳುತ್ತವೆ;
  ಸ್ವೀಕರಿಸುವವರ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿದ ನಂತರ `enabled: true` ಜೊತೆಗೆ `PUT /api/webhooks/[id]` ಅನ್ನು ಕರೆಯುವ ಮೂಲಕ ಮರುಹೊಂದಿಸಿ.
- **ಸೀಕ್ರೆಟ್ಗಳನ್ನು ನಿಯತಕಾಲಿಕವಾಗಿ ಬದಲಾಯಿಸಿ** — ಹೊಸ `secret` ಅನ್ನು `PUT` ಮಾಡಿ, ಹೊಸ ಮೌಲ್ಯವನ್ನು
  ಸ್ವೀಕರಿಸುವವರಿಗೆ ಡಿಪ್ಲಾಯ್ ಮಾಡಿ ಮತ್ತು ಪರೀಕ್ಷಾ ಎಂಡ್ಪಾಯಿಂಟ್ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.

## ಇದನ್ನೂ ನೋಡಿ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ಸಂಪೂರ್ಣ ನಿರ್ವಹಣಾ API ವ್ಯಾಪ್ತಿ
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` ಮೂಲಕ ಗೋಚರಿಸುವ ಪೂರೈಕೆದಾರರ ವೈಫಲ್ಯಗಳ ಹಿಂದಿನ ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್ / ಕೂಲ್ಡೌನ್
  ಸೆಮ್ಯಾಂಟಿಕ್ಸ್
- ಮೂಲ: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
