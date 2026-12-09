# Resilience Guide (ಕನ್ನಡ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ಮೂರು ವಿಭಿನ್ನ ಆದರೆ ಸಂಬಂಧಿತ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ಕಾರ್ಯವಿಧಾನಗಳನ್ನು ಹೊಂದಿದೆ. ಪ್ರತಿಯೊಂದಕ್ಕೂ ವಿಭಿನ್ನ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಉದ್ದೇಶವಿದೆ. ರೂಟಿಂಗ್ ನಡವಳಿಕೆಯನ್ನು ಡೀಬಗ್ ಮಾಡುವಾಗ ಅವುಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಇರಿಸಿ.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ಮೂಲ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ಟಾಗಲ್ಗಳಿಗೆ Env-vs-ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಪ್ರಾಶಸ್ತ್ಯ.** ಆಯ್ಕೆಯ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವವು ಪರಿಸರದಿಂದ — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ಅನ್ನು ಟಾಗಲ್ ಮಾಡುತ್ತದೆ _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) ಅನ್ನು ಮಾತ್ರ ಪೂರೈಸುತ್ತದೆ. ಒಂದು ಬೂಲಿಯನ್ `resilienceSettings` (ಡ್ಯಾಶ್ಬೋರ್ಡ್ →** ಸೆಟ್ಟಿಂಗ್ಗಳು → ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ** / `PATCH /api/resilience`, `key_value` ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ ) env ಮೌಲ್ಯದ ಮೇಲೆ ಗೆಲ್ಲುತ್ತದೆ: ಸಾಮಾನ್ಯೀಕರಣವು (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ಒಂದು ಅಸ್ತಿತ್ವದಲ್ಲಿದ್ದಾಗ ಸಂಗ್ರಹಿಸಲಾದ ಬೂಲಿಯನ್ ಅನ್ನು ಇರಿಸುತ್ತದೆ. ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಈಗಾಗಲೇ `false` ಉಳಿಸಿರುವ ನಿಯೋಜನೆಯಲ್ಲಿ ಅಂತಹ env var ಅನ್ನು `true` ಗೆ ಹೊಂದಿಸುವುದರಿಂದ ಏನನ್ನೂ ಬದಲಾಯಿಸುವುದಿಲ್ಲ — ಟಾಗಲ್ ಅನ್ನು ಫ್ಲಿಪ್ ಇನ್ ಮಾಡಿ** ಸೆಟ್ಟಿಂಗ್ಗಳು → ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ** (ಅಥವಾ ಸಂಗ್ರಹಿಸಿದ ಕ್ಷೇತ್ರವನ್ನು ತೆರವುಗೊಳಿಸಿ) ಬದಲಿಗೆ.

## 1. ಪೂರೈಕೆದಾರ ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್

**ವ್ಯಾಪ್ತಿ:** ಸಂಪೂರ್ಣ ಪೂರೈಕೆದಾರರು (ಉದಾ, `glm`, `openai`, `anthropic`).

**ಉದ್ದೇಶ:** upstream/service ಮಟ್ಟದಲ್ಲಿ ಪದೇ ಪದೇ ವಿಫಲಗೊಳ್ಳುತ್ತಿರುವ ಪೂರೈಕೆದಾರರಿಗೆ ಟ್ರಾಫಿಕ್ ಕಳುಹಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ.

**ಅನುಷ್ಠಾನ:**

- ಕೋರ್ ವರ್ಗ: `src/shared/utils/circuitBreaker.ts`
- ವೈರಿಂಗ್: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- ಸ್ಥಿತಿ API: `GET /api/monitoring/health`
- API ಮರುಹೊಂದಿಸಿ : `POST /api/resilience/reset`
- ಹೊದಿಕೆಗಳು: `open-sse/services/accountFallback.ts`
- DB ಟೇಬಲ್: `domain_circuit_breakers`

**ರಾಜ್ಯಗಳು:**

- `CLOSED` — ಸಾಮಾನ್ಯ ಸಂಚಾರವನ್ನು ಅನುಮತಿಸಲಾಗಿದೆ
- `DEGRADED` — ಸಂಚಾರವನ್ನು ಇನ್ನೂ ಅನುಮತಿಸಲಾಗಿದೆ, ಆದರೆ ಉನ್ನತ ಪೂರೈಕೆದಾರರ ವೈಫಲ್ಯಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ; ಸಾಕಷ್ಟು ಯಶಸ್ಸಿನ ಮೇಲೆ, ಮಾನ್ಯವಾದ ಸಂಪರ್ಕ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅಥವಾ ಹೊಸ ವೈಫಲ್ಯವಿಲ್ಲದೆ ಕೊನೆಯ ವೈಫಲ್ಯದ ರೀತಿಯ (ಅದರ `cooldownByKind` ಮೌಲ್ಯ, ಬೇರೆ `resetTimeout`, × `maxBackoffMultiplier`, ಕನಿಷ್ಠ ಒಂದು ಕೂಲ್ಡೌನ್) ದೀರ್ಘಾವಧಿಯ `OPEN` ಹೋಲ್ಡ್ ನಂತರ `CLOSED` ಗೆ ಹಿಂತಿರುಗುತ್ತದೆ
- `OPEN` — ಪೂರೈಕೆದಾರರನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ; ಕಾಂಬೊ ರೂಟಿಂಗ್ ಅದನ್ನು ಬಿಟ್ಟುಬಿಡುತ್ತದೆ
- `HALF_OPEN` — ಮರುಹೊಂದಿಸುವ ಸಮಯ ಮೀರಿದೆ; ತನಿಖೆ ವಿನಂತಿಯನ್ನು ಅನುಮತಿಸಲಾಗಿದೆ

**ಕಾನ್ಫಿಗರ್ ಮಾಡಬಹುದಾದ ಡೀಫಾಲ್ಟ್ಗಳು (`open-sse/config/constants.ts`, ಡ್ಯಾಶ್ಬೋರ್ಡ್ → ಸೆಟ್ಟಿಂಗ್ಗಳು → ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವದಲ್ಲಿ ಬಹಿರಂಗಪಡಿಸಲಾಗಿದೆ):**

| ವರ್ಗ   | ನಲ್ಲಿ ಕೆಳಮಟ್ಟಕ್ಕಿಳಿದಿದೆ | ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ | ಕಾಲಾವಧಿಯನ್ನು ಮರುಹೊಂದಿಸಿ |
| ------ | ----------------------- | ----------------- | ----------------------- |
| OAuth  | 5 ವೈಫಲ್ಯಗಳು             | 8 ವೈಫಲ್ಯಗಳು       | 60 ಸೆ                   |
| API-ಕೀ | 7 ವೈಫಲ್ಯಗಳು             | 12 ವೈಫಲ್ಯಗಳು      | 30 ಸೆ                   |

ಪೂರೈಕೆದಾರರು `DEGRADED` ಪ್ರವೇಶಿಸಿದಾಗ `degradationThreshold` ನಿಯಂತ್ರಿಸುತ್ತದೆ; `failureThreshold` ತೆರೆದಾಗ ಮತ್ತು ಬಿಟ್ಟುಹೋದಾಗ ನಿಯಂತ್ರಿಸುತ್ತದೆ. `PROVIDER_PROFILES.local` (2 ವೈಫಲ್ಯಗಳು / 15 ಸೆ) ಅನ್ನು `open-sse/config/constants.ts` ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿದೆ ಆದರೆ** ಇನ್ನೂ ತಂತಿ ಹಾಕಿಲ್ಲ** : `getProviderCategory()` ಕೇವಲ `oauth` ಅಥವಾ `apikey` ಹಿಂದಿರುಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ಥಳೀಯ ಪೂರೈಕೆದಾರರು OAuth ಅಥವಾ API-ಕೀ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಬಳಸುತ್ತಾರೆ.

**ಟ್ರಿಪ್ ಕೋಡ್ಗಳು:** ಕೇವಲ ಪೂರೈಕೆದಾರರ ಮಟ್ಟದ ಸ್ಥಿತಿಗಳು `[408, 500, 502, 503, 504]`. ಖಾತೆ ಮಟ್ಟದ ದೋಷಗಳಿಗಾಗಿ NOT ಟ್ರಿಪ್ ಮಾಡಿ (ಹೆಚ್ಚಿನ 401/403/429 — ಅವು ಕೂಲ್ಡೌನ್ ಅಥವಾ ಲಾಕ್ಔಟ್ಗೆ ಸೇರಿವೆ).

**ಸೋಮಾರಿಯಾದ ಚೇತರಿಕೆ:** `OPEN` ಅವಧಿ ಮುಗಿದಾಗ, `getStatus()`, `canExecute()`, `getRetryAfterMs()` ಸ್ಥಿತಿಯನ್ನು `HALF_OPEN` ಗೆ ರಿಫ್ರೆಶ್ ಮಾಡಿ. ಅದೇ ಓದುವಿಕೆಗಳು (ಮತ್ತು ಮುಂದಿನ ವೈಫಲ್ಯ) ಹಳೆಯ `DEGRADED` ಅನ್ನು ಮತ್ತೆ `CLOSED` ಗೆ ಕೊಳೆಯುತ್ತದೆ. ಯಾವುದೇ ಹಿನ್ನೆಲೆ ಟೈಮರ್ ಅಗತ್ಯವಿಲ್ಲ.

---

### ಆಯ್ಕೆಯ ಜಾಗತಿಕ ಪೂರೈಕೆದಾರ ಕೂಲ್ಡೌನ್ (ವಿಂಡೋ ಗೇಟ್)

ನಾಲ್ಕನೆಯದು,** ಆಯ್ಕೆ** ಪದರ (`PROVIDER_COOLDOWN_ENABLED`, ಡೀಫಾಲ್ಟ್** ಆಫ್** ) `open-sse/services/providerCooldownTracker.ts` ನಲ್ಲಿ ವಿಫಲವಾದ ಪೂರೈಕೆದಾರರ ಕ್ರಾಸ್-ಕೋರಿಕೆ ಮೆಮೊರಿಯನ್ನು ಇರಿಸುತ್ತದೆ, ಕಾಂಬೊ ಗುರಿ ರೆಸಲ್ಯೂಶನ್ ಮೂಲಕ ಸಮಾಲೋಚಿಸಲ್ಪಡುತ್ತದೆ ಆದ್ದರಿಂದ ಸತತ ಕಾಂಬೊ ವಿನಂತಿಗಳು ವಿಫಲವಾದ ಪೂರೈಕೆದಾರರನ್ನು ಮರು-ನಡೆಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ. ಪೂರೈಕೆದಾರ-ಹಂತದ ನಮೂದುಗಳು `PROVIDER_PROFILES` ವಿಂಡೋ ಗೇಟ್ ಅನ್ನು ಗೌರವಿಸುತ್ತವೆ:

| ಪ್ರೊಫೈಲ್ | ನಂತರ ಪ್ರವಾಸಗಳು (`providerFailureThreshold`) | ಒಳಗೆ (`providerFailureWindowMs`) | (`providerCooldownMs`) ಗಾಗಿ ತಂಪಾಗುತ್ತದೆ |
| -------- | ------------------------------------------: | -------------------------------: | --------------------------------------: |
| OAuth    |                                        `10` |                          `15min` |                                  `5min` |
| API ಕೀ   |                                        `15` |                          `30min` |                                 `10min` |

ಥ್ರೆಶೋಲ್ಡ್ನ ಕೆಳಗೆ ಒದಗಿಸುವವರು ಇದ್ದಾರೆ** ಅಲ್ಲ** ಕೂಲಿಂಗ್ ಎಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ; ಯಶಸ್ಸು ಕಿಟಕಿಯನ್ನು ತೆರವುಗೊಳಿಸುತ್ತದೆ. ಸಂಪರ್ಕ-ಮಟ್ಟದ ನಮೂದುಗಳು (`provider:connectionId`) ಬದಲಿಗೆ ಘಾತೀಯ `minRetryCooldownMs → maxRetryCooldownMs` ಬ್ಯಾಕ್ಆಫ್ ಅನ್ನು ಇರಿಸುತ್ತವೆ. ಅತಿಕ್ರಮಿಸುತ್ತದೆ: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. ರಿಗ್ರೆಷನ್ ಗಾರ್ಡ್: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್

**ವ್ಯಾಪ್ತಿ:** ಏಕ ಪೂರೈಕೆದಾರ connection/account/key.

**ಉದ್ದೇಶ:** ಒಂದೇ ಪೂರೈಕೆದಾರರ ಇತರ ಸಂಪರ್ಕಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿರುವಾಗ ಒಂದು ಕೆಟ್ಟ ಕೀಲಿಯನ್ನು ಬಿಟ್ಟುಬಿಡಿ.

**ಅನುಷ್ಠಾನ:**

- ಅಲಭ್ಯವೆಂದು ಗುರುತಿಸಿ: `src/sse/services/auth.ts::markAccountUnavailable()`
- ಆಯ್ಕೆ: ಅದೇ ಕಡತದಲ್ಲಿ `getProviderCredentials*`
- ಕೂಲ್ಡೌನ್ ಕ್ಯಾಲ್ಕ್: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ಸೆಟ್ಟಿಂಗ್ಗಳು: `src/lib/resilience/settings.ts`

**ಪ್ರತಿ ಸಂಪರ್ಕಕ್ಕೆ ಕ್ಷೇತ್ರಗಳು:**

- ಕೂಲ್ಡೌನ್ ಅವಧಿ ಮುಗಿಯುವವರೆಗೆ`rateLimitedUntil` — ಟೈಮ್ಸ್ಟ್ಯಾಂಪ್
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ಘಾತೀಯ ಬ್ಯಾಕ್ಆಫ್ ಕೌಂಟರ್

**ಡೀಫಾಲ್ಟ್ ಕೂಲ್ಡೌನ್ಗಳು:**

- OAuth ಬೇಸ್: 5 ಸೆ
- API-ಕೀ ಬೇಸ್: 3 ಸೆ
- API-ಕೀ 429: ಅಪ್ಸ್ಟ್ರೀಮ್ `Retry-After`/ headers/parseable ಮರುಹೊಂದಿಸುವ ಪಠ್ಯವನ್ನು ಮರುಹೊಂದಿಸಲು ಆದ್ಯತೆ ನೀಡುತ್ತದೆ
- ಬ್ಯಾಕ್ಆಫ್: `baseCooldownMs * 2 ** failureIndex`

**ಪ್ರತಿ ಪೂರೈಕೆದಾರರ ಮರುಪ್ರಯತ್ನ ವಿಳಂಬ.** ಒದಗಿಸುವವರ ವಿವರ ಪುಟವು a** ವಿಳಂಬವನ್ನು ಮರುಪ್ರಯತ್ನಿಸಿ** ಆಯ್ಕೆಮಾಡಿ (ಸ್ವಯಂ, 15 ಸೆ ವರೆಗೆ 1ಗಂ). ಇದು `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` ಮೂಲಕ) ಉಳಿಸುತ್ತದೆ. ದರ-ಮಿತಿ ದೋಷವು ಅಪ್ಸ್ಟ್ರೀಮ್ ಮರುಪ್ರಯತ್ನದ ಸುಳಿವು ಹೊಂದಿಲ್ಲದಿದ್ದರೆ, ಆ ಮೌಲ್ಯವು ಪೂರೈಕೆದಾರರಿಗೆ ಸ್ಕೇಲ್ಡ್ ಬ್ಯಾಕ್ಆಫ್ ಅನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ ಮತ್ತು `backoffLevel` 0 (`open-sse/services/rotationConfig.ts::overrideFor`) ಗೆ ಮರುಹೊಂದಿಸುತ್ತದೆ. ದರ-ಸೀಮಿತ ದೋಷಕ್ಕೆ ಆದ್ಯತೆ, ಮೊದಲು ಅತ್ಯಧಿಕ: ಅಪ್ಸ್ಟ್ರೀಮ್ ಮರುಪ್ರಯತ್ನದ ಸುಳಿವು, ನಂತರ ಪ್ರತಿ-ಸಂಪರ್ಕಕ್ಕೆ `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, ನಂತರ ಪ್ರತಿ-ಒದಗಿಸುವವರ ಮರುಪ್ರಯತ್ನ ವಿಳಂಬ, ನಂತರ env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, ನಂತರ ಸ್ಕೇಲ್ಡ್ ಬ್ಯಾಕ್ಆಫ್. ಸ್ವಯಂ ಕ್ಷೇತ್ರವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ. ಇದು ದರ-ಮಿತಿ ಕಾರಣವನ್ನು ಮಾತ್ರ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ, ಎಂದಿಗೂ ಟರ್ಮಿನಲ್ ಸ್ಟೇಟ್ಸ್.

**ಪ್ರತಿ ಪೂರೈಕೆದಾರರಿಗೆ ಆಂತರಿಕ `Retry-After` ಸೀಲಿಂಗ್.** ಐಚ್ಛಿಕ `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (ಪೂರ್ಣಾಂಕ, 1–2592000, `PATCH /api/resilience`, ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಖಾಲಿ) ಒಂದು NEW ಆಂತರಿಕ ಕಾಯುವಿಕೆಯನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ, ಅದು ಅಪ್ಸ್ಟ್ರೀಮ್ `Retry-After` ಹೆಡರ್ನಿಂದ ಬರುತ್ತದೆ: `checkFallbackError()` ನಲ್ಲಿನ connection/model ಕೂಲ್ಡೌನ್, ಸ್ಟ್ರೀಮಿಂಗ್ ಮತ್ತು ಸ್ಟ್ರೀಮಿಂಗ್ ಅಲ್ಲದ ದೋಷ ಮಾರ್ಗಗಳಿಂದ ಓದಲಾದ ಆಂತರಿಕ ಕಾಯುವಿಕೆ (`internalRetryAfterMs` Codex pause ಕೂಲ್ಡೌನ್). ಇದು `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) ಎಂದು ಪರಿಣಾಮಕಾರಿ ಪ್ರೊಫೈಲ್ನಲ್ಲಿ ಪರಿಹರಿಸುತ್ತದೆ. ನಿಯಮಗಳು:

- ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು ಉಳಿಸಿದ ನಂತರ ರಚಿಸಲಾದ ಕಾಯುವಿಕೆಗಳನ್ನು ಮಾತ್ರ ಮುಚ್ಚಲಾಗುತ್ತದೆ; ಈಗಾಗಲೇ ಸಂಗ್ರಹಿಸಲಾದ ಕೂಲ್ಡೌನ್ಗಳು ಅವುಗಳ ಮೂಲ ಸಮಯದಲ್ಲಿ ಮುಕ್ತಾಯಗೊಳ್ಳುತ್ತವೆ.
- ಸೀಲಿಂಗ್ ಸೆಟ್ನೊಂದಿಗೆ, `Retry-After` ಅನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಓದಲಾಗುತ್ತದೆ: ಧನಾತ್ಮಕ ಸಂಪೂರ್ಣ ಸೆಕೆಂಡುಗಳು ಅಥವಾ ಭವಿಷ್ಯದ HTTP ದಿನಾಂಕ. `60junk`, `-1`, `0`, `1.5` ಮತ್ತು ಅವಧಿ ಮೀರಿದ ದಿನಾಂಕಗಳನ್ನು ತಿರಸ್ಕರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮಾನ್ಯವಾದ `X-RateLimit-Reset` ನಂತರ ಅದರ ಮೂಲ ಅವಧಿಯೊಂದಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ (ಅದನ್ನು ಎಂದಿಗೂ ಮುಚ್ಚಲಾಗುವುದಿಲ್ಲ).
- ಸ್ಪಷ್ಟ ನಿಯಮ ಕೂಲ್ಡೌನ್ಗಳು, ದೈನಂದಿನ (TPD), ಸಾಪ್ತಾಹಿಕ ಮತ್ತು ಸೆಷನ್ ಕೋಟಾ ಪಥಗಳು, ದೇಹ/`RetryInfo` ಸುಳಿವುಗಳು ಮತ್ತು ಸಿಂಥೆಟಿಕ್ ಗೇಟ್ವೇ ಮರುಸ್ಥಾಪನೆಯು ತಮ್ಮದೇ ಆದ ಗಡುವನ್ನು ಇರಿಸುತ್ತದೆ.
- ಕ್ಲೈಂಟ್ಗಳಿಗೆ ಮರಳಿ ಕಳುಹಿಸಲಾದ `Retry-After` ಈ ಸೆಟ್ಟಿಂಗ್ನಿಂದ, ಮೌಲ್ಯದೊಂದಿಗೆ ಅಥವಾ ಇಲ್ಲದೆ, ಸ್ಟ್ರೀಮಿಂಗ್ ಮತ್ತು ಸ್ಟ್ರೀಮಿಂಗ್-ಅಲ್ಲದ ದೋಷಗಳಲ್ಲಿ ಸಮಾನವಾಗಿ ಮುಚ್ಚಲ್ಪಟ್ಟಿಲ್ಲ: ಇದು ಅಪ್ಸ್ಟ್ರೀಮ್ ಕಳುಹಿಸಿದಂತೆ ಇರುತ್ತದೆ, `CLIENT_RETRY_AFTER_MAX_SECONDS` ಗೆ ಮಾತ್ರ ಒಳಪಟ್ಟಿರುತ್ತದೆ.
- ಯಾವುದೇ ಮೌಲ್ಯವಿಲ್ಲದ ಪೂರೈಕೆದಾರರು ಹಿಂದಿನ ನಡವಳಿಕೆಯನ್ನು ನಿಖರವಾಗಿ ಇರಿಸುತ್ತಾರೆ. ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯ ಧ್ವಜವಿಲ್ಲ.

**ಗುಡುಗು-ವಿರೋಧಿ ಹಿಂಡಿನ ಕಾವಲು:** ಕೂಲ್ಡೌನ್ ಅಥವಾ ಡಬಲ್-ಇನ್ಕ್ರಿಮೆಂಟಿಂಗ್ `backoffLevel` ನಿಂದ ಏಕಕಾಲೀನ ವೈಫಲ್ಯಗಳನ್ನು ತಡೆಯುತ್ತದೆ.

**ಕನ್ಕರೆನ್ಸಿ-ಮಿತಿ 429ಗಳು ಬ್ಯಾಕ್ಆಫ್ ಲ್ಯಾಡರ್ ಅನ್ನು ಹತ್ತುವುದಿಲ್ಲ.** ದೇಹವು ಏಕಕಾಲಿಕ ಮಿತಿಯನ್ನು ವರದಿ ಮಾಡುವ `429` ("ಹಲವು ಏಕಕಾಲಿಕ ವಿನಂತಿಗಳು", "ಸಮಾಂತರ ಮಿತಿ", "ಸಮಾನಾಂತರ ವಿನಂತಿ ಮಿತಿ", GLM `并发数过高`) ಎಂದರೆ ಖಾತೆಯು ಆರೋಗ್ಯಕರವಾಗಿದೆ ಆದರೆ ಕಾರ್ಯನಿರತವಾಗಿದೆ. `checkFallbackError()` ಕಾರಣ `concurrency_limited` ಹಿಂತಿರುಗಿಸುತ್ತದೆ: ಈಗ ಮುಂದಿನ ಸಂಪರ್ಕಕ್ಕೆ ವಿಫಲವಾಗಿದೆ, ಸ್ಥಿರವಾದ `CONCURRENCY_LIMIT_COOLDOWN_MS` (1 ಸೆ) ಅಥವಾ ಅಪ್ಸ್ಟ್ರೀಮ್ ಮರುಪ್ರಯತ್ನದ ಸುಳಿವುಗಾಗಿ ಇದನ್ನು ತಂಪಾಗಿಸಿ, `backoffLevel` ಬದಲಾಗದೆ ಇರಿಸಿ ಮತ್ತು `skipProviderBreaker` ಹೊಂದಿಸಿ. ಸ್ಪಷ್ಟವಾದ ಕೋಟಾ ದೇಹವು ಇನ್ನೂ ಗೆಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋಟಾ ಮಾದರಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ದೇಹವು ಕೋಟಾ ತೀರ್ಪಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ಪತ್ತೆ: `looksLikeConcurrencyLimit()` ರಲ್ಲಿ `src/shared/utils/classify429.ts`; ತೀರ್ಪು: `open-sse/services/accountFallback/concurrencyLimit429.ts` `classify429()` (ಬ್ರೇಕರ್ನ `FailureKind`) ಬದಲಾಗಿಲ್ಲ ಮತ್ತು ಈ ಕಾಯಗಳಿಗೆ `rate_limit` ಇನ್ನೂ ಓದುತ್ತದೆ.

**ಸ್ಟ್ರೀಮ್ ವಿಷಯ ಮಳಿಗೆಗಳು ಖಾತೆಯನ್ನು ತಂಪಾಗಿಸುವುದಿಲ್ಲ.** ಕಂಟೆಂಟ್-ಸ್ಟಾಲ್ ವಾಚ್ಡಾಗ್ (`open-sse/utils/streamHandler.ts`) ಯಾವುದೇ ಮಾದರಿಯ ಔಟ್ಪುಟ್ ಅನ್ನು ಸಮಯಕ್ಕೆ ಕಳುಹಿಸದ ಸ್ಟ್ರೀಮ್ನಲ್ಲಿ ಬಿಟ್ಟುಕೊಟ್ಟಾಗ, `markAccountUnavailable()` ಸಂಪರ್ಕದಲ್ಲಿ ದೋಷವನ್ನು ದಾಖಲಿಸುತ್ತದೆ ಆದರೆ ಯಾವುದೇ ಕೂಲ್ಡೌನ್ ಅನ್ನು ಹೊಂದಿಸುವುದಿಲ್ಲ: ಸ್ಟಾಲ್ ಆ ವಿನಂತಿಗೆ ಸೇರಿದೆ, ಇನ್ನೂ ಯಾವುದೇ ಔಟ್ಪುಟ್ ಇಲ್ಲದ ದೀರ್ಘ ತಾರ್ಕಿಕ ತಿರುವು. ನಿರ್ವಾಹಕರು `resilienceSettings.streamStallCooldown.enabled` (ಡೀಫಾಲ್ಟ್ `false`) ನೊಂದಿಗೆ ಮತ್ತೆ ಆಯ್ಕೆ ಮಾಡಬಹುದು.

**`p2c` ಖಾತೆಯ ಆಯ್ಕೆಗಾಗಿ ಆಪ್ಟ್-ಇನ್ ಲೇಟೆನ್ಸಿ ಸಿಗ್ನಲ್.** ಪ್ರತಿ ಕಳುಹಿಸಲಾದ ಪ್ರಯತ್ನವು ಅದರ ಸಮಯದಿಂದ ಮೊದಲ ಬೈಟ್ ಮತ್ತು ಪ್ರತಿ ಸಂಪರ್ಕಕ್ಕೆ (ಮತ್ತು ಪ್ರತಿ ಸಂಪರ್ಕ + ಮಾದರಿ) ಫಲಿತಾಂಶವನ್ನು ಇನ್-ಮೆಮೊರಿ ರೋಲಿಂಗ್ ವಿಂಡೋದಲ್ಲಿ ದಾಖಲಿಸುತ್ತದೆ: ಕೊನೆಯ 20 ಮಾದರಿಗಳು 15 ನಿಮಿಷಗಳಲ್ಲಿ (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` ನಿಂದ `src/sse/handlers/chatHelpers.ts` ನಲ್ಲಿ ದಾಖಲಿಸಲಾಗಿದೆ). `resilienceSettings.p2cLatency.weight` `0` ಗಿಂತ ಹೆಚ್ಚಿರುವಾಗ (ಶ್ರೇಣಿ 0-20, ಡೀಫಾಲ್ಟ್ `0` = ಆಫ್), `src/sse/services/auth.ts` ನಲ್ಲಿ `compareP2CConnections()` ಜೋಡಿಯ ಪ್ರತಿ ಅಭ್ಯರ್ಥಿಗೆ `weight` ಅಂಕಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ. ಅದರಲ್ಲಿ ಅರ್ಧದಷ್ಟು ಲೇಟೆನ್ಸಿಯಿಂದ ವೇಗವಾದ ಅಭ್ಯರ್ಥಿಗೆ ಅನುಪಾತವಾಗಿ ಬರುತ್ತದೆ (ಎರಡು ಬಾರಿ ನಿಧಾನವಾಗಿ ಪೂರ್ಣ ಅರ್ಧವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ) ಮತ್ತು ಅರ್ಧದಷ್ಟು ರೋಲಿಂಗ್ ದೋಷ ದರದಿಂದ ಬರುತ್ತದೆ. ಎರಡೂ ಅಭ್ಯರ್ಥಿಗಳು ಕನಿಷ್ಟ 3 ಮಾದರಿಗಳನ್ನು ಹೊಂದಿರುವಾಗ ಮಾತ್ರ ಈ ಪದವು ಅನ್ವಯಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊಸ ಖಾತೆಗಳಿಗೆ ದಂಡ ವಿಧಿಸಲಾಗುವುದಿಲ್ಲ ಮತ್ತು ಅದರ ಸೀಲಿಂಗ್ ಕೋಟಾ-ನಿರ್ಬಂಧಿತ ಮತ್ತು ಕೋಟಾ-ನಿಷ್ಕಾಸ ದಂಡದ ಕೆಳಗೆ ಇರುತ್ತದೆ. ಇದು ತನ್ನದೇ ಆದ ಯಾವುದೇ ಸರ್ಕ್ಯೂಟ್ ಅನ್ನು ಸೇರಿಸುವುದಿಲ್ಲ: ವಿಫಲವಾದ ಖಾತೆಗಳನ್ನು ಇನ್ನೂ ಕೂಲ್ಡೌನ್, ಲಾಕ್ಔಟ್ ಮತ್ತು ಬ್ರೇಕರ್ ಲೇಯರ್ಗಳಿಂದ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ. ಇದನ್ನು `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ನೊಂದಿಗೆ ಹೊಂದಿಸಿ.

**ತಾರ್ಕಿಕ ಚೌಕಟ್ಟುಗಳು ಕಂಟೆಂಟ್-ಸ್ಟಾಲ್ ಬಜೆಟ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸುತ್ತವೆ.** ಒಂದು ತಾರ್ಕಿಕ ಮಾದರಿಯು ತನ್ನ ಮೊದಲ ಗೋಚರ ಟೋಕನ್ನ ಮೊದಲು ನಿಮಿಷಗಳ ಕಾಲ ಯೋಚಿಸಬಹುದು: Claude ಸ್ಟ್ರೀಮ್ಗಳು `thinking_delta` ಫ್ರೇಮ್ಗಳ ಚಿಂತನೆಯ ಪಠ್ಯವು ಖಾಲಿಯಾಗಿರಬಹುದು ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆಗಳು API ಸ್ಟ್ರೀಮ್ಗಳು ಒಂದರ ನಂತರ ಒಂದು ತಾರ್ಕಿಕ ಐಟಂ. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ಈ ಚೌಕಟ್ಟುಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ, ಮತ್ತು ವಾಚ್ಡಾಗ್ ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಅದರ ಬಜೆಟ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸುತ್ತದೆ ಬದಲಿಗೆ ತಿರುವು ರದ್ದುಗೊಳಿಸುತ್ತದೆ. ಅವು ಇನ್ನೂ ಮಾದರಿಯ ಔಟ್ಪುಟ್ ಆಗಿಲ್ಲ, ಆದ್ದರಿಂದ ತಾರ್ಕಿಕ ಕ್ರಿಯೆಯೊಂದಿಗೆ ಕೊನೆಗೊಳ್ಳುವ ತಿರುವು ಇನ್ನೂ ಖಾಲಿ ಎಂದು ವರದಿಯಾಗಿದೆ ಮತ್ತು ತಾರ್ಕಿಕತೆಯನ್ನು ನಿಲ್ಲಿಸುವ ಮತ್ತು ಹೃದಯ ಬಡಿತಗಳನ್ನು ಮಾತ್ರ ಕಳುಹಿಸುವ ತಿರುವು ಇನ್ನೂ ವಾಚ್ಡಾಗ್ ಅನ್ನು ಟ್ರಿಪ್ ಮಾಡುತ್ತದೆ.

ಖಾಲಿ ಅಲ್ಲದ ಸಹಿಯನ್ನು ಹೊಂದಿರುವ Kiro ನ ಬೈನರಿ `reasoningContentEvent` ಫ್ರೇಮ್ಗಳು ಈ ತಾರ್ಕಿಕ ಚಟುವಟಿಕೆಯನ್ನು ಎಕ್ಸಿಕ್ಯೂಟರ್ ಮೂಲಕ ಖಾಲಿ `reasoning_content` ಡೆಲ್ಟಾದಂತೆ ಸಂರಕ್ಷಿಸುತ್ತದೆ. ಸಹಿಯನ್ನು ರವಾನಿಸಲಾಗಿಲ್ಲ. ಮೆಟಾಡೇಟಾ, ಅಪೂರ್ಣ ಚೌಕಟ್ಟುಗಳು ಮತ್ತು ಖಾಲಿ ಸಹಿಗಳು ವಿಷಯ ಬಜೆಟ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸುವುದಿಲ್ಲ; ಸ್ವತಂತ್ರ ಸಕ್ರಿಯ-ಸ್ಟ್ರೀಮ್ ಅವಧಿ ಮೀರುವಿಕೆ ಮತ್ತು ಕ್ಲೈಂಟ್ ರದ್ದತಿ ಇನ್ನೂ ಅನ್ವಯಿಸುತ್ತದೆ (`open-sse/executors/kiro/reasoning.ts`).

**ಟರ್ಮಿನಲ್ ಸ್ಟೇಟ್ಸ್ (NOT ಕೂಲ್ಡೌನ್ಗಳು):**

- ನಿಷೇಧಿತ-ಕೀವರ್ಡ್ / ಖಾತೆ-ನಿಷೇಧ ಪತ್ತೆಯಿಂದ `banned` — ಹೊಂದಿಸಲಾಗಿದೆ ( [BAN_DETECTION](../security/BAN_DETECTION.md) ನೋಡಿ). ಅಪ್ಸ್ಟ್ರೀಮ್ ಪ್ರತಿ ವಿನಂತಿಯ ನಿರಾಕರಣೆಗಳು (`request_rejected`, ಉದಾ Anthropic OAuth 403 "ವಿನಂತಿಯನ್ನು ಅನುಮತಿಸಲಾಗಿಲ್ಲ") ಅದನ್ನು ಎಂದಿಗೂ ಹೊಂದಿಸುವುದಿಲ್ಲ: ಅವುಗಳನ್ನು ಪ್ರತಿ ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿಗೆ ಎಣಿಸಲಾಗುತ್ತದೆ ಮತ್ತು `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ಗಂ) ನಲ್ಲಿ ಗ್ರೋಯಿಂಗ್ ಕೂಲ್ಡೌನ್ನೊಂದಿಗೆ ತಿರುಗುವಿಕೆಯಿಂದ ಆ ಮಾದರಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ ಅಥವಾ ಯಾವುದೇ ಮಾದರಿ — `open-sse/services/requestRejectedStreak.ts` ತಿಳಿದಿಲ್ಲದಿದ್ದಾಗ ಸಂಪರ್ಕವನ್ನು ತಂಪಾಗಿಸುತ್ತದೆ
- `expired` (ಪರಿಮಿತ ಮರುಪ್ರಯತ್ನಗಳ ನಂತರ ಟರ್ಮಿನಲ್ಗೆ ಪರಿವರ್ತನೆಗಳು — `EXPIRED_RETRY_MAX = 3` ಘಾತೀಯ ಬ್ಯಾಕ್ಆಫ್ — ಜೊತೆಗೆ ಖಾತೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವ ಮೊದಲು ಕ್ಷಣಿಕ OAuth ದೋಷಗಳು ಸ್ವಯಂ-ಗುಣಪಡಿಸಬಹುದು)
- `credits_exhausted`

ರುಜುವಾತುಗಳನ್ನು ಬದಲಾಯಿಸುವವರೆಗೆ ಅಥವಾ ಆಪರೇಟರ್ ಅವುಗಳನ್ನು ಮರುಹೊಂದಿಸುವವರೆಗೆ ಇವುಗಳು ಇರುತ್ತವೆ. ಅಸ್ಥಿರ ಕೂಲ್ಡೌನ್ ಸ್ಥಿತಿಯೊಂದಿಗೆ ಟರ್ಮಿನಲ್ ಸ್ಥಿತಿಗಳನ್ನು ಓವರ್ರೈಟ್ ಮಾಡಬೇಡಿ.

**ಸೋಮಾರಿಯಾದ ಚೇತರಿಕೆ:** `rateLimitedUntil` ಕಳೆದಿರುವಾಗ, ಸಂಪರ್ಕವು ಮತ್ತೆ ಅರ್ಹವಾಗುತ್ತದೆ. ಯಶಸ್ವಿ ಬಳಕೆಯಲ್ಲಿ, `clearAccountError()` ಎಲ್ಲಾ ದೋಷ ಕ್ಷೇತ್ರಗಳನ್ನು ತೆರವುಗೊಳಿಸುತ್ತದೆ.

### Claude OAuth ಬಳಕೆಯ ಗೋಡೆ: ಕಡಿಮೆ ಆದ್ಯತೆಯ ಲೇನ್ + ಸೆಷನ್-ಮಿತಿ ಮರುಹೊಂದಿಸಿ

**ವ್ಯಾಪ್ತಿ:** ಒಂದು Claude ಚಂದಾದಾರಿಕೆ (OAuth) ಸಂಪರ್ಕ. ಎರಡೂ ವೈಶಿಷ್ಟ್ಯಗಳು** ಪ್ರತಿ ಸಂಪರ್ಕಕ್ಕೆ ಆಯ್ಕೆ** (ಸಂಪರ್ಕವನ್ನು ಸಂಪಾದಿಸಿ → Claude ವಿಭಾಗ → `lowPriorityMode` / `autoLimitReset` ರಲ್ಲಿ `providerSpecificData`, ಎರಡೂ ಡೀಫಾಲ್ಟ್ ಆಫ್) ಮತ್ತು ಕನ್ನಡಿ Claude ಕೋಡ್ನ `/low-priority` ಮತ್ತು `/limit-reset` ಆಜ್ಞೆಗಳನ್ನು ( Claude ಕೋಡ್ 2.1.263 ರಿಂದ ವಶಪಡಿಸಿಕೊಂಡ ವೈರ್ ಒಪ್ಪಂದ).

**ಅನುಷ್ಠಾನ:**

- ರಾಜ್ಯ ಯಂತ್ರ + ಪ್ರತಿಕ್ರಿಯೆ ವರ್ಗೀಕರಣ: `open-sse/services/claudeLowPriority.ts`
- status/claim ಕ್ಲೈಂಟ್ ಅನ್ನು ಮರುಹೊಂದಿಸಿ: `open-sse/services/claudeLimitReset.ts`
- ಎಕ್ಸಿಕ್ಯೂಟರ್ ಹುಕ್ (ಹೆಡರ್ ಇಂಜೆಕ್ಷನ್ + ಅದೇ-ಖಾತೆ ಮರುಪ್ರಯತ್ನ): `open-sse/executors/base.ts::execute()`
- ಆಯ್ಕೆಯ ನಿರಂತರತೆ: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ಪ್ರಚೋದಕ:** 5-ಗಂಟೆಯ ಬಳಕೆಯ ಗೋಡೆ — a `429` ಇದರ ಹೆಡರ್ `anthropic-ratelimit-unified-status: rejected` ಅನ್ನು ಹೊಂದಿರುತ್ತದೆ ಮತ್ತು ಖಾತೆಯು ಅರ್ಹವಾದಾಗ, `anthropic-ratelimit-unified-slow-offer: treatment`. ಆ ಮೊದಲ ಗೋಡೆಯ ಮುಂದೆ ಏನನ್ನೂ ಕಳುಹಿಸಲಾಗಿಲ್ಲ 429; ಏಕೀಕೃತ ಹೆಡರ್ ಇಲ್ಲದೆ ಬರ್ಸ್ಟ್ 429 ಸಾಮಾನ್ಯ ಕೂಲ್ಡೌನ್ ಮಾರ್ಗದ ಮೂಲಕ ಹೋಗುತ್ತದೆ.

**ಕಡಿಮೆ ಆದ್ಯತೆಯ ಲೇನ್** (`lowPriorityMode`):

- ಗೋಡೆಯ 429 ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಾಹಕರು ಪ್ರಸ್ತಾಪವನ್ನು ಸ್ವೀಕರಿಸುತ್ತಾರೆ ಮತ್ತು ತಕ್ಷಣವೇ ಮರುಪ್ರಯತ್ನಿಸುತ್ತಾರೆ** ಅದೇ** `anthropic-usage-limit: slow` ನೊಂದಿಗೆ ಖಾತೆ; ಘೋಷಿತ `anthropic-ratelimit-unified-reset` (+ 60s ಗ್ರೇಸ್) ತನಕ ಲೇನ್ ಸಕ್ರಿಯವಾಗಿರುತ್ತದೆ ಮತ್ತು ಆ ವಿಂಡೋದಲ್ಲಿನ ಪ್ರತಿಯೊಂದು ವಿನಂತಿಯು ಹೆಡರ್ ಅನ್ನು ಹೊಂದಿರುತ್ತದೆ. ತಡೆಹಿಡಿಯಲಾದ 429 ಎಂದಿಗೂ `handleChatCore` ತಲುಪುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಂಪರ್ಕವಾಗಿದೆ** ಅಲ್ಲ** ಕೂಲ್ಡೌನ್ನಲ್ಲಿ ಇರಿಸಿ ಮತ್ತು ಅದನ್ನು ತಿರುಗಿಸಲಾಗಿಲ್ಲ.
- ನಂತರದ ಪ್ರತಿಕ್ರಿಯೆಗಳಲ್ಲಿ`anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` ಲೇನ್ ಅನ್ನು ಇರಿಸಿಕೊಳ್ಳಿ; `slot_busy` (429) ಅಥವಾ ಒಂದು `529` ಸರ್ವರ್ನ `anthropic-ratelimit-unified-slow-retry-after` ನಿರೀಕ್ಷಿಸಿ (ಡೀಫಾಲ್ಟ್ 20 ಸೆ, ಕ್ಲ್ಯಾಂಪ್ 5–600 ಸೆ, ± 30% ಜಿಟ್ಟರ್) ಮತ್ತು ಮರುಪ್ರಯತ್ನಿಸಿ, `anthropic-ratelimit-unified-slow-max-wait` (ಡೀಫಾಲ್ಟ್ 20 ನಿಮಿಷ, ಕ್ಲ್ಯಾಂಪ್ 1 ನಿಮಿಷ–6 ಗಂ) — ನಿಮಿಷವನ್ನು ಕೊನೆಗೊಳಿಸುತ್ತದೆ ಮತ್ತು la1 ಅನ್ನು ಕೊನೆಗೊಳಿಸುತ್ತದೆ ಮರು-ಸ್ವೀಕಾರ. ವಿನಂತಿಯ ಸ್ವಂತ ಅಪ್ಸ್ಟ್ರೀಮ್-ಪ್ರಾರಂಭದ ಅವಧಿಯ (`resolveFetchStartTimeout`, ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ 10 ನಿಮಿಷ) 5 ಸೆ ಮಾರ್ಜಿನ್ನಿಂದ ಉಳಿದಿರುವ ಕಾಯುವಿಕೆಗೆ ಹೆಚ್ಚುವರಿಯಾಗಿ ಮಿತಿಗೊಳಿಸಲಾಗುತ್ತದೆ: ಆ ಮಿತಿಯಿಲ್ಲದೆಯೇ 20-ನಿಮಿಷದ ಡೀಫಾಲ್ಟ್ ಗರಿಷ್ಠ-ನಿರೀಕ್ಷಣೆಯು `TimeoutError` ಮೀರುತ್ತದೆ ಮತ್ತು ನಿದ್ರೆಯು ಮಧ್ಯ- `max_wait` ಬದಲಾಗಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ. + -ಆಫ್.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-ವಿಂಡೋ ರೋಲ್ಓವರ್, ಅಥವಾ `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ಯಾವುದೇ ಸ್ಥಿತಿಯ ಮೇಲೆ `extra_usage` ಎಂದು ಕೊನೆಗೊಳ್ಳುತ್ತದೆ, ಏಕೆಂದರೆ ಪಾವತಿಸಿದ ಓವರ್ಜ್ ಈಗ ಗೋಡೆಯನ್ನು ಆವರಿಸುತ್ತದೆ) ಲೇನ್ ಅನ್ನು ಕೊನೆಗೊಳಿಸುತ್ತದೆ; ಪ್ರತಿಕ್ರಿಯೆಯು ನಂತರ ಸಾಮಾನ್ಯ ಕೂಲ್ಡೌನ್ ಮಾರ್ಗಕ್ಕೆ ಹರಿಯುತ್ತದೆ. ಘೋಷಿಸಿದ ಬಜೆಟ್ ಮರುಹೊಂದಿಸುವವರೆಗೆ (≤ 8 ದಿನಗಳು) `budget_exhausted` ನೆನಪಿನಲ್ಲಿರುತ್ತದೆ.
- ಎಕ್ಸಿಕ್ಯೂಟರ್ನ ಸ್ವಂತ 400-ಚಾಲಿತ ಇಂಟ್ರಾ-ಪ್ರಯತ್ನದ ಮರುಪ್ರಯತ್ನಗಳ ನಂತರ ವಾಲ್ ಚೆಕ್ ರನ್ ಆಗುತ್ತದೆ (ಸಂದರ್ಭ ಸಂಪಾದನೆ, thinking/effort ಕ್ಲಾಂಪ್ಗಳು, ಪ್ಯಾರಮ್ ಸ್ವಯಂ-ಕಲಿಕೆ), ಆದ್ದರಿಂದ ಆ ಮರುಪ್ರಯತ್ನಗಳಲ್ಲಿ ಒಂದನ್ನು ಮಾತ್ರ ಮೇಲ್ಮೈ ಮಾಡುವ ಗೋಡೆ 429 ಅನ್ನು ತಂಪಾಗಿಸುವ ಮಾರ್ಗವನ್ನು ತಲುಪುವ ಬದಲು ಇನ್ನೂ ತಡೆಹಿಡಿಯಲಾಗುತ್ತದೆ.
- ರಾಜ್ಯವು ಪ್ರತಿ ಸಂಪರ್ಕಕ್ಕೆ ಮೆಮೊರಿಯಲ್ಲಿದೆ (ಮರುಪ್ರಾರಂಭಕ್ಕೆ ಒಂದು ಹೆಚ್ಚುವರಿ ಗೋಡೆಯ ವೆಚ್ಚ 429 ಮರು-ಅಂಗೀಕರಿಸಲು).

**ಸೆಷನ್-ಮಿತಿ ಮರುಹೊಂದಿಸುವಿಕೆ** (`autoLimitReset`, ಎರಡೂ ಆನ್ ಆಗಿರುವಾಗ ಲೇನ್ಗೆ ಮೊದಲು ಪ್ರಯತ್ನಿಸಲಾಗಿದೆ):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ಬ್ಲಾಕ್; ಯಾವಾಗ `arm: "reset"` ಮತ್ತು `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ಜೊತೆಗೆ `{ "program": "juniper_tide" }` ( `providerSpecificData.organizationUUID` ನಿಂದ ಸಂಸ್ಥೆ UUID, ಬೂಟ್ಸ್ಟ್ರಾಪ್ ಫಾಲ್ಬ್ಯಾಕ್).
- `result: reset|not_limited` → ವಿನಂತಿಯನ್ನು ಪೂರ್ಣ ವೇಗದಲ್ಲಿ ಮರುಪ್ರಯತ್ನಿಸಲಾಗಿದೆ (ನಿಧಾನ ಹೆಡರ್ ಇಲ್ಲ). `already_used` / `not_offered` memoise `next_available_at` (ಡೀಫಾಲ್ಟ್ ಒಂದು ವಾರ); ಯಾವುದೇ ವೈಫಲ್ಯವು 15 ನಿಮಿಷಗಳನ್ನು ಹಿಮ್ಮೆಟ್ಟಿಸುತ್ತದೆ. ಮರುಹೊಂದಿಸುವಿಕೆಯು ವಾರಕ್ಕೊಮ್ಮೆ ಮತ್ತು ಇನ್ನೂ ಸಾಪ್ತಾಹಿಕ ಮಿತಿಗೆ ಎಣಿಕೆಯಾಗುತ್ತದೆ.

ರಿಗ್ರೆಶನ್ ಗಾರ್ಡ್ಗಳು: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### ಬ್ಯಾಂಕಿನ ಮರುಹೊಂದಿಕೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅನ್ವಯಿಸಿ

**ವ್ಯಾಪ್ತಿ:** Codex ಮತ್ತು Claude ಚಂದಾದಾರಿಕೆ (OAuth) ಸಂಪರ್ಕಗಳು.** ಆಯ್ಕೆ** : `bankedResetAutoApply` ಸೆಟ್ಟಿಂಗ್ ಆಫ್ ಆಗಿದೆ ಮತ್ತು ಡಿಫಾಲ್ಟ್ ಆಗಿ `dry-run` ಮೋಡ್ನಲ್ಲಿದೆ (ಸೆಟ್ಟಿಂಗ್ಗಳು → AI → ಸ್ವಯಂ-ಅನ್ವಯಿಸುವ ಬ್ಯಾಂಕಿನ ಮರುಹೊಂದಿಕೆಗಳು).

**ಉದ್ದೇಶ:** ಪೂರೈಕೆದಾರರ ಮಿತಿಗಳ ಪುಟದಲ್ಲಿ "ರಿಡೀಮ್" ಅನ್ನು ಒತ್ತಲು ಆಪರೇಟರ್ಗಾಗಿ ಕಾಯುವ ಬದಲು ಖಾತೆಯು ಬಳಕೆಯ ಗೋಡೆಯನ್ನು ಹೊಡೆದಾಗ ಬ್ಯಾಂಕಿನ ಮರುಹೊಂದಿಕೆಗಳನ್ನು ಸ್ವಂತವಾಗಿ ಖರ್ಚು ಮಾಡಿ.

| ಕ್ರೆಡಿಟ್ ಪ್ರಕಾರ (`creditTypes`) | ಏನನ್ನು ರಿಡೀಮ್ ಮಾಡಲಾಗಿದೆ                         | ಅದು ಎಲ್ಲಿ ಓಡುತ್ತದೆ                                    |
| ------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| `codexCredits`                  | Codex ಮರುಹೊಂದಿಸುವ ಕ್ರೆಡಿಟ್ಗಳು                   | ಹಿನ್ನೆಲೆ ಕೆಲಸ, ಪ್ರತಿ 60 ಸೆ                            |
| `claudeCredits`                 | Claude ಬ್ಯಾಂಕಿನ ಅನುದಾನಗಳು (`GRANT` ಕ್ರೆಡಿಟ್ಗಳು) | ಹಿನ್ನೆಲೆ ಕೆಲಸ, ಪ್ರತಿ 60 ಸೆ                            |
| `claudeSessionReset`            | Claude ಸಾಪ್ತಾಹಿಕ ಅಧಿವೇಶನ-ಮಿತಿ ಮರುಹೊಂದಿಕೆ (ಮೇಲೆ) | ಪ್ರತಿ ಖಾತೆಗೆ ಟಾಗಲ್ ಮಾಡುವ ಅದೇ ನೀತಿಯ ಮೂಲಕ ವಿನಂತಿಯ ಮಾರ್ಗ |

**ಅನುಷ್ಠಾನ:**

- ಶುದ್ಧ ನಿರ್ಧಾರ (ಎರಡೂ ಮಾರ್ಗಗಳಿಗೆ ಒಂದು ನಿಯಮವನ್ನು ಹೊಂದಿಸಲಾಗಿದೆ): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- ಹಿನ್ನೆಲೆ ಕೆಲಸ: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` ನಲ್ಲಿ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ)
- Claude ವಿನಂತಿ-ಮಾರ್ಗ ಗೇಟ್: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` ನಲ್ಲಿ `setClaudeLimitResetPolicy()` ಮೂಲಕ ನೋಂದಾಯಿಸಲಾಗಿದೆ
- ಇತಿಹಾಸ, ಕ್ಯಾಪ್ಸ್ ಮತ್ತು ವೆಬ್ಹೂಕ್: `src/lib/usage/bankedResetAudit.ts`
- ಇತಿಹಾಸ API: `GET /api/settings/banked-reset-auto/history?limit=50` (ನಿರ್ವಹಣೆ ದೃಢೀಕರಣ)

**ನಿರ್ಧಾರದ ಆದೇಶ** (ಮೊದಲ ವಿಫಲ ನಿಯಮವು ದಾಖಲಾದ ಕಾರಣ):

1. ವೈಶಿಷ್ಟ್ಯ ಆಫ್, ಕ್ರೆಡಿಟ್ ಪ್ರಕಾರ ಆಫ್, ಅಥವಾ ವ್ಯಾಪ್ತಿಯಿಂದ ಖಾತೆ (`accountScope` `all` / `selected` ಜೊತೆಗೆ ಪ್ರತಿ ಖಾತೆ `connections` ನಕ್ಷೆ).
2. ಐಚ್ಛಿಕ UTC ವೇಳಾಪಟ್ಟಿಯ ಹೊರಗೆ (`startHourUtc` > `endHourUtc` ಮಧ್ಯರಾತ್ರಿ ದಾಟುತ್ತದೆ).
3. ಕಳೆದ 24 ಗಂಟೆಗಳಲ್ಲಿ ಕ್ಯಾಪ್ಸ್: ಯಾವುದೇ ಎರಡು ರಿಡೆಂಪ್ಶನ್ಗಳ ನಡುವೆ `maxPerAccountPerDay` (1), `maxPerDay` (3), ಮತ್ತು `minSpacingMinutes` (30).
4. ಟ್ರಿಗ್ಗರ್: ಗೋಡೆಯ `session` ಅಥವಾ `weekly` ವಿಂಡೋ ( `getQuotaWindowStatus().reachedThreshold` ನಿಂದ ಓದಿ , `isAccountQuotaExhausted()` ಅಲ್ಲ, ಇದು ಖರ್ಚು ಮಾಡಿದ ಪ್ರತಿ ವಿಂಡೋದೊಂದಿಗೆ ಖಾತೆಯನ್ನು ಮಾತ್ರ ವರದಿ ಮಾಡುತ್ತದೆ), ಅಥವಾ ಕನಿಷ್ಠ `expiringCreditMinUsedPercent` (50) ಬಳಸಿದ ಖಾತೆಯಲ್ಲಿ `expiringCreditHours` (24) ಒಳಗೆ ಅವಧಿ ಮುಗಿಯುವ ಕ್ರೆಡಿಟ್.
5. ನೈಸರ್ಗಿಕ-ಮರುಹೊಂದಿಸುವ ಸಿಬ್ಬಂದಿ: ಗೋಡೆಯ 5-ಗಂಟೆಗಳ ವಿಂಡೋವನ್ನು `sessionResetGuardMinutes` (90) ಒಳಗೆ ಮರುಹೊಂದಿಸಿದಾಗ ಅಥವಾ `weeklyResetGuardHours` (12) ಒಳಗೆ ಗೋಡೆಯ ಸಾಪ್ತಾಹಿಕ ವಿಂಡೋವನ್ನು ಸ್ಕಿಪ್ ಮಾಡಿ.
6. ಸಾಪ್ತಾಹಿಕ ಮಹಡಿ: ಸಾಪ್ತಾಹಿಕ ಉಳಿದವು `weeklyFloorPercent` (10) ಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದಾಗ 5-ಗಂಟೆಗಳ ಮರುಹೊಂದಿಕೆಯನ್ನು ಬಿಟ್ಟುಬಿಡಿ.
7. `last-resort` ಮೋಡ್: ಒಂದೇ ಪೂರೈಕೆದಾರರ ಮತ್ತೊಂದು ಇನ್-ಸ್ಕೋಪ್ ಖಾತೆಯು ಎರಡೂ ವಿಂಡೋಗಳಲ್ಲಿ ಕನಿಷ್ಠ `poolHeadroomPercent` (10) ಉಳಿದಿರುವಾಗ ಬಿಟ್ಟುಬಿಡಿ. ಎಕ್ಸ್ಪೈರಿಂಗ್-ಕ್ರೆಡಿಟ್ ಟ್ರಿಗ್ಗರ್ಗಳು ಇದನ್ನು ಬೈಪಾಸ್ ಮಾಡುತ್ತದೆ.
8. `dry-run` ಸಾಲನ್ನು ದಾಖಲಿಸುತ್ತದೆ ಮತ್ತು ಏನನ್ನೂ ಪಡೆದುಕೊಳ್ಳುವುದಿಲ್ಲ; `last-resort` ಮತ್ತು `eager` ರಿಡೀಮ್.

ಕಾಣೆಯಾದ ಕೋಟಾ ಡೇಟಾ ಎಂದಿಗೂ ರಿಡೆಂಪ್ಶನ್ ಅನ್ನು ಅನ್ಲಾಕ್ ಮಾಡುವುದಿಲ್ಲ: ಅಜ್ಞಾತ ಮರುಹೊಂದಿಸುವ ಸಮಯ ಅಥವಾ ಸಾಪ್ತಾಹಿಕ ಬಳಕೆಯ ಸ್ಕಿಪ್ಗಳು.

**Claude ಸೆಷನ್ ರೀಸೆಟ್:** ವೈಶಿಷ್ಟ್ಯವನ್ನು ಆಫ್ ಅಥವಾ `claudeSessionReset` ಆಫ್ನೊಂದಿಗೆ, ಪ್ರತಿ ಖಾತೆಯ `autoLimitReset` ಟಾಗಲ್ ಮೊದಲಿನಂತೆಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ. ಎರಡನ್ನೂ ಆನ್ ಮಾಡಿದಾಗ, ವೈಶಿಷ್ಟ್ಯವು ಪ್ರತಿ ಖಾತೆಯ ಟಾಗಲ್ಗಳನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ: ನೀತಿಯು ಅನುಮತಿಸಿದಾಗ ಮಾತ್ರ ಇನ್-ಸ್ಕೋಪ್ ಖಾತೆಯು ಕ್ಲೈಮ್ ಮಾಡಬಹುದು ಮತ್ತು `dry-run` ಮೋಡ್ನಲ್ಲಿ ಯಾವುದೇ ಕ್ಲೈಮ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.

**ಸುರಕ್ಷತೆ:** ಉದ್ಯೋಗವು ಪ್ರತಿ ಟಿಕ್ಗೆ ಗರಿಷ್ಠ ಒಂದು ಕ್ರೆಡಿಟ್ ಅನ್ನು ರಿಡೀಮ್ ಮಾಡುತ್ತದೆ, ಕ್ರೆಡಿಟ್ಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುವ ಮೊದಲು ನಿರ್ಧರಿಸುತ್ತದೆ (ಸ್ಕಿಪ್ ಮಾಡಿದ ಖಾತೆಯನ್ನು ಎಂದಿಗೂ ಪಟ್ಟಿ ಮಾಡಲಾಗುವುದಿಲ್ಲ), ಐಡೆಂಪೊಟೆನ್ಸಿ ಕೀಗಳನ್ನು `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ಬಳಸುತ್ತದೆ ಮತ್ತು ವಿಫಲವಾದ ಪಟ್ಟಿ ಅಥವಾ ರಿಡೆಂಪ್ಶನ್ ನಂತರ ಖಾತೆಯನ್ನು 1 ಗಂಟೆಗಳವರೆಗೆ ಬ್ಯಾಕ್ ಮಾಡುತ್ತದೆ. ಪ್ರತಿ ವಿಮೋಚನೆ, ವೈಫಲ್ಯ ಮತ್ತು ಡ್ರೈ-ರನ್ ನಿರ್ಧಾರವನ್ನು `audit_log` ಗೆ ಬರೆಯಲಾಗುತ್ತದೆ (`action: "bankedReset.redeem"`, ಯಾವುದೇ ಟೋಕನ್ಗಳು ಅಥವಾ ಕ್ರೆಡಿಟ್ ಐಡಿಗಳು); ಆ ಸಾಲುಗಳಿಂದ ಕ್ಯಾಪ್ಗಳನ್ನು ಎಣಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಮರುಪ್ರಾರಂಭಿಸುವಿಕೆಯಿಂದ ಬದುಕುಳಿಯುತ್ತವೆ. ಯಶಸ್ವಿ ರಿಡೆಂಪ್ಶನ್ಗಳು `provider.reset_redeemed` ವೆಬ್ಹೂಕ್ ಅನ್ನು ಸಹ ಹಾರಿಸುತ್ತವೆ.

ರಿಗ್ರೆಶನ್ ಗಾರ್ಡ್ಗಳು: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### ಅಧಿವೇಶನ ಸಂಬಂಧ (#7274)

**ವ್ಯಾಪ್ತಿ:** ಒಂದು ಕ್ಲೈಂಟ್ ಸೆಷನ್ (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ಹೆಡರ್) ಒಂದು ಸಂಪರ್ಕಕ್ಕೆ ಪಿನ್ ಮಾಡಲಾಗಿದೆ, ಇದಕ್ಕಾಗಿ** ಯಾವುದೇ** ಒದಗಿಸುವವರು.

**ಉದ್ದೇಶ:** ಬಹು-ತಿರುವು ಏಜೆಂಟ್ (Claude ಕೋಡ್, ಸಹಾಯಕ, ಕಸ್ಟಮ್ ಏಜೆಂಟ್) ಅನ್ನು ವಿನಂತಿಗಳಾದ್ಯಂತ ಒಂದೇ ಖಾತೆಯಲ್ಲಿ ಇರಿಸಿಕೊಳ್ಳಿ, ಕ್ರಾಸ್-ಖಾತೆ ಸಂದರ್ಭ ನಷ್ಟವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ-ಖಾತೆಯ ಸೆಶನ್ ಸ್ಥಿತಿಯನ್ನು ಹೊಂದಿರುವ ಪೂರೈಕೆದಾರರ ಮೇಲೆ ಪುನರಾವರ್ತಿತ ಶೀತ-ಪ್ರಾರಂಭ 429s.

**ಅನುಷ್ಠಾನ:**

- TTL ರೆಸಲ್ಯೂಶನ್: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- ಪಿನ್ selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- ಹೊಸ ಪಿನ್ಗಳು: `fill-first`, `priority` ಮತ್ತು `cost-optimized` ಆದ್ಯತೆಯ ಕ್ರಮದಲ್ಲಿ ಮೊದಲ ಅರ್ಹ ಖಾತೆಗೆ ಹೊಸ ಸೆಶನ್ ಅನ್ನು ಪಿನ್ ಮಾಡಿ (ಅವುಗಳ ಏಕಕಾಲಿಕ ಕ್ಯಾಪ್ನಲ್ಲಿ ಖಾತೆಗಳನ್ನು ಬಿಟ್ಟುಬಿಡುವುದು), ಆದ್ದರಿಂದ ಕಡಿಮೆ ಆದ್ಯತೆಗಳು ವೈಫಲ್ಯ-ಮಾತ್ರವಾಗಿ ಉಳಿಯುತ್ತವೆ. ಇತರ ಖಾತೆಯ ತಂತ್ರಗಳು ಇದನ್ನು ಇತ್ತೀಚೆಗೆ ಬಳಸಿದ ಖಾತೆಗೆ (`startsNewSessionsOnLru()`) ಪಿನ್ ಮಾಡುತ್ತವೆ.
- ಹೆಡರ್ ಹೊರತೆಗೆಯುವಿಕೆ (ಜೆನೆರಿಕ್, ಯಾವುದೇ ಪೂರೈಕೆದಾರ): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- ನಿರಂತರ ಪಿನ್ ಟೇಬಲ್: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- ಸೆಟ್ಟಿಂಗ್: `sessionAffinityTtlMs` (ms ನಲ್ಲಿ ಜಾಗತಿಕ TTL, `0` ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ) — `src/lib/db/settings.ts`. ವಲಸೆ `124_generic_session_affinity_ttl.sql` ಯಿಂದ ಕೋಡೆಕ್ಸ್-ಮಾತ್ರ `codexSessionAffinityTtlMs` ನಿಂದ ಮರುಹೆಸರಿಸಲಾಗಿದೆ, ಇದು ಯಾವುದೇ ಹಿಂದೆ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾದ Codex TTL ಹೊಸ ಡೀಫಾಲ್ಟ್ ಆಗಿ ಒಯ್ಯುತ್ತದೆ.

#7274 ಗಿಂತ ಮೊದಲು, `codex` ಹೊರತುಪಡಿಸಿ ಪ್ರತಿ ಪೂರೈಕೆದಾರರಿಗೆ `resolveSessionAffinityTtlMs()` `0` ಗೆ ಹಾರ್ಡ್-ಬೈಲ್ ಮಾಡಲಾಗಿತ್ತು, ಆದ್ದರಿಂದ ಪಿನ್ನಿಂಗ್ ಕಾರ್ಯವಿಧಾನ ಮತ್ತು ಹೆಡರ್ ಹೊರತೆಗೆಯುವಿಕೆ ಈಗಾಗಲೇ ಪೂರೈಕೆದಾರ-ಅಜ್ಞೇಯತಾವಾದಿಯಾಗಿದ್ದರೂ ಸಹ TTL ಸೆಟ್ಟಿಂಗ್ (ಮತ್ತು ಅಧಿವೇಶನ ಹೆಡರ್ಗಳು) ಬೇರೆಲ್ಲಿಯೂ ಪರಿಣಾಮ ಬೀರಲಿಲ್ಲ. ಸರಿಪಡಿಸುವಿಕೆಯು ಆ ಆರಂಭಿಕ-ಹಿಂತಿರುಗುವಿಕೆಯನ್ನು ತೆಗೆದುಹಾಕಿತು; TTL ಈಗ ಜಾಗತಿಕವಾಗಿ `0` ಗಿಂತ ಒಮ್ಮೆ ಹೊಂದಿಸಿದರೆ ಪ್ರತಿ ಪೂರೈಕೆದಾರರಿಗೆ ಏಕರೂಪವಾಗಿ ಅನ್ವಯಿಸುತ್ತದೆ.

ಮೂರು ಸೆಷನ್-ಅಫಿನಿಟಿ ಹೆಡರ್ಗಳನ್ನು ಎಂದಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ ಅಪ್ಸ್ಟ್ರೀಮ್ — ಎಕ್ಸಿಕ್ಯೂಟರ್ಗಳು ಕ್ಲೈಂಟ್ ಹೆಡರ್ಗಳನ್ನು ಹಾದುಹೋಗುವ ಬದಲು ಮೊದಲಿನಿಂದ ತಮ್ಮದೇ ಆದ ಅಪ್ಸ್ಟ್ರೀಮ್ ಹೆಡರ್ಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಇದು ಆಂತರಿಕ ಪರಸ್ಪರ ಸಂಬಂಧದ ಐಡಿ ಮಾತ್ರ.

### ವಿಶೇಷ ನಿರ್ವಹಿಸಿದ ಅಧಿವೇಶನ ಸಂಪರ್ಕ ಗುತ್ತಿಗೆಗಳು

**ವ್ಯಾಪ್ತಿ:** ಒಂದು ಸಕ್ರಿಯ ನಿರ್ವಹಿಸಿದ HTTP client/session ಒಂದು ಅರ್ಹ OmniRoute ಸಂಪರ್ಕವನ್ನು ಹೊಂದಿದೆ.

**ಉದ್ದೇಶ:** ವಿನಂತಿಗಳಾದ್ಯಂತ ಹಾರ್ಡ್ ರೂಟಿಂಗ್ ಬೇಲಿ ಅಗತ್ಯವಿರುವ ಗ್ರಾಹಕರಿಗೆ ಬಾಳಿಕೆ ಬರುವ ವಿಶೇಷ ಸಂಪರ್ಕ ಮಾಲೀಕತ್ವವನ್ನು ಒದಗಿಸಿ. ಇದು ಸೆಷನ್ ಅಫಿನಿಟಿಯಿಂದ ಭಿನ್ನವಾಗಿದೆ, ಇದು ಮೃದುವಾದ ನಿರಂತರತೆಯ ಆದ್ಯತೆಯಾಗಿದೆ: ವಿಶೇಷವಾದ ಗುತ್ತಿಗೆಯು SQLite ನಲ್ಲಿ ಜೀವನಚಕ್ರ ಸ್ಥಿತಿಯನ್ನು ಮುಂದುವರೆಸುತ್ತದೆ, ಜಾಗತಿಕ ಸಕ್ರಿಯ-ಮಾಲೀಕರು ಮತ್ತು ಸಕ್ರಿಯ-ಸಂಪರ್ಕ ಅನನ್ಯತೆಯನ್ನು ಜಾರಿಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಪೂರೈಕೆದಾರರ ರವಾನೆಗೆ ಮೊದಲು ಹಳೆಯ ಪೀಳಿಗೆಯನ್ನು ತಿರಸ್ಕರಿಸುತ್ತದೆ.

ವೈಶಿಷ್ಟ್ಯವು ಪ್ರತಿ API ಕೀಗೆ ಆಯ್ಕೆಯಾಗಿದೆ. ನಿರ್ವಹಿಸಲಾದ ಕೀಲಿಯು `lease:exclusive` ಸ್ಕೋಪ್ ಮತ್ತು ಸ್ಪಷ್ಟವಾದ ಖಾಲಿ-ಅಲ್ಲದ `allowedConnections` ಪಟ್ಟಿಯನ್ನು ಹೊಂದಿರಬೇಕು. ಯಾವುದೇ HTTP ಕ್ಲೈಂಟ್ ಜೀವನಚಕ್ರದ ಅಂತ್ಯಬಿಂದುವನ್ನು ಬಳಸಬಹುದು; ಯಾವುದೇ ಕ್ಲೈಂಟ್ ಹೆಸರು, ಬಳಕೆದಾರ ಏಜೆಂಟ್, ಪೂರೈಕೆದಾರರು, OAuth ವಿಧಾನ ಅಥವಾ ಮಾದರಿ ಅಗತ್ಯವಿಲ್ಲ. ಗುತ್ತಿಗೆಯು ಒಂದು ಸಂಪರ್ಕವನ್ನು ಹೊಂದಿದೆ, ಒಂದು ಮಾದರಿಯಲ್ಲ, ಆದ್ದರಿಂದ ಸಂಪರ್ಕವು ಸಾಮಾನ್ಯವಾಗಿ ಅರ್ಹವಾಗಿರುವಾಗ ಮಾದರಿ ಬದಲಾವಣೆಯು ಬೈಂಡಿಂಗ್ ಅನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಸಾಮಾನ್ಯ ಮಾದರಿ, ಕೋಟಾ, ಆರೋಗ್ಯ, ಕೂಲ್ಡೌನ್ ಮತ್ತು ಅನುಮತಿ ಪಟ್ಟಿ ನಿಯಮಗಳು ಅಧಿಕೃತವಾಗಿರುತ್ತವೆ ಮತ್ತು ಅದೇ ಪೀಳಿಗೆಯನ್ನು ಮತ್ತೊಂದು ಉಚಿತ ಅರ್ಹ ಸಂಪರ್ಕಕ್ಕೆ ಪರಿವರ್ತಿಸಬಹುದು.

ಜೀವನಚಕ್ರವು JSON ಕ್ರಿಯೆಗಳೊಂದಿಗೆ `POST /api/v1/session-leases` ಆಗಿದೆ `acquire`, `renew`, ಮತ್ತು `release`. ನಿರ್ವಹಿಸಿದ ನಿರ್ಣಯ ವಿನಂತಿಗಳು ಅಪಾರದರ್ಶಕ `X-OmniRoute-Lease-Owner` ಮೌಲ್ಯ ಮತ್ತು ನಿಖರವಾದ `X-OmniRoute-Lease-Generation` ಪ್ರಸ್ತುತಪಡಿಸುತ್ತವೆ. ಮಾಲೀಕರು 43 base64url ಅಕ್ಷರಗಳ ನಂತರ `vlo_` ಬಳಸುತ್ತಾರೆ; ಅದರ SHA-256 ಹ್ಯಾಶ್ ಅನ್ನು ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಅಂತಿಮ ರವಾನೆ ಬೇಲಿ ದೃಢೀಕರಿಸಿದ API ಕೀ ID ಮತ್ತು ಸಕ್ರಿಯ ಸಂಪರ್ಕ ID ಬಂಧಿಸುತ್ತದೆ. ಲೀಸ್ ಕಂಟ್ರೋಲ್ ಹೆಡರ್ಗಳನ್ನು ಲಾಗ್ಗಳು, ರಿಟೈನ್ಡ್ ರಿಕ್ವೆಸ್ಟ್ ಸ್ನ್ಯಾಪ್ಶಾಟ್ಗಳು ಮತ್ತು ಅಪ್ಸ್ಟ್ರೀಮ್ ಎಕ್ಸಿಕ್ಯೂಟರ್ ಹೆಡರ್ಗಳಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.

ಸಾಮಾನ್ಯ ರೂಟಿಂಗ್ ಅರ್ಹವಾದ ನಿರ್ವಹಣಾ ಅಭ್ಯರ್ಥಿಗಳನ್ನು ಹೊಂದಿದ್ದರೆ ಆದರೆ ಪ್ರತಿ ಉಚಿತ ಅಭ್ಯರ್ಥಿಯು ವಿದೇಶಿ ಸಕ್ರಿಯ ಗುತ್ತಿಗೆಯಿಂದ ಆಕ್ರಮಿಸಿಕೊಂಡಿದ್ದರೆ, OmniRoute HTTP `429`, ಗುತ್ತಿಗೆ-ಸಾಮರ್ಥ್ಯ-ಲಭ್ಯವಿಲ್ಲದ ಕೋಡ್, ಸಾಮರ್ಥ್ಯಕ್ಕಾಗಿ ಕಾಯುವ ಸ್ಥಿತಿ ಮತ್ತು ಆರಂಭಿಕ ಸಂಬಂಧಿತ ಮುಕ್ತಾಯದಿಂದ ಪಡೆದ `Retry-After` ಅನ್ನು ಹಿಂದಿರುಗಿಸುತ್ತದೆ. ಸಾಮಾನ್ಯ ಖಾಲಿ ಅರ್ಹತೆಯು ಗುತ್ತಿಗೆ ವಿವಾದವಲ್ಲ ಮತ್ತು ಅದರ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ರೂಟಿಂಗ್ ದೋಷ ಶಬ್ದಾರ್ಥವನ್ನು ಇರಿಸುತ್ತದೆ.

ಸಂಬಂಧಿತ ಕಾರ್ಯವಿಧಾನಗಳು ಪ್ರತ್ಯೇಕವಾಗಿ ಉಳಿದಿವೆ:

- OAuth ಸೆಷನ್ ಆಕ್ಯುಪೆನ್ಸಿ ಎನ್ನುವುದು OAuth ಖಾತೆಗಳಿಗೆ ಪ್ರಕ್ರಿಯೆ-ಸ್ಥಳೀಯ ಮೃದು ವಿತರಣೆಯಾಗಿದೆ.
- ಅಕೌಂಟ್ ಸೆಮಾಫೋರ್ಗಳು ವಿನಂತಿ-ಕಾಕರೆನ್ಸಿ ಅನುಮತಿಗಳನ್ನು ನೀಡುತ್ತವೆ ಮತ್ತು ವಿನಂತಿಯು ಪೂರ್ಣಗೊಂಡಾಗ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.
- ವಿಶೇಷ ನಿರ್ವಹಣಾ ಅವಧಿಯ ಗುತ್ತಿಗೆಗಳು ಪೀಳಿಗೆಯ ಬೇಲಿಯೊಂದಿಗೆ ಬಾಳಿಕೆ ಬರುವ ಜೀವನಚಕ್ರದ ಮಾಲೀಕತ್ವವಾಗಿದೆ.

---

## 3. ಮಾದರಿ ಲಾಕ್ಔಟ್

**ವ್ಯಾಪ್ತಿ:** provider + connection + model ಟ್ರಿಪಲ್.

**ಸ್ಥಿತಿಯ ಪ್ರಕಾರ ಪ್ರಮುಖ ವ್ಯಾಪ್ತಿ:** ವಿಫಲವಾದ ಸ್ಥಿತಿಯೇ ಲಾಕ್ಔಟ್ ಯಾವ ಕೀಗೆ ಬರೆಯಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ
(`open-sse/services/accountFallback/exactModelLock.ts` ನಲ್ಲಿ `resolveLockoutScope()`):

- `429` / `403` / `402` — ಕೋಟಾ ಅಥವಾ ಅರ್ಹತೆಯ ಸಂಕೇತ — **quota family** ಅನ್ನು ಲಾಕ್ ಮಾಡುತ್ತದೆ:
  codex ಗಾಗಿ ಸಂಪೂರ್ಣ `codex` / `spark` ವ್ಯಾಪ್ತಿ (connectionನ ಪ್ರತಿಯೊಂದು `gpt-5*` ಮಾದರಿ), ಇತರ providerಗಳಿಗಾಗಿ `getQuotaScopedModelForProvider()`.
- `404` bare model ಅನ್ನು ಲಾಕ್ ಮಾಡುತ್ತದೆ (`getModelLockKey()` `not_found` ಅನ್ನು ಸಂಕುಚಿತಗೊಳಿಸುತ್ತದೆ).
- ಇತರ ಯಾವುದೇ ಸ್ಥಿತಿ — `5xx` ಸಾರಿಗೆ/ಸರ್ವರ್ ವೈಫಲ್ಯಗಳು ಮತ್ತು quality validationನಿಂದ OmniRoute ಸ್ವತಃ ಸೃಷ್ಟಿಸುವ `502` — **ನಿಖರವಾದ**
  provider/connection/model ಟಪಲ್ ಅನ್ನು ಮಾತ್ರ ಲಾಕ್ ಮಾಡುತ್ತದೆ. ಒಂದು ಮಾದರಿಯಲ್ಲಿನ ಕೆಟ್ಟ stream ಆ accountನ ಕೋಟಾ ಕುರಿತು ಸಾಕ್ಷ್ಯವಲ್ಲ; ಈ ನಿಯಮಕ್ಕಿಂತ ಮೊದಲು
  `codex/gpt-5.6-luna` ನಲ್ಲಿ ಬಂದ ಒಂದು ಖಾಲಿ ಪ್ರತಿಕ್ರಿಯೆಯು ಆ connectionನ ಪ್ರತಿಯೊಂದು `gpt-5*` ಮಾದರಿಯನ್ನು
  2–30 ನಿಮಿಷಗಳವರೆಗೆ (ಹೆಚ್ಚುತ್ತಾ) routingನಿಂದ ತೆಗೆದುಹಾಕುತ್ತಿತ್ತು, ಆದರೆ ಅದರ ಕೋಟಾ ಬದಲಾಗದೆ ಇತ್ತು.
- callerನ ಸ್ಪಷ್ಟವಾದ `scope` ಆಯ್ಕೆಯು ಯಾವಾಗಲೂ ಆದ್ಯತೆ ಪಡೆಯುತ್ತದೆ (Antigravity `"exact"` ಅನ್ನು ಕಳುಹಿಸುತ್ತದೆ).

**ಉದ್ದೇಶ:** ಕೇವಲ ಒಂದು ಮಾದರಿ ಲಭ್ಯವಿಲ್ಲದಿರುವಾಗ ಅಥವಾ ಕೋಟಾ-ಮಿತಿಗೊಳಗಾದಾಗ ಸಂಪೂರ್ಣ connection ಅನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವುದನ್ನು ತಪ್ಪಿಸುವುದು.

**ಉದಾಹರಣೆಗಳು:**

- `429` ಹಿಂತಿರುಗಿಸುವ ಪ್ರತಿ-ಮಾದರಿ ಕೋಟಾ providerಗಳು
- ಒಂದು ಕಾಣೆಯಾದ ಮಾದರಿಗಾಗಿ `404` ಹಿಂತಿರುಗಿಸುವ ಸ್ಥಳೀಯ providerಗಳು
- Provider-ನಿರ್ದಿಷ್ಟ mode/model ಅನುಮತಿ ವೈಫಲ್ಯಗಳು (ಉದಾ., Grok modes)

**ಅನುಷ್ಠಾನ:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### ಮಾದರಿ Cooldowns ಡ್ಯಾಶ್ಬೋರ್ಡ್ (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

ಸಕ್ರಿಯ ಲಾಕ್ಔಟ್ಗಳನ್ನು ಇವುಗಳೊಂದಿಗೆ ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ: provider, connection, model, ಕಾರಣ, expiresAt. Operators ಕಾರ್ಡ್ನಿಂದ ಮಾದರಿಯನ್ನು ಕೈಯಾರೆ ಮರು-ಸಕ್ರಿಯಗೊಳಿಸಬಹುದು.

**REST API:**

- `GET /api/resilience/model-cooldowns` — ಸಕ್ರಿಯ ಲಾಕ್ಔಟ್ಗಳ ಪಟ್ಟಿ
- `DELETE /api/resilience/model-cooldowns` — ಕೈಯಾರೆ ಮರು-ಸಕ್ರಿಯಗೊಳಿಸುವುದು. Body: `{provider, connection, model}`. Auth: management.

### Cooldown Manager

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

ತಾತ್ಕಾಲಿಕ ಕಾರಣದಿಂದ routingನಿಂದ ಹೊರಗಿರುವ ಪ್ರತಿಯೊಂದು connectionಗಾಗಿ ಒಂದು ಪುಟ; ಪ್ರತಿಯೊಂದು provider ಪುಟವನ್ನು ತೆರೆಯುವ ಅಗತ್ಯವಿಲ್ಲ. ಇದು connection cooldownಗಳು, model lockoutಗಳು ಮತ್ತು terminal stateಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ, ಅವುಗಳನ್ನು ಪ್ರತಿ connectionಗೆ, ಆಯ್ಕೆಯೊಂದಕ್ಕೆ ಅಥವಾ providerನ ಎಲ್ಲಾ connectionಗಳಿಗೆ ತೆರವುಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಹೆಚ್ಚು ಹೊಂದಿಸಲಾಗುವ cooldown ನಿಯಮಗಳನ್ನು ಸಂಪಾದಿಸುತ್ತದೆ: `streamStallCooldown.enabled` ಮತ್ತು OAuth / API-key `connectionCooldown` ಮೂಲ cooldown ಹಾಗೂ ಗರಿಷ್ಠ backoff ಹಂತಗಳು (`PATCH /api/resilience` ಮೂಲಕ ಉಳಿಸಲಾಗುತ್ತದೆ). Terminal stateಗಳು (`banned`, `expired`, `credits_exhausted`) ಪಟ್ಟಿಯಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ, ಆದರೆ ಇಲ್ಲಿ ಎಂದಿಗೂ ತೆರವುಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ.

ಅದೇ ಪುಟದಲ್ಲಿರುವ **Error cooldown rules** ಕಾರ್ಡ್ operator error ನಿಯಮಗಳನ್ನು (`settings.providerErrorRules`) ಮತ್ತು ಪ್ರತಿ-provider catch-all ಡೀಫಾಲ್ಟ್ಗಳನ್ನು (`settings.providerErrorDefaults`) `PATCH /api/settings` ಮೂಲಕ ಸಂಪಾದಿಸುತ್ತದೆ — ಅವು ಹೇಗೆ ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತವೆ ಎಂಬುದಕ್ಕಾಗಿ §7 ಅಡಿಯಲ್ಲಿ "Operator-declared rules" ನೋಡಿ. ಅವಧಿಗಳು Default (ಸ್ಪಷ್ಟವಾದ cooldown ಇಲ್ಲ), 30 min, 1 h, 5 h, 24 h ಅಥವಾ 1 ರಿಂದ 43,200 ನಿಮಿಷಗಳವರೆಗೆ (30 ದಿನಗಳು) ಕಸ್ಟಮ್ ಆಗಿರಬಹುದು.

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — ಸ್ಥಿತಿ, ಉಳಿದ cooldown, backoff ಮಟ್ಟ, ಕೊನೆಯ error type ಮತ್ತು model lockoutಗಳೊಂದಿಗೆ connectionಗಳು (credentials ಇಲ್ಲದೆ)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` ಅಥವಾ `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### ಲಾಕ್ಔಟ್ settings UI + success-decay recovery (v3.8.23)

Model lockout ಯಾವಾಗಲೂ ಸಕ್ರಿಯವಾಗಿರುವ hardcoded ವರ್ತನೆಯಿಂದ, ತನ್ನದೇ settings ಕಾರ್ಡ್ ಮತ್ತು self-healing recovery ಮಾರ್ಗವನ್ನು ಹೊಂದಿರುವ ಸಂಪೂರ್ಣವಾಗಿ configurable, opt-in ವೈಶಿಷ್ಟ್ಯವಾಗಿ ಬದಲಾಗಿದೆ.

**Settings ಕಾರ್ಡ್:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
ಇದು ಮೇಲಿನ read-only `ModelCooldownsCard`ಗಿಂತ **ವಿಭಿನ್ನವಾಗಿದೆ** (ಅದು ಸಕ್ರಿಯ lockoutಗಳನ್ನು ಮಾತ್ರ
_ಪಟ್ಟಿಮಾಡುತ್ತದೆ_) — ಹೊಸ ಕಾರ್ಡ್ _ಪ್ಯಾರಾಮೀಟರ್ಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ_. ಡೀಫಾಲ್ಟ್ಗಳು `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`) ನಲ್ಲಿ ಇರುತ್ತವೆ:

| Setting                 | Default                          | Meaning                                                                        |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Master toggle — model lockout ಡೀಫಾಲ್ಟ್ ಆಗಿ **ಆಫ್** ಆಗಿರುತ್ತದೆ.                 |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | model-scoped failure ಎಂದು ಪರಿಗಣಿಸುವ upstream statuses.                         |
| `baseCooldownMs`        | `120_000` (120 s)                | ಮೊದಲ ವೈಫಲ್ಯಕ್ಕೆ ಆರಂಭಿಕ lockout ಅವಧಿ.                                           |
| `maxCooldownMs`         | `1_800_000` (30 min)             | ಹೆಚ್ಚಿಸಲಾದ cooldownನ ಗರಿಷ್ಠ ಮಿತಿ.                                              |
| `maxBackoffSteps`       | `10`                             | ಗರಿಷ್ಠ exponential-backoff escalation ಹಂತಗಳು.                                  |
| `useExponentialBackoff` | `true`                           | ಪುನರಾವರ್ತಿತ ವೈಫಲ್ಯಗಳು cooldown ಅನ್ನು exponential ರೀತಿಯಲ್ಲಿ ಹೆಚ್ಚಿಸಬೇಕೇ ಎಂಬುದು. |

Settings ಸಾಮಾನ್ಯ settings store ಮೂಲಕ ಉಳಿಯುತ್ತವೆ ಮತ್ತು resilience settings schema ಮೂಲಕ validate ಆಗುತ್ತವೆ; ಕಾರ್ಡ್
`baseCooldownMs`/`maxCooldownMs` ಅನ್ನು clamp ಮಾಡುತ್ತದೆ (`maxCooldownMs ≥ baseCooldownMs` ಜೊತೆಗೆ) ಮತ್ತು `maxBackoffSteps`ನ್ನೂ clamp ಮಾಡುತ್ತದೆ.

**Success-decay recovery:** recovery ಕೇವಲ timer expiry ಆಧಾರಿತವಲ್ಲ. ಆರೋಗ್ಯಕರ
ಪ್ರತಿಕ್ರಿಯೆಯು ಮಾದರಿಯ failure count ಅನ್ನು ಕ್ರಮೇಣ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ಹೀಗಾಗಿ
ಮಧ್ಯಂತರದಲ್ಲಿ ಚೇತರಿಸಿಕೊಂಡ ಮಾದರಿಯ escalation ನಿಲ್ಲುತ್ತದೆ (ಮತ್ತು lockout ತೆರವುಗೊಳ್ಳುತ್ತದೆ)
ಅದರ timer ಮುಗಿಯುವ ಮೊದಲು. ಯಶಸ್ವಿ combo targetನಲ್ಲಿ, `open-sse/services/combo.ts` `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`) ಅನ್ನು ಕರೆಯುತ್ತದೆ, ಇದು ಸಂಗ್ರಹಿತ
`failureCount` ಅನ್ನು ಅರ್ಧಕ್ಕೆ ಇಳಿಸುತ್ತದೆ (`Math.floor(failureCount / 2)`); ಅದು `0` ತಲುಪಿದಾಗ lockout
entry ಸಂಪೂರ್ಣವಾಗಿ ಅಳಿಸಲಾಗುತ್ತದೆ. ಇದರ counterpart `recordModelLockoutFailure()`
escalation window ಒಳಗಿನ ವೈಫಲ್ಯಗಳಲ್ಲಿ count ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ (ಮತ್ತು cooldown ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ). ಈ success-decay, ಸರಳ timer expiryಗೆ ಹೆಚ್ಚುವರಿಯಾಗಿದೆ —
ಯಾವುದೇ ಒಂದು ಮಾರ್ಗವು ಮಾದರಿಯನ್ನು ಮರು-ಸಕ್ರಿಯಗೊಳಿಸಬಹುದು.

**ಸ್ಥಿತಿ:** ಲಾಕ್ಔಟ್ಗಳನ್ನು **ಮೆಮೊರಿಯಲ್ಲೇ** ಇರಿಸಲಾಗುತ್ತದೆ (ಪ್ರತಿ ಪ್ರಕ್ರಿಯೆಯ `Map`s ನಲ್ಲಿ `ModelLockoutEntry`, ಇವುಗಳನ್ನು
`provider:connectionId:model` ಕೀ ಮೂಲಕ ಗುರುತಿಸಲಾಗುತ್ತದೆ; ನಿಖರ-ಸ್ಕೋಪ್ ಲಾಕ್ಗಳನ್ನು
`provider:connectionId:exact:model` ಕೀ ಮೂಲಕ ಗುರುತಿಸಲಾಗುತ್ತದೆ), ಇವು DB ಯಲ್ಲಿ
ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ — ಮರುಪ್ರಾರಂಭಿಸಿದಾಗ ಅವು ಕಳೆದುಹೋಗುತ್ತವೆ. _ಸೆಟ್ಟಿಂಗ್ಗಳನ್ನು_ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ; ಸಕ್ರಿಯ
ಲಾಕ್ಔಟ್ _ಸ್ಥಿತಿ_ ಕ್ಷಣಿಕವಾಗಿರುತ್ತದೆ.

---

## 4. ಕೋಟಾ-ಹಂಚಿಕೆ ಏಕಕಾಲಿಕ ನಿಯಂತ್ರಣ (v3.8.36)

ಚಂದಾದಾರಿಕೆ ಖಾತೆಗಳು (GLM, MiniMax, ಇತ್ಯಾದಿ) ಸಾಮಾನ್ಯವಾಗಿ ~ 1-3 ಏಕಕಾಲೀನ ವಿನಂತಿಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತವೆ; ಮೀರಿದರೆ 429ಗಳು ಮತ್ತು ಕೂಲ್ಡೌನ್ಗಳನ್ನು ಪ್ರಚೋದಿಸುತ್ತದೆ. ಇದು ಅಡಿಯಲ್ಲಿ ತೀವ್ರವಾಗಿರುತ್ತದೆ** ಕೋಟಾ-ಪಾಲು** (`qtSd/…`) ಕಾಂಬೊಗಳು, ಅಲ್ಲಿ ಹಲವಾರು API ಕೀಗಳು ಒಂದು ಅಪ್ಸ್ಟ್ರೀಮ್ ಖಾತೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. ಮೂರು ಲೇಯರ್ಗಳು ಹಂಚಿದ ಖಾತೆಯನ್ನು ಪ್ರವಾಹಕ್ಕೆ ಒಳಗಾಗದಂತೆ ಇರಿಸುತ್ತವೆ.

### ಪ್ರತಿ-ಸಂಪರ್ಕ ಏಕಕಾಲಿಕ ಕ್ಯಾಪ್ (`max_concurrent`)

ಪ್ರತಿ ಪೂರೈಕೆದಾರ ಸಂಪರ್ಕವು `max_concurrent` ಸೀಲಿಂಗ್ ಅನ್ನು ಘೋಷಿಸಬಹುದು (`provider_connections.max_concurrent`, ಸಂಪರ್ಕ ಮಾದರಿಯಲ್ಲಿ ಹೊಂದಿಸಲಾಗಿದೆ / API / DB). ಯಾವುದೇ ಮಿತಿಯಿಲ್ಲದೆ ಅದನ್ನು ಖಾಲಿ ಬಿಡಿ. ಇದು — ಕೆಳಗಿನ ಧಾರಾವಾಹಿ ಲೇಯರ್ ಅನ್ನು ಚಾಲನೆ ಮಾಡುವ ಏಕೈಕ ನಾಬ್ ಆಗಿದ್ದು ಅದನ್ನು ಖಾತೆಯ ನೈಜ ಏಕಕಾಲಿಕತೆಗೆ ಹೊಂದಿಸುತ್ತದೆ (ಉದಾ GLM ~ 1, MiniMax ~ 2).

### ಪ್ರತಿ ಮಾದರಿಯ ಏಕಕಾಲಿಕ ಕ್ಯಾಪ್ಸ್ (`modelConcurrency`)

ಸಂಪರ್ಕವು ಅದರ `rateLimitOverrides` ನಕ್ಷೆಯೊಳಗೆ ನಿಖರವಾದ ಪ್ರತಿ-ಮಾದರಿ ಏಕಕಾಲಿಕ ಸೀಲಿಂಗ್ಗಳನ್ನು ಹೆಚ್ಚುವರಿಯಾಗಿ ಘೋಷಿಸಬಹುದು:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

ಸಂಪರ್ಕ ಮಾದರಿಯಲ್ಲಿ ಹೊಂದಿಸಿ (** ದರ ಮಿತಿಯು → ಪ್ರತಿ-ಮಾದರಿ ಏಕಕಾಲಿಕ ಕ್ಯಾಪ್ಗಳನ್ನು ಅತಿಕ್ರಮಿಸುತ್ತದೆ** , ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು `model=cap` ) ಅಥವಾ ಅದೇ JSON ಆಕಾರದೊಂದಿಗೆ `PATCH /api/providers/[id]` ಮೂಲಕ. ಪ್ರಮುಖ ಶಬ್ದಾರ್ಥಗಳು:

- **ಸಂಪರ್ಕ-ವ್ಯಾಪಕ ಮತ್ತು ಮಾದರಿ-ನಿರ್ದಿಷ್ಟ:** `maxConcurrent` ಹಂಚಿಕೆಯ ಸಂಪರ್ಕ-ವಿಶಾಲ ಸೀಲಿಂಗ್ ಆಗಿ ಉಳಿದಿದೆ. ಎರಡೂ ಅನ್ವಯಿಸಿದಾಗ, ಎರಡೂ ಗೇಟ್ಗಳನ್ನು ಒಂದೇ ಸಂಯೋಜಿತ ಗೇಟ್ನಲ್ಲಿ (`global → provider → account → model`) ಪರಮಾಣುವಾಗಿ ಪಡೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ; ಪರಿಣಾಮಕಾರಿ ನಡವಳಿಕೆಯು ಕಟ್ಟುನಿಟ್ಟಾದ ಅನ್ವಯವಾಗುವ ಮಿತಿಯಾಗಿದೆ.
- **ನಿಖರವಾದ ಮಾದರಿ-ಕೀ ಹೊಂದಾಣಿಕೆ:** ಕೀಲಿಯು — ಅನ್ನು ರೂಟಿಂಗ್ ಮಾಡಿದ ನಂತರ ಎಕ್ಸಿಕ್ಯೂಟರ್ಗೆ ಮಾದರಿ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು ರವಾನಿಸಲಾಗಿದೆ, ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಬೇರ್ ಅಪ್ಸ್ಟ್ರೀಮ್ ಮಾಡೆಲ್ ಐಡಿ (`glm-5`), ಕ್ಲೈಂಟ್-ಸೈಡ್ `provider/model` ಅಲಿಯಾಸ್ ಅಲ್ಲ (`zai/glm-5` `glm-5` ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ). ಮೌಲ್ಯಗಳು ಧನಾತ್ಮಕ-ಪೂರ್ಣಾಂಕ ಏಕಕಾಲೀನ-ವಿನಂತಿ ಸೀಲಿಂಗ್ಗಳಾಗಿವೆ.
- **ಸ್ಥಳೀಯ ಸರತಿ ಸಾಲಿನಲ್ಲಿ, ಯಾವುದೇ ಅನ್ವೇಷಣೆ ಇಲ್ಲ:** ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ queue/timeout ಸೆಮ್ಯಾಂಟಿಕ್ಸ್ನೊಂದಿಗೆ ಹೆಚ್ಚುವರಿ ವಿನಂತಿಗಳು ಸ್ಥಳೀಯವಾಗಿ ಸರದಿಯಲ್ಲಿವೆ (ಟೈಪ್ ಮಾಡಿದ `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ಪ್ರವೇಶ ದೋಷಗಳು). OmniRoute ಅಪ್ಸ್ಟ್ರೀಮ್ ನೀತಿಯನ್ನು ಅನ್ವೇಷಿಸುವುದಿಲ್ಲ ಅಥವಾ ಊಹಿಸುವುದಿಲ್ಲ — ಇದು ಆಪರೇಟರ್ ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ ನಿಖರವಾದ ಸೀಲಿಂಗ್ಗಳನ್ನು ಜಾರಿಗೊಳಿಸುತ್ತದೆ. ಸ್ಯಾಚುರೇಟೆಡ್ ಮಾಡೆಲ್ ಗೇಟ್ ಒದಗಿಸುವವರನ್ನು ಎಂದಿಗೂ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವುದಿಲ್ಲ ಮತ್ತು ಶಾಶ್ವತ ಮಾದರಿ ಲಾಕ್ಔಟ್ ಅನ್ನು ಎಂದಿಗೂ ರಚಿಸುವುದಿಲ್ಲ; ಅಪ್ಸ್ಟ್ರೀಮ್ 429/cooldown/fallback ವರ್ತನೆಯು ದೋಷ ಬ್ಯಾಕ್ಸ್ಟಾಪ್ ಆಗಿ ಉಳಿದಿದೆ.
- **ಪ್ರತಿ ಸಂಪರ್ಕ, ಪ್ರತಿ ಪ್ರಕ್ರಿಯೆಯ ವ್ಯಾಪ್ತಿ:** ಕ್ಯಾಪ್ಸ್ ಪ್ರತಿ ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕ ಮತ್ತು ಮೆಮೊರಿಯಲ್ಲಿ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಅಪ್ಸ್ಟ್ರೀಮ್ API ಕೀಯನ್ನು ಮರುಬಳಕೆ ಮಾಡುವ ಎರಡು ಸಂಪರ್ಕಗಳು ಪರಸ್ಪರ ಹೊಂದಾಣಿಕೆಯಾಗುವುದಿಲ್ಲ.
- **ಕಾನ್ಫಿಗರ್ ಮಾಡದಿರುವುದು ಎಂದರೆ ಬದಲಾಗದೆ:** ನಕ್ಷೆಯನ್ನು ಬಿಟ್ಟುಬಿಡುವುದು (ಅಥವಾ ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಕ್ಷೇತ್ರವನ್ನು ಖಾಲಿ ಬಿಡುವುದು) ಯಾವುದೇ ಮಾದರಿ ಗೇಟ್ ಅನ್ನು ಸೇರಿಸುವುದಿಲ್ಲ. ಯಾವುದೇ ಸಾರ್ವತ್ರಿಕ ಪೂರೈಕೆದಾರರ ಮಿತಿಯನ್ನು ಪ್ರತಿಪಾದಿಸದೆಯೇ ಉದಾಹರಣೆ ಕಾನ್ಫಿಗರೇಶನ್:

```text
glm-5=1
glm-4.7=3
```

### ಕೋಟಾ-ಹಂಚಿಕೆ ವಿನಂತಿ ಧಾರಾವಾಹಿ

ಕೋಟಾ-ಹಂಚಿಕೆ ರವಾನೆಯು ಧನಾತ್ಮಕ `max_concurrent` ಘೋಷಿಸುವ ಸಂಪರ್ಕವನ್ನು ಗುರಿಪಡಿಸಿದಾಗ, ಅದಕ್ಕೆ ಏಕಕಾಲಿಕ ವಿನಂತಿಗಳು** ಖಾತೆ** ಪ್ರತಿ-ಕನೆಕ್ಷನ್ ಸೆಮಾಫೋರ್ (ಕೀ `qsconn:<connectionId>`) ಮೂಲಕ ಧಾರಾವಾಹಿಯಾಗಿವೆ: ಹೆಚ್ಚುವರಿ ವಿನಂತಿಗಳು** ಸರದಿಯಲ್ಲಿ ಕಾಯಿರಿ** ಬದಲಿಗೆ ಖಾತೆಗೆ ಪ್ರವಾಹ. ಇದು** ವಿಫಲ-ತೆರೆದ** — ಒಂದು ಸ್ಯಾಚುರೇಟೆಡ್ ಕ್ಯೂ ಅಥವಾ ಟೈಮ್ಔಟ್ ಸ್ಲಾಟ್ ಇಲ್ಲದೆ ಮುಂದುವರಿಯುತ್ತದೆ ಬದಲಿಗೆ ಕಳುಹಿಸಬಹುದಾದ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸುತ್ತದೆ. ಟಾಗಲ್ ಇನ್ ಮಾಡಿ** ಸೆಟ್ಟಿಂಗ್ಗಳು → ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ → ಕೋಟಾ-ಪಾಲು ಪ್ರತಿ-ಸಂಪರ್ಕ ಏಕಕಾಲಿಕತೆ** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, ಡೀಫಾಲ್ಟ್ ಆನ್). `max_concurrent` ಕ್ಯಾಪ್ ಇಲ್ಲದೆ ವರ್ತನೆಯು ಬದಲಾಗುವುದಿಲ್ಲ.

> ಕೋಟಾ-ಶೇರ್ ರೂಟಿಂಗ್ ಗೇಟ್ (`selectQuotaShareTarget`, DRR + P2C) ಸ್ವತಃ ವಿಫಲವಾಗಿದೆ-ತೆರೆದಿದೆ ಮತ್ತು ಏಕ-ಸಂಪರ್ಕ ಪೂಲ್ನೊಂದಿಗೆ ಅಟ್-ಕ್ಯಾಪ್ ಸಂಪರ್ಕ — ಅನ್ನು ಮಾತ್ರ _deprioritizes_ ಇದು ಕಠಿಣ-ಮಿತಿಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಸೆಮಾಫೋರ್ ನಿಜವಾಗಿ ಪ್ರವಾಹವನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ.

### ಕಾಂಬೊ ಕೂಲ್ಡೌನ್-ಅರಿವು ಮರುಪ್ರಯತ್ನಿಸಿ

ಪ್ರತಿ ಕಾಂಬೊ ತಂತ್ರಕ್ಕೆ (ಸಕ್ರಿಯಗೊಳಿಸಿದಾಗ), SHORT ಅಸ್ಥಿರ ಕೂಲ್ಡೌನ್ಗಾಗಿ 429 ಅನ್ನು ಸ್ಫಟಿಕೀಕರಿಸುವ ವಿನಂತಿಯು ಅದನ್ನು ಕಾಯುತ್ತದೆ ಮತ್ತು 429 — ಅನ್ನು ಹಿಂತಿರುಗಿಸುವ ಬದಲು ಮರು-ರವಾನೆ ಮಾಡುತ್ತದೆ, ಇದು ಜೆಮಿನಿ-ಕ್ಲಾಸ್ TPM/RPM ವಿಂಡೋಗಳನ್ನು (~ 60s ಮರುಪ್ರಯತ್ನದ ನಂತರ) ಬಹು-ಮಾದರಿ 2 ಹಿಟ್ ಕಾಂಬೋಸ್ನ ಕಾಂಬೊಸ್-ಎರಡೂ ಟಾರ್ಗೆಟ್ಮೊಗಳಲ್ಲಿ ಪ್ರತಿ ಮಾದರಿ ದರ ಮಿತಿ. ರಲ್ಲಿ `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ನಿಂದ ಪರಿಮಿತಿ** ಸೆಟ್ಟಿಂಗ್ಗಳು → ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ** . ಇದು ಎಂದಿಗೂ `quota_exhausted` (ಮಧ್ಯರಾತ್ರಿಯವರೆಗೆ ಲಾಕ್) ಅಥವಾ auth/not-found ಕಾರಣಗಳಿಗಾಗಿ ಕಾಯುವುದಿಲ್ಲ. `comboTimeoutMs` ಸೆಟ್ನೊಂದಿಗೆ, ಆ ಗಡುವಿನ ಮೊದಲು ಮುಗಿಸಲು ಸಾಧ್ಯವಾಗದ ಕಾಯುವಿಕೆ ಪ್ರಾರಂಭವಾಗುವುದಿಲ್ಲ (#18998): ಕಾಂಬೊ `COMBO_TIMEOUT` 504 ಬದಲಿಗೆ ಅದರ ಟರ್ಮಿನಲ್ ಪ್ರತಿಕ್ರಿಯೆಯೊಂದಿಗೆ ಒಮ್ಮೆಗೆ ಉತ್ತರಿಸುತ್ತದೆ.

`config.comboCooldownWaitEnabled: false` ನೊಂದಿಗೆ ಕಾಂಬೊ ಆಯ್ಕೆಯಿಂದ ಹೊರಗುಳಿಯಬಹುದು. ಅಕ್ಷರಶಃ `false` ಮಾತ್ರ ಈ ಹಂಚಿದ ಕಾಂಬೊ ವೇಯ್ಟ್ಗಳನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ (ಪೋಸ್ಟ್ ಡಿಸ್ಪ್ಯಾಚ್ ಕೂಲ್ಡೌನ್ ಮತ್ತು ಪ್ರಿ-ಡಿಸ್ಪ್ಯಾಚ್ circuit-open/model-lock ವೇಟ್ಸ್) ಮತ್ತು ಅವರ ವೇಯ್ಟ್-ಬಜೆಟ್ ಟೈಮ್ಔಟ್-ಫ್ಲೋರ್ ಎಕ್ಸ್ಟೆನ್ಶನ್. ಕಾಣೆಯಾಗಿದೆ ಅಥವಾ `true` ಜಾಗತಿಕ ನೀತಿಯನ್ನು ಸಂರಕ್ಷಿಸುತ್ತದೆ; `true` ಜಾಗತಿಕವಾಗಿ ಅಶಕ್ತಗೊಂಡ ಕಾಯುವಿಕೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಸ್ಪಷ್ಟವಾದ `targetTimeoutMs` ಇನ್ನೂ ಗೆಲ್ಲುತ್ತದೆ. ಈ ಆಯ್ಕೆಯಿಂದ ಹೊರಗುಳಿಯುವಿಕೆಯು ಪ್ರತ್ಯೇಕ ಸ್ಥಳೀಯ-ಕೋಡೆಕ್ಸ್ ಟರ್ನ್-ಪಿನ್ ಪೂರ್ವ-ರವಾನೆ ಕಾಯುವಿಕೆಯನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.

ಅದೇ ಗೇಟ್ ಪ್ರೀ-ಡಿಸ್ಪ್ಯಾಚ್ ಕೇಸ್ (#16319) ಅನ್ನು ಆವರಿಸುತ್ತದೆ: ಯಾವುದೇ ಪ್ರಯತ್ನವನ್ನು ಮಾಡುವ ಮೊದಲು ಕಾಂಬೊದ ಪ್ರತಿಯೊಂದು ಗುರಿಯನ್ನು ಸ್ಕಿಪ್ ಮಾಡಿದಾಗ, ಅದರ ಮಾದರಿಯು ಒಂದು ಸಣ್ಣ ತಾತ್ಕಾಲಿಕ ಲಾಕ್ಔಟ್ನಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳುತ್ತದೆ, ಶೂನ್ಯ-ಪ್ರಯತ್ನದ ಮಾರ್ಗವು ಸುಳಿವು-ಕಡಿಮೆ `503 ALL_TARGETS_SKIPPED` ಉತ್ತರಿಸುವ ಬದಲು ಅದೇ ಸೀಲಿಂಗ್ಗಳ ಅಡಿಯಲ್ಲಿ ಲಾಕ್ ಔಟ್ ಅನ್ನು ಕಾಯುತ್ತದೆ ಮತ್ತು ಮರು-ರವಾನೆ ಮಾಡುತ್ತದೆ. ಯಾವುದೇ ಕಾಯುವಿಕೆಯನ್ನು ಅನುಮತಿಸದಿದ್ದಾಗ (ಸೀಲಿಂಗ್, ಪ್ರಯತ್ನ ಅಥವಾ ಬಜೆಟ್ ಖಾಲಿಯಾಗಿದೆ, ಅಥವಾ ವೈಶಿಷ್ಟ್ಯವು ಆಫ್ ಆಗಿದೆ), ಟರ್ಮಿನಲ್ ಪ್ರತಿಕ್ರಿಯೆಯು `429 rate_limit_error` ಸಾಗಿಸುವ `retry_after` / `reset_at` ಗೆ ಆರಂಭಿಕ ಅಸ್ಥಿರ ಲಾಕ್ ಮುಕ್ತಾಯದಿಂದ ನವೀಕರಿಸುತ್ತದೆ; ಕೋಟಾ, ದೃಢೀಕರಣ ಮತ್ತು ಕಂಡುಬಂದಿಲ್ಲದ ಲಾಕ್ಗಳು ಸುಳಿವು-ಕಡಿಮೆ 503 ಅನ್ನು ಇರಿಸುತ್ತವೆ.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. ರಿಕ್ವೆಸ್ಟ್ ಕ್ಯೂ ಅಡ್ಮಿಷನ್ ಕಂಟ್ರೋಲ್ (v3.8.49 · issue #6593)

**ವ್ಯಾಪ್ತಿ**: ಪ್ರತಿ-ಪ್ರೊವೈಡರ್+ಕನೆಕ್ಷನ್ ಸ್ಥಳೀಯ ರೇಟ್-ಲಿಮಿಟ್ ಕ್ಯೂ (`open-sse/services/rateLimitManager.ts`, Bottleneck ಮೂಲಕ ಬೆಂಬಲಿತ), ಮೇಲಿನ ಮೂರು ಕ್ರಮಗಳಿಗಿಂತ ಒಂದು ಪದರ ಕೆಳಗಿನದ್ದು.

**`maxWaitMs` ಕ್ಯೂ ಕಾಯುವಿಕೆಯನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ; `executionMaxWaitMs` ಎಕ್ಸಿಕ್ಯೂಶನ್ ಅನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ.** ಈ ಎರಡನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಪ್ರತ್ಯೇಕಿಸಲಾಗಿದೆ, ಮತ್ತು ಯಾವುದೂ ಇನ್ನೊಂದಕ್ಕೆ ಪೂರೈಕೆ ನೀಡುವುದಿಲ್ಲ.

`resilienceSettings.requestQueue.maxWaitMs` ಎಂದರೆ **ಕ್ಯೂ-ಕಾಯುವಿಕೆ ಬಜೆಟ್**: ಇದು ಪ್ರೊವೈಡರ್ ಸ್ಲಾಟ್ಗಾಗಿ ಕಾಯುವುದನ್ನು ಮತ್ತು ನಂತರ QUEUED ಸ್ಥಿತಿಯಲ್ಲಿ ಕುಳಿತಿರುವುದನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ, ಮತ್ತು ಜಾಬ್ QUEUED ಸ್ಥಿತಿಯನ್ನು ಬಿಟ್ಟು ಎಕ್ಸಿಕ್ಯೂಟ್ ಆಗಲಾರಂಭಿಸಿದ ಕ್ಷಣವೇ ಅದರ ಟೈಮರ್ ತೆರವುಗೊಳ್ಳುತ್ತದೆ (`rateLimitManager.ts`, `wrappedFn`). ಇದನ್ನು ಮೀರಿದ ರಿಕ್ವೆಸ್ಟ್ ಎಂದಿಗೂ ಅಪ್ಸ್ಟ್ರೀಮ್ ತಲುಪುವುದಿಲ್ಲ. ಡೀಫಾಲ್ಟ್ 30000ms, ಇದನ್ನು `src/lib/resilience/settings.ts` ನಲ್ಲಿ `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` ಪೂರೈಸುತ್ತದೆ ಮತ್ತು `tests/unit/ratelimit-admission-control-6593.test.ts` ಪಿನ್ ಮಾಡುತ್ತದೆ — ಆದ್ದರಿಂದ ಇದನ್ನು ಬದಲಾಯಿಸಿದರೆ ಆ ಟೆಸ್ಟ್ ಕೆಂಪಾಗುತ್ತದೆ, ಈ ಪ್ಯಾರಾಗ್ರಾಫ್ ಮೌನವಾಗಿ ಹಳೆಯದಾಗಿ ಉಳಿಯುವುದಿಲ್ಲ.

`resilienceSettings.requestQueue.executionMaxWaitMs` ಅನ್ನು Bottleneck ಜಾಬ್ `expiration` ಆಗಿ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಇದರ ಟೈಮರ್ ಡಿಸ್ಪ್ಯಾಚ್ ನಂತರ ಮಾತ್ರ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ತಮ್ಮದೇ ಆದ ಅಪ್ಸ್ಟ್ರೀಮ್ ಟೈಮ್ಔಟ್ ಇಲ್ಲದ ಎಕ್ಸಿಕ್ಯೂಟರ್ಗಳಿಗೆ ಇದು ಬ್ಯಾಕ್ಸ್ಟಾಪ್ ಆಗಿದೆ, ಮತ್ತು ಎಕ್ಸಿಕ್ಯೂಟರ್ನ ಸ್ವಂತ fetch-start ಟೈಮ್ಔಟ್ ಇದಕ್ಕಿಂತ ಉದ್ದವಾಗಿದ್ದಾಗ ಅದರ ಮಟ್ಟಕ್ಕೆ ಏರಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಆರೋಗ್ಯಕರ ಇನ್-ಫ್ಲೈಟ್ ರೆಸ್ಪಾನ್ಸ್ ಅನ್ನು ಕತ್ತರಿಸುವುದಿಲ್ಲ. ಡೀಫಾಲ್ಟ್ 600000ms (10 ನಿಮಿಷ).

ಕ್ಯೂ ಬಜೆಟ್ ಅನ್ನು `expiration` ಗೆ ಪೂರೈಸುವುದೇ ಹಿಂದೆ ನಾನ್-ಇಂಕ್ರಿಮೆಂಟಲ್ ಗೇಟ್ವೇಗಳನ್ನು ಮಿಡ್-ಫ್ಲೈಟ್ನಲ್ಲಿ ಕೊಲ್ಲುತ್ತಿದ್ದದ್ದು — ಅವು ಮೊದಲ ಬೈಟ್ಗಳಿಗೆ ಮೊದಲು ನಿಮಿಷಗಳ ಕಾಲ ಕಾನೂನುಬದ್ಧವಾಗಿ ರನ್ ಆಗುತ್ತವೆ — ಮತ್ತು ಅದಕ್ಕಾಗಿಯೇ expiration ಅನ್ನು `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ಆಗಿ ಮೇಲ್ಮೈಗೆ ತರಲಾಗುತ್ತದೆ, ಆದರೆ ಕ್ಯೂ ಬಜೆಟ್ ಕ್ಯೂ-ಟೈಮ್ಔಟ್ ಕೋಡ್ ಅನ್ನು ಹೊಂದಿರುತ್ತದೆ. ಎರಡನ್ನೂ `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ಅಥವಾ ಡ್ಯಾಶ್ಬೋರ್ಡ್ (**Settings → Resilience**) ಮೂಲಕ ಓವರ್ರೈಡ್ ಮಾಡಬಹುದು. ಎರಡನ್ನೂ ನಾರ್ಮಲೈಜ್ ಮಾಡಿದಾಗ 1ms–24h ಗೆ ಕ್ಲಾಂಪ್ ಮಾಡಲಾಗುತ್ತದೆ.

**ಎರಡಕ್ಕೂ ಆದ್ಯತೆ:** env var ಕೇವಲ _ಡೀಫಾಲ್ಟ್_ ಅನ್ನು ಪೂರೈಸುತ್ತದೆ. `resilienceSettings.requestQueue` ನಲ್ಲಿ ಪರ್ಸಿಸ್ಟ್ ಮಾಡಲಾದ ಮೌಲ್ಯ (ಡ್ಯಾಶ್ಬೋರ್ಡ್ / API patch, `key_value` ನಲ್ಲಿ ಸಂಗ್ರಹ) ಅದನ್ನು ಗೆಲ್ಲುತ್ತದೆ, ಮತ್ತು ಪ್ರತಿ-ಕನೆಕ್ಷನ್ `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ಅದನ್ನೂ ಗೆಲ್ಲುತ್ತದೆ. ಆದ್ದರಿಂದ ಈಗಾಗಲೇ ಪರ್ಸಿಸ್ಟ್ ಮಾಡಲಾದ ಮೌಲ್ಯವಿರುವ ಡಿಪ್ಲಾಯ್ಮೆಂಟ್ನಲ್ಲಿ env var ಹೊಂದಿಸಿದರೆ ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ — ಬದಲಿಗೆ ಪರ್ಸಿಸ್ಟ್ ಮಾಡಲಾದ ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು ತೆರವುಗೊಳಿಸಿ ಅಥವಾ ಅಪ್ಡೇಟ್ ಮಾಡಿ.

ಕ್ಯೂ ನಿವಾಸ ಅವಧಿಯನ್ನು `maxWaitMs` ಮಿತಿಗೊಳಿಸುತ್ತದೆ; ಕೆಳಗಿನ `maxQueueDepth` ಒಮ್ಮೆ ಎಷ್ಟು ಕಾಲರ್ಗಳು ಕ್ಯೂನಲ್ಲಿರಬಹುದು ಎಂಬುದನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ.

**ಬಾಡಿ-ಸೂಚಿತ ರಿಟ್ರೈಗಳು: ಪೇಸಿಂಗ್ vs ಲಾಕ್ಔಟ್.** 429 ಬಾಡಿ ತನ್ನದೇ ಕಾಯುವಿಕೆಯನ್ನು ಹೆಸರಿಸಬಹುದು (Gemini `RetryInfo.retryDelay`, "retry after Ns" ಪಠ್ಯ), ಇದನ್ನು `updateFromResponseBody` ಓದುತ್ತದೆ. ಕನೆಕ್ಷನ್ನ `maxWaitMs` ಗೆ ಹೊಂದುವ ಕಾಯುವಿಕೆ ಪೇಸಿಂಗ್ ಆಗಿದೆ: ಲಿಮಿಟರ್ ಆ ಅವಧಿಗೆ ತನ್ನ ರಿಸರ್ವಾಯರ್ ಅನ್ನು ಖಾಲಿ ಮಾಡುತ್ತದೆ ಮತ್ತು ಅದು ಮತ್ತೆ ತುಂಬಿದಾಗ ಕ್ಯೂನಲ್ಲಿರುವ ಕಾಲ್ಗಳು ಡಿಸ್ಪ್ಯಾಚ್ ಆಗುತ್ತವೆ. `maxWaitMs` ಗಿಂತ ಉದ್ದವಾದ ಕಾಯುವಿಕೆಯನ್ನು ಕ್ಯೂ ಕುಳಿತು ಕಾಯಲು ಸಾಧ್ಯವಿಲ್ಲ — Gemini ಖಾಲಿಯಾದ ದೈನಂದಿನ ಕೋಟಾಕ್ಕೆ `retryDelay: "86399s"` ನೊಂದಿಗೆ ಉತ್ತರಿಸುತ್ತದೆ. ಮರುನಿರ್ಮಿತ 429 ರ ಮೇಲಿನ ರಿಲೇ ಆಗಿರುವ `Retry-After` (#16528) ಈಗಾಗಲೇ ಫಾಲ್ಬ್ಯಾಕ್ ಎಂಜಿನ್ ಆ ವಿಂಡೋಗೆ ಮಾಡೆಲ್ ಅನ್ನು ಲಾಕ್ ಮಾಡುವಂತೆ ಮಾಡುತ್ತದೆ, ಆದರೆ ಅದಕ್ಕಾಗಿ ಲಿಮಿಟರ್ ಅನ್ನೂ ಪಾಜ್ ಮಾಡುವುದು ಕೀಯನ್ನು ಮುಂಚಿತವಾಗಿ ತಲುಪುವ ಯಾವುದೇ ಕಾಲ್ ಅನ್ನು (ಉದಾಹರಣೆಗೆ ರೆಸಿಲಿಯನ್ಸ್ ರಿಸೆಟ್ ನಂತರ) ಇಡೀ `maxWaitMs` ಅವಧಿಗೆ ನಿಲ್ಲಿಸುತ್ತದೆ. ಅಂಥ ಕಾಯುವಿಕೆ ಟೈಪ್ಡ್ Google `RetryInfo` ವಿವರದಿಂದ (`google_rpc_retry_info` ಪ್ರೊವೆನೆನ್ಸ್) ಬಂದಾಗ ಮತ್ತು ಕೀಯ ಲಿಮಿಟರ್ ಈಗಾಗಲೇ ಮಾಡೆಲ್ಗೆ ಸ್ಕೋಪ್ ಆಗಿದ್ದಾಗ (`getLimiterKey` ನೋಡಿ), 429 ಬದಲಿಗೆ ಆ ಕನೆಕ್ಷನ್ನಲ್ಲಿ ಮಾಡೆಲ್ ಲಾಕ್ಔಟ್ ಆಗುತ್ತದೆ (`open-sse/services/rateLimitManager/bodyRetryPause.ts` ನಲ್ಲಿರುವ `lockModelForLongBodyRetry`, 24h ಗೆ ಕ್ಯಾಪ್), ಮತ್ತು ಲಿಮಿಟರ್ ಅನ್ನು ಪಾಜ್ ಮಾಡದೆ ಬಿಡಲಾಗುತ್ತದೆ. ಅಕೌಂಟ್ ಸಿಲೆಕ್ಷನ್ ಆ ಲಾಕ್ ಮೂಲಕ `isModelLocked()` ನಿಂದ ಸ್ಕಿಪ್ ಆಗುತ್ತದೆ, ಮತ್ತು ಕನೆಕ್ಷನ್ಗೆ ಪಿನ್ ಆದ ಟಾರ್ಗೆಟ್ಗಳಿಗಾಗಿ ಕಾಂಬೊ ಪ್ರಿ-ಡಿಸ್ಪ್ಯಾಚ್ ಗೇಟ್ ಕೂಡ ಹಾಗೆಯೇ ಸ್ಕಿಪ್ ಆಗುತ್ತದೆ. antigravity ನಲ್ಲಿ, ಅದರ ಲಿಮಿಟರ್ ಪ್ರತಿ ಕೋಟಾ ಕುಟುಂಬಕ್ಕೆ ಇರುವುದರಿಂದ, ಲಾಕ್ ನಿಖರವಾದ ಮಾಡೆಲ್ ಮೇಲಿರುತ್ತದೆ — ಅದರ ಇತರ ಕೋಟಾ ಲಾಕ್ಗಳಂತೆಯೇ. ಅಲಿಯಾಸ್ ಅದನ್ನು ಆ ಮಾಡೆಲ್ಗೆ ರಿಸಾಲ್ವ್ ಮಾಡಿದಾಗ ಕ್ಲಯಂಟ್ ಕೇಳಿದ ಹೆಸರನ್ನೂ ಲಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಆ ಚೆಕ್ಗಳು ರಿಕ್ವೆಸ್ಟ್ ಮಾಡಲಾದ ಹೆಸರನ್ನು ಬಳಸುತ್ತವೆ; ಅದನ್ನು ನಿಖರವಾಗಿ ಲಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ (`lockExactModel`), ಆದ್ದರಿಂದ antigravity ಕೋಟಾ ಕುಟುಂಬವನ್ನೋ ಅಥವಾ codex ಸ್ಕೋಪ್ ಅನ್ನೋ ದಾಟುವ ಅಲಿಯಾಸ್ ಎಂದಿಗೂ ತನ್ನದನ್ನೇ ಲಾಕ್ ಮಾಡುವುದಿಲ್ಲ. ಪ್ರೋಸ್ ಹಿಂಟ್, ಟೈಪ್ ಮಾಡದ `retryDelay`, ಅಥವಾ ಇಡೀ ಕನೆಕ್ಷನ್ನಿಂದ ಹಂಚಿಕೊಂಡ ಲಿಮಿಟರ್ ಪಾಜ್ ಅನ್ನು ಉಳಿಸುತ್ತದೆ. 429 ಪಾತ್ ಈಗಷ್ಟೇ ಮರುನಿರ್ಮಿಸಿದ ಲಿಮಿಟರ್ ಪಾಜ್ ಆದಾಗ, ಉಳಿದ ಕ್ಯೂ ಸಮಯವು ಪಾಜ್ ಮುಗಿಯುವ ಮೊದಲೇ ಮುಗಿಯುವ ಕಾಲರ್ ಅನ್ನು ಕೂಡಲೇ ಕ್ಯೂ-ಟೈಮ್ಔಟ್ ಕೋಡ್ನೊಂದಿಗೆ (`checkLimiterPause`) ತಿರಸ್ಕರಿಸಲಾಗುತ್ತದೆ — ಆ ಸಮಯವನ್ನು ಕಾಯುವ ಬದಲು; ದಾಖಲಾದ ಅಂತ್ಯವನ್ನು ಲಿಮಿಟರ್ ನಿರ್ಮಾಣಕ್ಕೆ ಮೊದಲು ಆಂಕರ್ ಮಾಡಲಾಗುತ್ತದೆ, ಅಲ್ಲಿ Bottleneck ತನ್ನ ರಿಫ್ರೆಶ್ ಕ್ಲಾಕ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ, ಮತ್ತು ರಿಸರ್ವಾಯರ್ಗೆ ನಂತರದ ಯಾವುದೇ ಬದಲಾವಣೆ ಅದನ್ನು ಮರೆತುಬಿಡುತ್ತದೆ. `tests/unit/rate-limit-long-body-retry-lockout.test.ts` ಮತ್ತು `tests/unit/rate-limit-body-retry-pause.test.ts` ಮೂಲಕ ಕವರ್ ಆಗಿದೆ.

**`maxQueueDepth` — ಆಪ್ಟ್-ಇನ್ ಅಡ್ಮಿಷನ್ ಕ್ಯಾಪ್ (ಹೊಸದು).** `resilienceSettings.requestQueue.maxQueueDepth` ಒಂದು ಪ್ರೊವೈಡರ್+ಕನೆಕ್ಷನ್ಗೆ ಒಮ್ಮೆ ಎಷ್ಟು ರಿಕ್ವೆಸ್ಟ್ಗಳು ಕ್ಯೂನಲ್ಲಿ ಕುಳಿತಿರಬಹುದು (ಇನ್ನೂ ಡಿಸ್ಪ್ಯಾಚ್ ಆಗಿಲ್ಲದಿರುವವು) ಎಂಬುದನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ. ಕ್ಯೂ ಈಗಾಗಲೇ `maxQueueDepth` ರಿಕ್ವೆಸ್ಟ್ಗಳನ್ನು ಹೊಂದಿದ್ದಾಗ, ಹೊಸ ರಿಕ್ವೆಸ್ಟ್ `limiter.schedule()` ಅನ್ನು ತಲುಪುವ **ಮೊದಲೇ** ಟೈಪ್ಡ್ `code: "RATE_LIMIT_QUEUE_FULL"` ಎರರ್ನೊಂದಿಗೆ ಫಾಸ್ಟ್-ರಿಜೆಕ್ಟ್ ಆಗುತ್ತದೆ — ಆದ್ದರಿಂದ ತಿರಸ್ಕಾರವು ಅಗ್ಗದಾಗಿದ್ದು, ಆ ರಿಕ್ವೆಸ್ಟ್ಗಾಗಿ ಯಾವುದೇ ಡೌನ್ಸ್ಟ್ರೀಮ್ ಪ್ರಾಂಪ್ಟ್-ಕಂಪ್ರೆಶನ್ / ಟ್ರಾನ್ಸ್ಲೇಶನ್ ಕೆಲಸಕ್ಕಿಂತ ಮೊದಲು ನಡೆಯುತ್ತದೆ. ಡೀಫಾಲ್ಟ್ `0` = ಡಿಸೇಬಲ್ಡ್, ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಅನ್ಬೌಂಡಡ್-ಕ್ಯೂ ಬಿಹೇವಿಯರ್ ಅನ್ನು ಉಳಿಸುತ್ತದೆ; 0–100000 ಗೆ ಬೌಂಡ್ ಮಾಡಲಾಗಿದೆ. `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ಅಥವಾ `resilienceSettings.requestQueue.maxQueueDepth` (ಡ್ಯಾಶ್ಬೋರ್ಡ್/API patch) ಮೂಲಕ ಓವರ್ರೈಡ್ ಮಾಡಬಹುದು.

ಅಡ್ಮಿಷನ್ ಚೆಕ್ ಸ್ವತಃ ಒಂದು ಪ್ಯೂರ್ ಫಂಕ್ಷನ್ ಆಗಿದೆ (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), ಆದ್ದರಿಂದ ನಿಜವಾದ Bottleneck ಲಿಮಿಟರ್ ಇಲ್ಲದೆಯೂ ಅದನ್ನು ಯುನಿಟ್-ಟೆಸ್ಟ್ ಮಾಡಬಹುದು.

> #6593 ಅನ್ನು ತೆರೆದ RFC, `bypassCompressionOnRateLimit`
> ಫ್ಲ್ಯಾಗ್ ಅನ್ನೂ ಪ್ರಸ್ತಾಪಿಸಿತ್ತು. ಈ repo ಯ `open-sse/services/compression/` ಪೈಪ್ಲೈನ್
> ಹೊರಹೋಗುವ LLM ವಿನಂತಿಯ ಮೇಲಿನ ಪ್ರಾಂಪ್ಟ್/ಕಾಂಟೆಕ್ಸ್ಟ್ ಸಂಕುಚನವಾಗಿದೆ (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` ಬ್ಲಾಕ್ನ ಆಸುಪಾಸಿನಲ್ಲಿ),
> ಸಂಶ್ಲೇಷಿತ 429 ಬಾಡಿಗಳ ಮೇಲಿನ HTTP ಪ್ರತಿಕ್ರಿಯೆ ಸಂಕುಚನವಲ್ಲ — ನೇರವಾದ bypass ಫ್ಲ್ಯಾಗ್ಗೆ
> ಹೊಂದುವ ಯಾವುದೇ ಕೋಡ್ ಪಥವಿಲ್ಲ. ಆ ಪ್ರಾಂಪ್ಟ್-ಸಂಕುಚನ ಹಂತವು ಪ್ರಸ್ತುತ ವಿನಂತಿ ಪೈಪ್ಲೈನ್ನಲ್ಲಿ
> `withRateLimit()` ಗಿಂತ _ಮೊದಲು_ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ಯೂ-ತುಂಬಿದೆ ಎಂಬ ನಿರಾಕರಣೆಯ
> ಸಂದರ್ಭದಲ್ಲಿ ಅದನ್ನು ಬಿಟ್ಟುಬಿಡಲು ಕ್ರಮವನ್ನು ಬದಲಿಸುವುದು ಈ ಸಮಸ್ಯೆಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಪ್ರತ್ಯೇಕವಾದ,
> ದೊಡ್ಡ ಬದಲಾವಣೆಯಾಗಿದೆ; ಇದನ್ನು ಇಲ್ಲಿ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ **ಅನುಷ್ಠಾನಗೊಳಿಸಲಾಗಿಲ್ಲ** ಮತ್ತು CPU
> ಉಳಿತಾಯದ ಲಾಭವು ಕ್ರಮ ಬದಲಾವಣೆಯ ಅಪಾಯಕ್ಕೆ ತಕ್ಕದ್ದಾಗಿದ್ದರೆ, ಅದನ್ನು ಅನುಸರಣಾ ಕಾರ್ಯವಾಗಿ ಬಿಡಲಾಗಿದೆ.

### ದರ-ಮಿತಿ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಸಂಪರ್ಕ ರಕ್ಷಣೆ (`rateLimitProtection`)

**ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆ** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ಡೀಫಾಲ್ಟ್ `true`):
ಡೀಫಾಲ್ಟ್ ಆಗಿ, OmniRoute ಎಲ್ಲಾ ಸಕ್ರಿಯ API-key ಪೂರೈಕೆದಾರರ ಸಂಪರ್ಕಗಳಿಗೆ (`getProviderCategory(provider) === "apikey"`) ದರ-ಮಿತಿ ಕ್ಯೂ ರಕ್ಷಣೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ. ಇದು ದರಕ್ಕೆ ಸೂಕ್ಷ್ಮವಾಗಿರುವ ಅಪ್ಸ್ಟ್ರೀಮ್ API ಕೀಗಳಿಗೆ ಬರುವ ವಿನಂತಿಗಳು ಅಪ್ಸ್ಟ್ರೀಮ್ 429 ದೋಷಗಳಾಗಿ ಏಕಾಏಕಿ ಹೆಚ್ಚಾಗುವ ಬದಲು Bottleneck ಮೂಲಕ ಕ್ಯೂಗೆ ಸೇರಿಸಲ್ಪಟ್ಟು ನಿಯಂತ್ರಿಸಲ್ಪಡುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. `RATE_LIMIT_AUTO_ENABLE` ಪರಿಸರ ಚರದ ಮೂಲಕ ಈ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆಯನ್ನು ಅತಿಕ್ರಮಿಸಬಹುದು (`false`/`0`/`off` ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ, `true`/`1`/`on` ಬಲವಂತವಾಗಿ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ); ಇದು ಉಳಿಸಲಾದ ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಸೆಟ್ಟಿಂಗ್ಗಿಂತ (**Settings → Resilience** / `PATCH /api/resilience`) ಆದ್ಯತೆ ಪಡೆಯುತ್ತದೆ.

**ಪ್ರತಿ-ಸಂಪರ್ಕದ `rateLimitProtection` ನ ಅರ್ಥವ್ಯಾಪ್ತಿ:**
ಪೂರೈಕೆದಾರರ ಸಂಪರ್ಕಗಳಲ್ಲಿನ `rateLimitProtection` ಬೂಲಿಯನ್ ಕ್ಷೇತ್ರದ ಮೂಲಕ ಪ್ರತಿ-ಸಂಪರ್ಕದ ದರ-ಮಿತಿ ರಕ್ಷಣೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ (SQLite ನಲ್ಲಿ `rate_limit_protection` ಆಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ):

- **ಸ್ಪಷ್ಟವಾಗಿ ಆನ್ (`rateLimitProtection === true`)**: ಪೂರೈಕೆದಾರರ ವರ್ಗ ಅಥವಾ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆ ಆನ್ ಆಗಿದೆಯೇ ಎಂಬುದನ್ನು ಲೆಕ್ಕಿಸದೆ, ಈ ಸಂಪರ್ಕಕ್ಕೆ ದರ-ಮಿತಿ ರಕ್ಷಣೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತದೆ.
- **ಸ್ಪಷ್ಟವಾಗಿ ಆಫ್ (`rateLimitProtection === false`)**: ಸ್ಪಷ್ಟ ರಕ್ಷಣೆಯನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ, ಆದರೆ ಸಕ್ರಿಯ API-key ಸಂಪರ್ಕವನ್ನು ಜಾಗತಿಕ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆಯಿಂದ **ಹೊರಗಿಡುವುದಿಲ್ಲ**. `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) ನಲ್ಲಿ `false` ಮತ್ತು `undefined` ಸಮಾನವಾಗಿವೆ: `rateLimitProtection === true` ಅನ್ನು ಮಾತ್ರ ಸ್ಪಷ್ಟ ಅತಿಕ್ರಮಣವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. `rateLimitProtection` `false` ಆಗಿದ್ದರೆ (ಅಥವಾ ಹೊಂದಿಸದಿದ್ದರೆ), ಸಕ್ರಿಯ API-key ಸಂಪರ್ಕವು ಇನ್ನೂ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವ ಷರತ್ತಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ ಮತ್ತು ದರ-ಮಿತಿ ರಕ್ಷಣೆಯ ಅಡಿಯಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.
- **ಪ್ರತಿ-ಸಂಪರ್ಕದ ಹೊರಗುಳಿಯುವಿಕೆ ಇಲ್ಲ**: ಇತರ ಸಂಪರ್ಕಗಳಿಗೆ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆಯನ್ನು ಚಾಲ್ತಿಯಲ್ಲಿಟ್ಟುಕೊಂಡೇ, "ಈ ಒಂದು ಸಕ್ರಿಯ API-key ಸಂಪರ್ಕವು ದರ-ಮಿತಿ ಕ್ಯೂ ರಕ್ಷಣೆಯಿಲ್ಲದೆ ಕಾರ್ಯನಿರ್ವಹಿಸಬೇಕು" ಎಂದು ಆಪರೇಟರ್ ಪ್ರಸ್ತುತ ಸೂಚಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. API-key ಸಂಪರ್ಕಗಳನ್ನು ದರ-ಮಿತಿ ಕ್ಯೂಗಳಿಲ್ಲದೆ ಸಂಪೂರ್ಣವಾಗಿ ಚಲಾಯಿಸಲು, ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆಯನ್ನು ಜಾಗತಿಕವಾಗಿ ಆಫ್ ಮಾಡಬೇಕು (`RATE_LIMIT_AUTO_ENABLE=false` ಅಥವಾ `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**ಬೆಂಬಲಿತ ಬರವಣಿಗೆ ಪಥಗಳು:**

- **`POST /api/rate-limits`**: ಸಂಪರ್ಕಕ್ಕಾಗಿ `rateLimitProtection` ಅನ್ನು ಟಾಗಲ್ ಮಾಡಲು ಬೆಂಬಲಿತ ನಿರ್ವಹಣಾ ಬರವಣಿಗೆ ಪಥ (`{ connectionId: string, enabled: boolean }`). ಇದನ್ನು `enabled: true` ಜೊತೆಗೆ ಕರೆ ಮಾಡುವುದರಿಂದ ಸ್ಪಷ್ಟ ರಕ್ಷಣೆ ಆನ್ ಆಗುತ್ತದೆ; `enabled: false` ಜೊತೆಗೆ ಕರೆ ಮಾಡುವುದರಿಂದ ಸ್ಪಷ್ಟ ರಕ್ಷಣೆ ತೆಗೆದುಹಾಕಲ್ಪಡುತ್ತದೆ (ಆದರೂ ಸ್ವಯಂ-ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ ಆನ್ ಆಗಿದ್ದರೆ, ಸಕ್ರಿಯ API-key ಸಂಪರ್ಕಗಳು ಜಾಗತಿಕ ಸುರಕ್ಷತಾ ವ್ಯವಸ್ಥೆಯ ಅಡಿಯಲ್ಲೇ ಉಳಿಯುತ್ತವೆ).
- **`PUT /api/providers/[id]`**: ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ `rateLimitProtection` ಅನ್ನು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ ಅಥವಾ ಬದಲಿಸುವುದಿಲ್ಲ (#11278). `PUT /api/providers/[id]` ಮೂಲಕ ಪೂರೈಕೆದಾರರ ಸಂಪರ್ಕದ ಮೆಟಾಡೇಟಾವನ್ನು ನವೀಕರಿಸುವುದರಿಂದ ಉಳಿಸಲಾದ ದರ-ಮಿತಿ ರಕ್ಷಣೆಯ ಸ್ಥಿತಿ ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ.

---

## 6. ಸ್ಲೋ-ಸ್ಟ್ರೀಮ್ ಥ್ರೋಪುಟ್ ವಾಚ್ಡಾಗ್ (#9709)

ಐಚ್ಛಿಕ `resilienceSettings.streamRecovery.throughputWatchdog` ಸಿಬ್ಬಂದಿ ಅಪ್ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಪತ್ತೆ ಮಾಡುತ್ತದೆ, ಅದು ಇನ್ನೂ ಭಾಗಗಳನ್ನು ಕಳುಹಿಸುತ್ತಿದೆ ಆದರೆ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾದ ಉಪಯುಕ್ತ-ಔಟ್ಪುಟ್ ದರಕ್ಕಿಂತ ಕಡಿಮೆ ಸಹಾಯಕ ಔಟ್ಪುಟ್ ಅನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ. ಇದು ಐಡಲ್ ಟೈಮ್ಔಟ್ನಿಂದ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಭಿನ್ನವಾಗಿದೆ: ಹೃದಯ ಬಡಿತಗಳು ಮತ್ತು ಮೆಟಾಡೇಟಾ ಟೈಮರ್ ಅನ್ನು ಮರುಹೊಂದಿಸುವುದಿಲ್ಲ ಮತ್ತು ಪ್ರಗತಿ ಎಂದು ಪರಿಗಣಿಸುವುದಿಲ್ಲ. ಇದು ಹಾರ್ಡ್ ಅಟೆಂಪ್ಟ್ ಡೆಡ್ಲೈನ್ನಿಂದ (#9153) ಭಿನ್ನವಾಗಿದೆ, ಇದು ಔಟ್ಪುಟ್ ಗುಣಮಟ್ಟವನ್ನು ಲೆಕ್ಕಿಸದೆ ಸಂಪೂರ್ಣ ಸುರಕ್ಷತಾ ಸೀಲಿಂಗ್ ಆಗಿ ಉಳಿದಿದೆ.

ವಾಚ್ಡಾಗ್ಗೆ ವಾರ್ಮ್-ಅಪ್ ಅವಧಿಯ ಅಗತ್ಯವಿರುತ್ತದೆ, ನಂತರ ಅದು ಸ್ಥಗಿತಗೊಳ್ಳುವ ಮೊದಲು ಸಂಪೂರ್ಣ ರೋಲಿಂಗ್ ವಿಂಡೋದ ಅಗತ್ಯವಿದೆ. ಇದು ಚಾಟ್ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆಗಳು ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆಗಳ API ಔಟ್ಪುಟ್ ಈವೆಂಟ್ಗಳಿಂದ ಪಠ್ಯ ಡೆಲ್ಟಾಗಳನ್ನು ಎಣಿಕೆ ಮಾಡುತ್ತದೆ (ಸಂಪ್ರದಾಯವಾದಿ UTF-8 ಬೈಟ್ ಪ್ರಾಕ್ಸಿ), ಬಳಕೆ-ಮಾತ್ರ ಮತ್ತು ಖಾಲಿ ಈವೆಂಟ್ಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಟೂಲ್-ಕಾಲ್ ಅಥವಾ ತಾರ್ಕಿಕ ಘಟನೆಗಳು ಹಾರಾಟದಲ್ಲಿರುವಾಗ ತೀರ್ಪನ್ನು ಅಮಾನತುಗೊಳಿಸುತ್ತದೆ. ಇದನ್ನು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ನೊಂದಿಗೆ ಸಕ್ರಿಯಗೊಳಿಸಬಹುದು (ಆ env ಮೌಲ್ಯವು ಡೀಫಾಲ್ಟ್ — ಉಳಿಸಿದ `resilienceSettings.streamRecovery.throughputWatchdog.enabled` ಬೂಲಿಯನ್ ಗೆಲ್ಲುತ್ತದೆ; ಈ ಮಾರ್ಗದರ್ಶಿಯ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ env-vs-ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಆದ್ಯತೆಯ ಟಿಪ್ಪಣಿಯನ್ನು ನೋಡಿ); ವಿಂಡೋ, ವಾರ್ಮ್-ಅಪ್, ಕನಿಷ್ಠ ದರ ಮತ್ತು ಕನಿಷ್ಠ ಅಳೆಯಬಹುದಾದ ಔಟ್ಪುಟ್ ಅನ್ನು ಸಾಮಾನ್ಯ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ-ಸೆಟ್ಟಿಂಗ್ಗಳ ಸಾಮಾನ್ಯೀಕರಣ ಪದರದಿಂದ ಮಿತಿಗೊಳಿಸಲಾಗುತ್ತದೆ.

ಸಕ್ರಿಯಗೊಳಿಸಿದಾಗ, ಸಕ್ರಿಯ ಅಪ್ಸ್ಟ್ರೀಮ್ ಪ್ರಯತ್ನಕ್ಕೆ ಮಾತ್ರ ವಾಚ್ಡಾಗ್ ಸ್ಥಗಿತವನ್ನು ಅನ್ವಯಿಸಲಾಗುತ್ತದೆ. ಯಾವುದೇ ಕ್ಲೈಂಟ್-ಗೋಚರ ಬೈಟ್ಗಳ ಮೊದಲು, ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಅದೇ ಖಾತೆಯ ಆರಂಭಿಕ ಮರುಪಡೆಯುವಿಕೆ ಮಾರ್ಗವು ಪ್ರಯತ್ನವನ್ನು ಪುನಃ ತೆರೆಯಬಹುದು. ಬದ್ಧತೆಯ ನಂತರ, ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಎಂದಿಗೂ ಕುರುಡಾಗಿ ಮರುಪ್ಲೇ ಮಾಡಲಾಗುವುದಿಲ್ಲ; ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸುರಕ್ಷಿತ ಮಧ್ಯ-ಸ್ಟ್ರೀಮ್ ಮುಂದುವರಿಕೆ ಒಪ್ಪಂದವು ಮಾತ್ರ ಪ್ರತ್ಯಯವನ್ನು ಹೊಲಿಯಬಹುದು. ಅಂತಿಮಗೊಳಿಸುವಿಕೆಯು ಏಕ-ಶಾಟ್ ಆಗಿ ಉಳಿದಿದೆ, ಆದ್ದರಿಂದ ಬಳಕೆಯ ಲೆಕ್ಕಪತ್ರ ನಿರ್ವಹಣೆ ಮತ್ತು ಸೆಮಾಫೋರ್ ಬಿಡುಗಡೆಯು ನಕಲು ಮಾಡಲಾಗಿಲ್ಲ.

---

## 7. ಅಪ್ಸ್ಟ್ರೀಮ್ ಸ್ಥಿತಿ ಮರುನಿರೂಪಣೆ (ತಪ್ಪಾಗಿ ಸೂಚಿಸಲಾದ ಕೋಟಾ ದೋಷಗಳು)

**ವ್ಯಾಪ್ತಿ:** ತಾತ್ಕಾಲಿಕ ಕೋಟಾ ಖಾಲಿಯಾಗಿರುವುದನ್ನು ತಪ್ಪಾದ HTTP ಸ್ಥಿತಿಯೊಂದಿಗೆ ವರದಿ ಮಾಡುವ ಒಂದು ಅಪ್ಸ್ಟ್ರೀಮ್ ಗೇಟ್ವೇ.

**ಉದ್ದೇಶ:** ವರ್ಗೀಕರಣದ BEFORE ತಪ್ಪು ದಾರಿಗೆಳೆಯುವ ಸ್ಥಿತಿಯನ್ನು ಸರಿಪಡಿಸುವುದು, ಇದರಿಂದ ಡೌನ್ಸ್ಟ್ರೀಮ್ ಗ್ರಾಹಕರು (ಫಾಲ್ಬ್ಯಾಕ್ ಎಂಜಿನ್, ಕಾಂಬೋ ಒಟ್ಟುಗೂಡಿಸುವಿಕೆ, ಕ್ಲೈಂಟ್ಗೆ ತೋರಿಸುವ ಪ್ರತಿಕ್ರಿಯೆ) ವೈಫಲ್ಯದ ನಿಜವಾದ ಮರುಪ್ರಯತ್ನಿಸಬಹುದಾದ ಸ್ವರೂಪವನ್ನು ಕಾಣುತ್ತಾರೆ.

ಕೆಲವು ಗೇಟ್ವೇಗಳು TEMPORARY ಕೋಟಾ ಖಾಲಿಯಾಗಿರುವುದನ್ನು ಮರುಪ್ರಯತ್ನಿಸಲಾಗದ HTTP
ಸ್ಥಿತಿಯೊಂದಿಗೆ ಸೂಚಿಸುತ್ತವೆ. `agentrouter.org` ಪ್ರಮಾಣಿತ `429` ಬದಲಿಗೆ
ಚೀನೀ ಬಾಡಿಯೊಂದಿಗೆ (`用户额度不足` / `额度不足`) `403` (ಕೆಲವೊಮ್ಮೆ `400`) ಅನ್ನು
ಹಿಂತಿರುಗಿಸುತ್ತದೆ. Claude Code ನಂತಹ ಕ್ಲೈಂಟ್ಗಳು `403` ಅನ್ನು ಶಾಶ್ವತವೆಂದು ಪರಿಗಣಿಸಿ
ಸೆಷನ್ ಅನ್ನು ಸ್ಥಗಿತಗೊಳಿಸುತ್ತವೆ; ಸರಿಪಡಿಸುವಿಕೆ ಇಲ್ಲದೆ ಫಾಲ್ಬ್ಯಾಕ್ ಎಂಜಿನ್ ಇದನ್ನು ಕೋಟಾ
ಈವೆಂಟ್ ಬದಲಿಗೆ `AUTH_ERROR` ಎಂದು ವರ್ಗೀಕರಿಸುತ್ತದೆ.

**ಅನುಷ್ಠಾನ:**

- ರಿಜಿಸ್ಟ್ರಿ + ಮ್ಯಾಚರ್: `open-sse/config/upstreamStatusRestatement.ts` — ಪ್ರತಿ
  ಪ್ರೊವೈಡರ್ಗೆ ನಿಯಮಗಳ ಪಟ್ಟಿ (`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`), ಇದನ್ನು `applyStatusRestatement()` ಮೂಲಕ
  ಹೊಂದಿಸಲಾಗುತ್ತದೆ.
- ಕಾಲ್ ಸೈಟ್: `open-sse/handlers/chatCore.ts` ನಲ್ಲಿನ
  `providerFailure:` ಬ್ಲಾಕ್ (ಸುಮಾರು ಸಾಲು 3654), `parseUpstreamError()` ಅಪ್ಸ್ಟ್ರೀಮ್
  ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದೋಷ HTTP ಸ್ಥಿತಿಯೊಂದಿಗೆ (`!providerResponse.ok`) ಪಾರ್ಸ್ ಮಾಡಿದ
  ತಕ್ಷಣ, ಮತ್ತು ಯಾವುದೇ ವರ್ಗೀಕರಣ ನಡೆಯುವ ಮೊದಲು; ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಬ್ಬ ಡೌನ್ಸ್ಟ್ರೀಮ್
  ಗ್ರಾಹಕರಿಗೂ ಸರಿಪಡಿಸಿದ ಸ್ಥಿತಿ ಕಾಣುತ್ತದೆ. `200` SSE ಸ್ಟ್ರೀಮ್ ಒಳಗೆ ಎಂಬೆಡ್ ಮಾಡಲಾದ
  ದೋಷಗಳು ಪ್ರತ್ಯೇಕವಾದ, ನಂತರದ ಸ್ಟ್ರೀಮ್-ಪಾರ್ಸಿಂಗ್ ಮಾರ್ಗವನ್ನು ಅನುಸರಿಸುತ್ತವೆ ಮತ್ತು
  ಇಂದು ಈ ಹೂಕ್ನ ವ್ಯಾಪ್ತಿಗೆ **ಬರುವುದಿಲ್ಲ** — ಇದು ತಿಳಿದಿರುವ ಮಿತಿಯಾಗಿದೆ, ಆದರೆ
  agentrouter ನ ತಪ್ಪಾದ ಸ್ಥಿತಿಗೆ ಇನ್ನೂ ಅಗತ್ಯವಿಲ್ಲ (ಅದು ದೋಷ HTTP ಸ್ಥಿತಿಯಾಗಿ
  ಮೇಲ್ಮೈಗೊಳ್ಳುತ್ತದೆ).
- ಮರುಪ್ರಯತ್ನ ಅರ್ಹತೆ: `429` ಎಂಬುದು
  `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`)
  ನಲ್ಲಿ ಇದೆ; ಆದ್ದರಿಂದ ಮರುನಿರೂಪಿತ ದೋಷವು ಸತ್ತ `403` ಆಗಿ ಮೇಲ್ಮೈಗೊಳ್ಳುವ ಬದಲು ನಿಜವಾದ
  ಮರುಪ್ರಯತ್ನ ವಿಂಡೋವನ್ನು ಹೊಂದಿರುತ್ತದೆ.
- ಕೃತಕ `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) ಎಂಬುದು
  ಮರುನಿರೂಪಿತ ಪ್ರತಿಕ್ರಿಯೆಯು **ಕ್ಲೈಂಟ್ಗೆ** ತಿಳಿಸುವ ಅವಧಿ ಮಾತ್ರ; ಇದು ಕನೆಕ್ಷನ್ನ
  ಆಂತರಿಕ cooldown/lockout ಅವಧಿಯಲ್ಲ — ಮರುನಿರೂಪಿತ ದೋಷವನ್ನು ವಾಸ್ತವವಾಗಿ ನಿರ್ವಹಿಸುವ
  ಯಾಂತ್ರಿಕತೆಯೇ ಅದನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನಿಯಂತ್ರಿಸುತ್ತದೆ (Connection Cooldown ನ
  ಹೆಚ್ಚಾಗುವ backoff, §2, API-key ಪ್ರೊವೈಡರ್ಗಳಿಗೆ ಮೂಲ `3s`; ಅಥವಾ per-model-quota
  ಪ್ರೊವೈಡರ್ಗಳಾದ agentrouter ಗಾಗಿ Model Lockout, §3). ಕ್ಲೈಂಟ್ಗೆ ಪ್ರಕಟಿಸುವ 60s
  ವಿಂಡೋಗಿಂತ ಮುಂಚೆಯೇ ರೌಟರ್ ಆಂತರಿಕವಾಗಿ ಮರುಪ್ರಯತ್ನಿಸಲು ಅರ್ಹವಾಗಬಹುದು — ಇದು
  ಉದ್ದೇಶಿತ ಹೆಚ್ಚುವರಿ ಅವಕಾಶ, ದೋಷವಲ್ಲ.

ಶಾಶ್ವತ ದೋಷಗಳನ್ನು (agentrouter ನ `无权访问模型` — ಈ ಮಾದರಿಗೆ ಪ್ರವೇಶವಿಲ್ಲ)
ಎಂದಿಗೂ ಮರುನಿರೂಪಿಸಲಾಗುವುದಿಲ್ಲ: `textMarkers` ಹೊಂದಿದರೂ `excludeMarkers` ನಿಯಮವನ್ನು
ರದ್ದುಪಡಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ದೋಷವು ತನ್ನ ಮೂಲ ಸ್ಥಿತಿಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು
ಯಾವುದೂ ಅದನ್ನು ಶಾಶ್ವತವಾಗಿ ಮರುಪ್ರಯತ್ನಿಸುವುದಿಲ್ಲ. ಹೊಂದಾಣಿಕೆಯಾಗುವ ಪ್ರೊವೈಡರ್
ವರ್ಗೀಕರಣ ನಿಯಮ
(`open-sse/config/providerErrorRules.ts` ನಲ್ಲಿನ
`agentrouter-model-access-denied`: `reason: "auth_error"`, `scope: "model"`,
ಘೋಷಿತ `6h` ಮೂಲ cooldown) ಅನ್ನು `checkFallbackError`
(`open-sse/services/accountFallback.ts`) ಸಾಮಾನ್ಯ apikey-category `FORBIDDEN`
early-return ಗಿಂತ _ಮೊದಲು_ ಪರಿಶೀಲಿಸುತ್ತದೆ; ಇದು
`honorsRuleLockScope(provider)` ಗೆ ಒಳಪಟ್ಟಿದ್ದು (#10334 — ಪ್ರಸ್ತುತ
`providerErrorRules.ts` ನಲ್ಲಿನ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist ಮೂಲಕ
agentrouter ಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ). ನಿಯಮದ ಘೋಷಿತ 6h cooldown
`fallbackResult.baseCooldownMs` ಮೂಲಕ ಹರಿಯುತ್ತದೆ, ಆದರೆ ಅದು ಇನ್ನೂ
ಈಗಿರುವ per-model-quota lockout ಮಾರ್ಗವನ್ನೇ
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, cooldown ಮೂಲವನ್ನು ಹೊರತುಪಡಿಸಿ #10334 ಮೂಲಕ
ಬದಲಾಗಿಲ್ಲ) ಬಳಸುತ್ತದೆ: ಪ್ರತಿಯೊಂದು ಇತರ model lockout ನಂತೆಯೇ ಅದನ್ನು ಆಪರೇಟರ್ನ
`mlSettings.maxCooldownMs` (ಡೀಫಾಲ್ಟ್ `1_800_000ms` / 30min) ಗೆ ಇಳಿಸಲಾಗುತ್ತದೆ,
ಮತ್ತು _persisted lockout reason_ ಈಗಿರುವ hardcoded `"forbidden"` ಆಗಿಯೇ ಇರುತ್ತದೆ,
ನಿಯಮದ `"auth_error"` ಅಲ್ಲ — cooldown ಅವಧಿಯನ್ನು ಮಾತ್ರ end-to-end ಗೌರವಿಸಲಾಗುತ್ತದೆ,
reason string ಅನ್ನು ಅಲ್ಲ. ಕನೆಕ್ಷನ್ ಸ್ವತಃ ಸಕ್ರಿಯವಾಗಿಯೇ ಇರುತ್ತದೆ; ಅದೇ ಕನೆಕ್ಷನ್ನಲ್ಲಿರುವ
ಸಹೋದರ ಮಾದರಿಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವುದಿಲ್ಲ.

ಮರುನಿರೂಪಿತ ಕೋಟಾ ದೋಷಗಳು (`额度不足`) ಉತ್ಪಾದನೆಯಲ್ಲಿ ಪ್ರೊವೈಡರ್ ನಿಯಮವನ್ನು
ತಲುಪುತ್ತವೆ (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, ಸ್ವಂತವಾಗಿ ಯಾವುದೇ ಘೋಷಿತ cooldown ಇಲ್ಲ — persistence
ಲೇಯರ್ನ scaled backoff ಡೀಫಾಲ್ಟ್ ಅನ್ವಯಿಸುತ್ತದೆ). #10334 ರಿಂದ,
`ProviderErrorRuleMatch` ಮೇಲಿನ `scope` ಅನ್ನು end-to-end ಬಳಸಲಾಗುತ್ತದೆ, ಆದರೆ
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist ನಲ್ಲಿರುವ ಪ್ರೊವೈಡರ್ಗಳಿಗೆ ಮಾತ್ರ
(`providerErrorRules.ts` — ಇಂದು `"agentrouter"` ಮಾತ್ರ, `honorsRuleLockScope()`
ಮೂಲಕ gated). ಇತರ ಪ್ರತಿಯೊಂದು ಪ್ರೊವೈಡರ್ಗೆ `scope` ಹಿಂದಿನಂತೆಯೇ
ಮಾಹಿತಿಪ್ರದವಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ, #10334 ಕ್ಕಿಂತ ಮೊದಲು ಇದ್ದಂತೆಯೇ.
`checkFallbackError` ಹೊಂದಾಣಿಕೆಯಾದ ನಿಯಮದ scope ಅನ್ನು
`fallbackResult.ruleScope` ಆಗಿ ಮೇಲ್ಮೈಗೊಳಿಸುತ್ತದೆ;
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ಎಂಬುದು `ruleScope` ಅನ್ನು ಕನೆಕ್ಷನ್-ವ್ಯಾಪಕ,
ಸ್ವಯಂ-ಚೇತರಿಸಿಕೊಳ್ಳುವ signal ಆಗಿ ಗೌರವಿಸುವುದು ನಿಜವಾಗಿಯೂ ಸುರಕ್ಷಿತವೇ ಎಂಬುದನ್ನು
ದೃಢೀಕರಿಸುವ ಹಂಚಿಕೆಯ guard ಆಗಿದೆ (scope `"connection"`, reason
`quota_exhausted`, ಎಂದಿಗೂ `permanent` ಅಲ್ಲ, ಎಂದಿಗೂ `creditsExhausted` ಅಲ್ಲ —
scope `"connection"` ಅನ್ನು permanent account state ಜೊತೆಗೆ ಜೋಡಿಸುವ ಭವಿಷ್ಯದ
ನಿಯಮದ ವಿರುದ್ಧದ ರಕ್ಷಣೆ). ಇದನ್ನು ಇಬ್ಬರು ಗ್ರಾಹಕರು ಕರೆಯುತ್ತಾರೆ:

- **ಸ್ಥಿರ ಸಂಗ್ರಹಣೆ** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  passthrough-provider ನ **ಪ್ರತಿ-ಮಾದರಿ** ಲಾಕ್ಔಟ್
  ಶಾಖೆಗೆ ಬೀಳುವ ಬದಲು (agentrouter ಎಂಬುದು `passthroughModels: true` →
  `hasPerModelQuota()` `true` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ), ಇದು **ತಾತ್ಕಾಲಿಕ
  ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್** ಅನ್ನು ಅನ್ವಯಿಸುತ್ತದೆ —
  `testStatus: "unavailable"` + `rateLimitedUntil`; ಎಂದಿಗೂ ಅಂತಿಮ ಸ್ಥಿತಿ
  (`credits_exhausted`/`banned`/`expired`) ಅಲ್ಲ — ಹೀಗಾಗಿ ಕೈಯಾರೆ ಕ್ರೆಡೆನ್ಶಿಯಲ್
  ಮರುಹೊಂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲದೆ ಕೂಲ್ಡೌನ್ ಮುಗಿದ ಬಳಿಕ ಸಂಪರ್ಕವು ಸ್ವತಃ ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತದೆ.
  `disableCooling: true` ಇರುವ ಸಂಪರ್ಕಗಳಿಗೆ ಇದನ್ನು ಬಿಟ್ಟುಬಿಡಲಾಗುತ್ತದೆ (#2997):
  ಈ opt-out ಬದಲಿಗೆ ಪ್ರತಿ-ಮಾದರಿ ಲಾಕ್ಔಟ್ಗೆ ಮುಂದುವರಿಯುತ್ತದೆ (ದಾಖಲಿಸಲಾದ
  trade-off — ಶಾಖೆಯ ಮೇಲಿರುವ ಕೋಡ್ ಕಾಮೆಂಟ್ ನೋಡಿ).
- **ಅದೇ-ವಿನಂತಿಯ ಕಾಂಬೋ ರೂಟಿಂಗ್** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): ಅದೇ ಗಾರ್ಡ್ ಸಂಪರ್ಕವನ್ನು
  ಮೆಮೊರಿಯಲ್ಲಿರುವ `exhaustedConnections` ಸೆಟ್ಗೆ ಸೇರಿಸುತ್ತದೆ, ಇದರ ಕೀ
  `${provider}:${connectionId}`. ಇದು ತನ್ನದೇ target object ನಲ್ಲಿ ಆ ನಿಖರ
  `connectionId` ಅನ್ನು ಈಗಾಗಲೇ ಹೊಂದಿರುವ ಉಳಿದ SAME-REQUEST ಗುರಿಯನ್ನು ಮಾತ್ರ
  ಬಿಟ್ಟುಬಿಡುತ್ತದೆ (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `exhaustedConnections`
  lookup ಗೆ ಮುನ್ನ `if (provider &&
connectionId)`) — ಸರಳ model-list combo ಯಲ್ಲಿ sibling targets ತಮ್ಮದೇ
  pinned `connectionId` ಹೊಂದಿರುವುದಿಲ್ಲ ಮತ್ತು ಪ್ರತಿ dispatchನಲ್ಲಿ responseನ
  `X-OmniRoute-Selected-Connection-Id` header ನಿಂದ ಒಂದನ್ನು ಮಾತ್ರ resolve
  ಮಾಡಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಅದು ಎಂದಿಗೂ ಆ key match ಅನ್ನು ತಲುಪುವುದಿಲ್ಲ. ಈ ಸಾಮಾನ್ಯ
  ಸಂದರ್ಭಕ್ಕೆ, ಉಳಿದ leg ಈಗಷ್ಟೇ exhausted ಆದ account ಅನ್ನು ಮರುಬಳಸದಿರುವ ನಿಜವಾದ
  ರಕ್ಷಣೆ ಈ Set ಅಲ್ಲ — ಮೇಲಿನ persistence layer (connection ನ
  `rateLimitedUntil` ಈಗ ಭವಿಷ್ಯದಲ್ಲಿದೆ) ಮತ್ತು ಈ failure ಗಾಗಿ
  `transientRateLimitedProviders` ಅನ್ನು ಅದೇ ಗಾರ್ಡ್ suppress ಮಾಡುವುದೇ
  (`targetExhaustion.ts` ನಲ್ಲಿರುವ "Two-stage design" ಮತ್ತು
  `isAgentrouterConnectionQuotaScope` branch ಮೇಲಿನ ಕೋಡ್ ಕಾಮೆಂಟ್ ನೋಡಿ):
  Set ಅನ್ನು ಗುರುತಿಸದೆ ಬಿಟ್ಟಿರುವುದರಿಂದ, `combo.ts` ನ
  `allowRateLimitedConnection` force-allow
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) provider ನ ಉಳಿದ
  legs ಗಾಗಿ ಸಕ್ರಿಯವಾಗುವುದಿಲ್ಲ; ಹೀಗಾಗಿ credential selection ನ
  `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) ಸಾಮಾನ್ಯವಾಗಿ
  ಅನ್ವಯಿಸುತ್ತದೆ ಮತ್ತು ಉಳಿದ leg ಬೇರೆ, ಇನ್ನೂ-ಅರ್ಹ agentrouter ಸಂಪರ್ಕವನ್ನು ಆಯ್ಕೆ
  ಮಾಡುತ್ತದೆ ಅಥವಾ credentials ಲಭ್ಯವಿಲ್ಲ ಎಂಬ ದೋಷದೊಂದಿಗೆ ವಿಫಲವಾಗುತ್ತದೆ — ಈ ಶಾಖೆಯು
  ಇದೀಗ ಕೂಲ್ಡೌನ್ಗೆ ಒಳಪಡಿಸಿದ ಸಂಪರ್ಕದ ಮೇಲೆ ಬಲವಂತವಾಗಿ ಮರಳಿ ಹೋಗುವುದಿಲ್ಲ.

### ಎರಡು-ಹಂತದ ವಿನ್ಯಾಸ: ಸ್ಥಿತಿ ಮರುಹೇಳಿಕೆ, ನಂತರ ವರ್ಗೀಕರಣ

ಸ್ಥಿತಿ ಮರುಹೇಳಿಕೆ (`upstreamStatusRestatement.ts`) ಮತ್ತು provider
ವರ್ಗೀಕರಣ ನಿಯಮಗಳು (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ಎರಡೂ provider id ಮತ್ತು ಪಠ್ಯ ಗುರುತುಗಳ ಆಧಾರದ ಮೇಲೆ
ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಪ್ರತ್ಯೇಕ registry ಗಳಾಗಿವೆ; ಆದರೆ ಅವು ಬೇರೆ ಬೇರೆ ಸ್ಥಳಗಳಲ್ಲಿ
ಚಾಲನೆಯಾಗುತ್ತವೆ ಮತ್ತು ಬೇರೆ ಬೇರೆ ಉದ್ದೇಶಗಳನ್ನು ಪೂರೈಸುತ್ತವೆ: restatement,
`chatCore.ts` ನಲ್ಲಿ HTTP status ಅನ್ನು ಆರಂಭದಲ್ಲೇ ಮರುಬರೆಯುತ್ತದೆ;
classification rules, `checkFallbackError()` ಒಳಗೆ
(`open-sse/services/accountFallback.ts`), fallback `reason` ಅನ್ನು ಆಯ್ಕೆ
ಮಾಡುತ್ತವೆ ಮತ್ತು `scope` (`model` / `provider` / `connection`) ಅನ್ನು
ಲಾಕ್ ಮಾಡುತ್ತವೆ.

`providerErrorRules.ts` ನಲ್ಲಿರುವ `FULL_TEXT_RULE_PROVIDERS`
allowlistನಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿರುವ provider ಗಳಿಗೆ ಮಾತ್ರ classification rules
ಪೂರ್ಣ error **text** ಅನ್ನು ನೋಡುತ್ತವೆ (body markers ಗಳಾದ `额度不足` ಅನ್ನು
ಹೊಂದಿಸಲು ಇದು ಅಗತ್ಯ) — ಪ್ರಸ್ತುತ `"agentrouter"` ಮಾತ್ರ. ಇತರೆ ಪ್ರತಿಯೊಂದು
**built-in catalog** provider ಗಾಗಿ, `checkFallbackError`,
`getProviderErrorRuleMatch` ಗೆ ಕೇವಲ structured error (`{code, type}`) ಅನ್ನು
ನೀಡುತ್ತದೆ; ಇದು header/status/code ಆಧಾರಿತ ನಿಯಮಗಳಿಗೆ ಸಾಕಾಗುತ್ತದೆ, ಆದರೆ
body-text markers ಅನ್ನು ನೋಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ಸಹಾಯಕವಾದ `resolveRuleMatchBody()`
ಈ ಆಯ್ಕೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ: allowlistನಲ್ಲಿರುವ provider ಗಳಿಗೆ ಪೂರ್ಣ error
text, ಇತರರಿಗೆ structured error. **built-in** provider ಅನ್ನು
`FULL_TEXT_RULE_PROVIDERS` ಗೆ ಸೇರಿಸುವುದು ಸ್ಪಷ್ಟವಾದ ಪ್ರತಿ-provider opt-in —
ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲದ ಪ್ರತಿಯೊಂದು provider ಗಾಗಿ default path byte-for-byte ಬದಲಾಗದೆ
ಇರಲು ಇದನ್ನು ಉದ್ದೇಶಿಸಲಾಗಿದೆ.

ಒಂದು ನಿಯಮದ `scope` (`model` / `provider` / `connection`) ಎಂಬುದು
`FULL_TEXT_RULE_PROVIDERS` ನಿಂದ ಪ್ರತ್ಯೇಕವಾದ opt-in ಆಗಿದೆ:
`checkFallbackError` ಇದನ್ನು `fallbackResult.ruleScope` ಆಗಿ ಮಾತ್ರ
ಹೊರಹಾಕುತ್ತದೆ, ಮತ್ತು downstream consumers ಇದನ್ನು ಮಾಹಿತಿಗಾಗಿ ತೋರಿಸುವ label
ಗಿಂತ ಹೆಚ್ಚಿನದಾಗಿ, ಅದೇ file ನಲ್ಲಿರುವ
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlistನ provider ಗಳಿಗೆ ಮಾತ್ರ
ಗೌರವಿಸುತ್ತವೆ (`honorsRuleLockScope()` ಮೂಲಕ ನಿಯಂತ್ರಿತ — ಇಂದು
`"agentrouter"` ಮಾತ್ರ). provider ಆ allowlistನಲ್ಲಿದ್ದಾಗ
`scope: "connection"` match ನಿಜವಾಗಿ ಏನು ಮಾಡುತ್ತದೆ ಎಂಬುದಕ್ಕಾಗಿ ಮೇಲಿನ
"Restated quota errors" ನೋಡಿ.

**#11104 — operator-declared rules ಎರಡೂ allowlist ಗಳನ್ನು bypass ಮಾಡುತ್ತವೆ.**
ಒಬ್ಬ operator, ಈ file ಅನ್ನು ಸಂಪಾದಿಸದೆ, runtime ನಲ್ಲಿ
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
ಮೂಲಕ ಪ್ರತಿ-provider rule ಅನ್ನು ಘೋಷಿಸಬಹುದು. **default** built-in catalog
rules ನ ವರ್ತನೆಯನ್ನು ರಕ್ಷಿಸಲು ಉದ್ದೇಶಿಸಲಾದ
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`
allowlist ಗಳ ಹಿಂದೆ operator rule ಅನ್ನು gating ಮಾಡಿದರೆ, rule ಘೋಷಿಸುವುದೇ
operator ನ ಸ್ಪಷ್ಟ opt-in ಆಗಿರುವುದರಿಂದ, ಈಗಾಗಲೇ ಅಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿರುವ provider
ಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಪ್ರತಿಯೊಂದು provider ಗಾಗಿ settings mechanism ನಿಷ್ಕ್ರಿಯವಾಗುತ್ತದೆ.
`resolveRuleMatchBody()` ಮತ್ತು `honorsRuleLockScope()` ಎರಡೂ ಮೊದಲು
`hasOperatorRuleForProvider()` ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ: operator rule ಹೊಂದಿರುವ
provider ಗೆ raw error text ದೊರೆಯುತ್ತದೆ ಮತ್ತು ಅದರ ಘೋಷಿಸಲಾದ `scope` ಅನ್ನು
ಗೌರವಿಸಲಾಗುತ್ತದೆ; ಅದು ಯಾವುದಾದರೂ allowlist ನಲ್ಲಿ ಕಾಣಿಸಿಕೊಂಡಿದೆಯೇ ಎಂಬುದನ್ನು
ಲೆಕ್ಕಿಸದೆ.

**Operator-declared rules** (`OperatorProviderErrorRule`): ಪ್ರತಿಯೊಂದು rule ಗೆ
ಐಚ್ಛಿಕ `status` ಮತ್ತು ಐಚ್ಛಿಕ `match` ಇರುತ್ತವೆ (`match` error text ನ ಸರಳ,
case-insensitive substring ಆಗಿರಬೇಕು, ಎಂದಿಗೂ RegExp ಅಲ್ಲ; ಆದ್ದರಿಂದ ಅದು ReDoS
ಗೆ ಕಾರಣವಾಗಲು ಸಾಧ್ಯವಿಲ್ಲ), ಮತ್ತು ಇವೆರಡರಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದನ್ನು ಹೊಂದಿರಬೇಕು.
ಎರಡನ್ನೂ ಹೊಂದಿದ್ದರೆ ಅವುಗಳನ್ನು AND ಮಾಡಲಾಗುತ್ತದೆ; ಬಿಟ್ಟ field ಯಾವುದನ್ನಾದರೂ
match ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ `{match: "insufficient_quota"}` ಆ code ಹೊಂದಿರುವ
ಯಾವುದೇ status ಅನ್ನು match ಮಾಡುತ್ತದೆ. ಮೊದಲು ಹೊಂದುವ rule ಗೆ ಆದ್ಯತೆ ಸಿಗುತ್ತದೆ.
`cooldownMs` ಗರಿಷ್ಠ 30 ದಿನಗಳವರೆಗೆ ಸ್ವೀಕರಿಸುತ್ತದೆ; ಒಟ್ಟು ಗರಿಷ್ಠ 50 rules.

**ಎಲ್ಲಕ್ಕೂ ಅನ್ವಯಿಸುವ ಡೀಫಾಲ್ಟ್ಗಳು** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` ಮೂಲಕ ಹೊಂದಿಸಲಾಗುತ್ತದೆ): `{[provider]: {cooldownMs, scope?, reason?}}`
ಇಲ್ಲಿ `cooldownMs` 1 ನಿಮಿಷದಿಂದ 30 ದಿನಗಳವರೆಗೆ ಇರಬಹುದು. ಯಾವುದೇ operator ನಿಯಮ ಮತ್ತು ಯಾವುದೇ built-in catalog ನಿಯಮ ಹೊಂದಿಕೆಯಾಗದಿದ್ದಾಗ ಮಾತ್ರ, ಹಾಗೆಯೇ 402, 403, 408, 429 ಮತ್ತು 5xx ದೋಷಗಳಿಗೆ ಮಾತ್ರ ಡೀಫಾಲ್ಟ್ ಅನ್ವಯಿಸುತ್ತದೆ. Request-shape ದೋಷಗಳು (400, 404, 409, 413, 422) ಮತ್ತು bare 401 ದೋಷಗಳು ತಮ್ಮದೇ ನಿರ್ವಹಣೆಯನ್ನು ಮುಂದುವರಿಸುತ್ತವೆ. ಸ್ಪಷ್ಟವಾದ `reason` ಇಲ್ಲದಿದ್ದರೆ, `classifyError` ಮಾಡುವ ರೀತಿಯಲ್ಲೇ reason status ನಿಂದ ಬರುತ್ತದೆ. ಡೀಫಾಲ್ಟ್ ಘೋಷಿಸುವುದು `hasOperatorRuleForProvider()` ಗಾಗಿ operator ನಿಯಮವಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ `scope` (ಡೀಫಾಲ್ಟ್ `"connection"`) ಗೌರವಿಸಲ್ಪಡುತ್ತದೆ. ಡೀಫಾಲ್ಟ್ನ ಪರಿಣಾಮಕಾರಿ cooldown, ಅದರ `cooldownMs` ಮತ್ತು provider ನ ಸ್ವಂತ retry hint (`Retry-After`, `x-ratelimit-reset` ಅಥವಾ body ಯಲ್ಲಿನ reset hint — connection-cooldown setting "use upstream retry hints" ಆನ್ ಆಗಿರುವಾಗ engine ಗೌರವಿಸುವ ಅದೇ hint) ಇವೆರಡರಲ್ಲಿ ದೀರ್ಘವಾದದ್ದಾಗಿರುತ್ತದೆ. ಆದ್ದರಿಂದ ಡೀಫಾಲ್ಟ್ ಚಿಕ್ಕ upstream hint ಅನ್ನು ವಿಸ್ತರಿಸಬಹುದು, ಆದರೆ ನಿಜವಾದ reset ಅನ್ನು ಎಂದಿಗೂ ಕಡಿಮೆ ಮಾಡಲಾಗುವುದಿಲ್ಲ. ಸ್ಪಷ್ಟವಾದ operator ನಿಯಮವು ತನ್ನ ನಿಖರವಾದ `cooldownMs` ಅನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. `markAccountUnavailable` ನಲ್ಲಿನ connection-cooldown guards ಅನ್ನು ಯಾವುದೇ ನಿಯಮ ಅಥವಾ ಡೀಫಾಲ್ಟ್ bypass ಮಾಡುವುದಿಲ್ಲ: ಸಕ್ರಿಯವಾಗಿರುವ, ದೀರ್ಘವಾದ cooldown ಅನ್ನು ಎಂದಿಗೂ ಕಡಿಮೆ ಮಾಡಲಾಗುವುದಿಲ್ಲ ಮತ್ತು terminal status ಅನ್ನು ಎಂದಿಗೂ overwrite ಮಾಡಲಾಗುವುದಿಲ್ಲ. `checkFallbackError` ನಲ್ಲಿ ಮೊದಲೇ ನಡೆಯುವ built-in text detectors (credits exhausted, daily quota, account deactivated) ತಮ್ಮದೇ phrases ಗಾಗಿ ಇನ್ನೂ ಆದ್ಯತೆ ಪಡೆಯುತ್ತವೆ.

**ತಿಳಿದಿರುವ ಕೊರತೆ — `providerRuleRegistry` ಅನ್ನು HTTP 400 ಗಾಗಿ ಎಂದಿಗೂ ಪರಿಶೀಲಿಸಲಾಗುವುದಿಲ್ಲ.**
`checkFallbackError` ನ `BAD_REQUEST` branch status 400 ಅನ್ನು ತನ್ನದೇ pattern arrays (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, ಇತ್ಯಾದಿ `accountFallback.ts` ನಲ್ಲಿ) ಮೂಲಕ ಸಂಪೂರ್ಣವಾಗಿ classify ಮಾಡುತ್ತದೆ ಮತ್ತು ಅದರ ಮೇಲಿರುವ `configuredRule`/`getProviderErrorRuleMatch` branch ತಲುಪುವ ಮೊದಲು return ಮಾಡುತ್ತದೆ. `status: 400` ಹೊಂದಿರುವ built-in catalog ನಿಯಮ (ಅಥವಾ operator ನಿಯಮ) syntax ದೃಷ್ಟಿಯಿಂದ ಮಾನ್ಯವಾದರೂ ಎಂದಿಗೂ ಕಾರ್ಯಗತವಾಗುವುದಿಲ್ಲ. ಇಂದು ಯಾವುದೇ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ನಿಯಮವು 400 ಅನ್ನು ಗುರಿಯಾಗಿಸಿಕೊಂಡಿಲ್ಲ, ಆದ್ದರಿಂದ production ನಲ್ಲಿ ಯಾವುದೂ ಪರಿಣಾಮಕ್ಕೊಳಗಾಗುವುದಿಲ್ಲ — ಆದರೆ ಭವಿಷ್ಯದ 400 ನಿಯಮಕ್ಕೆ ಮೊದಲು ಈ branch ಅನ್ನು ಬದಲಾಯಿಸಬೇಕಾಗುತ್ತದೆ. ಇದು ಕೇವಲ ನಿಯಮ ಸೇರಿಸುವುದಕ್ಕಿಂತ ದೊಡ್ಡ ಬದಲಾವಣೆಯಾಗಿದೆ, ಏಕೆಂದರೆ pattern-array ವರ್ತನೆಯನ್ನು ಈಗಾಗಲೇ ಅವಲಂಬಿಸಿರುವ ಪ್ರತಿಯೊಂದು provider ಗಾಗಿ 400 ಅನ್ನು ಮರು-classify ಮಾಡುತ್ತದೆ; ಆದ್ದರಿಂದ single-provider ನಿಯಮ ಸೇರ್ಪಡೆಗೆ ಇದು scope ಹೊರಗಿದೆ.

### ಹೊಸ quota-misstating gateway ಸೇರಿಸುವುದು

1. `statusRestatementRegistry` ನಲ್ಲಿ ಒಂದು rule array ನೋಂದಾಯಿಸಿ
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers` ಅನ್ನು provider-specific ಆಗಿಯೇ ಇರಿಸಿ; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ಜೊತೆ ಸಂಘರ್ಷಿಸುವ generic English phrases ಅನ್ನು ಎಂದಿಗೂ ಮರುಬಳಕೆ ಮಾಡಬೇಡಿ.
2. ಸರಿಯಾದ lock scope ಆಯ್ಕೆ ಮಾಡಲು classification rules ಅನ್ನು
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ನಲ್ಲಿ ಐಚ್ಛಿಕವಾಗಿ ನೋಂದಾಯಿಸಿ (`connection` account-wide quota ಗಾಗಿ, `model` ಪ್ರತಿ-model ದೋಷಗಳಿಗಾಗಿ). ಪೂರ್ಣ error text ಅಗತ್ಯವಿರುವ providers ಗಳಲ್ಲಿ (body markers) ಮಾತ್ರ ಈ ಹಂತವು production ನಲ್ಲಿ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ: ಅದೇ file ನಲ್ಲಿ `FULL_TEXT_RULE_PROVIDERS` ಗೆ provider id ಸೇರಿಸಿ — ಇಲ್ಲದಿದ್ದರೆ `checkFallbackError` structured `{code, type}` error ಅನ್ನು ಮಾತ್ರ rule ಗೆ ನೀಡುತ್ತದೆ ಮತ್ತು body-text rule live traffic ನಲ್ಲಿ ಎಂದಿಗೂ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.
   ಕೇವಲ `status`/`headers` ಆಧಾರಿತವಾಗಿ ಹೊಂದಿಕೆಯಾಗುವ rules (Opencode ಅಥವಾ Minimax ನವುಗಳಂತೆ) ಗೆ ಈ opt-in ಅಗತ್ಯವಿಲ್ಲ. ಪ್ರತ್ಯೇಕವಾಗಿ, rule `scope: "connection"` ಅನ್ನು ಘೋಷಿಸಿದರೆ ಮತ್ತು ಉದ್ದೇಶವು ನಿಜವಾದ connection-wide cooldown ಜೊತೆಗೆ same-request combo skip ಆಗಿದ್ದರೆ (ಕೇವಲ informational label ಅಲ್ಲ), ಅದೇ file ನಲ್ಲಿ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ಗೆ provider id ಸೇರಿಸಿ — ಇದು `markAccountUnavailable()` (`src/sse/services/auth.ts`) ಮತ್ತು
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) ನಲ್ಲಿ `isAgentrouterConnectionQuotaScope()`-style consumption ಅನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ; ಇದಿಲ್ಲದೆ `scope` ಇನ್ನೂ `fallbackResult.ruleScope` ಮೂಲಕ ಹರಿಯುತ್ತದೆ, ಆದರೆ ಅದರ ಮೇಲೆ ಯಾವುದೂ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದಿಲ್ಲ.
3. `tests/unit/upstream-status-restatement.test.ts`
   ಮತ್ತು `tests/unit/agentrouter-error-rules.test.ts` ಗೆ ಹೋಲುವ unit tests ಸೇರಿಸಿ (ಇವುಗಳಲ್ಲಿ not-permanent / not-creditsExhausted guards ಇರಬೇಕು; ಮತ್ತು provider ಗೆ allowlist ಅಗತ್ಯವಿದ್ದರೆ, `resolveRuleMatchBody()` ಆ provider ಗಾಗಿ ಮಾತ್ರ full text ಹಿಂತಿರುಗಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ದೃಢೀಕರಿಸುವ test ಕೂಡ ಇರಬೇಕು).

`chatCore.ts`, `classifyError` ಅಥವಾ combo ನಲ್ಲಿ ಯಾವುದೇ ಬದಲಾವಣೆ ಅಗತ್ಯವಿಲ್ಲ.

#### Egress-bucketed lock (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode family) ನಲ್ಲಿರುವ providers ಗಳನ್ನು IP-bucketed upstream ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ (opencode free tier account-bucketed ಅಲ್ಲ, IP-bucketed ಆಗಿದೆ — #9611 ನೋಡಿ): `quota_exhausted`
**ಅಥವಾ** `rate_limit_exceeded` ಎಂದು classify ಮಾಡಲಾದ status-429, ವಿಫಲವಾದ connection ನ ಕೊನೆಯದಾಗಿ ತಿಳಿದಿರುವ egress IP ಗೆ ಹೊಂದಿಕೆಯಾಗುವ, allowlisted-family ಯ ಪ್ರತಿಯೊಂದು connection ಅನ್ನು rotation ಅವುಗಳನ್ನು ಪ್ರಯತ್ನಿಸುವ ಮೊದಲು cooldown ಮಾಡುತ್ತದೆ
— ಇದರಿಂದ N-1 ಖಚಿತವಾಗಿ ವಿಫಲವಾಗುವ upstream calls ತಪ್ಪುತ್ತವೆ (#10460/#10525 ರಂತೆಯೇ). `rate_limit_exceeded` ಅನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ: `markAccountUnavailable` path ನಲ್ಲಿ opencode-specific rules ಎಂದಿಗೂ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ (`checkFallbackError` ಗೆ headers/body ನೀಡಲಾಗುವುದಿಲ್ಲ, ಮತ್ತು opencode `FULL_TEXT_RULE_PROVIDERS` ನಲ್ಲಿ ಇಲ್ಲ). ಆದ್ದರಿಂದ subscription-quota text ("monthly usage limit reached") ಹೊಂದಿರುವ body ಇರುವ 429 ಅನ್ನು `status_429` rule ತಲುಪುವ ಮೊದಲು quota-text fallback (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h cooldown) ಮೂಲಕ `quota_exhausted` ಎಂದು classify ಮಾಡಲಾಗುತ್ತದೆ — ಆದರೆ quota-text ಇಲ್ಲದ 429 (ಸಾಮಾನ್ಯ rate limiting) `status_429` rule ಮೂಲಕ `rate_limit_exceeded` ಎಂದು classify ಆಗುತ್ತದೆ ಮತ್ತು IP family ಯನ್ನೂ cooldown ಮಾಡುತ್ತದೆ. Allowlisted provider ಗಾಗಿ IP-bucketed rate limit ಎಂದರೆ exhausted quota ಗೆ ಸಮಾನ signal. ಪ್ರಾಮಾಣಿಕ ಮಿತಿಗಳು:

- **ಸಾಧ್ಯವಾದಷ್ಟು ಉತ್ತಮ ಪ್ರಯತ್ನ**: ಲಾಕ್ `proxy_logs` ನಿಂದ ಸಂಪರ್ಕದ ಕೊನೆಯದಾಗಿ ತಿಳಿದಿರುವ `egress_ip` ಅನ್ನು ಪರಿಹರಿಸುತ್ತದೆ (24 ಗಂಟೆಗಳ ವಿಂಡೋ, ಸಿಂಕ್ರೋನಸ್, ಕ್ಯಾಶ್ ಇಲ್ಲ). ಕ್ಯಾಶ್ ಖಾಲಿಯಾಗಿದ್ದರೆ (`egress IP` ಅನ್ನು ಎಂದಿಗೂ ಪರಿಶೀಲಿಸದಿದ್ದರೆ) ಅಥವಾ ಯಾವುದೇ ಸಾಲು ಇಲ್ಲದಿದ್ದರೆ → ವಿಫಲವಾದ ಸಂಪರ್ಕವನ್ನು ಬ್ರಾಂಚ್ನಿಂದಲೇ ಇನ್ನೂ ಕೂಲ್ ಮಾಡಲಾಗುತ್ತದೆ (ಇಂದಿನಂತೆಯೇ ದಾಖಲಿಸಲಾಗುತ್ತದೆ), ಆದರೆ ಯಾವುದೇ ಸಹೋದರ ಸಂಪರ್ಕಕ್ಕೆ ಲಾಕ್ ವಿಧಿಸಲಾಗುವುದಿಲ್ಲ.
- **ಎಂದಿಗೂ ಅಂತಿಮ ಸ್ಥಿತಿ ಅಲ್ಲ**: ಕೂಲ್ಡೌನ್ ನವೀಕರಿಸಬಹುದಾದ ಕೋಟಾ ವಿಂಡೋ ಆಗಿದೆ (`testStatus: "unavailable"`); IP-ಮಟ್ಟದ ಸಿಗ್ನಲ್ನಿಂದ ಶಾಶ್ವತ ಸ್ಥಿತಿಯನ್ನು ಎಂದಿಗೂ ಪಡೆಯಲಾಗುವುದಿಲ್ಲ. `disableCooling` ಸಂಪರ್ಕಗಳು ಈ ಬ್ರಾಂಚ್ ಅನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಬಿಟ್ಟುಹೋಗುತ್ತವೆ.
- **ಅನುಮತಿಸಲಾದ ಕುಟುಂಬಕ್ಕಾಗಿ ಲಾಕ್ನ ಗ್ರ್ಯಾನ್ಯುಲಾರಿಟಿ ಬದಲಾಗುತ್ತದೆ**: ಇದು ಕೇವಲ ಸಹೋದರ ಸಂಪರ್ಕಗಳ ಆಪ್ಟಿಮೈಸೇಶನ್ ಅಲ್ಲ, ಸ್ಕೋಪ್ ಬದಲಾವಣೆಯಾಗಿದೆ. opencode ಒಂದು `passthroughModels` ಪ್ರೊವೈಡರ್ ಆಗಿರುವುದರಿಂದ, ಈ ಬ್ರಾಂಚ್ಗಿಂತ ಮೊದಲು 429 ಪ್ರತಿ-MODEL ಲಾಕ್ಔಟ್ ಉಂಟುಮಾಡುತ್ತಿತ್ತು; ಈಗ ಅದು ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ ಉಂಟುಮಾಡುತ್ತದೆ — ಯಾವುದೇ ಸಹೋದರ ಸಂಪರ್ಕವಿಲ್ಲದೆ ಒಂದೇ ಸಂಪರ್ಕವನ್ನು ನಡೆಸುತ್ತಿರುವ ಆಪರೇಟರ್ಗೂ ಸಹ. opencode ನಿಯಮಗಳ ಟೇಬಲ್ ಈಗಾಗಲೇ ಸರಿಯೆಂದು ಘೋಷಿಸಿರುವ ಗ್ರ್ಯಾನ್ಯುಲಾರಿಟಿ ಇದೇ (`scope: "connection"`, `providerErrorRules.ts`); ಆದರೆ opencode `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ನಲ್ಲಿ ಇಲ್ಲದ ಕಾರಣ ಇದುವರೆಗೆ ಎಂದಿಗೂ ಅನ್ವಯಿಸಲ್ಪಟ್ಟಿರಲಿಲ್ಲ. ಈ ಬ್ರಾಂಚ್ ವಿಫಲವಾದ ಸಂಪರ್ಕದ ಕೂಲ್ಡೌನ್ + `backoffLevel` ಅನ್ನು ತಾನೇ ಬರೆಯುತ್ತದೆ, ಸಂಪರ್ಕ-ಸ್ಕೋಪ್ agentrouter ಬ್ರಾಂಚ್ನ ಮಾದರಿಯನ್ನು ಅನುಸರಿಸಿ, ನಂತರ ಮರಳುತ್ತದೆ — ಪ್ರತಿ-ಮಾಡೆಲ್ ಬ್ಲಾಕ್ ಮತ್ತು ಕೆಳಗಿನ ಸಾಮಾನ್ಯ ಪಾತ್ ಎಂದಿಗೂ ತಲುಪುವುದಿಲ್ಲ.
- **ಕಾಂಬೊ ಒಳಗೊಂಡಿದೆ**: agentrouter ಬ್ರಾಂಚ್ನಂತೆಯೇ, 429 ಗೆ ಕಾಂಬೊ ಕಾಲರ್ ಅನ್ವಯಿಸುವ `persistUnavailableState`/`isCombo` ಡೌನ್ಗ್ರೇಡ್ ಅನ್ನು ಈ ಸ್ಕೋಪ್ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ನಿರ್ಲಕ್ಷಿಸುತ್ತದೆ. ಪ್ರತಿ-ಮಾಡೆಲ್ ಲಾಕ್ಔಟ್ ಈ ಸ್ಕೋಪ್ನ ದುರ್ಬಲ ರೂಪವಲ್ಲ; ಅದು ತಪ್ಪಾದ ಘಟಕವಾಗಿದೆ: ಅದು ಖಾಲಿಯಾದ IP ಬಗ್ಗೆ ಏನನ್ನೂ ಹೇಳುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಾಂಬೊ ರೊಟೇಶನ್ ಪ್ರತಿ ಸಹೋದರ ಸಂಪರ್ಕಕ್ಕೆ ಖಚಿತವಾಗಿ ವಿಫಲವಾಗುವ ಒಂದು ಕಾಲ್ ಅನ್ನು ವ್ಯರ್ಥವಾಗಿ ಮಾಡುತ್ತಲೇ ಇರುತ್ತದೆ.
- **ಸಹೋದರ ಸಂಪರ್ಕಗಳ ಸುರಕ್ಷತೆ**: ಈಗಾಗಲೇ ಅಂತಿಮ ಸ್ಥಿತಿಯಲ್ಲಿರುವ (banned/credits_exhausted) ಅಥವಾ ಈಗಾಗಲೇ ಹೆಚ್ಚು ದೀರ್ಘವಾದ ಕೂಲ್ಡೌನ್ನಲ್ಲಿರುವ ಸಹೋದರ ಸಂಪರ್ಕವನ್ನು ಎಂದಿಗೂ ಓವರ್ರೈಟ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.
- **ವಿಶೇಷ ಅನುಮತಿ ಪಟ್ಟಿ**: `EGRESS_BUCKETED_LOCK_PROVIDERS` ಅನ್ನು ವಿಸ್ತರಿಸುವುದು ಸ್ಪಷ್ಟ ಮಾಲೀಕರ ನಿರ್ಧಾರವಾಗಿದೆ; ಯಾವುದೇ ಸಾಮಾನ್ಯ ವೈರಿಂಗ್ ಇಲ್ಲ (ಪ್ಯಾಟರ್ನ್ #10334/#10419). ಸಹೋದರ ಸಂಪರ್ಕಗಳ ಕ್ವೆರಿಯು ಅದೇ ಅನುಮತಿ ಪಟ್ಟಿಗೆ ಬಿಂಡ್ ಆಗುತ್ತದೆ, ಅದನ್ನು SQL ಲಿಟರಲ್ ಆಗಿ ಪುನರಾವರ್ತಿಸುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಅದನ್ನು ವಿಸ್ತರಿಸುವುದು ಒಂದೇ ಸಾಲಿನ ಬದಲಾವಣೆಯಾಗಿ ಉಳಿಯುತ್ತದೆ.
- **ಎಗ್ರೆಸ್ IP ರೊಟೇಶನ್, ಎರಡೂ ದಿಕ್ಕುಗಳಲ್ಲಿ**: ಲುಕ್ಅಪ್ ವಿಂಡೋ (24 ಗಂಟೆಗಳು) ಎಗ್ರೆಸ್-IP ಕ್ಯಾಶ್ TTL (5 ನಿಮಿಷಗಳು) ಗಿಂತ ಬಹಳ ವಿಶಾಲವಾಗಿದೆ, ಆದ್ದರಿಂದ "ಕೊನೆಯದಾಗಿ ತಿಳಿದಿರುವ IP" ಪ್ರಸ್ತುತ ಸ್ಥಿತಿಯಲ್ಲ, ಇತಿಹಾಸವಾಗಿದೆ. ವಿಂಡೋ ಒಳಗೆ ಸಂಪರ್ಕದ ಪ್ರಾಕ್ಸಿ ರೊಟೇಟ್ ಆಗಿದ್ದರೆ, ಲಾಕ್ ನಿಜವಾಗಿಯೂ ಹಂಚಿಕೊಂಡಿರುವ IP ಅನ್ನು **ತಪ್ಪಿಸಿಕೊಳ್ಳಬಹುದು** (ದಾಖಲಾದ IP ಹೊಸದು ಮತ್ತು ಇನ್ನೂ ಖಾಲಿಯಾಗಿರುತ್ತದೆ) — ಮತ್ತು ಸಮಮಿತಿಯಾಗಿ, ಖಾಲಿಯಾದ IP ಯಿಂದ ನಂತರ ರೊಟೇಟ್ ಆಗಿ ದೂರ ಸರಿದಿರುವ ಸಹೋದರ ಸಂಪರ್ಕವನ್ನೂ **ಕೂಲ್ ಮಾಡಬಹುದು**. ಎರಡನೇ ಪ್ರಕರಣದಲ್ಲಿ ಆ ಸಹೋದರ ಸಂಪರ್ಕಕ್ಕೆ ಒಂದು ಕೂಲ್ಡೌನ್ ವಿಂಡೋ ವೆಚ್ಚವಾಗುತ್ತದೆ; ಇವೆರಡೂ ಇತಿಹಾಸ-ಆಧಾರಿತ ಲುಕ್ಅಪ್ನ ಸ್ವೀಕರಿಸಲಾದ ಸಾಧ್ಯವಾದಷ್ಟು ಉತ್ತಮ ಪ್ರಯತ್ನದ ಮಿತಿಗಳಾಗಿವೆ.
- **ವೆಚ್ಚ**: `proxy_logs` ನ ಎರಡು ಮಿತಿಗೊಳಿಸಿದ ಸ್ಕ್ಯಾನ್ಗಳು (`idx_pl_timestamp` ಮೂಲಕ ವಿಂಡೋ-ಫಿಲ್ಟರ್ ಮಾಡಲ್ಪಟ್ಟ), ಕೇವಲ 429 ಸಂಭವಿಸುವ ಆವೃತ್ತಿಯಲ್ಲಿ. ಯಾವುದೇ ಹೊಸ ಇಂಡೆಕ್ಸ್ ಇಲ್ಲ (ಮೈಗ್ರೇಶನ್ 134 YAGNI). ಮಧ್ಯಮ ಗಾತ್ರದ ನೈಜ-ಟ್ರಾಫಿಕ್ DB ಪ್ರತಿಯಲ್ಲಿ ಅಳೆಯಲಾಗಿದೆ; ಹೆಚ್ಚಿನ ಥ್ರೂಪುಟ್ ಇರುವ ಇನ್ಸ್ಟನ್ಸ್ ಅದೇ ವಿಂಡೋದಲ್ಲಿ ಅನುಪಾತಿಕವಾಗಿ ಹೆಚ್ಚು ಸಾಲುಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ.

## ಇತರ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವದ ವೈಶಿಷ್ಟ್ಯಗಳು

- **22 ರೂಟಿಂಗ್ ತಂತ್ರಗಳು** (ಆದ್ಯತೆ, ತೂಕದ, ರೌಂಡ್-ರಾಬಿನ್, ಕಾಂಟೆಕ್ಸ್ಟ್-ರಿಲೇ, ಫಿಲ್-ಫರ್ಸ್ಟ್, p2c, ಯಾದೃಚ್ಛಿಕ, ಕಡಿಮೆ-ಬಳಸಿದ, ವೆಚ್ಚ-ಆಪ್ಟಿಮೈಸ್ಡ್, ಮರುಹೊಂದಿಸಿ-ಅರಿವು, ಮರುಹೊಂದಿಸುವ-ವಿಂಡೋ, ಮುಕ್ತಾಯ-ಮೊದಲು, ಹೆಡ್ರೂಮ್, ಕೋಟಾ-ತೂಕ, ಕಟ್ಟುನಿಟ್ಟಾದ-ಯಾದೃಚ್ಛಿಕ, ಸ್ವಯಂ, [AUTO-COMBO.md](../routing/AUTO-COMBO.md), ಕಾಂಟೆಕ್ಸ್ಟ್-ಆಪ್ಟಿಮೈಸ್ಡ್, ಕ್ಯಾಶೆವ್ಜ್ ನೋಡಿ) —
- **ಮರುಹೊಂದಿಸಿ-ಅರಿವು ರೂಟಿಂಗ್** (v3.8.0) — ಕೋಟಾ ಮರುಹೊಂದಿಸುವ ಸಮಯದ ಮೂಲಕ ಸಂಪರ್ಕಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡುತ್ತದೆ.
- **ಹಿನ್ನೆಲೆ ಮೋಡ್ ಅವನತಿ** — ಪ್ರತಿಕ್ರಿಯೆಗಳು API `background: true` ಎಚ್ಚರಿಕೆಯೊಂದಿಗೆ ಸಿಂಕ್ ಮಾಡಲು ಕೆಳಮಟ್ಟಕ್ಕಿಳಿದಿದೆ.
- **ಡೈನಾಮಿಕ್ ಪರಿಕರ ಮಿತಿ ಪತ್ತೆ** ಪರಿಕರಗಳ ಎಣಿಕೆ ಮಿತಿಗಳನ್ನು ಹೊಡೆದಾಗ — ಪೂರೈಕೆದಾರರನ್ನು ಹಿಮ್ಮೆಟ್ಟಿಸುತ್ತದೆ.
- **ತುರ್ತು ಹಿನ್ನಡೆ** — `OMNIROUTE_EMERGENCY_FALLBACK` ನಿಂದ ನಿಯಂತ್ರಿಸಲ್ಪಡುತ್ತದೆ; ಆಪರೇಟರ್ಗಳು ಮರುಪ್ರಾರಂಭಿಸದೆಯೇ ವೈಶಿಷ್ಟ್ಯದ ಫ್ಲ್ಯಾಗ್ಗಳ ಪುಟದಿಂದ ಅದನ್ನು ಅತಿಕ್ರಮಿಸಬಹುದು.

---

## OmniRoute ಸ್ವತಃ ತಲುಪಲು ಸಾಧ್ಯವಾಗದಿದ್ದಾಗ

ಪೂರೈಕೆದಾರ ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್, ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ ಮತ್ತು ಮಾದರಿ ಲಾಕ್ಔಟ್ ಎಲ್ಲವೂ ಗೇಟ್ವೇ ಒಳಗೆ ಚಲಿಸುತ್ತವೆ. ಕ್ಲೈಂಟ್ ಗೇಟ್ವೇ ತಲುಪಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ, ಅದು ಸಂಪರ್ಕ ದೋಷವನ್ನು ಪಡೆಯುತ್ತದೆ. OmniRoute ಆ ವೈಫಲ್ಯವನ್ನು ತಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ. ಮರುಪ್ರಯತ್ನಿಸಬೇಕೆ ಮತ್ತು ಯಾವ ಸಂದೇಶವನ್ನು ತೋರಿಸಬೇಕು ಎಂಬುದನ್ನು ಕ್ಲೈಂಟ್ ನಿರ್ಧರಿಸುತ್ತದೆ.

OmniRoute ಪ್ರಸ್ತುತ ಯಾವುದೇ ಕ್ಲೈಂಟ್-ಸೈಡ್ ಫಾಲ್ಬ್ಯಾಕ್ ಅನ್ನು ಒದಗಿಸುವುದಿಲ್ಲ ಮತ್ತು ಅದಕ್ಕೆ ಯಾವುದೇ ನೀತಿಯನ್ನು ವಿವರಿಸುವುದಿಲ್ಲ. ಕ್ಲೈಂಟ್ನಲ್ಲಿ ಅಥವಾ ಗೇಟ್ವೇ ಮುಂದೆ ಯಾವುದೇ ಪರ್ಯಾಯ ಮಾರ್ಗವನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ.

- `GET /api/health` ದೃಢೀಕರಣವಿಲ್ಲದೆ ಜೀವಂತಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.
- ಡೇಟಾಬೇಸ್ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆಯೇ ಎಂಬುದನ್ನು ಒಳಗೊಂಡಂತೆ`GET /api/health/ping` ಸಿದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.
- `GET /api/monitoring/health` ದೃಢೀಕೃತ ಕರೆ ಮಾಡುವವರಿಗೆ ಆಳವಾದ ಆರೋಗ್ಯದ ಅವಲೋಕನವನ್ನು ನೀಡುತ್ತದೆ.
- ಕ್ಲೈಂಟ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು`omniroute launch <tool>` `/api/monitoring/health` ತನಿಖೆ ಮಾಡುತ್ತದೆ. ಇದು ಸ್ಥಳೀಯ ಗೇಟ್ವೇ ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಬಹುದು. `--no-start` ಯೊಂದಿಗೆ, ತಲುಪಲಾಗದ ಗೇಟ್ವೇ `GatewayUnreachable` ಮತ್ತು ನಿರ್ಗಮನ ಕೋಡ್ `69` ಗೆ ಕಾರಣವಾಗುತ್ತದೆ.

OmniRoute ನಿಂದ ಕ್ಲೈಂಟ್ ಅನ್ನು ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಲು, [ಹಿಮ್ಮುಖ ಕ್ಲೈಂಟ್ ಕಾನ್ಫಿಗರೇಶನ್ ಅನ್ನು](../guides/UNINSTALL.md#revert-client-configuration) ಅನುಸರಿಸಿ.

---

## ಡೀಬಗ್ಗಿಂಗ್

- Weighted combo `503 all_targets_cooling_down` ಎಂದು ಉತ್ತರಿಸಿದಾಗ (`Retry-After` ಸೆಟ್ ಮಾಡಲಾಗಿದೆ, `diagnostics.excluded` ಪ್ರತಿ ಟಾರ್ಗೆಟ್ ಅನ್ನು `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` ನೊಂದಿಗೆ ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ) → ಪೂಲ್ ಕಾನ್ಫಿಗರ್ ಆಗಿದೆ ಮತ್ತು ಸಂಪರ್ಕಗೊಂಡಿದೆ, ಪ್ರತಿ ಟಾರ್ಗೆಟ್ ಕೇವಲ ಸ್ಥೈರ್ಯ ಟೈಮರ್ ಮೂಲಕ ಹೊರಗಿಡಲಾಗಿದೆ; `[COMBO] Weighted selection: every target excluded before dispatch — …` ಎಚ್ಚರಿಕೆಯು ಕಾರಣಗಳು ಮತ್ತು ಉಳಿದ ಸೆಕೆಂಡುಗಳನ್ನು ಹೆಸರಿಸುತ್ತದೆ. ಅದೇ ಕಾಂಬೊದಿಂದ ಬಂದ `404 no_executable_targets` ಎಂದರೆ ಯಾವುದೇ ಸ್ಥೈರ್ಯ ಟೈಮರ್ ಭಾಗವಹಿಸಿಲ್ಲ (ಚಲಾಯಿಸಲು ಏನೂ ಇಲ್ಲ, ಅಥವಾ ಪ್ರತಿ ಖಾತೆಯು ಲಭ್ಯತೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ ವಿಫಲವಾಗಿದೆ). `targetResolution.ts` ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾದ ಹೊರತಾಕಿಕೆಗಳಿಂದ `open-sse/services/combo/pinRecovery.ts` ನಲ್ಲಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.
- ಪ್ರೊವೈಡರ್ಗೆ ಎಲ್ಲಾ ಕೀಲಿಗಳನ್ನು ಸ್ಕಿಪ್ ಮಾಡಲಾಗಿದೆ → circuit breaker ಸ್ಥಿತಿ ಮತ್ತು ಪ್ರತಿ ಸಂಪರ್ಕದ `rateLimitedUntil`/`testStatus` ಎರಡನ್ನೂ ಪರಿಶೀಲಿಸಿ.
- ಮರುಹೊಂದಿಸುವ ವಿಂಡೋ ನಂತರ ಪ್ರೊವೈಡರ್ ಶಾಶ್ವತವಾಗಿ ಹೊರಗಿಡಲಾಗಿದೆ → `getStatus()`/`canExecute()` ಬದಲಿಗೆ ಕಚ್ಚಾ `state` ಓದುವ ಕೋಡ್.
- ಒಂದು ಕೀಲಿ ವಿಫಲವಾಗಿದೆ, ಇತರವು ಕೆಲಸ ಮಾಡಬೇಕು → circuit breaker ಗಿಂತ connection cooldown ಅನ್ನು ಆದ್ಯತೆ ನೀಡಿ.
- ಕೇವಲ ಒಂದು ಮಾಡೆಲ್ ವಿಫಲವಾಗಿದೆ → connection cooldown ಗಿಂತ model lockout ಅನ್ನು ಆದ್ಯತೆ ನೀಡಿ.
- ಸ್ಥಿತಿ ಸ್ವಯಂ-ಚೇತರಿಸಿಕೊಳ್ಳಬೇಕು ಆದರೆ ಆಗುತ್ತಿಲ್ಲ → ಭವಿಷ್ಯದ ಟೈಮ್ಸ್ಟ್ಯಾಂಪ್ + ಅವಧಿ ಮೀರಿದ ಸ್ಥಿತಿಯನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡುವ ಓದುವ ಮಾರ್ಗವನ್ನು ಪರಿಶೀಲಿಸಿ. ಶಾಶ್ವತ ಸ್ಥಿತಿಗಳಿಗೆ ಕೈಯಾರೆ ಬದಲಾವಣೆಗಳು ಅಗತ್ಯ.

---

## ಮಾದರಿಯ ಅಲಭ್ಯತೆಯನ್ನು ದೃಢಪಡಿಸಲಾಗಿದೆ

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಆಫ್ ಆಗಿದೆ ಮತ್ತು ಮರುಪ್ರಾರಂಭಿಸದೆಯೇ ಸಕ್ರಿಯಗೊಳಿಸಬಹುದು. ಇದು ನಿರಂತರವಾದ, ಏಕ-ಕೀ OpenAI ಸಂಪರ್ಕಗಳಿಗೆ ಮತ್ತು ಪರಿಶೀಲಿಸಬಹುದಾದ ಅಪ್ಸ್ಟ್ರೀಮ್ ಚಾಟ್-ಪೂರ್ಣಗೊಳಿಸುವಿಕೆಗಳು ಅಥವಾ ಪ್ರತಿಕ್ರಿಯೆಗಳ ಅಂತಿಮ ಬಿಂದುದೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆಯ ಸಂಪರ್ಕಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಒಂದು ಸ್ಪಷ್ಟವಾದ HTTP 404 ಅಪ್ಸ್ಟ್ರೀಮ್ಗೆ ಕಳುಹಿಸಲಾದ ನಿಖರವಾದ ಮಾದರಿಯನ್ನು ಗುರುತಿಸಬೇಕು. 24 ಗಂಟೆಗಳ ಒಳಗೆ ಎರಡು ಸ್ವತಂತ್ರ ವಿನಂತಿಗಳು ಆ ಸಂಪರ್ಕ, ಪರಿಷ್ಕರಣೆ, ಅಂತಿಮ ಬಿಂದು ಮತ್ತು ಮಾದರಿಯ ಅನುಪಸ್ಥಿತಿಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. ಎರಡನೇ ವೀಕ್ಷಣೆಯ ನಂತರ 30 ದಿನಗಳ ನಂತರ ದೃಢೀಕರಣವು ಮುಕ್ತಾಯಗೊಳ್ಳುತ್ತದೆ. ಅದೇ ಸ್ಕೋಪ್ಗೆ ಸ್ವೀಕರಿಸಿದ ಯಶಸ್ವಿ ಪ್ರತಿಕ್ರಿಯೆಯು ಅದನ್ನು ತೆರವುಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ರುಜುವಾತು ಅಥವಾ ಅಂತ್ಯಬಿಂದು ಬದಲಾವಣೆಗಳು ನವೀಕರಿಸಿದ ಸಂಪರ್ಕಕ್ಕೆ ಹೊಸ ಪರಿಷ್ಕರಣೆಯನ್ನು ನೀಡುತ್ತವೆ. ಪ್ರೋಬ್ಸ್ ಇನ್ನೂ ಮಾದರಿಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು, ಮತ್ತು ಅವರ ವೈಫಲ್ಯಗಳು ದೃಢೀಕರಣಕ್ಕೆ ಕೊಡುಗೆ ನೀಡುವುದಿಲ್ಲ.

ರೂಟಿಂಗ್ ದೃಢಪಡಿಸಿದ ಗುರಿಗಳನ್ನು ಬಿಟ್ಟುಬಿಡುತ್ತದೆ ಮತ್ತು ಇನ್ನೂ ಮತ್ತೊಂದು ಸಂಪರ್ಕ ಅಥವಾ ಕಾಂಬೊ ಗುರಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು. ದೃಢಪಡಿಸಿದ ಗೈರುಹಾಜರಿಯಿಂದಾಗಿ ಯಾವುದೇ ಗುರಿಯು ಅರ್ಹವಾಗಿಲ್ಲದಿದ್ದರೆ, ನೇರ ಚಾಟ್ `404 model_not_found` ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಮುಕ್ತಾಯವು ಎಂದಿಗೂ ಕ್ಲೈಂಟ್-ಫೇಸಿಂಗ್ `Retry-After` ಅನ್ನು ಪೂರೈಸುವುದಿಲ್ಲ. ಕ್ಯಾಟಲಾಗ್ ಗೋಚರತೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಕೂಲ್ಡೌನ್ಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.

## ರನ್ಟೈಮ್ ಸ್ಟೇಟ್ — ಏಜೆಂಟ್ ತ್ವರಿತ ಉಲ್ಲೇಖ

> `AGENTS.md` → "ರೆಸಿಲಿಯೆನ್ಸ್ ರನ್ಟೈಮ್ ಸ್ಟೇಟ್" (PR #12743) ನಿಂದ ಮೌಖಿಕವಾಗಿ ಸರಿಸಲಾಗಿದೆ ಆದ್ದರಿಂದ ಏಜೆಂಟ್ ಗೈಡ್ 40k ಸಂದರ್ಭ ಬಜೆಟ್ನ ಅಡಿಯಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ಇದು ಮೇಲಿನ ವಿಭಾಗಗಳ ಮಂದಗೊಳಿಸಿದ, ಏಜೆಂಟ್ ಎದುರಿಸುತ್ತಿರುವ ನೋಟವಾಗಿದೆ; ಸಂಖ್ಯೆಯ ವಿಭಾಗಗಳು ಪೂರ್ಣ ಉಲ್ಲೇಖವಾಗಿ ಉಳಿಯುತ್ತವೆ.

OmniRoute ಮೂರು ಸಂಬಂಧಿತ ಆದರೆ ವಿಭಿನ್ನ ತಾತ್ಕಾಲಿಕ-ವೈಫಲ್ಯ ಕಾರ್ಯವಿಧಾನಗಳನ್ನು ಹೊಂದಿದೆ. ರೂಟಿಂಗ್ ನಡವಳಿಕೆಯನ್ನು ಡೀಬಗ್ ಮಾಡುವಾಗ ಅವುಗಳ ವ್ಯಾಪ್ತಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಇರಿಸಿ. ಒಂದು ನೋಟದ ನಕ್ಷೆಗಾಗಿ [3-ಪದರದ ಸ್ಥಿತಿಸ್ಥಾಪಕ ರೇಖಾಚಿತ್ರವನ್ನು](../diagrams/exported/resilience-3layers.svg) (ಮೂಲ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) ನೋಡಿ.

### ಪೂರೈಕೆದಾರ ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್

**ವ್ಯಾಪ್ತಿ** : ಸಂಪೂರ್ಣ ಪೂರೈಕೆದಾರ, ಉದಾ `glm`, `openai`, `anthropic`.

**ಉದ್ದೇಶ** : upstream/service ಮಟ್ಟದಲ್ಲಿ ಪದೇ ಪದೇ ವಿಫಲಗೊಳ್ಳುತ್ತಿರುವ ಪೂರೈಕೆದಾರರಿಗೆ ಟ್ರಾಫಿಕ್ ಕಳುಹಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ, ಆದ್ದರಿಂದ ಒಬ್ಬ ಅನಾರೋಗ್ಯಕರ ಪೂರೈಕೆದಾರರು ಪ್ರತಿ ವಿನಂತಿಯನ್ನು ನಿಧಾನಗೊಳಿಸುವುದಿಲ್ಲ.

**ಅನುಷ್ಠಾನ** :

- ಕೋರ್ ವರ್ಗ: `src/shared/utils/circuitBreaker.ts`
- ಚಾಟ್ gate/execution ವೈರಿಂಗ್: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- ರನ್ಟೈಮ್ ಸ್ಥಿತಿ API: `src/app/api/monitoring/health/route.ts`
- ಹಂಚಿದ ಹೊದಿಕೆಗಳು: `open-sse/services/accountFallback.ts`
- ನಿರಂತರ ರಾಜ್ಯ ಕೋಷ್ಟಕ: `domain_circuit_breakers`

**ರಾಜ್ಯಗಳು** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: ಸಾಮಾನ್ಯ ಸಂಚಾರವನ್ನು ಅನುಮತಿಸಲಾಗಿದೆ.
- `DEGRADED`: ಮುಂಚಿನ ಎಚ್ಚರಿಕೆ ಬ್ಯಾಂಡ್ — ವೈಫಲ್ಯಗಳು ಅವನತಿ ಮಿತಿಯನ್ನು ದಾಟಿದೆ ಆದರೆ ಇನ್ನೂ ಬ್ರೇಕರ್ ಥ್ರೆಶೋಲ್ಡ್ ಅಲ್ಲ; ಸಂಚಾರ ಇನ್ನೂ ಹರಿಯುತ್ತದೆ, ಡ್ಯಾಶ್ಬೋರ್ಡ್ಗಳು ಎಚ್ಚರಿಕೆಯನ್ನು ತೋರಿಸುತ್ತವೆ. ಮಾನ್ಯವಾದ ಸಂಪರ್ಕ ಪರೀಕ್ಷೆ ಅಥವಾ ಯಾವುದೇ ಹೊಸ ವೈಫಲ್ಯವಿಲ್ಲದ ಸ್ತಬ್ಧ ವಿಂಡೋ ಅದನ್ನು `CLOSED` ಗೆ ಹಿಂತಿರುಗಿಸುತ್ತದೆ (`docs/architecture/RESILIENCE_GUIDE.md` ವಿಂಡೋವನ್ನು ಹೊಂದಿದೆ).
- `OPEN`: ಒದಗಿಸುವವರನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ; ಕರೆ ಮಾಡುವವರು ಪೂರೈಕೆದಾರ-ಸರ್ಕ್ಯೂಟ್-ಮುಕ್ತ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪಡೆಯುತ್ತಾರೆ ಅಥವಾ ಕಾಂಬೊ ರೂಟಿಂಗ್ ಮತ್ತೊಂದು ಗುರಿಗೆ ಸ್ಕಿಪ್ ಮಾಡುತ್ತಾರೆ.
- `HALF_OPEN`: ಮರುಹೊಂದಿಸುವ ಸಮಯ ಮೀರಿದೆ; ತನಿಖೆಯ ವಿನಂತಿಯನ್ನು ಅನುಮತಿಸಿ. ಯಶಸ್ಸು ಬ್ರೇಕರ್ ಅನ್ನು ಮುಚ್ಚುತ್ತದೆ, ವೈಫಲ್ಯವು ಅದನ್ನು ಮತ್ತೆ ತೆರೆಯುತ್ತದೆ.

**ಡೀಫಾಲ್ಟ್ಗಳು** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` ನಲ್ಲಿ `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` ಮೂಲಕ `src/sse/handlers/chatHelpers.ts` ನಲ್ಲಿ ಸೇವಿಸಲಾಗುತ್ತದೆ). ಸಂಪೂರ್ಣ ಪೂರೈಕೆದಾರ ಬ್ರೇಕರ್ `circuitBreakerThreshold` / `circuitBreakerReset` ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ:

| ಪ್ರೊಫೈಲ್ | ನಲ್ಲಿ ಕ್ಷೀಣಿಸುತ್ತದೆ | (`circuitBreakerThreshold`) ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ | ಮರುಹೊಂದಿಸಿ (`circuitBreakerReset`) |
| -------- | ------------------: | --------------------------------------------: | ---------------------------------: |
| OAuth    |                 `5` |                                           `8` |                              `60s` |
| API ಕೀ   |                 `7` |                                          `12` |                              `30s` |

ಒಂದು `local` ಪ್ರೊಫೈಲ್ (`2` ವಿಫಲತೆಗಳು / `15s`) `PROVIDER_PROFILES` ನಲ್ಲಿ ಸಹ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ, ಆದರೆ ಅದನ್ನು ಬ್ರೇಕರ್ಗೆ ವೈರ್ ಮಾಡಲಾಗಿಲ್ಲ: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) `oauth` ಅಥವಾ `apikey` ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ ಮತ್ತು `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ಆ ಎರಡರಲ್ಲಿ ಒಂದನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (ನೋಂದಣಿ ಮಾಡದ ಪೂರೈಕೆದಾರರು `apikey` ಪಡೆಯುತ್ತಾರೆ).

`PROVIDER_PROFILES` ಸಹ `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 ನಿಮಿಷ) ಮತ್ತು `providerCooldownMs` (5/10/1 ನಿಮಿಷ) — OAuth/API key/local ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ, ಅಲ್ಲಿ ಸ್ಥಳೀಯ ಮೌಲ್ಯಗಳು ಮೇಲಿನ ಕಾರಣಕ್ಕಾಗಿ ಜಡವಾಗಿರುತ್ತವೆ: ಇವುಗಳು ಶಕ್ತಿ** ಆಪ್ಟ್-ಇನ್ ಗ್ಲೋಬಲ್ ಪ್ರೊವೈಡರ್ ಕೂಲ್ಡೌನ್ನ ವಿಂಡೋ ಗೇಟ್** (`PROVIDER_COOLDOWN_ENABLED`, ಡೀಫಾಲ್ಟ್ ಆಫ್) — `open-sse/services/providerCooldownTracker.ts` ನಲ್ಲಿ ಪೂರೈಕೆದಾರ-ಮಟ್ಟದ ನಮೂದು `providerFailureWindowMs` ಒಳಗೆ `providerFailureThreshold` ವಿಫಲವಾದ ನಂತರ ಮಾತ್ರ ಕೂಲಿಂಗ್ ಎಂದು ಎಣಿಕೆ ಮಾಡುತ್ತದೆ ಮತ್ತು ನಂತರ `providerCooldownMs` ಗಾಗಿ ತಂಪಾಗುತ್ತದೆ. ಅವು NOT ಲೈವ್ ಬ್ರೇಕರ್ನ ಮಿತಿಗಳು — ಬ್ರೇಕರ್ ನಡವಳಿಕೆಯನ್ನು ನಿರೀಕ್ಷಿಸುವ ಅವುಗಳನ್ನು ಟ್ಯೂನ್ ಮಾಡುವುದಿಲ್ಲ. ಪ್ರತಿ ಡೀಫಾಲ್ಟ್ ಅನ್ನು `OMNIROUTE_PROVIDER_BREAKER_*` ಮತ್ತು `OMNIROUTE_CIRCUIT_BREAKER_*` env vars ಮೂಲಕ ಅತಿಕ್ರಮಿಸಬಹುದಾಗಿದೆ; ರನ್ಟೈಮ್-ನಿಖರವಾದ ಉಲ್ಲೇಖ ಕೋಷ್ಟಕವು `docs/architecture/RESILIENCE_GUIDE.md` ನಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ.

ಪೂರೈಕೆದಾರ-ಮಟ್ಟದ ವೈಫಲ್ಯ ಸ್ಥಿತಿಗಳು ಮಾತ್ರ ಪೂರೈಕೆದಾರ ಬ್ರೇಕರ್ ಅನ್ನು ಟ್ರಿಪ್ ಮಾಡಬೇಕು:

```ts
(408, 500, 502, 503, 504);
```

ಹೆಚ್ಚಿನ `401`, `403`, ಅಥವಾ `429` ಪ್ರಕರಣಗಳಂತಹ ಸಾಮಾನ್ಯ account/key/model ದೋಷಗಳಿಗಾಗಿ ಸಂಪೂರ್ಣ ಪೂರೈಕೆದಾರ ಬ್ರೇಕರ್ ಅನ್ನು ಟ್ರಿಪ್ ಮಾಡಬೇಡಿ. ಅವು ಸಾಮಾನ್ಯವಾಗಿ ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ ಅಥವಾ ಮಾದರಿ ಲಾಕ್ಔಟ್ಗೆ ಸೇರಿರುತ್ತವೆ. ಟರ್ಮಿನಲ್ provider/account ದೋಷ ಎಂದು ವರ್ಗೀಕರಿಸದ ಹೊರತು ಜೆನೆರಿಕ್ API-ಕೀ ಪೂರೈಕೆದಾರ `403` ಮರುಪಡೆಯಬಹುದಾಗಿದೆ.

ಬ್ರೇಕರ್ ಸೋಮಾರಿ ಚೇತರಿಕೆಯನ್ನು ಬಳಸುತ್ತದೆ, ಹಿನ್ನೆಲೆ ಟೈಮರ್ ಅಲ್ಲ. `OPEN` ಅವಧಿ ಮುಗಿದಾಗ, `getStatus()`, `canExecute()`, ಮತ್ತು `getRetryAfterMs()` ನಂತಹ ರೀಡ್ಗಳು ರಾಜ್ಯವನ್ನು `HALF_OPEN` ಗೆ ರಿಫ್ರೆಶ್ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಡ್ಯಾಶ್ಬೋರ್ಡ್ಗಳು ಮತ್ತು ಕಾಂಬೊ ಕ್ಯಾಂಡಿಡೇಟ್ ಬಿಲ್ಡರ್ಗಳು ಅವಧಿ ಮೀರಿದ ಪೂರೈಕೆದಾರರನ್ನು ಶಾಶ್ವತವಾಗಿ ಹೊರಗಿಡುವುದಿಲ್ಲ.

### ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್

**ವ್ಯಾಪ್ತಿ** : ಒಂದು ಪೂರೈಕೆದಾರ connection/account/key.

**ಉದ್ದೇಶ** : ವಿನಂತಿಗಳನ್ನು ಪೂರೈಸುವುದನ್ನು ಮುಂದುವರಿಸಲು ಅದೇ ಪೂರೈಕೆದಾರರಿಗೆ ಇತರ ಸಂಪರ್ಕಗಳನ್ನು ಅನುಮತಿಸುವಾಗ ಒಂದು ಕೆಟ್ಟ key/account ತಾತ್ಕಾಲಿಕವಾಗಿ ಬಿಟ್ಟುಬಿಡಿ.

**ಅನುಷ್ಠಾನ** :

- Write/update ಮಾರ್ಗ: `src/sse/services/auth.ts::markAccountUnavailable()`
- ಖಾತೆ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- ಕೂಲ್ಡೌನ್ ಲೆಕ್ಕಾಚಾರ: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ಸೆಟ್ಟಿಂಗ್ಗಳು: `src/lib/resilience/settings.ts`

ಒದಗಿಸುವವರ ಸಂಪರ್ಕಗಳಲ್ಲಿ ಪ್ರಮುಖ ಕ್ಷೇತ್ರಗಳು:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

ಖಾತೆಯ ಆಯ್ಕೆಯ ಸಮಯದಲ್ಲಿ, ಸಂಪರ್ಕವನ್ನು ಬಿಟ್ಟುಬಿಡಲಾಗಿದೆ:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

ಕೂಲ್ಡೌನ್ಗಳು ಸಹ ಸೋಮಾರಿಯಾಗಿವೆ: `rateLimitedUntil` ಹಿಂದೆ ಇದ್ದಾಗ, ಸಂಪರ್ಕವು ಮತ್ತೆ ಅರ್ಹವಾಗುತ್ತದೆ. ಯಶಸ್ವಿ ಬಳಕೆಯಲ್ಲಿ, `clearAccountError()` `testStatus`, `rateLimitedUntil`, ದೋಷ ಕ್ಷೇತ್ರಗಳು ಮತ್ತು `backoffLevel` ತೆರವುಗೊಳಿಸುತ್ತದೆ.

ಡೀಫಾಲ್ಟ್ ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ ನಡವಳಿಕೆ:

- OAuth ಬೇಸ್ ಕೂಲ್ಡೌನ್: `5s`.
- API-ಕೀ ಬೇಸ್ ಕೂಲ್ಡೌನ್: `3s`.
- API-key `429` ಲಭ್ಯವಿರುವಾಗ ಅಪ್ಸ್ಟ್ರೀಮ್ ಮರುಪ್ರಯತ್ನದ ಸುಳಿವುಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಬೇಕು (`Retry-After`, ಮರುಹೊಂದಿಸುವ ಹೆಡರ್ಗಳು ಅಥವಾ ಪಾರ್ಸ್ ಮಾಡಬಹುದಾದ ಮರುಹೊಂದಿಸುವ ಪಠ್ಯ).
- ಪುನರಾವರ್ತಿತ ಮರುಪಡೆಯಬಹುದಾದ ವೈಫಲ್ಯಗಳು ಘಾತೀಯ ಬ್ಯಾಕ್ಆಫ್ ಅನ್ನು ಬಳಸುತ್ತವೆ:

```ts
baseCooldownMs * 2 ** failureIndex;
```

ಆಂಟಿ-ಥಂಡರಿಂಗ್-ಹರ್ಡ್ ಗಾರ್ಡ್ ಪದೇ ಪದೇ ಕೂಲ್ಡೌನ್ ಅಥವಾ ಡಬಲ್-ಇನ್ಕ್ರಿಮೆಂಟಿಂಗ್ `backoffLevel` ವಿಸ್ತರಿಸುವುದರಿಂದ ಅದೇ ಸಂಪರ್ಕದಲ್ಲಿ ಏಕಕಾಲೀನ ವೈಫಲ್ಯಗಳನ್ನು ತಡೆಯುತ್ತದೆ.

ಟರ್ಮಿನಲ್ ಸ್ಟೇಟ್ಗಳು ಕೂಲ್ಡೌನ್ಗಳಲ್ಲ. `banned`, `expired` (ಇದು `EXPIRED_RETRY_MAX` ಮೂಲಕ N ಬೌಂಡೆಡ್ ಮರುಪ್ರಯತ್ನಗಳ ನಂತರ ಮಾತ್ರ ಟರ್ಮಿನಲ್ ಆಗುತ್ತದೆ), ಮತ್ತು `credits_exhausted` credentials/settings ಬದಲಾವಣೆ ಅಥವಾ ಆಪರೇಟರ್ ಅವುಗಳನ್ನು ಮರುಹೊಂದಿಸುವವರೆಗೆ ಲಭ್ಯವಿಲ್ಲದೇ ಇರಲು ಉದ್ದೇಶಿಸಲಾಗಿದೆ. ಅಸ್ಥಿರ ಕೂಲ್ಡೌನ್ ಸ್ಥಿತಿಯೊಂದಿಗೆ ಟರ್ಮಿನಲ್ ಸ್ಥಿತಿಗಳನ್ನು ಓವರ್ರೈಟ್ ಮಾಡಬೇಡಿ.

### ಮಾದರಿ ಲಾಕ್ಔಟ್

**ವ್ಯಾಪ್ತಿ** : ಒದಗಿಸುವವರು + ಸಂಪರ್ಕ + ಮಾದರಿ.

**ಉದ್ದೇಶ** : ಕೇವಲ ಒಂದು ಮಾದರಿಯು ಲಭ್ಯವಿಲ್ಲದಿರುವಾಗ ಅಥವಾ ಆ ಸಂಪರ್ಕಕ್ಕೆ ಕೋಟಾ-ಸೀಮಿತವಾಗಿರುವಾಗ ಸಂಪೂರ್ಣ ಸಂಪರ್ಕವನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ.

ಉದಾಹರಣೆಗಳು:

- ಪ್ರತಿ ಮಾದರಿ ಕೋಟಾ ಪೂರೈಕೆದಾರರು `429` ಹಿಂತಿರುಗಿಸುತ್ತಿದ್ದಾರೆ .
- ಕಾಣೆಯಾದ ಒಂದು ಮಾದರಿಗಾಗಿ ಸ್ಥಳೀಯ ಪೂರೈಕೆದಾರರು `404` ಹಿಂದಿರುಗಿಸುತ್ತಾರೆ.
- ಆಯ್ದ Grok ಮೋಡ್ಗಳಂತಹ ಪೂರೈಕೆದಾರ-ನಿರ್ದಿಷ್ಟ mode/model ಅನುಮತಿ ವಿಫಲತೆಗಳು.

ಮಾಡೆಲ್ ಲಾಕ್ಔಟ್ `open-sse/services/accountFallback.ts` ನಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ ಮತ್ತು ಅದೇ ಸಂಪರ್ಕವು ಇತರ ಮಾದರಿಗಳ ಸೇವೆಯನ್ನು ಮುಂದುವರಿಸಲು ಅನುಮತಿಸುತ್ತದೆ.

### ಡೀಬಗ್ ಮಾಡುವ ಮಾರ್ಗದರ್ಶನ

- ಪೂರೈಕೆದಾರರ ಎಲ್ಲಾ ಕೀಗಳನ್ನು ಬಿಟ್ಟುಬಿಟ್ಟರೆ, ಪೂರೈಕೆದಾರ ಬ್ರೇಕರ್ ಸ್ಥಿತಿ ಮತ್ತು ಪ್ರತಿ ಸಂಪರ್ಕದ `rateLimitedUntil`/`testStatus` ಎರಡನ್ನೂ ಪರೀಕ್ಷಿಸಿ.
- ಮರುಹೊಂದಿಸುವ ವಿಂಡೋದ ನಂತರ ಒದಗಿಸುವವರು ಶಾಶ್ವತವಾಗಿ ಹೊರಗಿಡಲ್ಪಟ್ಟರೆ, ಕೋಡ್ `getStatus()`/`canExecute()` ಬಳಸುವ ಬದಲು ಕಚ್ಚಾ `state` ಓದುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.
- ಒಂದು ಪೂರೈಕೆದಾರರ ಕೀ ವಿಫಲವಾದರೆ ಆದರೆ ಇತರರು ಕಾರ್ಯನಿರ್ವಹಿಸಬೇಕಾದರೆ, ಪೂರೈಕೆದಾರ ಬ್ರೇಕರ್ಗಿಂತ ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ಗೆ ಆದ್ಯತೆ ನೀಡಿ.
- ಕೇವಲ ಒಂದು ಮಾದರಿ ವಿಫಲವಾದರೆ, ಸಂಪರ್ಕ ಕೂಲ್ಡೌನ್ಗಿಂತ ಮಾದರಿ ಲಾಕ್ಔಟ್ಗೆ ಆದ್ಯತೆ ನೀಡಿ.
- ಒಂದು ರಾಜ್ಯವು ಸ್ವಯಂ-ಚೇತರಿಸಿಕೊಳ್ಳಬೇಕಾದರೆ, ಅದು ಭವಿಷ್ಯದ timestamp/reset ಕಾಲಾವಧಿಯನ್ನು ಹೊಂದಿರಬೇಕು ಮತ್ತು ಅವಧಿ ಮುಗಿದ ಸ್ಥಿತಿಯನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡುವ ಓದುವ ಮಾರ್ಗವನ್ನು ಹೊಂದಿರಬೇಕು. ಶಾಶ್ವತ ಸ್ಥಿತಿಗಳಿಗೆ ಹಸ್ತಚಾಲಿತ ರುಜುವಾತು ಅಥವಾ ಸಂರಚನಾ ಬದಲಾವಣೆಗಳ ಅಗತ್ಯವಿದೆ.

---

## TLS ಫಿಂಗರ್ಪ್ರಿಂಟಿಂಗ್ & ಸ್ಟೆಲ್ತ್

ಪ್ರೊವೈಡರ್-ನಿರ್ದಿಷ್ಟ ಸ್ಟೆಲ್ತ್ (JA3/JA4, CCH, ಅಸ್ಪಷ್ಟೀಕರಣ) ಪ್ರತ್ಯೇಕವಾಗಿ ದಾಖಲೀಕರಿಸಲಾಗಿದೆ — `docs/security/STEALTH_GUIDE.md` ಅನ್ನು ನೋಡಿ (git; `/docs` ಗೆ ಕಂಪೈಲ್ ಮಾಡಲಾಗಿಲ್ಲ).

---

## ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ಪರೀಕ್ಷೆ (ಹಂತ 8 · ಬ್ಲಾಕ್ C)

ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ತರ್ಕದ ಯೂನಿಟ್ ಟೆಸ್ಟ್ಗಳಿಗೆ ಹೆಚ್ಚುವರಿಯಾಗಿ, ಮೂರು ಟೆಸ್ಟ್ಗಳು ನಿಜವಾದ ಒತ್ತಡ/ವೈಫಲ್ಯ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ ರನ್ಟೈಮ್ ಅನ್ನು ಚಲಾಯಿಸುತ್ತವೆ (ಎಲ್ಲವೂ integration/nightly — ಯಾವುದೂ PR ಗಳನ್ನು ನಿರ್ಬಂಧಿಸುವುದಿಲ್ಲ):

| ಟೆಸ್ಟ್      | ಏನು                                                                                                                                                                                                                                    | ರನ್                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | ನಕಲಿ-ಅಪ್ಸ್ಟ್ರೀಮ್ ನೋಡ್ ನಿಜವಾದ latency/reset/timeout/503 ಅನ್ನು ಇಂಜೆಕ್ಟ್ ಮಾಡುತ್ತದೆ; ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್ ತೆರೆಯುತ್ತದೆ/ಮರುಪಡೆಯುತ್ತದೆ ಮತ್ತು `checkFallbackError` 503 ಅನ್ನು ಮರುಪಡೆಯಬಹುದಾದ ಫಾಲ್ಬ್ಯಾಕ್ ಎಂದು ವರ್ಗೀಕರಿಸುತ್ತದೆ ಎಂದು ಮೌಲ್ಯೀಕರಿಸುತ್ತದೆ. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` ಅಡಿಯಲ್ಲಿ `createSSEStream` ಗೆ ಸುಮಾರು 500 ಸ್ಟ್ರೀಮ್ಗಳು; ಹೀಪ್ ಮಿತಿಯನ್ನು ಮೀರಿ ಬೆಳದರೆ ವಿಫಲವಾಗುತ್ತದೆ (OOM ಗಾರ್ಡ್ #3069).                                                                                                       | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` ವಿರುದ್ಧ ನಿರಂತರ ಲೋಡ್; p95/ದೋಷ ಮಿತಿಗಳು.                                                                                                                                                                         | `k6 run tests/load/k6-soak.js` (nightly) |

`.github/workflows/nightly-resilience.yml` ಮೂಲಕ ಸಂಯೋಜಿಸಲಾಗಿದೆ (cron + dispatch). ಡೀಫಾಲ್ಟ್ `test:integration` ನಲ್ಲಿ, chaos ಮತ್ತು heap ಸ್ವಯಂ-ಸ್ಕಿಪ್ ಆಗುತ್ತವೆ (`RUN_CHAOS_INT`/`--expose-gc` ಇಲ್ಲದೆ).

---

## ಇದನ್ನೂ ನೋಡಿ

- [ಆರ್ಕಿಟೆಕ್ಚರ್ ಮಾರ್ಗದರ್ಶಿ](./ARCHITECTURE.md) — ಸಿಸ್ಟಮ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಮತ್ತು ಆಂತರಿಕಗಳು
- [ಬಳಕೆದಾರ ಮಾರ್ಗದರ್ಶಿ](../guides/USER_GUIDE.md) — ಪ್ರೊವೈಡರ್ಗಳು, ಕಾಂಬೊಗಳು, CLI ಏಕೀಕರಣ
- [Auto-Combo ಎಂಜಿನ್](../routing/AUTO-COMBO.md) — 16-ಅಂಶದ ಸ್ಕೋರಿಂಗ್, ಮೋಡ್ ಪ್ಯಾಕ್ಗಳು
