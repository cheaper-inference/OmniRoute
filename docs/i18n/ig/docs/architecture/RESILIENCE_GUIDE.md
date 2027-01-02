# Resilience Guide (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute nwere usoro nkwụghachi azụ atọ dị iche iche. Nke ọ bụla nwere oke na ebumnuche dị iche. Debe ha iche mgbe ị na-emezigharị omume ntụgharị.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Isi mmalite: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard ụzọ maka mgbanwe ngbanwe.** Mwepu nnabata na-atụgharị mkpụrụ sitere na gburugburu — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — na-enye naanị _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Otu boolean nọgidere na `resilienceSettings` (Dashboard →** Ntọala → Resilience** / `PATCH /api/resilience`, echekwara na `key_value`) meriri uru env: normalization (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) na-edobe boolean echekwara mgbe ọ bụla ọ dị. Ịtọlite ụdị env var ka `true` na mbugharị ebe dashboard echekwara `false` ya mere ọ dịghị agbanwe ihe ọ bụla — tụgharịa ngbanwe ahụ.** Ntọala → Resilience** (ma ọ bụ kpochapụ ubi echekwara) kama.

## 1. Onye na-agbaji sekit

**Oke:** ndị na-eweta ya niile (dịka, `glm`, `openai`, `anthropic`).

**Ebumnuche:** kwụsị iziga okporo ụzọ gaa na onye na-eweta nke na-adaghachi ugboro ugboro na ọkwa upstream/service.

**Mmejuputa:**

- Isi klas: `src/shared/utils/circuitBreaker.ts`
- Wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Ọnọdụ API: `GET /api/monitoring/health`
- Tọgharia API: `POST /api/resilience/reset`
- Mpempe akwụkwọ: `open-sse/services/accountFallback.ts`
- okpokoro DB : `domain_circuit_breakers`

**Steeti:**

- `CLOSED` — nkịtị okporo ụzọ kwere
- `DEGRADED` — okporo ụzọ ka anabatara, mana a na-enyocha ọdịda ndị na-eweta ọrụ dị elu; laghachi na `CLOSED` na ihe ịga nke ọma zuru oke, na ule njikọ ziri ezi, ma ọ bụ mgbe `OPEN` kachasị ogologo maka ụdị ọdịda ikpeazụ (uru `cooldownByKind` ya, ọzọ `resetTimeout`, × `maxBackoffMultiplier`, ọ dịkarịa ala otu cooldown) na-enweghị ọdịda ọhụrụ.
- onye na-eweta `OPEN` — egbochiri nwa oge; combo routing na-awụ ya
- `HALF_OPEN` — ntọgharị oge agafeela; anabata arịrịọ nyocha

**Ihe ndabara nwere ike ịhazi (`open-sse/config/constants.ts`, ekpughere na Dashboard → Settings → Resilience):**

| Klas      | Ewedara na | Na-emepe na | Tọgharịa oge nkwụsị |
| --------- | ---------- | ----------- | ------------------- |
| OAuth     | 5 ọdịda    | 8 ọdịda     | 60s                 |
| API-igodo | 7 ọdịda    | 12 ọdịda    | 30s                 |

`degradationThreshold` na-achịkwa mgbe onye na-eweta ya na-abanye `DEGRADED`; `failureThreshold` na-achịkwa mgbe ọ mepere ma mafe ya. `PROVIDER_PROFILES.local` (2 ọdịda / 15s) ka akọwara na `open-sse/config/constants.ts` mana** emebeghi wired ma** `getProviderCategory()` na-eweghachi naanị `oauth` ma ọ bụ `apikey`, yabụ ndị na-eweta mpaghara na-eji profaịlụ OAuth ma ọ bụ API-igodo.

**Koodu njem:** naanị ọkwa ọkwa `[408, 500, 502, 503, 504]`. Mee njem NOT maka njehie ọkwa ọkwa akaụntụ (ọtụtụ 401/403/429 — bụ nke jụrụ oyi ma ọ bụ mkpọchi).

**mgbake ume ume:** mgbe `OPEN` kubie ume, `getStatus()`, `canExecute()`, `getRetryAfterMs()` nweta ume ka ọ bụrụ `HALF_OPEN`. Otu ihe ahụ na-agụ (na ọdịda na-esote) rere ure `DEGRADED` stale laghachi na `CLOSED`. Enweghị ngụ oge ndabere achọrọ.

---

### Wepụ na-eweta zuru ụwa ọnụ Cooldown (ọnụ ụzọ windo)

Nke anọ,** Nwepu** oyi akwa (`PROVIDER_COOLDOWN_ENABLED`, ndabara** gbanyụọ** ) na-edobe a cross-arịrịọ ebe nchekwa nke ọdịda na-eweta na `open-sse/services/providerCooldownTracker.ts`, enyocha site combo target resolution mere consecutive combos Arịrịọ kwụsị re-eje ije a na-eweta na dị nnọọ dara. Ndenye ọkwa ndị na-eweta ihe na-asọpụrụ ọnụ ụzọ windo `PROVIDER_PROFILES` :

| Profaịlụ  | njem mgbe (`providerFailureThreshold`) | n'ime (`providerFailureWindowMs`) | dị jụụ maka (`providerCooldownMs`) |
| --------- | -------------------------------------: | --------------------------------: | ---------------------------------: |
| OAuth     |                                   `10` |                           `15min` |                             `5min` |
| igodo API |                                   `15` |                           `30min` |                            `10min` |

N'okpuru ọnụ ụzọ onye na-eweta ya dị** ọ bụghị** weere jụrụ oyi; ihe ịga nke ọma na-ekpochapụ windo. Ndenye ọkwa njikọ (`provider:connectionId`) na-edebe `minRetryCooldownMs → maxRetryCooldownMs` nhụsianya azụ kama. Mgbanwe: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. nche mgbagha: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Njikọ dị jụụ

**Oke:** otu onye na-enye connection/account/key.

**Ebumnuche:** mafee otu igodo ọjọọ ebe njikọ ndị ọzọ maka otu onye na-eweta na-eje ozi.

**Mmejuputa:**

- Mark adịghị: `src/sse/services/auth.ts::markAccountUnavailable()`
- Nhọrọ: `getProviderCredentials*` n'otu faịlụ
- Calc jụrụ oyi: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ntọala: `src/lib/resilience/settings.ts`

**Ubi kwa njikọ:**

- `rateLimitedUntil` — timestamp ruo mgbe nju oyi ga-agwụ
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponential backoff counter

**Ntugharị ndapụta:**

- ukwu OAuth : 5s
- Isi igodo API: 3s
- API-igodo 429: na-ahọrọ ederede ntọgharị `Retry-After` /reset headers/parseable elu
- azụ: `baseCooldownMs * 2 ** failureIndex`

**Onye na-eweta ya nwaa oge igbu oge.** Ibe nkọwa nke ndị na-eweta nwere a** Gbalịa igbu oge** họrọ (Na akpaaka, 15s ruo 1h). Ọ na-echekwa `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, site na `PATCH /api/resilience`). Mgbe njehie oke oke na-ebughị ihe nleba anya nnwagharị mgbago elu, uru ahụ na-edochi azụ azụ agbatịgoro maka onye na-eweta ya wee tọgharịa `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Ọdịmma maka njehie nwere oke oke, nke kachasị elu: mgbago mgbago mgbagharị ọzọ, emesia njikọ ọ bụla `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, wee nwaa onye na-eweta ya nwughari oge, wee env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, wee laghachi azụ azụ. Akpaaka na-ewepụ ogige ahụ. Ọ na-emetụta naanị oke-oke ihe kpatara ya, ọ dịghị mgbe ọ ga-akwụsị.

**Ime ụlọ `Retry-After` kwa onye na-eweta ya.** Nhọrọ `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (integer, 1-2592000, `PATCH /api/resilience`, efu na ndabara) na-egbochi NEW n'ime echere na-abịa site n'elu `Retry-After` nkụnye eji isi mee: connection/model cooldown na `checkFallbackError()`, nchere nke ime na-agụ site na mgbasa ozi na ụzọ njehie na-abụghị nkwanye (`internalRetryAfterMs`), igodo-ahụ ike kwụsịtụrụ jụụ na ntụgharị Codex. Ọ na-ekpebi n'ime profaịlụ dị irè dị ka `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Iwu:

- Naanị echere echere ka echekwara ntọala ahụ ka etinyere; cooldowns echekwara na-agwụ n'oge mbụ ha.
- Site na ntọala ụlọ, a na-agụ `Retry-After` nke ọma: sekọnd zuru oke ma ọ bụ ụbọchị HTTP n'ọdịnihu. `60junk`, `-1`, `0`, `1.5` na ụbọchị agwụla, yana `X-RateLimit-Reset` ziri ezi ka na-emetụta ya na oge izizi ya (anaghị ekpuchi ya).
- Iwu doro anya jụrụ oyi, kwa ụbọchị (TPD), ụzọ oke izu na nke nnọkọ, ihe nrịbama anụ ahụ/`RetryInfo` na nkwughachi ọnụ ụzọ sịntetik na-edobe njedebe nke ha.
- `Retry-After` ezigara ndị ahịa anaghị ekpuchi ya site na ntọala a, yana ma ọ bụ na-enweghị uru, na mgbasa ozi na njehie na-abụghị nke mgbasa ozi: ọ na-anọ dị ka elu zitere ya, n'okpuru naanị `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Onye na-eweta na-enweghị uru na-edobe omume gara aga kpọmkwem. Enweghị ọkọlọtọ njirimara.

**Onye nche igwe mgbochi egbe:** na-egbochi ọdịda n'otu oge site n'ịgbasa oke oyi ma ọ bụ na-abawanye `backoffLevel` ugboro abụọ.

**Concurrency-oke 429 adịghị arịgoro n'ọkwa azụ azụ.** A `429` nke ahụ ya na-akọ oke concurrency ("ọtụtụ arịrịọ otu oge", "oke nkwekọrịta", "oke arịrịọ myirịta", GLM `并发数过高`) pụtara na akaụntụ ahụ dị mma mana ọ nọ n'ọrụ. `checkFallbackError()` na-eweghachite ihe kpatara `concurrency_limited`: daa na njikọ na-esote ugbu a, mee ka nke a dị jụụ maka `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) edoziri ma ọ bụ ihe mgbago mgbago ọzọ, mee ka `backoffLevel` gbanwee, wee tọọ `skipProviderBreaker`. Otu oke nhata doro anya ka na-emeri, yabụ ahụ nke dabara na ụkpụrụ oke na-anọ na mkpebi oke oke. Nchọpụta: `looksLikeConcurrencyLimit()` na `src/shared/utils/classify429.ts`; ikpe: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` onye na-agbaji) adịghị agbanwe agbanwe ma na-agụ `rate_limit` maka ahụ ndị a.

**Ụlọ ahịa ọdịnaya iyi anaghị ajụ akaụntụ ahụ.** Mgbe onye na-ahụ maka nchekwa ọdịnaya (`open-sse/utils/streamHandler.ts`) na-ahapụ na iyi nke ezipụghị mmepụta ihe nlereanya n'oge, `markAccountUnavailable()` na-edekọ njehie na njikọ ahụ mana ọ naghị edozi ya: ụlọ ahịa ahụ bụ nke arịrịọ ahụ, ọtụtụ mgbe ogologo echiche na-atụgharị na-enweghị mmepụta ma. Ndị na-arụ ọrụ nwere ike jiri `resilienceSettings.streamStallCooldown.enabled` banye ( `false` ndabara).

**Ịbanye mgbama latency maka nhọrọ akaụntụ `p2c`.** Mgbalị ọ bụla ezigara na-edekọ oge ya-na-nke mbụ-byte na nsonaazụ kwa njikọ (na kwa njikọ + nlereanya) na windo na-atụgharị ebe nchekwa: ihe nlele 20 ikpeazụ n'ime nkeji 15 (`open-sse/services/connectionLatencyTracker.ts`, dekọrọ site na `safeLogEvents()` na `src/sse/handlers/chatHelpers.ts`). Mgbe `resilienceSettings.p2cLatency.weight` dị n'elu `0` (nso 0-20, ndabara `0` = kwụsịrị), `compareP2CConnections()` na `src/sse/services/auth.ts` na-agbakwụnye ruo `weight` ntụaka nye onye ọ bụla n'ime ụzọ abụọ ahụ. Ọkara nke na-abịa site na latency dị ka oke na onye na-azọ ọkwa ngwa ngwa (okpukpu abụọ na-eji nwayọọ na-ewe ọkara zuru ezu) na ọkara site na ọnụego njehie ntụgharị. Okwu a na-emetụta naanị mgbe ndị na-eme ntuli aka abụọ nwere opekata mpe 3, ya mere, anaghị akwụ ụgwọ akaụntụ ọhụrụ, na uko ụlọ ya na-anọ n'okpuru ntaramahụhụ oke oke na oke ike gwụrụ. Iwu ahụ pụtara akaụntụ na-adịghị ngwa ngwa na-emeri njikọ megide nke a na-anwalebeghị, yabụ onye a na-anwalebeghị agaghị enweta nlele mbụ ya. `p2cLatency.oneSidedFloorMs` (oke 0-600000, ndabara `0` = kwụsịrị) na-abanye na ntụnyere otu akụkụ: mgbe naanị otu onye nyocha nwere ihe nlele 3, ọ na-ewe ntaramahụhụ latency ma ọ bụrụ na nkezi TTFB ya dị n'elu ala, tụọ ya n'ala (ugboro abụọ n'ala na-ewe ọkara zuru ezu), gbakwunyere njehie-ọnụego ọkara. A naghị ata onye a na-ekpebeghị ikpe ntaramahụhụ. Ọ naghị agbakwunye sekit nke ya: a ka na-edozi akaụntụ ndị na-ada ada site na oyi oyi, mkpọchi na ọkwa nkwụsị. Tọọ ya na `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, ma ọ bụ `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` iji gbakwunye ala nwere otu akụkụ.

**Oghere echiche na-amalitegharị mmefu ego ụlọ ahịa ọdịnaya.** Ihe nlere anya nwere ike iche maka nkeji nkeji tupu akara ngosi mbụ a na-ahụ anya: Claude iyi `thinking_delta` okpokolo agba nke ederede echiche ha nwere ike ịbụ ihe efu, na iyi Responses API na-atụgharị otu ihe na-atụgharị uche na nke ọzọ. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) na-amata okpokolo agba ndị a, onye nche na-amalitegharị mmefu ego ya na nke ọ bụla kama ịkagbu ntụgharị. Ha ka na-abụghị ihe nlereanya mmepụta, ya mere, ntụgharị nke na-agwụ na iche echiche naanị ka a na-akọ dị ka ihe efu, na ntụgharị na-akwụsị iche echiche na na-eziga naanị obi iti ka na-ejegharị na nche.

fremu `reasoningContentEvent` ọnụọgụ abụọ nke Kiro nwere mbinye aka na-adịghị efu na-echekwa ọrụ ntụgharị uche a site n'aka onye mmebe dịka `reasoning_content` delta efu. Ebugharịghị mbinye aka. Metadata, okpokolo agba ezughị ezu na mbinye aka efu anaghị amalitegharị mmefu ego ọdịnaya; Oge nkwụsị ọrụ nke nọọrọ onwe ya yana ịkagbu ndị ahịa ka na-adịkwa (`open-sse/executors/kiro/reasoning.ts`).

**Steeti ọdụ (NOT cooldowns):**

- `banned` — setịpụrụ site na nchọta isiokwu amachibidoro / mmachibido iwu akaụntụ (lee [BAN_DETECTION](../security/BAN_DETECTION.md) ). Ọjụjụ arịrịọ ọ bụla nke elu (`request_rejected`, eg Anthropic OAuth 403 "Achọghị arịrịọ") edobeghi ya: a na-agụ ha n'otu njikọ na ihe nlereanya wee wepụ ihe nlereanya ahụ site na ntụgharị na oyi oyi na-eto eto nke etinyere na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), ma ọ bụ mee ka njikọ ahụ dị jụụ ma ọ bụrụ na amaghị ihe nlereanya — `open-sse/services/requestRejectedStreak.ts`
- `expired` (ntụgharị gaa n'ọnụ ọnụ ka emechiri emechi — `EXPIRED_RETRY_MAX = 3` nwere azụ azụ — ya mere njehie OAuth na-agafe agafe nwere ike gwọọ onwe ya tupu ewepụ akaụntụ ahụ kpamkpam)
- `credits_exhausted`

Ndị a na-adịgide ruo mgbe nzere gbanwere ma ọ bụ onye ọrụ tọgharịa ha. Edeghachila steeti ọnụ nwere ọnọdụ nkwụsịtụ na-adịru nwa oge.

**mgbake ume ume:** mgbe `rateLimitedUntil` gafere, njikọ ga-erukwa ọzọ. Na iji ihe ịga nke ọma, `clearAccountError()` na-ehichapụ mpaghara njehie niile.

### Nwepu jụrụ oyi n'otu-njikọ (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` na-eme ka njikọ na-agbanwe agbanwe site na ọdịda ọ bụla na-adịru nwa oge. A ka na-edekọ njehie ahụ (`lastError`, `errorCode`), mana:

- jụrụ oyi na-aga n'ihu anaghị adagide: `buildMergedConnectionUpdate()` na `src/lib/db/providers.ts` na-adaba `rateLimitedUntil` n'ọdịnihu, `testStatus` na-agafe agafe (`unavailable` / `rate_limited`) na `backoffLevel` site na `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), onye edemede ọ bụla mepụtara ha; `setConnectionRateLimitUntil()` bụ enweghị-op;
- na-eme ka ọkọlọtọ na-ekpochapụ ihe na-adịgide adịgide, na `clearCoolingForOptedOutConnections()` na-ekpochapụ ahịrị ndị dị otú ahụ na mmalite;
- Mkpọchi ihe nlereanya (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex nwa (codex/spark) cooldowns, ihe mgbawa sekit na-ejikọta, ihe nrụbama n'otu n'otu cooldown tracker, ihe ndekọ semaphore ngọngọ na ọnụego-oke njikwa elu na-akwụsịtụ ihe niile na-agụ `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Steeti ọdụ (`banned`, `expired`, `credits_exhausted`, `deactivated`) ka na-ewepụ njikọ ahụ, ya mere Claude "block extra usage" na-eji nchekwa (`lastErrorSource: "extra_usage"`), nke bụ amụma onye ọrụ kama ịjụ oyi. Usoro ndị na-enye ndị na-eweta ihe (nkesa sekit nke na-eweta, windo jụrụ oyi na-eweta) adịghị emetụta ya.

### Mgbidi ojiji Claude OAuth : ụzọ obere ụzọ + ntọgharị oge-oke

**Oke:** otu njikọ ndenye aha Claude (OAuth). Njirimara abụọ a bụ** Nwepu kwa njikọ** (Dezie njikọ → Claude ngalaba → `lowPriorityMode` / `autoLimitReset` na `providerSpecificData`, ma ndabara kwụsịrị) na mirror Claude Code's `/low-priority` na `/limit-reset` iwu (nkwekọrịta waya weghaara na Claude Code 2.1.263).

**Mmejuputa:**

- Nhazi nzaghachi + igwe steeti: `open-sse/services/claudeLowPriority.ts`
- Tọgharia onye ahịa status/claim : `open-sse/services/claudeLimitReset.ts`
- nko onye mmebe (ngwunye nkụnye eji isi mee + otu akaụntụ-nwale): `open-sse/executors/base.ts::execute()`
- Mwepu nkwụsi ike: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Mkpali:** mgbidi ojiji nke awa 5 — a `429` nke isi ya na-ebu `anthropic-ratelimit-unified-status: rejected` na, mgbe akaụntụ ahụ ruru eru, `anthropic-ratelimit-unified-slow-offer: treatment`. Ọ dịghị ihe e zigara tupu mgbidi mbụ ahụ 429; a gbawara 429 na-enweghị otu nkụnye eji isi mee na-aga n'ụzọ nkịtị cooldown ụzọ.

**Ụzọ obere ụzọ** (`lowPriorityMode`):

- N'elu mgbidi 429 onye ọrụ ahụ na-anabata onyinye ahụ wee maliteghachi ozugbo** otu** akaụntụ na `anthropic-usage-limit: slow`; Ụzọ ahụ na-arụ ọrụ ruo mgbe ọkwa `anthropic-ratelimit-unified-reset` (amara + 60s) na arịrịọ ọ bụla dị na windo ahụ na-ebu nkụnye eji isi mee. 429 a kpọchiri akpọchi anaghị erute `handleChatCore`, yabụ njikọ ahụ bụ** ọ bụghị** tinye na cooldown na ọ dịghị atụgharịrị pụọ.
- `anthropic-ratelimit-unified-slow-status` na nzaghachi ndị ọzọ: `active` / `not_needed` debe ụzọ ahụ; `slot_busy` (429) ma ọ bụ `529` chere `anthropic-ratelimit-unified-slow-retry-after` nkesa (20s ndabara, mpịakọta 5-600s, ± 30% jitter) wee nwaa, nke `anthropic-ratelimit-unified-slow-max-wait` gbara ya (nkeji 20 ndabara, mwekota 1 min – 6 h) — gafere na ụzọ ahụ kwụsịrị na nkwụsị nkwụsị nkeji nkeji iri. A na-echekwa nchere ahụ site na ihe fọdụrụ na oge mmalite mmalite nke arịrịọ ahụ (`resolveFetchStartTimeout`, 10 min na ndabara) na-ewepu oke 5 s: na-enweghị okpu ahụ, nkeji 20 ndabara ga-adị ndụ karịa arịrịọ ahụ, a ga-ewepụkwa ụra n'etiti ichere, na-ekpuchi `TimeoutError` kama + `max_wait` dị mma.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-window rollover, ma ọ bụ `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (nke na-ejedebe ya dị ka `extra_usage` na ọkwa ọ bụla, ebe ọ bụ na overage akwụ ụgwọ ugbu a na-ekpuchi mgbidi) mechie ụzọ ahụ; nzaghachi wee na-aga n'ụzọ oyi nkịtị. a na-echeta `budget_exhausted` ruo mgbe nrụpụta mmefu ego ekwuputara ( ụbọchị ≤ 8).
- Nlele mgbidi ahụ na-aga n'ihu n'ime nnwale intra-400 nke onye mmebe ahụ mere (ntụgharị ọnọdụ, thinking/effort clamps, param auto-learn), ya mere mgbidi 429 nke naanị n'elu otu n'ime ihe ndị ahụ ka na-egbochi kama iru n'ụzọ jụrụ oyi.
- Steeti nọ na ebe nchekwa maka njikọ ọ bụla (mbidogharị na-efu otu mgbidi 429 ọzọ iji nabata ọzọ).

**Ntọgharị oge-oke** (`autoLimitReset`, nwara n'ihu ụzọ mgbe ha abụọ nọ):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ngọngọ; mgbe `arm: "reset"` na `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` nwere `{ "program": "juniper_tide" }` (nhazi UUID sitere na `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → a na-anwalegharị arịrịọ ahụ na ọsọ zuru oke (ọ naghị eji nkụnye eji isi mee nwayọ). `already_used` / `not_offered` memoise `next_available_at` (ndabara otu izu); ọdịda ọ bụla na-eweghachi nkeji iri na ise. Ntọgharị ahụ bụ otu ugboro n'izu ma ka na-adabere na njedebe izu.

Ndị nche mgbagha: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Tinyegharịa ntọala ụlọ akụ na-akpaghị aka

**Oke:** njikọ Codex na Claude (OAuth).** Ịbanye** : agbanyụrụ ntọala `bankedResetAutoApply` yana na ọnọdụ `dry-run` na ndabara (Ntọala → AI → ntọgharị ụlọ akụ na-akpaghị aka).

**Ebumnuche:** na-emefu resets bank n'onwe ha mgbe akaụntụ dara mgbidi ojiji, kama ichere onye ọrụ ka ọ pịa "Napụta" na ibe oke ndị na-enye.

| Ụdị kredit (`creditTypes`) | Ihe agbapụtara                            | Ebe ọ na-agba ọsọ                                           |
| -------------------------- | ----------------------------------------- | ----------------------------------------------------------- |
| `codexCredits`             | Codex kredit                              | ọrụ ndabere, ọ bụla 60 s                                    |
| `claudeCredits`            | Onyinye banked Claude (kredit `GRANT` )   | ọrụ ndabere, ọ bụla 60 s                                    |
| `claudeSessionReset`       | Ntọgharị oke nnọkọ izu izu Claude (n'elu) | ụzọ arịrịọ, site n'otu amụma ahụ ka ntụgharị akaụntụ ọ bụla |

**Mmejuputa:**

- Mkpebi dị ọcha (otu iwu edobere maka ụzọ abụọ): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Ọrụ ndabere: `src/lib/services/bankedResetAutoApply.ts` (malitere na `src/instrumentation-node.ts`)
- Ọnụ ụzọ arịrịọ Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, edebanye aha site na `setClaudeLimitResetPolicy()` na `open-sse/services/claudeLimitReset.ts`
- Akụkọ ihe mere eme, okpu na webhook: `src/lib/usage/bankedResetAudit.ts`
- History API: `GET /api/settings/banked-reset-auto/history?limit=50` (management auth)

**Usoro mkpebi** (Iwu nke mbụ na-ada ada bụ ihe e dekọrọ):

1. Agbanyụọ, ụdị kredit agbanyụrụ, ma ọ bụ akaụntụ agbasaghị (`accountScope` `all` / `selected` gbakwunyere maapụ `connections` otu akaụntụ).
2. Na mpụga usoro UTC nhọrọ (`startHourUtc` > `endHourUtc` gafere etiti abalị).
3. Okpu n'ime awa 24 gara aga: `maxPerAccountPerDay` (1), `maxPerDay` (3), na `minSpacingMinutes` (30) n'etiti mgbapụta abụọ ọ bụla.
4. Mkpalite: windo `session` ma ọ bụ `weekly` nwere mgbidi (gụọ site na `getQuotaWindowStatus().reachedThreshold`, ọ bụghị `isAccountQuotaExhausted()`, nke na-akọ naanị akaụntụ na windo ọ bụla ejiri), ma ọ bụ kredit na-agwụ n'ime `expiringCreditHours` (24) na akaụntụ ejirila `expiringCreditMinUsedPercent` (50).
5. Nchekwa nrụpụta eke eke: wụpụ mgbe windo elekere 5 nwere mgbidi tụgharịrị n'ime `sessionResetGuardMinutes` (90), ma ọ bụ windo nwere mgbidi kwa izu n'ime `weeklyResetGuardHours` (12).
6. Ala kwa izu: kwugharịa nrụpụta elekere 5 mgbe ihe fọdụrụ kwa izu dị n'okpuru `weeklyFloorPercent` (10).
7. ụdị `last-resort` : kwupụ ebe akaụntụ ọzọ na-n'obosara nke otu onye na-eweta nwere opekata mpe `poolHeadroomPercent` (10) hapụrụ na windo abụọ ahụ. kredit na-agwụ ike na-akpalite nke a.
8. `dry-run` dekọtara ahịrị wee gbapụta ihe ọ bụla; `last-resort` na `eager` gbaputa.

Data oke na-efu efu anaghị emeghe mgbapụta: oge ntọgharị amabeghị ma ọ bụ mwụda ojiji kwa izu.

**tọgharịa oge Claude :** na njirimara kwụsịrị, ma ọ bụ `claudeSessionReset` kwụsịrị, ihe ngbanwe nke akaụntụ `autoLimitReset` ọ bụla na-ekpebi kpọmkwem dịka ọ dị na mbụ. Na ha abụọ na-aga n'ihu, njirimara ahụ na-edochi mkpagharị akaụntụ ọ bụla: akaụntụ dị n'ime ya nwere ike ịzọrọ naanị mgbe amụma na-enye ya ohere, na na `dry-run` mode ọ dịghị ihe ọ bụla e mere.

**Nchekwa:** ọrụ ahụ na-agbapụta n'ọtụtụ kredit kwa akara, kpebie tupu edepụta kredit (akaụntụ a wụsara anaghị edepụta), na-eji igodo idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, wee kwado akaụntụ maka 1 h mgbe ndepụta dara ada ma ọ bụ mgbapụta. A na-edepụta ihe mgbapụta ọ bụla, ọdịda na akọrọ-agba ọsọ na `audit_log` (`action: "bankedReset.redeem"`, enweghị akara ngosi ma ọ bụ kredit ids); A na-agụ okpu ndị ahụ site na ahịrị ndị ahụ, ya mere ha na-adị ndụ malitegharịa. Mgbapụta ndị gara nke ọma na-agbakwa `provider.reset_redeemed` webhook.

Ndị nche mgbagha: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Mmekọrịta oge (#7274)

**Oke:** otu nnọkọ ndị ahịa (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` nkụnye eji isi mee ) etinyere na otu njikọ, maka** nke ọ bụla** onye na-eweta.

**Ebumnuche:** debe onye nnọchi anya ọtụtụ ntụgharị (Claude Code, onye enyemaka, ndị nnọchi anya omenala) n'otu akaụntụ ahụ n'ofe arịrịọ, na-ebelata mfu ọnọdụ ndekọ akaụntụ yana 429s mmalite oyi ugboro ugboro na ndị na-enye nwere steeti nnọkọ otu akaụntụ.

**Mmejuputa:**

- mkpebi TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Ntụ ọhụrụ: `fill-first`, `priority` na `cost-optimized` tụnye nnọkọ ọhụrụ na akaụntụ mbụ tozuru oke n'usoro dị mkpa (ịwụpụ akaụntụ na okpu concurrency ha), yabụ ihe ndị dị ala na-ebute ọdịda-nanị. `expiry-first` na `expiryFirstOrder: "deadline"` tụnye ya na akaụntụ nke oke resets mbụ. Atụmatụ akaụntụ nke ọzọ, yana `expiry-first` n'usoro `rate` nke ndabara, tụnye ya na akaụntụ nke ejirila na nso nso a (`startsNewSessionsOnLru()`).
- Mwepụta nkụnye eji isi mee (ọgwụ, onye ọ bụla na-eweta): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tebụl pin na-adịgide adịgide: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Ntọala: `sessionAffinityTtlMs` ( TTL zuru ụwa ọnụ na ms, `0` gbanyụọ) — `src/lib/db/settings.ts`. Akpọgharịrị aha ya site na Codex-only `codexSessionAffinityTtlMs` site na mbugharị `124_generic_session_affinity_ttl.sql`, nke na-ebufe Codex TTL ọ bụla ahaziri mbụ dị ka ndabara ọhụrụ.

Tupu #7274, `resolveSessionAffinityTtlMs()` hard-bailed to `0` maka onye ọ bụla na-eweta ma e wezụga `codex`, yabụ ntọala TTL (na ndị isi nnọkọ) enweghị mmetụta ọ bụla n'ebe ọ bụla ọzọ n'agbanyeghị na usoro pinning na ntinye nkụnye eji isi mee bụrịrị onye na-eweta-agnostic. Ndozi wepụrụ n'oge-nlọghachi; TTL na-emetụta ugbu a n'otu n'otu nye ndị na-eweta ya ozugbo edobere n'ụwa niile karịa `0`.

A naghị ebugharị ndị isi okwu atọ a na-enwe mmekọrịta n'elu — ndị na-arụ ọrụ na-ewulite nkụnye eji isi mee nke ha site na ọkọ kama ịgafe nkụnye ndị ahịa, yabụ nke a na-anọ naanị id mmekọrịta.

### Ọdịda mgbe a kagburu nzere nzere (`revokedCredentialFailover`)

**Oke:** otu arịrịọ ndị ahịa (arịrịọ ọ bụla nke arịrịọ combo na-ekerịta ya). Ịbanye; anọghị ma ọ bụ `any-account` na-edobe ndabara ọdịda.

**Ebumnuche:** mgbe akaụntụ zara ya na nbibi-klas 401 (`token_invalidated`, `token_revoked`, akara ume ọhụrụ jụrụ, akaụntụ emechiri emechi), rawụta ndabara na-emegharị arịrịọ ahụ na akaụntụ ọzọ. Maka oche OAuth na-ekekọrịta otu oghere ọrụ elu (dịka ọmụmaatụ ọtụtụ oche ChatGPT Business/Team ), nke na-emegharị mkparịta ụka malitere n'oche a kagburu na oche nwanne nke otu ebe ọrụ. Ndị na-arụ ọrụ ga-akara 401 ahụ elu nwere ike igbochi ma ọ bụ gbanyụọ ọdịda ahụ.

- Ntọala: `revokedCredentialFailover: { mode, providers }` — `mode` bụ `any-account` (ndabara), `other-workspace` (ịhapụ akaụntụ na otu `providerSpecificData.workspaceId`, uru Codex na-eziga dị ka `chatgpt-account-id`) ma ọ bụ `none` (ọ dịghị akaụntụ ọzọ nke onye na-eweta; onye ahịa na-enweta 401). `providers` na-akagbu `mode` maka id onye na-eweta ya. Atụmatụ: `src/shared/validation/settingsSchemas.ts`; mkpebi: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Mmanye: `src/sse/handlers/chat/revokedCredentialFailover.ts` (nchịkọta ọkwa na ihe nchekwa arịrịọ), etinyere n'ime `handleSingleModelChat` na `src/sse/handlers/chat.ts`. A na-eji `revoked_credential_failover_blocked` zaa ngwakọta ebumnuche nke mgbochi ndị nche na mpaghara, koodu nwere oke arịrịọ, yabụ na akaụntụ nke ọ na-akpọtụbeghị agaghị ajụ oyi.
- Naanị mgbanwe ọdịda nke arịrịọ na-agbanwe. Akaụntụ a wepụrụ ka na-eji `markAccountUnavailable` akara na ụzọ ume ọhụrụ dị ka ọ dị na mbụ, a na-emerịrị arịrịọ emechara. A naghị emeso akaụntụ na-enweghị oghere ọrụ dị ka nkekọrịta; jiri `none` mgbe nke ahụ na-anabata oke.

Onye nche mgbagha: `tests/unit/revoked-credential-failover.test.ts`.

### Mgbazinye njikọ nnọkọ nnọkọ jikwaa naanị

**Oke:** otu HTTP client/session na-arụsi ọrụ ike nwere otu njikọ OmniRoute tozuru oke.

**Ebumnuche:** na-enye nwe njikọ pụrụ iche na-adịgide adịgide maka ndị ahịa chọrọ ngere ụzọ siri ike gafee arịrịọ. Nke a dị iche na nnọkọ nnọkọ, nke bụ mmasị na-aga n'ihu dị nro: ụgwọ mgbazinye pụrụ iche na-anọgide na-adị ndụ ndụ na SQLite, na-eme ka onye nwe ya na-arụ ọrụ zuru ụwa ọnụ na njikọ dị iche iche na-arụ ọrụ, ma na-ajụ ọgbọ ochie tupu izipu onye na-eweta ya.

Njirimara bụ Nwepu kwa igodo API. Igodo ejirila ga-enwerịrị oghere `lease:exclusive` yana ndepụta `allowedConnections` na-adịghị efu. Onye ahịa HTTP ọ bụla nwere ike iji njedebe njedebe ndụ; enweghị aha onye ahịa, onye nnọchite ọrụ, onye na-eweta, usoro OAuth, ma ọ bụ ihe nlereanya achọrọ. Mgbazinye ụlọ ahụ nwere njikọ, ọ bụghị ihe nlereanya, yabụ mgbanwe nlereanya na-ejigide njikọ ahụ ebe njikọ ahụ ka tozuru oke. Ụdị nkịtị, oke, ahụike, nkwụsịtụ, na iwu ndepụta inye ohere ka nwere ikike ma nwee ike ịtụgharị otu ọgbọ gaa na njikọ ọzọ tozuru oke n'efu.

okirikiri ndụ bụ `POST /api/v1/session-leases` nwere omume JSON `acquire`, `renew`, na `release`. Arịrịọ ntinye aka jisiri ike na-egosi uru `X-OmniRoute-Lease-Owner` na-adịghị ahụkebe yana kpọmkwem `X-OmniRoute-Lease-Generation`. Onye nwe ya na-eji `vlo_` sochiri mkpụrụedemede 43 base64url; naanị SHA-256 hash ya ka a na-echekwa. Ngwongwo izipu ikpeazụ ọ bụla na-ejikọkwa API igodo ID na njikọ ID na-arụ ọrụ. A na-ewepụ ndị nkụnye eji isi mee ihe n'akwụkwọ ndekọ aha, echekwabara arịrịọ snapshots, yana ndị nkụnye eji isi mee elu.

Ọ bụrụ na ịnya ụgbọ ala nwere ndị tozuru etozu jikwaa mana onye ọ bụla nwere onwe ya bụ onye mgbazinye mba ofesi na-arụ ọrụ, OmniRoute na-eweghachi HTTP `429`, koodu mgbazinye-ike-adịghị adị, steeti echere maka ikike, yana `Retry-After` oke ewepụtara site na njedebe izizi. Ntozu efu efu abụghị esemokwu ịgbazinye ego ma na-edobe semantics njehie ụzọ dị ugbu a.

Usoro ndị metụtara ya ka dị iche:

- Ịnọ n'otu oge OAuth bụ usoro-nkesa dị nro nke mpaghara maka akaụntụ OAuth.
- Semaphores akaụntụ na-enye ikike arịrịọ-concurrency ma kwụsị mgbe arịrịọ gwụchara.
- Mgbazinye oge a na-achịkwa nke ọma bụ nwe okirikiri ndụ na-adịgide adịgide yana ngere ọgbọ.

---

## 3. Mkpọchi Model

**Oke:** njikọ provider + connection + model.

**Oke isi dabere na status:** status dara ada na-ekpebi igodo nke lockout ga-ede
na (`resolveLockoutScope()` dị na `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — mgbaàmà quota ma ọ bụ ikike — kpọchie **ezinụlọ quota**:
  maka codex, oke `codex` / `spark` niile (model `gpt-5*` niile nke
  connection ahụ), maka providers ndị ọzọ `getQuotaScopedModelForProvider()`.
- `404` na-akpọchie model efu (`getModelLockKey()` na-eme ka ọ bụrụ `not_found`).
- Status ọ bụla ọzọ — ọdịda njem/server nke `5xx` na `502` nke OmniRoute
  mepụtara n'onwe ya site na nkwenye ịdị mma — na-akpọchie naanị tuple
  provider/connection/model **kpọmkwem**. Stream ọjọọ n'otu model abụghị ihe akaebe
  gbasara quota account; tupu iwu a, otu nzaghachi efu na
  `codex/gpt-5.6-luna` na-ewepụ model `gpt-5*` niile nke connection ahụ na routing
  ruo nkeji 2–30 (na-arịwanye elu), ebe quota ya anaghị emetụta.
- Nhọrọ `scope` nke caller nyere n'ụzọ doro anya na-emeri mgbe niile (Antigravity na-enye `"exact"`).

**Ebumnuche:** zere ịkwụsị connection dum mgbe naanị otu model adịghị ma ọ bụ quota ya nwere oke.

**Ihe atụ:**

- Providers nwere quota kwa-model na-alọghachi na 429
- Local providers na-alọghachi na 404 maka model na-adịghị
- Ọdịda ikike kpọmkwem nke provider maka mode/model (dịka, modes Grok)

**Mmejuputa:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard Cooldown Model (v3.8.0)

UI: Ntọala → Cooldown Model (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Ọ na-edepụta lockout ndị na-arụ ọrụ yana: provider, connection, model, ihe kpatara ya, expiresAt. Ndị na-ahụ maka ọrụ nwere ike iji kaadị ahụ mee ka model rụọ ọrụ ọzọ n'aka.

**REST API:**

- `GET /api/resilience/model-cooldowns` — depụta lockout ndị na-arụ ọrụ
- `DELETE /api/resilience/model-cooldowns` — mee ka ọ rụọ ọrụ ọzọ n'aka. Ahụ: `{provider, connection, model}`. Nyocha ikike: management.

### Onye Njikwa Cooldown

UI: Nlekota → Onye Njikwa Cooldown (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Otu peeji maka connection ọ bụla na-adịghịzi na routing n'ihi ihe nwa oge, kama
imeghe peeji provider ọ bụla n'otu n'otu. Ọ na-edepụta cooldown connection, lockout
model na ọnọdụ ikpeazụ, na-ekpochapụ ha kwa connection, maka nhọrọ, ma ọ bụ maka
connections niile nke provider, ma dezie iwu cooldown ndị a na-ejikarị eme mgbanwe:
`streamStallCooldown.enabled` na cooldown isi `connectionCooldown` maka OAuth / API-key
yana usoro backoff kacha elu (a na-echekwa ha site na
`PATCH /api/resilience`). A na-edepụta ọnọdụ ikpeazụ (`banned`, `expired`, `credits_exhausted`)
mana ọ dịghị mgbe a na-ekpochapụ ha ebe a.

Kaadị **Iwu cooldown njehie** dị n'otu peeji ahụ na-edezi iwu njehie onye ọrụ
(`settings.providerErrorRules`) na ndabara catch-all kwa-provider
(`settings.providerErrorDefaults`) site na `PATCH /api/settings` — lee "Iwu ndị onye ọrụ
kwupụtara" n'okpuru §7 maka otu ha si dakọrịta. Ogologo oge bụ Default (enweghị cooldown
doro anya), nkeji 30, awa 1, awa 5, awa 24, ma ọ bụ nke omenala site na nkeji 1 ruo
43,200 (ụbọchị 30).

**REST API** (`src/lib/resilience/cooldownManager.ts`, nyocha ikike: management):

- `GET /api/resilience/cooldowns[?provider=]` — connections nwere status, cooldown fọdụrụ,
  ọkwa backoff, ụdị njehie ikpeazụ na lockout model (enweghị nzere)
- `POST /api/resilience/cooldowns` — ahụ `{connectionIds: string[]}` ma ọ bụ
  `{all: true, provider?}`; na-alọghachi `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI ntọala Lockout model + mgbake success-decay (v3.8.23)

Lockout model si n'omume hardcoded na-arụ ọrụ mgbe niile gaa n'ihe a pụrụ ịhazi
kpamkpam, nke a na-agbanye naanị mgbe achọrọ ya, yana kaadị ntọala nke ya na ụzọ
mgbake na-edozi onwe ya.

**Kaadị ntọala:** Ntọala → Lockout Model
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Nke a **dị iche** na `ModelCooldownsCard` dị naanị maka ịgụ nke dị n'elu (nke naanị
_na-edepụta_ lockout ndị na-arụ ọrụ) — kaadị ọhụrụ a _na-ahazi paramita_. Ndabara dị na
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Nchịkọta                | Ndabara                          | Ihe ọ pụtara                                                                |
| ----------------------- | -------------------------------- | --------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Mgbanwe isi — lockout model **agbanyụrụ na ndabara**.                       |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Status upstream ndị a na-agụ dịka ọdịda metụtara model.                     |
| `baseCooldownMs`        | `120_000` (120 s)                | Ogologo oge lockout mbụ maka ọdịda mbụ.                                     |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Oke cooldown a na-abawanye ruo.                                             |
| `maxBackoffSteps`       | `10`                             | Ọnụọgụ kachasị nke usoro mmụba exponential-backoff.                         |
| `useExponentialBackoff` | `true`                           | Ma ọdịda ugboro ugboro hà ga-eme ka cooldown na-abawanye n'ụzọ exponential. |

A na-echekwa ntọala site na store ntọala nkịtị ma na-akwado ha site na schema ntọala
resilience; kaadị ahụ na-egbochi `baseCooldownMs`/`maxCooldownMs`
(`maxCooldownMs ≥ baseCooldownMs`) na `maxBackoffSteps` ka ha ghara ịgafe oke.

**Mgbake success-decay:** mgbake abụghị naanị ka timer gwụ. Nzaghachi dị mma
na-ebelata ọnụ ọgụgụ ọdịda model ka model nke gbakere n'etiti oge ahụ kwụsị
ịbawanye lockout (ma kpochapụ ya) tupu timer ya agwụ. Mgbe combo target gara nke ọma,
`open-sse/services/combo.ts` na-akpọ `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), nke na-ekewa `failureCount` echekwara
n'ọkara (`Math.floor(failureCount / 2)`); mgbe ọ ruru `0`, a na-ehichapụ entry
lockout ahụ kpamkpam. Onye ibe ya `recordModelLockoutFailure()` na-abawanye ọnụ ọgụgụ
(ma na-abawanye cooldown) mgbe ọdịda mere n'ime windo mmụba. Success-decay a na-abịa
na mgbakwunye na expiry timer nkịtị — ụzọ ọ bụla n'ime ha nwere ike ime ka model
rụọ ọrụ ọzọ.

### Model Cooldown Cross-key (wepu-banye, gbanyụọ na ndabara)

**Oke:** onye na-eweta + nlereanya, gafee connection/key ọ bụla nke onye na-eweta ahụ.

**Ebumnuche:** kwụsị otu ọpụpụ na-agafe agafe site n'ịba ụba site na nha ọdọ mmiri igodo. Mgbe ọtụtụ igodo dị iche iche nke onye na-eweta na-aza otu ụdị na njehie nkesa na-agafe agafe, ịtụgharị site na igodo ndị fọdụrụ na-ere ọkụ ọ bụla n'otu ọdịda ahụ. Ozugbo onye nche na-eme njem, ọ na-eme ka ihe nlereanya ahụ dị jụụ na igodo ALL maka obere oge ka ọ na-aga n'ihu na-aga n'ihu na ụdị nwanne ma ọ bụ lekwasịrị anya ozugbo; ụdị ndị ọzọ na otu onye na-eweta na-anọru eruo eruo.

**Mmejuputa:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), nke e dekọrọ site na `markAccountUnavailable()` na `src/sse/services/auth.ts`, nke `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` gbara ajụjụ na `open-sse/services/accountFallback.ts`, wee kpochapụ site na `clearModelLock()`, `decayModelFailureCount()` (nzaghachi ahụike) na `clearAllModelLockouts()`. `scanTransientModelLock()` na combo cooldown onye inyeaka na-ekewa ihe kpatara `cross_key_model_cooldown` ka ọ na-adịru nwa oge maka nchere mkpirisi mkpirisi mkpirisi.

**Mgbanwe:**

- Gbanyụọ ọ gwụla ma `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` ( `false` ndabara).
- Njem naanị ka >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` ndabara)** iche** `connectionId` s daa otu `(provider, model)` nwere ọkwa ntozu n'ime `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` ndabara).
- Otu mkpịsị ugodi na-ada ugboro ugboro anaghị awụfu ya; mpio ọdịda ahụ na-atọgharị mgbe oyi oyi na-aga.
- a naghị agụ `429`, ọ bụrụgodị na e depụtara ya; naanị koodu 5xx na-agafe agafe ka anabatara ( `502,503,504` ndabara).
- Ogologo oge oyi bụ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` ndabara); expiry dị umengwụ, a na-egbutukwa failures/entries siri ike na ịgụ na ide, yana maapụ nwere oke ka steeti enweghị ike ịgbapụta ebe nchekwa.
- Nhọrọ onye na-eweta ihe nzacha: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (ids canonical nke kewapụrụ rikoma, wepụrụ = ndị na-eweta niile).

Onye nche mgbagha: `tests/unit/cross-key-model-cooldown.test.ts`.

**Ọnọdụ:** a na-ejide lockout **n'ime ebe nchekwa** (ọ bụ `Map`s nke
`ModelLockoutEntry` nke usoro ọ bụla nwere, nke ejiri
`provider:connectionId:model` kpọrọ aha, ebe a na-eji
`provider:connectionId:exact:model` akpọ aha lock ndị nwere oke kpọmkwem), a naghị echekwa ha
na DB — ha na-efunahụ mgbe a malitegharịrị usoro ahụ. A na-echekwa _ntọala_; _ọnọdụ_ lockout na-arụ ọrụ bụ nke na-adịru nwa oge.

---

## 4. Njikwa nkwekọrịta nke oke oke (v3.8.36)

Akaụntụ ndenye aha (GLM, MiniMax, wdg) na-anabatakarị naanị ~ 1-3 arịrịọ otu oge; gafere nke na-akpalite 429s na cooldowns. Nke a bụ nnukwu n'okpuru** oke-oke** (`qtSd/…`) combos, ebe ọtụtụ igodo API na-ekekọrịta otu akaụntụ elu. N'ígwé atọ na-eme ka idei mmiri ghara ikpuchi akaụntụ nkekọrịta.

### Okpu nkwekọrịta n'otu-njikọ (`max_concurrent`)

Njikọ ọ bụla na-enye ndị na-enye ọrụ nwere ike ikwupụta ụlọ elu `max_concurrent` (`provider_connections.max_concurrent`, setịpụrụ na modal njikọ / API / DB). Hapụ ya tọgbọrọ chakoo. Nke a bụ otu igodo na-ebugharị oyi akwa serialization dị n'okpuru — tọọ ya na ezigbo concurrency nke akaụntụ ahụ (dịka GLM ~ 1, MiniMax ~ 2).

N'ime ngwakọta nwere atụmatụ iwu, a na-agafe ebe ebumnuche nke njikọ ya niile dị na okpu ha ebe ebumnuche ọzọ nwere ike ime arịrịọ ahụ. Mgbe usoro enweghị aha njikọ, atụmatụ akaụntụ onye na-eweta na-ahọrọ n'etiti njikọ ndị ka nwere oghere. Mgbe enweghị onye nwere ike, ma ọ bụ mgbe ngwakọta nwere otu ebumnuche, nzọụkwụ na-akpọghị njikọ na-echere oghere. Nzọụkwụ na-akpọ njikọ ya, ma ọ bụ na atụmatụ ahụ gbasaa n'ime otu ebumnuche maka njikọ ọ bụla, anaghị echere ọ gwụla ma onye na-eweta ya nwere ahịrị akaụntụ nke ya: mgbe a na-amafe nzọụkwụ ọ bụla n'ụzọ dị otú a, azịza ya bụ `429 concurrency_limited`. Site na `queueDepth` n'elu `0` na ngwakọta, ụdị nzọụkwụ abụọ ahụ na-echere ruo `queueTimeoutMs` maka oghere tupu combo aga n'ihu.

### Okpu concurrency nke ọ bụla (`modelConcurrency`)

Njikọ nwekwara ike kwupụta kpọmkwem uko ụlọ concurrency nke ọ bụla n'ime maapụ `rateLimitOverrides` ya:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Tọọ ya na usoro njikọ (** Oke ọnụego gabigara okpu concurrency nke → kwa-ụdị** , otu `model=cap` kwa ahịrị) ma ọ bụ site na `PATCH /api/providers/[id]` nwere otu ụdị JSON. Nkọwapụta isi:

- **Njikọ-obosara vs ụdị-kpọmkwem:** `maxConcurrent` na-anọgide na-ekekọrịta njikọ-obosara uko ụlọ. Mgbe ha abụọ na-etinye, a na-enweta ọnụ ụzọ abụọ atomically n'otu ọnụ ụzọ ámá mejupụtara (`global → provider → account → model`); omume dị irè bụ oke ọdabara.
- **Kpọmkwem egwuregwu igodo nlereanya:** isi ihe bụ eriri ihe atụ ahụ gafere n'aka onye mmebe mgbe emechara mkpebi — na-abụkarị id upstream model id (`glm-5`), ọ bụghị n'akụkụ `provider/model` nke onye ahịa (`zai/glm-5` adabaghị `glm-5`). Uru bụ uko ụlọ a na-arịọ ọnụ ọgụgụ dị mma-integer.
- **Ahịrị n'ahịrị mpaghara, enweghị nchọpụta:** Arịrịọ ngafe kwụ n'ahịrị na mpaghara yana usoro mmụta queue/timeout dị ugbu a (ụdị mperi nnabata `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute anaghị achọpụta ma ọ bụ chepụta amụma elu — ọ na-amanye kpọmkwem uko ụlọ onye ọrụ ahazi. Ọnụ ụzọ ihe atụ juru eju anaghị eme ka onye na-eweta ya kwụsị ma ọ dịghị emepụta mkpọchi ihe nlereanya na-adịgide adịgide; omume 429/cooldown/fallback dị elu ka bụ njehie azụ azụ.
- **Njikọ n'otu oge, oke usoro:** okpu bụ maka njikọ nchekwa data ma jide ya na ebe nchekwa, yabụ njikọ abụọ na-eji otu igodo API elu anaghị ejikọta ibe ha.
- **Enweghị nhazi pụtara agbanweghị:** ịhapụ map ahụ (ma ọ bụ hapụ oghere dashboard ahụ efu) anaghị agbakwunye ọ nweghị ọnụ ụzọ ihe atụ. Nhazi ihe atụ na-ekwupụtaghị oke ndị na-eweta ihe ọ bụla:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Okpu arịrịọ maka njikọ kwa ụbọchị (`rpd`)

`rateLimitOverrides.rpd` kpuchiri arịrịọ nkata ole njikọ na-eziga kwa ụbọchị. Tọọ ya na usoro njikọ (** Oke ọnụego gafere → RPD** ) ma ọ bụ site na API; `0` ma ọ bụ oghere oghere pụtara enweghị okpu:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Tọgharia:** `rolling` (ndabere) na-agụ awa 24 ikpeazụ; `fixed` na-amalite ụbọchị ọhụrụ na `rpdResetTime` (UTC, ndabara `00:00`).
- **Ohere:** `rpdWindowHours` (1–24, ndabara 24) na-ebelata oge okpu na-ekpuchi. Ntugharị na-agụta ọtụtụ awa azụ. Ntụgharị windo nke ogologo ahụ site na `rpdResetTime` wee malite ebe ahụ kwa ụbọchị: `5` si `00:00` na-emegharị na 05, 10, 15, 20 na 00 h.
- **Ihe dị mkpa:** Mgbalị nkata ọ bụla enyere n'aka onye na-eweta ya, ndị dara ada yana ule dashboard gụnyere. Arịrịọ ndị kwụ n'ahịrị mpaghara jụrụ na-enyeghachi oghere ya.
- **Na okpu:** njikọ ahụ na-enweta `rate_limited_until` = nrụpụta ya ọzọ, arịrịọ ahụ na-aga na akaụntụ ọzọ ma ọ bụ ebumnuche ngwakọta. Na-enweghị nke fọdụrụ, onye ahịa na-enweta njehie oke-ọnụego. Ọ bụ ọjụjụ mpaghara: enweghị ọdịda ọdịda, enweghị mkpọchi ụdị.
- **Ịgbanwe okpu** na-ebuli nkwụsịtụ nke ochie dere ma debe ọnụ. A naghị eme ka ọ dị mkpụmkpụ ma ọ bụ bulite ogologo nkwụsịtụ ogologo nke onye na-eweta ya setịpụrụ.
- **Malitegharịa:** A na-edobe ọnụ ọgụgụ na `key_value` (namespace `rpdCounters`), nke edere n'ime sekọnd iri na ise na na nkwụsị.

### Arịrịọ nkekọrịta oke nsonazụ

Mgbe izipu oke-oke echere njikọ nke na-ekwupụta `max_concurrent` dị mma, a na-arịọ arịrịọ ahụ n'otu oge.** akaụntụ** A na-edobe usoro site na semaphore njikọ ọ bụla (key `qsconn:<connectionId>`): arịrịọ ngafe** chere na kwụ n'ahịrị** kama ikpuchi akaụntụ ahụ. Ọ bụ** ada-emeghe** — kwụ n'ahịrị ma ọ bụ nkwụsị oge na-aga na-enweghị oghere karịa ịjụ arịrịọ enwere ike izipu. Banye** Ntọala → Resilience → Quota-share kwa njikọ njikọ** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, ndabara na). Na-enweghị okpu `max_concurrent` omume adịghị agbanwe agbanwe.

> Ọnụ ụzọ ụzọ nke oke oke (`selectQuotaShareTarget`, DRR + P2C) bụ n'onwe ya na-emeghe ma ọ bụ naanị _deprioritizes_ njikọ njikọ — nwere otu ọdọ mmiri ọ nweghị ike ịgbachi nkịtị, yabụ semaphore a bụ ihe nwere iju mmiri ahụ n'ezie.

### Ngwakọta cooldown-marakwa ọzọ nwaa

Maka atụmatụ ọ bụla combo ma e wezụga gburugburu-robin, fusion na pipeline (mgbe enyere ya aka), arịrịọ nke ga-eme ka 429 dị jụụ maka SHORT na-agafe agafe na-echere ya ma weghachite ya kama iweghachi 429 — nke a na-ekpuchi Gemini-class TPM/RPM windows (~ 60s retry-mpe) na multi-modelos combing a multi-modelos. oke ihe nlere anya. Ejiri `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) n'ime** Ntọala → Resilience** ; `COMBO_COOLDOWN_WAIT_*` env vars tọọ ndabara ruo mgbe echekwara uru n'ebe ahụ. Ọ dịghị mgbe ọ na-eche na `quota_exhausted` (akpọchiri ruo etiti abalị) ma ọ bụ auth/not-found ihe kpatara ya. Site na usoro `comboTimeoutMs`, nchere nke na-enweghị ike imecha tupu oge ngwụcha ahụ anaghị ebido (#18998): ngwakọta na-aza ozugbo na nzaghachi ọnụ ya kama ịza `COMBO_TIMEOUT` 504.

Ebumnuche nke mkpọchi ya gwụchara mgbe ebumnuche dị nwayọ ka na-ajụ enweelarị onwe ya, yabụ, ngwakọta ahụ na-amalite mgbakwunye ọzọ ozugbo kama ichere nke dị nwayọ. Agba agba agba anaghị agụta na `maxAttempts`, mana oku ya na-agụ na `maxGlobalAttempts`. Ọ bụrụ na ọ daa, nchere ọzọ bụ maka ebumnuche ndị a ka kpọchiri mgbe ọ malitere, na nchere ahụ bara uru. Enweghị mgbakwunye mgbakwunye mgbe echereghị, ma ọ bụ mgbe `comboTimeoutMs` hapụrụ obere oge karịa agba ikpeazụ were.

Round-robin ka na-eji nchere a maka ntụgharị Codex nwa afọ etinyere na otu njikọ.

Ngwakọta nwere ike ịpụ na `config.comboCooldownWaitEnabled: false`. Naanị `false` nkịtị na-eme ka echere combo ndị a na-ekekọrịta (ntụziaka nzipu ozi na tupu izipu circuit-open/model-lock na-echere) yana ndọtị oge nkwụsị nke mmefu ego ha. Na-efu ma ọ bụ `true` na-echekwa amụma zuru ụwa ọnụ; `true` enweghị ike ime ka ndị nwere nkwarụ zuru ụwa ọnụ ichere. `targetTimeoutMs` doro anya ka na-emeri. Nbupu a anaghị agbanwe iche iche-Codex turn-pin tupu izipu echere.

Otu ọnụ ụzọ ámá ahụ na-ekpuchi ikpe tupu izipu (#16319): mgbe a na-amapụ ihe ọ bụla e lekwasịrị anya nke combo tupu emee mgbalị ọ bụla n'ihi na ihe nlereanya ya na-anọdụ ala n'ime obere nkwụsị oge na-agafe agafe, ụzọ efu efu na-echere mkpọchi n'okpuru otu ụlọ elu ma na-ezigaghachi, kama ịza `503 ALL_TARGETS_SKIPPED` na-enweghị atụ. Mgbe anabataghị echere (elu ụlọ, mbọ ma ọ bụ mmefu ego agwụla, ma ọ bụ njirimara ahụ kwụsịrị), nzaghachi ọnụ na-ebuli `429 rate_limit_error` na-ebu `retry_after` / `reset_at` site na njedebe mkpọchi oge mbụ; oke, auth na mkpọchi a na-ahụbeghị na-edobe ihe ngosi-503.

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

## 5. Nlekota Nnabata Ahịrị Arịrị (v3.8.49 · nsogbu #6593)

**Oke ọ metụtara**: ahịrị njide-ọnụego (rate-limit) nke obodo nke provider+connection ọ bụla (`open-sse/services/rateLimitManager.ts`, nke Bottleneck na-akwado), otu ọkwa n'okpuru usoro atọ dị n'elu.

**`maxWaitMs` na-agbochi oge ichere n'ahịrị; `executionMaxWaitMs` na-agbochi oge mmejuputa.** A kewapụrụ ha abụọ n'ebumnuche, ọ nweghị nke na-enye nke ọzọ ihe.

`resilienceSettings.requestQueue.maxWaitMs` bụ **ego-ekele oge ichere n'ahịrị**: ọ na-akpuchi ichere oghere provider na ịnọdụ ala n'ọnọdụ QUEUED, a na-akpochapụ elekere ya ozugbo ọrụ ahụ hapụrụ QUEUED ma bido rụọ ọrụ (`rateLimitManager.ts`, `wrappedFn`). Arịrị gafere ya agaghị eru upstream. Ndabara 30000ms, nke `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` na-enye na `src/lib/resilience/settings.ts` ma nke `tests/unit/ratelimit-admission-control-6593.test.ts` na-akpọchi, yabụ mgbanwe na ya ga-eme ka ule ahụ daa (red) kama ịhapụ paragraf a ka ọ gharalaa na sekret.

`resilienceSettings.requestQueue.executionMaxWaitMs` bụ ihe Bottleneck na-anata dị ka `expiration` nke ọrụ, nke elekere ya na-amalite naanị mgbe e zigara (dispatch) ọrụ ahụ. Ọ bụ nchedo azụ maka ndị na-arụ ọrụ (executors) na-enweghị timeout upstream nke ha, a na-ebuli ya ruo timeout mbido-fetch nke onye na-arụ ọrụ ma ọ bụrụ na nke ahụ ka ogologo, ka ọ ghara ịgbee nzaghachi dị mma nke nọ n'ụzọ (in-flight) n'etiti. Ndabara 600000ms (nkeji 10).

Itinye ego-ekele ahịrị n'ime `expiration` bụ ihe na-egbu gateway ndị na-abụghị incremental n'etiti ụzọ — ha na-arụ ọrụ n'ụzọ ziri ezi ruo nkeji ole na ole tupu byte mbụ — ọ bụkwa ya mere a na-egosi expiration dị ka `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ebe ego-ekele ahịrị na-ebu koodu queue-timeout. Gbanwee nke ọ bụla site na `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ma ọ bụ dashboard (**Nhazi → Nkwụsi Ike**). A na-akpọchi ha abụọ n'etiti 1ms–24h mgbe e mechara normalize ha.

**Usoro ibu-isi (precedence), maka ha abụọ:** env var na-enye naanị _ndabara_. Uru echekwara na `resilienceSettings.requestQueue` (dashboard / API patch, nke a na-echekwa na `key_value`) na-emeri ya, uru `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` nke connection ọ bụla na-emerikwa nke ahụ. Yabụ ịtọ env var na nkwalite (deployment) nke enwerịrị uru echekwara agaghị agbanwe ihe ọ bụla — kpochapụ ma ọ bụ melite ntọala echekwara kama.

Oge ịnọ n'ahịrị ka `maxWaitMs` gbochiri; `maxQueueDepth` dị n'okpuru na-agbochi ọnụọgụ ndị na-akpọ oku nwere ike ịnọ n'ahịrị n'otu oge.

**Nnloghachi a kpọrọ n'ahụ: ịga nwayọ (pacing) vs mgbochi (lockout).** Ahụ 429 nwere ike ịkpọ aha oge ichere ya n'onwe ya (Gemini `RetryInfo.retryDelay`, ederede "retry after Ns"), nke `updateFromResponseBody` na-agụ. Oge ichere dabara n'`maxWaitMs` nke connection bụ pacing: limiter na-ekwupụ reservoir ya ruo oge ahụ, oku ndị nọ n'ahịrị na-esi apụ (dispatch) mgbe ọ jupụtachara ọzọ. Oge ichere ka ogologo karịa `maxWaitMs` abụghị ihe ahịrị nwere ike ịnọdụ chere — Gemini na-aza quota kwa ụbọchị gwuchara na `retryDelay: "86399s"`. `Retry-After` a nyefere na 429 ewuliri ọzọ (#16528) na-eme ka fallback engine kpọchie model n'ime windo oge ahụ, ma ịkwụsị limiter maka ya ga-aga n'ihu na-egbochi oku ọ bụla ruru key ahụ n'oge (dịka ọmụmaatụ, mgbe e mere resilience reset) ruo `maxWaitMs` niile. Mgbe oge ichere dị otú ahụ si na nkọwa Google `RetryInfo` nke e depụtara (provenance `google_rpc_retry_info`) bịa, ma limiter nke key ahụ ka a kpọchiri na model (lee `getLimiterKey`), 429 ahụ ghọrọ mgbochi model na connection ahụ kama (`lockModelForLongBodyRetry` na `open-sse/services/rateLimitManager/bodyRetryPause.ts`, nke a gbochiri na 24h), a hapụrụkwa limiter ka ọ ghara ịkwụsị. Nhọrọ akaụntụ na-agafe mgbochi ahụ site na `isModelLocked()`, ọnụ ụzọ combo tupu iziga (pre-dispatch gate) maka target ndị e kpọchiri na connection na-eme otu ahụkwa. Na antigravity, nke limiter ya dị kwa ezinụlọ quota, mgbochi ahụ dị na model kpọmkwem, dị ka mgbochi quota ndị ọzọ ya. A na-akpọchikwa aha onye ahịa (client) rịọrọ mgbe alias doziri ya ka ọ bụrụ model ahụ, n'ihi na nyocha ndị ahụ na-eji aha a rịọrọ arụ ọrụ; a na-akpọchi ya kpọmkwem (`lockExactModel`), yabụ alias gafere ezinụlọ quota antigravity ma ọ bụ scope codex agaghị akpọchi nke ya. Nkọwa okwu nkịtị (prose hint), `retryDelay` na-enweghị ụdị (untyped), ma ọ bụ limiter connection niile na-ekekọrịta na-edebe nkwụsị ahụ. Mgbe limiter nke ụzọ 429 wụziri ọzọ n'ezie kwụsịrị, a na-atụfụ ozugbo onye na-akpọ nke oge ahịrị ya fọdụrụ na-agwụ tupu nkwụsị ahụ agwụ, na koodu queue-timeout (`checkLimiterPause`), kama ịchere ka oge ahụ gafee; a na-akwado njedebe edekọtara tupu e wuo limiter, ebe Bottleneck na-amalite elekere refresh ya, mgbanwe ọ bụla e mere na reservoir mgbe ahụ na-echefu ya. `tests/unit/rate-limit-long-body-retry-lockout.test.ts` na `tests/unit/rate-limit-body-retry-pause.test.ts` na-akpuchi ya.

**`maxQueueDepth` — oke nnabata nke a họrọ (opt-in) (ohuru).** `resilienceSettings.requestQueue.maxQueueDepth` na-agbochi ọnụọgụ arịrị nwere ike ịnọ n'ahịrị (a ka na-ebufeghị ha) maka otu provider+connection n'otu oge. Mgbe ahịrị ji arịrị ruru `maxQueueDepth`, a na-ajụ arịrị ọhụrụ ngwa ngwa na njehie e depụtara `code: "RATE_LIMIT_QUEUE_FULL"` **tupu** ọ rute `limiter.schedule()` — yabụ njụ ahụ dị ọnụ ala ma na-emekarị tupu ọrụ prompt-compression / ntụgharị ọ bụla nke downstream maka arịrị ahụ. Ndabara `0` = gbanyụrụ, nke na-edebe omume ahịrị-enweghị-oke dị adị; oke 0–100000. Gbanwee site na `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ma ọ bụ `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Nyocha nnabata n'onwe ya bụ pure function (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) yabụ a nwere ike ịme ya unit test na-enweghị limiter Bottleneck n'ezie.

> RFC nke meghere #6593 tụkwara atụmatụ otu flag `bypassCompressionOnRateLimit`.
> Pipeline `open-sse/services/compression/` nke repo a bụ
> mkpakọ prompt/context na arịrịọ LLM na-apụ (`chatCore.ts`,
> gburugburu ngọngọ `resolveCompressionSettings`/`selectCompressionStrategy`),
> ọ bụghị mkpakọ nzaghachi HTTP na ahụ 429 e mepụtara — ọ dịghị
> ụzọ koodu dabara maka flag bypass n'eziokwu. Nzọụkwụ mkpakọ prompt
> ahụ na-agba ọsọ ugbu a _tupu_ `withRateLimit()` n'ime pipeline arịrịọ, ya mere,
> ịtụgharị usoro iji zere ya mgbe a jụrụ arịrịọ n'ihi na queue juru bụ mgbanwe dị iche
> ma buru ibu karịa oke okwu a; e meghị ya **n'ezi ebumnuche**
> ebe a, e hapụrụ ya dị ka nke na-esote ma ọ bụrụ na uru nchekwa CPU kwesịrị
> ihe ize ndụ ntụgharị usoro.

### Nta Nchekwa Auto-Enable Rate-Limit & Nchebe Njikọ (`rateLimitProtection`)

**Nta nchekwa auto-enable** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ndabara `true`):
N'ụzọ ndabara, OmniRoute na-arụsi nchebe queue rate-limit n'ụzọ akpaghị aka maka njikọ ndị provider API-key niile na-arụ ọrụ (`getProviderCategory(provider) === "apikey"`). Nke a na-ahụ na a na-etinye arịrịọ na-abata n'ugboro API keys upstream ndị na-adị mfe mmetụta rate n'queue ma na-achịkwa ha site na Bottleneck kama ịwụba n'ime njehie 429 upstream. Enwere ike ịkagbu nta nchekwa ahụ site na mgbanwe gburugburu `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` na-agbanyụ, `true`/`1`/`on` na-amanye), nke na-ewere ọnọdụ n'elu ntọala dashboard echekwara (**Ntọala → Nkwusike** / `PATCH /api/resilience`).

**Nkọwa nke `rateLimitProtection` nke njikọ ọ bụla:**
A na-esochi nchebe rate-limit nke njikọ ọ bụla site na ubi boolean `rateLimitProtection` dị na njikọ ndị provider (echekwa ya dị ka `rate_limit_protection` na SQLite):

- **Kwadoro n'ụzọ doro anya (`rateLimitProtection === true`)**: E rụrụ nchebe rate-limit n'ụzọ doro anya maka njikọ a, n'agbanyeghị ụdị provider ma ọ bụ ma a gbadoro nta nchekwa auto-enable.
- **Gbanyụrụ n'ụzọ doro anya (`rateLimitProtection === false`)**: Na-agbanyụ nchebe doro anya, mana ọ **anaghị** wepụ njikọ API-key na-arụ ọrụ n'ime nta nchekwa auto-enable zuru ụwa ọnụ. Na `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` na `undefined` hà otu: naanị `rateLimitProtection === true` ka a na-ewere dị ka nkagbu doro anya. Ọ bụrụ na `rateLimitProtection` bụ `false` (ma ọ bụ edobeghị ya), njikọ API-key na-arụ ọrụ ka dabara n'ọnọdụ auto-enable ma ka nọ n'okpuru nchebe rate-limit.
- **Enweghị opt-out maka njikọ ọ bụla**: Onye njikwa enweghị ike ugbu a ịgosi "njikọ API-key na-arụ ọrụ a naanị a ga-agba ọsọ na-enweghị nchebe queue rate-limit" ka auto-enable ka na-arụsi ọrụ ike maka ndị ọzọ. Iji gbaa njikọ API-key na-enweghị queue rate-limit kpamkpam, a ga-agbanyụ nta nchekwa ahụ n'ụzọ zuru ụwa ọnụ (`RATE_LIMIT_AUTO_ENABLE=false` ma ọ bụ `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Ụzọ ede akwadoro:**

- **`POST /api/rate-limits`**: Ụzọ ede njikwa akwadoro iji tụgharịa `rateLimitProtection` maka njikọ (`{ connectionId: string, enabled: boolean }`). Ịkpọ ya na `enabled: true` na-agbanye nchebe doro anya; ịkpọ ya na `enabled: false` na-ewepụ nchebe doro anya (agbanyeghị na njikọ API-key ndị na-arụ ọrụ ka nọ n'okpuru nta nchekwa zuru ụwa ọnụ ma ọ bụrụ na auto-enable dọrọ).
- **`PUT /api/providers/[id]`**: N'ezi ebumnuche, ọ **anaghị** anabata ma ọ bụ tụgharịa `rateLimitProtection` (#11278). Imelite metadata njikọ provider site na `PUT /api/providers/[id]` agaghị agbanwe ọnọdụ nchebe rate-limit echekwara.

---

## 6. Onye na-ahụ maka ihe na-eme ngwa ngwa (#9709)

Onye nche `resilienceSettings.streamRecovery.throughputWatchdog` nhọrọ na-achọpụta mgbago elu nke ka na-eziga chunks mana na-emepụta ihe enyemaka n'okpuru ọnụego mmepụta bara uru ahaziri. Ọ bụ ụma dị iche na oge nkwụsị na-abaghị uru: obi mgbawa na metadata ntọgharị abụghị ngụ oge na anaghị agụta dị ka ọganihu. Ọ dịkwa iche na njedebe mgbalị siri ike (#9153), nke na-anọgide na-echekwa nchekwa zuru oke n'agbanyeghị àgwà mmepụta.

Ndị nche na-achọ oge ikpo ọkụ ga-esochi windo na-agbagharị agbagharị zuru oke tupu ya enwee ike ibipụ. Ọ na-agụta deltas ederede site na mmecha nkata na nzaghachi API mmemme mmepụta (proxy UTF-8 byte conservative), na-eleghara mmemme naanị ojiji na efu, ma kwụsịtụ ikpe mgbe oku ngwaọrụ ma ọ bụ ihe ntụgharị uche na-agba ọsọ. Ọ nwere nkwarụ site na ndabara ma nwee ike iji `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` mee ya (ọnụ ahịa env ahụ bụ naanị mkpụrụ nke ndabara — a zọpụtara `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean na-enweta mmeri; lee akwụkwọ mbu env-vs-dashboard dị n'elu ntuziaka a); mpio, ikpo ọkụ, opekempe ọnụego, na kacha nta mmepụta na-ejichi nkịtị resilience-ntọala normalization oyi akwa.

Mgbe enyere ya aka, a na-etinye ihe nleba anya ime naanị maka mbọ mgbago elu na-arụ ọrụ. Tupu bytes ọ bụla a na-ahụ anya nke ndị ahịa, ụzọ mgbake mbụ nke otu akaụntụ dị nwere nwere ike imepegharị mbọ ahụ. Mgbe emechara, a naghị emegharị iyi ahụ na-enweghị isi; naanị nkwekọrịta na-aga n'ihu n'etiti mmiri dị mma nwere ike ịdụnye suffix. Mmecha na-anọgide na-otu-mgba, ya mere azaghị ojiji na ntọhapụ semaphore abụghị oyiri.

---

## 7. Nkwughachi Ọnọdụ Upstream (njehie oke ọnụọgụ e kọrọ n'ụzọ na-ezighị ezi)

**Oke ọrụ:** otu upstream gateway nke na-akọ na oke ọnụọgụ agwụla nwa oge site na HTTP status na-ezighị ezi.

**Ebumnuche:** imezi status na-eduhie BEFORE nhazi, ka ndị na-eri nsonaazụ n’ala ala (fallback engine, nchịkọta combo, nzaghachi na-aga n’aka onye ahịa) wee hụ ọdịdị ọdịda a nke a pụrụ ịnwale ọzọ n’ezie.

Ụfọdụ gateway na-egosi na oke ọnụọgụ agwụla nwa oge site na HTTP
status nke a na-apụghị ịnwale ọzọ. `agentrouter.org` na-eweghachite `403`
(mgbe ụfọdụ `400`) na body Chinese
(`用户额度不足` / `额度不足`) kama ọkọlọtọ `429`. Ndị ahịa dị ka Claude
Code na-ewere `403` dị ka nke na-adịgide adịgide ma kwụsị session ahụ, ma ọ bụrụ na
emezighị ya, fallback engine ga-ahazi ya dị ka `AUTH_ERROR` kama ịbụ
ihe omume oke ọnụọgụ.

**Mmejuputa:**

- Ndebanye aha + matcher: `open-sse/config/upstreamStatusRestatement.ts` — ndepụta iwu onye ọ bụla (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), dabara site na `applyStatusRestatement()`.
- Ebe a na-akpọ ya: ngọngọ `providerFailure:` dị na
  `open-sse/handlers/chatCore.ts` (ihe dị ka ahịrị 3654), ozugbo
  `parseUpstreamError()` nyochachara nzaghachi upstream nwere HTTP status njehie
  (`!providerResponse.ok`), tupu nhazi ọ bụla amalite, ka onye ọ bụla na-eri nsonaazụ n’ala ala wee hụ
  status e meziri. Njehie ndị zoro n’ime stream SSE `200` na-eso ụzọ ọzọ,
  nke na-abịa mgbe e mesịrị n’ịgụ stream, ma **hook** a anaghị ekpuchi ha taa — nke a bụ
  njedebe a maara, ma ọ dịbeghị mkpa maka misstatus nke agentrouter
  (nke na-apụta dị ka HTTP status njehie).
- Ikike ịnwale ọzọ: `429` dị na
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), ya mere njehie e
  kwughachiri status ya na-eburu windo nnwale ọzọ n’ezie kama ịpụta dị ka `403` nwụrụ anwụ.
- Synthetic `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  bụ naanị ihe nzaghachi e meziri na-agwa **onye ahịa**; ọ bụghị n’onwe ya oge
  njikọ ahụ ga-eji jụ ma ọ bụ kwụsị ọrụ n’ime — usoro ọ bụla na-ejikwa njehie ahụ
  e meziri status na-achịkwa ya iche
  (Connection Cooldown nwere escalating backoff, §2, base `3s` maka ndị
  provider API-key; ma ọ bụ Model Lockout, §3, maka ndị provider nwere quota kwa-model dị ka
  agentrouter). Router nwere ike iru eru ịnwale ọzọ n’ime ya tupu windo 60s
  ọ na-ekwupụta nye onye ahịa — nke a bụ ohere e kpachapụrụ anya, ọ bụghị njehie.

Njehie na-adịgide adịgide (`无权访问模型` nke agentrouter — enweghị ikike ịnweta
model a) anaghị mgbe ọ bụla enweta nkwughachi status: `excludeMarkers` na-ajụ iwu ahụ ọbụna mgbe
`textMarkers` dakọtara, ya mere njehie ahụ na-edobe status mbụ ya, ọ dịghịkwa ihe ga-anwale ya ọzọ ruo mgbe ebighị ebi. Iwu nhazi
provider kwekọrọ
(`agentrouter-model-access-denied` dị na `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, base cooldown ekwuputara nke `6h`) ka
`checkFallbackError` (`open-sse/services/accountFallback.ts`)
na-enyocha _tupu_ nloghachi ngwa ngwa `FORBIDDEN` nke ngalaba apikey, ma a na-achịkwa ya site na
`honorsRuleLockScope(provider)` (#10334 — ugbu a ọ bụ naanị agentrouter site na
ndepụta ikike `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dị na
`providerErrorRules.ts`). Cooldown `6h` nke iwu ahụ kwupụtara na-aga n’ihu dị ka
`fallbackResult.baseCooldownMs`, ma ọ ka na-abanye n’ụzọ lockout quota kwa-model nke dịbu adị
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, nke #10334 agbanwebeghị ma e wezụga ebe cooldown si abịa):
a na-egbutu ya ruo `mlSettings.maxCooldownMs` nke onye ọrụ setịpụrụ
(default `1_800_000ms` / 30min), dịka lockout model ọ bụla ọzọ, ma
_ebumnuche lockout echekwara_ ka bụ `"forbidden"` nke e debere n’ike,
ọ bụghị `"auth_error"` nke iwu ahụ — naanị oge cooldown ka a na-asọpụrụ site na mmalite ruo ọgwụgwụ, ọ bụghị eriri ihe kpatara ya. Njikọ ahụ n’onwe ya ka na-arụ ọrụ;
model nwanne ndị dị n’otu njikọ ahụ anaghị emetụta.

Njehie quota e kwughachiri (`额度不足`) na-erute iwu provider n’ime nrụpụta n’ezie
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, enweghị cooldown nke ya ekwuputara — ndabere backoff nke persistence
layer ka na-arụ ọrụ). Kemgbe #10334, `scope` dị na
`ProviderErrorRuleMatch` na-eji ya site na mmalite ruo ọgwụgwụ, mana **naanị** maka providers dị na
ndepụta ikike `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` —
taa naanị `"agentrouter"`, nke a na-achịkwa site na `honorsRuleLockScope()`). Maka provider
ọ bụla ọzọ `scope` ka bụ naanị ihe ọmụma, kpọmkwem dịka ọ dị tupu #10334.
`checkFallbackError` na-ebupụta scope nke iwu dakọtara dị ka
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) bụ nchedo nkekọrịta nke na-akwado na
`ruleScope` dị mma n’ezie ịsọpụrụ dị ka akara na-emetụta njikọ niile ma na-agbake n’onwe ya
(scope `"connection"`, reason `quota_exhausted`, ọ bụghị mgbe ọ bụla `permanent`,
ọ bụghị mgbe ọ bụla `creditsExhausted` — nchekwa megide iwu n’ọdịnihu nke jikọtara scope
`"connection"` na ọnọdụ akaụntụ na-adịgide adịgide). Ndị na-azụ nsonaazụ abụọ na-akpọ ya:

- **Nkwụsi ike** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): kama ịdaba n'ime onye na-enyefefefefe** kwa-nlereanya** alaka mkpọchi (agentrouter bụ `passthroughModels: true` → `hasPerModelQuota()` laghachi `true`), ọ na-emetụta a** oyi njikọ nwa oge** — `testStatus: "unavailable"` + `rateLimitedUntil`, ọ dịghị mgbe ọ bụ njedebe njedebe (`credits_exhausted`/`banned`/`expired`) — ya mere njikọ ahụ na-enwetaghachi onwe ya ozugbo nkwụsịtụ oyi kwụsịrị kama ịchọ nrụgharị nzere akwụkwọ ntuziaka. Awụsara maka njikọ ya na `disableCooling: true` (#2997): ịpụ apụ na-awụpụkwa mkpọchi nke ụdị ọ bụla, yabụ njikọ ahụ ga-anọ na-agagharị (lee "Nwepu oyi n'otu-njikọ" n'okpuru).
- **Otu-arịrịọ ụzọ mgbagharị combo** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): otu onye nche na-egosi njikọ n'ime ebe nchekwa `exhaustedConnections` set, keyed `${provider}:${connectionId}`. Nke a nanị skips a fọdụrụ otu-arịrịọ lekwasịrị _onwe ya na-ebu na kpọmkwem `connectionId`_ na ya onwe ya lekwasịrị ihe (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` tupu `exhaustedConnections` search) — a plain model-ndepụta combo, ebe nwanne lekwasịrị ebu dịghị pinned `connectionId` nke onwe ha na onye na-na na-edozi kwa-zigara `X-OmniRoute-Selected-Connection-Id` si na isi nzaghachi', mgbe hits isi'. Maka ikpe a na-ahụkarị, ezigbo nchebe megide ụkwụ fọdụrụ na-eji akaụntụ ahụ ike gwụrụ bụ NOT Set — a bụ ihe na-adịgide adịgide n'elu ( `rateLimitedUntil` njikọ ugbu a na-eme n'ọdịnihu) jikọtara ya na otu onye nche na-egbochi `transientRateLimitedProviders` maka ọdịda (lee "Akụkọ abụọ" na nkọwa koodu na ngalaba `isAgentrouterConnectionQuotaScope` dị na `targetExhaustion.ts`): na-emepe `combo.ts` `allowRateLimitedConnection` -enweghị ike.`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) eme NOT na-agba maka ụkwụ fọdụrụ nke onye na-enye ya, ya mere a na-asọpụrụ nhọrọ nzere `rateLimitedUntil` (`src/sse/services/auth.ts:1238`) na ụkwụ nke fọdụrụ na-ahọrọ njikọ dị iche iche, nke nwere ike ịkwado ma ọ bụ daa na-enweghị nzere dị — ọ naghị amanye ya azụ na njikọ nke alaka a ka dị jụụ.

### Nhazi ogbo abụọ: nkwughachi status, wee nhazi ụdị

Nkwughachi status (`upstreamStatusRestatement.ts`) na iwu nhazi ụdị nke provider
(`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) bụ ndekọ abụọ dị iche iche nke na-eji id provider na
akara ederede dị ka igodo, mana ha na-arụ ọrụ n'ebe dị iche iche ma nwee ebumnuche
dị iche: nkwughachi na-edegharị status HTTP n'oge mbụ na `chatCore.ts`;
iwu nhazi ụdị na-ahọrọ `reason` ndabere ma kpọchie `scope`
(`model` / `provider` / `connection`) n'ime `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Iwu nhazi ụdị na-ahụ naanị **ederede** njehie zuru ezu (nke dị mkpa iji dakọta
akara dị n'ime ahụ dị ka `额度不足`) maka provider ndị e depụtara na allowlist
`FULL_TEXT_RULE_PROVIDERS` dị na `providerErrorRules.ts` — ugbu a ọ bụ naanị
`"agentrouter"`. Maka provider **built-in catalog** ndị ọzọ niile,
`checkFallbackError` na-enyefe `getProviderErrorRuleMatch` naanị njehie ahaziri
(`{code, type}`), nke zuru ezu maka iwu dabere na header/status/code mana ọ naghị
ahụ akara ederede dị n'ime ahụ. Onye inyeaka `resolveRuleMatchBody()` na-eme
nhọrọ a: ederede njehie zuru ezu maka provider ndị nọ na allowlist, njehie
ahaziri maka ndị ọzọ. Ịtinye provider **built-in** na
`FULL_TEXT_RULE_PROVIDERS` bụ nhọrọ doro anya kwa-provider — ọ dị ka nke a ka
ụzọ ndabere maka provider ọ bụla na-adịghị na ndepụta ahụ wee nọgide otu byte
site na byte.

`scope` nke iwu (`model` / `provider` / `connection`) bụ nhọrọ dị iche na
`FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` na-egosi ya naanị dị ka
`fallbackResult.ruleScope`, ndị na-eri ya n'okpuru na-asọpụrụ ya naanị dị ka ihe
karịrị akara ọmụma maka provider ndị nọ na allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` dị n'otu faịlụ ahụ (a na-achịkwa site na
`honorsRuleLockScope()` — taa ọ bụ naanị `"agentrouter"`). Lee "Njehie quota
e kwughachiri" n'elu maka ihe dakọtara `scope: "connection"` na-eme n'ezie mgbe
provider nọ na allowlist ahụ.

**#11104 — iwu onye ọrụ kwupụtara na-agafe allowlist abụọ ahụ.** Onye na-ahụ maka
ọrụ nwere ike ikwupụta iwu kwa-provider n'oge ọsọ site na
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
na-enweghị edezi faịlụ a. Ịkpọchi iwu onye ọrụ n'azụ
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — allowlist ndị e
mere iji chekwaa omume **ndabere** nke iwu built-in catalog — ga-eme ka usoro
settings ahụ ghara ịrụ ọrụ maka provider ọ bụla e wezụga ndị edepụtara ebe ahụ,
n'ihi na ikwupụta iwu ahụ bụworị nhọrọ doro anya nke onye ọrụ. Ma
`resolveRuleMatchBody()` ma `honorsRuleLockScope()` na-elele
`hasOperatorRuleForProvider()` nke mbụ: provider nwere iwu onye ọrụ na-enweta
ederede njehie raw ma a na-asọpụrụ `scope` o kwupụtara, n'agbanyeghị ma ọ dịkwa
na allowlist ọ bụla.

**Iwu onye ọrụ kwupụtara** (`OperatorProviderErrorRule`): iwu ọ bụla nwere
`status` nhọrọ na `match` nhọrọ (substring dị mfe, nke na-adịghị elebara
mkpụrụedemede ukwu/nta anya, nke ederede njehie, ọ bụghị RegExp, ya mere ọ
gaghị akpata ReDoS), ma ọ ga-ederịrị opekata mpe otu n'ime ha. Mgbe edobere ha
abụọ, a na-ejikọta ha site na AND; ubi a hapụrụ na-adakọta ihe ọ bụla, ya mere
`{match: "insufficient_quota"}` na-adakọta status ọ bụla nwere code ahụ. Iwu
mbụ dakọtara na-emeri. `cooldownMs` na-anabata ruo ụbọchị 30; iwu niile agaghị
akarị 50.

**Ndabara ndị na-ejide ihe niile** (`settings.providerErrorDefaults`, opt-in, a na-edobe ya site na
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
na `cooldownMs` sitere na nkeji 1 ruo ụbọchị 30. Ndabara na-arụ ọrụ naanị mgbe enweghị iwu onye ọrụ na enweghị iwu katalọgụ arụnyere dakọtara, nakwa naanị maka njehie 402, 403, 408, 429 na 5xx. Njehie ụdị arịrịọ (400, 404, 409, 413, 422) na 401 ndị na-enweghị nkọwa ka na-eji njikwa nke ha. Ọ bụrụ na enweghị `reason` akọwapụtara, ihe kpatara ya na-abịa site na ọnọdụ ahụ, otu `classifyError` si eme ya. Ịkpọsa ndabara na-agụta dị ka iwu onye ọrụ maka `hasOperatorRuleForProvider()`, ya mere a na-asọpụrụ `scope` ya (ndabara bụ `"connection"`). `cooldown` dị irè nke ndabara bụ nke dị ogologo n’etiti `cooldownMs` ya na ntụaka retry nke onye na-enye ọrụ n’onwe ya (`Retry-After`,
`x-ratelimit-reset` ma ọ bụ ntụaka reset dị n’ime body, otu ntụaka ahụ engine na-asọpụrụ mgbe “use upstream retry hints” nke nj 설정 connection-cooldown dị), ya mere ndabara nwere ike ịgbatị ntụaka upstream dị mkpirikpi mana ọ dịghị mgbe ọ ga-eme ka reset dị adị dị mkpụmkpụ. Iwu onye ọrụ doro anya na-edobe `cooldownMs` ya kpọmkwem. Ma iwu ma ndabara adịghị agafe ndị nche connection-cooldown dị na `markAccountUnavailable`: cooldown na-arụ ọrụ nke dị ogologo karịa anaghị adị mkpụmkpụ, a naghị edochikwa ọnọdụ terminal. Ndị na-achọpụta ederede arụnyere nke na-agba ọsọ tupu mgbe ahụ na `checkFallbackError` (credits agwụla, oke ụbọchị, akaụntụ kwụsịrị ọrụ) ka na-ebute ụzọ maka ahịrịokwu nke ha.

**Oghere amaara — `providerRuleRegistry` anaghị elele HTTP 400.**
Alaka `BAD_REQUEST` nke `checkFallbackError` na-ekewa ọnọdụ 400 kpamkpam site na nhazi pattern nke ya (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, wdg. dị na `accountFallback.ts`) ma laghachi tupu alaka `configuredRule`/`getProviderErrorRuleMatch` dị n’elu erute ya.
Iwu katalọgụ arụnyere (ma ọ bụ iwu onye ọrụ) nwere `status: 400` bụ nke ziri ezi n’usoro ederede mana ọ gaghị agba ọsọ. Enweghị iwu dị ugbu a na-elekwasị anya na 400, ya mere ọ nweghị ihe mmepụta na-emetụta — mana iwu 400 n’ọdịnihu ga-achọ ka e buru ụzọ metụta alaka a, nke bụ mgbanwe ka ukwuu karịa ịgbakwunye iwu (ọ na-ekewa 400 ọzọ maka onye na-enye ọrụ ọ bụla na-adabere na omume pattern-array ahụ) ma ọ dịghị n’ókè nke mgbakwunye iwu maka otu onye na-enye ọrụ.

### Ịgbakwunye gateway ọhụrụ na-akọwa oke n’ụzọ na-ezighi ezi

1. Debanye otu nhazi iwu na `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Mee ka `textMarkers`
   bụrụ nke onye na-enye ọrụ ahụ kpọmkwem; ejila ahịrịokwu Bekee izugbe ndị na-adaba na
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ọzọ.
2. Nhọrọ ọzọ bụ ịdebanye iwu nhazi ọkwa na
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) iji họrọ
   oke mkpọchi ziri ezi (`connection` maka oke metụtara akaụntụ niile,
   `model` maka njehie metụtara model nke ọ bụla). Nzọụkwụ a na-arụ ọrụ naanị na mmepụta maka ndị na-enye ọrụ iwu ha chọrọ ederede njehie zuru ezu (body markers): tinye id onye na-enye ọrụ ahụ na `FULL_TEXT_RULE_PROVIDERS` n’otu faịlụ ahụ — ma ọ bụghị ya, `checkFallbackError` na-enyefe iwu ahụ naanị njehie ahaziri
   `{code, type}` ma iwu body-text agaghị adaba na okporo ụzọ dị ndụ.
   Iwu ndị na-adaba naanị na `status`/`headers` (dị ka nke Opencode ma ọ bụ nke
   Minimax) achọghị opt-in a. N’iche ọzọ, ọ bụrụ na iwu ahụ kwupụtara
   `scope: "connection"` ma ebumnuche ya bụ cooldown metụtara connection niile
   yana ịwụpụ combo nke otu arịrịọ ahụ (ọ bụghị naanị aha na-akọwa ya), tinye id
   onye na-enye ọrụ ahụ na `HONORS_RULE_LOCK_SCOPE_PROVIDERS` n’otu faịlụ ahụ — nke a bụ ihe na-achịkwa ojiji ụdị `isAgentrouterConnectionQuotaScope()` na
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) na
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); na-enweghị ya, `scope`
   ka na-agafe na `fallbackResult.ruleScope` mana ọ nweghị ihe na-eme ya.
3. Tinye ule unit ndị yiri
   `tests/unit/upstream-status-restatement.test.ts`
   na `tests/unit/agentrouter-error-rules.test.ts` (gụnyere ndị nche
   not-permanent / not-creditsExhausted, yana — ọ bụrụ na onye na-enye ọrụ ahụ chọrọ
   allowlist — ule na-akwado na `resolveRuleMatchBody()` na-eweghachite ederede zuru ezu naanị maka onye na-enye ọrụ ahụ).

Ọ dịghị mgbanwe achọrọ na `chatCore.ts`, `classifyError`, ma ọ bụ combo.

#### Mkpọchi nwere bọket (#10880)

A na-emeso ndị na-enye `EGRESS_BUCKETED_LOCK_PROVIDERS` (ezinaụlọ opencode) dị ka IP-bucketed elu iyi (a na-etinye ọkwa nke oghere na-akwụghị ụgwọ bụ IP-bucketed, ọ bụghị akaụntụ-bucketed — lee #9611): status-429 nkewa `quota_exhausted`** ma ọ bụ** `rate_limit_exceeded` na-eme ka njikọ ezinụlọ ọ bụla anabatara nke ikpeazụ mara egress IP dabara na njikọ ahụ na-ada ada, tupu ntụgharị ahụ enwee ike ịnwale ha — na-ezere N-1 oku elu elu dara ada (otu ụdị dị ka #10460/#10525). A na-etinye `rate_limit_exceeded` na ụma: n'okporo ụzọ `markAccountUnavailable`, iwu ndị akọwapụtara na-emeghe adịghị adaba (ọ dịghị headers/body aka `checkFallbackError`, opencode adịghị na `FULL_TEXT_RULE_PROVIDERS`), yabụ 429 nke ahụ ya na-ebu ederede ntinye aha ("oke ojiji kwa ọnwa ruru") bụ nkewa `quota_exhausted` site na ntinye ederede, 1 `accountFallback.ts` iwu ọdịda (`buildSubscriptionQuotaFallback`) erutela `status_429` ka — na-enweghị ederede ederede (ọnụego dị larịị) na-ekewa site na iwu `status_429` dị ka `rate_limit_exceeded` ma ka na-eme ka ezinụlọ IP dị jụụ. Maka onye na-eweta aha akwadoro oke ọnụego nwere bọket IP bụ otu mgbaama dị ka oke ike gwụrụ. Oke eziokwu:

- **Mgbalị kacha mma** : Mkpọchi na-edozi `egress_ip` ikpeazụ nke njikọ ahụ sitere na `proxy_logs` (window 24h, synchronous, enweghị cache). Cache oyi (egress IP anaghị enyocha ya) ma ọ bụ enweghị ahịrị → njikọ na-ada ada ka alaka ụlọ ọrụ na-eme ka ọ dị jụụ (nke edekọkwara dị ka taa), ọ nweghị nwanne anaghị ekpochi.
- **Ọ dịghị mgbe ọnụ** : nju oyi bụ windo oke na-eme ka ọ dị ọhụrụ (`testStatus: "unavailable"`); steeti na-adịgide adịgide anaghị esite na mgbaama ọkwa IP. njikọ `disableCooling` na-amapụ alaka ụlọ ọrụ ahụ kpamkpam.
- **Mkpọchi mgbanwe granularity maka ezinaụlọ anabatara** : nke a bụ nnukwu mgbanwe, ọ bụghị naanị nkwalite nwanne. opencode bụ onye na-eweta `passthroughModels`, ya mere, tupu alaka ụlọ ọrụ a, 429 mepụtara mkpọchi mkpuchi kwa-MODEL; ugbu a ọ na-emepụta njikọ cooldown — gụnyere maka onye ọrụ na-arụ otu njikọ na-enweghị nwanne ọ bụla. Nke ahụ bụ granularity table iwu opencode ekwupụtalarị nke ọma (`scope: "connection"`, `providerErrorRules.ts`), asọpụrụghị ya ruo ugbu a n'ihi na opencode adịghị na `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Alaka ahụ na-ede nkwụghachi azụ + `backoffLevel` n'onwe ya, na-egosipụta alaka ngalaba agentrouter nwere njikọ, wee weghachi — ngọngọ nke ụdị ọ bụla na ụzọ dị n'okpuru anaghị erute.
- **Ngwakọta gụnyere** : dị ka agentrouter alaka ụlọ ọrụ, akporo ụma na-eleghara `persistUnavailableState`/`isCombo` downgrade onye na-akpọ combo na-emetụta a 429. A kwa-model lockout bụghị a ike ọgwụgwụ ụdị nke a akporo, ọ bụ ihe na-ezighị ezi unit: ọ na-ekwu ihe ọ bụla banyere ike gwụrụ IP, Ya mere combo ntụgharị ga-anọgide na-ere ọkụ otu ekwe nkwa-ada oku kwa nwanne.
- **Nchekwa nwanne** : nwanne ugbua ọdụ (banned/credits_exhausted) ma ọ bụ ugbua nọkwa n'oge oyi anaghị edegharị ya.
- **Ndepụta ikike pụrụiche** : ịgbasa `EGRESS_BUCKETED_LOCK_PROVIDERS` bụ mkpebi onye nwe ya doro anya; enweghị eriri ọnyà (ụkpụrụ #10334/#10419). Ajuju nwanne na-ejikọta otu ndepụta ikike karịa ikwugharị ya dị ka SQL nkịtị, ya mere ịgbasawanye ya na-anọgide na-agbanwe mgbanwe otu ahịrị.
- **Egress IP ntụgharị, ụzọ abụọ** : windo nchọgharị (24h) dị obosara karịa egress-IP cache TTL (minti 5), yabụ " IP ikpeazụ a maara" bụ akụkọ ihe mere eme, ọ bụghị ọnọdụ dị ugbu a. Ọ bụrụ na proxy njikọ tụgharịrị n'ime mpio ahụ, mkpọchi nwere ike** uche** IP nke a na-ekekọrịta n'ezie ( IP e dekọrọ bụ nke ọhụrụ, nke na-agwụbeghị) — na n'ụzọ ọ bụla ọ nwere ike.** dị jụụ nwanne nke na-atụgharị kemgbe** site na IP ike gwụ . Nke abụọ ikpe na-efu na nwanne otu windo cooldown; A nabatara ha abụọ oke mbọ kacha mma nke nyocha dabere na akụkọ ntolite.
- **Ọnụ** : nyocha nke `proxy_logs` abụọ nwere oke (window-filtered via `idx_pl_timestamp`), naanị na ugboro 429. Enweghị ndeksi ọhụrụ (mbugharị 134 YAGNI). Atụtara na nnomi DB ezigbo okporo ụzọ nke nha adịghị oke; ihe atụ dị elu na-ejide ahịrị karịa n'otu mpio ahụ.

---

## Njirimara Resilience Ndị ọzọ

- **22 ụzọ aghụghọ** (ihe dị mkpa, arọ, gburugburu-robin, context-relay, fill-first, p2c, random, kacha nta-eji, ọnụ ahịa-kacha mma, nrụpụta-mmata, nrụpụta-window, expiry-mbụ, headroom, oke-oke, siri-random, akpaaka, lkgp, context-kachasị mma, cache-kacha mma ịhụ, jevbline, fusion) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **Ntugharị-maara ụzọ** (v3.8.0) — na-ebute njikọ ụzọ site na oge nrụpụta oke.
- **Nbibi ọnọdụ ndabere** — arịrịọ Responses API nke na-aga site na Nkata Chat tụfuru `background: true` wee mezue synchronously, na ịdọ aka ná ntị na log. Ndị na-enye ndị na-eji Responses API ozugbo anaghị akwado ya: lee [Nchọpụta nsogbu](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Nchọpụta oke ngwa ọrụ dị egwu** — na-agbaghara ndị na-eweta ya mgbe oke ọnụọgụ ngwaọrụ kụrụ.
- **Ọdaghachi azụ mberede** — na-achịkwa `OMNIROUTE_EMERGENCY_FALLBACK`; ndị na-arụ ọrụ nwere ike ịkagbu ya na ibe ọkọlọtọ atụmatụ na-enweghị mmalite. Ebumnuche Combo na nyocha akpaaka (nnwale akaụntụ dashboard, nnwale ndụ combo, nyocha) agaghị ewere ya, yabụ nnwale na-akọ njehie akaụntụ nwalere.

---

## Mgbe OmniRoute n'onwe ya enweghị ike iru ya

Ihe mgbaji sekit onye na-eweta, njikọ jụrụ oyi, na mkpọchi ihe nlereanya na-agba ọsọ n'ime ọnụ ụzọ ámá. Ọ bụrụ na onye ahịa enweghị ike iru ọnụ ụzọ ámá, ọ na-enweta njehie njikọ. OmniRoute enweghị ike igbochi ọdịda ahụ. Onye ahịa ahụ na-ekpebi ma ọ ga-anwalegharị yana ozi ọ ga-egosi.

OmniRoute na-ada ngwa ngwa ma na-ebugharị enweghị ndaghachi azụ azụ azụ nke ndị ahịa. Izipu arịrịọ ozugbo na onye na-eweta ya mgbe ọnụ ụzọ ahụ dara ada ga-awụpụ mmefu ego, atumatu isi, ụzọ nchekwa na ndekọ arịrịọ, ma na-akwụ ụgwọ akaụntụ onye na-eweta nke onye ọrụ na-enweghị ọkwa. Iji jiri onye ahịa na-enweghị OmniRoute, gbanwee ya nke ọma:

- `omniroute config disconnect claude` (ma ọ bụ `codex`) na-atụghachi onye ahịa azụ na onye na-eweta ya. Ọ na-arụ ọrụ na ọnụ ụzọ ámá kwụsịrị: ọ na-edezi naanị faịlụ nhazi nke onye ahịa ma jirikwa ndabere na `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ma ọ bụ `codex`) na-atụghachi onye ahịa azụ na OmniRoute site na iji ntọala echekwara mgbe ejikọrọ ya.

- `GET /api/health` na-enyocha ịdị ndụ na-enweghị nyocha.
- `GET /api/health/ping` na-enyocha ịdị njikere, gụnyere ma nchekwa data ọ na-aza.
- `GET /api/monitoring/health` na-enye ndị na-akpọ oku elele anya ahụike miri emi.
- `omniroute launch <tool>` nyochaa `/api/monitoring/health` tupu ịmalite onye ahịa. Ọ nwere ike ịmalite ọnụ ụzọ ámá mpaghara na-akpaghị aka. Site na `--no-start`, ọnụ ụzọ enweghị ike iru ga-ebute `GatewayUnreachable` wee wepụ koodu `69`.

Iji kwụpụ onye ahịa na OmniRoute, soro [nhazigharị onye ahịa](../guides/UNINSTALL.md#revert-client-configuration).

---

## Nchọpụta mmejọ

- Weighted combo na-azaghachi `503 all_targets_cooling_down` (e tinyela `Retry-After`, `diagnostics.excluded` na-edepụta target ọ bụla tinyere `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → e haziri pool ma jikọọ ya, naanị timer resilience ka wepụrụ target ọ bụla; ịdọ aka ná ntị `[COMBO] Weighted selection: every target excluded before dispatch — …` na-akpọ aha ihe kpatara ya na sekọnd fọdụrụ. `404 no_executable_targets` sitere na combo otu ahụ pụtara na ọ dịghị timer resilience sonyere (ọ dịghị ihe ọ bụla ga-arụ, ma ọ bụ akaụntụ ọ bụla dara na ule nnọdụ). E wuru ya na `open-sse/services/combo/pinRecovery.ts` site na ndị a wepụrụ nke e chịkọtara na `targetResolution.ts`.
- A leghara igodo niile maka otu provider anya → chọọ ma ọnọdụ circuit breaker MA `rateLimitedUntil`/`testStatus` nke njikọ ọ bụla.
- A wepụrụ provider kpamkpam mgbe windo nrụzi gachara → koodu na-agụ `state` raw kama `getStatus()`/`canExecute()`.
- Otu igodo dara, ndị ọzọ kwesịrị ịrụ ọrụ → họrọ connection cooldown karia circuit breaker.
- Naanị otu model dara → họrọ model lockout karia connection cooldown.
- Ọnọdụ kwesịrị ịzọlite onwe ya ma ọ naghị eme ya → chọọ timestamp nke oge ọhụrụ na ụzọ ịgụ na-emelite ọnọdụ gụchara. Ọnọdụ kpamkpam chọrọ mgbanwe aka.

---

## Ekwenyere na enweghị ụdị

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` agbanyụrụ na ndabara ma enwere ike ịme ya na-enweghị ịmalitegharị. Ọ na-emetụta njikọ OpenAI na-adịgide adịgide, yana njikọ dakọtara yana mmecha nkata elu ma ọ bụ nzaghachi nzaghachi. HTTP 404 doro anya ga-achọpụtarịrị ụdị ezigara na mgbago elu. Arịrịọ abụọ nọọrọ onwe ha n'ime awa 24 na-akwado enweghị njikọ ahụ, ngbanwe, njedebe njedebe na ụdị. Nkwenye ga-agwụ ụbọchị 30 ka nlele nke abụọ gachara. Nzaghachi na-aga nke ọma anabatara maka otu akụkụ ahụ na-ekpochapụ ya, na mgbanwe nzere ma ọ bụ njedebe na-enye njikọ emelitere ka ọ bụrụ nlegharị anya ọhụrụ. Nyocha ka nwere ike ịlele ihe nlereanya ahụ, na ọdịda ha adịghị etinye aka na nkwenye.

Ntugharị na-amafe ebumnobi enwetara ma ka nwere ike họrọ njikọ ọzọ ma ọ bụ ebumnuche ngwakọta. Ọ bụrụ na enweghị ebumnuche ka tozuru oke n'ihi enweghị nkwenye ekwenyesiri ike, nkata ozugbo ga-alaghachi `404 model_not_found`. Ọgwụgwụ ahụ anaghị enye `Retry-After` chere onye ahịa ihu. A na-ejikwa visibiliti katalọgụ na oyi nkịtị dị iche iche.

<a id="runtime-state--agent-quick-reference"></a>

## Oge ojiri gaa steeti — nnọchite ngwa ngwa

> Ebufere verbatim site na `AGENTS.md` → "Resilience Runtime State" (PR #12743) ya mere onye nduzi onye nnọchi anya na-anọ n'okpuru mmefu ego ọnọdụ 40k. Ọ bụ condensed, ndị nnọchiteanya chere ihu nke ngalaba n'elu; ngalaba ndị e depụtara ọnụ ka bụ ntụaka zuru oke.

OmniRoute nwere usoro atọ metụtara mana dị iche iche-ọdịda nwa oge. Debe oke ha iche mgbe ị na-emezi omume ụzọ ụzọ. Hụ [eserese resilience nke oyi akwa 3](../diagrams/exported/resilience-3layers.svg) (isi iyi: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) maka maapụ nlere anya.

### Onye na-agbaji sekit

**Oke** : onye na-eweta ya niile, dịka `glm`, `openai`, `anthropic`.

**Ebumnuche** : kwụsị iziga okporo ụzọ gaa na onye na-eweta nke na-adaghachi ugboro ugboro na ọkwa upstream/service, ya mere otu onye na-enye ahụike adịghị ebelata arịrịọ ọ bụla.

**Mmejuputa** :

- Isi klas: `src/shared/utils/circuitBreaker.ts`
- Mkparịta ụka gate/execution wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Oge ojiri gaa API: `src/app/api/monitoring/health/route.ts`
- Ihe mkpuchi nkekọrịtara: `open-sse/services/accountFallback.ts`
- Tebụlụ steeti akagidere: `domain_circuit_breakers`

**Steeti** (4 — `src/shared/utils/circuitBreaker.ts`:

- `CLOSED`: a na-anabata okporo ụzọ nkịtị.
- `DEGRADED`: mgbanaka ịdọ aka ná ntị mmalite — ọdịda gafere n'ókè mmebi mana ọ bụghị ọnụ ụzọ nkwụsị; okporo ụzọ ka na-aga, dashboards na-egosi ịdọ aka ná ntị. Nnwale njikọ dị irè ma ọ bụ windo dị jụụ na-enweghị ọdịda ọhụrụ na-eweghachi ya na `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` nwere windo).
- `OPEN`: egbochiri onye na-eweta ya nwa oge; Ndị na-akpọ oku na-enweta nzaghachi ghe oghe ma ọ bụ ụzọ mkpọmkpọ na-amafe na ebumnuche ọzọ.
- `HALF_OPEN`: ịtọgharịa oge agafeela; hapụ arịrịọ nyocha. Ihe ịga nke ọma na-emechi ihe nbibi, ọdịda ga-emepe ya ọzọ.

**Ihe ndabara** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, eripịa ya site `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` na `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` na `src/sse/handlers/chatHelpers.ts`). Onye na-eweta ihe niile na-agba ọsọ na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profaịlụ  | na-eweda ala na | na-emepe na (`circuitBreakerThreshold`) | tọgharịa (`circuitBreakerReset`) |
| --------- | --------------: | --------------------------------------: | -------------------------------: |
| OAuth     |             `5` |                                     `8` |                            `60s` |
| igodo API |             `7` |                                    `12` |                            `30s` |

Profaịlụ `local` (`2` ọdịda / `15s`) dịkwa na `PROVIDER_PROFILES`, mana anaghị etinye ya n'ime onye na-agbaji: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) na-anabata `oauth` ma ọ bụ `apikey`, na `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) weghachi otu n'ime abụọ ahụ (ndị na-enyeghị aha na-enweta `apikey`).

`PROVIDER_PROFILES` na-akọwakwa `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) na `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, ebe ụkpụrụ mpaghara na-adịghị agwụ agwụ maka otu ihe kpatara ya dị n'elu: ike ndị a** ọnụ ụzọ mpio nke Nwepu-na Global Provider Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, ndabara kwụsịrị) — ntinye ọkwa onye na-eweta na `open-sse/services/providerCooldownTracker.ts` na-agụta dị ka jụrụ oyi mgbe `providerFailureThreshold` dara n'ime `providerFailureWindowMs`, wee mee ka ọ dị jụụ maka `providerCooldownMs`. Ha bụ NOT ọnụ ụzọ onye nbibi dị ndụ — adịghị emegharị ha na-atụ anya omume mmebi. Ihe ndabara ọ bụla nwere ike ịkagbu site na `OMNIROUTE_PROVIDER_BREAKER_*` na `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; Tebụlụ ntụaka oge ojiri gaa na-ebi na `docs/architecture/RESILIENCE_GUIDE.md`.

Naanị ọkwa ọdịda ọkwa onye na-eweta ga-eme ka onye na-eweta ihe mebiri:

```ts
(408, 500, 502, 503, 504);
```

Etugharịla onye na-eweta ihe niile maka njehie account/key/model nkịtị dịka ọtụtụ `401`, `403`, ma ọ bụ `429`. Ndị ahụ na-esonyekarị na nkwụsị njikọ ma ọ bụ mkpọchi ihe nlereanya. Onye na-eweta igodo API `403` kwesịrị ị nwetaghachi ọ gwụla ma ewepụtara ya dị ka njehie provider/account njedebe.

Onye na-agbaji na-eji mgbake ume ume, ọ bụghị oge ndabere. Mgbe `OPEN` kubie ume, na-agụ dị ka `getStatus()`, `canExecute()`, na `getRetryAfterMs()` na-eme ka steeti ahụ nwee ume ka ọ `HALF_OPEN`, ya mere dashboards na ndị na-ewu ihe nhọpụta anaghị anọgide na-ewepụ onye na-eweta kubie ume ruo mgbe ebighị ebi.

### Jikọọ Jikọọ

**Oke** : otu onye na-enye connection/account/key.

**Ebumnuche** : mafee otu key/account ọjọọ nwa oge ka ị na-ahapụ njikọ ndị ọzọ maka otu onye na-eweta ka ọ gaa n'ihu na-enye arịrịọ.

**Mmejuputa** :

- Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Akaụntụ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Ngụkọ jụrụ oyi: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ntọala: `src/lib/resilience/settings.ts`

Mpaghara ndị dị mkpa na njikọ ndị na-eweta:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

N'oge nhọrọ akaụntụ, a na-amafe njikọ mgbe:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns dịkwa umengwụ: mgbe `rateLimitedUntil` dị n'oge gara aga, njikọ ahụ ga-erukwa ọzọ. Na iji ihe ịga nke ọma, `clearAccountError()` na-ekpochapụ `testStatus`, `rateLimitedUntil`, mpaghara njehie, na `backoffLevel`.

Àgwà jụrụ oyi njikọ:

- OAuth base cooldown: `5s`.
- Ntugharị isi igodo API: `3s`.
- API-key `429` kwesịrị ịhọrọ nlegharị anya mgbagharị mgbago elu (`Retry-After`, nkụnye eji isi mee, ma ọ bụ ederede nrụpụta ntụgharị) mgbe ọ dị.
- Ọdịda enwere ike nwetaghachi ugboro ugboro na-eji ihe nkwụghachi azụ nke exponential:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Onye na-eche nche na-egbochi égbè eluigwe na-egbochi ọdịda nke otu oge na otu njikọ site na ịgbatị oyi oyi ma ọ bụ okpukpu abụọ na-abawanye `backoffLevel`.

Steeti ndị dị n'ọnụ ọnụ abụghị ntụ oyi. `banned`, `expired` (nke na-aghọ ọnụ naanị mgbe N bounded emegharịghachi site `EXPIRED_RETRY_MAX`), na `credits_exhausted` e bu n'obi ka ọ ghara ịdị ruo mgbe credentials/settings gbanwere ma ọ bụ onye ọrụ megharịa ha. Edeghachila steeti ọnụ nwere ọnọdụ nkwụsịtụ na-adịru nwa oge.

### Mkpọchi nlereanya

**Oke** : onye na-eweta + njikọ + nlereanya.

**Ebumnuche** : zere imebi njikọ niile mgbe naanị otu ụdị adịghị ma ọ bụ oke oke maka njikọ ahụ.

Ọmụmaatụ:

- Ndị na-eweta oke ihe nlereanya na-eweghachi `429`.
- Ndị na-eweta mpaghara na-eweghachi `404` maka otu ụdị efu.
- Ọdịda ikike mode/model akọwapụtara onye na-eweta dị ka ụdị Grok ahọpụtara.

Mkpọchi Model na-ebi na `open-sse/services/accountFallback.ts` wee hapụ otu njikọ ahụ gaa n'ihu na-ejere ụdị ndị ọzọ ozi.

### Ntuzi nbibi

- Ọ bụrụ na ahapụchara igodo niile maka onye na-eweta ya, lelee ma steeti ndị na-eweta ihe na-eweta yana `rateLimitedUntil`/`testStatus` njikọ ọ bụla.
- Ọ bụrụ na onye na-eweta egosi na ewepụrụ kpamkpam mgbe mpio nrụpụta, lelee ma koodu ọ na-agụ `state` raw kama iji `getStatus()`/`canExecute()`.
- Ọ bụrụ na otu igodo ndị na-eweta ọrụ daa mana ndị ọzọ kwesịrị ịrụ ọrụ, họrọ njikọ jụrụ oyi karịa onye na-eweta ihe.
- Ọ bụrụ na naanị otu ụdị ada ada, na-ahọrọ mkpọchi nlereanya karịa njikọ jụrụ oyi.
- Ọ bụrụ na steeti kwesịrị ị nwetaghachi onwe ya, ọ ga-enwerịrị oge timestamp/reset n'ọdịnihu yana ụzọ ịgụ ihe na-eme ka steeti kubie ume. Ọkwa ọkwa na-adịgide adịgide chọrọ nzere ntuziaka ma ọ bụ mgbanwe nhazi.

---

## Ihe Nbipụta Aka TLS & Nzuzo

Akapọrọ nzuzo pụrụ iche nke provider (JA3/JA4, CCH, obfuscation) n'ụzọ dị iche — lee `docs/security/STEALTH_GUIDE.md` (git; anaghị etinye ya n'ime `/docs`).

---

## Nnwale resilience (Phase 8 · Block C)

Ezughị nnwale unit maka lọjịk resilience, nnwale atọ na-ahụ runtime n'okpuru ọnọdụ stress/ọdịda n'ezie (ha niile bụ integration/nightly — ọ dịghị n'ime ha na-egbochi PR):

| Nnwale      | Ihe                                                                                                                                                                                               | Mmege                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Nodụ fake-upstream na-etinye latency/reset/timeout/503 n'ezie; na-achọpụta na circuit breaker na-emeghe/na-alaghachi ma `checkFallbackError` na-akọwa 503 dị ka fallback a nwere ike iweghachite. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | Ihe dị ka stream 500 kwa `createSSEStream` n'okpuru `--expose-gc`; ọ dara ma ọ bụrụ na heap eto gafee oke (OOM guard #3069).                                                                      | `npm run test:heap`                      |
| k6 soak     | Ibu na-adịgide megide `/api/monitoring/health`; oke p95/njehie.                                                                                                                                   | `k6 run tests/load/k6-soak.js` (nightly) |

`.github/workflows/nightly-resilience.yml` na-ahazi ya (cron + dispatch). Na `test:integration` ndabara, chaos na heap na-agafe onwe ha (na-enweghị `RUN_CHAOS_INT`/`--expose-gc`).

---

## Hụkwa

- [Ntuziaka Architecture](./ARCHITECTURE.md) — Architecture sistemu na ihe ndị dị n'ime ya
- [Ntuziaka Onye Ọrụ](../guides/USER_GUIDE.md) — Ndị na-enye, combo, njikọ CLI
- [Injin Auto-Combo](../routing/AUTO-COMBO.md) — Ntụle ihe 16, ngwugwu mode
