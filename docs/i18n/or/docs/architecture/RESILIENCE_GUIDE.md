# Resilience Guide (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ର ତିନୋଟି ପୃଥକ କିନ୍ତୁ ସମ୍ବନ୍ଧୀୟ ସ୍ଥିରତା ପ୍ରଣାଳୀ ଅଛି। ପ୍ରତ୍ୟେକର ଭିନ୍ନ ପରିସର ଏବଂ ଉଦ୍ଦେଶ୍ୟ ଅଛି। ରାଉଟିଙ୍ଗ ଆଚରଣ ତ୍ରୁଟି ନିବାରଣ କରିବା ସମୟରେ ସେମାନଙ୍କୁ ପୃଥକ ରଖନ୍ତୁ।

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ଉତ୍ସ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **ସ୍ଥିରତା ଟୋଗଲ୍ ପାଇଁ Env-vs-dashboard ପ୍ରାଥମିକତା।** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ପରିବେଶରୁ ବିହନଯୁକ୍ତ ଅପ୍ଟ-ଇନ୍ ସ୍ଥିରତା ଟୋଗଲ୍ କେବଳ _ ଡିଫଲ୍ଟ_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) ଯୋଗାଏ। `resilienceSettings` (ଡ୍ୟାସବୋର୍ଡ → ରେ ଏକ ବୁଲିଅନ୍ ରହିଲା।** ସେଟିଂସମୂହ → ସ୍ଥିରତା।** / `PATCH /api/resilience`, `key_value` ରେ ଗଚ୍ଛିତ) env ମୂଲ୍ୟ ଉପରେ ଜିତେ: ଯେତେବେଳେ ବି ବିଦ୍ୟମାନ ଥାଏ, ସାଧାରଣକରଣ (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ସଂରକ୍ଷିତ ବୁଲିଅନ୍ ରଖେ। ଏପରି ଏକ env var କୁ `true` କୁ ଏକ ନିୟୋଜନରେ ସେଟ କରିବା ଯେଉଁଠାରେ ଡ୍ୟାସବୋର୍ଡ `false` ପୂର୍ବରୁ ସଞ୍ଚୟ କରିସାରିଛି ତେଣୁ — ଟୋଗଲକୁ ଫ୍ଲିପ୍ କରୁଥିବା କିଛି ପରିବର୍ତ୍ତନ କରେ ନାହିଁ।** ସେଟିଂସମୂହ → ସ୍ଥିରତା।** (କିମ୍ବା ସଂରକ୍ଷିତ କ୍ଷେତ୍ରକୁ ସଫା କରନ୍ତୁ) ଏହା ପରିବର୍ତ୍ତେ।

## 1। ପ୍ରଦାନକାରୀ ସର୍କିଟ ବ୍ରେକର୍।

**ପରିସର:** ସମଗ୍ର ପ୍ରଦାନକାରୀ (ଯଥା, `glm`, `openai`, `anthropic`)।

**ଉଦ୍ଦେଶ୍ୟ:** ଏକ ପ୍ରଦାନକାରୀଙ୍କୁ ଟ୍ରାଫିକ୍ ପଠାଇବା ବନ୍ଦ କର ଯାହାକି upstream/service ସ୍ତରରେ ବାରମ୍ବାର ବିଫଳ ହେଉଛି।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- ମୂଳ ଶ୍ରେଣୀ: `src/shared/utils/circuitBreaker.ts`
- ତାର: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- ସ୍ଥିତି API: `GET /api/monitoring/health`
- API ପୁନ et ସେଟ୍ କରନ୍ତୁ: `POST /api/resilience/reset`
- ରାପର୍ସ: `open-sse/services/accountFallback.ts`
- DB ସାରଣୀ: `domain_circuit_breakers`

**ରାଜ୍ୟଗୁଡିକ:**

- `CLOSED` — ସାଧାରଣ ଟ୍ରାଫିକ୍ ଅନୁମତିପ୍ରାପ୍ତ।
- `DEGRADED` — ଟ୍ରାଫିକ୍ ଏପର୍ଯ୍ୟନ୍ତ ଅନୁମତିପ୍ରାପ୍ତ, କିନ୍ତୁ ଉନ୍ନତ ପ୍ରଦାନକାରୀ ବିଫଳତା ଟ୍ରାକ୍ କରାଯାଉଛି; ଯଥେଷ୍ଟ ସଫଳତା ଉପରେ, ଏକ ବ valid ଧ ସଂଯୋଗ ପରୀକ୍ଷଣରେ, କିମ୍ବା ଶେଷ ବିଫଳତା ପାଇଁ ଦୀର୍ଘତମ `OPEN` ଧରିବା ପରେ (ଏହାର `cooldownByKind` ମୂଲ୍ୟ, ଅନ୍ୟ `resetTimeout`, × `maxBackoffMultiplier`, ଅତି କମରେ ଗୋଟିଏ କୁଲଡାଉନ୍) `CLOSED` କୁ ଫେରିଯାଏ।
- `OPEN` — ପ୍ରଦାନକାରୀ ଅସ୍ଥାୟୀ ଭାବରେ ଅବରୋଧିତ; କମ୍ବୋ ରାଉଟିଙ୍ଗ୍ ଏହାକୁ ଛାଡିଦିଏ।
- `HALF_OPEN` — ପୁନ res ସେଟ୍ ସମୟ ସମାପ୍ତ ହେଲା; ଅନୁସନ୍ଧାନ ଅନୁରୋଧ ଅନୁମୋଦିତ।

**ବିନ୍ୟାସଯୋଗ୍ୟ ଡିଫଲ୍ଟଗୁଡିକ (`open-sse/config/constants.ts`, ଡ୍ୟାସବୋର୍ଡ → ସେଟିଂସମୂହ → ସ୍ଥିରତା ରେ ପ୍ରକାଶିତ):**

| କ୍ଲାସ୍   | ଡିଗ୍ରେଡ୍ ହୋଇଛି | ରେ ଖୋଲିବ।  | ସମୟ ସମାପ୍ତ କରନ୍ତୁ। |
| ------ | ---------- | --------- | --------------- |
| OAuth  | 5 ବିଫଳତା।   | 8 ବିଫଳତା।  | 60s             |
| API- କି | 7 ବିଫଳତା।   | 12 ବିଫଳତା। | 30s             |

ଯେତେବେଳେ ଏକ ପ୍ରଦାନକାରୀ `DEGRADED` ପ୍ରବେଶ କରେ`degradationThreshold` ନିୟନ୍ତ୍ରଣ କରେ; `failureThreshold` ଯେତେବେଳେ ଖୋଲିବ ଏବଂ ଏହାକୁ ଛାଡିଦିଆଯାଏ। `PROVIDER_PROFILES.local` (2 ବିଫଳତା / 15s) `open-sse/config/constants.ts` ରେ ବ୍ୟାଖ୍ୟା କରାଯାଇଛି କିନ୍ତୁ** ଏପର୍ଯ୍ୟନ୍ତ ତାରଯୁକ୍ତ ନୁହେଁ।** : `getProviderCategory()` କେବଳ `oauth` କିମ୍ବା `apikey` ରିଟର୍ନ କରେ, ତେଣୁ ସ୍ଥାନୀୟ ପ୍ରଦାନକାରୀମାନେ OAuth କିମ୍ବା API- କି ପ୍ରୋଫାଇଲ୍ ବ୍ୟବହାର କରନ୍ତି।

**ଟ୍ରିପ୍ କୋଡ୍:** କେବଳ ପ୍ରଦାନକାରୀ ସ୍ତରର ସ୍ଥିତି `[408, 500, 502, 503, 504]`। ଖାତା ସ୍ତରୀୟ ତ୍ରୁଟି ପାଇଁ NOT ଯାତ୍ରା କରନ୍ତୁ (ଅଧିକାଂଶ 401/403/429 — ସେଗୁଡ଼ିକ କୁଲଡାଉନ୍ କିମ୍ବା ଲକଆଉଟ୍ ଅଟେ)।

**ଅଳସୁଆ ପୁନରୁଦ୍ଧାର:** ଯେତେବେଳେ `OPEN` ପୂର୍ଣ୍ଣ ହୁଏ, `getStatus()`, `canExecute()`, `getRetryAfterMs()` ସ୍ଥିତିକୁ `HALF_OPEN` କୁ ସତେଜ କରେ। ସମାନ ପ read ଼ା (ଏବଂ ପରବର୍ତ୍ତୀ ବିଫଳତା) ଏକ stale `DEGRADED` `CLOSED` କୁ ଫେରାଇଦିଏ। କ background ଣସି ପୃଷ୍ଠଭୂମି ଟାଇମର୍ ଆବଶ୍ୟକ ନାହିଁ।

---

### ଅପ୍ଟ-ଇନ୍ ଗ୍ଲୋବାଲ୍ ପ୍ରଦାନକାରୀ କୁଲଡାଉନ୍ (ୱିଣ୍ଡୋ ଗେଟ୍)

ଏକ ଚତୁର୍ଥ,** ଅପ୍ଟ-ଇନ୍** ସ୍ତର (`PROVIDER_COOLDOWN_ENABLED`, ଡିଫଲ୍ଟ।** ବନ୍ଦ** ) `open-sse/services/providerCooldownTracker.ts` ରେ ବିଫଳ ପ୍ରଦାନକାରୀମାନଙ୍କର ଏକ କ୍ରସ୍-ଅନୁରୋଧ ମେମୋରୀ ରଖେ, କମ୍ବୋ ଟାର୍ଗେଟ୍ ରେଜୋଲୁସନ ଦ୍ୱାରା ପରାମର୍ଶ କରାଯାଏ ତେଣୁ କ୍ରମାଗତ କମ୍ବୋ ଅନୁରୋଧ ଏକ ପ୍ରଦାନକାରୀଙ୍କୁ ପୁନ walking ଚାଲିବା ବନ୍ଦ କରେ ଯାହା କେବଳ ବିଫଳ ହେଲା। ପ୍ରଦାନକାରୀ ସ୍ତରର ପ୍ରବେଶଗୁଡ଼ିକ `PROVIDER_PROFILES` ୱିଣ୍ଡୋ ଗେଟ୍ କୁ ସମ୍ମାନ କରେ:

| ପ୍ରୋଫାଇଲ୍ | (`providerFailureThreshold`) ପରେ ଯାତ୍ରା | ଭିତରେ (`providerFailureWindowMs`) | (`providerCooldownMs`) ପାଇଁ ଥଣ୍ଡା। |
| ------- | -------------------------------------: | -------------------------------: | -------------------------------: |
| OAuth   |                                   `10` |                          `15min` |                           `5min` |
| API କି   |                                   `15` |                          `30min` |                          `10min` |

ପ୍ରଦାନକାରୀ ସୀମା ତଳେ।** ନୁହେଁ** ଥଣ୍ଡା ବୋଲି ବିବେଚନା କରାଯାଏ; ଏକ ସଫଳତା ୱିଣ୍ଡୋ ସଫା କରେ। ସଂଯୋଗ ସ୍ତରୀୟ ଏଣ୍ଟ୍ରିଗୁଡିକ (`provider:connectionId`) ଏହା ପରିବର୍ତ୍ତେ ଏକ୍ସପୋନ୍ସେନାଲ୍ `minRetryCooldownMs → maxRetryCooldownMs` ବ୍ୟାକଅଫ୍ ରଖେ। ନବଲିଖନ: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}` ରେଗ୍ରେସନ୍ ଗାର୍ଡ: `tests/unit/provider-cooldown-window-gate.test.ts`

## 2। ସଂଯୋଗ କୁଲଡାଉନ୍।

**ପରିସର:** ଏକକ ପ୍ରଦାନକାରୀ connection/account/key.

**ଉଦ୍ଦେଶ୍ୟ:** ସମାନ ପ୍ରଦାନକାରୀ ପାଇଁ ଅନ୍ୟ ସଂଯୋଗଗୁଡ଼ିକ ସେବା ଜାରି ରଖିବାବେଳେ ଗୋଟିଏ ଖରାପ ଚାବିକୁ ଏଡ଼ାଇଦିଅ।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- ମାର୍କ ଉପଲବ୍ଧ ନାହିଁ: `src/sse/services/auth.ts::markAccountUnavailable()`
- ଚୟନ: ସମାନ ଫାଇଲରେ `getProviderCredentials*`
- କୁଲଡାଉନ୍ କାଲ୍କ: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ସେଟିଂସମୂହ: `src/lib/resilience/settings.ts`

**ସଂଯୋଗ ପ୍ରତି କ୍ଷେତ୍ରଗୁଡିକ:**

- କୁଲଡାଉନ୍ ସମାପ୍ତ ନହେବା ପର୍ଯ୍ୟନ୍ତ `rateLimitedUntil` — ଟାଇମଷ୍ଟ୍ୟାମ୍ପ।
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ଏକ୍ସପୋନ୍ସନାଲ ବ୍ୟାକଅଫ୍ କାଉଣ୍ଟର।

**ଡିଫଲ୍ଟ କୁଲଡାଉନ୍:**

- OAuth ଆଧାର: 5s
- API- କି ଆଧାର: 3s
- API- କି 429: ଅପଷ୍ଟ୍ରିମ `Retry-After` /reset headers/parseable ପୁନ res ସେଟ୍ ପାଠ୍ୟକୁ ପସନ୍ଦ କରେ।
- ବ୍ୟାକଅଫ୍: `baseCooldownMs * 2 ** failureIndex`

**ପ୍ରତି-ପ୍ରଦାନକାରୀ ବିଳମ୍ବ ପୁନ ry ଚେଷ୍ଟା କରନ୍ତୁ।** ପ୍ରଦାନକାରୀ ସବିଶେଷ ପୃଷ୍ଠାରେ a** ବିଳମ୍ବ ଚେଷ୍ଟା କରନ୍ତୁ।** ଚୟନ କରନ୍ତୁ (ଅଟୋ, 1s ପର୍ଯ୍ୟନ୍ତ 15s)। ଏହା `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, `PATCH /api/resilience` ମାଧ୍ୟମରେ) ସଞ୍ଚୟ କରେ। ଯେତେବେଳେ ଏକ ରେଟ୍-ସୀମା ତ୍ରୁଟି କ up ଣସି ଅପଷ୍ଟ୍ରିମ୍ ପୁନ ry ଚେଷ୍ଟା କରେ ନାହିଁ, ସେହି ମୂଲ୍ୟ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ମାପାଯାଇଥିବା ବ୍ୟାକଅଫ୍ କୁ ବଦଳାଇଥାଏ ଏବଂ `backoffLevel` କୁ 0 (`open-sse/services/rotationConfig.ts::overrideFor`) କୁ ପୁନ ets ସେଟ୍ କରେ। ଏକ ହାର-ସୀମିତ ତ୍ରୁଟି ପାଇଁ ପ୍ରାଧାନ୍ୟତା, ସର୍ବୋଚ୍ଚ: ଅପଷ୍ଟ୍ରିମ୍ ପୁନ ry ଚେଷ୍ଟା, ତାପରେ ପ୍ରତି-ସଂଯୋଗ `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, ତାପରେ ପ୍ରତି-ପ୍ରଦାନକାରୀ ପୁନର୍ବାର ବିଳମ୍ବ, ତାପରେ env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, ତାପରେ ମାପାଯାଇଥିବା ବ୍ୟାକଅଫ୍। ଅଟୋ ଫିଲ୍ଡ ଅପସାରଣ କରେ। ଏହା କେବଳ ହାର-ସୀମା କାରଣ ଉପରେ ପ୍ରଭାବ ପକାଇଥାଏ, ଟର୍ମିନାଲ୍ କଦାପି ନୁହେଁ।

**ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଆଭ୍ୟନ୍ତରୀଣ `Retry-After` ଛାତ।** ଏକ ବ al କଳ୍ପିକ `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (ଇଣ୍ଟିଜର୍, 1–2592000, `PATCH /api/resilience`, ଡିଫଲ୍ଟ ଭାବରେ ଖାଲି) ଏକ NEW ଆଭ୍ୟନ୍ତରୀଣ ଅପେକ୍ଷାକୁ ସୀମିତ କରେ ଯାହା ଅପଷ୍ଟ୍ରିମ୍ `Retry-After` ହେଡର୍ ରୁ ଆସେ: `checkFallbackError()` ରେ connection/model କୁଲଡାଉନ୍, ଷ୍ଟ୍ରିମିଂ ଏବଂ ଅଣ-ଷ୍ଟ୍ରିମିଂ ତ୍ରୁଟି ପଥ (`internalRetryAfterMs`), ଚାବି-ସ୍ୱାସ୍ଥ୍ୟ ବିରତି ଏବଂ Codex ଘୂର୍ଣ୍ଣନ କୁଲଡାଉନ୍ ଦ୍ୱାରା ପ read ାଯାଇଥିବା ଆଭ୍ୟନ୍ତରୀଣ ଅପେକ୍ଷା। ଏହା `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) ଭାବରେ ପ୍ରଭାବଶାଳୀ ପ୍ରୋଫାଇଲରେ ସମାଧାନ କରେ। ନିୟମ:

- ସେଟିଂ ସଞ୍ଚୟ ହେବା ପରେ କେବଳ ସୃଷ୍ଟି ହୋଇଥିବା ଅପେକ୍ଷାଗୁଡ଼ିକ କ୍ୟାପ୍ ହୋଇଯାଏ। ପୂର୍ବରୁ ଗଚ୍ଛିତ କୁଲଡାଉନ୍ ଗୁଡିକ ସେମାନଙ୍କର ମୂଳ ସମୟରେ ମିଆଦ ପୂର୍ଣ୍ଣ ହୁଏ।
- ସିଲିଂ ସେଟ୍ ସହିତ, `Retry-After` କଠୋର ଭାବରେ ପ read ଼ାଯାଏ: ସକରାତ୍ମକ ପୁରା ସେକେଣ୍ଡ୍ କିମ୍ବା ଭବିଷ୍ୟତର HTTP ତାରିଖ। `60junk`, `-1`, `0`, `1.5` ଏବଂ ମିଆଦ ପୂର୍ଣ୍ଣ ତାରିଖଗୁଡିକ ପରିତ୍ୟାଗ କରାଯାଏ, ଏବଂ ଏକ ବ valid `X-RateLimit-Reset` ତା’ପରେ ଏହାର ମୂଳ ଅବଧି ସହିତ ପ୍ରଯୁଜ୍ୟ ହୁଏ (ଏହା କଦାପି କ୍ୟାପ୍ ହୋଇନଥାଏ)।
- ସ୍ପଷ୍ଟ ନିୟମ କୁଲଡାଉନ୍, ଦ daily ନିକ (TPD), ସାପ୍ତାହିକ ଏବଂ ଅଧିବେଶନ କୋଟା ପଥ, ଶରୀର /`RetryInfo` ସୂଚନା ଏବଂ ସିନ୍ଥେଟିକ୍ ଗେଟୱେ ପୁନ at ସ୍ଥାପନ ସେମାନଙ୍କର ସମୟସୀମା ରଖେ।
- କ୍ଲାଏଣ୍ଟମାନଙ୍କୁ ପଠାଯାଇଥିବା `Retry-After` ଏହି ସେଟିଂ ଦ୍ୱାରା କ value ଣସି ମୂଲ୍ୟ ସହିତ କିମ୍ବା ବିନା ମୂଲ୍ୟରେ, ଷ୍ଟ୍ରିମିଂ ଏବଂ ଅଣ-ଷ୍ଟ୍ରିମିଙ୍ଗ୍ ତ୍ରୁଟିରେ ସମାନ ନୁହେଁ: ଏହା କେବଳ `CLIENT_RETRY_AFTER_MAX_SECONDS` ଅଧୀନରେ ଅପଷ୍ଟ୍ରିମ୍ ପଠାଇଥିବା ପରି ରହିଥାଏ।
- କ value ଣସି ମୂଲ୍ୟ ନଥିବା ପ୍ରଦାନକାରୀ ପୂର୍ବ ଆଚରଣକୁ ଠିକ୍ ଭାବରେ ରଖନ୍ତି। କ feature ଣସି ବ feature ଶିଷ୍ଟ୍ୟ ପତାକା ନାହିଁ।

**ଘଡ଼ଘଡ଼ି ବିରୋଧୀ ଗୋରୁ ରାକ୍ଷୀ:** ଅତ୍ୟଧିକ ବିସ୍ତାରିତ କୁଲଡାଉନ୍ କିମ୍ବା ଡବଲ୍-ବର୍ଦ୍ଧିତ `backoffLevel` ରୁ ଏକକାଳୀନ ବିଫଳତାକୁ ପ୍ରତିରୋଧ କରେ।

**ସମନ୍ୱୟ-ସୀମା 429s ବ୍ୟାକଅଫ୍ ସିଡ଼ି ଚ imb ନ୍ତି ନାହିଁ।** ଏକ `429` ଯାହାର ଶରୀର ଏକ ସମନ୍ୱୟ ସୀମା ରିପୋର୍ଟ କରେ ("ଅତ୍ୟଧିକ ସମକକ୍ଷ ଅନୁରୋଧ", "ସମନ୍ୱୟ ସୀମା", "ସମାନ୍ତରାଳ ଅନୁରୋଧ ସୀମା", GLM `并发数过高`) ଅର୍ଥ ହେଉଛି ଖାତା ସୁସ୍ଥ କିନ୍ତୁ ବ୍ୟସ୍ତ। `checkFallbackError()` ରିଟର୍ନ କାରଣ `concurrency_limited`: ବର୍ତ୍ତମାନ ପରବର୍ତ୍ତୀ ସଂଯୋଗକୁ ବିଫଳ କର, ଏହାକୁ ଏକ ସ୍ଥିର `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) କିମ୍ବା ଅପଷ୍ଟ୍ରିମ ପୁନ ry ଚେଷ୍ଟା ପାଇଁ ଥଣ୍ଡା କର, `backoffLevel` ଅପରିବର୍ତ୍ତିତ ରଖ, ଏବଂ `skipProviderBreaker` ସେଟ୍ କର। ଏକ ସ୍ପଷ୍ଟ କୋଟା ଶରୀର ତଥାପି ଜିତେ, ତେଣୁ ଏକ ଶରୀର ଯାହା କୋଟା ପ୍ୟାଟର୍ ସହିତ ମେଳ ହୁଏ, ଏକ କୋଟା ରାୟରେ ରହିଥାଏ। ଚିହ୍ନଟ: `looksLikeConcurrencyLimit()` ରେ `src/shared/utils/classify429.ts`; ନିଷ୍ପତ୍ତି: `open-sse/services/accountFallback/concurrencyLimit429.ts` `classify429()` (ବ୍ରେକରର `FailureKind`) ଅପରିବର୍ତ୍ତିତ ଏବଂ ଏପର୍ଯ୍ୟନ୍ତ ଏହି ଶରୀରଗୁଡ଼ିକ ପାଇଁ `rate_limit` ପ read େ।

**ଷ୍ଟ୍ରିମ୍ କଣ୍ଟେଣ୍ଟ୍ ଷ୍ଟଲ୍ ଖାତାକୁ ଥଣ୍ଡା କରେ ନାହିଁ।** ଯେତେବେଳେ କଣ୍ଟେଣ୍ଟ୍-ଷ୍ଟଲ୍ ୱାଚଡଗ୍ (`open-sse/utils/streamHandler.ts`) ଏକ ଷ୍ଟ୍ରିମ୍ ଛାଡିଦିଏ ଯାହା କ model ଣସି ମଡେଲ୍ ଆଉଟପୁଟ୍ ପଠାଇ ନଥାଏ, `markAccountUnavailable()` ସଂଯୋଗରେ ତ୍ରୁଟି ରେକର୍ଡ କରେ କିନ୍ତୁ କ co ଣସି କୁଲଡାଉନ୍ ସେଟ୍ କରେ ନାହିଁ: ଷ୍ଟଲ୍ ସେହି ଅନୁରୋଧର ଅଟେ, ପ୍ରାୟତ yet ଏପର୍ଯ୍ୟନ୍ତ କ output ଣସି ଆଉଟପୁଟ୍ ସହିତ ଏକ ଲମ୍ବା ଯୁକ୍ତିଯୁକ୍ତ ଟର୍ନ୍। ଅପରେଟର୍ସ `resilienceSettings.streamStallCooldown.enabled` (ଡିଫଲ୍ଟ `false`) ସହିତ ପୁନ opt ଚୟନ କରିପାରିବେ।

**`p2c` ଖାତା ଚୟନ ପାଇଁ ଅପ୍ଟ-ଇନ୍ ବିଳମ୍ବତା ସଙ୍କେତ।** ପ୍ରତ୍ୟେକ ପ୍ରେରିତ ପ୍ରୟାସ ଏହାର ସମୟ-ରୁ-ପ୍ରଥମ-ବାଇଟ୍ ଏବଂ ଏକ ସଂଯୋଗ (ଏବଂ ପ୍ରତି ସଂଯୋଗ + ମଡେଲ୍) କୁ ଏକ ଇନ-ମେମୋରୀ ରୋଲିଂ ୱିଣ୍ଡୋରେ ରେକର୍ଡ କରେ: ଶେଷ 20 ନମୁନା 15 ମିନିଟ୍ ମଧ୍ୟରେ (`open-sse/services/connectionLatencyTracker.ts`, `src/sse/handlers/chatHelpers.ts` ରେ `safeLogEvents()` ରୁ ରେକର୍ଡ)। ଯେତେବେଳେ `resilienceSettings.p2cLatency.weight` `0` ଉପରେ ଥାଏ (ପରିସର 0-20, ଡିଫଲ୍ଟ `0` = ବନ୍ଦ), `src/sse/services/auth.ts` ରେ `compareP2CConnections()` ଏହି ଯୋଡିର ପ୍ରତ୍ୟେକ ପ୍ରାର୍ଥୀଙ୍କୁ `weight` ପଏଣ୍ଟ ପର୍ଯ୍ୟନ୍ତ ଯୋଗ କରିଥାଏ। ଏହାର ଅଧା ଦ୍ରୁତ ପ୍ରାର୍ଥୀଙ୍କ ଅନୁପାତ ଭାବରେ ବିଳମ୍ବରୁ ଆସିଥାଏ (ଦୁଇଗୁଣ ଧୀର ପୂର୍ଣ୍ଣ ଅଧା ନେଇଥାଏ) ଏବଂ ଅଧା ଗାଡ଼ି ତ୍ରୁଟି ହାରରୁ। ଏହି ଶବ୍ଦଟି କେବଳ ପ୍ରଯୁଜ୍ୟ ହେବ ଯେତେବେଳେ ଉଭୟ ପ୍ରାର୍ଥୀଙ୍କର ଅତି କମରେ 3 ଟି ନମୁନା ଥାଏ, ତେଣୁ ନୂତନ ଆକାଉଣ୍ଟଗୁଡିକ ଦଣ୍ଡିତ ହୁଏ ନାହିଁ, ଏବଂ ଏହାର ଛାତ କୋଟା-ଅବରୋଧିତ ଏବଂ କୋଟା-ନିଷ୍କାସିତ ଦଣ୍ଡ ତଳେ ରହିଥାଏ। ସେହି ନିୟମର ଅର୍ଥ ହେଉଛି ଏକ ଧୀର ଆକାଉଣ୍ଟ୍ ସେହି ସମ୍ପର୍କ ବିରୁଦ୍ଧରେ ଜିତିବା ଜାରି ରଖେ ଯାହା କେବେ ଚେଷ୍ଟା କରାଯାଇ ନାହିଁ, ତେଣୁ ଅବ୍ୟବହୃତ ବ୍ୟକ୍ତି ଏହାର ପ୍ରଥମ ନମୁନା ପାଇବ ନାହିଁ। `p2cLatency.oneSidedFloorMs` (ପରିସର 0-600000, ଡିଫଲ୍ଟ `0` = ଅଫ୍) ଏକପାଖିଆ ତୁଳନାକୁ ବାଛିଥାଏ: ଯେତେବେଳେ କେବଳ ଜଣେ ପ୍ରାର୍ଥୀଙ୍କ 3 ଟି ନମୁନା ଥାଏ, ଯଦି ଏହାର ହାରାହାରି TTFB ଚଟାଣ ଉପରେ ଥାଏ, ଚଟାଣ ଉପରେ ମାପ କରାଯାଏ (ଚଟାଣ ଦୁଇଥର ପୂର୍ଣ୍ଣ ଅଧା ନେଇଥାଏ), ଏବଂ ଏହାର ତ୍ରୁଟି ହାର ଅଧା। ଅବ୍ୟବହୃତ ପ୍ରାର୍ଥୀ କଦାପି ଦଣ୍ଡିତ ହୁଅନ୍ତି ନାହିଁ। ଏହା ନିଜସ୍ୱ କ circuit ଣସି ସର୍କିଟ ଯୋଗ କରେ ନାହିଁ: ବିଫଳ ଆକାଉଣ୍ଟଗୁଡିକ କୁଲଡାଉନ୍, ଲକଆଉଟ୍ ଏବଂ ବ୍ରେକର୍ ସ୍ତର ଦ୍ୱାରା ପରିଚାଳିତ। ଏକପାଖିଆ ଚଟାଣ ଯୋଡିବା ପାଇଁ ଏହାକୁ `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, କିମ୍ବା `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ସହିତ ସେଟ୍ କରନ୍ତୁ।

**ଯୁକ୍ତିଯୁକ୍ତ ଫ୍ରେମ୍ଗୁଡ଼ିକ ବିଷୟବସ୍ତୁ-ଷ୍ଟଲ୍ ବଜେଟ୍ ପୁନ rest ଆରମ୍ଭ କରେ।** ଏକ ଯୁକ୍ତିଯୁକ୍ତ ମଡେଲ୍ ଏହାର ପ୍ରଥମ ଦୃଶ୍ୟମାନ ଟୋକେନ୍ ପୂର୍ବରୁ କିଛି ମିନିଟ୍ ପାଇଁ ଚିନ୍ତା କରିପାରିବ: Claude ଷ୍ଟ୍ରିମ୍ `thinking_delta` ଫ୍ରେମ୍ ଯାହାର ଚିନ୍ତାଧାରା ପାଠ୍ୟ ଖାଲି ହୋଇପାରେ, ଏବଂ Responses API ଗୋଟିଏ ପରେ ଗୋଟିଏ ଯୁକ୍ତିଯୁକ୍ତ ଆଇଟମ୍ ଷ୍ଟ୍ରିମ୍ କରେ। `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ଏହି ଫ୍ରେମ୍ଗୁଡ଼ିକୁ ଚିହ୍ନିଥାଏ, ଏବଂ ୱାଚଡଗ୍ ଟର୍ନ୍ ବାତିଲ୍ କରିବା ପରିବର୍ତ୍ତେ ପ୍ରତ୍ୟେକଙ୍କ ଉପରେ ଏହାର ବଜେଟ୍ ପୁନ rest ଆରମ୍ଭ କରେ। ସେଗୁଡ଼ିକ ଏପର୍ଯ୍ୟନ୍ତ ମଡେଲ ଆଉଟପୁଟ ନୁହଁନ୍ତି, ତେଣୁ ଏକ ଟର୍ନ ଯାହା କେବଳ ଯୁକ୍ତି ସହିତ ଶେଷ ହୁଏ ତଥାପି ଖାଲି ବୋଲି ଜଣାଯାଏ, ଏବଂ ଏକ ଟର୍ନ ଯାହା ଯୁକ୍ତି ବନ୍ଦ କରେ ଏବଂ କେବଳ ହୃଦସ୍ପନ୍ଦନ ପଠାଏ ତଥାପି ୱାଚଡଗକୁ ଭ୍ରମଣ କରେ।

ଏକ ଖାଲି ଦସ୍ତଖତ ସହିତ Kiro ର ବାଇନାରୀ `reasoningContentEvent` ଫ୍ରେମ୍ ଗୁଡିକ ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ `reasoning_content` ଡେଲଟା ଭାବରେ ଏକଜେକ୍ୟୁଟର ମାଧ୍ୟମରେ ଏହି ଯୁକ୍ତିଯୁକ୍ତ କାର୍ଯ୍ୟକଳାପକୁ ସଂରକ୍ଷଣ କରେ। ଦସ୍ତଖତ ଅଗ୍ରଗାମୀ ନୁହେଁ। ମେଟାଡାଟା, ଅସମ୍ପୂର୍ଣ୍ଣ ଫ୍ରେମ୍ ଏବଂ ଖାଲି ଦସ୍ତଖତ ବିଷୟବସ୍ତୁ ବଜେଟ୍ ପୁନ art ଆରମ୍ଭ କରେ ନାହିଁ; ସ୍ independent ାଧୀନ ସକ୍ରିୟ-ଷ୍ଟ୍ରିମ୍ ସମୟ ସମାପ୍ତ ଏବଂ କ୍ଲାଏଣ୍ଟ ବାତିଲ୍ ତଥାପି ପ୍ରୟୋଗ ହୁଏ (`open-sse/executors/kiro/reasoning.ts`)।

**ଟର୍ମିନାଲ୍ ଷ୍ଟେଟସ୍ (NOT cooldowns):**

- `banned` — ନିଷେଧ-କୀୱାର୍ଡ / ଆକାଉଣ୍ଟ-ବ୍ୟାନ ଚିହ୍ନଟ ଦ୍ୱାରା ସେଟ୍ ହୋଇଛି ( [BAN_DETECTION](../security/BAN_DETECTION.md) ଦେଖନ୍ତୁ)। ଅପଷ୍ଟ୍ରିମ ପ୍ରତି-ଅନୁରୋଧ ପ୍ରତ୍ୟାଖ୍ୟାନ (`request_rejected`, ଯଥା Anthropic OAuth 403 "ଅନୁରୋଧ ଅନୁମୋଦିତ ନୁହେଁ") ଏହାକୁ କେବେ ବି ସେଟ୍ କରେ ନାହିଁ: ସେଗୁଡିକ ପ୍ରତି ସଂଯୋଗ ଏବଂ ମଡେଲକୁ ଗଣନା କରାଯାଏ ଏବଂ `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ଘଣ୍ଟା) ରେ ବ growing ୁଥିବା କୁଲଡାଉନ୍ ସହିତ ସେହି ମଡେଲକୁ ଘୂର୍ଣ୍ଣନରୁ ବାହାର କରିଦିଅ, କିମ୍ବା କ model ଣସି ମଡେଲ — `open-sse/services/requestRejectedStreak.ts` ଜଣା ନଥିଲେ ସଂଯୋଗକୁ ଥଣ୍ଡା କର।
- `expired` — `EXPIRED_RETRY_MAX = 3` — OAuth
- `credits_exhausted`

ପରିଚୟପତ୍ର ପରିବର୍ତ୍ତନ ନହେବା ପର୍ଯ୍ୟନ୍ତ କିମ୍ବା ଏକ ଅପରେଟର ସେମାନଙ୍କୁ ପୁନ res ସେଟ୍ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଏଗୁଡ଼ିକ ସ୍ଥିର ରହିଥାଏ। କ୍ଷଣସ୍ଥାୟୀ କୁଲଡାଉନ୍ ସ୍ଥିତି ସହିତ ଟର୍ମିନାଲ୍ ସ୍ଥିତିକୁ ଓଭର୍ ରାଇଟ୍ କରନ୍ତୁ ନାହିଁ।

**ଅଳସୁଆ ପୁନରୁଦ୍ଧାର:** ଯେତେବେଳେ `rateLimitedUntil` ଅତୀତ ହୋଇଗଲା, ସଂଯୋଗ ପୁନର୍ବାର ଯୋଗ୍ୟ ହୁଏ। ସଫଳ ବ୍ୟବହାରରେ, `clearAccountError()` ସମସ୍ତ ତ୍ରୁଟି କ୍ଷେତ୍ରକୁ ସଫା କରେ।

### ପ୍ରତି-ସଂଯୋଗ କୁଲିଂ ଅପ୍ଟ-ଆଉଟ୍ (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ପ୍ରତ୍ୟେକ କ୍ଷଣସ୍ଥାୟୀ ବିଫଳତା ମାଧ୍ୟମରେ ଏକ ସଂଯୋଗକୁ ନିୟମିତ ରଖେ। ତ୍ରୁଟି ତଥାପି ରେକର୍ଡ ହୋଇଛି (`lastError`, `errorCode`), କିନ୍ତୁ:

- ସ୍ଥାୟୀ ଥଣ୍ଡା କଦାପି ଷ୍ଟିକ୍ ହୁଏ ନାହିଁ: `src/lib/db/providers.ts` ରେ `buildMergedConnectionUpdate()` ଏକ ଭବିଷ୍ୟତ `rateLimitedUntil`, ଏକ କ୍ଷଣସ୍ଥାୟୀ `testStatus` (`unavailable` / `rate_limited`) ଏବଂ `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) ମାଧ୍ୟମରେ `backoffLevel`, ଯାହା ଲେଖକ ସେମାନଙ୍କୁ ଉତ୍ପାଦନ କଲେ; `setConnectionRateLimitUntil()` ଏକ ନୋ-ଅପ୍;
- ପତାକାକୁ ସକ୍ଷମ କରିବା ଯାହା ପୂର୍ବରୁ ସ୍ଥିର ରହିଥିଲା ତାହା ସଫା କରେ, ଏବଂ `clearCoolingForOptedOutConnections()` ପ୍ରାରମ୍ଭରେ ଏହିପରି ଧାଡିଗୁଡିକ ସଫା କରେ;
- ମଡେଲ୍ ଲକଆଉଟ୍ (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex ଶିଶୁ (codex/spark) କୁଲଡାଉନ୍, କନେକ୍ସନ୍-ସ୍କୋପିଡ୍ ସର୍କିଟ୍ ବ୍ରେକର୍, କମ୍ବୋ ପ୍ରତି-ସଂଯୋଗ କୁଲଡାଉନ୍ ଟ୍ରାକର୍, ଆକାଉଣ୍ଟ୍ ସେମାଫୋର ବ୍ଲକ୍ ଏବଂ ରେଟ୍-ସୀମା ପରିଚାଳକଙ୍କ ଅପଷ୍ଟ୍ରିମ୍ ସମସ୍ତ ପ read ଼ୁଥିବା `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s କ୍ୟାଚ୍) କୁ ବନ୍ଦ କରିଥାଏ।

ଟର୍ମିନାଲ୍ ଷ୍ଟେଟସ୍ (`banned`, `expired`, `credits_exhausted`, `deactivated`) ତଥାପି ସଂଯୋଗକୁ ବାହାର କରିଦିଏ, ଏବଂ Claude “ଅତିରିକ୍ତ ବ୍ୟବହାରକୁ ଅବରୋଧ କରେ” ରାକ୍ଷୀ (`lastErrorSource: "extra_usage"`) ଖର୍ଚ୍ଚ କରେ, ଯାହା ଥଣ୍ଡା ହେବା ପରିବର୍ତ୍ତେ ଅପରେଟର ନୀତି ଅଟେ। ପ୍ରଦାନକାରୀ-ପ୍ରଶସ୍ତ ଯନ୍ତ୍ରକ (ଶଳ (ପ୍ରଦାନକାରୀ ସର୍କିଟ ବ୍ରେକର, ପ୍ରଦାନକାରୀ କୁଲଡାଉନ୍ ୱିଣ୍ଡୋ) ପ୍ରଭାବିତ ନୁହେଁ।

### Claude OAuth ବ୍ୟବହାର କାନ୍ଥ: ନିମ୍ନ-ପ୍ରାଥମିକତା ଗାଡ଼ି + ଅଧିବେଶନ-ସୀମା ପୁନ et ସେଟ୍।

**ପରିସର:** ଗୋଟିଏ Claude ସଦସ୍ୟତା (OAuth) ସଂଯୋଗ। ଉଭୟ ବ features ଶିଷ୍ଟ୍ୟଗୁଡିକ ହେଉଛି।** ସଂଯୋଗ ପାଇଁ ଅପ୍ଟ-ଇନ୍।** ( `providerSpecificData` ରେ → Claude ବିଭାଗ → `lowPriorityMode` / `autoLimitReset` ସଂପାଦନ କରନ୍ତୁ, ଉଭୟ ଡିଫଲ୍ଟ ଅଫ୍) ଏବଂ ଦର୍ପଣ Claude Code ର `/low-priority` ଏବଂ `/limit-reset` ନିର୍ଦ୍ଦେଶଗୁଡ଼ିକ ( Claude Code 2.1.263 ରୁ କଏଦ ହୋଇଥିବା ତାର ଚୁକ୍ତି)।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- ରାଜ୍ୟ ମେସିନ୍ + ପ୍ରତିକ୍ରିୟା ବର୍ଗୀକରଣ: `open-sse/services/claudeLowPriority.ts`
- status/claim କ୍ଲାଏଣ୍ଟ ପୁନ Res ସେଟ୍ କରନ୍ତୁ: `open-sse/services/claudeLimitReset.ts`
- ଏକଜେକ୍ୟୁଟର ହୁକ୍ (ହେଡର୍ ଇଞ୍ଜେକ୍ସନ୍ + ସମାନ ଆକାଉଣ୍ଟ୍ ପୁନ ry ଚେଷ୍ଟା): `open-sse/executors/base.ts::execute()`
- ଅପ୍ଟ-ଇନ୍ ସ୍ଥିରତା: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ଟ୍ରିଗର:** 5 ଘଣ୍ଟାର ବ୍ୟବହାର କାନ୍ଥ — a `429` ଯାହାର ହେଡର୍ `anthropic-ratelimit-unified-status: rejected` ବହନ କରେ ଏବଂ ଯେତେବେଳେ ଖାତା ଯୋଗ୍ୟ, `anthropic-ratelimit-unified-slow-offer: treatment`। ସେହି ପ୍ରଥମ କାନ୍ଥ 429 ପୂର୍ବରୁ କିଛି ପଠାଯାଇ ନାହିଁ; ୟୁନିଫାଏଡ୍ ହେଡର୍ ବିନା ଏକ ବିସ୍ଫୋରଣ 429 ସାଧାରଣ କୁଲଡାଉନ୍ ପଥ ଦେଇ ଗତି କରେ।

**ନିମ୍ନ-ପ୍ରାଥମିକତା ଗାଡ଼ି।** (`lowPriorityMode`):

- କାନ୍ଥରେ 429 କାର୍ଯ୍ୟନିର୍ବାହୀ ଅଫର୍ ଗ୍ରହଣ କରେ ଏବଂ ତୁରନ୍ତ ପୁନ ries ଚେଷ୍ଟା କରେ।** ସମାନ** `anthropic-usage-limit: slow` ସହିତ ଖାତା; ଘୋଷିତ `anthropic-ratelimit-unified-reset` (+ 60s ଅନୁଗ୍ରହ) ପର୍ଯ୍ୟନ୍ତ ସେହି ଗାଡ଼ି ସକ୍ରିୟ ରହିଥାଏ ଏବଂ ସେହି ୱିଣ୍ଡୋରେ ଥିବା ପ୍ରତ୍ୟେକ ଅନୁରୋଧ ହେଡର୍ ବହନ କରେ। ବାଧାପ୍ରାପ୍ତ 429 କଦାପି `handleChatCore` ପହଞ୍ଚେ ନାହିଁ, ତେଣୁ ସଂଯୋଗଟି ହେଉଛି।** ନୁହେଁ** କୁଲଡାଉନରେ ରଖନ୍ତୁ ଏବଂ ଘୂର୍ଣ୍ଣନ କରାଯାଏ ନାହିଁ।
- ପରବର୍ତ୍ତୀ ପ୍ରତିକ୍ରିୟାରେ`anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` ଗାଡ଼ି ରଖ; `slot_busy` (429) କିମ୍ବା ଏକ `529` ସର୍ଭରର `anthropic-ratelimit-unified-slow-retry-after` (ଡିଫଲ୍ଟ 20s, କ୍ଲମ୍ପ 5–600s, ± 30% ଜିଟର୍) ଅପେକ୍ଷା କରନ୍ତୁ ଏବଂ `anthropic-ratelimit-unified-slow-max-wait` (ଡିଫଲ୍ଟ 20 ମିନିଟ୍, କ୍ଲମ୍ପ 1 ମିନିଟ୍ - 6 ଘ) — ଅତୀତରେ ଗାଡ଼ି ଶେଷ ହେବ ଏବଂ 10 ମିନିଟର କୁଲ୍ ଅଫ୍ ବ୍ଲକ୍ ପୁନ-ଗ୍ରହଣକୁ ଅପେକ୍ଷା କରନ୍ତୁ। ଅନୁରୋଧର ଅପଷ୍ଟ୍ରିମ-ଷ୍ଟାର୍ଟ ଟାଇମଆଉଟ୍ (`resolveFetchStartTimeout`, 10 ମିନିଟ୍ ଡିଫଲ୍ଟ ଭାବରେ) ମାଇନସ୍ 5 s ମାର୍ଜିନ୍ ବାକି ରହିଲା ଦ୍ୱାରା ଅପେକ୍ଷା ଅତିରିକ୍ତ କ୍ୟାପ୍ ହୋଇଛି: ସେହି କ୍ୟାପ୍ ବିନା 20 ମିନିଟର ଡିଫଲ୍ଟ ମ୍ୟାକ୍ସ-ୱେଟ୍ ଅନୁରୋଧକୁ ବଞ୍ଚାଇବ ଏବଂ ଶୋଇବା ମଧ୍ୟ-ଅପେକ୍ଷାକୁ ବନ୍ଦ କରିଦିଆଯିବ, ଦୟାକରି `max_wait` end + କୁଲ୍-ଅଫ୍ ପରିବର୍ତ୍ତେ ଏକ `TimeoutError` ସର୍ଫିଙ୍ଗ୍।
- `weekly_limit` `budget_exhausted` `off` `ineligible` `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` `extra_usage` ପ୍ରତିକ୍ରିୟା ତା’ପରେ ସାଧାରଣ କୁଲଡାଉନ୍ ପଥକୁ ପ୍ରବାହିତ ହୁଏ। ଘୋଷିତ ବଜେଟ୍ ପୁନ et ସେଟ୍ (≤ 8 ଦିନ) ପର୍ଯ୍ୟନ୍ତ `budget_exhausted` ମନେରଖାଯାଏ।
- କାନ୍ଥ ଯାଞ୍ଚ ଏକଜିକ୍ୟୁଟରଙ୍କ ନିଜସ୍ୱ 400-ଚାଳିତ ଇଣ୍ଟ୍ରା-ପ୍ରୟାସ ପୁନ ries ଚେଷ୍ଟା (ପ୍ରସଙ୍ଗ ଏଡିଟିଂ, thinking/effort କ୍ଲମ୍ପ୍ସ, ପାରାମ ଅଟୋ-ଲର୍ନ) ପରେ ଚାଲିଥାଏ, ତେଣୁ କାନ୍ଥ 429 ଯାହା କେବଳ ସେହି ପୁନ ries ଚେଷ୍ଟାଗୁଡ଼ିକ ମଧ୍ୟରୁ ଗୋଟିଏ ଉପରେ କୁଲଡାଉନ୍ ପଥରେ ପହଞ୍ଚିବା ପରିବର୍ତ୍ତେ ବାଧାପ୍ରାପ୍ତ।
- ସଂଯୋଗ ପ୍ରତି ରାଜ୍ୟ ମେମୋରୀ ଅଟେ (ପୁନ - ଗ୍ରହଣ କରିବାକୁ ଗୋଟିଏ ଅତିରିକ୍ତ କାନ୍ଥ 429 ଖର୍ଚ୍ଚ ହୁଏ)।

**ଅଧିବେଶନ-ସୀମା ପୁନ et ସେଟ୍।** (`autoLimitReset`, ଉଭୟ ଅନ୍ ଥିବାବେଳେ ଗାଡ଼ି ପୂର୍ବରୁ ଚେଷ୍ଟା କରାଯାଇଥିଲା):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ବ୍ଲକ; ଯେତେବେଳେ `arm: "reset"` ଏବଂ `available: true`, `{ "program": "juniper_tide" }` ସହିତ `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` ରୁ ସଂଗଠନ UUID, ବୁଟଷ୍ଟ୍ରାପ୍ ଫଲବ୍ୟାକ୍)।
- `result: reset|not_limited` → ଅନୁରୋଧ ପୂର୍ଣ୍ଣ ବେଗରେ ପୁନ ry ଚେଷ୍ଟା କରାଯାଏ (କ slow ଣସି ଧୀର ହେଡର୍ ନାହିଁ)। `already_used` / `not_offered` ସ୍ମୃତି `next_available_at` (ଡିଫଲ୍ଟ ଗୋଟିଏ ସପ୍ତାହ); ଯେକ any ଣସି ବିଫଳତା 15 ମିନିଟ୍ ବନ୍ଦ ହୋଇଯାଏ। ପୁନ et ସେଟ୍ ସପ୍ତାହରେ ଥରେ ଏବଂ ତଥାପି ସାପ୍ତାହିକ ସୀମାକୁ ଗଣନା କରେ।

ରେଗ୍ରେସନ୍ ଗାର୍ଡ: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`

### ବ୍ୟାଙ୍କ୍ ରିସେଟଗୁଡିକ ଅଟୋ-ପ୍ରୟୋଗ କରନ୍ତୁ।

**ପରିସର:** Codex ଏବଂ Claude ସଦସ୍ୟତା (OAuth) ସଂଯୋଗଗୁଡ଼ିକ।** ଅପ୍ଟ-ଇନ୍।** : `bankedResetAutoApply` ସେଟିଂ ବନ୍ଦ ଅଛି ଏବଂ ଡିଫଲ୍ଟ ଭାବରେ `dry-run` ମୋଡରେ ଅଛି (ସେଟିଂସମୂହ → AI → ବ୍ୟାଙ୍କ-ପୁନ ets ସେଟ୍ ଅଟୋ-ପ୍ରୟୋଗ କରନ୍ତୁ)।

**ଉଦ୍ଦେଶ୍ୟ:** ପ୍ରଦାନକାରୀ ସୀମା ପୃଷ୍ଠାରେ “ମୁକ୍ତି” ଦବାଇବା ପାଇଁ ଏକ ଅପରେଟର ଅପେକ୍ଷା କରିବା ପରିବର୍ତ୍ତେ ଏକ ଆକାଉଣ୍ଟ୍ ଏକ ବ୍ୟବହାର କାନ୍ଥକୁ ହିଟ୍ କଲାବେଳେ ନିଜେ ବ୍ୟାଙ୍କ୍ ରିସେଟ୍ ଖର୍ଚ୍ଚ କରନ୍ତୁ।

| କ୍ରେଡିଟ୍ ପ୍ରକାର (`creditTypes`) | ଯାହା ମୁକ୍ତ ହୋଇଛି                               | ଯେଉଁଠାରେ ଏହା ଚାଲିଥାଏ।                              |
| --------------------------- | ------------------------------------------- | ------------------------------------------------ |
| `codexCredits`              | Codex କ୍ରେଡିଟ୍ ପୁନ res ସେଟ୍ କରନ୍ତୁ।                | ପୃଷ୍ଠଭୂମି କାର୍ଯ୍ୟ, ପ୍ରତି 60 ସେକେଣ୍ଡ୍।                      |
| `claudeCredits`             | Claude ବ୍ୟାଙ୍କ ଅନୁଦାନ (`GRANT` କ୍ରେଡିଟ୍)          | ପୃଷ୍ଠଭୂମି କାର୍ଯ୍ୟ, ପ୍ରତି 60 ସେକେଣ୍ଡ୍।                      |
| `claudeSessionReset`        | Claude ସାପ୍ତାହିକ ଅଧିବେଶନ-ସୀମା ପୁନ et ସେଟ୍ (ଉପରେ) | ଅନୁରୋଧ ଖାତା, ପ୍ରତି ଆକାଉଣ୍ଟ ଟୋଗଲ୍ ଭଳି ସମାନ ନୀତି ମାଧ୍ୟମରେ। |

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- ଶୁଦ୍ଧ ନିଷ୍ପତ୍ତି (ଉଭୟ ପଥ ପାଇଁ ଗୋଟିଏ ନିୟମ ସେଟ୍): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- ପୃଷ୍ଠଭୂମି କାର୍ଯ୍ୟ: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` ରେ ଆରମ୍ଭ)
- Claude ଅନୁରୋଧ-ପଥ ଗେଟ୍: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` ରେ `setClaudeLimitResetPolicy()` ମାଧ୍ୟମରେ ପଞ୍ଜିକୃତ।
- ଇତିହାସ, କ୍ୟାପ୍ ଏବଂ ୱେବ୍ ହକ୍: `src/lib/usage/bankedResetAudit.ts`
- ଇତିହାସ API: `GET /api/settings/banked-reset-auto/history?limit=50` (ପରିଚାଳନା auth)

**ନିଷ୍ପତ୍ତି କ୍ରମ।** (ପ୍ରଥମ ବିଫଳ ନିୟମ ହେଉଛି ରେକର୍ଡ ହୋଇଥିବା କାରଣ):

1. ଫିଚର୍ ଅଫ୍, କ୍ରେଡିଟ୍ ପ୍ରକାର ଅଫ୍, କିମ୍ବା ଆକାଉଣ୍ଟ୍ ପରିସର ବାହାରେ (`accountScope` `all` / `selected` ପ୍ଲସ୍ ପ୍ରତି ଆକାଉଣ୍ଟ୍ `connections` ମାନଚିତ୍ର)।
2. ବ al କଳ୍ପିକ UTC କାର୍ଯ୍ୟସୂଚୀ ବାହାରେ (`startHourUtc` > `endHourUtc` ମଧ୍ୟରାତ୍ରି ଅତିକ୍ରମ କରେ)।
3. ଗତ 24 ଘଣ୍ଟା ଉପରେ କ୍ୟାପ୍ସ: `maxPerAccountPerDay` (1), `maxPerDay` (3), ଏବଂ `minSpacingMinutes` (30) ଯେକ any ଣସି ଦୁଇଟି ମୁକ୍ତି ମଧ୍ୟରେ।
4. ଟ୍ରିଗର: ଏକ ପାଚେରୀ `session` କିମ୍ବା `weekly` ୱିଣ୍ଡୋ ( `getQuotaWindowStatus().reachedThreshold` ରୁ ପ read ଼ନ୍ତୁ, `isAccountQuotaExhausted()` ନୁହେଁ, ଯାହା କେବଳ ଖର୍ଚ୍ଚ ହୋଇଥିବା ପ୍ରତ୍ୟେକ ୱିଣ୍ଡୋ ସହିତ ଏକ ଆକାଉଣ୍ଟ୍ ରିପୋର୍ଟ କରେ), କିମ୍ବା ଏକ ଖାତାରେ `expiringCreditHours` (24) ମଧ୍ୟରେ ମିଆଦ ପୂର୍ଣ୍ଣ କ୍ରେଡିଟ୍ ଯାହା ଅତି କମରେ `expiringCreditMinUsedPercent` (50) ବ୍ୟବହାର କରିଛି।
5. ପ୍ରାକୃତିକ-ପୁନ et ସେଟ୍ ଗାର୍ଡ: ପାଚେରୀ 5 ଘଣ୍ଟିଆ ୱିଣ୍ଡୋ `sessionResetGuardMinutes` (90) ମଧ୍ୟରେ ପୁନ ets ସେଟ୍ ହେବାବେଳେ କିମ୍ବା `weeklyResetGuardHours` (12) ମଧ୍ୟରେ ପାଚେରୀ ସାପ୍ତାହିକ ୱିଣ୍ଡୋକୁ ଛାଡିଦିଅ।
6. ସାପ୍ତାହିକ ଚଟାଣ: ସାପ୍ତାହିକ ଅବଶିଷ୍ଟ `weeklyFloorPercent` (10) ତଳେ ଥିବାବେଳେ 5 ଘଣ୍ଟିଆ ପୁନ et ସେଟ୍ ଛାଡିଦିଅ।
7. `last-resort` ମୋଡ୍: ସମାନ ପ୍ରଦାନକାରୀଙ୍କ ଅନ୍ୟ ଏକ ଇନ୍-ସ୍କୋପ୍ ଆକାଉଣ୍ଟ୍ ଉଭୟ ୱିଣ୍ଡୋରେ ଅତି କମରେ `poolHeadroomPercent` (10) ବାକି ଅଛି। ମିଆଦ ପୂର୍ଣ୍ଣ-କ୍ରେଡିଟ୍ ଟ୍ରିଗର ଏହାକୁ ବାଇପାସ୍ କରେ।
8. `dry-run` ଏକ ଧାଡି ରେକର୍ଡ କରେ ଏବଂ କିଛି ମୁକ୍ତ କରେ ନାହିଁ; `last-resort` ଏବଂ `eager` ମୁକ୍ତି।

ନିଖୋଜ କୋଟା ତଥ୍ୟ କଦାପି ମୁକ୍ତିକୁ ଖୋଲିବ ନାହିଁ: ଏକ ଅଜ୍ଞାତ ପୁନ et ସେଟ୍ ସମୟ କିମ୍ବା ସାପ୍ତାହିକ ବ୍ୟବହାର ସ୍କିପ୍।

**Claude ଅଧିବେଶନ ପୁନ et ସେଟ୍:** ବ feature ଶିଷ୍ଟ୍ୟ ବନ୍ଦ, କିମ୍ବା `claudeSessionReset` ବନ୍ଦ ସହିତ, ପ୍ରତି ଆକାଉଣ୍ଟ `autoLimitReset` ଟୋଗଲ୍ ପୂର୍ବ ପରି ସ୍ଥିର କରେ। ଉଭୟ ଅନ୍ ସହିତ, ବ feature ଶିଷ୍ଟ୍ୟ ପ୍ରତି-ଆକାଉଣ୍ଟ୍ ଟୋଗଲ୍ଗୁଡ଼ିକୁ ବଦଳାଇଥାଏ: ଏକ ଇନ୍-ସ୍କୋପ୍ ଆକାଉଣ୍ଟ୍ ଯେତେବେଳେ ପଲିସି ଅନୁମତି ଦିଏ ସେତେବେଳେ ଦାବି କରିପାରିବ ଏବଂ `dry-run` ମୋଡ୍ ରେ କ claim ଣସି ଦାବି କରାଯାଇ ନାହିଁ।

**ସୁରକ୍ଷା:** ଚାକିରି ଟିକ୍ ପ୍ରତି ସର୍ବାଧିକ ଏକ କ୍ରେଡିଟ୍ ମୁକ୍ତ କରେ, କ୍ରେଡିଟ୍ ତାଲିକାଭୁକ୍ତ କରିବା ପୂର୍ବରୁ ସ୍ଥିର କରେ (ଏକ ସ୍କିପ୍ ଆକାଉଣ୍ଟ୍ କେବେବି ତାଲିକାଭୁକ୍ତ ହୁଏ ନାହିଁ), idempotency କି `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ବ୍ୟବହାର କରେ, ଏବଂ ଏକ ବିଫଳ ତାଲିକା କିମ୍ବା ମୁକ୍ତି ପରେ 1 ଘଣ୍ଟା ପାଇଁ ଏକ ଆକାଉଣ୍ଟକୁ ବ୍ୟାକ୍ କରେ। ପ୍ରତ୍ୟେକ ମୁକ୍ତି, ବିଫଳତା ଏବଂ ଶୁଖିଲା ନିଷ୍ପତ୍ତି `audit_log` କୁ ଲେଖାଯାଇଛି (`action: "bankedReset.redeem"`, କ to ଣସି ଟୋକେନ୍ କିମ୍ବା କ୍ରେଡିଟ୍ ଆଇଡି); କ୍ୟାପଗୁଡିକ ସେହି ଧାଡିରୁ ଗଣନା କରାଯାଏ, ତେଣୁ ସେମାନେ ପୁନ art ଆରମ୍ଭରୁ ବଞ୍ଚନ୍ତି। ସଫଳ ମୁକ୍ତି ମଧ୍ୟ `provider.reset_redeemed` ୱେବହୋକ୍କୁ ନିଆଁ ଲଗାଇଥାଏ।

ରେଗ୍ରେସନ୍ ଗାର୍ଡ: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`

### ଅଧିବେଶନ ସମ୍ବନ୍ଧ (#7274)

**ପରିସର:** ଗୋଟିଏ କ୍ଲାଏଣ୍ଟ ଅଧିବେଶନ (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ହେଡର୍) ଗୋଟିଏ ସଂଯୋଗ ପାଇଁ ପିନ୍ ହୋଇଛି।** ଯେକ any ଣସି** ପ୍ରଦାନକାରୀ।

**ଉଦ୍ଦେଶ୍ୟ:** ଅନୁରୋଧଗୁଡିକରେ ସମାନ ଆକାଉଣ୍ଟରେ ଏକ ମଲ୍ଟି ଟର୍ନ ଏଜେଣ୍ଟ (Claude Code, aider, କଷ୍ଟମ ଏଜେଣ୍ଟ) ରଖନ୍ତୁ, କ୍ରସ୍ ଆକାଉଣ୍ଟ ପ୍ରସଙ୍ଗ କ୍ଷତି ହ୍ରାସ କରନ୍ତୁ ଏବଂ ପ୍ରତି ଆକାଉଣ୍ଟ ଅଧିବେଶନ ସ୍ଥିତି ସହିତ ପ୍ରଦାନକାରୀଙ୍କ ଉପରେ ବାରମ୍ବାର ଥଣ୍ଡା-ଷ୍ଟାର୍ଟ 429s ରଖନ୍ତୁ।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- TTL ରେଜୋଲୁସନ: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- selection/creation ପିନ୍: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- ନୂତନ ପିନଗୁଡିକ: `fill-first`, `priority` ଏବଂ `cost-optimized` ପ୍ରଥମ ଯୋଗ୍ୟ ଆକାଉଣ୍ଟକୁ ଅଗ୍ରାଧିକାର କ୍ରମରେ ଏକ ନୂତନ ଅଧିବେଶନ ପିନ୍ (ସେମାନଙ୍କ ସମନ୍ୱୟ କ୍ୟାପରେ ଆକାଉଣ୍ଟକୁ ଛାଡି), ତେଣୁ ନିମ୍ନ ପ୍ରାଥମିକତା କେବଳ ଫେଲଅଭର ରହିଥାଏ। `expiryFirstOrder: "deadline"` ସହିତ `expiry-first` ଏହାକୁ ଖାତାରେ ପିନ୍ କରେ ଯାହାର କୋଟା ପ୍ରଥମେ ପୁନ ets ସେଟ୍ ହୁଏ। ଅନ୍ୟ ଆକାଉଣ୍ଟ୍ ରଣନୀତି, ଏବଂ `expiry-first` ଏହାର ଡିଫଲ୍ଟ `rate` କ୍ରମରେ, ଏହାକୁ ସର୍ବନିମ୍ନ ବ୍ୟବହୃତ ଆକାଉଣ୍ଟ୍ (`startsNewSessionsOnLru()`) ରେ ପିନ୍ କରନ୍ତୁ।
- ହେଡର୍ ନିଷ୍କାସନ (ଜେନେରିକ୍, ଯେକ any ଣସି ପ୍ରଦାନକାରୀ): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- ସ୍ଥାୟୀ ପିନ୍ ଟେବୁଲ୍: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- ସେଟିଂ: `sessionAffinityTtlMs` (ms ରେ ଗ୍ଲୋବାଲ୍ TTL, `0` ଅକ୍ଷମ) — `src/lib/db/settings.ts`। କୋଡେକ୍ସ-କେବଳ `codexSessionAffinityTtlMs` ରୁ ସ୍ଥାନାନ୍ତରଣ `124_generic_session_affinity_ttl.sql` ଦ୍ୱାରା ପୁନ amed ନାମିତ ହୋଇଛି, ଯାହାକି ପୂର୍ବ-ବିନ୍ୟାସିତ Codex TTL ନୂତନ ଡିଫଲ୍ଟ ଭାବରେ ବହନ କରିଥାଏ।

#7274 ପୂର୍ବରୁ, `0` `codex` ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ `resolveSessionAffinityTtlMs()` ହାର୍ଡ-ଜାମିନ ହୋଇଛି, ତେଣୁ TTL ସେଟିଂ (ଏବଂ ଅଧିବେଶନ ହେଡର୍) ଅନ୍ୟ କ anywhere ଣସି ସ୍ଥାନରେ ପ୍ରଭାବ ପକାଇ ନଥିଲା ଯଦିଓ ପିନିଂ ମେକାନିଜିମ୍ ଏବଂ ହେଡର୍ ନିଷ୍କାସନ ପୂର୍ବରୁ ପ୍ରଦାନକାରୀ-ଆଗ୍ନୋଷ୍ଟିକ୍ ଥିଲା। ଫିକ୍ସ ସେହି ଶୀଘ୍ର ପ୍ରତ୍ୟାବର୍ତ୍ତନକୁ ଅପସାରଣ କଲା; TTL ବର୍ତ୍ତମାନ ସର୍ବଭାରତୀୟ ସ୍ତରରେ `0` ଉପରେ ସେଟ୍ ହୋଇଥିବା ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ସମାନ ଭାବରେ ପ୍ରଯୁଜ୍ୟ।

ତିନୋଟି ଅଧିବେଶନ-ଆଫିନିଟି ହେଡର୍ ଗୁଡିକ କଦାପି ଅପଷ୍ଟ୍ରିମ୍ — ନିର୍ବାହକାରୀମାନେ କ୍ଲାଏଣ୍ଟ ହେଡର୍ ଦେଇ ଯିବା ପରିବର୍ତ୍ତେ ନିଜସ୍ୱ ଅପଷ୍ଟ୍ରିମ୍ ହେଡର୍ ଗଠନ କରନ୍ତି ନାହିଁ, ତେଣୁ ଏହା କେବଳ ଏକ ଆଭ୍ୟନ୍ତରୀଣ ସମ୍ପର୍କ ID ରହିଥାଏ।

### ପ୍ରତ୍ୟାହାର ହୋଇଥିବା ପରିଚୟପତ୍ର (`revokedCredentialFailover`) ପରେ ବିଫଳତା;

**ପରିସର:** ଗୋଟିଏ କ୍ଲାଏଣ୍ଟ ଅନୁରୋଧ (ଏକ କମ୍ବୋ ଅନୁରୋଧର ପ୍ରତ୍ୟେକ ଲକ୍ଷ୍ୟ ଏହାକୁ ଅଂଶୀଦାର କରେ)। ଅପ୍ଟ-ଇନ୍; ଅନୁପସ୍ଥିତ କିମ୍ବା `any-account` ଡିଫଲ୍ଟ ବିଫଳତା ରଖେ।

**ଉଦ୍ଦେଶ୍ୟ:** ଯେତେବେଳେ ଏକ ଆକାଉଣ୍ଟ୍ ପ୍ରତ୍ୟାହାର-ଶ୍ରେଣୀ 401 (`token_invalidated`, `token_revoked`, ଏକ ପ୍ରତ୍ୟାଖ୍ୟାନ ସତେଜ ଟୋକେନ୍, ଏକ ନିଷ୍କ୍ରିୟ ଆକାଉଣ୍ଟ୍) ସହିତ ଉତ୍ତର ଦିଏ, ଡିଫଲ୍ଟ ରାଉଟର ପରବର୍ତ୍ତୀ ଆକାଉଣ୍ଟରେ ଅନୁରୋଧକୁ ପୁନ ays ପ୍ରକାଶ କରେ। OAuth ସିଟ୍ ପାଇଁ ଯାହା ଗୋଟିଏ ଅପଷ୍ଟ୍ରିମ୍ ୱାର୍କସ୍ପେସ୍ ଅଂଶୀଦାର କରେ (ଉଦାହରଣ ସ୍ୱରୂପ ଅନେକ ChatGPT Business/Team ସିଟ୍), ଯାହା ସମାନ କାର୍ଯ୍ୟକ୍ଷେତ୍ରର ଭାଇଭଉଣୀ ସିଟ୍ ଉପରେ ପ୍ରତ୍ୟାହାର ହୋଇଥିବା ସିଟ୍ ଉପରେ ଆରମ୍ଭ ହୋଇଥିବା ଏକ ବାର୍ତ୍ତାଳାପକୁ ପ୍ରତିପାଦିତ କରେ। ଅପରେଟର୍ସ ଯେଉଁମାନେ 401 କୁ ଅଧିକ ପସନ୍ଦ କରିବେ ସେହି ବିଫଳତାକୁ ସୀମିତ କିମ୍ବା ବନ୍ଦ କରିପାରିବେ।

- ସେଟିଂ: `revokedCredentialFailover: { mode, providers }` — `mode` ହେଉଛି `any-account` (ଡିଫଲ୍ଟ), `other-workspace` (ସମାନ `providerSpecificData.workspaceId` ସହିତ ଖାତା ଛାଡିଦିଅ, Codex ମୂଲ୍ୟ `chatgpt-account-id` ଭାବରେ ପଠାଏ) କିମ୍ବା `none` (ପ୍ରଦାନକାରୀଙ୍କର ଅନ୍ୟ କ account ଣସି ଖାତା ନାହିଁ; ଗ୍ରାହକ 401 ପାଇଥାଏ)। `providers` ପ୍ରତି ପ୍ରଦାନକାରୀ id ପାଇଁ `mode` ନବଲିଖନ କରେ। ସ୍କିମା: `src/shared/validation/settingsSchemas.ts`; ରେଜୋଲୁସନ: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`
- ବାଧ୍ୟତାମୂଳକ: `src/sse/handlers/chat/revokedCredentialFailover.ts` (ବର୍ଗୀକରଣକାରୀ ଏବଂ ଅନୁରୋଧ-ସ୍କୋପଡ୍ ଗାର୍ଡ), `src/sse/handlers/chat.ts` ରେ `handleSingleModelChat` ରେ ତାରଯୁକ୍ତ। ରାକ୍ଷୀ ବ୍ଲକଗୁଡିକର ଏକ କମ୍ବୋ ଟାର୍ଗେଟ୍ ସ୍ଥାନୀୟ ଭାବରେ `revoked_credential_failover_blocked`, ଏକ ଅନୁରୋଧ-ସ୍କୋଡ୍ କୋଡ୍ ସହିତ ଉତ୍ତର ଦିଆଯାଏ, ତେଣୁ ଏହା କେବେବି ଡାଏଲ୍ ହୋଇନଥିବା ଆକାଉଣ୍ଟ ଥଣ୍ଡା ହୋଇନଥାଏ।
- କେବଳ ଇନ୍-ଅନୁରୋଧ ବିଫଳତା ପରିବର୍ତ୍ତନ ହୁଏ। ପ୍ରତ୍ୟାହାର ହୋଇଥିବା ଆକାଉଣ୍ଟକୁ ପୂର୍ବ ପରି `markAccountUnavailable` ଏବଂ ସତେଜ ପଥ ଦ୍ୱାରା ଚିହ୍ନିତ କରାଯାଇଛି, ଏବଂ ପରବର୍ତ୍ତୀ ଅନୁରୋଧ ସାଧାରଣ ଭାବରେ ପରିଚାଳିତ ହୋଇଥାଏ। ୱାର୍କସ୍ପେସ୍ id ବିନା ଆକାଉଣ୍ଟଗୁଡିକ କେବେବି ଗୋଟିଏ ଅଂଶୀଦାର ଭାବରେ ଗ୍ରହଣ କରାଯାଏ ନାହିଁ; `none` ବ୍ୟବହାର କରନ୍ତୁ ଯେତେବେଳେ ଏହା ଅତ୍ୟଧିକ ଅନୁମତିଦାୟକ ଅଟେ।

ରେଗ୍ରେସନ୍ ଗାର୍ଡ: `tests/unit/revoked-credential-failover.test.ts`

### ଏକ୍ସକ୍ଲୁସିଭ୍ ପରିଚାଳିତ ଅଧିବେଶନ ସଂଯୋଗ ଲିଜ୍।

**ପରିସର:** ଗୋଟିଏ ସକ୍ରିୟ ପରିଚାଳିତ HTTP client/session ଗୋଟିଏ ଯୋଗ୍ୟ OmniRoute ସଂଯୋଗର ମାଲିକ।

**ଉଦ୍ଦେଶ୍ୟ:** କ୍ଲାଏଣ୍ଟମାନଙ୍କ ପାଇଁ ସ୍ଥାୟୀ ସ୍ୱତନ୍ତ୍ର ସଂଯୋଗ ମାଲିକାନା ପ୍ରଦାନ କରନ୍ତୁ ଯାହା ଅନୁରୋଧଗୁଡିକ ମଧ୍ୟରେ ଏକ କଠିନ ରାଉଟିଙ୍ଗ୍ ବାଡ଼ ଆବଶ୍ୟକ କରେ। ଏହା ଅଧିବେଶନ ସମ୍ବନ୍ଧଠାରୁ ଭିନ୍ନ, ଯାହା ଏକ ନରମ ନିରନ୍ତର ପସନ୍ଦ: ଏକ ସ୍ୱତନ୍ତ୍ର ଲିଜ୍ SQLite ରେ ଜୀବନଚକ୍ର ସ୍ଥିତିକୁ ବଜାୟ ରଖେ, ବିଶ୍ global ର ସକ୍ରିୟ-ମାଲିକ ଏବଂ ସକ୍ରିୟ-ସଂଯୋଗ ସ୍ୱତନ୍ତ୍ରତାକୁ ବାଧ୍ୟତାମୂଳକ କରେ ଏବଂ ପ୍ରଦାନକାରୀ ପଠାଇବା ପୂର୍ବରୁ ଏକ ପୁରୁଣା ପି generation ିକୁ ପ୍ରତ୍ୟାଖ୍ୟାନ କରେ।

ବ z ଶିଷ୍ଟ୍ୟ ହେଉଛି API କି ପ୍ରତି ଅପ୍ଟ-ଇନ୍। ଏକ ପରିଚାଳିତ ଚାବିରେ `lease:exclusive` ପରିସର ଏବଂ ଏକ ଖାଲି ନଥିବା `allowedConnections` ତାଲିକା ଥିବା ଆବଶ୍ୟକ। ଯେକ Any ଣସି HTTP କ୍ଲାଏଣ୍ଟ ଜୀବନଚକ୍ର ଶେଷ ପଏଣ୍ଟ ବ୍ୟବହାର କରିପାରିବ; କ client ଣସି ଗ୍ରାହକଙ୍କ ନାମ, ଉପଭୋକ୍ତା-ଏଜେଣ୍ଟ, ପ୍ରଦାନକାରୀ, OAuth ପଦ୍ଧତି, କିମ୍ବା ମଡେଲ ଆବଶ୍ୟକ ନାହିଁ। ଲିଜ୍ ଏକ ସଂଯୋଗର ମାଲିକ, ଏକ ମଡେଲ୍ ନୁହେଁ, ତେଣୁ ଏକ ମଡେଲ୍ ପରିବର୍ତ୍ତନ ବନ୍ଧନକୁ ବଜାୟ ରଖେ ଯେତେବେଳେ ସଂଯୋଗଟି ସାଧାରଣ ଭାବରେ ଯୋଗ୍ୟ ରହିଥାଏ। ସାଧାରଣ ମଡେଲ୍, କୋଟା, ସ୍ୱାସ୍ଥ୍ୟ, କୁଲଡାଉନ୍, ଏବଂ ଅନୁମତି ତାଲିକା ନିୟମ ପ୍ରାମାଣିକ ରହିଥାଏ ଏବଂ ସମାନ ପି generation ିକୁ ଅନ୍ୟ ଏକ ମାଗଣା ଯୋଗ୍ୟ ସଂଯୋଗକୁ ସ୍ଥାନାନ୍ତର କରିପାରେ।

ଜୀବନଚକ୍ର ହେଉଛି JSON କ୍ରିୟା `acquire`, `renew`, ଏବଂ `release` ସହିତ `POST /api/v1/session-leases`। ପରିଚାଳିତ ଇନଫେରେନ୍ସ ଅନୁରୋଧଗୁଡ଼ିକ ଅସ୍ପଷ୍ଟ `X-OmniRoute-Lease-Owner` ମୂଲ୍ୟ ଏବଂ ସଠିକ୍ `X-OmniRoute-Lease-Generation` ଉପସ୍ଥାପନ କରେ। ମାଲିକ `vlo_` ବ୍ୟବହାର କରନ୍ତି ଏବଂ ତା’ପରେ 43 base64url ଅକ୍ଷର; କେବଳ ଏହାର SHA-256 ହ୍ୟାସ୍ ଗଚ୍ଛିତ ଅଛି। ପ୍ରତ୍ୟେକ ଅନ୍ତିମ ପ୍ରେରଣ ବାଡ଼ ମଧ୍ୟ ପ୍ରାମାଣିକୃତ API କି ID ଏବଂ ସକ୍ରିୟ ସଂଯୋଗ ID ବାନ୍ଧେ। ଲିଜ୍ କଣ୍ଟ୍ରୋଲ୍ ହେଡର୍ ଗୁଡିକ ଲଗ୍, ରଖାଯାଇଥିବା ଅନୁରୋଧ ସ୍ନାପସଟ୍ ଏବଂ ଅପଷ୍ଟ୍ରିମ୍ ଏକଜିକ୍ୟୁଟର୍ ହେଡର୍ ଗୁଡିକରୁ ଅପସାରିତ ହୋଇଛି।

ଯଦି ସାଧାରଣ ରାଉଟିଙ୍ଗ୍ ଯୋଗ୍ୟ ପରିଚାଳିତ ପ୍ରାର୍ଥୀ ଥାଆନ୍ତି କିନ୍ତୁ ପ୍ରତ୍ୟେକ ମାଗଣା ପ୍ରାର୍ଥୀ ଏକ ବିଦେଶୀ ସକ୍ରିୟ ଲିଜ୍ ଦ୍ occupied ାରା ଦଖଲ କରନ୍ତି, OmniRoute HTTP `429`, ଲିଜ୍-କ୍ଷମତା-ଅନୁପଲବ୍ଧ କୋଡ୍, ଏକ ଅପେକ୍ଷା-କ୍ଷମତା ସ୍ଥିତି ଏବଂ ପ୍ରାଥମିକ ପ୍ରଯୁଜ୍ୟ ସମୟରୁ ଉତ୍ପନ୍ନ ଏକ ସୀମିତ `Retry-After` ଫେରସ୍ତ କରେ। ସାଧାରଣ ଖାଲି ଯୋଗ୍ୟତା ଲିଜ୍ ବିବାଦ ନୁହେଁ ଏବଂ ଏହାର ବିଦ୍ୟମାନ ରାଉଟିଙ୍ଗ୍ ତ୍ରୁଟି ସେମାଣ୍ଟିକ୍ସ ରଖେ।

ସମ୍ବନ୍ଧିତ ଯନ୍ତ୍ରଗୁଡ଼ିକ ଅଲଗା ରହିଥାଏ:

- OAuth ଅଧିବେଶନ ସ୍ଥାନ ହେଉଛି OAuth ଖାତା ପାଇଁ ପ୍ରକ୍ରିୟା-ସ୍ଥାନୀୟ ସଫ୍ଟ ବଣ୍ଟନ।
- ଆକାଉଣ୍ଟ୍ ସେମାଫୋରସ୍ ଅନୁଦାନ ଅନୁରୋଧ-ସମନ୍ୱୟ ଅନୁମତି ଏବଂ ଏକ ଅନୁରୋଧ ସମାପ୍ତ ହେଲେ ଶେଷ ହୁଏ।
- ଏକ୍ସକ୍ଲୁସିଭ୍ ପରିଚାଳିତ ଅଧିବେଶନ ଲିଜ୍ ହେଉଛି ଏକ ପି generation ଼ିର ବାଡ଼ ସହିତ ସ୍ଥାୟୀ ଜୀବନଚକ୍ର ମାଲିକାନା।

---

## ମଡେଲ୍ ଲକଆଉଟ୍।

**ପରିସର:** ପ୍ରଦାନକାରୀ + ସଂଯୋଗ + ମଡେଲ ତ୍ରିଗୁଣ।

**ସ୍ଥିତି ଅନୁଯାୟୀ ମୁଖ୍ୟ ପରିସର:** କେଉଁ ଚାବି ଏକ ଲକଆଉଟ୍ ( `open-sse/services/accountFallback/exactModelLock.ts` ରେ`resolveLockoutScope()` ) ଲେଖେ ତାହା ବିଫଳ ସ୍ଥିତି ସ୍ଥିର କରେ:

- `429` / `403` / `402` — ଏକ କୋଟା କିମ୍ବା ଅଧିକାର ସଙ୍କେତ — ଲକ୍ କରନ୍ତୁ।** କୋଟା ପରିବାର** : କୋଡେକ୍ସ ପାଇଁ ସମଗ୍ର `codex` / `spark` ପରିସର (ସଂଯୋଗର ପ୍ରତ୍ୟେକ `gpt-5*` ମଡେଲ୍), ଅନ୍ୟ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ `getQuotaScopedModelForProvider()` ପାଇଁ।
- `404` ଖାଲି ମଡେଲକୁ ଲକ୍ କରେ (`getModelLockKey()` ସଂକୀର୍ଣ୍ଣ `not_found`)।
- ଅନ୍ୟ କ status ଣସି ସ୍ଥିତି — `5xx` transport/server ବିଫଳତା ଏବଂ OmniRoute ର ନିଜସ୍ୱ ସିନ୍ଥେସାଇଜଡ୍ `502` ଗୁଣାତ୍ମକ ବ valid ଧତା — ରୁ ତାଲା ପକାଇଥାଏ।** ସଠିକ୍** provider/connection/model tuple କେବଳ। ଗୋଟିଏ ମଡେଲରେ ଏକ ଖରାପ ଷ୍ଟ୍ରିମ୍ ଖାତାର କୋଟା ବିଷୟରେ ପ୍ରମାଣ ନୁହେଁ; ଏହି ନିୟମ ପୂର୍ବରୁ `codex/gpt-5.6-luna` ଉପରେ ଗୋଟିଏ ଖାଲି ପ୍ରତିକ୍ରିୟା ସେହି ସଂଯୋଗର ପ୍ରତ୍ୟେକ `gpt-5*` ମଡେଲକୁ –-min ମିନିଟ୍ (ବ al ଼ିବା) ରୁଟରୁ ଅପସାରଣ କରିଥିଲା ଯେତେବେଳେ ଏହାର କୋଟା ଅସ୍ପୃଶ୍ୟ ଥିଲା।
- ଜଣେ କଲର୍ ର ସ୍ପଷ୍ଟ `scope` ବିକଳ୍ପ ସର୍ବଦା ଜିତେ (Antigravity ପାସ୍ `"exact"`)।

**ଉଦ୍ଦେଶ୍ୟ:** ଯେତେବେଳେ କେବଳ ଗୋଟିଏ ମଡେଲ ଉପଲବ୍ଧ ନାହିଁ କିମ୍ବା କୋଟା-ସୀମିତ ସେତେବେଳେ ଏକ ସଂପୂର୍ଣ୍ଣ ସଂଯୋଗକୁ ଅକ୍ଷମ କରନ୍ତୁ।

**ଉଦାହରଣଗୁଡିକ:**

- ପ୍ରତି ମଡେଲ କୋଟା ପ୍ରଦାନକାରୀ 429 ଫେରସ୍ତ କରୁଛନ୍ତି।
- ଗୋଟିଏ ନିଖୋଜ ମଡେଲ ପାଇଁ 404 ଫେରସ୍ତ କରୁଥିବା ସ୍ଥାନୀୟ ପ୍ରଦାନକାରୀ।
- ପ୍ରଦାନକାରୀ-ନିର୍ଦ୍ଦିଷ୍ଟ mode/model ଅନୁମତି ବିଫଳତା (ଯଥା, Grok ମୋଡ୍)

**କାର୍ଯ୍ୟାନ୍ୱୟନ:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`

### ମଡେଲ୍ କୁଲଡାଉନ୍ ଡ୍ୟାସବୋର୍ଡ (v3.8.0)

UI: ସେଟିଂସମୂହ → ମଡେଲ୍ କୁଲଡାଉନ୍ (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

ସହିତ ସକ୍ରିୟ ଲକଆଉଟ୍ ତାଲିକାଭୁକ୍ତ କରେ: ପ୍ରଦାନକାରୀ, ସଂଯୋଗ, ମଡେଲ୍, କାରଣ, expiresAt। ଅପରେଟରମାନେ କାର୍ଡରୁ ଏକ ମଡେଲକୁ ପୁନ - ସକ୍ଷମ କରିପାରିବେ।

**REST API:**

- `GET /api/resilience/model-cooldowns` — ସକ୍ରିୟ ଲକଆଉଟ୍ ତାଲିକା।
- `DELETE /api/resilience/model-cooldowns` — ମାନୁଆଲ୍ ପୁନ - ସକ୍ଷମ କରନ୍ତୁ। ଶରୀର: `{provider, connection, model}` Auth: ପରିଚାଳନା

### କୁଲଡାଉନ୍ ମ୍ୟାନେଜର୍।

UI: → କୁଲଡାଉନ୍ ମ୍ୟାନେଜର୍ (`src/app/(dashboard)/dashboard/resilience/cooldowns/`) ଉପରେ ନଜର ରଖିବା।

ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀ ପୃଷ୍ଠା ଖୋଲିବା ପରିବର୍ତ୍ତେ ପ୍ରତ୍ୟେକ ସଂଯୋଗ ପାଇଁ ଗୋଟିଏ ପୃଷ୍ଠା ଯାହା ଏକ କ୍ଷଣସ୍ଥାୟୀ କାରଣରୁ ରାଉଟିଙ୍ଗ୍ ବାହାରେ। ଏହା ସଂଯୋଗ କୁଲଡାଉନ୍, ମଡେଲ୍ ଲକଆଉଟ୍ ଏବଂ ଟର୍ମିନାଲ୍ ସ୍ଥିତିକୁ ତାଲିକାଭୁକ୍ତ କରେ, ଏକ ସଂଯୋଗ ପାଇଁ, କିମ୍ବା ଏକ ପ୍ରଦାନକାରୀଙ୍କ ସମସ୍ତ ସଂଯୋଗ ପାଇଁ ସେମାନଙ୍କୁ ସଫା କରେ, ଏବଂ ସର୍ବାଧିକ ସଜ୍ଜିତ କୁଲଡାଉନ୍ ନିୟମକୁ ସଂପାଦନ କରେ: `streamStallCooldown.enabled` ଏବଂ OAuth / API- କି `connectionCooldown` ଆଧାର କୁଲଡାଉନ୍ ଏବଂ ସର୍ବାଧିକ ବ୍ୟାକଅଫ୍ ଷ୍ଟେପ୍ ( `PATCH /api/resilience` ମାଧ୍ୟମରେ ସଞ୍ଚୟ)। ଟର୍ମିନାଲ୍ ଅବସ୍ଥା (`banned`, `expired`, `credits_exhausted`) ତାଲିକାଭୁକ୍ତ କିନ୍ତୁ ଏଠାରେ କେବେବି ସଫା ହୋଇନାହିଁ।

The** ତ୍ରୁଟି କୁଲଡାଉନ୍ ନିୟମ।** ସମାନ ପୃଷ୍ଠାରେ ଥିବା କାର୍ଡ, ଅପରେଟର୍ ତ୍ରୁଟି ନିୟମ (`settings.providerErrorRules`) ଏବଂ `PATCH /api/settings` — ମାଧ୍ୟମରେ ପ୍ରତି-ପ୍ରଦାନକାରୀ କ୍ୟାଚ୍-ସମସ୍ତ ଡିଫଲ୍ଟ (`settings.providerErrorDefaults`) କୁ ସଂପାଦନ କରେ §7 ଅଧୀନରେ “ଅପରେଟର୍ ଘୋଷିତ ନିୟମ” ଦେଖନ୍ତୁ। ଅବଧିଗୁଡିକ ହେଉଛି ଡିଫଲ୍ଟ (କ expl ଣସି ସ୍ପଷ୍ଟ କୁଲଡାଉନ୍ ନାହିଁ), 30 ମିନିଟ୍, 1 ଘଣ୍ଟା, 5 ଘଣ୍ଟା, 24 ଘଣ୍ଟା, କିମ୍ବା କଷ୍ଟମ୍ 1 ରୁ 43,200 ମିନିଟ୍ (30 ଦିନ)।

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: ପରିଚାଳନା):

- ସ୍ଥିତି ସହିତ `GET /api/resilience/cooldowns[?provider=]` — ସଂଯୋଗ, ଅବଶିଷ୍ଟ କୁଲଡାଉନ୍, ବ୍ୟାକଅଫ୍ ସ୍ତର, ଶେଷ ତ୍ରୁଟି ପ୍ରକାର ଏବଂ ମଡେଲ୍ ଲକଆଉଟ୍ (କ cred ଣସି ପ୍ରମାଣପତ୍ର ନାହିଁ)।
- `POST /api/resilience/cooldowns` — ଶରୀର `{connectionIds: string[]}` କିମ୍ବା `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` ଫେରସ୍ତ କରେ

### ଲକଆଉଟ୍ ସେଟିଂସମୂହ UI + ସଫଳତା-କ୍ଷୟ ପୁନରୁଦ୍ଧାର (v3.8.23)

ମଡେଲ୍ ଲକଆଉଟ୍ ସର୍ବଦା ଅନ୍-ହାର୍ଡକୋଡ୍ ଆଚରଣରୁ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ବିନ୍ୟାସଯୋଗ୍ୟ, ନିଜସ୍ୱ ସେଟିଂ କାର୍ଡ ଏବଂ ଏକ ସ୍ healing ୟଂ ଆରୋଗ୍ୟ ପୁନରୁଦ୍ଧାର ପଥ ସହିତ ଅପ୍ଟ-ଇନ୍ ବ feature ଶିଷ୍ଟ୍ୟକୁ ଗଲା।

**ସେଟିଂସମୂହ କାର୍ଡ:** ସେଟିଂସମୂହ → ମଡେଲ୍ ଲକଆଉଟ୍ (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)। ଏହା ହେଉଛି** ପୃଥକ** ଉପରେ କେବଳ ପଠନୀୟ `ModelCooldownsCard` ରୁ (ଯାହା କେବଳ _ ତାଲିକା_ ସକ୍ରିୟ ଲକଆଉଟ୍) — ନୂତନ କାର୍ଡ _ ପାରାମିଟରଗୁଡ଼ିକୁ ବିନ୍ୟାସ କରେ। ଡିଫଲ୍ଟଗୁଡିକ `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) ରେ ରୁହନ୍ତି:

| ସେଟିଂ                    | ଡିଫଲ୍ଟ।                            | ଅର୍ଥ                                                 |
| ----------------------- | -------------------------------- | --------------------------------------------------- |
| `enabled`               | `false`                          | ମାଷ୍ଟର ଟୋଗଲ୍ — ମଡେଲ୍ ଲକଆଉଟ୍ ହେଉଛି।** ଡିଫଲ୍ଟ ଭାବରେ ବନ୍ଦ।** । |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | ଅପଷ୍ଟ୍ରିମ ସ୍ଥିତି ଯାହା ଏକ ମଡେଲ-ସ୍କୋପଡ୍ ବିଫଳତା ଭାବରେ ଗଣନା କରେ। |
| `baseCooldownMs`        | `120_000` (120 s)                | ପ୍ରଥମ ବିଫଳତା ପାଇଁ ପ୍ରାରମ୍ଭିକ ଲକଆଉଟ୍ ଅବଧି।                   |
| `maxCooldownMs`         | `1_800_000` (30 ମିନିଟ୍)             | ବର୍ଦ୍ଧିତ କୁଲଡାଉନ୍ ଉପରେ କ୍ୟାପ୍।                             |
| `maxBackoffSteps`       | `10`                             | ସର୍ବାଧିକ ଏକ୍ସପେନ୍ସିନାଲ୍-ବ୍ୟାକ୍ଅଫ୍ ଏସ୍କାଲେସନ୍ ଷ୍ଟେପ୍।             |
| `useExponentialBackoff` | `true`                           | ବାରମ୍ବାର ବିଫଳତା କୁଲଡାଉନ୍ କୁ ତ୍ୱରାନ୍ୱିତ କରେ କି ନାହିଁ।           |

ସାଧାରଣ ସେଟିଂସମୂହ ଷ୍ଟୋର ମାଧ୍ୟମରେ ସେଟିଂସମୂହ ରହିଥାଏ ଏବଂ ସ୍ଥିରତା ସେଟିଂ ସ୍କିମା ମାଧ୍ୟମରେ ବ valid ଧ ହୁଏ; କାର୍ଡ କ୍ଲମ୍ପ୍ସ `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` ସହିତ) ଏବଂ `maxBackoffSteps`

**ସଫଳତା-କ୍ଷୟ ପୁନରୁଦ୍ଧାର:** ପୁନରୁଦ୍ଧାର ହେଉଛି।** ନୁହେଁ** ସମ୍ପୂର୍ଣ୍ଣ ସମୟ ସମାପ୍ତି। ଏକ ସୁସ୍ଥ ପ୍ରତିକ୍ରିୟା ମଡେଲର ବିଫଳତା ଗଣନାକୁ ପଛକୁ ଚାଲିଯାଏ ତେଣୁ ଏକ ମଡେଲ୍ ଯାହା ମିଡ୍ ୱିଣ୍ଡୋ ପୁନରୁଦ୍ଧାର କଲା ତା’ର ଟାଇମର୍ ପୂର୍ବରୁ ବ esc ିବା ବନ୍ଦ କରିଦିଏ (ଏବଂ ସଫା ହୁଏ)। ଏକ ସଫଳ କମ୍ବୋ ଟାର୍ଗେଟରେ, `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) କୁ କଲ୍ କରେ, ଯାହାକି।** ଅଧା** ଗଚ୍ଛିତ `failureCount` (`Math.floor(failureCount / 2)`); ଯେତେବେଳେ ଏହା `0` ରେ ପହଞ୍ଚେ, ଲକଆଉଟ୍ ଏଣ୍ଟ୍ରି ସଂପୂର୍ଣ୍ଣ ଭାବରେ ଡିଲିଟ୍ ହୋଇଯାଏ। ପ୍ରତିପକ୍ଷ `recordModelLockoutFailure()` ଏସ୍କାଲେସନ୍ ୱିଣ୍ଡୋ ମଧ୍ୟରେ ବିଫଳତା ଉପରେ ଗଣନାକୁ ବୃଦ୍ଧି କରିଥାଏ (ଏବଂ କୁଲଡାଉନ୍ କୁ ବ esc ାଇଥାଏ)। ଏହି ସଫଳତା-କ୍ଷୟ ସାଧା ଟାଇମର୍ ସମାପ୍ତି ସହିତ — ସହିତ ଉଭୟ ପଥ ଏକ ମଡେଲକୁ ପୁନ enable- ସକ୍ଷମ କରିପାରିବ।

### କ୍ରସ୍-କି ମଡେଲ୍ କୁଲଡାଉନ୍ (ଡିଫଲ୍ଟ ଭାବରେ ଅପ୍ଟ-ଇନ୍, ଅଫ୍)।

**ପରିସର:** ପ୍ରଦାନକାରୀ + ମଡେଲ୍, ସେହି ପ୍ରଦାନକାରୀଙ୍କର ପ୍ରତ୍ୟେକ connection/key ମଧ୍ୟରେ।

**ଉଦ୍ଦେଶ୍ୟ:** କି ପୁଲ୍ର ଆକାର ଦ୍ୱାରା ଗୁଣିତ ହେବା ପାଇଁ ଗୋଟିଏ କ୍ଷଣସ୍ଥାୟୀ ଅପଷ୍ଟ୍ରିମ୍ ଆଉଟେଜ୍ ବନ୍ଦ କରନ୍ତୁ। ଯେତେବେଳେ ଏକ ପ୍ରଦାନକାରୀଙ୍କର ଅନେକ ଭିନ୍ନ କିଗୁଡ଼ିକ ସମାନ ମଡେଲକୁ ଏକ କ୍ଷଣସ୍ଥାୟୀ ସର୍ଭର ତ୍ରୁଟି ସହିତ ଉତ୍ତର ଦିଅନ୍ତି, ଅବଶିଷ୍ଟ ଚାବିଗୁଡ଼ିକ ଦ୍ୱାରା ଘୂର୍ଣ୍ଣନ କରିବା ସମାନ ବିଫଳତାର ପ୍ରତ୍ୟେକ ପ୍ରୟାସକୁ ଜାଳିଦିଏ। ଥରେ ରାକ୍ଷୀ ଯାତ୍ରା କରିବା ପରେ ଏହା ALL କି ଉପରେ ମଡେଲକୁ ଅଳ୍ପ ସମୟ ପାଇଁ ଥଣ୍ଡା କରେ ତେଣୁ ରାଉଟିଙ୍ଗ୍ ତୁରନ୍ତ ଏକ ଭାଇଭାଇନ୍ ମଡେଲ୍ କିମ୍ବା ଟାର୍ଗେଟକୁ ଅଗ୍ରଗତି କରେ। ସମାନ ପ୍ରଦାନକାରୀ ଉପରେ ଥିବା ଅନ୍ୟ ମଡେଲଗୁଡିକ ଯୋଗ୍ୟ ଅଟନ୍ତି।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` ରେ `markAccountUnavailable()` ରୁ ରେକର୍ଡ ହୋଇଛି, `open-sse/services/accountFallback.ts` ରେ `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` ଦ୍ୱାରା ପରାମର୍ଶ କରାଯାଇଥିଲା, ଏବଂ `clearModelLock()`, `decayModelFailureCount()` (ସୁସ୍ଥ ପ୍ରତିକ୍ରିୟା) ଏବଂ `clearAllModelLockouts()` ଦ୍ୱାରା ସଫା କରାଯାଇଥିଲା। `scanTransientModelLock()` ଏବଂ କମ୍ବୋ କୁଲଡାଉନ୍ ହେଲପର୍ କ୍ଷୁଦ୍ର କମ୍ବୋ ପୁନ ry ଚେଷ୍ଟା ପାଇଁ `cross_key_model_cooldown` କ୍ଷଣସ୍ଥାୟୀ ଭାବରେ ଶ୍ରେଣୀଭୁକ୍ତ କରେ।

**ଆକ୍ରମଣକାରୀ:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (ଡିଫଲ୍ଟ `false`) ନହେବା ପର୍ଯ୍ୟନ୍ତ ବନ୍ଦ।
- କେବଳ >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ପରେ ଯାତ୍ରା (ଡିଫଲ୍ଟ `2`)** ପୃଥକ** `connectionId` s ସମାନ `(provider, model)` `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ମଧ୍ୟରେ ଏକ ଯୋଗ୍ୟତା ସ୍ଥିତି ସହିତ ବିଫଳ କରିଥାଏ (ଡିଫଲ୍ଟ `120000`)।
- ଗୋଟିଏ ଚାବି ବାରମ୍ବାର ବିଫଳ ହେବା ଏହାକୁ କେବେବି ଭ୍ରମଣ କରେ ନାହିଁ; କୁଲଡାଉନ୍ ଯାତ୍ରା କଲାବେଳେ ବିଫଳତା ୱିଣ୍ଡୋ ପୁନ ets ସେଟ୍ ହୁଏ।
- `429` ତାଲିକାଭୁକ୍ତ ହୋଇଥିଲେ ମଧ୍ୟ କଦାପି ଗଣନା କରାଯାଏ ନାହିଁ; କେବଳ କ୍ଷଣସ୍ଥାୟୀ 5xx କୋଡ୍ ଗ୍ରହଣ କରାଯାଇଛି (ଡିଫଲ୍ଟ `502,503,504`)।
- କୁଲଡାଉନ୍ ଅବଧି ହେଉଛି `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (ଡିଫଲ୍ଟ `45000`); ସମାପ୍ତି ଅଳସୁଆ ଏବଂ ଷ୍ଟଲ୍ failures/entries ପ read ଼ିବା ଏବଂ ଲେଖିବା ଉପରେ ଛେଦନ କରାଯାଇଛି, ଏକ ସୀମିତ ମାନଚିତ୍ର ସହିତ ତେଣୁ ରାଜ୍ୟ ସ୍ମୃତି ଲିକ୍ କରିପାରିବ ନାହିଁ।
- ବ tion କଳ୍ପିକ ପ୍ରଦାନକାରୀ ଫିଲ୍ଟର୍: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (କମା ଦ୍ୱାରା ପୃଥକ କାନୋନିକାଲ୍ id, = ସମସ୍ତ ପ୍ରଦାନକାରୀଙ୍କୁ ସେଟ୍ କରନ୍ତୁ)।

ରେଗ୍ରେସନ୍ ଗାର୍ଡ: `tests/unit/cross-key-model-cooldown.test.ts`

**ରାଜ୍ୟ:** ଲକଆଉଟ୍ ଧରାଯାଏ।** ମେମୋରୀ** `Map` `ModelLockoutEntry` `provider:connectionId:model` `provider:connectionId:exact:model` DB — _ ସେଟିଂସମୂହ ସ୍ଥିର ଅଛି; ସକ୍ରିୟ ଲକଆଉଟ୍ _ ଷ୍ଟେଟ୍_ ହେଉଛି ଏଫେମେରାଲ୍।

---

## 4। କୋଟା-ସେୟାର ସମନ୍ୱୟ ନିୟନ୍ତ୍ରଣ (v3.8.36)

ସଦସ୍ୟତା ଖାତା (GLM, MiniMax, ଇତ୍ୟାଦି) ପ୍ରାୟତ z କେବଳ ~ 1–3 ଏକକାଳୀନ ଅନୁରୋଧ ଗ୍ରହଣ କରେ। ଏହାଠାରୁ ଅଧିକ ଯାହା 429 ଏବଂ କୁଲଡାଉନ୍ ଟ୍ରିଗର କରିଥାଏ। ଏହା ତୀବ୍ର ଅଟେ।** କୋଟା-ଅଂଶୀଦାର।** (`qtSd/…`) କମ୍ବୋ, ଯେଉଁଠାରେ ଅନେକ API କି ଗୋଟିଏ ଅପଷ୍ଟ୍ରିମ୍ ଆକାଉଣ୍ଟ୍ ଅଂଶୀଦାର କରନ୍ତି। ତିନୋଟି ସ୍ତର ଏକ ଅଂଶୀଦାରୀ ଆକାଉଣ୍ଟକୁ ବନ୍ୟା ପରିସ୍ଥିତିରୁ ରକ୍ଷା କରେ।

### ପ୍ରତି-ସଂଯୋଗ ସମନ୍ୱୟ କ୍ୟାପ୍ (`max_concurrent`)

ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀ ସଂଯୋଗ ଏକ `max_concurrent` ଛାତ (`provider_connections.max_concurrent`, ସଂଯୋଗ ମୋଡାଲ / API / DB ରେ ସେଟ୍) ଘୋଷଣା କରିପାରିବ। କ limit ଣସି ସୀମା ପାଇଁ ଏହାକୁ ଖାଲି ଛାଡିଦିଅ। ଏହା ହେଉଛି ଏକକ ନବା ଯାହାକି — ତଳେ କ୍ରମିକୀକରଣ ସ୍ତରକୁ ଡ୍ରାଇଭ୍ କରେ ଏହାକୁ ଖାତାର ପ୍ରକୃତ ସମନ୍ୱୟ (ଯେପରିକି GLM ~ 1, MiniMax ~ 2) ରେ ସେଟ୍ କରେ।

ଏକ ନିର୍ଦ୍ଦେଶିତ ରଣନୀତି ସହିତ ଏକ କମ୍ବୋରେ, ଏକ ଟାର୍ଗେଟ୍ ଯାହାର ସଂଯୋଗ ସବୁ ସେମାନଙ୍କ କ୍ୟାପ୍ ଉପରେ ଅତିକ୍ରମ କରେ ଯେତେବେଳେ ଅନ୍ୟ ଏକ ଲକ୍ଷ୍ୟ ଅନୁରୋଧକୁ ସେବା କରିପାରିବ। ଯେତେବେଳେ ଏକ ଷ୍ଟେପ୍ କ connection ଣସି ସଂଯୋଗର ନାମ ନଥାଏ, ପ୍ରଦାନକାରୀଙ୍କ ଆକାଉଣ୍ଟ୍ ରଣନୀତି ସେହି ସଂଯୋଗଗୁଡ଼ିକ ମଧ୍ୟରେ ବାଛେ ଯାହାର ଏକ ସ୍ଲଟ୍ ଅଛି। ଯେତେବେଳେ କେହି କରିପାରିବେ ନାହିଁ, କିମ୍ବା ଯେତେବେଳେ କମ୍ବୋରେ ଗୋଟିଏ ଟାର୍ଗେଟ୍ ଥାଏ, କ step ଣସି ସଂଯୋଗର ନାମ ନଥିବା ଏକ ପଦକ୍ଷେପ ଏକ ସ୍ଲଟ୍ ପାଇଁ ଅପେକ୍ଷା କରେ। ଏକ ଷ୍ଟେପ୍ ଯାହା ଏହାର ସଂଯୋଗକୁ ନାମିତ କରେ, କିମ୍ବା କ strategy ଶଳ ପ୍ରତି ସଂଯୋଗରେ ଗୋଟିଏ ଲକ୍ଷ୍ୟରେ ବିସ୍ତାର ହୁଏ, ଏହାର ପ୍ରଦାନକାରୀଙ୍କର ନିଜସ୍ୱ ଆକାଉଣ୍ଟ୍ ଧାଡି ନହେବା ପର୍ଯ୍ୟନ୍ତ ଅପେକ୍ଷା କରେ ନାହିଁ: ଯେତେବେଳେ ପ୍ରତ୍ୟେକ ପଦକ୍ଷେପ ଏହି ଉପାୟରେ ଏଡ଼ାଇ ଦିଆଯାଏ, ଉତ୍ତର ହେଉଛି `429 concurrency_limited`। କମ୍ବୋରେ `0` ଉପରେ `queueDepth` ସହିତ, ଉଭୟ ପ୍ରକାରର ଷ୍ଟେପ୍ କମ୍ବୋ ଚାଲିବା ପୂର୍ବରୁ ଏକ ସ୍ଲଟ୍ ପାଇଁ `queueTimeoutMs` ପର୍ଯ୍ୟନ୍ତ ଅପେକ୍ଷା କରିଥାଏ।

### ପ୍ରତି-ମଡେଲ୍ ସମନ୍ୱୟ କ୍ୟାପ୍ (`modelConcurrency`)

ଏକ ସଂଯୋଗ ଅତିରିକ୍ତ ଭାବରେ ଏହାର `rateLimitOverrides` ମାନଚିତ୍ରରେ ପ୍ରତି ମଡେଲ୍ ସମନ୍ୱୟ ଛାତଗୁଡିକ ଘୋଷଣା କରିପାରିବ:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

ଏହାକୁ ସଂଯୋଗ ମୋଡାଲରେ ସେଟ୍ କରନ୍ତୁ (** ରେଟ୍ ସୀମା → ପ୍ରତି-ମଡେଲ୍ ସମନ୍ୱୟ କ୍ୟାପ୍ କୁ ଅତିକ୍ରମ କରେ।** , ପ୍ରତି ଧାଡିରେ ଗୋଟିଏ `model=cap` ) କିମ୍ବା ସମାନ JSON ଆକୃତି ସହିତ `PATCH /api/providers/[id]` ମାଧ୍ୟମରେ। ମୁଖ୍ୟ ଅର୍ଥ:

- **ସଂଯୋଗ-ପ୍ରଶସ୍ତ ବନାମ ମଡେଲ-ନିର୍ଦ୍ଦିଷ୍ଟ:** `maxConcurrent` ଅଂଶୀଦାର ସଂଯୋଗ-ପ୍ରଶସ୍ତ ଛାତ ରହିଥାଏ। ଯେତେବେଳେ ଉଭୟ ପ୍ରୟୋଗ ହୁଏ, ଉଭୟ ଗେଟ୍ ପରମାଣୁ ଭାବରେ ସମାନ କମ୍ପୋଜିଟ୍ ଗେଟ୍ (`global → provider → account → model`) ରେ ଅର୍ଜନ ହୁଏ। ପ୍ରଭାବଶାଳୀ ଆଚରଣ ହେଉଛି କଠୋର ପ୍ରଯୁଜ୍ୟ ସୀମା।
- **ପ୍ରକୃତ ମଡେଲ-କି ମେଳ:** ଚାବି ହେଉଛି — ସାଧାରଣତ the ଖାଲି ଅପଷ୍ଟ୍ରିମ ମଡେଲ id (`glm-5`) ରାଉଟିଙ୍ଗ ପରେ ଏକଜେକ୍ୟୁଟରକୁ ପଠାଯାଇଥିବା ମଡେଲ ଷ୍ଟ୍ରିଙ୍ଗ, କ୍ଲାଏଣ୍ଟ-ସାଇଡ୍ `provider/model` ଛଦ୍ମନାମ ନୁହେଁ (`zai/glm-5` `glm-5` ମେଳ ଖାଉ ନାହିଁ)। ମୂଲ୍ୟଗୁଡ଼ିକ ହେଉଛି ପଜିଟିଭ୍-ଇଣ୍ଟିଜର୍ ଏକକାଳୀନ-ଅନୁରୋଧ ଛାତ।
- **ସ୍ଥାନୀୟ ଧାଡି, କ no ଣସି ଆବିଷ୍କାର ନାହିଁ:** ବିଦ୍ୟମାନ queue/timeout ସେମାଣ୍ଟିକ୍ସ (ଟାଇପ୍ ହୋଇଥିବା `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ଆଡମିଶନ ତ୍ରୁଟି) ସହିତ ଅତିରିକ୍ତ ଅନୁରୋଧ ସ୍ଥାନୀୟ ଭାବରେ ଧାଡି। OmniRoute ଅପଷ୍ଟ୍ରିମ୍ ପଲିସି ଆବିଷ୍କାର କରେ ନାହିଁ କିମ୍ବା ଅନୁମାନ କରେ ନାହିଁ — ଏହା ଅପରେଟର୍ ବିନ୍ୟାସିତ ସଠିକ୍ ଛାତକୁ କାର୍ଯ୍ୟକାରୀ କରେ। ଏକ ସନ୍ତୁଳିତ ମଡେଲ ଗେଟ୍ ପ୍ରଦାନକାରୀଙ୍କୁ କଦାପି ଅକ୍ଷମ କରେ ନାହିଁ ଏବଂ ସ୍ଥାୟୀ ମଡେଲ ଲକଆଉଟ୍ ସୃଷ୍ଟି କରେ ନାହିଁ। ଅପଷ୍ଟ୍ରିମ 429/cooldown/fallback ଆଚରଣ ତ୍ରୁଟି ବ୍ୟାକଷ୍ଟପ୍ ରହିଥାଏ।
- **ପ୍ରତି-ସଂଯୋଗ, ପ୍ରତି-ପ୍ରକ୍ରିୟା ପରିସର:** କ୍ୟାପ୍ସ ଡାଟାବେସ୍ ସଂଯୋଗ ପ୍ରତି ଏବଂ ମେମୋରୀରେ ରଖାଯାଇଥାଏ, ତେଣୁ ସମାନ ଅପଷ୍ଟ୍ରିମ୍ API କି ବ୍ୟବହାର କରୁଥିବା ଦୁଇଟି ସଂଯୋଗ ପରସ୍ପର ସହିତ ସମନ୍ୱୟ କରନ୍ତି ନାହିଁ।
- **ଅସଂଗଠିତ ଅର୍ଥ ଅପରିବର୍ତ୍ତିତ:** ମାନଚିତ୍ରକୁ ବାଦ ଦେବା (କିମ୍ବା ଡ୍ୟାସବୋର୍ଡ ଫିଲ୍ଡକୁ ଖାଲି ଛାଡିବା) କ model ଣସି ମଡେଲ ଗେଟ୍ ଯୋଗ କରେ ନାହିଁ। କ universal ଣସି ସର୍ବଭାରତୀୟ ପ୍ରଦାନକାରୀ ସୀମା ନଦେଇ ଉଦାହରଣ ବିନ୍ୟାସ:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### ପ୍ରତି-ସଂଯୋଗ ଦ daily ନିକ ଅନୁରୋଧ କ୍ୟାପ୍ (`rpd`)

`rateLimitOverrides.rpd` କ୍ୟାପ୍ସ ପ୍ରତିଦିନ କେତେ ସଂଯୋଗ ଚାଟ୍ ଅନୁରୋଧ କରେ। ଏହାକୁ ସଂଯୋଗ ମୋଡାଲରେ ସେଟ୍ କରନ୍ତୁ (** ରେଟ୍ ସୀମା → RPD କୁ ଅତିକ୍ରମ କରେ।** ) କିମ୍ବା API ମାଧ୍ୟମରେ; `0` କିମ୍ବା ଏକ ଖାଲି କ୍ଷେତ୍ରର ଅର୍ଥ କ no ଣସି କ୍ୟାପ୍ ନାହିଁ:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **ପୁନ et ସେଟ୍:** `rolling` (ଡିଫଲ୍ଟ) ଗତ 24 ଘଣ୍ଟା ଗଣନା କରେ; `fixed` `rpdResetTime` (UTC, default `00:00`) ରେ ଏକ ନୂତନ ଦିନ ଆରମ୍ଭ କରେ।
- **ୱିଣ୍ଡୋ:** `rpdWindowHours` (1–24, ଡିଫଲ୍ଟ 24) କ୍ୟାପ୍ ଆବୃତ ସମୟକୁ ଛୋଟ କରିଥାଏ। ଅନେକ ଘଣ୍ଟା ପୂର୍ବରୁ ରୋଲିଂ ଗଣନା କରେ। `rpdResetTime` ରୁ ସେହି ଦ length ର୍ଘ୍ୟର ଫିକ୍ସଡ୍ ଗଣନା ୱିଣ୍ଡୋ ଏବଂ ପ୍ରତିଦିନ ସେଠାରୁ ଆରମ୍ଭ ହୁଏ: `00:00` ରୁ `5` 05, 10, 15, 20 ଏବଂ 00 ଘଣ୍ଟାରେ ପୁନ ets ସେଟ୍ କରେ।
- **କ’ଣ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ:** ପ୍ରଦାନକାରୀଙ୍କୁ ଦିଆଯାଇଥିବା ପ୍ରତ୍ୟେକ ଚାଟ୍ ପ୍ରୟାସ, ବିଫଳ ଏବଂ ଡ୍ୟାସବୋର୍ଡ ମଡେଲ୍ ପରୀକ୍ଷା ଅନ୍ତର୍ଭୁକ୍ତ। ଏକ ଅନୁରୋଧ ସ୍ଥାନୀୟ ଧାଡ଼ି ମନା କରି ଏହାର ସ୍ଲଟ୍ ଫେରାଇଥାଏ।
- **କ୍ୟାପ୍ ରେ:** ସଂଯୋଗ `rate_limited_until` = ଏହାର ପରବର୍ତ୍ତୀ ପୁନ et ସେଟ୍ ପାଇଥାଏ, ଏବଂ ଅନୁରୋଧ ଅନ୍ୟ ଏକ ଆକାଉଣ୍ଟ କିମ୍ବା କମ୍ବୋ ଟାର୍ଗେଟକୁ ଯାଇଥାଏ। କ left ଣସିଟି ବାକି ନ ଥିବାରୁ, ଗ୍ରାହକ ଏକ ହାର-ସୀମା ତ୍ରୁଟି ପାଆନ୍ତି। ଏହା ଏକ ସ୍ଥାନୀୟ ପ୍ରତ୍ୟାଖ୍ୟାନ: କ break ଣସି ବ୍ରେକର୍ ବିଫଳତା ନାହିଁ, କ model ଣସି ମଡେଲ୍ ଲକଆଉଟ୍ ନାହିଁ।
- **କ୍ୟାପ୍ ପରିବର୍ତ୍ତନ କରିବା।** ପୁରାତନ ଲେଖିଥିବା ବିରାମକୁ ଉଠାଇଥାଏ ଏବଂ ଗଣନା ରଖେ। ପ୍ରଦାନକାରୀଙ୍କ ଦ୍ set ାରା ଏକ ଲମ୍ବା କୁଲଡାଉନ୍ ସେଟ୍ କଦାପି ଛୋଟ କିମ୍ବା ଉଠାଯାଏ ନାହିଁ।
- **ପୁନ art ଆରମ୍ଭ:** ଗଣନାଗୁଡିକ `key_value` (namespace `rpdCounters`) ରେ ରଖାଯାଏ, 15 ସେକେଣ୍ଡ ମଧ୍ୟରେ ଲେଖାଯାଇଥାଏ ଏବଂ ବନ୍ଦ ସମୟରେ।

### କୋଟା-ସେୟାର ଅନୁରୋଧ କ୍ରମିକୀକରଣ।

ଯେତେବେଳେ ଏକ କୋଟା-ସେୟାର ପ୍ରେରଣ ଏକ ସଂଯୋଗକୁ ଟାର୍ଗେଟ କରେ ଯାହା ଏକ ସକାରାତ୍ମକ `max_concurrent` ଘୋଷଣା କରେ, ସେଥିପାଇଁ ଏକକାଳୀନ ଅନୁରୋଧ।** ଖାତା** ପ୍ରତି-ସଂଯୋଗ ସେମାଫୋର (କି `qsconn:<connectionId>`) ମାଧ୍ୟମରେ କ୍ରମିକ ହୋଇଛି: ଅତିରିକ୍ତ ଅନୁରୋଧ।** ଧାଡିରେ ଅପେକ୍ଷା କର।** ଖାତାକୁ ବନ୍ୟା କରିବା ପରିବର୍ତ୍ତେ। ଏହା ହେଉଛି।** ବିଫଳ-ଖୋଲା।** — ଏକ ପଠାଯାଇଥିବା ଅନୁରୋଧକୁ ପ୍ରତ୍ୟାଖ୍ୟାନ କରିବା ପରିବର୍ତ୍ତେ ଏକ ସ୍ଲଟ୍ ବିନା ଏକ ସନ୍ତୁଳିତ ଧାଡି କିମ୍ବା ସମୟ ସମାପ୍ତ ହୁଏ। ଟୋଗଲ୍ କରନ୍ତୁ।** ସେଟିଂସମୂହ → ସ୍ଥିରତା → ପ୍ରତି ସଂଯୋଗ ସମନ୍ୱୟ କୋଟା-ଅଂଶୀଦାର।** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, ଡିଫଲ୍ଟ ଅନ୍)। `max_concurrent` କ୍ୟାପ୍ ବିନା ଆଚରଣ ଅପରିବର୍ତ୍ତିତ।

> କୋଟା-ସେୟାର ରାଉଟିଙ୍ଗ୍ ଗେଟ୍ (`selectQuotaShareTarget`, DRR + P2C) ନିଜେ ବିଫଳ-ଖୋଲା ଏବଂ କେବଳ _deprioritizes_ ଏକ-କ୍ୟାପ୍ କନେକ୍ସନ୍ — ସହିତ ଏକ-ସଂଯୋଗ ପୁଲ୍ ସହିତ ଏହା କଠିନ ସୀମା କରିପାରିବ ନାହିଁ, ତେଣୁ ଏହି ସେମାଫୋର ପ୍ରକୃତରେ ବନ୍ୟା ଧାରଣ କରିଥାଏ।

### କମ୍ବୋ କୁଲଡାଉନ୍-ସଚେତନ ପୁନ ry ଚେଷ୍ଟା।

ରାଉଣ୍ଡ-ରୋବିନ, ଫ୍ୟୁଜନ୍ ଏବଂ ପାଇପଲାଇନ ବ୍ୟତୀତ ପ୍ରତ୍ୟେକ କମ୍ବୋ ରଣନୀତି ପାଇଁ (ଯେତେବେଳେ ସକ୍ଷମ ହୁଏ), ଏକ ଅନୁରୋଧ ଯାହାକି ଏକ SHORT କ୍ଷଣସ୍ଥାୟୀ କୁଲଡାଉନ୍ ପାଇଁ 429 କ୍ରିଷ୍ଟାଲାଇଜ୍ କରିବ ଏବଂ 429 — ଫେରାଇବା ପରିବର୍ତ୍ତେ ପୁନ-ପଠାଇବ, ଏହା ମିଥୁନ-ଶ୍ରେଣୀ TPM/RPM ୱିଣ୍ଡୋଗୁଡ଼ିକୁ (~ 60s ପୁନ ry- ପରେ) ମଲ୍ଟି-ମଡେଲ୍ କମ୍ବୋ ଉପରେ ଏକ ମଡେଲ୍ ଟାର୍ଗେଟ୍ କରେ। `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ରେ ସୀମିତ।** ସେଟିଂସମୂହ → ସ୍ଥିରତା।** ; `COMBO_COOLDOWN_WAIT_*` env vars ସେଠାରେ ଏକ ମୂଲ୍ୟ ସେଭ୍ ନହେବା ପର୍ଯ୍ୟନ୍ତ ଡିଫଲ୍ଟ ସେଟ୍ କରେ। ଏହା `quota_exhausted` (ମଧ୍ୟରାତ୍ରି ପର୍ଯ୍ୟନ୍ତ ଲକ୍) କିମ୍ବା auth/not-found କାରଣରୁ କେବେବି ଅପେକ୍ଷା କରେ ନାହିଁ। `comboTimeoutMs` ସେଟ୍ ସହିତ, ଏକ ଅପେକ୍ଷା ଯାହାକି ସେହି ସମୟସୀମା ଆରମ୍ଭ ହେବା ପୂର୍ବରୁ ଶେଷ ହୋଇପାରିବ ନାହିଁ (#18998): କମ୍ବୋ `COMBO_TIMEOUT` 504 ପରିବର୍ତ୍ତେ ଏହାର ଟର୍ମିନାଲ୍ ପ୍ରତିକ୍ରିୟା ସହିତ ଥରେ ଉତ୍ତର ଦେଇଥାଏ।

ଏକ ଟାର୍ଗେଟ୍ ଯାହାର ଲକ୍ ସରିଗଲା ଯେତେବେଳେ ଏକ ମନ୍ଥର ଟାର୍ଗେଟ୍ ମନା କରୁଥିଲା ତାହା ମାଗଣା ଅଟେ, ତେଣୁ କମ୍ବୋ ଧୀରକୁ ଅପେକ୍ଷା କରିବା ପରିବର୍ତ୍ତେ ଥରେ ଏକ ଅତିରିକ୍ତ ରାଉଣ୍ଡ ଆରମ୍ଭ କରେ। ଅତିରିକ୍ତ ରାଉଣ୍ଡ `maxAttempts` ଆଡକୁ ଗଣନା କରେ ନାହିଁ, କିନ୍ତୁ ଏହାର କଲ୍ `maxGlobalAttempts` ଆଡକୁ ଗଲା। ଯଦି ଏହା ବିଫଳ ହୁଏ, ପରବର୍ତ୍ତୀ ଅପେକ୍ଷା ସେହି ଲକ୍ଷ୍ୟଗୁଡିକ ପାଇଁ ଅଟେ ଯାହାକି ଆରମ୍ଭ ହେବାବେଳେ ତଥାପି ତାଲା ପଡିଥିଲା, ଏବଂ ସେହି ଅପେକ୍ଷା ଗଣନା କରିଥାଏ। ଯେତେବେଳେ କ wait ଣସି ଅପେକ୍ଷା କରିବାକୁ ଅନୁମତି ଦିଆଯାଏ ନାହିଁ, କିମ୍ବା ଯେତେବେଳେ `comboTimeoutMs` ଶେଷ ରାଉଣ୍ଡ ଅପେକ୍ଷା କମ୍ ସମୟ ଛାଡିଥାଏ, ସେଠାରେ କ extra ଣସି ଅତିରିକ୍ତ ରାଉଣ୍ଡ ନାହିଁ।

ଗୋଟିଏ ସଂଯୋଗରେ ପିନ୍ ହୋଇଥିବା ଏକ ଦେଶୀ-କୋଡେକ୍ସ ଟର୍ନ ପାଇଁ ରାଉଣ୍ଡ-ରୋବିନ୍ ଏହି ଅପେକ୍ଷାକୁ ବ୍ୟବହାର କରେ।

ଏକ କମ୍ବୋ `config.comboCooldownWaitEnabled: false` ସହିତ ଅପ୍ଟ ଆଉଟ୍ କରିପାରିବ। କେବଳ ଆକ୍ଷରିକ `false` ଏହି ଅଂଶୀଦାର କମ୍ବୋ ଅପେକ୍ଷା (ପୋଷ୍ଟ-ପଠାଇବା କୁଲଡାଉନ୍ ଏବଂ ପ୍ରି-ପଠାଇବା circuit-open/model-lock ଅପେକ୍ଷା) ଏବଂ ସେମାନଙ୍କର ଅପେକ୍ଷା-ବଜେଟ୍ ସମୟ ସମାପ୍ତ-ଚଟାଣ ବିସ୍ତାରକୁ ଅକ୍ଷମ କରିଥାଏ। ନିଖୋଜ କିମ୍ବା `true` ବିଶ୍ୱ ନୀତି ସଂରକ୍ଷଣ କରେ; `true` ସର୍ବଭାରତୀୟ ସ୍ତରରେ ଅକ୍ଷମତାକୁ ଅପେକ୍ଷା କରିପାରିବ ନାହିଁ। ଏକ ସ୍ପଷ୍ଟ `targetTimeoutMs` ତଥାପି ଜିତେ। ଏହି ଅପ୍ଟ-ଆଉଟ୍ ଅଲଗା ଦେଶୀ-କୋଡେକ୍ସ ଟର୍-ପିନ୍ ପ୍ରି-ପଠାଇବା ଅପେକ୍ଷା ପରିବର୍ତ୍ତନ କରେ ନାହିଁ।

ସମାନ ଗେଟ୍ ପ୍ରି-ପଠାଇବା ମାମଲା (#16319) କୁ ଆବୃତ କରେ: ଯେତେବେଳେ କ com ଣସି ପ୍ରୟାସ କରିବା ପୂର୍ବରୁ କମ୍ବୋ ର ପ୍ରତ୍ୟେକ ଟାର୍ଗେଟ୍ ଏଡ଼ାଇ ଦିଆଯାଏ କାରଣ ଏହାର ମଡେଲ୍ ଏକ ସ୍ୱଳ୍ପ କ୍ଷଣସ୍ଥାୟୀ ଲକଆଉଟ୍ ରେ ବସିଥାଏ, ଶୂନ-ପ୍ରୟାସ ପଥ ସମାନ ଛାତ ତଳେ ଲକ୍କୁ ଅପେକ୍ଷା କରିଥାଏ ଏବଂ `503 ALL_TARGETS_SKIPPED` ଉତ୍ତର ଦେବା ପରିବର୍ତ୍ତେ ପୁନ-ପଠାଇଥାଏ। ଯେତେବେଳେ କ wait ଣସି ଅପେକ୍ଷାକୁ ଅନୁମତି ଦିଆଯାଏ ନାହିଁ (ଛାତ, ପ୍ରୟାସ କିମ୍ବା ବଜେଟ୍ କ୍ଳାନ୍ତ, କିମ୍ବା ବ feature ଶିଷ୍ଟ୍ୟ ବନ୍ଦ), ଟର୍ମିନାଲ୍ ପ୍ରତିକ୍ରିୟା `429 rate_limit_error` କୁ `retry_after` / `reset_at` ବହନ କରୁଥିବା ପ୍ରାଥମିକ କ୍ଷଣସ୍ଥାୟୀ ଲକ୍ ସମାପ୍ତିରୁ ଅପଗ୍ରେଡ୍ କରେ। କୋଟା, auth ଏବଂ ମିଳିନଥିବା ଲକ୍ଗୁଡ଼ିକ ସୂଚକ -350 ରଖେ।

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

## 5. ଅନୁରୋଧ ଧାଡ଼ି ପ୍ରବେଶ ନିୟନ୍ତ୍ରଣ (Request Queue Admission Control) (v3.8.49 · issue #6593)

**ପରିସର (Scope)**: ସ୍ଥାନୀୟ per-provider+connection rate-limit ଧାଡ଼ି (`open-sse/services/rateLimitManager.ts`,
Bottleneck ଦ୍ୱାରା ସମର୍ଥିତ), ଉପରୋକ୍ତ ତିନୋଟି ଯନ୍ତ୍ରଣା (mechanism)ଠାରୁ ଗୋଟିଏ ସ୍ତର ତଳେ।

**`maxWaitMs` ଧାଡ଼ିରେ ଅପେକ୍ଷାକୁ ସୀମିତ କରେ; `executionMaxWaitMs` କାର୍ଯ୍ୟକାରିତାକୁ (execution) ସୀମିତ କରେ।**
ଏହି ଦୁଇଟି ଜାଣିଶୁଣି ପୃଥକ ରଖାଯାଇଛି, ଏବଂ କୌଣସି ଗୋଟିଏ ଅନ୍ୟଟିକୁ ପରିପୋଷଣ କରେ ନାହିଁ।

`resilienceSettings.requestQueue.maxWaitMs` ହେଉଛି **ଧାଡ଼ି-ଅପେକ୍ଷା ବଜେଟ୍ (queue-wait budget)**: ଏହା
provider slot ପାଇଁ ଅପେକ୍ଷା କରିବା ଏବଂ ତାପରେ QUEUED ଅବସ୍ଥାରେ ରହିବାକୁ ଅନ୍ତର୍ଭୁକ୍ତ କରେ, ଏବଂ job QUEUED ଛାଡ଼ି
କାର୍ଯ୍ୟକାରି ହେବା ଆରମ୍ଭ କରିବା ମୂହୂର୍ତ୍ତରେ ଏହାର ଟାଇମର୍ ବନ୍ଦ ହୋଇଯାଏ
(`rateLimitManager.ts`, `wrappedFn`)। ଏହାକୁ ଅତିକ୍ରମ କରୁଥିବା ଅନୁରୋଧ କେବେବି
upstream ପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚେ ନାହିଁ। ଡିଫଲ୍ଟ 30000ms, ଯାହା `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
ଦ୍ୱାରା `src/lib/resilience/settings.ts`ରେ ଯୋଗାଯାଏ ଏବଂ
`tests/unit/ratelimit-admission-control-6593.test.ts` ଦ୍ୱାରା ପିନ୍ ହୋଇଛି, ତେଣୁ ଏଥିରେ କୌଣସି ପରିବର୍ତ୍ତନ
ସେହି ଟେଷ୍ଟକୁ ଲାଲ (red) କରିଦିଏ, ଏହି ଅନୁଚ୍ଛେଦକୁ ନୀରବରେ ପୁରୁଣା (stale) ଛାଡ଼ିଦିଏ ନାହିଁ।

`resilienceSettings.requestQueue.executionMaxWaitMs` ହେଉଛି ଯାହା Bottleneck
job `expiration` ଭାବେ ଗ୍ରହଣ କରେ, ଯାହାର ଟାଇମର୍ କେବଳ dispatch ପରେ ଆରମ୍ଭ ହୁଏ। ଏହା
ନିଜର କୌଣସି upstream timeout ନଥିବା executorମାନଙ୍କ ପାଇଁ ଏକ ବ୍ୟାକଷ୍ଟପ୍ (backstop) ଅଟେ, ଏବଂ executorର ନିଜସ୍ୱ
fetch-start timeout ଅଧିକ ଲମ୍ବା ହେଲେ ଏହାକୁ ସେତିକିକୁ ବଢ଼ାଯାଏ, ଯେପରି ଏହା
ସୁସ୍ଥ ଚାଲୁଥିବା (in-flight) ପ୍ରତିକ୍ରିୟାକୁ କାଟିଦିଏ ନାହିଁ। ଡିଫଲ୍ଟ 600000ms (10 ମିନିଟ୍)।

ଧାଡ଼ି ବଜେଟ୍କୁ `expiration` ଭିତରକୁ ପରିପୋଷଣ କରିବା ହିଁ ଅତୀତରେ non-incremental
gatewayଗୁଡ଼ିକୁ ମଝିରେ (mid-flight) ବନ୍ଦ କରିଦେଉଥିଲା — ସେମାନେ ପ୍ରଥମ ବାଇଟ୍ ପୂର୍ବରୁ ବୈଧ ଭାବେ ମିନିଟ୍ ମିନିଟ୍ ଧରି
ଚାଲନ୍ତି — ଏବଂ ଏହିପାଇଁ ଏକ expiration `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ଭାବେ ପ୍ରଦର୍ଶିତ ହୁଏ, ଯେତେବେଳେ ଧାଡ଼ି ବଜେଟ୍
queue-timeout code ବହନ କରେ। ଯେକୌଣସିଟିକୁ `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) କିମ୍ବା dashboard
(**Settings → Resilience**) ମାଧ୍ୟମରେ override କରନ୍ତୁ। ଉଭୟ ସ୍ୱାଭାବିକକରଣ (normalise) ସମୟରେ 1ms–24h ମଧ୍ୟରେ clamp ହୁଅନ୍ତି।

**ଉଭୟ ପାଇଁ ପ୍ରାଥମିକତା (precedence):** env var କେବଳ _ଡିଫଲ୍ଟ_ ଯୋଗାଏ।
`resilienceSettings.requestQueue`ରେ ସଂରକ୍ଷିତ (persisted) ଏକ ମୂଲ୍ୟ
(dashboard / API patch, `key_value`ରେ ସଞ୍ଚିତ) ଏହା ଉପରେ ବିଜୟୀ ହୁଏ, ଏବଂ ପ୍ରତି-ସଂଯୋଗ (per-connection)
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ତାହା ଉପରେ ବିଜୟୀ ହୁଏ।
ତେଣୁ, ଯେଉଁ deploymentରେ ପୂର୍ବରୁ ସଂରକ୍ଷିତ ମୂଲ୍ୟ ଅଛି, ସେଥିରେ env var ସେଟ୍ କରିବା
କିଛି ବଦଳାଏ ନାହିଁ — ତାହା ବଦଳରେ ସଂରକ୍ଷିତ ସେଟିଂକୁ ଖାଲି କରନ୍ତୁ (clear) କିମ୍ବା ଅଦ୍ୟତନ କରନ୍ତୁ।

ଧାଡ଼ିରେ ରହିବା (queue residence) `maxWaitMs` ଦ୍ୱାରା ସୀମିତ; ତଳେ ଥିବା `maxQueueDepth`
ଏକକାଳୀନ କେତେ ଜଣ caller ଧାଡ଼ିରେ ରହିପାରିବେ ତାହାକୁ ସୀମିତ କରେ।

**ବଡ଼ି-ଉଲ୍ଲେଖିତ ପୁନଃଚେଷ୍ଟା (body-stated retries): pacing ବନାମ lockout।** ଏକ 429 ବଡ଼ି ନିଜର ଅପେକ୍ଷା ସମୟ
ଉଲ୍ଲେଖ କରିପାରେ (Gemini `RetryInfo.retryDelay`, "retry after Ns" ପାଠ୍ୟ), ଯାହା
`updateFromResponseBody` ପଢ଼େ। ଯେଉଁ ଅପେକ୍ଷା ସଂଯୋଗର `maxWaitMs` ଭିତରେ ବସେ
ତାହା pacing ଅଟେ: limiter ସେତିକି ସମୟ ପାଇଁ ନିଜର reservoir ଖାଲି କରିଦିଏ ଏବଂ ଧାଡ଼ିରେ ଥିବା callଗୁଡ଼ିକ
ତାହା ପୁଣି ଭରିଲେ dispatch ହୁଅନ୍ତି। `maxWaitMs`ଠାରୁ ଅଧିକ ଅପେକ୍ଷା ଏପରି କିଛି ନୁହେଁ ଯାହା
ଧାଡ଼ି ଅପେକ୍ଷା କରି ରହିପାରିବ — Gemini ସମାପ୍ତ ଦୈନିକ quota ପାଇଁ
`retryDelay: "86399s"` ଉତ୍ତର ଦିଏ। ପୁନଃନିର୍ମିତ 429 ଉପରେ relay ହୋଇଥିବା `Retry-After` (#16528)
ପୂର୍ବରୁ fallback engineକୁ ସେହି ସମୟ ପାଇଁ modelକୁ lock କରିବାକୁ ବାଧ୍ୟ କରେ, କିନ୍ତୁ
ଏହା ପାଇଁ limiterକୁ ମଧ୍ୟ ବିରାମ (pause) ଦେଲେ ଯେକୌଣସି call ଯାହା key ନିକଟରେ ଶୀଘ୍ର ପହଞ୍ଚେ
(ଉଦାହରଣ ସ୍ୱରୂପ resilience reset ପରେ) ତାହାକୁ ପୂରା `maxWaitMs` ପାଇଁ ଅଟକାଇ ରଖିବ। ଯେତେବେଳେ ଏପରି ଅପେକ୍ଷା ଏକ typed Google `RetryInfo`
detailରୁ ଆସେ (`google_rpc_retry_info` ଉତ୍ପତ୍ତି/provenance) ଏବଂ keyର limiter
ପୂର୍ବରୁ model ପାଇଁ scoped ହୋଇଥାଏ (ଦେଖନ୍ତୁ `getLimiterKey`), ସେହି 429 ସେହି ସଂଯୋଗରେ
ଏକ model lockout ହୋଇଯାଏ (`lockModelForLongBodyRetry`,
`open-sse/services/rateLimitManager/bodyRetryPause.ts`ରେ, 24hରେ capped), ଏବଂ
limiterକୁ ବିରାମ ବିନା ଛାଡ଼ିଦିଆଯାଏ। Account selection ସେହି lock ଉପରେ
`isModelLocked()` ମାଧ୍ୟମରେ ଏଡ଼ାଏ (skip), ଏବଂ ସେହି ସଂଯୋଗ ସହିତ ବାନ୍ଧା (pinned) targetମାନଙ୍କ ପାଇଁ combo pre-dispatch
gate ମଧ୍ୟ ଏଡ଼ାଏ। antigravityରେ, ଯାହାର limiter quota family ଅନୁଯାୟୀ, ସେହି lock
ଠିକ୍ ସେହି model ଉପରେ ହୁଏ, ଏହାର ଅନ୍ୟ quota lockଗୁଡ଼ିକ ପରି। ଯେତେବେଳେ ଏକ alias ଏହାକୁ ସେହି
model ସହିତ ସମାଧାନ (resolve) କରେ, client ଯାହା ମାଗିଥିବା ନାମ ମଧ୍ୟ lock ହୁଏ,
କାରଣ ସେହି ଯାଞ୍ଚଗୁଡ଼ିକ ଅନୁରୋଧିତ ନାମ ବ୍ୟବହାର କରନ୍ତି; ଏହା ଠିକ୍ ଭାବେ lock ହୁଏ (`lockExactModel`), ତେଣୁ
ଯେଉଁ alias ଏକ antigravity quota family କିମ୍ବା codex scope ଅତିକ୍ରମ କରେ ତାହା ନିଜକୁ କେବେ ମଧ୍ୟ lock କରେ ନାହିଁ। ଏକ
ଗଦ୍ୟ ଇଙ୍ଗିତ (prose hint), ଏକ untyped `retryDelay`, କିମ୍ବା
ସମଗ୍ର ସଂଯୋଗ ଦ୍ୱାରା ଅଂଶୀଦାର ହୋଇଥିବା limiter ବିରାମ (pause)କୁ ବଜାୟ ରଖେ। ଯେତେବେଳେ 429 ପଥ ନୂଆ ନିର୍ମାଣ କରିଥିବା limiter
ବିରାମ ନେଏ, ଯେଉଁ callerର ବାକି ଧାଡ଼ି ସମୟ ବିରାମ ଶେଷ ପୂର୍ବରୁ ଶେଷ ହୁଏ, ତାହାକୁ ତୁରନ୍ତ
queue-timeout code ସହିତ ଫେରାଇଦିଆଯାଏ (`checkLimiterPause`), ସେହି ସମୟ ପାଇଁ ଅପେକ୍ଷା ନ କରାଇ; ରେକର୍ଡ ହୋଇଥିବା ଶେଷ ସମୟ
limiter ନିର୍ମାଣ ପୂର୍ବରୁ anchor ହୋଇଥାଏ, ଯେଉଁଠାରେ Bottleneck ନିଜର refresh
ଘଡ଼ି ଆରମ୍ଭ କରେ, ଏବଂ reservoirରେ ପରବର୍ତ୍ତୀ କୌଣସି ପରିବର୍ତ୍ତନ ଏହାକୁ ଭୁଲିଯାଏ।
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` ଏବଂ
`tests/unit/rate-limit-body-retry-pause.test.ts` ଦ୍ୱାରା ଆଚ୍ଛାଦିତ (covered)।

**`maxQueueDepth` — opt-in ପ୍ରବେଶ ସୀମା (ନୂତନ)।** `resilienceSettings.requestQueue.maxQueueDepth`
ଗୋଟିଏ provider+connection ପାଇଁ ଏକକାଳୀନ କେତେଗୁଡ଼ିଏ ଅନୁରୋଧ ଧାଡ଼ିରେ ରହିପାରିବେ (ଏପର୍ଯ୍ୟନ୍ତ dispatch ହୋଇନାହାନ୍ତି)
ତାହାକୁ ସୀମିତ କରେ। ଯେତେବେଳେ ଧାଡ଼ିରେ ପୂର୍ବରୁ `maxQueueDepth`ଟି
ଅନୁରୋଧ ରହିଛି, ନୂତନ ଅନୁରୋଧକୁ `limiter.schedule()`ରେ ପହଞ୍ଚିବା **ପୂର୍ବରୁ** ଏକ typed
`code: "RATE_LIMIT_QUEUE_FULL"` error ସହିତ ଶୀଘ୍ର-ପ୍ରତ୍ୟାଖ୍ୟାନ (fast-reject) କରାଯାଏ
— ତେଣୁ ପ୍ରତ୍ୟାଖ୍ୟାନ ସଶସ୍ତ୍ର (cheap) ହୁଏ ଏବଂ ସେହି ଅନୁରୋଧ ପାଇଁ ଯେକୌଣସି downstream
prompt-compression / translation କାର୍ଯ୍ୟ ପୂର୍ବରୁ ଘଟେ। ଡିଫଲ୍ଟ `0` =
ଅକ୍ଷମ (disabled), ବିଦ୍ୟମାନ ଅସୀମିତ-ଧାଡ଼ି ଆଚରଣକୁ ବଜାୟ ରଖେ; 0–100000 ମଧ୍ୟରେ ସୀମିତ।
`RATE_LIMIT_MAX_QUEUE_DEPTH` (env) କିମ୍ବା
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch) ମାଧ୍ୟମରେ override କରନ୍ତୁ।

ପ୍ରବେଶ ଯାଞ୍ଚ ନିଜେ ଏକ ବିଶୁଦ୍ଧ ଫଙ୍କସନ୍ (pure function)
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), ତେଣୁ
ପ୍ରକୃତ Bottleneck limiter ବିନା ଏହା unit-test ହୋଇପାରିବ।

> #6593 କୁ ଖୋଲିଥିବା RFC ଏକ `bypassCompressionOnRateLimit`
> ଫ୍ଲାଗ୍ ମଧ୍ୟ ପ୍ରସ୍ତାବ ଦେଇଥିଲା। ଏହି repo ର `open-sse/services/compression/` ପାଇପଲାଇନ୍
> ହେଉଛି ଆଉଟବାଉଣ୍ଡ LLM ଅନୁରୋଧ ଉପରେ ପ୍ରମ୍ପ୍ଟ/କନ୍ଟେକ୍ସ୍ଟ କମ୍ପ୍ରେସନ୍ (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` ବ୍ଲକ୍ ନିକଟରେ),
> ସିନ୍ଥେସାଇଜ୍ ହୋଇଥିବା 429 body ଗୁଡ଼ିକ ଉପରେ HTTP ରିସପନ୍ସ କମ୍ପ୍ରେସନ୍ ନୁହେଁ — ଏକ ଆକ୍ଷରିକ bypass ଫ୍ଲାଗ୍ ପାଇଁ କୌଣସି ମେଳ ହେଉଥିବା code path ନାହିଁ। ସେହି ପ୍ରମ୍ପ୍ଟ-କମ୍ପ୍ରେସନ୍ ପଦକ୍ଷେପ ମଧ୍ୟ ବର୍ତ୍ତମାନ ଅନୁରୋଧ ପାଇପଲାଇନରେ `withRateLimit()` _ପୂର୍ବରୁ_ ଚାଲେ, ତେଣୁ
> କ୍ୟୁ-ଫୁଲ୍ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ଏହାକୁ ଏଡ଼ାଇବା ପାଇଁ ପୁନଃକ୍ରମଣ କରିବା ଏହି issue ର ପରିଧିଠାରୁ ଏକ ପୃଥକ, ବଡ଼
> ପରିବର୍ତ୍ତନ; ଏହା ଇଚ୍ଛାକୃତଭାବେ ଏଠାରେ କାର୍ଯ୍ୟକାରୀ କରାଯାଇ **ନାହିଁ** ଏବଂ ଯଦି CPU-ସଞ୍ଚୟ ଲାଭ ପୁନଃକ୍ରମଣ ଜୋଖିମ ଅପେକ୍ଷା ମୂଲ୍ୟବାନ ହୁଏ ତେବେ ଏହାକୁ follow-up ଭାବେ ଛଡ଼ା ଯାଇଛି।

### ରେଟ୍-ଲିମିଟ୍ ଅଟୋ-ଏନେବଲ୍ ସୁରକ୍ଷା ନେଟ୍ ଏବଂ କନେକସନ୍ ସୁରକ୍ଷା (`rateLimitProtection`)

**ଅଟୋ-ଏନେବଲ୍ ସୁରକ୍ଷା ନେଟ୍** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ଡିଫଲ୍ଟ `true`):
ଡିଫଲ୍ଟ ଅନୁଯାୟୀ, OmniRoute ସମସ୍ତ ସକ୍ରିୟ API-କି ପ୍ରୋଭାଇଡର୍ କନେକସନ୍ (`getProviderCategory(provider) === "apikey"`) ପାଇଁ ରେଟ୍-ଲିମିଟ୍ କ୍ୟୁ ସୁରକ୍ଷାକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ସକ୍ଷମ କରେ। ଏହା ନିଶ୍ଚିତ କରେ ଯେ rate-sensitive ଅପଷ୍ଟ୍ରିମ୍ API key ଗୁଡ଼ିକୁ ଆସୁଥିବା ଅନୁରୋଧଗୁଡ଼ିକ ଅପଷ୍ଟ୍ରିମ୍ 429 ତ୍ରୁଟିରେ burst ନ ହୋଇ Bottleneck ମାଧ୍ୟମରେ କ୍ୟୁ ଏବଂ ଥ୍ରୋଟଲ୍ ହୁଅନ୍ତି। ସୁରକ୍ଷା ନେଟକୁ `RATE_LIMIT_AUTO_ENABLE` ଏନଭାଏରନମେଣ୍ଟ ଭେରିଏବଲ୍ (`false`/`0`/`off` ଅକ୍ଷମ କରେ, `true`/`1`/`on` ଜୋରକରି ସକ୍ଷମ କରେ) ମାଧ୍ୟମରେ ଓଭରରାଇଡ୍ କରାଯାଇପାରେ, ଯାହା ସଂରକ୍ଷିତ ଡ୍ୟାସବୋର୍ଡ ସେଟିଂ (**ସେଟିଂସ୍ → ରେଜିଲିଏନ୍ସ୍** / `PATCH /api/resilience`) ଅପେକ୍ଷା ପ୍ରାଥମିକତା ପାଏ।

**ପ୍ରତି-କନେକସନ୍ `rateLimitProtection` ର ଅର୍ଥ (semantics):**
ପ୍ରତି-କନେକସନ୍ ରେଟ୍-ଲିମିଟ୍ ସୁରକ୍ଷା ପ୍ରୋଭାଇଡର୍ କନେକସନ୍ ଗୁଡ଼ିକରେ `rateLimitProtection` boolean ଫିଲ୍ଡ ମାଧ୍ୟମରେ ଟ୍ରାକ୍ କରାଯାଏ (SQLite ରେ `rate_limit_protection` ଭାବେ ସଂରକ୍ଷିତ):

- **ସ୍ପଷ୍ଟ ଅନ୍ (`rateLimitProtection === true`)**: ପ୍ରୋଭାଇଡର୍ ବର୍ଗ କିମ୍ବା ଅଟୋ-ଏନେବଲ୍ ସୁରକ୍ଷା ନେଟ୍ ଚାଲୁ ଅଛି କି ନାହିଁ ତାହା ନିର୍ବିଶେଷରେ, ଏହି କନେକସନ୍ ପାଇଁ ରେଟ୍-ଲିମିଟ୍ ସୁରକ୍ଷା ସ୍ପଷ୍ଟ ଭାବେ ସକ୍ଷମ କରାଯାଏ।
- **ସ୍ପଷ୍ଟ ଅଫ୍ (`rateLimitProtection === false`)**: ସ୍ପଷ୍ଟ ସୁରକ୍ଷାକୁ ଅକ୍ଷମ କରେ, କିନ୍ତୁ ସକ୍ରିୟ API-କି କନେକସନକୁ ଗ୍ଲୋବାଲ୍ ଅଟୋ-ଏନେବଲ୍ ସୁରକ୍ଷା ନେଟ୍ରୁ ବାଦ୍ ଦିଏ **ନାହିଁ**। `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) ରେ, `false` ଏବଂ `undefined` ସମାନ: କେବଳ `rateLimitProtection === true` କୁ ସ୍ପଷ୍ଟ ଓଭରରାଇଡ୍ ଭାବେ ଗଣାଯାଏ। ଯଦି `rateLimitProtection` `false` (କିମ୍ବା ସେଟ୍ ହୋଇନାହିଁ), ତେବେ ଏକ ସକ୍ରିୟ API-କି କନେକସନ୍ ତଥାପି ଅଟୋ-ଏନେବଲ୍ ସର୍ତ୍ତ ସହିତ ମେଳ ଖାଏ ଏବଂ ରେଟ୍-ଲିମିଟ୍ ସୁରକ୍ଷିତ ରହେ।
- **କୌଣସି ପ୍ରତି-କନେକସନ୍ ଅପ୍ଟ-ଆଉଟ୍ ନାହିଁ**: ଅନ୍ୟମାନଙ୍କ ପାଇଁ ଅଟୋ-ଏନେବଲ୍ ସକ୍ରିୟ ରଖି, ଜଣେ ଅପରେଟର୍ ବର୍ତ୍ତମାନ "ଏହି ଏକକ ସକ୍ରିୟ API-କି କନେକସନ୍ ରେଟ୍-ଲିମିଟ୍ କ୍ୟୁ ସୁରକ୍ଷା ବିନା ଚାଲିବା ଉଚିତ୍" ବୋଲି ବ୍ୟକ୍ତ କରିପାରିବେ ନାହିଁ। API-କି କନେକସନ୍ ଗୁଡ଼ିକୁ ରେଟ୍-ଲିମିଟ୍ କ୍ୟୁ ବିନା ସମ୍ପୂର୍ଣ୍ଣ ରୂପେ ଚଲାଇବା ପାଇଁ, ସୁରକ୍ଷା ନେଟକୁ ଗ୍ଲୋବାଲ୍ ଭାବେ ବନ୍ଦ କରିବାକୁ ପଡ଼ିବ (`RATE_LIMIT_AUTO_ENABLE=false` କିମ୍ବା `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)।

**ସମର୍ଥିତ ଲେଖା ପଥ (write paths):**

- **`POST /api/rate-limits`**: କୌଣସି କନେକସନ୍ ପାଇଁ `rateLimitProtection` ଟଗଲ୍ କରିବା ପାଇଁ ସମର୍ଥିତ ପରିଚାଳନା ଲେଖା ପଥ (`{ connectionId: string, enabled: boolean }`)। ଏହାକୁ `enabled: true` ସହିତ କଲ୍ କରିବା ସ୍ପଷ୍ଟ ସୁରକ୍ଷା ସକ୍ଷମ କରେ; `enabled: false` ସହିତ କଲ୍ କରିବା ସ୍ପଷ୍ଟ ସୁରକ୍ଷାକୁ ହଟାଏ (ଯଦିଓ ଅଟୋ-ଏନେବଲ୍ ଚାଲୁ ଥିଲେ ସକ୍ରିୟ API-କି କନେକସନ୍ ଗୁଡ଼ିକ ଗ୍ଲୋବାଲ୍ ସୁରକ୍ଷା ନେଟ୍ ଅଧୀନରେ ରହନ୍ତି)।
- **`PUT /api/providers/[id]`**: ଇଚ୍ଛାକୃତଭାବେ `rateLimitProtection` ଗ୍ରହଣ କରେ **ନାହିଁ** କିମ୍ବା ଫ୍ଲିପ୍ କରେ ନାହିଁ (#11278)। `PUT /api/providers/[id]` ମାଧ୍ୟମରେ ପ୍ରୋଭାଇଡର୍ କନେକସନ୍ ମେଟାଡେଟା ଅପଡେଟ୍ କରିବା ସଂରକ୍ଷିତ ରେଟ୍-ଲିମିଟ୍ ସୁରକ୍ଷା ଅବସ୍ଥାକୁ କେବେ ବଦଳାଏ ନାହିଁ।

---

## 6। ମନ୍ଥର-ଷ୍ଟ୍ରିମ୍ ଥ୍ରୋପପୁଟ୍ ୱାଚଡଗ୍ (# #9709)

ବ z କଳ୍ପିକ `resilienceSettings.streamRecovery.throughputWatchdog` ଗାର୍ଡ ଏକ ଅପଷ୍ଟ୍ରିମକୁ ଚିହ୍ନଟ କରେ ଯାହାକି ଏପର୍ଯ୍ୟନ୍ତ ପଠାଉଛି କିନ୍ତୁ ବିନ୍ୟାସିତ ଉପଯୋଗୀ-ଆଉଟପୁଟ ହାରଠାରୁ ସହାୟକ ଆଉଟପୁଟ୍ ଉତ୍ପାଦନ କରୁଛି \| ଏହା ଜାଣିଶୁଣି ନିଷ୍କ୍ରିୟ ସମୟ ସମାପ୍ତି ଠାରୁ ଭିନ୍ନ: ହୃଦସ୍ପନ୍ଦନ ଏବଂ ମେଟାଡାଟା ପୁନ tim ସେଟ୍ କରେ ନାହିଁ ଏବଂ ପ୍ରଗତି ଭାବରେ ଗଣନା କରେ ନାହିଁ \| ଏହା କଠିନ ପ୍ରୟାସ ସମୟସୀମା (# #9153) ଠାରୁ ମଧ୍ୟ ଭିନ୍ନ, ଯାହା ଆଉଟପୁଟ୍ ଗୁଣବତ୍ତାକୁ ଖାତିର ନକରି ଏକ ସମ୍ପୂର୍ଣ୍ଣ ସୁରକ୍ଷା ଛାତ ରହିଥାଏ \|

ୱାଚଡଗ୍ ଏକ ୱାର୍ମ ଅପ୍ ପିରିୟଡ୍ ଆବଶ୍ୟକ କରେ ଏବଂ ଏହା ବନ୍ଦ ହେବା ପୂର୍ବରୁ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ଗାଡ଼ି ୱିଣ୍ଡୋ \| ଏହା ଚାଟ୍ ସମାପ୍ତି ଏବଂ ପ୍ରତିକ୍ରିୟା API ଆଉଟପୁଟ୍ ଇଭେଣ୍ଟଗୁଡିକ (ଏକ ରକ୍ଷଣଶୀଳ UTF-8 ବାଇଟ୍ ପ୍ରକ୍ସି) ରୁ ଟେକ୍ସଟ୍ ଡେଲ୍ଟା ଗଣନା କରେ, କେବଳ ବ୍ୟବହାର ଏବଂ ଖାଲି ଘଟଣାକୁ ଉପେକ୍ଷା କରେ, ଏବଂ ଟୁଲ୍ କଲ୍ କିମ୍ବା ଯୁକ୍ତିଯୁକ୍ତ ଘଟଣାଗୁଡ଼ିକ ଉଡ଼ାଣ ସମୟରେ ବିଚାରକୁ ସ୍ଥଗିତ କରେ \| ଏହା ଡିଫଲ୍ଟ ଭାବରେ ଅକ୍ଷମ ହୋଇଛି ଏବଂ `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ସହିତ ସକ୍ଷମ ହୋଇପାରିବ (ଯାହା env ମୂଲ୍ୟ କେବଳ ଡିଫଲ୍ଟ — ଏକ ସଞ୍ଚିତ `resilienceSettings.streamRecovery.throughputWatchdog.enabled` ବୁଲିଅନ୍ ଜିତେ; ଏହି ଗାଇଡର ଉପରି ଭାଗରେ env-vs- ଡ୍ୟାସବୋର୍ଡ ପ୍ରାଥମିକତା ନୋଟ୍ ଦେଖନ୍ତୁ); ୱିଣ୍ଡୋ, ୱାର୍ମ ଅପ୍, ସର୍ବନିମ୍ନ ହାର, ଏବଂ ସର୍ବନିମ୍ନ ମାପଯୋଗ୍ୟ ଆଉଟପୁଟ୍ ସାଧାରଣ ସ୍ଥିରତା-ସେଟିଙ୍ଗ୍ ସ୍ normal ାଭାବିକ ସ୍ତର ଦ୍ୱାରା ସୀମିତ \|

ସକ୍ଷମ ହେଲେ, କେବଳ ଏକ ସକ୍ରିୟ ଅପଷ୍ଟ୍ରିମ ପ୍ରୟାସରେ ଏକ ୱାଚଡଗ୍ ଗର୍ଭପାତ ପ୍ରୟୋଗ କରାଯାଏ \| କ any ଣସି କ୍ଲାଏଣ୍ଟ-ଦୃଶ୍ୟମାନ ବାଇଟ୍ ପୂର୍ବରୁ, ବିଦ୍ୟମାନ ସମାନ-ଆକାଉଣ୍ଟ୍ ଶୀଘ୍ର ପୁନରୁଦ୍ଧାର ପଥ ପ୍ରୟାସକୁ ପୁନ op ଖୋଲିପାରେ \| ପ୍ରତିଶ୍ରୁତି ପରେ, stream ରଣା କଦାପି ଅନ୍ଧ ଭାବରେ ପୁନ play ଚିତ୍ରିତ ହୁଏ ନାହିଁ; କେବଳ ବିଦ୍ୟମାନ ସୁରକ୍ଷିତ ମିଡ୍-ଷ୍ଟ୍ରିମ୍ ଜାରି ଚୁକ୍ତିନାମା ଏକ ସଫିକ୍ସ ସିଲେଇ କରିପାରିବ \| ଫାଇନାଲାଇଜେସନ୍ ଏକକ-ସଟ ରହିଥାଏ, ତେଣୁ ବ୍ୟବହାର ଆକାଉଣ୍ଟିଂ ଏବଂ ସେମାଫୋର ରିଲିଜ୍ ନକଲ ନୁହେଁ \|

---

## 7। ଅପଷ୍ଟ୍ରିମ୍ ସ୍ଥିତି ପୁନ at ସ୍ଥାପନ (ଭୁଲ୍ କୋଟା ତ୍ରୁଟି)।

**ପରିସର:** ଗୋଟିଏ ଅପଷ୍ଟ୍ରିମ ଗେଟୱେ ଯାହା ଭୁଲ HTTP ସ୍ଥିତି ସହିତ ଅସ୍ଥାୟୀ କୋଟା କ୍ଲାନ୍ତ ବିଷୟରେ ରିପୋର୍ଟ କରେ।

**ଉଦ୍ଦେଶ୍ୟ:** ଏକ ବିଭ୍ରାନ୍ତିକର ସ୍ଥିତି BEFORE ବର୍ଗୀକରଣକୁ ସଂଶୋଧନ କରନ୍ତୁ, ତେଣୁ ଡାଉନ୍ଷ୍ଟ୍ରିମ୍ ଗ୍ରାହକ (ଫଲବ୍ୟାକ୍ ଇଞ୍ଜିନ୍, କମ୍ବୋ ଏଗ୍ରିଗେସନ୍, କ୍ଲାଏଣ୍ଟ ମୁହାଁ ପ୍ରତିକ୍ରିୟା) ବିଫଳତାର ପ୍ରକୃତ ପୁନ ry ଚେଷ୍ଟା ପ୍ରକୃତି ଦେଖନ୍ତୁ।

କିଛି ଗେଟୱେଗୁଡିକ TEMPORARY କୋଟା କ୍ଲାନ୍ତକୁ ପୁନ ry ଚେଷ୍ଟାଯୋଗ୍ୟ HTTP ସ୍ଥିତି ସହିତ ସଙ୍କେତ କରେ। `agentrouter.org` ମାନକ `429` ପରିବର୍ତ୍ତେ ଏକ ଚାଇନିଜ୍ ଶରୀର (`用户额度不足` / `额度不足`) ସହିତ `403` (ବେଳେବେଳେ `400`) ଫେରସ୍ତ କରେ। Claude କୋଡ୍ ପରି ଗ୍ରାହକମାନେ `403` ସ୍ଥାୟୀ ଭାବରେ ଗ୍ରହଣ କରନ୍ତି ଏବଂ ଅଧିବେଶନକୁ ପରିତ୍ୟାଗ କରନ୍ତି, ଏବଂ ସଂଶୋଧନ ବିନା ଫଲବ୍ୟାକ୍ ଇଞ୍ଜିନ୍ ଏହାକୁ କୋଟା ଇଭେଣ୍ଟ ପରିବର୍ତ୍ତେ `AUTH_ERROR` ଭାବରେ ଶ୍ରେଣୀଭୁକ୍ତ କରିବ।

**କାର୍ଯ୍ୟାନ୍ୱୟନ:**

- ରେଜିଷ୍ଟ୍ରି + ମ୍ୟାଚର୍: `open-sse/config/upstreamStatusRestatement.ts` — ପ୍ରତି-ପ୍ରଦାନକାରୀ ନିୟମର ତାଲିକା (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` ମାଧ୍ୟମରେ ମେଳ।
- କଲ୍ ସାଇଟ୍: `open-sse/handlers/chatCore.ts` ରେ `providerFailure:` ବ୍ଲକ୍ (ପାଖାପାଖି ଧାଡ଼ି 3654), `parseUpstreamError()` ଏକ ତ୍ରୁଟି HTTP ସ୍ଥିତି (`!providerResponse.ok`) ସହିତ ଏକ ଅପଷ୍ଟ୍ରିମ୍ ପ୍ରତିକ୍ରିୟାକୁ ବିଶ୍ଳେଷଣ କରିବା ପରେ, ଏବଂ ଯେକ any ଣସି ଶ୍ରେଣୀକରଣ ଚାଲିବା ପୂର୍ବରୁ, ତେଣୁ ପ୍ରତ୍ୟେକ ଡାଉନ୍ଷ୍ଟ୍ରିମ୍ ଗ୍ରାହକ ସଂଶୋଧିତ ସ୍ଥିତି ଦେଖନ୍ତି। ଏକ `200` SSE ଷ୍ଟ୍ରିମ୍ ଭିତରେ ଏମ୍ବେଡ୍ ହୋଇଥିବା ତ୍ରୁଟିଗୁଡ଼ିକ ଏକ ପୃଥକ, ପରବର୍ତ୍ତୀ ଷ୍ଟ୍ରିମ୍-ପାର୍ସିଂ ପଥ ଅନୁସରଣ କରେ ଏବଂ ଅଟେ।** ନୁହେଁ** ଆଜି ଏହି ହୁକ୍ ଦ୍ୱାରା ଆଚ୍ଛାଦିତ ହୋଇଛି — ଏକ ଜଣାଶୁଣା ସୀମିତତା, ଏପର୍ଯ୍ୟନ୍ତ ଏଜେଣ୍ଟ୍ରୋଟରର ମିଷ୍ଟାଟସ୍ ପାଇଁ ଆବଶ୍ୟକ ନୁହେଁ (ଯାହାକି ଏକ ତ୍ରୁଟି HTTP ସ୍ଥିତି ଭାବରେ ଦେଖାଯାଏ)।
- ପୁନ ry ଚେଷ୍ଟା ଯୋଗ୍ୟତା: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) ରେ ଅଛି, ତେଣୁ ଏକ ପୁନ ated ସ୍ଥାପିତ ତ୍ରୁଟି ଏକ ମୃତ `403` ପରି ସର୍ଫେସ୍ କରିବା ପରିବର୍ତ୍ତେ ଏକ ପ୍ରକୃତ ପୁନ ry ଚେଷ୍ଟା ୱିଣ୍ଡୋ ବହନ କରେ।
- ସିନ୍ଥେଟିକ୍ `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) କେବଳ ଅବଶିଷ୍ଟ ପ୍ରତିକ୍ରିୟା ଯାହା କହିଥାଏ।** କ୍ଲାଏଣ୍ଟ** ; ଏହା ନିଜେ ସଂଯୋଜନର ଆଭ୍ୟନ୍ତରୀଣ cooldown/lockout ଅବଧି — ନୁହେଁ ଯାହା ପ୍ରକୃତରେ ପୁନ mechanism ସ୍ଥାପିତ ତ୍ରୁଟିକୁ ନିୟନ୍ତ୍ରଣ କରିଥାଏ (କନେକ୍ସନ୍ କୁଲଡାଉନ୍ ର ବ al ୁଥିବା ବ୍ୟାକଅଫ୍, §2, API- କି ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଆଧାର `3s` ; କିମ୍ବା ମଡେଲ ଲକଆଉଟ୍, §3, ପ୍ରତି ଏଜେଣ୍ଟ-କୋଟା ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ)। ରାଉଟର 60 ୦ ଦଶକର ୱିଣ୍ଡୋ ଅପେକ୍ଷା ଶୀଘ୍ର ପୁନ ret ଚେଷ୍ଟା କରିବାକୁ ଯୋଗ୍ୟ ହୋଇପାରିବ, ଯାହାକି ଗ୍ରାହକ — ଉଦ୍ଦେଶ୍ୟମୂଳକ ହେଡରୁମକୁ ବିଜ୍ଞାପନ କରେ, ଏକ ତ୍ରୁଟି ନୁହେଁ।

ସ୍ଥାୟୀ ତ୍ରୁଟିଗୁଡିକ (ଏଜେଣ୍ଟ୍ରଉଟରର `无权访问模型` — ଏହି ମଡେଲକୁ କ access ଣସି ପ୍ରବେଶ ନାହିଁ) NEVER ପୁନ ated ସ୍ଥାପିତ ହୋଇଛି: `textMarkers` ହିଟ୍ ହୋଇଥିଲେ ମଧ୍ୟ `excludeMarkers` ନିୟମକୁ ଭେଟୋ କରେ, ତେଣୁ ତ୍ରୁଟି ଏହାର ମୂଳ ସ୍ଥିତିକୁ ରଖେ ଏବଂ କିଛି ଚିରଦିନ ପାଇଁ ପୁନର୍ବାର ଚେଷ୍ଟା କରେ ନାହିଁ। ମେଳକ ପ୍ରଦାନକାରୀ ବର୍ଗୀକରଣ ନିୟମ ( `open-sse/config/providerErrorRules.ts` ରେ`agentrouter-model-access-denied` : `reason: "auth_error"`, `scope: "model"`, ଏକ `6h` ଘୋଷିତ ବେସ୍ କୁଲଡାଉନ୍) `checkFallbackError` (`open-sse/services/accountFallback.ts`) ଦ୍ ed ାରା ପରାମର୍ଶ କରାଯାଏ _ ଜେନେରିକ୍ ଆପିକି-ବର୍ଗ `FORBIDDEN` ପ୍ରାରମ୍ଭ-ରିଟର୍ନ, `honorsRuleLockScope(provider)` (#10334 — ସମ୍ପ୍ରତି `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ଅନୁମତି ତାଲିକା ମାଧ୍ୟମରେ ଏଜେଣ୍ଟ୍ରୋଟର- `providerErrorRules.ts`) ଦ୍ୱାରା ପରାମର୍ଶ ଦିଆଯାଇଛି। ନିୟମର ଘୋଷିତ 6h କୁଲଡାଉନ୍ `fallbackResult.baseCooldownMs` ଭାବରେ ପ୍ରବାହିତ ହୁଏ, କିନ୍ତୁ ଏହା ଏପର୍ଯ୍ୟନ୍ତ ପୂର୍ବ-ମଡେଲ୍-କୋଟା ଲକଆଉଟ୍ ପଥ (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, କୁଲଡାଉନ୍ ଉତ୍ସ ବ୍ୟତୀତ #10334 ଦ୍ chang ାରା ଅପରିବର୍ତ୍ତିତ) କୁ ଫିଡ୍ କରେ: ଏହା ଅନ୍ୟ ମଡେଲ ଲକଆଉଟ୍ ପରି, ଡିଫଲ୍ଟ `mlSettings.maxCooldownMs` / 30min), ଏବଂ ଅନ୍ୟ ମଡେଲ ଲକଆଉଟ୍ `1_800_000ms` ହାର୍ଡକୋଡ୍ ଲକ୍ଆଉଟ୍ ନିୟମ, `"auth_error"` `"forbidden"` କେବଳ କୁଲଡାଉନ୍ ଅବଧି ଶେଷ-ଟୁ-ଏଣ୍ଡକୁ ସମ୍ମାନିତ କରେ, କାରଣ ଷ୍ଟ୍ରିଙ୍ଗ୍ ନୁହେଁ — ସଂଯୋଗ ନିଜେ ସକ୍ରିୟ ରହିଥାଏ; ସମାନ ସଂଯୋଗରେ ଭାଇଭଉଣୀ ମଡେଲଗୁଡିକ ପ୍ରଭାବିତ ନୁହଁନ୍ତି।

ପୁନ Rest ସ୍ଥାପିତ କୋଟା ତ୍ରୁଟି (`额度不足`) ଉତ୍ପାଦନରେ ଏକ ପ୍ରଦାନକାରୀ ନିୟମରେ ପହଞ୍ଚେ (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, ନିଜସ୍ୱ — ର ଘୋଷିତ କୁଲଡାଉନ୍ ସ୍ଥିରତା ସ୍ତରର ମାପାଯାଇଥିବା ବ୍ୟାକଅଫ୍ ଡିଫଲ୍ଟ ପ୍ରଯୁଜ୍ୟ ନୁହେଁ)। ଯେହେତୁ #10334, `scope` `ProviderErrorRuleMatch` ଉପରେ IS end-to-end ଖାଇଲା, କିନ୍ତୁ** କେବଳ** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ଅନୁମତି ତାଲିକାରେ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ (`providerErrorRules.ts` — ଆଜି କେବଳ `"agentrouter"`, `honorsRuleLockScope()` ମାଧ୍ୟମରେ ଗେଟେଡ୍)। ଅନ୍ୟ ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ `scope` ସୂଚନାଯୋଗ୍ୟ ରହିଥାଏ, ଠିକ୍ #10334 ପୂର୍ବରୁ। `checkFallbackError` ମେଳ ହୋଇଥିବା ନିୟମର ପରିସରକୁ `fallbackResult.ruleScope` ଭାବରେ ପୃଷ୍ଠଭୂମି କରେ; `isAgentrouterConnectionQuotaScope()` `src/sse/services/auth.ts` `ruleScope` `"connection"` `quota_exhausted` `permanent` `creditsExhausted` — `"connection"` ଦୁଇ ଗ୍ରାହକ ଏହାକୁ ଡାକନ୍ତି:

- **ସ୍ଥିରତା।** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): ପାସ୍-ପ୍ରଦାନକାରୀରେ ପଡ଼ିବା ପରିବର୍ତ୍ତେ।** ପ୍ରତି-ମଡେଲ୍।** ଲକଆଉଟ୍ ଶାଖା (ଏଜେଣ୍ଟ୍ରୋଟର ହେଉଛି `passthroughModels: true` → `hasPerModelQuota()` ରିଟର୍ନ `true`), ଏହା ଏକ ପ୍ରୟୋଗ କରେ।** ଅସ୍ଥାୟୀ ସଂଯୋଗ କୁଲଡାଉନ୍।** — `testStatus: "unavailable"` + `rateLimitedUntil` `credits_exhausted` `banned` `expired` — `disableCooling: true` (#2997) ସହିତ ସଂଯୋଗ ପାଇଁ ଏଡ଼ାଇ ଦିଆଗଲା: ସେହି ଅପ୍ଟ-ଆଉଟ୍ ପ୍ରତି ମଡେଲ୍ ଲକଆଉଟ୍ କୁ ମଧ୍ୟ ଛାଡିଦିଏ, ତେଣୁ ସଂଯୋଗଟି ନିୟମିତ ରହିଥାଏ (ନିମ୍ନରେ “ପ୍ରତି-ସଂଯୋଗ କୁଲିଂ ଅପ୍ଟ-ଆଉଟ୍” ଦେଖନ୍ତୁ)।
- **ସମାନ ଅନୁରୋଧ କମ୍ବୋ ରାଉଟିଙ୍ଗ୍।** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ସମାନ ରାକ୍ଷୀ ଇନ-ମେମୋରୀ `exhaustedConnections` ସେଟ୍, କିଡ୍ `${provider}:${connectionId}` ରେ ସଂଯୋଗକୁ ଚିହ୍ନିତ କରେ। ଏହା କେବଳ ଏକ ଅବଶିଷ୍ଟ SAME-REQUEST ଟାର୍ଗେଟକୁ ଏଡ଼ାଇ ଦେଇଥାଏ ଯାହା ନିଜେ ସେହି ସଠିକ୍ `connectionId`_ କୁ ନିଜ ଟାର୍ଗେଟ୍ ବସ୍ତୁରେ (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` ସନ୍ଧାନ ପୂର୍ବରୁ) — ଏକ ସାଧା ମଡେଲ୍-ତାଲିକା କମ୍ବୋରେ ବହନ କରିଥାଏ, ଯେଉଁଠାରେ ଭାଇଭାଇନ୍ ଟାର୍ଗେଟ୍ଗୁଡ଼ିକ ନିଜେ କ pin ଣସି ପିନ୍ଡ୍ `connectionId` ବହନ କରନ୍ତି ନାହିଁ ଏବଂ ପ୍ରତିକ୍ରିୟା କେବଳ `X-OmniRoute-Selected-Connection-Id` ହେଡର୍ ଠାରୁ ପ୍ରତି-ପଠାଯାଇଥାଏ। ସେହି ସାଧାରଣ ମାମଲା ପାଇଁ, ଅବଶିଷ୍ଟ ଗୋଡରୁ ପ୍ରକୃତ ସଂରକ୍ଷଣ ହେଉଛି NOT ଏହି ସେଟ୍ — ଏହା ଉପରେ ସ୍ଥିରତା ସ୍ତର (ସଂଯୋଗର `rateLimitedUntil` ବର୍ତ୍ତମାନ ଭବିଷ୍ୟତରେ ଅଛି) ବିଫଳତା ପାଇଁ `transientRateLimitedProviders` ଦମନ କରୁଥିବା ଏହି ସମାନ ରାକ୍ଷୀ ସହିତ ମିଳିତ ହୋଇଛି (“ଦୁଇ ପର୍ଯ୍ୟାୟ ଡିଜାଇନ୍” ଦେଖନ୍ତୁ ଏବଂ `targetExhaustion.ts` ଶାଖାରେ `isAgentrouterConnectionQuotaScope` ଶାଖା ଉପରେ କୋଡ୍ ମନ୍ତବ୍ୟ) ପ୍ରଦାନକାରୀଙ୍କ ଅବଶିଷ୍ଟ ଗୋଡ ପାଇଁ `allowRateLimitedConnection` NOT, ତେଣୁ ପରିଚୟ ଚୟନର `combo.ts` ଫିଲ୍ଟର୍ (`open-sse/services/combo.ts:1005-1013`) ସାଧାରଣ ଭାବରେ ସମ୍ମାନିତ ହୁଏ ଏବଂ ଅବଶିଷ୍ଟ ଗୋଡ ଏକ ଭିନ୍ନ, ତଥାପି ଯୋଗ୍ୟ ଏଜେଣ୍ଟ୍ରୋଟର ସଂଯୋଗ ବାଛିଥାଏ କିମ୍ବା ଉପଲବ୍ଧ କ `:2734-2738` ଣସି ପ୍ରମାଣପତ୍ର — `src/sse/services/auth.ts:1238` ଏହି ଶାଖାକୁ ଥଣ୍ଡା ହୋଇଯାଇଥିବା ସଂଯୋଗକୁ ଫେରିବାକୁ ବାଧ୍ୟ କରେ ନାହିଁ `rateLimitedUntil`

### ଦୁଇ-ପର୍ଯ୍ୟାୟ ଡିଜାଇନ୍: ସ୍ଥିତି ପୁନ at ସ୍ଥାପନ, ତାପରେ ବର୍ଗୀକରଣ।

ସ୍ଥିତି ପୁନ at ସ୍ଥାପନ (`upstreamStatusRestatement.ts`) ଏବଂ ପ୍ରଦାନକାରୀ ଶ୍ରେଣୀକରଣ ନିୟମ (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) ହେଉଛି ପୃଥକ ରେଜିଷ୍ଟ୍ରି ଯାହା ଉଭୟ ପ୍ରଦାନକାରୀ id ଏବଂ ପାଠ୍ୟ ମାର୍କର ଉପରେ ଚାବି, କିନ୍ତୁ ସେମାନେ ବିଭିନ୍ନ ସ୍ଥାନରେ ଚଲାନ୍ତି ଏବଂ ବିଭିନ୍ନ ଉଦ୍ଦେଶ୍ୟରେ ସେବା କରନ୍ତି: ପୁନ at ସ୍ଥାପନ HTTP ସ୍ଥିତିକୁ `chatCore.ts` ପ୍ରାରମ୍ଭରେ ପୁନ r ଲିଖନ କରେ। ବର୍ଗୀକରଣ ନିୟମଗୁଡ଼ିକ `checkFallbackError()` (`open-sse/services/accountFallback.ts`) ଭିତରେ ଫଲବ୍ୟାକ୍ `reason` ଏବଂ `scope` (`model` / `provider` / `connection`) କୁ ବାଛ।

ବର୍ଗୀକରଣ ନିୟମ କେବଳ ପୂର୍ଣ୍ଣ ତ୍ରୁଟି ଦେଖେ।** ପାଠ** ( `额度不足` ପରି ବଡି ମାର୍କର୍ ସହିତ ମେଳ ହେବା ଆବଶ୍ୟକ) `providerErrorRules.ts` — ରେ `FULL_TEXT_RULE_PROVIDERS` ଅନୁମତି ତାଲିକାରେ ତାଲିକାଭୁକ୍ତ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ବର୍ତ୍ତମାନ କେବଳ `"agentrouter"`। ଅନ୍ୟ ସମସ୍ତଙ୍କ ପାଇଁ।** ବିଲ୍ଟ-ଇନ୍ କାଟାଲଗ୍।** ପ୍ରଦାନକାରୀ, `checkFallbackError` ହାତ `getProviderErrorRuleMatch` କେବଳ ସଂରଚନା ତ୍ରୁଟି (`{code, type}`), ଯାହାକି header/status/code-based ନିୟମ ପାଇଁ ଯଥେଷ୍ଟ କିନ୍ତୁ ଶରୀର-ପାଠ୍ୟ ମାର୍କର ପାଇଁ ଅନ୍ଧ। ହେଲପର `resolveRuleMatchBody()` ଏହି ଚୟନ କରିଥାଏ: ଅନୁମତି ପ୍ରାପ୍ତ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ତ୍ରୁଟି ପାଠ୍ୟ, ଅନ୍ୟଥା ସଂରଚନା ତ୍ରୁଟି। ଯୋଡିବା a** ବିଲ୍ଟ-ଇନ୍** `FULL_TEXT_RULE_PROVIDERS` କୁ ପ୍ରଦାନକାରୀ ହେଉଛି ଏକ ସ୍ପଷ୍ଟ ପ୍ରତି-ପ୍ରଦାନକାରୀ ଅପ୍ଟ-ଇନ୍ — ଏହା ବିଦ୍ୟମାନ ଅଛି ଯାହା ଦ୍ list ାରା ତାଲିକାରେ ନଥିବା ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଡିଫଲ୍ଟ ପଥ ବାଇଟ୍-ବାଇ-ବାଇଟ୍ ଅପରିବର୍ତ୍ତିତ ରହିବ।

ଏକ ନିୟମର `scope` (`model` / `provider` / `connection`) ହେଉଛି `FULL_TEXT_RULE_PROVIDERS` ଠାରୁ ଏକ ପୃଥକ ଅପ୍ଟ-ଇନ୍: `checkFallbackError` କେବଳ ଏହାକୁ `fallbackResult.ruleScope` ଭାବରେ ପୃଷ୍ଠଭୂମି କରିଥାଏ, ଏବଂ ଡାଉନ୍ଷ୍ଟ୍ରିମ୍ ଗ୍ରାହକମାନେ ଏହାକୁ ଏକ ସୂଚନା ଲେବଲ୍ ବ୍ୟତୀତ ଅନ୍ୟ କ as ଣସି ଜିନିଷ ଭାବରେ ସମ୍ମାନ କରନ୍ତି, ସମାନ ଫାଇଲରେ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ଅନୁମତି ତାଲିକାରେ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ( `honorsRuleLockScope()` — ମାଧ୍ୟମରେ ଆଜି କେବଳ `"agentrouter"`)। ଏକ ପ୍ରଦାନକାରୀ ସେହି ଅନୁମତି ତାଲିକାରେ ଥରେ `scope: "connection"` ମେଳ କ’ଣ କରେ ତାହା ଉପରେ ଉପରେ “ପୁନ Rest ସ୍ଥାପିତ କୋଟା ତ୍ରୁଟି” ଦେଖନ୍ତୁ।

**#11104 — ଅପରେଟର-ଘୋଷିତ ନିୟମ ଉଭୟ ଅନୁମତି ତାଲିକାକୁ ବାଇପାସ୍ କରେ।** ଏହି ଫାଇଲକୁ ସଂପାଦନ ନକରି ଏକ ଅପରେଟର୍ `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) ମାଧ୍ୟମରେ ଚାଲିବା ସମୟରେ ପ୍ରତି-ପ୍ରଦାନକାରୀ ନିୟମ ଘୋଷଣା କରିପାରିବ। `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — ଅନୁମତି ତାଲିକା ପଛରେ ଏକ ଅପରେଟର ନିୟମ ଦେବା, ଏହାର ସୁରକ୍ଷା ପାଇଁ ଉଦ୍ଦିଷ୍ଟ।** ଡିଫଲ୍ଟ।** ବିଲ୍ଟ-ଇନ୍ କାଟାଲଗ୍ ନିୟମ — ର ଆଚରଣ ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ସେଟିଙ୍ଗ୍ ମେକାନିଜିମ୍ ନିଷ୍କ୍ରିୟ କରିବ, ସେଠାରେ ପୂର୍ବରୁ ତାଲିକାଭୁକ୍ତ ହୋଇଥିବା ବ୍ୟତୀତ, ନିୟମ ଘୋଷଣା କରିବା ପୂର୍ବରୁ ଅପରେଟରଙ୍କ ସ୍ପଷ୍ଟ ଅପ-ଇନ୍ ଅଟେ। `resolveRuleMatchBody()` ଏବଂ `honorsRuleLockScope()` ଉଭୟ ପ୍ରଥମେ `hasOperatorRuleForProvider()` ଯାଞ୍ଚ କରନ୍ତୁ: ଏକ ଅପରେଟର୍ ନିୟମ ସହିତ ଏକ ପ୍ରଦାନକାରୀ କଞ୍ଚା ତ୍ରୁଟି ପାଠ୍ୟ ପାଇଥାଏ ଏବଂ ଏହାର ଘୋଷିତ `scope` ସମ୍ମାନିତ କରେ, ଏହା ମଧ୍ୟ ଅନୁମତି ତାଲିକାରେ ଦେଖାଯାଏ କି ନାହିଁ।

**ଅପରେଟର୍ ଘୋଷିତ ନିୟମ।**`OperatorProviderErrorRule` `status` `match` RegExpReDoS ଯେତେବେଳେ ଉଭୟ ସେଟ୍ ହୋଇଯାଏ ସେମାନେ AND-ed; ଏକ ବାଦ ପଡିଥିବା କ୍ଷେତ୍ର ଯେକ anything ଣସି ସହିତ ମେଳ ହୁଏ, ତେଣୁ `{match: "insufficient_quota"}` ଯେକ any ଣସି ସ୍ଥିତି ସହିତ ମେଳ ଖାଏ ଯାହା ସେହି କୋଡ୍ ବହନ କରେ। ପ୍ରଥମ ମେଳଣ ନିୟମ ଜିତେ। `cooldownMs` 30 ଦିନ ପର୍ଯ୍ୟନ୍ତ ଗ୍ରହଣ କରେ; ସମୁଦାୟ 50 ଟି ନିୟମ।

**ସମସ୍ତ ଡିଫଲ୍ଟଗୁଡିକ ଧରନ୍ତୁ।** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` ମାଧ୍ୟମରେ ସେଟ୍ ହୋଇଛି): `cooldownMs` ସହିତ `{[provider]: {cooldownMs, scope?, reason?}}` ସହିତ 1 ମିନିଟରୁ 30 ଦିନ ପର୍ଯ୍ୟନ୍ତ। ଯେତେବେଳେ କ operator ଣସି ଅପରେଟର ନିୟମ ନଥାଏ ଏବଂ କ built ଣସି ବିଲ୍ଟ-ଇନ୍ କାଟାଲଗ୍ ନିୟମ ମେଳ ହୋଇନଥାଏ, ଏବଂ କେବଳ 402, 403, 408, 429 ଏବଂ 5xx ତ୍ରୁଟି ସହିତ ଏକ ଡିଫଲ୍ଟ ପ୍ରଯୁଜ୍ୟ। ଅନୁରୋଧ-ଆକୃତି ତ୍ରୁଟି (400, 404, 409, 413, 422) ଏବଂ ଖାଲି 401 ଗୁଡିକ ନିଜ ନିଜ ନିୟନ୍ତ୍ରଣ ରଖନ୍ତି। କ no ଣସି ସ୍ପଷ୍ଟ `reason` ସହିତ, କାରଣ ସ୍ଥିତିରୁ ଆସିଥାଏ, `classifyError` ସମାନ ଭାବରେ। `hasOperatorRuleForProvider()` ପାଇଁ ଏକ ଅପରେଟର୍ ନିୟମ ଭାବରେ ଏକ ଡିଫଲ୍ଟ ଗଣନା ଘୋଷଣା, ତେଣୁ ଏହାର `scope` (ଡିଫଲ୍ଟ `"connection"`) ସମ୍ମାନିତ। ଏକ ଡିଫଲ୍ଟର ପ୍ରଭାବଶାଳୀ କୁଲଡାଉନ୍ ହେଉଛି ଏହାର `cooldownMs` ର ଲମ୍ବା ଏବଂ ପ୍ରଦାନକାରୀଙ୍କର ନିଜସ୍ୱ ପୁନ ry ଚେଷ୍ଟା (`Retry-After`, `x-ratelimit-reset` କିମ୍ବା ଶରୀରରେ ଏକ ପୁନ et ସେଟ୍ ଇଙ୍ଗିତ, ସଂଯୋଗ-କୁଲଡାଉନ୍ ସେଟିଂ “ଅପଷ୍ଟ୍ରିମ୍ ପୁନ ry ଚେଷ୍ଟା” ବ୍ୟବହାର କଲାବେଳେ ସମାନ ଇଙ୍ଗିତ), ତେଣୁ ଏକ ଡିଫଲ୍ଟ ଏକ ସ୍ୱଳ୍ପ ଅପଷ୍ଟ୍ରିମ୍ ସୂଚକ ବିସ୍ତାର କରିପାରିବ କିନ୍ତୁ ପ୍ରକୃତ ରିସେଟ୍କୁ କଦାପି କାଟିବ ନାହିଁ। ଏକ ସ୍ପଷ୍ଟ ଅପରେଟର୍ ନିୟମ ଏହାର ସଠିକ୍ `cooldownMs` ରଖେ। `markAccountUnavailable` ରେ କ connection ଣସି ନିୟମ କିମ୍ବା ଡିଫଲ୍ଟ କନେକ୍ସନ୍-କୁଲଡାଉନ୍ ରାକ୍ଷୀଙ୍କୁ ବାଇପାସ୍ କରେ ନାହିଁ: ଏକ ସକ୍ରିୟ, ଲମ୍ବା କୁଲଡାଉନ୍ କଦାପି ଛୋଟ ହୁଏ ନାହିଁ ଏବଂ ଟର୍ମିନାଲ୍ ସ୍ଥିତି କେବେବି ଓଭର୍ ରାଇଟ୍ ହୁଏ ନାହିଁ। ବିଲ୍ଟ-ଇନ୍ ଟେକ୍ସଟ୍ ଡିଟେକ୍ଟର୍ ଯାହା ପୂର୍ବରୁ `checkFallbackError` ରେ ଚାଲିଥାଏ (କ୍ରେଡିଟ୍ ସମାପ୍ତ, ଦ daily ନିକ କୋଟା, ଆକାଉଣ୍ଟ୍ ନିଷ୍କ୍ରିୟ) ତଥାପି ନିଜ ନିଜ ବାକ୍ୟାଂଶ ପାଇଁ ପ୍ରାଧାନ୍ୟ ଦେଇଥାଏ।

**ଜଣାଶୁଣା ଫାଙ୍କା — `providerRuleRegistry` HTTP 400 ପାଇଁ କଦାପି ପରାମର୍ଶ କରାଯାଏ ନାହିଁ।** `checkFallbackError` ର `BAD_REQUEST` ଶାଖା ନିଜ ନିଜ ପ୍ୟାଟର୍ ଆରେ (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, `accountFallback.ts`) ମାଧ୍ୟମରେ ସ୍ଥିତି 400 କୁ ଶ୍ରେଣୀଭୁକ୍ତ କରେ ଏବଂ ଏହା ଉପରେ `configuredRule`/`getProviderErrorRuleMatch` ଶାଖା ପହଞ୍ଚିବା ପୂର୍ବରୁ ଫେରିଯାଏ। `status: 400` ସହିତ ଏକ ବିଲ୍ଟ-ଇନ୍ କାଟାଲଗ୍ ନିୟମ (କିମ୍ବା ଏକ ଅପରେଟର ନିୟମ) ସିନ୍ଟାକ୍ଟିକାଲ୍ ବ valid ଧ କିନ୍ତୁ କଦାପି ନିଆଁ ଲାଗିବ ନାହିଁ। କ existing ଣସି ବିଦ୍ୟମାନ ନିୟମ ଆଜି 400 କୁ ଟାର୍ଗେଟ କରେ ନାହିଁ, ତେଣୁ ଉତ୍ପାଦନରେ କ nothing ଣସି ଜିନିଷ — ପ୍ରଭାବିତ କରେ ନାହିଁ କିନ୍ତୁ ଭବିଷ୍ୟତର 400 ନିୟମ ପ୍ରଥମେ ଏହି ଶାଖାକୁ ଛୁଇଁବା ଆବଶ୍ୟକ କରେ, ଯାହା ଏକ ନିୟମ ଯୋଡିବା ଅପେକ୍ଷା ଏକ ବଡ଼ ପରିବର୍ତ୍ତନ ଅଟେ (ଏହା ପୂର୍ବରୁ ପ୍ୟାଟର୍-ଆରେ ଆଚରଣ ଉପରେ ନିର୍ଭର କରୁଥିବା ପ୍ରତ୍ୟେକ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ 400 କୁ ପୁନ l ବିଭାଗ କରିଥାଏ) ଏବଂ ଏକକ-ପ୍ରଦାନକାରୀ ନିୟମ ଯୋଗ ପାଇଁ ପରିସର ବାହାରେ।

### ଏକ ନୂତନ କୋଟା-ଭୁଲ୍ ଗେଟୱେ ଯୋଗ କରିବା।

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) ରେ ଗୋଟିଏ ନିୟମ ଆରେ ପଞ୍ଜିକରଣ କର। `textMarkers` ପ୍ରଦାନକାରୀ-ନିର୍ଦ୍ଦିଷ୍ଟ ରଖନ୍ତୁ; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ସହିତ ମୁହାଁମୁହିଁ ହୋଇଥିବା ଜେନେରିକ୍ ଇଂରାଜୀ ବାକ୍ୟାଂଶଗୁଡିକୁ କେବେବି ପୁନ use ବ୍ୟବହାର କରନ୍ତୁ ନାହିଁ।
2. ବ lock କଳ୍ପିକ ଭାବରେ ସଠିକ୍ ଲକ୍ ପରିସର ବାଛିବା ପାଇଁ `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ରେ ବର୍ଗୀକରଣ ନିୟମାବଳୀ ପଞ୍ଜିକରଣ କର (ଆକାଉଣ୍ଟ୍-ୱାଇଡ୍ କୋଟା ପାଇଁ`connection`, ପ୍ରତି ମଡେଲ୍ ତ୍ରୁଟି ପାଇଁ `model` )। ଏହି ପଦକ୍ଷେପ କେବଳ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଉତ୍ପାଦନରେ କାର୍ଯ୍ୟକାରୀ ହୁଏ ଯାହାର ନିୟମ ପୂର୍ଣ୍ଣ ତ୍ରୁଟି ପାଠ୍ୟ (ବଡି ମାର୍କର୍ସ) ଆବଶ୍ୟକ କରେ: ସମାନ ଫାଇଲରେ `FULL_TEXT_RULE_PROVIDERS` ରେ ପ୍ରଦାନକାରୀ id କୁ ଯୋଡନ୍ତୁ ଅନ୍ୟଥା — କେବଳ ସଂରକ୍ଷିତ `{code, type}` ତ୍ରୁଟି ନିୟମକୁ ହସ୍ତାନ୍ତର କରେ ଏବଂ ଏକ ଶରୀର-ପାଠ୍ୟ ନିୟମ ଲାଇଭ ଟ୍ରାଫିକ ସହିତ ମେଳ ହେବ ନାହିଁ `checkFallbackError` `status`/`headers` ରେ କେବଳ ମେଳ ଖାଉଥିବା ନିୟମଗୁଡିକ (ଓପନ୍ କୋଡ୍ କିମ୍ବା ମିନିମାକ୍ସ ପରି) ଏହି ଅପ୍ଟ-ଇନ୍ ଆବଶ୍ୟକ କରେ ନାହିଁ। ପୃଥକ ଭାବରେ, ଯଦି ନିୟମ `scope: "connection"` ଘୋଷଣା କରେ ଏବଂ ଉଦ୍ଦେଶ୍ୟ ହେଉଛି ଏକ ପ୍ରକୃତ ସଂଯୋଗ-ପ୍ରଶସ୍ତ କୁଲଡାଉନ୍ ପ୍ଲସ୍ ସମାନ-ଅନୁରୋଧ କମ୍ବୋ ସ୍କିପ୍ (କେବଳ ଏକ ସୂଚନାଯୋଗ୍ୟ ଲେବଲ୍ ନୁହେଁ), ପ୍ରଦାନକାରୀ id `open-sse/services/combo/targetExhaustion.ts` ସମାନ ଫାଇଲରେ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ରେ `markAccountUnavailable()` ( — ) ଏବଂ `isAgentrouterConnectionQuotaScope()`(-style )`src/sse/services/auth.ts` `applyComboTargetExhaustion()` କରିଥାଏ। ଏହା ବିନା, `scope` ତଥାପି `fallbackResult.ruleScope` ଦେଇ ପ୍ରବାହିତ ହୁଏ କିନ୍ତୁ ଏହା ଉପରେ କିଛି କାମ କରେ ନାହିଁ।
3. `tests/unit/upstream-status-restatement.test.ts` ଏବଂ `tests/unit/agentrouter-error-rules.test.ts` ଦର୍ପଣ ପାଇଁ ୟୁନିଟ୍ ପରୀକ୍ଷଣ ଯୋଡନ୍ତୁ (ସ୍ଥାୟୀ / ନୁହେଁ-କ୍ରେଡିଟ୍ ଏକ୍ସଚେଡ୍ ରାକ୍ଷୀ ଅନ୍ତର୍ଭୂକ୍ତ କରି, ଏବଂ — ଯଦି ପ୍ରଦାନକାରୀ ଅନୁମତି ତାଲିକା ଆବଶ୍ୟକ କରନ୍ତି — ଏକ ପରୀକ୍ଷା ନିଶ୍ଚିତ କରେ ଯେ `resolveRuleMatchBody()` କେବଳ ସେହି ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ପୂର୍ଣ୍ଣ ପାଠ ଫେରସ୍ତ କରେ)।

`chatCore.ts`, `classifyError`, କିମ୍ବା କମ୍ବୋରେ କ changes ଣସି ପରିବର୍ତ୍ତନ ଆବଶ୍ୟକ ନାହିଁ।

#### ଏଗ୍ରେସ୍-ବାଲ୍ଟିଡ୍ ଲକ୍ (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ଓପନକୋଡ୍ ପରିବାର) ରେ ପ୍ରଦାନକାରୀଙ୍କୁ IP- ବାଲ୍ଟି ଅପଷ୍ଟ୍ରିମ୍ ଭାବରେ ବ୍ୟବହାର କରାଯାଏ (ଓପନ୍ କୋଡ୍ ମାଗଣା ସ୍ତର ହେଉଛି IP- ବାଲ୍ଟି, ଆକାଉଣ୍ଟ୍-ବାଲଟେଡ୍ — #9611 ଦେଖନ୍ତୁ): ଏକ status-429 ଶ୍ରେଣୀଭୁକ୍ତ `quota_exhausted`** କିମ୍ବା** `rate_limit_exceeded` ପ୍ରତ୍ୟେକ ଅନୁମତିପ୍ରାପ୍ତ-ପରିବାର ସଂଯୋଗକୁ ଥଣ୍ଡା କରିଥାଏ ଯାହାର ଶେଷ ଜଣାଶୁଣା egress IP ବିଫଳ ସଂଯୋଗ ସହିତ ମେଳ ଖାଏ, ଘୂର୍ଣ୍ଣନ ସେମାନଙ୍କୁ — ଚେଷ୍ଟା କରିବା ପୂର୍ବରୁ N-1 ଗ୍ୟାରେଣ୍ଟି-ବିଫଳ ଅପଷ୍ଟ୍ରିମ କଲ୍ ( #10460/#10525 ସହିତ ସମାନ ଆକୃତି) କୁ ଏଡ଼ାଇବା ପାଇଁ। `rate_limit_exceeded` ସୁଚିନ୍ତିତ ଭାବରେ ଅନ୍ତର୍ଭୁକ୍ତ କରାଯାଇଛି: `markAccountUnavailable` ପଥରେ ଓପନକୋଡ୍ ନିର୍ଦ୍ଦିଷ୍ଟ ନିୟମ କେବେବି ମେଳ ହୁଏ ନାହିଁ (କ z ଣସି headers/body `checkFallbackError` କୁ ଦିଆଯାଇନଥାଏ, `FULL_TEXT_RULE_PROVIDERS` `buildSubscriptionQuotaFallback` `accountFallback.ts`) `status_429` `status_429` ମାଧ୍ୟମରେ `quota_exhausted` `rate_limit_exceeded` ଶ୍ରେଣୀଭୁକ୍ତ ହୁଏ ଏବଂ ତଥାପି — ପରିବାରକୁ ଥଣ୍ଡା କରିଥାଏ IP ଏକ ଅନୁମତି ପ୍ରାପ୍ତ ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଏକ IP- ବାଲଟେଡ୍ ରେଟ୍ ସୀମା ଏକ କ୍ଳାନ୍ତ କୋଟା ସହିତ ସମାନ ସଙ୍କେତ ଅଟେ। ସଚ୍ଚୋଟ ସୀମା:

- **ସର୍ବୋତ୍ତମ ପ୍ରୟାସ।** : ଲକ୍ ସଂଯୋଗର ଶେଷ ଜଣାଶୁଣା `egress_ip` `proxy_logs` ରୁ ସମାଧାନ କରେ (24h ୱିଣ୍ଡୋ, ସିଙ୍କ୍ରୋନସ୍, କ c ଣସି କ୍ୟାଚ୍ ନାହିଁ)। କୋଲ୍ଡ କ୍ୟାଚ୍ (egress IP କେବେ ଯାଞ୍ଚ କରାଯାଇ ନାହିଁ) କିମ୍ବା କ row ଣସି ଧାଡି → ବିଫଳ ସଂଯୋଗକୁ ଶାଖା ଦ୍ୱାରା ଥଣ୍ଡା କରାଯାଇଥାଏ (ଆଜି ପରି ରେକର୍ଡ କରାଯାଇଛି), କେବଳ କ sib ଣସି ଭାଇଭଉଣୀ ତାଲା ପକାଇ ନାହାଁନ୍ତି।
- **କଦାପି ଟର୍ମିନାଲ୍ କରନ୍ତୁ ନାହିଁ।** : କୁଲଡାଉନ୍ ହେଉଛି ଏକ ନବୀକରଣ କୋଟା ୱିଣ୍ଡୋ (`testStatus: "unavailable"`); ଏକ ସ୍ଥାୟୀ ସ୍ଥିତି କଦାପି IP- ସ୍ତରୀୟ ସଙ୍କେତରୁ ଉତ୍ପନ୍ନ ହୁଏ ନାହିଁ। `disableCooling` ସଂଯୋଗଗୁଡ଼ିକ ଶାଖାକୁ ସଂପୂର୍ଣ୍ଣ ଭାବରେ ଛାଡିଦିଅ।
- **ଅନୁମତି ପ୍ରାପ୍ତ ପରିବାର ପାଇଁ ଲକ୍ ଗ୍ରାନୁଲାରିଟି ପରିବର୍ତ୍ତନ।** : ଏହା ଏକ ପରିସର ପରିବର୍ତ୍ତନ, କେବଳ ଭାଇଭଉଣୀ ଅପ୍ଟିମାଇଜେସନ୍ ନୁହେଁ। ଓପନ୍ କୋଡ୍ ହେଉଛି ଏକ `passthroughModels` ପ୍ରଦାନକାରୀ, ତେଣୁ ଏହି ଶାଖା ପୂର୍ବରୁ ଏକ 429 ପ୍ରତି MODEL ଲକଆଉଟ୍ ଉତ୍ପାଦନ କଲା। ଏହା ବର୍ତ୍ତମାନ ଏକ ସଂଯୋଜନା କୁଲଡାଉନ୍ — ଉତ୍ପାଦନ କରେ ଯେଉଁଥିରେ କ operator ଣସି ଭାଇଭଉଣୀ ସହିତ ଏକକ ସଂଯୋଗ ଚଳାଉଥିବା ଅପରେଟର୍ ପାଇଁ। ତାହା ହେଉଛି ଗ୍ରାନୁଲାରିଟି, ଓପନ୍ କୋଡ୍ ନିୟମ ସାରଣୀ ସଠିକ୍ (`scope: "connection"`, `providerErrorRules.ts`) ଘୋଷଣା କରିସାରିଛି, ଏପର୍ଯ୍ୟନ୍ତ ସମ୍ମାନିତ ହୋଇନାହିଁ କାରଣ ଓପନ୍ କୋଡ୍ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ରେ ନାହିଁ। ଶାଖା ବିଫଳ ସଂଯୋଗର କୁଲଡାଉନ୍ + `backoffLevel` ନିଜେ ଲେଖେ, ସଂଯୋଗ-ସ୍କୋପଡ୍ ଏଜେଣ୍ଟ୍ରୋଟର ଶାଖାକୁ ପ୍ରତିବିମ୍ବିତ କରେ, ଏବଂ ପ୍ରତି-ମଡେଲ ବ୍ଲକକୁ — ଫେରସ୍ତ କରେ ଏବଂ ନିମ୍ନରେ ଥିବା ଜେନେରିକ୍ ପଥ କଦାପି ପହଞ୍ଚେ ନାହିଁ।
- **କମ୍ବୋ ଅନ୍ତର୍ଭୁକ୍ତ।** : ଏଜେଣ୍ଟ୍ରୋଟର୍ ଶାଖା ପରି, ପରିସର ଜାଣିଶୁଣି `persistUnavailableState`/`isCombo` ଡାଉନଗ୍ରେଡ୍ ଏକ କମ୍ବୋ କଲର୍ 429 ପାଇଁ ପ୍ରଯୁଜ୍ୟ ଅଟେ। ପ୍ରତି ମଡେଲ୍ ଲକଆଉଟ୍ ଏହି ପରିସରର ଏକ ଦୁର୍ବଳ ଫର୍ମ ନୁହେଁ, ଏହା ଭୁଲ୍ ୟୁନିଟ୍ ଅଟେ: ଏହା କ୍ଲାନ୍ତ ହୋଇଥିବା IP ବିଷୟରେ କିଛି କହି ନଥାଏ, ତେଣୁ କମ୍ବୋ ଘୂର୍ଣ୍ଣନ ପ୍ରତ୍ୟେକ ଭାଇଭଉଣୀଙ୍କ ପାଇଁ ଗୋଟିଏ ଗ୍ୟାରେଣ୍ଟି-ବିଫଳ କଲ୍ ଜାଳିବାରେ ଲାଗିବ।
- **ଭାଇବଲ୍ ସୁରକ୍ଷା।** : ଏକ ଭାଇଭାଇନ୍ ପୂର୍ବରୁ ଟର୍ମିନାଲ୍ (banned/credits_exhausted) କିମ୍ବା ଏକ ଲମ୍ବା କୁଲଡାଉନ୍ ରେ କେବେବି ଓଭର୍ ରାଇଟ୍ ହୋଇନଥାଏ।
- **ଏକ୍ସକ୍ଲୁସିଭ୍ ଅନୁମତି ତାଲିକା।** : `EGRESS_BUCKETED_LOCK_PROVIDERS` ବିସ୍ତାର କରିବା ଏକ ସ୍ପଷ୍ଟ ମାଲିକ ନିଷ୍ପତ୍ତି; କ gener ଣସି ଜେନେରିକ୍ ତାର ନାହିଁ (ପ୍ୟାଟର୍ #10334/#10419)। ଭାଇଭାଇନ୍ ଜିଜ୍ଞାସା ଏହାକୁ SQL ଆକ୍ଷରିକ ଭାବରେ ପୁନରାବୃତ୍ତି କରିବା ପରିବର୍ତ୍ତେ ସେହି ସମାନ ଅନୁମତି ତାଲିକାକୁ ବାନ୍ଧେ, ତେଣୁ ଏହାକୁ ବିସ୍ତାର କରିବା ଏକ ଧାଡିରେ ରହିଥାଏ।
- **ଉଭୟ ଦିଗକୁ ଏଗ୍ରେସ୍ IP ଘୂର୍ଣ୍ଣନ।** : ଲୁକ୍ଅପ୍ ୱିଣ୍ଡୋ (24 ଘଣ୍ଟା) egress-IP କ୍ୟାଚ୍ TTL (5 ମିନିଟ୍) ଠାରୁ ବହୁତ ପ୍ରଶସ୍ତ, ତେଣୁ "ଶେଷ ଜଣାଶୁଣା IP" ହେଉଛି ଇତିହାସ, ସାମ୍ପ୍ରତିକ ସ୍ଥିତି ନୁହେଁ। ଯଦି ଏକ ସଂଯୋଗର ପ୍ରକ୍ସି ୱିଣ୍ଡୋ ଭିତରେ ଘୂର୍ଣ୍ଣନ କରେ ତେବେ ଲକ୍ ହୋଇପାରେ।** ମିସ୍** ଏକ ପ୍ରକୃତ ଅଂଶୀଦାରୀ IP (ରେକର୍ଡ ହୋଇଥିବା IP ହେଉଛି ନୂତନ, ଅବିସ୍ମରଣୀୟ) — ଏବଂ ସମରୂପ ଭାବରେ ଏହା ହୋଇପାରେ।** ଏକ ଭାଇଭଉଣୀକୁ ଥଣ୍ଡା କର ଯାହା ପରଠାରୁ ଘୂରି ବୁଲୁଛି।** କ୍ଳାନ୍ତ IP ରୁ ଦ୍ୱିତୀୟ କେସ୍ ଖର୍ଚ୍ଚ କରେ ଯେ ଗୋଟିଏ କୁଲଡାଉନ୍ ୱିଣ୍ଡୋ ଭାଇଭଉଣୀ; ଉଭୟ ଏକ ଇତିହାସ-ଆଧାରିତ ସନ୍ଧାନର ସର୍ବୋତ୍ତମ-ପ୍ରୟାସ ସୀମା ଗ୍ରହଣ କରାଯାଇଛି।
- **ମୂଲ୍ୟ** : `proxy_logs` ର ଦୁଇଟି ସୀମାବଦ୍ଧ ସ୍କାନ୍ ( `idx_pl_timestamp` ମାଧ୍ୟମରେ ୱିଣ୍ଡୋ-ଫିଲ୍ଟର୍), କେବଳ 429 ଫ୍ରିକ୍ୱେନ୍ସିରେ। କ new ଣସି ନୂତନ ସୂଚକାଙ୍କ (ସ୍ଥାନାନ୍ତରଣ 134 YAGNI)। ମଧ୍ୟମ ଆକାରର ଏକ ପ୍ରକୃତ-ଟ୍ରାଫିକ୍ DB କପି ଉପରେ ମାପ କରାଯାଏ; ସମାନ ୱିଣ୍ଡୋରେ ଏକ ଉଚ୍ଚ-ଥ୍ରୋପୁଟ୍ ଉଦାହରଣ ଆନୁପାତିକ ଭାବରେ ଅଧିକ ଧାଡି ଧାରଣ କରେ।

---

## ଅନ୍ୟାନ୍ୟ ସ୍ଥିରତା ବ Features ଶିଷ୍ଟ୍ୟଗୁଡିକ।

- **22 ରାଉଟିଙ୍ଗ୍ ରଣନୀତି।** — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **ସଚେତନ ମାର୍ଗଦର୍ଶନ ପୁନ Res ସେଟ୍ କରନ୍ତୁ।** (v3.8.0) — କୋଟା ପୁନ et ସେଟ୍ ସମୟ ଦ୍ୱାରା ସଂଯୋଗକୁ ପ୍ରାଥମିକତା ଦେଇଥାଏ।
- **ପୃଷ୍ଠଭୂମି ମୋଡ୍ ଅବକ୍ଷୟ।** — a Responses API ଅନୁରୋଧ ଯାହା ଚାଟ୍ ସମାପ୍ତି ଦେଇ ଯାଏ `background: true` ହରାଇଥାଏ ଏବଂ ଲଗରେ ଏକ ଚେତାବନୀ ସହିତ ସମକାଳୀନ ଭାବରେ ସମାପ୍ତ ହୁଏ। Responses API କୁ ସିଧାସଳଖ ବ୍ୟବହାର କରୁଥିବା ପ୍ରଦାନକାରୀ ଏହାକୁ ଏପର୍ଯ୍ୟନ୍ତ ସମର୍ଥନ କରନ୍ତି ନାହିଁ: [ତ୍ରୁଟି ନିବାରଣ](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) ଦେଖନ୍ତୁ।
- **ଗତିଶୀଳ ଉପକରଣ ସୀମା ଚିହ୍ନଟ।** ଟୁଲ୍ ଗଣନା ସୀମା ହିଟ୍ ହେଲେ — ପ୍ରଦାନକାରୀଙ୍କୁ ବନ୍ଦ କରିଥାଏ।
- **ଜରୁରୀକାଳୀନ ଅବନତି** — `OMNIROUTE_EMERGENCY_FALLBACK` ଦ୍ୱାରା ନିୟନ୍ତ୍ରିତ; ଅପରେଟର୍ସ ଏହାକୁ ପୁନ art ଆରମ୍ଭ ନକରି ଫିଚର୍ ଫ୍ଲାଗ୍ସ ପୃଷ୍ଠାରୁ ନବଲିଖନ କରିପାରିବେ। କମ୍ବୋ ଟାର୍ଗେଟ୍ ଏବଂ ସ୍ୱୟଂଚାଳିତ ଅନୁସନ୍ଧାନ (ଡ୍ୟାସବୋର୍ଡ ଆକାଉଣ୍ଟ୍ ପରୀକ୍ଷା, କମ୍ବୋ ଲାଇଭ୍ ଟେଷ୍ଟ, ମୂଲ୍ୟାଙ୍କନ) ଏହାକୁ କେବେବି ଗ୍ରହଣ କରେ ନାହିଁ, ତେଣୁ ଏକ ପରୀକ୍ଷା ପରୀକ୍ଷିତ ଖାତାର ନିଜସ୍ୱ ତ୍ରୁଟି ରିପୋର୍ଟ କରେ।

---

## ଯେତେବେଳେ OmniRoute ନିଜେ ପହଞ୍ଚେ ନାହିଁ।

ପ୍ରଦାନକାରୀ ସର୍କିଟ ବ୍ରେକର୍, କନେକ୍ସନ୍ କୁଲଡାଉନ୍, ଏବଂ ମଡେଲ୍ ଲକଆଉଟ୍ ସବୁ ଗେଟୱେ ଭିତରେ ଚାଲିଥାଏ। ଯଦି କ୍ଲାଏଣ୍ଟ ଗେଟୱେରେ ପହଞ୍ଚିପାରିବ ନାହିଁ, ତେବେ ଏହା ଏକ ସଂଯୋଗ ତ୍ରୁଟି ପାଇଥାଏ। OmniRoute ସେହି ବିଫଳତାକୁ ଅଟକାଇ ପାରିବ ନାହିଁ। ପୁନ ry ଚେଷ୍ଟା କରାଯିବ ଏବଂ କେଉଁ ବାର୍ତ୍ତା ଦେଖାଇବାକୁ ଗ୍ରାହକ ସ୍ଥିର କରନ୍ତି।

OmniRoute ଦ୍ରୁତଗତିରେ ବିଫଳ ହୁଏ ଏବଂ କ automatic ଣସି ସ୍ୱୟଂଚାଳିତ କ୍ଲାଏଣ୍ଟ-ପାର୍ଶ୍ୱ ପ୍ରତ୍ୟାବର୍ତ୍ତନ କରେ ନାହିଁ। ଗେଟୱେ ଡାଉନ୍ ଥିବାବେଳେ ସିଧାସଳଖ ଏକ ପ୍ରଦାନକାରୀଙ୍କୁ ଅନୁରୋଧ ପଠାଇବା ବଜେଟ୍, ପ୍ରମୁଖ ନୀତି, ରାକ୍ଷୀ ଏବଂ ଅନୁରୋଧ ଲଗ୍ ଛାଡିଦେବ ଏବଂ ବିନା ବିଜ୍ଞପ୍ତିରେ ଉପଭୋକ୍ତାଙ୍କର ନିଜସ୍ୱ ପ୍ରଦାନକାରୀ ଆକାଉଣ୍ଟକୁ ବିଲ୍ କରିବ। OmniRoute ବିନା କ୍ଲାଏଣ୍ଟ ବ୍ୟବହାର କରିବାକୁ, ଏହାକୁ ସ୍ପଷ୍ଟ ଭାବରେ ସୁଇଚ୍ କରନ୍ତୁ:

- `omniroute config disconnect claude` (କିମ୍ବା `codex`) କ୍ଲାଏଣ୍ଟକୁ ନିଜ ନିଜ ପ୍ରଦାନକାରୀଙ୍କୁ ସୂଚାଇଥାଏ। ଏହା ବନ୍ଦ ହୋଇଥିବା ଗେଟୱେ ସହିତ କାମ କରେ: ଏହା କେବଳ ଗ୍ରାହକଙ୍କ ବିନ୍ୟାସ ଫାଇଲକୁ ଏଡିଟ୍ କରେ ଏବଂ `<DATA_DIR>/backups/<tool>/` ରେ ବ୍ୟାକଅପ୍ ପୁନ re ବ୍ୟବହାର କରେ।
- `omniroute config reconnect claude` (କିମ୍ବା `codex`) କ୍ଲାଏଣ୍ଟକୁ OmniRoute କୁ ଫେରାଇଥାଏ ଯେତେବେଳେ ଏହା ସଂଯୁକ୍ତ ଥିଲା ସେଭ୍ ହୋଇଥିବା ସେଟିଙ୍ଗ୍ ସହିତ।

- `GET /api/health` ପ୍ରାମାଣିକିକରଣ ବିନା ଜୀବନ୍ତତା ଯାଞ୍ଚ କରେ।
- `GET /api/health/ping` ଡାଟାବେସ୍ ପ୍ରତିକ୍ରିୟା କରେ କି ନାହିଁ ଅନ୍ତର୍ଭୂକ୍ତ କରି ପ୍ରସ୍ତୁତତା ଯାଞ୍ଚ କରେ।
- `GET /api/monitoring/health` ପ୍ରାମାଣିକ କଲର୍ମାନଙ୍କୁ ଏକ ଗଭୀର ସ୍ୱାସ୍ଥ୍ୟ ସମୀକ୍ଷା ପ୍ରଦାନ କରେ।
- `omniroute launch <tool>` କ୍ଲାଏଣ୍ଟ ଆରମ୍ଭ କରିବା ପୂର୍ବରୁ `/api/monitoring/health` ଅନୁସନ୍ଧାନ କରେ। ଏହା ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଏକ ସ୍ଥାନୀୟ ଗେଟୱେ ଆରମ୍ଭ କରିପାରିବ। `--no-start` ସହିତ, ଏକ ଅପହଞ୍ଚ ଗେଟୱେ `GatewayUnreachable` ଏବଂ ପ୍ରସ୍ଥାନ କୋଡ୍ `69` ରେ ଫଳାଫଳ କରେ।

OmniRoute ରୁ ଏକ କ୍ଲାଏଣ୍ଟକୁ ବିଚ୍ଛିନ୍ନ କରିବାକୁ, [କ୍ଲାଏଣ୍ଟ ବିନ୍ୟାସକରଣକୁ](../guides/UNINSTALL.md#revert-client-configuration) ଅନୁସରଣ କରନ୍ତୁ।

---

## Debugging

- Weighted combo `503 all_targets_cooling_down` ଉତ୍ତର ଦିଏ (`Retry-After` ସେଟ୍ ହୋଇଥାଏ, `diagnostics.excluded`ରେ `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` ସହିତ ପ୍ରତ୍ୟେକ target ତାଲିକାଭୁକ୍ତ ହୋଇଥାଏ) → poolଟି configured ଏବଂ connected ଅଛି, କିନ୍ତୁ resilience timer ଯୋଗୁଁ ପ୍ରତ୍ୟେକ targetକୁ କେବଳ exclude କରାଯାଇଛି; `[COMBO] Weighted selection: every target excluded before dispatch — …` warningରେ କାରଣଗୁଡ଼ିକ ଏବଂ ଅବଶିଷ୍ଟ seconds ଦିଆଯାଇଥାଏ। ସେହି comboରୁ ଆସୁଥିବା `404 no_executable_targets`ର ଅର୍ଥ ହେଉଛି କୌଣସି resilience timer ସମ୍ପୃକ୍ତ ନଥିଲା (ଚଳାଇବା ପାଇଁ କିଛି ନଥିଲା, କିମ୍ବା ପ୍ରତ୍ୟେକ account availability probeରେ ବିଫଳ ହୋଇଥିଲା)। `targetResolution.ts`ରୁ ସଂଗ୍ରହ କରାଯାଇଥିବା exclusions ଆଧାରରେ `open-sse/services/combo/pinRecovery.ts`ରେ ଏହା ନିର୍ମିତ ହୋଇଛି।
- କୌଣସି provider ପାଇଁ ସମସ୍ତ key skip ହୋଇଗଲେ → circuit breaker state ଏବଂ ପ୍ରତ୍ୟେକ connectionର `rateLimitedUntil`/`testStatus` ଉଭୟ ଯାଞ୍ଚ କରନ୍ତୁ।
- reset window ପରେ provider ସ୍ଥାୟୀ ଭାବେ excluded ହେଲେ → `getStatus()`/`canExecute()` ପରିବର୍ତ୍ତେ raw `state` ପଢ଼ୁଥିବା code ଯାଞ୍ଚ କରନ୍ତୁ।
- ଗୋଟିଏ key ବିଫଳ ହେଲେ, ଅନ୍ୟଗୁଡ଼ିକ କାମ କରିବା ଉଚିତ → circuit breaker ଠାରୁ connection cooldownକୁ ଅଗ୍ରାଧିକାର ଦିଅନ୍ତୁ।
- କେବଳ ଗୋଟିଏ model ବିଫଳ ହେଲେ → connection cooldown ଠାରୁ model lockoutକୁ ଅଗ୍ରାଧିକାର ଦିଅନ୍ତୁ।
- state ସ୍ୱୟଂ ପୁନରୁଦ୍ଧାର ହେବା ଉଚିତ କିନ୍ତୁ ହେଉନାହିଁ → future timestamp ସହିତ expired stateକୁ refresh କରୁଥିବା read path ଯାଞ୍ଚ କରନ୍ତୁ। Permanent statuses ପାଇଁ manual changes ଆବଶ୍ୟକ।

---

## ନିଶ୍ଚିତ ହୋଇଥିବା ମଡେଲ ଉପଲବ୍ଧ ନାହିଁ।

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ଡିଫଲ୍ଟ ଭାବରେ ବନ୍ଦ ଅଛି ଏବଂ ପୁନ rest ଆରମ୍ଭ ବିନା ସକ୍ଷମ ହୋଇପାରିବ। ଏହା ସ୍ଥାୟୀ, ଏକକ-କି OpenAI ସଂଯୋଗ ଏବଂ ଏକ ଯାଞ୍ଚଯୋଗ୍ୟ ଅପଷ୍ଟ୍ରିମ୍ ଚାଟ୍-ସଂପୂର୍ଣ୍ଣତା କିମ୍ବା ପ୍ରତିକ୍ରିୟା ଏଣ୍ଡପଏଣ୍ଟ ସହିତ ସୁସଙ୍ଗତ ସଂଯୋଗ ପାଇଁ ପ୍ରଯୁଜ୍ୟ। ଏକ ସ୍ପଷ୍ଟ HTTP 404 ଅପଷ୍ଟ୍ରିମକୁ ପଠାଯାଇଥିବା ସଠିକ୍ ମଡେଲକୁ ଚିହ୍ନଟ କରିବା ଜରୁରୀ। 24 ଘଣ୍ଟା ମଧ୍ୟରେ ଦୁଇଟି ସ୍ independent ାଧୀନ ଅନୁରୋଧ ସେହି ସଂଯୋଗ, ସଂଶୋଧନ, ଶେଷ ପଏଣ୍ଟ ଏବଂ ମଡେଲ୍ ପାଇଁ ଅନୁପସ୍ଥିତିକୁ ନିଶ୍ଚିତ କରେ। ଦ୍ୱିତୀୟ ପର୍ଯ୍ୟବେକ୍ଷଣର 30 ଦିନ ପରେ ନିଶ୍ଚିତକରଣ ସମାପ୍ତ ହୁଏ। ସମାନ ପରିସର ପାଇଁ ଗ୍ରହଣ କରାଯାଇଥିବା ଏକ ସଫଳ ପ୍ରତିକ୍ରିୟା ଏହାକୁ ସଫା କରେ, ଏବଂ ପରିଚୟପତ୍ର କିମ୍ବା ଶେଷ ପଏଣ୍ଟ ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ଅପଡେଟ୍ ସଂଯୋଗକୁ ଏକ ନୂତନ ସଂଶୋଧନ ଦେଇଥାଏ। ଅନୁସନ୍ଧାନଗୁଡିକ ତଥାପି ମଡେଲକୁ ଯାଞ୍ଚ କରିପାରିବ, ଏବଂ ସେମାନଙ୍କର ବିଫଳତା ନିଶ୍ଚିତକରଣରେ ସହାୟକ ହୁଏ ନାହିଁ।

ରାଉଟିଙ୍ଗ୍ ସ୍କିପ୍ ନିଶ୍ଚିତ ଲକ୍ଷ୍ୟଗୁଡିକ ଏବଂ ତଥାପି ଅନ୍ୟ ଏକ ସଂଯୋଗ କିମ୍ବା କମ୍ବୋ ଟାର୍ଗେଟ୍ ଚୟନ କରିପାରିବ। ନିଶ୍ଚିତ ଅନୁପସ୍ଥିତି ହେତୁ ଯଦି କ target ଣସି ଲକ୍ଷ୍ୟ ଯୋଗ୍ୟ ହୋଇନଥାଏ, ସିଧାସଳଖ ଚାଟ୍ `404 model_not_found` ରିଟର୍ନ କରେ। ସମାପ୍ତି କଦାପି କ୍ଲାଏଣ୍ଟ ମୁହାଁ `Retry-After` ଯୋଗାଏ ନାହିଁ। କାଟାଲଗ୍ ଭିଜିବିଲିଟି ଏବଂ ସାଧାରଣ କୁଲଡାଉନ୍ ଗୁଡିକ ପୃଥକ ଭାବରେ ପରିଚାଳିତ।

<a id="runtime-state--agent-quick-reference"></a>

## ଚାଲିବା ସମୟ — ଏଜେଣ୍ଟ ଶୀଘ୍ର ରେଫରେନ୍ସ।

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) ରୁ ଭର୍ବାଟିମ୍ ଘୁଞ୍ଚିଗଲା ତେଣୁ ଏଜେଣ୍ଟ ଗାଇଡ୍ 40k ପ୍ରସଙ୍ଗ ବଜେଟ୍ ଅଧୀନରେ ରହିଥାଏ। ଏହା ଉପରୋକ୍ତ ବିଭାଗଗୁଡ଼ିକର ଘନୀଭୂତ, ଏଜେଣ୍ଟ-ମୁହାଁ ଦୃଶ୍ୟ। ସଂଖ୍ୟା କିମ୍ବା ପ୍ରତୀକ ସହିତ ଅକ୍ଷର ମଧ୍ଯ ବ୍ୟବହାର କରି।

OmniRoute ର ତିନୋଟି ସମ୍ବନ୍ଧୀୟ କିନ୍ତୁ ଭିନ୍ନ ଅସ୍ଥାୟୀ-ବିଫଳତା ଯନ୍ତ୍ର ଅଛି। ରାଉଟିଙ୍ଗ ଆଚରଣ ତ୍ରୁଟି ନିବାରଣ କରିବା ସମୟରେ ସେମାନଙ୍କର ପରିସରକୁ ପୃଥକ ରଖନ୍ତୁ। ଏକ-ଦେଖୁଥିବା ମାନଚିତ୍ର ପାଇଁ [3-ସ୍ତରର ସ୍ଥିରତା ଚିତ୍ର](../diagrams/exported/resilience-3layers.svg) (ଉତ୍ସ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) ଦେଖନ୍ତୁ।

### ପ୍ରଦାନକାରୀ ସର୍କିଟ ବ୍ରେକର୍।

**ପରିସର** : ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରଦାନକାରୀ, ଯଥା `glm`, `openai`, `anthropic`।

**ଉଦ୍ଦେଶ୍ୟ** : ଏକ ପ୍ରଦାନକାରୀଙ୍କୁ ଟ୍ରାଫିକ୍ ପଠାଇବା ବନ୍ଦ କରନ୍ତୁ ଯାହା upstream/service ସ୍ତରରେ ବାରମ୍ବାର ବିଫଳ ହେଉଛି, ତେଣୁ ଜଣେ ଅସ୍ୱାସ୍ଥ୍ୟକର ପ୍ରଦାନକାରୀ ପ୍ରତ୍ୟେକ ଅନୁରୋଧକୁ ମନ୍ଥର କରନ୍ତି ନାହିଁ।

**କାର୍ଯ୍ୟାନ୍ୱୟନ** :

- ମୂଳ ଶ୍ରେଣୀ: `src/shared/utils/circuitBreaker.ts`
- ଚାଟ୍ gate/execution ତାର: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- ଚାଲିବା ସମୟ ସ୍ଥିତି API: `src/app/api/monitoring/health/route.ts`
- ଅଂଶୀଦାର ରାପର୍ସ: `open-sse/services/accountFallback.ts`
- ସ୍ଥାୟୀ ରାଜ୍ୟ ସାରଣୀ: `domain_circuit_breakers`

**ରାଜ୍ୟଗୁଡିକ।** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: ସାଧାରଣ ଟ୍ରାଫିକ୍ ଅନୁମତିପ୍ରାପ୍ତ।
- `DEGRADED`: ପ୍ରାରମ୍ଭିକ ଚେତାବନୀ ବ୍ୟାଣ୍ଡ — ବିଫଳତା ଅବନତି ସୀମା ଅତିକ୍ରମ କଲା କିନ୍ତୁ ଏପର୍ଯ୍ୟନ୍ତ ବ୍ରେକର୍ ସୀମା ନୁହେଁ; ଟ୍ରାଫିକ୍ ତଥାପି ପ୍ରବାହିତ ହେଉଛି, ଡ୍ୟାସବୋର୍ଡଗୁଡ଼ିକ ଚେତାବନୀ ଦେଖାଏ। କ valid ଣସି ନୂତନ ବିଫଳତା ସହିତ ଏକ ବ valid ଧ ସଂଯୋଗ ପରୀକ୍ଷା କିମ୍ବା ଏକ ଶାନ୍ତ ୱିଣ୍ଡୋ ଏହାକୁ `CLOSED` କୁ ଫେରାଇଥାଏ (`docs/architecture/RESILIENCE_GUIDE.md` ର ୱିଣ୍ଡୋ ଅଛି)।
- `OPEN`: ପ୍ରଦାନକାରୀ ଅସ୍ଥାୟୀ ଭାବରେ ଅବରୋଧିତ ହୋଇଛି; କଲର୍ମାନେ ଏକ ପ୍ରଦାନକାରୀ-ସର୍କିଟ୍-ଖୋଲା ପ୍ରତିକ୍ରିୟା କିମ୍ବା ଅନ୍ୟ ଲକ୍ଷ୍ୟକୁ କମ୍ବୋ ରାଉଟିଙ୍ଗ୍ ସ୍କିପ୍ ପାଆନ୍ତି।
- `HALF_OPEN`: ପୁନ res ସେଟ୍ ସମୟ ସମାପ୍ତ ହୋଇଛି; ଏକ ଅନୁସନ୍ଧାନ ଅନୁରୋଧକୁ ଅନୁମତି ଦିଅନ୍ତୁ। ସଫଳତା ବ୍ରେକରକୁ ବନ୍ଦ କରେ, ବିଫଳତା ଏହାକୁ ପୁଣି ଖୋଲିଥାଏ।

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). The whole-provider breaker runs on `circuitBreakerThreshold` / `circuitBreakerReset`:

| ପ୍ରୋଫାଇଲ୍ | ଅବନତି | (`circuitBreakerThreshold`) ରେ ଖୋଲିବ | ପୁନ et ସେଟ୍ (`circuitBreakerReset`) |
| ------- | ---: | ----------------------------------: | --------------------------------: |
| OAuth   |  `5` |                                 `8` |                             `60s` |
| API କି   |  `7` |                                `12` |                             `30s` |

ଏକ `local` ପ୍ରୋଫାଇଲ୍ (`2` ବିଫଳତା / `15s`) ମଧ୍ୟ `PROVIDER_PROFILES` ରେ ବିଦ୍ୟମାନ ଅଛି, କିନ୍ତୁ ଏହା ବ୍ରେକରରେ ତାରଯୁକ୍ତ ନୁହେଁ: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) କେବଳ `oauth` କିମ୍ବା `apikey` ଗ୍ରହଣ କରେ, ଏବଂ `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ସେହି ଦୁଇଟି ମଧ୍ୟରୁ ଗୋଟିଏ (ପଞ୍ଜୀକୃତ ହୋଇନଥିବା ପ୍ରଦାନକାରୀ `apikey` ପାଆନ୍ତି)।

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 ମିନିଟ୍) ଏବଂ `providerCooldownMs` (5/10/1 ମିନିଟ୍) — OAuth/API key/local କୁ ମଧ୍ୟ ବ୍ୟାଖ୍ୟା କରେ, ଯେଉଁଠାରେ ସ୍ଥାନୀୟ ମୂଲ୍ୟଗୁଡ଼ିକ ଉପରୋକ୍ତ ସମାନ କାରଣ ପାଇଁ ନିଷ୍କ୍ରିୟ: ଏହି ଶକ୍ତିଗୁଡ଼ିକ** ଅପ୍ଟ-ଇନ୍ ଗ୍ଲୋବାଲ୍ ପ୍ରୋଭାଇଡର୍ କୁଲଡାଉନ୍ ର ୱିଣ୍ଡୋ ଗେଟ୍।** (`PROVIDER_COOLDOWN_ENABLED`, ଡିଫଲ୍ଟ ଅଫ୍) — `open-sse/services/providerCooldownTracker.ts` ରେ ଏକ ପ୍ରଦାନକାରୀ ସ୍ତରୀୟ ପ୍ରବେଶ କେବଳ `providerFailureWindowMs` ଭିତରେ `providerFailureThreshold` ବିଫଳତା ପରେ ଥଣ୍ଡା ବୋଲି ଗଣନା କରେ, ଏବଂ ତାପରେ `providerCooldownMs` ପାଇଁ ଥଣ୍ଡା ହୁଏ। ସେମାନେ NOT ଲାଇଭ୍ ବ୍ରେକରର ଥ୍ରେସହୋଲ୍ଡ — ସେମାନଙ୍କୁ ବ୍ରେକର୍ ଆଚରଣ ଆଶା କରୁଥିବା ଟ୍ୟୁନ୍ କରନ୍ତି ନାହିଁ। ପ୍ରତ୍ୟେକ ଡିଫଲ୍ଟ `OMNIROUTE_PROVIDER_BREAKER_*` ଏବଂ `OMNIROUTE_CIRCUIT_BREAKER_*` env vars ମାଧ୍ୟମରେ ଓଭରବ୍ରିଡ୍ ଅଟେ। ଚାଲିବା ସମୟ-ସଠିକ୍ ରେଫରେନ୍ସ ଟେବୁଲ୍ `docs/architecture/RESILIENCE_GUIDE.md` ରେ ରୁହେ।

କେବଳ ପ୍ରଦାନକାରୀ ସ୍ତରର ବିଫଳତା ସ୍ଥିତି ପ୍ରଦାନକାରୀ ବ୍ରେକରକୁ ଯାତ୍ରା କରିବା ଉଚିତ:

```ts
(408, 500, 502, 503, 504);
```

ଅଧିକାଂଶ `401`, `403`, କିମ୍ବା `429` କେସ୍ ପରି ସାଧାରଣ account/key/model ତ୍ରୁଟି ପାଇଁ ପୁରା-ପ୍ରଦାନକାରୀ ବ୍ରେକର୍ ଭ୍ରମଣ କରନ୍ତୁ ନାହିଁ। ସେଗୁଡ଼ିକ ସାଧାରଣତ connection ସଂଯୋଗ କୁଲଡାଉନ୍ କିମ୍ବା ମଡେଲ୍ ଲକଆଉଟ୍ ସହିତ ଜଡିତ। ଏକ ଜେନେରିକ୍ API- କି ପ୍ରଦାନକାରୀ `403` ପୁନରୁଦ୍ଧାର ହେବା ଉଚିତ ଯଦି ଏହା ଟର୍ମିନାଲ୍ provider/account ତ୍ରୁଟି ଭାବରେ ଶ୍ରେଣୀଭୁକ୍ତ ନହୁଏ।

ବ୍ରେକର୍ ବ୍ୟାକଗ୍ରାଉଣ୍ଡ ଟାଇମର୍ ନୁହେଁ, ଅଳସୁଆ ପୁନରୁଦ୍ଧାର ବ୍ୟବହାର କରେ। ଯେତେବେଳେ `OPEN` ମିଆଦ ପୂର୍ଣ୍ଣ ହୁଏ, `getStatus()`, `canExecute()`, ଏବଂ `getRetryAfterMs()` ପରି ପ read ଼ା ରାଜ୍ୟକୁ `HALF_OPEN` କୁ ସତେଜ କରେ, ତେଣୁ ଡ୍ୟାସବୋର୍ଡ ଏବଂ କମ୍ବୋ ପ୍ରାର୍ଥୀ ବିଲଡରମାନେ ଏକ ମିଆଦ ପୂର୍ଣ୍ଣ ପ୍ରଦାନକାରୀଙ୍କୁ ସବୁଦିନ ପାଇଁ ବାଦ ଦିଅନ୍ତି ନାହିଁ।

### ସଂଯୋଗ କୁଲଡାଉନ୍।

**ପରିସର** : ଗୋଟିଏ ପ୍ରଦାନକାରୀ connection/account/key.

**ଉଦ୍ଦେଶ୍ୟ** : ସମାନ ପ୍ରଦାନକାରୀଙ୍କ ଅନୁରୋଧ ସେବା ଜାରି ରଖିବା ପାଇଁ ଅନ୍ୟ ସଂଯୋଗକୁ ଅନୁମତି ଦେବାବେଳେ ସାମୟିକ ଭାବରେ ଗୋଟିଏ ଖରାପ key/account ଛାଡିଦିଅ।

**କାର୍ଯ୍ୟାନ୍ୱୟନ** :

- Write/update ପଥ: `src/sse/services/auth.ts::markAccountUnavailable()`
- ଖାତା selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- କୁଲଡାଉନ୍ ଗଣନା: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ସେଟିଂସମୂହ: `src/lib/resilience/settings.ts`

ପ୍ରଦାନକାରୀ ସଂଯୋଗଗୁଡ଼ିକ ଉପରେ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ କ୍ଷେତ୍ର:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

ଖାତା ଚୟନ ସମୟରେ, ଏକ ସଂଯୋଗକୁ ଏଡ଼ାଇ ଦିଆଯାଏ:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

କୁଲଡାଉନ୍ ମଧ୍ୟ ଅଳସୁଆ: ଯେତେବେଳେ `rateLimitedUntil` ଅତୀତରେ, ସଂଯୋଗ ପୁଣି ଯୋଗ୍ୟ ହୋଇଯାଏ। ସଫଳ ବ୍ୟବହାରରେ, `clearAccountError()` `testStatus`, `rateLimitedUntil`, ତ୍ରୁଟି କ୍ଷେତ୍ର, ଏବଂ `backoffLevel` ସଫା କରେ।

ଡିଫଲ୍ଟ ସଂଯୋଗ କୁଲଡାଉନ୍ ଆଚରଣ:

- OAuth ଆଧାର କୁଲଡାଉନ୍: `5s`।
- API- କି ଆଧାର କୁଲଡାଉନ୍: `3s`।
- ଉପଲବ୍ଧ ଥିବାବେଳେ API- କି `429` ଅପଷ୍ଟ୍ରିମ ପୁନ ry ଚେଷ୍ଟା (`Retry-After`, ପୁନ et ସେଟ୍ ହେଡର୍, କିମ୍ବା ପାର୍ସେବଲ୍ ପୁନ et ସେଟ୍ ପାଠ୍ୟ) କୁ ପସନ୍ଦ କରିବା ଉଚିତ।
- ବାରମ୍ବାର ପୁନରୁଦ୍ଧାରଯୋଗ୍ୟ ବିଫଳତା ଏକ୍ସପୋନ୍ସନାଲ ବ୍ୟାକଅଫ୍ ବ୍ୟବହାର କରେ:

```ts
baseCooldownMs * 2 ** failureIndex;
```

ଆଣ୍ଟି-ଥଣ୍ଡର-ହେଡ୍ ଗାର୍ଡ ସମାନ ସଂଯୋଗରେ ଏକକାଳୀନ ବିଫଳତାକୁ କୁଲଡାଉନ୍ କିମ୍ବା ଦୁଇଗୁଣ ବର୍ଦ୍ଧିତ `backoffLevel` ବାରମ୍ବାର ବିସ୍ତାର କରିବାରେ ରୋକିଥାଏ।

Terminal states are not cooldowns. `banned`, `expired` (which becomes terminal only after N bounded retries via `EXPIRED_RETRY_MAX`), and `credits_exhausted` are intended to stay unavailable until credentials/settings change or an operator resets them. Do not overwrite terminal states with transient cooldown state.

### ମଡେଲ୍ ଲକ୍ଆଉଟ୍।

**ପରିସର** : ପ୍ରଦାନକାରୀ + ସଂଯୋଗ + ମଡେଲ୍।

**ଉଦ୍ଦେଶ୍ୟ** : ଯେତେବେଳେ କେବଳ ଗୋଟିଏ ମଡେଲ୍ ଉପଲବ୍ଧ ନଥାଏ କିମ୍ବା ସେହି ସଂଯୋଗ ପାଇଁ କୋଟା-ସୀମିତ ସେତେବେଳେ ଏକ ସଂପୂର୍ଣ୍ଣ ସଂଯୋଗକୁ ଅକ୍ଷମ କରନ୍ତୁ।

ଉଦାହରଣଗୁଡିକ:

- `429` ଫେରୁଥିବା ପ୍ରତି ମଡେଲ କୋଟା ପ୍ରଦାନକାରୀ।
- ଗୋଟିଏ ନିଖୋଜ ମଡେଲ ପାଇଁ `404` ଫେରସ୍ତ କରୁଥିବା ସ୍ଥାନୀୟ ପ୍ରଦାନକାରୀ।
- ପ୍ରଦାନକାରୀ-ନିର୍ଦ୍ଦିଷ୍ଟ mode/model ଅନୁମତି ବିଫଳତା ଯେପରିକି ମନୋନୀତ Grok ମୋଡ୍।

ମଡେଲ୍ ଲକଆଉଟ୍ `open-sse/services/accountFallback.ts` ରେ ରୁହେ ଏବଂ ସମାନ ସଂଯୋଗକୁ ଅନ୍ୟ ମଡେଲଗୁଡିକର ସେବା ଜାରି ରଖିବାକୁ ଦିଏ।

### ତ୍ରୁଟି ନିବାରଣ ନିର୍ଦ୍ଦେଶାବଳୀ।

- ଯଦି ଏକ ପ୍ରଦାନକାରୀ ପାଇଁ ସମସ୍ତ ଚାବି ଏଡ଼ାଇ ଦିଆଯାଏ, ତେବେ ଉଭୟ ପ୍ରଦାନକାରୀ ବ୍ରେକର୍ ସ୍ଥିତି ଏବଂ ପ୍ରତ୍ୟେକ ସଂଯୋଗର `rateLimitedUntil`/`testStatus` ଯାଞ୍ଚ କରନ୍ତୁ।
- ପୁନ et ସେଟ୍ ୱିଣ୍ଡୋ ପରେ ଯଦି ଏକ ପ୍ରଦାନକାରୀ ସ୍ଥାୟୀ ଭାବରେ ବାଦ ପଡିଥାଏ, ତେବେ `getStatus()`/`canExecute()` ବ୍ୟବହାର କରିବା ପରିବର୍ତ୍ତେ କୋଡ୍ କଞ୍ଚା `state` ପ reading ୁଛି କି ନାହିଁ ଯାଞ୍ଚ କରନ୍ତୁ।
- ଯଦି ଗୋଟିଏ ପ୍ରଦାନକାରୀ ଚାବି ବିଫଳ ହୁଏ କିନ୍ତୁ ଅନ୍ୟମାନେ କାର୍ଯ୍ୟ କରିବା ଉଚିତ୍, ପ୍ରଦାନକାରୀ ବ୍ରେକର୍ ଅପେକ୍ଷା ସଂଯୋଗ କୁଲଡାଉନ୍ ପସନ୍ଦ କରନ୍ତୁ।
- ଯଦି କେବଳ ଗୋଟିଏ ମଡେଲ୍ ବିଫଳ ହୁଏ, ସଂଯୋଗ କୁଲଡାଉନ୍ ଅପେକ୍ଷା ମଡେଲ୍ ଲକଆଉଟ୍ ପସନ୍ଦ କରନ୍ତୁ।
- ଯଦି କ state ଣସି ରାଜ୍ୟ ସ୍ recover ୟଂ ପୁନରୁଦ୍ଧାର ହେବା ଉଚିତ, ତେବେ ଏହାର ଭବିଷ୍ୟତର timestamp/reset ସମୟ ସମାପ୍ତି ଏବଂ ଏକ ପଠନ ପଥ ରହିବା ଉଚିତ ଯାହାକି ମିଆଦ ପୂର୍ଣ୍ଣ ଅବସ୍ଥାକୁ ସତେଜ କରେ। ସ୍ଥାୟୀ ସ୍ଥିତି ମାନୁଆଲ ପରିଚୟ କିମ୍ବା ବିନ୍ୟାସ ପରିବର୍ତ୍ତନ ଆବଶ୍ୟକ କରେ।

---

## TLS ଫିଙ୍ଗରପ୍ରିଣ୍ଟିଂ ଏବଂ ଷ୍ଟେଲ୍ଥ

ପ୍ରୋଭାଇଡର-ନିର୍ଦ୍ଦିଷ୍ଟ ଷ୍ଟେଲ୍ଥ (JA3/JA4, CCH, ଅବଫସ୍କେସନ୍) ପୃଥକ ଭାବେ ଡକ୍ୟୁମେଣ୍ଟ କରାଯାଇଛି — `docs/security/STEALTH_GUIDE.md` ଦେଖନ୍ତୁ (git; `/docs` ଭିତରକୁ କମ୍ପାଇଲ ହୋଇନାହିଁ)।

---

## ରେଜିଲିଏନ୍ସ ଟେଷ୍ଟିଂ (Phase 8 · Block C)

ରେଜିଲିଏନ୍ସ ଲଜିକ୍ ପାଇଁ ୟୁନିଟ୍ ଟେଷ୍ଟଗୁଡ଼ିକ ବ୍ୟତୀତ, ତିନୋଟି ଟେଷ୍ଟ ପ୍ରକୃତ ଷ୍ଟ୍ରେସ/ବିଫଳତା ପରିସ୍ଥିତି ଅଧୀନରେ ରନ୍ଟାଇମ୍କୁ ପରୀକ୍ଷା କରେ (ସମସ୍ତ integration/nightly — କୌଣସିଟି PR ଅଟକାଏ ନାହିଁ):

| ଟେଷ୍ଟ        | କଣ କରେ                                                                                                                                                                   | ଚଲାଇବା                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Chaos       | ନକଲି-ଅପଷ୍ଟ୍ରିମ୍ ନୋଡ୍ ପ୍ରକୃତ latency/reset/timeout/503 ଇଞ୍ଜେକ୍ଟ କରେ; ସର୍କିଟ ବ୍ରେକର ଖୋଲେ/ପୁନରୁଦ୍ଧାର ହୁଏ ଏବଂ `checkFallbackError` 503 କୁ ପୁନରୁଦ୍ଧାରଯୋଗ୍ୟ fallback ଭାବେ ଶ୍ରେଣୀଭୁକ୍ତ କରେ ବୋଲି ଯାଞ୍ଚ କରେ। | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` ଅଧୀନରେ ପ୍ରତି `createSSEStream` ପାଇଁ ~500 ଷ୍ଟ୍ରିମ୍; heap ସୀମା ଅତିକ୍ରମ କଲେ ବିଫଳ ହୁଏ (OOM guard #3069)।                                                                  | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` ବିରୁଦ୍ଧରେ ନିରନ୍ତର ଲୋଡ୍; p95/error ଥ୍ରେସହୋଲ୍ଡ।                                                                                                           | `k6 run tests/load/k6-soak.js` (nightly) |

`.github/workflows/nightly-resilience.yml` (cron + dispatch) ଦ୍ୱାରା ପରିଚାଳିତ। ଡିଫଲ୍ଟ `test:integration` ରେ, chaos ଏବଂ heap ସ୍ୱୟଂ-ସ୍କିପ୍ ହୁଏ (`RUN_CHAOS_INT`/`--expose-gc` ବିନା)।

---

## ଆହୁରି ଦେଖନ୍ତୁ

- [ଆର୍କିଟେକ୍ଚର ଗାଇଡ୍](./ARCHITECTURE.md) — ସିଷ୍ଟମ୍ ଆର୍କିଟେକ୍ଚର ଏବଂ ଆଭ୍ୟନ୍ତରୀଣ ବିଷୟବସ୍ତୁ
- [ବ୍ୟବହାରକାରୀ ଗାଇଡ୍](../guides/USER_GUIDE.md) — ପ୍ରୋଭାଇଡର, କମ୍ବୋ, CLI ଇଣ୍ଟିଗ୍ରେସନ୍
- [ଅଟୋ-କମ୍ବୋ ଇଞ୍ଜିନ୍](../routing/AUTO-COMBO.md) — 16-ଫ୍ୟାକ୍ଟର ସ୍କୋରିଂ, ମୋଡ୍ ପ୍ୟାକ୍
