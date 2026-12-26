# Resilience Guide (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute တွင် ကွဲပြားသော်လည်း ဆက်စပ်ခံနိုင်ရည်ရှိမှု ယန္တရားသုံးခုရှိသည်။ တစ်ခုစီတွင် မတူညီသော နယ်ပယ်နှင့် ရည်ရွယ်ချက်ရှိသည်။ လမ်းကြောင်းရှာဖွေခြင်းအပြုအမူကို အမှားရှာပြင်သည့်အခါ ၎င်းတို့ကို သီးခြားထားပါ။

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> အရင်းအမြစ်: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **ခံနိုင်ရည်ရှိမှု toggles အတွက် Env-vs-dashboard ဦးစားပေး။** ရွေးချယ်မှုတွင် ခံနိုင်ရည်ရှိမှုသည် ပတ်ဝန်းကျင်မှ ဆင်းသက်လာသော — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) ကိုသာ ထောက်ပံ့ပေးသည်။ ဘူလီယန်သည် `resilienceSettings` တွင် ဆက်ရှိနေသည် (ဒက်ရှ်ဘုတ် →** ဆက်တင်များ → ခံနိုင်ရည်အား** / `PATCH /api/resilience`၊ `key_value` တွင်သိမ်းထားသော ) သည် env တန်ဖိုးထက် အနိုင်ရသည်- normalization (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) သည် တစ်ခုရှိသည့်အခါတိုင်း boolean ကို သိမ်းဆည်းသည်။ ဒက်ရှ်ဘုတ်မှ `false` သိမ်းဆည်းပြီးသော ဖြန့်ကျက်မှုတစ်ခုတွင် ထိုသို့သော env var ကို `true` ကို သတ်မှတ်ခြင်း ၊ ထို့ကြောင့် — toggle ကိုလှန်၍ ဘာမှမပြောင်းလဲပါ။** ဆက်တင်များ → ခံနိုင်ရည်အား** အစား (သို့မဟုတ် သိမ်းဆည်းထားသော အကွက်) ကို ရှင်းလင်းပါ။

## 1. ပံ့ပိုးသူ Circuit Breaker

**နယ်ပယ်-** ပံ့ပိုးသူတစ်ခုလုံး (ဥပမာ၊ `glm`၊ `openai`၊ `anthropic`)။

**ရည်ရွယ်ချက်-** upstream/service အဆင့်တွင် အကြိမ်ကြိမ် ကျရှုံးနေသော ဝန်ဆောင်မှုပေးသူထံ အသွားအလာ ပို့ခြင်းကို ရပ်ပါ။

**အကောင်အထည်ဖော်ခြင်း-**

- အခြေခံလူတန်းစား- `src/shared/utils/circuitBreaker.ts`
- ဝါယာကြိုး- `src/sse/handlers/chatHelpers.ts`၊ `src/sse/handlers/chat.ts`
- အခြေအနေ API: `GET /api/monitoring/health`
- API: `POST /api/resilience/reset` ပြန်လည်သတ်မှတ်ပါ။
- အထုပ်များ- `open-sse/services/accountFallback.ts`
- DB ဇယား- `domain_circuit_breakers`

**ပြည်နယ်များ-**

- `CLOSED` — ပုံမှန်အသွားအလာခွင့်ပြုသည်။
- `DEGRADED` — အသွားအလာကို ခွင့်ပြုထားဆဲဖြစ်သော်လည်း ဝန်ဆောင်မှုပေးသူ မအောင်မြင်မှုများကို ခြေရာခံနေပါသည်။ လုံလောက်သော `CLOSED` ၊ တရားဝင်ချိတ်ဆက်မှုစမ်းသပ်မှုတွင်၊ သို့မဟုတ် နောက်ဆုံးကျရှုံးမှုအမျိုးအစားအတွက် အကြာဆုံး `OPEN` ကိုင်ထားပြီးနောက် (၎င်း၏ `cooldownByKind` တန်ဖိုး၊ အခြား `resetTimeout`၊ × `maxBackoffMultiplier`၊ အနည်းဆုံး cooldown တစ်ခု) အသစ်မအောင်မြင်ဘဲ၊
- `OPEN` — ဝန်ဆောင်မှုပေးသူကို ယာယီပိတ်ဆို့ထားသည်။ combo routing သည် ၎င်းကို ကျော်သွားသည်။
- `HALF_OPEN` — ပြန်လည်သတ်မှတ်ချိန်လွန်သွားသည်; စုံစမ်းစစ်ဆေးရန် တောင်းဆိုမှုကို ခွင့်ပြုထားသည်။

**ပြင်ဆင်နိုင်သော ပုံသေများ (`open-sse/config/constants.ts`၊ Dashboard → ဆက်တင်များ → Resilience တွင်ဖော်ပြထားသည် )**

| အတန်း    | ယုတ်ညံ့သော အချိန်တွင်၊ | တွင်ဖွင့်သည်။           | အချိန်လွန်မှုကို ပြန်လည်သတ်မှတ်ပါ။ |
| ------- | -------------- | ----------------- | --------------------- |
| OAuth   | 5 ရှုံးနိမ့်         | 8 ကျရှုံးတယ်။         | 60s                   |
| API သော့ | 7 ရှုံးနိမ့်         | 12 ကြိမ်အောင်မြင်ခဲ့သည်။ | 30s                   |

ဝန်ဆောင်မှုပေးသူတစ်ဦးသည် `DEGRADED` သို့ဝင်ရောက်သည့်အခါ`degradationThreshold` ထိန်းချုပ်သည်။ `failureThreshold` ၎င်းကိုဖွင့်ပြီး ကျော်သွားသည့်အခါ ထိန်းချုပ်သည်။ `PROVIDER_PROFILES.local` (2 ကျရှုံးမှု / 15s) ကို `open-sse/config/constants.ts` တွင် သတ်မှတ်သည်။** ကြိုးမတပ်ရသေးဘူး။** : `getProviderCategory()` `oauth` သို့မဟုတ် `apikey` သာ ပြန်ပေးသည်၊ ထို့ကြောင့် ပြည်တွင်းဝန်ဆောင်မှုပေးသူများသည် OAuth သို့မဟုတ် API-ကီးပရိုဖိုင်ကို အသုံးပြုသည်။

**ခရီးစဉ်ကုဒ်များ** ဝန်ဆောင်မှုပေးသူအဆင့် အခြေအနေများ `[408, 500, 502, 503, 504]` သာ။ အကောင့်အဆင့် အမှားများအတွက် NOT ခရီးကို လုပ်ဆောင်ပါ ( 401/403/429 — အများစုသည် cooldown သို့မဟုတ် လော့ခ်ချခြင်းမှ သက်ဆိုင်သည်)။

**ပျင်းရိခြင်း ပြန်လည်ရယူခြင်း-** `OPEN` သက်တမ်းကုန်သောအခါ၊ `getStatus()`၊ `canExecute()`၊ `getRetryAfterMs()` `HALF_OPEN` သို့ refresh state ဖြစ်သည်။ တူညီသောဖတ်ခြင်း (နှင့်နောက်ထပ်ကျရှုံးမှု) သည် stale `DEGRADED` ကို `CLOSED` သို့ပြန်သွားစေသည်။ နောက်ခံ timer မလိုအပ်ပါ။

---

### ကမ္ဘာလုံးဆိုင်ရာပံ့ပိုးပေးသူ Cooldown (ဝင်းဒိုးတံခါး) ကိုရွေးချယ်ပါ

စတုတ္ထ၊** ရွေးချယ်ဝင်ရောက်ပါ။** အလွှာ (`PROVIDER_COOLDOWN_ENABLED`၊ မူရင်း** off** ) `open-sse/services/providerCooldownTracker.ts` တွင် ကျရှုံးနေသော ဝန်ဆောင်မှုပေးသူများ၏ အပြန်အလှန်တောင်းဆိုမှုမှတ်ဉာဏ်ကို ပေါင်းစပ်ပစ်မှတ်ဖြေရှင်းချက်ဖြင့် တိုင်ပင်ထားသောကြောင့် ဆက်တိုက်မအောင်မြင်သော ဝန်ဆောင်မှုပေးသူအား ပြန်လည်လမ်းလျှောက်ခြင်းကို ရပ်တန့်စေသည်။ ဝန်ဆောင်မှုပေးသူအဆင့် ထည့်သွင်းချက်များသည် `PROVIDER_PROFILES` ပြတင်းပေါက်တံခါးကို ဂုဏ်ပြုသည်-

| ကိုယ်ရေးအကျဉ်း | (`providerFailureThreshold`) ပြီးနောက် ခရီးများ | အတွင်း (`providerFailureWindowMs`) | (`providerCooldownMs`) အတွက် အေးသည် |
| ---------- | -------------------------------------------: | -------------------------------: | -------------------------------: |
| OAuth      |                                         `10` |                          `15min` |                           `5min` |
| API သော့    |                                         `15` |                          `30min` |                          `10min` |

ဝန်ဆောင်မှုပေးသူသည် သတ်မှတ်ဘောင်အောက်တွင်ရှိသည်။** မဟုတ်ဘူး** အအေးဟုယူဆသည်; အောင်မြင်မှုတစ်ခုသည် ပြတင်းပေါက်ကို ရှင်းလင်းစေသည်။ ချိတ်ဆက်မှုအဆင့် ထည့်သွင်းမှုများ (`provider:connectionId`) သည် ယင်းအစား exponential `minRetryCooldownMs → maxRetryCooldownMs` backoff ကို ထားရှိပါ။ အစားထိုးခြင်းများ- `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. ဆုတ်ယုတ်မှုကာကွယ်မှု- `tests/unit/provider-cooldown-window-gate.test.ts`။

## 2. ချိတ်ဆက်မှု Cooldown

**နယ်ပယ်-** ပံ့ပိုးသူ connection/account/key. တစ်ခုတည်း

**ရည်ရွယ်ချက်-** တူညီသောဝန်ဆောင်မှုပေးသူအတွက် အခြားချိတ်ဆက်မှုများ ဆက်လက်လုပ်ဆောင်နေချိန်တွင် မကောင်းတဲ့သော့တစ်ခုကို ကျော်လိုက်ပါ။

**အကောင်အထည်ဖော်ခြင်း-**

- မရရှိနိုင်ကြောင်း အမှတ်အသား- `src/sse/services/auth.ts::markAccountUnavailable()`
- ရွေးချယ်မှု- တူညီသောဖိုင်တွင် `getProviderCredentials*`
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ဆက်တင်များ- `src/lib/resilience/settings.ts`

**ချိတ်ဆက်မှုအလိုက် အကွက်များ-**

- `rateLimitedUntil` — cooldown သက်တမ်းကုန်ဆုံးသည်အထိ အချိန်တံဆိပ်နှိပ်ပါ။
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — အညွှန်းကိန်း backoff ကောင်တာ

**မူရင်း cooldowns-**

- OAuth အခြေခံ: 5s
- API-ကီးအခြေခံ- 3s
- API-key 429- အထက်စီးကြောင်း `Retry-After`/reset headers/parseable စာသားပြန်လည်သတ်မှတ်ခြင်းကို ပိုနှစ်သက်သည်။
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**ဝန်ဆောင်မှုပေးသူတိုင်း ပြန်ကြိုးစားရန် နှောင့်နှေးခြင်း။** ဝန်ဆောင်မှုပေးသူအသေးစိတ်စာမျက်နှာတွင် တစ်ခုရှိသည်။** ထပ်စမ်းကြည့်ပါ။** ရွေးပါ (အလိုအလျောက်၊ 15 စက္ကန့်မှ 1 နာရီအထိ)။ ၎င်းသည် `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600၊ `PATCH /api/resilience` မှတဆင့်) ကို သက်သာစေသည်။ နှုန်းကန့်သတ်ချက်အမှားတစ်ခုသည် အထက်စီးကြောင်းပြန်စမ်းကြည့်ရန် အရိပ်အမြွက်မပြသောအခါ၊ ၎င်းတန်ဖိုးသည် ပံ့ပိုးသူအတွက် အတိုင်းအတာ backoff ကိုအစားထိုးပြီး `backoffLevel` ကို 0 (`open-sse/services/rotationConfig.ts::overrideFor`) သို့ ပြန်လည်သတ်မှတ်သည်။ နှုန်းကန့်သတ်ထားသော အမှားအတွက် ရှေ့တန်း၊ အမြင့်ဆုံး၊ ပထမအချက်- အထက်ပိုင်း ထပ်စမ်းကြည့်ခြင်း အရိပ်အမြွက်၊ ထို့နောက် တစ်ခုချင်းချိတ်ဆက်မှု `providerSpecificData.rotationOverrides.rateLimitResetSeconds`၊ ထို့နောက် ဝန်ဆောင်မှုပေးသူ တစ်ဦးချင်းစီ ထပ်စမ်းကြည့်ရန် နှောင့်နှေးမှု၊ ထို့နောက် env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`၊ ထို့နောက် အတိုင်းအတာဖြင့် ပြန်လုပ်ပါ။ အကွက်ကို အလိုအလျောက် ဖယ်ရှားသည်။ ၎င်းသည် အတိုးနှုန်းကန့်သတ်သည့် အကြောင်းပြချက်ကိုသာ သက်ရောက်မှုရှိပြီး terminal ပြည်နယ်များကို ဘယ်သောအခါမှ သက်ရောက်မှုမရှိပါ။

**Internal `Retry-After` ceiling per provider.** An optional `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (integer, 1–2592000, `PATCH /api/resilience`, empty by default) bounds a NEW internal wait that comes from the upstream `Retry-After` header: the connection/model cooldown in `checkFallbackError()`, the internal wait read by the streaming and non-streaming error paths (`internalRetryAfterMs`), the key-health pause and the Codex rotation cooldown. It resolves into the effective profile as `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Rules:

- ဆက်တင်ကို သိမ်းဆည်းပြီးနောက် ဖန်တီးထားသည့် စောင့်ဆိုင်းမှုများသာ ကန့်သတ်ထားသည်။ သိမ်းဆည်းထားပြီးဖြစ်သော cooldown များသည် ၎င်းတို့၏မူလအချိန်၌ သက်တမ်းကုန်ဆုံးသည်။
- မျက်နှာကျက်အစုံဖြင့် `Retry-After` တင်းကြပ်စွာဖတ်သည်- အပြုသဘောဆောင်သောစက္ကန့်တစ်ခုလုံး သို့မဟုတ် အနာဂတ် HTTP ရက်စွဲ။ `60junk`, `-1`, `0`, `1.5` နှင့် သက်တမ်းကုန်ဆုံးရက်စွဲများကို စွန့်ပစ်လိုက်ပြီး မှန်ကန်သော `X-RateLimit-Reset` ၎င်း၏မူရင်းကြာချိန်နှင့် သက်ဆိုင်ဆဲဖြစ်သည် (၎င်းကို ဘယ်သောအခါမှ ကန့်သတ်မထားပါ)။
- တိကျပြတ်သားသော စည်းမျဉ်းများ လျော့ချမှုများ၊ နေ့စဉ် (TPD) ၊ အပတ်စဉ် နှင့် စက်ရှင်ခွဲတမ်းလမ်းကြောင်းများ၊ body/`RetryInfo` အရိပ်အမြွက်များနှင့် ပေါင်းစပ်ထားသော တံခါးပေါက် ပြန်လည်ဖော်ပြချက်တို့သည် ၎င်းတို့၏ နောက်ဆုံးရက်များကို ထိန်းသိမ်းထားသည်။
- ဖောက်သည်များထံ ပြန်လည်ပေးပို့သည့် `Retry-After` သည် ဤဆက်တင်တွင် တန်ဖိုးတစ်ခုရှိ သို့မဟုတ် မရှိပဲ၊ streaming နှင့် non-streaming မဟုတ်သော အမှားအယွင်းများနှင့် တူညီသည်- ၎င်းသည် အထက်တွင် ပေးပို့ထားသည့်အတိုင်း ဆက်ရှိနေသည်၊ `CLIENT_RETRY_AFTER_MAX_SECONDS` တွင်သာ မူတည်ပါသည်။
- တန်ဖိုးမရှိသော ဝန်ဆောင်မှုပေးသူတစ်ဦးသည် ယခင်အပြုအမူကို အတိအကျ ထိန်းသိမ်းထားသည်။ ထူးခြားချက်အလံမရှိပါ။

**မိုးခြိမ်းသံဆန့်ကျင်ရေး-နွားအစောင့်** over-extending cooldown သို့မဟုတ် double-incrementing `backoffLevel` မှ တစ်ပြိုင်နက် ကျရှုံးမှုများကို တားဆီးသည်။

**Concurrency-limit 429s သည် backoff လှေခါးသို့ မတက်ပါ။** တူညီသောကန့်သတ်ချက်တစ်ခုအား ခန္ဓာကိုယ်မှတင်ပြသည့် `429` ("တစ်ပြိုင်တည်းတောင်းဆိုမှုများများလွန်းသည်", "တူညီသောကန့်သတ်ချက်", "အပြိုင်တောင်းဆိုမှုကန့်သတ်ချက်", GLM `并发数过高`) သည် အကောင့်ကျန်းမာသော်လည်း အလုပ်များသည်ဟုဆိုလိုသည်။ `checkFallbackError()` အကြောင်းပြချက် `concurrency_limited` ကို ပြန်ပေးသည်- ယခု ချိတ်ဆက်မှုသို့ ပျက်ကွက်သွားသည်၊ ဤအရာကို ပုံသေ `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) သို့မဟုတ် အထက်ရေစီးကြောင်း ပြန်စမ်းကြည့်သည့် အရိပ်အမြွက်အတွက်၊ `backoffLevel` မပြောင်းလဲထားပါ၊ `skipProviderBreaker` သတ်မှတ်ပါ။ တိကျပြတ်သားသော ခွဲတမ်းကိုယ်ထည်သည် နိုင်ဆဲဖြစ်သောကြောင့် ခွဲတမ်းပုံစံနှင့်လည်း ကိုက်ညီသောအဖွဲ့သည် ခွဲတမ်းစီရင်ချက်အဖြစ် ဆက်ရှိနေမည်ဖြစ်သည်။ ထောက်လှမ်းခြင်း- `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; စီရင်ချက်: `open-sse/services/accountFallback/concurrencyLimit429.ts` `classify429()` ( breaker ၏ `FailureKind`) သည် မပြောင်းလဲဘဲ ဤကောင်များအတွက် `rate_limit` ဆက်လက်ဖတ်ရှုနေဆဲဖြစ်သည်။

**တိုက်ရိုက်ထုတ်လွှင့်သည့် အကြောင်းအရာဆိုင်များသည် အကောင့်ကို အေးမြစေမည်မဟုတ်ပါ။** content-stall watchdog (`open-sse/utils/streamHandler.ts`) သည် အချိန်မီ မော်ဒယ်အထွက်ကို မပို့သည့် stream တွင် စွန့်လွတ်သောအခါ၊ `markAccountUnavailable()` ချိတ်ဆက်မှုတွင် အမှားအယွင်းကို မှတ်တမ်းတင်သော်လည်း cooldown မလုပ်ထားပေ- ထိုတောင်းဆိုချက်နှင့်ဆိုင်သည်၊ အများစုမှာ အထွက်မထွက်သေးသည့် ရှည်လျားသော အကြောင်းပြချက်ဖြင့် လှည့်ပတ်နေတတ်သည်။ အော်ပရေတာများသည် `resilienceSettings.streamStallCooldown.enabled` (မူလ `false`) ဖြင့် ပြန်လည်ဝင်ရောက်နိုင်သည်။

**`p2c` အကောင့်ရွေးချယ်မှုအတွက် latency signal ကိုရွေးချယ်ပါ။** ပေးပို့ထားသော ကြိုးပမ်းမှုတိုင်းသည် ၎င်း၏ အချိန်-ပထမ-ဘိုက်နှင့် ချိတ်ဆက်မှုတစ်ခု (နှင့် ချိတ်ဆက်မှုအလိုက် + မော်ဒယ်) တို့ကို မှတ်သားထားသည်- 15 မိနစ်အတွင်း နောက်ဆုံးနမူနာ 20 ခု (`open-sse/services/connectionLatencyTracker.ts`၊ `safeLogEvents()` မှ `src/sse/handlers/chatHelpers.ts` တွင် မှတ်တမ်းတင်ထားသည်)။ `resilienceSettings.p2cLatency.weight` သည် `0` အထက်တွင် (အပိုင်းအခြား 0-20၊ မူရင်း `0` = ပိတ်သည်)၊ `compareP2CConnections()` ရှိ `src/sse/services/auth.ts` အတွဲ၏ ကိုယ်စားလှယ်တစ်ဦးစီအတွက် `weight` အမှတ်အထိ ပေါင်းထည့်သည်။ ထက်ဝက်သည် ပိုမြန်သော ကိုယ်စားလှယ်လောင်းနှင့် အချိုးအဖြစ် တုံ့ပြန်နေချိန်မှ ဆင်းသက်လာသည် (နှေးသည်ထက် နှစ်ဆ ပိုမြန်သည်) နှင့် တဝက်သည် မှားယွင်းမှုနှုန်းမှ တစ်ဝက်ဖြစ်သည်။ ကိုယ်စားလှယ်လောင်းနှစ်ဦးစလုံးတွင် အနည်းဆုံးနမူနာ 3 ခုရှိမှသာ သက်တမ်းသည် အကျုံးဝင်သောကြောင့် အကောင့်အသစ်များကို ပြစ်ဒဏ်မခံရဘဲ ၎င်း၏မျက်နှာကျက်သည် ခွဲတမ်း-ပိတ်ဆို့ထားပြီး ခွဲတမ်း-ကုန်ဆုံးသည့် ပြစ်ဒဏ်များအောက်တွင် ရှိနေပါသည်။ ထိုစည်းမျဉ်းသည် နှေးကွေးသောအကောင့်သည် မကြိုးစားဖူးသည့်အရာနှင့် အဆက်အသွယ်မပြတ်ရှိနေသည်၊ ထို့ကြောင့် မစမ်းရသေးသူသည် ၎င်း၏ပထမဆုံးနမူနာများကို ဘယ်တော့မှမရနိုင်ပါ။ `p2cLatency.oneSidedFloorMs` (အကွာအဝေး 0-600000၊ မူရင်း `0` = ပိတ်သည်) သည် တစ်ဖက်သတ် နှိုင်းယှဉ်မှုကို ရွေးချယ်သည်- ကိုယ်စားလှယ်လောင်းတစ်ဦးတွင် နမူနာ 3 ခုသာရှိသောအခါ ၎င်း၏ပျမ်းမျှ TTFB ကြမ်းပြင်အထက်တွင်ရှိပြီး ကြမ်းပြင်နှင့်တိုင်းတာပါက (ကြမ်းပြင်ထက် နှစ်ဆပိုကြာသည်) နှင့် ၎င်း၏ မှားယွင်းမှုနှုန်း တစ်ဝက်ကို ကြမ်းပြင်တွင် တိုင်းတာသည်။ မစမ်းသပ်ရသေးသော ကိုယ်စားလှယ်လောင်းကို မည်သည့်အခါမျှ အပြစ်ပေးမည်မဟုတ်ပါ။ ၎င်းသည် ၎င်း၏ကိုယ်ပိုင်ပတ်လမ်းကို မထည့်ပါ- ကျရှုံးသောအကောင့်များကို cooldown၊ lockout နှင့် breaker အလွှာများက ကိုင်တွယ်နေဆဲဖြစ်သည်။ တစ်ဖက်သတ်ထပ်ထည့်ရန် `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` သို့မဟုတ် `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ဖြင့် သတ်မှတ်ပါ။

**ကျိုးကြောင်းဆင်ခြင်ခြင်းဘောင်များသည် အကြောင်းအရာ-ရပ်နေသောဘတ်ဂျက်ကို ပြန်လည်စတင်သည်။** ကျိုးကြောင်းဆင်ခြင်မှုပုံစံတစ်ခုသည် ၎င်း၏ပထမဆုံးမြင်ရသော တိုကင်မတိုင်မီ မိနစ်အနည်းငယ်အတွင်း စဉ်းစားနိုင်သည်- Claude စဉ်းစားတွေးခေါ်သည့်စာသားဗလာဖြစ်နေနိုင်သည့် `thinking_delta` ဘောင်များကို လွှင့်တင်ကာ တုံ့ပြန်မှုများ API ကျိုးကြောင်းဆင်ခြင်ခြင်းဆိုင်ရာ အကြောင်းအရာတစ်ခုပြီးတစ်ခု ထုတ်လွှင့်သည်။ `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) သည် ဤဘောင်များကို အသိအမှတ်ပြုပြီး အလှည့်ကိုပယ်ဖျက်မည့်အစား အလှည့်ကျတစ်ခုစီတွင် ၎င်း၏ဘတ်ဂျက်ကို ပြန်လည်စတင်သည်။ ၎င်းတို့သည် စံနမူနာထုတ်ထားဆဲမဟုတ်သေးသောကြောင့် ကျိုးကြောင်းဆင်ခြင်ခြင်းနှင့်အဆုံးသတ်သည့်အလှည့်သည် အချည်းနှီးဖြစ်သည်ဟု အစီရင်ခံထားဆဲဖြစ်ပြီး ကျိုးကြောင်းဆင်ခြင်ခြင်းကိုရပ်တန့်ကာ နှလုံးခုန်သံများကိုသာ ပေးပို့သည့်အလှည့်သည် အစောင့်အကြပ်ကို လည်ပတ်နေဆဲဖြစ်သည်။

အချည်းနှီးမဟုတ်သော လက်မှတ်ပါသောKiro၏ ဒွိ `reasoningContentEvent` ဖရိန်များသည် executor မှတဆင့် ဤကျိုးကြောင်းဆင်ခြင်ခြင်းဆိုင်ရာ လုပ်ဆောင်ချက်ကို `reasoning_content` delta အဖြစ် ထိန်းသိမ်းထားသည်။ လက်မှတ်ကို ထပ်ဆင့်မပို့ပါ။ မက်တာဒေတာ၊ မပြည့်စုံသောဘောင်များနှင့် အလွတ်လက်မှတ်များသည် အကြောင်းအရာဘတ်ဂျက်ကို ပြန်လည်စတင်ခြင်းမပြုပါ။ အမှီအခိုကင်းသော တက်ကြွ-စီးကြောင်း အချိန်ကုန်သွားခြင်းနှင့် ကလိုင်းယင့် ပယ်ဖျက်ခြင်းတို့သည် သက်ရောက်မှုရှိဆဲ (`open-sse/executors/kiro/reasoning.ts`)။

**Terminal ပြည်နယ်များ (NOT cooldowns)**

- `banned` — တားမြစ်ထားသော သော့ချက်စာလုံး/အကောင့်-ပိတ်ပင်မှု ထောက်လှမ်းမှုဖြင့် သတ်မှတ်ထားသည် ( [BAN_DETECTION](../security/BAN_DETECTION.md) ကြည့်ပါ)။ တောင်းဆိုချက်တစ်ခုအတွက် ငြင်းဆိုမှုများ (`request_rejected`၊ ဥပမာ Anthropic OAuth 403 "ခွင့်မပြုပါ") ၎င်းကို ဘယ်တော့မှ သတ်မှတ်မည်မဟုတ်ပါ- ၎င်းတို့ကို ချိတ်ဆက်မှုတစ်ခုနှင့် မော်ဒယ်တစ်ခုစီတွင် ရေတွက်ပြီး `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 နာရီ) တွင် ကန့်သတ်ထားသော ကြီးထွားလာသော cooldown ဖြင့် ထိုမော်ဒယ်ကို လည်ပတ်မှုမှဖယ်ထုတ်ပါ သို့မဟုတ် မော်ဒယ်ကိုမသိသည့်အခါ — `open-sse/services/requestRejectedStreak.ts`
- `expired` (အကောင့်ကို အပြီးအပိုင် မပိတ်မီတွင် အဆက်မပြတ် ပြန်လှန်ခြင်း — ဖြင့် — `EXPIRED_RETRY_MAX = 3` OAuth န့်သတ်ထားပြီးနောက် terminal သို့ အကူးအပြောင်းများ ကူးပြောင်းခြင်း)
- `credits_exhausted`

အထောက်အထားများ ပြောင်းလဲခြင်း သို့မဟုတ် အော်ပရေတာမှ ၎င်းတို့ကို ပြန်လည်သတ်မှတ်သည်အထိ ၎င်းတို့သည် ဆက်လက်တည်ရှိနေပါသည်။ ယာယီအအေးခံအခြေအနေဖြင့် terminal state များကို မရေးပါနှင့်။

**ပျင်းရိခြင်း ပြန်လည်ရယူခြင်း-** `rateLimitedUntil` လွန်သွားသောအခါ၊ ချိတ်ဆက်မှုသည် အကျုံးဝင်သွားပြန်သည်။ အောင်မြင်သောအသုံးပြုမှုတွင်၊ `clearAccountError()` အမှားအယွင်းအကွက်အားလုံးကို ရှင်းလင်းပေးသည်။

### ချိတ်ဆက်မှုတစ်ခုစီတွင် အအေးပေးခြင်းကို ဖယ်ထုတ်ခြင်း (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ယာယီချို့ယွင်းမှုတိုင်းအတွက် ချိတ်ဆက်မှုလမ်းကြောင်းကို ထိန်းသိမ်းပေးသည်။ အမှားကို မှတ်တမ်းတင်ထားဆဲဖြစ်သည် (`lastError`, `errorCode`) ၊ သို့သော်-

- အအေးခံခြင်းသည် ဘယ်သောအခါမှ မမြဲပါ- `src/lib/db/providers.ts` တွင် `buildMergedConnectionUpdate()` သည် အနာဂတ် `rateLimitedUntil`၊ ယာယီ `testStatus` (`unavailable` / `rate_limited`) နှင့် `backoffLevel` မှတဆင့် `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) ၊ မည်သည့်စာရေးဆရာက ၎င်းတို့ကို ထုတ်လုပ်သည်၊ `setConnectionRateLimitUntil()` သည် no-op တစ်ခုဖြစ်သည်။
- အလံကိုဖွင့်ထားခြင်းဖြင့် ဆက်လက်တည်ရှိနေသောအရာများကို ရှင်းလင်းစေပြီး `clearCoolingForOptedOutConnections()` စတင်ချိန်တွင် ထိုကဲ့သို့သောအတန်းများကို ဖယ်ရှားပေးပါသည်။
- မော်ဒယ်လော့ခ်ချမှုများ (`lockModel`၊ `lockExactModel`၊ `recordModelLockoutFailure`၊ `isModelLocked`) ၊ Codex ကလေး (codex/spark) cooldowns ၊ ချိတ်ဆက်မှု-scoped circuit breaker ၊ combo per-connection cooldown tracker ၊ အကောင့် semaphore block နှင့် rate-limit manager ၏ upstream တွင်ဖတ်သမျှ `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`) ကို ခေတ္တရပ်ထားသည်။ 2s cache

Terminal states (`banned`, `expired`, `credits_exhausted`, `deactivated`) သည် ချိတ်ဆက်မှုကို ဖယ်ရှားဆဲဖြစ်ပြီး Claude "အပိုအသုံးပြုမှုကို ပိတ်ဆို့ခြင်း" သည် cooling ထက် အော်ပရေတာမူဝါဒဖြစ်သည့် (`lastErrorSource: "extra_usage"`) ကို အကာအကွယ်ပေးပါသည်။ ဝန်ဆောင်မှုပေးသူ ကျယ်ပြန့်သော ယန္တရားများ (ပံ့ပိုးပေးသူ circuit breaker၊ provider cooldown window) ကို ထိခိုက်မှုမရှိပါ။

### Claude OAuth အသုံးပြုမှုနံရံ- ဦးစားပေးလမ်းကြောင်း အောက်ပိုင်း + စက်ရှင်-ကန့်သတ်ကို ပြန်လည်သတ်မှတ်ခြင်း။

**နယ်ပယ်-** Claude စာရင်းသွင်းမှုတစ်ခု (OAuth) ချိတ်ဆက်မှု။ နှစ်မျိုးလုံး စွမ်းဆောင်နိုင်ကြပါတယ်။** ချိတ်ဆက်မှုအလိုက် ရွေးချယ်ပါ။** (ချိတ်ဆက်မှု → Claude အပိုင်း → `lowPriorityMode` / `autoLimitReset` ကို `providerSpecificData` တွင် တည်းဖြတ်ပါ၊ နှစ်ခုစလုံးကို ပုံသေပိတ်သည်) နှင့် mirror Claude Code ၏ `/low-priority` နှင့် `/limit-reset` အမိန့်များ ( Claude Code 2.1.263 မှ ဖမ်းယူထားသော ဝိုင်ယာစာချုပ်)။

**အကောင်အထည်ဖော်ခြင်း-**

- စက် + တုံ့ပြန်မှု အမျိုးအစားခွဲခြင်း- `open-sse/services/claudeLowPriority.ts`
- status/claim client- `open-sse/services/claudeLimitReset.ts` ကို ပြန်လည်သတ်မှတ်ပါ။
- Executor ချိတ် (ခေါင်းစီးထိုးခြင်း + တူညီသောအကောင့်ပြန်စမ်းခြင်း): `open-sse/executors/base.ts::execute()`
- စွဲမြဲစွာရွေးချယ်ပါ- `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**အစပျိုး-** 5 နာရီကြာအသုံးပြုမှုနံရံ — a `429` ၏ခေါင်းစီးများသည် `anthropic-ratelimit-unified-status: rejected` နှင့် အကောင့်အရည်အချင်းပြည့်မီသောအခါ `anthropic-ratelimit-unified-slow-offer: treatment`။ ပထမတံတိုင်း 429 ရှေ့တွင် မည်သည့်အရာကိုမျှ ပေးပို့ခြင်းမရှိပါ။ ပေါင်းစည်းထားသော ခေါင်းစီးများမပါသော ပေါက်ကွဲမှု 429 သည် ပုံမှန် cooldown လမ်းကြောင်းကို ဖြတ်သန်းသွားသည်။

**ဦးစားပေးလမ်းသွယ်** (`lowPriorityMode`):

- နံရံ 429 တွင် executor သည် ကမ်းလှမ်းချက်ကို လက်ခံပြီး ၎င်းကို ချက်ချင်း ပြန်ကြိုးစားသည်။** အတူတူပါပဲ။** `anthropic-usage-limit: slow` နှင့်အတူအကောင့် ; ကြေညာထားသည့် `anthropic-ratelimit-unified-reset` (+ 60s ကျေးဇူးတော်) မတိုင်မီအထိ လမ်းကြောသည် တက်ကြွနေပြီး ထိုဝင်းဒိုးရှိ တောင်းဆိုချက်တိုင်းသည် ခေါင်းစီးကို သယ်ဆောင်ထားသည်။ ကြားဖြတ်ခံထားရသော 429 သည် `handleChatCore` ဘယ်တော့မှ မရောက်ပါ၊ ထို့ကြောင့် ချိတ်ဆက်မှု ရှိသည်။** မဟုတ်ဘူး** cooldown ထဲ့ပြီး လှည့်မထားပါ။
- `anthropic-ratelimit-unified-slow-status` on later responses: `active` / `not_needed` keep the lane; `slot_busy` (429) or a `529` wait the server's `anthropic-ratelimit-unified-slow-retry-after` (default 20s, clamp 5–600s, ±30% jitter) and retry, bounded by `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp 1 min–6 h) — past that the lane ends and a 10-minute cool-off blocks re-acceptance. The wait is additionally capped by what is left of the request's own upstream-start timeout (`resolveFetchStartTimeout`, 10 min by default) minus a 5 s margin: without that cap the 20-minute default max-wait would outlive the request and the sleep would be aborted mid-wait, surfacing a `TimeoutError` instead of the graceful `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`၊ 5h-window rollover သို့မဟုတ် `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (မည်သည့်အခြေအနေတွင်မဆို `extra_usage` အဖြစ်အဆုံးသတ်သည်၊ အခကြေးငွေပိုလျှံနေပြီဖြစ်သောကြောင့် နံရံကိုဖုံးအုပ်ထားသောကြောင့်) လမ်းကြောကိုအဆုံးသတ်ပါ။ တုံ့ပြန်မှုသည် ပုံမှန် cooldown လမ်းကြောင်းသို့ စီးဆင်းသည်။ ကြေညာထားသည့်ဘတ်ဂျက်ပြန်လည်သတ်မှတ်ချိန်အထိ `budget_exhausted` ကို မှတ်မိသည် (≤ 8 ရက်)။
- စီစဥ်သူ၏ ကိုယ်ပိုင် 400-driven intra-ကြိုးစားမှု (အကြောင်းအရာ တည်းဖြတ်ခြင်း၊ thinking/effort ကလစ်များ၊ param auto-learn) ပြီးနောက် နံရံစစ်ဆေးမှုသည် လုပ်ဆောင်နေသောကြောင့် ထိုပြန်လည်စစ်ဆေးမှုများအနက်မှ တစ်ခုသာမျက်နှာပြင်ပေါ်ရှိ နံရံ 429 သည် cooldown လမ်းကြောင်းသို့ရောက်မည့်အစား ကြားဖြတ်ခံနေရဆဲဖြစ်သည်။
- ချိတ်ဆက်မှုတစ်ခုအတွက် နိုင်ငံတော်သည် မမ်မိုရီထဲတွင် ရှိနေသည် (ပြန်လည်စတင်ခြင်းသည် နံရံတစ်ခုအား ထပ်မံလက်ခံရန် 429 ကုန်ကျသည်)။

**စက်ရှင်-ကန့်သတ်ချက်ကို ပြန်လည်သတ်မှတ်ပါ။** (`autoLimitReset`၊ နှစ်ခုစလုံးပေါ်နေချိန်တွင် လမ်းသွားမလျှောက်မီ ကြိုးစားခဲ့သည်)

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ဘလောက်; `arm: "reset"` နှင့် `available: true`၊ `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` နှင့် `{ "program": "juniper_tide" }` (အဖွဲ့အစည်း UUID မှ `providerSpecificData.organizationUUID`၊ bootstrap fallback)။
- `result: reset|not_limited` → တောင်းဆိုချက်ကို အရှိန်အပြည့်ဖြင့် ပြန်စမ်းကြည့်သည် (အနှေးခေါင်းစီးမပါ)။ `already_used` / `not_offered` memoise `next_available_at` (default one week); ပျက်ကွက်မှုတိုင်းကို 15 မိနစ်အတွင်းပြန်ပိတ်သည်။ ပြန်လည်သတ်မှတ်ခြင်းသည် တစ်ပတ်လျှင် တစ်ကြိမ်ဖြစ်ပြီး အပတ်စဉ်ကန့်သတ်ချက်သို့ ထည့်သွင်းရေတွက်ဆဲဖြစ်သည်။

ဆုတ်ယုတ်မှုအစောင့်များ- `tests/unit/claude-low-priority-mode.test.ts`၊ `tests/unit/claude-limit-reset.test.ts`၊ `tests/unit/claude-low-priority-executor.test.ts`။

### ဘဏ်စနစ်ဖြင့် ပြန်လည်သတ်မှတ်မှုများကို အလိုအလျောက် အသုံးချပါ။

**နယ်ပယ်-** Codex နှင့် Claude စာရင်းသွင်းခြင်း (OAuth) ချိတ်ဆက်မှုများ။** ပါဝင်ရန်** : `bankedResetAutoApply` ဆက်တင်ကို ပုံမှန်အားဖြင့် `dry-run` မုဒ်တွင် ပိတ်ထားပြီး (ဆက်တင်များ → AI → အလိုအလျောက် ဘဏ်စနစ်ဖြင့် ပြန်လည်သတ်မှတ်မှုများကို အလိုအလျောက်အသုံးချသည်)။

**ရည်ရွယ်ချက်-** ဝန်ဆောင်မှုပေးသူကန့်သတ်ချက်များ စာမျက်နှာရှိ အော်ပရေတာအား စောင့်မျှော်နေမည့်အစား အကောင့်တစ်ခုသည် အသုံးပြုမှုနံရံကို ထိသောအခါ ဘဏ်စနစ်ဖြင့် ပြန်လည်သတ်မှတ်ခြင်းကို ၎င်းတို့ကိုယ်တိုင် သုံးစွဲပါ။

| ခရက်ဒစ်အမျိုးအစား (`creditTypes`) | ရွေးနှုတ်ခြင်းဟူသည် အဘယ်နည်း                            | ဘယ်ကပြေးလဲ။                                             |
| ----------------------------- | ---------------------------------------------- | ----------------------------------------------------- |
| `codexCredits`                | Codex ရက်ဒစ်များကို ပြန်လည်သတ်မှတ်ပါ။                   | 60s တိုင်း၊ နောက်ခံအလုပ်                                     |
| `claudeCredits`               | Claude ဘဏ်ချေးငွေများ (`GRANT` ခရက်ဒစ်)            | 60s တိုင်း၊ နောက်ခံအလုပ်                                     |
| `claudeSessionReset`          | Claude အပတ်စဉ် စက်ရှင်-ကန့်သတ်ချက်ကို ပြန်လည်သတ်မှတ်ခြင်း (အထက်) | အကောင့်တစ်ခုချင်းဖွင့်ခြင်းကဲ့သို့ တူညီသောမူဝါဒအားဖြင့် တောင်းဆိုမှုလမ်းကြောင်း |

**အကောင်အထည်ဖော်ခြင်း-**

- သန့်ရှင်းသော ဆုံးဖြတ်ချက် (လမ်းကြောင်းနှစ်ခုလုံးအတွက် သတ်မှတ်ထားသော စည်းမျဉ်းတစ်ခု): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- နောက်ခံအလုပ်- `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` တွင် စတင်ခဲ့သည်)
- Claude တောင်းဆိုချက်-လမ်းကြောင်းဂိတ်- `src/lib/usage/claudeSessionResetPolicy.ts`၊ `setClaudeLimitResetPolicy()` မှတဆင့် စာရင်းသွင်းပြီး `open-sse/services/claudeLimitReset.ts`
- သမိုင်း၊ ဦးထုပ်နှင့် webhook- `src/lib/usage/bankedResetAudit.ts`
- သမိုင်း API: `GET /api/settings/banked-reset-auto/history?limit=50` (စီမံခန့်ခွဲမှု အထောက်အထား)

**ဆုံးဖြတ်ချက်အမိန့်** (ပထမပျက်ကွက်သော စည်းမျဉ်းသည် မှတ်တမ်းတင်ထားသော အကြောင်းရင်းဖြစ်သည်)။

1. လုပ်ဆောင်ချက်ကို ပိတ်ခြင်း၊ ခရက်ဒစ်အမျိုးအစားပိတ်ခြင်း သို့မဟုတ် နယ်ပယ်ပြင်ပရှိ အကောင့် (`accountScope` `all` / `selected` နှင့် အကောင့်တစ်ခုချင်း `connections` မြေပုံ)။
2. ရွေးချယ်နိုင်သော UTC အချိန်ဇယားအပြင်ဘက် (`startHourUtc` > `endHourUtc` သန်းခေါင်ကျော်)။
3. ပြီးခဲ့သော 24 နာရီအတွင်း စာလုံးပေါင်းများ- `maxPerAccountPerDay` (1)၊ `maxPerDay` (3)၊ နှင့် `minSpacingMinutes` (30) ရွေးနှုတ်မှုနှစ်ခုကြား။
4. အစပျိုး- တံတိုင်းခတ်ထားသော `session` သို့မဟုတ် `weekly` ဝင်းဒိုး ( `getQuotaWindowStatus().reachedThreshold` မှဖတ်သည်၊ `isAccountQuotaExhausted()` မဟုတ်ဘဲ၊ အသုံးပြုပြီးသည့်ဝင်းဒိုးတိုင်းနှင့် အကောင့်တစ်ခုကိုသာ အစီရင်ခံသည့်) သို့မဟုတ် အနည်းဆုံး `expiringCreditMinUsedPercent` (50) အသုံးပြုထားသည့် အကောင့်တစ်ခုတွင် `expiringCreditHours` (24) အတွင်း သက်တမ်းကုန်ဆုံးသည့် ခရက်ဒစ်တစ်ခု။
5. သဘာဝအတိုင်း ပြန်လည်သတ်မှတ်ခြင်း- တံတိုင်းခတ်ထားသော 5 နာရီကြာဝင်းဒိုးသည် `sessionResetGuardMinutes` (90) အတွင်း ပြန်လည်သတ်မှတ်သည့်အခါ သို့မဟုတ် `weeklyResetGuardHours` (12) အတွင်းရှိ အပတ်စဉ်ဝင်းဒိုးကို ကျော်သွားပါ။
6. အပတ်စဉ်ကြမ်းပြင်- အပတ်စဉ်လက်ကျန် `weeklyFloorPercent` (10) အောက်တွင်ရှိနေသောအခါ 5 နာရီပြန်လည်သတ်မှတ်မှုကို ကျော်ပါ။
7. `last-resort` မုဒ်- တူညီသောဝန်ဆောင်မှုပေးသူ၏ အခြားနယ်ပယ်တွင်းအကောင့်တွင် အနည်းဆုံး `poolHeadroomPercent` (10) ကျန်နေချိန်တွင် ကျော်သွားပါ။ သက်တမ်းကုန်ဆုံးခြင်း- ခရက်ဒစ်အစပျိုးမှုများသည် ၎င်းကို ကျော်ဖြတ်သည်။
8. `dry-run` အတန်းတစ်ခုကို မှတ်တမ်းတင်ပြီး မည်သည့်အရာကိုမျှ ရွေးနှုတ်မည်မဟုတ်ပါ။ `last-resort` နှင့် `eager` ကို ရွေးပါ။

ခွဲတမ်းဒေတာ ပျောက်ဆုံးနေသော ကူတာဝယ်ယူမှုအား မည်သည့်အခါမှ လော့ခ်ဖွင့်မည်မဟုတ်ပါ- အမည်မသိ ပြန်လည်သတ်မှတ်ချိန် သို့မဟုတ် အပတ်စဉ်အသုံးပြုမှု ကျော်လွန်သွားပါသည်။

**Claude စက်ရှင်ကို ပြန်လည်သတ်မှတ်ပါ-** အင်္ဂါရပ်ကို ပိတ်ခြင်း သို့မဟုတ် `claudeSessionReset` ပိတ်ခြင်းဖြင့်၊ အကောင့်တစ်ခုချင်း `autoLimitReset` ခလုတ်သည် ယခင်ကဲ့သို့ အတိအကျ ဆုံးဖြတ်သည်။ နှစ်ခုလုံးဖွင့်ထားခြင်းဖြင့်၊ အင်္ဂါရပ်သည် အကောင့်တစ်ခုချင်းခလုတ်များကို အစားထိုးသည်- နယ်ပယ်အတွင်းအကောင့်တစ်ခုက ၎င်းကိုမူဝါဒခွင့်ပြုသည့်အခါမှသာ တောင်းဆိုနိုင်ပြီး `dry-run` မုဒ်တွင် အရေးဆိုမှုပြုလုပ်မည်မဟုတ်ပါ။

**ဘေးကင်းရေး-** အလုပ်သည် အမှတ်အသားတစ်ခုလျှင် ခရက်ဒစ်အများဆုံးရွေးယူသည်၊ ခရက်ဒစ်များစာရင်းမသွင်းမီ ဆုံးဖြတ်သည် (ကျော်သွားသောအကောင့်ကို ဘယ်တော့မှစာရင်းမသွင်းပါ)၊ idempotency keys `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` အသုံးပြုကာ စာရင်းသွင်းခြင်း သို့မဟုတ် ရွေးနုတ်ခြင်းမအောင်မြင်ပြီးနောက် 1 နာရီကြာပြီးနောက် အကောင့်ကို ပိတ်လိုက်ပါ။ ရွေးနုတ်ခြင်း၊ ကျရှုံးခြင်းနှင့် ခြောက်ကပ်ခြင်း ဆုံးဖြတ်ချက်တိုင်းကို `audit_log` (`action: "bankedReset.redeem"`၊ တိုကင်များ သို့မဟုတ် ခရက်ဒစ် ID များမရှိပါ ) ဦးထုပ်များကို ထိုအတန်းများမှ ရေတွက်ထားသောကြောင့် ၎င်းတို့သည် ပြန်လည်စတင်ခြင်းများကို ရှင်သန်စေသည်။ အောင်မြင်သော ရွေးနုတ်ခြင်းများသည် `provider.reset_redeemed` webhook ကို ဖျက်ပေးပါသည်။

ဆုတ်ယုတ်မှုအစောင့်များ- `tests/unit/banked-reset-policy.test.ts`၊ `tests/unit/banked-reset-auto-apply.test.ts`၊ `tests/unit/claude-limit-reset-policy-gate.test.ts`၊ `tests/unit/banked-reset-history-route.test.ts`။

### ဆက်ရှင်ဆက်စပ်မှု (#7274)

**နယ်ပယ်-** လိုင်းချိတ်ဆက်မှုတစ်ခုသို့ ချိတ်တွဲထားသည့် ကလိုင်းယင့်တစ်ခု (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ခေါင်းစီး)** တစ်ခုခု** ပံ့ပိုးပေးသူ။

**ရည်ရွယ်ချက်-** တောင်းဆိုမှုများတစ်လျှောက် အကောင့်တစ်ခုစီတွင် အလှည့်ကျအများအပြားအေးဂျင့် (Claude Code၊ aider၊ စိတ်ကြိုက်အေးဂျင့်များ) ကို အကောင့်တစ်ခုချင်းအလိုက် ဆုံးရှုံးမှုများကို လျှော့ချရန်နှင့် အကောင့်တစ်ခုချင်းဆက်ရှင်အခြေအနေဖြင့် ဝန်ဆောင်မှုပေးသူများတွင် ထပ်ခါတလဲလဲ အအေးခံခြင်း 429s ကို လျှော့ချပါ။

**အကောင်အထည်ဖော်ခြင်း-**

- TTL ကြည်လင်ပြတ်သားမှု- `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- ပင်နံပါတ်အသစ်- `fill-first`၊ `priority` နှင့် `cost-optimized` ဦးစားပေးအစီအစဉ်တွင် သတ်မှတ်အရည်အချင်းပြည့်မီသော ပထမဆုံးအကောင့်သို့ ဆက်ရှင်အသစ်ကို ချိတ်ပါ (၎င်းတို့၏ငွေကြေးထုပ်ပိုးမှုတွင် အကောင့်များကို ကျော်သွားသည်) ထို့ကြောင့် ဦးစားပေးအဆင့်များသည် ရှုံးနိမ့်မှုသာရှိနေမည်ဖြစ်သည်။ အခြားအကောင့်ဗျူဟာများသည် ၎င်းကို မကြာသေးမီက အသုံးပြုထားသည့် အနည်းဆုံးအကောင့် (`startsNewSessionsOnLru()`) တွင် ချိတ်ထားသည်။
- ခေါင်းစီးထုတ်ယူခြင်း (ယေဘုယျအားဖြင့်၊ မည်သည့်ဝန်ဆောင်မှုပေးသူမဆို): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- ဆက်နေသော ပင်နံပါတ်ဇယား- `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- ဆက်တင်- `sessionAffinityTtlMs` (ms တွင် ကမ္ဘာလုံးဆိုင်ရာ TTL ၊ `0` ပိတ်ထားသည်) — `src/lib/db/settings.ts`။ မူရင်းအသစ်အဖြစ် ယခင်သတ်မှတ်ထားသော Codex TTL ရွှေ့ပြောင်းခြင်း `124_generic_session_affinity_ttl.sql` ဖြင့် Codex-only `codexSessionAffinityTtlMs` မှ အမည်ပြောင်းထားသည်။

#7274 မတိုင်မီ ၊ `resolveSessionAffinityTtlMs()` `codex` မှလွဲ၍ ပံ့ပိုးသူတိုင်းအတွက် `0` သို့ ခက်ခက်ခဲခဲ အာမခံထားသောကြောင့် TTL ဆက်တင် (နှင့် ဆက်ရှင်ခေါင်းစီးများ) သည် pinning ယန္တရားနှင့် ခေါင်းစီးထုတ်ယူမှုသည် ပံ့ပိုးပေးသူ-ဘာသာမဲ့ဖြစ်နေပြီဖြစ်သော်လည်း အခြားမည်သည့်နေရာတွင်မှ သက်ရောက်မှုမရှိပေ။ ပြုပြင်မှုသည် စောစီးစွာ ပြန်လာခြင်းကို ဖယ်ရှားခဲ့သည်။ ယခု TTL `0` အထက်တွင် ကမ္ဘာတစ်ဝှမ်းတွင် သတ်မှတ်ပြီးသည်နှင့် တစ်ပြေးညီ ဝန်ဆောင်မှုပေးသူတိုင်းနှင့် တူညီပါသည်။

session-affinity headers သုံးခုသည် upstream — executors များသည် client headers ကိုဖြတ်သွားခြင်းထက် ၎င်းတို့၏ကိုယ်ပိုင် upstream headers များကို အစမှတည်ဆောက်ထားခြင်းဖြစ်သည်၊ ထို့ကြောင့် ၎င်းသည် internal correlation id သာရှိနေမည်ဖြစ်သည်။

### အထောက်အထား (`revokedCredentialFailover`) ကို ရုပ်သိမ်းပြီးနောက် ရှုံးနိမ့်သူ

**နယ်ပယ်-** client တောင်းဆိုမှုတစ်ခု (combo တောင်းဆိုမှုတစ်ခု၏ပစ်မှတ်တိုင်းသည် ၎င်းကိုမျှဝေသည်)။ ရွေးချယ်ပါ; ပျက်ကွက် သို့မဟုတ် `any-account` ပုံသေပျက်ကွက်မှုကို ထိန်းသိမ်းထားသည်။

**ရည်ရွယ်ချက်-** အကောင့်တစ်ခုမှ ပြန်လည်ရုတ်သိမ်းခြင်းအတန်းအစား 401 (`token_invalidated`၊ `token_revoked`၊ ငြင်းပယ်ထားသော ပြန်လည်ဆန်းသစ်သည့်တိုကင်၊ ပိတ်ထားသည့်အကောင့်) ဖြင့် အဖြေပြန်သည့်အခါ မူရင်း router သည် နောက်အကောင့်တွင် တောင်းဆိုချက်ကို ပြန်ဖွင့်သည်။ အထက်ပိုင်းအလုပ်ခွင်တစ်ခု (ဥပမာ ChatGPT Business/Team ထိုင်ခုံအများအပြား) ကို မျှဝေသည့် OAuth ထိုင်ခုံများအတွက် တူညီသောအလုပ်နေရာ၏ မွေးချင်းထိုင်ခုံပေါ်မှ ရုပ်သိမ်းထားသောထိုင်ခုံတွင် စတင်ခဲ့သော စကားဝိုင်းကို ပြန်ဖွင့်သည်။ 401 ကို ဦးစားပေးဖော်ပြလိုသော အော်ပရေတာများသည် ထိုပျက်ကွက်မှုကို ကန့်သတ် သို့မဟုတ် ပိတ်နိုင်သည်။

- ဆက်တင်- `revokedCredentialFailover: { mode, providers }` — `mode` သည် `any-account` (မူလ)၊ `other-workspace` (တူညီသော `providerSpecificData.workspaceId` ပါသော အကောင့်များကို ကျော်ရန်၊ Codex တန်ဖိုးကို `chatgpt-account-id` အဖြစ် ပေးပို့သည်) သို့မဟုတ် `none` (ဝန်ဆောင်မှုပေးသူ၏ အခြားအကောင့်မရှိပါ၊ client သည် 401 ကို ရရှိသည်)။ `providers` ဝန်ဆောင်မှုပေးသူ ID တစ်ခုချင်းအလိုက် `mode` အစားထိုးသည်။ အစီအစဉ်- `src/shared/validation/settingsSchemas.ts`; ကြည်လင်ပြတ်သားမှု- `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`
- ကျင့်သုံးမှု- `src/sse/handlers/chat/revokedCredentialFailover.ts` (အမျိုးအစားခွဲခြားခြင်းနှင့် တောင်းဆိုမှုအတိုင်းအတာ အကာအကွယ်)၊ `handleSingleModelChat` သို့ `src/sse/handlers/chat.ts` တွင် ကြိုးတပ်ထားသည်။ အစောင့်အကြပ်လုပ်ကွက်များကို ပစ်မှတ်ထားသော ပေါင်းစပ်မှုတစ်ခုကို `revoked_credential_failover_blocked`၊ တောင်းဆိုမှုအတိုင်းအတာကုဒ်ဖြင့် စက်တွင်းတွင် အဖြေပေးသည်၊ ထို့ကြောင့် ၎င်းကို မခေါ်ဆိုဖူးသော အကောင့်သည် အေးသွားမည်မဟုတ်ပါ။
- တောင်းဆိုချက်တွင် ပျက်ကွက်မှုသာ ပြောင်းလဲပါသည်။ ရုပ်သိမ်းလိုက်သည့်အကောင့်ကို `markAccountUnavailable` ဖြင့် အမှတ်အသားပြုထားဆဲဖြစ်ပြီး ပြန်လည်ဆန်းသစ်သည့်လမ်းကြောင်းကို ယခင်အတိုင်း မှတ်သားထားဆဲဖြစ်ပြီး နောက်ပိုင်းတွင် တောင်းဆိုချက်အား ပုံမှန်အတိုင်း လုပ်ဆောင်သွားမည်ဖြစ်သည်။ workspace id မရှိသော အကောင့်များကို မျှဝေခြင်းအဖြစ် ဘယ်တော့မှ မခံယူပါ။ အလွန်ခွင့်ပြုသည့်အခါ `none` သုံးပါ။

ဆုတ်ယုတ်မှုကာကွယ်မှု- `tests/unit/revoked-credential-failover.test.ts`။

### သီးသန့်စီမံခန့်ခွဲထားသော စက်ရှင်ချိတ်ဆက်မှု ငှားရမ်းမှု

**နယ်ပယ်-** လက်ရှိစီမံခန့်ခွဲထားသော HTTP client/session တစ်ခုသည် အရည်အချင်းပြည့်မီသော OmniRoute ချိတ်ဆက်မှုတစ်ခု ပိုင်ဆိုင်သည်။

**ရည်ရွယ်ချက်-** တောင်းဆိုမှုများကိုဖြတ်၍ ခက်ခဲသောလမ်းကြောင်းကို ခြံစည်းရိုးခတ်ရန် လိုအပ်သော သုံးစွဲသူများအတွက် တာရှည်ခံသီးသန့်ချိတ်ဆက်မှု ပိုင်ဆိုင်မှုကို ပေးဆောင်ပါ။ ၎င်းသည် ပျော့ပျောင်းသောအဆက်မပြတ်ဆက်နွှယ်မှုဦးစားပေးဖြစ်သည့် ဆက်ရှင်ဆက်စပ်မှုမှ ကွဲပြားသည်- သီးသန့်ငှားရမ်းမှုသည် SQLite တွင် သက်ရှိစက်ဝန်းအခြေအနေဆက်ရှိနေသည်၊ ကမ္ဘာလုံးဆိုင်ရာတက်ကြွသောပိုင်ရှင်နှင့် တက်ကြွသောချိတ်ဆက်မှုထူးခြားမှုကို တွန်းအားပေးပြီး ပံ့ပိုးပေးသူမပေးပို့မီ ဖောက်ပြန်သည့်မျိုးဆက်ကို ငြင်းပယ်သည်။

အင်္ဂါရပ်သည် API သော့တစ်ခုအတွက် ရွေးချယ်မှုဖြစ်သည်။ စီမံခန့်ခွဲသောကီးတစ်ခုတွင် `lease:exclusive` နယ်ပယ်နှင့် ပြတ်သားစွာဗလာမဟုတ်သော `allowedConnections` စာရင်းရှိရပါမည်။ မည်သည့် HTTP client မဆို lifecycle endpoint ကို သုံးနိုင်သည်။ သုံးစွဲသူအမည်၊ အသုံးပြုသူ-အေးဂျင့်၊ ဝန်ဆောင်မှုပေးသူ၊ OAuth နည်းလမ်း သို့မဟုတ် မော်ဒယ် မလိုအပ်ပါ။ အငှားချထားမှုသည် မော်ဒယ်မဟုတ်ဘဲ ချိတ်ဆက်မှုတစ်ခု ပိုင်ဆိုင်သည်၊ ထို့ကြောင့် မော်ဒယ်ပြောင်းလဲမှုသည် ချိတ်ဆက်မှုပုံမှန်အတိုင်း အကျုံးဝင်နေချိန်တွင် စည်းနှောင်မှုကို ထိန်းသိမ်းထားသည်။ ပုံမှန်မော်ဒယ်၊ ခွဲတမ်း၊ ကျန်းမာရေး၊ cooldown နှင့် ခွင့်ပြုစာရင်းစည်းမျဉ်းများသည် တရားဝင်ဖြစ်ပြီး တူညီသောမျိုးဆက်ကို အခြားသော အခမဲ့ သတ်မှတ်ချက်ပြည့်မီသော ချိတ်ဆက်မှုသို့ ကူးပြောင်းနိုင်ပါသည်။

lifecycle သည် `POST /api/v1/session-leases` လုပ်ဆောင်ချက်များ JSON ၊ `renew` နှင့် `release` တို့ဖြစ်သည် `acquire` စီမံထားသော အနုမာနတောင်းဆိုမှုများသည် ပွင့်လင်းမြင်သာသော `X-OmniRoute-Lease-Owner` တန်ဖိုးနှင့် `X-OmniRoute-Lease-Generation` အတိအကျကို တင်ပြသည်။ ပိုင်ရှင်သည် `vlo_` ကိုအသုံးပြုပြီး နောက်တွင် 43 base64url စာလုံးများဖြင့်၊ ၎င်း၏ SHA-256 hash ကိုသာ သိမ်းဆည်းထားသည်။ နောက်ဆုံးပေးပို့သည့်ခြံစည်းရိုးတိုင်းသည် စစ်မှန်သော API သော့ ID နှင့် တက်ကြွသောချိတ်ဆက်မှု ID တို့ကိုလည်း ချည်နှောင်ထားသည်။ အငှားထိန်းချုပ်မှု ခေါင်းစီးများကို မှတ်တမ်းများ၊ သိမ်းဆည်းထားသည့် တောင်းဆိုချက်လျှပ်တစ်ပြက်များနှင့် အထက်ရေစီးကြောင်း စီမံဆောင်ရွက်သူ ခေါင်းစီးများမှ ဖယ်ရှားသည်။

သာမန်လမ်းကြောင်းတွင် စီမံခန့်ခွဲထားသော ကိုယ်စားလှယ်လောင်းများ အရည်အချင်းပြည့်မီသော်လည်း အခမဲ့ ကိုယ်စားလှယ်လောင်းတိုင်းကို နိုင်ငံခြားမှ ငှားရမ်းမှုဖြင့် သိမ်းပိုက်ပါက OmniRoute HTTP `429`၊ အငှား-စွမ်းရည်-မရရှိနိုင်သောကုဒ်၊ စောင့်ဆိုင်းနိုင်သည့် အခြေအနေနှင့် အစောဆုံး သက်ဆိုင်ရာ သက်တမ်းကုန်ဆုံးချိန်မှ ဆင်းသက်လာသော ကန့်သတ် `Retry-After` ကို ပြန်ပေးသည်။ သာမန်အချည်းနှီးသော အရည်အချင်းပြည့်မီမှုမှာ ငှားရမ်းခြင်းဆိုင်ရာ အငြင်းပွားမှုမဟုတ်ဘဲ ၎င်း၏ လက်ရှိလမ်းကြောင်းဆိုင်ရာ အမှားအယွင်းကို ထိန်းသိမ်းထားခြင်းဖြစ်သည်။

ဆက်စပ်ယန္တရားများသည် သီးခြားရှိနေသည်-

- OAuth session occupancy သည် OAuth အကောင့်များအတွက် process-local soft distribution ဖြစ်သည်။
- အကောင့် semaphores များသည် တောင်းဆိုမှု- တူညီသောငွေကြေးကို ခွင့်ပြုပေးပြီး တောင်းဆိုချက်တစ်ခုပြီးမြောက်သောအခါ အဆုံးသတ်သည်။
- သီးသန့်စီမံခန့်ခွဲထားသော စက်ရှင်ငှားရမ်းခြင်းများသည် မျိုးဆက်စည်းရိုးတစ်ခုဖြင့် တာရှည်ခံဘဝစက်ဝန်း ပိုင်ဆိုင်မှုဖြစ်သည်။

---

## ၃။ မော်ဒယ် လော့ခ်ချခြင်း

**သက်ဆိုင်ရာအတိုင်းအတာ:** provider + connection + model သုံးခုတွဲ။

**အခြေအနေအလိုက် scope:** လော့ခ်ချမှုရေးသားမည့် key ကို အမှားဖြစ်စေသော status က ဆုံးဖြတ်သည်
(`open-sse/services/accountFallback/exactModelLock.ts` ရှိ `resolveLockoutScope()`):

- `429` / `403` / `402` — quota သို့မဟုတ် entitlement အချက်ပြမှုဖြစ်သောကြောင့် **quota family** ကို လော့ခ်ချသည်:
  codex အတွက် connection ၏ `gpt-5*` မော်ဒယ်အားလုံးပါဝင်သည့် `codex` / `spark` scope တစ်ခုလုံးကို လော့ခ်ချပြီး၊
  အခြား provider များအတွက် `getQuotaScopedModelForProvider()` ကို အသုံးပြုသည်။
- `404` သည် bare model ကို လော့ခ်ချသည် (`getModelLockKey()` က `not_found` ကို ပိုမိုကျဉ်းမြောင်းသတ်မှတ်သည်)။
- အခြား status များ — `5xx` transport/server အမှားများနှင့် quality validation မှ OmniRoute ကိုယ်တိုင်
  ဖန်တီးသော `502` — သည် provider/connection/model အတိအကျ သုံးခုတွဲကိုသာ လော့ခ်ချသည်။
  မော်ဒယ်တစ်ခုတွင် stream မကောင်းခြင်းသည် account ၏ quota နှင့်ပတ်သက်သော အထောက်အထားမဟုတ်ပါ;
  ဤစည်းမျဉ်းမတိုင်မီက `codex/gpt-5.6-luna` တွင် response အလွတ်တစ်ခုရုံဖြင့် ထို connection ၏
  `gpt-5*` မော်ဒယ်အားလုံးကို routing မှ ၂–၃၀ မိနစ်အထိ (အဆင့်မြင့်လာသည်နှင့်အမျှ ကြာချိန်တိုး၍)
  ဖယ်ရှားခဲ့သော်လည်း ၎င်း၏ quota သည် မထိခိုက်ခဲ့ပါ။
- Caller ၏ သတ်မှတ်ပေးထားသော `scope` option သည် အမြဲတမ်း ဦးစားပေးအနိုင်ရသည် (Antigravity က `"exact"` ကို ပေးပို့သည်)။

**ရည်ရွယ်ချက်:** မော်ဒယ်တစ်ခုတည်း မရရှိနိုင်ခြင်း သို့မဟုတ် quota ကန့်သတ်ခံရခြင်းဖြစ်သည့်အခါ
connection တစ်ခုလုံးကို ပိတ်မထားစေရန်။

**ဥပမာများ:**

- 429 ပြန်ပေးသော per-model quota provider များ
- မရှိသော မော်ဒယ်တစ်ခုအတွက် 404 ပြန်ပေးသော local provider များ
- Provider သီးခြား mode/model ခွင့်ပြုချက် အမှားများ (ဥပမာ Grok modes)

**အကောင်အထည်ဖော်မှု:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`။

### မော်ဒယ် Cooldown Dashboard (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

လက်ရှိအသက်ဝင်နေသော lockout များကို provider၊ connection၊ model၊ အကြောင်းပြချက်၊ expiresAt တို့ဖြင့် စာရင်းပြသည်။
Operator များသည် card မှ မော်ဒယ်တစ်ခုကို ကိုယ်တိုင် ပြန်လည်အသုံးပြုနိုင်အောင် ဖွင့်ပေးနိုင်သည်။

**REST API:**

- `GET /api/resilience/model-cooldowns` — လက်ရှိအသက်ဝင်နေသော lockout များကို စာရင်းပြသည်
- `DELETE /api/resilience/model-cooldowns` — ကိုယ်တိုင် ပြန်လည်အသုံးပြုနိုင်အောင် ဖွင့်ပေးသည်။ Body: `{provider, connection, model}`။ Auth: management။

### Cooldown Manager

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)။

ယာယီအကြောင်းပြချက်ကြောင့် routing မှ ဖယ်ထားရသော connection တစ်ခုချင်းစီအတွက် provider စာမျက်နှာတစ်ခုချင်းစီကို
ဖွင့်စရာမလိုဘဲ စာမျက်နှာတစ်ခုတည်းတွင် စီမံနိုင်သည်။ ၎င်းသည် connection cooldown များ၊ model lockout များနှင့်
terminal state များကို စာရင်းပြပြီး၊ connection တစ်ခုချင်းစီအလိုက်၊ ရွေးချယ်ထားသည့်အစုအတွက် သို့မဟုတ် provider
တစ်ခု၏ connection အားလုံးအတွက် ရှင်းလင်းနိုင်သည်။ ထို့အပြင် အများဆုံးချိန်ညှိအသုံးပြုသည့် cooldown စည်းမျဉ်းများဖြစ်သော
`streamStallCooldown.enabled` နှင့် OAuth / API-key `connectionCooldown` ၏ အခြေခံ cooldown နှင့်
အများဆုံး backoff အဆင့်များကို တည်းဖြတ်နိုင်သည် (`PATCH /api/resilience` မှတစ်ဆင့် သိမ်းဆည်းသည်)။
Terminal state များ (`banned`, `expired`, `credits_exhausted`) ကို စာရင်းပြသော်လည်း ဤနေရာမှ မည်သည့်အခါမျှ
ရှင်းလင်းမည်မဟုတ်ပါ။

ထိုစာမျက်နှာတစ်ခုတည်းရှိ **Error cooldown rules** card သည် operator error rules
(`settings.providerErrorRules`) နှင့် provider တစ်ခုချင်းစီအတွက် catch-all defaults
(`settings.providerErrorDefaults`) ကို `PATCH /api/settings` မှတစ်ဆင့် တည်းဖြတ်သည် — ၎င်းတို့
ကိုက်ညီပုံအတွက် §7 အောက်ရှိ "Operator-declared rules" ကို ကြည့်ပါ။ ကြာချိန်များမှာ Default (အတိအကျ
cooldown မသတ်မှတ်ထားခြင်း)၊ ၃၀ မိနစ်၊ ၁ နာရီ၊ ၅ နာရီ၊ ၂၄ နာရီ သို့မဟုတ် ၁ မိနစ်မှ ၄၃,၂၀၀ မိနစ်
(ရက် ၃၀) အထိ စိတ်ကြိုက်သတ်မှတ်နိုင်သည်။

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — status၊ ကျန်ရှိသော cooldown၊ backoff အဆင့်၊ နောက်ဆုံးအမှားအမျိုးအစားနှင့်
  model lockout များပါဝင်သော connection များ (အထောက်အထားများမပါ)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` သို့မဟုတ်
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` ကို ပြန်ပေးသည်

### Lockout settings UI + အောင်မြင်မှုအလိုက် လျော့ကျပြန်လည်ရယူခြင်း (v3.8.23)

Model lockout သည် အမြဲဖွင့်ထားသော hardcoded အပြုအမူမှ ကိုယ်ပိုင် settings card နှင့်
မိမိကိုယ်တိုင် ပြန်လည်ကောင်းမွန်နိုင်သည့် recovery လမ်းကြောင်းပါဝင်သော အပြည့်အဝချိန်ညှိနိုင်သည့်
opt-in feature အဖြစ် ပြောင်းလဲလာသည်။

**Settings card:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)။
၎င်းသည် အထက်တွင်ဖော်ပြထားသော ဖတ်ရန်သာ `ModelCooldownsCard` နှင့် **သီးခြား** ဖြစ်သည်
(၎င်းသည် လက်ရှိ lockout များကိုသာ _စာရင်းပြ_ သည်) — card အသစ်သည် _parameter များကို
ချိန်ညှိသတ်မှတ်_ ပေးသည်။ Default များကို
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`) တွင် သတ်မှတ်ထားသည်။

| Setting                 | Default                          | Meaning                                                 |
| ----------------------- | -------------------------------- | ------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout သည် **ပုံမှန်အားဖြင့် ပိတ်ထားသည်**။ |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | model-scoped failure အဖြစ် သတ်မှတ်မည့် upstream status များ။  |
| `baseCooldownMs`        | `120_000` (120 s)                | ပထမဆုံးအမှားအတွက် ကနဦး lockout ကြာချိန်။                       |
| `maxCooldownMs`         | `1_800_000` (30 min)             | အဆင့်မြင့်လာသော cooldown အတွက် အများဆုံးကန့်သတ်ချက်။                |
| `maxBackoffSteps`       | `10`                             | exponential-backoff အဆင့်မြှင့်မှုအတွက် အများဆုံးအဆင့်များ။          |
| `useExponentialBackoff` | `true`                           | ထပ်ခါတလဲလဲဖြစ်သော အမှားများတွင် cooldown ကို အဆင့်လိုက်တိုးမတိုး။         |

Settings များကို ပုံမှန် settings store မှတစ်ဆင့် သိမ်းဆည်းပြီး resilience settings schema ဖြင့်
စစ်ဆေးအတည်ပြုသည်။ ထို့အပြင် card သည် `baseCooldownMs`/`maxCooldownMs`
(`maxCooldownMs ≥ baseCooldownMs` ဖြစ်ရမည်) နှင့် `maxBackoffSteps` တို့၏ တန်ဖိုးများကို
ခွင့်ပြုနိုင်သည့်အကန့်အသတ်အတွင်း ထိန်းညှိပေးသည်။

**အောင်မြင်မှုအလိုက် လျော့ကျပြန်လည်ရယူခြင်း:** recovery သည် timer ကုန်ဆုံးခြင်းတစ်ခုတည်းအပေါ်
မူတည်သည်မဟုတ်ပါ။ ကောင်းမွန်သော response တစ်ခုရရှိပါက model ၏ failure count ကို တဖြည်းဖြည်း
လျှော့ချပေးသဖြင့် အလယ်ပိုင်းတွင် ပြန်လည်ကောင်းမွန်လာသော model သည် escalation ကို ဆက်လက်မဖြစ်စေတော့ဘဲ
timer မကုန်ဆုံးမီပင် ရပ်တန့်ပြီး ရှင်းလင်းနိုင်သည်။ အောင်မြင်သော combo target တစ်ခုရရှိသည့်အခါ
`open-sse/services/combo.ts` သည် `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`) ကို ခေါ်ဆိုပြီး သိမ်းဆည်းထားသော
`failureCount` ကို **တစ်ဝက်လျှော့ချ** သည် (`Math.floor(failureCount / 2)`)။ ၎င်းသည် `0` သို့
ရောက်ရှိသောအခါ lockout entry ကို လုံးဝဖျက်ပစ်သည်။ ဆန့်ကျင်ဘက်ဖြစ်သော
`recordModelLockoutFailure()` သည် escalation window အတွင်း အမှားများဖြစ်ပေါ်ပါက count ကို
တိုးမြှင့်ပြီး cooldown ကို အဆင့်မြှင့်သည်။ ဤအောင်မြင်မှုအလိုက် လျော့ကျမှုသည် ပုံမှန် timer
ကုန်ဆုံးမှုအပြင် ထပ်ဆောင်းလုပ်ဆောင်မှုဖြစ်ပြီး — မည်သည့်လမ်းကြောင်းမဆို model ကို
ပြန်လည်အသုံးပြုနိုင်အောင် ဖွင့်ပေးနိုင်သည်။

### Cross-Key Model Cooldown (မူရင်းအားဖြင့် ဝင်ရန်၊ ပိတ်သည်)

**နယ်ပယ်-** ပံ့ပိုးသူ + မော်ဒယ်၊ ထိုဝန်ဆောင်မှုပေးသူ၏ connection/key တိုင်းတွင်။

**ရည်ရွယ်ချက်-** သော့ရေကန်၏ အရွယ်အစားဖြင့် မြှောက်ခြင်းမှ ယာယီရေစီးကြောင်း ပြတ်တောက်မှု တစ်ခုတည်းကို ရပ်လိုက်ပါ။ ဝန်ဆောင်မှုပေးသူ၏ ထူးခြားသောသော့အများအပြားသည် ယာယီဆာဗာအမှားတစ်ခုဖြင့် တူညီသောမော်ဒယ်ကိုဖြေဆိုသည့်အခါ ကျန်သော့များကို လှည့်ပတ်ခြင်းဖြင့် တူညီသောကျရှုံးမှုအပေါ် ကြိုးစားမှုတိုင်းကို ပူလောင်စေပါသည်။ အစောင့်သည် ခရီးတိုသွားသည်နှင့် ၎င်းသည် ALL သော့များပေါ်တွင် မော်ဒယ်ကို အချိန်တိုအတွင်း အေးစေသောကြောင့် လမ်းကြောင်းသည် ပေါက်ဖော်မော်ဒယ် သို့မဟုတ် ပစ်မှတ်သို့ ချက်ချင်းရောက်ရှိသွားပါသည်။ တူညီသောဝန်ဆောင်မှုပေးသူရှိ အခြားမော်ဒယ်များသည် အရည်အချင်းပြည့်မီနေပါသည်။

**အကောင်အထည်ဖော်ခြင်း-** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config) ၊ `markAccountUnavailable()` မှ မှတ်တမ်းတင်ထားသော `src/sse/services/auth.ts`၊ `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` ဖြင့် `open-sse/services/accountFallback.ts` ဖြင့် ဆွေးနွေးပြီး `clearModelLock()`၊ `decayModelFailureCount()` (ကျန်းမာသောတုံ့ပြန်မှု) နှင့် `clearAllModelLockouts()` တို့မှ ရှင်းလင်းသည်။ `scanTransientModelLock()` နှင့် combo cooldown helper သည် တိုတောင်းသော combo ပြန်လည်ကြိုးစားမှုစောင့်ဆိုင်းခြင်းအတွက် အကြောင်းပြချက် `cross_key_model_cooldown` ယာယီအဖြစ် အမျိုးအစားခွဲခြားသည်။

**ပုံစံကွဲများ-**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (မူလ `false`) မဟုတ်လျှင် ပိတ်ပါ။
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (မူရင်း `2`) ပြီးမှသာ ခရီးများ** ထူးခြားသည်။** `connectionId` s သည် `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (မူလ `120000`) အတွင်း အရည်အချင်းပြည့်မီသော အခြေအနေဖြင့် တူညီသော `(provider, model)` ကျရှုံးသည်။
- သော့တစ်ခုသည် ထပ်ခါတလဲလဲ ပျက်ကွက်သွားသည် ။ cooldown ခရီးများသွားသောအခါ ပျက်ကွက်ဝင်းဒိုးကို ပြန်လည်သတ်မှတ်သည်။
- စာရင်းသွင်းထားရင်တောင်`429` ဘယ်တော့မှ မရေတွက်ပါဘူး။ ယာယီ 5xx ကုဒ်များကိုသာ လက်ခံသည် (မူလ `502,503,504`)။
- Cooldown ကြာချိန်သည် `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (မူလ `45000`); သက်တမ်းကုန်ဆုံးခြင်းသည် ပျင်းရိပြီး stale failures/entries ကို ကန့်သတ်ထားသောမြေပုံဖြင့် ဖြတ်တောက်ထားသောကြောင့် state memory မပေါက်ကြားနိုင်ပါ။
- ရွေးချယ်နိုင်သော ပံ့ပိုးပေးသူ စစ်ထုတ်မှု- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (ကော်မာ-ခြားထားသော ကျမ်းဂန်အိုင်ဒီများ၊ = ပံ့ပိုးသူအားလုံးကို မသတ်မှတ်ထားပါ)။

ဆုတ်ယုတ်မှုကာကွယ်မှု- `tests/unit/cross-key-model-cooldown.test.ts`။

**အခြေအနေ:** lockout များကို **မှတ်ဉာဏ်အတွင်း** ထိန်းသိမ်းထားသည် (`Map`s များကို လုပ်ငန်းစဉ်တစ်ခုချင်းစီအလိုက် `ModelLockoutEntry` ဖြင့် `provider:connectionId:model` အပေါ် အညွှန်းပြုထားပြီး၊ exact-scope lock များကို `provider:connectionId:exact:model` ဖြင့် အညွှန်းပြုထားသည်)။ DB သို့ မသိမ်းဆည်းထားသောကြောင့် ပြန်လည်စတင်သည့်အခါ ပျောက်ဆုံးသွားသည်။ _ဆက်တင်များ_ ကို သိမ်းဆည်းထားသော်လည်း လက်ရှိအသုံးပြုနေသော lockout _အခြေအနေ_ မှာ ယာယီသာဖြစ်သည်။

---

## 4. Quota-Share Concurrency Control (v3.8.36)

စာရင်းသွင်းအကောင့်များ (GLM၊ MiniMax၊ စသည်ဖြင့်) သည် ~ 1-3 တစ်ပြိုင်နက် တောင်းဆိုမှုများကိုသာ လက်ခံလေ့ရှိသည်။ ၎င်းထက်ကျော်လွန်ပါက 429s နှင့် cooldowns တို့ကို အစပြုသည်။ ဤသည် စူးရှသောအော** ခွဲတမ်းခွဲတမ်း** API သော့အများအပြားသည် အထက်ရေစီးကြောင်းအကောင့်တစ်ခုအား မျှဝေသည့် (`qtSd/…`) ပေါင်းစပ်မှုများ။ အလွှာသုံးလွှာသည် မျှဝေထားသောအကောင့်ကို ရေလွှမ်းမိုးခြင်းမှ ကင်းဝေးစေသည်။

### ချိတ်ဆက်မှုတစ်ခုချင်း ပေါင်းစပ်ငွေကြေးထုပ် (`max_concurrent`)

ပံ့ပိုးသူချိတ်ဆက်မှုတစ်ခုစီသည် `max_concurrent` မျက်နှာကျက် (`provider_connections.max_concurrent`၊ ချိတ်ဆက်မှုပုံစံ / API / DB) တွင် သတ်မှတ်ထားသည်။ အကန့်အသတ်မရှိ အလွတ်ထားလိုက်ပါ။ ၎င်းသည် — အောက်တွင် နံပါတ်စဉ်အလိုက် အလွှာကို မောင်းနှင်ပေးသည့် တစ်ခုတည်းသော ခလုတ်ဖြစ်ပြီး ၎င်းကို အကောင့်၏ တူညီသောငွေကြေး (ဥပမာ GLM ~ 1၊ MiniMax ~ 2) သို့ မောင်းနှင်ပေးသည်။

### မော်ဒယ်အလိုက် တွဲဖက်ငွေထုပ်များ (`modelConcurrency`)

ချိတ်ဆက်မှုတစ်ခုသည် ၎င်း၏ `rateLimitOverrides` မြေပုံအတွင်း၌ မော်ဒယ်အလိုက် တူညီသော ငွေကြေးမျက်နှာကျက်များကို ထပ်မံကြေငြာနိုင်သည်-

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

၎င်းကို ချိတ်ဆက်မှုပုံစံတွင် သတ်မှတ်ပါ (** နှုန်းကန့်သတ်ချက်သည် → မော်ဒယ်တစ်ခုချင်းစီအလိုက် ငွေကြေးထုပ်များကို အစားထိုးသည်။** တစ်ကြောင်းလျှင် `model=cap` တစ်ခု) သို့မဟုတ် တူညီသော JSON ပုံသဏ္ဍာန်ဖြင့် `PATCH /api/providers/[id]` မှတဆင့်။ အဓိက ဝေါဟာရ-

- **ချိတ်ဆက်မှု ကျယ်ပြန့်ခြင်းနှင့် မော်ဒယ်အလိုက် ချိတ်ဆက်မှု-** `maxConcurrent` မျှဝေထားသော ချိတ်ဆက်မှု ကျယ်ပြန့်သော မျက်နှာကျက်အဖြစ် ကျန်ရှိနေပါသည်။ နှစ်ခုစလုံးကို အသုံးချသောအခါ၊ တံခါးနှစ်ခုစလုံးသည် တူညီသောပေါင်းစပ်ဂိတ် (`global → provider → account → model`) တွင် အက်တမ်ဖြင့် ရရှိသည်။ ထိရောက်သော အပြုအမူသည် ပြင်းထန်သော ကန့်သတ်ချက်ဖြစ်သည်။
- **မော်ဒယ်-သော့ အတိအကျ ကိုက်ညီမှု-** သော့ချက်မှာ မော်ဒယ် ကြိုးတစ်ချောင်းသည် ပုံမှန်အားဖြင့် လမ်းကြောင်းပြတ်သားမှု — လမ်းကြောင်းပြောင်းပြီးနောက် executor သို့ ပေးပို့သော ပုံမှန်အားဖြင့် bare upstream model id (`glm-5`) ၊ client-side `provider/model` alias မဟုတ်ဘဲ (`zai/glm-5` `glm-5` နှင့် မကိုက်ညီပါ )။ တန်ဖိုးများသည် အပေါင်း-ကိန်းပြည့် တစ်ပြိုင်တည်း-တောင်းဆိုမှု မျက်နှာကျက်များဖြစ်သည်။
- **ဒေသတွင်း တန်းစီစောင့်ဆိုင်းခြင်း၊ ရှာဖွေတွေ့ရှိခြင်းမရှိပါ** ရှိပြီးသား queue/timeout ဝေါဟာရများ ( `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ရိုက်ထည့်ထားသော အမှားအယွင်းများ) ဖြင့် ပြည်တွင်းတွင် ပိုလျှံသော တောင်းဆိုမှုများ တန်းစီနေသည်။ OmniRoute ရေစီးကြောင်းပေါ်လစီကို ရှာဖွေတွေ့ရှိခြင်း သို့မဟုတ် ကောက်ချက်မချပါ — ၎င်းသည် အော်ပရေတာမှ စီစဉ်သတ်မှတ်ထားသော အတိအကျမျက်နှာကျက်များကို တွန်းအားပေးသည်။ ပြည့်နှက်နေသော မော်ဒယ်လ်ဂိတ်သည် ဝန်ဆောင်မှုပေးသူကို ဘယ်သောအခါမှ မပိတ်ဘဲ အမြဲတမ်း မော်ဒယ်လော့ခ်ချခြင်းကို ဘယ်တော့မှ မဖန်တီးပါ။ upstream 429/cooldown/fallback အပြုအမူသည် error backstop ဖြစ်နေဆဲဖြစ်သည်။
- **ချိတ်ဆက်မှုတစ်ခု၊ လုပ်ငန်းစဉ်တစ်ခုစီ နယ်ပယ်-** ထုပ်များသည် ဒေတာဘေ့စ်ချိတ်ဆက်မှုတစ်ခုဖြစ်ပြီး မှတ်ဉာဏ်တွင် သိမ်းဆည်းထားသောကြောင့် တူညီသော upstream API သော့ကို ပြန်လည်အသုံးပြုသည့် ချိတ်ဆက်မှုနှစ်ခုသည် တစ်ခုနှင့်တစ်ခု မပူးပေါင်းနိုင်ပါ။
- **Unconfigured ဆိုသည်မှာ မပြောင်းလဲသော၊** မြေပုံကို ချန်လှပ်ခြင်း (သို့မဟုတ် ဒက်ရှ်ဘုတ်အကွက်ကို ကွက်လပ်ချန်ထား) သည် မော်ဒယ်ဂိတ်ကို မထည့်ပါ။ universal provider limit ကို အတည်မပြုဘဲ နမူနာပုံစံဖွဲ့စည်းခြင်း-

```text
glm-5=1
glm-4.7=3
```

### Quota-share တောင်းဆိုမှု အမှတ်စဉ်

ခွဲတမ်းမျှဝေမှု ဖြန့်ဝေမှုသည် အပြုသဘော `max_concurrent` ကိုကြေငြာသည့် ချိတ်ဆက်မှုတစ်ခုအား ပစ်မှတ်ထားသောအခါ၊ ၎င်းကို တစ်ပြိုင်တည်း တောင်းဆိုမှုများ၊** အကောင့်** per-connection semaphore (key `qsconn:<connectionId>`) : ပိုလျှံတောင်းဆိုမှုများမှတဆင့် အတွဲလိုက်လုပ်သည်။** တန်းစီစောင့်ဆိုင်းပါ။** အကောင့်ကိုရေလျှံမယ့်အစား။ ၎င်းသည်** ပျက်ကွက်-ဖွင့်** — ဖြန့်ကျက်နိုင်သော တောင်းဆိုချက်ကို ငြင်းပယ်ခြင်းထက် အထိုင်မပါပဲ အချိန်ကုန်သွားသည် ။ အဖွင့်အပိတ်လုပ်ပါ။** ဆက်တင်များ → ခံနိုင်ရည်ရှိမှု → ချိတ်ဆက်မှုတစ်ခုချင်း ခွဲဝေခွဲဝေမှု ပေါင်းစပ်ငွေကြေး** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`၊ မူရင်းတွင်)။ `max_concurrent` ထုပ်မပါရင် အမူအရာက မပြောင်းလဲပါဘူး။

> quota-share routing gate (`selectQuotaShareTarget`, DRR + P2C) သည် သူ့အလိုလို ပျက်ကွက်နေပြီး _deprioritizes_ single-connection pool နှင့် at-cap connection — သာလျှင် hard-limit မရနိုင်ပါ၊ ထို့ကြောင့် ဤ semaphore သည် အမှန်တကယ်တွင် ရေလွှမ်းမိုးခြင်းပါ၀င်ပါသည်။

### Combo cooldown-aware ထပ်စမ်းကြည့်ပါ။

ပေါင်းစပ်နည်းဗျူဟာတိုင်း (ဖွင့်ထားသောအခါ)၊ SHORT ယာယီ cooldown တစ်ခုအတွက် 429 ကို ပုံဆောင်ခဲဖြစ်စေမည့် တောင်းဆိုချက်သည် ၎င်းကို စောင့်ဆိုင်းပြီး 429 — ကို ပြန်ပေးမည့်အစား ၎င်းသည် Gemini-class TPM/RPM windows (~ 60s ထပ်စမ်းကြည့်ပြီးနောက်) ကို အကျုံးဝင်သည် ၊ ဥပမာ- မော်ဒယ် 2 ခုလုံးအတွက် ပစ်မှတ်တစ်ခုလျှင် မိုဒယ်တစ်ခုလျှင် ကန့်သတ်နှုန်းနှစ်ခုလုံးကို `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ဖြင့် ကန့်သတ်ထားသည်** ဆက်တင်များ → ခံနိုင်ရည်အား** . ၎င်းသည် `quota_exhausted` (သန်းခေါင်အထိသော့ခတ်ထားသည်) သို့မဟုတ် auth/not-found အကြောင်းပြချက်များကို မည်သည့်အခါမျှ မစောင့်ပါ။ `comboTimeoutMs` သတ်မှတ်ခြင်းဖြင့်၊ ထိုနောက်ဆုံးရက်မတိုင်မီ မပြီးဆုံးနိုင်သော စောင့်ဆိုင်းခြင်းသည် (#18998) : ပေါင်းစပ်သည် `COMBO_TIMEOUT` 504 အစား ၎င်း၏ terminal တုံ့ပြန်မှုဖြင့် ချက်ခြင်း အဖြေပေးသည်။

ပေါင်းစပ်တစ်ခုသည် `config.comboCooldownWaitEnabled: false` ဖြင့် ထွက်နိုင်သည်။ ပကတိ `false` သာလျှင် ဤမျှဝေထားသော ပေါင်းစပ်စောင့်ဆိုင်းမှုများ (post-dispatch cooldown နှင့် pre-dispatch circuit-open/model-lock waits) နှင့် ၎င်းတို့၏ wait-budget timeout-floor extension ကို ပိတ်သည်။ ပျောက်ဆုံးနေသော သို့မဟုတ် `true` ကမ္ဘာလုံးဆိုင်ရာမူဝါဒကို ထိန်းသိမ်းသည်။ `true` စောင့်ဆိုင်းခြင်းကို တစ်ကမ္ဘာလုံးပိတ်ထား၍ မဖွင့်နိုင်ပါ။ ပြတ်သားသော `targetTimeoutMs` နိုင်ဆဲဖြစ်သည်။ ဤဖယ်ထုတ်ခြင်းသည် သီးခြားဇာတိ-Codex turn-pin ကြိုတင်ပေးပို့မှုစောင့်ဆိုင်းခြင်းကို မပြောင်းလဲပါ။

တူညီသောတံခါးသည် ကြိုတင်ပေးပို့ခြင်းကိစ္စ (#16319) : ၎င်း၏မော်ဒယ်သည် ခေတ္တခဏသောသော့ခတ်မှုတွင်ရှိနေသောကြောင့် ကြိုးပမ်းမှုတစ်စုံတစ်ရာမပြုလုပ်မီ combo တစ်ခု၏ပစ်မှတ်တိုင်းကို ကျော်သွားသောအခါ၊ သုညကြိုးစားမှုလမ်းကြောင်းသည် အရိပ်အမြွက်နည်းပါးသော `503 ALL_TARGETS_SKIPPED` ဖြေဆိုမည့်အစား တူညီသောမျက်နှာကျက်အောက်တွင်သော့ခတ်ထားပြီး ပြန်လည်ပေးပို့သည်။ စောင့်ဆိုင်းခြင်းကို ခွင့်မပြုသောအခါ (မျက်နှာကျက်၊ ကြိုးပမ်းမှု သို့မဟုတ် ဘတ်ဂျက်ကုန်သွားသည် သို့မဟုတ် အင်္ဂါရပ်ကို ပိတ်ထားသည်)၊ အစောဆုံးသော့ခတ်သက်တမ်းကုန်ဆုံးချိန်မှ `retry_after` `reset_at` `429 rate_limit_error` အဆင့်မြှင့်တင်မည်ဖြစ်သည်။ ခွဲတမ်း၊ အထောက်အထားနှင့် မတွေ့ရှိရသောသော့ခလောက်များသည် အရိပ်အမြွက်နည်း 503 ကို ဆက်ထားသည်။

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

## 5. တောင်းဆိုမှုတန်းစီစာရင်း ဝင်ခွင့်ထိန်းချုပ်မှု (v3.8.49 · issue #6593)

**သက်ရောက်မှုနယ်ပယ်**: အထက်ပါ ယန္တရားသုံးခု၏ အောက်တစ်ဆင့်တွင်ရှိသော local per-provider+connection rate-limit queue (`open-sse/services/rateLimitManager.ts`,
Bottleneck ဖြင့် ပံ့ပိုးထားသည်)။

**`maxWaitMs` သည် တန်းစီစာရင်းစောင့်ချိန်ကို ကန့်သတ်ပြီး၊ `executionMaxWaitMs` သည် လုပ်ဆောင်ချိန်ကို ကန့်သတ်သည်။**
ဤနှစ်ခုကို ရည်ရွယ်ချက်ရှိရှိ သီးခြားခွဲထားပြီး တစ်ခု၏တန်ဖိုးကို အခြားတစ်ခုထံ မပေးပို့ပါ။

`resilienceSettings.requestQueue.maxWaitMs` သည် **တန်းစီစာရင်းစောင့်ဆိုင်းမှု အချိန်ခွဲတမ်း** ဖြစ်သည်။ ၎င်းတွင် provider slot တစ်ခုကို စောင့်ဆိုင်းခြင်းနှင့် ထို့နောက် QUEUED အခြေအနေတွင် ရှိနေခြင်းတို့ ပါဝင်ပြီး၊ job သည် QUEUED မှ ထွက်၍ စတင်လုပ်ဆောင်သည့်အချိန်တွင် ၎င်း၏ timer ကို ချက်ချင်းရှင်းလင်းသည်
(`rateLimitManager.ts`, `wrappedFn`)။ ထိုအချိန်ကို ကျော်လွန်သည့် တောင်းဆိုမှုသည် upstream သို့ လုံးဝမရောက်ပါ။ မူလတန်ဖိုးမှာ 30000ms ဖြစ်ပြီး `src/lib/resilience/settings.ts` ရှိ `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
က ပံ့ပိုးကာ `tests/unit/ratelimit-admission-control-6593.test.ts` ဖြင့် သတ်မှတ်အတည်ပြုထားသည်။ ထို့ကြောင့် ၎င်းတန်ဖိုးကို ပြောင်းလဲပါက ဤစာပိုဒ်ကို သတိမပြုဘဲ ခေတ်နောက်ကျကျန်ရစ်စေမည့်အစား ထိုစမ်းသပ်မှု ပျက်ကွက်မည်ဖြစ်သည်။

`resilienceSettings.requestQueue.executionMaxWaitMs` သည် job ၏ `expiration` အဖြစ် Bottleneck ထံ ပေးပို့သည့်တန်ဖိုးဖြစ်ပြီး ၎င်း၏ timer သည် dispatch လုပ်ပြီးနောက်မှသာ စတင်သည်။ ၎င်းသည် ကိုယ်ပိုင် upstream timeout မရှိသော executor များအတွက် နောက်ဆုံးအကာအကွယ်ဖြစ်ပြီး executor ၏ ကိုယ်ပိုင် fetch-start timeout က ပိုကြာပါက ထိုအချိန်အထိ တိုးမြှင့်ပေးသည်။ ထို့ကြောင့် ကောင်းမွန်စွာ လည်ပတ်နေသည့် in-flight response ကို အလယ်တွင် ဖြတ်တောက်မည်မဟုတ်ပါ။ မူလတန်ဖိုးမှာ 600000ms (10 မိနစ်) ဖြစ်သည်။

တန်းစီစာရင်းအချိန်ခွဲတမ်းကို `expiration` ထဲသို့ ထည့်ပေးခဲ့ခြင်းသည် ယခင်က non-incremental gateway များကို လုပ်ဆောင်နေစဉ် အလယ်တွင် ရပ်တန့်စေခဲ့သည့် အကြောင်းရင်းဖြစ်သည် — ၎င်းတို့သည် ပထမဆုံး byte များ မရောက်မီ မိနစ်အတော်ကြာ လုပ်ဆောင်နိုင်ခြင်းမှာ တရားဝင်ဖြစ်သည် — ထို့ကြောင့် expiration တစ်ခုကို `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) အဖြစ် ဖော်ပြသော်လည်း တန်းစီစာရင်းအချိန်ခွဲတမ်းတွင် queue-timeout code ပါရှိသည်။ တစ်ခုခုကို `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) သို့မဟုတ် dashboard
(**Settings → Resilience**) မှတစ်ဆင့် အစားထိုးသတ်မှတ်နိုင်သည်။ နှစ်ခုစလုံးကို normalise လုပ်သည့်အခါ 1ms–24h အတွင်း ကန့်သတ်ထားသည်။

**နှစ်ခုစလုံးအတွက် ဦးစားပေးအစီအစဉ်:** env var သည် _မူလတန်ဖိုး_ ကိုသာ ပံ့ပိုးသည်။ `resilienceSettings.requestQueue` တွင် သိမ်းဆည်းထားသောတန်ဖိုး (dashboard / API patch မှ သတ်မှတ်ပြီး `key_value` တွင် သိမ်းထားသည့်တန်ဖိုး) သည် ၎င်းထက် ဦးစားပေးပြီး၊ per-connection
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` သည် ထိုတန်ဖိုးထက် ထပ်မံဦးစားပေးသည်။ ထို့ကြောင့် သိမ်းဆည်းထားသောတန်ဖိုး ရှိပြီးသား deployment တစ်ခုတွင် env var ကို သတ်မှတ်ခြင်းသည် မည်သည့်အရာကိုမျှ မပြောင်းလဲစေပါ — ယင်းအစား သိမ်းဆည်းထားသော setting ကို ရှင်းလင်းပါ သို့မဟုတ် အပ်ဒိတ်လုပ်ပါ။

တန်းစီစာရင်းတွင် ရှိနေသည့်အချိန်ကို `maxWaitMs` ဖြင့် ကန့်သတ်ပြီး၊ အောက်ပါ `maxQueueDepth` က တစ်ပြိုင်နက်တည်း တန်းစီနိုင်သည့် caller အရေအတွက်ကို ကန့်သတ်သည်။

**Body တွင် ဖော်ပြထားသော ပြန်လည်ကြိုးစားမှုများ: အရှိန်ထိန်းခြင်းနှင့် လော့ခ်ချခြင်း။** 429 body တစ်ခုက ၎င်း၏ ကိုယ်ပိုင်စောင့်ချိန်ကို သတ်မှတ်နိုင်သည်
(Gemini `RetryInfo.retryDelay`, "retry after Ns" စာသား)၊ ၎င်းကို
`updateFromResponseBody` က ဖတ်သည်။ Connection ၏ `maxWaitMs` အတွင်း ဝင်ဆံ့သည့် စောင့်ချိန်သည် အရှိန်ထိန်းခြင်းဖြစ်သည်။ Limiter သည် ထိုကြာချိန်အတွက် ၎င်း၏ reservoir ကို လွတ်အောင်လုပ်ပြီး၊ တန်းစီထားသော call များသည် reservoir ပြန်လည်ဖြည့်သည့်အခါ dispatch လုပ်သည်။ `maxWaitMs` ထက် ပိုကြာသော စောင့်ချိန်ကို တန်းစီစာရင်းက စောင့်ဆိုင်းကျော်ဖြတ်၍ မရပါ — Gemini သည် တစ်ရက်စာ quota ကုန်ဆုံးနေပါက
`retryDelay: "86399s"` ဖြင့် တုံ့ပြန်သည်။ ပြန်လည်တည်ဆောက်ထားသော 429 (#16528) ပေါ်ရှိ relay လုပ်ထားသည့် `Retry-After` က fallback engine အား ထိုအချိန်ကာလအတွက် model ကို လော့ခ်ချစေပြီးသားဖြစ်သော်လည်း၊ limiter ကိုပါ ထိုအချိန်အတွက် ရပ်နားခြင်းသည် key ကို စောစီးစွာ ရောက်လာသည့် call တစ်ခုခုကို
(ဥပမာ resilience reset တစ်ခုပြီးနောက်) `maxWaitMs` တစ်လျှောက်လုံး ရပ်တန့်နေစေဦးမည်ဖြစ်သည်။ ထိုကဲ့သို့သော စောင့်ချိန်သည် typed Google `RetryInfo`
detail (`google_rpc_retry_info` provenance) မှ လာပြီး key ၏ limiter ကို model အဆင့်အထိ သတ်မှတ်ထားပြီးသားဖြစ်ပါက (`getLimiterKey` ကို ကြည့်ပါ) 429 သည် ယင်းအစား ထို connection ပေါ်ရှိ model lockout တစ်ခု ဖြစ်လာသည် (`open-sse/services/rateLimitManager/bodyRetryPause.ts` ရှိ
`lockModelForLongBodyRetry`၊ အများဆုံး 24h အထိ ကန့်သတ်ထားသည်)၊ limiter ကိုမူ ရပ်နားမထားပါ။ Account ရွေးချယ်မှုသည် `isModelLocked()` မှတစ်ဆင့် ထို lock ကို ကျော်သွားပြီး၊ connection နှင့် ချိတ်သတ်မှတ်ထားသော target များအတွက် combo pre-dispatch gate ကလည်း အလားတူ ကျော်သွားသည်။ Limiter ကို quota family တစ်ခုစီအလိုက် သတ်မှတ်ထားသည့် antigravity တွင် lock သည် ၎င်း၏ အခြား quota lock များကဲ့သို့ model အတိအကျပေါ်တွင် ရှိသည်။ Alias တစ်ခုက client တောင်းဆိုသည့်အမည်ကို ထို model သို့ resolve လုပ်ပေးထားပါက ထိုတောင်းဆိုထားသောအမည်ကိုလည်း လော့ခ်ချသည်၊ အဘယ်ကြောင့်ဆိုသော် ထိုစစ်ဆေးမှုများသည် တောင်းဆိုထားသောအမည်ကို အသုံးပြုသောကြောင့်ဖြစ်သည်။ ၎င်းကို အတိအကျ လော့ခ်ချသည် (`lockExactModel`) ဖြစ်သောကြောင့် antigravity quota family သို့မဟုတ် codex scope ကို ဖြတ်ကျော်သည့် alias တစ်ခုသည် ၎င်းကိုယ်တိုင်ကို မည်သည့်အခါမျှ လော့ခ်မချပါ။ စာသားဖြင့် ရေးသားထားသော အရိပ်အမြွက်တစ်ခု၊ typed မလုပ်ထားသော `retryDelay` တစ်ခု သို့မဟုတ်
connection တစ်ခုလုံးက မျှဝေသုံးစွဲသော limiter တစ်ခုဖြစ်ပါက pause ကို ဆက်လက်ထားရှိသည်။ 429 path က ယခုတင် ပြန်လည်တည်ဆောက်ထားသော limiter သည် pause လုပ်သောအခါ caller တစ်ခု၏ လက်ကျန်တန်းစီချိန်သည် pause မပြီးဆုံးမီ ကုန်ဆုံးမည်ဆိုပါက ထိုအချိန်တစ်လျှောက် စောင့်စေမည့်အစား queue-timeout code
(`checkLimiterPause`) ဖြင့် ချက်ချင်း ငြင်းပယ်သည်။ မှတ်တမ်းတင်ထားသော အဆုံးသတ်အချိန်ကို Bottleneck က ၎င်း၏ refresh clock စတင်သည့် limiter မတည်ဆောက်မီ အချိန်၌ အခြေပြုသတ်မှတ်ထားပြီး၊ နောက်ပိုင်း reservoir ကို ပြောင်းလဲမှုတစ်ခုခု ပြုလုပ်ပါက ၎င်းကို မေ့ပျောက်သည်။ ဤအပြုအမူများကို
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` နှင့်
`tests/unit/rate-limit-body-retry-pause.test.ts` တို့ဖြင့် လွှမ်းခြုံစမ်းသပ်ထားသည်။

**`maxQueueDepth` — ရွေးချယ်ဖွင့်နိုင်သော ဝင်ခွင့်ကန့်သတ်ချက် (အသစ်)။** `resilienceSettings.requestQueue.maxQueueDepth`
သည် provider+connection တစ်ခုအတွက် တစ်ပြိုင်နက်တည်း တန်းစီနေနိုင်သည့် (dispatch မလုပ်ရသေးသော) တောင်းဆိုမှုအရေအတွက်ကို ကန့်သတ်သည်။ တန်းစီစာရင်းတွင် `maxQueueDepth`
တောင်းဆိုမှုများ ရှိနှင့်ပြီးဖြစ်ပါက တောင်းဆိုမှုအသစ်ကို typed
`code: "RATE_LIMIT_QUEUE_FULL"` error ဖြင့် `limiter.schedule()` ထံ မရောက်မီ **ကြိုတင်** ချက်ချင်းငြင်းပယ်သည် — ထို့ကြောင့် ငြင်းပယ်မှု၏ ကုန်ကျစရိတ်နည်းပြီး ထိုတောင်းဆိုမှုအတွက် downstream
prompt-compression / translation အလုပ်တစ်ခုခု မစတင်မီ ဖြစ်ပေါ်သည်။ မူလတန်ဖိုး `0` =
ပိတ်ထားခြင်းဖြစ်ပြီး ရှိပြီးသား ကန့်သတ်မထားသည့် တန်းစီစာရင်းအပြုအမူကို ဆက်လက်ထိန်းသိမ်းထားသည်။ ခွင့်ပြုအကွာအဝေးမှာ 0–100000 ဖြစ်သည်။
`RATE_LIMIT_MAX_QUEUE_DEPTH` (env) သို့မဟုတ်
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch) မှတစ်ဆင့် အစားထိုးသတ်မှတ်နိုင်သည်။

ဝင်ခွင့်စစ်ဆေးမှုကိုယ်တိုင်သည် pure function တစ်ခုဖြစ်သည်
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) ဖြစ်သောကြောင့် အမှန်တကယ် Bottleneck limiter မရှိဘဲ unit test လုပ်နိုင်သည်။

> #6593 ကို ဖွင့်ခဲ့သော RFC သည် `bypassCompressionOnRateLimit`
> flag ကိုလည်း တင်ပြခဲ့သည်။ ဤ repo ၏ `open-sse/services/compression/` pipeline သည်
> synthesized 429 body များအပေါ်ရှိ HTTP response compression မဟုတ်ဘဲ၊ outbound LLM
> request (`chatCore.ts`, `resolveCompressionSettings`/`selectCompressionStrategy`
> block အနီးတွင်) ပေါ်ရှိ prompt/context compression ဖြစ်သည် — literal bypass flag
> အတွက် ကိုက်ညီသော code path မရှိပါ။ ထို prompt-compression အဆင့်သည်လည်း လက်ရှိတွင်
> request pipeline အတွင်းရှိ `withRateLimit()` _မတိုင်မီ_ run နေသောကြောင့်၊ queue-full
> rejection တွင် ၎င်းကို ကျော်ရန် အစီအစဉ်ပြင်ဆင်ခြင်းသည် ဤ issue ၏ scope ထက် ပို၍
> ကြီးမားပြီး သီးခြားသော ပြောင်းလဲမှုတစ်ခုဖြစ်သည်။ ၎င်းကို ဤနေရာတွင်
> ရည်ရွယ်ချက်ရှိရှိ implement **မလုပ်ခဲ့ပါ** နှင့် CPU-saving ရရှိမှုသည် reordering risk
> ကို တန်ဖိုးရှိပါက follow-up အဖြစ် ချန်ထားခဲ့သည်။

### Rate-Limit အလိုအလျောက်ဖွင့်ပေးမှု Safety Net နှင့် Connection ကာကွယ်မှု (`rateLimitProtection`)

**အလိုအလျောက်ဖွင့်ပေးမှု safety net** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ပုံသေ `true`):
ပုံသေအတိုင်း OmniRoute သည် active API-key provider connection အားလုံး (`getProviderCategory(provider) === "apikey"`) အတွက် rate-limit queue ကာကွယ်မှုကို အလိုအလျောက်ဖွင့်ပေးသည်။ ၎င်းသည် rate limit ကို ထိခိုက်လွယ်သော upstream API key များသို့ ဝင်လာသော request များကို upstream 429 error များ ဖြစ်ပေါ်အောင် burst ဝင်ရောက်ခြင်းအစား Bottleneck မှတစ်ဆင့် queue ထဲသို့ထည့်ပြီး throttle လုပ်ခံရစေသည်။ ဤ safety net ကို `RATE_LIMIT_AUTO_ENABLE` environment variable ဖြင့် override လုပ်နိုင်သည် (`false`/`0`/`off` သည် ပိတ်ပစ်သည်၊ `true`/`1`/`on` သည် အတင်းအကျပ်ဖွင့်သည်)၊ ၎င်းသည် persist လုပ်ထားသော dashboard setting (**Settings → Resilience** / `PATCH /api/resilience`) ထက် ဦးစားပေးသည်။

**Connection တစ်ခုချင်းစီ၏ `rateLimitProtection` အဓိပ္ပာယ်ဖွင့်ဆိုချက်:**
Connection တစ်ခုချင်းစီ၏ rate-limit ကာကွယ်မှုကို provider connection များပေါ်ရှိ `rateLimitProtection` boolean field ဖြင့် ခြေရာခံထားသည် (SQLite တွင် `rate_limit_protection` အဖြစ် persist လုပ်ထားသည်):

- **တိကျစွာဖွင့်ထားခြင်း (`rateLimitProtection === true`)**: Provider category ဖြစ်စေ၊ auto-enable safety net ဖွင့်ထားခြင်း ရှိမရှိဖြစ်စေ မဆိုင်ဘဲ ဤ connection အတွက် rate-limit ကာကွယ်မှုကို တိကျစွာ ဖွင့်ထားသည်။
- **တိကျစွာပိတ်ထားခြင်း (`rateLimitProtection === false`)**: တိကျသော ကာကွယ်မှုကို ပိတ်ပစ်သော်လည်း active API-key connection တစ်ခုကို global auto-enable safety net မှ opt-out **မလုပ်ပေးပါ**။ `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) အတွင်းတွင် `false` နှင့် `undefined` သည် တူညီသည်: `rateLimitProtection === true` ကိုသာ တိကျသော override အဖြစ် သတ်မှတ်သည်။ `rateLimitProtection` သည် `false` (သို့မဟုတ် မသတ်မှတ်ထားခြင်း) ဖြစ်ပါက active API-key connection သည် auto-enable အခြေအနေနှင့် ဆက်လက်ကိုက်ညီနေပြီး rate-limit ကာကွယ်မှု ရရှိနေဆဲဖြစ်သည်။
- **Connection တစ်ခုချင်းစီ opt-out မရှိပါ**: Operator တစ်ဦးသည် အခြား connection များအတွက် auto-enable ကို active ထားရင်းဖြင့် "ဤ active API-key connection တစ်ခုတည်းသည် rate-limit queue ကာကွယ်မှုမရှိဘဲ run ရမည်" ဟု လက်ရှိတွင် ဖော်ပြနိုင်ခြင်း မရှိပါ။ API-key connection များကို rate-limit queue လုံးဝမရှိဘဲ run လိုပါက safety net ကို global အားဖြင့် ပိတ်ရမည် (`RATE_LIMIT_AUTO_ENABLE=false` သို့မဟုတ် `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)။

**ပံ့ပိုးထားသော write path များ:**

- **`POST /api/rate-limits`**: Connection တစ်ခုအတွက် `rateLimitProtection` ကို toggle လုပ်ရန် ပံ့ပိုးထားသော management write path (`{ connectionId: string, enabled: boolean }`)။ ၎င်းကို `enabled: true` ဖြင့် ခေါ်ဆိုပါက တိကျသော ကာကွယ်မှုကို ဖွင့်ပေးပြီး၊ `enabled: false` ဖြင့် ခေါ်ဆိုပါက တိကျသော ကာကွယ်မှုကို ဖယ်ရှားပေးသည် (သို့သော် auto-enable ဖွင့်ထားပါက active API-key connection များသည် global safety net အောက်တွင် ဆက်လက်ပါဝင်နေမည်)။
- **`PUT /api/providers/[id]`**: ရည်ရွယ်ချက်ရှိရှိ `rateLimitProtection` ကို လက်ခံခြင်း သို့မဟုတ် flip လုပ်ခြင်း **မလုပ်ပါ** (#11278)။ `PUT /api/providers/[id]` မှတစ်ဆင့် provider connection metadata ကို update လုပ်ခြင်းသည် persist လုပ်ထားသော rate-limit ကာကွယ်မှုအခြေအနေကို ဘယ်တော့မှ မပြောင်းလဲပါ။

---

## 6. Slow-stream throughput စောင့်ကြည့်ရေးစက် (#9709)

ရွေးချယ်နိုင်သော `resilienceSettings.streamRecovery.throughputWatchdog` အစောင့်သည် အပိုင်းများကို ပို့နေသေးသော်လည်း စီစဉ်သတ်မှတ်ထားသော အသုံးဝင်သော-ထွက်နှုန်းအောက်ရှိ လက်ထောက်အထွက်နှုန်းကို ထုတ်လုပ်ပေးနေသည့် အထက်ရေစီးကြောင်းကို ရှာဖွေတွေ့ရှိသည်။ ၎င်းသည် မလှုပ်မရှား အချိန်ကုန်ခြင်းနှင့် တမင်တကာ ခြားနားသည်- နှလုံးခုန်ခြင်းနှင့် မက်တာဒေတာကို အချိန်တိုင်းကိရိယာအဖြစ် မသတ်မှတ်ဘဲ တိုးတက်မှုအဖြစ် ထည့်မတွက်ပါ။ ၎င်းသည် အထွက်အရည်အသွေးမခွဲခြားဘဲ ပကတိဘေးကင်းလုံခြုံရေးမျက်နှာကျက်အဖြစ် ကျန်ရှိနေသော ပြင်းထန်သောကြိုးစားမှုနောက်ဆုံးရက် (#9153) နှင့်လည်း ကွဲပြားပါသည်။

သားလျှောခြင်းမပြုမီ ပြီးပြည့်စုံသော လှိမ့်ဝင်ဝင်းဒိုးဖြင့် နောက်တွင် သွေးပူချိန် လိုအပ်သည်။ ၎င်းသည် Chat Completions and Responses API output events (ရှေးရိုးစွဲ UTF-8 byte proxy) မှ စာသား deltas များကို ရေတွက်ပြီး tool-call သို့မဟုတ် ကျိုးကြောင်းဆင်ခြင်ခြင်း ဖြစ်ရပ်များ ပျံသန်းနေချိန်တွင် စီရင်ချက်ကို ဆိုင်းငံ့ထားသည်။ ၎င်းကို ပုံသေအားဖြင့် ပိတ်ထားပြီး `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ဖြင့် ဖွင့်ထားနိုင်သည် (ထို env တန်ဖိုးသည် မူရင်း — သိမ်းဆည်းထားသော `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean အနိုင်ရရှိမှုများကိုသာ စေ့စပ်ထားသည်။ ဤလမ်းညွှန်၏ ထိပ်ရှိ env-vs-dashboard ရှေ့နည်းကျ မှတ်စုကို ကြည့်ပါ)။ ပြတင်းပေါက်၊ သွေးပူ၊ အနိမ့်ဆုံးနှုန်းနှင့် အနိမ့်ဆုံး တိုင်းတာနိုင်သော အထွက်အားကို ပုံမှန် ခံနိုင်ရည်ရှိမှု-ဆက်တင်များ ပုံမှန်ပြုလုပ်သည့် အလွှာဖြင့် ကန့်သတ်ထားသည်။

ဖွင့်ထားသည့်အခါတွင်၊ စောင့်ကြည့်စစ်ဆေးမှုကို ဖျက်ပစ်ခြင်းသည် လက်ရှိရေစီးကြောင်းပေါ် ကြိုးပမ်းမှုတွင်သာ သက်ရောက်မှုရှိသည်။ ကလိုင်းယင့်မြင်နိုင်သောဘိုက်များ မပြုမီ၊ ရှိပြီးသား အကောင့်တစ်ခုတည်းကို စောစီးစွာ ပြန်လည်ရယူရေးလမ်းကြောင်းက ကြိုးစားမှုကို ပြန်ဖွင့်နိုင်သည်။ ကတိပြုပြီးနောက်၊ စမ်းချောင်းကို မျက်စိစုံမှိတ်ပြီး ဘယ်တော့မှ ပြန်မကစားပါ။ ရှိပြီးသား လုံခြုံသော အလယ်အလတ်ဆက်ကြောင်း စာချုပ်မှသာလျှင် နောက်ဆက်တွဲကို ချုပ်နိုင်မည်ဖြစ်သည်။ Finalization သည် တစ်ချက်တည်းသာ ကျန်ရှိတော့သည်၊ ထို့ကြောင့် အသုံးပြုမှုစာရင်းအင်းနှင့် semaphore ထုတ်ဝေမှုကို ထပ်တူထပ်မျှမလုပ်ပါ။

---

## ၇။ Upstream အခြေအနေ ပြန်လည်သတ်မှတ်ခြင်း (မှားယွင်းဖော်ပြထားသော quota အမှားများ)

**အကျုံးဝင်သည့်အတိုင်းအတာ:** ယာယီ quota ကုန်ဆုံးမှုကို မှားယွင်းသော HTTP status ဖြင့် အစီရင်ခံသည့် upstream gateway တစ်ခု။

**ရည်ရွယ်ချက်:** downstream consumer များ (fallback engine၊ combo aggregation၊ client-facing response) က အမှန်တကယ် ပြန်လည်ကြိုးစားနိုင်သော အမှားဖြစ်ကြောင်း သိရှိနိုင်ရန် classification မပြုလုပ်မီ လွဲမှားစေသော status ကို ပြင်ဆင်ရန်။

Gateway အချို့သည် TEMPORARY quota ကုန်ဆုံးမှုကို ပြန်လည်ကြိုးစား၍မရသော HTTP
status ဖြင့် အချက်ပြကြသည်။ `agentrouter.org` သည် standard `429` အစား တရုတ်စာသား
(`用户额度不足` / `额度不足`) ပါသော `403` (တစ်ခါတစ်ရံ `400`) ကို ပြန်ပေးသည်။ Claude
Code ကဲ့သို့သော client များသည် `403` ကို အမြဲတမ်းဖြစ်သော အမှားအဖြစ် သတ်မှတ်ပြီး session ကို
ရပ်တန့်ကြသည်။ ပြင်ဆင်မှုမရှိပါက fallback engine သည် ၎င်းကို quota
ဖြစ်ရပ်အစား `AUTH_ERROR` အဖြစ် သတ်မှတ်မည်ဖြစ်သည်။

**အကောင်အထည်ဖော်မှု:**

- မှတ်ပုံတင်ခြင်း + matcher- `open-sse/config/upstreamStatusRestatement.ts` — တစ်ဦးချင်းစီ၏ စည်းမျဉ်းများ (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`) ကို `applyStatusRestatement()` မှတဆင့် လိုက်ဖက်သည်။
- Call site: `open-sse/handlers/chatCore.ts` ရှိ `providerFailure:` block (လိုင်း 3654 ဝန်းကျင်) တွင် upstream response တစ်ခုကို error HTTP status (`!providerResponse.ok`) ဖြင့် `parseUpstreamError()` က parse ပြုလုပ်ပြီး ချက်ချင်းနောက်၊ မည်သည့် classification မဆို မလုပ်ဆောင်မီ ဖြစ်သည်။ ထို့ကြောင့် downstream consumer အားလုံးသည် ပြင်ဆင်ပြီးသော status ကို မြင်ရသည်။ `200` SSE stream အတွင်း ထည့်သွင်းထားသော အမှားများသည် နောက်ပိုင်း သီးခြား stream-parsing လမ်းကြောင်းအတိုင်း လိုက်ကြပြီး ယနေ့တွင် ဤ hook ၏ အကျုံးဝင်မှု မရှိပါ — ၎င်းသည် သိရှိထားသော ကန့်သတ်ချက်ဖြစ်ပြီး agentrouter ၏ misstatus အတွက် လက်ရှိ မလိုအပ်သေးပါ (ထိုအမှားသည် error HTTP status အဖြစ် ပေါ်လာသောကြောင့်)။
- Retry eligibility: `429` သည် `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) ထဲတွင် ပါဝင်သောကြောင့် restated error သည် အသုံးမဝင်သော `403` အဖြစ် ပေါ်လာမည့်အစား အမှန်တကယ် retry window ကို သယ်ဆောင်သည်။
- Synthetic `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) သည် restated response က **client** ထံ ပြောပြသည့် တန်ဖိုးသာ ဖြစ်သည်။ ၎င်းသည် connection ၏ အတွင်းပိုင်း cooldown/lockout ကြာချိန် ကိုယ်တိုင် မဟုတ်ပါ — ထိုကြာချိန်ကို restated error ကို အမှန်တကယ် ကိုင်တွယ်သည့် ယန္တရားက သီးခြားစီ ထိန်းချုပ်သည် (Connection Cooldown ၏ တဖြည်းဖြည်းတိုးသော backoff၊ §2 တွင် ဖော်ပြထားသည့် API-key provider များအတွက် အခြေခံ `3s`၊ သို့မဟုတ် agentrouter ကဲ့သို့ per-model-quota provider များအတွက် Model Lockout၊ §3)။ Router သည် client ထံ ကြော်ငြာထားသော 60s window မတိုင်မီ အတွင်းပိုင်း retry အတွက် အရည်အချင်းပြည့်မီလာနိုင်သည် — ၎င်းသည် ရည်ရွယ်ထားသော headroom ဖြစ်ပြီး bug မဟုတ်ပါ။

အမြဲတမ်းဖြစ်သော အမှားများ (agentrouter ၏ `无权访问模型` — ဤ model ကို အသုံးပြုခွင့်မရှိခြင်း) ကို
မည်သည့်အခါမျှ restate မလုပ်ပါ။ `textMarkers` ကိုက်ညီသည့်အခါတွင်ပင် `excludeMarkers` က rule ကို
ပယ်ချသောကြောင့် အမှားသည် မူလ status ကို ဆက်လက်ထိန်းသိမ်းပြီး ၎င်းကို အမြဲပြန်လည်ကြိုးစားနေမည် မဟုတ်ပါ။
ကိုက်ညီသော provider classification rule
(`open-sse/config/providerErrorRules.ts` ထဲရှိ `agentrouter-model-access-denied`:
`reason: "auth_error"`, `scope: "model"`, သတ်မှတ်ထားသော အခြေခံ cooldown `6h`) ကို
generic apikey-category `FORBIDDEN` early-return မတိုင်မီ
`checkFallbackError` (`open-sse/services/accountFallback.ts`) က စစ်ဆေးသည်။ ၎င်းကို
`honorsRuleLockScope(provider)` (#10334 — လက်ရှိတွင်
`providerErrorRules.ts` ထဲရှိ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist မှတစ်ဆင့် agentrouter တစ်ခုတည်းအတွက်သာ) ဖြင့် ထိန်းချုပ်ထားသည်။ Rule တွင် သတ်မှတ်ထားသော 6h cooldown သည်
`fallbackResult.baseCooldownMs` အဖြစ် ဖြတ်သန်းသွားသော်လည်း ၎င်းသည် ရှိပြီးသား
per-model-quota lockout လမ်းကြောင်း (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`) ကိုပင် ဆက်လက်အသုံးပြုသည် (#10334 ကြောင့် cooldown ရင်းမြစ်မှလွဲ၍
အခြားအရာများ မပြောင်းလဲပါ)။ ၎င်းကို operator ၏
`mlSettings.maxCooldownMs` (ပုံသေ `1_800_000ms` / 30min) အထိ လျှော့ချကန့်သတ်သည်။
အခြား model lockout အားလုံးကဲ့သို့ပင်၊ _သိမ်းဆည်းထားသော lockout reason_ သည် ရှိပြီးသား hardcoded
`"forbidden"` အတိုင်းသာ ကျန်ရှိမည်ဖြစ်ပြီး rule ၏ `"auth_error"` မဟုတ်ပါ — cooldown ကြာချိန်ကိုသာ
အဆုံးမှအဆုံးအထိ လိုက်နာပြီး reason string ကို မလိုက်နာပါ။ Connection ကိုယ်တိုင်သည် active အဖြစ် ဆက်ရှိမည်ဖြစ်ပြီး၊ တူညီသော connection ပေါ်ရှိ sibling model များကို ထိခိုက်မည်မဟုတ်ပါ။

Restated quota error (`额度不足`) များသည် production တွင် provider rule တစ်ခုသို့ ရောက်ရှိသည်
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, ကိုယ်ပိုင်သတ်မှတ်ထားသော cooldown မရှိပါ — persistence layer ၏ scaled backoff ပုံသေတန်ဖိုးကို အသုံးပြုသည်)။ #10334 နောက်ပိုင်းတွင်
`ProviderErrorRuleMatch` ရှိ `scope` ကို end-to-end အသုံးပြုနေသော်လည်း
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist (`providerErrorRules.ts` — ယနေ့တွင် `"agentrouter"` တစ်ခုတည်း၊ `honorsRuleLockScope()` မှတစ်ဆင့် ထိန်းချုပ်ထားသည်) ထဲရှိ provider များအတွက်သာ ဖြစ်သည်။ အခြား provider အားလုံးအတွက် `scope` သည် #10334 မတိုင်မီကဲ့သို့ informational အဖြစ်သာ ဆက်ရှိသည်။
`checkFallbackError` သည် ကိုက်ညီသော rule ၏ scope ကို
`fallbackResult.ruleScope` အဖြစ် ဖော်ပြသည်။ `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) သည် `ruleScope` ကို connection-wide၊ ကိုယ်တိုင်ပြန်လည်ကောင်းမွန်နိုင်သော signal အဖြစ် အမှန်တကယ် လုံခြုံစွာ လိုက်နာနိုင်ကြောင်း အတည်ပြုသည့် shared guard ဖြစ်သည် (scope `"connection"` ဖြစ်ရမည်၊ reason `quota_exhausted` ဖြစ်ရမည်၊ `permanent` မဖြစ်ရ၊ `creditsExhausted` မဖြစ်ရ — နောင်တွင် scope `"connection"` ကို permanent account state နှင့် တွဲဖက်သတ်မှတ်မိနိုင်ခြင်းမှ ကာကွယ်ရန်)။ ၎င်းကို consumer နှစ်ခုက ခေါ်ဆိုသည်:

- **စွဲမြဲစွာ** (`markAccountUnavailable()`, `src/sse/services/auth.ts`) : passthrough-provider ထဲသို့ကျသွားမည့်အစား** မော်ဒယ်တစ်ခု** လော့ခ်ချခြင်းဌာနခွဲ (agentroouter သည် `passthroughModels: true` → `hasPerModelQuota()` ပြန်ပေးသည် `true`)၊ ၎င်းသည် a အကျုံးဝင်သည်** ယာယီချိတ်ဆက်မှု cooldown** — `testStatus: "unavailable"` + `rateLimitedUntil`၊ terminal status (`credits_exhausted`/`banned`/`expired`) — မည်သည့်အခါမှ မဖြစ်ပါ ထို့ကြောင့် ချိတ်ဆက်မှုသည် cooldown ကျသွားသည်နှင့် manual credential reset မလိုအပ်ဘဲ မိမိဘာသာ ပြန်လည်ရယူသည်။ `disableCooling: true` (#2997) နှင့် ချိတ်ဆက်မှုများအတွက် ကျော်သွားသည် : ဖယ်ထုတ်ခြင်းသည် မော်ဒယ်အလိုက် လော့ခ်ချခြင်းကိုလည်း ကျော်သွားသည်၊ ထို့ကြောင့် ချိတ်ဆက်မှုသည် ပုံမှန်အတိုင်းရှိနေသည် (အောက်ပါ "Per-connection cooling opt-out" ကိုကြည့်ပါ)။
- **တူညီသော တောင်းဆိုချက် ပေါင်းစပ်လမ်းကြောင်း** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`) : တူညီသော အစောင့်သည် in-memory `exhaustedConnections` set ၊ သော့တပ်ထားသော `${provider}:${connectionId}` သို့ ချိတ်ဆက်မှုကို အမှတ်အသားပြုသည်။ ၎င်းသည် ၎င်း၏ကိုယ်ပိုင်ပစ်မှတ်အရာဝတ္တု (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` ရှာဖွေမှုမပြုမီ) — ကိုယ်တိုင်က အဆိုပါ `connectionId` `X-OmniRoute-Selected-Connection-Id` အတိအကျ `connectionId` သယ်ဆောင်ထားပြီးဖြစ်သော ကျန် SAME-REQUEST ပစ်မှတ်ကို ကျော်သွားသည် သာမန်အခြေအနေအတွက်၊ ကုန်ဆုံးသွားသောအကောင့်ကို ပြန်လည်အသုံးပြုခြင်းမှ ကျန်ခြေထောက်တစ်ချောင်းကို အမှန်တကယ်ကာကွယ်ခြင်းသည် NOT ဤ Set — ၎င်းသည် အထက်တွင်တည်ရှိနေသောအလွှာ (ချိတ်ဆက်မှု၏ `rateLimitedUntil` သည် အနာဂတ်တွင်ဖြစ်သည်) နှင့် ပျက်ကွက်မှုအတွက် ဤတူညီသောအစောင့်သည် `transientRateLimitedProviders` နှင့်ပေါင်းစပ်ထားသည် ("အဆင့်နှစ်ဒီဇိုင်းကိုကြည့်ပါ" နှင့် `isAgentrouterConnectionQuotaScope` အကိုင်းအခက်ပေါ်ရှိကုဒ်မှတ်ချက်ကို `targetExhaustion.ts` force unmarked)`open-sse/services/combo.ts:1005-1013` `combo.ts` `:2734-2738`) သည် ဝန်ဆောင်မှုပေးသူ၏ကျန်ရှိသောခြေထောက်များအတွက် `allowRateLimitedConnection` တွင်ပါဝင်နိုင်သည်၊ ထို့ကြောင့် အထောက်အထားရွေးချယ်မှု၏ NOT စစ်ထုတ်ခြင်း ( `rateLimitedUntil` )`src/sse/services/auth.ts:1238` ပုံမှန်အားဖြင့် ဂုဏ်ပြုထားပြီး ကျန်ခြေထောက်သည် ကွဲပြားခြားနားသော၊ အရည်အချင်းပြည့်မီဆဲရှိသော အေးဂျင့်ချိတ်ဆက်မှုတစ်ခုကို ရွေးပါ သို့မဟုတ် အထောက်အထားမရရှိနိုင်သည့် — ၎င်းသည် ၎င်း၏ချိတ်ဆက်မှုကို ဤဌာနခွဲသို့ ပြန်မခိုင်းပါ။

### အဆင့်နှစ်ဆင့်ဒီဇိုင်း: status ပြန်လည်ဖော်ပြခြင်း၊ ထို့နောက် အမျိုးအစားခွဲခြားခြင်း

Status ပြန်လည်ဖော်ပြခြင်း (`upstreamStatusRestatement.ts`) နှင့် provider
အမျိုးအစားခွဲခြားခြင်း စည်းမျဉ်းများ (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) သည် provider id နှင့် စာသားအမှတ်အသားများကို အခြေခံ၍
နှစ်ခုစလုံး registry ခွဲများအဖြစ် လုပ်ဆောင်သော်လည်း နေရာကွဲပြားစွာ လည်ပတ်ပြီး
ရည်ရွယ်ချက်လည်း ကွဲပြားသည်။ restatement သည် `chatCore.ts` တွင် HTTP status ကို
အစောပိုင်း၌ ပြန်လည်ရေးသားသည်။ classification rules များက
`checkFallbackError()` (`open-sse/services/accountFallback.ts`) အတွင်း
fallback `reason` နှင့် lock `scope`
(`model` / `provider` / `connection`) ကို ရွေးချယ်သည်။

Classification rules များသည် `providerErrorRules.ts` ရှိ
`FULL_TEXT_RULE_PROVIDERS` allowlist တွင် ဖော်ပြထားသော provider များအတွက်သာ
အပြည့်အစုံသော error **စာသား** ကို မြင်နိုင်သည် (body marker များဖြစ်သည့်
`额度不足` ကို ကိုက်ညီစေရန် လိုအပ်သည်) — လက်ရှိတွင် `"agentrouter"` တစ်ခုတည်းသာ
ရှိသည်။ အခြား **built-in catalog** provider အားလုံးအတွက်
`checkFallbackError` သည် `getProviderErrorRuleMatch` ထံသို့ structured error
(`{code, type}`) ကိုသာ ပေးပို့သည်။ ၎င်းသည် header/status/code အခြေပြု rules
များအတွက် လုံလောက်သော်လည်း body-text marker များကို မမြင်နိုင်ပါ။
`resolveRuleMatchBody()` helper သည် ဤရွေးချယ်မှုကို လုပ်ဆောင်သည် —
allowlist ပါ provider များအတွက် error စာသားအပြည့်အစုံ၊ အခြား provider များအတွက်
structured error ကို အသုံးပြုသည်။ **built-in** provider တစ်ခုကို
`FULL_TEXT_RULE_PROVIDERS` ထဲ ထည့်ခြင်းသည် provider တစ်ခုချင်းစီအလိုက်
အတိအလင်း opt-in လုပ်ခြင်းဖြစ်သည် — list ထဲ မပါသော provider အားလုံးအတွက်
မူရင်းလမ်းကြောင်းသည် byte-for-byte မပြောင်းလဲဘဲ ဆက်ရှိစေရန် ဤအရာကို
သတ်မှတ်ထားခြင်း ဖြစ်သည်။

Rule တစ်ခု၏ `scope` (`model` / `provider` / `connection`) သည်
`FULL_TEXT_RULE_PROVIDERS` မှ သီးခြား opt-in တစ်ခုဖြစ်သည်။
`checkFallbackError` သည် ၎င်းကို `fallbackResult.ruleScope` အဖြစ်သာ
ဖော်ပြပေးပြီး downstream consumer များကလည်း ထို scope ကို သတင်းအချက်အလက်
label တစ်ခုထက်ပို၍ အသုံးချရန်အတွက် ထိုဖိုင်တစ်ခုတည်းရှိ
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist တွင် ပါဝင်သော provider များအတွက်သာ
လက်ခံသည် (`honorsRuleLockScope()` မှတစ်ဆင့် စစ်ဆေးသည် — ယနေ့တွင်
`"agentrouter"` တစ်ခုတည်းသာ)။ provider တစ်ခုသည် ထို allowlist ထဲ ပါဝင်လာပြီးနောက်
`scope: "connection"` match က အမှန်တကယ် ဘာလုပ်ဆောင်သည်ကို အထက်ရှိ
"Restated quota errors" ကို ကြည့်ပါ။

**#11104 — operator က ကြေညာထားသော rules များသည် allowlist နှစ်ခုစလုံးကို
ကျော်လွန်သည်။** Operator သည် ဤဖိုင်ကို ပြင်ဆင်ခြင်းမပြုဘဲ
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) မှတစ်ဆင့်
runtime တွင် provider တစ်ခုချင်းစီအလိုက် rule ကို ကြေညာနိုင်သည်။
Operator rule တစ်ခုကို `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`
၏ gating အောက်တွင် ထားပါက — အဆိုပါ allowlist များသည် **default**
built-in catalog rules များ၏ အပြုအမူကို ကာကွယ်ရန် ရည်ရွယ်ထားခြင်းဖြစ်သော်လည်း —
ထို settings mechanism သည် ထို allowlist များတွင် ရှိပြီးသား provider များမှလွဲ၍
အခြား provider အားလုံးအတွက် အလုပ်မလုပ်တော့မည် ဖြစ်သည်။ အကြောင်းမှာ rule ကို
ကြေညာခြင်းသည် operator ၏ အတိအလင်း opt-in ဖြစ်ပြီးသား ဖြစ်သောကြောင့် ဖြစ်သည်။
`resolveRuleMatchBody()` နှင့် `honorsRuleLockScope()` နှစ်ခုစလုံးသည်
`hasOperatorRuleForProvider()` ကို ဦးစွာ စစ်ဆေးသည်။ ထို့ကြောင့် operator rule
ရှိသော provider သည် မည်သည့် allowlist တွင် ပါဝင်သည်ဖြစ်စေ၊ မပါဝင်သည်ဖြစ်စေ
raw error text ကို ရရှိပြီး ၎င်းတွင် ကြေညာထားသော `scope` ကိုလည်း လက်ခံသည်။

**Operator က ကြေညာထားသော rules** (`OperatorProviderErrorRule`): rule တစ်ခုစီတွင်
ရွေးချယ်နိုင်သော `status` တစ်ခုနှင့် ရွေးချယ်နိုင်သော `match` တစ်ခု ရှိသည်။
`match` သည် error စာသားအတွင်းရှိ ရိုးရိုး case-insensitive substring တစ်ခုသာ
ဖြစ်ရမည်။ RegExp မဖြစ်နိုင်သောကြောင့် ReDoS ဖြစ်စေနိုင်ခြင်း မရှိပါ။ ထိုနှစ်ခုအနက်
အနည်းဆုံးတစ်ခုကို သတ်မှတ်ထားရမည်။ နှစ်ခုစလုံး သတ်မှတ်ထားပါက AND ဖြင့်
ကိုက်ညီရမည်။ မသတ်မှတ်ထားသော field သည် မည်သည့်အရာနှင့်မဆို ကိုက်ညီသည်။
ထို့ကြောင့် `{match: "insufficient_quota"}` သည် ထို code ပါရှိသော မည်သည့်
status ကိုမဆို ကိုက်ညီသည်။ ပထမဆုံး ကိုက်ညီသော rule ကို အသုံးပြုသည်။
`cooldownMs` သည် အများဆုံး 30 ရက်အထိ လက်ခံပြီး စုစုပေါင်း rules အရေအတွက်မှာ
အများဆုံး 50 ခု ဖြစ်သည်။

**Catch-all defaults** (`settings.providerErrorDefaults`, opt-in, set through
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
အတွင်းရှိ `cooldownMs` သည် ၁ မိနစ်မှ ၃၀ ရက်အထိ ဖြစ်ရမည်။ Operator rule နှင့်
built-in catalog rule နှစ်မျိုးလုံး မကိုက်ညီသည့်အခါတွင်သာ default သည် အကျုံးဝင်ပြီး၊
402, 403, 408, 429 နှင့် 5xx errors များအတွက်သာ အကျုံးဝင်သည်။ Request-shape errors
(400, 404, 409, 413, 422) နှင့် သီးခြား 401 များသည် မိမိတို့၏ handling ကို ဆက်လက်
အသုံးပြုမည်။ `reason` ကို အတိအလင်း မသတ်မှတ်ထားပါက `classifyError` ပြုလုပ်သည့်
နည်းအတိုင်း status မှ reason ကို ရယူမည်။ Default တစ်ခုကို ကြေညာခြင်းသည်
`hasOperatorRuleForProvider()` အတွက် operator rule တစ်ခုအဖြစ် သတ်မှတ်ခံရသဖြင့်
၎င်း၏ `scope` (ပုံမှန်မှာ `"connection"`) ကို လိုက်နာမည်။ Default တစ်ခု၏
အကျုံးဝင်သော cooldown သည် ၎င်း၏ `cooldownMs` နှင့် provider ၏ ကိုယ်ပိုင် retry hint
(`Retry-After`, `x-ratelimit-reset` သို့မဟုတ် body ထဲရှိ reset hint — connection-cooldown
setting "use upstream retry hints" ကို ဖွင့်ထားသည့်အခါ engine က လိုက်နာသည့် hint တူညီသည်)
တို့အနက် ပိုရှည်သည့်တန်ဖိုး ဖြစ်မည်။ ထို့ကြောင့် default သည် upstream hint တိုနေပါက
ပိုရှည်အောင် တိုးနိုင်သော်လည်း အမှန်တကယ်ရှိသော reset ကို မည်သည့်အခါမျှ တိုတောင်းအောင်
မပြုလုပ်နိုင်ပါ။ Explicit operator rule သည် ၎င်း၏ `cooldownMs` အတိအကျကို
ဆက်လက်အသုံးပြုမည်။ Rule ဖြစ်စေ default ဖြစ်စေ `markAccountUnavailable` ရှိ
connection-cooldown guards များကို ကျော်လွှားနိုင်မည်မဟုတ်ပါ — ပိုရှည်သော active
cooldown ကို မည်သည့်အခါမျှ တိုတောင်းအောင် မပြုလုပ်နိုင်သကဲ့သို့ terminal status ကိုလည်း
ပြန်လည်ရေးသားမည်မဟုတ်ပါ။ `checkFallbackError` တွင် အစောပိုင်းက လုပ်ဆောင်သည့်
built-in text detectors (credits exhausted, daily quota, account deactivated) များသည်
၎င်းတို့၏ သက်ဆိုင်ရာ phrase များအတွက် ဦးစားပေးအဖြစ် ဆက်လက်တည်ရှိမည်။

**သိရှိထားသော ကွာဟချက် — `providerRuleRegistry` ကို HTTP 400 အတွက် မည်သည့်အခါမျှ
မတိုင်ပင်ပါ။** `checkFallbackError` ၏ `BAD_REQUEST` branch သည် status 400 ကို
၎င်း၏ကိုယ်ပိုင် pattern arrays (`accountFallback.ts` ထဲရှိ
`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` စသည်) မှတစ်ဆင့်
အပြည့်အဝ classify ပြုလုပ်ပြီး၊ ၎င်းအပေါ်ရှိ `configuredRule`/`getProviderErrorRuleMatch`
branch သို့ မရောက်မီ return ပြုလုပ်သည်။ `status: 400` ပါဝင်သော built-in catalog rule
(သို့မဟုတ် operator rule) သည် syntax အရ မှန်ကန်သော်လည်း မည်သည့်အခါမျှ
အလုပ်လုပ်မည်မဟုတ်ပါ။ ယနေ့တွင် 400 ကို target လုပ်ထားသည့် ရှိပြီးသား rule မရှိသဖြင့်
production တွင် မည်သည့်အရာမျှ ထိခိုက်မည်မဟုတ်ပါ — သို့သော် အနာဂတ် 400 rule တစ်ခုအတွက်
ဤ branch ကို ဦးစွာ ပြင်ဆင်ရန် လိုအပ်မည်ဖြစ်ပြီး၊ provider တိုင်းက လက်ရှိ
pattern-array behavior ကို အားကိုးနေသည့် 400 ကို ပြန်လည်အမျိုးအစားခွဲခြားစေမည်ဖြစ်သောကြောင့်
rule တစ်ခု ထည့်ခြင်းထက် ပိုကြီးမားသော ပြောင်းလဲမှု ဖြစ်သည်။ ထို့ကြောင့် provider တစ်ခုတည်း
အတွက် rule ထည့်ခြင်း၏ scope အပြင်ဘက်တွင် ရှိသည်။

### quota-misstating gateway အသစ် ထည့်ခြင်း

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) တွင်
   rule array တစ်ခုကို register ပြုလုပ်ပါ။ `textMarkers` များကို provider-specific
   ဖြစ်အောင် ထားပါ။ `CREDITS_EXHAUSTED_SIGNALS`
   (`open-sse/services/accountFallback.ts`) နှင့် တိုက်မိနိုင်သော generic English
   phrases များကို မည်သည့်အခါမျှ ပြန်လည်အသုံးမပြုပါနှင့်။
2. Lock scope မှန်ကန်စွာ ရွေးချယ်နိုင်ရန် `open-sse/config/providerErrorRules.ts`
   (`providerRuleRegistry`) တွင် classification rules များကို လိုအပ်ပါက
   register ပြုလုပ်ပါ (`connection` သည် account-wide quota အတွက်၊ `model` သည်
   per-model errors အတွက်)။ ဤအဆင့်သည် full error text (body markers) လိုအပ်သော
   provider များအတွက် production တွင်သာ အကျိုးသက်ရောက်မည် — ထို provider id ကို
   အဆိုပါ file ထဲရှိ `FULL_TEXT_RULE_PROVIDERS` သို့ ထည့်ပါ။ ထိုသို့မလုပ်ပါက
   `checkFallbackError` သည် structured `{code, type}` error ကိုသာ rule ထံ ပေးပို့မည်ဖြစ်ပြီး
   body-text rule သည် live traffic တွင် မည်သည့်အခါမျှ match ဖြစ်မည်မဟုတ်ပါ။
   `status`/`headers` ပေါ်တွင်သာ match ပြုလုပ်သော rules (Opencode သို့မဟုတ် Minimax
   rules များကဲ့သို့) သည် ဤ opt-in ကို မလိုအပ်ပါ။ ထို့အပြင် rule က
   `scope: "connection"` ကို ကြေညာထားပြီး ရည်ရွယ်ချက်မှာ အမှန်တကယ်
   connection-wide cooldown နှင့် same-request combo skip ကို ရရှိရန်ဖြစ်ပါက
   (သတင်းအချက်အလက် label တစ်ခုသာ မဟုတ်ပါက) provider id ကို အဆိုပါ file ထဲရှိ
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` သို့ ထည့်ပါ — ၎င်းသည်
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) နှင့်
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) တို့တွင်
   `isAgentrouterConnectionQuotaScope()`-style consumption ကို ထိန်းချုပ်သော
   အရာဖြစ်သည်။ ၎င်းမပါဝင်ပါက `scope` သည် `fallbackResult.ruleScope` မှတစ်ဆင့်
   ဆက်လက်စီးဆင်းမည်ဖြစ်သော်လည်း ၎င်းအပေါ် မည်သည့်လုပ်ဆောင်မှုမျှ ပြုလုပ်မည်မဟုတ်ပါ။
3. `tests/unit/upstream-status-restatement.test.ts` နှင့်
   `tests/unit/agentrouter-error-rules.test.ts` တို့ကို နမူနာယူ၍ unit tests များ
   ထည့်ပါ (`not-permanent` / `not-creditsExhausted` guards များအပါအဝင်၊ provider က
   allowlist လိုအပ်ပါက `resolveRuleMatchBody()` သည် ထို provider အတွက်သာ full text
   ပြန်ပေးကြောင်း အတည်ပြုသည့် test ကိုပါ ထည့်ပါ)။

`chatCore.ts`, `classifyError` သို့မဟုတ် combo တွင် ပြောင်းလဲမှုများ မလိုအပ်ပါ။

#### Egress-bucketed သော့ (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode မိသားစု) ရှိ ဝန်ဆောင်မှုပေးသူများကို IP-bucketed upstream (opencode အခမဲ့အဆင့်သည် IP-bucketed ဖြစ်ပြီး၊ account-bucketed — မဟုတ်ဘဲ #9611 ကြည့်ပါ) : status-429 အမျိုးအစား `quota_exhausted`** သို့မဟုတ်** `rate_limit_exceeded` #10460 သိထားသော egress IP ၏ပျက်ကွက်သောချိတ်ဆက်မှု N-1 ကိုက်ညီသည့် ခွင့်ပြုစာရင်းဝင်မိသားစုချိတ်ဆက်#10525 တိုင်းကို အေးစေသည် — `rate_limit_exceeded` တမင်တကာ ထည့်သွင်းထားသည်- `markAccountUnavailable` လမ်းကြောင်းတွင် opencode သီးသန့်စည်းမျဉ်းများသည် ဘယ်သောအခါမှ မယှဉ်ပါ ( headers/body `checkFallbackError` သို့ ပေးအပ်ခြင်းမရှိပါ၊ `FULL_TEXT_RULE_PROVIDERS` တွင် opencode မဟုတ်ပါ) ထို့ကြောင့် စာရင်းသွင်းခြင်း-ခွဲတမ်းစာသား ("လစဉ်အသုံးပြုမှုကန့်သတ်ချက်ပြည့်သွားသည်") 429 ကို `quota_exhausted` quota-text fallback `buildSubscriptionQuotaFallback` မတိုင်မီ `status_429` `accountFallback.ts` ဖြင့် ခွဲခြားထားသည်။ ခွဲတမ်း-စာသားမပါသော 429 (ရိုးရိုးနှုန်းထားကန့်သတ်ချက်) သည် `status_429` စည်းမျဉ်းမှတစ်ဆင့် `rate_limit_exceeded` အဖြစ် အမျိုးအစားခွဲခြားပြီး IP မိသားစုကို အေးမြစေသော်လည်း — ရောက်ဖူးသည်။ စာရင်းသွင်းထားသော ဝန်ဆောင်မှုပေးသူအတွက် IP-bucketed နှုန်းကန့်သတ်ချက်သည် ကုန်သွားသော ခွဲတမ်းတစ်ခုနှင့် တူညီသောအချက်ပြမှုဖြစ်သည်။ ရိုးသားသောကန့်သတ်ချက်များ-

- **အကောင်းဆုံးကြိုးစားပါ။** : လော့ခ်ချခြင်းသည် `proxy_logs` (24 နာရီဝင်းဒိုး၊ တစ်ပြိုင်နက်တည်း၊ ကက်ရှ်မရှိ) မှ နောက်ဆုံးသိထားသော `egress_ip` ဖြေရှင်းပေးသည်။ Cold cache (egress IP ဘယ်သောအခါမှ မစုံစမ်းပါ) သို့မဟုတ် အတန်း → ပျက်ကွက်သော ချိတ်ဆက်မှုအား ဌာနခွဲမှ အေးနေသေးသည် (ယနေ့ကဲ့သို့ မှတ်တမ်းတင်ထားသည်)၊ မွေးချင်းမျှသာ သော့ခတ်ထားသည်။
- **ဘယ်တော့မှ terminal မဟုတ်ဘူး။** : cooldown သည် သက်တမ်းတိုး quota window (`testStatus: "unavailable"`); အမြဲတမ်းအခြေအနေသည် IP အဆင့်အချက်ပြမှုမှ ဆင်းသက်လာခြင်းမရှိပါ။ `disableCooling` ချိတ်ဆက်မှုများသည် ဌာနခွဲကို လုံးဝကျော်သွားသည် ။
- **ခွင့်ပြုထားသော မိသားစုအတွက် အသေးစိပ်ပြောင်းလဲမှုများကို လော့ခ်ချပါ။** : ဒါက ပေါက်ဖော်ဆီလျော်အောင်သာမဟုတ်ဘဲ နယ်ပယ်ပြောင်းလဲမှုတစ်ခုပါ။ opencode သည် `passthroughModels` ပံ့ပိုးပေးသူဖြစ်ပြီး၊ ထို့ကြောင့် ဤဌာနခွဲရှေ့တွင် 429 သည် per-MODEL လော့ခ်ချမှုတစ်ခုကို ထုတ်လုပ်ခဲ့သည်။ ယခု ၎င်းသည် ညီအစ်ကိုချင်း လုံးဝမရှိသော တစ်ခုတည်းသော ချိတ်ဆက်မှုတစ်ခု လုပ်ဆောင်နေသည့် အော်ပရေတာအတွက် အပါအဝင် ချိတ်ဆက်မှု cooldown — ထုတ်လုပ်သည်။ ၎င်းသည် opencode စည်းမျဉ်းဇယားမှ မှန်ကန်ကြောင်း (`scope: "connection"`, `providerErrorRules.ts`) တွင်ကြေငြာထားပြီးဖြစ်သော အသေးစိပ်အချက်မှာ opencode တွင် `HONORS_RULE_LOCK_SCOPE_PROVIDERS` တွင်မရှိသောကြောင့် ယခုအချိန်အထိဂုဏ်မတင်ရသေးပါ။ ဌာနခွဲသည် ပျက်ကွက်သော ချိတ်ဆက်မှု၏ cooldown + `backoffLevel` ကိုယ်တိုင်ရေးသည်၊ ချိတ်ဆက်မှု-သတ်မှတ်ထားသော အေးဂျင့်ထရတ်တာဌာနခွဲကို ရောင်ပြန်ဟပ်ကာ — မော်ဒယ်အလိုက် ဘလောက်ကို ပြန်ပို့ပေးပြီး အောက်ဖော်ပြပါ လမ်းကြောင်းကို မည်သည့်အခါမျှ မရောက်ပါ။
- **ပေါင်းစပ်ပါဝင်ပါသည်။** : agentrouter ဌာနခွဲကဲ့သို့ပင်၊ နယ်ပယ်သည် `persistUnavailableState`/`isCombo` ကို တမင်တကာ လျစ်လျူရှုထားခြင်းသည် ပေါင်းစပ်ခေါ်ဆိုသူအား 429 သို့ သက်ရောက်သည်။ မော်ဒယ်တစ်ခုချင်းစီ လော့ခ်ချခြင်းသည် ဤနယ်ပယ်၏ အားနည်းသောပုံစံမဟုတ်ပါ၊ ၎င်းသည် မှားယွင်းသောယူနစ်ဖြစ်သည်- ၎င်းသည် ကုန်ဆုံးသွားသော IP အကြောင်းကို ဘာမှမပြောပါ၊ ထို့ကြောင့် ပေါင်းစပ်လည်ပတ်မှုတစ်ခုသည် အာမခံချက်ပါရှိမည်ဖြစ်သည်။
- **ပေါက်ဖော်ဘေးကင်း** : တာမီနယ် (banned/credits_exhausted) သို့မဟုတ် ပိုရှည်သော cooldown တွင်ရှိပြီးသား ပေါက်ဖော်ကို ဘယ်သောအခါမှ ထပ်မရေးပါ။
- **သီးသန့်ခွင့်ပြုစာရင်း** : `EGRESS_BUCKETED_LOCK_PROVIDERS` ကို ချဲ့ထွင်ခြင်းသည် တိကျပြတ်သားသော ပိုင်ရှင်ဆုံးဖြတ်ချက်တစ်ခုဖြစ်သည်။ ယေဘုယျဝိုင်ယာကြိုးများ (ပုံစံ #10334/#10419) မရှိပါ။ ပေါက်ဖော်မေးမြန်းချက်သည် ၎င်းကို SQL ပကတိအဖြစ် ထပ်လုပ်မည့်အစား အဆိုပါခွင့်ပြုစာရင်းကို စုစည်းထားသောကြောင့် ချဲ့ထွင်ခြင်းသည် တစ်ကြောင်းတည်းသောပြောင်းလဲမှုအဖြစ် ဆက်ရှိနေမည်ဖြစ်သည်။
- **Egress IP လည်ပတ်ခြင်း၊ လမ်းကြောင်းနှစ်ခုလုံး** : ရှာဖွေမှုဝင်းဒိုး (24 နာရီ) သည် egress-IP ကက်ရှ် TTL (5 မိနစ်) ထက် အဆပေါင်းများစွာ ပိုကျယ်သောကြောင့် "နောက်ဆုံးသိသော IP" သည် လက်ရှိအခြေအနေမဟုတ်ဘဲ သမိုင်းဖြစ်သည်။ ချိတ်ဆက်မှု၏ ပရောက်စီသည် ဝင်းဒိုးအတွင်း လှည့်နေပါက လော့ခ်ကျသွားနိုင်သည်။** လွမ်းတယ်** စစ်မှန်စွာမျှဝေထားသော IP (မှတ်တမ်းတင်ထားသော IP သည် အသစ်ဖြစ်ပြီး မကုန်ခန်းသေးသော) — နှင့် အချိုးကျစွာ ပြုလုပ်နိုင်သည်။** လှည့်ထွက်သွားတဲ့ ညီအကိုတစ်ယောက် အေးဆေးပဲ။** ကုန်ဆုံးသွားသော IP မှ ဒုတိယကိစ္စမှာ ပေါက်ဖော်၏ cooldown window တစ်ခုအတွက် ကုန်ကျစရိတ်၊ နှစ်ခုစလုံးသည် သမိုင်းကိုအခြေခံသော ရှာဖွေမှု၏ အကောင်းဆုံးကြိုးစားမှုကန့်သတ်ချက်များကို လက်ခံထားသည်။
- **ကုန်ကျစရိတ်** : `proxy_logs` ( `idx_pl_timestamp` မှတဆင့် window-filtered ) ကို 429 ကြိမ်နှုန်းဖြင့်သာ ကန့်သတ်ထားသော စကင်န်နှစ်ခု။ အညွှန်းအသစ်မရှိပါ (migration 134 YAGNI)။ အလယ်အလတ်အရွယ်အစား၏ အစစ်အမှန်လမ်းကြောင်း DB မိတ္တူပေါ်တွင် တိုင်းတာသည်။ high-throughput instance တစ်ခုသည် တူညီသောဝင်းဒိုးတွင် အချိုးကျ အတန်းပိုများကို ထိန်းထားသည်။

---

## အခြားသော ခံနိုင်ရည်ရှိမှု အင်္ဂါရပ်များ

- **လမ်းကြောင်းဗျူဟာ 22 ခု** (ဦးစားပေး၊ အလေးချိန်၊ အဝိုင်း-ရော်ဘင်၊ ဆက်စပ်-ထပ်ဆင့်ပို့မှု၊ ပထမအကြိမ် ဖြည့်စွက်မှု၊ [AUTO-COMBO.md](../routing/AUTO-COMBO.md) ၊ ကျပန်း၊ အသုံးအနည်းဆုံး၊ ကုန်ကျစရိတ်-အကောင်းဆုံးဖြစ်အောင်၊ ပြန်လည်သတ်မှတ်-သတိပြုမိ၊ ပြန်လည်သတ်မှတ်-ဝင်းဒိုး၊ သက်တမ်းကုန်-ပထမ၊ ခေါင်းခန်း၊ ခွဲတမ်း-အလေးချိန်၊ တင်းကျပ်သောကျပန်း၊ အော်တို၊ lkgp၊ ဆက်စပ်-ပိုကောင်းအောင်ပြုလုပ်ထားသော၊ j-optimized၊ —
- **သတိပြုမိသောလမ်းကြောင်းကို ပြန်လည်သတ်မှတ်ပါ။** (v3.8.0) — ခွဲတမ်းပြန်လည်သတ်မှတ်ချိန်ဖြင့် ချိတ်ဆက်မှုများကို ဦးစားပေးသည်။
- **နောက်ခံမုဒ် ပျက်ယွင်းခြင်း။** — တုံ့ပြန်မှု API `background: true` သတိပေးချက်နှင့် ထပ်တူပြုရန် ပျက်သွားသည်
- **ဒိုင်းနမစ်တူးလ် ကန့်သတ်ထောက်လှမ်းခြင်း။** တူးလ်ရေတွက်ကန့်သတ်ချက်များ ကျရောက်သောအခါ — ဝန်ဆောင်မှုပေးသူများကို ပိတ်သည်။
- **အရေးပေါ်အခြေအနေ** — `OMNIROUTE_EMERGENCY_FALLBACK` မှထိန်းချုပ်ထားသည်။ အော်ပရေတာများသည် ၎င်းကို ပြန်လည်စတင်ခြင်းမရှိဘဲ Feature Flags စာမျက်နှာမှ အစားထိုးနိုင်ပါသည်။ ပေါင်းစပ်ပစ်မှတ်များနှင့် အလိုအလျောက်စုံစမ်းစစ်ဆေးမှုများ (ဒက်ရှ်ဘုတ်အကောင့်စမ်းသပ်မှု၊ ပေါင်းစပ်မှုတိုက်ရိုက်စမ်းသပ်မှု၊ အကဲဖြတ်မှုများ) သည် ၎င်းကိုဘယ်တော့မှမယူပါ၊ ထို့ကြောင့် စမ်းသပ်မှုတစ်ခုသည် စမ်းသပ်ထားသည့်အကောင့်၏ကိုယ်ပိုင်အမှားကို အစီရင်ခံပါသည်။

---

## OmniRoute ကိုယ်တိုင်က လက်လှမ်းမမီနိုင်တဲ့အခါ

ဝန်ဆောင်မှုပေးသော circuit breaker၊ connection cooldown နှင့် model lockout များအားလုံးသည် gateway အတွင်းတွင် လုပ်ဆောင်ပါသည်။ အကယ်၍ client သည် gateway သို့မရောက်ရှိနိုင်ပါက ၎င်းသည် ချိတ်ဆက်မှုအမှားအယွင်းတစ်ခုဖြစ်လာသည်။ OmniRoute ထိုပျက်ကွက်မှုကို တားဆီး၍မရပါ။ ဖောက်သည်သည် ပြန်ကြိုးစားရန်ရှိမရှိနှင့် မည်သည့်မက်ဆေ့ချ်ကို ပြသရန် ဆုံးဖြတ်သည်။

OmniRoute မြန်ဆန်စွာ ပျက်ကွက်ပြီး အလိုအလျောက် client-side fallback ကို မပို့ဆောင်ပါ။ တံခါးပေါက်ကျနေချိန်တွင် ဝန်ဆောင်မှုပေးသူတစ်ဦးထံ တိုက်ရိုက်တောင်းဆိုမှုများ ပေးပို့ခြင်းသည် ဘတ်ဂျက်များ၊ အဓိကမူဝါဒများ၊ အစောင့်အကြပ်များနှင့် တောင်းဆိုချက်မှတ်တမ်းများကို ကျော်သွားမည်ဖြစ်ပြီး အသိပေးခြင်းမရှိဘဲ သုံးစွဲသူ၏ကိုယ်ပိုင်ဝန်ဆောင်မှုပေးသူအကောင့်ကို ငွေတောင်းခံမည်ဖြစ်သည်။ OmniRoute မပါဘဲ ကလိုင်းယင့်ကို အသုံးပြုရန်၊ ၎င်းကို ပြတ်သားစွာ ပြောင်းပါ-

- `omniroute config disconnect claude` (သို့မဟုတ် `codex`) သည် သုံးစွဲသူအား ၎င်း၏ကိုယ်ပိုင်ဝန်ဆောင်မှုပေးသူထံ ပြန်ညွှန်သည်။ ၎င်းသည် gateway ရပ်တန့်ခြင်းဖြင့် အလုပ်လုပ်သည်- ၎င်းသည် client ၏ configuration file ကိုသာ တည်းဖြတ်ပြီး `<DATA_DIR>/backups/<tool>/` တွင် အရန်များကို ပြန်သုံးသည်။
- `omniroute config reconnect claude` (သို့မဟုတ် `codex`) ချိတ်ဆက်ထားစဉ်တွင် သိမ်းဆည်းထားသည့် ဆက်တင်များဖြင့် client ကို OmniRoute သို့ ပြန်ညွှန်သည်။

- `GET /api/health` စစ်မှန်ကြောင်းအထောက်အထားမရှိဘဲ အသက်ရှင်မှုကို စစ်ဆေးသည်။
- ဒေတာဘေ့စ်က တုံ့ပြန်မှုရှိမရှိအပါအဝင်`GET /api/health/ping` သည် အဆင်သင့်စစ်ဆေးသည်။
- `GET /api/monitoring/health` စစ်မှန်သော ခေါ်ဆိုသူများအား ပိုမိုနက်ရှိုင်းသော ကျန်းမာရေး ခြုံငုံသုံးသပ်ချက် ပေးသည်။
- ကလိုင်းယင့်မစတင်မီ`omniroute launch <tool>` probes `/api/monitoring/health` ။ ၎င်းသည် ဒေသတွင်း တံခါးပေါက်ကို အလိုအလျောက် စတင်နိုင်သည်။ `--no-start` ဖြင့်၊ လက်လှမ်းမမီနိုင်သော gateway တစ်ခုသည် `GatewayUnreachable` နှင့် exit code `69` တွင် ရလဒ်ထွက်သည်။

ကလိုင်းယင့်တစ်ဦးကို OmniRoute မှ ချိတ်ဆက်မှုဖြတ်ရန်၊ [Revert client configuration ကို](../guides/UNINSTALL.md#revert-client-configuration) လိုက်နာပါ။

---

## အမှားရှာဖွေခြင်း

- Weighted combo သည် `503 all_targets_cooling_down` ကို ပြန်ပေးသည် (`Retry-After` သတ်မှတ်ထားပြီး၊ `diagnostics.excluded` က target တိုင်းကို `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` ဖြင့် စာရင်းပြသည်) → pool သည် configure လုပ်ပြီး ချိတ်ဆက်ပြီးဖြစ်ကာ၊ target တိုင်းကို resilience timer တစ်ခုခုကသာ ဖယ်ထုတ်ထားခြင်းဖြစ်သည်; `[COMBO] Weighted selection: every target excluded before dispatch — …` warning သည် အကြောင်းရင်းများနှင့် ကျန်ရှိနေသော seconds များကို ဖော်ပြသည်။ Combo တစ်ခုတည်းမှ လာသော `404 no_executable_targets` ဆိုလျှင် resilience timer ဘာမှ ပါဝင်ခြင်းမရှိဟု ဆိုလိုသည် (လည်ပတ်စရာအရာ မရှိခြင်း၊ သို့မဟုတ် account တိုင်းသည် availability probe ကို မအောင်မြင်ခြင်း)။ `targetResolution.ts` တွင် စုဆောင်းထားသော exclusions များကို အခြေခံ၍ `open-sse/services/combo/pinRecovery.ts` တွင် တည်ဆောက်ထားသည်။
- Provider တစ်ခုအတွက် key အားလုံး ကျော်ခံသွားပါက → circuit breaker အခြေအနေ **နှင့်** connection တစ်ခုချင်းစီ၏ `rateLimitedUntil`/`testStatus` နှစ်ခုလုံးကို စစ်ဆေးပါ။
- Reset window ပြီးနောက် provider ကို အမြဲတမ်း ဖယ်ထုတ်ထားပါက → `getStatus()`/`canExecute()` အစား raw `state` ကို ဖတ်နေသော code ဖြစ်နေခြင်းဖြစ်သည်။
- Key တစ်ခု ပျက်ကွက်ပြီး အခြားအရာများ အလုပ်လုပ်သင့်ပါက → circuit breaker အစား connection cooldown ကို ဦးစားပေးပါ။
- Model တစ်ခုသာ ပျက်ကွက်ပါက → connection cooldown အစား model lockout ကို ဦးစားပေးပါ။
- အခြေအနေသည် အလိုအလျောက် ပြန်လည်ကောင်းသင့်သော်လည်း မဖြစ်ပါက → အနာဂတ် timestamp ရှိမရှိ နှင့် သက်တမ်းကုန်ဆုံးသွားသော အခြေအနေကို refresh လုပ်ပေးသော read path ရှိမရှိ စစ်ဆေးပါ။ Permanent statuses များသည် manual ပြောင်းလဲမှုများ လိုအပ်သည်။

---

## အတည်ပြုထားသော မော်ဒယ် မရရှိနိုင်ပါ။

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ပုံသေအားဖြင့် ပိတ်ထားပြီး ပြန်လည်စတင်ခြင်းမရှိဘဲ ဖွင့်နိုင်သည်။ ၎င်းသည် ဆက်ရှိနေသော၊ သော့တစ်ခုတည်းသော OpenAI ချိတ်ဆက်မှုများနှင့် အတည်ပြုနိုင်သော အထက်စီးကြောင်းချတ်-ပြီးမြောက်မှု သို့မဟုတ် တုံ့ပြန်မှုအဆုံးမှတ်ဖြင့် တွဲဖက်အသုံးပြုနိုင်သည့် ချိတ်ဆက်မှုများနှင့် သက်ဆိုင်သည်။ တိကျပြတ်သားသော HTTP 404 သည် အထက်ပိုင်းသို့ ပေးပို့သည့် မော်ဒယ်အတိအကျကို ခွဲခြားသတ်မှတ်ရပါမည်။ 24 နာရီအတွင်း သီးခြားတောင်းဆိုချက်နှစ်ခုသည် ထိုချိတ်ဆက်မှု၊ ပြန်လည်ပြင်ဆင်မှု၊ အဆုံးမှတ်နှင့် မော်ဒယ်အတွက် ပျက်ကွက်ကြောင်း အတည်ပြုသည်။ ဒုတိယအကဲခတ်ပြီးနောက်ရက် 30 တွင်အတည်ပြုချက်သက်တမ်းကုန်ဆုံးသည်။ တူညီသောနယ်ပယ်အတွက် လက်ခံထားသော အောင်မြင်သောတုံ့ပြန်မှုသည် ၎င်းကိုရှင်းလင်းစေပြီး အထောက်အထား သို့မဟုတ် အဆုံးမှတ်ပြောင်းလဲမှုများသည် မွမ်းမံထားသောချိတ်ဆက်မှုကို အသစ်တဖန်ပြန်လည်ပြင်ဆင်မှုပေးပါသည်။ Probes များသည် မော်ဒယ်ကို စစ်ဆေးဆဲဖြစ်ပြီး ၎င်းတို့၏ ချို့ယွင်းချက်များသည် အတည်ပြုချက်အတွက် မပါဝင်နိုင်ပါ။

လမ်းကြောင်းပေးခြင်းသည် အတည်ပြုထားသော ပစ်မှတ်များကို ကျော်သွားကာ အခြားချိတ်ဆက်မှု သို့မဟုတ် ပေါင်းစပ်ပစ်မှတ်ကို ရွေးချယ်နိုင်ပါသေးသည်။ အတည်ပြုချက်မရှိခြင်းကြောင့် ပစ်မှတ်သည် အရည်အချင်းပြည့်မီခြင်းမရှိပါက၊ တိုက်ရိုက်ချတ်မှ `404 model_not_found` ပြန်လာမည်ဖြစ်သည်။ သက်တမ်းကုန်ဆုံးမှုသည် client-facing `Retry-After` ကို ဘယ်သောအခါမှ မပေးဆောင်ပါ။ Catalog မြင်နိုင်စွမ်းနှင့် သာမန် cooldown များကို သီးခြားစီ စီမံထားသည်။

<a id="runtime-state--agent-quick-reference"></a>

## Runtime အခြေအနေ — အေးဂျင့် အမြန်ကိုးကား

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) မှ verbatim ကို ရွှေ့ထားသောကြောင့် အေးဂျင့်လမ်းညွှန်သည် 40k ဆက်စပ်ဘတ်ဂျက်အောက်တွင် ရှိနေပါသည်။ ၎င်းသည် အထက်ဖော်ပြပါ ကဏ္ဍများ၏ ပေါင်းစည်းထားသော အေးဂျင့်မျက်နှာစာ မြင်ကွင်းဖြစ်သည်။ နံပါတ်တပ်ထားသော အပိုင်းများသည် ကိုးကားချက်အပြည့်အစုံ ကျန်ရှိနေပါသည်။

OmniRoute တွင် ဆက်စပ်သော်လည်း ထူးခြားသော ယာယီ-ပျက်ကွက်မှု ယန္တရား သုံးခုရှိသည်။ အမှားရှာလမ်းကြောင်း အပြုအမူကို အမှားရှာသည့်အခါ ၎င်းတို့၏ နယ်ပယ်ကို သီးခြားထားပါ။ တစ်ချက်ကြည့်လိုက်လျှင် မြေပုံအတွက် [3-layer resilience diagram](../diagrams/exported/resilience-3layers.svg) (source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) ကို ကြည့်ပါ။

### ပံ့ပိုးသူ Circuit Breaker

**အတိုင်းအတာ** : ဝန်ဆောင်မှုတစ်ခုလုံး၊ ဥပမာ `glm`၊ `openai`၊ `anthropic`။

**ရည်ရွယ်ချက်** : upstream/service အဆင့်တွင် ထပ်ခါတလဲလဲ ကျရှုံးနေသော ဝန်ဆောင်မှုပေးသူထံ အသွားအလာ ပို့ခြင်းကို ရပ်ပါ၊ ထို့ကြောင့် ကျန်းမာရေးနှင့် မညီညွတ်သော ဝန်ဆောင်မှုပေးသူတစ်ဦးသည် တောင်းဆိုမှုတိုင်းကို နှေးကွေးစေမည်မဟုတ်ပါ။

**အကောင်အထည်ဖော်ခြင်း။** :

- အခြေခံလူတန်းစား- `src/shared/utils/circuitBreaker.ts`
- ချတ် gate/execution ဝိုင်ယာကြိုးများ- `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtime အခြေအနေ API: `src/app/api/monitoring/health/route.ts`
- မျှဝေထားသောထုပ်ပိုးများ- `open-sse/services/accountFallback.ts`
- တည်ဆဲအခြေအနေဇယား- `domain_circuit_breakers`

**တိတ်** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: ပုံမှန်အသွားအလာကို ခွင့်ပြုထားသည်။
- `DEGRADED`: အစောပိုင်းသတိပေးထားသည့်တီးဝိုင်း — ကျရှုံးမှုများသည် ပျက်စီးခြင်းအဆင့်ကို ကျော်လွန်သွားသော်လည်း breaker threshold မရောက်သေးပါ။ ယာဉ်အသွားအလာ စီးဆင်းဆဲ၊ ဒက်ရှ်ဘုတ်များက သတိပေးချက်ကို ပြသသည်။ မှန်ကန်သောချိတ်ဆက်မှုစမ်းသပ်မှု သို့မဟုတ် ပျက်ကွက်မှုအသစ်မရှိသော တိတ်ဆိတ်သောဝင်းဒိုးသည် ၎င်းအား `CLOSED` သို့ ပြန်ပို့ပေးသည် (`docs/architecture/RESILIENCE_GUIDE.md` တွင် ဝင်းဒိုးပါရှိသည်)။
- `OPEN`: ဝန်ဆောင်မှုပေးသူကို ယာယီပိတ်ဆို့ထားသည်။ ခေါ်ဆိုသူများသည် ပံ့ပိုးပေးသူ-ဆားကစ်ဖွင့်ထားသော တုံ့ပြန်မှု သို့မဟုတ် ပေါင်းစပ်လမ်းကြောင်းကို အခြားပစ်မှတ်သို့ ကျော်သွားခြင်းဖြစ်သည်။
- `HALF_OPEN`: ပြန်လည်သတ်မှတ်ရန် အချိန်ကုန်သွားပြီ။ စုံစမ်းစစ်ဆေးရန် တောင်းဆိုမှုကို ခွင့်ပြုပါ။ အောင်မြင်မှုသည် ဘရိတ်ကိုပိတ်လိုက်သည်၊ ကျရှုံးမှုက ၎င်းကိုပြန်ဖွင့်သည်။

**ပုံသေ** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`၊ `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` မှတဆင့် `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` တွင် `src/sse/handlers/chatHelpers.ts`) ။ ဝန်ဆောင်မှုပေးသူ ဖြတ်ပိုင်းတခုလုံးသည် `circuitBreakerThreshold` / `circuitBreakerReset` ပေါ်တွင် အလုပ်လုပ်သည် ။

| ကိုယ်ရေးအကျဉ်း | မှာ ကျဆင်းပါတယ်။ | (`circuitBreakerThreshold`) တွင်ဖွင့်သည် | ပြန်လည်သတ်မှတ်ခြင်း (`circuitBreakerReset`) |
| ---------- | ------------: | ---------------------------------: | ------------------------------------: |
| OAuth      |           `5` |                                `8` |                                 `60s` |
| API သော့    |           `7` |                               `12` |                                 `30s` |

`local` ပရိုဖိုင် (`2` ကျရှုံးမှုများ / `15s`) သည် `PROVIDER_PROFILES` တွင်လည်း ရှိနေသည်၊ သို့သော် ၎င်းသည် breaker သို့ ကြိုးမတပ်ပါ- `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) သည် `oauth` သို့မဟုတ် `apikey` သာ လက်ခံပြီး `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) သည် ထိုနှစ်ခုအနက်မှ တစ်ခုကို ပြန်ပေးသည် (မှတ်ပုံတင်မထားသော ဝန်ဆောင်မှုပေးသူသည် `apikey` ဖြစ်သည်)။

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min ) နှင့် `providerCooldownMs` (5/10/1 min ) — OAuth/API key/local၊ အထက်တွင်ကဲ့သို့ တူညီသော အကြောင်းပြချက်ကြောင့် ဒေသတန်ဖိုးများ အားနည်းနေသဖြင့် ၎င်းတို့သည် စွမ်းအားကို ပေးပါသည်။** ကမ္ဘာလုံးဆိုင်ရာ ပံ့ပိုးပေးသူ Cooldown ရွေးချယ်မှု၏ ပြတင်းပေါက်တံခါး** (`PROVIDER_COOLDOWN_ENABLED`, default off ) — `open-sse/services/providerCooldownTracker.ts` တွင် ပံ့ပိုးပေးသူအဆင့် ဝင်ရောက်မှုကို `providerFailureWindowMs` အတွင်းရှိ `providerFailureThreshold` ကျရှုံးပြီးနောက် အအေးခံခြင်းအဖြစ်သာ ရေတွက်သည်၊ ထို့နောက် `providerCooldownMs` အတွက် အေးသွားသည် ။ ၎င်းတို့သည် NOT သည် live breaker ၏ thresholds — breaker အပြုအမူကို မျှော်လင့်ထား၍ ၎င်းတို့အား ချိန်ညှိခြင်းမပြုပါ။ ပုံသေတိုင်းသည် `OMNIROUTE_PROVIDER_BREAKER_*` နှင့် `OMNIROUTE_CIRCUIT_BREAKER_*` env vars များမှတဆင့် ကျော်လွှားနိုင်သည်; runtime-တိကျသောရည်ညွှန်းဇယားသည် `docs/architecture/RESILIENCE_GUIDE.md` တွင်နေထိုင်သည်။

ဝန်ဆောင်မှုပေးသူအဆင့် ချို့ယွင်းချက်အခြေအနေများကသာ ဝန်ဆောင်မှုပေးသူ ဖြတ်ပိုင်းသို့ သွားသင့်သည်-

```ts
(408, 500, 502, 503, 504);
```

`401`၊ `403`၊ သို့မဟုတ် `429` အများစုကဲ့သို့သော ပုံမှန် account/key/model အမှားများအတွက် ဝန်ဆောင်မှုပေးသူ ဘရိတ်ကာတစ်ခုလုံးကို မလည်ပတ်ပါနှင့်။ ၎င်းတို့သည် ချိတ်ဆက်မှု cooldown သို့မဟုတ် မော်ဒယ်လော့ခ်ချခြင်းမှ သက်ဆိုင်ပါသည်။ terminal provider/account အမှားတစ်ခုအဖြစ် မခွဲခြားထားပါက ယေဘူယျ API-သော့ဝန်ဆောင်မှုပေးသူ `403` ပြန်လည်ရယူနိုင်သင့်သည်။

breaker သည် ပျင်းရိသော ပြန်လည်ရယူခြင်းကို အသုံးပြုသည်၊ နောက်ခံအချိန်တိုင်းကိရိယာကို အသုံးပြုသည်။ `OPEN` သက်တမ်းကုန်သွားသောအခါ၊ `getStatus()`၊ `canExecute()`၊ နှင့် `getRetryAfterMs()` ကဲ့သို့သော ဖတ်ရှုမှုများကို `HALF_OPEN` သို့ ပြန်လည်စတင်စေသည်၊ ထို့ကြောင့် ဒက်ရှ်ဘုတ်များနှင့် ပေါင်းစပ်တည်ဆောက်သူများသည် သက်တမ်းကုန်နေသောဝန်ဆောင်မှုပေးသူအား ထာဝရမပါဝင်တော့ပါ။

### ချိတ်ဆက်မှု Cooldown

**အတိုင်းအတာ** : one provider connection/account/key.

**ရည်ရွယ်ချက်** : တူညီသောဝန်ဆောင်မှုပေးသူ၏ တောင်းဆိုမှုများကို ဆက်လက်ထမ်းဆောင်ရန် အခြားချိတ်ဆက်မှုများကို ခွင့်ပြုနေစဉ် မကောင်းတဲ့ key/account တစ်ခုကို ခေတ္တကျော်လိုက်ပါ။

**အကောင်အထည်ဖော်ခြင်း။** :

- Write/update လမ်းကြောင်း: `src/sse/services/auth.ts::markAccountUnavailable()`
- အကောင့် selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cooldown တွက်ချက်မှု- `open-sse/services/accountFallback.ts::checkFallbackError()`
- ဆက်တင်များ- `src/lib/resilience/settings.ts`

ဝန်ဆောင်မှုပေးသူချိတ်ဆက်မှုများတွင် အရေးကြီးသောအကွက်များ-

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

အကောင့်ရွေးချယ်နေစဉ်အတွင်း၊ ချိတ်ဆက်မှုကို ကျော်သွားသည်-

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns များသည်လည်း ပျင်းရိသည်- `rateLimitedUntil` သည် အတိတ်ဖြစ်သောအခါ၊ ချိတ်ဆက်မှုသည် အရည်အချင်းပြည့်မီလာပြန်သည်။ အောင်မြင်သောအသုံးပြုမှုတွင်၊ `clearAccountError()` `testStatus`၊ `rateLimitedUntil`၊ အမှားအယွင်းအကွက်များနှင့် `backoffLevel` ကို ရှင်းလင်းသည်။

ပုံသေချိတ်ဆက်မှု အအေးပေးစနစ်-

- OAuth အခြေခံ cooldown: `5s`။
- API-ကီးအခြေခံ အအေးခံစနစ်- `3s`
- API-key `429` အထက်စီးကြောင်းပြန်စမ်းခြင်း အရိပ်အမြွက်များ (`Retry-After`၊ ခေါင်းစီးများကို ပြန်လည်သတ်မှတ်ခြင်း သို့မဟုတ် ခွဲခြမ်းစိတ်ဖြာနိုင်သော ပြန်လည်သတ်မှတ်နိုင်သော စာသား) ကို နှစ်သက်သင့်သည်။
- ထပ်ခါတလဲလဲ ပြန်လည်ရယူနိုင်သော မအောင်မြင်မှုများသည် exponential backoff ကို အသုံးပြုသည်-

```ts
baseCooldownMs * 2 ** failureIndex;
```

မိုးကြိုးပစ်ခြင်း-နွားအစောင့်အကြပ်သည် တူညီသောချိတ်ဆက်မှုတွင် တစ်ပြိုင်နက်တည်း ချို့ယွင်းချက်များကို ထပ်ခါတလဲလဲ ချဲ့ထွင်ခြင်း သို့မဟုတ် `backoffLevel` နှစ်ဆတိုးခြင်းမှ ကာကွယ်ပေးသည်။

Terminal state များသည် cooldown များမဟုတ်ပါ။ `banned`, `expired` ( `EXPIRED_RETRY_MAX` မှတဆင့် N bounded ပြန်စမ်းပြီးနောက်မှသာ terminal ဖြစ်လာသည်) နှင့် `credits_exhausted` credentials/settings ပြောင်းလဲခြင်း သို့မဟုတ် အော်ပရေတာမှ ၎င်းတို့ကို ပြန်လည်သတ်မှတ်သည်အထိ မရရှိနိုင်စေရန် ရည်ရွယ်ပါသည်။ ယာယီအအေးခံအခြေအနေဖြင့် terminal state များကို မရေးပါနှင့်။

### မော်ဒယ်လော့ခ်ချခြင်း။

**အတိုင်းအတာ** : ပံ့ပိုးသူ + ချိတ်ဆက်မှု + မော်ဒယ်။

**ရည်ရွယ်ချက်** : မော်ဒယ်တစ်ခုသာ မရရှိနိုင်ပါ သို့မဟုတ် ထိုချိတ်ဆက်မှုအတွက် ခွဲတမ်းကန့်သတ်ထားသည့်အခါ ချိတ်ဆက်မှုတစ်ခုလုံးကို ပိတ်ခြင်းမှ ရှောင်ကြဉ်ပါ။

ဥပမာများ-

- `429` ပြန်လာသော မော်ဒယ်အလိုက် ခွဲတမ်းပေးသူများ။
- ပျောက်ဆုံးနေသောမော်ဒယ်တစ်ခုအတွက် `404` ပြည်တွင်းပံ့ပိုးပေးသူများ။
- ရွေးချယ်ထားသော Grok မုဒ်များကဲ့သို့သော ဝန်ဆောင်မှုပေးသူ-သတ်သတ်မှတ်မှတ် mode/model ခွင့်ပြုချက် ပျက်ကွက်မှုများ။

မော်ဒယ်လော့ခ်ချမှုသည် `open-sse/services/accountFallback.ts` တွင်နေထိုင်ပြီး တူညီသောချိတ်ဆက်မှုသည် အခြားမော်ဒယ်များကို ဆက်လက်လုပ်ဆောင်နိုင်စေပါသည်။

### အမှားရှာပြင်ခြင်းလမ်းညွှန်

- ဝန်ဆောင်မှုပေးသူအတွက် သော့များအားလုံးကို ကျော်သွားပါက၊ ဝန်ဆောင်မှုပေးသူ ဖြတ်ပိုင်းအခြေအနေနှင့် ချိတ်ဆက်မှုတစ်ခုစီ၏ `rateLimitedUntil`/`testStatus` နှစ်ခုလုံးကို စစ်ဆေးပါ။
- ပြန်လည်သတ်မှတ်သည့်ဝင်းဒိုးပြီးနောက် ဝန်ဆောင်မှုပေးသူတစ်ဦးမှ အပြီးအပိုင်ဖယ်ထုတ်ခံရပါက၊ `getStatus()`/`canExecute()` သုံးမည့်အစား ကုဒ်သည် `state` အကြမ်းဖတ်ခြင်းရှိမရှိ စစ်ဆေးပါ။
- ဝန်ဆောင်မှုပေးသူသော့တစ်ခုက မအောင်မြင်သော်လည်း အခြားသူများ အလုပ်ဖြစ်ပါက၊ ဝန်ဆောင်မှုပေးသူ breaker ထက် ချိတ်ဆက်မှု cooldown ကို ပိုနှစ်သက်သည်။
- မော်ဒယ်တစ်ခုတည်းသာ အဆင်မပြေပါက၊ ချိတ်ဆက်မှုအေးသွားခြင်းထက် မော်ဒယ်လော့ခ်ချခြင်းကို ပိုနှစ်သက်သည်။
- အခြေအနေတစ်ခုသည် မိမိကိုယ်မိမိ ပြန်လည်ကောင်းမွန်လာပါက၊ ၎င်းတွင် သက်တမ်းကုန်ဆုံးသွားသော အခြေအနေအား ပြန်လည်ဆန်းသစ်စေမည့် အနာဂတ် timestamp/reset နှင့် ဖတ်ရှုလမ်းကြောင်းတစ်ခု ရှိသင့်သည်။ အမြဲတမ်းအခြေအနေများသည် လူကိုယ်တိုင် အထောက်အထား သို့မဟုတ် ပြင်ဆင်သတ်မှတ်ပြောင်းလဲမှုများ လိုအပ်သည်။

---

## TLS Fingerprinting နှင့် Stealth

Provider အလိုက် stealth (JA3/JA4, CCH, obfuscation) ကို သီးခြားစီ မှတ်တမ်းတင်ထားပါသည် — `docs/security/STEALTH_GUIDE.md` ကို ကြည့်ပါ (git တွင်သာရှိပြီး `/docs` အတွင်းသို့ compile လုပ်မထားပါ)။

---

## ခံနိုင်ရည် စမ်းသပ်ခြင်း (Phase 8 · Block C)

Resilience logic အတွက် unit test များအပြင်၊ test သုံးခုက runtime ကို အစစ်အမှန် stress/ပျက်စီးမှုအခြေအနေများအောက်တွင် စမ်းသပ်ပါသည် (အားလုံးသည် integration/nightly ဖြစ်ပြီး — PR များကို block လုပ်ခြင်း မရှိပါ):

| Test        | ဘာကို စမ်းသပ်သနည်း                                                                                                                                                                                   | Run                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Fake-upstream node က အစစ်အမှန် latency/reset/timeout/503 ကို ထည့်သွင်းစမ်းသပ်ပြီး circuit breaker ဖွင့်ခြင်း/ပြန်လည်ကောင်းမွန်လာခြင်းနှင့် `checkFallbackError` က 503 ကို recoverable fallback အဖြစ် ခွဲခြားသတ်မှတ်မှုကို အတည်ပြုပါသည်။ | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` အောက်တွင် `createSSEStream` တစ်ခုလျှင် stream ခန ၅၀၀; heap သည် သတ်မှတ်ထားသော ceiling ကျော်လွန်ကြီးထွားလာပါက fail ဖြစ်ပါသည် (OOM guard #3069)။                                                       | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` သို့ ဆက်တိုက်ဝန်ပေါစေခြင်း; p95/error thresholds များ။                                                                                                                          | `k6 run tests/load/k6-soak.js` (nightly) |

`.github/workflows/nightly-resilience.yml` (cron + dispatch) မှ စီစဉ်ဆောင်ရွက်ပါသည်။ Default `test:integration` တွင် chaos နှင့် heap ကို ကိုယ်တိုင် skip လုပ်ပါသည် (`RUN_CHAOS_INT`/`--expose-gc` မပါဝင်ပါက)။

---

## ဆက်စပ်ကြည့်ရှုရန်

- [Architecture Guide](./ARCHITECTURE.md) — စနစ်တည်ဆောက်ပုံနှင့် အတွင်းပိုင်းဆိုင်ရာ အသေးစိတ်များ
- [အသုံးပြုသူလမ်းညွှန်](../guides/USER_GUIDE.md) — Provider များ၊ combo များ၊ CLI integration
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — အချက် ၁၆ ခု scoring၊ mode pack များ
