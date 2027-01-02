# Resilience Guide (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute tana da hanyoyi daban-daban amma suna da alaƙa. Kowannensu yana da iyaka da manufa daban. Kiyaye su daban lokacin da za'a gyara halayen saɓo.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Gabatar da Env-vs-dashboard don juriyar juriya.** Juriyar barin shiga yana jujjuya iri daga muhallin — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — kawai yana ba da _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean ya ci gaba a cikin `resilienceSettings` (Dashboard →** Saituna → Resilience** / `PATCH /api/resilience`, adana a cikin `key_value`) yayi nasara akan darajar env: daidaitawa (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) yana adana boolean da aka adana a duk lokacin da akwai. Saita irin wannan env var zuwa `true` akan turawa inda dashboard ya rigaya ya ajiye `false` saboda haka babu abin da ya canza — ya juya zuwa** Saituna → Resilience** (ko share filin da aka adana) maimakon.

## 1. Mai Bayar da Wuta

**Iyakar:** dukan mai bada (misali, `glm`, `openai`, `anthropic`).

**Manufar:** dakatar da aika zirga-zirga zuwa mai badawa wanda ke yawan kasawa a matakin upstream/service.

**Aiwatarwa:**

- Core class: `src/shared/utils/circuitBreaker.ts`
- Waya: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Matsayin API: `GET /api/monitoring/health`
- Sake saita API: `POST /api/resilience/reset`
- Wrappers: `open-sse/services/accountFallback.ts`
- tebur DB : `domain_circuit_breakers`

**Jihohi:**

- `CLOSED` — zirga-zirga na yau da kullun an yarda
- Har yanzu ana ba da izinin zirga-zirgar `DEGRADED` —, amma ana bin diddigin gazawar masu bada sabis; ya dawo zuwa `CLOSED` akan isassun nasarori, akan ingantaccen gwajin haɗin gwiwa, ko kuma bayan riƙe `OPEN` mafi tsayi don nau'in gazawar ƙarshe (ƙimar `cooldownByKind` ɗinsa, sauran `resetTimeout`, × `maxBackoffMultiplier`, aƙalla sanyi ɗaya) ba tare da sabon gazawa ba.
- An toshe mai bada `OPEN` — na ɗan lokaci; combo routing ya tsallake shi
- `HALF_OPEN` — sake saita lokaci ya wuce; an yarda da buƙatar bincike

**Abubuwan da za a iya daidaitawa (`open-sse/config/constants.ts`, fallasa a cikin Dashboard → Saitunan Tsare → tsare):**

| Class   | Wulakantacce a | Yana buɗewa a | Sake saita lokacin ƙarewa |
| ------- | -------------- | ------------- | ------------------------- |
| OAuth   | 5 gazawa       | 8 gazawa      | 60s                       |
| API-key | 7 gazawa       | 12 kasawa     | 30s                       |

`degradationThreshold` yana sarrafa lokacin da mai bayarwa ya shiga `DEGRADED`; `failureThreshold` yana sarrafa lokacin da ya buɗe kuma an tsallake shi. `PROVIDER_PROFILES.local` (2 kasawa / 15s) an bayyana shi a cikin `open-sse/config/constants.ts` amma** ba a waya tukuna** : `getProviderCategory()` yana dawo da `oauth` ko `apikey` kawai, don haka masu samar da gida suna amfani da bayanin martabar OAuth ko API-key.

**Lambobin tafiya:** Matsayin matakin mai bada kawai `[408, 500, 502, 503, 504]`. Yi tafiya NOT don kurakuran matakin asusu (mafi yawan 401/403/429 — waɗanda ke cikin sanyi ko kullewa).

**Rage farfadowa:** lokacin da `OPEN` ta ƙare, `getStatus()`, `canExecute()`, `getRetryAfterMs()` refresh state to `HALF_OPEN`. Haka karantawa (da gazawar ta gaba) ruɓar ruɓewar tsayayyen `DEGRADED` zuwa `CLOSED`. Ba a buƙatar mai ƙidayar baya.

---

### Ci gaba da Cooldown Mai Ba da Sabis na Duniya (ƙofar taga)

Na hudu,** ficewa** Layer (`PROVIDER_COOLDOWN_ENABLED`, tsoho** kashe** ) yana riƙe ƙwaƙwalwar ajiyar giciye na masu samar da gazawa a cikin `open-sse/services/providerCooldownTracker.ts`, tuntuɓar ƙudurin haɗakarwa don haka buƙatun haduwa a jere sun daina sake tafiya mai ba da sabis wanda kawai ya gaza. Shigar-matakin mai bayarwa suna girmama ƙofar taga `PROVIDER_PROFILES` :

| Bayanan martaba | tafiye-tafiye bayan (`providerFailureThreshold`) | ciki (`providerFailureWindowMs`) | sanyaya ga (`providerCooldownMs`) |
| --------------- | -----------------------------------------------: | -------------------------------: | --------------------------------: |
| OAuth           |                                             `10` |                          `15min` |                            `5min` |
| API key         |                                             `15` |                          `30min` |                           `10min` |

A ƙasa bakin kofa mai bayarwa yana** ba** la'akari da sanyaya; nasara ta share taga. Shigar da matakin haɗin kai (`provider:connectionId`) yana kiyaye `minRetryCooldownMs → maxRetryCooldownMs` mai ƙima a maimakon haka. Saukewa: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Mai gadin koma baya: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Haɗin Cooldown

**Iyakar:** mai bada connection/account/key.

**Manufar:** tsallake maɓalli mara kyau guda ɗaya yayin da sauran haɗin kai don mai bayarwa iri ɗaya ke ci gaba da hidima.

**Aiwatarwa:**

- Mark babu: `src/sse/services/auth.ts::markAccountUnavailable()`
- Zaɓi: `getProviderCredentials*` a cikin fayil iri ɗaya
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Saituna: `src/lib/resilience/settings.ts`

**Filaye kowane haɗin gwiwa:**

- `rateLimitedUntil` — timestamp har sai lokacin sanyi ya ƙare
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — mai jujjuyawa backoff counter

**Matsalolin sanyi:**

- OAuth : 5s
- API-key tushe: 3s
- API-key 429: ya fi son sake saitin rubutu `Retry-After` /reset headers/parseable
- Baya: `baseCooldownMs * 2 ** failureIndex`

**Mai bayarwa ya sake gwada jinkiri.** Shafin daki-daki na mai bayarwa yana da a** Sake gwada jinkiri** zaɓi (Auto, 15s har zuwa 1h). Yana adana `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, ta hanyar `PATCH /api/resilience`). Lokacin da kuskuren iyaka-ƙididdigar ba ta ɗauke da alamar sake gwadawa na sama ba, wannan ƙimar ta maye gurbin sikelin koma baya ga mai bayarwa kuma ta sake saita `backoffLevel` zuwa 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Gabatarwa ga kuskuren iyakataccen ƙima, mafi girma na farko: alamar sake gwadawa na sama, sannan kowane haɗin `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, sannan kowane mai bayarwa ya sake gwada jinkiri, sannan env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, sa'an nan madaidaicin koma baya. Auto yana cire filin. Yana rinjayar kawai dalilin iyaka-ƙididdigar ƙima, ba za a taɓa yin jihohi ba.

**Silin `Retry-After` na ciki kowane mai bayarwa.** `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` na zaɓi ( lamba, 1-2592000, `PATCH /api/resilience`, fanko ta tsohuwa) yana iyakance jira na ciki NEW wanda ya fito daga saman `Retry-After` mai taken: sanyin connection/model a cikin `checkFallbackError()`, jira na ciki ya karanta ta hanyar yawo da hanyoyin kuskuren da ba yawo (`internalRetryAfterMs`), maɓallin-lafiya kwantar da hankali da saukar da juyawar Codex. Yana warwarewa cikin ingantaccen bayanin martaba kamar `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Dokoki:

- Jiran da aka ƙirƙira ne kawai bayan an ajiye saitin an rufe su; cooldowns da aka adana sun ƙare a ainihin lokacinsu.
- Tare da saita rufin, ana karanta `Retry-After` sosai: tabbatacce gabaɗayan seconds ko kwanan wata HTTP na gaba. `60junk`, `-1`, `0`, `1.5` da kwanakin da suka ƙare ana zubar da su, kuma ingantaccen `X-RateLimit-Reset` sannan yana aiki tare da ainihin lokacinsa (ba a taɓa rufe shi ba).
- Bayyanar ƙa'ida ta kwantar da hankali, yau da kullun (TPD), hanyoyin mako-mako da na zaman, alamun jiki/`RetryInfo` da dawo da hanyar ƙofar roba suna kiyaye nasu ranar ƙarshe.
- `Retry-After` da aka aika zuwa ga abokan ciniki ba a rufe shi ta wannan saitin, tare da ko ba tare da ƙima ba, a cikin yawo da kurakuran da ba su gudana ba: yana tsayawa kamar yadda aka aika shi sama, batun `CLIENT_RETRY_AFTER_MAX_SECONDS` kawai.
- Mai bayarwa ba tare da ƙima yana kiyaye halin da ya gabata daidai ba. Babu tutar alama.

**Mai gadin garken tsawa:** yana hana gazawar lokaci guda daga wuce gona da iri ko ƙara `backoffLevel` biyu.

**Concurrency-iyaka 429s ba sa hawa matakin baya.** `429` wanda jikinsa ya ba da rahoton iyakacin haɗin gwiwa ("buƙata masu yawa da yawa", "iyakan daidaitawa", "ƙaddarar buƙatar buƙata", GLM `并发数过高`) yana nufin asusun yana da lafiya amma yana aiki. `checkFallbackError()` ya dawo da dalili `concurrency_limited`: kasawa zuwa haɗin gaba yanzu, sanyaya wannan don tsayayyen `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ko alamar sake gwadawa na sama, kiyaye `backoffLevel` baya canzawa, sannan saita `skipProviderBreaker`. Jikin keɓaɓɓen keɓaɓɓen har yanzu yana yin nasara, don haka jiki wanda shima yayi daidai da tsarin ƙididdiga yana tsayawa yanke hukunci. Ganewa: `looksLikeConcurrencyLimit()` a cikin `src/shared/utils/classify429.ts`; hukunci: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` mai karyawa) baya canzawa kuma har yanzu yana karanta `rate_limit` ga waɗannan jikin.

**Rukunin abun ciki na rafi ba sa sanyaya asusun.** Lokacin da mai lura da abun ciki (`open-sse/utils/streamHandler.ts`) ya daina kan rafi da ba a aika da samfuri a cikin lokaci ba, `markAccountUnavailable()` yana rubuta kuskuren akan haɗin amma bai saita sanyi ba: rumbun nasa ne na wannan buƙatar, mafi yawan lokuta dogon tunani yana juyawa ba tare da fitarwa ba tukuna. Masu aiki za su iya komawa tare da `resilienceSettings.streamStallCooldown.enabled` (tsoho `false`).

**Sigina na jinkiri don zaɓin asusun `p2c`.** Kowane yunƙurin da aka aika yana yin rikodin lokacinsa-zuwa-byte-farko da sakamakon kowane haɗin gwiwa (kuma kowane tsarin haɗin + ) a cikin taga mai jujjuyawa cikin ƙwaƙwalwar ajiya: samfuran 20 na ƙarshe a cikin mintuna 15 (`open-sse/services/connectionLatencyTracker.ts`, rubuta daga `safeLogEvents()` a `src/sse/handlers/chatHelpers.ts`). Lokacin da `resilienceSettings.p2cLatency.weight` ya kasance sama da `0` (kewayon 0-20, tsoho `0` = kashe), `compareP2CConnections()` a cikin `src/sse/services/auth.ts` yana ƙara maki `weight` ga kowane ɗan takarar biyu. Rabin abin ya zo daga latency a matsayin rabo ga ɗan takara mafi sauri (sau biyu kamar jinkirin ɗaukar cikakken rabin) da rabi daga ƙimar kuskuren birgima. Kalmar tana aiki ne kawai lokacin da 'yan takarar biyu ke da aƙalla samfurori 3, don haka ba a hukunta sabbin asusu ba, kuma rufin sa ya tsaya ƙasa da hukuncin da aka katange da ƙima. Wannan dokar tana nufin jinkirin asusu yana ci gaba da cin nasara akan wanda ba a taɓa gwadawa ba, don haka wanda ba a gwada shi ba zai taɓa samun samfuransa na farko. `p2cLatency.oneSidedFloorMs` (kewayon 0-600000, tsoho `0` = kashe) ya fita cikin kwatancen gefe ɗaya: lokacin da ɗan takara ɗaya kawai yana da samfurori 3, yana ɗaukar hukuncin latency idan matsakaicin TTFB ɗinsa yana sama da bene, an auna shi da ƙasa (sau biyu bene ya ɗauki cikakken rabin), da rabin kuskurensa. Ba a taɓa hukunta ɗan takarar da ba a yi shari’a ba. Ba ya ƙara da'ira na kansa: gazawar asusun har yanzu ana sarrafa su ta hanyar sanyaya, kullewa da yadudduka masu karyawa. Saita shi da `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, ko `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` don ƙara bene mai gefe ɗaya.

**Firam ɗin tunani zata sake farawa kasafin rumbun abun ciki.** Samfurin tunani na iya yin tunani na mintuna kafin alamar bayyanarsa ta farko: Claude rafukan `thinking_delta` firam waɗanda rubutun tunaninsu na iya zama fanko, kuma Responses API yana gudana abu ɗaya bayan ɗaya. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) yana gane waɗannan firam ɗin, kuma mai sa ido ya sake farawa kasafin kuɗinsa akan kowanne maimakon soke juyowa. Har yanzu ba su fito da samfuri ba, don haka juyowar da ta ƙare da tunani kawai har yanzu ana ba da rahoton a matsayin fanko, da juyowar da ta daina tunani sai kawai ta aika bugun zuciya har yanzu tana tafiya mai tsaro.

Kiro's binary firam ɗin `reasoningContentEvent` tare da sa hannu mara wofi suna adana wannan aikin tunani ta wurin mai zartarwa azaman `reasoning_content` delta mara komai. Ba a tura sa hannun ba. Metadata, firam ɗin da ba su cika ba da sa hannun wofi ba sa sake farawa kasafin abun ciki; ana amfani da lokacin ƙarewar rafi mai zaman kanta da kuma sokewar abokin ciniki har yanzu (`open-sse/executors/kiro/reasoning.ts`).

**Jihohin ƙarshe (NOT cooldowns):**

- `banned` — saita ta hanyar banned-keyword / gano haramun asusu (duba [BAN_DETECTION](../security/BAN_DETECTION.md) ). Ƙirar neman-ɗaya ta sama (`request_rejected`, misali Anthropic OAuth 403 "Ba a yarda da buƙatar") ba ta taɓa saita shi ba: ana ƙidaya su ta hanyar haɗin kai da ƙira kuma ɗaukar wannan ƙirar daga juyawa tare da haɓakar sanyi wanda aka rufe a `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), ko kwantar da haɗin haɗin lokacin da ba a san samfurin — `open-sse/services/requestRejectedStreak.ts` ba.
- `expired` (canzawa zuwa tasha bayan an ɗaure ta sake gwadawa — `EXPIRED_RETRY_MAX = 3` tare da bayanan baya — don haka kurakuran OAuth na wucin gadi zasu iya warkar da kansu kafin a kashe asusun har abada)
- `credits_exhausted`

Waɗannan suna ci gaba har sai bayanan shaidar sun canza ko mai aiki ya sake saita su. Kar a sake rubuta jihohin tasha tare da yanayin sanyi na wucin gadi.

**Rage farfadowa:** lokacin da `rateLimitedUntil` ya wuce, haɗin zai sake cancanta. A cikin nasarar amfani, `clearAccountError()` yana share duk filayen kuskure.

### Ficewar sanyaya ta hanyar haɗin kai (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` tana kiyaye haɗin kai ta kowace gazawar wucin gadi. Har yanzu ana yin rikodin kuskuren (`lastError`, `errorCode`), amma:

- sanyi mai dagewa ba ya tsayawa: `buildMergedConnectionUpdate()` a cikin `src/lib/db/providers.ts` yana sauke `rateLimitedUntil` na gaba, `testStatus` mai wucewa (`unavailable` / `rate_limited`) da `backoffLevel` ta hanyar `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), duk wanda ya rubuta su; `setConnectionRateLimitUntil()` babu-op;
- ba da damar tuta ta share abin da aka riga aka dage, kuma `clearCoolingForOptedOutConnections()` yana share irin waɗannan layuka a farawa;
- ƙirar kulle-kulle (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex yaro (codex/spark) cooldowns, mahaɗar da'ira mai haɗawa, mahaɗar kwantar da hankali ta hanyar haɗin kai, toshe asusun semaphore da babban mai sarrafa ƙimar ƙimar ƙimar duk karanta `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, cache 2s).

Jihohin tasha (`banned`, `expired`, `credits_exhausted`, `deactivated`) har yanzu suna fitar da haɗin kai, haka ma Claude "block extra usage" ciyar guard (`lastErrorSource: "extra_usage"`), wanda shine manufar mai aiki maimakon sanyaya. Faɗin ingantattun hanyoyin samarwa (mai ba da wutar lantarki, taga sanyaya mai bayarwa) ba su da tasiri.

### bangon amfani Claude OAuth : ƙananan fifikon layin +-iyakan sake saitin

**Iyakar:** haɗin Claude guda ɗaya (OAuth). Dukansu siffofi ne** ficewa kowane haɗin gwiwa** (Shirya haɗin → Claude sashe → `lowPriorityMode` / `autoLimitReset` a cikin `providerSpecificData`, duka ba a kashe su ba) da umarnin madubi Claude Code's `/low-priority` da `/limit-reset` (kwangilar waya da aka kama daga Claude Code 2.1.263).

**Aiwatarwa:**

- Jiha inji + rabe-rabe martani: `open-sse/services/claudeLowPriority.ts`
- Sake saita abokin ciniki status/claim : `open-sse/services/claudeLimitReset.ts`
- ƙugiya mai zartarwa (alurar kai + gwadawa-asusu ɗaya): `open-sse/executors/base.ts::execute()`
- Dagewar ficewa: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Tasiri:** bangon da ake amfani da shi na awa 5 — a `429` wanda kanunsa ke ɗauke da `anthropic-ratelimit-unified-status: rejected` kuma, lokacin da asusun ya cancanta, `anthropic-ratelimit-unified-slow-offer: treatment`. Ba a aika da wani abu kafin wannan bangon farko 429; fashewa 429 ba tare da haɗin kai ba yana tafiya ta hanyar kwantar da hankali na yau da kullun.

**Hanyar ƙananan fifiko** (`lowPriorityMode`):

- A bango 429 mai zartarwa ya karɓi tayin kuma nan da nan ya sake gwadawa** iri daya** account with `anthropic-usage-limit: slow`; layin yana aiki har zuwa sanarwar `anthropic-ratelimit-unified-reset` ( alherin + 60s) kuma duk buƙatun da ke cikin wannan taga yana ɗauke da taken. 429 da aka katse baya kaiwa `handleChatCore`, don haka haɗin yana** ba** sanya a cikin sanyi kuma ba a juya baya ba.
- `anthropic-ratelimit-unified-slow-status` akan martani daga baya: `active` / `not_needed` kiyaye hanya; `slot_busy` (429) ko a `529` jira `anthropic-ratelimit-unified-slow-retry-after` na uwar garken (tsoho na 20s, matsa 5-600s, ± 30% jitter) da sake gwadawa, daure da `anthropic-ratelimit-unified-slow-max-wait` (tsohon 20 min, matsa 1 min – 6 h) — ya wuce cewa layin ya ƙare da karɓar toshewar-minti 10 mai sanyi. Har ila yau, an rufe jira da abin da ya rage na buƙatun nasa na lokacin farawa na sama (`resolveFetchStartTimeout`, 10 min ta tsohuwa) a debe tazarar s 5: in ba tare da wannan hular max-jiran na tsawon minti 20 ba zai wuce abin da ake bukata kuma barcin za a zubar da shi a tsakiyar jira, yana zazzage `TimeoutError` maimakon kyakkyawan ƙarshen `max_wait` + kyau.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-window rollover, ko `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (wanda ya ƙare shi a matsayin `extra_usage` akan kowane matsayi, tun lokacin da aka biya overage yanzu ya rufe bango) ƙare layin; martanin ya gudana zuwa hanyar kwantar da hankali ta al'ada. ana tunawa da `budget_exhausted` har sai an sanar da sake saita kasafin kuɗi (≤ 8 days).
- Duban bangon yana gudana bayan mai aiwatarwa na 400-kokarin intra-yunƙurin sake gwadawa (gyaran yanayi, clamps thinking/effort, param auto-learn), don haka bango 429 wanda kawai saman saman ɗaya daga cikin waɗancan sakewar har yanzu ana katsewa maimakon isa hanyar sanyaya.
- Jiha tana cikin ƙwaƙwalwar ajiya kowace haɗi (sake farawa yana biyan ƙarin bango 429 don sake karɓa).

**Sake saitin iyaka-zama** (`autoLimitReset`, gwada kafin layin lokacin da duka biyu ke kunne):

- `juniper_tide` `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → ; lokacin da `arm: "reset"` da `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` tare da `{ "program": "juniper_tide" }` (ƙungiyar UUID daga `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → ana sake gwada buƙatar a cikin cikakken sauri (ba a sannu a hankali). `already_used` / `not_offered` memoise `next_available_at` (tsohon mako guda); duk wani gazawar yana baya bayan mintuna 15. Sake saitin sau ɗaya ne a mako kuma har yanzu yana ƙirga zuwa iyakar mako-mako.

Masu gadin koma baya: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Aiwatar da sake saitin banki ta atomatik

**Iyakar:** haɗin Codex da haɗin haɗin Claude (OAuth).** Ficewa** : saitin `bankedResetAutoApply` yana kashe kuma yana cikin yanayin `dry-run` ta tsohuwa (Saituna → AI → sake saitin banki ta atomatik).

**Manufar:** kashe sake saitin banki da kansu lokacin da asusu ya bugi bangon amfani, maimakon jiran ma'aikaci ya danna "Ciki" akan shafin Iyakan Masu bayarwa.

| Nau'in Kiredit (`creditTypes`) | Abin da aka fanshi                                | Inda yake gudu                                                     |
| ------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------ |
| `codexCredits`                 | Codex sake saitin kiredit                         | baya aiki, kowane 60 s                                             |
| `claudeCredits`                | Tallafin banki Claude (kedit na `GRANT` )         | baya aiki, kowane 60 s                                             |
| `claudeSessionReset`           | sake saita iyakar zaman mako-mako Claude (a sama) | hanyar neman, ta hanyar manufa iri ɗaya da jujjuyawar kowane asusu |

**Aiwatarwa:**

- Tsabtataccen yanke shawara (ka'ida ɗaya da aka saita don hanyoyi biyu): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Aikin bango: `src/lib/services/bankedResetAutoApply.ts` (an fara a cikin `src/instrumentation-node.ts`)
- Ƙofar neman-hanyar Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, rijista ta `setClaudeLimitResetPolicy()` a cikin `open-sse/services/claudeLimitReset.ts`
- Tarihi, caps da webhook: `src/lib/usage/bankedResetAudit.ts`
- Tarihi API: `GET /api/settings/banked-reset-auto/history?limit=50` (management auth)

**Odar yanke shawara** (ka'idar rashin nasara ta farko ita ce dalilin da aka rubuta):

1. An kashe fasalin, nau'in kiredit, ko asusu mara iyaka (`accountScope` `all` / `selected` tare da taswirar `connections` kowane-asusu).
2. A waje da jadawalin UTC na zaɓi (`startHourUtc` > `endHourUtc` ya haye tsakiyar dare).
3. Yakai sama da sa'o'i 24 na ƙarshe: `maxPerAccountPerDay` (1), `maxPerDay` (3), da `minSpacingMinutes` (30) tsakanin kowane fanni biyu.
4. Ƙaddamarwa: taga `session` ko `weekly` mai bango (karanta daga `getQuotaWindowStatus().reachedThreshold`, ba `isAccountQuotaExhausted()`, wanda ke ba da rahoton asusu tare da kowace taga da aka kashe kawai), ko kiredit ɗin da ke ƙarewa a cikin `expiringCreditHours` (24) akan asusun da ya yi amfani da aƙalla `expiringCreditMinUsedPercent` (50).
5. Tsaron sake saitin yanayi: tsallake lokacin da taga mai katanga na awa 5 ta sake saitawa a cikin `sessionResetGuardMinutes` (90), ko tagar mako-mako tsakanin `weeklyResetGuardHours` (12).
6. Ƙasar mako-mako: tsallake sake saitin sa'o'i 5 lokacin da saura mako ya kasance ƙasa da `weeklyFloorPercent` (10).
7. Yanayin `last-resort` : tsallake yayin da wani asusu mai iyaka na mai samarwa yana da aƙalla `poolHeadroomPercent` (10) hagu a duka tagogi. Ƙarshe-ƙiredit yana jawo ketare wannan.
8. `dry-run` yin rikodin jere kuma bai fanshi kome ba; `last-resort` da `eager` fanshi.

Rasa bayanan keɓaɓɓun bayanai baya buɗe fansa: lokacin sake saitin da ba a san shi ba ko tsallakewar amfani na mako-mako.

**sake saitin zaman Claude :** tare da kashe fasalin, ko a kashe `claudeSessionReset`, kowane asusu `autoLimitReset` toggle yana yanke hukunci daidai kamar da. Tare da duka biyun a kunne, fasalin yana maye gurbin kowane-account toggles: asusun da ke cikin iyaka yana iya yin da'awar kawai lokacin da manufar ta ba shi damar, kuma a yanayin `dry-run` ba a yi da'awar ba.

**Tsaro:** aikin yana fanshi a mafi yawan kiredit ɗaya a kowane kaska, yana yanke hukunci kafin lissafin ƙididdigewa (asusun da aka tsallake ba a taɓa jera su ba), yana amfani da maɓallan idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, kuma yana adana asusu na awa 1 bayan gazawar jeri ko fansa. Kowane fansa, gazawa da yanke shawara mai bushewa an rubuta shi zuwa `audit_log` (`action: "bankedReset.redeem"`, babu alamomi ko ID ɗin kuɗi); Ana kirga iyakoki daga waɗancan layuka, don haka suna tsira da sake farawa. Nasarar fansa kuma ta ƙone gidan yanar gizon `provider.reset_redeemed`.

Masu gadin koma baya: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Dangantakar zaman (#7274)

**Iyakar:** zaman abokin ciniki ɗaya (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` header) an liƙa zuwa haɗi ɗaya, don** kowane** mai bayarwa.

**Manufar:** kiyaye wakili mai juyawa da yawa (Claude Code, mataimaki, wakilai na al'ada) akan asusu ɗaya a cikin buƙatun, rage asarar mahallin lissafin giciye da maimaita sanyi-fara 429s akan masu samarwa tare da jihar zaman kowane-asusu.

**Aiwatarwa:**

- ƙuduri TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Sabbin fil: `fill-first`, `priority` da `cost-optimized` sun sanya sabon zama zuwa asusun farko da suka cancanta a cikin tsari mai fifiko (tsallewar asusu a iyakar kuɗin su), don haka ƙananan abubuwan da suka fi dacewa suna zama kasawa-kawai. `expiry-first` tare da `expiryFirstOrder: "deadline"` suna saka shi zuwa asusun wanda adadin sa ya fara sake saitawa. Sauran dabarun asusu, da `expiry-first` a cikin tsohuwar tsari `rate`, saka shi zuwa asusun da ba a yi amfani da shi ba kwanan nan (`startsNewSessionsOnLru()`).
- Fitar da kai (jini, kowane mai bayarwa): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tebur mai tsayi: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Saita: `sessionAffinityTtlMs` ( TTL na duniya a cikin ms, `0` yana hana) — `src/lib/db/settings.ts`. An sake masa suna daga Codex-only `codexSessionAffinityTtlMs` ta ƙaura `124_generic_session_affinity_ttl.sql`, wanda ke ɗaukar kowane Codex TTL da aka saita a baya azaman sabon tsoho.

Kafin #7274, `resolveSessionAffinityTtlMs()` mai wuyar beli zuwa `0` ga kowane mai bada sai dai `codex`, don haka saitin TTL (da masu taken zaman) ba su da wani tasiri a ko'ina kuma duk da cewa tsarin pinning da fitar da kai sun riga sun kasance mai bayarwa-agnostic. Gyaran ya cire cewa da wuri-dawo; TTL yanzu yana aiki iri ɗaya ga kowane mai bayarwa da zarar an saita shi sama da `0` a duniya.

Ba a taɓa tura shugabannin zaman-dangi guda uku masu aiwatar da — na sama suna gina nasu kan saman kai daga karce maimakon wucewa ta kan abokan ciniki, don haka wannan yana zama id ɗin haɗin gwiwa kawai.

### Rashin nasara bayan soke takardar shaidar (`revokedCredentialFailover`)

**Iyakar:** buƙatun abokin ciniki ɗaya (kowane maƙasudin buƙatun haduwa yana raba shi). Ficewa; ba ya nan ko `any-account` yana kiyaye tsohowar gazawar.

**Manufar:** lokacin da asusun ya ba da amsa tare da sokewa-class 401 (`token_invalidated`, `token_revoked`, alamar refresh da aka ƙi, asusun da ba a kunna ba), tsohowar hanyar sadarwa ta sake mayar da buƙatun akan asusu na gaba. Don kujerun OAuth waɗanda ke raba filin aiki guda ɗaya na sama (misali kujerun ChatGPT Business/Team da yawa), waɗanda ke sake yin magana da ta fara akan kujerar da aka soke akan kujerar 'yan uwa na filin aiki iri ɗaya. Masu aiki waɗanda zasu gwammace fitowar 401 na iya iyakancewa ko kashe wannan gazawar.

- Saitin: `revokedCredentialFailover: { mode, providers }` — `mode` shine `any-account` (tsoho), `other-workspace` (tsalle asusu tare da `providerSpecificData.workspaceId` iri ɗaya, ƙimar Codex ta aika azaman `chatgpt-account-id`) ko `none` (babu wani asusun mai bayarwa; abokin ciniki yana samun 401). `providers` ya ƙetare `mode` kowane id na mai bayarwa. Tsari: `src/shared/validation/settingsSchemas.ts`; ƙuduri: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Ƙaddamarwa: `src/sse/handlers/chat/revokedCredentialFailover.ts` (mai rarrabawa da gadin buƙatun), wanda aka haɗa shi zuwa `handleSingleModelChat` a cikin `src/sse/handlers/chat.ts`. Ana amsa haɗakar da keɓaɓɓun tubalan masu gadin a cikin gida tare da `revoked_credential_failover_blocked`, lambar da ta dace da buƙatun, don haka asusun da bai taɓa bugawa ba ya sanyaya.
- Canje-canjen gazawar da ake nema kawai. Har ila yau ana yiwa asusu da aka soke da `markAccountUnavailable` da kuma hanyar wartsakewa kamar da, kuma daga baya ana yin watsi da buƙatar da aka saba. Asusu ba tare da id na filin aiki ba ba a taɓa ɗaukar su azaman rabawa ɗaya; yi amfani da `none` lokacin da hakan ya yi yawa.

Mai gadin koma baya: `tests/unit/revoked-credential-failover.test.ts`.

### Keɓaɓɓen hayar haɗin haɗin zaman da aka gudanar

**Iyakar:** HTTP client/session ɗaya mai aiki yana da haɗin haɗin OmniRoute guda ɗaya.

**Manufar:** samar da keɓantaccen mallakin haɗin gwiwa mai dorewa ga abokan ciniki waɗanda ke buƙatar shinge mai tsauri a cikin buƙatun. Wannan ya bambanta da kusancin zama, wanda shine fifikon ci gaba mai laushi: keɓancewar haya yana ci gaba da dorewar yanayin rayuwa a cikin SQLite, yana tilasta mai aiki na duniya da keɓancewar haɗin kai, kuma ya ƙi tsayayyen tsara kafin aika mai bada sabis.

Siffar ta ficewa ta kowane maɓallin API. Maɓallin da aka sarrafa dole ne ya kasance yana da iyakar `lease:exclusive` da jerin `allowedConnections` maras komai. Duk wani abokin ciniki HTTP zai iya amfani da ƙarshen ƙarshen rayuwa; babu sunan abokin ciniki, wakilin mai amfani, mai bayarwa, hanyar OAuth, ko ƙira da ake buƙata. Yarjejeniyar ta mallaki haɗi, ba samfuri ba, don haka canjin ƙira yana riƙe da ɗaurin yayin da haɗin ke ci gaba da cancanta. Samfurin al'ada, adadin, lafiya, kwantar da hankali, da dokokin lissafin izini sun kasance masu iko kuma suna iya canzawa tsara guda zuwa wata hanyar haɗin kai kyauta.

Zagayowar rayuwa shine `POST /api/v1/session-leases` tare da ayyukan JSON `acquire`, `renew`, da `release`. Buƙatun ƙima da aka sarrafa suna gabatar da ƙimar `X-OmniRoute-Lease-Owner` mara ƙarfi da ainihin `X-OmniRoute-Lease-Generation`. Mai shi yana amfani da `vlo_` da haruffa 43 base64url; zanta SHA-256 ne kawai ake ajiyewa. Kowane shingen aikawa na ƙarshe kuma yana ɗaure ingantaccen maɓallin API ID da haɗin kai mai aiki ID. Ana cire masu kula da hayar daga cikin rajistan ayyukan, riƙon buƙatun buƙatun, da manyan kanan zartarwa.

Idan tsarin zirga-zirga na yau da kullun yana da ƴan takarar da suka cancanta amma kowane ɗan takara na kyauta yana shagaltar da shi ta hanyar haya mai aiki na waje, OmniRoute ya dawo da HTTP `429`, lambar iyawar haya-babu samuwa, yanayin jiran aiki, da `Retry-After` mai iyaka da aka samo daga ƙarshen ƙarshen ƙarshe. Cancantar fanko na yau da kullun ba jayayyar hayar ba ce kuma tana kiyaye tatsuniyoyi na kuskuren hanyar da ke akwai.

Hanyoyin da ke da alaƙa sun kasance dabam:

- Zama zaman OAuth tsari ne mai sauƙi na rarrabawa na gida don asusun OAuth.
- Semaphores na asusu suna ba da izinin buƙatu-kwance kuma suna ƙare lokacin da buƙata ta cika.
- Keɓaɓɓen hayar hayar zaman da aka gudanar shine ikon keɓaɓɓiyar rayuwa tare da shingen tsara.

---

## 3. Kulle Samfurin

**Iyaka:** ukun mai samarwa + haɗi + samfurin.

**Iya ta maɓalli bisa ga matsayi:** matsayin da ya gaza ne ke yanke shawarar maɓallin da kullewa za ta rubuta zuwa gare shi
(`resolveLockoutScope()` a cikin `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — siginar ƙayyadadden amfani ko cancanta — a kulle **rukunin ƙayyadadden amfani**:
  ga codex, a kulle dukkan iyakar `codex` / `spark` (duk samfurin `gpt-5*` na haɗin), ga sauran masu samarwa kuma a yi amfani da `getQuotaScopedModelForProvider()`.
- `404` yana kulle samfurin tsirara (`getModelLockKey()` yana taƙaita `not_found`).
- Duk wani matsayi — kurakuran sufuri/uwar garke na `5xx` da kuma `502` da OmniRoute ya samar saboda ingancin amsawa — yana kulle **ainihin** ukun mai samarwa/haɗi/samfurin kawai. Mummunan rafi a kan samfurin guda ba shaida ba ce game da ƙayyadadden amfani na asusun; kafin wannan ƙa’ida, amsa mara komai guda ɗaya a kan
  `codex/gpt-5.6-luna` tana cire duk samfurin `gpt-5*` na wannan haɗin daga hanyar zaɓe na tsawon mintuna 2–30 (yana ƙaruwa), alhali ƙayyadadden amfaninsa bai canza ba.
- Zaɓin `scope` da mai kira ya bayar a sarari yana da fifiko koyaushe (Antigravity yana aika `"exact"`).

**Manufa:** guje wa kashe haɗi gaba ɗaya yayin da samfurin guda ɗaya kawai ba ya samuwa ko kuma yana da iyakar amfani.

**Misalai:**

- Masu samarwa masu ƙayyadadden amfani ga kowane samfurin da ke mayar da 429
- Masu samarwa na gida da ke mayar da 404 saboda samfurin guda ɗaya da ya ɓace
- Rashin izinin yanayi/samfurin na musamman ga mai samarwa (misali, yanayin Grok)

**Aiwatarwa:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard na Dakatarwar Samfura (v3.8.0)

UI: Saituna → Dakatarwar Samfura (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Yana jera kulle-kullen da ke aiki tare da: mai samarwa, haɗi, samfurin, dalili, expiresAt. Masu aiki za su iya sake kunna samfurin da hannu daga katin.

**REST API:**

- `GET /api/resilience/model-cooldowns` — jera kulle-kullen da ke aiki
- `DELETE /api/resilience/model-cooldowns` — sake kunnawa da hannu. Jiki: `{provider, connection, model}`. Tantancewa: management.

### Mai Sarrafa Dakatarwa

UI: Sa ido → Mai Sarrafa Dakatarwa (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Shafi guda ɗaya don kowanne haɗi da ya fita daga hanyar zaɓe saboda wani dalili na wucin gadi, maimakon buɗe shafin kowane mai samarwa. Yana jera dakatarwar haɗi, kulle-kullen samfurai da matsayi na ƙarshe, yana share su ta kowanne haɗi, don zaɓi, ko don dukkan haɗin mai samarwa, sannan yana gyara ƙa’idojin dakatarwa da aka fi daidaitawa: `streamStallCooldown.enabled` da kuma tushen dakatarwar `connectionCooldown` da matakan matsakaicin komawa baya na OAuth / API-key (ana adanawa ta `PATCH /api/resilience`). Ana jera matsayi na ƙarshe (`banned`, `expired`, `credits_exhausted`) amma ba a taɓa share su a nan ba.

Katin **ƙa’idojin dakatarwa saboda kuskure** da ke wannan shafi yana gyara ƙa’idojin kuskuren mai aiki (`settings.providerErrorRules`) da kuma tsoffin ƙa’idojin kama-duka na kowane mai samarwa (`settings.providerErrorDefaults`) ta `PATCH /api/settings` — duba “Operator-declared
rules” ƙarƙashin §7 don yadda suke daidaituwa. Tsawon lokaci su ne Default (ba a bayyana dakatarwa ba), mintuna 30, awa 1, awanni 5, awanni 24, ko na musamman daga minti 1 zuwa 43,200 (kwanaki 30).

**REST API** (`src/lib/resilience/cooldownManager.ts`, tantancewa: management):

- `GET /api/resilience/cooldowns[?provider=]` — haɗe-haɗe tare da matsayi, ragowar dakatarwa,
  matakin komawa baya, nau’in kuskure na ƙarshe da kulle-kullen samfurai (ba tare da bayanan sirri ba)
- `POST /api/resilience/cooldowns` — jiki `{connectionIds: string[]}` ko
  `{all: true, provider?}`; yana mayar da `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Saitunan kullewa UI + nasara-lalacewar farfadowa (v3.8.23)

Kulle ƙirar ƙira ya tafi daga ko da yaushe-kan hardcoded hali zuwa cikakken daidaitacce, ficewa fasalin fasalin tare da nasa saitin katin da hanyar warkewa kai.

**Katin saiti:** Saituna → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Wannan shine** bambanta** daga `ModelCooldownsCard` mai karantawa kawai a sama (wanda kawai _lists_ lockouts masu aiki) — sabon kati _yana daidaita sigogi_. Tsoffin suna rayuwa a cikin `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Saita                   | Tsohuwar                         | Ma'ana                                                         |
| ----------------------- | -------------------------------- | -------------------------------------------------------------- |
| `enabled`               | `false`                          | Jagora jujjuya samfurin — kullewa shine** kashe ta tsohuwa** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Matsayi na sama waɗanda ke ƙidaya azaman gazawar abin ƙira.    |
| `baseCooldownMs`        | `120_000` (120 s)                | Tsawon lokacin kullewa na farko don gazawar farko.             |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Matsa a kan haɓakar sanyi.                                     |
| `maxBackoffSteps`       | `10`                             | Matsakaicin matakan haɓakawa-baya baya.                        |
| `useExponentialBackoff` | `true`                           | Ko gazawar da aka yi ta maimaitawa na kara sanyi sosai.        |

Saituna sun ci gaba ta cikin kantin sayar da saituna na yau da kullun kuma suna inganta ta tsarin tsarin saitin juriya; katin yana manne `baseCooldownMs`/`maxCooldownMs` (tare da `maxCooldownMs ≥ baseCooldownMs`) da `maxBackoffSteps`.

**Nasarar-lalacewa:** farfadowa shine** ba** ƙarewar lokaci kawai. Amintaccen amsa yana tafiya ƙidaya gazawar ƙirar baya don haka samfurin da ya dawo tsakiyar taga ya daina haɓaka (da share) kafin lokacin sa ya yi. A kan maƙasudin haɗaɗɗiyar nasara, `open-sse/services/combo.ts` tana kiran `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), wanda** rabi** `failureCount` da aka adana (`Math.floor(failureCount / 2)`); lokacin da ya kai `0` an share shigarwar kullewa gaba ɗaya. Abokin takwaransa `recordModelLockoutFailure()` yana ƙara ƙidayar (kuma yana haɓaka sanyi) akan gazawar cikin taga haɓakawa. Wannan nasara-lalata ban da bayyanan lokacin ƙarewar — ko wace hanya za ta iya sake kunna samfurin.

### Model Cooldown Cooldown (ficewa, kashe ta tsohuwa)

**Iyakar:** mai bada + samfurin, a duk kowane connection/key na wannan mai bada.

**Manufar:** dakatar da fitar da wuri guda na wucin gadi daga ninkawa da girman mabuɗin tafkin. Lokacin da maɓallai daban-daban na mai badawa suka amsa samfurin iri ɗaya tare da kuskuren uwar garken na wucin gadi, juyawa ta sauran maɓallan yana ƙone kowane ƙoƙari akan gazawar iri ɗaya. Da zarar mai gadi ya yi tafiya sai ya sanyaya samfurin akan maɓallan ALL na ɗan gajeren lokaci don haka za a ci gaba da tafiya zuwa samfurin 'yan'uwa ko manufa nan da nan; sauran samfura akan mai badawa iri ɗaya sun kasance masu cancanta.

**Aiwatarwa:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), an rubuta daga `markAccountUnavailable()` a cikin `src/sse/services/auth.ts`, tuntuɓar `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` a cikin `open-sse/services/accountFallback.ts`, kuma an share ta `clearModelLock()`, `decayModelFailureCount()` (amsa lafiya) da `clearAllModelLockouts()`. `scanTransientModelLock()` da mataimaki na kwantar da hankali sun rarraba dalilin `cross_key_model_cooldown` a matsayin mai wucewa don gajeriyar haɗakarwa na sake gwadawa.

**Bambance-bambance:**

- A kashe sai dai idan `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (tsoho `false`).
- Tafiya kawai bayan >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (tsoho `2`)** bambanta** `connectionId` s kasa wannan `(provider, model)` tare da cancantar matsayi a cikin `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (tsoho `120000`).
- Maɓalli ɗaya yana kasawa akai-akai baya taɓa shi; taga gazawar tana sake saitawa lokacin da sanyi yayi tafiya.
- `429` ba a tava kirgawa, ko da an lissafta; Lambobin 5xx na wucin gadi kawai ana karɓa (tsoho `502,503,504`).
- Tsawon lokacin sanyi shine `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (tsoho `45000`); expiry yana da kasala kuma ana datse failures/entries mai tsayi akan karantawa da rubutu, tare da taswira mai iyaka don haka jihar ba zata iya zubar da ƙwaƙwalwar ajiya ba.
- Tace mai bada zaɓi: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (raɓan ids na canonical, cire = duk masu samarwa).

Mai gadin koma baya: `tests/unit/cross-key-model-cooldown.test.ts`.

**Jiha:** ana yin kulle-kulle** a cikin ƙwaƙwalwar ajiya** (kowace tsari `Map` s na `ModelLockoutEntry` mai maɓalli ta `provider:connectionId:model`, maƙallan maƙallan madaidaicin ta `provider:connectionId:exact:model`), ba su dawwama ga DB — ɗin sun ɓace yayin sake farawa. _saitunan_ suna dagewa; kulle-kulle mai aiki _state_ abu ne na al'ada.

---

## 4. Ƙididdigar Rarraba Sarrafa Sabis (v3.8.36)

Asusun biyan kuɗi (GLM, MiniMax, da sauransu) sau da yawa suna karɓar buƙatun ~ 1-3 kawai; wuce abin da ke haifar da 429s da cooldowns. Wannan shi ne m karkashin** rabo-share** (`qtSd/…`) combos, inda maɓallan API da yawa ke raba asusun sama ɗaya. Yadudduka uku suna kiyaye asusun da aka raba daga ambaliya.

### Haɗin haɗin kai tsaye (`max_concurrent`)

Kowane haɗin mai ba da sabis na iya ayyana rufin `max_concurrent` (`provider_connections.max_concurrent`, saita cikin yanayin haɗin / API / DB). Bar shi fanko ba iyaka. Wannan ita ce ƙulli ɗaya wanda ke tafiyar da serialization Layer a ƙasa — saita shi zuwa ainihin daidaitaccen asusun (misali GLM ~ 1, MiniMax ~ 2).

A cikin haɗakarwa tare da dabarun da aka ba da oda, abin da ke da alaƙa wanda duk ke kan iyakarsa an wuce shi yayin da wata manufa za ta iya biyan buƙatun. Lokacin da mataki ya ba da sunan haɗin kai, dabarun asusun mai bayarwa yana zaɓar tsakanin haɗin da har yanzu ke da ramin. Lokacin da babu wanda zai iya, ko lokacin da haɗakar ke da manufa guda ɗaya, matakin da ba sunan haɗi yana jiran ramin. Matakin da ya sanya sunan hanyar sadarwarsa, ko kuma dabarar ta faɗaɗa zuwa manufa ɗaya ta kowace hanyar sadarwa, ba ya jira sai dai idan mai samar da shi yana da jerin gwanon asusu: idan aka tsallake kowane mataki ta wannan hanyar, amsar ita ce `429 concurrency_limited`. Tare da `queueDepth` sama da `0` akan haɗakar, nau'ikan mataki biyu suna jira har zuwa `queueTimeoutMs` don ramin kafin haɗakar ta ci gaba.

### Ƙwararren ƙira (`modelConcurrency`)

Haɗin yana kuma iya bayyana ainihin madaidaicin rufin kowane samfuri a cikin taswirar `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Saita shi a cikin tsarin haɗin kai (** Ƙimar ƙididdige ƙididdigewa ya wuce → Per-model madaidaicin iyakoki** , `model=cap` ɗaya a kowane layi) ko ta hanyar `PATCH /api/providers/[id]` mai siffar JSON iri ɗaya. Mahimman bayanai:

- **Haɗin kai-fadi vs takamaiman samfuri:** `maxConcurrent` ya kasance rufin da aka raba haɗin haɗin gwiwa. Lokacin da aka yi amfani da duka biyun, ana samun duka kofofin biyu ta atomatik a cikin kofa guda ɗaya (`global → provider → account → model`); ingantacciyar ɗabi'a ita ce mafi tsananin ƙayyadaddun aiki.
- **Daidaitaccen maɓalli na ƙirar ƙira:** maɓalli shine kirtani samfurin da aka wuce zuwa ga mai aiwatarwa bayan ƙaddamar da ƙudurin — kullum dandali samfurin id na sama (`glm-5`), ba sunan `provider/model` na abokin ciniki ba (`zai/glm-5` bai dace da `glm-5` ba). Dabi'u sune rufin buƙatun ƙididdiga masu inganci.
- **Layin gida, babu ganowa:** wuce haddi na buƙatun layi a cikin gida tare da ilimin tarukan queue/timeout na yanzu (kurakurai shigar `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute baya ganowa ko fahimtar manufofin sama da — yana aiwatar da madaidaicin silin da mai aiki ya daidaita. Cikakken Ƙofar ƙira ba zai taɓa kashe mai bayarwa ba kuma baya haifar da kulle samfurin dindindin; Halin 429/cooldown/fallback na sama ya kasance kuskuren baya.
- **Haɗin kai-tsaye, iyakar-tsari:** iyakoki suna ta kowace hanyar haɗin bayanai kuma ana riƙe su a cikin ƙwaƙwalwar ajiya, don haka haɗi biyu masu sake amfani da maɓallin API ɗaya na sama ba sa daidaitawa da juna.
- **Ba a daidaita shi yana nufin mara canzawa:** ƙetare taswirar (ko barin filin dashboard babu komai) baya ƙara kofa samfurin. Tsarin misali ba tare da tabbatar da kowane iyaka na mai bada sabis na duniya ba:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Madaidaicin buƙatun yau da kullun (`rpd`)

`rateLimitOverrides.rpd` ta faɗi yawan buƙatun taɗi da haɗin kai ke aikawa kowace rana. Saita shi a cikin tsarin haɗin kai (** Ƙididdigar ƙididdigewa ta wuce → RPD** ) ko ta hanyar API; `0` ko fili mara komai yana nufin babu hula:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Sake saita:** `rolling` (tsoho) yana ƙidaya sa'o'i 24 na ƙarshe; `fixed` yana fara sabuwar rana a `rpdResetTime` (UTC, tsoho `00:00`).
- **Taga:** `rpdWindowHours` (1-24, tsoho 24) yana gajarta lokacin da hular ke rufewa. Rolling yana ƙidaya awanni da yawa baya. Kafaffen kirga tagogi na wannan tsayin daga `rpdResetTime` kuma yana farawa a can kowace rana: `5` daga `00:00` yana sake saiti a 05, 10, 15, 20 da 00 h.
- **Abin da ya fi muhimmanci:** kowane yunƙurin taɗi da aka miƙa wa mai bayarwa, waɗanda suka gaza da kuma gwajin ƙirar dashboard sun haɗa. Buƙatar layin gida ya ƙi ya mayar da ramin sa.
- **Na kafi:** haɗin yana samun `rate_limited_until` = sake saitinsa na gaba, kuma buƙatar ta tafi zuwa wani asusu ko haɗakar manufa. Ba tare da an bar kowa ba, abokin ciniki yana samun kuskuren iyaka. Ƙin gida ne: babu gazawar mai karyawa, babu kullewar ƙira.
- **Canza hula** yana ɗaga dakatar da tsohon ya rubuta kuma ya kiyaye ƙirga. Ba a taɓa raguwa ko ɗaga tsayin sanyin da aka saita ta mai bayarwa.
- **Sake farawa:** Ana adana ƙididdiga a cikin `key_value` (sunan sararin samaniya `rpdCounters`), an rubuta cikin daƙiƙa 15 kuma a kan rufewa.

### Serialization buƙatun rabon ƙima

Lokacin da aika rabon rabon rabon ya yi niyya ga haɗin gwiwa wanda ke bayyana tabbataccen `max_concurrent`, buƙatun lokaci guda zuwa wancan.** asusu** ana jera su ta hanyar semaphore mai haɗin kai (key `qsconn:<connectionId>`): buƙatun wuce gona da iri** jira a cikin jerin gwano** maimakon ambaliya asusu. Yana da** kasa-bude** — cikakken jerin gwano ko ƙarewar lokaci yana ci gaba ba tare da ramuwa ba maimakon taɓa ƙin yarda da buƙatun da za a iya aikawa. Shiga ciki** Saituna → Resilience → Quota-share kowane haɗin haɗin kai** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, tsoho a kunne). Ba tare da hular `max_concurrent` ba yanayin ba ya canzawa.

> Ƙofar hanyar da za a raba rabo (`selectQuotaShareTarget`, DRR + P2C) ita kanta ta gaza buɗewa kuma kawai _deprioritizes_ haɗin haɗin gwiwa — tare da tafkin haɗin kai guda ɗaya ba zai iya iyakancewa ba, don haka wannan semaphore shine ainihin abin da ya ƙunshi ambaliya.

### Combo cooldown-sanke sake gwadawa

Ga kowane dabarun haɗaka banda zagaye-robin, fusion da bututu (lokacin da aka kunna), buƙatun da zai ƙirƙira 429 don sanyin sanyi na SHORT yana jira shi kuma ya sake aikawa maimakon dawo da 429 — wannan ya rufe Gemini-class TPM/RPM windows (~ 60s sake gwadawa-bayan bugu) akan nau'ikan nau'ikan nau'ikan nau'ikan nau'ikan nau'ikan nau'ikan biyu. iyakar ƙimar kowane samfuri. An yi iyaka da `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) a ciki** Saituna → Resilience** ; `COMBO_COOLDOWN_WAIT_*` env vars saita abubuwan da suka dace har sai an adana ƙima a wurin. Ba ya jira a kan `quota_exhausted` (a kulle har zuwa tsakar dare) ko dalilai na auth/not-found. Tare da saita `comboTimeoutMs`, jiran da ba zai iya gamawa ba kafin wannan wa'adin ba zai fara ba (#18998): haduwar ta amsa lokaci guda tare da amsawar tasha maimakon `COMBO_TIMEOUT` 504.

Maƙasudin wanda kulle-kulle ya ƙare yayin da maƙasudin a hankali ke ƙi ya riga ya zama kyauta, don haka haɗakar ta fara ƙarin zagaye lokaci guda maimakon jiran mai hankali. Ƙarin zagaye baya ƙidaya zuwa `maxAttempts`, amma kiransa yana ƙidaya zuwa `maxGlobalAttempts`. Idan ya gaza, jira na gaba shine makasudin da har yanzu aka kulle lokacin da aka fara, kuma jira yana ƙidaya. Babu ƙarin zagaye lokacin da ba a yarda ba, ko lokacin da `comboTimeoutMs` ya bar ƙasa kaɗan fiye da zagaye na ƙarshe da aka ɗauka.

Round-robin har yanzu yana amfani da wannan jira don juyowar Codex na asali wanda aka liƙa zuwa haɗi ɗaya.

Combo na iya ficewa da `config.comboCooldownWaitEnabled: false`. `false` na zahiri ne kawai ya hana waɗannan jiragerun haɗin gwiwa (bayan aika sanyi da aika circuit-open/model-lock kafin a aika) da tsawaita lokacin-kudin kasafin kuɗin su. Bace ko `true` yana kiyaye manufofin duniya; `true` ba zai iya kunna jiran naƙasasshen duniya ba. Har yanzu `targetTimeoutMs` bayyananne yana nasara. Wannan ficewar ba zai canza keɓantaccen ɗan-bakin-bakin-bakin juya-filin jiran aika jira.

Ƙofar guda ɗaya tana rufe harafin da aka riga aka aika (#16319): lokacin da aka tsallake kowane maƙasudi na haɗakarwa kafin a yi kowane ƙoƙari saboda samfurinsa yana zaune a cikin ɗan gajeren kulle-kulle, hanyar yunƙurin sifiri yana jiran kullewa a ƙarƙashin rufin guda ɗaya kuma a sake aikawa, maimakon amsa `503 ALL_TARGETS_SKIPPED` mara alama. Lokacin da ba a ba da izinin jira ba (rufi, ƙoƙari ko ƙarancin kasafin kuɗi, ko fasalin a kashe), haɓaka martanin tasha zuwa `429 rate_limit_error` ɗauke da `retry_after` / `reset_at` daga farkon ƙarshen kullewa na wucin gadi; ƙididdiga, auth da makullin da ba a samo su ba suna kiyaye alamar-kasa 503.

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

## 5. Sarrafa Karɓar Jerin Jiran Buƙatu (v3.8.49 · issue #6593)

**Fanni**: jerin jiran takaita yawan kira na gida ga kowace mai samarwa+haɗi (`open-sse/services/rateLimitManager.ts`, wanda aka gina shi bisa Bottleneck), mataki ɗaya ƙarƙashin hanyoyin uku da ke sama.

**`maxWaitMs` yana sa iyaka kan jiran jerin gwiwa; `executionMaxWaitMs` yana sa iyaka kan aiwatarwa.**
An raba su biyun gangan, kuma ɗayan ba ya ciyar da ɗayan.

`resilienceSettings.requestQueue.maxWaitMs` shine **kasafin jiran jerin gwiwa**: ya ƙunshi jiran samun wuri a wajen mai samarwa sannan zama a cikin QUEUED, kuma ana share mai ƙidaya lokutansa da zarar aikin ya bar QUEUED ya fara aiwatarwa (`rateLimitManager.ts`, `wrappedFn`). Buƙata da ta wuce shi ba ta taba isa ga upstream. Tsohuwar dabi'a 30000ms, wadda `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` ke samarwa a `src/lib/resilience/settings.ts` kuma `tests/unit/ratelimit-admission-control-6593.test.ts` ya kulle ta, don haka canja ta zai jayar da wannan gwajin maimakon barin wannan sakin layin ya zama tsoho a shiru.

`resilienceSettings.requestQueue.executionMaxWaitMs` shine abin da Bottleneck ke karɓa a matsayin `expiration` na aikin, wanda mai ƙidaya lokutansa yana farawa ne kawai bayan tura aiki. Shi tsaron baya ne ga masu aiwatarwa waɗanda ba su da ƙarewar lokacin upstream nasu, kuma ana ɗaga shi zuwa ƙarewar lokacin fara-fetch na mai aiwatarwar idan wancan ya fi tsawo, don haka ba zai iya yanke amsa mai lafiya da ke kan hanya ba. Tsohuwar dabi'a 600000ms (minti 10).

Ciyar da kasafin jerin gwiwa cikin `expiration` shi ne ke kashe ƙofofin da ba su da ci gaba (non-incremental) a tsakiyar aiki a da — suna gudana na mintuna bisa doka gabanin farkon bytes — kuma shi ne dalilin da yasa expiration ke bayyana a matsayin `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) yayin da kasafin jerin gwiwa ke ɗauke da lambar ƙarewar lokacin jerin gwiwa. Za a iya maye gurbin ɗayan ta `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ko dashboard (**Settings → Resilience**). Ana matsa dukansu zuwa 1ms–24h lokacin daidaitawa.

**Fifiko, ga dukansu:** canjin muhalli (env var) yana samar da _tsohuwar dabi'a_ kawai. Ƙimar da aka adana a `resilienceSettings.requestQueue` (dashboard / API patch, an adana ta a `key_value`) tana rinɗaya shi, kuma `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` na kowane haɗi yana rinɗaya wancan. Don haka saita canjin muhalli a kan tura (deployment) wanda ya riga ya da ƙima da aka adana ba ya canza komai — a maimakon haka, a share ko a sabunta saitin da aka adana.

Ana iyakance zama a jerin gwiwa da `maxWaitMs`; `maxQueueDepth` da ke ƙasa yana iyakance yawan masu kira da za a iya sanya a jerin gwiwa a lokaci guda.

**Maimaitawa da jikin amsa ya bayyana: saita bugawa vs kullewa.** Jikin 429 na iya ambaton jiransa kansa (Gemini `RetryInfo.retryDelay`, rubutun "retry after Ns"), wanda `updateFromResponseBody` ke karantawa. Jira da ta dace da `maxWaitMs` na haɗin ita ce saita bugawa: mai takaitawa yana fasa tafkinsa na tsawon wannan lokaci kuma ana tura kiran da ke jerin gwiwa idan ya sake cika. Jira da ta fi `maxWaitMs` ba abu ce da jerin gwiwa zai iya jimrewa ba — Gemini yana amsa kuota ta yau da kullum da ta ƙare da `retryDelay: "86399s"`. `Retry-After` da aka watsa a kan 429 ɗin da aka sake gina (#16528) ya riga ya sa injin fallback ya kulle samfurin na wannan taga lokaci, amma dakatar da mai takaitawa saboda shi ma zai har yanzu dakatar da duk wata kira da ta kai wa maɓallin da wuri (bayan sake saita resilience, misali) na dukan `maxWaitMs`. Idan irin wannan jira ta zo daga cikakken bayanin Google `RetryInfo` mai nau'i (asalin `google_rpc_retry_info`) kuma an riga an ƙuntata mai takaita maɓallin zuwa samfurin (duba `getLimiterKey`), 429 ɗin ya zama kullewar samfuri a kan wannan haɗin a maimakon haka (`lockModelForLongBodyRetry` a `open-sse/services/rateLimitManager/bodyRetryPause.ts`, an sanya mata iyakar awa 24), kuma ana barin mai takaitawa ba a dakatar da shi ba. Zaɓin asusu yana tsallakewa saboda wannan kullewar ta `isModelLocked()`, haka ma ƙofar combo kafin tura aiki take yi ga manufofin da aka ɗaura wa haɗin. A antigravity, wanda mai takaitawarsa ke ne ga kowane iyalin kuota, kullewar tana kan ainihin samfurin, kamar sauran kullewar kuotarsa. Ana kulle sunan da abokin ciniki ya nema ma idan laƙabi (alias) ya warware shi zuwa wannan samfurin, domin waɗancan binciken suna amfani da sunan da aka nema; ana kulle shi daidai (`lockExactModel`), don haka laƙabin da ya ƙetare iyalin kuota na antigravity ko fannin codex ba ya taba kulle nasa. Alama a rubuce kawai, `retryDelay` mara nau'i, ko mai takaitawa da dukan haɗin ke raba tare suna kiyaye dakatarwar. Idan mai takaitawa da hanyar 429 ta sake gina kawai ya dakatar, ana mayar da mai kira wanda sauran lokacinsa na jerin gwiwa ke ƙarewa kafin dakatarwar nan take da lambar ƙarewar lokacin jerin gwiwa (`checkLimiterPause`) maimakon jiran wannan lokaci ya ƙare; an tabbatar da ƙarewar da aka rubuta kafin a gina mai takaitawa, inda Bottleneck ke fara agogon wartsakewarsa, kuma duk wani canji na gaba ga tafkin yana mantawa da ita. `tests/unit/rate-limit-long-body-retry-lockout.test.ts` da `tests/unit/rate-limit-body-retry-pause.test.ts` ne ke rufe wannan.

**`maxQueueDepth` — iyakar karɓa ta zaɓi (sabuwa).** `resilienceSettings.requestQueue.maxQueueDepth`
yana iyakance yawan buƙatun da za su iya zama a jerin gwiwa (ba a tura su ba tukuna) ga mai samarwa+haɗi ɗaya a lokaci guda. Idan jerin gwiwa ya riga ya ɗauke da buƙatu `maxQueueDepth`, ana ƙin sabuwar buƙata cikin sauri da kuskure mai nau'i
`code: "RATE_LIMIT_QUEUE_FULL"` **kafin** ta taɓa isa `limiter.schedule()`
— don haka ƙin karɓar tana da rahusa kuma tana faruwa gabanin duk wani aikin matsa prompt / fassara na gaba don wannan buƙata. Tsohuwar dabi'a `0` =
an kashe, wanda ke kiyaye halin jerin gwiwa mara iyaka na yanzu; iyaka 0–100000.
A maye gurbinsa ta `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ko
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Binciken karɓar kanta aiki ne mai tsafta (pure function)
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) don
haka ana iya gwada shi ta unit test ba tare da ainihin mai takaitawa na Bottleneck ba.

> RFC da ya buɗe #6593 ya kuma gabatar da tutar `bypassCompressionOnRateLimit`.
> Pipeline na `open-sse/services/compression/` na wannan repo shi ne matse
> prompt/context akan buƙatar LLM mai fita (`chatCore.ts`, kusa da toshewar
> `resolveCompressionSettings`/`selectCompressionStrategy`), ba matse amsar
> HTTP akan jikin 429 da aka gina ba — babu hanyar code da ta dace da tutar
> bypass ta zahiri. Wannan matakin matse-prompt kuma a yanzu yana gudana
> _kafin_ `withRateLimit()` a cikin pipeline na buƙata, don haka sake tsarawa
> don tsallake shi a lokacin ƙin buƙata saboda layi ya cika canji ne dabam,
> mafi girma fiye da fagen wannan batu; an yi da gangan **kada** a aiwatar da
> shi a nan kuma an bar shi azaman aikin da za a bi (follow-up) idan fa'idar
> rage amfani da CPU ta cancanci haɗarin sake tsarawa.

### Kariyar Tsaro ta Kai-Aiwatar (Auto-Enable) ta Rate-Limit & Kariyar Haɗi (`rateLimitProtection`)

**Kariyar tsaro ta kai-aiwatar** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, tsohuwa `true`):
A matsayin tsohuwa, OmniRoute yana aiwatar da kariyar layi na rate-limit kai tsaye ga duk haɗin masu samar da API-key masu aiki (`getProviderCategory(provider) === "apikey"`). Wannan yana tabbatar da cewa buƙatun da ke shiga ga maɓallan API na upstream masu sensitiwa ga rate ana sanya su a layi kuma ana takaita su ta Bottleneck maimakon su fashe zuwa kurakuran 429 na upstream. Ana iya yiwa kariyar tsaron watsi (override) ta hanyar canjin muhalli `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` yana kashewa, `true`/`1`/`on` yana tilasta kunna), wanda yana fi karfin saitin dashboard da aka ajiye (**Saituna → Juriya** / `PATCH /api/resilience`).

**Ma'anar `rateLimitProtection` na kowane haɗi:**
Ana bin diddigar kariyar rate-limit na kowane haɗi ta hanyar filin boolean `rateLimitProtection` akan haɗin masu samarwa (ana ajiye shi azaman `rate_limit_protection` a cikin SQLite):

- **Kunna sarari (`rateLimitProtection === true`)**: An kunna kariyar rate-limit sarari ga wannan haɗin, ba tare da la'akari da nau'in mai samarwa ba ko ko an kunna kariyar tsaro ta kai-aiwatar.
- **Kashe sarari (`rateLimitProtection === false`)**: Yana kashe kariyar sarari, amma **ba** ya fitar da haɗin API-key mai aiki daga kariyar tsaro ta kai-aiwatar ta duniya. A cikin `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` da `undefined` suna daidai: kawai ana ɗaukar `rateLimitProtection === true` azaman override na sarari. Idan `rateLimitProtection` `false` ne (ko ba a saita shi ba), haɗin API-key mai aiki har yanzu yana dacewa da shararren kai-aiwatar kuma yana ci gaba da kasancewa a ƙarƙashin kariyar rate-limit.
- **Babu ficewa ta kowane haɗi**: Mai aiki ba zai iya nuna a yanzu ba cewa "wannan guda ɗaya haɗin API-key mai aiki dole ya gudana ba tare da kariyar layi na rate-limit" yayin da yake riƙe da kai-aiwatar aiki ga wasu. Don gudanar da haɗin API-key gaba ɗaya ba tare da layin rate-limit ba, dole ne a kashe kariyar tsaron gaba ɗaya (`RATE_LIMIT_AUTO_ENABLE=false` ko `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Hanyoyin rubutu da ake goyon baya:**

- **`POST /api/rate-limits`**: Hanyar rubutu ta gudanarwa da ake goyon baya don canza `rateLimitProtection` na haɗi (`{ connectionId: string, enabled: boolean }`). Kiran wannan da `enabled: true` yana kunna kariyar sarari; kiran wannan da `enabled: false` yana cire kariyar sarari (ko da yake haɗin API-key masu aiki suna ci gaba da kasancewa a ƙarƙashin kariyar tsaro ta duniya idan kai-aiwatar yana kunne).
- **`PUT /api/providers/[id]`**: Da gangan **ba** ya karɓa ko juya `rateLimitProtection` (#11278). Sabunta metadata na haɗin mai samarwa ta `PUT /api/providers/[id]` ba zai taba canza yanayin kariyar rate-limit da aka ajiye ba.

---

## 6. Slow-stream watchdog kayan aiki (#9709)

Zaɓaɓɓen gadin `resilienceSettings.streamRecovery.throughputWatchdog` yana gano wani sama wanda har yanzu yana aika gungu amma yana samar da fitarwar mataimaka a ƙasa da daidaita ƙimar fitarwa mai amfani. Ya bambanta da gangan daga lokacin aiki mara amfani: bugun zuciya da sake saita metadata ba mai ƙidayar lokaci ba kuma ba a ƙidaya matsayin ci gaba. Hakanan ya bambanta da ƙayyadaddun ƙayyadaddun yunƙurin ƙarshe (#9153), wanda ya kasance cikakken rufin aminci ba tare da la'akari da ingancin fitarwa ba.

Mai sa ido yana buƙatar lokacin dumi tare da cikakkiyar taga mai jujjuyawa kafin ta iya zubar da ciki. Yana ƙidaya deltas na rubutu daga Cikakkun Taɗi da Amsoshi abubuwan fitarwa API (wakilin UTF-8 byte mai ra'ayin mazan jiya), yayi watsi da amfani-kawai da abubuwan da ba komai ba, kuma yana dakatar da hukunci yayin kiran kayan aiki ko abubuwan tunani suna cikin jirgi. An kashe shi ta tsohuwa kuma ana iya kunna shi tare da `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (wannan darajar env kawai tsaba tsoho — da aka ajiye `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean yayi nasara; duba bayanin gaban env-vs-dashboard a saman wannan jagorar); taga, dumama, mafi ƙarancin ƙima, da mafi ƙarancin abin da za a iya aunawa ana ɗaure su ta hanyar daidaita saiti na al'ada.

Lokacin da aka kunna, ana amfani da zubar da ciki kawai ga ƙoƙarin sama mai aiki. Kafin kowane bayyani-abokin ciniki, hanyar dawo da wuri ɗaya na iya sake buɗe ƙoƙarin. Bayan aikatawa, ba a sake kunna rafi a makance; kwangilar ci gaba na tsakiyar rafi mai aminci ne kawai zai iya dinka kari. Ƙarshe ya kasance harbi ɗaya, don haka lissafin amfani da sakin semaphore ba a kwafin su ba.

---

## 7. Sake Bayyana Matsayin Upstream (kurakuran quota da aka bayyana ba daidai ba)

**Iyakar aiki:** gateway ɗin upstream guda ɗaya wanda ke bayar da rahoton ƙarancin quota na ɗan lokaci da matsayin HTTP da ba daidai ba.

**Manufa:** gyara matsayin da ke ruɗarwa KAFIN rarrabawa, domin masu amfani na gaba (injinin fallback, tattara combo, da amsar da ke fuskantar abokin ciniki) su ga ainihin yanayin gazawar da za a iya sake gwadawa.

Wasu gateways suna nuna ƙarancin quota na ɗan lokaci da matsayin HTTP
wanda ba za a sake gwadawa ba. `agentrouter.org` yana mayar da `403` (wani
lokaci `400`) tare da jikin saƙo na Sinanci
(`用户额度不足` / `额度不足`) maimakon daidaitaccen `429`. Abokan ciniki kamar Claude
Code suna ɗaukar `403` a matsayin na dindindin su katse zaman, kuma ba tare da
gyara ba injinin fallback zai rarraba shi a matsayin `AUTH_ERROR` maimakon
aukar shi a matsayin lamarin quota.

**Aiwatarwa:**

- Registry + matches: `open-sse/config/upstreamStatusRestatement.ts` — jerin dokoki kowane mai bayarwa (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), wanda ya dace da `applyStatusRestatement()`.
- Wurin kira: toshe `providerFailure:` a cikin `open-sse/handlers/chatCore.ts`
  (kusa da layi na 3654), nan take bayan `parseUpstreamError()` ya fassara
  amsar upstream mai matsayin HTTP na kuskure (`!providerResponse.ok`), kuma
  kafin a fara kowane rarrabawa, domin duk masu amfani na gaba su ga matsayin
  da aka gyara. Kurakuran da aka saka cikin rafin SSE na `200` suna bin wata
  hanya dabam ta fassarar rafi daga baya kuma **ba** wannan hook ɗin ke rufe su
  a yau ba — sanannen iyakancewa ne, ba a buƙace shi ba tukuna don misstatus na
  agentrouter (wanda ke bayyana a matsayin matsayin HTTP na kuskure).
- Cancantar sake gwadawa: `429` yana cikin `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), saboda haka kuskuren da
  aka sake bayyana yana ɗauke da ainihin lokacin jira maimakon ya bayyana a
  matsayin `403` matacce.
- `60s` na ƙirƙira na `defaultRetryAfterMs`
  (`upstreamStatusRestatement.ts`) shi ne kawai abin da amsar da aka sake
  bayyana ke gaya wa **abokin ciniki**; ba shi ne tsawon lokacin sanyaya/kullewa
  na cikin gida na haɗin ba — wannan ana sarrafa shi daban ta hanyar tsarin da
  yake kula da kuskuren da aka sake bayyana (Connection Cooldown mai ƙara
  koma-baya, §2, tare da tushen `3s` ga providers masu API-key; ko Model
  Lockout, §3, ga providers masu quota na kowane samfurin kamar agentrouter).
  Router na iya zama cikin yanayin sake gwadawa a cikin gida kafin taga ta
  `60s` da yake sanar da abokin ciniki — wannan gibi ne da aka tsara, ba kuskure ba.

Ba a taɓa sake bayyana kurakuran dindindin ba
(`无权访问模型` — ba a ba da damar shiga wannan samfurin ba) : `excludeMarkers`
yana soke dokar ko da `textMarkers` sun dace, saboda haka kuskuren yana riƙe
da matsayinsa na asali kuma babu abin da zai sake gwada shi har abada. Dokar
rarrabawar provider da ta dace
(`agentrouter-model-access-denied` a cikin `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, tare da ayyana tushen sanyaya na
`6h`) `checkFallbackError` (`open-sse/services/accountFallback.ts`)
yana duba ta _kafin_ dawowar wuri na farko na rukunin apikey na
`FORBIDDEN`, bisa sharadin `honorsRuleLockScope(provider)` (#10334 — a halin
yanzu agentrouter kaɗai ne ke amfani da ita ta hanyar jerin izini na
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` a
`providerErrorRules.ts`). Sanyayar `6h` da dokar ta ayyana tana wucewa a matsayin
`fallbackResult.baseCooldownMs`, amma har yanzu tana shiga tsohuwar hanyar
kullewa ta kowane samfurin quota
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, wadda #10334 bai canza ba sai tushen lokacin
sanyaya): ana rage ta zuwa iyakar `mlSettings.maxCooldownMs` na mai gudanarwa
(tsoho `1_800_000ms` / mintuna 30), kamar kowace irin kullewar samfurin,
kuma _dalilin kullewar da aka adana_ yana nan a matsayin `"forbidden"` da aka
rubuta kai tsaye a da, ba `"auth_error"` na dokar ba — tsawon lokacin sanyaya
kawai ake girmamawa daga farko zuwa ƙarshe, ba kalmar dalili ba. Haɗin kansa
yana ci gaba da aiki; samfurai ’yan’uwa da ke kan wannan haɗin ba su shafa ba.

Kurakuran quota da aka sake bayyana (`额度不足`) suna isa ga dokar provider a
yanayin samarwa
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, ba ta da ayyanannen lokacin sanyaya nata — tsohon koma-baya da
aka auna na layin ajiyar bayanai ne yake aiki). Tun daga #10334, `scope` a kan
`ProviderErrorRuleMatch` ANA amfani da shi daga farko zuwa ƙarshe, amma **kawai**
ga providers da ke cikin jerin izini na `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — a yau `"agentrouter"` kaɗai ne, ta hanyar
`honorsRuleLockScope()` ake sharɗanta shi). Ga kowane provider, `scope` yana
ci gaba da zama bayanin ƙarin bayani, daidai kamar yadda yake kafin #10334.
`checkFallbackError` yana fito da scope na dokar da aka dace a matsayin
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) shi ne tsaron haɗin gwiwa da ke tabbatar da cewa
`ruleScope` ya dace da amfani da shi a matsayin sigina mai aiki a faɗin haɗi
kuma mai iya farfaɗowa da kansa (scope `"connection"`, reason
`quota_exhausted`, ba `permanent` ba, ba `creditsExhausted` ba — kariya ce
daga yiwuwar nan gaba a haɗa scope `"connection"` da yanayin asusu na
dindindin). Masu amfani biyu ne ke kiran sa:

- **Dagewa** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): maimakon faɗuwa cikin mai ba da izinin wucewa** kowane samfurin** reshen kullewa (agentrouter shine `passthroughModels: true` → `hasPerModelQuota()` ya dawo da `true`), ya shafi a** sanyin haɗin gwiwa na ɗan lokaci** — `testStatus: "unavailable"` + `rateLimitedUntil`, ba zai taɓa zama matsayi na ƙarshe ba (`credits_exhausted`/`banned`/`expired`) — don haka haɗin kai ya dawo da kansa da zarar sanyi ya ƙare maimakon buƙatar sake saitin shaidar shaidar hannu. An tsallake don haɗin kai tare da `disableCooling: true` (#2997): wanda ya fice kuma ya tsallake kulle-kulle kowane-ƙira, don haka haɗin ya kasance mai sauƙi (duba "Fitawar sanyi ta hanyar haɗin kai" a ƙasa).
- **Neman hanyar haɗakarwa iri ɗaya** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): mai gadi iri ɗaya ne ke yin alamar haɗin kai a cikin saitin `exhaustedConnections` na cikin ƙwaƙwalwar ajiya, `${provider}:${connectionId}` keyed. Wannan kawai ya tsallake sauran buƙatu guda ɗaya wanda _da kansa ya riga ya ɗauki ainihin `connectionId`_ akan ainihin abin da ya nufa (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` gabanin binciken `exhaustedConnections` ) — a sarari-jerin lissafin ƙirar ƙira, inda harin 'yan uwa ba su ɗauke da `connectionId` nasu ba kuma ɗaya kawai ana warwarewa kowane-aiko daga `X-OmniRoute-Selected-Connection-Id`, ba ta taɓa yin daidai ba daga maɓalli. Don waccan shari'ar gama gari, ainihin kariya daga ragowar ƙafar da ke sake amfani da asusun da aka gama gamawa shine NOT wannan Saitin — shine madaidaicin tsayin daka a sama ( `rateLimitedUntil` ɗin haɗin yana nan gaba) haɗe tare da wannan mai gadin yana murkushe `transientRateLimitedProviders` don gazawar (duba "tsarin mataki biyu" da sharhin lambar akan reshen `isAgentrouterConnectionQuotaScope` a cikin `targetExhaustion.ts` hagu): tare da wannan Set-`open-sse/services/combo.ts:1005-1013` `combo.ts` `allowRateLimitedConnection` ) yayi NOT kick in ga sauran ƙafafu na mai bayarwa, don haka zaɓaɓɓen zaɓi na `rateLimitedUntil` tace (`src/sse/services/auth.ts:1238`) ana girmama shi akai-akai kuma sauran ƙafar ko dai ta ɗauki wani nau'i na daban, `:2734-2738` har yanzu ba ya cancanta ko kuma ya gaza ba tare da samun takaddun shaida ba — ba zai tilasta hanyarsa ta komawa kan haɗin yanar gizon wannan reshe ya huce kawai.

### Tsarin matakai biyu: sake bayyana matsayi, sannan rarrabawa

Sake bayyana matsayi (`upstreamStatusRestatement.ts`) da ƙa’idojin rarraba mai
badawa (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) rajista ne daban-daban waɗanda dukkansu ke amfani da
ID na mai badawa da alamomin rubutu a matsayin maɓalli, amma suna aiki a wurare
daban kuma suna da manufofi daban: sake bayyana matsayi yana sake rubuta
matsayin HTTP da wuri a cikin `chatCore.ts`; ƙa’idojin rarrabawa kuma suna
zaɓar `reason` na fallback da kuma kulle `scope`
(`model` / `provider` / `connection`) a cikin `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Ƙa’idojin rarrabawa suna ganin cikakken **rubutun** kuskure ne kawai (wanda ake
buƙata domin daidaita alamomin jiki kamar `额度不足`) ga masu bada da aka jera
a cikin jerin izinin `FULL_TEXT_RULE_PROVIDERS` a
`providerErrorRules.ts` — a yanzu `"agentrouter"` kaɗai ne. Ga kowane sauran
mai bada da ke cikin **kundin ginannun masu bada**, `checkFallbackError` yana
miƙa wa `getProviderErrorRuleMatch` tsarin kuskuren ne kawai
(`{code, type}`), wanda ya isa ga ƙa’idojin da suka dogara da taken HTTP/matsayi/
lambar, amma ba ya ganin alamomin rubutun jikin amsa.
Mai taimako `resolveRuleMatchBody()` ne ke yin wannan zaɓin: cikakken rubutun
kuskure ga masu bada da aka ba su izini, tsarin kuskuren kuwa ga sauran.
Ƙara mai bada **ginanne** zuwa `FULL_TEXT_RULE_PROVIDERS` wani zaɓi ne bayyananne
na kowane mai bada — an samar da shi ne domin hanyar tsoho ga kowane mai bada
da ba ya cikin jerin ta kasance ba tare da wani canjin byte-ba-byte ba.

`scope` na ƙa’ida (`model` / `provider` / `connection`) wani zaɓi ne dabam da
`FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` yana fallasa shi ne kawai a
matsayin `fallbackResult.ruleScope`, kuma masu amfani na ƙasa suna mutunta shi
a matsayin wani abu da ya wuce lakabin bayani ne kawai ga masu bada da ke cikin
jerin izinin `HONORS_RULE_LOCK_SCOPE_PROVIDERS` a wannan fayil ɗin (ta hanyar
`honorsRuleLockScope()` — a yau `"agentrouter"` kaɗai ne). Duba "Kurakuran
quota da aka sake bayyana" a sama domin ganin abin da daidaitawar
`scope: "connection"` ke yi a zahiri da zarar mai bada yana cikin wannan jerin
izinin.

**#11104 — ƙa’idojin da mai aiki ya ayyana suna tsallake jerin izini biyu.** Mai
aiki na iya ayyana ƙa’ida ta mai bada guda a lokacin aiki ta
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) ba tare
da gyara wannan fayil ɗin ba. Kulle ƙa’idar mai aiki a bayan
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — jerin izini da
aka tsara domin kare halayen **tsoffin** ƙa’idojin kundin ginannun masu bada —
zai sa tsarin saitunan ya zama mara amfani ga kowane mai bada sai waɗanda aka
riga aka jera a can, domin ayyana ƙa’idar da kanta zaɓin mai aiki ne bayyananne.
`resolveRuleMatchBody()` da `honorsRuleLockScope()` dukansu suna fara dubawa
`hasOperatorRuleForProvider()`: mai bada da ke da ƙa’idar mai aiki yana samun
danyen rubutun kuskure kuma ana mutunta `scope` ɗin da ya ayyana, ba tare da
la’akari da ko yana cikin ɗaya daga cikin jerin izinin ba.

**Ƙa’idojin da mai aiki ya ayyana** (`OperatorProviderErrorRule`): kowace ƙa’ida
tana da `status` na zaɓi da `match` na zaɓi (ƙaramin ɓangaren rubutu ne da ba
ya kula da manya da ƙananan haruffa a cikin rubutun kuskure, ba RegExp ba, don
haka ba zai iya jawo ReDoS ba), kuma dole ne ta sa aƙalla ɗaya daga cikinsu.
Idan an sa duka biyun, ana haɗa su da AND; filin da aka bari babu komai yana
dacewa da komai, don haka `{match: "insufficient_quota"}` zai dace da kowane
matsayi da ke ɗauke da wannan lambar. Ƙa’idar farko da ta dace ce ake amfani
da ita. `cooldownMs` yana karɓar har zuwa kwanaki 30; jimillar ƙa’idoji ba ta
wuce 50 ba.

**Tsoffin saitunan da ke rufe dukkan lamura** (`settings.providerErrorDefaults`, ana kunna shi da zaɓi, ana saita shi ta
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
inda `cooldownMs` yake daga minti 1 zuwa kwanaki 30. Tsoho yana aiki ne kawai idan babu ƙa’idar operator kuma babu ƙa’idar kundin da aka gina a ciki da ta dace, kuma kawai ga kurakuran 402, 403, 408,
429 da 5xx. Kurakuran tsarin buƙata (400, 404, 409, 413, 422) da kuma
401 marasa ƙarin bayani suna ci gaba da amfani da nasu tsarin sarrafawa. Idan babu bayyanannen
`reason`, ana samo dalilin daga matsayin, kamar yadda `classifyError` ke yi. Bayyana tsoho yana ƙirga a matsayin
ƙa’idar operator ga `hasOperatorRuleForProvider()`, saboda haka ana mutunta `scope` ɗinsa (tsoho
`"connection"`). Lokacin jiran aiki na ainihi na tsoho shi ne mafi tsawo tsakanin
`cooldownMs` ɗinsa da alamar sake gwadawa ta mai samarwa (`Retry-After`,
`x-ratelimit-reset` ko alamar sake saiti a cikin jiki, wato irin alamar da engine
ke mutuntawa idan an kunna saitin connection-cooldown mai suna "use upstream retry hints"),
saboda haka tsoho na iya tsawaita gajeriyar alamar mai samarwa amma ba zai taɓa
rage ainihin lokacin sake saiti ba. Bayyananniyar ƙa’idar operator tana riƙe da ainihin
`cooldownMs` ɗinta. Babu ƙa’ida ko tsoho da zai tsallake
masu kariyar connection-cooldown a `markAccountUnavailable`: ba a taɓa rage
lokacin jiran aiki mai aiki wanda ya fi tsawo ba, kuma ba a taɓa sauya matsayi na ƙarshe ba. Masu gano
rubutu na cikin tsarin da ke gudana tun da wuri a `checkFallbackError` (credits sun ƙare,
iyakar yau da kullum, an kashe account) har yanzu suna da fifiko ga jimlolinsu na musamman.

**Sanannen gibi — `providerRuleRegistry` ba a taɓa tuntuba don HTTP 400 ba.**
Reshen `BAD_REQUEST` na `checkFallbackError` yana rarraba matsayin 400 gaba ɗaya
ta amfani da jerin tsarin nasa (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, da sauransu a `accountFallback.ts`) kuma yana dawowa kafin a kai ga
reshen `configuredRule`/`getProviderErrorRuleMatch` da ke sama.
Ƙa’idar kundin da aka gina a ciki (ko ƙa’idar operator) mai
`status: 400` tana da ingantaccen tsarin rubutu amma ba za ta taɓa aiki ba. Babu wata ƙa’ida da ke nufin 400 a yau,
don haka babu abin da ya shafi samarwa — amma ƙa’idar 400 ta gaba tana buƙatar a fara taɓa wannan
reshe, wanda ya fi girman canji fiye da ƙara ƙa’ida kawai (zai
sake rarraba 400 ga kowane provider da ya riga ya dogara da halayen jerin tsarin)
kuma baya cikin iyakar ƙara ƙa’ida ga provider guda.

### Ƙara sabuwar ƙofar sadarwa da ke bayyana ƙimar quota ba daidai ba

1. Yi rijistar tsararrun ƙa’ida guda ɗaya a
   `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Ka kiyaye `textMarkers`
   na musamman ga provider; kada a taɓa sake amfani da jimlolin Turanci na gama-gari waɗanda ke cin karo da
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Idan ana so, yi rijistar ƙa’idojin rarrabawa a
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) don zaɓar
   madaidaicin iyakar kullewa (`connection` ga quota na duk account, `model` ga kurakuran
   da suka shafi model guda). Wannan matakin yana aiki ne kawai a samarwa ga
   providers waɗanda ƙa’idojinsu ke buƙatar cikakken rubutun kuskure (alamomin jiki): ƙara
   id ɗin provider zuwa `FULL_TEXT_RULE_PROVIDERS` a fayil ɗin nan — in ba haka ba
   `checkFallbackError` yana miƙa wa ƙa’idar kuskuren tsari kawai
   `{code, type}` kuma ƙa’idar rubutun jiki ba za ta taɓa dacewa da zirga-zirgar gaske ba.
   Ƙa’idojin da ke dacewa ne kawai ta `status`/`headers` (kamar na Opencode ko
   Minimax) ba sa buƙatar wannan izini. A wani ɓangaren kuma, idan ƙa’idar ta ayyana
   `scope: "connection"` kuma manufar ita ce ainihin lokacin jiran aiki na duk connection
   tare da tsallake haɗin buƙata ɗaya (ba lakabin bayani kawai ba), ƙara id ɗin provider zuwa
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` a fayil ɗin nan — wannan ne ke sarrafa
   amfani irin na `isAgentrouterConnectionQuotaScope()` a `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) da
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); idan ba a yi hakan ba, `scope`
   har yanzu yana gudana ta `fallbackResult.ruleScope` amma babu abin da ke aiki da shi.
3. Ƙara gwaje-gwajen unit da suka yi kama da
   `tests/unit/upstream-status-restatement.test.ts`
   da `tests/unit/agentrouter-error-rules.test.ts` (ciki har da masu tabbatar da cewa ba na dindindin ba ne / ba `creditsExhausted` ba ne, kuma — idan provider ɗin yana buƙatar jerin izini — gwajin da ke tabbatar da cewa `resolveRuleMatchBody()` yana dawo da cikakken rubutu ne kawai ga wannan provider).

Ba a buƙatar wani canji a `chatCore.ts`, `classifyError`, ko combo.

#### Kulle-bucketed (#10880)

Ana kula da masu bayarwa a cikin `EGRESS_BUCKETED_LOCK_PROVIDERS` (iyalin buɗaɗɗen code) azaman bucketed IP na sama (matakin buɗe lambar kyauta an bucketed IP-bucketed, ba asusu-bucketed — duba #9611): a status-429 classified `quota_exhausted`** ko** `rate_limit_exceeded` yana kwantar da duk wani haɗin dangi da aka ba da izini wanda sanannen egress IP na ƙarshe yayi daidai da haɗin da baiyi nasara ba, kafin jujjuyawar ta gwada su — gujewa kiran N-1 da ba a samu ba (siffa ɗaya da #10460/#10525). An haɗa `rate_limit_exceeded` da gangan: akan hanyar `markAccountUnavailable` ƙayyadaddun ƙa'idodin buɗe code ba su taɓa daidaitawa ba (babu headers/body da aka miƙa wa `checkFallbackError`, buɗe lambar ba a cikin `FULL_TEXT_RULE_PROVIDERS` ba), don haka 429 wanda jikinsa ke ɗauke da rubutun ƙididdiga ("iyakar amfani da wata-wata ya kai") an rarraba `quota_exhausted` ta hanyar keɓaɓɓen rubutu, faɗuwar `accountFallback.ts` 1 kafin `status_429` (`buildSubscriptionQuotaFallback`) Ya taɓa kai — yayin da 429 mara rubutu mara ƙima (ƙayyadaddun ƙimar ƙima) yana rarraba ta tsarin `status_429` azaman `rate_limit_exceeded` kuma har yanzu yana kwantar da dangin IP. Ga ma'aikacin da aka ba da izini iyakar adadin bucketed IP shine sigina iri ɗaya da keɓaɓɓen keɓaɓɓen keɓaɓɓen. Iyakoki na gaskiya:

- **Mafi kyawun ƙoƙari** : Kulle yana warware `egress_ip` na ƙarshe na haɗin haɗin gwiwa daga `proxy_logs` (taga 24h, aiki tare, babu cache). Cache mai sanyi (egress IP bai taɓa bincika ba) ko babu jere → haɗin da ya gaza har yanzu yana sanyaya ta reshe (an yi rikodin kamar yau), kawai babu ɗan'uwa da ke kulle.
- **Kada a taɓa ƙarewa** : sanyin shine taga mai sabuntawa (`testStatus: "unavailable"`); Jihar dindindin ba ta taɓa samun siginar matakin-IP. haɗin `disableCooling` sun tsallake reshe gaba ɗaya.
- **Makulli canje-canje ga ƙwaƙƙwaran ƙira don dangin da aka ba da izini** : wannan canjin yanayi ne, ba kawai ingantawa da 'yan uwa ba. opencode shine mai bada `passthroughModels`, don haka kafin wannan reshe 429 ya samar da kulle-kulle kowane-MODEL; yanzu yana samar da haɗin gwiwa cooldown — ciki har da ma'aikacin da ke gudanar da haɗin gwiwa guda ɗaya ba tare da ɗan'uwa ba kwata-kwata. Wannan shine girman girman tebur ɗin ƙa'idar buɗe code ta riga ta bayyana daidai (`scope: "connection"`, `providerErrorRules.ts`), ba a taɓa girmama shi ba har yanzu saboda buɗe lambar ba ta cikin `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Reshen yana rubuta sanyin haɗin haɗin + `backoffLevel` da kansa, yana misalta reshen wakilin mai haɗawa, kuma yana mayar da — toshe kowane samfuri kuma hanyar da ke ƙasa ba ta taɓa kaiwa ba.
- **Combo hada** : kamar wakilin wakilin reshe, da gangan ikon yin watsi da `persistUnavailableState`/`isCombo` downgrade mai kira mai haɗawa ya shafi 429. Kulle kowane nau'i ba nau'i mai rauni ba ne na wannan yanki, ba daidai ba ne naúrar: bai ce kome ba game da gajiyar IP, don haka jujjuyawar haduwa za ta ci gaba da kona kira mai garanti ga kowane ɗan'uwa.
- **Amincin 'yan uwa** : ɗan'uwan da ya rigaya ya ƙare (banned/credits_exhausted) ko kuma ya riga ya kasance cikin dogon sanyi ba a taɓa sake rubutawa ba.
- **Jerin izini na musamman** : faɗaɗa `EGRESS_BUCKETED_LOCK_PROVIDERS` yanke shawara ce bayyananne; babu na'ura mai ba da hanya tsakanin hanyoyin sadarwa ( #10334/#10419). Tambayar 'yan'uwa tana ɗaure wannan lissafin izinin maimakon maimaita shi azaman SQL na zahiri, don haka faɗaɗa shi yana zama canjin layi ɗaya.
- **Juyawa IP Egress, duka kwatance** : Tagar dubawa (24h) ya fi faɗin egress-IP cache TTL (minti 5), don haka " IP sanannen ƙarshe" shine tarihi, ba halin yanzu ba. Idan wakili na haɗi ya juya a cikin taga mai iya kullewa** miss** IP na gaskiya da aka raba ( IP da aka rubuta shi ne sabon, wanda ba a gama gamawa ba) — kuma a ma'ana yana iya** a sanyaye dan uwan da ya juya ya tafi** daga gajiyar IP. Shari'a ta biyu ta biya kuɗin ɗan'uwan ɗan'uwa ɗaya taga sanyi; Dukansu an yarda da mafi kyawun iyakoki na binciken tushen tarihi.
- **Farashin** : sikanin `proxy_logs` guda biyu masu iyaka (tace-taga ta hanyar `idx_pl_timestamp`), kawai a mitar 429. Babu sabon fihirisar (hijira 134 YAGNI). An auna akan kwafin DB zirga-zirga na gaske na matsakaicin girman; babban misali mai girma yana riƙe da adadin layuka daidai gwargwado a cikin taga iri ɗaya.

---

## Wasu Fasalolin Juriya

- **22 dabarun sarrafa hanya** (fififi, ma'auni, zagaye-robin, mahallin-relay, cika-farko, p2c, bazuwar, mafi ƙarancin amfani, ingantaccen farashi, sake saiti-sane [AUTO-COMBO.md](../routing/AUTO-COMBO.md) sake saiti-taga, ƙarewa-farko, ɗakin kai, ƙididdiga-nauyin, m-bazuwar, auto, lkgp, mahallin-gyara, ingantaccen cache, — zvline, fusion)
- **Sake saiti-sanarwa kwatance** (v3.8.0) — tana ba da fifikon haɗin kai ta lokacin sake saitin keɓaɓɓu.
- **Lalacewar yanayin bango** — buƙatun Responses API da ke wucewa ta Ƙarshen Taɗi ya rasa `background: true` kuma ya gama aiki tare, tare da faɗakarwa a cikin log ɗin. Masu samarwa da ke amfani da Responses API kai tsaye ba su goyi bayan sa ba tukuna: duba [Shirya matsala](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Gano iyakacin kayan aiki mai ƙarfi** — yana mayar da baya ga masu samarwa lokacin da iyakokin kayan aiki suka buga.
- **Komawar gaggawa** — sarrafawa ta `OMNIROUTE_EMERGENCY_FALLBACK`; masu aiki zasu iya soke shi daga shafin Tutoci ba tare da sake farawa ba. Makasudin haduwa da bincike mai sarrafa kansa (gwajin asusun dashboard, gwajin rayuwa mai rai, kimantawa) ba za su taɓa ɗauka ba, don haka gwaji yana ba da rahoton kuskuren asusun da aka gwada.

---

## Lokacin da ita kanta OmniRoute ba za a iya kaiwa ba

Mai watsewar da'ira, sanyin haɗin haɗi, da kulle ƙirar ƙira duk suna gudana cikin ƙofar. Idan abokin ciniki ba zai iya isa bakin ƙofa ba, yana samun kuskuren haɗi. OmniRoute ba zai iya shiga wannan gazawar ba. Abokin ciniki ya yanke shawarar ko zai sake gwadawa da wane saƙo zai nuna.

OmniRoute yana kasawa da sauri kuma yana jigilar kaya babu faɗuwar gefen abokin ciniki ta atomatik. Aika buƙatun kai tsaye zuwa ga mai bayarwa yayin da ƙofa ta ƙare zai tsallake kasafin kuɗi, mahimman manufofi, titin tsaro da buƙatun rajistan ayyukan, kuma zai yi lissafin asusun mai bada na mai amfani ba tare da sanarwa ba. Don amfani da abokin ciniki ba tare da OmniRoute ba, canza shi a sarari:

- `omniroute config disconnect claude` (ko `codex`) yana nuna abokin ciniki zuwa ga mai bada nasa. Yana aiki tare da ƙofa ya tsaya: yana gyara fayil ɗin daidaitawar abokin ciniki kawai kuma yana sake amfani da madadin a cikin `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ko `codex`) yana nuna abokin ciniki baya zuwa OmniRoute tare da saitunan da aka ajiye yayin da aka haɗa shi.

- `GET /api/health` yana duba rayuwa ba tare da tantancewa ba.
- `GET /api/health/ping` yana bincika shirye-shiryen, gami da ko bayanan bayanan sun amsa.
- `GET /api/monitoring/health` yana ba da ingantattun masu kira cikakken bayanin lafiya.
- `omniroute launch <tool>` bincika `/api/monitoring/health` kafin fara abokin ciniki. Yana iya fara ƙofar gida ta atomatik. Tare da `--no-start`, ƙofar da ba za a iya kaiwa ba yana haifar da `GatewayUnreachable` da lambar fita `69`.

Don cire haɗin abokin ciniki daga OmniRoute, bi [Maimaita tsarin abokin ciniki](../guides/UNINSTALL.md#revert-client-configuration).

---

## Warware Kurakurai

- Combo mai nauyi (weighted) tana amsa da `503 all_targets_cooling_down` (an saita `Retry-After`, `diagnostics.excluded` yana lissafa kowace target tare da `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → an saita pool kuma an haɗa ta, kawai an keɓe kowace target saboda mai ƙidayar lokacin juriya; gargaɗin `[COMBO] Weighted selection: every target excluded before dispatch — …` yana ambaton dalilai da sakan da suka rage. `404 no_executable_targets` daga wannan combo yana nufin babu mai ƙidayar lokacin juriya da ya shiga (babu abin aiki, ko kowace account ta kasa binciken samuwa). An gina shi a `open-sse/services/combo/pinRecovery.ts` daga keɓewar da aka tattara a `targetResolution.ts`.
- An tsallake duk maɓallan provider ɗaya → duba duka yanayin mai yanke da'ira KUMA `rateLimitedUntil`/`testStatus` na kowace haɗi.
- An keɓe provider har abada bayan tagar reset → lamba tana karanta `state` kai tsaye maimakon `getStatus()`/`canExecute()`.
- Maɓalli ɗaya ya kasa, sauran ya kamata su yi aiki → fi amfani da cooldown na haɗi maimakon mai yanke da'ira.
- Model ɗaya kawai ya kasa → fi amfani da lockout na model maimakon cooldown na haɗi.
- Yanayin ya kamata ya warke da kansa amma bai yi ba → duba ko akwai timestamp na nan gaba + hanyar karantawa da ke sabunta yanayin da ya ƙare. Yanayin dindindin yana buƙatar canji da hannu.

---

## Tabbatar da rashin samun samfurin

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` yana kashe ta tsohuwa kuma ana iya kunna shi ba tare da sake kunnawa ba. Ya shafi ci gaba, hanyoyin haɗin OpenAI mai maɓalli guda ɗaya da haɗin kai masu jituwa tare da tabbataccen taɗi-cimmala ko Ƙarshen Amsoshi. HTTP 404 bayyananne dole ne ya gano ainihin ƙirar da aka aika zuwa sama. Buƙatun masu zaman kansu guda biyu a cikin sa'o'i 24 sun tabbatar da rashi na wannan haɗin, bita, ƙarshen ƙarshen da samfuri. Tabbatarwa ya ƙare kwanaki 30 bayan kallo na biyu. Amsa mai nasara da aka yarda da ita don irin wannan yanki yana share shi, kuma canje-canjen shaidar ko ƙarshen ƙarshen yana ba haɗin da aka sabunta sabon bita. Har yanzu bincike na iya duba samfurin, kuma gazawar su ba ta da gudummawa ga tabbatarwa.

Keɓewa ya tsallake tabbataccen manufa kuma har yanzu yana iya zaɓar wani haɗin kai ko haɗin kai. Idan babu makasudin da ya rage ya cancanci saboda tabbatar da rashi, taɗi kai tsaye zai dawo `404 model_not_found`. Ƙarshen ƙarshe ba zai taba samar da `Retry-After` mai fuskantar abokin ciniki ba. Ana gudanar da hangen nesa na katalogi da sanyi na yau da kullun daban.

<a id="runtime-state--agent-quick-reference"></a>

## Runtime state — agent mai sauri tunani

> An matsar da kai tsaye daga `AGENTS.md` → "Jihar Runtime Resilience" (PR #12743) don haka jagorar wakili ya tsaya ƙarƙashin kasafin mahallin 40k. Yana da maƙarƙashiya, ra'ayin wakili na sassan da ke sama; sassan da aka ƙidaya sun kasance cikakken bayani.

OmniRoute yana da alaƙa guda uku amma daban-daban hanyoyin gazawar wucin gadi. Kiyaye iyakokin su daban lokacin da za a gyara halayen tuƙi. Duba zanen [juriya mai Layer 3](../diagrams/exported/resilience-3layers.svg) (tushen: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) don taswirar kallo-kallo.

### Mai Bayar da Wuta

**Iyakar** : dukan mai bada, misali `glm`, `openai`, `anthropic`.

**Manufar** : daina aika zirga-zirga zuwa ga mai ba da sabis wanda ke raguwa akai-akai a matakin upstream/service, don haka mai ba da lafiya mara lafiya baya rage kowace buƙata.

**Aiwatarwa** :

- Core class: `src/shared/utils/circuitBreaker.ts`
- Taɗi gate/execution wayoyi: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtime status API: `src/app/api/monitoring/health/route.ts`
- Abubuwan da aka raba: `open-sse/services/accountFallback.ts`
- Teburin jiha mai dagewa: `domain_circuit_breakers`

**Jihohi** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: an ba da izinin zirga-zirga na yau da kullun.
- `DEGRADED`: ƙungiyar gargaɗin farko — gazawar ta ƙetare iyakar ƙasƙantar da kai amma ba tukuna ba tukuna; zirga-zirga har yanzu yana gudana, dashboards suna nuna gargaɗin. Gwajin haɗi mai inganci ko taga shiru ba tare da sabon gazawa ba yana mayar da shi zuwa `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` yana da taga).
- `OPEN`: an toshe mai bada sabis na ɗan lokaci; masu kira suna samun amsawa-buɗaɗɗen amsawa ko tsallakawa zuwa wata manufa.
- `HALF_OPEN`: sake saita lokaci ya wuce; ba da izinin buƙatun bincike. Nasara tana rufe mai karyawa, gazawar ta sake buɗewa.

**Default** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, cinyewa ta hanyar `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` a cikin `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` a cikin `src/sse/handlers/chatHelpers.ts`). Mai karyawar gabaɗaya mai bayarwa yana gudana akan `circuitBreakerThreshold` / `circuitBreakerReset`:

| Bayanan martaba | wulakantacce a | yana buɗewa a (`circuitBreakerThreshold`) | sake saita (`circuitBreakerReset`) |
| --------------- | -------------: | ----------------------------------------: | ---------------------------------: |
| OAuth           |            `5` |                                       `8` |                              `60s` |
| API key         |            `7` |                                      `12` |                              `30s` |

Profiler `local` (`2` gazawa / `15s`) shima yana cikin `PROVIDER_PROFILES`, amma ba a haɗa shi cikin mai karyawa: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) kawai yana karɓar `oauth` ko `apikey`, kuma `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ya dawo da ɗayan waɗannan biyun (masu samar da rajista ba su sami `apikey`).

`PROVIDER_PROFILES` kuma yana bayyana `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) da `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, inda ma'auni na gida ba su da tushe don wannan dalili kamar na sama: waɗannan suna da iko.** Ƙofar taga na ficewa daga Mai ba da Cooldown na duniya** (`PROVIDER_COOLDOWN_ENABLED`, tsoho a kashe) — shigarwa matakin mai bayarwa a cikin `open-sse/services/providerCooldownTracker.ts` kawai yana ƙididdigewa azaman sanyaya ne bayan gazawar `providerFailureThreshold` a cikin `providerFailureWindowMs`, sannan yayi sanyi don `providerCooldownMs`. Su ne NOT madaidaicin madaidaicin rayayyun — ba sa daidaita su da tsammanin halayen karya. Kowane tsoho yana da lalacewa ta hanyar `OMNIROUTE_PROVIDER_BREAKER_*` da `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; Madaidaicin tebur na lokaci-lokaci yana rayuwa a cikin `docs/architecture/RESILIENCE_GUIDE.md`.

Matsayin gazawar matakin mai bayarwa ne kawai ya kamata ya ɓata mai warwarewar:

```ts
(408, 500, 502, 503, 504);
```

Kar a tuntuɓi mai ba da sabis gabaɗaya don kurakuran account/key/model na yau da kullun kamar yawancin lamuran `401`, `403`, ko `429`. Waɗancan yawanci suna cikin yanayin sanyin haɗi ko kulle ƙirar ƙira. Mai ba da maɓalli na API na gaba ɗaya `403` yakamata a iya murmurewa sai dai idan an ƙirƙira shi azaman kuskuren provider/account na ƙarshe.

Mai karyawa yana amfani da farfadowar kasala, ba mai ƙidayar lokaci ba. Lokacin da `OPEN` ya ƙare, a karanta kamar `getStatus()`, `canExecute()`, da `getRetryAfterMs()` suna wartsakar da jihar zuwa `HALF_OPEN`, don haka dashboards da ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙwararrun qungiyoyin da masu ginawa da masu ginin gine-gine ba su ci gaba da keɓance ma'aikatan da suka ƙare ba har abada.

### Haɗin Cooldown

**Iyakar** : daya mai bayarwa connection/account/key.

**Manufar** : tsallake key/account mara kyau na ɗan lokaci yayin ba da damar sauran haɗin kai don mai bayarwa iri ɗaya don ci gaba da ba da buƙatun.

**Aiwatarwa** :

- Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Account selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Ƙimar sanyi: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Saituna: `src/lib/resilience/settings.ts`

Filaye masu mahimmanci akan haɗin kai:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Yayin zabar asusu, ana tsallake haɗin kai yayin:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns kuma malalaci ne: lokacin da `rateLimitedUntil` ta kasance a baya, haɗin zai sake cancanta. A nasarar amfani, `clearAccountError()` yana share `testStatus`, `rateLimitedUntil`, filayen kuskure, da `backoffLevel`.

Tsohuwar halayen kwantar da hankali:

- OAuth tushe cooldown: `5s`.
- API-key tushe sanyi: `3s`.
- API-key `429` yakamata ya fifita alamun sake gwadawa na sama (`Retry-After`, sake saiti na kan kai, ko rubutun sake saitin sake saiti) idan akwai.
- Rashin nasara mai maimaitawa yana amfani da koma baya mai ma'ana:

```ts
baseCooldownMs * 2 ** failureIndex;
```

The anti-thundering-garken garke yana hana gazawar lokaci guda akan haɗin gwiwa ɗaya daga maimaita sanyi ko ƙara sau biyu `backoffLevel`.

Jihohin tasha ba masu sanyi ba ne. `banned`, `expired` (wanda zai zama m kawai bayan N da aka sake gwadawa ta hanyar `EXPIRED_RETRY_MAX`), kuma `credits_exhausted` ana nufin ya kasance babu samuwa har sai credentials/settings ya canza ko mai aiki ya sake saita su. Kar a sake rubuta jihohin tasha tare da yanayin sanyi na wucin gadi.

### Kulle Model

**Iyakar** : mai bayarwa + haɗin + samfurin.

**Manufar** : guje wa kashe gabaɗayan haɗin kai lokacin da babu samfuri ɗaya kawai ko ke da iyaka ga wannan haɗin.

Misalai:

- Masu ba da kewayon ƙididdiga na kowane samfuri suna dawo da `429`.
- Masu samar da gida suna dawo da `404` don ƙira ɗaya da ya ɓace.
- Fassara takamammen mai ba da izini mode/model kamar zaɓaɓɓun hanyoyin Grok.

Makullin ƙirar yana rayuwa a cikin `open-sse/services/accountFallback.ts` kuma yana barin haɗin guda ɗaya ya ci gaba da hidimar wasu ƙira.

### Jagorar gyara kuskure

- Idan an tsallake duk maɓallan mai bayarwa, duba yanayin mai ba da izini da kowane haɗin `rateLimitedUntil`/`testStatus`.
- Idan mai bada ya bayyana na dindindin bayan taga sake saiti, duba ko lambar tana karanta raw `state` maimakon amfani da `getStatus()`/`canExecute()`.
- Idan maɓallin mai bada ɗaya ya gaza amma wasu yakamata suyi aiki, gwammaci sanyin haɗi akan mai warwarewar mai badawa.
- Idan samfurin ɗaya kawai ya gaza, fi son kulle ƙirar akan sanyin haɗi.
- Idan jihar ta kamata ta murmure da kanta, yakamata ta sami lokacin timestamp/reset na gaba da kuma hanyar karantawa wanda ke sabunta yanayin ƙarewa. Matsayi na dindindin yana buƙatar takaddun shaidar hannu ko daidaita canje-canje.

---

## Gane Yatsun TLS & Boye-boye

An rubuta boye-boyen musamman na kowace mai samarwa (JA3/JA4, CCH, ɓoyewa) a daban — duba `docs/security/STEALTH_GUIDE.md` (git; ba a haɗa shi cikin `/docs` ba).

---

## Gwajin juriya (Phase 8 · Block C)

Bayan gwaje-gwajen gida na manufofin juriya, gwaje-gwaje uku suna gwada lokacin gudanarwa a ƙarƙashin ainihin yanayin matsin lamba/gazawa (duka haɗin kai/dare — babu ɗaya da ke toshe PRs):

| Gwaji       | Abin da yake yi                                                                                                                                                                                                                  | Gudu                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Chaos       | Node na fake-upstream yana shigar da ainihin jinkiri/sake saiti/cikar lokaci/503; yana tabbatar da cewa mai yanke zagaye yana buɗewa/murmurewa kuma `checkFallbackError` yana rarraba 503 a matsayin fallback mai iya murmurewa. | `RUN_CHAOS_INT=1 npm run test:chaos`  |
| Heap-growth | Streams kusan 500 ga kowane `createSSEStream` a ƙarƙashin `--expose-gc`; yana gaza idan heap ya girma bisa iyakar (kariyar OOM #3069).                                                                                           | `npm run test:heap`                   |
| k6 soak     | Nauyi mai ɗorewa a kan `/api/monitoring/health`; ƙimar ƙarshe na p95/kuskure.                                                                                                                                                    | `k6 run tests/load/k6-soak.js` (dare) |

Wanda `.github/workflows/nightly-resilience.yml` ke tsarawa (cron + dispatch). A cikin tsohon `test:integration`, chaos da heap suna tsallake kansu (ba tare da `RUN_CHAOS_INT`/`--expose-gc` ba).

---

## Duba Ma

- [Jagorar Gine-gine](./ARCHITECTURE.md) — Tsarin gine-ginen tsari da na ciki
- [Jagorar Mai Amfani](../guides/USER_GUIDE.md) — Masu samarwa, haɗe-haɗe, haɗin CLI
- [Injin Auto-Combo](../routing/AUTO-COMBO.md) — Ƙimar abubuwa 16, fakitin yanayi
