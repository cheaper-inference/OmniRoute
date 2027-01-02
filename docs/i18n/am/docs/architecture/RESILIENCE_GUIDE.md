# Resilience Guide (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ሦስት የተለያዩ ግን ተዛማጅ የመቋቋም ዘዴዎች አሉት። እያንዳንዳቸው የተለየ ወሰን እና ዓላማ አላቸው. የማዘዋወር ባህሪን በሚያስተካክሉበት ጊዜ ይለያዩዋቸው።

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ምንጭ [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **ኤንቪ-ቪኤስ-ዳሽቦርድ ቀዳሚነት ለማገገም መቀየሪያዎች።** የመርጦ የመግባት የመቋቋም ችሎታ ዘርን ከአካባቢው ይቀይራል — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) ብቻ ያቀርባል. ቡሊያን በ `resilienceSettings` ውስጥ ቀጠለ (ዳሽቦርድ →** ቅንብሮች → የመቋቋም** / `PATCH /api/resilience`፣ በ `key_value` ውስጥ የተከማቸ) በ env እሴት ላይ ያሸንፋል፡ መደበኛ ማድረግ (`toBoolean`፣ `src/lib/resilience/settings/normalize.ts`) አንድ ባለበት ጊዜ የተከማቸ ቡሊያንን ያቆያል። እንደዚህ ያለ env var ወደ `true` ማዋቀር ዳሽቦርዱ አስቀድሞ `false` ያስቀመጠበት ቦታ ላይ ስለዚህ ምንም ለውጥ የለውም — መቀያየሪያውን ወደ ውስጥ ገልብጡት** ቅንብሮች → የመቋቋም** (ወይም የተከማቸ መስኩን ያጽዱ) ይልቁንስ.

## 1. አቅራቢ የወረዳ ተላላፊ

**ወሰን፡** ሙሉ አቅራቢ (ለምሳሌ፣ `glm`፣ `openai`፣ `anthropic`)።

**ዓላማ፡-** በ upstream/service ደረጃ ላይ በተደጋጋሚ እየወደቀ ወደ አቅራቢው ትራፊክ መላክ ያቁሙ።

**ትግበራ፡**

- ዋና ክፍል `src/shared/utils/circuitBreaker.ts`
- ሽቦ: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- ሁኔታ API: `GET /api/monitoring/health`
- እንደገና አስጀምር API: `POST /api/resilience/reset`
- መጠቅለያዎች `open-sse/services/accountFallback.ts`
- DB ጠረጴዛ `domain_circuit_breakers`

**ግዛቶች፡**

- `CLOSED` — መደበኛ ትራፊክ ይፈቀዳል።
- `DEGRADED` — ትራፊክ አሁንም ተፈቅዷል፣ ነገር ግን ከፍ ያለ የአገልግሎት ሰጪ አለመሳካቶች እየተከታተሉ ነው። ወደ `CLOSED` በበቂ ስኬቶች፣ በትክክለኛ የግንኙነት ሙከራ ወይም ከረጅሙ `OPEN` ቆይታ በኋላ ለመጨረሻው የብልሽት አይነት (የ `cooldownByKind` እሴቱ፣ ሌላ `resetTimeout`፣ × `maxBackoffMultiplier`፣ ቢያንስ አንድ ማቀዝቀዣ) ያለ አዲስ ውድቀት ይመለሳል።
- `OPEN` — አቅራቢ ለጊዜው ታግዷል; ኮምቦ ማዞሪያ ይዘላል
- `HALF_OPEN` — ዳግም ማስጀመር ጊዜ አልፏል; የፍተሻ ጥያቄ ተፈቅዷል

**ሊዋቀሩ የሚችሉ ነባሪዎች (`open-sse/config/constants.ts`፣ በ Dashboard → Settings → Resilience ውስጥ ተጋልጧል)**

| ክፍል      | የተቀነሰ በ   | ይከፈታል።    | ጊዜው ያለፈበትን ዳግም አስጀምር |
| -------- | --------- | --------- | -------------------- |
| OAuth    | 5 ውድቀቶች   | 8 አለመሳካቶች | 60 ዎቹ                |
| ኤፒአይ-ቁልፍ | 7 አለመሳካቶች | 12 ውድቀቶች  | 30 ዎቹ                |

`degradationThreshold` አቅራቢው `DEGRADED` ሲገባ ይቆጣጠራል; `failureThreshold` ሲከፈት እና ሲዘለል ይቆጣጠራል። `PROVIDER_PROFILES.local` (2 አለመሳካቶች / 15s) በ `open-sse/config/constants.ts` ውስጥ ይገለጻል ግን** እስካሁን በገመድ አልተሰራም።** : `getProviderCategory()` የሚመለሰው `oauth` ወይም `apikey` ብቻ ነው፣ ስለዚህ የሀገር ውስጥ አቅራቢዎች OAuth ወይም API-key profile ይጠቀማሉ።

**የጉዞ ኮድ:** የአቅራቢ ደረጃ ሁኔታዎች `[408, 500, 502, 503, 504]` ብቻ። ለመለያ ደረጃ ስህተቶች NOT ጉዞን ያድርጉ (አብዛኛዎቹ 401/403/429 — የማቀዝቀዝ ወይም የመቆለፊያ ናቸው)።

**ሰነፍ ማገገም;** `OPEN` ሲያልቅ፣ `getStatus()`፣ `canExecute()`፣ `getRetryAfterMs()` አድስ ሁኔታ ወደ `HALF_OPEN`። ተመሳሳይ ንባቦች (እና ቀጣዩ ውድቀት) የቆየ `DEGRADED` ወደ `CLOSED` ይመለሳል። ምንም የጀርባ ሰዓት ቆጣሪ አያስፈልግም።

---

### መርጠው ይግቡ አለምአቀፍ አቅራቢ ማቀዝቀዝ (የመስኮት በር)

አራተኛ ፣** መርጦ መግባት** ንብርብር (`PROVIDER_COOLDOWN_ENABLED`፣ ነባሪ** ጠፍቷል** ) በ `open-sse/services/providerCooldownTracker.ts` ውስጥ ያልተሳኩ አቅራቢዎችን የጥያቄ አቋራጭ ማህደረ ትውስታን ይይዛል፣ በጥምረት ዒላማ አፈታት ተማክሮ ተከታታይ ጥምር ጥያቄዎች አሁን ያልተሳካውን አገልግሎት አቅራቢን እንደገና መጓዙን ያቆማሉ። የአቅራቢ ደረጃ ግቤቶች `PROVIDER_PROFILES` መስኮት በርን ያከብራሉ፡-

| መገለጫ    | ጉዞዎች በኋላ (`providerFailureThreshold`) | ውስጥ (`providerFailureWindowMs`) | ይበርዳል ለ (`providerCooldownMs`) |
| ------- | ------------------------------------: | ------------------------------: | -----------------------------: |
| OAuth   |                                  `10` |                         `15min` |                         `5min` |
| API ቁልፍ |                                  `15` |                         `30min` |                        `10min` |

አቅራቢው ከመነሻው በታች ነው።** አይደለም** እንደ ማቀዝቀዝ ይቆጠራል; ስኬት መስኮቱን ያጸዳል. በግንኙነት ደረጃ ግቤቶች (`provider:connectionId`) በምትኩ `minRetryCooldownMs → maxRetryCooldownMs` ከኋላ ያቆዩታል። ይሽራል `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. መመለሻ ጠባቂ `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. የግንኙነት ማቀዝቀዝ

**ወሰን፡** ነጠላ አቅራቢ connection/account/key.

**ዓላማ፡-** ለተመሳሳይ አቅራቢ ሌሎች ግንኙነቶች ማገልገል ሲቀጥሉ አንድ መጥፎ ቁልፍ ዝለል።

**ትግበራ፡**

- የማይገኝ ምልክት ያድርጉ `src/sse/services/auth.ts::markAccountUnavailable()`
- ምርጫ `getProviderCredentials*` በተመሳሳይ ፋይል ውስጥ
- ቀዝቀዝ ካልክ `open-sse/services/accountFallback.ts::checkFallbackError()`
- መቼቶች `src/lib/resilience/settings.ts`

**መስኮች በግንኙነት፡-**

- የማቀዝቀዝ ጊዜ እስኪያልፍ ድረስ `rateLimitedUntil` — የጊዜ ማህተም
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ገላጭ የኋላ ቆጣሪ

**ነባሪ ማቀዝቀዝ**

- OAuth መሠረት: 5s
- ኤፒአይ-ቁልፍ መሰረት፡ 3s
- ኤፒአይ-ቁልፍ 429፡ የላይኛውን `Retry-After` /reset headers/parseable ጽሑፍን ዳግም ማስጀመር ይመርጣል
- የኋላ ኋላ `baseCooldownMs * 2 ** failureIndex`

**በአቅራቢው መዘግየትን እንደገና ይሞክሩ።** የአቅራቢው ዝርዝር ገጽ ሀ** መዘግየትን እንደገና ይሞክሩ** ይምረጡ (ራስ-ሰር ፣ 15 ሴ እስከ 1 ሰ)። `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` ይቆጥባል (1-21600፣ በ `PATCH /api/resilience` በኩል)። የፍጥነት-ገደብ ስህተት ምንም ወደላይ የድጋሚ ሙከራ ፍንጭ ሳይሰጥ ሲቀር፣ እሴቱ የተመጠነውን የአቅራቢውን የኋላ ቀረጻ ይተካ እና `backoffLevel` ወደ 0 (`open-sse/services/rotationConfig.ts::overrideFor`) ዳግም ያስጀምራል። ቅድም ለተመን-የተገደበ ስህተት፣ መጀመሪያ ከፍተኛው፡ ወደላይ ዳግም ሞክር ፍንጭ፣ ከዚያ በግንኙነት `providerSpecificData.rotationOverrides.rateLimitResetSeconds`፣ ከዚያ በአቅራቢው ድጋሚ ሞክር መዘግየት፣ ከዚያ env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`፣ ከዚያ የተመጠነው ወደኋላ ጠፍቷል። መስኩን በራስ-ሰር ያስወግዳል። የፍጥነት-ገደቡን ምክንያት ብቻ ነው የሚነካው፣ በጭራሽ የማይቋረጡ ግዛቶች።

**የውስጥ `Retry-After` ጣሪያ በአንድ አቅራቢ።** አማራጭ `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (ኢንቲጀር፣ 1–2592000፣ `PATCH /api/resilience`፣ ባዶ በነባሪ) ከላይኛው ዥረት `Retry-After` ራስጌ የሚመጣውን የ NEW ውስጣዊ መጠበቅን ይገድባል፡ የ connection/model ቀዝቀዝ በ `checkFallbackError()`፣ የውስጥ ጥበቃው በዥረት እና በማይተላለፉ የስህተት መንገዶች (`internalRetryAfterMs`) የተነበበ፣ የቁልፉ ጤና ባለበት ይበርዳል እና Codex መዞርን ያቆማል። ወደ ውጤታማ መገለጫ እንደ `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) ይፈታል። ደንቦች፡-

- ቅንብሩ ከተቀመጠ በኋላ የተፈጠሩ መጠበቅ ብቻ ተዘግቷል; ቀደም ሲል የተከማቹ ማቀዝቀዣዎች በመጀመሪያ ጊዜያቸው ያበቃል።
- ከጣሪያው ስብስብ ጋር፣ `Retry-After` በጥብቅ ይነበባል፡ አዎንታዊ ሙሉ ሴኮንዶች ወይም የወደፊት HTTP ቀን። `60junk`, `-1`, `0`, `1.5` እና ጊዜው ያለፈባቸው ቀናት ይጣላሉ እና ልክ የሆነ `X-RateLimit-Reset` ከዋናው ቆይታ ጋር አሁንም ይሠራል (በፍፁም አይገለበጥም)።
- ግልጽ የሆነ ደንብ ማቀዝቀዝ፣ ዕለታዊ (TPD)፣ ሳምንታዊ እና የክፍለ-ጊዜ ኮታ መንገዶች፣ የሰውነት/`RetryInfo` ፍንጮች እና ሰው ሰራሽ መግቢያ በር መልሶ መግለጽ የየራሳቸውን የጊዜ ገደብ ይጠብቃሉ።
- ለደንበኞች የተመለሰው `Retry-After` ዋጋ ያለውም ሆነ ያለ እሴት በዥረት እና በዥረት በማይተላለፉ ስህተቶች በዚህ ቅንብር አልተካተተም፡ ወደ ላይ እንደተላከ ይቆያል፣ ለ `CLIENT_RETRY_AFTER_MAX_SECONDS` ብቻ ተገዢ ነው።
- ዋጋ የሌለው አቅራቢ የቀደመውን ባህሪ በትክክል ይጠብቃል። የባህሪ ባንዲራ የለም።

**ፀረ-ነጎድጓድ-የመንጋ ጠባቂ;** ተጓዳኝ ውድቀቶችን ከመጠን በላይ ቅዝቃዜን ወይም ድርብ መጨመርን ይከላከላል `backoffLevel`.

**የተመጣጠነ-ገደብ 429 ከኋላ ያለውን መሰላል አይወጡም።** `429` ሰውነቱ የኮንፈረንስ ገደብ ("በጣም ብዙ በተመሳሳይ ጊዜ የሚጠየቁ ጥያቄዎች"፣"concurrency limit"፣ "ትይዩ የጥያቄ ገደብ"፣ GLM `并发数过高`) ማለት መለያው ጤናማ ቢሆንም ስራ የበዛበት ነው። `checkFallbackError()` ምክንያቱን ይመልሳል `concurrency_limited`: ወደ ቀጣዩ ግኑኝነት አሁኑኑ አልተሳካም ፣ ይህንን ለቋሚ `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ወይም ለላይኛው ዥረት እንደገና ይሞክሩ ፍንጭ ያቀዘቅዙ ፣ `backoffLevel` እንዳይቀየር ያቆዩ እና `skipProviderBreaker` ያዘጋጁ። ግልጽ የሆነ የኮታ አካል አሁንም ያሸንፋል፣ ስለዚህ ከኮታ ስርዓተ-ጥለት ጋር የሚዛመድ አካል የኮታ ብይን ሆኖ ይቆያል። ማወቂያ `looksLikeConcurrencyLimit()` በ `src/shared/utils/classify429.ts`; ፍርድ `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (የአጥፊው `FailureKind`) አልተለወጠም እና አሁንም ለእነዚህ አካላት `rate_limit` ያነባል።

**የዥረት ይዘት መሸጫዎች መለያውን አያቀዘቅዙም።** የይዘት-ድንጋዩ ጠባቂ (`open-sse/utils/streamHandler.ts`) በጊዜው ምንም የሞዴል ውፅዓት ያልላከውን ዥረት ሲሰጥ፣ `markAccountUnavailable()` በግንኙነቱ ላይ ስህተቱን ይመዘግባል ነገር ግን ምንም ማቀዝቀዣ አላስቀመጠም፡ ድንኳኑ የዚያ ጥያቄ ነው፣ ብዙ ጊዜ የረጅም ጊዜ የማመዛዘን ለውጥ ገና ምንም ውጤት የለም። ኦፕሬተሮች በ `resilienceSettings.streamStallCooldown.enabled` (ነባሪ `false`) መርጠው መግባት ይችላሉ።

**ለ `p2c` መለያ ምርጫ የመርጦ መግቢያ መዘግየት ምልክት።** እያንዳንዱ የተላከ ሙከራ ጊዜውን-ወደ-መጀመሪያ-ባይት እና ውጤቱን በእያንዳንዱ ግንኙነት (እና በግንኙነት + ሞዴል) በማስታወሻ ውስጥ በሚሽከረከር መስኮት ውስጥ ይመዘግባል-የመጨረሻዎቹ 20 ናሙናዎች በ 15 ደቂቃዎች ውስጥ (`open-sse/services/connectionLatencyTracker.ts`፣ ከ `safeLogEvents()` በ `src/sse/handlers/chatHelpers.ts` ተመዝግቧል)። `resilienceSettings.p2cLatency.weight` `0` በላይ ሲሆን (ከ0-20፣ ነባሪ `0` = ጠፍቷል) `compareP2CConnections()` በ `src/sse/services/auth.ts` ውስጥ ለእያንዳንዱ ጥንድ እጩ እስከ `weight` ነጥብ ይጨምራል። ግማሹ ከላቲነት የሚመጣው ለፈጣኑ እጩ ሬሾ ነው (ሁለት ጊዜ ቀርፋፋ ሙሉውን ግማሽ ይወስዳል) እና ግማሹ ከጥቅልል ስህተት መጠን። ቃሉ ተፈጻሚ የሚሆነው ሁለቱም እጩዎች ቢያንስ 3 ናሙናዎች ሲኖራቸው ብቻ ነው፣ ስለዚህ አዲስ ሂሳቦች አይቀጡም እና ጣሪያው ከኮታ ከተከለከለው እና በኮታ ከተሟጠጠ ቅጣቶች በታች ይቆያል። ያ ደንብ ማለት ዘገምተኛ መለያ ሞክሮ ከማያውቀው ጋር ያለውን ትስስር ያቆያል፣ ስለዚህ ያልተሞከረው የመጀመሪያ ናሙናዎችን በጭራሽ አያገኝም። `p2cLatency.oneSidedFloorMs` (ከ0-600000፣ ነባሪ `0` = ጠፍቷል) ወደ አንድ-ጎን ንጽጽር መርጧል፡ አንድ እጩ ብቻ 3 ናሙናዎች ሲኖረው፣ አማካይ TTFB ከወለሉ በላይ ከሆነ፣ ከወለሉ ላይ የሚለካ ከሆነ (ወለሉ ሁለት ጊዜ ሙሉውን ግማሽ ይወስዳል) እና የስህተት መጠኑ ግማሽ ከሆነ የቆይታ ጊዜ ቅጣት ይወስዳል። ያልተሞከረው እጩ ፈጽሞ አይቀጣም. ምንም የራሱ ወረዳ አይጨምርም፡ ያልተሳኩ ሂሳቦች አሁንም የሚስተናገዱት በማቀዝቀዝ፣ በመቆለፍ እና በሰባሪ ንብርብሮች ነው። ባለ አንድ ጎን ወለል ለመጨመር በ `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ወይም `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ያዘጋጁት።

**የማመዛዘን ፍሬሞች የይዘት-ስቶል በጀትን እንደገና ያስጀምራሉ።** የማመዛዘን ሞዴል ለመጀመሪያ ጊዜ ከሚታየው ማስመሰያው በፊት ለደቂቃዎች ማሰብ ይችላል Claude የአስተሳሰብ ፅሁፋቸው ባዶ ሊሆን የሚችል `thinking_delta` ፍሬሞችን ያሰራጫል፣ እና Responses API አንድ የማመካኛ ንጥል ነገርን በሌላ ያሰራጫል። `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) እነዚህን ፍሬሞች ያውቃል፣ እና ጠባቂው ተራውን ከመሰረዝ ይልቅ በእያንዳንዱ ላይ በጀቱን እንደገና ይጀምራል። እነሱ አሁንም የሞዴል ውፅዓት አይደሉም፣ ስለዚህ በምክንያት ብቻ የሚያልቅ ተራ አሁንም ባዶ እንደሆነ ይነገራል፣ እናም ማመዛዘን አቁሞ የልብ ምት ብቻ የሚልክ ተራ ጠባቂውን ያናግራል።

የ Kiro ሁለትዮሽ `reasoningContentEvent` ክፈፎች ባዶ ያልሆነ ፊርማ ይህንን የማመዛዘን እንቅስቃሴ በአስፈፃሚው በኩል እንደ ባዶ `reasoning_content` ዴልታ ይጠብቃል። ፊርማው አልተላለፈም. ዲበ ውሂብ፣ ያልተሟሉ ክፈፎች እና ባዶ ፊርማዎች የይዘቱን በጀት ዳግም አያስጀምሩትም፤ ገለልተኛው የንቁ-ዥረት ጊዜ ማብቂያ እና የደንበኛ መሰረዝ አሁንም ይተገበራል (`open-sse/executors/kiro/reasoning.ts`)።

**የተርሚናል ግዛቶች (NOT cooldowns)፡-**

- `banned` — በተከለከለ-ቁልፍ ቃል የተዘጋጀ/የመለያ-እገዳ ፈልጎ ማግኘት ( [BAN_DETECTION](../security/BAN_DETECTION.md) ይመልከቱ)። ወደላይ በጥያቄ ውድቀቶች (`request_rejected`፣ ለምሳሌ Anthropic OAuth 403 "መጠየቅ አይፈቀድም") በፍፁም አላስቀመጠውም፡ በአንድ ግንኙነት እና ሞዴል ይቆጠራሉ እና ሞዴሉን ከዙሪያ ያወጡት በማደግ ላይ ያለ ማቀዝቀዣ በ `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ሰ)፣ ወይም ምንም ሞዴል በማይታወቅበት ጊዜ ግንኙነቱን ያቀዘቅዙ — `open-sse/services/requestRejectedStreak.ts`
- `expired` (ከታሰሩ በኋላ ወደ ተርሚናል የሚሸጋገር — `EXPIRED_RETRY_MAX = 3` በትርጉም የኋላ ኋላ — ስለዚህ አላፊ OAuth ስህተቶች መለያው በቋሚነት ከመጥፋቱ በፊት እራስን መፈወስ ይችላል)
- `credits_exhausted`

እነዚህ ምስክርነቶች እስኪቀየሩ ወይም ኦፕሬተር ዳግም እስኪያዘጋጃቸው ድረስ ይቆያሉ። የተርሚናል ግዛቶችን ጊዜያዊ የማቀዝቀዝ ሁኔታን አይፃፉ።

**ሰነፍ ማገገም;** `rateLimitedUntil` ሲያልፍ ግንኙነቱ እንደገና ብቁ ይሆናል። በተሳካ አጠቃቀም ላይ፣ `clearAccountError()` ሁሉንም የስህተት መስኮች ያጸዳል።

### በግንኙነት የማቀዝቀዝ መርጦ መውጣት (`disableCooling`፣ #2997)

`providerSpecificData.disableCooling === true` ግንኙነቱን በእያንዳንዱ ጊዜያዊ አለመሳካት እንዲሰራ ያደርገዋል። ስህተቱ አሁንም ተመዝግቧል (`lastError`፣ `errorCode`)፣ ግን፡-

- የማያቋርጥ ቅዝቃዜ በጭራሽ አይጣበቅም: `buildMergedConnectionUpdate()` በ `src/lib/db/providers.ts` የወደፊት `rateLimitedUntil`, አላፊ `testStatus` (`unavailable` / `rate_limited`) እና `backoffLevel` በ `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), የትኛውም ጸሃፊ ያዘጋጃቸዋል; `setConnectionRateLimitUntil()` ምንም-op ነው;
- ባንዲራውን ማንቃት ቀድሞ የነበረውን ነገር ያጸዳል፣ እና `clearCoolingForOptedOutConnections()` በሚነሳበት ጊዜ እንደዚህ ያሉ ረድፎችን ያጸዳል።
- የሞዴል መቆለፊያዎች (`lockModel`፣ `lockExactModel`፣ `recordModelLockoutFailure`፣ `isModelLocked`) ፣ Codex ልጅ (codex/spark) ማቀዝቀዣዎች ፣ በግንኙነት ላይ ያለው የወረዳ ቆራጭ ፣ ኮምቦ በግንኙነት ማቀዝቀዣ መከታተያ ፣ የመለያ ሴማፎር ብሎክ እና የፍጥነት ገደብ አስተዳዳሪ ወደላይ የሚሄደው `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`፣ 2s cache) ማንበብ ላፍታ ያቆማል።

የተርሚናል ግዛቶች (`banned`, `expired`, `credits_exhausted`, `deactivated`) አሁንም ግንኙነቱን ያውጡታል, እና Claude "ተጨማሪ አጠቃቀምን አግድ" የወጪ ጠባቂ (`lastErrorSource: "extra_usage"`), እሱም ከማቀዝቀዝ ይልቅ ኦፕሬተር ፖሊሲ ነው. አቅራቢ-ሰፊ ስልቶች (የአቅራቢ ወረዳ ተላላፊ፣ የአቅራቢው ማቀዝቀዣ መስኮት) ምንም አይነኩም።

### Claude OAuth የአጠቃቀም ግድግዳ፡ ዝቅተኛ ቅድሚያ የሚሰጠው ሌይን + የክፍለ-ጊዜ ገደብ ዳግም ማስጀመር

**ወሰን፡** አንድ Claude የደንበኝነት ምዝገባ (OAuth) ግንኙነት። ሁለቱም ባህሪያት ናቸው።** በግንኙነት መርጠው ይግቡ** (ግንኙነቱን ያርትዑ → Claude ክፍል → `lowPriorityMode` / `autoLimitReset` በ `providerSpecificData` ውስጥ፣ ሁለቱም ነባሪ ጠፍቷል) እና የመስታወት Claude Code's `/low-priority` እና `/limit-reset` ትዕዛዞችን (የሽቦ ውል ከ Claude Code 2.1.263 የተወሰደ)።

**ትግበራ፡**

- የስቴት ማሽን + ምላሽ ምደባ: `open-sse/services/claudeLowPriority.ts`
- status/claim ደንበኛን ዳግም ያስጀምሩ `open-sse/services/claudeLimitReset.ts`
- አስፈፃሚ መንጠቆ (ራስጌ መርፌ + ተመሳሳይ-መለያ እንደገና ይሞክሩ): `open-sse/executors/base.ts::execute()`
- መርጦ የመግባት ጽናት `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ቀስቅሴ፡** የ5-ሰዓት አጠቃቀሙ ግድግዳ — a `429` የራስጌዎቹ `anthropic-ratelimit-unified-status: rejected` ይይዛሉ እና መለያው ብቁ ሲሆን `anthropic-ratelimit-unified-slow-offer: treatment`. ከዚያ በፊት ምንም ነገር አልተላከም 429; አንድ ፍንዳታ 429 ያለ የተዋሃዱ ራስጌዎች በተለመደው የማቀዝቀዝ መንገድ ያልፋል።

**ዝቅተኛ ቅድሚያ የሚሰጠው መስመር** (`lowPriorityMode`):

- በግድግዳው ላይ 429 አስፈፃሚው ቅናሹን ይቀበላል እና ወዲያውኑ እንደገና ይሞክራል** ተመሳሳይ** መለያ ከ `anthropic-usage-limit: slow` ጋር; እስከታወጀው `anthropic-ratelimit-unified-reset` (+ 60s ጸጋ) ድረስ መስመሩ ንቁ ሆኖ ይቆያል እና በዚያ መስኮት ውስጥ ያለው ማንኛውም ጥያቄ ራስጌውን ይይዛል። የተጠለፈው 429 በጭራሽ `handleChatCore` አይደርስም, ስለዚህ ግንኙነቱ ነው** አይደለም** ማቀዝቀዣ ውስጥ ያስቀምጡ እና አይሽከረከርም.
- `anthropic-ratelimit-unified-slow-status` በኋለኞቹ ምላሾች `active` / `not_needed` ሌይኑን ይጠብቁ; `slot_busy` (429) ወይም አንድ `529` የአገልጋዩን `anthropic-ratelimit-unified-slow-retry-after` ይጠብቁ (ነባሪ 20ዎች፣ ክላምፕ 5–600s፣ ± 30% jitter) እና እንደገና ይሞክሩ፣ በ `anthropic-ratelimit-unified-slow-max-wait` የታሰረ (ነባሪ 20 ደቂቃ፣ ክላፕ 1 ደቂቃ – 6 ሰ) ሌይኑ ካለቀ እና አሪፍ 10 ደቂቃ — ። ጥበቃው ከጥያቄው በራሱ የላይ-ጅምር ጅምር ጊዜ በቀረው (`resolveFetchStartTimeout`፣ 10 ደቂቃ በነባሪ) 5 ሰ ህዳግ ሲቀነስ ተዘግቷል፡ ያኔ ከሌለ የ20 ደቂቃ ነባሪው ከፍተኛ ጥበቃ ከጥያቄው ያልፋል እና + በመጠባበቅ ላይ ይቋረጣል፣ ከጸጋው `max_wait` አሪፍ ይልቅ `TimeoutError` ይሸፍናል።
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`፣ 5h-window rollover፣ ወይም `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (በማንኛውም ሁኔታ ላይ እንደ `extra_usage` ያበቃል፣ ምክንያቱም የተከፈለ ኦቬጅ አሁን ግድግዳውን ስለሚሸፍን) ሌይኑን ጨርስ; ከዚያም ምላሹ ወደ መደበኛው የመቀዝቀዣ መንገድ ይፈስሳል. `budget_exhausted` የታወጀው የበጀት ዳግም ማስጀመር (≤ 8 ቀናት) ድረስ ይታወሳል ።
- የግድግዳው ፍተሻ የሚካሄደው ፈፃሚው በራሱ በ400 የሚነዳ የውስጠ-ሙከራ ሙከራ (በአውድ ማረም፣ thinking/effort clamps፣ param auto-learn) ከሆነ በኋላ ነው፣ ስለዚህ ግድግዳ 429 በአንደኛው ላይ ብቻ ያለው ግድግዳ ወደ ማቀዝቀዣው መንገድ ከመድረስ ይልቅ ይቋረጣል።
- ግዛት በእያንዳንዱ ግንኙነት ማህደረ ትውስታ ነው (ዳግም ማስጀመር እንደገና ለመቀበል አንድ ተጨማሪ ግድግዳ 429 ያስከፍላል)።

**የክፍለ-ጊዜ ገደብ ዳግም ማስጀመር** (`autoLimitReset`፣ ሁለቱም ሲበሩ ከመስመሩ በፊት ሞክረዋል)

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` እገዳ; መቼ `arm: "reset"` እና `available: true`፣ `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ከ `{ "program": "juniper_tide" }` ጋር (ድርጅት UUID ከ `providerSpecificData.organizationUUID`፣ bootstrap fallback)።
- `result: reset|not_limited` → ጥያቄው በሙሉ ፍጥነት እንደገና ይሞከራል (የዘገየ ራስጌ የለም)። `already_used` / `not_offered` memoise `next_available_at` (ነባሪ አንድ ሳምንት); ማንኛውም ውድቀት ከ 15 ደቂቃዎች ወደኋላ ይመለሳል. ዳግም ማስጀመር በሳምንት አንድ ጊዜ ነው እና አሁንም ወደ ሳምንታዊ ገደቡ ይቆጠራል።

የመመለሻ ጠባቂዎች `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### የባንክ ዳግም ማስጀመሪያዎችን በራስ ሰር ያመልክቱ

**ወሰን፡** Codex እና Claude የደንበኝነት ምዝገባ (OAuth) ግንኙነቶች.** መርጠው ይግቡ** የ `bankedResetAutoApply` ቅንብር ጠፍቷል እና በነባሪ በ `dry-run` ሁነታ (ቅንጅቶች → AI → በራስ ሰር የባንክ ዳግም ማስጀመሪያዎችን ይተግብሩ)።

**ዓላማ፡-** አንድ ኦፕሬተር በአቅራቢ ገደቦች ገጽ ላይ "ቤዛ"ን እንዲጫኑ ከመጠበቅ ይልቅ አንድ አካውንት የአጠቃቀም ግድግዳ ሲመታ በራሳቸው የባንክ ዳግም ማስጀመሪያዎችን ያሳልፉ።

| የብድር ዓይነት (`creditTypes`) | ምን ተቤዠ                                  | የት እንደሚሮጥ                      |
| ------------------------- | --------------------------------------- | ------------------------------ |
| `codexCredits`            | Codex ክሬዲቶችን ዳግም ማስጀመር                  | የጀርባ ሥራ, በየ 60 ዎቹ              |
| `claudeCredits`           | Claude የባንክ ድጎማዎች (`GRANT` ክሬዲት)        | የጀርባ ሥራ, በየ 60 ዎቹ              |
| `claudeSessionReset`      | Claude ሳምንታዊ ክፍለ ጊዜ-ገደብ ዳግም ማስጀመር (ከላይ) | የጥያቄ ዱካ፣ በየመለያ መቀያየር ባለበት መመሪያ |

**ትግበራ፡**

- ንፁህ ውሳኔ (ለሁለቱም ዱካዎች አንድ ደንብ ተቀምጧል): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- የበስተጀርባ ስራ `src/lib/services/bankedResetAutoApply.ts` (በ `src/instrumentation-node.ts` የተጀመረ)
- Claude ጥያቄ-መንገድ በር `src/lib/usage/claudeSessionResetPolicy.ts`፣ በ `setClaudeLimitResetPolicy()` በኩል የተመዘገበ በ `open-sse/services/claudeLimitReset.ts`
- ታሪክ፣ ካፕ እና የድር መንጠቆ `src/lib/usage/bankedResetAudit.ts`
- ታሪክ API: `GET /api/settings/banked-reset-auto/history?limit=50` (አስተዳደር auth)

**የውሳኔ ቅደም ተከተል** (የመጀመሪያው ያልተሳካ ህግ የተመዘገበው ምክንያት ነው)

1. ባህሪ ጠፍቷል፣ የክሬዲት አይነት ጠፍቷል፣ ወይም መለያ ወሰን የለውም (`accountScope` `all` / `selected` እና በእያንዳንዱ መለያ `connections` ካርታ)።
2. ከአማራጭ UTC መርሐግብር ውጪ (`startHourUtc` > `endHourUtc` እኩለ ሌሊት ያቋርጣል)።
3. ካለፉት 24 ሰአታት በላይ ይዘጋሉ `maxPerAccountPerDay` (1)፣ `maxPerDay` (3) እና `minSpacingMinutes` (30) በማንኛውም ሁለት ቤዛዎች መካከል።
4. ቀስቅሴ፡- በግድግዳ የተሸፈነ `session` ወይም `weekly` መስኮት (ከ `getQuotaWindowStatus().reachedThreshold` ሳይሆን `isAccountQuotaExhausted()` ሳይሆን እያንዳንዱ የወጣበት ሒሳብ ሪፖርት ያደርጋል) ወይም በ `expiringCreditHours` (24) ውስጥ የሚያልፍ ክሬዲት ቢያንስ `expiringCreditMinUsedPercent` (50) በተጠቀመ መለያ ላይ።
5. የተፈጥሮ-ዳግም ማስጀመሪያ ዘብ፡ ግድግዳው ላይ ያለው የ5-ሰዓት መስኮት በ `sessionResetGuardMinutes` (90) ውስጥ እንደገና ሲጀመር ወይም `weeklyResetGuardHours` (12) ውስጥ ያለው ሳምንታዊ መስኮት እንደገና ሲጀመር ይዝለሉ።
6. ሳምንታዊ ፎቅ፡ ሳምንታዊ ቀሪው `weeklyFloorPercent` (10) በታች ከሆነ የ5-ሰዓት ዳግም ማስጀመር ይዝለሉ።
7. `last-resort` ሁነታ፡ ሌላኛው ውስጠ-ወሰን መለያ በሁለቱም መስኮቶች ላይ ቢያንስ `poolHeadroomPercent` (10) ሲቀረው ይዝለሉ። ጊዜው ያለፈበት-የክሬዲት ቀስቅሴዎች ይህንን ያልፋሉ።
8. `dry-run` አንድ ረድፍ ይመዘግባል እና ምንም አይዋጅም; `last-resort` እና `eager` ይዋጁ።

የጎደለ የኮታ ውሂብ መቤዠትን በጭራሽ አይከፍትም፡ ያልታወቀ ዳግም ማስጀመሪያ ጊዜ ወይም ሳምንታዊ አጠቃቀም መዝለሎች።

**Claude ክፍለ ጊዜ ዳግም ማስጀመር** ባህሪው ጠፍቶ ወይም `claudeSessionReset` ሲጠፋ፣ በየመለያ `autoLimitReset` መቀያየር ልክ እንደበፊቱ ይወስናል። ከሁለቱም ጋር፣ ባህሪው በየመለያ መቀያየሪያዎችን ይተካዋል፡- ውስጠ-ወሰን መለያ ፖሊሲው ሲፈቅድ ብቻ ነው ሊጠይቅ የሚችለው፣ እና በ `dry-run` ሁነታ ምንም አይነት የይገባኛል ጥያቄ የለም።

**ደህንነት፡** ስራው ቢበዛ በቲኬት አንድ ክሬዲት ያስወጣል፣ ክሬዲቶችን ከመዘርዘሩ በፊት ይወስናል (የተዘለለ መለያ በጭራሽ አልተዘረዘረም)፣ idempotency ቁልፎች `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ይጠቀማል እና ከተሳካ ዝርዝር ወይም ማስመለስ በኋላ ለ1 ሰአታት የጠፋ ሂሳብ ይደግፋል። እያንዳንዱ ቤዛ, ውድቀት እና የደረቅ አሂድ ውሳኔ ወደ `audit_log` (`action: "bankedReset.redeem"`, ምንም ቶከኖች ወይም ክሬዲት መታወቂያዎች) ተጽፏል; ባርኔጣዎቹ ከእነዚያ ረድፎች ውስጥ ተቆጥረዋል, ስለዚህ እንደገና ከመጀመሩ ይተርፋሉ. የተሳካላቸው ቤዛዎች የ `provider.reset_redeemed` webhookንም ያቃጥላሉ።

የተሃድሶ ጠባቂዎች `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### የክፍለ ጊዜ ዝምድና (#7274)

**ወሰን፡** አንድ የደንበኛ ክፍለ ጊዜ (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ራስጌ) በአንድ ግንኙነት ላይ ተሰክቷል፣ ለ** ማንኛውም** አቅራቢ.

**ዓላማ፡-** ባለብዙ-ተራ ወኪል (Claude Code፣ አጋዥ፣ ብጁ ወኪሎች) በጥያቄዎች ላይ በተመሳሳይ መለያ ያስቀምጡ፣ የመለያ ተሻጋሪ አውድ ኪሳራን በመቀነስ እና ተደጋጋሚ ቀዝቃዛ ጅምር 429 በየመለያ ክፍለ ጊዜ ሁኔታ አቅራቢዎች ላይ።

**ትግበራ፡**

- TTL ጥራት `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- ፒን selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- አዲስ ፒን `fill-first`፣ `priority` እና `cost-optimized` አዲስ ክፍለ ጊዜን ለመጀመሪያው ብቁ መለያ በቅደም ተከተል ይሰኩት (በመቀየሪያ ሒሳባቸው መዝለል)፣ ስለዚህ ዝቅተኛ ቅድሚያ የሚሰጣቸው ነገሮች አለመሳካት ብቻ ይቆያሉ። `expiry-first` ከ `expiryFirstOrder: "deadline"` ጋር ኮታው መጀመሪያ ወደ ሚጀምርበት መለያ ይሰኩት። ሌላው የመለያ ስልቶች፣ እና `expiry-first` በነባሪ `rate` ቅደም ተከተል፣ በትንሹ በቅርብ ጊዜ ጥቅም ላይ ከዋለ መለያ (`startsNewSessionsOnLru()`) ጋር ይሰኩት።
- ራስጌ ማውጣት (አጠቃላይ፣ ማንኛውም አቅራቢ) `src/sse/services/auth.ts::extractSessionAffinityKey()`
- ቋሚ የፒን ጠረጴዛ `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- ቅንብር `sessionAffinityTtlMs` (ግሎባል TTL በ ms፣ `0` ያሰናክላል) — `src/lib/db/settings.ts`. ከኮዴክስ-ብቻ `codexSessionAffinityTtlMs` በስደት `124_generic_session_affinity_ttl.sql` ተሰይሟል፣ይህም ከዚህ ቀደም የተዋቀረ Codex TTL እንደ አዲሱ ነባሪ ነው።

ከ #7274 በፊት፣ `resolveSessionAffinityTtlMs()` `codex` በስተቀር ለእያንዳንዱ አገልግሎት አቅራቢ ለ `0` በከባድ ዋስትና ተሰጥቷል፣ ስለዚህ የ TTL መቼት (እና የክፍለ-ጊዜው ራስጌዎች) ምንም እንኳን የመሰካት ዘዴ እና ራስጌ ማውጣት ቀድሞውንም አቅራቢ-አግኖስቲክ ቢሆንም ምንም ውጤት አልነበራቸውም። ማስተካከያው ቀደም ብሎ መመለስን አስወግዷል; TTL አሁን በአለምአቀፍ ደረጃ ከ `0` በላይ ከተቀመጠ ለእያንዳንዱ አገልግሎት አቅራቢዎች በአንድነት ተፈጻሚ ይሆናል።

ሶስቱ የክፍለ-ጊዜ-ግንኙነት ራስጌዎች ወደላይ የሚተላለፉ — አስፈፃሚዎች የደንበኛ ራስጌዎችን ከማለፍ ይልቅ የራሳቸውን የወራጅ ራስጌዎች ከባዶ ይገነባሉ፣ስለዚህ ይህ ውስጣዊ ትስስር መታወቂያ ብቻ ሆኖ ይቆያል።

### የምስክር ወረቀት ከተሻረ በኋላ (`revokedCredentialFailover`) አለመሳካቱ

**ወሰን፡** አንድ ደንበኛ ጥያቄ (እያንዳንዱ የጥምር ጥያቄ ኢላማ ይጋራዋል)። መርጦ መግባት; መቅረት ወይም `any-account` ነባሪው አለመሳካቱን ያቆያል።

**ዓላማ፡-** አንድ መለያ በስረዛ-ክፍል 401 (`token_invalidated`, `token_revoked`, ውድቅ የተደረገ የማደስ ምልክት, የቦዘነ መለያ) ሲመልስ, ነባሪው ራውተር በሚቀጥለው መለያ ላይ ጥያቄውን ይመልሰዋል. አንድ የላይኛው የስራ ቦታ (ለምሳሌ በርካታ ChatGPT Business/Team መቀመጫዎች) ለሚጋሩ OAuth ወንበሮች፣ በተሻረው ወንበር ላይ በተመሳሳይ የስራ ቦታ ወንድም እህት መቀመጫ ላይ የጀመረውን ውይይት እንደገና ያዘጋጃል። 401 ን ብቅ ያሉ ኦፕሬተሮች ያንን ውድቀት ሊገድቡ ወይም ሊያጠፉት ይችላሉ።

- መቼት `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (ነባሪ) ነው፣ `other-workspace` (ተመሳሳይ `providerSpecificData.workspaceId` ያላቸውን መለያዎች ዝለል፣ Codex እሴት እንደ `chatgpt-account-id` ይልካል) ወይም `none` (ሌላ የአቅራቢው መለያ የለም፣ ደንበኛው 401 ያገኛል)። `providers` በአንድ አቅራቢ `mode` ይሽራል። መርሐ `src/shared/validation/settingsSchemas.ts`; ጥራት `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- ማስፈጸሚያ `src/sse/handlers/chat/revokedCredentialFailover.ts` (ክላሲፋየር እና የጥያቄ-ወሰን ጠባቂ)፣ በ `src/sse/handlers/chat.ts` ውስጥ ወደ `handleSingleModelChat` ተሽሯል። የጥምር ዒላማ የጥበቃ ብሎኮች በአካባቢው መልስ በ `revoked_credential_failover_blocked`, በጥያቄ-ወሰን ኮድ ነው, ስለዚህ ያልደወለው መለያ አይቀዘቅዝም.
- የጥያቄ ውስጥ አለመሳካት ብቻ ነው የሚለወጠው። የተሻረው መለያ አሁንም በ `markAccountUnavailable` እና እንደበፊቱ የማደስ ዱካ ምልክት ተደርጎበታል፣ እና በኋላ ላይ ጥያቄ በመደበኛነት ይተላለፋል። የስራ ቦታ መታወቂያ የሌላቸው መለያዎች በጭራሽ እንደ መጋራት አይቆጠሩም። በጣም የሚፈቀድ ከሆነ `none` ይጠቀሙ።

የድጋፍ ጠባቂ `tests/unit/revoked-credential-failover.test.ts`.

### ልዩ የሚተዳደር ክፍለ ጊዜ ግንኙነት ኪራይ ውል

**ወሰን፡** አንድ ንቁ የሚተዳደር HTTP client/session አንድ ብቁ የሆነ OmniRoute ግንኙነት አለው።

**ዓላማ፡-** በጥያቄዎች ላይ ጠንካራ የማዞሪያ አጥር ለሚያስፈልጋቸው ደንበኞች የሚበረክት ብቸኛ የግንኙነት ባለቤትነት ያቅርቡ። ይህ ከክፍለ ጊዜ ዝምድና የሚለየው ለስላሳ ቀጣይነት ምርጫ ነው፡ ብቸኛ የኪራይ ውል በ SQLite ውስጥ የህይወት ኡደት ሁኔታን ይቀጥላል፣ አለምአቀፋዊ ንቁ-ባለቤት እና የንቁ-ግንኙነት ልዩነትን ያስፈጽማል፣ እና አቅራቢው ከመላኩ በፊት የቆየ ትውልድን ውድቅ ያደርጋል።

ባህሪው በየ API ቁልፍ መርጦ መግባት ነው። የሚተዳደረው ቁልፍ የ `lease:exclusive` ወሰን እና ግልጽ ባዶ ያልሆነ `allowedConnections` ዝርዝር ሊኖረው ይገባል። ማንኛውም HTTP ደንበኛ የህይወት ዑደት የመጨረሻ ነጥብን መጠቀም ይችላል; ምንም የደንበኛ ስም፣ የተጠቃሚ-ወኪል፣ አቅራቢ፣ OAuth ዘዴ ወይም ሞዴል አያስፈልግም። የሊዝ ውሉ የግንኙነት ባለቤት እንጂ ሞዴል አይደለም፣ ስለዚህ የአምሳያው ለውጥ ግንኙነቱ በመደበኛነት ብቁ ሆኖ ሲቆይ ግንኙነቱን ይይዛል። መደበኛ ሞዴል፣ ኮታ፣ ጤና፣ ማቀዝቀዝ እና የፈቃድ ዝርዝር ደንቦች ስልጣን ያላቸው ሆነው ይቀጥላሉ እና ተመሳሳዩን ትውልድ ወደ ሌላ ነጻ ብቁ ግንኙነት ሊሸጋገሩ ይችላሉ።

የህይወት ኡደት `POST /api/v1/session-leases` JSON ድርጊቶች `acquire`፣ `renew` እና `release` ጋር ነው። የሚተዳደሩ የማጣቀሻ ጥያቄዎች ግልጽ ያልሆነ `X-OmniRoute-Lease-Owner` እሴት እና ትክክለኛ `X-OmniRoute-Lease-Generation` ያቀርባሉ። ባለቤቱ 43 base64url ቁምፊዎችን ተከትሎ `vlo_` ይጠቀማል; የእሱ SHA-256 hash ብቻ ነው የሚቀመጠው። እያንዳንዱ የመጨረሻ መላኪያ አጥር የተረጋገጠውን API ቁልፍ ID እና ንቁ ግንኙነት ID ያገናኛል። የሊዝ ቁጥጥር ራስጌዎች ከምዝግብ ማስታወሻዎች፣ የተያዙ የጥያቄ ቅጽበተ-ፎቶዎች እና የላይ ተፋሰስ አስፈፃሚ ራስጌዎች ይወገዳሉ።

ተራ ማዘዋወር ብቁ የሚተዳደሩ እጩዎች ካሉት ነገር ግን እያንዳንዱ ነጻ እጩ በውጪ ንቁ የሊዝ ውል ከተያዘ OmniRoute ይመልሳል HTTP `429`፣ የሊዝ አቅም-የማይገኝ ኮድ፣ የአቅም ጥበቃ ሁኔታ እና ከቀዳሚው ተዛማጅነት ካለው ጊዜ ማብቂያ የተገኘ `Retry-After` የተወሰነ። ተራ ባዶ ብቁነት የሊዝ ውዝግብ አይደለም እና ነባሩን የማዘዋወር ስህተት ትርጓሜዎችን ይጠብቃል።

ተዛማጅ ስልቶች ተለያይተው ይቆያሉ፡

- OAuth ክፍለ ጊዜ ቆይታ ሂደት-አካባቢያዊ ለስላሳ ስርጭት ለ OAuth መለያዎች ነው።
- የመለያ ሴማፎሮች የጥያቄ-ተለዋዋጭ ፈቃዶችን ይሰጣሉ እና ጥያቄው ሲጠናቀቅ ያበቃል።
- ልዩ የሚተዳደር ክፍለ ጊዜ ኪራይ ከትውልድ አጥር ጋር ዘላቂ የህይወት ዑደት ባለቤትነት ናቸው።

---

## 3. የሞዴል መቆለፍ

**ወሰን፦** የአቅራቢ + ግንኙነት + ሞዴል ሶስትዮሽ።

**በሁኔታ የሚወሰን የወሰን ክልል፦** የሚከሽፈው ሁኔታ መቆለፊያው የሚጽፍበትን ቁልፍ ይወስናል
(`resolveLockoutScope()` በ `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — የኮታ ወይም የመብት ምልክት — **የኮታ ቤተሰቡን** ይቆልፋል፦
  ለ codex ሙሉውን `codex` / `spark` ወሰን (የግንኙነቱን ሁሉንም
  `gpt-5*` ሞዴሎች)፣ ለሌሎች አቅራቢዎች `getQuotaScopedModelForProvider()`።
- `404` መሠረታዊውን ሞዴል ይቆልፋል (`getModelLockKey()` `not_found`ን ያጠባል)።
- ማንኛውም ሌላ ሁኔታ — `5xx` የመጓጓዣ/የአገልጋይ አለመሳካቶች እና የOmniRoute የጥራት ማረጋገጫ የሚያመነጨው `502` — **ትክክለኛውን**
  የአቅራቢ/ግንኙነት/ሞዴል ጥምረት ብቻ ይቆልፋል። በአንድ ሞዴል ላይ የተበላሸ ዥረት ስለ መለያው ኮታ ማስረጃ አይደለም፤ ይህ ደንብ ከመተግበሩ በፊት በ
  `codex/gpt-5.6-luna` ላይ የተከሰተ አንድ ባዶ ምላሽ የዚያን ግንኙነት ሁሉንም
  `gpt-5*` ሞዴሎች ከማዞሪያው ላይ ለ2–30 ደቂቃዎች (በመጨመር) ያስወግድ ነበር፣ ኮታው ግን ሳይነካ ይቀር ነበር።
- የጠሪው ግልጽ `scope` አማራጭ ሁልጊዜ ያሸንፋል (Antigravity `"exact"` ያልፋል)።

**ዓላማ፦** አንድ ሞዴል ብቻ የማይገኝ ወይም የኮታ ገደብ ያለበት ሲሆን ሙሉ ግንኙነትን ከማሰናከል መቆጠብ።

**ምሳሌዎች፦**

- `429` የሚመልሱ በሞዴል የሚለያዩ የኮታ አቅራቢዎች
- ለአንድ የጎደለ ሞዴል `404` የሚመልሱ አካባቢያዊ አቅራቢዎች
- ለአቅራቢ የተለዩ የሁነታ/ሞዴል ፈቃድ አለመሳካቶች (ለምሳሌ የGrok ሁነታዎች)

**ትግበራ፦** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`።

### የሞዴል የማቀዝቀዣ ዳሽቦርድ (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

ንቁ መቆለፊያዎችን ከእነዚህ ጋር ይዘረዝራል፦ አቅራቢ፣ ግንኙነት፣ ሞዴል፣ ምክንያት፣ expiresAt። ኦፕሬተሮች ከካርዱ ላይ ሞዴልን በእጅ እንደገና ማንቃት ይችላሉ።

**REST API፦**

- `GET /api/resilience/model-cooldowns` — ንቁ መቆለፊያዎችን ይዘርዝራል
- `DELETE /api/resilience/model-cooldowns` — በእጅ እንደገና ማንቃት። አካል፦ `{provider, connection, model}`። ማረጋገጫ፦ management።

### የማቀዝቀዣ አስተዳዳሪ

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)።

ለጊዜያዊ ምክንያት ከማዞሪያ ውጭ ላለ እያንዳንዱ ግንኙነት የተለየ የአቅራቢ ገጽ ከመክፈት ይልቅ አንድ ገጽ ያቀርባል። የግንኙነት ማቀዝቀዣዎችን፣ የሞዴል መቆለፊያዎችን እና የመጨረሻ ሁኔታዎችን ይዘረዝራል፤ እነዚህንም በግንኙነት፣ ለተመረጡ ግንኙነቶች ወይም የአንድ አቅራቢ ግንኙነቶች በሙሉ ያጸዳል፤ እንዲሁም በብዛት የሚስተካከሉ የማቀዝቀዣ ደንቦችን ያርትዓል፦ `streamStallCooldown.enabled` እና የOAuth / API-key `connectionCooldown` መነሻ ማቀዝቀዣ እና ከፍተኛው የመመለሻ ደረጃዎች (በ `PATCH /api/resilience` ይቀመጣሉ)። የመጨረሻ ሁኔታዎች (`banned`, `expired`, `credits_exhausted`) ይዘረዘራሉ ነገር ግን እዚህ በፍጹም አይጸዱም።

በዚያው ገጽ ላይ ያለው **የስህተት ማቀዝቀዣ ደንቦች** ካርድ የኦፕሬተር ስህተት ደንቦችን (`settings.providerErrorRules`) እና ለእያንዳንዱ አቅራቢ የሚሠሩ ነባሪ ደንቦችን (`settings.providerErrorDefaults`) በ `PATCH /api/settings` ያርትዓል — እንዴት እንደሚዛመዱ በ§7 ስር ያለውን “Operator-declared rules” ይመልከቱ። የጊዜ ርዝመቶቹ Default (ግልጽ የማቀዝቀዣ ጊዜ የለም)፣ 30 ደቂቃ፣ 1 ሰዓት፣ 5 ሰዓት፣ 24 ሰዓት ወይም ከ1 እስከ 43,200 ደቂቃዎች (30 ቀናት) የሚደርስ ብጁ ጊዜ ናቸው።

**REST API** (`src/lib/resilience/cooldownManager.ts`, ማረጋገጫ፦ management)፦

- `GET /api/resilience/cooldowns[?provider=]` — ሁኔታ፣ የሚቀረው የማቀዝቀዣ ጊዜ፣ የመመለሻ ደረጃ፣ የመጨረሻው የስህተት አይነት እና የሞዴል መቆለፊያዎች ያላቸውን ግንኙነቶች ይመልሳል (የማረጋገጫ መረጃ የለም)
- `POST /api/resilience/cooldowns` — አካል `{connectionIds: string[]}` ወይም `{all: true, provider?}`፤ `{cleared, unchanged, skippedTerminal, lockoutsCleared}` ይመልሳል

### የመቆለፊያ ቅንብሮች UI + በስኬት የሚቀንስ መልሶ ማገገም (v3.8.23)

የሞዴል መቆለፊያ ሁልጊዜ ከሚነቃ በሃርድኮድ የተወሰነ ባህሪ ወደ ሙሉ በሙሉ ሊዋቀር የሚችል፣ በፈቃድ የሚነቃ ባህሪ ተለውጧል፤ የራሱ የቅንብሮች ካርድ እና ራሱን የሚያድስ የማገገሚያ መንገድም አለው።

**የቅንብሮች ካርድ፦** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)። ይህ ከላይ ካለው ንባብ-ብቻ `ModelCooldownsCard` የተለየ ነው (ይህ ካርድ ንቁ መቆለፊያዎችን ብቻ
_ይዘረዝራል_) — አዲሱ ካርድ _መለኪያዎቹን ያዋቅራል_። ነባሪዎቹ በ `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`) ውስጥ ይገኛሉ፦

| ቅንብር                    | ነባሪ                              | ትርጉም                                                   |
| ----------------------- | -------------------------------- | ------------------------------------------------------ |
| `enabled`               | `false`                          | ዋና መቀያየሪያ — የሞዴል መቆለፊያ በነባሪ **ጠፍቷል**።                  |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | እንደ የሞዴል-ወሰን አለመሳካት የሚቆጠሩ የላይኛው አቅራቢ ሁኔታዎች።            |
| `baseCooldownMs`        | `120_000` (120 ሰከንድ)             | ለመጀመሪያው አለመሳካት የሚሆን የመጀመሪያ የመቆለፊያ ጊዜ።                  |
| `maxCooldownMs`         | `1_800_000` (30 ደቂቃ)             | በመጨመር ላይ ላለው የማቀዝቀዣ ጊዜ ከፍተኛ ገደብ።                       |
| `maxBackoffSteps`       | `10`                             | ከፍተኛው የኤክስፖኔንሻል-ባክኦፍ መጨመሪያ ደረጃዎች።                      |
| `useExponentialBackoff` | `true`                           | ተደጋጋሚ አለመሳካቶች የማቀዝቀዣ ጊዜውን በኤክስፖኔንሻል እንዲያሳድጉ ወይም አይደለም። |

ቅንብሮቹ በመደበኛው የቅንብሮች ማከማቻ ውስጥ ይቀመጣሉ እና በ resilience ቅንብሮች ስኪማ በኩል ይረጋገጣሉ፤ ካርዱም `baseCooldownMs`/`maxCooldownMs`ን ይገድባል (`maxCooldownMs ≥ baseCooldownMs`) እና `maxBackoffSteps`ንም ይገድባል።

**በስኬት የሚቀንስ መልሶ ማገገም፦** መልሶ ማገገም **በጊዜ ማብቂያ ብቻ** አይደለም። ጤናማ ምላሽ የሞዴሉን የአለመሳካት ቆጠራ ወደ ታች ይመልሰዋል፤ ስለዚህ በመካከለኛው የጊዜ መስኮት ያገገመ ሞዴል መጨመሩን ያቆማል (እና መቆለፊያው ይጸዳል) ቆጣሪው ከመጠናቀቁ በፊት። በተሳካ የጥምረት ዒላማ ላይ `open-sse/services/combo.ts` `decayModelFailureCount()`ን
(`open-sse/services/accountFallback.ts`) ይጠራል፤ ይህም የተቀመጠውን
`failureCount` **በግማሽ** ይቀንሳል (`Math.floor(failureCount / 2)`)፤ ወደ `0` ሲደርስ የመቆለፊያ መዝገቡ ሙሉ በሙሉ ይሰረዛል። ተጓዳኙ `recordModelLockoutFailure()` በመጨመሪያ መስኮቱ ውስጥ በሚከሰቱ አለመሳካቶች ላይ ቆጠራውን ይጨምራል (እና የማቀዝቀዣ ጊዜውን ያሳድጋል)። ይህ በስኬት የሚቀንስ መልሶ ማገገም ከመደበኛው የጊዜ ማብቂያ በተጨማሪ ነው — ሁለቱም መንገዶች ሞዴልን እንደገና ሊያነቁ ይችላሉ።

### ቁልፍ ተሻጋሪ ሞዴል ማቀዝቀዝ (መርጦ መግባት፣ በነባሪ ጠፍቷል)

**ወሰን፡** የአቅራቢ + ሞዴል፣ በሁሉም የዚያ አቅራቢ connection/key ።

**ዓላማ፡-** አንድ ነጠላ አላፊ ወደ ላይ የሚወጣ መውጫ በቁልፍ ገንዳው መጠን እንዳይባዛ ያቁሙ። የተለያዩ የአቅራቢዎች ቁልፎች ለተመሳሳይ ሞዴል ጊዜያዊ የአገልጋይ ስህተት ሲመልሱ፣ በተቀሩት ቁልፎች ውስጥ ማሽከርከር በተመሳሳዩ ውድቀት ላይ የሚደረጉ ሙከራዎችን ሁሉ ያቃጥላል። ጠባቂው ከተጓዘ በኋላ ሞዴሉን ALL ቁልፎች ላይ ለአጭር ጊዜ ያቀዘቅዘዋል ስለዚህ ወደ ወንድም እህት ሞዴል ወይም ወዲያውኑ ኢላማ ያደርጋል። በተመሳሳይ አቅራቢ ላይ ያሉ ሌሎች ሞዴሎች ብቁ ሆነው ይቆያሉ።

**ትግበራ፡** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)፣ ከ `markAccountUnavailable()` በ `src/sse/services/auth.ts` የተመዘገበ፣ በ `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` በ `open-sse/services/accountFallback.ts` የተማከረ፣ እና በ `clearModelLock()` የጸዳ፣ `decayModelFailureCount()` (ጤናማ ምላሽ) እና `clearAllModelLockouts()`። `scanTransientModelLock()` እና የኮምቦ ማቀዝቀዣ ረዳት ምክንያቱን `cross_key_model_cooldown` ለአጭር ጥምር ድጋሚ ሙከራዎች ጊዜያዊ እንደሆነ ይመድባሉ።

**ተለዋዋጮች**

- ጠፍቷል `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` በስተቀር (ነባሪ `false`)።
- ጉዞዎች >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` በኋላ ብቻ (ነባሪ `2`)** የተለየ** `connectionId` s ተመሳሳዩን `(provider, model)` ወድቋል በ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ውስጥ የብቃት ደረጃ (ነባሪ `120000`)።
- አንድ ቁልፍ በተደጋጋሚ ሲወድቅ በጭራሽ አያደናቅፈውም; ቅዝቃዜው በሚቀዘቅዝበት ጊዜ ውድቀት መስኮቱ እንደገና ይጀምራል.
- `429` ፈጽሞ አይቆጠርም, ቢዘረዝርም; ጊዜያዊ 5xx ኮዶች ብቻ ይቀበላሉ (ነባሪ `502,503,504`)።
- የማቀዝቀዝ ጊዜ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ነው (ነባሪ `45000`); expiry ሰነፍ ነው እና ያረጀ failures/entries በማንበብ እና በመፃፍ ተቆርጧል፣ የታሰረ ካርታ ስላላቸው ሁኔታ የማስታወስ ችሎታን አያፈስም።
- አማራጭ አቅራቢ ማጣሪያ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (በነጠላ ሰረዝ የተለዩ ቀኖናዊ መታወቂያዎች፣ ያልተቀናበሩ = ሁሉም አቅራቢዎች)።

የድጋፍ ጠባቂ `tests/unit/cross-key-model-cooldown.test.ts`.

**ሁኔታ:** መቆለፊያዎቹ በማስታወሻ ውስጥ ይያዛሉ (በእያንዳንዱ ሂደት ውስጥ `Map`s የሆኑ፣ በ
`ModelLockoutEntry` የተመደቡ እና በ
`provider:connectionId:model` ቁልፍ የተደረጉ፣ የትክክለኛ ወሰን መቆለፊያዎች ደግሞ በ
`provider:connectionId:exact:model` ቁልፍ የተደረጉ)፤ በዳታቤዝ ውስጥ አይቀመጡም — እንደገና ሲጀመር ይጠፋሉ። የ_ቅንብሮቹ_ ይቀመጣሉ፤ ንቁ የመቆለፊያ _ሁኔታው_ ግን ጊዜያዊ ነው።

---

## 4. የኮታ-ማጋራት የመለዋወጫ መቆጣጠሪያ (v3.8.36)

የደንበኝነት ምዝገባ መለያዎች (GLM፣ MiniMax፣ ወዘተ.) ብዙ ጊዜ ~ 1-3 ተመሳሳይ ጥያቄዎችን ብቻ ይቀበላሉ፤ ከዚያ በላይ 429 ዎች እና ማቀዝቀዣዎችን ያስነሳል። ይህ ሥር የሰደደ ነው።** ኮታ-ማጋራት** (`qtSd/…`) ጥንብሮች፣ በርካታ API ቁልፎች አንድ የወራጅ መለያ የሚጋሩበት። ሶስት ንብርብሮች የተጋራ መለያ እንዳይጥለቀለቅ ያደርጋሉ።

### በግንኙነት የተመጣጠነ ካፕ (`max_concurrent`)

እያንዳንዱ አቅራቢ ግንኙነት `max_concurrent` ጣሪያ (`provider_connections.max_concurrent`, የግንኙነት ሞዳል ውስጥ የተቀመጠ / API / DB) ማወጅ ይችላል. ያለ ገደብ ባዶውን ይተዉት። ይህ — በታች ያለውን ተከታታይነት ያለው ንብርብር የሚያንቀሳቅሰው ነጠላ ቁልፍ ነው ወደ መለያው እውነተኛ መመሳሰል (ለምሳሌ GLM ~ 1፣ MiniMax ~ 2)።

የታዘዘ ስትራቴጂ ባለው ጥምር ውስጥ፣ ግንኙነቶቹ በሙሉ በእጃቸው ላይ ያሉ ዒላማዎች ይተላለፋሉ እና ሌላ ዒላማ ጥያቄውን ሊያሟላ ይችላል። አንድ ደረጃ ምንም ግንኙነት እንደሌለው ሲሰይም የአቅራቢው መለያ ስልት አሁንም ማስገቢያ ካላቸው ግንኙነቶች መካከል ይመርጣል። ማንም በማይችልበት ጊዜ ወይም ጥምርው አንድ ኢላማ ሲኖረው፣ ምንም አይነት ግንኙነት የሌለበት እርምጃ አንድ ማስገቢያ ይጠብቃል። ግንኙነቱን የሚሰይም እርምጃ፣ ወይም ስልቱ በአንድ ግኑኝነት ወደ አንድ ዒላማ የሚሰፋ፣ አቅራቢው የራሱ መለያ ወረፋ እስካልያዘ ድረስ አይጠብቅም፡ እያንዳንዱ እርምጃ በዚህ መንገድ ሲዘለል መልሱ `429 concurrency_limited` ነው። ጥምርው ላይ ከ `0` በላይ ባለው `queueDepth` ፣ ሁለቱም የእርምጃ ዓይነቶች ጥምርው ከመንቀሳቀሱ በፊት እስከ `queueTimeoutMs` ድረስ ይጠብቃሉ።

### በአንድ ሞዴል የተመጣጣኝ ካፕ (`modelConcurrency`)

ግንኙነት በተጨማሪም በ `rateLimitOverrides` ካርታው ውስጥ ትክክለኛ የአንድ ሞዴል ተጓዳኝ ጣሪያዎችን ማወጅ ይችላል።

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

በግንኙነት ሞዳል ውስጥ ያዋቅሩት (** የዋጋ ገደብ → Per-model concurrency capsን ይሽራል።** , አንድ `model=cap` በአንድ መስመር) ወይም በ `PATCH /api/providers/[id]` ተመሳሳይ JSON ቅርጽ. ቁልፍ ትርጉም፡

- **ግንኙነት-ሰፊ እና ሞዴል-ተኮር፡-** `maxConcurrent` የጋራ ግንኙነት-ሰፊ ጣሪያ ሆኖ ይቆያል። ሁለቱም ሲተገበሩ, ሁለቱም በሮች በአቶሚክ የተገኙት በተመሳሳይ ድብልቅ በር (`global → provider → account → model`); ውጤታማ ባህሪ በጣም ጥብቅ የሚተገበር ገደብ ነው.
- **ትክክለኛው የሞዴል-ቁልፍ ግጥሚያ፡-** ቁልፉ ጥራት — ን ካስኬደ በኋላ ወደ ፈጻሚው የተላለፈው የሞዴል ሕብረቁምፊ በመደበኛነት ባዶ የላይኛው ሞዴል መታወቂያ (`glm-5`) እንጂ ደንበኛ-ጎን `provider/model` ተለዋጭ ስም አይደለም (`zai/glm-5` `glm-5` ጋር አይዛመድም)። እሴቶች አዎንታዊ-ኢንቲጀር በአንድ ጊዜ የሚጠየቁ ጣሪያዎች ናቸው።
- **የአካባቢ ወረፋ፣ ምንም ግኝት የለም፡** ከመጠን በላይ የጥያቄዎች ወረፋ ከነባሩ queue/timeout ትርጉም ጋር (የተተየቡ `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` የመግቢያ ስህተቶች)። OmniRoute የላይኛውን ተፋሰስ ፖሊሲ አያገኝም ወይም አይገምትም — ኦፕሬተሩ ያዋቀራቸውን ትክክለኛ ጣሪያዎች ያስፈጽማል። የተሞላ የሞዴል በር አቅራቢውን ፈጽሞ አያሰናክልም እና ቋሚ የሞዴል መቆለፊያን ፈጽሞ አይፈጥርም; ወደላይ 429/cooldown/fallback ባህሪ ስህተቱ የኋላ ማቆሚያ ሆኖ ይቀራል።
- **በግንኙነት፣ በሂደት ወሰን፡** ካፕዎች በእያንዳንዱ የውሂብ ጎታ ግንኙነት እና በማህደረ ትውስታ ውስጥ የተያዙ ናቸው፣ ስለዚህ ሁለት ግንኙነቶች ተመሳሳይ የላይኛው API ቁልፍን እንደገና የሚጠቀሙት እርስ በርሳቸው አይጣመሩም።
- **ያልተዋቀረ ማለት ያልተለወጠ ማለት ነው፡-** ካርታውን መተው (ወይም የዳሽቦርድ መስኩን ባዶ መተው) ምንም የሞዴል በር አይጨምርም። የምሳሌ ውቅር ምንም አይነት ሁለንተናዊ አቅራቢ ገደብ ሳያረጋግጥ፡-

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### በግንኙነት ዕለታዊ ጥያቄ ካፕ (`rpd`)

`rateLimitOverrides.rpd` ግንኙነቱ በቀን ምን ያህል የቻት ጥያቄዎች እንደሚልክ ያሳያል። በግንኙነት ሞዳል ውስጥ ያዋቅሩት (** የዋጋ ገደብ → RPD ን ይሽራል።** ) ወይም በ API በኩል; `0` ወይም ባዶ መስክ ማለት ኮፍያ የለም ማለት ነው፡-

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **ዳግም አስጀምር፡** `rolling` (ነባሪ) ያለፉትን 24 ሰዓቶች ይቆጥራል; `fixed` አዲስ ቀን በ `rpdResetTime` ይጀምራል (UTC፣ ነባሪ `00:00`)።
- **መስኮት፡** `rpdWindowHours` (1-24፣ ነባሪ 24) ቆብ የሚሸፍነውን ጊዜ ያሳጥራል። ማንከባለል ከብዙ ሰዓታት በፊት ይቆጥራል። ቋሚ ቆጠራ የዚያን ርዝመት መስኮቶችን ከ `rpdResetTime` እና እዚያ ይጀምራል በየቀኑ `5` ከ `00:00` በ05፣ 10፣ 15፣ 20 እና 00 ሰአት እንደገና ይጀምራል።
- **ምን ዋጋ አለው:** ለአቅራቢው የተሰጠ እያንዳንዱ የውይይት ሙከራ፣ ያልተሳኩ እና የዳሽቦርድ ሞዴል ሙከራዎች ተካትተዋል። የአካባቢው ወረፋ ውድቅ የተደረገለት ጥያቄ ክፍተቱን ይመለሳል።
- **በካፕ ላይ;** ግንኙነቱ `rate_limited_until` = ቀጣዩን ዳግም ማስጀመር ያገኛል፣ እና ጥያቄው ወደ ሌላ መለያ ወይም ጥምር ኢላማ ይሄዳል። አንዳቸውም ሳይቀሩ ደንበኛው የፍጥነት-ገደብ ስህተት ያገኛል። የአካባቢ እምቢታ ነው፡ ምንም ሰባሪ ውድቀት የለም፣ ሞዴል መቆለፊያ የለም።
- **መከለያውን መለወጥ** አሮጌው የጻፈውን ለአፍታ ያነሳል እና ቆጠራውን ያቆያል። በአቅራቢው የተቀመጠው ረዘም ያለ ማቀዝቀዣ መቼም አያጥርም ወይም አይነሳም።
- **እንደገና ጀምር፥** ቆጠራዎች በ `key_value` ውስጥ ይቀመጣሉ (ስም ቦታ `rpdCounters`)፣ በ15 ሰከንድ ውስጥ የተፃፈ እና ሲዘጋ።

### የኮታ-ማጋራት ጥያቄ ተከታታይነት

የኮታ-ማጋራት መላኪያ አወንታዊ `max_concurrent` የሚያውጅ ግንኙነትን ሲያነጣጥረው ለዚያ በተመሳሳይ ጊዜ ይጠየቃል።** መለያ** ተከታታይ በሆነ የግንኙነት ሴማፎር (ቁልፍ `qsconn:<connectionId>`): ከመጠን በላይ ጥያቄዎች** ወረፋው ላይ ይጠብቁ** ሂሳቡን ከማጥለቅለቅ ይልቅ. ነው።** አልተሳካም-ክፍት** — የተሞላ ወረፋ ወይም ጊዜው ያለፈበት የሚላክ ጥያቄን ከመቼውም ጊዜ በላይ ያለ ማስገቢያ ይቀጥላል። ግባ** ቅንጅቶች → የመቋቋም ችሎታ → ኮታ-ማጋራት በግንኙነት ኮንፈረንስ** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`፣ ነባሪ በርቷል)። ያለ `max_concurrent` ካፕ ባህሪው አልተለወጠም።

> የኮታ መጋራት ማዞሪያ በር (`selectQuotaShareTarget`፣ DRR + P2C) በራሱ አልተሳካም እና የ at-cap ግንኙነት — ባለአንድ ማገናኛ ገንዳ ብቻ ሊገድበው አይችልም፣ስለዚህ ይህ ሴማፎር በትክክል ጎርፉን የያዘው ነው።

### ጥምር ማቀዝቀዝ-በማወቅ ድጋሚ ይሞክሩ

ከክብ ሮቢን፣ ውህድ እና ቧንቧ መስመር በስተቀር ለእያንዳንዱ ጥምር ስትራቴጂ 429 ለ SHORT አላፊ ማቀዝቀዣ የሚሆን ጥያቄ ይጠብቀውና 429 — ከመመለስ ይልቅ እንደገና ይልካል። ይህ Gemini-class TPM/RPM windowsን ይሸፍናል (~ 60s እንደገና ይሞክሩ-በኋላ) ባለብዙ-2 ሞዴል ማበጠሪያ ምሳሌ ማበጠሪያ። በአንድ ሞዴል ተመን ገደብ. በ `comboCooldownWait` (`enabled`፣ `maxWaitMs`፣ `maxAttempts`፣ `budgetMs`) ውስጥ የታሰረ** ቅንብሮች → የመቋቋም** ; `COMBO_COOLDOWN_WAIT_*` env vars አንድ እሴት እዚያ እስኪቀመጥ ድረስ ነባሪዎቹን ያዘጋጃል። በ `quota_exhausted` (እስከ እኩለ ሌሊት ተቆልፏል) ወይም auth/not-found ምክንያቶች ፈጽሞ አይጠብቅም. በ `comboTimeoutMs` ስብስብ፣ ከዚያ ቀነ-ገደብ በፊት መጨረስ የማይችል መጠበቅ አይጀምርም (#18998): ጥምርው በአንድ ጊዜ ከ `COMBO_TIMEOUT` 504 ይልቅ ተርሚናል ምላሽ ይሰጣል።

ቀርፋፋ ኢላማ እምቢ እያለ መቆለፊያው ያለቀበት ኢላማ ቀድሞውንም ነፃ ነው፣ ስለዚህ ጥምርው ቀርፋፋውን ከመጠበቅ ይልቅ በአንድ ጊዜ ተጨማሪ ዙር ይጀምራል። ተጨማሪው ዙር ወደ `maxAttempts` አይቆጠርም ፣ ግን ጥሪዎቹ ወደ `maxGlobalAttempts` ይቆጠራሉ። ካልተሳካ የሚቀጥለው ጥበቃ ሲጀመር አሁንም ተቆልፈው ለነበሩት ኢላማዎች ነው፣ እናም ይህ መጠበቅ ይቆጠራል። መጠበቅ በማይፈቀድበት ጊዜ፣ ወይም `comboTimeoutMs` ከመጨረሻው ዙር ያነሰ ጊዜ ሲወጣ ምንም ተጨማሪ ዙር የለም።

ራውንድ-ሮቢን አሁንም በአንድ ግንኙነት ላይ ለተሰካ ቤተኛ-የኮዴክስ መታጠፊያ ይጠቀምበታል።

ጥምር በ `config.comboCooldownWaitEnabled: false` መርጦ መውጣት ይችላል። ቀጥተኛ `false` ብቻ እነዚህን የጋራ ጥምር ጥበቃዎች (ከድህረ መላኪያ ማቀዝቀዝ እና የቅድመ መላኪያ circuit-open/model-lock ይጠብቃል) እና የጥበቃ-በጀት ጊዜ ማብቂያ-ወለል ቅጥያቸውን ያሰናክላል። የጠፋ ወይም `true` ዓለም አቀፍ ፖሊሲን ይጠብቃል; `true` በአለምአቀፍ ደረጃ የአካል ጉዳተኛ መጠበቅን ማንቃት አይችልም። ግልጽ `targetTimeoutMs` አሁንም ያሸንፋል። ይህ መርጦ መውጣት የተለየውን ቤተኛ-ኮዴክስ መታጠፊያ-ፒን ቅድመ-መላክ መጠበቅን አይለውጠውም።

ተመሳሳዩ በር የቅድመ መላኪያ መያዣን (#16319) ይሸፍናል፡ የትኛውም ሙከራ ከመደረጉ በፊት እያንዳንዱ የኮምቦ ኢላማ ሲዘለል ሞዴሉ በአጭር ጊዜያዊ መቆለፊያ ውስጥ ተቀምጧል፣ የዜሮ ሙከራ መንገዱ ፍንጭ የሌለው `503 ALL_TARGETS_SKIPPED` ከመመለስ ይልቅ በዛው ጣሪያ ስር መቆለፊያውን ይጠብቃል እና እንደገና ይልካል። ምንም መጠበቅ በማይፈቀድበት ጊዜ (ጣሪያ፣ ሙከራ ወይም በጀት ተሟጦ፣ ወይም ባህሪው ጠፍቷል)፣ የተርሚናል ምላሽ ከመጀመሪያ ጊዜ የመሸጋገሪያ መቆለፊያ ጊዜ ጀምሮ `retry_after` / `reset_at` ን ወደ `429 rate_limit_error` ያሻሽላል። ኮታ፣ ኦውት እና ያልተገኙ መቆለፊያዎች ፍንጭ-ያነሰ 503 ያስቀምጣሉ።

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

## 5. የጥያቄ ሰልፍ መግቢያ ቁጥጥር (v3.8.49 · ጉዳይ #6593)

**ወሰን**፡ ከላይ ካሉት ሦስቱ ዘዴዎች አንድ ደረጃ በታች ያለው የአካባቢ የእያንዳንዱ አቅራቢ+ግንኙነት የፍጥነት ገደብ ሰልፍ (`open-sse/services/rateLimitManager.ts`፣ በ Bottleneck የሚደገፍ)።

**`maxWaitMs` የሰልፍ ጥበቃን ይገድባል፤ `executionMaxWaitMs` አፈጻጸምን ይገድባል።** ሁለቱ ሆን ተብለው የተለያዩ ናቸው፣ አንዳቸውም ሌላውን አይመግቡም።

`resilienceSettings.requestQueue.maxWaitMs` **የሰልፍ ጥበቃ በጀት** ነው፡ የአቅራቢ ቦታን መጠበቅን እና ከዚያም በ QUEUED ሁኔታ መቀመጥን ይሸፍናል፣ እና ሰዓት ቆጣሪው ስራው QUEUED ለቆ ማስፈጸም ሲጀምር ወዲያውኑ ይጠፋል (`rateLimitManager.ts`፣ `wrappedFn`)። ይህን የሚያልፍ ጥያቄ ወደ ወደላይ በፍጹም አይደርስም። ነባሪ 30000ms፣ በ `src/lib/resilience/settings.ts` ውስጥ በ `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` የሚቀርብ እና በ `tests/unit/ratelimit-admission-control-6593.test.ts` የተሰካ፣ ስለዚህ በእሱ ላይ የሚደረግ ለውጥ ይህ አንቀጽ በጸጥታ ከመታረዙ ይልቅ ያንን ፈተና ቀይ ያደርገዋል።

`resilienceSettings.requestQueue.executionMaxWaitMs` Bottleneck እንደ ስራው `expiration` የሚቀበለው ነው፣ የሱ ሰዓት ቆጣሪ ከመላክ በኋላ ብቻ ይጀምራል። የራሱ ወደላይ የጊዜ ገደብ ለሌላቸው አስፈጻሚዎች የመጨረሻ መከላከያ ነው፣ እና የአስፈጻሚው የራሱ የመሳብ መጀመሪያ የጊዜ ገደብ ሲረዝም ወደዚያ ከፍ ይላል፣ ስለዚህ ጤናማ በሂደት ላይ ያለ ምላሽን ማቋረጥ አይችልም። ነባሪ 600000ms (10 ደቂቃ)።

የሰልፍ በጀቱን ወደ `expiration` ማስገባት ቀደም ሲል ተራማጅ-ያልሆኑ በሮችን በሂደት ላይ የሚገድል ነበር — እነሱ በትክክል የመጀመሪያ ባይቶች ከመድረሳቸው በፊት ለደቂቃዎች ይሮጣሉ — እና ለዚህም ነው ጊዜ ማለቂያ በ `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) የሚታየው ሲሆን የሰልፍ በጀቱ የሰልፍ-ጊዜ-ማለቂያ ኮድ ይይዛል። አንዱንም በ `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ወይም በዳሽቦርድ (**Settings → Resilience**) ይሽሩ። ሁለቱም ሲመደቡ ወደ 1ms–24h ይገደባሉ።

**ቅድሚያ፣ ለሁለቱም፡** የ env ተለዋዋጭ የሚያቀርበው _ነባሪውን_ ብቻ ነው። በ `resilienceSettings.requestQueue` ውስጥ የተቀመጠ እሴት (ዳሽቦርድ / API patch፣ በ `key_value` ውስጥ የተከማቸ) በእሱ ላይ ያሸንፋል፣ እና የእያንዳንዱ ግንኙነት `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` በዚያ ላይ ያሸንፋል። ስለዚህ ቀድሞውኑ የተቀመጠ እሴት ባለው ማሰማራት ላይ የ env ተለዋዋጭን ማዘጋጀት ምንም አይለውጥም — በምትኩ የተቀመጠውን ቅንብር ያጽዱ ወይም ያዘምኑ።

የሰልፍ ቆይታ በ `maxWaitMs` ይገደባል፤ ከዚህ በታች ያለው `maxQueueDepth` በአንድ ጊዜ ስንት ደዋዮች ሊሰለፉ እንደሚችሉ ይገድባል።

**በሰውነት የተገለጹ ድጋሚ ሙከራዎች፡ ፍጥነት ማስተካከል እና መቆለፍ።** የ 429 ሰውነት የራሱን ጥበቃ ሊጠቅስ ይችላል (Gemini `RetryInfo.retryDelay`፣ "retry after Ns" ጽሑፍ)፣ ይህም `updateFromResponseBody` ያነባል። ከግንኙነቱ `maxWaitMs` ጋር የሚስማማ ጥበቃ ፍጥነት ማስተካከል ነው፡ ገዳቢው ማጠራቀሚያውን ለዚያ ጊዜ ያጠፋል እና የተሰለፉ ጥሪዎች ሲሞላ ይላካሉ። ከ `maxWaitMs` የሚበልጥ ጥበቃ ሰልፉ መቆየት የማይችለው ነገር ነው — Gemini የተጨረሰ የዕለታዊ ኮታ በ `retryDelay: "86399s"` ይመልሳል። በተገነባው 429 (#16528) ላይ የተላለፈው `Retry-After` ቀድሞውኑ የመውደቅ ሞተር ሞዴሉን ለዚያ ጊዜ እንዲቆልፍ ያደርጋል፣ ነገር ግን ገዳቢውንም ለዚያ ማቆም ቁልፉ ቀደም ብሎ የሚደርስበትን ማንኛውንም ጥሪ (ለምሳሌ ከመቋቋም ዳግም ማስጀመር በኋላ) ለጠቅላላው `maxWaitMs` አሁንም ያቆማል። እንዲህ ያለ ጥበቃ ከተየመ Google `RetryInfo` ዝርዝር (የ `google_rpc_retry_info` መነሻ) ሲመጣ እና የቁልፉ ገዳቢ ቀድሞውኑ በሞዴሉ ላይ ሲወሰን (see `getLimiterKey`)፣ 429 በምትኩ በዚያ ግንኙነት ላይ የሞዴል መቆለፍ ይሆናል (`lockModelForLongBodyRetry` በ `open-sse/services/rateLimitManager/bodyRetryPause.ts` ውስጥ፣ እስከ 24h የተገደበ)፣ ገዳቢውም ሳይቆመ ይቀመጣል። የመገልገያ ምርጫ በዚያ መቆለፍ ላይ በ `isModelLocked()` ያልፋል፣ እንዲሁም ከግንኙነቱ ጋር ለተሰኩ ዒላማዎች የቅንጅት ቅድመ-መላክ በር ያልፋል። በ antigravity ላይ፣ ገዳቢው በአንድ የኮታ ቤተሰብ ስለሆነ፣ መቆለፉ ልክ በሞዴሉ ላይ ነው፣ ልክ እንደ ሌሎች የኮታ መቆለፊያዎቹ። አንድ ተለዋጭ ስም ወደዚያ ሞዴል ሲፈታው ደንበኛው የጠየቀበት ስምም ይቆለፋል፣ ምክንያቱም እነዚያ ፍተሻዎች የተጠየቀውን ስም ይጠቀማሉ፤ በትክክል ይቆለፋል (`lockExactModel`)፣ ስለዚህ የ antigravity የኮታ ቤተሰብን ወይም የ codex ወሰንን የሚያቋርጥ ተለዋጭ ስም የራሱን ፈጽሞ አይቆልፍም። የጽሑፍ ፍንጭ፣ ያልተየመ `retryDelay`፣ ወይም በጠቅላላው ግንኙነት የሚጋራ ገዳቢ ማቆሙን ይይዛል። የ 429 መንገድ አሁን የገነባው ገዳቢ ሲቆም፣ ቀሪው የሰልፍ ጊዜ ከማቆሙ በፊት የሚያልቅለት ደዋይ ያንን ጊዜ ከመጠበቅ ይልቅ ወዲያውኑ በሰልፍ-ጊዜ-ማለቂያ ኮድ ይመለሳል (`checkLimiterPause`)፤ የተመዘገበው መጨረሻ ገዳቢው ከመገነባቱ በፊት ይሰይማል፣ Bottleneck የማደሻ ሰዓቱን የሚጀምርበት ቦታ፣ እና በማጠራቀሚያው ላይ ማንኛውም በኋላ የሚደረግ ለውጥ ይረሳዋል። በ `tests/unit/rate-limit-long-body-retry-lockout.test.ts` እና `tests/unit/rate-limit-body-retry-pause.test.ts` የተሸፈነ።

**`maxQueueDepth` — ምርጫ-መር የመግቢያ ገደብ (አዲስ)።** `resilienceSettings.requestQueue.maxQueueDepth` ለአንድ አቅራቢ+ግንኙነት በአንድ ጊዜ ስንት ጥያቄዎች ሊሰለፉ (እስካሁን ያልተላኩ) እንደሚችሉ ይገድባል። ሰልፉ ቀድሞውኑ `maxQueueDepth` ጥያቄዎችን ሲይዝ፣ አዲስ ጥያቄ **`limiter.schedule()` ከመድረሱ በፊት** በተየመ `code: "RATE_LIMIT_QUEUE_FULL"` ስህተት በፍጥነት ውድቅ ይደረጋል — ስለዚህ ውድቅ ማድረጉ ርካሽ ነው እና ለዚያ ጥያቄ ከሚከተለው የፕሮምፕት-መጭመቅ / ትርጉም ስራ በፊት ይከናወናል። ነባሪ `0` = ተሰናክሏል፣ ያለውን ያልተገደበ የሰልፍ ባህሪ ይጠብቃል፤ ከ 0–100000 የተገደበ። በ `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ወይም `resilienceSettings.requestQueue.maxQueueDepth` (ዳሽቦርድ/API patch) ይሽሩ።

የመግቢያ ፍተሻው ራሱ ንጹህ ተግባር ነው (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) ስለዚህ ያለ እውነተኛ Bottleneck ገዳቢ በክፍል-ፈተና ሊፈተን ይችላል።

> #6593 ን የከፈተው RFC እንዲሁም `bypassCompressionOnRateLimit`
> የተሰኘ ባንዲራ (flag) አቅርቧል። የዚህ ሪፖ `open-sse/services/compression/` ፓይፕላይን
> በወጪው LLM ጥያቄ ላይ የ prompt/context ማጭበርበር ነው (`chatCore.ts`፣
> በ `resolveCompressionSettings`/`selectCompressionStrategy` ብሎክ አካባቢ)፣
> ማለትም በሲስተሙ የተፈጠሩ 429 አካላት ላይ የ HTTP ምላሽ ማጭበርበር አይደለም — ለትክክለኛው bypass
> ባንዲራ የሚዛመድ የኮድ መንገድ የለም። ይህ የ prompt ማጭበርበር ደረጃ ደግሞ በአሁኑ ጊዜ በጥያቄው
> ፓይፕላይን ውስጥ ከ `withRateLimit()` _በፊት_ ይሰራል፣ ስለዚህ ተራው ሙሉ ሲሆን በሚሰጥ
> እምቢ-አለባበስ (queue-full rejection) ላይ እንዲዘለል ማደራጀት ከዚህ issue መስክ በላይ
> የሆነ ለየት ያለ ትልቅ ለውጥ ነው፤ እዚህ በዓላማ **አልተተገበረም** እና የ CPU ማዳን ትርፉ
> የማደራጀቱን አደጋ የሚገባ ከሆነ ለቀጣይ ስራ (follow-up) ተተወ።

### የ Rate-Limit ራስ-ሰር ማንቃት የደህንነት መረብ እና የግንኙነት ጥበቃ (`rateLimitProtection`)

**ራስ-ሰር ማንቃት የደህንነት መረብ** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`፣ ነባር `true`)፦
በነባሪ፣ OmniRoute ለሁሉም ንቁ የ API-key አቅራቢ ግንኙነቶች (`getProviderCategory(provider) === "apikey"`) የ rate-limit ተራ ጥበቃን በራስ-ሰር ያነቃል። ይህ ለ rate-limit ስሜታዊ የሆኑ upstream API ቁልፎች የሚሄዱ ገቢ ጥያቄዎች ወደ upstream 429 ስህተቶች ሳይፈነዱ በ Bottleneck አማካይነት ተራ መስመር ላይ እንዲገቡ እና እንዲቆጣጠሩ ያረጋግጣል። የደህንነት መረቡ በ `RATE_LIMIT_AUTO_ENABLE` የአካባቢ ተለዋዋጭ ሊተካ ይችላል (`false`/`0`/`off` ያሰናክላል፣ `true`/`1`/`on` በግድ ያነቃል)፣ ይህም በዳሽቦርዱ የተቀመጠውን ቅንብር (**ቅንብሮች → Resilience** / `PATCH /api/resilience`) ቅድሚያ ይወስዳል።

**የእያንዳንዱ ግንኙነት `rateLimitProtection` ትርጓሜ፦**
የእያንዳንዱ ግንኙነት rate-limit ጥበቃ በአቅራቢ ግንኙነቶች ላይ ባለው `rateLimitProtection` ቡሊያን መስክ (boolean field) ይከታተላል (በ SQLite ውስጥ እንደ `rate_limit_protection` ተቀምጧል)፦

- **ግልጽ ነቅቷል (`rateLimitProtection === true`)**: የ rate-limit ጥበቃ ለዚህ ግንኙነት በግልጽ ነቅቷል፣ የአቅራቢው ምድብ ምንም እንኳን ወይም ራስ-ሰር ማንቃት የደህንነት መረብ ነቅቶ እንኳን ምንም ለውጥ አያመጣም።
- **ግልጽ ጠፍቷል (`rateLimitProtection === false`)**: ግልጽ ጥበቃን ያሰናክላል፣ ነገር ግን ንቁ የ API-key ግንኙነትን ከአጠቃላይ ራስ-ሰር ማንቃት የደህንነት መረብ **አያወጣም**። በ `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) ውስጥ፣ `false` እና `undefined` እኩል ናቸው፦ `rateLimitProtection === true` ብቻ እንደ ግልጽ ተበልጦ ማስተካከያ (explicit override) ይቆጠራል። `rateLimitProtection` `false` (ወይም ያልተዋቀረ) ከሆነ፣ ንቁ የ API-key ግንኙነት አሁንም የራስ-ሰር ማንቃት ሁኔታውን ያሟላል እና በ rate-limit የተጠበቀ ይቆያል።
- **በግንኙነት ደረጃ ማምለጫ የለም**: ኦፕሬተር ለሌሎች ራስ-ሰር ማንቃትን ንቁ አድርጎ ሲያቆይ "ይህ ነጠላ ንቁ የ API-key ግንኙነት ያለ rate-limit ተራ ጥበቃ መሥራት አለበት" የሚል በአሁኑ ጊዜ መግለጽ አይችልም። የ API-key ግንኙነቶችን ሙሉ በሙሉ ያለ rate-limit ተሮች ለማስሄድ፣ የደህንነት መረቡ በአጠቃላይ መጠፋት አለበት (`RATE_LIMIT_AUTO_ENABLE=false` ወይም `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)።

**የሚደገፉ የጽሑፍ መንገዶች፦**

- **`POST /api/rate-limits`**: ለአንድ ግንኙነት `rateLimitProtection` ን ለመቀያየር (toggle) የሚደገፍ የአስተዳደር የጽሑፍ መንገድ (`{ connectionId: string, enabled: boolean }`)። ይህን በ `enabled: true` መጥራት ግልጽ ጥበቃን ያነቃል፤ በ `enabled: false` መጥራት ግልጽ ጥበቃን ያስወግዳል (ምንም እንኳን ራስ-ሰር ማንቃት ነቅቶ ከሆነ ንቁ የ API-key ግንኙነቶች አሁንም በአጠቃላይ የደህንነት መረብ ስር ይሸፈናሉ)።
- **`PUT /api/providers/[id]`**: በዓላማ `rateLimitProtection` ን ማቀበል ወይም መቀየር **አይችልም** (#11278)። የአቅራቢ ግንኙነት ሜታዳታን በ `PUT /api/providers/[id]` ማዘመን የተቀመጠውን የ rate-limit ጥበቃ ሁኔታ በጭራሽ አይለውጥም።

---

## 6. ቀርፋፋ ፍሰት የሚከታተል (#9709)

የአማራጭ `resilienceSettings.streamRecovery.throughputWatchdog` ጠባቂ አሁንም ቁርጥራጮችን እየላከ ነገር ግን ከተዋቀረው ጠቃሚ የውጤት መጠን በታች የረዳት ውፅዓት የሚያመጣ የወራጅ ፍሰትን ያገኛል። ሆን ተብሎ ከስራ ፈት ጊዜ ማብቂያ የተለየ ነው፡ የልብ ምቶች እና የሜታዳታ ዳግም ማስጀመር የሰዓት ቆጣሪ አይደሉም እና እንደ እድገት አይቆጠሩም። እንዲሁም ከጠንካራ ሙከራ የመጨረሻ ቀን (#9153) የተለየ ነው፣ ይህም የውጤት ጥራት ምንም ይሁን ምን ፍፁም የደህንነት ጣሪያ ነው።

ጠባቂው ፅንስ ከመውጣቱ በፊት የማሞቅ ጊዜን እና ሙሉ በሙሉ የሚሽከረከር መስኮት ያስፈልገዋል. ከቻት ማጠናቀቂያ የጽሁፍ ዴልታዎችን ይቆጥራል እና ምላሾች API ውፅዓት ክስተቶች (ወግ አጥባቂ UTF-8 ባይት ተኪ)፣ የአጠቃቀም-ብቻ እና ባዶ ክስተቶችን ችላ ይላል፣ እና የመሳሪያ ጥሪ ወይም የማመዛዘን ክስተቶች በበረራ ላይ እያሉ ፍርድን ያቆማል። በነባሪነት ተሰናክሏል እና በ `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ሊነቃ ይችላል (ያ የ env እሴት ነባሪው — የተቀመጠ `resilienceSettings.streamRecovery.throughputWatchdog.enabled` ቡሊያን ያሸንፋል፤ በዚህ መመሪያ አናት ላይ ያለውን env-vs-dashboard ቀዳሚ ማስታወሻ ይመልከቱ)። መስኮቱ, ማሞቂያ, ዝቅተኛው ፍጥነት እና አነስተኛ መጠን ያለው ውፅዓት በተለመደው የመልሶ ማቋቋሚያ-ቅንጅቶች መደበኛነት ንብርብር የተገደቡ ናቸው.

ሲነቃ፣ የጠባቂ ውርጃ የሚተገበረው በንቃት ወደ ላይ ባለው ሙከራ ላይ ብቻ ነው። ከማንኛውም ደንበኛ ከሚታዩ ባይቶች በፊት፣ ያለው ተመሳሳዩ መለያ ቀደም-የማገገሚያ መንገድ ሙከራውን እንደገና ሊከፍት ይችላል። ከተፈፀመ በኋላ ዥረቱ በጭፍን አይጫወትም; አሁን ያለው የአስተማማኝ የመሃል ዥረት ቀጣይ ውል ብቻ ነው ቅጥያ መስፋት የሚችለው። ማጠናቀቅ በነጠላ-ምት ይቀራል፣ ስለዚህ የአጠቃቀም ሒሳብ አያያዝ እና ሴማፎር መልቀቅ የተባዙ አይደሉም።

---

## 7. የUpstream ሁኔታ እንደገና መግለጽ (በስህተት የተገለጹ የኮታ ስህተቶች)

**ወሰን፦** ጊዜያዊ የኮታ መሟጠጥን በተሳሳተ HTTP ሁኔታ የሚያሳውቅ አንድ upstream gateway።

**ዓላማ፦** የሚያሳስት ሁኔታን ከ**መመደብ በፊት** ማስተካከል፣ በዚህም downstream ተጠቃሚዎች (የfallback engine፣ የcombo aggregation፣ እና ለclient የሚቀርበው ምላሽ) የስህተቱን እውነተኛ እንደገና ሊሞከር የሚችል ባህሪ እንዲያዩ።

አንዳንድ gateways ጊዜያዊ የኮታ መሟጠጥን እንደገና ሊሞከር በማይችል HTTP
ሁኔታ ያሳውቃሉ። `agentrouter.org` ከመደበኛው `429` ይልቅ `403` (አንዳንድ ጊዜ `400`) ከቻይንኛ ይዘት
(`用户额度不足` / `额度不足`) ጋር ይመልሳል። እንደ Claude
Code ያሉ clients `403`ን እንደ ቋሚ ስህተት ስለሚቆጥሩ ክፍለ ጊዜውን ያቋርጣሉ፤ እና ማስተካከያ ከሌለ
fallback engine ይህንን እንደ `AUTH_ERROR` እንጂ እንደ የኮታ
ክስተት አይመድበውም።

**ትግበራ፦**

- የምዝገባ + ማዛመጃ `open-sse/config/upstreamStatusRestatement.ts` — በ `applyStatusRestatement()` በኩል የሚዛመድ የደንቦች ዝርዝር ለእያንዳንዱ አቅራቢ (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)።
- የጥሪ ቦታ፦ በ`open-sse/handlers/chatCore.ts` ውስጥ ያለው
  `providerFailure:` block (በ3654ኛው መስመር አካባቢ)፣ `parseUpstreamError()` የupstream
  ምላሽን ከስህተት HTTP ሁኔታ ጋር (`!providerResponse.ok`) ካተነተነ በኋላ እና
  ማንኛውም መመደብ ከመከናወኑ በፊት፣ ስለዚህ እያንዳንዱ downstream ተጠቃሚ የተስተካከለውን
  ሁኔታ ያያል። በ`200` SSE stream ውስጥ የተካተቱ ስህተቶች የተለየ፣
  በኋላ በሚከናወን የstream ትንተና መንገድ ይከናወናሉ፣ እና ዛሬ **በዚህ hook
  አይሸፈኑም** — ይህ የታወቀ ገደብ ነው፣ እስካሁን ለagentrouter የተሳሳተ ሁኔታ አስፈላጊ
  አይደለም (ይህ ሁኔታ እንደ የስህተት HTTP ሁኔታ ስለሚታይ)።
- የእንደገና ሙከራ ብቁነት፦ `429` በ`RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`) ውስጥ ስለሚገኝ፣ እንደገና የተገለጸ ስህተት
  እንደ የማይሰራ `403` ከመታየት ይልቅ እውነተኛ የእንደገና ሙከራ ጊዜ ያለው ምላሽ ይይዛል።
- ሠራሽ የ`60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) የተስተካከለው ምላሽ
  ለ**client** የሚነግረው ብቻ ነው፤ ይህ በራሱ የconnection ውስጣዊ የማቀዝቀዣ/የመቆለፊያ ጊዜ
  አይደለም — ይህ የሚቆጣጠረው የተስተካከለውን ስህተት በትክክል በሚያስተናግደው
  ማንኛውም ዘዴ በተናጠል ነው (የConnection Cooldown እየጨመረ የሚሄድ backoff፣ §2፣ ለAPI-key
  providers መነሻ `3s`፤ ወይም Model Lockout፣ §3፣ እንደ agentrouter ላሉ በየmodel የኮታ አቅራቢዎች)።
  Router ለclient ከሚያሳውቀው የ`60s` ጊዜ በፊት በውስጥ እንደገና ለመሞከር ብቁ ሊሆን ይችላል —
  ይህ ሆን ተብሎ የተተወ የደህንነት ስፋት ነው፣ ሳንካ አይደለም።

ቋሚ ስህተቶች (የagentrouter `无权访问模型` — ይህንን model ለመድረስ ምንም ፈቃድ የለም) በፍጹም
እንደገና አይገለጹም፦ `excludeMarkers` ምልክቱ በ`textMarkers` ቢገኝም ደንቡን ይሽራል፣
ስለዚህ ስህተቱ የመጀመሪያውን ሁኔታ ይጠብቃል እና ለዘላለም ምንም እንደገና አይሞከርም። ተዛማጁ
የአቅራቢ መመደቢያ ደንብ
(`agentrouter-model-access-denied` በ`open-sse/config/providerErrorRules.ts`፦
`reason: "auth_error"`፣ `scope: "model"`፣ የታወጀ `6h` መነሻ የማቀዝቀዣ ጊዜ) በ`checkFallbackError` (`open-sse/services/accountFallback.ts`)
ከአጠቃላይ apikey-category `FORBIDDEN` early-return በፊት ይመረመራል፤ ይህም በ
`honorsRuleLockScope(provider)` ላይ የተመሠረተ ነው (#10334 — በአሁኑ ጊዜ በ
`providerErrorRules.ts` ውስጥ ባለው `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist በኩል ለagentrouter ብቻ የሚሰራ)። የደንቡ
የታወጀው የ6h ማቀዝቀዣ ጊዜ እንደ `fallbackResult.baseCooldownMs` ይተላለፋል፣ ነገር ግን አሁንም
ቀድሞ ወደነበረው በየmodel የኮታ መቆለፊያ መንገድ (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`) ይገባል (#10334 ከማቀዝቀዣ ጊዜ ምንጭ በስተቀር ምንም ለውጥ አላመጣበትም)፦
እንደሌሎች ሁሉም የmodel መቆለፊያዎች ወደ operator `mlSettings.maxCooldownMs`
(ነባሪ `1_800_000ms` / 30min) ዝቅ ተደርጎ ይገደባል፤ እና _የተቀመጠው የመቆለፊያ ምክንያት_
ቀድሞ የነበረው hardcoded `"forbidden"` ሆኖ ይቀጥላል፣ የደንቡ `"auth_error"` አይሆንም — ከመጨረሻ እስከመጨረሻ የሚከበረው
የማቀዝቀዣ ጊዜው ብቻ ነው፣ የምክንያት ሕብረቁምፊው አይደለም። Connection ራሱ ንቁ ሆኖ ይቆያል፤
በዚያው connection ላይ ያሉ እህት models አይነኩም።

እንደገና የተገለጹ የኮታ ስህተቶች (`额度不足`) በproduction ውስጥ ወደ አቅራቢ ደንብ ይደርሳሉ
(`agentrouter-user-quota-exhausted`፦ `reason: "quota_exhausted"`፣ `scope:
"connection"`፣ የራሱ የታወጀ ማቀዝቀዣ ጊዜ የለውም — የpersistence layer የscaled backoff ነባሪ ይተገበራል)። ከ#10334 ጀምሮ፣ `scope` በ
`ProviderErrorRuleMatch` ከመጨረሻ እስከመጨረሻ ይጠቀማል፣ ነገር ግን **በ
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist ውስጥ ላሉ አቅራቢዎች ብቻ** (`providerErrorRules.ts` —
ዛሬ `"agentrouter"` ብቻ፣ በ`honorsRuleLockScope()` በኩል የሚቆጣጠር)። ለሌሎች አቅራቢዎች ሁሉ
`scope` እንደቀድሞው መረጃ ሰጪ ብቻ ሆኖ ይቆያል፣ ከ#10334 በፊት እንደነበረው።
`checkFallbackError` የተዛመደውን የደንብ scope እንደ `fallbackResult.ruleScope` ያሳያል፤
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ደግሞ `ruleScope` እንደ በconnection ላይ ሰፊ እና ራሱን የሚያገግም ምልክት በደህንነት ሊከበር እንደሚችል የሚያረጋግጥ የጋራ guard ነው
(scope `"connection"`፣ reason `quota_exhausted`፣ በፍጹም `permanent` አይደለም፣ በፍጹም
`creditsExhausted` አይደለም — ወደፊት scope `"connection"`ን ከቋሚ የaccount ሁኔታ ጋር እንዳይጣመር የሚከላከል መከላከያ)። ሁለት ተጠቃሚዎች ይህንን ይጠራሉ፦

- **ጽናት** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): ወደ ማለፊያ-አቅራቢው ውስጥ ከመውደቅ ይልቅ** በአንድ ሞዴል** የመቆለፊያ ቅርንጫፍ (ኤጀንትሮውተር `passthroughModels: true` → `hasPerModelQuota()` `true` ይመልሳል)፣ ይተገበራል** ጊዜያዊ ግንኙነት ማቀዝቀዝ** — `testStatus: "unavailable"` + `rateLimitedUntil`፣ በጭራሽ ተርሚናል ሁኔታ (`credits_exhausted`/`banned`/`expired`) — ስለዚህ ግንኙነቱ አንድ ጊዜ ቀዝቀዝ ካለቀ በኋላ በራሱ ይመለሳል ። ከ `disableCooling: true` (#2997) ጋር ለሚገናኙ ግንኙነቶች ተዘልሏል፡ መርጦ መውጣት እንዲሁ በየሞዴሉ መቆለፍን ስለሚዘል ግንኙነቱ እንደ ራውተር ይቆያል (ከዚህ በታች ያለውን "በየግንኙነት ማቀዝቀዣ መርጦ መውጣት" የሚለውን ይመልከቱ)።
- **ተመሳሳይ ጥያቄ ጥምር ማዘዋወር** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ተመሳሳይ ጠባቂ ወደ ውስጥ-ማህደረ ትውስታ `exhaustedConnections` ስብስብ, keyed `${provider}:${connectionId}` ጋር ያለውን ግንኙነት ምልክት ያደርጋል. ይህ የቀረውን ተመሳሳይ ጥያቄ ዒላማውን ብቻ ይዘልላል - ራሱ ራሱ ያን ትክክለኛ `connectionId`_ በራሱ ዒላማ ነገር (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` ከ `exhaustedConnections` ፍለጋ በፊት) — ግልጽ የሞዴል ዝርዝር ጥምር፣ `X-OmniRoute-Selected-Connection-Id` ወይም እህት ኢላማዎች የራሳቸው `connectionId` ያልያዙ እና አንዱ በአንድ መላኪያ ብቻ የሚፈታ፣ ከጭንቅላቱ የማይዛመድበት። ለዚያ የተለመደ ጉዳይ፣ የቀረውን እግር እንደገና ጥቅም ላይ የሚውለውን የድካም መለያ መልሶ መጠቀም NOT ነው ይህ አዘጋጅ — ከላይ ያለው ዘላቂነት ያለው ንብርብር ነው (የግንኙነቱ `rateLimitedUntil` አሁን ወደፊት ነው) ከዚሁ ጠባቂ ማፈን `transientRateLimitedProviders` ጋር ተዳምሮ ለውድቀቱ ("ባለሁለት ደረጃ ንድፍ" እና በ `isAgentrouterConnectionQuotaScope` ቅርንጫፍ ላይ ያለው ኮድ አስተያየት በ `targetExhaustion.ts` ውስጥ `open-sse/services/combo.ts:1005-1013` `allowRateLimitedConnection` ግራ ያልገባበት)። `combo.ts`, `:2734-2738`) ለአቅራቢው ቀሪ እግሮች NOT ይመታል፣ስለዚህ የማረጋገጫ ምርጫ `rateLimitedUntil` ማጣሪያ (`src/sse/services/auth.ts:1238`) በመደበኛነት ይከበራል እና የቀረው እግር ወይ የተለየ አሁንም ብቁ የሆነ የኤጀንትራውተር ግንኙነት ይመርጣል ወይም ምንም ምስክርነት ከሌለው — ወደ ግንኙነቱ እንዲመለስ አያስገድደውም ይህ ቅርንጫፍ ልክ እንደቀዘቀዘ።

### የሁለት-ደረጃ ንድፍ፦ የሁኔታ መግለጫን እንደገና መስጠት፣ ከዚያም መመደብ

የሁኔታ መግለጫን እንደገና መስጠት (`upstreamStatusRestatement.ts`) እና የአቅራቢ
መመደቢያ ደንቦች (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) በአቅራቢ መለያ እና በጽሑፍ ምልክቶች ላይ የሚመሰረቱ የተለያዩ መዝገቦች ናቸው፣ ነገር ግን በተለያዩ ቦታዎች ይሰራሉ እና የተለያዩ ዓላማዎችን ያገለግላሉ፦ መግለጫን እንደገና መስጠት በ `chatCore.ts` ውስጥ የ HTTP ሁኔታን ቀደም ብሎ ይጽፋል፤ የመመደቢያ ደንቦች ደግሞ በ `checkFallbackError()` (`open-sse/services/accountFallback.ts`) ውስጥ የመጠባበቂያ `reason` እና የመቆለፊያ `scope` (`model` / `provider` / `connection`) ይመርጣሉ።

የመመደቢያ ደንቦች ሙሉ የስህተት **ጽሑፍ**ን የሚመለከቱት በ `providerErrorRules.ts` ውስጥ በ `FULL_TEXT_RULE_PROVIDERS` የተፈቀዱ አቅራቢዎች ላይ ብቻ ነው (እንደ `额度不足` ያሉ የሰውነት ምልክቶችን ለማዛመድ ያስፈልጋል) — በአሁኑ ጊዜ `"agentrouter"` ብቻ ነው። ለሌሎች ሁሉ **አብሮ ለተገነቡ ካታሎግ** አቅራቢዎች፣ `checkFallbackError` ለ `getProviderErrorRuleMatch` የሚያቀርበው የተዋቀረውን ስህተት (`{code, type}`) ብቻ ነው፤ ይህ ለራስጌ/ሁኔታ/ኮድ ላይ ለተመሰረቱ ደንቦች በቂ ነው፣ ነገር ግን ለሰውነት-ጽሑፍ ምልክቶች ዕውር ነው። አጋዡ `resolveRuleMatchBody()` ይህን ምርጫ ያከናውናል፦ በዝርዝሩ ውስጥ ላሉ አቅራቢዎች ሙሉ የስህተት ጽሑፍ፣ ከዚያ ውጭ ላሉት ደግሞ የተዋቀረው ስህተት። `FULL_TEXT_RULE_PROVIDERS` ላይ **አብሮ የተሰራ** አቅራቢን መጨመር ግልጽ የአቅራቢ-በ-አቅራቢ መርጦ መፍቀድ ነው — ይህ ዝርዝሩ ላይ ላልተጠቀሰ እያንዳንዱ አቅራቢ ነባሪ መንገድ ከባይት ደረጃ ሳይቀየር እንዲቆይ የተደረገ ነው።

የአንድ ደንብ `scope` (`model` / `provider` / `connection`) ከ `FULL_TEXT_RULE_PROVIDERS` የተለየ የመርጦ መፍቀድ ነው፦ `checkFallbackError` ይህን እንደ `fallbackResult.ruleScope` ብቻ ያሳያል፣ እና የታችኛው ክፍል ተጠቃሚዎች ከመረጃ ሰጪ መለያ የበለጠ እንደሆነ የሚያከብሩት በዚያው ፋይል ውስጥ በ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` የተፈቀዱ አቅራቢዎች ላይ ብቻ ነው (በ `honorsRuleLockScope()` በኩል ይቆጣጠራል — ዛሬ `"agentrouter"` ብቻ)። አቅራቢው በዚያ ዝርዝር ውስጥ ከተካተተ በኋላ `scope: "connection"` ግጥሚያ በትክክል ምን እንደሚያደርግ ከላይ ያለውን "እንደገና የተገለጹ የኮታ ስህተቶች" ይመልከቱ።

**#11104 — በኦፕሬተር የታወጁ ደንቦች ሁለቱንም የፈቃድ ዝርዝሮች ያልፋሉ።** ኦፕሬተር ይህን ፋይል ሳያስተካክል በ `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) በኩል በሩጫ ጊዜ ለእያንዳንዱ አቅራቢ ደንብ ማወጅ ይችላል። የኦፕሬተር ደንብን በ `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` ላይ ማስገደድ — እነዚህ ዝርዝሮች የተዘጋጁት አብረው የተገነቡ የካታሎግ ደንቦችን ነባሪ ባህሪ ለመጠበቅ ነው — ለዝርዝሮቹ አስቀድመው ከተዘረዘሩት አቅራቢዎች ውጭ ላሉ ሁሉ የቅንብር ዘዴውን ከንቱ ያደርገዋል፤ ምክንያቱም ደንቡን ማወጅ ራሱ የኦፕሬተሩ ግልጽ የመርጦ መፍቀድ ነው። `resolveRuleMatchBody()` እና `honorsRuleLockScope()` ሁለቱም መጀመሪያ `hasOperatorRuleForProvider()`ን ይመለከታሉ፦ የኦፕሬተር ደንብ ያለው አቅራቢ በሁለቱም ዝርዝሮች ውስጥ ቢኖርም ባይኖርም ጥሬውን የስህተት ጽሑፍ ያገኛል፣ እና የታወጀው `scope` ይከበራል።

**በኦፕሬተር የታወጁ ደንቦች** (`OperatorProviderErrorRule`)፦ እያንዳንዱ ደንብ እንደ አማራጭ `status` እና እንደ አማራጭ `match` አለው (`match` በስህተት ጽሑፍ ውስጥ የሚፈለግ ቀላል፣ ፊደል-ትልቅና-ትንሽን የማይለይ substring ነው፤ በፍጹም RegExp አይደለም፣ ስለዚህ ReDoS ሊያስከትል አይችልም)፣ እና ከሁለቱ ቢያንስ አንዱን መያዝ አለበት። ሁለቱም ከተሰጡ AND ይደረጋሉ፤ ያልተሰጠ መስክ ማንኛውንም ነገር ያዛምዳል፣ ስለዚህ `{match: "insufficient_quota"}` ያንን ኮድ የያዘ ማንኛውንም ሁኔታ ያዛምዳል። መጀመሪያ የሚዛመደው ደንብ ያሸንፋል። `cooldownMs` እስከ 30 ቀናት ይቀበላል፤ በአጠቃላይ ቢበዛ 50 ደንቦች ሊኖሩ ይችላሉ።

**ሁሉንም የሚሸፍኑ ነባሪዎች** (`settings.providerErrorDefaults`, በፈቃደኝነት የሚነቃ፣ በ
`setOperatorProviderErrorDefaults` የሚዘጋጅ): `{[provider]: {cooldownMs, scope?, reason?}}`
ከ1 ደቂቃ እስከ 30 ቀናት ያለ `cooldownMs`። ነባሪው የሚተገበረው ምንም
የኦፕሬተር ደንብ እና ምንም አብሮ የተሰራ የካታሎግ ደንብ ካልተዛመደ ብቻ ነው፣ እንዲሁም በ 402, 403, 408,
429 እና 5xx ስህተቶች ላይ ብቻ ይሠራል። የጥያቄ ቅርጽ ስህተቶች (400, 404, 409,
413, 422) እና ብቸኛ 401ዎች የራሳቸውን አያያዝ ይጠብቃሉ። ግልጽ
`reason` ካልተሰጠ፣ ምክንያቱ ከሁኔታው ይመጣል፤ `classifyError` እንደሚያደርገው በተመሳሳይ መንገድ። ነባሪን መግለጽ ለ
`hasOperatorRuleForProvider()` እንደ የኦፕሬተር ደንብ ይቆጠራል፤ ስለዚህ `scope` (ነባሪው
`"connection"`) ይከበራል። የነባሪው ውጤታማ የማቀዝቀዣ ጊዜ ከ`cooldownMs` እና ከአቅራቢው
የራሱ የድጋሚ ሙከራ ፍንጭ (`Retry-After`,
`x-ratelimit-reset` ወይም በሰውነቱ ውስጥ ያለ የreset ፍንጭ፣ የግንኙነት-ማቀዝቀዣ ቅንብሩ
“የላይኛው አቅራቢ የድጋሚ ሙከራ ፍንጮችን ተጠቀም” ሲነቃ ሞተሩ የሚያከብረው ያው ፍንጭ)
የሚበልጠው ነው፤ ስለዚህ ነባሪው አጭር የላይኛው አቅራቢ ፍንጭን ሊያራዝም ይችላል እንጂ እውነተኛ የreset ጊዜን በፍጹም ሊያሳጥር አይችልም። ግልጽ የኦፕሬተር ደንብ ትክክለኛውን `cooldownMs` ይጠብቃል። ደንብም ሆነ ነባሪ በ
`markAccountUnavailable` ውስጥ ያሉትን የግንኙነት-ማቀዝቀዣ ጥበቃዎች አያልፉም፤ ንቁ እና ረዘም ያለ
ማቀዝቀዣ ጊዜ በፍጹም አይሳጥርም፣ እንዲሁም የመጨረሻ ሁኔታ በፍጹም አይተካም። በ
`checkFallbackError` ውስጥ ቀደም ብለው የሚሠሩት አብሮ የተሰሩ የጽሑፍ መለያዎች (ክሬዲቶች ተጠናቀዋል፣ ዕለታዊ ኮታ፣ መለያ ተቦዝኗል) አሁንም ለራሳቸው ሐረጎች ቅድሚያ ይወስዳሉ።

**የታወቀ ክፍተት — `providerRuleRegistry` ለ HTTP 400 በፍጹም አይመረመርም።**
የ`checkFallbackError` `BAD_REQUEST` ቅርንጫፍ ሁኔታ 400ን ሙሉ በሙሉ በራሱ የንድፍ ድርድሮች
(`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` ወዘተ በ`accountFallback.ts`) ይመድባል፤ ከዚያም ከላይ ያለው
`configuredRule`/`getProviderErrorRuleMatch` ቅርንጫፍ ከመድረሱ በፊት ይመለሳል።
`status: 400` ያለው አብሮ የተሰራ የካታሎግ ደንብ (ወይም የኦፕሬተር ደንብ) በአገባብ ትክክል ቢሆንም በፍጹም አይሠራም። በአሁኑ ጊዜ ምንም ያለ ደንብ 400ን አይመለከትም፤ ስለዚህ በምርት ላይ ምንም ነገር አይነካም — ነገር ግን ወደፊት የሚመጣ 400 ደንብ መጀመሪያ ይህ ቅርንጫፍ እንዲነካ ይፈልጋል፤ ይህም ደንብ ከመጨመር የበለጠ ሰፊ ለውጥ ነው (ቀድሞውኑ በንድፍ-ድርድር አያያዝ ላይ የሚመሰረቱ ለእያንዳንዱ አቅራቢ 400ን እንደገና ይመድባል)፣ እና ለአንድ አቅራቢ ደንብ ብቻ ከሚደረግ ለውጥ ውጭ ነው።

### አዲስ ኮታን በስህተት የሚገልጽ ጌትዌይ መጨመር

1. አንድ የደንብ ድርድር በ`statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`) ይመዝግቡ። `textMarkers`
   ለአቅራቢው የተለዩ እንዲሆኑ ያድርጉ፤ ከ
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ጋር የሚጋጩ
   አጠቃላይ የእንግሊዝኛ ሐረጎችን በፍጹም እንደገና አይጠቀሙ።
2. እንደ አማራጭ፣ ትክክለኛውን የመቆለፊያ ወሰን ለመምረጥ የምደባ ደንቦችን በ
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ይመዝግቡ
   (`connection` ለመላ መለያው ኮታ፣ `model` ለእያንዳንዱ ሞዴል ስህተቶች)። ይህ እርምጃ በምርት ላይ የሚሠራው ደንቦቻቸው ሙሉውን የስህተት ጽሑፍ (የሰውነት ምልክቶች) ለሚፈልጉ አቅራቢዎች ብቻ ነው፤ የአቅራቢውን መለያ በተመሳሳይ ፋይል ውስጥ ወደ `FULL_TEXT_RULE_PROVIDERS` ይጨምሩ — ካልሆነ `checkFallbackError` ለደንቡ የሚያስተላልፈው የተዋቀረውን
   `{code, type}` ስህተት ብቻ ነው፣ እና የሰውነት-ጽሑፍ ደንብ በቀጥታ ትራፊክ ላይ በፍጹም አይዛመድም። በ
   `status`/`headers` ላይ ብቻ የሚዛመዱ ደንቦች (እንደ Opencode ወይም Minimax ያሉ) ይህን የፈቃድ ማስገቢያ አይፈልጉም። በተናጠል፣ ደንቡ `scope: "connection"` ካወጀ እና ዓላማው ትክክለኛ ለግንኙነት-ሁሉ የሚሠራ ማቀዝቀዣ ከተመሳሳይ ጥያቄ ጥምር-መዝለያ ጋር (መረጃ ሰጪ መለያ ብቻ ሳይሆን) ከሆነ፣ የአቅራቢውን መለያ ወደ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` በዚያው ፋይል ውስጥ ይጨምሩ — ይህ ነው በ
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) ውስጥ እንደ `isAgentrouterConnectionQuotaScope()` ያለውን አጠቃቀም እና
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) የሚቆጣጠረው፤ ያለዚህ `scope`
   አሁንም በ`fallbackResult.ruleScope` ውስጥ ይተላለፋል፣ ነገር ግን በእሱ ላይ ምንም እርምጃ አይወሰድም።
3. ከ
   `tests/unit/upstream-status-restatement.test.ts`
   እና `tests/unit/agentrouter-error-rules.test.ts` ጋር የሚመሳሰሉ የአሃድ ሙከራዎችን ይጨምሩ (የ
   not-permanent / not-creditsExhausted ጥበቃዎችን ጨምሮ፣ እና — አቅራቢው የፈቃድ ዝርዝሩን ከፈለገ — `resolveRuleMatchBody()` ሙሉውን ጽሑፍ ለዚያ አቅራቢ ብቻ እንደሚመልስ የሚያረጋግጥ ሙከራ)።

በ`chatCore.ts`፣ `classifyError` ወይም combo ላይ ምንም ለውጥ አያስፈልግም።

#### በባልዲ የተሰራ መቆለፊያ (#10880)

በ `EGRESS_BUCKETED_LOCK_PROVIDERS` (ክፍት ኮድ ቤተሰብ) ውስጥ ያሉ አቅራቢዎች በአይ ፒ የተጨማለቀ የወራጅ ዥረት ይያዛሉ (የክፍት ኮድ ነፃ እርከን IP-bucketed ነው እንጂ በሂሳብ ባልዲ አይደለም — #9611 ይመልከቱ): status-429 የተመደበ `quota_exhausted`** ወይም** `rate_limit_exceeded` ሁሉንም የተፈቀደ-የተዘረዘሩ-ቤተሰብ ግንኙነት ያቀዘቅዘዋል፣የመጨረሻው የታወቀ egress IP ካልተሳካው ግንኙነት ጋር ይዛመዳል፣ማሽከርከር ከመሞከራቸው በፊት — N-1 ዋስትና ያልተገኙ የላይ ዥረት ጥሪዎችን በማስወገድ ( #10460/#10525 ጋር ተመሳሳይ ቅርፅ)። `rate_limit_exceeded` ሆን ተብሎ ይካተታል፡ በ `markAccountUnavailable` መንገድ ላይ የክፍት ኮድ ደንቦቹ በጭራሽ አይዛመዱም ( headers/body ለ `checkFallbackError` አይሰጥም፣ በ `FULL_TEXT_RULE_PROVIDERS` ውስጥ የተከፈተ ኮድ የለም)፣ ስለዚህ 429 ሰውነቱ የደንበኝነት ምዝገባ-ኮታ ጽሑፍን የያዘው ("ወርሃዊ የአጠቃቀም ወሰን ላይ ደርሷል") `quota_exhausted` በኮታ-ጽሑፍ ውድቀት (`buildSubscriptionQuotaFallback`) ከመድረሱ በፊት `status_429` ይመደባል ( `accountFallback.ts`) — ከኮታ-ጽሁፍ-ነጻ 429 (ተራ መጠንን የሚገድብ) በ `status_429` ደንቡ `rate_limit_exceeded` ተብሎ ሲመደብ እና አሁንም የ IP ቤተሰብን ያቀዘቅዛል። ለተፈቀደላቸው አቅራቢዎች የአይፒ-ባልዲ ያለው የዋጋ ገደብ ልክ እንደ ኮታ ተመሳሳይ ምልክት ነው። ትክክለኛ ገደቦች፡-

- **ምርጥ ጥረት** : መቆለፊያው የግንኙነቱን የመጨረሻ የታወቀ `egress_ip` ከ `proxy_logs` (24h መስኮት፣ የተመሳሰለ፣ ምንም መሸጎጫ የለም) ይፈታል። የቀዝቃዛ መሸጎጫ (egress IP በጭራሽ አልተመረመረም) ወይም ምንም ረድፍ → አልተሳካም ግንኙነቱ አሁንም በቅርንጫፉ ይቀዘቅዛል (እንደ ዛሬው ተመዝግቧል) ምንም ወንድም ወይም እህት ብቻ አልተቆለፈም።
- **መቼም ተርሚናል** : ማቀዝቀዣው የሚያድስ የኮታ መስኮት ነው (`testStatus: "unavailable"`); ቋሚ ሁኔታ ከአይፒ-ደረጃ ምልክት ፈጽሞ የተገኘ አይደለም. `disableCooling` ግንኙነቶች ቅርንጫፉን ሙሉ በሙሉ ይዝለሉ።
- **ለተፈቀደው ቤተሰብ የጥራጥሬነት ለውጦችን ቆልፍ** ይህ የወንድም እህት ማመቻቸት ብቻ ሳይሆን የቦታ ለውጥ ነው። ክፍት ኮድ `passthroughModels` አቅራቢ ነው፣ ስለዚህ ከዚህ ቅርንጫፍ በፊት 429 በMODEL መቆለፊያ አዘጋጀ። ምንም ወንድም ወይም እህት ከሌለው ነጠላ ግንኙነትን የሚያካሂድ ኦፕሬተርን ጨምሮ የግንኙነት ማቀዝቀዣ — ይፈጥራል። ያ የክፍት ኮድ ደንብ ሠንጠረዥ በትክክል ያወጀው (`scope: "connection"`፣ `providerErrorRules.ts`) ቅንነት ነው፣ እስካሁን አልተከበረም ምክንያቱም opencode በ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ውስጥ የለም። ቅርንጫፉ ያልተሳካውን የግንኙነቱን ማቀዝቀዝ + `backoffLevel` ራሱ ይጽፋል፣ በግንኙነት ስፋት ያለውን የኤጀንትራውተር ቅርንጫፍ በማንፀባረቅ እና — በእያንዳንዱ ሞዴል ብሎክ ይመልሳል እና ከታች ያለው አጠቃላይ መንገድ በጭራሽ አይደረስም።
- **ጥምር ተካትቷል።** ልክ እንደ ኤጀንትራውተር ቅርንጫፍ፣ ስፔስ ሆን ብሎ `persistUnavailableState`/`isCombo` ን ዝቅ ያደርገዋል ጥምር ደዋይ ወደ 429 ይተገበራል። በአንድ ሞዴል መቆለፍ የዚህ ወሰን ደካማ ቅርፅ አይደለም፣ የተሳሳተ አሃድ ነው፡ ስለደከመው IP ምንም አይልም፣ ስለዚህ ጥምር ማሽከርከር አንድ የተረጋገጠ-ያልተሳካ ጥሪ በእያንዳንዱ ወንድም ማቃጠል ይቀጥላል።
- **የእህት እና የእህት ደህንነት** : ወንድም ወይም እህት አስቀድሞ ተርሚናል (banned/credits_exhausted) ወይም ቀድሞውንም በረዥም ማቀዝቀዣ ውስጥ በፍፁም አይፃፍም።
- **ልዩ የተፈቀደ ዝርዝር** `EGRESS_BUCKETED_LOCK_PROVIDERS` ማስፋፋት ግልጽ የሆነ የባለቤት ውሳኔ ነው; አጠቃላይ ሽቦ የለም (ስርዓተ-ጥለት #10334/#10419)። የወንድም እህት መጠይቁ ያንኑ የተፈቀደ ዝርዝር እንደ SQL ቃል በቃል ከመድገም ይልቅ ያስራል፣ ስለዚህ ማስፋት የአንድ መስመር ለውጥ ሆኖ ይቆያል።
- **የ Egress IP ሽክርክሪት, ሁለቱም አቅጣጫዎች** : የመፈለጊያ መስኮቱ (24 ሰ) ከ egress-IP cache TTL (5 ደቂቃ) በጣም ሰፊ ነው, ስለዚህ "የመጨረሻው የታወቀ IP" ታሪክ እንጂ የአሁኑ ሁኔታ አይደለም. የግንኙነቱ ተኪ በመስኮቱ ውስጥ ከተሽከረከረ መቆለፊያው ሊሆን ይችላል።** ናፍቆት** የእውነት የተጋራ IP (የተቀዳው IP አዲሱ፣ ያልተሟጠጠ ነው) — እና በተመጣጣኝ መልኩ ሊሆን ይችላል።** ቀዝቀዝ ያለ ወንድም ወይም እህት ከዚያ በኋላ ዞሯል** ከደከመው IP. ሁለተኛው ጉዳይ ወንድም እህት አንድ አሪፍ መስኮት ያስከፍላል; ሁለቱም ተቀባይነት ያላቸው በታሪክ ላይ የተመሰረተ የምርጥ-ጥረት ገደቦች ናቸው።
- **ወጪ** ሁለት የታሰሩ የ `proxy_logs` ቅኝቶች (በመስኮት በ `idx_pl_timestamp` የተጣራ) ፣ በ 429 ድግግሞሽ ብቻ። አዲስ መረጃ ጠቋሚ የለም (ፍልሰት 134 YAGNI)። በመጠኑ መጠን በእውነተኛ ትራፊክ DB ቅጂ ላይ ይለካል; ከፍተኛ-የተሰራ ምሳሌ በተመሳሳዩ መስኮት ውስጥ በተመጣጣኝ ተጨማሪ ረድፎችን ይይዛል።

---

## ሌሎች የመቋቋም ባህሪዎች

- **22 የማዞሪያ ስልቶች** (ቅድሚያ፣ ክብደት ያለው፣ ክብ-ሮቢን፣ አውድ ቅብብሎሽ፣ ሙላ-መጀመሪያ፣ p2c፣ በዘፈቀደ፣ ብዙም ጥቅም ላይ ያልዋለ፣ ወጪ-የተመቻቸ፣ ዳግም ማስጀመር-አወቀ፣ ዳግም ማስጀመር-መስኮት፣ ጊዜው ያለፈበት-መጀመሪያ፣ የጭንቅላት ክፍል፣ ኮታ-ሚዛን፣ ጥብቅ- የዘፈቀደ፣ አውቶ፣ lkgp፣ አውድ-የተመቻቸ፣ መሸጎጫ-የተመቻቸ፣ [AUTO-COMBO.md](../routing/AUTO-COMBO.md) ይመልከቱ) —
- **ዳግም አስጀምር አውቆ ማዘዋወር** (v3.8.0) — ለግንኙነቶች ቅድሚያ የሚሰጠው በኮታ ዳግም ማስጀመሪያ ጊዜ ነው።
- **የበስተጀርባ ሁነታ መበላሸት** — በቻት ማጠናቀቂያ ውስጥ የሚያልፍ Responses API ጥያቄ `background: true` ያጣ እና በተመሳሳይ ጊዜ ያጠናቅቃል፣ በምዝግብ ማስታወሻው ውስጥ ካለው ማስጠንቀቂያ ጋር። Responses API በቀጥታ የሚጠቀሙ አቅራቢዎች እስካሁን አይደግፉትም [፡ መላ መፈለግን](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) ይመልከቱ።
- **ተለዋዋጭ መሣሪያ ገደብ ማወቅ** — የመሳሪያ ቆጠራ ገደቦች ሲደርሱ አቅራቢዎችን ይደግፋሉ።
- **የድንገተኛ ውድቀት** — የሚቆጣጠረው `OMNIROUTE_EMERGENCY_FALLBACK`; ኦፕሬተሮች እንደገና ሳይጀምሩ ከባህሪ ባንዲራዎች ገጽ ሊሽሩት ይችላሉ። ጥምር ኢላማዎች እና አውቶሜትድ መመርመሪያዎች (የዳሽቦርዱ መለያ ሙከራ፣ የኮምቦ የቀጥታ ሙከራ፣ ግምገማዎች) በጭራሽ አይወስዱትም፣ ስለዚህ አንድ ሙከራ የተፈተነው መለያ የራሱን ስህተት ሪፖርት ያደርጋል።

---

## OmniRoute እራሱ በማይደረስበት ጊዜ

የአቅራቢው ሰርኩይ ሰሪ፣ የግንኙነቶች ማቀዝቀዣ እና የሞዴል መቆለፊያ ሁሉም በበረኛው ውስጥ ይሰራሉ። ደንበኛው በመግቢያው ላይ መድረስ ካልቻለ የግንኙነት ስህተት አለበት። OmniRoute ያንን ውድቀት ሊያስተጓጉል አይችልም። ደንበኛው እንደገና ለመሞከር እና የትኛውን መልእክት ማሳየት እንዳለበት ይወስናል።

OmniRoute በፍጥነት አይሳካም እና አውቶማቲክ የደንበኛ-ጎን መመለሻ አይልክም። የመግቢያ መንገዱ በጠፋበት ጊዜ ጥያቄዎችን በቀጥታ ወደ አገልግሎት አቅራቢ መላክ በጀትን፣ ቁልፍ ፖሊሲዎችን፣ የጥበቃ መንገዶችን እና የምዝግብ ማስታወሻዎችን መዝለል እና የተጠቃሚውን የአቅራቢ መለያ ያለማሳወቂያ ያስከፍላል። ያለ OmniRoute ደንበኛን ለመጠቀም፣ በግልጽ ይቀይሩት፡-

- `omniroute config disconnect claude` (ወይም `codex`) ደንበኛው ወደ ራሱ አቅራቢ ይመልሰዋል። ከቆመ ፍኖት ጋር ይሰራል፡ የደንበኛውን የውቅር ፋይል ብቻ ያስተካክላል እና ምትኬዎችን በ `<DATA_DIR>/backups/<tool>/` ውስጥ እንደገና ይጠቀማል።
- `omniroute config reconnect claude` (ወይም `codex`) ሲገናኝ በተቀመጡት ቅንብሮች ደንበኛው ወደ OmniRoute ይመልሰዋል።

- `GET /api/health` መኖርን ያለማረጋገጫ ይፈትሻል።
- `GET /api/health/ping` ዝግጁነትን ይፈትሻል፣ የመረጃ ቋቱ ምላሽ ይሰጥ እንደሆነ ጨምሮ።
- `GET /api/monitoring/health` ለታወቁ ደዋዮች ጥልቅ የጤና አጠቃላይ እይታ ይሰጣል።
- `omniroute launch <tool>` ደንበኛውን ከመጀመርዎ በፊት `/api/monitoring/health` ይመረምራል። የአከባቢ መግቢያ በርን በራስ ሰር መጀመር ይችላል። በ `--no-start`፣ የማይደረስ መግቢያ በር `GatewayUnreachable` እና መውጫ ኮድ `69` ያስከትላል።

ደንበኛን ከ OmniRoute ለማላቀቅ [የደንበኛ ማዋቀርን](../guides/UNINSTALL.md#revert-client-configuration) ይከተሉ።

---

## ማረም (Debugging)

- Weighted combo `503 all_targets_cooling_down` መልስ ይሰጣል (`Retry-After` ተቀምጧል፣ `diagnostics.excluded` እያንዳንዱን ዒላማ ከ`model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` ጋር ይዘረዝራል) → ገንዳው (pool) ተዋቅሮ እና ተገናኝቷል፣ እያንዳንዱ ዒላማ በችናነት ቆጣሪ (resilience timer) ብቻ ነው የተከለከለው፤ የ`[COMBO] Weighted selection: every target excluded before dispatch — …` ማስጠንቀቂያው ምክንያቶችን እና የሚቀሩትን ሰከንዶች ይጠቅሳል። ከተመሳሳይ combo የሚመነጭ `404 no_executable_targets` ማለት ምንም የችናነት ቆጣሪ አልተሳተፈም ማለት ነው (ሊሠራ የሚችል ነገር የለም፣ ወይም እያንዳንዱ መለያ የተገኝነት ምርመራን (availability probe) አሳልፏል)። በ`targetResolution.ts` ውስጥ ከተሰበሰቡት ማግለሎች (exclusions) በ`open-sse/services/combo/pinRecovery.ts` ውስጥ የተገነባ ነው።
- ለአንድ አቅራቢ ያሉት ሁሉም ቁልፎች ዘለው → የcircuit breaker ሁኔታን እና የእያንዳንዱን ግንኙነት `rateLimitedUntil`/`testStatus` ሁለቱንም ያረጋግጡ።
- አቅራቢው ከreset መስኮት በኋላ እስከመጨረሻው ተከልክሏል → ኮዱ ጥሬ `state` እያነበበ ነው፣ ከ`getStatus()`/`canExecute()` ይልቅ።
- አንድ ቁልፍ ይወድቃል፣ ሌሎች መሥራት አለባቸው → ከcircuit breaker ይልቅ የግንኙነት ማቀዝቀዣ (connection cooldown) ይምረጡ።
- አንድ ሞዴል ብቻ ነው የሚወድቀው → ከግንኙነት ማቀዝቀዣ ይልቅ የሞዴል መቆለፊያ (model lockout) ይምረጡ።
- ሁኔታው ራሱ መለስ ማለት አለበት ግን አይለስም → የወደፊት ቀን (timestamp) + ጊዜያቸው ያለፈባቸውን ሁኔታ የሚያድስ የንባብ መንገድ ይፈትሹ። ቋሚ ሁኔታዎች በእጅ ማስተካከያ ይፈልጋሉ።

---

## የተረጋገጠ ሞዴል አለመኖሩ

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` በነባሪ ጠፍቷል እና ያለ ዳግም ማስጀመር ሊነቃ ይችላል። ለቀጣይ፣ ነጠላ-ቁልፍ OpenAI ግንኙነቶች እና ተኳሃኝ ግንኙነቶች ከተረጋገጠ የላይ ቻት-ማጠናቀቂያ ወይም የምላሾች የመጨረሻ ነጥብ ጋር ተፈጻሚ ይሆናል። ግልጽ የሆነ HTTP 404 ወደ ላይኛው ዥረት የተላከውን ትክክለኛ ሞዴል መለየት አለበት። በ 24 ሰዓታት ውስጥ ሁለት ገለልተኛ ጥያቄዎች ለዚያ ግንኙነት ፣ ክለሳ ፣ የመጨረሻ ነጥብ እና ሞዴል መቅረትን ያረጋግጣሉ ። ማረጋገጫው ከሁለተኛው ምልከታ ከ30 ቀናት በኋላ ጊዜው ያልፍበታል። ለተመሳሳይ ወሰን ተቀባይነት ያለው የተሳካ ምላሽ ያጸዳዋል፣ እና የምስክርነት ወይም የመጨረሻ ነጥብ ለውጦች የተዘመነውን ግንኙነት አዲስ ክለሳ ይሰጡታል። መመርመሪያዎች አሁንም ሞዴሉን ማረጋገጥ ይችላሉ, እና ውድቀታቸው ለማረጋገጫ አስተዋፅኦ አያደርጉም.

ማዘዋወር የተረጋገጡ ኢላማዎችን ያልፋል እና አሁንም ሌላ የግንኙነት ወይም ጥምር ኢላማን መምረጥ ይችላል። በተረጋገጠ መቅረት ምክንያት ምንም ዒላማ ብቁ ካልሆነ፣ ቀጥታ ውይይት `404 model_not_found` ይመልሳል። የአገልግሎት ማብቂያው ደንበኛን የሚመለከት `Retry-After` በጭራሽ አያቀርብም። የካታሎግ ታይነት እና ተራ ማቀዝቀዣዎች ለየብቻ ነው የሚተዳደሩት።

<a id="runtime-state--agent-quick-reference"></a>

## የአሂድ ግዛት — ወኪል ፈጣን ማጣቀሻ

> ቃል በቃል ከ `AGENTS.md` → ተንቀሳቅሷል "Resilience Runtime State" (PR #12743) ስለዚህ የወኪሉ መመሪያ በ40k አውድ በጀት ስር ይቆያል። እሱ ከላይ ያሉት ክፍሎች የታመቀ ፣ የወኪል ፊት እይታ ነው ። የተቆጠሩት ክፍሎች ሙሉ ማጣቀሻ ሆነው ይቆያሉ.

OmniRoute ሶስት ተዛማጅ ግን የተለዩ ጊዜያዊ-የመውደቅ ዘዴዎች አሉት። የማዘዋወር ባህሪን በሚያርሙበት ጊዜ ክልላቸውን ለይተው ያስቀምጡ። በጨረፍታ ካርታ ለማግኘት ባለ [3-ንብርብር የመቋቋም ዲያግራም](../diagrams/exported/resilience-3layers.svg) (ምንጭ [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) ይመልከቱ።

### አቅራቢ የወረዳ ተላላፊ

**ወሰን** ሙሉ አቅራቢ፡ ለምሳሌ `glm`, `openai`, `anthropic`.

**ዓላማ** : ትራፊክን ወደ አቅራቢው መላክ ያቁሙ በ upstream/service ደረጃ በተደጋጋሚ እየከሰመ ነው፣ ስለዚህ አንድ ጤናማ ያልሆነ አገልግሎት አቅራቢ እያንዳንዱን ጥያቄ አይቀንስም።

**መተግበር** :

- ዋና ክፍል `src/shared/utils/circuitBreaker.ts`
- የውይይት gate/execution ሽቦ `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- የአሂድ ሁኔታ API: `src/app/api/monitoring/health/route.ts`
- የተጋሩ መጠቅለያዎች `open-sse/services/accountFallback.ts`
- የጸና የግዛት ሰንጠረዥ `domain_circuit_breakers`

**ግዛቶች** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: መደበኛ ትራፊክ ይፈቀዳል።
- `DEGRADED`: የቅድሚያ ማስጠንቀቂያ ባንድ — ውድቀቶች የማሽቆልቆል ጣራውን አልፈዋል ግን ሰባሪውን ገና አላቋረጡም። ትራፊክ አሁንም ይፈስሳል፣ ዳሽቦርዶች ማስጠንቀቂያውን ያሳያሉ። ትክክለኛ የግንኙነት ሙከራ ወይም ጸጥ ያለ መስኮት ያለ አዲስ ውድቀት ወደ `CLOSED` ይመልሰዋል (`docs/architecture/RESILIENCE_GUIDE.md` መስኮቱ አለው)።
- `OPEN`: አቅራቢው ለጊዜው ታግዷል; ደዋዮች ወደ ሌላ ዒላማ አቅራቢ-የወረዳ-ክፍት ምላሽ ወይም ጥምር ማዘዋወር ያገኛሉ።
- `HALF_OPEN`: ዳግም ማስጀመር ጊዜው አልፎበታል; የፍተሻ ጥያቄ ፍቀድ። ስኬት ሰባሪውን ይዘጋዋል, ውድቀት እንደገና ይከፍታል.

**ነባሪዎች** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`፣ በ `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` በኩል የሚበላው በ `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` በ `src/sse/handlers/chatHelpers.ts` ውስጥ)። ሙሉ አቅራቢው በ `circuitBreakerThreshold` / `circuitBreakerReset` ላይ ይሰራል፡-

| መገለጫ    | ላይ ዝቅ ያደርጋል | በ (`circuitBreakerThreshold`) ይከፈታል | ዳግም አስጀምር (`circuitBreakerReset`) |
| ------- | ----------: | ----------------------------------: | --------------------------------: |
| OAuth   |         `5` |                                 `8` |                             `60s` |
| API ቁልፍ |         `7` |                                `12` |                             `30s` |

የ `local` መገለጫ (`2` አለመሳካቶች / `15s`) በ `PROVIDER_PROFILES` ውስጥም አለ፣ ነገር ግን ወደ ሰባሪው ውስጥ አልተገጠመም `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) `oauth` ወይም `apikey` ብቻ ይቀበላል፣ እና `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ከሁለቱ አንዱን ይመልሳል (ያልተመዘገቡ አቅራቢዎች `apikey` ያገኛሉ)።

`PROVIDER_PROFILES` ደግሞ `providerFailureThreshold` (10/15/2)፣ `providerFailureWindowMs` (15/30/5 min) እና `providerCooldownMs` (5/10/1 min) — OAuth/API key/local ይገልፃል፣ የአካባቢ እሴቶች ከላይ በተጠቀሰው ተመሳሳይ ምክንያት የማይሰሩ ናቸው፡ እነዚህ ሃይል** የመርጦ መግቢያ የአለምአቀፍ አቅራቢ ማቀዝቀዣ የመስኮት በር** (`PROVIDER_COOLDOWN_ENABLED`፣ ነባሪ ጠፍቷል) — በ `open-sse/services/providerCooldownTracker.ts` ውስጥ ያለው የአቅራቢ ደረጃ ግቤት እንደ ማቀዝቀዝ የሚቆጠረው በ `providerFailureWindowMs` ውስጥ `providerFailureThreshold` ውድቀት በኋላ ነው፣ እና ከዚያ ለ `providerCooldownMs` ይቀዘቅዛል። እነሱ NOT የቀጥታ ሰባሪው ጣራዎች — የሰሪ ባህሪን የሚጠብቁ አያስተካክላቸውም። እያንዳንዱ ነባሪ በ `OMNIROUTE_PROVIDER_BREAKER_*` እና `OMNIROUTE_CIRCUIT_BREAKER_*` env vars በኩል ሊሻር የሚችል ነው። የሩጫ ጊዜ ትክክለኛ የማጣቀሻ ሰንጠረዥ በ `docs/architecture/RESILIENCE_GUIDE.md` ውስጥ ይኖራል።

የአቅራቢ ደረጃ አለመሳካት ሁኔታዎች ብቻ የአቅራቢውን ሰባሪ ሊያሰናክሉት ይገባል፡-

```ts
(408, 500, 502, 503, 504);
```

እንደ አብዛኞቹ `401`፣ `403`፣ ወይም `429` ጉዳዮች ለተለመደ account/key/model ስህተቶች ሙሉ አቅራቢውን አያሰናክሉት። እነዚያ ብዙውን ጊዜ የግንኙነት ማቀዝቀዣ ወይም የሞዴል መቆለፊያ ናቸው። አጠቃላይ የኤፒአይ-ቁልፍ አቅራቢ `403` እንደ ተርሚናል provider/account ስህተት ካልተመደበ በስተቀር መልሶ ማግኘት የሚቻል መሆን አለበት።

ሰባሪው ሰነፍ መልሶ ማግኛን ይጠቀማል እንጂ የጀርባ ሰዓት ቆጣሪን አይጠቀምም። `OPEN` ጊዜው ሲያልቅ፣እንደ `getStatus()`፣ `canExecute()` እና `getRetryAfterMs()` ያሉ ንባብ ግዛቱን ወደ `HALF_OPEN` ያድሳሉ፣ስለዚህ ዳሽቦርድ እና ጥምር እጩ ግንበኞች የአገልግሎት ጊዜው ያለፈበትን አቅራቢ ለዘለዓለም አለማካተት አይቀጥሉም።

### የግንኙነት ማቀዝቀዝ

**ወሰን** አንድ አቅራቢ connection/account/key.

**ዓላማ** ለተመሳሳይ አገልግሎት አቅራቢ ሌሎች ግንኙነቶች ጥያቄዎችን ማቅረብ እንዲቀጥሉ እየፈቀዱ ለጊዜው አንድ መጥፎ key/account ይዝለሉ።

**መተግበር** :

- Write/update መንገድ `src/sse/services/auth.ts::markAccountUnavailable()`
- መለያ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- የማቀዝቀዝ ስሌት `open-sse/services/accountFallback.ts::checkFallbackError()`
- መቼቶች `src/lib/resilience/settings.ts`

በአቅራቢዎች ግንኙነቶች ላይ አስፈላጊ መስኮች:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

በመለያ ምርጫ ወቅት፣ በሚከተለው ጊዜ ግንኙነት ተዘሏል፡-

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns እንዲሁ ሰነፍ ናቸው `rateLimitedUntil` ያለፈ ጊዜ ሲሆን ግንኙነቱ እንደገና ብቁ ይሆናል። በተሳካ አጠቃቀም ላይ፣ `clearAccountError()` `testStatus`፣ `rateLimitedUntil`፣ የስህተት መስኮችን እና `backoffLevel` ያጸዳል።

ነባሪ የግንኙነት ማቀዝቀዝ ባህሪ፡

- OAuth መሰረት ማቀዝቀዝ `5s`.
- ኤፒአይ-ቁልፍ መሰረት ማቀዝቀዝ `3s`.
- ኤፒአይ-ቁልፍ `429` ሲገኝ የላይ ዥረት ድጋሚ ፍንጮችን (`Retry-After`፣ ራስጌን ዳግም ማስጀመር ወይም ሊተነተን የሚችል ዳግም ማስጀመሪያ ጽሑፍ) መምረጥ አለበት።
- ተደጋጋሚ ሊመለሱ የሚችሉ ውድቀቶች ገላጭ የኋላ ማጥፋትን ይጠቀማሉ፡-

```ts
baseCooldownMs * 2 ** failureIndex;
```

የጸረ-ነጎድጓድ-መንጋ ጠባቂው በተመሳሳይ ግንኙነት ላይ ያሉ ተመሳሳይ ውድቀቶችን በተደጋጋሚ የማቀዝቀዝ ወይም ድርብ መጨመር `backoffLevel` እንዳይራዘም ይከላከላል.

ተርሚናል ግዛቶች ማቀዝቀዣዎች አይደሉም። `banned`, `expired` (ይህም ተርሚናል የሚሆነው በ `EXPIRED_RETRY_MAX` በኩል ከ N ወሰን ጋር ከተገናኘ በኋላ ነው) እና `credits_exhausted` credentials/settings እስኪቀየር ድረስ ወይም ኦፕሬተር እስኪያስተካክላቸው ድረስ እንዳይገኙ የታሰቡ ናቸው። የተርሚናል ግዛቶችን ጊዜያዊ የማቀዝቀዝ ሁኔታን አይፃፉ።

### የሞዴል መቆለፊያ

**ወሰን** : አቅራቢ + ግንኙነት + ሞዴል.

**ዓላማ** አንድ ሞዴል ብቻ ከሌለ ወይም ለዚያ ግንኙነት በኮታ የተገደበ ከሆነ ሙሉ ግንኙነትን ከማሰናከል ይቆጠቡ።

ምሳሌዎች፡-

- በአንድ ሞዴል ኮታ አቅራቢዎች `429` ይመለሳሉ።
- ለአንድ የጎደለ ሞዴል `404` የሚመልሱ የአካባቢ አቅራቢዎች።
- እንደ የተመረጡ Grok ሁነታዎች ያሉ አቅራቢ-ተኮር mode/model ፈቃድ ውድቀቶች።

የሞዴል መቆለፊያ በ `open-sse/services/accountFallback.ts` ውስጥ ይኖራል እና ተመሳሳይ ግንኙነት ሌሎች ሞዴሎችን ማገልገል እንዲቀጥል ያስችለዋል።

### የማረም መመሪያ

- ሁሉም የአቅራቢዎች ቁልፎች ከተዘለሉ ሁለቱንም የአቅራቢዎች መግቻ ሁኔታ እና የእያንዳንዱን ግንኙነት `rateLimitedUntil`/`testStatus` ይፈትሹ።
- ከዳግም ማስጀመሪያ መስኮቱ በኋላ አቅራቢው በቋሚነት የተገለለ ከሆነ፣ `getStatus()`/`canExecute()` ከመጠቀም ይልቅ ኮድ ጥሬ `state` እያነበ መሆኑን ያረጋግጡ።
- አንድ የአቅራቢ ቁልፍ ካልተሳካ ነገር ግን ሌሎች መስራት ካለባቸው ከአቅራቢ ሰባሪው ይልቅ የግንኙነት ማቀዝቀዝን ይምረጡ።
- አንድ ሞዴል ብቻ ካልተሳካ ከግንኙነት ቀዝቀዝ ይልቅ የሞዴል መቆለፊያን ይምረጡ።
- አንድ ግዛት ራሱን ካገገመ፣የወደፊቱ timestamp/reset ጊዜ ማብቂያ እና ጊዜው ያለፈበትን ሁኔታ የሚያድስ የተነበበ መንገድ ሊኖረው ይገባል። ቋሚ ሁኔታዎች በእጅ ምስክርነት ወይም የማዋቀር ለውጦች ያስፈልጋቸዋል።

---

## TLS ፊንገርፕሪንቲንግ እና ስቴልዝ

ለአቅራቢ ልዩ የሆነ ስቴልዝ (JA3/JA4, CCH, obfuscation) በተነጠለ ሰነድ ተዘግቧል — `docs/security/STEALTH_GUIDE.md` ይመልከቱ (git; ወደ `/docs` አልተጣመረም)።

---

## የመቋቋም ምርመራ (ደረጃ 8 · ብሎክ C)

ከመቋቋም ሎጂክ የዩኒት ምርመራዎች በላይ፣ ሦስት ምርመራዎች ራንታይሙን በእውነተኛ
ግፊት/ውድቀት ሁኔታዎች ስር ይፈትሻሉ (ሁሉም integration/nightly ናቸው — ምንም PR አይከለክሉም)፦

| Test        | What                                                                                                                                                          | Run                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | ውሸታማ-አፕስትሪም ኖድ እውነተኛ latency/reset/timeout/503 ያስገባል; circuit breaker መክፈቱንና መመለሱን ያረጋግጣል እንዲሁም `checkFallbackError` 503ን እንደሚመለስ fallback መለይቶ መቆጠሩን ያረጋግጣል። | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | በ`--expose-gc` ስር በእያንዳንዱ `createSSEStream` ~500 ስትሪሞች; heap ከገበያው ጣሪያ በላይ ካደገ ምርመራው ይውድቃል (OOM ጠባቂ #3069)።                                                   | `npm run test:heap`                      |
| k6 soak     | በ`/api/monitoring/health` ላይ ቀጣይ ጭነት; የp95/ስህተት ገደቦች።                                                                                                         | `k6 run tests/load/k6-soak.js` (nightly) |

በ`.github/workflows/nightly-resilience.yml` ይቀናጀዋል (cron + dispatch)።
በነባሪው `test:integration` ውስጥ chaos እና heap ራሳቸውን ያልፋሉ (ያለ `RUN_CHAOS_INT`/`--expose-gc`)።

---

## ይህንም ይመልከቱ

- [የአርክቴክቸር መመሪያ](./ARCHITECTURE.md) — የስርዓት አርክቴክቸር እና ውስጣዊ ክፍሎች
- [የተጠቃሚ መመሪያ](../guides/USER_GUIDE.md) — አቅራቢዎች፣ ኮምቦዎች፣ CLI ውህደት
- [አውቶ-ኮምቦ ሞተር](../routing/AUTO-COMBO.md) — የ16-ምክንያት ነጥብ አሰጣጥ፣ የሞድ ጥቅሎች
