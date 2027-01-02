# Resilience Guide (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute மூன்று வேறுபட்ட ஆனால் தொடர்புடைய பின்னடைவு வழிமுறைகளைக் கொண்டுள்ளது. ஒவ்வொன்றும் வெவ்வேறு நோக்கமும் நோக்கமும் கொண்டது. ரூட்டிங் நடத்தை பிழைத்திருத்தம் செய்யும் போது அவற்றை தனித்தனியாக வைத்திருங்கள்.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ஆதாரம்: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **மீள்தன்மை நிலைமாற்றத்திற்கான Env-vs-டாஷ்போர்டு முன்னுரிமை.** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — க்கு மட்டுமே _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) ஐ மட்டுமே வழங்கும் தேர்வு-இன் மீள்தன்மை சூழலில் இருந்து விதைக்கப்படுகிறது. ஒரு பூலியன் `resilienceSettings` (டாஷ்போர்டு →** அமைப்புகள் → மீள்தன்மை** / `PATCH /api/resilience`, `key_value` இல் சேமிக்கப்பட்டது ) env மதிப்பை வெல்லும்: இயல்பாக்கம் (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) சேமிக்கப்பட்ட பூலியன் இருக்கும் போதெல்லாம் வைத்திருக்கும். டாஷ்போர்டு ஏற்கனவே `false` சேமித்து வைத்திருக்கும் ஒரு வரிசைப்படுத்தலில், அத்தகைய env var ஐ `true` ஆக அமைப்பதால், — எதையும் மாற்றாது** அமைப்புகள் → மீள்தன்மை** (அல்லது சேமிக்கப்பட்ட புலத்தை அழிக்கவும்) அதற்கு பதிலாக.

## 1. வழங்குநர் சர்க்யூட் பிரேக்கர்

**நோக்கம்:** முழு வழங்குநர் (எ.கா., `glm`, `openai`, `anthropic`).

**நோக்கம்:** upstream/service அளவில் மீண்டும் மீண்டும் தோல்வியடையும் ஒரு வழங்குநருக்கு போக்குவரத்தை அனுப்புவதை நிறுத்தவும்.

**செயல்படுத்தல்:**

- முக்கிய வகுப்பு: `src/shared/utils/circuitBreaker.ts`
- வயரிங்: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- நிலை API: `GET /api/monitoring/health`
- மீட்டமை API: `POST /api/resilience/reset`
- ரேப்பர்கள்: `open-sse/services/accountFallback.ts`
- DB அட்டவணை: `domain_circuit_breakers`

**மாநிலங்கள்:**

- `CLOSED` — சாதாரண போக்குவரத்து அனுமதிக்கப்படுகிறது
- `DEGRADED` — போக்குவரத்து இன்னும் அனுமதிக்கப்படுகிறது, ஆனால் உயர்ந்த வழங்குநர் தோல்விகள் கண்காணிக்கப்படுகின்றன; `CLOSED` க்கு போதுமான வெற்றிகள், சரியான இணைப்பு சோதனை அல்லது கடைசி தோல்வி வகைக்கான (அதன் `cooldownByKind` மதிப்பு, வேறு `resetTimeout`, × `maxBackoffMultiplier`, குறைந்தது ஒரு கூல்டவுன்) புதிய தோல்வியின்றி நீண்ட `OPEN` பிடிப்புக்குப் பிறகு
- `OPEN` — வழங்குநர் தற்காலிகமாகத் தடுக்கப்பட்டது; காம்போ ரூட்டிங் அதை தவிர்க்கிறது
- `HALF_OPEN` — மீட்டமைவு நேரம் முடிந்தது; விசாரணை கோரிக்கை அனுமதிக்கப்படுகிறது

**கட்டமைக்கக்கூடிய இயல்புநிலைகள் (`open-sse/config/constants.ts`, டாஷ்போர்டில் → அமைப்புகள் → மீள்தன்மையில் வெளிப்படுத்தப்பட்டது):**

| வகுப்பு   | இல் தாழ்த்தப்பட்டது | மணிக்கு திறக்கப்படும் | காலாவதியை மீட்டமைக்கவும் |
| -------- | -------------- | ----------------- | -------------------- |
| OAuth    | 5 தோல்விகள்      | 8 தோல்விகள்         | 60கள்                 |
| API-விசை | 7 தோல்விகள்      | 12 தோல்விகள்        | 30கள்                 |

வழங்குநர் `DEGRADED` இல் நுழையும்போது`degradationThreshold` கட்டுப்படுத்துகிறது; `failureThreshold` திறக்கும் போது மற்றும் தவிர்க்கப்படும் போது கட்டுப்படுத்துகிறது. `PROVIDER_PROFILES.local` (2 தோல்விகள் / 15s) என்பது `open-sse/config/constants.ts` இல் வரையறுக்கப்பட்டுள்ளது ஆனால்** இன்னும் கம்பி போடவில்லை** : `getProviderCategory()` `oauth` அல்லது `apikey` மட்டுமே வழங்குகிறது, எனவே உள்ளூர் வழங்குநர்கள் OAuth அல்லது API-விசை சுயவிவரத்தைப் பயன்படுத்துகின்றனர்.

**பயணக் குறியீடுகள்:** வழங்குநர்-நிலை நிலைகள் மட்டுமே `[408, 500, 502, 503, 504]`. கணக்கு நிலைப் பிழைகளுக்கு NOT பயணம் செய்யுங்கள் (பெரும்பாலான 401/403/429 — அவை கூல்டவுன் அல்லது லாக்அவுட்டைச் சேர்ந்தவை).

**சோம்பேறி மீட்பு:** `OPEN` காலாவதியாகும்போது, `getStatus()`, `canExecute()`, `getRetryAfterMs()` நிலையை `HALF_OPEN` க்கு புதுப்பிக்கவும். அதே வாசிப்புகள் (மற்றும் அடுத்த தோல்வி) ஒரு பழைய `DEGRADED` மீண்டும் `CLOSED` க்கு சிதைக்கிறது. பின்னணி டைமர் தேவையில்லை.

---

### உலகளாவிய வழங்குநர் கூல்டவுன் (சாளர வாயில்)

நான்காவது,** தேர்வு** அடுக்கு (`PROVIDER_COOLDOWN_ENABLED`, இயல்புநிலை** ஆஃப்** ) `open-sse/services/providerCooldownTracker.ts` இல் தோல்வியுற்ற வழங்குநர்களின் குறுக்கு கோரிக்கை நினைவகத்தை வைத்திருக்கும் , காம்போ இலக்கு தீர்மானம் மூலம் ஆலோசிக்கப்பட்டது, எனவே தொடர்ச்சியான சேர்க்கை கோரிக்கைகள் தோல்வியுற்ற வழங்குநரை மீண்டும் நடப்பதை நிறுத்துகின்றன. வழங்குநர்-நிலை உள்ளீடுகள் `PROVIDER_PROFILES` சாளர வாயிலை மதிக்கின்றன:

| சுயவிவரம் | (`providerFailureThreshold`) பிறகு பயணங்கள் | உள்ளே (`providerFailureWindowMs`) | குளிர்விக்கிறது (`providerCooldownMs`) |
| -------- | ----------------------------------------: | -------------------------------: | -----------------------------------: |
| OAuth    |                                      `10` |                          `15min` |                               `5min` |
| API விசை |                                      `15` |                          `30min` |                              `10min` |

வாசலுக்குக் கீழே வழங்குநர் இருக்கிறார்** இல்லை** குளிரூட்டும் கருதப்படுகிறது; ஒரு வெற்றி சாளரத்தை அழிக்கிறது. இணைப்பு-நிலை உள்ளீடுகள் (`provider:connectionId`) அதற்குப் பதிலாக அதிவேக `minRetryCooldownMs → maxRetryCooldownMs` பேக்ஆஃப் வைத்திருக்கும். புறக்கணிப்புகள்: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. பின்னடைவு காவலர்: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. இணைப்பு கூல்டவுன்

**நோக்கம்:** ஒற்றை வழங்குநர் connection/account/key.

**நோக்கம்:** அதே வழங்குனருக்கான மற்ற இணைப்புகள் தொடர்ந்து சேவை செய்யும் போது ஒரு மோசமான விசையைத் தவிர்க்கவும்.

**செயல்படுத்தல்:**

- கிடைக்கவில்லை எனக் குறி: `src/sse/services/auth.ts::markAccountUnavailable()`
- தேர்வு: அதே கோப்பில் `getProviderCredentials*`
- கூல்டவுன் கணக்கீடு: `open-sse/services/accountFallback.ts::checkFallbackError()`
- அமைப்புகள்: `src/lib/resilience/settings.ts`

**ஒரு இணைப்பிற்கான புலங்கள்:**

- கூல்டவுன் காலாவதியாகும் வரை`rateLimitedUntil` — நேர முத்திரை
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — அதிவேக பேக்ஆஃப் கவுண்டர்

**இயல்புநிலை கூல்டவுன்கள்:**

- OAuth அடிப்படை: 5வி
- ஏபிஐ-விசை அடிப்படை: 3வி
- API-key 429: அப்ஸ்ட்ரீம் `Retry-After` /reset headers/parseable ரீசெட் உரையை விரும்புகிறது
- பின்வாங்கல்: `baseCooldownMs * 2 ** failureIndex`

**ஒவ்வொரு வழங்குநருக்கும் மீண்டும் முயற்சி தாமதம்.** வழங்குநர் விவரம் பக்கத்தில் ஒரு உள்ளது** தாமதத்தை மீண்டும் முயற்சிக்கவும்** தேர்ந்தெடுக்கவும் (ஆட்டோ, 15 வி முதல் 1 மணிநேரம் வரை). இது `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` மூலம்) சேமிக்கிறது. விகித வரம்புப் பிழையானது அப்ஸ்ட்ரீம் மறுமுயற்சிக் குறிப்பைக் கொண்டிருக்கவில்லை என்றால், அந்த மதிப்பு வழங்குனருக்கான அளவிடப்பட்ட பின்னடைவை மாற்றுகிறது மற்றும் `backoffLevel` 0 (`open-sse/services/rotationConfig.ts::overrideFor`) க்கு மீட்டமைக்கிறது. விகித-வரையறுக்கப்பட்ட பிழைக்கான முன்னுரிமை, அதிகபட்சம் முதலில்: அப்ஸ்ட்ரீம் மறுமுயற்சி குறிப்பு, பின்னர் ஒவ்வொரு இணைப்புக்கும் `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, பின்னர் ஒவ்வொரு வழங்குநருக்கும் மறுமுயற்சி தாமதம், பின்னர் env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, பின்னர் அளவிடப்பட்ட பின்னடைவு. தானியங்கு புலத்தை நீக்குகிறது. இது விகித வரம்பு காரணத்தை மட்டுமே பாதிக்கிறது, ஒருபோதும் முனைய நிலைகளில் இருக்காது.

**வழங்குநருக்கு உள் `Retry-After` உச்சவரம்பு.** ஒரு விருப்பமான `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (முழு எண், 1–2592000, `PATCH /api/resilience`, முன்னிருப்பாக காலியாக உள்ளது) அப்ஸ்ட்ரீம் `Retry-After` தலைப்பிலிருந்து வரும் ஒரு NEW உள் காத்திருப்பை வரம்புக்குட்படுத்துகிறது: `checkFallbackError()` இல் connection/model கூல்டவுன் , ஸ்ட்ரீமிங் மற்றும் ஸ்ட்ரீமிங் அல்லாத பிழை பாதைகளால் Codex உள் காத்திருப்பு (`internalRetryAfterMs` pause. கூல்டவுன் ). இது `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) என பயனுள்ள சுயவிவரத்தில் தீர்க்கப்படுகிறது. விதிகள்:

- அமைப்பு சேமிக்கப்பட்ட பிறகு உருவாக்கப்பட்ட காத்திருப்புகள் மட்டுமே மூடப்படும்; ஏற்கனவே சேமிக்கப்பட்ட கூல்டவுன்கள் அவற்றின் அசல் நேரத்தில் காலாவதியாகும்.
- உச்சவரம்பு செட் மூலம், `Retry-After` கண்டிப்பாக படிக்கப்படுகிறது: நேர்மறை முழு வினாடிகள் அல்லது எதிர்கால HTTP தேதி. `60junk`, `-1`, `0`, `1.5` மற்றும் காலாவதியான தேதிகள் நிராகரிக்கப்படும், மேலும் ஒரு செல்லுபடியாகும் `X-RateLimit-Reset` அதன் அசல் காலத்துடன் இன்னும் பொருந்தும் (இது ஒருபோதும் மூடப்படவில்லை).
- வெளிப்படையான விதி கூல்டவுன்கள், தினசரி (TPD), வாராந்திர மற்றும் அமர்வு ஒதுக்கீடு பாதைகள், உடல்/`RetryInfo` குறிப்புகள் மற்றும் செயற்கை நுழைவாயில் மறுபரிசீலனை ஆகியவை அவற்றின் சொந்த காலக்கெடுவை வைத்திருக்கின்றன.
- வாடிக்கையாளர்களுக்கு திருப்பி அனுப்பப்பட்ட `Retry-After` ஆனது ஸ்ட்ரீமிங் மற்றும் ஸ்ட்ரீமிங் அல்லாத பிழைகளில் மதிப்புடன் அல்லது இல்லாமல் இந்த அமைப்பால் மூடப்படவில்லை: இது `CLIENT_RETRY_AFTER_MAX_SECONDS` க்கு மட்டுமே உட்பட்டு, அப்ஸ்ட்ரீம் அனுப்பியபடியே இருக்கும்.
- மதிப்பு இல்லாத வழங்குநர் முந்தைய நடத்தையை சரியாக வைத்திருக்கிறார். அம்சக் கொடி இல்லை.

**இடி எதிர்ப்பு-மந்தை காவலர்:** கூல்டவுன் அல்லது இரட்டை அதிகரிப்பு `backoffLevel` இருந்து ஒரே நேரத்தில் தோல்விகள் தடுக்கிறது.

**ஒத்திசைவு-வரம்பு 429கள் பேக்ஆஃப் ஏணியில் ஏறாது.** ஒரு `429` அதன் உடல் ஒரு ஒத்திசைவு வரம்பைப் புகாரளிக்கும் ("மிக அதிகமான ஒரே நேரத்தில் கோரிக்கைகள்", "ஒத்திசைவு வரம்பு", "இணை கோரிக்கை வரம்பு", GLM `并发数过高`) என்றால் கணக்கு ஆரோக்கியமானது ஆனால் பிஸியாக உள்ளது. `checkFallbackError()` காரணம் `concurrency_limited` வழங்குகிறது: இப்போது அடுத்த இணைப்பில் தோல்வியடைந்து, நிலையான `CONCURRENCY_LIMIT_COOLDOWN_MS` (1வி) அல்லது அப்ஸ்ட்ரீம் மறுமுயற்சி குறிப்பிற்கு இதை குளிர்விக்கவும், `backoffLevel` மாற்றாமல் வைத்து, `skipProviderBreaker` அமைக்கவும். வெளிப்படையான ஒதுக்கீட்டு அமைப்பு இன்னும் வெற்றி பெறுகிறது, எனவே ஒதுக்கீட்டு முறையுடன் பொருந்தக்கூடிய அமைப்பும் ஒதுக்கீட்டுத் தீர்ப்பில் இருக்கும். கண்டறிதல்: `looksLikeConcurrencyLimit()` இல் `src/shared/utils/classify429.ts`; தீர்ப்பு: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (பிரேக்கரின் `FailureKind`) மாறாமல் உள்ளது மேலும் இந்த உடல்களுக்கு `rate_limit` படிக்கிறது.

**ஸ்ட்ரீம் உள்ளடக்க ஸ்டால்கள் கணக்கை குளிர்விக்காது.** சரியான நேரத்தில் மாதிரி வெளியீட்டை அனுப்பாத ஸ்ட்ரீமை உள்ளடக்க-ஸ்டால் கண்காணிப்புக் குழு (`open-sse/utils/streamHandler.ts`) கைவிடும்போது, `markAccountUnavailable()` இணைப்பில் பிழையைப் பதிவுசெய்கிறது, ஆனால் கூல்டவுனை அமைக்காது: ஸ்டால் அந்தக் கோரிக்கையைச் சார்ந்தது, பெரும்பாலும் இன்னும் வெளியீடு இல்லாமல் நீண்ட பகுத்தறிவு திருப்பமாக இருக்கும். ஆபரேட்டர்கள் `resilienceSettings.streamStallCooldown.enabled` (இயல்புநிலை `false`) உடன் மீண்டும் தேர்வு செய்யலாம்.

**Opt-in latency signal for `p2c` account selection.** Each dispatched attempt records its time-to-first-byte and outcome per connection (and per connection + model) in an in-memory rolling window: the last 20 samples within 15 minutes (`open-sse/services/connectionLatencyTracker.ts`, recorded from `safeLogEvents()` in `src/sse/handlers/chatHelpers.ts`). When `resilienceSettings.p2cLatency.weight` is above `0` (range 0-20, default `0` = off), `compareP2CConnections()` in `src/sse/services/auth.ts` adds up to `weight` points to each candidate of the pair. Half of that comes from latency as a ratio to the faster candidate (twice as slow takes the full half) and half from the rolling error rate. The term applies only when both candidates have at least 3 samples, so new accounts are not penalized, and its ceiling stays below the quota-blocked and quota-exhausted penalties. That rule means a slow account keeps winning ties against one that has never been tried, so the untried one never gets its first samples. `p2cLatency.oneSidedFloorMs` (range 0-600000, default `0` = off) opts into a one-sided comparison: when only one candidate has 3 samples, it takes the latency penalty if its average TTFB is above the floor, measured against the floor (twice the floor takes the full half), plus its error-rate half. The untried candidate is never penalized. It adds no circuit of its own: failing accounts are still handled by the cooldown, lockout and breaker layers. Set it with `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, or `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` to add the one-sided floor.

**ரீசனிங் பிரேம்கள் உள்ளடக்க-ஸ்டால் பட்ஜெட்டை மறுதொடக்கம் செய்கின்றன.** ஒரு பகுத்தறிவு மாதிரியானது அதன் முதல் புலப்படும் டோக்கனுக்கு முன் சில நிமிடங்களுக்கு சிந்திக்கலாம்: Claude `thinking_delta` பிரேம்களை ஸ்ட்ரீம் செய்கிறது, அதன் சிந்தனை உரை காலியாக இருக்கலாம், மேலும் Responses API ஒரு காரண காரியத்தை ஒன்றன் பின் ஒன்றாக ஸ்ட்ரீம் செய்கிறது. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) இந்த பிரேம்களை அங்கீகரிக்கிறது, மேலும் கண்காணிப்பு டாக் அதன் வரவுசெலவுத் திட்டத்தை ஒவ்வொன்றிலும் ரத்து செய்வதற்குப் பதிலாக மறுதொடக்கம் செய்கிறது. அவை இன்னும் மாதிரி வெளியீடு அல்ல, எனவே பகுத்தறிவுடன் முடிவடையும் ஒரு திருப்பம் இன்னும் காலியாக இருப்பதாகப் புகாரளிக்கப்படுகிறது, மேலும் பகுத்தறிவை நிறுத்தி இதயத் துடிப்பை மட்டுமே அனுப்பும் ஒரு திருப்பம் இன்னும் கண்காணிப்பாளரைப் பயணிக்கிறது.

Kiro இன் பைனரி `reasoningContentEvent` பிரேம்கள் காலியாக இல்லாத கையொப்பத்துடன் இந்த காரணத்தை செயல்படுத்துபவர் மூலம் வெற்று `reasoning_content` டெல்டாவாகப் பாதுகாக்கின்றன. கையெழுத்து அனுப்பப்படவில்லை. மெட்டாடேட்டா, முழுமையற்ற சட்டங்கள் மற்றும் வெற்று கையொப்பங்கள் உள்ளடக்க பட்ஜெட்டை மறுதொடக்கம் செய்யாது; சுயாதீனமான செயலில்-ஸ்ட்ரீம் காலக்கெடு மற்றும் கிளையன்ட் ரத்து இன்னும் பொருந்தும் (`open-sse/executors/kiro/reasoning.ts`).

**முனை நிலைகள் (NOT கூல்டவுன்கள்):**

- `banned` — தடை-திறவுச்சொல் / கணக்கு-தடை கண்டறிதல் மூலம் அமைக்கப்பட்டது (பார்க்க [BAN_DETECTION](../security/BAN_DETECTION.md) ). அப்ஸ்ட்ரீம் ஒரு கோரிக்கை நிராகரிப்புகள் (`request_rejected`, எ.கா. Anthropic OAuth 403 "கோரிக்கை அனுமதிக்கப்படவில்லை") அதை அமைக்கவே இல்லை: அவை ஒரு இணைப்பு மற்றும் மாதிரிக்கு கணக்கிடப்பட்டு, `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) இல் மூடப்பட்ட கூல்டவுன் மூலம் அந்த மாதிரியை சுழற்சிக்கு வெளியே எடுக்கவும் அல்லது — `open-sse/services/requestRejectedStreak.ts` மாதிரி தெரியாத போது இணைப்பை குளிர்விக்கவும்
- `expired` (அதிவேக பேக்ஆஃப் — உடன் — `EXPIRED_RETRY_MAX = 3` வரம்புக்குட்படுத்திய பிறகு முனையத்திற்கு மாறுகிறது, எனவே கணக்கை நிரந்தரமாக செயலிழக்கச் செய்வதற்கு முன் நிலையற்ற OAuth பிழைகள் சுயமாக குணமடையலாம்)
- `credits_exhausted`

நற்சான்றிதழ்கள் மாறும் வரை அல்லது ஒரு ஆபரேட்டர் அவற்றை மீட்டமைக்கும் வரை இவை தொடரும். நிலையற்ற கூல்டவுன் நிலையுடன் டெர்மினல் நிலைகளை மேலெழுத வேண்டாம்.

**சோம்பேறி மீட்பு:** `rateLimitedUntil` கடந்தால், இணைப்பு மீண்டும் தகுதி பெறும். வெற்றிகரமான பயன்பாட்டில், `clearAccountError()` அனைத்து பிழை புலங்களையும் அழிக்கிறது.

### ஒவ்வொரு இணைப்பிற்கும் குளிரூட்டும் விலகல் (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ஒவ்வொரு நிலையற்ற தோல்வியின் போதும் ஒரு இணைப்பைத் திசைதிருப்பக்கூடியதாக வைத்திருக்கிறது. பிழை இன்னும் பதிவு செய்யப்பட்டுள்ளது (`lastError`, `errorCode`), ஆனால்:

- நீடித்த குளிர்ச்சி ஒருபோதும் ஒட்டாது: `src/lib/db/providers.ts` இல் உள்ள `buildMergedConnectionUpdate()` எதிர்கால `rateLimitedUntil`, ஒரு நிலையற்ற `testStatus` (`unavailable` / `rate_limited`) மற்றும் `backoffLevel` மூலம் `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) ஆகியவற்றைக் குறைக்கிறது, எந்த எழுத்தாளர் அவற்றை உருவாக்கினார்; `setConnectionRateLimitUntil()` ஒரு நோ-ஆப்;
- கொடியை இயக்குவது ஏற்கனவே நீடித்ததை அழிக்கிறது, மேலும் `clearCoolingForOptedOutConnections()` தொடக்கத்தில் அத்தகைய வரிசைகளை துடைக்கிறது;
- மாடல் லாக்அவுட்கள் (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex சைல்ட் (codex/spark) கூல்டவுன்கள், கனெக்ஷன்-ஸ்கோப்டு சர்க்யூட் பிரேக்கர், காம்போ பர்-கனெக்ஷன் கூல்டவுன் டிராக்கர், கணக்கு செமாஃபோர் பிளாக் மற்றும் ரேட்-`src/lib/db/providers/rateLimit.ts` மேனேஜரின் அப்ஸ்ட்ரீம் இடைநிறுத்தங்கள் அனைத்தையும் படிக்கவும் `isConnectionCoolingDisabled()`

டெர்மினல் ஸ்டேட்ஸ் (`banned`, `expired`, `credits_exhausted`, `deactivated`) இன்னும் இணைப்பை வெளியே எடுக்கிறது, மேலும் Claude "கூடுதல் உபயோகத்தைத் தடுப்பது" செலவழிக்கும் காவலரை (`lastErrorSource: "extra_usage"`) செய்கிறது, இது குளிர்ச்சியை விட ஆபரேட்டர் கொள்கையாகும். வழங்குநர் அளவிலான வழிமுறைகள் (வழங்குபவர் சர்க்யூட் பிரேக்கர், வழங்குநர் கூல்டவுன் சாளரம்) பாதிக்கப்படாது.

### Claude OAuth பயன்பாட்டு சுவர்: குறைந்த முன்னுரிமை லேன் + அமர்வு-வரம்பு மீட்டமைப்பு

**நோக்கம்:** ஒரு Claude சந்தா (OAuth) இணைப்பு. இரண்டு அம்சங்களும் உள்ளன** ஒரு இணைப்புக்கான தேர்வு** (இணைப்பு → Claude பிரிவை → `lowPriorityMode` / `autoLimitReset` `providerSpecificData` இல் திருத்தவும், இரண்டும் இயல்புநிலை ஆஃப்) மற்றும் Claude Code இன் `/low-priority` மற்றும் `/limit-reset` கட்டளைகளை பிரதிபலிக்கவும் ( Claude Code 2.1.263 இலிருந்து கம்பி ஒப்பந்தம் கைப்பற்றப்பட்டது).

**செயல்படுத்தல்:**

- மாநில இயந்திரம் + பதில் வகைப்பாடு: `open-sse/services/claudeLowPriority.ts`
- status/claim கிளையண்டை மீட்டமைக்கவும்: `open-sse/services/claudeLimitReset.ts`
- எக்ஸிகியூட்டர் ஹூக் (தலைப்பு ஊசி + அதே கணக்கு மீண்டும் முயற்சி): `open-sse/executors/base.ts::execute()`
- விருப்ப நிலைத்தன்மை: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**தூண்டுதல்:** 5-மணி நேர பயன்பாட்டுச் சுவர் — a `429`, அதன் தலைப்புகள் `anthropic-ratelimit-unified-status: rejected` மற்றும் கணக்குத் தகுதியுடையதாக இருக்கும்போது, `anthropic-ratelimit-unified-slow-offer: treatment`. அந்த முதல் சுவருக்கு முன் எதுவும் அனுப்பப்படவில்லை 429; ஒரு பர்ஸ்ட் 429 ஒன்றுபட்ட தலைப்புகள் இல்லாமல் சாதாரண கூல்டவுன் பாதையில் செல்கிறது.

**குறைந்த முன்னுரிமைப் பாதை** (`lowPriorityMode`):

- சுவர் 429 இல் நிறைவேற்றுபவர் சலுகையை ஏற்றுக்கொண்டு உடனடியாக மீண்டும் முயற்சிக்கிறார்** அதே** `anthropic-usage-limit: slow` உடன் கணக்கு; அறிவிக்கப்பட்ட `anthropic-ratelimit-unified-reset` (+ 60s கிரேஸ்) வரை பாதை செயலில் இருக்கும் மற்றும் அந்த சாளரத்தில் உள்ள ஒவ்வொரு கோரிக்கையும் தலைப்பைக் கொண்டிருக்கும். இடைமறித்த 429 `handleChatCore` அடையாது, எனவே இணைப்பு** இல்லை** கூல்டவுனில் வைத்து சுழற்றப்படவில்லை.
- `anthropic-ratelimit-unified-slow-status` பிந்தைய பதில்களில்: `active` / `not_needed` பாதையை வைத்திருங்கள்; `slot_busy` (429) அல்லது ஒரு `529` சேவையகத்தின் `anthropic-ratelimit-unified-slow-retry-after` (இயல்புநிலை 20கள், கிளாம்ப் 5–600கள், ± 30% நடுக்கம்) காத்திருந்து மீண்டும் முயற்சிக்கவும், `anthropic-ratelimit-unified-slow-max-wait` (இயல்புநிலை 20 நிமிடம், கிளாம்ப் 1 நிமிடம்–6 மணிநேரம்) — கடந்த பிறகு la1-ஐ ப்ளாக் செய்து, la1 பிளாக் முடிவடைகிறது. மறு ஏற்பு. கோரிக்கையின் சொந்த அப்ஸ்ட்ரீம்-ஸ்டார்ட் காலக்கெடுவில் (`resolveFetchStartTimeout`, இயல்புநிலையாக 10 நிமிடம்) 5 வினாடிகள் மார்ஜினைக் கழித்தால் `TimeoutError` கூடுதலாக இருக்கும் `max_wait` - +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-window rollover, அல்லது `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (எந்த நிலையிலும் இது `extra_usage` என முடிவடைகிறது, ஏனெனில் பணம் செலுத்தும் அதிக கட்டணம் இப்போது சுவரை உள்ளடக்கியது) லேனை முடிக்கவும்; பதில் பின்னர் சாதாரண கூல்டவுன் பாதைக்கு செல்கிறது. அறிவிக்கப்பட்ட பட்ஜெட் மீட்டமைக்கும் வரை `budget_exhausted` நினைவில் இருக்கும் (≤ 8 நாட்கள்).
- செயல்படுத்துபவரின் சொந்த 400-உந்துதல் உள்-முயற்சிகளுக்குப் பிறகு சுவர் சரிபார்ப்பு இயங்குகிறது (சூழல் எடிட்டிங், thinking/effort கிளாம்ப்கள், பரம் ஆட்டோ-லேர்ன்), எனவே ஒரு சுவர் 429, அந்த மறுமுயற்சிகளில் ஒன்றின் மேற்பரப்பை மட்டுமே குளிர்விக்கும் பாதையை அடைவதற்குப் பதிலாக இடைமறிக்கப்படுகிறது.
- ஒவ்வொரு இணைப்பிற்கும் நிலை நினைவகத்தில் உள்ளது (மறுதொடக்கத்திற்கு ஒரு கூடுதல் சுவர் 429 செலவாகும்)

**அமர்வு-வரம்பு மீட்டமைப்பு** (`autoLimitReset`, இரண்டும் இயக்கத்தில் இருக்கும்போது லேனுக்கு முன் முயற்சித்தது):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` தொகுதி; போது `arm: "reset"` மற்றும் `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` உடன் `{ "program": "juniper_tide" }` ( `providerSpecificData.organizationUUID` இலிருந்து அமைப்பு UUID, பூட்ஸ்ட்ராப் ஃபால்பேக்).
- `result: reset|not_limited` → கோரிக்கை முழு வேகத்தில் மீண்டும் முயற்சிக்கப்படுகிறது (மெதுவான தலைப்பு இல்லை). `already_used` / `not_offered` memoise `next_available_at` (இயல்புநிலை ஒரு வாரம்); எந்த தோல்வியும் 15 நிமிடங்களில் பின்வாங்கும். மீட்டமைப்பு ஒரு வாரத்திற்கு ஒரு முறை மற்றும் இன்னும் வாராந்திர வரம்பில் கணக்கிடப்படுகிறது.

பின்னடைவு காவலர்கள்: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### வங்கி மீட்டமைப்புகளைத் தானாகப் பயன்படுத்தவும்

**நோக்கம்:** Codex மற்றும் Claude சந்தா (OAuth) இணைப்புகள்.** தேர்வு** : `bankedResetAutoApply` அமைப்பு முடக்கப்பட்டுள்ளது மற்றும் இயல்புநிலையாக `dry-run` பயன்முறையில் உள்ளது (அமைப்புகள் → AI → தானாக விண்ணப்பிக்கும் வங்கி மீட்டமைப்புகள்).

**நோக்கம்:** ஒரு கணக்கு பயன்பாட்டுச் சுவரைத் தாக்கும் போது, வழங்குநர் வரம்புகள் பக்கத்தில் "ரிடீம்" என்பதை அழுத்துவதற்கு ஆபரேட்டருக்காகக் காத்திருப்பதற்குப் பதிலாக, சொந்தமாக வங்கி மீட்டமைப்புகளைச் செலவிடுங்கள்.

| கடன் வகை (`creditTypes`) | என்ன மீட்கப்பட்டது                               | எங்கே ஓடுகிறது                                      |
| ----------------------- | ------------------------------------------- | -------------------------------------------------- |
| `codexCredits`          | Codex வரவுகளை மீட்டமை                         | பின்னணி வேலை, ஒவ்வொரு 60 வி                          |
| `claudeCredits`         | Claude வங்கி மானியங்கள் (`GRANT` வரவுகள்)       | பின்னணி வேலை, ஒவ்வொரு 60 வி                          |
| `claudeSessionReset`    | Claude வாராந்திர அமர்வு-வரம்பு மீட்டமைப்பு (மேலே) | ஒவ்வொரு கணக்கிற்கும் மாற்றும் கொள்கையின் மூலம் கோரிக்கை பாதை |

**செயல்படுத்தல்:**

- தூய முடிவு (இரண்டு பாதைகளுக்கும் ஒரு விதி அமைக்கப்பட்டுள்ளது): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- பின்னணி வேலை: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` இல் தொடங்கியது)
- Claude கோரிக்கை-பாதை வாயில்: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` இல் `setClaudeLimitResetPolicy()` மூலம் பதிவு செய்யப்பட்டது
- வரலாறு, தொப்பிகள் மற்றும் வெப்ஹூக்: `src/lib/usage/bankedResetAudit.ts`
- வரலாறு API: `GET /api/settings/banked-reset-auto/history?limit=50` (மேலாண்மை அங்கீகாரம்)

**முடிவு உத்தரவு** (முதல் தோல்வி விதி பதிவு செய்யப்பட்ட காரணம்):

1. அம்சம் முடக்கப்பட்டது, கிரெடிட் வகை முடக்கம் அல்லது கணக்கு வரம்புக்கு அப்பாற்பட்டது (`accountScope` `all` / `selected` மற்றும் ஒவ்வொரு கணக்கிற்கும் `connections` வரைபடம்).
2. விருப்பமான UTC அட்டவணைக்கு வெளியே (`startHourUtc` > `endHourUtc` நள்ளிரவைக் கடக்கிறது).
3. கடந்த 24 மணிநேரத்தில் கேப்ஸ்: `maxPerAccountPerDay` (1), `maxPerDay` (3), மற்றும் `minSpacingMinutes` (30) ஏதேனும் இரண்டு மீட்டெடுப்புகளுக்கு இடையில்.
4. தூண்டுதல்: ஒரு சுவர் `session` அல்லது `weekly` சாளரம் ( `getQuotaWindowStatus().reachedThreshold` இலிருந்து படிக்கவும், `isAccountQuotaExhausted()` அல்ல, செலவழித்த ஒவ்வொரு சாளரத்திலும் ஒரு கணக்கை மட்டுமே தெரிவிக்கும்), அல்லது குறைந்தபட்சம் `expiringCreditMinUsedPercent` (50) ஐப் பயன்படுத்திய கணக்கில் `expiringCreditHours` (24) க்குள் காலாவதியாகும் கிரெடிட்.
5. நேச்சுரல்-ரீசெட் கார்டு: சுவர் 5 மணிநேர சாளரம் `sessionResetGuardMinutes` (90) க்குள் மீட்டமைக்கப்படும் போது அல்லது `weeklyResetGuardHours` (12) க்குள் சுவர் கொண்ட வாராந்திர சாளரத்தை தவிர்க்கவும்.
6. வாராந்திர தளம்: வாராந்திர மீதம் `weeklyFloorPercent` (10)க்குக் கீழே இருக்கும்போது 5 மணிநேர மீட்டமைப்பைத் தவிர்க்கவும்.
7. `last-resort` பயன்முறை: ஒரே வழங்குநரின் மற்றொரு இன்-ஸ்கோப் கணக்கில் இரண்டு சாளரங்களிலும் குறைந்தது `poolHeadroomPercent` (10) இருக்கும் போது தவிர்க்கவும். காலாவதியாகும்-கிரெடிட் தூண்டுதல்கள் இதைத் தவிர்க்கின்றன.
8. `dry-run` ஒரு வரிசையைப் பதிவுசெய்து எதையும் மீட்டெடுக்கவில்லை; `last-resort` மற்றும் `eager` மீட்டெடுக்கவும்.

விடுபட்ட ஒதுக்கீட்டுத் தரவு ஒருபோதும் மீட்பைத் திறக்காது: அறியப்படாத மீட்டமைப்பு நேரம் அல்லது வாராந்திர பயன்பாடு தவிர்க்கப்படும்.

**Claude அமர்வு மீட்டமைப்பு:** அம்சம் ஆஃப் அல்லது `claudeSessionReset` முடக்கத்தில், ஒவ்வொரு கணக்கிற்கும் `autoLimitReset` நிலைமாற்றம் முன்பு போலவே தீர்மானிக்கிறது. இரண்டும் ஆன் செய்யப்பட்டுள்ள நிலையில், இந்த அம்சம் ஒவ்வொரு கணக்கிற்கும் மாற்றங்களை மாற்றுகிறது: கொள்கை அனுமதிக்கும் போது மட்டுமே ஒரு இன்-ஸ்கோப் கணக்கு உரிமை கோரலாம், மேலும் `dry-run` பயன்முறையில் எந்த உரிமைகோரலும் செய்யப்படாது.

**பாதுகாப்பு:** ஒரு டிக் ஒன்றுக்கு அதிகபட்சம் ஒரு கிரெடிட்டை வேலை மீட்டெடுக்கிறது, கிரெடிட்களை பட்டியலிடுவதற்கு முன் முடிவு செய்கிறது (தவிர்க்கப்பட்ட கணக்கு ஒருபோதும் பட்டியலிடப்படவில்லை), ஐடெம்போடென்சி விசைகளைப் பயன்படுத்துகிறது `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, மற்றும் தோல்வியுற்ற பட்டியல் அல்லது மீட்டெடுப்பிற்குப் பிறகு 1 மணிநேரத்திற்கு ஒரு கணக்கை முடக்குகிறது. ஒவ்வொரு மீட்பு, தோல்வி மற்றும் உலர்-ரன் முடிவு `audit_log` (`action: "bankedReset.redeem"`, டோக்கன்கள் அல்லது கிரெடிட் ஐடிகள் இல்லை); அந்த வரிசைகளில் இருந்து தொப்பிகள் கணக்கிடப்படுகின்றன, எனவே அவை மறுதொடக்கம் செய்யப்படுகின்றன. வெற்றிகரமான மீட்புகளும் `provider.reset_redeemed` webhookஐ இயக்குகின்றன.

பின்னடைவு காவலர்கள்: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### அமர்வு தொடர்பு (#7274)

**நோக்கம்:** ஒரு கிளையன்ட் அமர்வு (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` தலைப்பு) ஒரு இணைப்பில் பொருத்தப்பட்டது.** ஏதேனும்** வழங்குபவர்.

**நோக்கம்:** கோரிக்கைகள் முழுவதும் ஒரே கணக்கில் மல்டி-டர்ன் ஏஜென்ட்டை (Claude Code, உதவியாளர், தனிப்பயன் முகவர்கள்) வைத்திருக்கவும், குறுக்கு-கணக்கு சூழல் இழப்பைக் குறைக்கவும் மற்றும் ஒரு கணக்கிற்கான அமர்வு நிலையுடன் வழங்குநர்களுக்கு மீண்டும் மீண்டும் குளிர்-தொடக்க 429s.

**செயல்படுத்தல்:**

- TTL தீர்மானம்: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- பின் selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- புதிய பின்கள்: `fill-first`, `priority` மற்றும் `cost-optimized` முன்னுரிமை வரிசையில் முதல் தகுதியுள்ள கணக்கிற்கு ஒரு புதிய அமர்வை பின் செய்யவும் (அவற்றின் கான்கரன்சி தொப்பியில் கணக்குகளைத் தவிர்க்கவும்), எனவே குறைந்த முன்னுரிமைகள் தோல்வியில் மட்டுமே இருக்கும். `expiryFirstOrder: "deadline"` உடன் `expiry-first` ஆனது, யாருடைய ஒதுக்கீடு முதலில் மீட்டமைக்கப்படுகிறதோ அந்த கணக்கில் அதை பின் செய்கிறது. மற்ற கணக்கு உத்திகள், மற்றும் `expiry-first` அதன் இயல்புநிலை `rate` வரிசையில், மிகக் குறைவாகப் பயன்படுத்தப்பட்ட கணக்கில் (`startsNewSessionsOnLru()`) பின் செய்யவும்.
- தலைப்பு பிரித்தெடுத்தல் (பொதுவான, ஏதேனும் வழங்குநர்): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- நிலைத்த பின் அட்டவணை: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- அமைப்பு: `sessionAffinityTtlMs` (MS இல் உலகளாவிய TTL, `0` முடக்குகிறது) — `src/lib/db/settings.ts`. இடம்பெயர்வு `124_generic_session_affinity_ttl.sql` மூலம் கோடெக்ஸ்-மட்டும் `codexSessionAffinityTtlMs` இலிருந்து மறுபெயரிடப்பட்டது, இது புதிய இயல்புநிலையாக முன்னர் உள்ளமைக்கப்பட்ட Codex TTL கொண்டு செல்கிறது.

#7274 க்கு முன், `codex` தவிர ஒவ்வொரு வழங்குநருக்கும் `resolveSessionAffinityTtlMs()` கடின பிணையில் `0` ஆனது, எனவே பின்னிங் பொறிமுறை மற்றும் தலைப்புப் பிரித்தெடுத்தல் வழங்குநர்-அஞ்ஞானமாக இருந்தாலும் TTL அமைப்பு (மற்றும் அமர்வு தலைப்புகள்) வேறு எங்கும் எந்த விளைவையும் ஏற்படுத்தவில்லை. சரிசெய்தல் அந்த ஆரம்ப-திரும்பலை நீக்கியது; உலகளவில் `0` க்கு மேல் அமைக்கப்படும் ஒவ்வொரு வழங்குநருக்கும் TTL இப்போது ஒரே மாதிரியாகப் பொருந்தும்.

மூன்று அமர்வு-தொடர்பு தலைப்புகள் ஒருபோதும் அனுப்பப்படுவதில்லை அப்ஸ்ட்ரீம் — எக்ஸிகியூட்டர்கள் கிளையன்ட் தலைப்புகளை அனுப்புவதை விட புதிதாக தங்கள் சொந்த அப்ஸ்ட்ரீம் தலைப்புகளை உருவாக்குகிறார்கள், எனவே இது ஒரு உள் தொடர்பு ஐடியாக மட்டுமே இருக்கும்.

### ரத்து செய்யப்பட்ட நற்சான்றிதழுக்குப் பிறகு தோல்வியடைந்தது (`revokedCredentialFailover`)

**நோக்கம்:** ஒரு கிளையன்ட் கோரிக்கை (ஒரு சேர்க்கை கோரிக்கையின் ஒவ்வொரு இலக்கும் அதை பகிர்ந்து கொள்கிறது). விருப்பம்; இல்லை அல்லது `any-account` இயல்புநிலை தோல்வியை வைத்திருக்கிறது.

**நோக்கம்:** ஒரு கணக்கு திரும்பப்பெறுதல்-வகுப்பு 401 (`token_invalidated`, `token_revoked`, நிராகரிக்கப்பட்ட புதுப்பிப்பு டோக்கன், செயலிழந்த கணக்கு) மூலம் பதிலளிக்கும் போது, இயல்புநிலை திசைவி அடுத்த கணக்கில் கோரிக்கையை மீண்டும் இயக்குகிறது. ஒரு அப்ஸ்ட்ரீம் பணியிடத்தைப் பகிர்ந்து கொள்ளும் OAuth இருக்கைகளுக்கு (உதாரணமாக பல ChatGPT Business/Team இருக்கைகள்), அதே பணியிடத்தின் உடன்பிறந்த இருக்கையில் திரும்பப் பெற்ற இருக்கையில் தொடங்கிய உரையாடலை மீண்டும் இயக்கும். 401 ஐப் பரப்ப விரும்பும் ஆபரேட்டர்கள் அந்த தோல்வியைக் கட்டுப்படுத்தலாம் அல்லது முடக்கலாம்.

- அமைப்பு: `revokedCredentialFailover: { mode, providers }` — `mode` என்பது `any-account` (இயல்புநிலை), `other-workspace` (அதே `providerSpecificData.workspaceId` உடன் கணக்குகளைத் தவிர்க்கவும், Codex அனுப்பும் மதிப்பு `chatgpt-account-id`) அல்லது `none` (வழங்குபவர்களின் வேறு கணக்கு இல்லை; கிளையன்ட் 401 ஐப் பெறுகிறார்). `providers` ஒரு வழங்குநர் ஐடிக்கு `mode` மீறுகிறது. திட்டம்: `src/shared/validation/settingsSchemas.ts`; தீர்மானம்: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- அமலாக்கம்: `src/sse/handlers/chat/revokedCredentialFailover.ts` (வகைப்படுத்தி மற்றும் கோரிக்கை-நோக்கமுள்ள காவலர்), `src/sse/handlers/chat.ts` இல் `handleSingleModelChat` இல் இணைக்கப்பட்டுள்ளது. காம்போ டார்கெட் காம்போ டார்கெட்டுக்கு உள்நாட்டில் `revoked_credential_failover_blocked`, கோரிக்கை-நோக்கு குறியீடு மூலம் பதிலளிக்கப்படும், எனவே அது டயல் செய்யாத கணக்கு குளிர்ச்சியடையாது.
- கோரிக்கையில் தோல்வி மட்டுமே மாறுகிறது. திரும்பப் பெறப்பட்ட கணக்கு இன்னும் `markAccountUnavailable` மற்றும் புதுப்பிப்பு பாதையால் குறிக்கப்பட்டுள்ளது, மேலும் பின்னர் கோரிக்கை சாதாரணமாக அனுப்பப்படும். பணியிட ஐடி இல்லாத கணக்குகள் ஒருபோதும் பகிர்ந்ததாக கருதப்படாது; `none` மிகவும் அனுமதிக்கப்படும் போது பயன்படுத்தவும்.

பின்னடைவு காவலர்: `tests/unit/revoked-credential-failover.test.ts`.

### பிரத்தியேக நிர்வகிக்கப்பட்ட அமர்வு இணைப்பு குத்தகைகள்

**நோக்கம்:** ஒரு செயலில் நிர்வகிக்கப்படும் HTTP client/session ஒரு தகுதியான OmniRoute இணைப்பைக் கொண்டுள்ளது.

**நோக்கம்:** கோரிக்கைகள் முழுவதும் கடினமான ரூட்டிங் வேலி தேவைப்படும் வாடிக்கையாளர்களுக்கு நீடித்த பிரத்தியேக இணைப்பு உரிமையை வழங்கவும். இது அமர்வு உறவில் இருந்து வேறுபட்டது, இது ஒரு மென்மையான தொடர்ச்சி விருப்பம்: ஒரு பிரத்யேக குத்தகையானது SQLite இல் வாழ்க்கைச் சுழற்சி நிலையை நீடிக்கிறது, உலகளாவிய செயலில்-உரிமையாளர் மற்றும் செயலில்-இணைப்பு தனித்தன்மையை செயல்படுத்துகிறது, மேலும் வழங்குநரை அனுப்புவதற்கு முன் பழைய தலைமுறையை நிராகரிக்கிறது.

அம்சம் ஒரு API விசையைத் தேர்வுசெய்யும். நிர்வகிக்கப்படும் விசையானது `lease:exclusive` நோக்கமும் வெளிப்படையான காலியாக இல்லாத `allowedConnections` பட்டியலையும் கொண்டிருக்க வேண்டும். எந்த HTTP கிளையண்டும் லைஃப்சைக்கிள் எண்ட்பாயிண்ட்டைப் பயன்படுத்தலாம்; கிளையன்ட் பெயர், பயனர் முகவர், வழங்குநர், OAuth முறை அல்லது மாதிரி தேவையில்லை. குத்தகைக்கு ஒரு இணைப்பு உள்ளது, ஒரு மாதிரி அல்ல, எனவே இணைப்பு சாதாரணமாக தகுதியுடையதாக இருக்கும்போது ஒரு மாதிரி மாற்றம் பிணைப்பைத் தக்க வைத்துக் கொள்ளும். இயல்பான மாதிரி, ஒதுக்கீடு, உடல்நலம், கூல்டவுன் மற்றும் அனுமதிப்பட்டியல் விதிகள் அதிகாரப்பூர்வமாக இருக்கும் மேலும் அதே தலைமுறையை மற்றொரு இலவச தகுதியான இணைப்புக்கு மாற்றலாம்.

JSON செயல்கள் `acquire`, `renew` மற்றும் `release` உடன் வாழ்க்கைச் சுழற்சி `POST /api/v1/session-leases` ஆகும். நிர்வகிக்கப்பட்ட அனுமான கோரிக்கைகள் ஒளிபுகா `X-OmniRoute-Lease-Owner` மதிப்பு மற்றும் துல்லியமான `X-OmniRoute-Lease-Generation` வழங்குகின்றன. உரிமையாளர் `vlo_` தொடர்ந்து 43 base64url எழுத்துகளைப் பயன்படுத்துகிறார்; அதன் SHA-256 ஹாஷ் மட்டுமே சேமிக்கப்படுகிறது. ஒவ்வொரு இறுதி அனுப்பும் வேலியும் அங்கீகரிக்கப்பட்ட API விசை ID மற்றும் செயலில் உள்ள இணைப்பு ID பிணைக்கிறது. பதிவுகள், தக்கவைக்கப்பட்ட கோரிக்கை ஸ்னாப்ஷாட்கள் மற்றும் அப்ஸ்ட்ரீம் எக்ஸிகியூட்டர் தலைப்புகளில் இருந்து குத்தகைக் கட்டுப்பாட்டு தலைப்புகள் அகற்றப்படும்.

சாதாரண ரூட்டிங் தகுதியான நிர்வகிக்கப்பட்ட வேட்பாளர்களைக் கொண்டிருந்தாலும், ஒவ்வொரு இலவச வேட்பாளரும் வெளிநாட்டு செயல்பாட்டு குத்தகையால் ஆக்கிரமிக்கப்பட்டிருந்தால், OmniRoute HTTP `429`, குத்தகை-திறன்-கிடைக்காத குறியீடு, காத்திருப்பு-திறன் நிலை மற்றும் ஒரு வரம்புக்குட்பட்ட `Retry-After` ஆகியவற்றை முந்தைய தொடர்புடைய காலாவதியிலிருந்து பெறப்படும். சாதாரண வெற்று தகுதியானது குத்தகை சர்ச்சை அல்ல, மேலும் அதன் தற்போதைய ரூட்டிங் பிழை சொற்பொருளை வைத்திருக்கிறது.

தொடர்புடைய வழிமுறைகள் தனித்தனியாக உள்ளன:

- OAuth அமர்வு ஆக்கிரமிப்பு என்பது OAuth கணக்குகளுக்கான செயல்முறை-உள்ளூர் மென்மையான விநியோகமாகும்.
- கணக்கு செமாஃபோர்ஸ் கோரிக்கை-ஒத்திசைவு அனுமதிகளை வழங்குகிறது மற்றும் கோரிக்கை முடிந்ததும் முடிவடைகிறது.
- பிரத்தியேக நிர்வகிக்கப்பட்ட அமர்வு குத்தகைகள் ஒரு தலைமுறை வேலியுடன் நீடித்த வாழ்க்கைச் சுழற்சி உரிமையாகும்.

---

## 3. மாதிரி பூட்டல்

**வாய்ப்பு:** provider + connection + model மூன்றிணை.

**நிலையின் அடிப்படையிலான scope:** எந்த status தோல்வியடைந்ததோ, அந்த status எந்த key-க்கு lockout எழுதப்படும் என்பதைத் தீர்மானிக்கிறது
(`open-sse/services/accountFallback/exactModelLock.ts`-இல் உள்ள `resolveLockoutScope()`):

- `429` / `403` / `402` — quota அல்லது entitlement signal — **quota family**-ஐப் பூட்டும்:
  codex-க்கு முழு `codex` / `spark` scope (connection-இன் ஒவ்வொரு `gpt-5*` model-மும்), மற்ற providers-க்கு `getQuotaScopedModelForProvider()`.
- `404` bare model-ஐப் பூட்டும் (`getModelLockKey()` `not_found`-ஐக் குறுக்குகிறது).
- வேறு எந்த status-மும் — `5xx` transport/server தோல்விகள் மற்றும் quality validation மூலம் OmniRoute உருவாக்கும் சொந்த `502` — **exact**
  provider/connection/model tuple-ஐ மட்டுமே பூட்டும். ஒரு model-இல் ஏற்பட்ட மோசமான stream, account-இன் quota குறித்து எந்த ஆதாரமும் அல்ல; இந்த விதிக்கு முன்பு
  `codex/gpt-5.6-luna`-இல் வந்த ஒரு empty response, அந்த connection-இன் ஒவ்வொரு `gpt-5*` model-ஐயும் 2–30 நிமிடங்களுக்கு (அதிகரித்துக்கொண்டே) routing-இலிருந்து அகற்றியது, ஆனால் அதன் quota பாதிக்கப்படவில்லை.
- caller-இன் வெளிப்படையான `scope` option எப்போதும் முன்னுரிமை பெறும் (Antigravity `"exact"`-ஐ அனுப்புகிறது).

**நோக்கம்:** ஒரு model மட்டுமே கிடைக்காதபோது அல்லது quota வரம்புக்குட்பட்டிருக்கும்போது, முழு connection-ஐ முடக்குவதைத் தவிர்ப்பது.

**எடுத்துக்காட்டுகள்:**

- 429-ஐத் திருப்பியனுப்பும் per-model quota providers
- காணாமல் போன ஒரு model-க்கு 404-ஐத் திருப்பியனுப்பும் local providers
- Provider-specific mode/model permission தோல்விகள் (எ.கா., Grok modes)

**செயலாக்கம்:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Cooldowns Dashboard (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

செயலில் உள்ள lockout-களை provider, connection, model, reason, expiresAt ஆகியவற்றுடன் பட்டியலிடுகிறது. Operators card-இலிருந்து ஒரு model-ஐ கைமுறையாக மீண்டும் இயக்கலாம்.

**REST API:**

- `GET /api/resilience/model-cooldowns` — செயலில் உள்ள lockout-களைப் பட்டியலிடுகிறது
- `DELETE /api/resilience/model-cooldowns` — கைமுறையாக மீண்டும் இயக்குதல். Body: `{provider, connection, model}`. Auth: management.

### Cooldown Manager

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Transient காரணத்தால் routing-இலிருந்து வெளியேற்றப்பட்ட ஒவ்வொரு connection-க்கும், ஒவ்வொரு provider page-ஐத் திறப்பதற்குப் பதிலாக, ஒரே பக்கம் வழங்கப்படுகிறது.
இது connection cooldowns, model lockouts மற்றும் terminal states ஆகியவற்றைப் பட்டியலிடுகிறது; அவற்றை ஒவ்வொரு connection-க்கும், தேர்ந்தெடுக்கப்பட்டவற்றுக்கும் அல்லது ஒரு provider-இன் அனைத்து connections-க்கும் அழிக்கிறது; மேலும் அதிகம் மாற்றியமைக்கப்படும் cooldown விதிகளான `streamStallCooldown.enabled` மற்றும் OAuth / API-key `connectionCooldown`-இன் அடிப்படை cooldown மற்றும் அதிகபட்ச backoff steps-ஐத் திருத்துகிறது (`PATCH /api/resilience` மூலம் சேமிக்கப்படுகிறது). Terminal states (`banned`, `expired`, `credits_exhausted`) பட்டியலிடப்படுகின்றன, ஆனால் இங்கு ஒருபோதும் அழிக்கப்படுவதில்லை.

அதே பக்கத்தில் உள்ள **Error cooldown rules** card, operator error rules-ஐ (`settings.providerErrorRules`) மற்றும் ஒவ்வொரு provider-க்குமான catch-all defaults-ஐ (`settings.providerErrorDefaults`) `PATCH /api/settings` மூலம் திருத்துகிறது — அவை எவ்வாறு பொருந்துகின்றன என்பதை §7-இன் "Operator-declared
rules" பகுதியில் காண்க. கால அளவுகள் Default (வெளிப்படையான cooldown இல்லை), 30 min,
1 h, 5 h, 24 h அல்லது 1 முதல் 43,200 நிமிடங்கள் (30 நாட்கள்) வரையிலான தனிப்பயன் மதிப்பு ஆகியவையாகும்.

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — status, மீதமுள்ள cooldown, backoff level, கடைசி error type மற்றும் model lockouts உடைய connections (credentials இல்லை)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` அல்லது
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}`-ஐத் திருப்பியனுப்புகிறது

### Lockout settings UI + success-decay recovery (v3.8.23)

Model lockout, எப்போதும் செயல்படும் hardcoded நடத்தையிலிருந்து, தனிப்பட்ட settings card மற்றும் self-healing recovery path கொண்ட முழுமையாக configurable, opt-in அம்சமாக மாறியுள்ளது.

**Settings card:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
இது மேலே உள்ள read-only `ModelCooldownsCard`-இலிருந்து **வேறுபட்டது** (அது செயலில் உள்ள lockout-களை மட்டும்
_பட்டியலிடுகிறது_) — புதிய card _அளவுருக்களை உள்ளமைக்கிறது_. Defaults `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`)-இல் உள்ளன:

| Setting                 | Default                          | Meaning                                                                               |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout **இயல்பாக முடக்கப்பட்டுள்ளது**.                              |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | model-scoped failure-ஆகக் கணக்கிடப்படும் upstream statuses.                               |
| `baseCooldownMs`        | `120_000` (120 s)                | முதல் தோல்விக்கான ஆரம்ப lockout கால அளவு.                                                 |
| `maxCooldownMs`         | `1_800_000` (30 min)             | அதிகரிக்கப்பட்ட cooldown-க்கான உச்ச வரம்பு.                                                 |
| `maxBackoffSteps`       | `10`                             | அதிகபட்ச exponential-backoff escalation steps.                                         |
| `useExponentialBackoff` | `true`                           | மீண்டும் நிகழும் தோல்விகள் cooldown-ஐ exponential முறையில் அதிகரிக்க வேண்டுமா என்பதைக் குறிக்கும். |

Settings வழக்கமான settings store மூலம் நிலைத்திருக்கின்றன; resilience settings schema மூலம் validate செய்யப்படுகின்றன; card `baseCooldownMs`/`maxCooldownMs`-ஐ
(`maxCooldownMs ≥ baseCooldownMs` என்ற நிபந்தனையுடன்) மற்றும் `maxBackoffSteps`-ஐ வரம்புக்குள் வைக்கிறது.

**Success-decay recovery:** recovery என்பது **timer expiry** மட்டுமே சார்ந்ததல்ல. ஆரோக்கியமான
response, model-இன் failure count-ஐக் குறைத்துக்கொண்டே செல்கிறது; இதனால் மீண்ட model ஒன்று
தொடர்ந்து escalation அடைவதை நிறுத்தி, அதன் timer முடிவதற்கு முன்பே lockout-ஐ அகற்றக்கூடும். வெற்றிகரமான
combo target-இல், `open-sse/services/combo.ts` `decayModelFailureCount()`-ஐ
(`open-sse/services/accountFallback.ts`) அழைக்கிறது; இது சேமிக்கப்பட்ட
`failureCount`-ஐ (`Math.floor(failureCount / 2)`) **பாதியாகக் குறைக்கிறது**; அது `0`-ஐ எட்டும்போது lockout
entry முழுமையாக நீக்கப்படுகிறது. இதற்கான counterpart `recordModelLockoutFailure()`,
escalation window-க்குள் ஏற்படும் தோல்விகளில் count-ஐ அதிகரிக்கிறது (மேலும் cooldown-ஐ அதிகரிக்கிறது). இந்த success-decay, சாதாரண timer expiry-க்கு கூடுதலாக செயல்படுகிறது —
இரு பாதைகளில் ஏதேனும் ஒன்று model-ஐ மீண்டும் இயக்கலாம்.

### கிராஸ்-கீ மாடல் கூல்டவுன் (தேர்வு, முன்னிருப்பாக ஆஃப்)

**நோக்கம்:** வழங்குநர் + மாதிரி, அந்த வழங்குநரின் ஒவ்வொரு connection/key முழுவதும்.

**நோக்கம்:** ஒரு தற்காலிக அப்ஸ்ட்ரீம் செயலிழப்பை முக்கிய குளத்தின் அளவு மூலம் பெருக்குவதை நிறுத்துங்கள். ஒரு வழங்குநரின் பல தனித்துவமான விசைகள் ஒரே மாதிரிக்கு ஒரு நிலையற்ற சர்வர் பிழையுடன் பதிலளிக்கும் போது, மீதமுள்ள விசைகள் மூலம் சுழற்றுவது அதே தோல்வியின் ஒவ்வொரு முயற்சியையும் எரித்துவிடும். பாதுகாவலர் பயணம் செய்தவுடன், அது மாடலை ALL விசைகளில் சிறிது காலத்திற்கு குளிர்விக்கிறது, எனவே உடனடியாக ஒரு உடன்பிறப்பு மாதிரி அல்லது இலக்கை நோக்கி முன்னேறுகிறது; அதே வழங்குநரின் மற்ற மாதிரிகள் தகுதியுடையதாக இருக்கும்.

**செயல்படுத்தல்:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` இல் `markAccountUnavailable()` இலிருந்து பதிவு செய்யப்பட்டது, `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` ஆல் `open-sse/services/accountFallback.ts` இல் ஆலோசிக்கப்பட்டது மற்றும் `clearModelLock()`, `decayModelFailureCount()` (ஆரோக்கியமான பதில்) மற்றும் `clearAllModelLockouts()` ஆல் அழிக்கப்பட்டது. `scanTransientModelLock()` மற்றும் காம்போ கூல்டவுன் ஹெல்பர் குறுகிய காம்போ மறுமுயற்சிக் காத்திருப்புகளுக்கான காரணத்தை `cross_key_model_cooldown` என வகைப்படுத்துகின்றன.

**மாறாதவை:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (இயல்புநிலை `false`) இல்லாவிட்டால் முடக்கப்படும்.
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (இயல்புநிலை `2`) க்குப் பிறகு மட்டுமே பயணங்கள்** தனித்துவமான** `connectionId` s தோல்வியடைந்த அதே `(provider, model)` `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` க்குள் தகுதி நிலையுடன் (இயல்புநிலை `120000`).
- ஒரு விசை மீண்டும் மீண்டும் தோல்வியடைவதில்லை; குளிர்விக்கும் போது தோல்வி சாளரம் மீட்டமைக்கப்படும்.
- பட்டியலிடப்பட்டிருந்தாலும்,`429` கணக்கிடப்படாது; நிலையற்ற 5xx குறியீடுகள் மட்டுமே ஏற்றுக்கொள்ளப்படும் (இயல்புநிலை `502,503,504`).
- கூல்டவுன் கால அளவு `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (இயல்புநிலை `45000`); காலாவதியானது சோம்பேறித்தனமானது மற்றும் பழைய failures/entries ஆனது படிக்க மற்றும் எழுதுவதில் கத்தரிக்கப்படுகிறது, வரம்பிற்குட்பட்ட வரைபடத்துடன், அதனால் மாநிலம் நினைவகத்தை கசியவிடாது.
- விருப்ப வழங்குநர் வடிகட்டி: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (காற்புள்ளியால் பிரிக்கப்பட்ட நியமன ஐடிகள், = அனைத்து வழங்குநர்களையும் அமைக்கவில்லை).

பின்னடைவு காவலர்: `tests/unit/cross-key-model-cooldown.test.ts`.

**நிலை:** முடக்கங்கள் **நினைவகத்தில்** (ஒரு செயல்முறைக்கு உரிய `Map`s-களில், `provider:connectionId:model` விசையால் `ModelLockoutEntry` உள்ளீடுகள், மேலும் `provider:connectionId:exact:model` விசையால் துல்லிய-வரம்பு முடக்கங்கள்) சேமிக்கப்படுகின்றன; அவை
DB-யில் நிலைத்ததாகச் சேமிக்கப்படுவதில்லை — மறுதொடக்கத்தின்போது அவை இழக்கப்படுகின்றன. _அமைப்புகள்_ நிலைத்ததாகச் சேமிக்கப்படுகின்றன; செயலில் உள்ள முடக்கத்தின் _நிலை_ தற்காலிகமானது.

---

## 4. ஒதுக்கீடு-பங்கு ஒத்திசைவு கட்டுப்பாடு (v3.8.36)

சந்தா கணக்குகள் (GLM, MiniMax, முதலியன) பெரும்பாலும் ~ 1-3 ஒரே நேரத்தில் கோரிக்கைகளை மட்டுமே ஏற்கும்; அதைத் தாண்டினால் 429கள் மற்றும் கூல்டவுன்கள் தூண்டுகிறது. இது கீழ் கடுமையானது** ஒதுக்கீடு-பங்கு** (`qtSd/…`) சேர்க்கைகள், இதில் பல API விசைகள் ஒரு அப்ஸ்ட்ரீம் கணக்கைப் பகிர்ந்து கொள்கின்றன. மூன்று அடுக்குகள் பகிரப்பட்ட கணக்கை வெள்ளத்தில் இருந்து பாதுகாக்கின்றன.

### ஒரு இணைப்புக்கான கன்கரன்சி கேப் (`max_concurrent`)

ஒவ்வொரு வழங்குநர் இணைப்பும் `max_concurrent` உச்சவரம்பு (`provider_connections.max_concurrent`, இணைப்பு மாதிரியில் அமைக்கப்பட்டுள்ளது / API / DB) அறிவிக்க முடியும். வரம்பு இல்லாமல் காலியாக விடவும். இது — க்குக் கீழே உள்ள வரிசைப்படுத்தல் அடுக்கை இயக்கும் ஒற்றைக் குமிழ் அதை கணக்கின் உண்மையான ஒத்திசைவுக்கு அமைக்கிறது (எ.கா. GLM ~ 1, MiniMax ~ 2).

வரிசைப்படுத்தப்பட்ட உத்தியுடன் கூடிய இணைப்பில், மற்றொரு இலக்கு கோரிக்கையை நிறைவேற்றும் அதே வேளையில், இணைப்புகள் அனைத்தும் அவற்றின் தொப்பியில் இருக்கும் இலக்கு கடந்து செல்லப்படுகிறது. ஒரு படி இணைப்பு இல்லை என்று பெயரிடும் போது, வழங்குநரின் கணக்கு உத்தி இன்னும் ஸ்லாட்டைக் கொண்ட இணைப்புகளில் ஒன்றைத் தேர்ந்தெடுக்கும். யாராலும் முடியாதபோது, அல்லது காம்போவுக்கு ஒற்றை இலக்காக இருக்கும் போது, இணைப்பு இல்லாத ஒரு படி ஸ்லாட்டுக்காக காத்திருக்கிறது. அதன் இணைப்பைப் பெயரிடும் ஒரு படி, அல்லது ஒரு இணைப்பிற்கு ஒரு இலக்காக உத்தி விரிவடையும், அதன் வழங்குநருக்கு அதன் சொந்த கணக்கு வரிசை இருக்கும் வரை காத்திருக்காது: ஒவ்வொரு அடியும் இந்த வழியில் தவிர்க்கப்படும் போது, பதில் `429 concurrency_limited`. காம்போவில் `0` க்கு மேல் `queueDepth` இருந்தால், இரண்டு வகையான படிகளும் காம்போ நகரும் முன் ஸ்லாட்டுக்காக `queueTimeoutMs` வரை காத்திருக்கும்.

### ஒரு மாதிரி கன்கரன்சி கேப்ஸ் (`modelConcurrency`)

ஒரு இணைப்பு அதன் `rateLimitOverrides` வரைபடத்தில் ஒரு மாதிரியின் துல்லியமான ஒத்திசைவு உச்சவரம்புகளை கூடுதலாக அறிவிக்க முடியும்:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

இணைப்பு மாதிரியில் அமைக்கவும் (** விகித வரம்பு → ஒரு மாதிரி கன்கரன்சி கேப்களை மீறுகிறது** , ஒரு வரிக்கு ஒரு `model=cap` ) அல்லது அதே JSON வடிவத்துடன் `PATCH /api/providers/[id]` வழியாக. முக்கிய சொற்பொருள்:

- **இணைப்பு-அளவு vs மாதிரி-குறிப்பிட்டது:** `maxConcurrent` பகிரப்பட்ட இணைப்பு-அகலமான உச்சவரம்பாக உள்ளது. இரண்டும் பொருந்தும் போது, இரண்டு வாயில்களும் ஒரே கலப்பு வாயிலில் (`global → provider → account → model`) அணு ரீதியாக பெறப்படும்; பயனுள்ள நடத்தை என்பது கடுமையான பொருந்தக்கூடிய வரம்பு.
- **சரியான மாதிரி-முக்கிய பொருத்தம்:** விசையானது — தெளிவுத்திறனை இயக்கிய பிறகு எக்ஸிகியூட்டருக்கு அனுப்பப்பட்ட மாதிரி சரம் பொதுவாக வெர் அப்ஸ்ட்ரீம் மாடல் ஐடி (`glm-5`), கிளையன்ட் பக்க `provider/model` மாற்றுப்பெயர் அல்ல (`zai/glm-5` `glm-5` உடன் பொருந்தவில்லை). மதிப்புகள் நேர்மறை-முழு ஒரே நேரத்தில்-கோரிக்கை உச்சவரம்புகள்.
- **உள்ளூர் வரிசை, கண்டுபிடிப்பு இல்லை:** ஏற்கனவே உள்ள queue/timeout சொற்பொருளில் (தட்டப்பட்ட `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` சேர்க்கை பிழைகள்) உள்ளூரில் அதிகப்படியான கோரிக்கைகள் வரிசையாக உள்ளன. OmniRoute அப்ஸ்ட்ரீம் கொள்கையை — கண்டறியவோ அல்லது ஊகிக்கவோ இல்லை, இது ஆபரேட்டர் கட்டமைத்த சரியான உச்சவரம்புகளை செயல்படுத்துகிறது. ஒரு நிறைவுற்ற மாதிரி வாயில் வழங்குநரை ஒருபோதும் முடக்காது மற்றும் நிரந்தர மாதிரி பூட்டுதலை உருவாக்காது; அப்ஸ்ட்ரீம் 429/cooldown/fallback நடத்தை பேக்ஸ்டாப் பிழையாக உள்ளது.
- **ஒரு இணைப்பு, ஒவ்வொரு செயல்முறை நோக்கம்:** ஒரு தரவுத்தள இணைப்பிற்கு தொப்பிகள் உள்ளன மற்றும் நினைவகத்தில் வைக்கப்படுகின்றன, எனவே ஒரே அப்ஸ்ட்ரீம் API விசையை மீண்டும் பயன்படுத்தும் இரண்டு இணைப்புகள் ஒன்றுடன் ஒன்று ஒருங்கிணைவதில்லை.
- **Unconfigured என்றால் மாறாதது:** வரைபடத்தைத் தவிர்ப்பது (அல்லது டாஷ்போர்டு புலத்தை காலியாக விடுவது) மாதிரி வாயிலைச் சேர்க்காது. எந்தவொரு உலகளாவிய வழங்குநர் வரம்பையும் உறுதிப்படுத்தாமல் எடுத்துக்காட்டு உள்ளமைவு:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### ஒரு இணைப்புக்கான தினசரி கோரிக்கை தொப்பி (`rpd`)

ஒரு இணைப்பு ஒரு நாளைக்கு எத்தனை அரட்டை கோரிக்கைகளை அனுப்புகிறது என்பதை`rateLimitOverrides.rpd` குறிப்பிடுகிறது. இணைப்பு மாதிரியில் அமைக்கவும் (** விகித வரம்பு → RPD ஐ மீறுகிறது** ) அல்லது API மூலம்; `0` அல்லது வெற்று புலம் என்றால் தொப்பி இல்லை என்று பொருள்:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **மீட்டமை:** `rolling` (இயல்புநிலை) கடந்த 24 மணிநேரத்தை கணக்கிடுகிறது; `fixed` ஒரு புதிய நாளை `rpdResetTime` இல் தொடங்குகிறது (UTC, இயல்புநிலை `00:00`).
- **சாளரம்:** `rpdWindowHours` (1–24, இயல்புநிலை 24) தொப்பி உள்ளடக்கிய காலத்தை குறைக்கிறது. ரோலிங் என்பது பல மணிநேரம் பின்னோக்கி கணக்கிடப்படுகிறது. `rpdResetTime` இலிருந்து அந்த நீளத்தின் சாளரங்களை நிலையான எண்ணிக்கையில் ஒவ்வொரு நாளும் தொடங்குகிறது: `00:00` இலிருந்து `5` 05, 10, 15, 20 மற்றும் 00 மணிநேரத்தில் மீட்டமைக்கப்படும்.
- **என்ன கணக்கிடப்படுகிறது:** வழங்குநரிடம் ஒப்படைக்கப்பட்ட ஒவ்வொரு அரட்டை முயற்சியும், தோல்வியுற்றவை மற்றும் டாஷ்போர்டு மாதிரி சோதனைகள் ஆகியவை அடங்கும். உள்ளூர் வரிசை மறுக்கும் கோரிக்கை அதன் ஸ்லாட்டைத் திருப்பித் தருகிறது.
- **தொப்பியில்:** இணைப்பு `rate_limited_until` = அதன் அடுத்த மீட்டமைப்பைப் பெறுகிறது, மேலும் கோரிக்கை மற்றொரு கணக்கு அல்லது காம்போ இலக்குக்குச் செல்லும். எதுவும் மிச்சமில்லாமல், வாடிக்கையாளர் வீத வரம்பு பிழையைப் பெறுகிறார். இது உள்ளூர் மறுப்பு: பிரேக்கர் தோல்வி இல்லை, மாதிரி லாக்அவுட் இல்லை.
- **தொப்பியை மாற்றுதல்** பழையது எழுதிய இடைநிறுத்தத்தை நீக்கி எண்ணிக்கையை வைத்திருக்கிறது. வழங்குநரால் அமைக்கப்பட்ட நீண்ட கூல்டவுன் ஒருபோதும் குறைக்கப்படாது அல்லது உயர்த்தப்படாது.
- **மறுதொடக்கம்:** எண்ணிக்கைகள் `key_value` (பெயர்வெளி `rpdCounters`) இல் வைக்கப்படும், 15 வினாடிகளுக்குள் மற்றும் பணிநிறுத்தத்தில் எழுதப்படும்.

### ஒதுக்கீடு-பகிர்வு கோரிக்கை வரிசைப்படுத்தல்

ஒரு கோட்டா-பங்கு அனுப்புதல் ஒரு நேர்மறை `max_concurrent` அறிவிக்கும் இணைப்பை இலக்காகக் கொண்டால், அதற்கான ஒரே நேரத்தில் கோரிக்கைகள்** கணக்கு** ஒரு இணைப்பு செமாஃபோர் (கீ `qsconn:<connectionId>`) மூலம் வரிசைப்படுத்தப்படுகின்றன: அதிகப்படியான கோரிக்கைகள்** வரிசையில் காத்திருக்கவும்** கணக்கை நிரப்புவதற்கு பதிலாக. அது** தோல்வி-திறந்த** — அனுப்பக்கூடிய கோரிக்கையை நிராகரிப்பதை விட ஒரு நிறைவுற்ற வரிசை அல்லது காலக்கெடு ஸ்லாட் இல்லாமல் தொடர்கிறது. மாறவும்** அமைப்புகள் → மீள்தன்மை → ஒதுக்கீடு-ஒவ்வொரு இணைப்பிற்கும் பகிர்வு ஒத்திசைவு** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, இயல்புநிலை ஆன்). `max_concurrent` தொப்பி இல்லாமல் நடத்தை மாறாது.

> ஒதுக்கீடு-பங்கு ரூட்டிங் கேட் (`selectQuotaShareTarget`, DRR + P2C) தானே தோல்வியடைகிறது, மேலும் ஒற்றை-இணைப்புக் குளத்துடன் கூடிய அட்-கேப் இணைப்பு — மட்டுமே _deprioritizes_ அது கடின-வரம்புக்குட்படுத்த முடியாது, எனவே இந்த செமாஃபோர் தான் உண்மையில் வெள்ளத்தைக் கொண்டுள்ளது.

### காம்போ கூல்டவுன்-அறிவு மீண்டும் முயற்சிக்கவும்

ரவுண்ட்-ராபின், ஃப்யூஷன் மற்றும் பைப்லைன் (இயக்கப்படும் போது) தவிர ஒவ்வொரு காம்போ உத்திக்கும், ஒரு SHORT நிலையற்ற கூல்டவுனுக்கான 429 ஐ படிகமாக்கும் கோரிக்கை காத்திருக்கிறது மற்றும் 429 — திருப்பி அனுப்புவதற்கு பதிலாக மீண்டும் அனுப்புகிறது, இது ஜெமினி-கிளாஸ் TPM/RPM சாளரங்களை உள்ளடக்கியது (~-60s retgets மல்டி-60s) 2-மாடல் காம்போ ஒரு மாடலின் வீத வரம்பை எட்டுகிறது. `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) இல்** அமைப்புகள் → மீள்தன்மை** ; `COMBO_COOLDOWN_WAIT_*` env vars ஒரு மதிப்பு அங்கு சேமிக்கப்படும் வரை இயல்புநிலைகளை அமைக்கிறது. இது ஒருபோதும் `quota_exhausted` (நள்ளிரவு வரை பூட்டப்பட்டுள்ளது) அல்லது auth/not-found காரணங்களில் காத்திருக்காது. `comboTimeoutMs` தொகுப்புடன், அந்த காலக்கெடுவுக்கு முன் முடிக்க முடியாத காத்திருப்பு தொடங்காது (#18998): காம்போ `COMBO_TIMEOUT` 504 க்குப் பதிலாக அதன் முனையப் பதிலுடன் ஒரே நேரத்தில் பதிலளிக்கிறது.

மெதுவான இலக்கை நிராகரிக்கும் போது பூட்டு தீர்ந்த ஒரு இலக்கு ஏற்கனவே இலவசம், எனவே காம்போ மெதுவான ஒன்றிற்காகக் காத்திருப்பதற்குப் பதிலாக ஒரே நேரத்தில் கூடுதல் சுற்றுக்குத் தொடங்குகிறது. கூடுதல் சுற்று `maxAttempts` ஐ நோக்கி எண்ணப்படாது, ஆனால் அதன் அழைப்புகள் `maxGlobalAttempts` நோக்கி எண்ணப்படும். அது தோல்வியுற்றால், அடுத்த காத்திருப்பு, அது தொடங்கும் போது இன்னும் பூட்டப்பட்ட இலக்குகளுக்கானது, மேலும் அந்த காத்திருப்பு கணக்கிடப்படுகிறது. காத்திருப்பு அனுமதிக்கப்படாதபோது அல்லது `comboTimeoutMs` கடைசிச் சுற்றில் எடுத்ததை விட குறைவான நேரத்தை விட்டுவிட்டால் கூடுதல் சுற்று எதுவும் இல்லை.

ஒரு இணைப்பில் பொருத்தப்பட்ட நேட்டிவ்-கோடெக்ஸ் திருப்பத்திற்கான இந்த காத்திருப்பை ரவுண்ட்-ராபின் இன்னும் பயன்படுத்துகிறது.

ஒரு சேர்க்கை `config.comboCooldownWaitEnabled: false` உடன் விலகலாம். நேரடியான `false` மட்டுமே இந்த பகிரப்பட்ட காம்போ காத்திருப்புகளையும் (போஸ்ட்-டிஸ்பாட்ச் கூல்டவுன் மற்றும் ப்ரீ-டிஸ்பாட்ச் circuit-open/model-lock காத்திருப்பு) மற்றும் அவற்றின் காத்திருப்பு-பட்ஜெட் காலக்கெடு-தள நீட்டிப்புகளையும் முடக்குகிறது. விடுபட்ட அல்லது `true` உலகளாவிய கொள்கையைப் பாதுகாக்கிறது; `true` உலகளவில் முடக்கப்பட்ட காத்திருப்பை இயக்க முடியாது. ஒரு வெளிப்படையான `targetTimeoutMs` இன்னும் வெற்றி பெறுகிறது. இந்த விலகல் தனி நேட்டிவ்-கோடெக்ஸ் டர்ன்-பின் ப்ரீ-டிஸ்பாட்ச் காத்திருப்பை மாற்றாது.

அதே கேட், ப்ரீ-டிஸ்பாட்ச் கேஸை உள்ளடக்கியது (#16319): ஒரு காம்போவின் ஒவ்வொரு இலக்கும் எந்த முயற்சியும் செய்யப்படுவதற்கு முன்பு, அதன் மாதிரியானது குறுகிய தற்காலிக லாக் அவுட்டில் இருப்பதால், பூஜ்ஜிய-முயற்சி பாதையானது, குறிப்பு-குறைவான `503 ALL_TARGETS_SKIPPED` பதிலளிப்பதற்குப் பதிலாக, அதே உச்சவரம்புகளின் கீழ் லாக் அவுட்டை காத்திருக்கிறது மற்றும் மீண்டும் அனுப்புகிறது. காத்திருப்பு அனுமதிக்கப்படாத போது (உச்சவரம்பு, முயற்சி அல்லது பட்ஜெட் தீர்ந்துவிட்டது, அல்லது அம்சம் முடக்கப்பட்டது), ஆரம்ப நிலையற்ற பூட்டு காலாவதியிலிருந்து `retry_after` / `reset_at` கொண்டு செல்லும் முனையப் பதில் `429 rate_limit_error` க்கு மேம்படுத்தப்படுகிறது; ஒதுக்கீடு, அங்கீகாரம் மற்றும் காணப்படாத பூட்டுகள் குறிப்பு-குறைவான 503 ஐ வைத்திருக்கின்றன.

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

## 5. கோரிக்கை வரிசை அனுமதிக் கட்டுப்பாடு (v3.8.49 · issue #6593)

**வரம்பு**: உள்ளூர், ஒவ்வொரு வழங்குநர்+இணைப்புக்குமான வீத-வரம்பு வரிசை (`open-sse/services/rateLimitManager.ts`,
Bottleneck-ஐ அடிப்படையாகக் கொண்டது), மேலுள்ள மூன்று செயல்முறைகளுக்கும் ஒரு அடுக்கு கீழே உள்ளது.

**`maxWaitMs` வரிசைக் காத்திருப்பை வரம்பிடுகிறது; `executionMaxWaitMs` செயலாக்கத்தை வரம்பிடுகிறது.**
இவை இரண்டும் திட்டமிட்டு தனித்தனியாக வைக்கப்பட்டுள்ளன; ஒன்று மற்றொன்றுக்குள் செலுத்தப்படுவதில்லை.

`resilienceSettings.requestQueue.maxWaitMs` என்பது **வரிசைக் காத்திருப்பு நேர ஒதுக்கீடு**:
இது வழங்குநர் இடத்திற்காகக் காத்திருப்பதையும், பின்னர் QUEUED நிலையில் இருப்பதையும்
உள்ளடக்கும்; பணி QUEUED நிலையிலிருந்து வெளியேறி செயலாக்கத்தைத் தொடங்கும் தருணத்திலேயே
அதன் நேரங்காட்டி அழிக்கப்படும் (`rateLimitManager.ts`, `wrappedFn`). இந்த வரம்பை மீறும்
கோரிக்கை upstream-ஐ ஒருபோதும் சென்றடையாது. இயல்புநிலை 30000ms; இது
`src/lib/resilience/settings.ts`-இல் உள்ள `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
மூலம் வழங்கப்பட்டு,
`tests/unit/ratelimit-admission-control-6593.test.ts` மூலம் நிலைநிறுத்தப்பட்டுள்ளது;
எனவே இதை மாற்றினால், இந்தப் பத்தி கவனிக்கப்படாமல் காலாவதியாக இருப்பதற்குப் பதிலாக
அந்தச் சோதனை தோல்வியடையும்.

`resilienceSettings.requestQueue.executionMaxWaitMs` என்பதே Bottleneck-க்கு பணியின்
`expiration` ஆக வழங்கப்படுகிறது; அதன் நேரங்காட்டி அனுப்பப்பட்ட பிறகே தொடங்குகிறது. இது
தங்களுக்கென upstream நேரமுடிவு இல்லாத செயலாக்கிகளுக்கான இறுதிப் பாதுகாப்பாகும்; மேலும்
செயலாக்கியின் சொந்த fetch-தொடக்க நேரமுடிவு இதைவிட நீளமாக இருந்தால், இது அந்த அளவுக்கு
உயர்த்தப்படும். ஆகவே நலமாகச் செயல்பட்டுக்கொண்டிருக்கும் பதிலை இது இடைநிறுத்தாது.
இயல்புநிலை 600000ms (10 நிமி).

வரிசை நேர ஒதுக்கீட்டை `expiration`-க்குள் செலுத்தியதால்தான் முன்பு அதிகரிப்பில்லா
நுழைவாயில்கள் செயல்பாட்டின் நடுவே நிறுத்தப்பட்டன — முதல் bytes கிடைப்பதற்கு முன் அவை
நியாயமாகவே பல நிமிடங்கள் இயங்கக்கூடும் — இதனால்தான் expiration ஒன்று `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ஆக வெளிப்படுத்தப்படுகிறது; வரிசை நேர
ஒதுக்கீடு வரிசை-நேரமுடிவுக் குறியீட்டைக் கொண்டிருக்கும். இவற்றில் ஏதேனும் ஒன்றை
`RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (சூழல் மாறி) அல்லது
கட்டுப்பாட்டுப் பலகையில் (**அமைப்புகள் → மீட்சித்திறன்**) மேலெழுதலாம். இயல்பாக்கப்படும்போது
இரண்டும் 1ms–24h வரம்பிற்குள் கட்டுப்படுத்தப்படும்.

**இரண்டிற்குமான முன்னுரிமை:** சூழல் மாறி _இயல்புநிலையை_ மட்டுமே வழங்குகிறது.
`resilienceSettings.requestQueue`-இல் நிலைத்துச் சேமிக்கப்பட்ட மதிப்பு
(கட்டுப்பாட்டுப் பலகை / API திருத்தம், `key_value`-இல் சேமிக்கப்பட்டது) அதைவிட
முன்னுரிமை பெறும்; மேலும் ஒவ்வொரு இணைப்புக்குமான `rateLimitOverrides.maxWaitMs` /
`.executionMaxWaitMs` அதைவிட முன்னுரிமை பெறும். எனவே ஏற்கெனவே நிலைத்துச்
சேமிக்கப்பட்ட மதிப்புள்ள deployment-இல் சூழல் மாறியை அமைப்பது எதையும் மாற்றாது —
அதற்குப் பதிலாக நிலைத்துச் சேமிக்கப்பட்ட அமைப்பை அழிக்கவும் அல்லது புதுப்பிக்கவும்.

வரிசையில் தங்கும் காலம் `maxWaitMs` மூலம் வரம்பிடப்படுகிறது; கீழுள்ள
`maxQueueDepth`, ஒரே நேரத்தில் எத்தனை அழைப்பாளர்கள் வரிசையில் இருக்கலாம் என்பதை
வரம்பிடுகிறது.

**பதிலின் உடலில் குறிப்பிடப்படும் மறுமுயற்சிகள்: இடைவெளிக் கட்டுப்பாடு vs பூட்டல்.**
429 பதில் உடல் தனக்கான காத்திருப்பு நேரத்தைக் குறிப்பிடலாம்
(Gemini `RetryInfo.retryDelay`, "retry after Ns" உரை); இதை
`updateFromResponseBody` வாசிக்கிறது. இணைப்பின் `maxWaitMs`-க்குள் அடங்கும் காத்திருப்பு
இடைவெளிக் கட்டுப்பாடாகும்: அந்தக் காலத்திற்கு வரம்பி தனது கையிருப்பைக் காலியாக்கும்;
அது மீண்டும் நிரம்பியதும் வரிசையில் உள்ள அழைப்புகள் அனுப்பப்படும். `maxWaitMs`-ஐ விட
நீளமான காத்திருப்பை வரிசையால் காத்துக் கடக்க முடியாது — தீர்ந்துபோன தினசரி ஒதுக்கீட்டுக்கு
Gemini `retryDelay: "86399s"` என்று பதிலளிக்கிறது. மறுகட்டமைக்கப்பட்ட 429-இல்
(#16528) அனுப்பப்படும் `Retry-After`, அந்த நேரச் சாளரத்திற்கு மாற்றுவழி இயந்திரம்
மாதிரியைப் பூட்ட ஏற்கெனவே வழிவகுக்கிறது; ஆனால் அதற்காக வரம்பியையும் இடைநிறுத்துவது,
விசையை முன்கூட்டியே அடையும் எந்த அழைப்பையும் (உதாரணமாக, மீட்சித்திறன் மீட்டமைப்புக்குப்
பிறகு) முழு `maxWaitMs` காலத்திற்குத் தொடர்ந்து முடக்கிவிடும். அத்தகைய காத்திருப்பு,
வகைப்படுத்தப்பட்ட Google `RetryInfo` விவரத்திலிருந்து (`google_rpc_retry_info` மூலம்)
வரும்போதும், விசையின் வரம்பி ஏற்கெனவே மாதிரிக்கான வரம்பில் இருக்கும்போதும்
(`getLimiterKey`-ஐப் பார்க்கவும்), அந்த 429, அதற்குப் பதிலாக அந்த இணைப்பில் மாதிரிப்
பூட்டலாக மாறும் (`open-sse/services/rateLimitManager/bodyRetryPause.ts`-இல் உள்ள
`lockModelForLongBodyRetry`, அதிகபட்சம் 24h); வரம்பி இடைநிறுத்தப்படாமல் விடப்படும்.
அந்தப் பூட்டலின்போது கணக்குத் தேர்வு `isModelLocked()` வழியாகத் தவிர்க்கப்படும்;
இணைப்புடன் நிலையாகப் பிணைக்கப்பட்ட இலக்குகளுக்கான இணைவு முன்-அனுப்பல் வாயிலும்
அவ்வாறே தவிர்க்கும். ஒதுக்கீட்டுக் குடும்பம் ஒன்றுக்கு ஒரு வரம்பி கொண்ட antigravity-இல்,
அதன் மற்ற ஒதுக்கீட்டுப் பூட்டல்களைப் போலவே சரியான மாதிரியின் மீதே பூட்டு அமையும்.
ஒரு மாற்றுப்பெயர் அந்த மாதிரிக்குத் தீர்மானிக்கப்பட்டிருந்தால், வாடிக்கையாளர் கேட்ட பெயரும்
பூட்டப்படும்; ஏனெனில் அந்தச் சோதனைகள் கோரப்பட்ட பெயரைப் பயன்படுத்துகின்றன. அது
`lockExactModel` மூலம் துல்லியமாகப் பூட்டப்படுவதால், antigravity ஒதுக்கீட்டுக் குடும்பம்
அல்லது codex வரம்பைக் கடக்கும் மாற்றுப்பெயர் தனது சொந்தப் பெயரை ஒருபோதும் பூட்டாது.
உரைநடைக் குறிப்பு, வகைப்படுத்தப்படாத `retryDelay`, அல்லது முழு இணைப்பாலும் பகிரப்படும்
வரம்பி ஆகியவற்றில் இடைநிறுத்தம் தொடரும். 429 பாதை இப்போது மறுகட்டமைத்த வரம்பி
இடைநிறுத்தப்படும்போது, அந்த இடைநிறுத்தம் முடிவதற்கு முன்பே அழைப்பாளரின் மீதமுள்ள வரிசை
நேரம் முடிவடையுமானால், அவ்வளவு நேரம் காத்திருக்கச் செய்வதற்குப் பதிலாக வரிசை-நேரமுடிவுக்
குறியீட்டுடன் உடனடியாக நிராகரிக்கப்படும் (`checkLimiterPause`); பதிவுசெய்யப்பட்ட முடிவு,
Bottleneck தனது புதுப்பிப்பு நேரக்கணக்கைத் தொடங்கும் இடமான வரம்பி உருவாக்கப்படுவதற்கு
முன்பே நிலைநிறுத்தப்படுகிறது; கையிருப்பில் பின்னர் செய்யப்படும் எந்த மாற்றமும் அதை
மறந்துவிடும். இது `tests/unit/rate-limit-long-body-retry-lockout.test.ts` மற்றும்
`tests/unit/rate-limit-body-retry-pause.test.ts` ஆகியவற்றால் சோதிக்கப்படுகிறது.

**`maxQueueDepth` — விருப்பத் தேர்வான அனுமதி உச்சவரம்பு (புதியது).**
`resilienceSettings.requestQueue.maxQueueDepth`, ஒரு வழங்குநர்+இணைப்புக்காக ஒரே நேரத்தில்
எத்தனை கோரிக்கைகள் வரிசையில் (இன்னும் அனுப்பப்படாமல்) இருக்கலாம் என்பதை வரம்பிடுகிறது.
வரிசையில் ஏற்கெனவே `maxQueueDepth` கோரிக்கைகள் இருக்கும்போது, புதிய கோரிக்கை
`code: "RATE_LIMIT_QUEUE_FULL"` எனும் வகைப்படுத்தப்பட்ட பிழையுடன்
**`limiter.schedule()`-ஐ அடைவதற்கு முன்பே** விரைவாக நிராகரிக்கப்படும் — எனவே
நிராகரிப்புக்கான செலவு குறைவு; மேலும் அந்தக் கோரிக்கைக்கான எந்த downstream
prompt-compression / translation பணிக்கும் முன்பே இது நிகழும். இயல்புநிலை `0` =
முடக்கப்பட்டது; இது ஏற்கெனவே உள்ள வரம்பற்ற-வரிசை நடத்தையைப் பாதுகாக்கிறது;
வரம்பு 0–100000. `RATE_LIMIT_MAX_QUEUE_DEPTH` (சூழல் மாறி) அல்லது
`resilienceSettings.requestQueue.maxQueueDepth` (கட்டுப்பாட்டுப் பலகை/API திருத்தம்)
வழியாக மேலெழுதலாம்.

அனுமதிச் சோதனை தானே ஒரு தூய செயல்பாடு
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`); எனவே
உண்மையான Bottleneck வரம்பி இல்லாமலேயே அதை அலகுச் சோதனை செய்யலாம்.

> #6593-ஐத் தொடங்கிய RFC, `bypassCompressionOnRateLimit`
> கொடியையும் முன்மொழிந்தது. இந்த repo-இன்
> `open-sse/services/compression/` pipeline என்பது வெளிச்செல்லும் LLM கோரிக்கைக்கான
> prompt/context compression (`chatCore.ts`-இல்
> `resolveCompressionSettings`/`selectCompressionStrategy` தொகுதியைச் சுற்றியுள்ள பகுதி),
> உருவாக்கப்படும் 429 பதில்ப் பகுதிகளுக்கான HTTP response compression அல்ல — literal bypass
> கொடிக்கான பொருந்தும் code path எதுவும் இல்லை. மேலும், இந்த prompt-compression படி தற்போது
> கோரிக்கை pipeline-இல் `withRateLimit()`-க்கு _முன்பே_ இயங்குகிறது. ஆகவே, queue-full
> rejection ஏற்படும் போது அதைத் தவிர்க்கும் வகையில் மறுவரிசைப்படுத்துவது, இந்த issue-இன்
> scope-ஐ விடப் பெரிய தனி மாற்றமாகும்; CPU சேமிப்பு பலன், மறுவரிசைப்படுத்தலின்
> ஆபத்துக்கு மதிப்புள்ளதாக இருந்தால், அதை follow-up ஆகச் செய்யலாம் என்பதற்காக இது
> திட்டமிட்டே **இங்கு செயல்படுத்தப்படவில்லை**.

### Rate-Limit தானியக்கச் செயல்படுத்தல் பாதுகாப்பு வலை & இணைப்புப் பாதுகாப்பு (`rateLimitProtection`)

**தானியக்கச் செயல்படுத்தல் பாதுகாப்பு வலை** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, இயல்புநிலை `true`):
இயல்பாக, செயலில் உள்ள அனைத்து API-key provider இணைப்புகளுக்கும்
(`getProviderCategory(provider) === "apikey"`) OmniRoute rate-limit queue protection-ஐத்
தானாகச் செயல்படுத்துகிறது. இதனால் rate-sensitive upstream API keys-க்கான உள்வரும்
கோரிக்கைகள், upstream 429 பிழைகளாக ஒரே நேரத்தில் வெடிப்பதற்குப் பதிலாக, Bottleneck
வழியாக queue செய்யப்பட்டு throttle செய்யப்படும். இந்தப் பாதுகாப்பு வலையை
`RATE_LIMIT_AUTO_ENABLE` environment variable மூலம் மாற்றலாம் (`false`/`0`/`off`
முடக்கும்; `true`/`1`/`on` கட்டாயமாக இயக்கும்). இது சேமிக்கப்பட்ட dashboard அமைப்பை
(**அமைப்புகள் → மீள்திறன்** / `PATCH /api/resilience`) மீறி முன்னுரிமை பெறும்.

**ஒவ்வொரு இணைப்பிற்குமான `rateLimitProtection` இன் பொருள்:**
ஒவ்வொரு இணைப்பிற்குமான rate-limit protection, provider இணைப்புகளில் உள்ள
`rateLimitProtection` boolean field மூலம் கண்காணிக்கப்படுகிறது (SQLite-இல்
`rate_limit_protection` ஆகச் சேமிக்கப்படுகிறது):

- **வெளிப்படையாக இயக்கப்பட்டது (`rateLimitProtection === true`)**: provider category அல்லது auto-enable பாதுகாப்பு வலை இயக்கப்பட்டுள்ளதா என்பதைப் பொருட்படுத்தாமல், இந்த இணைப்பிற்கான rate-limit protection வெளிப்படையாக இயக்கப்படும்.
- **வெளிப்படையாக முடக்கப்பட்டது (`rateLimitProtection === false`)**: வெளிப்படையான protection-ஐ முடக்கும்; ஆனால் செயலில் உள்ள API-key இணைப்பை உலகளாவிய auto-enable பாதுகாப்பு வலையிலிருந்து விலக்காது. `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`)-இல், `false` மற்றும் `undefined` சமமானவையாகக் கருதப்படுகின்றன: `rateLimitProtection === true` மட்டுமே வெளிப்படையான override ஆகக் கருதப்படுகிறது. `rateLimitProtection` `false` ஆக இருந்தாலும் (அல்லது அமைக்கப்படாமல் இருந்தாலும்), செயலில் உள்ள API-key இணைப்பு auto-enable நிபந்தனைக்கு இன்னும் பொருந்தி, rate-limit protection-இன் கீழ் தொடரும்.
- **ஒவ்வொரு இணைப்பிற்குமான opt-out இல்லை**: மற்ற இணைப்புகளுக்கு auto-enable செயல்பாட்டில் இருக்கும் போதே, "இந்த ஒற்றை செயலில் உள்ள API-key இணைப்பு rate-limit queue protection இல்லாமல் இயங்க வேண்டும்" என்பதை operator தற்போது குறிப்பிட முடியாது. API-key இணைப்புகளை rate-limit queues இல்லாமல் முழுமையாக இயக்க, பாதுகாப்பு வலையை உலகளவில் முடக்க வேண்டும் (`RATE_LIMIT_AUTO_ENABLE=false` அல்லது `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**ஆதரிக்கப்படும் write paths:**

- **`POST /api/rate-limits`**: ஒரு இணைப்பிற்கான `rateLimitProtection`-ஐ மாற்றுவதற்கான ஆதரிக்கப்படும் management write path (`{ connectionId: string, enabled: boolean }`). இதை `enabled: true` உடன் அழைப்பது வெளிப்படையான protection-ஐ இயக்கும்; `enabled: false` உடன் அழைப்பது வெளிப்படையான protection-ஐ அகற்றும் (ஆனால் auto-enable இயக்கப்பட்டிருந்தால், செயலில் உள்ள API-key இணைப்புகள் உலகளாவிய பாதுகாப்பு வலையின் கீழ் தொடர்ந்து பாதுகாக்கப்படும்).
- **`PUT /api/providers/[id]`**: திட்டமிட்டே `rateLimitProtection`-ஐ ஏற்கவோ மாற்றவோாது (#11278). `PUT /api/providers/[id]` மூலம் provider இணைப்பு metadata-ஐப் புதுப்பிப்பது, சேமிக்கப்பட்ட rate-limit protection நிலையை ஒருபோதும் மாற்றாது.

---

## 6. ஸ்லோ-ஸ்ட்ரீம் த்ரோபுட் வாட்ச்டாக் (#9709)

விருப்பமான `resilienceSettings.streamRecovery.throughputWatchdog` கார்டு இன்னும் துகள்களை அனுப்பும் ஆனால் உள்ளமைக்கப்பட்ட பயனுள்ள-வெளியீட்டு விகிதத்திற்குக் கீழே உதவி வெளியீட்டை உருவாக்கும் அப்ஸ்ட்ரீமைக் கண்டறிகிறது. இது செயலற்ற காலக்கெடுவிலிருந்து வேண்டுமென்றே வேறுபட்டது: இதயத் துடிப்புகள் மற்றும் மெட்டாடேட்டா ஆகியவை டைமரை மீட்டமைக்கவில்லை, மேலும் முன்னேற்றமாகக் கருதப்படாது. இது கடினமான முயற்சி காலக்கெடுவிலிருந்து (#9153) வேறுபட்டது, இது வெளியீட்டுத் தரத்தைப் பொருட்படுத்தாமல் முழுமையான பாதுகாப்பு உச்சவரம்பாக உள்ளது.

வாட்ச்டாக் கலைக்கப்படுவதற்கு முன் ஒரு முழுமையான உருட்டல் சாளரத்தைத் தொடர்ந்து வெப்பமயமாதல் காலம் தேவைப்படுகிறது. இது அரட்டை நிறைவுகள் மற்றும் பதில்கள் API வெளியீட்டு நிகழ்வுகளிலிருந்து உரை டெல்டாக்களைக் கணக்கிடுகிறது (ஒரு பழமைவாத UTF-8 பைட் ப்ராக்ஸி), பயன்பாடு-மட்டும் மற்றும் வெற்று நிகழ்வுகளை புறக்கணிக்கிறது, மேலும் கருவி அழைப்பு அல்லது பகுத்தறிவு நிகழ்வுகள் விமானத்தில் இருக்கும்போது தீர்ப்பை இடைநிறுத்துகிறது. இது முன்னிருப்பாக முடக்கப்பட்டுள்ளது மற்றும் `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` உடன் இயக்கப்படலாம் (என்வி மதிப்பு இயல்புநிலை — ஐ சேமித்த `resilienceSettings.streamRecovery.throughputWatchdog.enabled` பூலியன் வெற்றியை மட்டுமே விதைக்கிறது; இந்த வழிகாட்டியின் மேலே உள்ள env-vs-டாஷ்போர்டு முன்னுரிமைக் குறிப்பைப் பார்க்கவும்); சாளரம், வார்ம்-அப், குறைந்தபட்ச வீதம் மற்றும் குறைந்தபட்ச அளவிடக்கூடிய வெளியீடு ஆகியவை சாதாரண பின்னடைவு-அமைப்புகள் இயல்பாக்கம் அடுக்கு மூலம் கட்டுப்படுத்தப்படுகின்றன.

இயக்கப்பட்டால், செயலில் உள்ள அப்ஸ்ட்ரீம் முயற்சிக்கு மட்டுமே கண்காணிப்பு நிறுத்தம் பயன்படுத்தப்படும். கிளையன்ட்-பார்க்கும் பைட்டுகளுக்கு முன், ஏற்கனவே இருக்கும் அதே கணக்கின் ஆரம்ப-மீட்பு பாதை முயற்சியை மீண்டும் திறக்கலாம். உறுதியளித்த பிறகு, ஸ்ட்ரீம் ஒருபோதும் கண்மூடித்தனமாக மீண்டும் இயக்கப்படாது; தற்போதுள்ள பாதுகாப்பான மிட்-ஸ்ட்ரீம் தொடர்ச்சி ஒப்பந்தம் மட்டுமே பின்னொட்டை தைக்க முடியும். இறுதிப்படுத்தல் ஒற்றை-ஷாட் ஆகும், எனவே பயன்பாட்டு கணக்கியல் மற்றும் செமாஃபோர் வெளியீடு நகல் செய்யப்படவில்லை.

---

## 7. மேல்நிலை நிலை மறுஅறிவிப்பு (தவறாகக் குறிப்பிடப்பட்ட quota பிழைகள்)

**வரம்பு:** தற்காலிக quota தீர்ந்துவிட்டதாகத் தவறான HTTP status-ஐத் தெரிவிக்கும் ஒரு மேல்நிலை gateway.

**நோக்கம்:** வகைப்படுத்துவதற்கு முன் தவறாக வழிநடத்தும் status-ஐச் சரிசெய்தல்; இதனால் கீழ்நிலை நுகர்வோர் (fallback engine, combo aggregation, client-facing response) தோல்வியின் உண்மையான retry செய்யக்கூடிய தன்மையைப் பார்க்கின்றனர்.

சில gateway-கள் TEMPORARY quota தீர்ந்துவிட்டதை retry செய்ய முடியாத HTTP
status மூலம் தெரிவிக்கின்றன. `agentrouter.org` நிலையான `429`-க்குப் பதிலாக,
Chinese body (`用户额度不足` / `额度不足`) உடன் `403` (சில நேரங்களில் `400`)
ஐத் திருப்பி அனுப்புகிறது. Claude Code போன்ற client-கள் `403`-ஐ நிரந்தரப்
பிழையாகக் கருதி session-ஐ நிறுத்துகின்றன; மேலும் திருத்தம் இல்லையெனில்
fallback engine இதை quota நிகழ்வாக அல்லாமல் `AUTH_ERROR` ஆக வகைப்படுத்தும்.

**செயலாக்கம்:**

- ரெஜிஸ்ட்ரி + மேட்சர்: `open-sse/config/upstreamStatusRestatement.ts` — ஒவ்வொரு வழங்குநருக்கும் விதிகளின் பட்டியல் (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` வழியாக பொருந்தும்.
- Call site: `open-sse/handlers/chatCore.ts`-இல் உள்ள
  `providerFailure:` block (சுமார் line 3654); `parseUpstreamError()` upstream
  response-ஐ error HTTP status (`!providerResponse.ok`) உடன் parse செய்த
  உடனேயே, எந்த classification இயங்குவதற்கும் முன் இது அழைக்கப்படுகிறது.
  ஆகவே ஒவ்வொரு downstream consumer-உம் திருத்தப்பட்ட status-ஐப் பார்க்கிறது.
  `200` SSE stream-க்குள் பதிக்கப்பட்ட errors தனியான, பின்னர் வரும்
  stream-parsing path-ஐப் பின்பற்றுகின்றன; அவை இன்று இந்த hook-ன்
  வரம்புக்குள் **வராது** — இது agentrouter-ன் misstatus-க்கு இன்னும்
  தேவையில்லாத, அறியப்பட்ட limitation ஆகும் (அது error HTTP status ஆக
  வெளிப்படுகிறது).
- Retry eligibility: `429` என்பது
  `RETRY_AFTER_ELIGIBLE_STATUSES`-இல்
  (`open-sse/services/combo/unavailableRetryGate.ts`) உள்ளது; எனவே restated
  error, செயலிழந்த `403` ஆக வெளிப்படுவதற்குப் பதிலாக உண்மையான retry window-ஐ
  கொண்டிருக்கும்.
- Synthetic `60s` `defaultRetryAfterMs`
  (`upstreamStatusRestatement.ts`) என்பது restated response
  **client**-க்கு தெரிவிப்பது மட்டுமே; அது connection-ன் உள்நிலைக்
  cooldown/lockout கால அளவு அல்ல — restated error-ஐ உண்மையில் கையாளும்
  mechanism-ஐப் பொறுத்து அது தனியாக நிர்ணயிக்கப்படுகிறது (Connection
  Cooldown-ன் அதிகரிக்கும் backoff, §2, API-key providers-க்கு base `3s`;
  அல்லது agentrouter போன்ற per-model-quota providers-க்கு Model Lockout,
  §3). Client-க்கு அறிவிக்கும் 60s window-வைக் காட்டிலும் router உள்நிலையில்
  மீண்டும் retry செய்யத் தகுதியானதாக மாறுவது விரைவாக இருக்கலாம் — இது
  நோக்கமுடைய headroom, bug அல்ல.

நிரந்தர errors (agentrouter-ன் `无权访问模型` — இந்த model-க்கு அணுகல் இல்லை)
ஒருபோதும் restate செய்யப்படாது: `textMarkers` பொருந்தினாலும்
`excludeMarkers` விதியைத் தடுக்கிறது; எனவே error தனது அசல் status-ஐத்
தக்கவைத்துக் கொண்டு, அது என்றென்றும் retry செய்யப்படாது. பொருந்தும் provider
classification rule
(`open-sse/config/providerErrorRules.ts`-இல் உள்ள
`agentrouter-model-access-denied`:
`reason: "auth_error"`, `scope: "model"`, அறிவிக்கப்பட்ட `6h` base cooldown)
`checkFallbackError` (`open-sse/services/accountFallback.ts`) மூலம் generic
apikey-category `FORBIDDEN` early-return-க்கு _முன்_ பரிசீலிக்கப்படுகிறது;
`honorsRuleLockScope(provider)`-ஐ அடிப்படையாகக் கொண்டு
(#10334 — தற்போது `providerErrorRules.ts`-இல் உள்ள
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist மூலம் agentrouter-க்கு மட்டும்
செயல்படுத்தப்படுகிறது). Rule-ன் அறிவிக்கப்பட்ட 6h cooldown
`fallbackResult.baseCooldownMs` ஆகப் பரவுகிறது; ஆனால் அது ஏற்கெனவே உள்ள
per-model-quota lockout path-க்கே
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`) செல்கிறது (#10334 காரணமாக cooldown source
மட்டுமே மாறியுள்ளது): இது operator-ன் `mlSettings.maxCooldownMs`-க்கு
(default `1_800_000ms` / 30min) குறைக்கப்படுகிறது; மற்ற ஒவ்வொரு model
lockout-ஐப் போலவே. மேலும் _persisted lockout reason_ முன்பே hardcode
செய்யப்பட்ட `"forbidden"` ஆகவே இருக்கும்; rule-ன் `"auth_error"` அல்ல —
cooldown duration மட்டுமே end-to-end மதிக்கப்படுகிறது, reason string அல்ல.
Connection தானாகவே active-ஆக இருக்கும்; அதே connection-இல் உள்ள sibling
models பாதிக்கப்படாது.

Restated quota errors (`额度不足`) production-இல் provider rule-ஐ
அடைகின்றன (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, தனியாக அறிவிக்கப்பட்ட cooldown இல்லை — persistence
layer-ன் scaled backoff default பயன்படுத்தப்படுகிறது). #10334 முதல்,
`ProviderErrorRuleMatch`-இல் உள்ள `scope` end-to-end நுகரப்படுகிறது; ஆனால்
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-இல் உள்ள providers-க்கு மட்டும்
(`providerErrorRules.ts` — இன்று `"agentrouter"` மட்டுமே,
`honorsRuleLockScope()` வழியாக கட்டுப்படுத்தப்படுகிறது). மற்ற எல்லா
providers-க்கும் `scope` தகவல் அளிப்பதாக மட்டுமே இருக்கும்; #10334-க்கு
முன்பிருந்ததைப் போலவே. `checkFallbackError`, பொருந்திய rule-ன் scope-ஐ
`fallbackResult.ruleScope` ஆக வெளிப்படுத்துகிறது;
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) என்பது `ruleScope` உண்மையில் connection-wide,
self-recovering signal ஆகப் பாதுகாப்பாக மதிக்கப்படுகிறதா என்பதை உறுதிசெய்யும்
பகிரப்பட்ட guard ஆகும் (scope `"connection"`, reason `quota_exhausted`,
`permanent` ஆக ஒருபோதும் இல்லை, `creditsExhausted` ஆக ஒருபோதும் இல்லை —
எதிர்காலத்தில் scope `"connection"`-ஐ permanent account state உடன்
இணைக்கும் rule-க்கு எதிரான பாதுகாப்பு). இதை இரண்டு consumers அழைக்கின்றன:

- **விடாமுயற்சி** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): பாஸ்த்ரூ வழங்குபவருக்குப் பதிலாக** ஒவ்வொரு மாதிரி** லாக்அவுட் கிளை (ஏஜென்ட்ரூட்டர் என்பது `passthroughModels: true` → `hasPerModelQuota()` ரிட்டர்ன்ஸ் `true`), இது ஒரு பொருந்தும்** தற்காலிக இணைப்பு குளிர்விப்பு** — `testStatus: "unavailable"` + `rateLimitedUntil`, ஒரு முனைய நிலை (`credits_exhausted`/`banned`/`expired`) — எனவே கைமுறை நற்சான்றிதழ் மீட்டமைப்பு தேவைப்படுவதற்குப் பதிலாக கூல்டவுன் செயலிழந்தவுடன் இணைப்பு தானாகவே மீட்டெடுக்கப்படும். `disableCooling: true` (#2997) உடனான இணைப்புகளுக்கு தவிர்க்கப்பட்டது: அந்த விலகல் ஒவ்வொரு மாதிரி லாக் அவுட்டையும் தவிர்க்கிறது, எனவே இணைப்பு திசைதிருப்பக்கூடியதாகவே இருக்கும் (கீழே உள்ள "ஒவ்வொரு-இணைப்பு குளிரூட்டும் விலகல்" ஐப் பார்க்கவும்).
- **ஒரே கோரிக்கை காம்போ ரூட்டிங்** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): அதே காவலர் நினைவகத்தில் உள்ள `exhaustedConnections` தொகுப்பில் இணைப்பைக் குறிக்கிறார், விசையிடப்பட்ட `${provider}:${connectionId}`. இது `exhaustedConnections` மீதமுள்ள ஒரே கோரிக்கை இலக்கை `if (provider && connectionId)` தவிர்க்கிறது `open-sse/services/combo/comboPredicates.ts` `getExhaustedTargetSkipReason()` —, `connectionId` `connectionId` `X-OmniRoute-Selected-Connection-Id` ஒருபோதும் தாக்காது. For that common case, the real protection against a remaining leg reusing the just-exhausted account is NOT this Set — it is the persistence layer above (the connection's `rateLimitedUntil` is now in the future) combined with this same guard suppressing `transientRateLimitedProviders` for the failure (see "Two-stage design" and the code comment on the `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for the provider's remaining legs, so credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) is honored normally and a remaining leg either picks a different, still-eligible agentrouter connection or fails with no credentials available — it does not force its way back onto the connection this branch just cooled down.

### இரண்டு-நிலை வடிவமைப்பு: status restatement, பின்னர் classification

Status restatement (`upstreamStatusRestatement.ts`) மற்றும் provider
classification rules (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ஆகியவை இரண்டும் provider id மற்றும் text markers-ஐ அடிப்படையாகக்
கொண்ட தனித்தனி registries ஆகும்; ஆனால் அவை வெவ்வேறு இடங்களில் இயங்கி வெவ்வேறு
நோக்கங்களுக்குச் சேவை செய்கின்றன: restatement, `chatCore.ts`-இல் HTTP status-ஐ
ஆரம்பத்திலேயே மாற்றுகிறது; classification rules, `checkFallbackError()`-க்குள்
(`open-sse/services/accountFallback.ts`) fallback `reason`-ஐத் தேர்ந்தெடுத்து,
`scope`-ஐ (`model` / `provider` / `connection`) lock செய்கின்றன.

`providerErrorRules.ts`-இல் உள்ள `FULL_TEXT_RULE_PROVIDERS` allowlist-ல்
பட்டியலிடப்பட்ட provider-களுக்கு மட்டுமே classification rules முழு error **text**-ஐப்
பார்க்கும் (உடலில் உள்ள `额度不足` போன்ற markers-ஐ match செய்ய இது தேவை) —
தற்போது `"agentrouter"` மட்டுமே உள்ளது. மற்ற ஒவ்வொரு **built-in catalog** provider-க்கும்,
`checkFallbackError`, `getProviderErrorRuleMatch`-க்கு structured error
(`{code, type}`) மட்டுமே வழங்குகிறது; header/status/code அடிப்படையிலான rules-க்கு இது
போதுமானது, ஆனால் body-text markers-ஐப் பார்க்க முடியாது. `resolveRuleMatchBody()`
helper இந்தத் தேர்வைச் செய்கிறது: allowlist-ல் உள்ள provider-களுக்கு முழு error text,
மற்றவற்றுக்கு structured error. ஒரு **built-in** provider-ஐ
`FULL_TEXT_RULE_PROVIDERS`-க்கு சேர்ப்பது, அந்த provider-க்கான வெளிப்படையான opt-in ஆகும் —
பட்டியலில் இல்லாத ஒவ்வொரு provider-க்கும் இயல்புநிலைப் பாதை byte-for-byte மாறாமல்
இருப்பதை உறுதி செய்வதற்காக இது உள்ளது.

ஒரு rule-ன் `scope` (`model` / `provider` / `connection`),
`FULL_TEXT_RULE_PROVIDERS`-இலிருந்து தனித்துவமான opt-in ஆகும்:
`checkFallbackError`, அதை `fallbackResult.ruleScope` ஆக மட்டுமே வெளிப்படுத்துகிறது;
மேலும் downstream consumers, அதே file-இல் உள்ள
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-ல் இருக்கும் provider-களுக்கு மட்டுமே,
அதை informational label-ஐத் தாண்டிய வேறு பயனுள்ளதாகக் கருதுகின்றன
(`honorsRuleLockScope()` வழியாக gate செய்யப்படுகிறது — இன்று `"agentrouter"` மட்டுமே).
ஒரு provider அந்த allowlist-ல் இருந்த பிறகு, `scope: "connection"` match உண்மையில்
எதைச் செய்கிறது என்பதற்கு மேலுள்ள "Restated quota errors" பகுதியைப் பார்க்கவும்.

**#11104 — operator-declared rules இரண்டு allowlist-களையும் bypass செய்கின்றன.**
ஒரு operator, இந்த file-ஐத் திருத்தாமல்,
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) வழியாக
runtime-இல் provider-ஒன்றுக்கான rule-ஐ அறிவிக்கலாம்.
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — **default**
behavior-ஐப் பாதுகாக்கும் நோக்கமுடைய built-in catalog rules-க்கான allowlist-கள் —
மூலம் operator rule-ஐ gate செய்வது, ஏற்கனவே அங்கு பட்டியலிடப்பட்டுள்ள provider-களைத்
தவிர மற்ற ஒவ்வொரு provider-க்கும் settings mechanism-ஐ செயலற்றதாக்கிவிடும்; ஏனெனில்
rule-ஐ அறிவிப்பதே operator-ன் வெளிப்படையான opt-in ஆகும்.
`resolveRuleMatchBody()` மற்றும் `honorsRuleLockScope()` இரண்டும் முதலில்
`hasOperatorRuleForProvider()`-ஐச் சரிபார்க்கின்றன: operator rule கொண்ட provider,
இரண்டு allowlist-களில் ஏதேனும் ஒன்றில் இருந்தாலும் இல்லாவிட்டாலும், raw error text-ஐப்
பெற்று, அதில் அறிவிக்கப்பட்ட `scope`-ஐ மதிக்கும்.

**Operator-declared rules** (`OperatorProviderErrorRule`): ஒவ்வொரு rule-க்கும்
விருப்பத்தேர்வான `status` மற்றும் விருப்பத்தேர்வான `match` (error text-இன்
case-insensitive plain substring; ஒருபோதும் RegExp அல்ல, எனவே ReDoS ஏற்படுத்த
முடியாது) இருக்கும்; இவற்றில் குறைந்தது ஒன்றை அது அமைக்க வேண்டும். இரண்டும்
அமைக்கப்பட்டிருந்தால் அவை AND நிபந்தனையாகப் பயன்படுத்தப்படும்; விடுபட்ட field
எதையும் match செய்யும். எனவே `{match: "insufficient_quota"}` அந்த code-ஐக் கொண்ட
எந்த status-ஐயும் match செய்யும். முதலில் match ஆகும் rule வெற்றி பெறும்.
`cooldownMs` அதிகபட்சம் 30 நாட்கள் வரை ஏற்கப்படும்; மொத்தம் அதிகபட்சம் 50 rules.

**அனைத்திற்குமான இயல்புநிலைகள்** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` மூலம் அமைக்கப்படும்): `{[provider]: {cooldownMs, scope?, reason?}}`
இதில் `cooldownMs` 1 நிமிடத்திலிருந்து 30 நாட்கள் வரை இருக்கலாம். எந்த operator விதியும், எந்த built-in catalog விதியும் பொருந்தாதபோது மட்டுமே இயல்புநிலை செயல்படும்; மேலும் 402, 403, 408, 429 மற்றும் 5xx பிழைகளுக்கு மட்டுமே பொருந்தும். Request-shape பிழைகள் (400, 404, 409, 413, 422) மற்றும் தனித்த 401 பிழைகள் அவற்றின் சொந்த கையாளுதலைத் தொடரும். வெளிப்படையான `reason` இல்லையெனில், `classifyError` செய்வது போலவே status-இலிருந்து reason பெறப்படும். இயல்புநிலையை அறிவிப்பது `hasOperatorRuleForProvider()`-க்கான operator விதியாகக் கணக்கிடப்படும்; ஆகவே அதன் `scope` (இயல்புநிலை `"connection"`) மதிக்கப்படும். இயல்புநிலையின் effective cooldown என்பது அதன் `cooldownMs` மற்றும் provider-ன் சொந்த retry hint (`Retry-After`, `x-ratelimit-reset` அல்லது body-இல் உள்ள reset hint; connection-cooldown அமைப்பில் "use upstream retry hints" இயக்கப்பட்டிருக்கும்போது engine மதிக்கும் அதே hint) ஆகியவற்றில் நீளமானதாக இருக்கும். எனவே, இயல்புநிலை குறுகிய upstream hint-ஐ நீட்டிக்கலாம்; ஆனால் உண்மையான reset-ஐ ஒருபோதும் குறைக்காது. வெளிப்படையான operator விதி அதன் சரியான `cooldownMs`-ஐத் தக்கவைக்கும். `markAccountUnavailable`-இல் உள்ள connection-cooldown guards எதையும் விதியோ இயல்புநிலையோ மீறாது: செயலிலுள்ள, நீளமான cooldown ஒருபோதும் குறைக்கப்படாது; terminal status ஒருபோதும் மேலெழுதப்படாது. `checkFallbackError`-இல் முன்கூட்டியே இயங்கும் built-in text detectors (credits exhausted, daily quota, account deactivated) அவற்றுக்குரிய சொற்றொடர்களுக்கு இன்னும் முன்னுரிமை பெறும்.

**அறியப்பட்ட இடைவெளி — `providerRuleRegistry` HTTP 400-க்கு ஒருபோதும் ஆலோசிக்கப்படாது.**
`checkFallbackError`-ன் `BAD_REQUEST` branch, status 400-ஐ முழுமையாக அதன் சொந்த pattern arrays (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` போன்றவை `accountFallback.ts`-இல்) மூலம் வகைப்படுத்தி, அதற்கு மேலுள்ள `configuredRule`/`getProviderErrorRuleMatch` branch-ஐ அடையும் முன்பே திரும்பிவிடுகிறது.
`status: 400` கொண்ட built-in catalog rule (அல்லது operator rule) syntax ரீதியாகச் செல்லுபடியாக இருந்தாலும் ஒருபோதும் செயல்படாது. இப்போது எந்த existing rule-மும் 400-ஐ இலக்காகக் கொள்ளவில்லை; ஆகவே production-இல் எதுவும் பாதிக்கப்படவில்லை — ஆனால் எதிர்கால 400 rule-க்கு முதலில் இந்த branch-ஐ மாற்ற வேண்டும். இது rule ஒன்றைச் சேர்ப்பதைவிடப் பெரிய மாற்றமாகும் (pattern-array நடத்தையை ஏற்கனவே சார்ந்திருக்கும் ஒவ்வொரு provider-க்கும் 400-ஐ மறுவகைப்படுத்தும்), மேலும் single-provider rule addition-ன் scope-க்கு அப்பாற்பட்டது.

### புதிய quota-misstating gateway-ஐச் சேர்த்தல்

1. `statusRestatementRegistry`-இல் (`open-sse/config/upstreamStatusRestatement.ts`) ஒரு rule array-ஐப் பதிவு செய்யவும். `textMarkers`-ஐ provider-specific ஆக வைத்திருக்கவும்; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) உடன் மோதக்கூடிய பொதுவான English சொற்றொடர்களை ஒருபோதும் மீண்டும் பயன்படுத்த வேண்டாம்.
2. சரியான lock scope-ஐத் தேர்வு செய்ய, classification rules-ஐ `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`)-இல் விருப்பமாகப் பதிவு செய்யலாம் (`connection` என்பது account-wide quota-க்கு, `model` என்பது per-model errors-க்கு). முழு error text தேவைப்படும் providers-க்கு மட்டுமே இந்தப் படி production-இல் செயல்படும் (body markers): அதே கோப்பில் `FULL_TEXT_RULE_PROVIDERS`-க்கு provider id-ஐச் சேர்க்கவும் — இல்லையெனில் `checkFallbackError`, structured `{code, type}` error-ஐ மட்டுமே rule-க்கு வழங்கும்; body-text rule live traffic-இல் ஒருபோதும் பொருந்தாது.
   `status`/`headers` அடிப்படையில் மட்டும் பொருந்தும் rules-க்கு (Opencode அல்லது Minimax rules போன்றவை) இந்த opt-in தேவையில்லை. தனியாக, rule `scope: "connection"` என அறிவித்து, உண்மையான connection-wide cooldown மற்றும் same-request combo skip வேண்டும் என்ற நோக்கம் இருந்தால் (தகவல் label மட்டும் அல்ல), அதே கோப்பில் `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-க்கு provider id-ஐச் சேர்க்கவும் — இதுவே `markAccountUnavailable()` (`src/sse/services/auth.ts`) மற்றும் `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`) ஆகியவற்றில் `isAgentrouterConnectionQuotaScope()`-போன்ற consumption-ஐக் கட்டுப்படுத்துகிறது; இது இல்லையெனில் `scope`, `fallbackResult.ruleScope` வழியாகத் தொடர்ந்து செல்லும், ஆனால் அதன்படி எதுவும் செயல்படாது.
3. `tests/unit/upstream-status-restatement.test.ts` மற்றும் `tests/unit/agentrouter-error-rules.test.ts` ஆகியவற்றைப் பின்பற்றி unit tests-ஐச் சேர்க்கவும் (not-permanent / not-creditsExhausted guards உட்பட; மேலும் provider-க்கு allowlist தேவைப்பட்டால், `resolveRuleMatchBody()` அந்த provider-க்கு மட்டுமே full text-ஐத் திருப்புகிறது என்பதை உறுதிப்படுத்தும் test-ஐச் சேர்க்கவும்).

`chatCore.ts`, `classifyError` அல்லது combo-வில் எந்த மாற்றமும் தேவையில்லை.

#### வெளியேற்ற-பக்கெட் பூட்டு (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ஓப்பன்கோடு குடும்பம்) இல் உள்ள வழங்குநர்கள் IP-பக்கெட்டு அப்ஸ்ட்ரீம் (ஓப்பன்கோட் இலவச அடுக்கு IP-பக்கெட்டு, கணக்கு-பக்கெட் அல்ல — பார்க்க #9611): ஒரு status-429 வகைப்படுத்தப்பட்ட `quota_exhausted`** அல்லது** `rate_limit_exceeded` கடைசியாக அறியப்பட்ட எக்ரெஸ் IP தோல்வியுற்ற இணைப்புடன் ஒத்துப்போகும் ஒவ்வொரு அனுமதிக்கப்பட்ட-குடும்ப இணைப்பையும் குளிர்விக்கும், சுழற்சிக்கு முன், N-1 உத்திரவாதம்-தோல்வியுற்ற அப்ஸ்ட்ரீம் அழைப்புகளைத் தவிர்த்து — முயற்சி செய்யலாம் ( #10460/#10525 போன்ற வடிவம்). `rate_limit_exceeded` வேண்டுமென்றே சேர்க்கப்பட்டுள்ளது: `markAccountUnavailable` பாதையில் ஓப்பன்கோட்-குறிப்பிட்ட விதிகள் ஒருபோதும் பொருந்தாது ( `checkFallbackError` க்கு headers/body வழங்கப்படவில்லை, `FULL_TEXT_RULE_PROVIDERS` இல் ஓப்பன்கோட் இல்லை), எனவே 429 சந்தா-ஒதுக்கீடு உரையை ("மாதாந்திர பயன்பாட்டு வரம்பை அடைந்தது") உள்ளடக்கிய ஒரு 429 `quota_exhausted` ஆனது உரையின்படி வகைப்படுத்தப்படுகிறது (`buildSubscriptionQuotaFallback`- `accountFallback.ts` கூல்டவுன்) `status_429` விதி எப்போதாவது — அடைவதற்கு முன்பு, ஒரு ஒதுக்கீடு-உரை இல்லாத 429 (வெற்று விகிதம் வரம்பு) `status_429` விதி வழியாக `rate_limit_exceeded` என வகைப்படுத்துகிறது மற்றும் IP குடும்பத்தை குளிர்விக்கிறது. அனுமதிக்கப்பட்ட வழங்குநருக்கு, IP-பக்கெட் செய்யப்பட்ட விகித வரம்பு என்பது தீர்ந்த ஒதுக்கீட்டின் அதே சமிக்ஞையாகும். நேர்மையான வரம்புகள்:

- **சிறந்த முயற்சி** : பூட்டு இணைப்பின் கடைசியாக அறியப்பட்ட `egress_ip` `proxy_logs` இலிருந்து தீர்க்கிறது (24h சாளரம், ஒத்திசைவானது, கேச் இல்லை). குளிர் கேச் (எக்ரஸ் IP ஒருபோதும் ஆய்வு செய்யப்படவில்லை) அல்லது வரிசை இல்லை → தோல்வி இணைப்பு கிளையால் இன்னும் குளிர்ச்சியடைகிறது (இன்றையதைப் போல பதிவுசெய்யப்பட்டுள்ளது), எந்த உடன்பிறப்பும் மட்டும் பூட்டப்படவில்லை.
- **டெர்மினல் இல்லை** : கூல்டவுன் என்பது புதுப்பிக்கும் ஒதுக்கீட்டு சாளரம் (`testStatus: "unavailable"`); ஒரு நிரந்தர நிலை என்பது IP-நிலை சமிக்ஞையிலிருந்து பெறப்படுவதில்லை. `disableCooling` இணைப்புகள் கிளையை முழுவதுமாக தவிர்க்கின்றன.
- **அனுமதிக்கப்பட்ட குடும்பத்திற்கான கிரானுலாரிட்டி மாற்றங்களைப் பூட்டு** : இது ஒரு ஸ்கோப் மாற்றம், உடன்பிறப்பு மேம்படுத்தல் மட்டுமல்ல. opencode என்பது ஒரு `passthroughModels` வழங்குநராகும், எனவே இந்தக் கிளைக்கு முன் ஒரு 429 ஒரு மாடல் லாக்அவுட்டை உருவாக்கியது; இது இப்போது ஒரு இணைப்பு கூல்டவுன் — உருவாக்குகிறது, இதில் உடன்பிறப்புகள் இல்லாமல் ஒரு ஒற்றை இணைப்பை இயக்கும் ஆபரேட்டர் உட்பட. ஓப்பன்கோட் விதி அட்டவணை ஏற்கனவே சரியானது (`scope: "connection"`, `providerErrorRules.ts`) கிரானுலாரிட்டி ஆகும், இது இதுவரை மதிக்கப்படவில்லை, ஏனெனில் opencode `HONORS_RULE_LOCK_SCOPE_PROVIDERS` இல் இல்லை. கிளையானது தோல்வியுற்ற இணைப்பின் கூல்டவுன் + `backoffLevel` ஐ எழுதுகிறது, இணைப்பு-நோக்கமுள்ள ஏஜென்ட்ரூட்டர் கிளையை பிரதிபலிக்கிறது, மேலும் — ஒவ்வொரு மாதிரி தொகுதியையும் கீழே உள்ள பொதுவான பாதையையும் அடைய முடியாது.
- **சேர்க்கை சேர்க்கப்பட்டுள்ளது** : ஏஜென்ட்ரூட்டர் கிளையைப் போலவே, ஸ்கோப் வேண்டுமென்றே `persistUnavailableState`/`isCombo` தரமிறக்கத்தை புறக்கணிக்கிறது, ஒரு காம்போ அழைப்பாளர் 429 க்கு பொருந்தும். ஒரு மாடல் லாக்அவுட் இந்த நோக்கத்தின் பலவீனமான வடிவம் அல்ல, அது தவறான அலகு: தீர்ந்துபோன IP பற்றி எதுவும் கூறவில்லை, எனவே காம்போ சுழற்சியானது ஒரு உடன்பிறந்தவருக்கு ஒரு உறுதியான தோல்வியுற்ற அழைப்பை எரித்துக்கொண்டே இருக்கும்.
- **உடன்பிறந்தவர்களின் பாதுகாப்பு** : ஒரு உடன்பிறப்பு ஏற்கனவே முனையம் (banned/credits_exhausted) அல்லது ஏற்கனவே நீண்ட கூல்டவுனில் உள்ளதை ஒருபோதும் மேலெழுத முடியாது.
- **பிரத்தியேக அனுமதிப்பட்டியல்** : `EGRESS_BUCKETED_LOCK_PROVIDERS` விரிவுபடுத்துவது ஒரு வெளிப்படையான உரிமையாளர் முடிவு; பொதுவான வயரிங் இல்லை (வடிவமைப்பு #10334/#10419). உடன்பிறப்பு வினவல், அதே அனுமதிப்பட்டியலை SQL எழுத்து வடிவமாக மீண்டும் கூறுவதை விட பிணைக்கிறது, எனவே அதை விரிவுபடுத்துவது ஒரு வரி மாற்றமாக இருக்கும்.
- **எக்ரஸ் IP சுழற்சி, இரு திசைகளும்** : தேடல் சாளரம் (24 மணிநேரம்) எக்ரஸ்-ஐபி கேச் TTL (5 நிமிடம்) விட மிகவும் அகலமானது, எனவே "கடைசியாக அறியப்பட்ட IP" என்பது வரலாறு, தற்போதைய நிலை அல்ல. இணைப்பின் ப்ராக்ஸி சாளரத்திற்குள் சுழற்றப்பட்டால், பூட்டு இருக்கலாம்** மிஸ்** ஒரு உண்மையான பகிரப்பட்ட IP (பதிவுசெய்யப்பட்ட IP புதியது, தீர்ந்துவிடாதது) — மற்றும் சமச்சீராக இருக்கலாம்** பின்னர் சுழன்ற ஒரு உடன்பிறப்பை குளிர்விக்கவும்** தீர்ந்த IP இலிருந்து. இரண்டாவது வழக்கு அந்த உடன்பிறப்புக்கு ஒரு கூல்டவுன் சாளரம் செலவாகும்; வரலாற்று அடிப்படையிலான தேடலின் சிறந்த முயற்சி வரம்புகள் இரண்டும் ஏற்றுக்கொள்ளப்படுகின்றன.
- **செலவு** : `proxy_logs` இன் இரண்டு எல்லைக்குட்பட்ட ஸ்கேன்கள் ( `idx_pl_timestamp` வழியாக சாளரத்தில் வடிகட்டப்பட்டது), 429 அதிர்வெண்ணில் மட்டுமே. புதிய குறியீடு இல்லை (இடம்பெயர்வு 134 YAGNI). மிதமான அளவிலான உண்மையான-போக்குவரத்து DB நகலில் அளவிடப்படுகிறது; ஒரு உயர்-செயல்திறன் நிகழ்வு ஒரே சாளரத்தில் விகிதாச்சாரத்தில் அதிக வரிசைகளைக் கொண்டுள்ளது.

---

## மற்ற மீள்தன்மை அம்சங்கள்

- **22 ரூட்டிங் உத்திகள்** (முன்னுரிமை, எடையிடப்பட்ட, ரவுண்ட்-ராபின், சூழல்-ரிலே, நிரப்பு-முதலில், p2c, சீரற்ற, குறைந்த-பயன்படுத்தப்பட்ட, செலவு-உகந்த, மீட்டமை-அறிவு, மீட்டமை-சாளரம், காலாவதி-முதலில், ஹெட்ரூம், ஒதுக்கீடு-வெயிட்டட், கண்டிப்பான-ரேண்டம் [AUTO-COMBO.md](../routing/AUTO-COMBO.md) ஆட்டோ, எல்.கே.ஜி.பி, சூழல்-உகந்த, கேச்-பியூஷன் பார்க்கவும்) —
- **ரீசெட்-அறிவு ரூட்டிங்** (v3.8.0) ஒதுக்கீட்டை மீட்டமைக்கும் நேரத்தின் மூலம் இணைப்புகளுக்கு — முன்னுரிமை அளிக்கிறது.
- **பின்னணி முறை சிதைவு** — ஒரு Responses API கோரிக்கையானது, அரட்டை நிறைவுகள் மூலம் செல்லும், `background: true` இழந்து, பதிவில் ஒரு எச்சரிக்கையுடன் ஒத்திசைவாக முடிவடைகிறது. Responses API நேரடியாகப் பயன்படுத்தும் வழங்குநர்கள் இன்னும் அதை ஆதரிக்கவில்லை: [சரிசெய்தல்](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) பார்க்கவும்.
- **டைனமிக் கருவி வரம்பு கண்டறிதல்** கருவி எண்ணிக்கை வரம்புகள் அடையும் போது — வழங்குநர்களை பின்வாங்குகிறது.
- **அவசர பின்னடைவு** — `OMNIROUTE_EMERGENCY_FALLBACK` ஆல் கட்டுப்படுத்தப்படுகிறது; ஆபரேட்டர்கள் மறுதொடக்கம் இல்லாமல் அம்சக் கொடிகள் பக்கத்திலிருந்து அதை மேலெழுதலாம். காம்போ இலக்குகள் மற்றும் தானியங்கு ஆய்வுகள் (டாஷ்போர்டு கணக்கு சோதனை, காம்போ லைவ் சோதனை, மதிப்பீடுகள்) அதை ஒருபோதும் எடுக்காது, எனவே சோதனையானது சோதனை செய்யப்பட்ட கணக்கின் சொந்த பிழையைப் புகாரளிக்கிறது.

---

## OmniRoute தன்னை அடைய முடியாத போது

வழங்குநர் சர்க்யூட் பிரேக்கர், இணைப்பு கூல்டவுன் மற்றும் மாடல் லாக்அவுட் அனைத்தும் நுழைவாயிலுக்குள் இயங்கும். கிளையன்ட் நுழைவாயிலை அடைய முடியாவிட்டால், அது இணைப்பு பிழையைப் பெறுகிறது. அந்த தோல்வியை OmniRoute தடுக்க முடியாது. மீண்டும் முயற்சிக்க வேண்டுமா மற்றும் எந்த செய்தியைக் காட்ட வேண்டும் என்பதை கிளையன்ட் தீர்மானிக்கிறார்.

OmniRoute வேகமாக தோல்வியடைகிறது மற்றும் தானியங்கி கிளையன்ட் பக்க வீழ்ச்சியை அனுப்பாது. கேட்வே செயலிழந்திருக்கும் போது நேரடியாக வழங்குநருக்கு கோரிக்கைகளை அனுப்புவது வரவு செலவு கணக்குகள், முக்கிய கொள்கைகள், பாதுகாப்புக் கோடுகள் மற்றும் கோரிக்கைப் பதிவுகளைத் தவிர்க்கும், மேலும் பயனரின் சொந்த வழங்குநர் கணக்கை முன்னறிவிப்பின்றி பில் செய்யும். OmniRoute இல்லாமல் கிளையண்டைப் பயன்படுத்த, அதை வெளிப்படையாக மாற்றவும்:

- `omniroute config disconnect claude` (அல்லது `codex`) வாடிக்கையாளரை அதன் சொந்த வழங்குநரிடம் சுட்டிக்காட்டுகிறது. இது கேட்வே நிறுத்தப்பட்ட நிலையில் வேலை செய்கிறது: இது கிளையண்டின் உள்ளமைவு கோப்பை மட்டும் திருத்துகிறது மற்றும் `<DATA_DIR>/backups/<tool>/` இல் காப்புப்பிரதிகளை மீண்டும் பயன்படுத்துகிறது.
- `omniroute config reconnect claude` (அல்லது `codex`) கிளையன்ட் இணைக்கப்பட்டிருக்கும் போது சேமித்த அமைப்புகளுடன் மீண்டும் OmniRoute க்கு சுட்டிக்காட்டுகிறது.

- `GET /api/health` அங்கீகாரம் இல்லாமல் உயிரோட்டத்தை சரிபார்க்கிறது.
- தரவுத்தளம் பதிலளிக்கிறதா என்பது உட்பட,`GET /api/health/ping` தயார்நிலையை சரிபார்க்கிறது.
- `GET /api/monitoring/health` அங்கீகரிக்கப்பட்ட அழைப்பாளர்களுக்கு ஒரு ஆழமான சுகாதார கண்ணோட்டத்தை வழங்குகிறது.
- கிளையண்டைத் தொடங்குவதற்கு முன்`omniroute launch <tool>` `/api/monitoring/health` ஆய்வு செய்கிறது. இது தானாகவே உள்ளூர் நுழைவாயிலைத் தொடங்கலாம். `--no-start` உடன், அணுக முடியாத நுழைவாயில் `GatewayUnreachable` மற்றும் வெளியேறும் குறியீடு `69` இல் விளைகிறது.

OmniRoute இலிருந்து கிளையண்டைத் துண்டிக்க, [கிளையன்ட் உள்ளமைவை](../guides/UNINSTALL.md#revert-client-configuration) மாற்றியமைக்கவும்.

---

## பிழைத்திருத்தம்

- எடையிடப்பட்ட சேர்க்கை `503 all_targets_cooling_down` எனப் பதிலளிக்கிறது (`Retry-After` அமைக்கப்பட்டிருக்கும், `diagnostics.excluded` ஒவ்வொரு இலக்கையும் `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` உடன் பட்டியலிடும்) → தொகுப்பு உள்ளமைக்கப்பட்டும் இணைக்கப்பட்டும் உள்ளது; ஒவ்வொரு இலக்கும் மீட்சித்திறன் நேரங்காட்டி ஒன்றால் மட்டும் விலக்கப்பட்டுள்ளது; `[COMBO] Weighted selection: every target excluded before dispatch — …` எச்சரிக்கை காரணங்களையும் மீதமுள்ள விநாடிகளையும் குறிப்பிடுகிறது. அதே சேர்க்கையிலிருந்து வரும் `404 no_executable_targets` என்பது எந்த மீட்சித்திறன் நேரங்காட்டியும் இதில் ஈடுபடவில்லை என்பதைக் குறிக்கிறது (இயக்குவதற்கு எதுவுமில்லை அல்லது ஒவ்வொரு கணக்கும் கிடைப்புத்தன்மைச் சோதனையில் தோல்வியடைந்தது). `targetResolution.ts`-இல் சேகரிக்கப்பட்ட விலக்கல்களிலிருந்து `open-sse/services/combo/pinRecovery.ts`-இல் உருவாக்கப்பட்டுள்ளது.
- ஒரு வழங்குநருக்கான எல்லா விசைகளும் தவிர்க்கப்பட்டன → சர்க்யூட் பிரேக்கர் நிலை மற்றும் ஒவ்வொரு இணைப்பின் `rateLimitedUntil`/`testStatus` ஆகிய இரண்டையும் சரிபார்க்கவும்.
- மீட்டமைப்புச் சாளரத்திற்குப் பிறகு வழங்குநர் நிரந்தரமாக விலக்கப்படுகிறார் → `getStatus()`/`canExecute()` என்பவற்றுக்குப் பதிலாக மூல `state`-ஐப் படிக்கும் நிரல் குறியீடு.
- ஒரு விசை தோல்வியடைகிறது, மற்றவை செயல்பட வேண்டும் → சர்க்யூட் பிரேக்கரைவிட இணைப்பு குளிர்விப்பு காலத்தை விரும்பவும்.
- ஒரே ஒரு மாதிரி மட்டும் தோல்வியடைகிறது → இணைப்பு குளிர்விப்பு காலத்தைவிட மாதிரிப் பூட்டலை விரும்பவும்.
- நிலை தானாகவே மீள வேண்டும், ஆனால் மீளவில்லை → எதிர்கால நேரமுத்திரை + காலாவதியான நிலையைப் புதுப்பிக்கும் வாசிப்புப் பாதை உள்ளதா எனச் சரிபார்க்கவும். நிரந்தர நிலைகளுக்குக் கைமுறை மாற்றங்கள் தேவை.

---

## மாதிரி கிடைக்காதது உறுதிசெய்யப்பட்டது

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` முன்னிருப்பாக முடக்கப்பட்டுள்ளது மற்றும் மறுதொடக்கம் இல்லாமல் இயக்கப்படலாம். இது நிலையான, ஒற்றை-விசை OpenAI இணைப்புகள் மற்றும் சரிபார்க்கக்கூடிய அப்ஸ்ட்ரீம் அரட்டை-நிறைவுகள் அல்லது பதில்களின் இறுதிப்புள்ளியுடன் இணக்கமான இணைப்புகளுக்குப் பொருந்தும். ஒரு வெளிப்படையான HTTP 404 அப்ஸ்ட்ரீமுக்கு அனுப்பப்பட்ட சரியான மாதிரியைக் கண்டறிய வேண்டும். 24 மணி நேரத்திற்குள் இரண்டு சுயாதீன கோரிக்கைகள் அந்த இணைப்பு, திருத்தம், இறுதிப்புள்ளி மற்றும் மாதிரி இல்லாததை உறுதிப்படுத்துகின்றன. இரண்டாவது கவனிப்புக்குப் பிறகு 30 நாட்களுக்குப் பிறகு உறுதிப்படுத்தல் காலாவதியாகிறது. அதே நோக்கத்திற்காக ஏற்றுக்கொள்ளப்பட்ட ஒரு வெற்றிகரமான பதில் அதை அழிக்கிறது, மேலும் நற்சான்றிதழ் அல்லது இறுதிப்புள்ளி மாற்றங்கள் புதுப்பிக்கப்பட்ட இணைப்பிற்கு புதிய திருத்தத்தை அளிக்கின்றன. ஆய்வுகள் இன்னும் மாதிரியை சரிபார்க்க முடியும், மேலும் அவற்றின் தோல்விகள் உறுதிப்படுத்தலுக்கு பங்களிக்காது.

ரூட்டிங் உறுதிசெய்யப்பட்ட இலக்குகளைத் தவிர்க்கிறது மற்றும் இன்னும் மற்றொரு இணைப்பை அல்லது காம்போ இலக்கைத் தேர்ந்தெடுக்கலாம். உறுதிப்படுத்தப்படாத காரணத்தால் எந்த இலக்கும் தகுதி பெறவில்லை என்றால், நேரடி அரட்டை `404 model_not_found` திரும்பும். காலாவதியானது வாடிக்கையாளர் எதிர்கொள்ளும் `Retry-After` ஒருபோதும் வழங்காது. பட்டியல் தெரிவுநிலை மற்றும் சாதாரண கூல்டவுன்கள் தனித்தனியாக நிர்வகிக்கப்படுகின்றன.

<a id="runtime-state--agent-quick-reference"></a>

## இயக்க நேர நிலை — முகவர் விரைவான குறிப்பு

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) இலிருந்து வார்த்தைகளால் நகர்த்தப்பட்டது, எனவே முகவர் வழிகாட்டி 40k சூழல் பட்ஜெட்டின் கீழ் இருக்கும். இது மேலே உள்ள பிரிவுகளின் சுருக்கப்பட்ட, முகவரை எதிர்கொள்ளும் காட்சியாகும்; எண்ணிடப்பட்ட பிரிவுகள் முழு குறிப்புகளாக இருக்கும்.

OmniRoute மூன்று தொடர்புடைய ஆனால் வேறுபட்ட தற்காலிக-தோல்வி வழிமுறைகளைக் கொண்டுள்ளது. ரூட்டிங் நடத்தை பிழைத்திருத்தம் செய்யும் போது அவற்றின் நோக்கத்தை தனித்தனியாக வைத்திருங்கள். ஒரே பார்வையில் வரைபடத்திற்கு [3-அடுக்கு பின்னடைவு வரைபடத்தைப்](../diagrams/exported/resilience-3layers.svg) பார்க்கவும் (ஆதாரம்: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ).

### வழங்குநர் சர்க்யூட் பிரேக்கர்

**நோக்கம்** : முழு வழங்குநர், எ.கா. `glm`, `openai`, `anthropic`.

**நோக்கம்** : upstream/service அளவில் மீண்டும் மீண்டும் தோல்வியடையும் ஒரு வழங்குநருக்கு போக்குவரத்தை அனுப்புவதை நிறுத்துங்கள், எனவே ஒரு ஆரோக்கியமற்ற வழங்குநர் ஒவ்வொரு கோரிக்கையையும் மெதுவாக்குவதில்லை.

**செயல்படுத்தல்** :

- முக்கிய வகுப்பு: `src/shared/utils/circuitBreaker.ts`
- அரட்டை gate/execution வயரிங்: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- இயக்க நேர நிலை API: `src/app/api/monitoring/health/route.ts`
- பகிரப்பட்ட ரேப்பர்கள்: `open-sse/services/accountFallback.ts`
- நிலைத்த நிலை அட்டவணை: `domain_circuit_breakers`

**மாநிலங்கள்** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: சாதாரண போக்குவரத்து அனுமதிக்கப்படுகிறது.
- `DEGRADED`: ஆரம்ப-எச்சரிக்கை இசைக்குழு — தோல்விகள் சீரழிவு வாசலைத் தாண்டிவிட்டன, ஆனால் பிரேக்கர் த்ரெஷோல்ட்டை இன்னும் கடக்கவில்லை; போக்குவரத்து இன்னும் ஓடுகிறது, டாஷ்போர்டுகள் எச்சரிக்கையைக் காட்டுகின்றன. சரியான இணைப்புச் சோதனை அல்லது புதிய தோல்வி இல்லாத அமைதியான சாளரம் அதை `CLOSED` க்கு வழங்கும் (`docs/architecture/RESILIENCE_GUIDE.md` சாளரம் உள்ளது).
- `OPEN`: வழங்குநர் தற்காலிகமாகத் தடுக்கப்பட்டார்; அழைப்பாளர்கள் ஒரு வழங்குநர்-சுற்று-திறந்த பதிலைப் பெறுவார்கள் அல்லது மற்றொரு இலக்குக்கு காம்போ ரூட்டிங் செல்கிறார்கள்.
- `HALF_OPEN`: ரீசெட் நேரம் முடிந்தது; விசாரணை கோரிக்கையை அனுமதிக்கவும். வெற்றி பிரேக்கரை மூடுகிறது, தோல்வி மீண்டும் திறக்கிறது.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). The whole-provider breaker runs on `circuitBreakerThreshold` / `circuitBreakerReset`:

| சுயவிவரம் | மணிக்கு குறைகிறது | (`circuitBreakerThreshold`) இல் திறக்கிறது | மீட்டமை (`circuitBreakerReset`) |
| -------- | ---------------: | ---------------------------------------: | ----------------------------: |
| OAuth    |              `5` |                                      `8` |                         `60s` |
| API விசை |              `7` |                                     `12` |                         `30s` |

ஒரு `local` சுயவிவரம் (`2` தோல்விகள் / `15s`) `PROVIDER_PROFILES` இல் உள்ளது, ஆனால் அது பிரேக்கரில் இணைக்கப்படவில்லை: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) `oauth` அல்லது `apikey` மட்டுமே ஏற்றுக்கொள்கிறது, மேலும் `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) அந்த இரண்டில் ஒன்றை வழங்குகிறது (பதிவு செய்யப்படாத வழங்குநர்கள் `apikey`).

`PROVIDER_PROFILES` மேலும் `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 நிமிடம்) மற்றும் `providerCooldownMs` (5/10/1 நிமிடம்) — OAuth/API key/local ஆகியவற்றை வரையறுக்கிறது, இங்கு உள்ளூர் மதிப்புகள் மேலே உள்ள அதே காரணத்திற்காக செயலற்றவை: இவை** தேர்ந்தெடுக்கப்பட்ட உலகளாவிய வழங்குநர் கூல்டவுனின் சாளர வாயில்** (`PROVIDER_COOLDOWN_ENABLED`, இயல்புநிலை ஆஃப்) — `open-sse/services/providerCooldownTracker.ts` இல் வழங்குநர்-நிலை உள்ளீடு `providerFailureWindowMs` க்குள் `providerFailureThreshold` தோல்விகளுக்குப் பிறகு குளிர்ச்சியாக மட்டுமே கணக்கிடப்படும், பின்னர் `providerCooldownMs` க்கு குளிர்ச்சியடையும். அவை NOT லைவ் பிரேக்கரின் நுழைவாயில்கள் — பிரேக்கர் நடத்தையை எதிர்பார்த்து அவற்றை டியூன் செய்யவில்லை. ஒவ்வொரு இயல்புநிலையும் `OMNIROUTE_PROVIDER_BREAKER_*` மற்றும் `OMNIROUTE_CIRCUIT_BREAKER_*` env vars மூலம் மீறக்கூடியது; இயக்க நேர-துல்லியமான குறிப்பு அட்டவணை `docs/architecture/RESILIENCE_GUIDE.md` இல் வாழ்கிறது.

வழங்குநர்-நிலை தோல்வி நிலைகள் மட்டுமே வழங்குநரின் பிரேக்கரைப் பயன்படுத்த வேண்டும்:

```ts
(408, 500, 502, 503, 504);
```

பெரும்பாலான `401`, `403`, அல்லது `429` கேஸ்கள் போன்ற சாதாரண account/key/model பிழைகளுக்கு முழு-வழங்குபவர் பிரேக்கரைப் பயன்படுத்த வேண்டாம். அவை பொதுவாக இணைப்பு கூல்டவுன் அல்லது மாடல் லாக்அவுட்டைச் சேர்ந்தவை. டெர்மினல் provider/account பிழையாக வகைப்படுத்தப்படாவிட்டால், பொதுவான API-விசை வழங்குநரான `403` மீட்டெடுக்கப்பட வேண்டும்.

பிரேக்கர் சோம்பேறி மீட்பு பயன்படுத்துகிறது, பின்னணி டைமர் அல்ல. `OPEN` காலாவதியாகும் போது, `getStatus()`, `canExecute()`, மற்றும் `getRetryAfterMs()` போன்ற வாசிப்புகள் மாநிலத்தை `HALF_OPEN` க்கு புதுப்பிக்கும், எனவே டாஷ்போர்டுகள் மற்றும் காம்போ கேண்டிடேட் பில்டர்கள் காலாவதியான வழங்குநரைத் தவிர்த்து விடுவதில்லை.

### இணைப்பு கூல்டவுன்

**நோக்கம்** : ஒரு வழங்குநர் connection/account/key.

**நோக்கம்** : ஒரு மோசமான key/account தற்காலிகமாகத் தவிர்க்கவும், அதே வழங்குநருக்கான பிற இணைப்புகள் கோரிக்கைகளைத் தொடர்ந்து வழங்க அனுமதிக்கும்.

**செயல்படுத்தல்** :

- Write/update பாதை: `src/sse/services/auth.ts::markAccountUnavailable()`
- கணக்கு selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- கூல்டவுன் கணக்கீடு: `open-sse/services/accountFallback.ts::checkFallbackError()`
- அமைப்புகள்: `src/lib/resilience/settings.ts`

வழங்குநர் இணைப்புகளில் முக்கியமான துறைகள்:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

கணக்கைத் தேர்ந்தெடுக்கும்போது, இணைப்பு தவிர்க்கப்பட்டது:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

கூல்டவுன்களும் சோம்பேறித்தனமானவை: `rateLimitedUntil` கடந்த காலத்தில் இருக்கும்போது, இணைப்பு மீண்டும் தகுதிபெறும். வெற்றிகரமான பயன்பாட்டில், `clearAccountError()` `testStatus`, `rateLimitedUntil`, பிழை புலங்கள் மற்றும் `backoffLevel` அழிக்கிறது.

இயல்புநிலை இணைப்பு கூல்டவுன் நடத்தை:

- OAuth அடிப்படை கூல்டவுன்: `5s`.
- ஏபிஐ-விசை அடிப்படை கூல்டவுன்: `3s`.
- API-key `429` அப்ஸ்ட்ரீம் மறுமுயற்சி குறிப்புகளை (`Retry-After`, ரீசெட் தலைப்புகள் அல்லது பாகுபடுத்தக்கூடிய ரீசெட் டெக்ஸ்ட்) கிடைக்கும் போது விரும்ப வேண்டும்.
- மீண்டும் மீண்டும் மீட்டெடுக்கக்கூடிய தோல்விகள் அதிவேக பின்னடைவைப் பயன்படுத்துகின்றன:

```ts
baseCooldownMs * 2 ** failureIndex;
```

ஆண்டி-இடி-ஹெர்ட் கார்டு ஒரே இணைப்பில் ஏற்படும் தோல்விகளை மீண்டும் மீண்டும் கூல்டவுனை நீட்டிப்பதிலிருந்தும் அல்லது `backoffLevel` இரட்டை அதிகரிப்பதிலிருந்தும் தடுக்கிறது.

டெர்மினல் நிலைகள் கூல்டவுன்கள் அல்ல. `banned`, `expired` (இது N வரம்பிற்குட்பட்ட `EXPIRED_RETRY_MAX` வழியாக மீண்டும் முயற்சித்த பிறகு மட்டுமே முனையமாக மாறும்), மற்றும் `credits_exhausted` credentials/settings மாற்றம் அல்லது ஒரு ஆபரேட்டர் அவற்றை மீட்டமைக்கும் வரை கிடைக்காமல் இருக்கும். நிலையற்ற கூல்டவுன் நிலையுடன் டெர்மினல் நிலைகளை மேலெழுத வேண்டாம்.

### மாதிரி லாக்அவுட்

**நோக்கம்** : வழங்குநர் + இணைப்பு + மாதிரி.

**நோக்கம்** : ஒரு மாடல் மட்டும் கிடைக்காதபோது அல்லது அந்த இணைப்பிற்கான ஒதுக்கீடு வரம்பிடப்பட்டிருக்கும் போது முழு இணைப்பையும் முடக்குவதைத் தவிர்க்கவும்.

எடுத்துக்காட்டுகள்:

- ஒரு மாதிரி ஒதுக்கீடு வழங்குநர்கள் `429` திரும்பப் பெறுகின்றனர்.
- காணாமல் போன ஒரு மாடலுக்கு `404` திருப்பி அனுப்பும் உள்ளூர் வழங்குநர்கள்.
- தேர்ந்தெடுக்கப்பட்ட Grok முறைகள் போன்ற வழங்குநர்-குறிப்பிட்ட mode/model அனுமதி தோல்விகள்.

மாடல் லாக்அவுட் `open-sse/services/accountFallback.ts` இல் வாழ்கிறது மற்றும் அதே இணைப்பு மற்ற மாடல்களுக்கு தொடர்ந்து சேவை செய்ய அனுமதிக்கிறது.

### பிழைத்திருத்த வழிகாட்டுதல்

- வழங்குநருக்கான அனைத்து விசைகளும் தவிர்க்கப்பட்டால், வழங்குநரின் பிரேக்கர் நிலை மற்றும் ஒவ்வொரு இணைப்பின் `rateLimitedUntil`/`testStatus` இரண்டையும் சரிபார்க்கவும்.
- மீட்டமைப்பு சாளரத்திற்குப் பிறகு வழங்குநர் நிரந்தரமாக விலக்கப்பட்டதாகத் தோன்றினால், குறியீடு `getStatus()`/`canExecute()` ஐப் பயன்படுத்துவதற்குப் பதிலாக raw `state` ஐப் படிக்கிறதா என்பதைச் சரிபார்க்கவும்.
- ஒரு வழங்குநர் விசை தோல்வியுற்றாலும், மற்றவை வேலை செய்ய வேண்டும் என்றால், வழங்குநர் பிரேக்கரை விட இணைப்பு கூல்டவுனை விரும்புங்கள்.
- ஒரே ஒரு மாடல் தோல்வியடைந்தால், இணைப்பு கூல்டவுனை விட மாடல் லாக்அவுட்டை விரும்புங்கள்.
- ஒரு மாநிலம் தன்னைத்தானே மீட்டெடுக்க வேண்டும் என்றால், அது எதிர்கால timestamp/reset காலக்கெடு மற்றும் காலாவதியான நிலையைப் புதுப்பிக்கும் படிக்கும் பாதையைக் கொண்டிருக்க வேண்டும். நிரந்தர நிலைகளுக்கு கைமுறை நற்சான்றிதழ் அல்லது கட்டமைப்பு மாற்றங்கள் தேவை.

---

## TLS கைரேகையிடல் & மறைநிலை

வழங்குநர்-குறிப்பிட்ட மறைநிலை (JA3/JA4, CCH, மறைத்தல்) தனியாக ஆவணப்படுத்தப்பட்டுள்ளது — `docs/security/STEALTH_GUIDE.md`-ஐப் பார்க்கவும் (git; `/docs`-இல் தொகுக்கப்படவில்லை).

---

## மீள்திறன் சோதனை (கட்டம் 8 · தொகுதி C)

மீள்திறன் தர்க்கத்திற்கான அலகுச் சோதனைகளுக்கு அப்பால், மூன்று சோதனைகள் உண்மையான
அழுத்தம்/தோல்வி நிலைமைகளின் கீழ் இயக்கச் சூழலைச் சோதிக்கின்றன (அனைத்தும் ஒருங்கிணைப்பு/இரவுநேரச் சோதனைகள் — எதுவும் PR-களைத் தடுக்காது):

| சோதனை          | என்ன                                                                                                                                                                                              | இயக்கம்                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| குழப்பம்         | போலி அப்ஸ்ட்ரீம் node உண்மையான தாமதம்/மீட்டமைப்பு/காலாவதி/503 ஆகியவற்றை உட்செலுத்துகிறது; சர்க்யூட் பிரேக்கர் திறந்து/மீள்வதையும், `checkFallbackError` 503-ஐ மீளக்கூடிய மாற்றுவழியாக வகைப்படுத்துவதையும் உறுதிப்படுத்துகிறது. | `RUN_CHAOS_INT=1 npm run test:chaos`      |
| ஹீப் வளர்ச்சி      | `--expose-gc`-இன் கீழ் ஒவ்வொரு `createSSEStream`-க்கும் ~500 ஸ்ட்ரீம்கள்; ஹீப் உச்சவரம்பைத் தாண்டி வளர்ந்தால் தோல்வியடையும் (OOM பாதுகாப்பு #3069).                                                                     | `npm run test:heap`                       |
| k6 நீடித்த சோதனை | `/api/monitoring/health`-க்கு எதிரான தொடர்ச்சியான சுமை; p95/பிழை வரம்புகள்.                                                                                                                           | `k6 run tests/load/k6-soak.js` (இரவுநேரம்) |

`.github/workflows/nightly-resilience.yml` (cron + dispatch) மூலம் ஒருங்கிணைக்கப்படுகிறது. இயல்புநிலை
`test:integration`-இல், chaos மற்றும் heap தாமாகவே தவிர்க்கப்படுகின்றன (`RUN_CHAOS_INT`/`--expose-gc` இல்லாமல்).

---

## மேலும் பார்க்கவும்

- [கட்டமைப்பு வழிகாட்டி](./ARCHITECTURE.md) — கணினிக் கட்டமைப்பும் உள்செயல்பாடுகளும்
- [பயனர் வழிகாட்டி](../guides/USER_GUIDE.md) — வழங்குநர்கள், சேர்க்கைகள், CLI ஒருங்கிணைப்பு
- [தானியக்கச் சேர்க்கை இயந்திரம்](../routing/AUTO-COMBO.md) — 16-காரணி மதிப்பீடு, பயன்முறைத் தொகுப்புகள்
