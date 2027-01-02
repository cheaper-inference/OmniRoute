# Resilience Guide (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ina njia tatu tofauti lakini zinazohusiana za ustahimilivu. Kila moja ina upeo tofauti na kusudi. Ziweke tofauti wakati wa kurekebisha tabia ya uelekezaji.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Chanzo: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashibodi utangulizi kwa ajili ya kugeuza uthabiti.** Ustahimilivu wa kuchagua kuingia hugeuza mbegu kutoka kwa mazingira — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — hutoa tu _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). boolean iliendelea katika `resilienceSettings` (Dashibodi →** Mipangilio Ustahimilivu →** / `PATCH /api/resilience`, iliyohifadhiwa katika `key_value`) inashinda thamani ya env: kuhalalisha (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) huweka boolean iliyohifadhiwa wakati wowote inapokuwepo. Kuweka env var kama `true` kwenye upelekaji ambapo dashibodi tayari imehifadhiwa `false` kwa hivyo haibadilishi chochote — geuza kibadilishaji ndani** Mipangilio Ustahimilivu →** (au futa sehemu iliyohifadhiwa) badala yake.

## 1. Mvunjaji wa Mzunguko wa Mtoa huduma

**Upeo:** mtoa huduma mzima (kwa mfano, `glm`, `openai`, `anthropic`).

**Kusudi:** acha kutuma trafiki kwa mtoa huduma ambayo mara kwa mara inashindwa katika kiwango upstream/service.

**Utekelezaji:**

- Darasa la msingi: `src/shared/utils/circuitBreaker.ts`
- Wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Hali API: `GET /api/monitoring/health`
- Weka upya API: `POST /api/resilience/reset`
- Waandishi: `open-sse/services/accountFallback.ts`
- meza DB : `domain_circuit_breakers`

**Mataifa:**

- `CLOSED` — trafiki ya kawaida inaruhusiwa
- Trafiki ya `DEGRADED` — bado inaruhusiwa, lakini mapungufu makubwa ya watoa huduma yanafuatiliwa; inarudi kwa `CLOSED` kwa mafanikio ya kutosha, kwenye jaribio halali la unganisho, au baada ya kushikilia kwa muda mrefu zaidi kwa `OPEN` kwa aina ya mwisho ya kutofaulu (thamani yake ya `cooldownByKind`, sivyo `resetTimeout`, × `maxBackoffMultiplier`, angalau baridi moja) bila kutofaulu mpya.
- mtoa huduma wa `OPEN` — amezuiwa kwa muda; uelekezaji wa mseto huiruka
- muda wa kuweka upya `HALF_OPEN` — umepita; ombi la uchunguzi linaruhusiwa

**Chaguo-msingi zinazoweza kusanidiwa (`open-sse/config/constants.ts`, iliyofichuliwa katika Mipangilio ya Dashibodi → → Uthabiti):**

| Darasa         | Imeshushwa hadhi katika | Inafunguliwa saa | Weka upya muda wa kuisha |
| -------------- | ----------------------- | ---------------- | ------------------------ |
| OAuth          | 5 kushindwa             | 8 kushindwa      | 60s                      |
| Ufunguo wa API | 7 kushindwa             | 12 kushindwa     | 30s                      |

`degradationThreshold` hudhibiti mtoa huduma anapoingia `DEGRADED`; `failureThreshold` hudhibiti inapofunguka na kurukwa. `PROVIDER_PROFILES.local` (2 kushindwa / 15s) imefafanuliwa katika `open-sse/config/constants.ts` lakini** haijaunganishwa bado** : `getProviderCategory()` inarudisha `oauth` au `apikey` pekee, kwa hivyo watoa huduma wa ndani hutumia wasifu wa OAuth au ufunguo wa API.

**Nambari za safari:** hadhi za kiwango cha mtoa huduma pekee `[408, 500, 502, 503, 504]`. Fanya safari NOT kwa hitilafu za kiwango cha akaunti (zaidi 401/403/429 — hizo ni za kupoeza au kufungia nje).

**Ahueni ya uvivu:** `OPEN` inapoisha, `getStatus()`, `canExecute()`, `getRetryAfterMs()` hali ya kuonyesha upya hadi `HALF_OPEN`. Vivyo hivyo (na kutofaulu kwa pili) kuoza `DEGRADED` iliyochakaa kurudi `CLOSED`. Hakuna kipima muda cha usuli kinachohitajika.

---

### Jijumuishe kuingia kwa Mtoa Huduma wa kimataifa (lango la dirisha)

ya nne,** chagua kuingia** safu (`PROVIDER_COOLDOWN_ENABLED`, chaguo-msingi** imezimwa** ) huweka kumbukumbu ya maombi mtambuka ya watoa huduma walioshindwa katika `open-sse/services/providerCooldownTracker.ts`, iliyoshauriwa na azimio la shabaha ya mseto ili maombi ya mseto yanayofuatana yakome kumtembeza tena mtoa huduma ambaye ameshindwa. Maingizo ya kiwango cha mtoaji huheshimu lango la dirisha `PROVIDER_PROFILES` :

| Wasifu         | safari baada ya (`providerFailureThreshold`) | ndani (`providerFailureWindowMs`) | inapoa kwa (`providerCooldownMs`) |
| -------------- | -------------------------------------------: | --------------------------------: | --------------------------------: |
| OAuth          |                                         `10` |                           `15min` |                            `5min` |
| ufunguo wa API |                                         `15` |                           `30min` |                           `10min` |

Chini ya kizingiti mtoaji yuko** sivyo** kuchukuliwa baridi; mafanikio husafisha dirisha. Maingizo ya kiwango cha muunganisho (`provider:connectionId`) huweka nyuma kipeo cha `minRetryCooldownMs → maxRetryCooldownMs` badala yake. Ubatilifu: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Mlinzi wa kurudisha nyuma: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Kupunguza Uunganisho

**Upeo:** mtoa huduma mmoja connection/account/key.

**Kusudi:** ruka ufunguo mmoja mbaya huku miunganisho mingine ya mtoa huduma huyo ikiendelea kutoa.

**Utekelezaji:**

- Weka alama kuwa haipatikani: `src/sse/services/auth.ts::markAccountUnavailable()`
- Uteuzi: `getProviderCredentials*` katika faili moja
- Hesabu ya kutuliza: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Mipangilio: `src/lib/resilience/settings.ts`

**Sehemu kwa muunganisho:**

- `rateLimitedUntil` — muhuri wa muda hadi muda wa baridi uishe
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — kielelezo backoff counter

**Vipunguzi chaguomsingi:**

- msingi wa OAuth : 5s
- Msingi wa ufunguo wa API: 3s
- API-key 429: inapendelea maandishi `Retry-After` /reset headers/parseable ya kuweka upya mkondo
- Nyuma: `baseCooldownMs * 2 ** failureIndex`

**Ucheleweshaji wa kujaribu tena kwa kila mtoaji.** Ukurasa wa maelezo ya mtoa huduma una a** Jaribu tena kuchelewesha** chagua (Otomatiki, sekunde 15 hadi 1h). Inaokoa `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, kupitia `PATCH /api/resilience`). Wakati hitilafu ya kikomo cha viwango haibebi kidokezo cha kujaribu tena mkondo wa juu, thamani hiyo inachukua nafasi ya nyuma iliyopunguzwa kwa mtoa huduma na kuweka upya `backoffLevel` hadi 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Utangulizi wa hitilafu ya kikomo, ya juu kwanza: kidokezo cha kujaribu tena mkondo wa juu, kisha kwa muunganisho `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, kisha kuchelewa kwa mtoa huduma kwa kila mtoa huduma, kisha env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, kisha upunguzaji wa nyuma uliopunguzwa. Kiotomatiki huondoa uga. Inaathiri tu sababu ya kikomo cha kiwango, sio majimbo ya mwisho.

**Dari `Retry-After` ya ndani kwa kila mtoaji.** `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` ya hiari (integer, 1–2592000, `PATCH /api/resilience`, empty by default) hufunga NEW kusubiri ya ndani ambayo hutoka kwenye kichwa cha juu cha mkondo `Retry-After` : baridi connection/model katika `checkFallbackError()`, kusubiri kwa ndani kusomwa na njia za hitilafu za utiririshaji na zisizo za kutiririsha (`internalRetryAfterMs`), pause na kupoza Codex. Inasuluhisha kuwa wasifu unaofaa kama `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Kanuni:

- Inasubiri tu baada ya mpangilio kuhifadhiwa ni kikomo; cooldowns tayari kuhifadhiwa muda wake kwa wakati wao halisi.
- Kwa kuweka dari, `Retry-After` inasomwa kwa ukali: sekunde nzima au tarehe ya HTTP ya baadaye. `60junk`, `-1`, `0`, `1.5` na tarehe zilizoisha muda wake hutupwa, na `X-RateLimit-Reset` halali basi bado inatumika pamoja na muda wake wa asili (haijafungwa kamwe).
- Upunguzaji wa sheria zilizo wazi, njia za kila siku (TPD), za kila wiki na za kikao, vidokezo vya body/`RetryInfo` na maelezo ya lango sanisi huweka makataa yao.
- `Retry-After` iliyorejeshwa kwa wateja haijadhibitiwa na mpangilio huu, ikiwa na au bila thamani, katika hitilafu za utiririshaji na zisizo za kutiririsha sawa: inakaa kama ilivyoituma juu, ikitegemea tu `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Mtoa huduma asiye na thamani huweka tabia ya awali sawasawa. Hakuna bendera ya kipengele.

**Walinzi dhidi ya ngurumo:** huzuia kushindwa kwa wakati mmoja kutoka kwa upunguzaji wa kupanuka zaidi au kuongeza maradufu `backoffLevel`.

**Concurrency-limit 429s haipande ngazi ya nyuma.** `429` ambayo mwili wake unaripoti kiwango cha juu cha fedha ("maombi mengi sana kwa wakati mmoja", "kikomo cha fedha", "kikomo cha ombi sambamba", GLM `并发数过高`) inamaanisha kuwa akaunti ni nzuri lakini ina shughuli nyingi. `checkFallbackError()` inarejesha sababu `concurrency_limited`: shindwa kwenye muunganisho unaofuata sasa, pozesha hii kwa `CONCURRENCY_LIMIT_COOLDOWN_MS` isiyobadilika (1s) au kidokezo cha kujaribu tena mkondo wa juu, weka `backoffLevel` bila kubadilika, na uweke `skipProviderBreaker`. Baraza la upendeleo lililo wazi bado linashinda, kwa hivyo shirika ambalo pia linalingana na muundo wa mgawo husalia kuwa uamuzi wa mgawo. Ugunduzi: `looksLikeConcurrencyLimit()` katika `src/shared/utils/classify429.ts`; uamuzi: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( mvunjaji `FailureKind`) haijabadilika na bado inasoma `rate_limit` kwa miili hii.

**Vituo vya kutiririsha vilivyomo havifurahishi akaunti.** Wakati msimamizi wa duka la yaliyomo (`open-sse/utils/streamHandler.ts`) anapoachana na mtiririko ambao haukutuma matokeo ya kifani kwa wakati, `markAccountUnavailable()` hurekodi hitilafu kwenye muunganisho lakini haifanyi hali tulivu: duka ni la ombi hilo, mara nyingi ni zamu ya muda mrefu ya hoja bila matokeo bado. Waendeshaji wanaweza kuchagua kuingia tena kwa kutumia `resilienceSettings.streamStallCooldown.enabled` (chaguo-msingi `false`).

**Ishara ya kusubiri ya kuchagua kuingia kwa uteuzi wa akaunti `p2c`.** Kila jaribio linalotumwa hurekodi muda wake hadi baiti ya kwanza na matokeo kwa kila muunganisho (na kwa mtindo wa + wa muunganisho) katika kidirisha cha kumbukumbu: sampuli 20 za mwisho ndani ya dakika 15 (`open-sse/services/connectionLatencyTracker.ts`, iliyorekodiwa kutoka `safeLogEvents()` katika `src/sse/handlers/chatHelpers.ts`). Wakati `resilienceSettings.p2cLatency.weight` iko juu ya `0` (masafa 0-20, chaguo-msingi `0` = imezimwa), `compareP2CConnections()` katika `src/sse/services/auth.ts` huongeza hadi pointi `weight` kwa kila mgombea wa jozi. Nusu ya hiyo inatokana na muda wa kusubiri kama uwiano kwa mgombeaji mwenye kasi zaidi (mara mbili ya polepole huchukua nusu kamili) na nusu kutoka kwa kiwango cha makosa ya kusonga mbele. Neno hilo hutumika tu wakati watahiniwa wote wawili wana angalau sampuli 3, kwa hivyo akaunti mpya haziadhibiwi, na kiwango chake kinasalia chini ya adhabu zilizozuiliwa na ambazo zimekamilika kwa kiasi. Sheria hiyo inamaanisha kuwa akaunti polepole huweka uhusiano wa kushinda dhidi ya ile ambayo haijawahi kujaribiwa, kwa hivyo isiyojaribiwa haipati sampuli zake za kwanza. `p2cLatency.oneSidedFloorMs` (aina ya 0-600000, chaguo-msingi `0` = imezimwa) hujijumuisha katika ulinganisho wa upande mmoja: wakati mgombea mmoja tu ana sampuli 3, inachukua adhabu ya kusubiri ikiwa TTFB yake ya wastani iko juu ya sakafu, ikipimwa dhidi ya sakafu (mara mbili sakafu inachukua nusu kamili), pamoja na nusu yake ya kiwango cha makosa. Mgombea ambaye hajajaribiwa haadhibiwi kamwe. Haiongezi mzunguko wake mwenyewe: akaunti zinazoshindwa bado zinashughulikiwa na upunguzaji baridi, kufunga nje na tabaka za kivunja. Iweke na `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, au `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ili kuongeza sakafu ya upande mmoja.

**Muafaka wa hoja huanzisha upya bajeti ya kusimamisha maudhui.** Muundo wa hoja unaweza kufikiria kwa dakika chache kabla ya tokeni yake ya kwanza inayoonekana: Claude hutiririsha fremu za `thinking_delta` ambazo maandishi yake ya kufikiri yanaweza kuwa tupu, na Responses API hutiririsha kipengele kimoja baada ya kingine. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) inatambua fremu hizi, na walinzi huanza upya bajeti yake kwa kila moja badala ya kughairi zamu. Bado si pato la mfano, kwa hivyo zamu inayoishia na kusababu pekee bado inaripotiwa kuwa tupu, na zamu ambayo inasimamisha hoja na kutuma mapigo ya moyo pekee bado inawashinda walinzi.

fremu za Kiro `reasoningContentEvent` binary zilizo na sahihi isiyo tupu huhifadhi shughuli hii ya hoja kupitia kwa kitekelezaji kama delta tupu `reasoning_content`. Sahihi haijasambazwa. Metadata, fremu zisizo kamili na sahihi tupu haziwanzishi tena bajeti ya maudhui; muda wa kuisha wa utiririshaji amilifu na kughairiwa kwa mteja bado kunatumika (`open-sse/executors/kiro/reasoning.ts`).

**Majimbo ya vituo (NOT cooldowns):**

- `banned` — iliyowekwa na ugunduzi-wa-msingi uliopigwa marufuku / ugunduzi-marufuku ya akaunti (ona [BAN_DETECTION](../security/BAN_DETECTION.md) ). Ukanushaji wa ombi la juu (`request_rejected`, mfano Anthropic OAuth 403 "Ombi haliruhusiwi") haujaiweka kamwe: huhesabiwa kwa kila muunganisho na modeli na huondoa kielelezo hicho nje ya mzunguko na hali ya baridi inayokua imefungwa kwa `REQUEST_REJECTED_MAX_COOLDOWN_MS` (saa 1), au tulize muunganisho wakati hakuna kielelezo kinachojulikana — `open-sse/services/requestRejectedStreak.ts`
- `expired` (mabadiliko hadi ya mwisho baada ya kuwekewa mipaka hujaribu tena — `EXPIRED_RETRY_MAX = 3` yenye kielelezo — ili hitilafu za muda mfupi OAuth ziweze kujirekebisha kabla akaunti haijazimwa kabisa)
- `credits_exhausted`

Hizi zinaendelea hadi kitambulisho kibadilike au opereta aviweke upya. Usifute hali ya mwisho na hali ya utulivu ya muda mfupi.

**Ahueni ya uvivu:** wakati `rateLimitedUntil` imepita, muunganisho unastahiki tena. Inapotumiwa kwa mafanikio, `clearAccountError()` hufuta sehemu zote za makosa.

### Chaguo la kutoka kwa kupoeza kwa muunganisho (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` huweka muunganisho kuendeshwa kupitia kila kushindwa kwa muda mfupi. Kosa bado limerekodiwa (`lastError`, `errorCode`), lakini:

- upoa unaoendelea haushiki kamwe: `buildMergedConnectionUpdate()` katika `src/lib/db/providers.ts` hudondosha `rateLimitedUntil` ya baadaye, `testStatus` ya muda mfupi (`unavailable` / `rate_limited`) na `backoffLevel` kupitia `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), mwandishi yeyote aliyezitoa; `setConnectionRateLimitUntil()` ni hakuna-op;
- kuwezesha bendera husafisha kile kilichokuwa tayari kikiendelea, na `clearCoolingForOptedOutConnections()` hufagia safu mlalo kama hizo mwanzoni;
- mifano ya kufungia nje (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldowns, kikatiza saketi iliyopitisha muunganisho, kifuatiliaji baridi cha muunganisho mseto, kizuizi cha semaphore ya akaunti na mkondo wa juu wa msimamizi wa kikomo husitisha `isConnectionCoolingDisabled()` zote zilizosomwa (`src/lib/db/providers/rateLimit.ts` 2 sqh).

Majimbo ya vituo (`banned`, `expired`, `credits_exhausted`, `deactivated`) bado huondoa muunganisho, na vivyo hivyo Claude "huzuia matumizi ya ziada" hulinda (`lastErrorSource: "extra_usage"`), ambayo ni sera ya waendeshaji badala ya kupoeza. Taratibu za mpana wa mtoaji (kivunja saketi cha mtoaji, dirisha la upunguzaji wa mtoa huduma) haziathiriwi.

### Claude OAuth ukuta wa matumizi: njia ya kipaumbele cha chini + kikao-kikomo cha kuweka upya

**Upeo:** muunganisho wa usajili Claude (OAuth). Vipengele vyote viwili ni** chagua kuingia kwa kila muunganisho** (Hariri muunganisho wa sehemu ya → Claude → `lowPriorityMode` `autoLimitReset` katika `providerSpecificData`, zote mbili chaguomsingi zimezimwa) na uakisi wa amri `/low-priority` Claude Code na `/limit-reset` (mkataba wa waya ulionaswa kutoka Claude Code 2.1.263).

**Utekelezaji:**

- Mashine ya serikali uainishaji wa majibu + : `open-sse/services/claudeLowPriority.ts`
- Weka upya mteja status/claim : `open-sse/services/claudeLimitReset.ts`
- ndoano ya mtekelezaji (sindano ya kichwa +-akaunti sawa jaribu tena): `open-sse/executors/base.ts::execute()`
- Ung'ang'anizi wa kuingia: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Anzisha:** ukuta wa matumizi ya saa 5 — a `429` ambao vichwa vyake hubeba `anthropic-ratelimit-unified-status: rejected` na, akaunti inapostahiki, `anthropic-ratelimit-unified-slow-offer: treatment`. Hakuna kitu kinachotumwa kabla ya ukuta huo wa kwanza 429; kupasuka 429 bila vichwa vilivyounganishwa hupitia njia ya kawaida ya kupoeza.

**Njia ya kipaumbele cha chini** (`lowPriorityMode`):

- Kwenye ukuta 429 msimamizi anakubali toleo na mara moja anajaribu tena** sawa** akaunti na `anthropic-usage-limit: slow`; njia hubaki hai hadi `anthropic-ratelimit-unified-reset` iliyotangazwa (+ 60s neema) na kila ombi kwenye dirisha hilo hubeba kichwa. 429 iliyokatwa haifikii kamwe `handleChatCore`, kwa hivyo unganisho uko** sivyo** kuweka katika cooldown na si kuzungushwa mbali.
- `anthropic-ratelimit-unified-slow-status` kwenye majibu ya baadaye: `active` / `not_needed` weka njia; `slot_busy` (429) au `529` subiri `anthropic-ratelimit-unified-slow-retry-after` ya seva (miaka-msingi ya 20, bana 5–600, ± 30% ya jita) na ujaribu tena, iliyofungwa na `anthropic-ratelimit-unified-slow-max-wait` (chaguo-msingi dak 20, bana dk 1–6 h) — kupita njia hiyo ya kupitisha-mwisho-baridi na upitie njia ya kupita tena. Kusubiri kumechangiwa zaidi na kile kilichosalia cha muda wa muda wa ombi kuanza-upstream (`resolveFetchStartTimeout`, dk 10 kwa chaguo-msingi) ukiondoa ukingo wa s 5: bila kikomo hicho chaguo-msingi cha kusubiri cha dakika 20 kingeisha ombi na usingizi utasitishwa katikati ya kungojea, na kuibua `TimeoutError` badala ya `max_wait` baridi ya +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, rollover ya dirisha la 5h, au `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ambayo inamalizia kuwa `extra_usage` kwa hali yoyote, kwa kuwa malipo ya ziada yanayolipwa sasa yanafunika ukuta) komesha njia; majibu kisha hutiririka hadi kwa njia ya kawaida ya kupoeza. `budget_exhausted` inakumbukwa hadi uwekaji upya wa bajeti uliotangazwa (≤ siku 8).
- Ukaguzi wa ukuta huendeshwa baada ya mtekelezaji majaribio ya ndani ya jaribio la ndani ya 400 mwenyewe (kuhariri muktadha, thinking/effort clamps, param auto-learn), kwa hivyo ukuta 429 ambao unapatikana tu kwenye mojawapo ya majaribio hayo bado huzuiwa badala ya kufikia njia ya kupoeza.
- Jimbo liko kwenye kumbukumbu kwa kila muunganisho (kuanzisha upya hugharimu ukuta mmoja wa ziada 429 ili kukubali tena).

**Weka upya kikomo cha kipindi** (`autoLimitReset`, ilijaribiwa kabla ya njia wakati zote zimewashwa):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` block; wakati `arm: "reset"` na `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` na `{ "program": "juniper_tide" }` (shirika UUID kutoka `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → ombi linajaribiwa tena kwa kasi kamili (hakuna kichwa polepole). `already_used` / `not_offered` memoise `next_available_at` (chaguo-msingi wiki moja); kushindwa yoyote kunarudi nyuma kwa dakika 15. Uwekaji upya ni mara moja kwa wiki na bado huhesabiwa kuelekea kikomo cha kila wiki.

Walinzi wa kurudi nyuma: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Omba otomatiki uwekaji upya wa benki

**Upeo:** viunganisho vya usajili Codex na Claude (OAuth).** Jijumuishe** : mpangilio wa `bankedResetAutoApply` umezimwa na uko katika hali ya `dry-run` kwa chaguo-msingi (Mipangilio → AI → Tumia uwekaji upya wa benki kiotomatiki).

**Kusudi:** kutumia uwekaji upya uliowekwa kwenye benki peke yao wakati akaunti inapogonga ukuta wa matumizi, badala ya kungoja opereta abonyeze "Komboa" kwenye ukurasa wa Mipaka ya Watoa Huduma.

| Aina ya mkopo (`creditTypes`) | Ni nini kilichokombolewa                                       | Ambapo inaendesha                                               |
| ----------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------- |
| `codexCredits`                | Codex weka upya mikopo                                         | kazi ya nyuma, kila 60 s                                        |
| `claudeCredits`               | Claude ruzuku za benki (mikopo ya `GRANT` )                    | kazi ya nyuma, kila 60 s                                        |
| `claudeSessionReset`          | Claude kuweka upya kikomo cha kipindi cha kila wiki (hapo juu) | njia ya ombi, kupitia sera sawa na ubadilishaji wa kila akaunti |

**Utekelezaji:**

- Uamuzi safi (sheria moja iliyowekwa kwa njia zote mbili): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Kazi ya usuli: `src/lib/services/bankedResetAutoApply.ts` (ilianza `src/instrumentation-node.ts`)
- Claude request-path lango: `src/lib/usage/claudeSessionResetPolicy.ts`, iliyosajiliwa kupitia `setClaudeLimitResetPolicy()` katika `open-sse/services/claudeLimitReset.ts`
- Historia, kofia na webhook: `src/lib/usage/bankedResetAudit.ts`
- Historia API: `GET /api/settings/banked-reset-auto/history?limit=50` (hati ya usimamizi)

**Amri ya uamuzi** (kanuni ya kwanza iliyoshindwa ni sababu iliyorekodiwa):

1. Kipengele kimezimwa, aina ya mkopo imezimwa, au akaunti nje ya upeo (`accountScope` `all` / `selected` pamoja na ramani `connections` kwa kila akaunti).
2. Nje ya ratiba ya hiari UTC (`startHourUtc` > `endHourUtc` huvuka usiku wa manane).
3. Kofia katika saa 24 zilizopita: `maxPerAccountPerDay` (1), `maxPerDay` (3), na `minSpacingMinutes` (30) kati ya ukombozi wowote mbili.
4. Anzisha: dirisha la `session` au `weekly` lenye ukuta (lisomwa kutoka `getQuotaWindowStatus().reachedThreshold`, si `isAccountQuotaExhausted()`, ambalo huripoti tu akaunti yenye kila dirisha lililotumika), au muda wa mkopo unaoisha ndani ya `expiringCreditHours` (24) kwenye akaunti ambayo imetumia angalau `expiringCreditMinUsedPercent` (50).
5. Kilinzi kilichowekwa upya: ruka dirisha la ukuta la saa 5 likiwekwa upya ndani ya `sessionResetGuardMinutes` (90), au dirisha la kila wiki lenye ukuta ndani ya `weeklyResetGuardHours` (12).
6. Sakafu ya kila wiki: ruka uwekaji upya wa saa 5 wakati iliyosalia kwa wiki iko chini ya `weeklyFloorPercent` (10).
7. `last-resort` mode: ruka wakati akaunti nyingine ya ndani ya mtoa huduma sawa ina angalau `poolHeadroomPercent` (10) iliyosalia katika madirisha yote mawili. Vichochezi vya mkopo unaoisha hupita hii.
8. `dry-run` hurekodi safu na haikomboi chochote; `last-resort` na `eager` kukomboa.

Data ya mgao inayokosekana haifungui kamwe ukombozi: muda usiojulikana wa kuweka upya au kuruka kwa matumizi ya kila wiki.

**Claude kuweka upya kipindi:** kipengele kikiwa kimezimwa, au `claudeSessionReset` kimezimwa, kigeuzi `autoLimitReset` kwa kila akaunti huamua hasa kama hapo awali. Kwa kuwasha zote mbili, kipengele hiki kinachukua nafasi ya vigeuza kwa kila akaunti: akaunti ya ndani inaweza kudai tu wakati sera inaruhusu, na katika hali ya `dry-run` hakuna dai linalofanywa.

**Usalama:** kazi itakomboa zaidi ya salio moja kwa kila tiki, huamua kabla ya kuorodhesha salio (akaunti iliyorukwa haijaorodheshwa), hutumia vitufe vya idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, na kuzima akaunti kwa saa 1 baada ya kushindwa kuorodheshwa au kukomboa. Kila uamuzi wa ukombozi, kushindwa na kukauka huandikwa kwa `audit_log` (`action: "bankedReset.redeem"`, hakuna tokeni au vitambulisho vya mkopo); kofia huhesabiwa kutoka kwa safu hizo, ili ziweze kuishi kuanza tena. Ukombozi uliofanikiwa pia huchoma `provider.reset_redeemed` webhook.

Walinzi wa kurudi nyuma: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Uhusiano wa kikao (#7274)

**Upeo:** kikao kimoja cha mteja (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` kichwa) kilichobandikwa kwenye muunganisho mmoja, kwa** yoyote** mtoaji.

**Kusudi:** kuweka wakala wa zamu nyingi (Claude Code, aider, mawakala maalum) kwenye akaunti sawa katika maombi yote, kupunguza upotevu wa muktadha wa akaunti tofauti na kuanza mara kwa mara 429s kwa watoa huduma walio na hali ya kipindi cha kila akaunti.

**Utekelezaji:**

- azimio la TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Bandika selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Pini mpya: `fill-first`, `priority` na `cost-optimized` bandika kipindi kipya kwenye akaunti ya kwanza inayostahiki kwa mpangilio wa kipaumbele (kuruka akaunti kulingana na kiwango chao cha fedha), ili vipaumbele vya chini zisalie bila mafanikio. `expiry-first` na `expiryFirstOrder: "deadline"` huibandika kwa akaunti ambayo mgawo wake huwekwa upya kwanza. Mikakati mingine ya akaunti, na `expiry-first` katika mpangilio wake chaguo-msingi `rate`, bandike kwenye akaunti iliyotumiwa hivi karibuni zaidi (`startsNewSessionsOnLru()`).
- Uchimbaji wa kichwa (kijumla, mtoa huduma yeyote): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Jedwali la pini linaloendelea: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Mpangilio: `sessionAffinityTtlMs` ( TTL kimataifa katika ms, `0` hulemazwa) — `src/lib/db/settings.ts`. Imepewa jina jipya kutoka `codexSessionAffinityTtlMs` ya Codex-pekee kwa uhamishaji `124_generic_session_affinity_ttl.sql`, ambayo hubeba Codex TTL yoyote iliyosanidiwa hapo awali kama chaguo-msingi mpya.

Kabla ya #7274, `resolveSessionAffinityTtlMs()` iliyopewa dhamana ngumu kwa `0` kwa kila mtoaji isipokuwa `codex`, kwa hivyo mpangilio wa TTL (na vichwa vya kikao) haukuwa na athari mahali pengine popote ingawa utaratibu wa kubandika na uchimbaji wa kichwa tayari ulikuwa mtoa huduma-agnostic. Marekebisho yaliondoa kurudi kwa mapema; TTL sasa inatumika sawasawa kwa kila mtoaji mara moja iliyowekwa juu ya kimataifa `0`.

Vijajuu vitatu vya mshikamano wa kipindi havipelekwi kamwe watekelezaji wa — wa juu hutengeneza vichwa vyao vya juu kutoka mwanzo badala ya kupitisha vichwa vya mteja, kwa hivyo hii husalia kuwa kitambulisho cha uunganisho wa ndani pekee.

### Kushindwa baada ya kitambulisho kubatilishwa (`revokedCredentialFailover`)

**Upeo:** ombi moja la mteja (kila lengo la ombi la mchanganyiko linashiriki). Jijumuishe; haipo au `any-account` huweka kushindwa kwa chaguo-msingi.

**Kusudi:** akaunti inapojibu kwa kubatilisha darasa la 401 (`token_invalidated`, `token_revoked`, tokeni ya kuonyesha upya iliyokataliwa, akaunti iliyozimwa), kipanga njia chaguo-msingi hurejesha ombi kwenye akaunti inayofuata. Kwa viti vya OAuth vinavyoshiriki nafasi ya kazi moja ya juu (kwa mfano viti kadhaa vya ChatGPT Business/Team ), hiyo inarudia mazungumzo ambayo yalianza kwenye kiti kilichobatilishwa kwenye kiti cha ndugu cha nafasi sawa ya kazi. Waendeshaji ambao wangependa kuwasilisha 401 wanaweza kupunguza au kuzima kushindwa huko.

- Mpangilio: `revokedCredentialFailover: { mode, providers }` — `mode` ni `any-account` (chaguo-msingi), `other-workspace` (ruka akaunti zilizo na `providerSpecificData.workspaceId` sawa, thamani Codex hutuma kama `chatgpt-account-id`) au `none` (hakuna akaunti nyingine ya mtoa huduma; mteja hupata 401). `providers` inabatilisha `mode` kwa kila kitambulisho cha mtoa huduma. Schema: `src/shared/validation/settingsSchemas.ts`; azimio: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Utekelezaji: `src/sse/handlers/chat/revokedCredentialFailover.ts` (kiainishaji na ulinzi wa ombi), iliyounganishwa kwenye `handleSingleModelChat` katika `src/sse/handlers/chat.ts`. Lengo la mchanganyiko wa vizuizi vya walinzi hujibiwa ndani ya nchi na `revoked_credential_failover_blocked`, msimbo wa ombi, kwa hivyo akaunti ambayo haikupigwa haijapunguzwa.
- Ni walioshindwa katika ombi pekee ndio hubadilika. Akaunti iliyobatilishwa bado ina alama ya `markAccountUnavailable` na njia ya kuonyesha upya kama hapo awali, na ombi la baadaye linaelekezwa kwa kawaida. Akaunti zisizo na kitambulisho cha nafasi ya kazi hazichukuliwi kamwe kama kushiriki moja; tumia `none` wakati hiyo inaruhusiwa sana.

Mlinzi wa kurudi nyuma: `tests/unit/revoked-credential-failover.test.ts`.

### Ukodishaji wa kipekee wa muunganisho wa kipindi kinachodhibitiwa

**Upeo:** HTTP client/session moja inayodhibitiwa inamiliki muunganisho mmoja OmniRoute unaostahiki.

**Kusudi:** toa umiliki wa muunganisho wa kipekee wa kudumu kwa wateja wanaohitaji uzio mgumu wa kuelekeza kwenye maombi. Hii inatofautiana na ushirika wa kipindi, ambao ni upendeleo wa mwendelezo laini: ukodishaji wa kipekee unaendelea hali ya mzunguko wa maisha katika SQLite, hutekeleza upekee wa mmiliki-amilifu na muunganisho amilifu, na hukataa kizazi cha zamani kabla ya mtoa huduma kutuma.

Kipengele hiki ni kuchagua kuingia kwa kila ufunguo API. Ufunguo unaodhibitiwa lazima uwe na upeo wa `lease:exclusive` na orodha ya `allowedConnections` isiyo na kitu. Mteja yeyote HTTP anaweza kutumia sehemu ya mwisho ya mzunguko wa maisha; hakuna jina la mteja, wakala wa mtumiaji, mtoaji, mbinu ya OAuth, au muundo unaohitajika. Ukodishaji unamiliki muunganisho, si wa kielelezo, kwa hivyo badiliko la muundo hubaki na kiambatanisho huku muunganisho ukiendelea kustahiki kwa kawaida. Muundo wa kawaida, kiasi, afya, masharti nafuu, na sheria za orodha ya wanaoruhusiwa husalia kuwa halali na zinaweza kubadilisha kizazi kile kile hadi muunganisho mwingine unaostahiki bila malipo.

Mzunguko wa maisha ni `POST /api/v1/session-leases` na vitendo vya JSON `acquire`, `renew`, na `release`. Maombi ya makisio yanayodhibitiwa yanawasilisha thamani isiyo wazi `X-OmniRoute-Lease-Owner` na `X-OmniRoute-Lease-Generation` halisi. Mmiliki anatumia `vlo_` ikifuatiwa na herufi 43 base64url; tu SHA-256 hash yake ni kuhifadhiwa. Kila uzio wa mwisho wa kutuma pia hufunga ID cha API kilichothibitishwa na muunganisho amilifu ID. Vijajuu vya udhibiti wa ukodishaji huondolewa kwenye kumbukumbu, vijipicha vya ombi lililobakizwa, na vichwa vya watekelezaji wa mkondo wa juu.

Iwapo uelekezaji wa kawaida una wagombeaji wanaodhibitiwa wanaostahiki lakini kila mgombeaji asiyelipishwa anamilikiwa na ukodishaji unaotumika wa kigeni, OmniRoute hurejesha HTTP `429`, msimbo wa kukodisha-uwezo usiopatikana, hali ya uwezo wa kusubiri, na `Retry-After` iliyowekewa mipaka inayotokana na muda wa kuisha wa mapema zaidi. Ustahiki wa kawaida usio na kitu si ubishi wa kukodisha na huhifadhi semantiki zake za hitilafu za uelekezaji.

Mbinu zinazohusiana zinabaki tofauti:

- OAuth kipindi cha umiliki ni mchakato wa usambazaji laini wa ndani kwa akaunti za OAuth.
- Semaphores za akaunti hutoa vibali vya ombi-ubalishaji na huisha wakati ombi limekamilika.
- Ukodishaji wa kipindi kinachodhibitiwa cha kipekee ni umiliki wa kudumu wa mzunguko wa maisha na uzio wa kizazi.

---

## 3. Kufungia Modeli

**Wigo:** mchanganyiko wa provider + connection + model.

**Wigo wa key kulingana na hali:** hali ya hitilafu ndiyo huamua ni key ipi ambayo lockout huandikia
(`resolveLockoutScope()` katika `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — ishara ya quota au entitlement — hufunga **familia ya quota**:
  kwa codex wigo mzima wa `codex` / `spark` (kila modeli ya `gpt-5*` ya
  connection), na kwa providers wengine `getQuotaScopedModelForProvider()`.
- `404` hufunga modeli tupu (`getModelLockKey()` hupunguza wigo wa `not_found`).
- Hali nyingine yoyote — hitilafu za usafirishaji/server za `5xx` na `502` iliyoundwa
  na OmniRoute yenyewe kutokana na uthibitishaji wa ubora — hufunga tuple **kamili**
  ya provider/connection/model pekee. Stream yenye hitilafu kwenye modeli moja si ushahidi
  kuhusu quota ya account; kabla ya sheria hii, jibu moja tupu kwenye
  `codex/gpt-5.6-luna` liliondoa kila modeli ya `gpt-5*` ya connection hiyo kwenye
  routing kwa dakika 2–30 (zikiwa zinaongezeka), huku quota yake ikiwa haijaguswa.
- Chaguo la wazi la `scope` la caller huwa na kipaumbele (Antigravity hupitisha `"exact"`).

**Madhumuni:** kuepuka kuzima connection nzima wakati modeli moja tu haipatikani au ina kikomo cha quota.

**Mifano:**

- Providers za quota kwa kila modeli zinazorejesha 429
- Providers za ndani zinazorejesha 404 kwa modeli moja inayokosekana
- Hitilafu za ruhusa za mode/model mahususi kwa provider (kwa mfano, modes za Grok)

**Utekelezaji:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashibodi ya Model Cooldowns (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Huorodhesha lockout zinazotumika pamoja na: provider, connection, model, sababu, expiresAt. Waendeshaji wanaweza kuwezesha tena modeli kwa mikono kutoka kwenye kadi.

**REST API:**

- `GET /api/resilience/model-cooldowns` — orodha ya lockout zinazotumika
- `DELETE /api/resilience/model-cooldowns` — kuwezesha tena kwa mikono. Body: `{provider, connection, model}`. Auth: management.

### Kidhibiti cha Cooldown

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Ukurasa mmoja kwa kila connection ambayo imetolewa kwenye routing kwa sababu ya muda
mfupi, badala ya kufungua ukurasa wa kila provider. Huorodhesha cooldown za connection,
lockout za modeli na hali za mwisho, huziondoa kwa kila connection, kwa uteuzi fulani, au
kwa connections zote za provider, na huhariri sheria za cooldown zinazotumiwa zaidi:
`streamStallCooldown.enabled` na cooldown ya msingi ya `connectionCooldown` ya OAuth /
API-key pamoja na hatua za juu za backoff (huhifadhiwa kupitia
`PATCH /api/resilience`). Hali za mwisho (`banned`, `expired`, `credits_exhausted`) zinaorodheshwa
lakini haziondolewi hapa.

Kadi ya **Error cooldown rules** kwenye ukurasa huo huo huhariri sheria za hitilafu za operator
(`settings.providerErrorRules`) na chaguo-msingi za jumla kwa kila provider
(`settings.providerErrorDefaults`) kupitia `PATCH /api/settings` — tazama "Operator-declared
rules" chini ya §7 kwa jinsi zinavyolingana. Muda ni Default (hakuna cooldown iliyoainishwa wazi),
dakika 30, saa 1, saa 5, saa 24, au dakika maalum 1 hadi 43,200 (siku 30).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — connections zenye hali, cooldown iliyosalia,
  kiwango cha backoff, aina ya mwisho ya hitilafu na lockout za modeli (hakuna credentials)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` au
  `{all: true, provider?}`; hurejesha `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI ya mipangilio ya lockout + urejeshaji wa success-decay (v3.8.23)

Lockout ya modeli ilibadilika kutoka kwenye tabia iliyowashwa kila wakati na kuwekwa
moja kwa moja kwenye msimbo hadi kuwa kipengele kinachoweza kusanidiwa kikamilifu,
cha kuwashwa kwa hiari, chenye kadi yake ya mipangilio na njia ya kujirekebisha.

**Kadi ya mipangilio:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Hii ni **tofauti** na `ModelCooldownsCard` ya kusoma pekee iliyo hapo juu (ambayo
hu_**orodha**_ tu lockout zinazotumika) — kadi mpya _**hus**_anidi vigezo_. Chaguo-msingi
zinaishi kwenye `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Mipangilio              | Chaguo-msingi                    | Maana                                                             |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `enabled`               | `false`                          | Kigeuza kikuu — lockout ya modeli **imezimwa kwa chaguo-msingi**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Hali za juu zinazohesabiwa kama hitilafu yenye wigo wa modeli.    |
| `baseCooldownMs`        | `120_000` (120 s)                | Muda wa awali wa lockout kwa hitilafu ya kwanza.                  |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Kikomo cha cooldown iliyoongezwa.                                 |
| `maxBackoffSteps`       | `10`                             | Idadi ya juu ya hatua za kuongeza kwa exponential-backoff.        |
| `useExponentialBackoff` | `true`                           | Ikiwa hitilafu zinazorudiwa ziongeze cooldown kwa eksponensheli.  |

Mipangilio huhifadhiwa kupitia store ya kawaida ya mipangilio na kuthibitishwa kupitia
schema ya mipangilio ya resilience; kadi hupunguza `baseCooldownMs`/`maxCooldownMs`
(`maxCooldownMs ≥ baseCooldownMs`) pamoja na `maxBackoffSteps` hadi viwango vinavyoruhusiwa.

**Urejeshaji wa success-decay:** urejeshaji **hautokani tu na kuisha kwa timer**. Jibu lenye afya
hupunguza idadi ya hitilafu ya modeli hatua kwa hatua ili modeli iliyopona
katikati ya muda wa lockout iache kuongeza lockout (na kuifuta) kabla timer yake haijaisha.
Kwenye target ya combo iliyofanikiwa, `open-sse/services/combo.ts` huita `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), ambayo **hugawanya kwa nusu** iliyohifadhiwa
`failureCount` (`Math.floor(failureCount / 2)`); inapofikia `0`, ingizo la lockout hufutwa
kabisa. Kinyume chake, `recordModelLockoutFailure()` huongeza idadi (na kuongeza cooldown)
kwenye hitilafu zinazotokea ndani ya dirisha la kuongeza. Urejeshaji huu wa success-decay
unaongezwa juu ya kuisha kwa timer ya kawaida — njia yoyote kati ya hizo inaweza kuwezesha tena modeli.

### Cooldown ya Muundo wa Ufunguo Mtambuka (chagua kuingia, imezimwa kwa chaguomsingi)

**Upeo:** mfano wa + wa mtoaji, katika kila connection/key ya mtoaji huyo.

**Kusudi:** zuia kukatika kwa mkondo kwa muda mfupi kutoka kwa kuzidishwa na saizi ya kidimbwi cha ufunguo. Wakati funguo kadhaa tofauti za mtoaji hujibu modeli sawa na hitilafu ya muda mfupi ya seva, kuzungusha funguo zilizobaki huwaka tu kila jaribio la kutofaulu sawa. Mara mlinzi anaposafiri hupoza modeli kwenye funguo za ALL kwa muda mfupi ili kuelekeza maendeleo kwa modeli ya ndugu au lengo mara moja; miundo mingine kwenye mtoa huduma huyohuyo husalia ikistahiki.

**Utekelezaji:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), iliyorekodiwa kutoka `markAccountUnavailable()` katika `src/sse/services/auth.ts`, iliyoshauriwa na `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` katika `open-sse/services/accountFallback.ts`, na kusafishwa na `clearModelLock()`, `decayModelFailureCount()` (majibu ya kiafya) na `clearAllModelLockouts()`. `scanTransientModelLock()` na msaidizi wa upunguzaji wa mseto huainisha sababu `cross_key_model_cooldown` kuwa ya muda mfupi kwa kusubiri kwa muda mfupi wa kujaribu tena kuchana.

**Vigezo:**

- Imezimwa isipokuwa `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (chaguo-msingi `false`).
- Safari tu baada ya >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` chaguomsingi)** tofauti** `connectionId` s inashindwa `(provider, model)` sawa na hadhi ya kufuzu ndani ya `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (chaguo-msingi `120000`).
- Ufunguo mmoja ukishindwa mara kwa mara hauwahi safari; dirisha la kushindwa huweka upya wakati baridi inaposafiri.
- `429` haihesabiwi kamwe, hata ikiwa imeorodheshwa; misimbo ya muda mfupi tu ya 5xx inakubaliwa (chaguo-msingi `502,503,504`).
- Muda wa kutuliza ni `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` chaguomsingi); expiry ni mvivu na failures/entries stale hukatwa kwenye kusoma na kuandika, na ramani iliyo na mipaka ili hali haiwezi kuvuja kumbukumbu.
- Kichujio cha mtoa huduma cha hiari: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (vitambulisho vya kisheria vilivyotenganishwa kwa koma, = watoa huduma wote hawajawekwa).

Mlinzi wa kurudi nyuma: `tests/unit/cross-key-model-cooldown.test.ts`.

**Hali:** vizuizi vinashikiliwa **katika kumbukumbu** (kwa kila mchakato, `Map`s za
`ModelLockoutEntry` zenye funguo za `provider:connectionId:model`, na kufuli za upeo kamili zenye
`provider:connectionId:exact:model`), havihifadhiwi kwenye
DB — hupotea programu inapowashwa upya. _Mipangilio_ huhifadhiwa; _hali_ ya kizuizi inayotumika ni ya muda.

---

## 4. Udhibiti wa Kiasi wa Kushiriki Fedha (v3.8.36)

Akaunti za usajili (GLM, MiniMax, n.k.) mara nyingi hukubali maombi ~ 1–3 pekee; kuzidi hiyo husababisha 429s na baridi. Hii ni papo hapo chini** sehemu ya upendeleo** (`qtSd/…`) mchanganyiko, ambapo vitufe kadhaa API hushiriki akaunti moja ya juu. Tabaka tatu huzuia akaunti iliyoshirikiwa isijaribiwe.

### Kofia ya sarafu ya kila muunganisho (`max_concurrent`)

Kila muunganisho wa mtoa huduma unaweza kutangaza dari `max_concurrent` (`provider_connections.max_concurrent`, iliyowekwa katika modal ya uunganisho / API / DB). Iache tupu bila kikomo. Hiki ndicho kifundo kimoja kinachoendesha safu ya ufuataji chini ya — kuiweka kwa upatanifu halisi wa akaunti (km GLM ~ 1, MiniMax ~ 2).

Katika mchanganyiko ulio na mkakati ulioagizwa, lengo ambalo miunganisho yake yote iko chini kabisa hupitishwa huku lengo lingine linaweza kuwasilisha ombi. Hatua inapotaja hakuna muunganisho, mkakati wa akaunti ya mtoa huduma huchagua kati ya miunganisho ambayo bado ina nafasi. Wakati hakuna anayeweza, au wakati muunganisho una lengo moja, hatua ambayo inataja hakuna muunganisho unasubiri nafasi. Hatua inayotaja muunganisho wake, au kwamba mkakati unapanuka hadi lengo moja kwa kila muunganisho, haisubiri isipokuwa mtoa huduma wake awe na foleni ya akaunti yake: kila hatua inaporukwa kwa njia hii, jibu ni `429 concurrency_limited`. Na `queueDepth` juu ya `0` kwenye combo, aina zote mbili za hatua subiri hadi `queueTimeoutMs` kwa nafasi kabla ya combo kuendelea.

### Kofia za upatanisho za kila mfano (`modelConcurrency`)

Muunganisho unaweza pia kutangaza dari halisi za upatanisho wa kila mfano ndani ya ramani yake `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Iweke katika moduli ya unganisho (** Kiwango cha juu cha bei kinabatilisha → vikomo vya kubadilishana vya sarafu kwa kila mtindo** , `model=cap` moja kwa kila mstari) au kupitia `PATCH /api/providers/[id]` yenye umbo sawa JSON. Semantiki muhimu:

- **Muunganisho mpana dhidi ya muundo mahususi:** `maxConcurrent` inabaki kuwa dari iliyoshirikiwa ya unganisho-pana. Wakati zote zinatumika, milango yote miwili hupatikana kwa atomi katika lango moja la mchanganyiko (`global → provider → account → model`); tabia ya ufanisi ni kikomo kinachotumika zaidi.
- **Ulinganisho kamili wa ufunguo wa mfano:** ufunguo ni mfuatano wa mfuatano uliopitishwa kwa mtekelezaji baada ya azimio la kuelekeza — kwa kawaida kitambulisho cha mfano wa juu wa mto (`glm-5`), si lak `provider/model` la upande wa mteja (`zai/glm-5` hailingani na `glm-5`). Thamani ni dari chanya-jumla-ya ombi kwa wakati mmoja.
- **Kupanga foleni ndani, hakuna ugunduzi:** maombi ya ziada hupanga foleni ndani ya nchi na semantiki za queue/timeout zilizopo (hitilafu za uandikishaji zilizoandikwa `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute haigundui au kukisia sera ya juu ya mkondo — inatekeleza viwango kamili ambavyo opereta aliweka. Lango la modeli iliyojaa kamwe halizima mtoa huduma na kamwe haliundi mtindo wa kufuli wa kudumu; tabia 429/cooldown/fallback ya juu inabaki kuwa kizuizi cha makosa.
- **Kwa muunganisho, wigo wa kila mchakato:** kofia ni kwa kila muunganisho wa hifadhidata na huhifadhiwa kwenye kumbukumbu, kwa hivyo miunganisho miwili inayotumia tena ufunguo sawa API wa juu haushirikiani.
- **Haijasanidiwa inamaanisha kuwa haijabadilishwa:** kuacha ramani (au kuacha uga wa dashibodi wazi) hakuongezi lango la mfano. Usanidi wa mfano bila kusisitiza kikomo chochote cha mtoaji:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Kikomo cha ombi la kila siku la muunganisho (`rpd`)

`rateLimitOverrides.rpd` hufunika idadi ya maombi ya gumzo ambayo muunganisho hutuma kwa siku. Iweke katika moduli ya unganisho (** Kiwango cha juu cha bei kinabatilisha → RPD** ) au kupitia API; `0` au sehemu tupu inamaanisha hakuna kofia:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Weka upya:** `rolling` (chaguo-msingi) huhesabu saa 24 zilizopita; `fixed` huanza siku mpya kwa `rpdResetTime` (UTC, chaguo-msingi `00:00`).
- **Dirisha:** `rpdWindowHours` (1–24, chaguo-msingi 24) hupunguza kipindi ambacho kifuniko kinashughulikia. Rolling huhesabu saa nyingi nyuma. Hesabu zisizohamishika za madirisha ya urefu huo kutoka `rpdResetTime` na huanza huko kila siku: `5` kutoka `00:00` huweka upya saa 05, 10, 15, 20 na 00 h.
- **Ni nini muhimu:** kila jaribio la gumzo linalokabidhiwa kwa mtoa huduma, zilizoshindikana na majaribio ya muundo wa dashibodi yanajumuishwa. Ombi ambalo foleni ya ndani inakataa hulipa nafasi yake.
- **Kwenye kofia:** muunganisho hupata `rate_limited_until` = uwekaji upya unaofuata, na ombi huenda kwa akaunti nyingine au shabaha ya combo. Ikiwa haijasalia, mteja anapata hitilafu ya kikomo cha viwango. Ni kukataa kwa ndani: hakuna kushindwa kwa mvunjaji, hakuna kufuli kwa mfano.
- **Kubadilisha kofia** huinua pause ya mzee aliandika na kuweka hesabu. Utulivu mrefu zaidi uliowekwa na mtoa huduma haufupishwi wala kuinuliwa.
- **Anzisha upya:** hesabu huwekwa katika `key_value` (nafasi ya jina `rpdCounters`), iliyoandikwa ndani ya sekunde 15 na kuzima.

### Urekebishaji wa ombi la kushiriki kiasi

Wakati utumaji wa sehemu ya kiasi unalenga muunganisho unaotangaza `max_concurrent` chanya, maombi yanayofanana kwa hiyo.** akaunti** husasishwa kupitia semaphore ya kila muunganisho (ufunguo `qsconn:<connectionId>`): maombi ya ziada** subiri kwenye foleni** badala ya kujaza akaunti. Ni** kushindwa-wazi** — foleni iliyojaa au muda wa kuisha huendelea bila nafasi badala ya kukataa ombi linaloweza kutumwa. Washa** Mipangilio → Ustahimilivu → Kiwango cha kushiriki kwa kila muunganisho wa sarafu** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, chaguomsingi imewashwa). Bila kofia ya `max_concurrent` tabia haibadilika.

> Lango la uelekezaji wa sehemu ya upendeleo (`selectQuotaShareTarget`, DRR + P2C) lenyewe haliko wazi na _inapunguza upendeleo tu — yenye kikomo cha muunganisho mmoja haiwezi kuweka kikomo, kwa hivyo semaphore hii ndiyo hasa inayo mafuriko.

### Combo cooldown-aware jaribu tena

Kwa kila mkakati wa mseto isipokuwa robin duara, muunganisho na bomba (ikiwashwa), ombi ambalo lingeangazia 429 kwa ubaridi wa muda mfupi SHORT hungoja na kutuma tena badala ya kurudisha 429 — hii inashughulikia madirisha TPM/RPM ya daraja la Gemini (~ 60s jaribu tena shabaha za amodel zote mbili, embodel comodel zote mbili) kupiga kikomo cha kiwango cha kila mfano. Imepakana na `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) katika** Mipangilio → Ustahimilivu** ; `COMBO_COOLDOWN_WAIT_*` env vars huweka chaguo-msingi hadi thamani ihifadhiwe hapo. Haisubiri kamwe kwenye `quota_exhausted` (imefungwa hadi usiku wa manane) au sababu za auth/not-found. Na `comboTimeoutMs` seti, kungoja ambayo haiwezi kumaliza kabla tarehe ya mwisho haijaanza (#18998): mchanganyiko hujibu mara moja na majibu yake ya mwisho badala ya `COMBO_TIMEOUT` 504.

Lengo ambalo kufuli lake liliisha huku lengo la polepole likiendelea kukataa tayari halina malipo, kwa hivyo mchanganyiko huanza raundi ya ziada mara moja badala ya kungojea polepole zaidi. Mzunguko wa ziada hauhesabiki kuelekea `maxAttempts`, lakini miito yake huhesabiwa kuelekea `maxGlobalAttempts`. Iwapo itashindikana, kusubiri kunakofuata ni kwa malengo ambayo bado yalikuwa yamefungwa wakati inaanza, na kusubiri kunahesabiwa. Hakuna raundi ya ziada wakati hakuna kusubiri kunaruhusiwa, au wakati `comboTimeoutMs` inaondoka muda mfupi kuliko mzunguko wa mwisho ulichukua.

Round-robin bado hutumia kusubiri huku kwa zamu ya asili ya Codex iliyobandikwa kwenye muunganisho mmoja.

Mchanganyiko unaweza kuchagua kutoka kwa `config.comboCooldownWaitEnabled: false`. `false` halisi pekee ndiyo huzima kusubiri kwa michanganyiko hii iliyoshirikiwa (kupunguza kasi ya baada ya kutuma na kusubiri circuit-open/model-lock kabla ya kutuma) na kiendelezi cha sakafu ya muda wa kuisha kwa bajeti. Inakosekana au `true` inahifadhi sera ya kimataifa; `true` haiwezi kuwezesha kusubiri kwa walemavu duniani kote. `targetTimeoutMs` ya wazi bado inashinda. Kujiondoa huku hakubadilishi ungoja wa awali wa kutuma wa asili-Codex.

Lango lile lile hufunika kipochi cha kabla ya kutuma (#16319): wakati kila lengo la mseto linarukwa kabla ya jaribio lolote kufanywa kwa sababu kielelezo chake kinakaa katika kizuizi kifupi cha muda mfupi, njia ya kujaribu sifuri inangoja kufuli chini ya dari zile zile na kutuma tena, badala ya kujibu `503 ALL_TARGETS_SKIPPED` isiyo na dokezo. Wakati hakuna kusubiri kunaruhusiwa (dari, jaribio au bajeti imeisha, au kipengele kimezimwa), jibu la mwisho linasasishwa hadi `429 rate_limit_error` inayobeba `retry_after` / `reset_at` kutoka kwa kuisha kwa kufuli ya muda mfupi mapema zaidi; nafasi, auth na kufuli ambazo hazipatikani huweka dokezo-chini ya 503.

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

## 5. Udhibiti wa Upokeaji kwa Mkusanyiko wa Maombi (v3.8.49 · issue #6593)

**Eneo**: mkusanyiko wa kiwango cha mzunguko kwa kila mtoa huduma+muunganisho (`open-sse/services/rateLimitManager.ts`, iliyosaidiwa na Bottleneck), safu moja chini ya mifumo mitatu iliyo juu.

**`maxWaitMs` inaweka mipaka ya kusubiri kwenye msafini; `executionMaxWaitMs` inaweka mipaka ya utekelezaji.**  
Mbili hao vimetenganywa kwa makusudi, wala hakuna inayochangia moja kwa moja nyingine.

`resilienceSettings.requestQueue.maxWaitMs` ni **hazina ya muda wa kusubiri msafini**: inahusisha kusubiri nafasi ya mtoa huduma na kisha kukaa katika `QUEUED`, na kipima muda chake hufutwa mara tu kazi inapohama kutoka `QUEUED` na kuanza kutekelezwa (`rateLimitManager.ts`, `wrappedFn`). Ombi linalozidi haya halifiki upande wa juu. Chaguo la kawaida ni 30000ms, lililotolewa kupitia `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` katika `src/lib/resilience/settings.ts` na kulazimishwa katika `tests/unit/ratelimit-admission-control-6593.test.ts`, hivyo mabadiliko yake yanafanya mtihani huo kuwa mwekundu badala ya kuacha aya hii ikikaa bila umakini.

`resilienceSettings.requestQueue.executionMaxWaitMs` ni kile ambacho Bottleneck hupokea kama `expiration` ya kazi, ambapo kipima muda kinaanza tu baada ya kusafirishwa. Ni kinga kwa watekelezaji wasio na muda wa kugawa kutoka kwa mfumo wa juu, na huongezwa hadi kufikia muda wa kuanza fetch wa mtendaji pale ikiwa ni mrefu zaidi, hivyo haiwezi kukatakata jibu lenye afya linaloendelea. Chaguo la kawaida ni 600000ms (dakika 10).

Kuingiza bajeti ya msafini ndani ya `expiration` ndio ilivyokuwa husababisha kuangamiza milango isiyoongeza hatua katikati ya safari — wanakimbia kwa dakika kabla ya byte ya kwanza — na ndio sababu expiration inatolewa kama `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) huku bajeti ya msafini ikibeba msimbo wa muda wa msafini. Badilisha mojawapo kupitia `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) au kupitia dashibodi (**Settings → Resilience**). Zote zimewekewa mipaka ya 1ms–24h wakati zimefanyiwa utaratibu.

**Upendeleo, kwa wote wawili:** env var inatoa tu _chaguo la msingi_. Thamani iliyohifadhiwa katika `resilienceSettings.requestQueue` (dashibodi / API patch, imehifadhiwa katika `key_value`) inashinda juu yake, na kwa kila muunganisho `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` inashinda hayo. Kuweka env var kwenye usambazaji ambao tayari una thamani iliyohifadhiwa, kwa hiyo haibadilishi chochote — fafanua au sasisha mpangilio uliohifadhiwa badala yake.

Uwepo kwenye msafini unawekewa mipaka na `maxWaitMs`; `maxQueueDepth` hapa chini inaweka mipaka ya idadi ya waombaji wanaoweza kusubiri kwa wakati mmoja.

**Majaribio yaliyotajwa kwenye mwili: kupanga upya dhidi ya kuzuiliwa.**  
Mwili wa 429 unaweza kutaja muda wake wa kusubiri (Gemini `RetryInfo.retryDelay`, maandishi "retry after Ns"), ambayo `updateFromResponseBody` husoma. Muda wa kusubiri unaofaa na `maxWaitMs` ya muunganisho ni kupanga: kipunguza huachia hazina yake tupu kwa muda huo na miito iliyopangwa huwasilishwa tunapojazwa tena. Muda wa kusubiri unaozidi `maxWaitMs` si kitu ambacho msafini kinaweza kustahimili — Gemini inajibu kiwango kilichotumika kabisa cha kila siku kwa `retryDelay: "86399s"`. `Retry-After` iliyotumwa kwenye 429 iliyojengwa upya (#16528) tayari husababisha injini mbadala kuifunga modeli hiyo kwa kipindi hicho, lakini kusitisha kipunguza nayo pia kungechangia kusimamishwa kwa wito wowote unaofikia ufunguo mapema (mfano, baada ya usanidi upya wa resilience) kwa kipindi kizima cha `maxWaitMs`.  
Wakati msubiri kama huo unatokana na undani uliotajwa wa Google `RetryInfo` (chanzo cha `google_rpc_retry_info`) na kipunguza cha ufunguo kimekwisha kuwekwa kwa modeli (angalia `getLimiterKey`), 429 inakuwa kufungiwa kwa modeli kwenye muunganisho huo badala yake (`lockModelForLongBodyRetry` katika `open-sse/services/rateLimitManager/bodyRetryPause.ts`, kimewekewa kikomo cha 24h), na kipunguza hukubaki kisisitishwa. Uchaguzi wa akaunti hufukuzwa kwenye ufunuo huo kupitia `isModelLocked()`, vivyo hivyo na lango la kabla ya kusafirisha kwa malengo yaliyobandikwa kwenye muunganisho.  
Katika antigravity, ambako kipunguza kinahusishwa na kila familia ya mikopo, ufunuo uko kwenye modeli hiyo hasa, kama ufunuo mwingine wa mikopo. Jina ambalo mteja aliomba linafungwa pia wakati anwani mbadala ilipolitatua kwamba ni kwa modeli hiyo, kwa sababu ukaguzi huo unatumia jina lilioulizwa; linafungwa kabisa (`lockExactModel`), hivyo anwani mbadala inayovuka familia ya mikopo ya antigravity au upana wa codex haifungi yake. Kidokezo cha maneno, `retryDelay` isiyotajwa aina, au kipunguza kinachoshirikiwa na muunganisho mzima, hukumbaa kusitishwa.  
Wakati kipunguza katika njia ya 429 kilichojengwa upya kimesitishwa, mteja ambaye muda uliobaki wa msafini unamalizika kabla ya kusitishwa hukataliwa mara moja na msimbo wa muda wa msafini (`checkLimiterPause`) badala ya kusubiri muda huo kumalizika; mwisho uliorekodiwa umefungwa kabla ya kipunguza kujengwa, mahali ambapo Bottleneck huanzisha saa yake ya upya, na mabadiliko yoyote baadaye kwenye hazina husahau hilo. Imefunikwa na `tests/unit/rate-limit-long-body-retry-lockout.test.ts` na `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — kikomo kipya cha upokeaji kwa kujisajili.**  
`resilienceSettings.requestQueue.maxQueueDepth` inaweka mipaka ya idadi ya maombi yanayoweza kukaa kwenye msafini (ambayo hayajasafirishwa bado) kwa mtoa huduma+muunganisho mmoja kwa wakati mmoja. Wakati msafini tayari umekuwa na maombi ya thamani ya `maxQueueDepth`, ombi jipya linakandamishwa haraka kwa kosa lililoandikwa `code: "RATE_LIMIT_QUEUE_FULL"` **kabla** halifikii `limiter.schedule()` — hivyo kukataliwa kunakuwa rahisi na kufanyika kabla ya kazi yoyote ya kusindika/utafsiri inayofuata kwa ombi hilo. Chaguo la kawaida ni `0` = limezimwa, likihifadhi tabia ya msafi usio na mipaka uliopo; mipaka inaweza kuwekwa 0–100000. Badilisha kupitia `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) au `resilienceSettings.requestQueue.maxQueueDepth` (dashibodi/API patch).

Uhakiki wa upokeaji wenyewe ni kazi safi (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) kwa hiyo inaweza kupimika kwa vitengo bila kuwa na kipunguza halisi cha Bottleneck.

> RFC iliyofungua #6593 pia ilipendekeza bendera ya
> `bypassCompressionOnRateLimit`. Mchakato wa `open-sse/services/compression/`
> katika hazina hii ni ukandamizaji wa prompt/context kwenye ombi la LLM
> linalotoka (`chatCore.ts`, karibu na kizuizi cha
> `resolveCompressionSettings`/`selectCompressionStrategy`), si ukandamizaji
> wa majibu ya HTTP kwenye miili ya 429 iliyotungwa — hakuna njia ya msimbo
> inayolingana kwa bendera halisi ya kuepuka. Hatua hiyo ya ukandamizaji wa
> prompt pia kwa sasa huendeshwa _kabla_ ya `withRateLimit()` katika mchakato
> wa ombi, kwa hivyo kupanga upya ili kuiruka wakati wa kukataliwa kwa foleni
> iliyojaa ni mabadiliko tofauti, makubwa zaidi kuliko wigo wa suala hili;
> kimakusudi **haikutekelezwa** hapa na imeachwa kama kazi ya kufuatilia
> ikiwa faida ya kuokoa CPU inastahili hatari ya kupanga upya.

### Kinga ya Usalama ya Kuwasha Kiotomatiki Kikomo cha Kiwango na Ulinzi wa Muunganisho (`rateLimitProtection`)

**Kinga ya usalama ya kuwasha kiotomatiki** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, chaguo-msingi `true`):
Kwa chaguo-msingi, OmniRoute huwasha kiotomatiki ulinzi wa foleni ya kikomo cha kiwango kwa miunganisho yote inayofanya kazi ya watoa huduma wenye ufunguo wa API (`getProviderCategory(provider) === "apikey"`). Hii huhakikisha kwamba maombi yanayoingia yanayokwenda kwa funguo za API za upstream zilizo nyeti kwa kiwango huwekwa foleni na kudhibitiwa kupitia Bottleneck badala ya kulipuka na kusababisha makosa ya 429 kutoka upstream. Kinga ya usalama inaweza kubatilishwa kupitia kigeugeu cha mazingira `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` huzima, `true`/`1`/`on` hulazimisha kuwasha), ambayo ina kipaumbele juu ya mpangilio wa dashibodi uliohifadhiwa (**Mipangilio → Ustahimilivu** / `PATCH /api/resilience`).

**Semantiki za `rateLimitProtection` ya kila muunganisho:**
Ulinzi wa kikomo cha kiwango wa kila muunganisho hufuatiliwa kupitia uga wa boolean `rateLimitProtection` kwenye miunganisho ya watoa huduma (unaohifadhiwa kama `rate_limit_protection` katika SQLite):

- **Imewashwa waziwazi (`rateLimitProtection === true`)**: Ulinzi wa kikomo cha kiwango umewashwa waziwazi kwa muunganisho huu, bila kujali kategoria ya mtoa huduma au kama kinga ya usalama ya kuwasha kiotomatiki imewashwa.
- **Imezimwa waziwazi (`rateLimitProtection === false`)**: Huzima ulinzi wa wazi, lakini **haitoi** muunganisho unayofanya kazi wa ufunguo wa API nje ya kinga ya usalama ya kimataifa ya kuwasha kiotomatiki. Katika `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` na `undefined` ni sawa: ni `rateLimitProtection === true` pekee inayochukuliwa kama kubatilisha kwa wazi. Ikiwa `rateLimitProtection` ni `false` (au haijawekwa), muunganisho unayofanya kazi wa ufunguo wa API bado unalingana na sharti la kuwasha kiotomatiki na unabaki chini ya ulinzi wa kikomo cha kiwango.
- **Hakuna kujiondoa kwa muunganisho mmojammoja**: Kwa sasa mwendeshaji hawezi kueleza "muunganisho huu mmoja unayofanya kazi wa ufunguo wa API lazima uendeshwe bila ulinzi wa foleni ya kikomo cha kiwango" huku kuwasha kiotomatiki kukiwa kimewashwa kwa wengine. Ili kuendesha miunganisho ya funguo za API kabisa bila foleni za kikomo cha kiwango, kinga ya usalama lazima izimwe kimataifa (`RATE_LIMIT_AUTO_ENABLE=false` au `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Njia za kuandika zinazotumika:**

- **`POST /api/rate-limits`**: Njia ya kuandika ya usimamizi inayotumika kubadilisha hali ya `rateLimitProtection` kwa muunganisho (`{ connectionId: string, enabled: boolean }`). Kuiita kwa `enabled: true` huwasha ulinzi wa wazi; kuiita kwa `enabled: false` huondoa ulinzi wa wazi (ingawa miunganisho inayofanya kazi ya funguo za API hubaki imefunikwa chini ya kinga ya usalama ya kimataifa ikiwa kuwasha kiotomatiki kunawashwa).
- **`PUT /api/providers/[id]`**: Kwa makusudi **haikubali** wala kubadilisha `rateLimitProtection` (#11278). Kusasisha metadata ya muunganisho wa mtoa huduma kupitia `PUT /api/providers/[id]` kamwe hakutabadilisha hali iliyohifadhiwa ya ulinzi wa kikomo cha kiwango.

---

## 6. Kidhibiti cha upitishaji wa mtiririko wa polepole (#9709)

Kilinzi cha hiari `resilienceSettings.streamRecovery.throughputWatchdog` hutambua mkondo wa juu ambao bado unatuma vipande lakini ukitoa pato la msaidizi chini ya kiwango cha pato la manufaa kilichowekwa. Ni tofauti kimakusudi na muda wa kuisha bila kufanya kitu: mapigo ya moyo na metadata huweka upya kipima saa na hazihesabiki kama maendeleo. Pia ni tofauti na tarehe ya mwisho ya jaribio gumu (#9153), ambayo inasalia kuwa dari kamili ya usalama bila kujali ubora wa pato.

Mlinzi anahitaji kipindi cha joto na kufuatiwa na dirisha kamili kabla ya kutoa mimba. Huhesabu delta za maandishi kutoka kwa Kamilisho na Majibu ya matukio ya API (proksi kihafidhina UTF-8 byte), hupuuza matukio ya matumizi tu na tupu, na kusimamisha hukumu wakati simu za zana au matukio ya hoja ziko mbioni. Imezimwa kwa chaguo-msingi na inaweza kuwashwa kwa `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (kwamba env thamani mbegu pekee — chaguo-msingi ya `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean iliyohifadhiwa; angalia kidokezo cha utangulizi cha env-vs-dashibodi juu ya mwongozo huu); dirisha, joto-up, kiwango cha chini zaidi, na pato la chini linaloweza kupimika hupakana na safu ya urekebishaji ya kawaida ya ustahimilivu.

Inapowashwa, kidhibiti cha mlinzi kinatumika tu kwa jaribio amilifu la mkondo wa juu. Kabla ya baiti zozote za mteja zinazoonekana, njia iliyopo ya urejeshaji wa mapema ya akaunti moja inaweza kufungua tena jaribio. Baada ya kujitolea, mkondo haurudiwi tena kwa upofu; mkataba uliopo wa muendelezo wa mkondo salama wa kati pekee ndio unaweza kuunganisha kiambishi tamati. Ukamilishaji unasalia kuwa wa moja kwa moja, kwa hivyo uhasibu wa matumizi na utoaji wa semaphore haurudiwi.

---

## 7. Urudiaji wa Hali ya Upstream (makosa ya quota yaliyoonyeshwa vibaya)

**Wigo:** gateway moja ya upstream inayoripoti kuishiwa kwa quota kwa muda kwa kutumia hali isiyo sahihi ya HTTP.

**Madhumuni:** kusahihisha hali inayopotosha KABLA ya uainishaji, ili watumiaji wa chini (injini ya fallback, ujumlishaji wa combo, jibu linaloelekezwa kwa mteja) waone hali halisi ya hitilafu inayoweza kujaribiwa tena.

Baadhi ya gateway huashiria kuishiwa kwa quota kwa MUDA kwa kutumia hali ya HTTP
isiyoweza kujaribiwa tena. `agentrouter.org` hurudisha `403` (wakati mwingine `400`) pamoja na mwili wa Kichina
(`用户额度不足` / `额度不足`) badala ya `429` ya kawaida. Wateja kama Claude
Code huchukulia `403` kuwa ya kudumu na hukatisha session, na bila marekebisho
injini ya fallback ingeainisha hali hiyo kama `AUTH_ERROR` badala ya tukio la quota.

**Utekelezaji:**

- Kilinganishi cha + cha Usajili: `open-sse/config/upstreamStatusRestatement.ts` — orodha ya sheria kwa kila mtoaji (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), inayolingana kupitia `applyStatusRestatement()`.
- Mahali pa kuita: sehemu ya `providerFailure:` katika `open-sse/handlers/chatCore.ts`
  (karibu na mstari wa 3654), mara tu baada ya `parseUpstreamError()` kuchanganua
  jibu la upstream lenye hali ya HTTP ya hitilafu (`!providerResponse.ok`), na kabla ya
  uainishaji wowote kuanza, ili kila mtumiaji wa chini aone hali iliyosahihishwa. Hitilafu
  zilizopachikwa ndani ya stream ya SSE ya `200` hufuata njia tofauti ya baadaye ya
  uchanganuzi wa stream na **hazijumuishwi** na hook hii kwa sasa — ni kizuizi kinachojulikana,
  ambacho bado hakihitajiki kwa misstatus ya agentrouter (ambayo hujitokeza kama hali ya HTTP
  ya hitilafu).
- Ustahiki wa kujaribiwa tena: `429` iko katika `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), kwa hiyo hitilafu iliyorudiwa hali
  hubeba muda halisi wa kujaribiwa tena badala ya kujitokeza kama `403` iliyokufa.
- `defaultRetryAfterMs` ya kubuniwa ya `60s` (`upstreamStatusRestatement.ts`)
  ndiyo tu ambayo jibu lililowekewa hali mpya humwambia **mteja**; si muda wa ndani wa
  kupoa/kufungia muunganisho wenyewe — muda huo unasimamiwa tofauti na utaratibu wowote
  unaoshughulikia hitilafu iliyowekewa hali mpya (Connection Cooldown yenye backoff
  inayoongezeka, §2, msingi wa `3s` kwa provider za API-key; au Model Lockout, §3, kwa
  provider za quota kwa kila modeli kama agentrouter). Router inaweza kustahiki kujaribu tena
  ndani mapema kuliko dirisha la sekunde 60 inalojitangaza kwa mteja — ni nafasi ya makusudi,
  si hitilafu.

Hitilafu za kudumu (agentrouter's `无权访问模型` — hakuna ruhusa ya kufikia modeli hii)
HAZIWEKEWI KAMWE hali mpya: `excludeMarkers` hubatilisha sheria hata wakati `textMarkers`
zimepatikana, kwa hiyo hitilafu huhifadhi hali yake ya awali na hakuna kitakachoi­jaribu
tena milele. Sheria ya uainishaji wa provider inayolingana
(`agentrouter-model-access-denied` katika `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, cooldown ya msingi iliyotangazwa ya `6h`) hutumiwa
na `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_kabla_ ya kurudi mapema kwa `FORBIDDEN` ya jumla ya kategoria ya apikey, ikiwa
`honorsRuleLockScope(provider)` (#10334 — kwa sasa ni ya agentrouter pekee kupitia allowlist ya
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` katika
`providerErrorRules.ts`). Cooldown ya 6h iliyotangazwa na sheria hupita kama
`fallbackResult.baseCooldownMs`, lakini bado huingizwa katika njia iliyokuwepo ya kufunga
modeli kwa kila quota ya modeli (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, ambayo haikubadilishwa na #10334 isipokuwa chanzo cha cooldown):
hupunguzwa hadi `mlSettings.maxCooldownMs` ya operator
(default `1_800_000ms` / 30min), kama ilivyo kwa kila kufungwa kwingine kwa modeli, na
_sababu ya kufungwa iliyohifadhiwa_ hubaki kuwa `"forbidden"` iliyowekwa kwa msimbo,
si `"auth_error"` ya sheria — ni muda wa cooldown pekee unaoheshimiwa kutoka mwanzo hadi mwisho,
si mfuatano wa sababu. Muunganisho wenyewe hubaki hai;
modeli rika kwenye muunganisho huo haziathiriki.

Hitilafu za quota zilizowekewa hali mpya (`额度不足`) hufikia sheria ya provider katika mazingira ya uzalishaji
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, bila cooldown yake iliyotangazwa — backoff chaguo-msingi iliyopimwa ya
tabaka la persistence hutumika). Tangu #10334, `scope` katika
`ProviderErrorRuleMatch` INATUMIKA kutoka mwanzo hadi mwisho, lakini **tu** kwa provider
zilizo katika allowlist ya `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` —
leo ni `"agentrouter"` pekee, ikidhibitiwa kupitia `honorsRuleLockScope()`). Kwa kila
provider mwingine `scope` hubaki ya kutoa taarifa, kama ilivyokuwa kabla ya #10334.
`checkFallbackError` huwasilisha scope ya sheria iliyolingana kama
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ndiyo guard ya pamoja inayothibitisha kuwa
`ruleScope` ni salama kwa kweli kuheshimiwa kama ishara ya kiwango cha muunganisho
inayojirekebisha, (scope `"connection"`, reason `quota_exhausted`, kamwe si
`permanent`, kamwe si `creditsExhausted` — kinga dhidi ya sheria ya baadaye
inayooanisha scope `"connection"` na hali ya kudumu ya akaunti). Watumiaji wawili huiita:

- **Kudumu** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): badala ya kuangukia kwenye mtoaji-njia** kwa kila mfano** tawi la kufunga ( wakala ni `passthroughModels: true` → `hasPerModelQuota()` inarudisha `true`), inatumika** kupoza kwa muunganisho wa muda** — `testStatus: "unavailable"` + `rateLimitedUntil`, kamwe hali ya mwisho (`credits_exhausted`/`banned`/`expired`) — kwa hivyo muunganisho hujirekebisha yenyewe mara tu ubaridi unapokwisha badala ya kuhitaji uwekaji upya wa kitambulisho mwenyewe. Imerukwa kwa miunganisho na `disableCooling: true` (#2997): kujiondoa huko pia kunaruka kufuli kwa kila mtindo, kwa hivyo muunganisho ubaki kuwa wa kupitika (ona "Opt-out ya upozeshaji kwa muunganisho" hapa chini).
- **Uelekezaji wa ombi sawa** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): mlinzi sawa hutia alama muunganisho kwenye seti ya kumbukumbu `exhaustedConnections`, iliyo na `${provider}:${connectionId}`. Hii inaruka tu shabaha iliyosalia ya SAME-REQUEST ambayo _yenyewe tayari ina `connectionId`_ halisi kwenye kitu kinacholengwa (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` kabla ya utafutaji wa `exhaustedConnections` ) — mchanganyiko wa orodha ya modeli, ambapo shabaha za ndugu hazina `connectionId` zilizobandikwa zao wenyewe na moja husuluhishwa kutoka kwa `X-OmniRoute-Selected-Connection-Id` kichwa, jibu haliwezi kusuluhishwa tu kutoka kwa kichwa. mechi muhimu. Kwa kesi hiyo ya kawaida, ulinzi wa kweli dhidi ya mguu uliobaki kutumia tena akaunti iliyochoka ni NOT hii Set — ni safu ya kudumu hapo juu ( `rateLimitedUntil` ya unganisho iko katika siku zijazo) pamoja na mlinzi huyu huyo anayekandamiza `transientRateLimitedProviders` kwa kutofaulu (tazama "muundo wa hatua mbili" na maoni ya kificho kwenye tawi hilo la `isAgentrouterConnectionQuotaScope` `targetExhaustion.ts` `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT inaingia kwa miguu iliyosalia ya mtoa huduma, kwa hivyo kichujio cha `rateLimitedUntil` cha uteuzi wa sifa (`src/sse/services/auth.ts:1238`) kinaheshimiwa kwa kawaida na mguu uliosalia unaweza kuchagua muunganisho tofauti, ambao bado unastahiki wakala au inashindikana bila vitambulisho — kurudisha nyuma tawi hili kwa nguvu.

### Muundo wa hatua mbili: kurudia hali, kisha kuainisha

Kurudia hali (`upstreamStatusRestatement.ts`) na kanuni za uainishaji wa mtoa huduma (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ni sajili tofauti ambazo zote hutumia kitambulisho cha mtoa huduma na alama za maandishi kama funguo, lakini huendeshwa katika maeneo tofauti na hutumikia madhumuni tofauti: kurudia hali huandika upya hali ya HTTP mapema katika `chatCore.ts`;
kanuni za uainishaji huchagua `reason` ya akiba na kufunga `scope`
(`model` / `provider` / `connection`) ndani ya `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Kanuni za uainishaji huona tu **maandishi** kamili ya hitilafu (yanayohitajika kulinganisha alama za mwili kama `额度不足`) kwa watoa huduma walioorodheshwa kwenye orodha ya kuruhusu `FULL_TEXT_RULE_PROVIDERS` katika `providerErrorRules.ts` — kwa sasa ni `"agentrouter"` pekee. Kwa kila mtoa huduma mwingine wa **katalogi iliyojengwa ndani**, `checkFallbackError` hupitisha kwa `getProviderErrorRuleMatch` tu hitilafu iliyoundwa (`{code, type}`), ambayo inatosha kwa kanuni zinazotegemea kichwa/hali/msimbo lakini haiwezi kuona alama za maandishi ya mwili. Kisaidizi `resolveRuleMatchBody()` hufanya uteuzi huu: maandishi kamili ya hitilafu kwa watoa huduma walio kwenye orodha ya kuruhusu, na hitilafu iliyoundwa vinginevyo. Kuongeza mtoa huduma **aliyejengwa ndani** kwenye `FULL_TEXT_RULE_PROVIDERS` ni kujijumuisha kwa makusudi kwa kila mtoa huduma — ipo ili njia chaguomsingi kwa kila mtoa huduma ambaye hayuko kwenye orodha ibaki bila mabadiliko hata kidogo.

`scope` ya kanuni (`model` / `provider` / `connection`) ni kujijumuisha tofauti na `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` huionyesha tu kama `fallbackResult.ruleScope`, na watumiaji wa chini huiheshimu kama kitu kingine zaidi ya lebo ya taarifa kwa watoa huduma walio kwenye orodha ya kuruhusu `HONORS_RULE_LOCK_SCOPE_PROVIDERS` katika faili hilo hilo (ikidhibitiwa kupitia `honorsRuleLockScope()` — leo ni `"agentrouter"` pekee). Tazama "Hitilafu za mgawo zilizorudiwa" hapo juu kwa maelezo ya kile ambacho ulinganifu wa `scope: "connection"` hufanya baada ya mtoa huduma kuwekwa kwenye orodha hiyo ya kuruhusu.

**#11104 — kanuni zilizotangazwa na mwendeshaji hupita orodha zote mbili za kuruhusu.** Mwendeshaji anaweza kutangaza kanuni ya kila mtoa huduma wakati wa utekelezaji kupitia `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
bila kuhariri faili hili. Kuweka kanuni ya mwendeshaji chini ya `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — orodha zilizokusudiwa kulinda tabia **chaguomsingi** ya kanuni za katalogi iliyojengwa ndani — kungefanya utaratibu wa mipangilio usifanye kazi kwa kila mtoa huduma isipokuwa wale ambao tayari wameorodheshwa humo, kwa kuwa kutangaza kanuni tayari ni kujijumuisha kwa makusudi kwa mwendeshaji. `resolveRuleMatchBody()` na `honorsRuleLockScope()` zote hukagua `hasOperatorRuleForProvider()` kwanza: mtoa huduma aliye na kanuni ya mwendeshaji hupata maandishi ghafi ya hitilafu na `scope` yake iliyotangazwa huheshimiwa, bila kujali kama pia anaonekana kwenye orodha yoyote kati ya hizo mbili za kuruhusu.

**Kanuni zilizotangazwa na mwendeshaji** (`OperatorProviderErrorRule`): kila kanuni ina `status` ya hiari na `match` ya hiari (sehemu ndogo ya maandishi ya hitilafu inayolinganishwa bila kujali herufi kubwa au ndogo, kamwe si RegExp, hivyo haiwezi kusababisha ReDoS), na lazima iweke angalau kimoja kati ya hivyo viwili. Vyote viwili vikiwekwa, vinaunganishwa kwa AND; sehemu iliyoachwa haipo hulingana na chochote, hivyo `{match: "insufficient_quota"}` hulingana na hali yoyote iliyo na msimbo huo. Kanuni ya kwanza inayolingana ndiyo hushinda. `cooldownMs` inakubali hadi siku 30; jumla ya kanuni zisizozidi 50.

**Chaguo-msingi za kukamata-yote** (`settings.providerErrorDefaults`, huwashwa kwa hiari, huwekwa kupitia
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
pamoja na `cooldownMs` kutoka dakika 1 hadi siku 30. Chaguo-msingi hutumika tu
wakati hakuna kanuni ya operator wala kanuni ya katalogi iliyojengwa ndani inayolingana, na
hutumika tu kwa hitilafu za 402, 403, 408, 429 na 5xx. Hitilafu za muundo wa ombi
(400, 404, 409, 413, 422) na 401 zisizo na maelezo ya ziada huendelea kutumia
ushughulikiaji wao wenyewe. Bila `reason` iliyoainishwa, sababu hutokana na
hali hiyo, kwa njia ileile ambayo `classifyError` hufanya. Kutangaza chaguo-msingi
huhesabiwa kama kanuni ya operator kwa `hasOperatorRuleForProvider()`, hivyo
`scope` yake (chaguo-msingi ni `"connection"`) inazingatiwa. Muda halisi wa kusubiri
wa chaguo-msingi ni mrefu zaidi kati ya `cooldownMs` yake na kidokezo cha mtoa huduma
cha kujaribu tena (`Retry-After`, `x-ratelimit-reset` au kidokezo cha kuweka upya
ndani ya mwili, kidokezo kilekile ambacho injini huzingatia wakati mpangilio wa
connection-cooldown "use upstream retry hints" umewashwa), kwa hiyo chaguo-msingi
kinaweza kurefusha kidokezo kifupi cha upstream lakini hakiwezi kufupisha uwekaji upya
halisi. Kanuni ya operator iliyo wazi huhifadhi `cooldownMs` yake kamili. Si kanuni
wala chaguo-msingi kinachokiuka walinzi wa connection-cooldown katika
`markAccountUnavailable`: cooldown inayotumika na iliyo ndefu zaidi haifupishwi
kamwe, na hali ya mwisho haiandikwi juu yake kamwe. Vigunduzi vya maandishi
vilivyojengwa ndani vinavyoendeshwa mapema katika `checkFallbackError` (credits
zimekwisha, quota ya kila siku, akaunti imezimwa) bado hutangulizwa kwa vifungu
vyao husika.

**Pengo linalojulikana — `providerRuleRegistry` haishauriwi kamwe kwa HTTP 400.**
Tawi la `BAD_REQUEST` la `checkFallbackError` huainisha hali 400 kikamilifu
kupitia safu zake za mifumo (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, n.k. katika `accountFallback.ts`) na hurudi kabla
ya kufikiwa kwa tawi la `configuredRule`/`getProviderErrorRuleMatch` lililo juu
yake. Kanuni ya katalogi iliyojengwa ndani (au kanuni ya operator) yenye
`status: 400` ni halali kisintaksia lakini haitawahi kutumika. Hakuna kanuni
iliyopo inayolenga 400 kwa sasa, kwa hiyo hakuna kinachoathiriwa katika uzalishaji
— lakini kanuni ya baadaye ya 400 itahitaji tawi hili kuguswa kwanza, jambo ambalo
ni mabadiliko makubwa kuliko kuongeza kanuni (hubadilisha uainishaji wa 400 kwa
kila mtoa huduma ambaye tayari anategemea tabia ya safu za mifumo) na liko nje ya
wigo wa kuongeza kanuni ya mtoa huduma mmoja.

### Kuongeza gateway mpya inayowasilisha quota visivyo

1. Sajili safu moja ya kanuni katika `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Weka `textMarkers`
   mahususi kwa mtoa huduma; usitumie tena vifungu vya jumla vya Kiingereza
   vinavyogongana na `CREDITS_EXHAUSTED_SIGNALS`
   (`open-sse/services/accountFallback.ts`).
2. Kwa hiari sajili kanuni za uainishaji katika
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) ili kuchagua
   wigo sahihi wa kufunga (`connection` kwa quota ya akaunti nzima, `model` kwa
   hitilafu za kila modeli). Hatua hii huanza kutumika katika uzalishaji tu kwa
   watoa huduma ambao kanuni zao zinahitaji maandishi kamili ya hitilafu
   (alama za mwili): ongeza kitambulisho cha mtoa huduma katika
   `FULL_TEXT_RULE_PROVIDERS` katika faili hilohilo — vinginevyo
   `checkFallbackError` huipa kanuni tu hitilafu iliyoundwa ya
   `{code, type}` na kanuni ya maandishi ya mwili haitalingana kamwe na trafiki
   halisi. Kanuni zinazolingana kwa `status`/`headers` pekee (kama za Opencode au
   Minimax) hazihitaji kuwashwa huku. Tofauti na hilo, ikiwa kanuni inaainisha
   `scope: "connection"` na lengo ni cooldown halisi ya connection nzima pamoja na
   kuruka mchanganyiko wa ombi hilo hilo (si lebo ya taarifa tu), ongeza kitambulisho
   cha mtoa huduma katika `HONORS_RULE_LOCK_SCOPE_PROVIDERS` katika faili hilohilo —
   hiki ndicho kinachodhibiti matumizi ya mtindo wa
   `isAgentrouterConnectionQuotaScope()` katika `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) na `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); bila hicho, `scope`
   bado hupitishwa kupitia `fallbackResult.ruleScope` lakini hakuna kinachoitumia.
3. Ongeza majaribio ya unit yanayoiga
   `tests/unit/upstream-status-restatement.test.ts`
   na `tests/unit/agentrouter-error-rules.test.ts` (yakiwemo walinzi wa
   not-permanent / not-creditsExhausted, na — ikiwa mtoa huduma anahitaji
   orodha ya kuruhusu — jaribio linalothibitisha kuwa
   `resolveRuleMatchBody()` hurudisha maandishi kamili kwa mtoa huduma huyo pekee).

Hakuna mabadiliko yanayohitajika katika `chatCore.ts`, `classifyError`, au combo.

#### Kufuli yenye ndoo inayotoka (#10880)

Watoa huduma katika `EGRESS_BUCKETED_LOCK_PROVIDERS` (familia ya msimbo huria) wanachukuliwa kama ndoo ya IP juu ya mkondo (idara isiyolipishwa ya msimbo wazi imewekewa ndoo ya IP, sio ya akaunti — tazama #9611): a status-429 iliyoainishwa `quota_exhausted`** au** `rate_limit_exceeded` hupunguza kila muunganisho wa kifamilia ulioruhusiwa ambao mwisho wake IP unaojulikana unalingana na muunganisho ulioshindwa, kabla ya mzunguko unaweza kuzijaribu — kuepuka simu za juu za mkondo zilizohakikishwa N-1 zilizohakikishwa (umbo sawa na #10460/#10525). `rate_limit_exceeded` imejumuishwa kimakusudi: kwenye njia ya `markAccountUnavailable` kanuni mahususi za opencode hazilingani (hakuna headers/body iliyokabidhiwa `checkFallbackError`, opencode haiko katika `FULL_TEXT_RULE_PROVIDERS`), kwa hivyo 429 ambayo mwili wake hubeba maandishi ya kiwango cha usajili ("kikomo cha matumizi ya kila mwezi kufikiwa") huainishwa `quota_exhausted` kwa nukuu ya nukuu `accountFallback.ts` `buildSubscriptionQuotaFallback`; sheria ya `status_429` inawahi kufikiwa — huku 429 isiyo na upendeleo (kikomo cha viwango vya kawaida) ikiainisha kupitia sheria ya `status_429` kama `rate_limit_exceeded` na bado inapunguza familia IP. Kwa mtoa huduma aliyeorodheshwa kikomo cha kiwango cha IP-bucketed ni ishara sawa na mgao uliokwisha. Vikomo vya uaminifu:

- **Juhudi bora** : kufuli hutatua `egress_ip` ya mwisho inayojulikana ya muunganisho kutoka `proxy_logs` (dirisha la saa 24, linalolingana, hakuna kache). Cache baridi (egress IP haijawahi kuchunguzwa) au hakuna safu → muunganisho unaoshindwa bado umepozwa na tawi (iliyorekodiwa kama leo), hakuna ndugu aliyefungwa.
- **Usiwahi terminal** : kupoeza ni dirisha la upendeleo linalofanya upya (`testStatus: "unavailable"`); hali ya kudumu haipatikani kamwe kutoka kwa ishara ya kiwango cha IP. miunganisho `disableCooling` inaruka tawi kabisa.
- **Funga mabadiliko ya uzito kwa familia iliyoorodheshwa** : haya ni mabadiliko ya upeo, sio tu uboreshaji wa ndugu. opencode ni mtoa huduma wa `passthroughModels`, kwa hivyo kabla ya tawi hili 429 ilizalisha kufuli kwa kila MODEL; sasa inatoa — ya upunguzaji wa muunganisho ikijumuisha kwa mwendeshaji anayeendesha muunganisho mmoja bila ndugu hata kidogo. Huo ni uzito ambao jedwali la sheria ya opencode tayari limetangaza kuwa sahihi (`scope: "connection"`, `providerErrorRules.ts`), ambalo halijawahi kuheshimiwa hadi sasa kwa sababu opencode haiko ndani `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Tawi huandika ubaridi wa muunganisho unaoshindwa + `backoffLevel` yenyewe, ikiakisi tawi la wakala wa uunganisho, na kurudisha — kizuizi cha kila-modeli na njia ya jumla hapa chini haifikiwi kamwe.
- **Combo pamoja** : kama tawi la wakala, upeo hupuuza kimakusudi upunguzaji wa kiwango cha `persistUnavailableState`/`isCombo` mpigaji simu combo hutumika kwa 429. Kufungia kwa kwa kila mfano sio aina dhaifu ya upeo huu, ni kitengo kisicho sahihi: haisemi chochote kuhusu IP iliyochoka, kwa hivyo mzunguko wa mchanganyiko ungeendelea kuwasha simu moja ambayo haikuhakikishwa kwa kila ndugu.
- **Usalama wa ndugu** : ndugu ambaye tayari ni wa mwisho (banned/credits_exhausted) au ambaye tayari yuko katika hali tulivu ya muda mrefu haibadilishwi.
- **Orodha ya ruhusa ya kipekee** : kupanua `EGRESS_BUCKETED_LOCK_PROVIDERS` ni uamuzi wa wazi wa mmiliki; hakuna wiring ya jumla (muundo #10334/#10419). Hoja ya ndugu hufunga orodha hiyo hiyo ya vibali badala ya kuirudia kama SQL halisi, kwa hivyo kuipanua kunasalia kuwa badiliko la mstari mmoja.
- **Egress IP mzunguko, pande zote mbili** : dirisha la kuangalia (saa 24) ni pana zaidi kuliko kache ya egress-IP TTL (dakika 5), kwa hivyo " IP inayojulikana mwisho" ni historia, sio hali ya sasa. Ikiwa seva mbadala ya muunganisho itazungushwa ndani ya dirisha, kufuli inaweza** miss** IP iliyoshirikiwa kikweli ( IP iliyorekodiwa ni mpya, isiyoisha) — na kwa ulinganifu inaweza** tuliza ndugu ambaye tangu wakati huo amezunguka** kutoka kwa IP iliyochoka. Kesi ya pili inagharimu kwamba kaka dirisha moja la baridi; zote mbili zinakubaliwa na mipaka ya juhudi bora zaidi ya uchunguzi wa msingi wa historia.
- **Gharama** : skana mbili zenye mipaka ya `proxy_logs` (dirisha-iliyochujwa kupitia `idx_pl_timestamp`), tu kwa mzunguko wa 429. Hakuna faharasa mpya (uhamiaji 134 YAGNI). Imepimwa kwa nakala DB trafiki halisi ya ukubwa wa wastani; mfano wa matokeo ya juu hushikilia safu mlalo sawia zaidi kwenye dirisha moja.

---

## Vipengele vingine vya Ustahimilivu

- **Mikakati 22 ya uelekezaji** (kipaumbele, uzani, duara-robin, relay-muktadha, jaza-kwanza, p2c, nasibu, isiyotumika sana, iliyoboreshwa kwa gharama, fahamu upya, weka upya dirisha, mwisho wa matumizi, chumba cha kichwa, uzani — [AUTO-COMBO.md](../routing/AUTO-COMBO.md), bila mpangilio, otomatiki, lkgp, iliyoboreshwa kwa muktadha, iliyoboreshwa kwa kache, fusion, tazama).
- **Weka upya-kufahamu uelekezaji** (v3.8.0) — inatanguliza miunganisho kwa muda wa kuweka upya kiasi.
- **Uharibifu wa hali ya usuli** — ombi la Responses API linalopitia Ukamilishaji wa Gumzo hupoteza `background: true` na kukamilika kwa usawazishaji, kwa onyo kwenye kumbukumbu. Watoa huduma wanaotumia Responses API moja kwa moja bado hawaiungi mkono: angalia [Utatuzi wa Matatizo](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Utambuzi wa kikomo cha zana zinazobadilika** — huzuia watoa huduma wakati kikomo cha kuhesabu zana kinapofika.
- **Kurudi nyuma kwa dharura** — kudhibitiwa na `OMNIROUTE_EMERGENCY_FALLBACK`; waendeshaji wanaweza kuibatilisha kutoka kwa ukurasa wa Bendera za Vipengee bila kuwasha upya. Vilengo vya mchanganyiko na uchunguzi wa kiotomatiki (jaribio la akaunti ya dashibodi, jaribio la moja kwa moja la mchanganyiko, tathmini) kamwe hazichukui, kwa hivyo jaribio huripoti hitilafu ya akaunti iliyojaribiwa yenyewe.

---

## Wakati OmniRoute yenyewe haipatikani

Kikatiza saketi cha mtoa huduma, upunguzaji kasi wa muunganisho, na kufunga nje kwa mfano vyote huendeshwa ndani ya lango. Ikiwa mteja hawezi kufikia lango, anapata hitilafu ya uunganisho. OmniRoute haiwezi kukatiza kushindwa huko. Mteja anaamua kama atajaribu tena na ni ujumbe gani wa kuonyesha.

OmniRoute hushindwa haraka na husafirisha mrejesho wa moja kwa moja wa upande wa mteja. Kutuma maombi moja kwa moja kwa mtoa huduma huku lango likiwa chini kunaweza kuruka bajeti, sera muhimu, kanuni za ulinzi na kumbukumbu za maombi, na kutatoza akaunti ya mtoa huduma ya mtumiaji bila taarifa. Ili kutumia mteja bila OmniRoute, ibadilishe kwa uwazi:

- `omniroute config disconnect claude` (au `codex`) inaelekeza mteja kwa mtoaji wake mwenyewe. Inafanya kazi na lango lililosimamishwa: huhariri faili ya usanidi ya mteja pekee na hutumia tena chelezo ndani `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (au `codex`) inaelekeza mteja nyuma kwa OmniRoute na mipangilio iliyohifadhiwa wakati imeunganishwa.

- `GET /api/health` hukagua uhai bila uthibitishaji.
- `GET /api/health/ping` hukagua utayari, ikijumuisha kama hifadhidata inajibu.
- `GET /api/monitoring/health` inawapa wapigaji walioidhinishwa muhtasari wa kina wa afya.
- `omniroute launch <tool>` huchunguza `/api/monitoring/health` kabla ya kuanzisha mteja. Inaweza kuanzisha lango la ndani kiotomatiki. Kwa `--no-start`, lango lisiloweza kufikiwa husababisha `GatewayUnreachable` na kutoka kwa msimbo `69`.

Ili kutenganisha mteja kutoka OmniRoute, fuata [Rejesha usanidi wa mteja](../guides/UNINSTALL.md#revert-client-configuration).

---

## Utatuzi wa Hitilafu

- Combo ya weighted hujibu `503 all_targets_cooling_down` (`Retry-After` imewekwa, `diagnostics.excluded` inataja kila lengo kwa `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → kundi (pool) limewekwa mipangilio na limeunganishwa, kila lengo limetengwa tu na kipima-muda cha ustahimilivu; onyo `[COMBO] Weighted selection: every target excluded before dispatch — …` linataja sababu na sekunde zilizobaki. `404 no_executable_targets` kutoka combo hiyohiyo inamaanisha hakuna kipima-muda cha ustahimilivu kilichohusika (hakuna cha kuendesha, au kila akaunti imeshindwa uchunguzi wa upatikanaji). Imejengwa katika `open-sse/services/combo/pinRecovery.ts` kutoka kwa vitengwa vilivyokusanywa katika `targetResolution.ts`.
- Funguo zote za mtoa huduma zimerukwa → angalia hali ya circuit breaker NA pia `rateLimitedUntil`/`testStatus` ya kila muunganisho.
- Mtoa huduma ametengwa kabisa baada ya dirisha la kuweka upya → msimbo unasoma `state` ghafi badala ya `getStatus()`/`canExecute()`.
- Ufunguo mmoja unashindwa, wengine wanapaswa kufanya kazi → pendelea connection cooldown kuliko circuit breaker.
- Modeli moja tu inashindwa → pendelea model lockout kuliko connection cooldown.
- Hali inapaswa kujiponia yenyewe lakini haifanyi hivyo → angalia timestamp ya siku zijazo + njia ya kusoma inayosasisha (refresh) hali iliyopitwa na wakati. Hali za kudumu zinahitaji mabadiliko ya mwongozo (manual).

---

## Imethibitishwa kutopatikana kwa muundo

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` imezimwa kwa chaguo-msingi na inaweza kuwezeshwa bila kuanzisha upya. Inatumika kwa miunganisho inayoendelea, ya ufunguo mmoja OpenAI na miunganisho inayooana na ukamilishaji wa gumzo la juu au sehemu ya mwisho ya Majibu. HTTP 404 dhahiri lazima ibainishe muundo halisi uliotumwa kwenye mkondo wa juu. Maombi mawili huru ndani ya saa 24 yanathibitisha kutokuwepo kwa muunganisho huo, marekebisho, mwisho na muundo. Uthibitishaji unaisha siku 30 baada ya uchunguzi wa pili. Jibu lililofanikiwa linalokubaliwa kwa upeo sawa huiondoa, na mabadiliko ya kitambulisho au sehemu ya mwisho yanaupa muunganisho uliosasishwa masahihisho mapya. Probes bado zinaweza kuangalia mfano, na kushindwa kwao hakuchangia uthibitisho.

Uelekezaji ruka malengo yaliyothibitishwa na bado unaweza kuchagua muunganisho mwingine au shabaha ya mchanganyiko. Ikiwa hakuna lengo linalosalia kustahiki kwa sababu ya kukosekana kwa uhakika, gumzo la moja kwa moja hurejesha `404 model_not_found`. Muda wa mwisho hautoi kamwe `Retry-After` inayomkabili mteja. Mwonekano wa katalogi na upunguzaji baridi wa kawaida hudhibitiwa kando.

<a id="runtime-state--agent-quick-reference"></a>

## Marejeleo ya haraka ya wakala wa hali — ya wakati wa utekelezaji

> Imehamishwa kwa neno moja kutoka `AGENTS.md` → "Jimbo la Muda wa Ustahimilivu" (PR #12743) ili mwongozo wa wakala ubaki chini ya bajeti ya muktadha wa 40k. Ni mwonekano uliofupishwa, unaoelekea wakala wa sehemu zilizo hapo juu; sehemu zilizowekwa nambari zinabaki kuwa marejeleo kamili.

OmniRoute ina njia tatu zinazohusiana lakini tofauti za kutofaulu kwa muda. Weka upeo wao tofauti wakati wa kurekebisha tabia ya uelekezaji. Tazama [mchoro wa uthabiti wa safu-3](../diagrams/exported/resilience-3layers.svg) (chanzo: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) kwa ramani ya mwonekano.

### Mtoa huduma Mzunguko

**Upeo** : mtoa huduma mzima, kwa mfano `glm`, `openai`, `anthropic`.

**Kusudi** : acha kutuma trafiki kwa mtoa huduma ambayo inashindwa mara kwa mara katika kiwango cha upstream/service, ili mtoa huduma mmoja asiye na afya asipunguze kasi ya kila ombi.

**Utekelezaji** :

- Darasa la msingi: `src/shared/utils/circuitBreaker.ts`
- Wiring gate/execution ya gumzo: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Hali ya wakati wa utekelezaji API: `src/app/api/monitoring/health/route.ts`
- Vifungashio vilivyoshirikiwa: `open-sse/services/accountFallback.ts`
- Jedwali la hali inayoendelea: `domain_circuit_breakers`

**Mataifa** ( `src/shared/utils/circuitBreaker.ts` 4 — ):

- `CLOSED`: trafiki ya kawaida inaruhusiwa.
- `DEGRADED`: bendi ya kuonya mapema — kushindwa kuvuka kizingiti cha uharibifu lakini bado si kizingiti cha mvunjaji; trafiki bado inatiririka, dashibodi zinaonyesha onyo. Jaribio halali la muunganisho au dirisha tulivu lisilo na kosa jipya huirudisha kwa `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ina dirisha).
- `OPEN`: mtoaji amezuiwa kwa muda; wapigaji simu hupata jibu la mtoa huduma-wazi-mzunguko au kurukwa kwa uelekezaji wa mseto hadi kwa lengo lingine.
- `HALF_OPEN`: muda wa kuweka upya umepita; ruhusu ombi la uchunguzi. Mafanikio hufunga mvunjaji, kushindwa hufungua tena.

**Chaguomsingi** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, inatumiwa kupitia `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` katika `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` katika `src/sse/handlers/chatHelpers.ts`). Kivunja mtoa huduma mzima huendesha `circuitBreakerThreshold` / `circuitBreakerReset`:

| Wasifu         | inashusha hadhi | inafungua saa (`circuitBreakerThreshold`) | weka upya (`circuitBreakerReset`) |
| -------------- | --------------: | ----------------------------------------: | --------------------------------: |
| OAuth          |             `5` |                                       `8` |                             `60s` |
| ufunguo wa API |             `7` |                                      `12` |                             `30s` |

Wasifu wa `local` (`2` kushindwa / `15s`) pia upo katika `PROVIDER_PROFILES`, lakini haujaunganishwa kwenye kivunja: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) inakubali tu `oauth` au `apikey`, na `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) inarejesha mojawapo ya hizo mbili ( watoa huduma ambao hawajasajiliwa wanapata `apikey`).

`PROVIDER_PROFILES` pia inafafanua `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) na `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, ambapo maadili ya ndani hayatumiki kwa sababu sawa na hapo juu:** lango la dirisha la Cooldown ya Mtoa Huduma ya kuchagua kuingia** (`PROVIDER_COOLDOWN_ENABLED`, chaguo-msingi kuzima) — kiingilio cha kiwango cha mtoa huduma katika `open-sse/services/providerCooldownTracker.ts` huhesabiwa tu kama kupoeza baada ya hitilafu za `providerFailureThreshold` ndani `providerFailureWindowMs`, na kisha kupoa kwa `providerCooldownMs`. Ni NOT vizingiti vya mvunjaji wa moja kwa moja — usizipange ukitarajia tabia ya mvunjaji. Kila chaguo-msingi inaweza kubatilishwa kupitia `OMNIROUTE_PROVIDER_BREAKER_*` na `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; jedwali la marejeleo la wakati wa kukimbia linaishi `docs/architecture/RESILIENCE_GUIDE.md`.

Hali za kutofaulu kwa kiwango cha mtoa huduma pekee ndizo zinazopaswa kumkwaza kivunja mtoa huduma:

```ts
(408, 500, 502, 503, 504);
```

Usitembeze kivunja mtoa huduma mzima kwa makosa ya kawaida account/key/model kama vile visa vingi `401`, `403`, au `429`. Hizo kwa kawaida ni za upunguzaji kasi wa muunganisho au mtindo wa kufunga nje. Mtoa huduma wa ufunguo wa kawaida wa API `403` anafaa kurejeshwa isipokuwa iwe imeainishwa kama hitilafu provider/account ya mwisho.

Kivunjaji hutumia ahueni ya uvivu, sio kipima saa cha usuli. Muda wa `OPEN` unapoisha, husomwa kama vile `getStatus()`, `canExecute()`, na `getRetryAfterMs()` onyesha hali upya kwa `HALF_OPEN`, ili dashibodi na waundaji wa wagombea wa mchanganyiko wasiendelee kumtenga mtoa huduma aliyemaliza muda wake milele.

### Cooldown ya Muunganisho

**Upeo** : mtoa huduma connection/account/key.

**Kusudi** : ruka key/account moja mbaya kwa muda huku ukiruhusu miunganisho mingine kwa mtoaji huyo huyo kuendelea kuwasilisha maombi.

**Utekelezaji** :

- njia Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Akaunti selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Hesabu ya kushuka chini: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Mipangilio: `src/lib/resilience/settings.ts`

Sehemu muhimu kwenye miunganisho ya watoa huduma:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Wakati wa kuchagua akaunti, muunganisho unarukwa wakati:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns pia ni wavivu: wakati `rateLimitedUntil` iko katika siku za nyuma, uunganisho unastahiki tena. Inapotumiwa kwa mafanikio, `clearAccountError()` husafisha `testStatus`, `rateLimitedUntil`, sehemu za makosa na `backoffLevel`.

Tabia chaguomsingi ya upunguzaji wa muunganisho:

- OAuth msingi baridi: `5s`.
- Upunguzaji wa ufunguo wa API-msingi: `3s`.
- Ufunguo wa API `429` unapaswa kupendelea vidokezo vya kujaribu tena mkondo wa juu (`Retry-After`, weka upya vichwa, au maandishi yanayoweza kuchanganuliwa) yanapopatikana.
- Makosa yanayorudiwa yanayoweza kurejeshwa hutumia urejesho wa kielelezo:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Mlinzi wa kuzuia ngurumo huzuia hitilafu za wakati mmoja kwenye muunganisho sawa kutokana na kupanua mara kwa mara ubaridi au kuongeza mara mbili `backoffLevel`.

Majimbo ya vituo sio baridi. `banned`, `expired` (ambayo inakuwa ya mwisho baada ya N kujaribiwa tena kwa mipaka kupitia `EXPIRED_RETRY_MAX`), na `credits_exhausted` inakusudiwa kusalia bila kupatikana hadi credentials/settings ibadilike au opereta aiweke upya. Usifute hali ya mwisho na hali ya utulivu ya muda mfupi.

### Kufungia kwa Mfano

**Upeo** : mtoa huduma + muunganisho wa + mfano.

**Kusudi** : epuka kuzima muunganisho mzima wakati muundo mmoja pekee haupatikani au umezuiwa kwa muunganisho huo.

Mifano:

- Watoa huduma wa mgao wa kila mfano wanaorudisha `429`.
- Watoa huduma wa ndani wanaorudisha `404` kwa muundo mmoja uliokosekana.
- Kushindwa kwa ruhusa za mode/model maalum kwa mtoaji kama vile modi Grok zilizochaguliwa.

Kufungia nje kwa mfano huishi `open-sse/services/accountFallback.ts` na huruhusu muunganisho sawa kuendelea kuhudumia miundo mingine.

### Mwongozo wa Utatuzi

- Ikiwa vitufe vyote vya mtoa huduma vimerukwa, kagua hali ya kivunja mtoa huduma na kila muunganisho `rateLimitedUntil`/`testStatus`.
- Mtoa huduma akionekana kutojumuishwa kabisa baada ya dirisha la kuweka upya, angalia ikiwa msimbo unasoma `state` ghafi badala ya kutumia `getStatus()`/`canExecute()`.
- Ikiwa ufunguo mmoja wa mtoa huduma utashindwa lakini wengine wanapaswa kufanya kazi, pendelea upunguzaji wa muunganisho badala ya kikatiza cha mtoa huduma.
- Iwapo muundo mmoja pekee hautafaulu, pendelea kufungia nje kwa muundo badala ya upunguzaji wa muunganisho.
- Iwapo serikali inapaswa kujirekebisha, inapaswa kuwa na muda wa timestamp/reset siku zijazo na njia ya kusoma ambayo itaonyesha upya hali ambayo muda wake umeisha. Hali za kudumu zinahitaji kitambulisho mwenyewe au mabadiliko ya usanidi.

---

## Kuchukua Alama za Vidole vya TLS na Ufichaji

Ufichaji mahususi wa mtoa huduma (JA3/JA4, CCH, kuficha) umehatiwa kando — angalia `docs/security/STEALTH_GUIDE.md` (git; haijajengwa ndani ya `/docs`).

---

## Upimaji wa ustahimilivu (Awamu 8 · Kipengele C)

Zaidi ya majaribio ya vitengo ya mantiki ya ustahimilivu, majaribio matatu huitahini runtime chini ya hali halisi za msongo/kushindwa (yote ni ya ujumuishaji/kila usiku — hakuna linalozuia PR):

| Jaribio        | Kinachofanywa                                                                                                                                                                                                          | Kuendesha                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Chaos          | Node bandia ya upstream huingiza ucheleweshaji/uwekaji upya/ukomo wa muda/503 halisi; inathibitisha kwamba kivunja mzunguko hufunguka/hupona na `checkFallbackError` huainisha 503 kama njia mbadala inayoweza kupona. | `RUN_CHAOS_INT=1 npm run test:chaos`        |
| Ukuaji wa heap | Mito ~500 kwa kila `createSSEStream` chini ya `--expose-gc`; hushindwa ikiwa heap inakua zaidi ya kikomo cha juu (ulinzi wa OOM #3069).                                                                                | `npm run test:heap`                         |
| k6 soak        | Mzigo endelevu dhidi ya `/api/monitoring/health`; vizingiti vya p95/hitilafu.                                                                                                                                          | `k6 run tests/load/k6-soak.js` (kila usiku) |

Inaratibiwa na `.github/workflows/nightly-resilience.yml` (cron + dispatch). Katika
`test:integration` chaguo-msingi, chaos na heap hujiruka kiotomatiki (bila `RUN_CHAOS_INT`/`--expose-gc`).

---

## Angalia Pia

- [Muongozo wa Usanifu](./ARCHITECTURE.md) — Usanifu wa mfumo na utendakazi wa ndani
- [Muongozo wa Mtumiaji](../guides/USER_GUIDE.md) — Watoa huduma, michanganyiko, ujumuishaji wa CLI
- [Injini ya Auto-Combo](../routing/AUTO-COMBO.md) — Upigaji alama wa vigezo 16, pakiti za hali
