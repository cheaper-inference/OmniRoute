# Resilience Guide (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute પાસે ત્રણ અલગ પરંતુ સંબંધિત સ્થિતિસ્થાપકતા પદ્ધતિઓ છે. દરેકનો એક અલગ અવકાશ અને હેતુ છે. રૂટીંગ વર્તનને ડીબગ કરતી વખતે તેમને અલગ રાખો.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> સ્ત્રોત: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **સ્થિતિસ્થાપકતા ટૉગલ માટે Env-vs- ડેશબોર્ડ અગ્રતા.** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — માત્ર _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) સપ્લાય કરે છે. `resilienceSettings` માં બુલિયન ચાલુ રહે છે (ડેશબોર્ડ →** સેટિંગ્સ → સ્થિતિસ્થાપકતા** / `PATCH /api/resilience`, `key_value` માં સંગ્રહિત ) env મૂલ્ય પર જીત મેળવે છે: જ્યારે પણ અસ્તિત્વમાં હોય ત્યારે નોર્મલાઇઝેશન (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) સંગ્રહિત બુલિયનને રાખે છે. ડિપ્લોયમેન્ટ પર આવા env var ને `true` પર સેટ કરવું જ્યાં ડેશબોર્ડ પહેલેથી જ `false` સાચવે છે તેથી કંઈપણ બદલાતું નથી — ટૉગલને ફ્લિપ કરો.** સેટિંગ્સ → સ્થિતિસ્થાપકતા** (અથવા સંગ્રહિત ફીલ્ડ સાફ કરો).

## 1. પ્રદાતા સર્કિટ બ્રેકર

**અવકાશ:** સમગ્ર પ્રદાતા (દા.ત., `glm`, `openai`, `anthropic`).

**હેતુ:** upstream/service સ્તરે વારંવાર નિષ્ફળ જતા પ્રદાતાને ટ્રાફિક મોકલવાનું બંધ કરો.

**અમલીકરણ:**

- મુખ્ય વર્ગ: `src/shared/utils/circuitBreaker.ts`
- વાયરિંગ: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- સ્થિતિ API: `GET /api/monitoring/health`
- API રીસેટ કરો : `POST /api/resilience/reset`
- આવરણો: `open-sse/services/accountFallback.ts`
- DB ટેબલ: `domain_circuit_breakers`

**રાજ્યો:**

- `CLOSED` — સામાન્ય ટ્રાફિકની મંજૂરી છે
- `DEGRADED` — ટ્રાફિકને હજુ પણ મંજૂરી છે, પરંતુ એલિવેટેડ પ્રદાતાની નિષ્ફળતાઓ ટ્રૅક કરવામાં આવી રહી છે; પર્યાપ્ત સફળતાઓ પર, માન્ય કનેક્શન ટેસ્ટ પર, અથવા નવી નિષ્ફળતા વગર (તેની `cooldownByKind` મૂલ્ય, અન્યથા `resetTimeout`, × `maxBackoffMultiplier`, ઓછામાં ઓછું એક કૂલડાઉન) માટે સૌથી લાંબી `OPEN` હોલ્ડ પછી `CLOSED` પર પાછા ફરે છે.
- `OPEN` — પ્રદાતા અસ્થાયી રૂપે અવરોધિત; કોમ્બો રૂટીંગ તેને છોડી દે છે
- `HALF_OPEN` — રીસેટ સમયસમાપ્તિ વીતી ગઈ; તપાસની વિનંતીને મંજૂરી

**રૂપરેખાંકિત ડિફોલ્ટ્સ (`open-sse/config/constants.ts`, ડેશબોર્ડ → સેટિંગ્સ → સ્થિતિસ્થાપકતામાં ખુલ્લું છે):**

| વર્ગ    | ખાતે અપમાનિત | વાગ્યે ખુલે છે  | સમયસમાપ્તિ રીસેટ કરો |
| ------ | ----------- | ---------- | ------------------ |
| OAuth  | 5 નિષ્ફળતા   | 8 નિષ્ફળતા  | 60                 |
| API-કી | 7 નિષ્ફળતા   | 12 નિષ્ફળતા | 30                 |

જ્યારે પ્રદાતા `DEGRADED` માં પ્રવેશ કરે છે ત્યારે`degradationThreshold` નિયંત્રણ કરે છે; જ્યારે તે ખુલે છે અને છોડવામાં આવે છે ત્યારે `failureThreshold` નિયંત્રણ કરે છે. `PROVIDER_PROFILES.local` (2 નિષ્ફળતા / 15s) `open-sse/config/constants.ts` માં વ્યાખ્યાયિત થયેલ છે પરંતુ** હજુ સુધી વાયર નથી** : `getProviderCategory()` માત્ર `oauth` અથવા `apikey` પરત કરે છે, તેથી સ્થાનિક પ્રદાતાઓ OAuth અથવા API-કી પ્રોફાઇલનો ઉપયોગ કરે છે.

**ટ્રિપ કોડ્સ:** માત્ર પ્રદાતા-સ્તરની સ્થિતિઓ `[408, 500, 502, 503, 504]`. એકાઉન્ટ-લેવલની ભૂલો માટે NOT ટ્રિપ કરો (મોટાભાગની 401/403/429 — જે કૂલડાઉન અથવા લોકઆઉટ સાથે સંબંધિત છે).

**આળસુ પુનઃપ્રાપ્તિ:** જ્યારે `OPEN` સમાપ્ત થાય છે, `getStatus()`, `canExecute()`, `getRetryAfterMs()` ને `HALF_OPEN` પર તાજું કરો. તે જ વાંચે છે (અને પછીની નિષ્ફળતા) વાસી `DEGRADED` `CLOSED` પર પાછું ક્ષીણ કરે છે. કોઈ બેકગ્રાઉન્ડ ટાઈમરની જરૂર નથી.

---

### વૈશ્વિક પ્રદાતા કૂલડાઉન પસંદ કરો (વિંડો ગેટ)

ચોથું,** પસંદ કરો** સ્તર (`PROVIDER_COOLDOWN_ENABLED`, ડિફોલ્ટ** બંધ** ) `open-sse/services/providerCooldownTracker.ts` માં નિષ્ફળ પ્રદાતાઓની ક્રોસ-રિક્વેસ્ટ મેમરી રાખે છે, કોમ્બો લક્ષ્ય રીઝોલ્યુશન દ્વારા સલાહ લેવામાં આવે છે જેથી સળંગ કોમ્બો વિનંતીઓ પ્રદાતાને ફરીથી ચાલવાનું બંધ કરે છે જે હમણાં જ નિષ્ફળ જાય છે. પ્રદાતા-સ્તરની એન્ટ્રીઓ `PROVIDER_PROFILES` વિન્ડો ગેટનું સન્માન કરે છે:

| પ્રોફાઇલ | (`providerFailureThreshold`) પછીની સફર | અંદર (`providerFailureWindowMs`) | (`providerCooldownMs`) માટે ઠંડુ |
| ------- | -------------------------------------: | ------------------------------: | ----------------------------: |
| OAuth   |                                   `10` |                         `15min` |                        `5min` |
| API કી  |                                   `15` |                         `30min` |                       `10min` |

પ્રદાતા થ્રેશોલ્ડની નીચે છે** નથી** ઠંડક ગણવામાં આવે છે; સફળતા બારી સાફ કરે છે. કનેક્શન-લેવલ એન્ટ્રીઓ (`provider:connectionId`) તેના બદલે ઘાતાંકીય `minRetryCooldownMs → maxRetryCooldownMs` બેકઓફ રાખે છે. ઓવરરાઇડ્સ: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. રીગ્રેશન ગાર્ડ: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. કનેક્શન કૂલડાઉન

**અવકાશ:** સિંગલ પ્રદાતા connection/account/key.

**હેતુ:** એક ખરાબ કી છોડો જ્યારે સમાન પ્રદાતા માટેના અન્ય જોડાણો સેવા આપતા રહે છે.

**અમલીકરણ:**

- અનુપલબ્ધ તરીકે ચિહ્નિત કરો: `src/sse/services/auth.ts::markAccountUnavailable()`
- પસંદગી: સમાન ફાઇલમાં `getProviderCredentials*`
- કૂલડાઉન કેલ્ક: `open-sse/services/accountFallback.ts::checkFallbackError()`
- સેટિંગ્સ: `src/lib/resilience/settings.ts`

**કનેક્શન દીઠ ક્ષેત્રો:**

- કૂલડાઉન સમાપ્ત થાય ત્યાં સુધી`rateLimitedUntil` — ટાઇમસ્ટેમ્પ
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ઘાતાંકીય બેકઓફ કાઉન્ટર

**ડિફૉલ્ટ કૂલડાઉન્સ:**

- OAuth આધાર: 5s
- API-કી આધાર: 3s
- API-key 429: અપસ્ટ્રીમ `Retry-After`/reset headers/parseable રીસેટ ટેક્સ્ટ પસંદ કરે છે
- બેકઓફ: `baseCooldownMs * 2 ** failureIndex`

**પ્રદાતા દીઠ ફરી પ્રયાસ વિલંબ.** પ્રદાતાના વિગત પૃષ્ઠમાં a છે** વિલંબનો ફરી પ્રયાસ કરો** પસંદ કરો (ઓટો, 15 સે. સુધી 1h). તે `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` દ્વારા) બચાવે છે. જ્યારે દર-મર્યાદા ભૂલ કોઈ અપસ્ટ્રીમ પુનઃપ્રયાસ સંકેત ધરાવતું નથી, ત્યારે તે મૂલ્ય પ્રદાતા માટે સ્કેલ કરેલ બેકઓફને બદલે છે અને `backoffLevel` ને 0 (`open-sse/services/rotationConfig.ts::overrideFor`) પર રીસેટ કરે છે. દર-મર્યાદિત ભૂલ માટે અગ્રતા, સર્વોચ્ચ પ્રથમ: અપસ્ટ્રીમ ફરીથી પ્રયાસ સંકેત, પછી પ્રતિ-કનેક્શન `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, પછી પ્રતિ-પ્રદાતા પુનઃ પ્રયાસ વિલંબ, પછી env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, પછી સ્કેલ કરેલ બેકઓફ. ઓટો ફીલ્ડ દૂર કરે છે. તે માત્ર દર-મર્યાદાના કારણને અસર કરે છે, ક્યારેય ટર્મિનલ સ્ટેટ્સ નહીં.

**પ્રદાતા દીઠ આંતરિક `Retry-After` ટોચમર્યાદા.** એક વૈકલ્પિક `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (પૂર્ણાંક, 1–2592000, `PATCH /api/resilience`, ડિફૉલ્ટ રૂપે ખાલી) એ NEW આંતરિક પ્રતીક્ષાને બંધબેસે છે જે અપસ્ટ્રીમ `Retry-After` હેડરમાંથી આવે છે: `checkFallbackError()` માં connection/model કૂલડાઉન, સ્ટ્રીમિંગ અને નોન-સ્ટ્રીમિંગ ભૂલ પાથ દ્વારા વાંચવામાં આવતી આંતરિક રાહ Codex `internalRetryAfterMs` the key-use ઠંડક તે `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) તરીકે અસરકારક પ્રોફાઇલમાં ઉકેલે છે. નિયમો:

- સેટિંગ સેવ થયા પછી માત્ર રાહ જોવામાં આવે છે. પહેલાથી જ સંગ્રહિત કૂલડાઉન તેમના મૂળ સમયે સમાપ્ત થાય છે.
- સીલિંગ સેટ સાથે, `Retry-After` સખત રીતે વાંચવામાં આવે છે: હકારાત્મક સંપૂર્ણ સેકન્ડ અથવા ભાવિ HTTP તારીખ. `60junk`, `-1`, `0`, `1.5` અને સમયસીમા સમાપ્ત થયેલ તારીખો કાઢી નાખવામાં આવે છે, અને માન્ય `X-RateLimit-Reset` હજુ પણ તેની મૂળ અવધિ સાથે લાગુ પડે છે (તે ક્યારેય મર્યાદિત નથી).
- સ્પષ્ટ નિયમ કૂલડાઉન, દૈનિક (TPD), સાપ્તાહિક અને સત્ર ક્વોટા પાથ, શરીર/`RetryInfo` સંકેતો અને સિન્થેટીક ગેટવે રીસ્ટેટમેન્ટ તેમની પોતાની સમયમર્યાદા રાખે છે.
- ક્લાયંટને પાછા મોકલવામાં આવેલ `Retry-After` આ સેટિંગ દ્વારા સ્ટ્રીમિંગ અને નોન-સ્ટ્રીમિંગ ભૂલોમાં, મૂલ્ય સાથે અથવા તેના વિના, એકસરખું બંધાયેલું નથી: તે અપસ્ટ્રીમ મોકલવામાં આવ્યું હોય તેમ જ રહે છે, ફક્ત `CLIENT_RETRY_AFTER_MAX_SECONDS` ને આધીન છે.
- કોઈ મૂલ્ય વિનાનો પ્રદાતા અગાઉના વર્તનને બરાબર રાખે છે. ત્યાં કોઈ લક્ષણ ધ્વજ નથી.

**ગર્જના વિરોધી ટોળાં રક્ષક:** વધુ પડતા વિસ્તરણ કૂલડાઉન અથવા ડબલ-ઇન્ક્રિમેન્ટિંગ `backoffLevel` થી સહવર્તી નિષ્ફળતાઓને અટકાવે છે.

**કન્કરન્સી-મર્યાદા 429 બેકઓફ સીડી પર ચઢતા નથી.** એક `429` કે જેનું શરીર સહવર્તી મર્યાદાની જાણ કરે છે ("ઘણી બધી સહવર્તી વિનંતીઓ", "સમાંતર મર્યાદા", "સમાંતર વિનંતી મર્યાદા", GLM `并发数过高`) નો અર્થ છે ખાતું સ્વસ્થ પરંતુ વ્યસ્ત છે. `checkFallbackError()` કારણ `concurrency_limited` પરત કરે છે : હવે પછીના કનેક્શનમાં નિષ્ફળ જાઓ, નિશ્ચિત `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) અથવા અપસ્ટ્રીમ ફરીથી પ્રયાસ સંકેત માટે આને ઠંડુ કરો, `backoffLevel` યથાવત રાખો અને `skipProviderBreaker` સેટ કરો. સ્પષ્ટ ક્વોટા બૉડી હજી પણ જીતે છે, તેથી ક્વોટા પૅટર્ન સાથે મેળ ખાતી બૉડી પણ ક્વોટાનો ચુકાદો જ રહે છે. તપાસ: `looksLikeConcurrencyLimit()` માં `src/shared/utils/classify429.ts`; ચુકાદો: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (બ્રેકરનું `FailureKind`) યથાવત છે અને હજુ પણ આ સંસ્થાઓ માટે `rate_limit` વાંચે છે.

**સ્ટ્રીમ કન્ટેન્ટ સ્ટોલ એકાઉન્ટને ઠંડું પાડતા નથી.** જ્યારે કન્ટેન્ટ-સ્ટોલ વોચડોગ (`open-sse/utils/streamHandler.ts`) એ સ્ટ્રીમ છોડી દે છે જેણે સમયસર કોઈ મોડલ આઉટપુટ મોકલ્યું નથી, ત્યારે `markAccountUnavailable()` કનેક્શન પરની ભૂલને રેકોર્ડ કરે છે પરંતુ કોઈ કૂલડાઉન સેટ કરતું નથી: સ્ટોલ તે વિનંતીનો છે, મોટાભાગે કોઈ આઉટપુટ વિના લાંબા તર્કનો વળાંક. ઓપરેટરો `resilienceSettings.streamStallCooldown.enabled` (ડિફોલ્ટ `false`) સાથે પાછા પસંદ કરી શકે છે.

**`p2c` એકાઉન્ટ પસંદગી માટે લેટન્સી સિગ્નલ પસંદ કરો.** દરેક મોકલેલ પ્રયાસ તેના સમય-થી-પ્રથમ-બાઇટ અને કનેક્શન દીઠ પરિણામ (અને કનેક્શન + મોડલ દીઠ) ઇન-મેમરી રોલિંગ વિન્ડોમાં રેકોર્ડ કરે છે: છેલ્લા 20 નમૂનાઓ 15 મિનિટની અંદર (`open-sse/services/connectionLatencyTracker.ts`, `src/sse/handlers/chatHelpers.ts` માં `safeLogEvents()` થી રેકોર્ડ કરવામાં આવે છે). જ્યારે `resilienceSettings.p2cLatency.weight` `0` (શ્રેણી 0-20, ડિફોલ્ટ `0` = ઑફ) થી ઉપર હોય, ત્યારે `src/sse/services/auth.ts` માં `compareP2CConnections()` જોડીના દરેક ઉમેદવાર માટે `weight` પોઈન્ટ સુધી ઉમેરે છે. તેમાંથી અડધો ભાગ ઝડપી ઉમેદવારના ગુણોત્તર તરીકે લેટન્સીમાંથી આવે છે (બમણી ધીમી પૂર્ણ અડધી લે છે) અને અડધી રોલિંગ એરર રેટમાંથી. આ શબ્દ ત્યારે જ લાગુ થાય છે જ્યારે બંને ઉમેદવારો પાસે ઓછામાં ઓછા 3 નમૂનાઓ હોય, તેથી નવા ખાતાઓને દંડ કરવામાં આવતો નથી, અને તેની ટોચમર્યાદા ક્વોટા-અવરોધિત અને ક્વોટા-ખમાયેલી દંડની નીચે રહે છે. તે નિયમનો અર્થ છે કે ધીમા ખાતું ક્યારેય અજમાવવામાં ન આવ્યું હોય તેની સામે ટાઈ જીતવાનું ચાલુ રાખે છે, તેથી અજમાયશ ન કરનારને તેના પ્રથમ નમૂનાઓ ક્યારેય મળતા નથી. `p2cLatency.oneSidedFloorMs` (શ્રેણી 0-600000, ડિફૉલ્ટ `0` = ઑફ) એકતરફી સરખામણીમાં પસંદ કરે છે: જ્યારે માત્ર એક ઉમેદવાર પાસે 3 નમૂનાઓ હોય, તો તે લેટન્સી પેનલ્ટી લે છે જો તેની સરેરાશ TTFB ફ્લોરની ઉપર હોય, ફ્લોર સામે માપવામાં આવે (ફ્લોર સંપૂર્ણ અડધો ભાગ લે છે) અને તેની અડધી ભૂલ-દર. અયોગ્ય ઉમેદવારને ક્યારેય દંડ કરવામાં આવતો નથી. તે તેની પોતાની કોઈ સર્કિટ ઉમેરતું નથી: નિષ્ફળ ખાતા હજુ પણ કૂલડાઉન, લોકઆઉટ અને બ્રેકર સ્તરો દ્વારા નિયંત્રિત થાય છે. એકતરફી ફ્લોર ઉમેરવા માટે તેને `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, અથવા `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` સાથે સેટ કરો.

**રિઝનિંગ ફ્રેમ્સ સામગ્રી-સ્ટોલ બજેટને પુનઃપ્રારંભ કરે છે.** તર્કનું મોડેલ તેના પ્રથમ દૃશ્યમાન ટોકન પહેલાં મિનિટો માટે વિચારી શકે છે: Claude `thinking_delta` ફ્રેમ્સને સ્ટ્રીમ કરે છે જેની વિચારસરણી ટેક્સ્ટ ખાલી હોઈ શકે છે, અને પ્રતિભાવો API એક પછી એક તર્ક આઇટમને સ્ટ્રીમ કરે છે. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) આ ફ્રેમ્સને ઓળખે છે, અને વોચડોગ ટર્નને રદ કરવાને બદલે દરેક પર તેનું બજેટ ફરીથી શરૂ કરે છે. તેઓ હજુ પણ મોડેલ આઉટપુટ નથી, તેથી એક વળાંક જે ફક્ત તર્ક સાથે સમાપ્ત થાય છે તે હજુ પણ ખાલી તરીકે નોંધવામાં આવે છે, અને વળાંક જે તર્કને અટકાવે છે અને માત્ર હૃદયના ધબકારા મોકલે છે તે હજુ પણ વૉચડોગને ટ્રિપ કરે છે.

બિન-ખાલી સહી સાથેKiro ની બાઈનરી `reasoningContentEvent` ફ્રેમ્સ એક્ઝિક્યુટર દ્વારા ખાલી `reasoning_content` ડેલ્ટા તરીકે આ તર્ક પ્રવૃત્તિને સાચવે છે. સહી ફોરવર્ડ કરવામાં આવતી નથી. મેટાડેટા, અપૂર્ણ ફ્રેમ્સ અને ખાલી હસ્તાક્ષરો સામગ્રી બજેટને પુનઃપ્રારંભ કરતા નથી; સ્વતંત્ર સક્રિય-સ્ટ્રીમ સમયસમાપ્તિ અને ક્લાયંટ કેન્સલેશન હજુ પણ લાગુ પડે છે (`open-sse/executors/kiro/reasoning.ts`).

**ટર્મિનલ સ્ટેટ્સ (NOT cooldowns):**

- `banned` — પ્રતિબંધિત-કીવર્ડ / એકાઉન્ટ-બેન ડિટેક્શન દ્વારા સેટ કરવામાં આવે છે (જુઓ [BAN_DETECTION](../security/BAN_DETECTION.md) ). અપસ્ટ્રીમ પ્રતિ-વિનંતી ઇનકાર (`request_rejected`, દા.ત. Anthropic OAuth 403 "વિનંતી મંજૂર નથી") તેને ક્યારેય સેટ કરતા નથી: તે કનેક્શન અને મોડેલ દીઠ ગણવામાં આવે છે અને તે મોડેલને `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) પર વધતા જતા કૂલડાઉન સાથે પરિભ્રમણમાંથી બહાર કાઢે છે, અથવા જ્યારે કોઈ મોડેલ — `open-sse/services/requestRejectedStreak.ts` જાણીતું ન હોય ત્યારે કનેક્શનને ઠંડુ કરો.
- `expired` (બાઉન્ડેડ પુનઃપ્રયાસો પછી ટર્મિનલ પર સંક્રમણ — `EXPIRED_RETRY_MAX = 3` ઘાતાંકીય બેકઓફ — સાથે જેથી ક્ષણિક OAuth ભૂલો એકાઉન્ટ કાયમી ધોરણે નિષ્ક્રિય થાય તે પહેલાં સ્વ-સાજા થઈ શકે છે)
- `credits_exhausted`

જ્યાં સુધી ઓળખપત્રો બદલાય નહીં અથવા ઑપરેટર તેમને ફરીથી સેટ ન કરે ત્યાં સુધી આ ચાલુ રહે છે. ક્ષણિક કૂલડાઉન સ્થિતિ સાથે ટર્મિનલ સ્ટેટ્સને ઓવરરાઇટ કરશો નહીં.

**આળસુ પુનઃપ્રાપ્તિ:** જ્યારે `rateLimitedUntil` ભૂતકાળ થઈ જાય, ત્યારે જોડાણ ફરીથી પાત્ર બને છે. સફળ ઉપયોગ પર, `clearAccountError()` તમામ ભૂલ ક્ષેત્રોને સાફ કરે છે.

### પ્રતિ-કનેક્શન કૂલિંગ ઓપ્ટ-આઉટ (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` દરેક ક્ષણિક નિષ્ફળતા દ્વારા કનેક્શનને રૂટેબલ રાખે છે. ભૂલ હજુ પણ રેકોર્ડ થયેલ છે (`lastError`, `errorCode`), પરંતુ:

- સતત ઠંડક ક્યારેય વળગી રહેતી નથી: `src/lib/db/providers.ts` માં `buildMergedConnectionUpdate()` ભાવિ `rateLimitedUntil`, એક ક્ષણિક `testStatus` (`unavailable` / `rate_limited`) અને `backoffLevel` થ્રુ `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) ડ્રોપ કરે છે, જે પણ લેખકે તેમને બનાવ્યા છે; `setConnectionRateLimitUntil()` એ નો-ઓપ છે;
- ધ્વજને સક્ષમ કરવાથી તે સાફ થાય છે જે પહેલાથી જ ચાલુ હતું, અને `clearCoolingForOptedOutConnections()` સ્ટાર્ટઅપ પર આવી પંક્તિઓ સાફ કરે છે;
- મોડલ લોકઆઉટ્સ (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex ચાઇલ્ડ (codex/spark) કૂલડાઉન્સ, કનેક્શન-સ્કોપ્ડ સર્કિટ બ્રેકર, કૉમ્બો પ્રતિ-કનેક્શન કૂલડાઉન ટ્રેકર, એકાઉન્ટ સેમાફોર બ્લોક અને દર-મર્યાદા મેનેજરના અપસ્ટ્રીમ થોભાવે છે બધા`src/lib/db/providers/rateLimit.ts` `isConnectionCoolingDisabled()`, cacheg ().

ટર્મિનલ સ્ટેટ્સ (`banned`, `expired`, `credits_exhausted`, `deactivated`) હજુ પણ કનેક્શન બહાર કાઢે છે, અને તેથી Claude "અતિરિક્ત વપરાશને અવરોધિત કરે છે" ગાર્ડ (`lastErrorSource: "extra_usage"`) ખર્ચ કરે છે, જે ઠંડકને બદલે ઓપરેટરની નીતિ છે. પ્રદાતા-વ્યાપી મિકેનિઝમ્સ (પ્રદાતા સર્કિટ બ્રેકર, પ્રદાતા કૂલડાઉન વિન્ડો) અપ્રભાવિત છે.

### Claude OAuth વપરાશ દિવાલ: નીચી-અગ્રતા લેન + સત્ર-મર્યાદા રીસેટ

**અવકાશ:** એક Claude સબ્સ્ક્રિપ્શન (OAuth) કનેક્શન. બંને લક્ષણો છે** કનેક્શન દીઠ પસંદ કરો** ( `providerSpecificData` માં કનેક્શન → Claude વિભાગ → `lowPriorityMode` / `autoLimitReset` સંપાદિત કરો, બંને ડિફોલ્ટ બંધ છે) અને મિરર Claude કોડના `/low-priority` અને `/limit-reset` આદેશો (વાયર કરાર Claude કોડ 2.1.263 માંથી કેપ્ચર થયેલ છે).

**અમલીકરણ:**

- રાજ્ય મશીન + પ્રતિભાવ વર્ગીકરણ: `open-sse/services/claudeLowPriority.ts`
- status/claim ક્લાયંટ રીસેટ કરો: `open-sse/services/claudeLimitReset.ts`
- એક્ઝિક્યુટર હૂક (હેડર ઇન્જેક્શન + સમાન-એકાઉન્ટ પુનઃપ્રયાસ): `open-sse/executors/base.ts::execute()`
- ઑપ્ટ-ઇન દ્રઢતા: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ટ્રિગર:** 5-કલાકના વપરાશની દિવાલ — a `429` જેના હેડરમાં `anthropic-ratelimit-unified-status: rejected` હોય છે અને, જ્યારે એકાઉન્ટ પાત્ર હોય, `anthropic-ratelimit-unified-slow-offer: treatment`. તે પ્રથમ દિવાલ 429 પહેલાં કંઈ મોકલવામાં આવતું નથી; એકીકૃત હેડરો વગરનો બર્સ્ટ 429 સામાન્ય કૂલડાઉન પાથમાંથી પસાર થાય છે.

**લોઅર-પ્રાયોરિટી લેન** (`lowPriorityMode`):

- દિવાલ 429 પર વહીવટકર્તા ઓફર સ્વીકારે છે અને તરત જ ફરી પ્રયાસ કરે છે** સમાન** `anthropic-usage-limit: slow` સાથે ખાતું; જ્યાં સુધી જાહેરાત `anthropic-ratelimit-unified-reset` થાય ત્યાં સુધી લેન સક્રિય રહે છે (+ 60s ગ્રેસ) અને તે વિન્ડોની દરેક વિનંતી હેડર વહન કરે છે. ઇન્ટરસેપ્ટેડ 429 ક્યારેય `handleChatCore` સુધી પહોંચતું નથી, તેથી કનેક્શન છે** નથી** કૂલડાઉનમાં મૂકો અને દૂર ફેરવવામાં આવતું નથી.
- પછીના જવાબો પર `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` લેન રાખો; `slot_busy` (429) અથવા `529` સર્વરના `anthropic-ratelimit-unified-slow-retry-after` (ડિફૉલ્ટ 20s, ક્લેમ્પ 5–600s, ± 30% જીટર) ની રાહ જુઓ અને ફરીથી પ્રયાસ કરો, `anthropic-ratelimit-unified-slow-max-wait` દ્વારા બાઉન્ડેડ (ડિફૉલ્ટ 20 મિનિટ, ક્લેમ્પ 1 મિનિટ–6 h) — પસાર થઈ ગયો અને 10 મિનિટનો અંત આવ્યો ફરીથી સ્વીકૃતિ. વિનંતીના પોતાના અપસ્ટ્રીમ-સ્ટાર્ટ ટાઈમઆઉટ (`resolveFetchStartTimeout`, 10 મિનિટ બાય ડિફૉલ્ટ) માઇનસ 5 સે માર્જિન દ્વારા પણ પ્રતીક્ષાને મર્યાદિત કરવામાં આવે છે: તે કેપ વિના 20-મિનિટની ડિફોલ્ટ મહત્તમ-પ્રતીક્ષા વિનંતીને વધુ જીવંત બનાવશે અને સ્લીપ મિડ-વેઇટને અવગણવામાં આવશે, તેના બદલે `TimeoutError` `max_wait` + ઓફની સપાટી પર આવશે.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-વિન્ડો રોલઓવર, અથવા `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (જે કોઈપણ સ્થિતિ પર `extra_usage` તરીકે સમાપ્ત થાય છે, કારણ કે ચૂકવણી કરેલ ઓવરેજ હવે દિવાલને આવરી લે છે) લેનનો અંત કરો; પ્રતિક્રિયા પછી સામાન્ય કૂલડાઉન પાથ પર વહે છે. જાહેર કરેલ બજેટ રીસેટ ન થાય ત્યાં સુધી `budget_exhausted` યાદ રાખવામાં આવે છે (≤ 8 દિવસ).
- વોલ ચેક એક્ઝિક્યુટરના પોતાના 400-સંચાલિત ઇન્ટ્રા-ટેમ્પ્ટ પુનઃપ્રયાસો (સંદર્ભ સંપાદન, thinking/effort ક્લેમ્પ્સ, પરમ ઓટો-લર્ન) પછી ચાલે છે, તેથી દિવાલ 429 કે જે ફક્ત તેમાંથી એક પ્રયાસ પર સપાટી પર આવે છે તેને કૂલડાઉન પાથ સુધી પહોંચવાને બદલે અટકાવવામાં આવે છે.
- કનેક્શન દીઠ સ્ટેટ ઇન-મેમરી છે (પુનઃપ્રારંભને ફરીથી સ્વીકારવા માટે એક વધારાની દિવાલ 429નો ખર્ચ થાય છે).

**સત્ર-મર્યાદા રીસેટ** (`autoLimitReset`, લેન પહેલાં પ્રયાસ કર્યો જ્યારે બંને ચાલુ હોય):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` બ્લોક; જ્યારે `arm: "reset"` અને `available: true`, `{ "program": "juniper_tide" }` સાથે `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` માંથી સંસ્થા UUID, બુટસ્ટ્રેપ ફોલબેક).
- `result: reset|not_limited` → વિનંતીનો પુનઃપ્રયાસ પૂર્ણ ઝડપે કરવામાં આવે છે (કોઈ ધીમા હેડર નથી). `already_used` / `not_offered` memoise `next_available_at` (ડિફોલ્ટ એક સપ્તાહ); કોઈપણ નિષ્ફળતા 15 મિનિટમાં બંધ થઈ જાય છે. રીસેટ અઠવાડિયામાં એકવાર થાય છે અને તે હજુ પણ સાપ્તાહિક મર્યાદામાં ગણાય છે.

રીગ્રેશન ગાર્ડ્સ: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### બેંક્ડ રીસેટ્સ સ્વતઃ લાગુ કરો

**અવકાશ:** Codex અને Claude સબ્સ્ક્રિપ્શન (OAuth) જોડાણો.** પસંદ કરો** : `bankedResetAutoApply` સેટિંગ બંધ છે અને ડિફૉલ્ટ રૂપે `dry-run` મોડમાં છે (સેટિંગ્સ → AI → ઑટો-એપ્લાય બેંક્ડ રીસેટ્સ).

**હેતુ:** પ્રદાતાની મર્યાદાઓ પૃષ્ઠ પર "રિડીમ" દબાવવા માટે ઓપરેટરની રાહ જોવાને બદલે, જ્યારે એકાઉન્ટ વપરાશની દિવાલ સાથે અથડાતું હોય ત્યારે તેમના પોતાના પર બેંક રીસેટનો ખર્ચ કરો.

| ક્રેડિટ પ્રકાર (`creditTypes`) | શું રિડીમ કરવામાં આવે છે                   | જ્યાં તે ચાલે છે                                       |
| --------------------------- | ------------------------------------- | ------------------------------------------------- |
| `codexCredits`              | Codex રીસેટ ક્રેડિટ્સ                     | બેકગ્રાઉન્ડ જોબ, દર 60 સે                             |
| `claudeCredits`             | Claude બેંક્ડ અનુદાન (`GRANT` ક્રેડિટ્સ)     | બેકગ્રાઉન્ડ જોબ, દર 60 સે                             |
| `claudeSessionReset`        | Claude સાપ્તાહિક સત્ર-મર્યાદા રીસેટ (ઉપર) | પાથની વિનંતી કરો, એકાઉન્ટ દીઠ ટૉગલ જેવી જ નીતિ દ્વારા |

**અમલીકરણ:**

- શુદ્ધ નિર્ણય (બંને પાથ માટે એક નિયમ સેટ): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- પૃષ્ઠભૂમિ નોકરી: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` માં શરૂ)
- Claude વિનંતી-પાથ ગેટ: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` માં `setClaudeLimitResetPolicy()` દ્વારા નોંધાયેલ
- ઇતિહાસ, કેપ્સ અને વેબહૂક: `src/lib/usage/bankedResetAudit.ts`
- ઇતિહાસ API: `GET /api/settings/banked-reset-auto/history?limit=50` (મેનેજમેન્ટ ઓથ)

**નિર્ણય ઓર્ડર** (પ્રથમ નિષ્ફળ નિયમ રેકોર્ડ કરેલ કારણ છે):

1. સુવિધા બંધ, ક્રેડિટ પ્રકાર બંધ, અથવા ખાતાની બહાર (`accountScope` `all` / `selected` વત્તા એકાઉન્ટ દીઠ `connections` નકશો).
2. વૈકલ્પિક UTC શેડ્યૂલની બહાર (`startHourUtc` > `endHourUtc` મધ્યરાત્રિને પાર કરે છે).
3. છેલ્લા 24 કલાકમાં કેપ્સ: `maxPerAccountPerDay` (1), `maxPerDay` (3), અને `minSpacingMinutes` (30) કોઈપણ બે રિડેમ્પશન વચ્ચે.
4. ટ્રિગર: દિવાલવાળી `session` અથવા `weekly` વિન્ડો ( `getQuotaWindowStatus().reachedThreshold` માંથી વાંચો, `isAccountQuotaExhausted()` નહીં, જે ફક્ત ખર્ચવામાં આવેલી દરેક વિન્ડો સાથે એકાઉન્ટની જાણ કરે છે), અથવા ઓછામાં ઓછા `expiringCreditMinUsedPercent` (50) નો ઉપયોગ કર્યો હોય તેવા એકાઉન્ટ પર `expiringCreditHours` (24) ની અંદર સમાપ્ત થતી ક્રેડિટ.
5. નેચરલ-રીસેટ ગાર્ડ: જ્યારે દિવાલવાળી 5-કલાકની વિન્ડો `sessionResetGuardMinutes` (90) ની અંદર રીસેટ થાય અથવા દિવાલવાળી સાપ્તાહિક વિન્ડો `weeklyResetGuardHours` (12) ની અંદર ફરીથી સેટ થાય ત્યારે છોડો.
6. સાપ્તાહિક માળ: જ્યારે સાપ્તાહિક બાકી રહેલું `weeklyFloorPercent` (10) ની નીચે હોય ત્યારે 5-કલાકનું રીસેટ છોડો.
7. `last-resort` મોડ: છોડો જ્યારે સમાન પ્રદાતાના અન્ય ઇન-સ્કોપ એકાઉન્ટમાં બંને વિન્ડોમાં ઓછામાં ઓછા `poolHeadroomPercent` (10) બાકી હોય. એક્સપાયરિંગ-ક્રેડિટ ટ્રિગર્સ આને બાયપાસ કરે છે.
8. `dry-run` એક પંક્તિ રેકોર્ડ કરે છે અને કંઈપણ રિડીમ કરતું નથી; `last-resort` અને `eager` રિડીમ.

ખૂટતો ક્વોટા ડેટા ક્યારેય રિડેમ્પશનને અનલૉક કરતું નથી: અજ્ઞાત રીસેટ સમય અથવા સાપ્તાહિક ઉપયોગ છોડે છે.

**Claude સત્ર રીસેટ:** સુવિધા બંધ અથવા `claudeSessionReset` બંધ સાથે, પ્રતિ-એકાઉન્ટ `autoLimitReset` ટૉગલ પહેલાની જેમ બરાબર નક્કી કરે છે. બંને ચાલુ સાથે, સુવિધા એકાઉન્ટ દીઠ ટૉગલ્સને બદલે છે: ઇન-સ્કોપ એકાઉન્ટ માત્ર ત્યારે જ દાવો કરી શકે છે જ્યારે નીતિ તેને મંજૂરી આપે છે, અને `dry-run` મોડમાં કોઈ દાવો કરવામાં આવતો નથી.

**સલામતી:** જોબ ટિક દીઠ વધુમાં વધુ એક ક્રેડિટ રિડીમ કરે છે, લિસ્ટિંગ ક્રેડિટ પહેલાં નક્કી કરે છે (છોડી ગયેલું ખાતું ક્યારેય સૂચિબદ્ધ થતું નથી), idempotency કીઝ `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` નો ઉપયોગ કરે છે, અને નિષ્ફળ લિસ્ટિંગ અથવા રિડેમ્પશન પછી 1 કલાક માટે એકાઉન્ટ બંધ કરે છે. દરેક વિમોચન, નિષ્ફળતા અને ડ્રાય-રન નિર્ણય `audit_log` (`action: "bankedReset.redeem"`, કોઈ ટોકન્સ અથવા ક્રેડિટ ids નથી); તે પંક્તિઓમાંથી કેપ્સની ગણતરી કરવામાં આવે છે, તેથી તે પુનઃપ્રારંભ થતાં બચી જાય છે. સફળ રીડેમ્પશન `provider.reset_redeemed` વેબહૂકને પણ ફાયર કરે છે.

રીગ્રેશન ગાર્ડ્સ: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### સત્ર સંબંધ (#7274)

**અવકાશ:** એક ક્લાયંટ સત્ર (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` હેડર) એક કનેક્શન પર પિન કરેલ છે, માટે** કોઈપણ** પ્રદાતા

**હેતુ:** મલ્ટી-ટર્ન એજન્ટ (Claude કોડ, સહાયક, કસ્ટમ એજન્ટો) સમગ્ર વિનંતીઓ પર એક જ એકાઉન્ટ પર રાખો, ક્રોસ-એકાઉન્ટ સંદર્ભ નુકશાન ઘટાડીને અને એકાઉન્ટ દીઠ સત્ર સ્થિતિ સાથે પ્રદાતાઓ પર પુનરાવર્તિત કોલ્ડ-સ્ટાર્ટ 429.

**અમલીકરણ:**

- TTL ઠરાવ: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- પિન selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- નવી પિન: `fill-first`, `priority` અને `cost-optimized` અગ્રતા ક્રમમાં પ્રથમ પાત્ર ખાતામાં નવા સત્રને પિન કરે છે (તેમની સહવર્તી મર્યાદા પર એકાઉન્ટ્સ છોડવા), તેથી નિમ્ન પ્રાથમિકતાઓ માત્ર નિષ્ફળ રહે છે. અન્ય એકાઉન્ટ વ્યૂહરચનાઓ તેને ઓછામાં ઓછા તાજેતરમાં ઉપયોગમાં લેવાતા એકાઉન્ટ (`startsNewSessionsOnLru()`) સાથે પિન કરે છે.
- હેડર નિષ્કર્ષણ (સામાન્ય, કોઈપણ પ્રદાતા): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- પર્સિસ્ટેડ પિન ટેબલ: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- સેટિંગ: `sessionAffinityTtlMs` (ગ્લોબલ TTL ms માં, `0` અક્ષમ કરે છે) — `src/lib/db/settings.ts`. સ્થળાંતર `124_generic_session_affinity_ttl.sql` દ્વારા કોડેક્સ-ઓન્લી `codexSessionAffinityTtlMs` માંથી નામ બદલ્યું છે, જે અગાઉ રૂપરેખાંકિત કોઈપણ Codex TTL નવા ડિફોલ્ટ તરીકે વહન કરે છે.

#7274 પહેલાં, `codex` સિવાયના દરેક પ્રદાતા માટે `resolveSessionAffinityTtlMs()` એ `0` માટે સખત જામીન મેળવ્યું હતું, તેથી TTL સેટિંગ (અને સત્ર હેડરો) ની ક્યાંય કોઈ અસર થઈ ન હતી, તેમ છતાં પિનિંગ મિકેનિઝમ અને હેડર એક્સ્ટ્રક્શન પહેલેથી જ પ્રદાતા-અજ્ઞેયવાદી હતા. ફિક્સે તે વહેલું વળતર દૂર કર્યું; TTL હવે `0` ઉપર વૈશ્વિક સ્તરે સેટ કર્યા પછી દરેક પ્રદાતાને એકસરખી રીતે લાગુ પડે છે.

ત્રણ સત્ર-એફિનિટી હેડરો ક્યારેય ફોરવર્ડ કરવામાં આવતા નથી અપસ્ટ્રીમ — એક્ઝિક્યુટર્સ ક્લાયંટ હેડરો પસાર કરવાને બદલે શરૂઆતથી તેમના પોતાના અપસ્ટ્રીમ હેડરો બનાવે છે, તેથી આ ફક્ત આંતરિક સહસંબંધ આઈડી રહે છે.

### રદ કરાયેલ ઓળખપત્ર (`revokedCredentialFailover`) પછી નિષ્ફળતા

**અવકાશ:** એક ક્લાયન્ટ વિનંતી (કોમ્બો વિનંતીનું દરેક લક્ષ્ય તેને શેર કરે છે). પસંદ કરો; ગેરહાજર અથવા `any-account` ડિફોલ્ટ ફેલઓવર રાખે છે.

**હેતુ:** જ્યારે એકાઉન્ટ રિવોકેશન-ક્લાસ 401 (`token_invalidated`, `token_revoked`, રિજેક્ટેડ રિફ્રેશ ટોકન, નિષ્ક્રિય એકાઉન્ટ) સાથે જવાબ આપે છે, ત્યારે ડિફોલ્ટ રાઉટર આગલા એકાઉન્ટ પર વિનંતીને રિપ્લે કરે છે. OAuth બેઠકો માટે કે જે એક અપસ્ટ્રીમ વર્કસ્પેસ શેર કરે છે (ઉદાહરણ તરીકે ઘણી ChatGPT Business/Team બેઠકો), જે તે જ વર્કસ્પેસની ભાઈ-બહેનની સીટ પર રદ કરાયેલી સીટ પર શરૂ થયેલી વાતચીતને ફરીથી ચલાવે છે. ઓપરેટરો જે 401 ને સપાટી પર લાવવાને બદલે તે ફેલઓવરને મર્યાદિત અથવા બંધ કરી શકે છે.

- સેટિંગ: `revokedCredentialFailover: { mode, providers }` — `mode` એ `any-account` (ડિફૉલ્ટ), `other-workspace` (સમાન `providerSpecificData.workspaceId` સાથે એકાઉન્ટ્સ છોડો, મૂલ્ય Codex `chatgpt-account-id` તરીકે મોકલે છે) અથવા `none` (પ્રદાતાનું બીજું કોઈ એકાઉન્ટ નથી; ક્લાયન્ટને 401 મળે છે). `providers` પ્રદાતા id દીઠ `mode` ઓવરરાઇડ કરે છે. સ્કીમા: `src/shared/validation/settingsSchemas.ts`; રિઝોલ્યુશન: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- અમલીકરણ: `src/sse/handlers/chat/revokedCredentialFailover.ts` (વર્ગીફાયર અને વિનંતી-સ્કોપ્ડ ગાર્ડ), `src/sse/handlers/chat.ts` માં `handleSingleModelChat` માં વાયર્ડ. કોમ્બો ટાર્ગેટ ધ ગાર્ડ બ્લોક્સનો જવાબ સ્થાનિક રીતે `revoked_credential_failover_blocked`, વિનંતી-સ્કોપ્ડ કોડ સાથે આપવામાં આવે છે, તેથી જે એકાઉન્ટ તેણે ક્યારેય ડાયલ કર્યું નથી તેને ઠંડુ કરવામાં આવતું નથી.
- માત્ર ઇન-રિક્વેસ્ટ ફેલઓવર બદલાય છે. રદ કરાયેલ એકાઉન્ટ હજુ પણ `markAccountUnavailable` અને રિફ્રેશ પાથ દ્વારા પહેલાની જેમ ચિહ્નિત થયેલ છે, અને પછીની વિનંતીને સામાન્ય રીતે રૂટ કરવામાં આવે છે. વર્કસ્પેસ આઈડી વિનાના એકાઉન્ટ્સને ક્યારેય શેરિંગ તરીકે ગણવામાં આવતા નથી; `none` ઉપયોગ કરો જ્યારે તે ખૂબ જ માન્ય હોય.

રીગ્રેશન ગાર્ડ: `tests/unit/revoked-credential-failover.test.ts`.

### વિશિષ્ટ સંચાલિત સત્ર કનેક્શન લીઝ

**અવકાશ:** એક સક્રિય સંચાલિત HTTP client/session એક પાત્ર OmniRoute કનેક્શન ધરાવે છે.

**હેતુ:** ક્લાયન્ટ્સ માટે ટકાઉ વિશિષ્ટ કનેક્શન માલિકી પ્રદાન કરો કે જેને વિનંતીઓ પર સખત રૂટીંગ વાડની જરૂર હોય. આ સત્ર સંબંધથી અલગ છે, જે નરમ સાતત્ય પસંદગી છે: એક વિશિષ્ટ લીઝ SQLite માં જીવનચક્રની સ્થિતિને ચાલુ રાખે છે, વૈશ્વિક સક્રિય-માલિક અને સક્રિય-કનેક્શન વિશિષ્ટતાને લાગુ કરે છે, અને પ્રદાતા રવાનગી પહેલાં જૂની પેઢીને નકારી કાઢે છે.

આ સુવિધા API કી દીઠ પસંદ કરવામાં આવે છે. મેનેજ કરેલ કીમાં `lease:exclusive` સ્કોપ અને સ્પષ્ટ બિન-ખાલી `allowedConnections` સૂચિ હોવી આવશ્યક છે. કોઈપણ HTTP ક્લાયંટ જીવનચક્રના અંતિમ બિંદુનો ઉપયોગ કરી શકે છે; કોઈ ક્લાયંટનું નામ, વપરાશકર્તા-એજન્ટ, પ્રદાતા, OAuth પદ્ધતિ અથવા મોડેલની આવશ્યકતા નથી. લીઝ કનેક્શનની માલિકી ધરાવે છે, મોડેલ નહીં, તેથી જ્યારે કનેક્શન સામાન્ય રીતે પાત્ર રહે છે ત્યારે મોડલ ફેરફાર બંધનકર્તાને જાળવી રાખે છે. સામાન્ય મૉડલ, ક્વોટા, આરોગ્ય, કૂલડાઉન અને મંજૂર સૂચિના નિયમો અધિકૃત રહે છે અને તે જ પેઢીને અન્ય મફત પાત્ર કનેક્શનમાં સંક્રમિત કરી શકે છે.

જીવનચક્ર એ `POST /api/v1/session-leases` છે JSON ક્રિયાઓ `acquire`, `renew`, અને `release`. સંચાલિત અનુમાન વિનંતીઓ અપારદર્શક `X-OmniRoute-Lease-Owner` મૂલ્ય અને ચોક્કસ `X-OmniRoute-Lease-Generation` રજૂ કરે છે. માલિક 43 base64url અક્ષરો પછી `vlo_` વાપરે છે; માત્ર તેની SHA-256 હેશ સંગ્રહિત છે. દરેક અંતિમ રવાનગી વાડ અધિકૃત API કી ID અને સક્રિય જોડાણ ID પણ બાંધે છે. લીઝ કંટ્રોલ હેડરો લોગમાંથી દૂર કરવામાં આવે છે, રિક્વેસ્ટ સ્નેપશોટ જાળવી રાખવામાં આવે છે અને અપસ્ટ્રીમ એક્ઝિક્યુટર હેડરો.

જો સામાન્ય રૂટીંગમાં લાયક મેનેજ્ડ ઉમેદવારો હોય પરંતુ દરેક મુક્ત ઉમેદવાર વિદેશી સક્રિય લીઝ દ્વારા કબજામાં હોય, તો OmniRoute HTTP `429`, લીઝ-ક્ષમતા-અનુપલબ્ધ કોડ, ક્ષમતા માટે રાહ જોવાની સ્થિતિ અને પ્રારંભિક સંબંધિત સમાપ્તિથી મેળવેલી બાઉન્ડેડ `Retry-After` પરત કરે છે. સામાન્ય ખાલી પાત્રતા એ લીઝ વિવાદ નથી અને તેની હાલની રૂટીંગ એરર સિમેન્ટિક્સ રાખે છે.

સંબંધિત મિકેનિઝમ્સ અલગ રહે છે:

- OAuth સેશન ઓક્યુપન્સી એ OAuth એકાઉન્ટ્સ માટે પ્રક્રિયા-સ્થાનિક સોફ્ટ ડિસ્ટ્રિબ્યુશન છે.
- એકાઉન્ટ સેમાફોર્સ વિનંતી-સહકારી પરવાનગી આપે છે અને જ્યારે વિનંતી પૂર્ણ થાય ત્યારે સમાપ્ત થાય છે.
- વિશિષ્ટ વ્યવસ્થાપિત સત્ર લીઝ એ પેઢી વાડ સાથે ટકાઉ જીવનચક્રની માલિકી છે.

---

## 3. મોડેલ લોકઆઉટ

**સ્કોપ:** પ્રોવાઇડર + કનેક્શન + મોડેલ ટ્રિપલ.

**સ્થિતિ મુજબ કીનો સ્કોપ:** નિષ્ફળ થતી સ્થિતિ નક્કી કરે છે કે લોકઆઉટ કઈ કી પર લખાય છે
(`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — ક્વોટા અથવા હકદારીનો સંકેત — **ક્વોટા ફેમિલી**ને લોક કરો:
  codex માટે સંપૂર્ણ `codex` / `spark` સ્કોપ (કનેક્શનના દરેક `gpt-5*` મોડેલ માટે), અન્ય
  પ્રોવાઇડર્સ માટે `getQuotaScopedModelForProvider()`.
- `404` બેર મોડેલને લોક કરે છે (`getModelLockKey()` `not_found`ને સંકુચિત કરે છે).
- અન્ય કોઈપણ સ્થિતિ — `5xx` ટ્રાન્સપોર્ટ/સર્વર નિષ્ફળતાઓ અને ગુણવત્તા માન્યતા દ્વારા
  OmniRoute દ્વારા બનાવાયેલ `502` — માત્ર ચોક્કસ provider/connection/model ટ્યુપલને જ
  લોક કરે છે. એક મોડેલ પરનો ખરાબ સ્ટ્રીમ એકાઉન્ટના ક્વોટા વિશેનો પુરાવો નથી; આ નિયમ પહેલાં
  `codex/gpt-5.6-luna` પરનો એક ખાલી પ્રતિભાવ 2–30 મિનિટ માટે (વધુ ગંભીર બનતા) તે
  કનેક્શનના દરેક `gpt-5*` મોડેલને રૂટીંગમાંથી દૂર કરતો હતો, જ્યારે તેનો ક્વોટા અસ્પર્શિત
  રહેતો હતો.
- કૉલરનો સ્પષ્ટ `scope` વિકલ્પ હંમેશાં પ્રાધાન્ય મેળવે છે (Antigravity `"exact"` પસાર કરે છે).

**હેતુ:** જ્યારે માત્ર એક મોડેલ ઉપલબ્ધ ન હોય અથવા ક્વોટા-મર્યાદિત હોય ત્યારે આખા કનેક્શનને
નિષ્ક્રિય થવાથી અટકાવવું.

**ઉદાહરણો:**

- `429` પરત કરતા પ્રતિ-મોડેલ ક્વોટા પ્રોવાઇડર્સ
- એક ગુમ થયેલા મોડેલ માટે `404` પરત કરતા સ્થાનિક પ્રોવાઇડર્સ
- પ્રોવાઇડર-વિશિષ્ટ મોડ/મોડેલ પરવાનગી નિષ્ફળતાઓ (દા.ત., Grok મોડ્સ)

**અમલીકરણ:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### મોડેલ કૂલડાઉન ડેશબોર્ડ (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

સક્રિય લોકઆઉટ્સની યાદી દર્શાવે છે: પ્રોવાઇડર, કનેક્શન, મોડેલ, કારણ, expiresAt. ઑપરેટર્સ
કાર્ડમાંથી કોઈ મોડેલને મેન્યુઅલી ફરી સક્ષમ કરી શકે છે.

**REST API:**

- `GET /api/resilience/model-cooldowns` — સક્રિય લોકઆઉટ્સની યાદી
- `DELETE /api/resilience/model-cooldowns` — મેન્યુઅલ પુનઃસક્ષમકરણ. બોડી:
  `{provider, connection, model}`. Auth: management.

### કૂલડાઉન મેનેજર

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

ટ્રાન્સિયન્ટ કારણસર રૂટીંગમાંથી બહાર હોય તેવા દરેક કનેક્શન માટે એક પેજ, દરેક પ્રોવાઇડર
પેજ ખોલવાની જરૂરિયાતને બદલે. તે કનેક્શન કૂલડાઉન્સ, મોડેલ લોકઆઉટ્સ અને ટર્મિનલ
સ્થિતિઓની યાદી દર્શાવે છે, તેમને પ્રતિ કનેક્શન, પસંદગી માટે અથવા કોઈ પ્રોવાઇડરના તમામ
કનેક્શન્સ માટે સાફ કરે છે, અને સૌથી વધુ ટ્યુન કરાયેલા કૂલડાઉન નિયમોમાં ફેરફાર કરે છે:
`streamStallCooldown.enabled` અને OAuth / API-key `connectionCooldown` બેઝ કૂલડાઉન તથા
મહત્તમ બૅકઓફ સ્ટેપ્સ (`PATCH /api/resilience` દ્વારા સાચવાય છે). ટર્મિનલ સ્થિતિઓ
(`banned`, `expired`, `credits_exhausted`)ની યાદી દર્શાવવામાં આવે છે, પરંતુ અહીં ક્યારેય
સાફ કરવામાં આવતી નથી.

એ જ પેજ પરનું **Error cooldown rules** કાર્ડ ઑપરેટર ભૂલ નિયમો
(`settings.providerErrorRules`) અને પ્રતિ-પ્રોવાઇડર કૅચ-ઑલ ડિફૉલ્ટ્સ
(`settings.providerErrorDefaults`)માં `PATCH /api/settings` દ્વારા ફેરફાર કરે છે — તે
કેવી રીતે મેળ ખાય છે તે માટે §7 હેઠળના "Operator-declared
rules" જુઓ. અવધિઓ Default (કોઈ સ્પષ્ટ કૂલડાઉન નહીં), 30 min,
1 h, 5 h, 24 h અથવા 1 થી 43,200 મિનિટ (30 દિવસ)નું કસ્ટમ મૂલ્ય હોઈ શકે છે.

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — સ્થિતિ, બાકી કૂલડાઉન,
  બૅકઓફ લેવલ, છેલ્લો ભૂલ પ્રકાર અને મોડેલ લોકઆઉટ્સ ધરાવતા કનેક્શન્સ (કોઈ ક્રેડેન્શિયલ્સ નહીં)
- `POST /api/resilience/cooldowns` — બોડી `{connectionIds: string[]}` અથવા
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` પરત કરે છે

### લોકઆઉટ સેટિંગ્સ UI + સફળતા-ક્ષય પુનઃપ્રાપ્તિ (v3.8.23)

મોડેલ લોકઆઉટ હંમેશાં સક્રિય હાર્ડકોડેડ વર્તનમાંથી પોતાના સેટિંગ્સ કાર્ડ અને
સ્વ-સુધારણા પુનઃપ્રાપ્તિ માર્ગ ધરાવતી સંપૂર્ણપણે ગોઠવી શકાય તેવી, opt-in સુવિધામાં
રૂપાંતરિત થયું છે.

**સેટિંગ્સ કાર્ડ:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
આ ઉપરના read-only `ModelCooldownsCard`થી **અલગ** છે (જે માત્ર સક્રિય લોકઆઉટ્સની
_યાદી_ દર્શાવે છે) — નવું કાર્ડ _પેરામીટર્સ ગોઠવે છે_. ડિફૉલ્ટ્સ
`DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`)માં રહે છે:

| સેટિંગ                    | ડિફૉલ્ટ                           | અર્થ                                                 |
| ----------------------- | -------------------------------- | --------------------------------------------------- |
| `enabled`               | `false`                          | મુખ્ય ટૉગલ — મોડેલ લોકઆઉટ **ડિફૉલ્ટ રૂપે બંધ** છે.          |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | અપસ્ટ્રીમ સ્થિતિઓ જે મોડેલ-સ્કોપવાળી નિષ્ફળતા તરીકે ગણાય છે. |
| `baseCooldownMs`        | `120_000` (120 s)                | પ્રથમ નિષ્ફળતા માટેનો પ્રારંભિક લોકઆઉટ સમયગાળો.          |
| `maxCooldownMs`         | `1_800_000` (30 min)             | વધારેલા કૂલડાઉન પરની મર્યાદા.                          |
| `maxBackoffSteps`       | `10`                             | ઘાતાંકીય-બૅકઓફ વધારા માટેનાં મહત્તમ સ્ટેપ્સ.                |
| `useExponentialBackoff` | `true`                           | વારંવાર થતી નિષ્ફળતાઓ કૂલડાઉનને ઘાતાંકીય રીતે વધારે કે નહીં. |

સેટિંગ્સ સામાન્ય સેટિંગ્સ સ્ટોર દ્વારા સ્થાયી રહે છે અને resilience settings schema
દ્વારા માન્ય કરવામાં આવે છે; કાર્ડ `baseCooldownMs`/`maxCooldownMs`
(`maxCooldownMs ≥ baseCooldownMs` સાથે) અને `maxBackoffSteps`ની મર્યાદા ગોઠવે છે.

**સફળતા-ક્ષય પુનઃપ્રાપ્તિ:** પુનઃપ્રાપ્તિ માત્ર ટાઇમર સમાપ્ત થવા પર આધારિત નથી. સ્વસ્થ
પ્રતિભાવ મોડેલની નિષ્ફળતા ગણતરીને ધીમે ધીમે ઘટાડે છે, જેથી સમયવિન્ડો દરમિયાન પુનઃપ્રાપ્ત
થયેલું મોડેલ વધુ વધારો કરવાનું બંધ કરે (અને સાફ થઈ જાય) — ટાઇમર પૂરું થાય તે પહેલાં.
સફળ combo target પર, `open-sse/services/combo.ts`
`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`)ને કૉલ કરે છે, જે
સંગ્રહિત `failureCount`ને અડધું કરે છે (`Math.floor(failureCount / 2)`); જ્યારે તે `0`
પર પહોંચે છે ત્યારે લોકઆઉટ એન્ટ્રી સંપૂર્ણપણે કાઢી નાખવામાં આવે છે. તેનો પ્રતિરૂપ
`recordModelLockoutFailure()` escalation windowની અંદર થતી નિષ્ફળતાઓ પર ગણતરી વધારે છે
(અને કૂલડાઉન વધારે છે). આ સફળતા-ક્ષય સામાન્ય ટાઇમર સમાપ્તિ ઉપરાંત છે —
કોઈપણ માર્ગ મોડેલને ફરી સક્ષમ કરી શકે છે.

### ક્રોસ-કી મોડલ કૂલડાઉન (ઑપ્ટ-ઇન, ડિફૉલ્ટ રૂપે બંધ)

**અવકાશ:** પ્રદાતા + મોડેલ, તે પ્રદાતાના દરેક connection/key પર.

**હેતુ:** એક ક્ષણિક અપસ્ટ્રીમ આઉટેજને કી પૂલના કદ દ્વારા ગુણાકાર થવાથી રોકો. જ્યારે પ્રદાતાની ઘણી અલગ કીઓ ક્ષણિક સર્વર ભૂલ સાથે સમાન મોડેલનો જવાબ આપે છે, ત્યારે બાકીની કી દ્વારા ફેરવવાથી તે જ નિષ્ફળતાના દરેક પ્રયાસને બાળી નાખે છે. એકવાર ગાર્ડ ટ્રીપ કરે તે પછી તે ટૂંકા ગાળા માટે ALL કી પર મોડલને ઠંડુ કરે છે જેથી ભાઈ-બહેનના મોડલ અથવા લક્ષ્ય પર તરત જ આગળ વધે છે; સમાન પ્રદાતા પરના અન્ય મોડેલો પાત્ર રહે છે.

**અમલીકરણ:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` માં `markAccountUnavailable()` થી રેકોર્ડ કરાયેલ, `open-sse/services/accountFallback.ts` માં `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` દ્વારા સલાહ લેવામાં આવે છે, અને `clearModelLock()`, `decayModelFailureCount()` (સ્વસ્થ પ્રતિભાવ) અને `clearAllModelLockouts()` દ્વારા સાફ કરવામાં આવે છે. `scanTransientModelLock()` અને કોમ્બો કૂલડાઉન હેલ્પર ટૂંકા કોમ્બો પુનઃપ્રતિક્ષા માટે ક્ષણિક તરીકે `cross_key_model_cooldown` કારણને વર્ગીકૃત કરે છે.

**અપરિવર્તક:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (ડિફૉલ્ટ `false`) સિવાય બંધ.
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (ડિફૉલ્ટ `2`) પછી જ ટ્રિપ્સ** અલગ** `connectionId` s `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (ડિફૉલ્ટ `120000`) ની અંદર ક્વોલિફાઇંગ સ્ટેટસ સાથે સમાન `(provider, model)` નિષ્ફળ જાય છે.
- એક કી વારંવાર નિષ્ફળ જવાથી તે ક્યારેય નિષ્ફળ જાય છે; જ્યારે કૂલડાઉન ટ્રિપ થાય છે ત્યારે નિષ્ફળતા વિન્ડો રીસેટ થાય છે.
- `429` ક્યારેય ગણવામાં આવતું નથી, પછી ભલે તે સૂચિબદ્ધ હોય; માત્ર ક્ષણિક 5xx કોડ સ્વીકારવામાં આવે છે (ડિફૉલ્ટ `502,503,504`).
- કૂલડાઉન સમયગાળો `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` છે (ડિફૉલ્ટ `45000`); એક્સપાયરી આળસુ છે અને વાસી failures/entries વાંચવા અને લખવા પર કાપવામાં આવે છે, બાઉન્ડેડ નકશા સાથે જેથી સ્ટેટ મેમરી લીક ન કરી શકે.
- વૈકલ્પિક પ્રદાતા ફિલ્ટર: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (અલ્પવિરામથી અલગ કરાયેલ કેનોનિકલ આઈડી, = બધા પ્રદાતાઓને અનસેટ કરો).

રીગ્રેશન ગાર્ડ: `tests/unit/cross-key-model-cooldown.test.ts`.

**સ્થિતિ:** લૉકઆઉટ્સ `ModelLockoutEntry` ની `provider:connectionId:model` કી ધરાવતી પ્રતિ-પ્રક્રિયા `Map`sમાં
**મેમરીમાં** રાખવામાં આવે છે (ચોક્કસ-સ્કોપના લૉક્સ
`provider:connectionId:exact:model` દ્વારા), DBમાં સંગ્રહિત કરવામાં આવતા નથી
— પુનઃશરૂઆત પર તે ખોવાઈ જાય છે. _સેટિંગ્સ_ સંગ્રહિત કરવામાં આવે છે; સક્રિય
લૉકઆઉટ _સ્થિતિ_ અસ્થાયી છે.

---

## 4. ક્વોટા-શેર કન્કરન્સી નિયંત્રણ (v3.8.36)

સબ્સ્ક્રિપ્શન એકાઉન્ટ્સ (GLM, MiniMax, વગેરે) ઘણીવાર ફક્ત ~ 1–3 સહવર્તી વિનંતીઓ સ્વીકારે છે; જે 429 અને કૂલડાઉનને ટ્રિગર કરે છે. આ હેઠળ તીવ્ર છે** ક્વોટા-શેર** (`qtSd/…`) કોમ્બોઝ, જ્યાં ઘણી API કી એક અપસ્ટ્રીમ એકાઉન્ટ શેર કરે છે. ત્રણ સ્તરો વહેંચાયેલ ખાતાને પૂરથી બચાવે છે.

### પ્રતિ-કનેક્શન કન્કરન્સી કેપ (`max_concurrent`)

દરેક પ્રદાતા કનેક્શન `max_concurrent` ટોચમર્યાદા જાહેર કરી શકે છે (`provider_connections.max_concurrent`, કનેક્શન મોડલ / API / DB માં સેટ કરેલ છે). તેને કોઈ મર્યાદા વિના ખાલી છોડી દો. આ સિંગલ નોબ છે જે — નીચે સીરિયલાઈઝેશન લેયરને ચલાવે છે અને તેને એકાઉન્ટની વાસ્તવિક સંમતિ પર સેટ કરે છે (દા.ત. GLM ~ 1, MiniMax ~ 2).

### પ્રતિ-મૉડલ કન્કરન્સી કેપ્સ (`modelConcurrency`)

કનેક્શન વધુમાં તેના `rateLimitOverrides` નકશાની અંદર ચોક્કસ પ્રતિ-મોડલ સહવર્તી ટોચમર્યાદા જાહેર કરી શકે છે:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

તેને કનેક્શન મોડલમાં સેટ કરો (** દર મર્યાદા → પ્રતિ-મૉડલ કન્કરન્સી કૅપ્સને ઓવરરાઇડ કરે છે** , લાઇન દીઠ એક `model=cap` ) અથવા સમાન JSON આકાર સાથે `PATCH /api/providers/[id]` દ્વારા. મુખ્ય અર્થશાસ્ત્ર:

- **કનેક્શન-વાઇડ વિ મોડેલ-વિશિષ્ટ:** `maxConcurrent` એ વહેંચાયેલ જોડાણ-વ્યાપી ટોચમર્યાદા રહે છે. જ્યારે બંને લાગુ થાય છે, ત્યારે બંને દરવાજા એક જ સંયુક્ત ગેટ (`global → provider → account → model`) માં અણુરૂપે પ્રાપ્ત થાય છે; અસરકારક વર્તન એ સખત લાગુ મર્યાદા છે.
- **ચોક્કસ મોડેલ-કી મેચ:** કી એ મોડેલ સ્ટ્રિંગ છે જે એક્ઝિક્યુટરને રીઝોલ્યુશન — ને રૂટીંગ કર્યા પછી પસાર કરવામાં આવે છે સામાન્ય રીતે એકદમ અપસ્ટ્રીમ મોડલ id (`glm-5`), ક્લાયન્ટ-સાઇડ `provider/model` ઉપનામ (`zai/glm-5` `glm-5` સાથે મેળ ખાતું નથી ) નથી. મૂલ્યો ધન-પૂર્ણાંક સમવર્તી-વિનંતી સીલિંગ છે.
- **સ્થાનિક કતાર, કોઈ શોધ નથી:** હાલની queue/timeout સિમેન્ટિક્સ (ટાઈપ કરેલ `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` પ્રવેશ ભૂલો) સાથે વધારાની વિનંતીઓ સ્થાનિક રીતે કતારમાં છે. OmniRoute અપસ્ટ્રીમ પોલિસી શોધતું નથી અથવા અનુમાન કરતું નથી — તે ઑપરેટરે ગોઠવેલી ચોક્કસ સીલિંગને લાગુ કરે છે. સંતૃપ્ત મોડેલ ગેટ ક્યારેય પ્રદાતાને અક્ષમ કરતું નથી અને કાયમી મોડલ લોકઆઉટ ક્યારેય બનાવતું નથી; અપસ્ટ્રીમ 429/cooldown/fallback વર્તન એ ભૂલ બેકસ્ટોપ રહે છે.
- **પ્રતિ-કનેક્શન, પ્રતિ-પ્રક્રિયા અવકાશ:** કેપ્સ ડેટાબેઝ કનેક્શન દીઠ હોય છે અને મેમરીમાં રાખવામાં આવે છે, તેથી સમાન અપસ્ટ્રીમ API કીનો ફરીથી ઉપયોગ કરતા બે જોડાણો એકબીજા સાથે સંકલન કરતા નથી.
- **બિનરૂપરેખાંકિત એટલે અપરિવર્તિત:** નકશાને અવગણવાથી (અથવા ડેશબોર્ડ ફીલ્ડ ખાલી રાખવાથી) કોઈ મોડલ ગેટ ઉમેરશે નહીં. કોઈપણ સાર્વત્રિક પ્રદાતાની મર્યાદા પર ભાર મૂક્યા વિના ઉદાહરણ રૂપરેખાંકન:

```text
glm-5=1
glm-4.7=3
```

### ક્વોટા-શેર વિનંતી ક્રમાંકન

જ્યારે ક્વોટા-શેર ડિસ્પેચ એવા કનેક્શનને લક્ષ્ય બનાવે છે જે હકારાત્મક `max_concurrent` જાહેર કરે છે, ત્યારે તેના માટે સમવર્તી વિનંતીઓ** એકાઉન્ટ** પ્રતિ-કનેક્શન સેમાફોર (કી `qsconn:<connectionId>`) દ્વારા શ્રેણીબદ્ધ કરવામાં આવે છે: વધારાની વિનંતીઓ** કતારમાં રાહ જુઓ** ખાતામાં પૂર આવવાને બદલે. તે છે** નિષ્ફળ** — એ સંતૃપ્ત કતાર અથવા સમયસમાપ્તિ સ્લોટ વિના આગળ વધે છે અને મોકલવા યોગ્ય વિનંતીને ક્યારેય નકારી કાઢવાને બદલે. ટૉગલ ઇન કરો** સેટિંગ્સ → સ્થિતિસ્થાપકતા → ક્વોટા-શેર-દીઠ-કનેક્શન સંમતિ** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, ડિફોલ્ટ ચાલુ). `max_concurrent` કેપ વિના વર્તન યથાવત છે.

> ક્વોટા-શેર રૂટીંગ ગેટ (`selectQuotaShareTarget`, DRR + P2C) પોતે જ ફેલ-ઓપન છે અને માત્ર _deprioritizes_ એટ-કેપ કનેક્શન — એક-કનેક્શન પૂલ સાથે તે હાર્ડ-લિમિટ કરી શકતું નથી, તેથી આ સેમાફોર તે છે જે વાસ્તવમાં પૂર ધરાવે છે.

### કોમ્બો કૂલડાઉન-અવેર ફરી પ્રયાસ

દરેક કોમ્બો વ્યૂહરચના માટે (જ્યારે સક્ષમ હોય), એક વિનંતી કે જે SHORT ક્ષણિક કૂલડાઉન માટે 429 ને સ્ફટિકીકરણ કરશે તે તેની રાહ જુએ છે અને 429 — પરત કરવાને બદલે ફરીથી ડિસ્પેચ કરે છે આ જેમિની-ક્લાસ TPM/RPM વિન્ડો (~ 60s retry-after) મલ્ટી-એગ-મૉડલ કોમ્બો ટાર્ગેટ 2 કોમ્બોઝ પર પ્રતિ-મોડલ દર મર્યાદા. માં `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) દ્વારા બંધાયેલ** સેટિંગ્સ → સ્થિતિસ્થાપકતા** . તે ક્યારેય `quota_exhausted` (મધ્યરાત્રી સુધી લૉક) અથવા auth/not-found કારણો પર રાહ જોતો નથી. `comboTimeoutMs` સેટ સાથે, તે સમયમર્યાદા પહેલાં સમાપ્ત ન થઈ શકે તેવી રાહ શરૂ થતી નથી (#18998): કોમ્બો `COMBO_TIMEOUT` 504 ને બદલે તેના ટર્મિનલ પ્રતિસાદ સાથે તરત જ જવાબ આપે છે.

કોમ્બો `config.comboCooldownWaitEnabled: false` સાથે નાપસંદ કરી શકે છે. ફક્ત શાબ્દિક `false` આ વહેંચાયેલ કોમ્બો રાહ (પોસ્ટ-ડિસ્પેચ કૂલડાઉન અને પ્રી-ડિસ્પેચ circuit-open/model-lock રાહ) અને તેમના રાહ-બજેટ સમયસમાપ્તિ-ફ્લોર એક્સ્ટેંશનને અક્ષમ કરે છે. ખૂટે છે અથવા `true` વૈશ્વિક નીતિને સાચવે છે; `true` વૈશ્વિક રીતે અક્ષમ પ્રતીક્ષાને સક્ષમ કરી શકતું નથી. એક સ્પષ્ટ `targetTimeoutMs` હજુ પણ જીતે છે. આ નાપસંદ અલગ મૂળ-કોડેક્સ ટર્ન-પિન પ્રી-ડિસ્પેચ રાહને બદલતું નથી.

આ જ દરવાજો પ્રી-ડિસ્પેચ કેસ (#16319) ને આવરી લે છે : જ્યારે કોમ્બોના દરેક લક્ષ્યને કોઈપણ પ્રયાસ કરવામાં આવે તે પહેલાં છોડી દેવામાં આવે છે કારણ કે તેનું મોડેલ ટૂંકા ક્ષણિક લોકઆઉટમાં બેસે છે, ત્યારે શૂન્ય-પ્રયાસ પાથ એ જ છત હેઠળ લોક આઉટની રાહ જુએ છે અને સંકેત-લેસ `503 ALL_TARGETS_SKIPPED` જવાબ આપવાને બદલે ફરીથી મોકલે છે. જ્યારે કોઈ રાહ જોવાની મંજૂરી નથી (સીલિંગ, પ્રયાસ અથવા બજેટ સમાપ્ત થઈ ગયું છે, અથવા સુવિધા બંધ), ટર્મિનલ પ્રતિસાદ પ્રારંભિક ક્ષણિક લોક સમાપ્તિથી `retry_after` / `reset_at` વહન કરતા `429 rate_limit_error` પર અપગ્રેડ થાય છે; ક્વોટા, ઓથ અને ન-ફાઉન્ડ લૉક્સ હિંટ-ઓછી 503 રાખે છે.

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

## 5. રિક્વેસ્ટ ક્યૂ એડમિશન કંટ્રોલ (v3.8.49 · issue #6593)

**દાયરો**: સ્થાનિક પ્રતિ-પ્રોવાઇડર+કનેક્શન રેટ-લિમિટ ક્યૂ (`open-sse/services/rateLimitManager.ts`, Bottleneck દ્વારા સમર્થિત), ઉપરની ત્રણ મિકેનિઝમ્સ કરતાં એક સ્તર નીચે.

**`maxWaitMs` ક્યૂ રાહને મર્યાદિત કરે છે; `executionMaxWaitMs` એક્ઝિક્યુશનને મર્યાદિત કરે છે.**
બંને જાણીજોઈને અલગ રાખવામાં આવ્યા છે, અને બંને પૈકી કોઈ એક બીજાને ફીડ કરતું નથી.

`resilienceSettings.requestQueue.maxWaitMs` એ **ક્યૂ-વેઇટ બજેટ** છે: તે પ્રોવાઇડર સ્લોટની રાહ જોવી અને પછી QUEUED માં બેઠા રહેવાને આવરી લે છે, અને જે ક્ષણે જોબ QUEUED માંથી બહાર નીકળીને એક્ઝિક્યુટ થવાનું શરૂ કરે છે તે ક્ષણે તેનો ટાઇમર ક્લિયર થઈ જાય છે (`rateLimitManager.ts`, `wrappedFn`). તેને ઓળંગી જનારી રિક્વેસ્ટ ક્યારેય અપસ્ટ્રીમ સુધી પહોંચતી નથી. ડિફોલ્ટ 30000ms, જે `src/lib/resilience/settings.ts` માં `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` દ્વારા આપવામાં આવે છે અને `tests/unit/ratelimit-admission-control-6593.test.ts` દ્વારા પિન કરવામાં આવે છે, જેથી તેમાં ફેરફાર કરવાથી આ પરિચ્છેદ શાંતિથી જૂનો થઈ જવાને બદલે તે ટેસ્ટ લાલ થઈ જાય છે.

`resilienceSettings.requestQueue.executionMaxWaitMs` એ જ છે જે Bottleneck ને જોબ `expiration` તરીકે મળે છે, જેનો ટાઇમર ફક્ત ડિસ્પેચ પછી જ શરૂ થાય છે. તે પોતાનો અપસ્ટ્રીમ ટાઇમઆઉટ ન ધરાવતા એક્ઝિક્યુટરો માટે બેકસ્ટોપ છે, અને જ્યારે એક્ઝિક્યુટરનો પોતાનો fetch-start ટાઇમઆઉટ લાંબો હોય ત્યારે તેને તે સુધી વધારવામાં આવે છે, જેથી તે સ્વસ્થ ઇન-ફ્લાઇટ રિસ્પોન્સને કાપી ન શકે. ડિફોલ્ટ 600000ms (10 મિનિટ).

ક્યૂ બજેટને `expiration` માં ફીડ કરવું એ જ હતું જે પહેલાં નોન-ઇન્ક્રિમેન્ટલ ગેટવેને મિડ-ફ્લાઇટ મારી નાખતું હતું — તેઓ પ્રથમ બાઇટ્સ પહેલાં કાયદેસર રીતે મિનિટો સુધી ચાલે છે — અને એટલે જ એક્સપાયરેશન `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) તરીકે દેખાય છે જ્યારે ક્યૂ બજેટ ક્યૂ-ટાઇમઆઉટ કોડ ધરાવે છે. બંને પૈકી કોઈપણને `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) અથવા ડેશબોર્ડ (**સેટિંગ્સ → રેઝિલિયન્સ**) દ્વારા ઓવરરાઇડ કરો. નોર્મલાઇઝ થતાં બંને 1ms–24h પર ક્લેમ્પ થાય છે.

**પ્રાધાન્યક્રમ, બંને માટે:** env var ફક્ત _ડિફોલ્ટ_ આપે છે. `resilienceSettings.requestQueue` માં સાચવેલું મૂલ્ય (ડેશબોર્ડ / API patch, `key_value` માં સંગ્રહિત) તેના કરતાં પ્રાથમિકતા ધરાવે છે, અને પ્રતિ-કનેક્શન `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` તેના કરતાં પ્રાથમિકતા ધરાવે છે. તેથી પહેલેથી જ સાચવેલું મૂલ્ય ધરાવતા ડિપ્લોયમેન્ટ પર env var સેટ કરવાથી કંઈ બદલાતું નથી — તેના બદલે સાચવેલી સેટિંગ ક્લિયર કરો અથવા અપડેટ કરો.

ક્યૂ રેઝિડન્સ `maxWaitMs` દ્વારા મર્યાદિત છે; નીચેનું `maxQueueDepth` એક સાથે કેટલા કૉલર ક્યૂમાં રહી શકે તે મર્યાદિત કરે છે.

**બોડી-સ્ટેટેડ રીટ્રાય: પેસિંગ વિરુદ્ધ લૉકઆઉટ.** 429 બોડી પોતાની રાહ જાહેર કરી શકે છે (Gemini `RetryInfo.retryDelay`, "retry after Ns" ટેક્સ્ટ), જે `updateFromResponseBody` વાંચે છે. કનેક્શનના `maxWaitMs` માં સમાતી રાહ એ પેસિંગ છે: લિમિટર એટલા સમય સુધી પોતાનો રિઝર્વોયર ખાલી કરે છે અને તે ફરી ભરાય ત્યારે ક્યૂમાં રહેલા કૉલ ડિસ્પેચ થાય છે. `maxWaitMs` કરતાં લાંબી રાહ એવી વસ્તુ નથી જેને ક્યૂ બેસીને પસાર કરી શકે — Gemini ખતમ થયેલા દૈનિક ક્વોટાનો જવાબ `retryDelay: "86399s"` થી આપે છે. રીબિલ્ટ થયેલા 429 (#16528) પર રિલે થયેલો `Retry-After` પહેલેથી જ ફોલબેક એન્જિનને તે વિન્ડો માટે મોડલ લૉક કરાવે છે, પરંતુ તેના માટે લિમિટરને પણ પોઝ કરવું એ કી પર વહેલી પહોંચી જતી કોઈપણ કૉલને (દા.ત. રેઝિલિયન્સ રીસેટ પછી) આખા `maxWaitMs` માટે સ્થગિત કરી દેશે. જ્યારે આવી રાહ ટાઇપ્ડ Google `RetryInfo` ડિટેઇલમાંથી આવે છે (`google_rpc_retry_info` પ્રોવેનન્સ) અને કીનો લિમિટર પહેલેથી જ મોડલ પર સ્કોપ થયેલો હોય (જુઓ `getLimiterKey`), ત્યારે 429 તે કનેક્શન પર મોડલ લૉકઆઉટ બની જાય છે (`open-sse/services/rateLimitManager/bodyRetryPause.ts` માં `lockModelForLongBodyRetry`, 24h પર કેપ), અને લિમિટરને પોઝ કર્યા વિના છોડી દેવામાં આવે છે. એકાઉન્ટ સિલેક્શન તે લૉક પર `isModelLocked()` દ્વારા સ્કિપ થાય છે, અને કનેક્શન પર પિન થયેલા ટાર્ગેટ્સ માટે કોમ્બો પ્રી-ડિસ્પેચ ગેટ પણ એ જ કરે છે. antigravity પર, જેનો લિમિટર પ્રતિ ક્વોટા ફેમિલી છે, લૉક ચોક્કસ મોડલ પર હોય છે, જેમ કે તેના અન્ય ક્વોટા લૉક. જ્યારે એલિયસ ક્લાયન્ટે માંગેલા નામને તે મોડલ પર રિઝોલ્વ કરે ત્યારે માંગેલું નામ પણ લૉક થાય છે, કારણ કે તે તપાસો માંગેલા નામનો ઉપયોગ કરે છે; તે ચોક્કસ રીતે લૉક થાય છે (`lockExactModel`), જેથી antigravity ક્વોટા ફેમિલી અથવા codex સ્કોપ ઓળંગતી એલિયસ ક્યારેય પોતાના નામને લૉક કરતી નથી. પ્રોઝ હિન્ટ, અનટાઇપ્ડ `retryDelay`, અથવા આખા કનેક્શન દ્વારા શેર થયેલો લિમિટર પોઝ જાળવી રાખે છે. જ્યારે 429 પાથે હમણાં જ રીબિલ્ટ કરેલો લિમિટર પોઝ થાય છે, ત્યારે જે કૉલરનો બાકીનો ક્યૂ સમય પોઝ પૂરો થવા પહેલાં જ પૂરો થઈ જાય છે તેને તે સમય પૂરો થવાની રાહ જોવાને બદલે તરત જ ક્યૂ-ટાઇમઆઉટ કોડ સાથે પાછો ફેરવવામાં આવે છે (`checkLimiterPause`); રેકોર્ડ થયેલો અંત લિમિટર બનતાં પહેલાં એન્કર થયેલો હોય છે, જ્યાં Bottleneck પોતાની રિફ્રેશ ક્લૉક શરૂ કરે છે, અને રિઝર્વોયરમાં પછી થયેલો કોઈપણ ફેરફાર તેને ભૂલી જાય છે. `tests/unit/rate-limit-long-body-retry-lockout.test.ts` અને `tests/unit/rate-limit-body-retry-pause.test.ts` દ્વારા આવરી લેવામાં આવ્યું છે.

**`maxQueueDepth` — ઓપ્ટ-ઇન એડમિશન કેપ (નવું).** `resilienceSettings.requestQueue.maxQueueDepth` એક પ્રોવાઇડર+કનેક્શન માટે એક સાથે કેટલી રિક્વેસ્ટ ક્યૂમાં બેસી શકે (હજુ ડિસ્પેચ થઈ નથી) તે મર્યાદિત કરે છે. જ્યારે ક્યૂ પહેલેથી જ `maxQueueDepth` રિક્વેસ્ટ ધરાવે છે, ત્યારે નવી રિક્વેસ્ટ `limiter.schedule()` સુધી પહોંચે **તે પહેલાં** જ ટાઇપ્ડ `code: "RATE_LIMIT_QUEUE_FULL"` એરર સાથે ફાસ્ટ-રિજેક્ટ થાય છે — જેથી રિજેક્શન સસ્તું હોય છે અને તે રિક્વેસ્ટ માટેના કોઈપણ ડાઉનસ્ટ્રીમ પ્રોમ્પ્ટ-કમ્પ્રેશન / ટ્રાન્સલેશન કાર્ય કરતાં પહેલાં થાય છે. ડિફોલ્ટ `0` = ડિસેબલ્ડ, જે હાલના અનબાઉન્ડેડ-ક્યૂ વર્તનને જાળવી રાખે છે; બાઉન્ડ 0–100000. `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) અથવા `resilienceSettings.requestQueue.maxQueueDepth` (ડેશબોર્ડ/API patch) દ્વારા ઓવરરાઇડ કરો.

એડમિશન તપાસ પોતે એક પ્યોર ફંક્શન છે (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) જેથી તે વાસ્તવિક Bottleneck લિમિટર વિના યુનિટ-ટેસ્ટ કરી શકાય છે.

> જે RFC એ #6593 ખોલ્યું તેમાં `bypassCompressionOnRateLimit` ફ્લેગ પણ પ્રસ્તાવિત કરવામાં આવ્યો હતો. આ રેપોની `open-sse/services/compression/` પાઇપલાઇન એ આઉટબાઉન્ડ LLM રિક્વેસ્ટ પરનું prompt/context કમ્પ્રેશન છે (`chatCore.ts`, `resolveCompressionSettings`/`selectCompressionStrategy` બ્લોકની આસપાસ), સંશ્લેષિત 429 બોડી પરનું HTTP રિસ્પોન્સ કમ્પ્રેશન નહીં — શાબ્દિક બાયપાસ ફ્લેગ માટે કોઈ મેળ ખાતો કોડ પાથ નથી. એ prompt-compression સ્ટેપ હાલમાં રિક્વેસ્ટ પાઇપલાઇનમાં `withRateLimit()` પહેલાં _ચાલે છે_, તેથી કતાર ભરાયેલી હોવાના રિજેક્શન પર તેને છોડી દેવા માટે ફરીથી ક્રમ ગોઠવવો એ આ ઇશ્યુના સ્કોપ કરતાં અલગ, મોટો ફેરફાર છે; તેને અહીં જાણી જોઈને **લાગુ કરવામાં આવ્યો નથી** અને જો CPU-બચતનો ફાયદો ફરીથી ક્રમ ગોઠવવાના જોખમને લાયક હોય તો ફોલો-અપ તરીકે છોડી દેવામાં આવ્યો છે.

### રેટ-લિમિટ ઓટો-એનેબલ સેફ્ટી નેટ અને કનેક્શન પ્રોટેક્શન (`rateLimitProtection`)

**ઓટો-એનેબલ સેફ્ટી નેટ** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ડિફોલ્ટ `true`):
ડિફોલ્ટ રીતે, OmniRoute બધા સક્રિય API-key પ્રોવાઇડર કનેક્શન્સ (`getProviderCategory(provider) === "apikey"`) માટે રેટ-લિમિટ કતાર પ્રોટેક્શન આપોઆપ ચાલુ કરે છે. આ સુનિશ્ચિત કરે છે કે રેટ-સંવેદનશીલ અપસ્ટ્રીમ API કી માટેની આવતી રિક્વેસ્ટ્સ Bottleneck દ્વારા કતારમાં ગોઠવાય અને થ્રોટલ થાય, અપસ્ટ્રીમ 429 એરરમાં ધસી જવાને બદલે. સેફ્ટી નેટને `RATE_LIMIT_AUTO_ENABLE` એન્વાયર્નમેન્ટ વેરિયેબલ દ્વારા ઓવરરાઇડ કરી શકાય છે (`false`/`0`/`off` નિષ્ક્રિય કરે છે, `true`/`1`/`on` જબરદસ્તી ચાલુ કરે છે), જે સંગ્રહિત ડેશબોર્ડ સેટિંગ (**Settings → Resilience** / `PATCH /api/resilience`) પર પ્રાધાન્ય ધરાવે છે.

**પ્રતિ-કનેક્શન `rateLimitProtection` નો અર્થ:**
પ્રતિ-કનેક્શન રેટ-લિમિટ પ્રોટેક્શન પ્રોવાઇડર કનેક્શન્સ પરના `rateLimitProtection` બુલિયન ફીલ્ડ દ્વારા ટ્રેક થાય છે (SQLite માં `rate_limit_protection` તરીકે સંગ્રહિત):

- **સ્પષ્ટ ચાલુ (`rateLimitProtection === true`)**: આ કનેક્શન માટે રેટ-લિમિટ પ્રોટેક્શન સ્પષ્ટ રીતે ચાલુ છે, પ્રોવાઇડર કેટેગરી અથવા ઓટો-એનેબલ સેફ્ટી નેટ ચાલુ છે કે નહીં તે ધ્યાનમાં લીધા વિના.
- **સ્પષ્ટ બંધ (`rateLimitProtection === false`)**: સ્પષ્ટ પ્રોટેક્શન નિષ્ક્રિય કરે છે, પરંતુ સક્રિય API-key કનેક્શનને ગ્લોબલ ઓટો-એનેબલ સેફ્ટી નેટમાંથી બહાર **કાઢતું નથી**. `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) માં, `false` અને `undefined` સમાન છે: ફક્ત `rateLimitProtection === true` ને સ્પષ્ટ ઓવરરાઇડ તરીકે ગણવામાં આવે છે. જો `rateLimitProtection` `false` હોય (અથવા સેટ ન હોય), તો પણ સક્રિય API-key કનેક્શન ઓટો-એનેબલ શરત સાથે મેળ ખાય છે અને રેટ-લિમિટ સુરક્ષિત રહે છે.
- **પ્રતિ-કનેક્શન ઓપ્ટ-આઉટ નથી**: ઓપરેટર હાલમાં એ વ્યક્ત કરી શકતો નથી કે "આ એક સક્રિય API-key કનેક્શન રેટ-લિમિટ કતાર પ્રોટેક્શન વિના ચાલવું જોઈએ" જ્યારે અન્યો માટે ઓટો-એનેબલ સક્રિય રહે. API-key કનેક્શન્સને રેટ-લિમિટ કતાર વિના સંપૂર્ણપણે ચલાવવા માટે, સેફ્ટી નેટ ગ્લોબલી બંધ કરવી પડશે (`RATE_LIMIT_AUTO_ENABLE=false` અથવા `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**સમર્થિત રાઇટ પાથ:**

- **`POST /api/rate-limits`**: કનેક્શન માટે `rateLimitProtection` ટૉગલ કરવા માટેનો સમર્થિત મેનેજમેન્ટ રાઇટ પાથ (`{ connectionId: string, enabled: boolean }`). આને `enabled: true` સાથે કૉલ કરવાથી સ્પષ્ટ પ્રોટેક્શન ચાલુ થાય છે; આને `enabled: false` સાથે કૉલ કરવાથી સ્પષ્ટ પ્રોટેક્શન દૂર થાય છે (જોકે જો ઓટો-એનેબલ ચાલુ હોય તો સક્રિય API-key કનેક્શન્સ ગ્લોબલ સેફ્ટી નેટ હેઠળ આવરી લેવાયેલા રહે છે).
- **`PUT /api/providers/[id]`**: જાણી જોઈને `rateLimitProtection` સ્વીકારતું નથી કે તેને ફ્લિપ કરતું નથી (#11278). `PUT /api/providers/[id]` દ્વારા પ્રોવાઇડર કનેક્શન મેટાડેટા અપડેટ કરવાથી સંગ્રહિત રેટ-લિમિટ પ્રોટેક્શન સ્થિતિ ક્યારેય બદલાશે નહીં.

---

## 6. સ્લો-સ્ટ્રીમ થ્રુપુટ વોચડોગ (#9709)

વૈકલ્પિક `resilienceSettings.streamRecovery.throughputWatchdog` ગાર્ડ અપસ્ટ્રીમ શોધે છે જે હજી પણ હિસ્સા મોકલી રહ્યું છે પરંતુ રૂપરેખાંકિત ઉપયોગી-આઉટપુટ દરની નીચે સહાયક આઉટપુટ ઉત્પન્ન કરે છે. તે ઇરાદાપૂર્વક નિષ્ક્રિય સમયસમાપ્તિથી અલગ છે: હૃદયના ધબકારા અને મેટાડેટા ન તો ટાઈમર રીસેટ કરે છે અને પ્રગતિ તરીકે ગણતા નથી. તે સખત પ્રયાસની સમયમર્યાદા (#9153) થી પણ અલગ છે, જે આઉટપુટ ગુણવત્તાને ધ્યાનમાં લીધા વિના સંપૂર્ણ સલામતી ટોચમર્યાદા રહે છે.

વોચડોગને તે ગર્ભપાત કરી શકે તે પહેલાં સંપૂર્ણ રોલિંગ વિન્ડો દ્વારા અનુસરવામાં આવતા વોર્મ-અપ સમયગાળાની જરૂર છે. તે ચેટ કમ્પ્લીશન્સ અને રિસ્પોન્સ API આઉટપુટ ઈવેન્ટ્સ (એક રૂઢિચુસ્ત UTF-8 બાઈટ પ્રોક્સી) માંથી ટેક્સ્ટ ડેલ્ટાની ગણતરી કરે છે, માત્ર-ઉપયોગ અને ખાલી ઈવેન્ટ્સને અવગણે છે અને જ્યારે ટૂલ-કોલ અથવા રિઝનિંગ ઈવેન્ટ્સ ફ્લાઈટમાં હોય ત્યારે જજમેન્ટને સસ્પેન્ડ કરે છે. તે ડિફૉલ્ટ રૂપે અક્ષમ છે અને `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` સાથે સક્ષમ કરી શકાય છે (તે env મૂલ્ય ફક્ત ડિફોલ્ટ — સાચવેલ `resilienceSettings.streamRecovery.throughputWatchdog.enabled` બુલિયન જીતને સીડ કરે છે; આ માર્ગદર્શિકાની ટોચ પર env-vs-ડેશબોર્ડ અગ્રતા નોંધ જુઓ); વિન્ડો, વોર્મ-અપ, ન્યૂનતમ દર અને લઘુત્તમ માપી શકાય તેવું આઉટપુટ સામાન્ય સ્થિતિસ્થાપકતા-સેટિંગ્સ નોર્મલાઇઝેશન લેયર દ્વારા બંધાયેલ છે.

જ્યારે સક્ષમ હોય, ત્યારે વોચડોગ એબોર્ટ ફક્ત સક્રિય અપસ્ટ્રીમ પ્રયત્નો પર લાગુ થાય છે. કોઈપણ ક્લાયંટ-દૃશ્યમાન બાઈટ પહેલાં, હાલના સમાન-એકાઉન્ટ પ્રારંભિક-પુનઃપ્રાપ્તિ પાથ પ્રયાસને ફરીથી ખોલી શકે છે. કમિટ કર્યા પછી, સ્ટ્રીમ ક્યારેય આંધળી રીતે રિપ્લે કરવામાં આવતી નથી; માત્ર હાલના સલામત મધ્ય-પ્રવાહના ચાલુ કરારમાં જ પ્રત્યય જોડાઈ શકે છે. અંતિમીકરણ સિંગલ-શોટ રહે છે, તેથી વપરાશ એકાઉન્ટિંગ અને સેમાફોર રિલીઝ ડુપ્લિકેટ નથી.

---

## 7. અપસ્ટ્રીમ સ્થિતિનું પુનઃનિવેદન (ખોટી quota ભૂલો)

**ક્ષેત્ર:** એક અપસ્ટ્રીમ gateway, જે અસ્થાયી quota સમાપ્તિને ખોટી HTTP સ્થિતિ સાથે અહેવાલ કરે છે.

**હેતુ:** વર્ગીકરણ પહેલાં ગેરમાર્ગે દોરતી સ્થિતિ સુધારવી, જેથી downstream consumers (fallback engine, combo aggregation, client-facing response) નિષ્ફળતાની સાચી retryable પ્રકૃતિ જોઈ શકે.

કેટલાક gateways TEMPORARY quota exhaustion ને non-retryable HTTP
સ્થિતિ સાથે દર્શાવે છે. `agentrouter.org` પ્રમાણભૂત `429`ની જગ્યાએ ચીની body
(`用户额度不足` / `额度不足`) સાથે `403` (ક્યારેક `400`) પરત કરે છે. Claude
Code જેવા clients `403`ને કાયમી ગણીને session બંધ કરી દે છે, અને સુધારા વિના
fallback engine તેને quota eventને બદલે `AUTH_ERROR` તરીકે વર્ગીકૃત કરશે.

**અમલીકરણ:**

- રજિસ્ટ્રી + મેચર: `open-sse/config/upstreamStatusRestatement.ts` — એ નિયમોની પ્રદાતા દીઠ સૂચિ (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` દ્વારા મેળ ખાતી.
- Call site: `open-sse/handlers/chatCore.ts`ના
  `providerFailure:` blockમાં (લગભગ line 3654), `parseUpstreamError()` દ્વારા
  error HTTP status ધરાવતો upstream response (`!providerResponse.ok`) parse
  થયા પછી તરત જ, અને કોઈપણ classification ચાલે તે પહેલાં, જેથી દરેક downstream
  consumer સુધારેલી સ્થિતિ જોઈ શકે. `200` SSE streamની અંદર રહેલી errors એક
  અલગ, પછીની stream-parsing path અનુસરે છે અને આજે આ hookના **અંતર્ગત નથી** —
  આ જાણીતી મર્યાદા છે અને હજુ agentrouterના misstatus માટે જરૂરી નથી (જે error
  HTTP status તરીકે દેખાય છે).
- Retry eligibility: `429` `RETRY_AFTER_ELIGIBLE_STATUSES`માં છે
  (`open-sse/services/combo/unavailableRetryGate.ts`), તેથી restated error dead
  `403` તરીકે દેખાવાની જગ્યાએ વાસ્તવિક retry window ધરાવે છે.
- Synthetic `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) માત્ર
  restated response દ્વારા **client**ને જણાવાતી કિંમત છે; તે પોતે connectionની
  internal cooldown/lockout duration નથી — તે અલગથી તે restated errorને ખરેખર
  સંભાળતી mechanism દ્વારા નિયંત્રિત થાય છે (Connection Cooldownનું વધતું
  backoff, §2, API-key providers માટે base `3s`; અથવા Model Lockout, §3,
  agentrouter જેવા per-model-quota providers માટે). Router clientને જાહેર
  કરેલી 60s window કરતાં વહેલું આંતરિક રીતે retry માટે eligible બની શકે છે —
  આ ઇરાદાપૂર્વકનું headroom છે, bug નથી.

કાયમી errors (agentrouterની `无权访问模型` — આ modelની ઍક્સેસ નથી) ક્યારેય
restated કરવામાં આવતી નથી: `excludeMarkers` veto કરે છે, ભલે `textMarkers`
match થાય, તેથી error તેની મૂળ સ્થિતિ જાળવી રાખે છે અને તે ક્યારેય retry
કરાતી નથી. સંબંધિત provider classification rule
(`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, એક `6h` જાહેર કરાયેલો base cooldown)
ને generic apikey-category `FORBIDDEN` early-return પહેલાં
`checkFallbackError` (`open-sse/services/accountFallback.ts`) દ્વારા તપાસવામાં
આવે છે, અને તે `honorsRuleLockScope(provider)` (#10334 — હાલમાં
`providerErrorRules.ts`માં રહેલી `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist
દ્વારા માત્ર agentrouter માટે સક્રિય) પર આધારિત છે. Ruleનો જાહેર કરાયેલો 6h
cooldown `fallbackResult.baseCooldownMs` તરીકે આગળ વહે છે, પરંતુ તે હજુ પણ
પહેલેથી અસ્તિત્વમાં રહેલા per-model-quota lockout path
(`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`)માં જ જાય છે
(#10334 દ્વારા cooldown source સિવાય તેમાં કોઈ ફેરફાર થયો નથી): દરેક અન્ય
model lockoutની જેમ તેને operatorની `mlSettings.maxCooldownMs` (default
`1_800_000ms` / 30min) સુધી ઘટાડવામાં આવે છે, અને _persisted lockout reason_
પહેલેથી hardcoded `"forbidden"` જ રહે છે, ruleનું `"auth_error"` નહીં — સમગ્ર
પ્રવાહમાં માત્ર cooldown duration માન્ય રાખવામાં આવે છે, reason string નહીં.
Connection પોતે સક્રિય રહે છે; એ જ connection પરના sibling modelsને કોઈ અસર
થતી નથી.

Restated quota errors (`额度不足`) productionમાં provider rule સુધી પહોંચે છે
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, પોતાનો કોઈ જાહેર કરાયેલ cooldown નથી — persistence layerનું
scaled backoff default લાગુ પડે છે). #10334થી `ProviderErrorRuleMatch` પરનું
`scope` સમગ્ર પ્રવાહમાં ઉપયોગમાં લેવાય છે, પરંતુ **માત્ર**
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlistમાં રહેલા providers માટે
(`providerErrorRules.ts` — આજે માત્ર `"agentrouter"`, `honorsRuleLockScope()`
દ્વારા gated). અન્ય દરેક provider માટે `scope` informational જ રહે છે, #10334
પહેલાં જેવું જ. `checkFallbackError` matched ruleનું scope
`fallbackResult.ruleScope` તરીકે બહાર પાડે છે; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) એ shared guard છે, જે ખાતરી કરે છે કે
`ruleScope` connection-wide, self-recovering signal તરીકે ખરેખર સુરક્ષિત રીતે
માન્ય રાખી શકાય છે (scope `"connection"`, reason `quota_exhausted`, ક્યારેય
`permanent` નહીં, ક્યારેય `creditsExhausted` નહીં — ભવિષ્યમાં કોઈ rule
scope `"connection"`ને permanent account state સાથે જોડી દે તે સામેનું
રક્ષણ). બે consumers તેને call કરે છે:

- **દ્રઢતા** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): પાસથ્રુ-પ્રદાતામાં પડવાને બદલે** પ્રતિ-મોડલ** લોકઆઉટ શાખા (એજન્ટ્રાઉટર એ `passthroughModels: true` → `hasPerModelQuota()` `true` પરત કરે છે), તે લાગુ પડે છે** અસ્થાયી જોડાણ કૂલડાઉન** — `testStatus: "unavailable"` + `rateLimitedUntil`, ક્યારેય ટર્મિનલ સ્ટેટસ (`credits_exhausted`/`banned`/`expired`) — નથી જેથી મેન્યુઅલ ઓળખપત્ર રીસેટની જરૂર પડવાને બદલે એકવાર કૂલડાઉન લેપ્સ થઈ જાય પછી કનેક્શન સ્વ-પુનઃપ્રાપ્ત થાય છે. `disableCooling: true` (#2997) સાથેના કનેક્શન્સ માટે છોડવામાં આવે છે: તે નાપસંદ પણ પ્રતિ-મોડલ લોકઆઉટને છોડી દે છે, તેથી કનેક્શન રૂટેબલ રહે છે (નીચે "પર-કનેક્શન કૂલિંગ ઑપ્ટ-આઉટ" જુઓ).
- **સમાન-વિનંતી કોમ્બો રૂટીંગ** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): એ જ ગાર્ડ ઇન-મેમરી `exhaustedConnections` સેટ, કીડ `${provider}:${connectionId}` માં જોડાણને ચિહ્નિત કરે છે. આ ફક્ત બાકી રહેલ સમાન-વિનંતી લક્ષ્યને છોડી દે છે જે _પોતે પહેલાથી જ તે ચોક્કસ `connectionId`_ને તેના પોતાના લક્ષ્ય ઑબ્જેક્ટ પર વહન કરે છે (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` લુકઅપ પહેલાં) — એક સાદો મોડેલ-લિસ્ટ કોમ્બો, જ્યાં ભાઈ-બહેનના લક્ષ્યો કોઈ પિન કરેલા `connectionId` ને તેમના પોતાના પ્રતિસાદ-પ્રતિસાદ પ્રતિસાદ આપે છે. `X-OmniRoute-Selected-Connection-Id` હેડર, તે કી મેચને ક્યારેય હિટ કરતું નથી. For that common case, the real protection against a remaining leg reusing the just-exhausted account is NOT this Set — it is the persistence layer above (the connection's `rateLimitedUntil` is now in the future) combined with this same guard suppressing `transientRateLimitedProviders` for the failure (see "Two-stage design" and the code comment on the `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for the provider's remaining legs, so credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) is honored normally and a remaining leg either picks a different, still-eligible agentrouter connection or fails with no credentials available — it does not force its way back onto the connection this branch just cooled down.

### બે-તબક્કાની રચના: status restatement, પછી classification

Status restatement (`upstreamStatusRestatement.ts`) અને provider
classification rules (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) અલગ registries છે, જે બંને provider id અને text markers
પર આધારિત છે, પરંતુ અલગ સ્થળોએ ચાલે છે અને અલગ હેતુઓ સેવા આપે છે: restatement
`chatCore.ts`માં HTTP statusને વહેલી તકે ફરી લખે છે;
classification rules `checkFallbackError()`ની અંદર fallback `reason` પસંદ કરે છે
અને `scope` (`model` / `provider` / `connection`) lock કરે છે
(`open-sse/services/accountFallback.ts`).

Classification rulesને providers માટે સંપૂર્ણ error **text** જ દેખાય છે
(body markers જેમ કે `额度不足` સાથે match કરવા જરૂરી), અને તે પણ
`providerErrorRules.ts`માં આવેલા `FULL_TEXT_RULE_PROVIDERS` allowlistમાં સૂચિબદ્ધ
providers માટે — હાલમાં માત્ર `"agentrouter"`. દરેક અન્ય **built-in catalog**
provider માટે, `checkFallbackError` `getProviderErrorRuleMatch`ને માત્ર
structured error (`{code, type}`) આપે છે, જે header/status/code-based rules માટે
પૂરતું છે પરંતુ body-text markers માટે અંધ છે. Helper
`resolveRuleMatchBody()` આ પસંદગી કરે છે: allowlisted providers માટે સંપૂર્ણ
error text, અન્યથા structured error. કોઈ **built-in** providerને
`FULL_TEXT_RULE_PROVIDERS`માં ઉમેરવું એ સ્પષ્ટ per-provider opt-in છે — તેનો હેતુ
એ છે કે listમાં ન હોય તેવા દરેક provider માટેનો default path byte-for-byte
અપરિવર્તિત રહે.

Ruleનું `scope` (`model` / `provider` / `connection`),
`FULL_TEXT_RULE_PROVIDERS`થી અલગ opt-in છે: `checkFallbackError` તેને માત્ર
`fallbackResult.ruleScope` તરીકે બહાર પાડે છે, અને downstream consumers તેને
માહિતીપ્રદ label સિવાય અન્ય રીતે માત્ર એ જ fileની
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlistમાં રહેલા providers માટે માન્ય કરે છે
(`honorsRuleLockScope()` દ્વારા gated — આજે માત્ર `"agentrouter"`). Provider
તે allowlistમાં આવ્યા પછી `scope: "connection"` match વાસ્તવમાં શું કરે છે તે
માટે ઉપરનું "Restated quota errors" જુઓ.

**#11104 — operator-declared rules બંને allowlistsને bypass કરે છે.** Operator
runtime પર `settings.providerErrorRules` દ્વારા per-provider rule જાહેર કરી શકે છે
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`),
આ fileમાં ફેરફાર કર્યા વિના. Operator ruleને
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` પાછળ gated રાખવું —
જે allowlistsનો હેતુ **default** built-in catalog rulesના વર્તનનું રક્ષણ કરવાનો છે —
settings mechanismને પહેલેથી સૂચિબદ્ધ providers સિવાય દરેક provider માટે નિષ્ક્રિય
બનાવી દેશે, કારણ કે rule જાહેર કરવું પોતે જ operatorનું સ્પષ્ટ opt-in છે.
`resolveRuleMatchBody()` અને `honorsRuleLockScope()` બંને પહેલા
`hasOperatorRuleForProvider()` તપાસે છે: operator rule ધરાવતા providerને raw
error text મળે છે અને તેનો જાહેર કરેલો `scope` માન્ય થાય છે, ભલે તે બંનેમાંથી
કોઈ allowlistમાં હોય કે ન હોય.

**Operator-declared rules** (`OperatorProviderErrorRule`): દરેક ruleમાં વૈકલ્પિક
`status` અને વૈકલ્પિક `match` હોય છે (`match` error textનો plain,
case-insensitive substring છે, ક્યારેય RegExp નહીં, તેથી તે ReDoS કરી શકતું નથી),
અને બેમાંથી ઓછામાં ઓછું એક સેટ કરવું આવશ્યક છે. બંને સેટ હોય ત્યારે તેઓ ANDથી
જોડાય છે; કોઈ field છોડી દેવાય તો તે કોઈપણ મૂલ્ય સાથે match થાય છે, તેથી
`{match: "insufficient_quota"}` એ code ધરાવતા કોઈપણ status સાથે match થાય છે.
સૌથી પહેલાં match થતો rule જીતે છે. `cooldownMs` વધુમાં વધુ 30 દિવસ સ્વીકારે છે;
કુલ મળીને વધુમાં વધુ 50 rules.

**બધા કેસ માટેના ડિફૉલ્ટ્સ** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` મારફતે સેટ કરાયેલ): `{[provider]: {cooldownMs, scope?, reason?}}`
`cooldownMs` 1 મિનિટથી 30 દિવસ સુધીનું હોવું જોઈએ. ડિફૉલ્ટ ત્યારે જ લાગુ પડે છે જ્યારે કોઈ operator rule અને કોઈ built-in catalog rule મેળ ન ખાતા હોય, અને માત્ર 402, 403, 408, 429 તથા 5xx errors માટે. Request-shape errors (400, 404, 409, 413, 422) અને bare 401s માટે તેમની પોતાની handling જળવાઈ રહે છે. સ્પષ્ટ `reason` ન હોય તો, reason status પરથી આવે છે, જેમ `classifyError` કરે છે. ડિફૉલ્ટ જાહેર કરવાથી `hasOperatorRuleForProvider()` માટે તે operator rule ગણાય છે, તેથી તેનું `scope` (ડિફૉલ્ટ `"connection"`) માન્ય રાખવામાં આવે છે. ડિફૉલ્ટનો અસરકારક cooldown તેના `cooldownMs` અને providerના પોતાના retry hint (`Retry-After`, `x-ratelimit-reset` અથવા bodyમાંનો reset hint — connection-cooldown setting "use upstream retry hints" ચાલુ હોય ત્યારે engine જે hint માન્ય રાખે છે તે જ)માંથી લાંબો હોય છે. તેથી ડિફૉલ્ટ ટૂંકા upstream hintને લંબાવી શકે છે, પરંતુ વાસ્તવિક resetને ક્યારેય ટૂંકો કરી શકતો નથી. સ્પષ્ટ operator rule પોતાનું ચોક્કસ `cooldownMs` જાળવે છે. `markAccountUnavailable`માંના connection-cooldown guardsને કોઈ rule કે ડિફૉલ્ટ બાયપાસ કરતું નથી: સક્રિય, લાંબો cooldown ક્યારેય ટૂંકો કરવામાં આવતો નથી અને terminal status ક્યારેય overwrite થતો નથી. `checkFallbackError`માં અગાઉ ચાલતા built-in text detectors (credits exhausted, daily quota, account deactivated) તેમના પોતાના phrases માટે હજુ પણ પ્રાધાન્ય ધરાવે છે.

**જાણીતો ખાડો — `providerRuleRegistry`નો HTTP 400 માટે ક્યારેય ઉપયોગ થતો નથી.**
`checkFallbackError`ની `BAD_REQUEST` branch status 400ને સંપૂર્ણપણે પોતાના pattern arrays (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, વગેરે `accountFallback.ts`માં) મારફતે classify કરે છે અને તેની ઉપર આવેલી `configuredRule`/`getProviderErrorRuleMatch` branch સુધી પહોંચતા પહેલાં જ return કરે છે. `status: 400` ધરાવતો built-in catalog rule (અથવા operator rule) syntactically valid છે, પરંતુ તે ક્યારેય fire નહીં થાય. હાલમાં કોઈ existing rule 400ને target કરતું નથી, તેથી productionમાં કશું અસરગ્રસ્ત નથી — પરંતુ ભવિષ્યના 400 rule માટે પહેલાં આ branchમાં ફેરફાર કરવો પડશે. આ ફેરફાર માત્ર rule ઉમેરવા કરતાં મોટો છે, કારણ કે તે pattern-array behavior પર પહેલેથી આધાર રાખતા દરેક provider માટે 400નું reclassification કરે છે, અને એક provider rule ઉમેરવા માટેના scopeની બહાર છે.

### quota-misstating gateway ઉમેરવું

1. `statusRestatementRegistry`માં એક rule array રજિસ્ટર કરો
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers` provider-specific રાખો; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) સાથે અથડાતા generic English phrasesનો પુનઃઉપયોગ ક્યારેય ન કરો.
2. યોગ્ય lock scope પસંદ કરવા માટે વૈકલ્પિક રીતે `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`)માં classification rules રજિસ્ટર કરો (`connection` account-wide quota માટે, `model` per-model errors માટે). આ પગલું productionમાં માત્ર એવા providers માટે અસરકારક બને છે જેમના rulesને full error textની જરૂર હોય (body markers): એ જ fileમાં `FULL_TEXT_RULE_PROVIDERS`માં provider id ઉમેરો — અન્યથા `checkFallbackError` ruleને ક્યારેય માત્ર structured `{code, type}` error જ આપશે અને body-text rule live traffic સાથે ક્યારેય match નહીં થાય. જે rules માત્ર `status`/`headers` પર match થાય છે (જેમ કે Opencode અથવા Minimaxના rules), તેમને આ opt-inની જરૂર નથી. અલગથી, જો rule `scope: "connection"` જાહેર કરે છે અને હેતુ વાસ્તવિક connection-wide cooldown ઉપરાંત same-request combo skip કરવાનો હોય (માત્ર informational label નહીં), તો એ જ fileમાં `HONORS_RULE_LOCK_SCOPE_PROVIDERS`માં provider id ઉમેરો — `markAccountUnavailable()` (`src/sse/services/auth.ts`) અને `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`)માં `isAgentrouterConnectionQuotaScope()`-શૈલીના consumptionને આ જ નિયંત્રિત કરે છે; તેના વિના `scope` હજુ પણ `fallbackResult.ruleScope`માં વહે છે, પરંતુ તેના આધારે કોઈ કાર્યવાહી થતી નથી.
3. `tests/unit/upstream-status-restatement.test.ts`
   અને `tests/unit/agentrouter-error-rules.test.ts`ને અનુરૂપ unit tests ઉમેરો (જેમાં not-permanent / not-creditsExhausted guards સામેલ હોય, અને — જો providerને allowlistની જરૂર હોય — `resolveRuleMatchBody()` માત્ર તે provider માટે full text પરત કરે છે તે દર્શાવતો test પણ ઉમેરો).

`chatCore.ts`, `classifyError` અથવા comboમાં કોઈ ફેરફાર જરૂરી નથી.

#### એગ્રેસ-બકેટેડ લોક (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ઓપનકોડ ફેમિલી) માં પ્રદાતાઓને IP-બકેટેડ અપસ્ટ્રીમ તરીકે ગણવામાં આવે છે (ઓપનકોડ ફ્રી ટાયર IP-બકેટેડ છે, એકાઉન્ટ-બકેટેડ — નથી #9611 જુઓ): a status-429 વર્ગીકૃત `quota_exhausted`** અથવા** `rate_limit_exceeded` દરેક મંજૂર-સૂચિબદ્ધ-કૌટુંબિક કનેક્શનને ઠંડું પાડે છે જેનું છેલ્લું જાણીતું ઇગ્રેસ IP નિષ્ફળ કનેક્શન સાથે મેળ ખાય છે, પરિભ્રમણ N-1 ગેરેંટી-નિષ્ફળ અપસ્ટ્રીમ કૉલ્સ ( #10460/#10525 જેવો જ આકાર) ટાળીને — કરવાનો પ્રયાસ કરી શકે તે પહેલાં. `rate_limit_exceeded` સમાવેશ ઇરાદાપૂર્વક કરવામાં આવ્યો છે: `markAccountUnavailable` પાથ પર ઓપનકોડ-વિશિષ્ટ નિયમો ક્યારેય મેળ ખાતા નથી ( `checkFallbackError` ને કોઈ headers/body આપવામાં આવ્યું નથી, `FULL_TEXT_RULE_PROVIDERS` માં નથી ઓપનકોડ), તેથી 429 કે જેના શરીરમાં સબસ્ક્રિપ્શન-ક્વોટા લખાણ છે ("માસિક વપરાશ મર્યાદા પહોંચી ગઈ છે") `quota_exhausted` ને વર્ગીકૃત કરવામાં આવે છે (`buildSubscriptionQuotaFallback`; `accountFallback.ts`) `status_429` નિયમ ક્યારેય — સુધી પહોંચે તે પહેલાં જ્યારે ક્વોટા-ટેક્સ્ટ-ફ્રી 429 (સાદા દર મર્યાદિત) `status_429` નિયમ દ્વારા `rate_limit_exceeded` તરીકે વર્ગીકૃત કરે છે અને હજુ પણ IP કુટુંબને ઠંડુ કરે છે. મંજૂર સૂચિબદ્ધ પ્રદાતા માટે IP-બકેટેડ દર મર્યાદા એ એક્ઝોસ્ટેડ ક્વોટા સમાન સિગ્નલ છે. પ્રમાણિક મર્યાદા:

- **શ્રેષ્ઠ પ્રયાસ** : લૉક `proxy_logs` (24h વિન્ડો, સિંક્રનસ, કોઈ કૅશ નહીં) કનેક્શનના છેલ્લા જાણીતા `egress_ip` ઉકેલે છે. કોલ્ડ કેશ (એગ્રેસ IP ક્યારેય પ્રોબ નથી) અથવા કોઈ પંક્તિ → નથી, નિષ્ફળ કનેક્શન હજુ પણ શાખા દ્વારા ઠંડું કરવામાં આવે છે (આજની જેમ રેકોર્ડ કરવામાં આવે છે), ફક્ત કોઈ ભાઈ-બહેનને લૉક કરવામાં આવતું નથી.
- **ક્યારેય ટર્મિનલ નહીં** : કૂલડાઉન એ નવીકરણ ક્વોટા વિન્ડો છે (`testStatus: "unavailable"`); કાયમી સ્થિતિ ક્યારેય IP-સ્તરના સિગ્નલમાંથી પ્રાપ્ત થતી નથી. `disableCooling` જોડાણો શાખાને સંપૂર્ણપણે છોડી દે છે.
- **મંજૂર કરાયેલા કુટુંબ માટે લૉક ગ્રેન્યુલારિટી ફેરફારો** : આ એક અવકાશ પરિવર્તન છે, માત્ર ભાઈ-બહેન ઑપ્ટિમાઇઝેશન જ નહીં. ઓપનકોડ એ `passthroughModels` પ્રદાતા છે, તેથી આ શાખા પહેલાં 429 પ્રતિ-મોડેલ લોકઆઉટનું ઉત્પાદન કરે છે; તે હવે કનેક્શન કૂલડાઉન — ઉત્પન્ન કરે છે જેમાં કોઈ ભાઈ-બહેન વગર એક જ કનેક્શન ચલાવતા ઓપરેટરનો સમાવેશ થાય છે. ઓપનકોડ નિયમ કોષ્ટક પહેલાથી જ સાચું (`scope: "connection"`, `providerErrorRules.ts`) જાહેર કરે છે તે ગ્રેન્યુલારિટી છે , અત્યાર સુધી ક્યારેય સન્માનિત કરવામાં આવ્યું નથી કારણ કે ઓપનકોડ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` માં નથી. શાખા નિષ્ફળ કનેક્શનના કૂલડાઉન + `backoffLevel` પોતે જ લખે છે, કનેક્શન-સ્કોપ્ડ એજન્ટટ્રોઉટર શાખાને પ્રતિબિંબિત કરે છે, અને પ્રતિ-મોડલ બ્લોક — પરત કરે છે અને નીચેનો સામાન્ય માર્ગ ક્યારેય પહોંચ્યો નથી.
- **કોમ્બો સમાવેશ થાય છે** : agentrouter શાખાની જેમ, સ્કોપ ઇરાદાપૂર્વક `persistUnavailableState`/`isCombo` ડાઉનગ્રેડને અવગણે છે કોમ્બો કોલર 429 પર લાગુ થાય છે. પ્રતિ-મૉડલ લૉકઆઉટ આ સ્કોપનું નબળું સ્વરૂપ નથી, તે ખોટું એકમ છે: તે ખલાસ થયેલા IP વિશે કશું કહેતું નથી, તેથી કૉમ્બો રોટેશન બર્નિંગ-ફોન રોટેશન પ્રતિ કોલની બાંયધરી આપે છે.
- **ભાઈ-બહેનની સલામતી** : એક ભાઈ પહેલેથી જ ટર્મિનલ (banned/credits_exhausted) અથવા પહેલેથી જ લાંબા સમય સુધી કૂલડાઉનમાં છે તે ક્યારેય ઓવરરાઈટ થતું નથી.
- **વિશિષ્ટ મંજૂર સૂચિ** : `EGRESS_BUCKETED_LOCK_PROVIDERS` ને પહોળો કરવો એ માલિકનો સ્પષ્ટ નિર્ણય છે; કોઈ સામાન્ય વાયરિંગ નથી (પેટર્ન #10334/#10419). ભાઈ-બહેનની ક્વેરી તે જ મંજૂર સૂચિને SQL શાબ્દિક તરીકે પુનરાવર્તિત કરવાને બદલે જોડે છે, તેથી તેને પહોળું કરવું એ એક-લાઇન ફેરફાર રહે છે.
- **Egress IP પરિભ્રમણ, બંને દિશાઓ** : લુકઅપ વિન્ડો (24h) એગ્રેસ-IP કેશ TTL (5 મિનિટ) કરતાં ઘણી પહોળી છે, તેથી "છેલ્લું જાણીતું IP" એ ઇતિહાસ છે, વર્તમાન સ્થિતિ નથી. જો કનેક્શનની પ્રોક્સી વિન્ડોની અંદર ફરતી હોય તો લોક થઈ શકે છે** ચૂકી જવું** વાસ્તવિક રીતે શેર કરેલ IP (રેકોર્ડ કરેલ IP એ નવો, અસંતોષિત છે) — અને સમપ્રમાણરીતે તે** એક ભાઈને ઠંડુ કરો જે ત્યારથી દૂર ફેરવાઈ ગયું છે** થાકેલા IP થી . બીજા કેસની કિંમત છે કે ભાઈ એક કૂલડાઉન વિન્ડો; બંનેને ઇતિહાસ-આધારિત લુકઅપની શ્રેષ્ઠ-પ્રયાસ મર્યાદા સ્વીકારવામાં આવે છે.
- **ખર્ચ** : `proxy_logs` ના બે બાઉન્ડેડ સ્કેન ( `idx_pl_timestamp` દ્વારા વિન્ડો-ફિલ્ટર કરેલ), માત્ર 429 આવર્તન પર. કોઈ નવો ઇન્ડેક્સ નથી (માઇગ્રેશન 134 YAGNI). મધ્યમ કદની વાસ્તવિક-ટ્રાફિક DB નકલ પર માપવામાં આવે છે; ઉચ્ચ-થ્રુપુટ ઉદાહરણ સમાન વિન્ડોમાં પ્રમાણસર વધુ પંક્તિઓ ધરાવે છે.

---

## અન્ય સ્થિતિસ્થાપકતા લક્ષણો

- **22 રૂટીંગ વ્યૂહરચના** (પ્રાથમિકતા, ભારાંકિત, રાઉન્ડ-રોબિન, સંદર્ભ-રિલે, ભરણ-પ્રથમ, p2c, રેન્ડમ, ઓછામાં ઓછું-વપરાતું, ખર્ચ-ઓપ્ટિમાઇઝ, રીસેટ-અવેર, રીસેટ-વિન્ડો, એક્સપાયરી-ફર્સ્ટ, હેડરૂમ, ક્વોટા-વેઇટેડ, કડક-રેન્ડમ, ઓટો, lkgp, સંદર્ભ-ઓપ્ટિમાઇઝ્ડ, પાઇપલાઇન, કેટેપ્ટિમાઇઝ્ડ, પાઇપલાઇન [AUTO-COMBO.md](../routing/AUTO-COMBO.md) —.
- **રીસેટ-જાગૃત રૂટીંગ** (v3.8.0) — ક્વોટા રીસેટ સમય દ્વારા જોડાણોને પ્રાથમિકતા આપે છે.
- **પૃષ્ઠભૂમિ મોડ અધોગતિ** — પ્રતિસાદો API `background: true` ચેતવણી સાથે સમન્વયિત કરવા માટે અધોગતિ કરે છે.
- **ગતિશીલ સાધન મર્યાદા શોધ** જ્યારે ટૂલ ગણતરી મર્યાદા હિટ થાય ત્યારે — પ્રદાતાઓને પીછેહઠ કરે છે.
- **કટોકટી ફોલબેક** — `OMNIROUTE_EMERGENCY_FALLBACK` દ્વારા નિયંત્રિત; ઓપરેટરો તેને ફીચર ફ્લેગ્સ પેજ પરથી પુનઃપ્રારંભ કર્યા વિના ઓવરરાઇડ કરી શકે છે. કોમ્બો ટાર્ગેટ અને ઓટોમેટેડ પ્રોબ્સ (ડેશબોર્ડ એકાઉન્ટ ટેસ્ટ, કોમ્બો લાઈવ ટેસ્ટ, એસેસમેન્ટ્સ) તેને ક્યારેય લેતા નથી, તેથી ટેસ્ટ ટેસ્ટ કરેલ એકાઉન્ટની પોતાની ભૂલની જાણ કરે છે.

---

## જ્યારે OmniRoute પોતે જ અગમ્ય હોય છે

પ્રદાતા સર્કિટ બ્રેકર, કનેક્શન કૂલડાઉન અને મોડલ લોકઆઉટ બધું ગેટવેની અંદર ચાલે છે. જો ક્લાયંટ ગેટવે સુધી પહોંચી શકતો નથી, તો તેને કનેક્શન એરર મળે છે. OmniRoute તે નિષ્ફળતાને અટકાવી શકતું નથી. ક્લાયંટ નક્કી કરે છે કે શું ફરી પ્રયાસ કરવો અને કયો સંદેશ બતાવવો.

OmniRoute ઝડપથી નિષ્ફળ જાય છે અને કોઈ સ્વચાલિત ક્લાયન્ટ-સાઇડ ફોલબેક મોકલતું નથી. જ્યારે ગેટવે ડાઉન હોય ત્યારે સીધી પ્રદાતાને વિનંતીઓ મોકલવાથી બજેટ, મુખ્ય નીતિઓ, રેકર્ડ અને વિનંતી લૉગ્સ છોડવામાં આવશે, અને સૂચના વિના વપરાશકર્તાના પોતાના પ્રદાતા એકાઉન્ટને બિલ આપવામાં આવશે. OmniRoute વગર ક્લાયંટનો ઉપયોગ કરવા માટે, તેને સ્પષ્ટ રીતે સ્વિચ કરો:

- `omniroute config disconnect claude` (અથવા `codex`) ક્લાયંટને તેના પોતાના પ્રદાતા તરફ પાછા નિર્દેશ કરે છે. તે બંધ કરેલ ગેટવે સાથે કામ કરે છે: તે ફક્ત ક્લાયંટની રૂપરેખાંકન ફાઇલને સંપાદિત કરે છે અને `<DATA_DIR>/backups/<tool>/` માં બેકઅપનો ફરીથી ઉપયોગ કરે છે.
- `omniroute config reconnect claude` (અથવા `codex`) ક્લાયન્ટને જ્યારે તે કનેક્ટ થયેલ હોય ત્યારે સાચવેલ સેટિંગ્સ સાથે OmniRoute પર પાછા નિર્દેશ કરે છે.

- `GET /api/health` પ્રમાણીકરણ વિના જીવંતતા તપાસે છે.
- `GET /api/health/ping` તત્પરતા તપાસે છે, જેમાં ડેટાબેઝ પ્રતિસાદ આપે છે કે કેમ તે સહિત.
- `GET /api/monitoring/health` પ્રમાણિત કૉલર્સને આરોગ્યની ઊંડી ઝાંખી આપે છે.
- `omniroute launch <tool>` ક્લાયંટ શરૂ કરતા પહેલા `/api/monitoring/health` ની તપાસ કરે છે. તે આપમેળે સ્થાનિક ગેટવે શરૂ કરી શકે છે. `--no-start` સાથે, એક અગમ્ય ગેટવે `GatewayUnreachable` અને એક્ઝિટ કોડ `69` માં પરિણમે છે.

ક્લાઈન્ટને OmniRoute થી ડિસ્કનેક્ટ કરવા માટે, [રિવર્ટ ક્લાઈન્ટ રૂપરેખાંકનને](../guides/UNINSTALL.md#revert-client-configuration) અનુસરો.

---

## ડીબગિંગ

- Weighted કોમ્બો `503 all_targets_cooling_down` જવાબ આપે છે (`Retry-After` સેટ થયેલ, `diagnostics.excluded` દરેક ટાર્ગેટને `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` સાથે લિસ્ટ કરે છે) → પૂલ કોન્ફિગર અને કનેક્ટ થયેલ છે, દરેક ટાર્ગેટ ફક્ત રેઝિલિયન્સ ટાઇમર દ્વારા બાકાત છે; `[COMBO] Weighted selection: every target excluded before dispatch — …` ચેતવણી કારણો અને બાકીના સેકન્ડ જણાવે છે. એ જ કોમ્બો તરફથી `404 no_executable_targets` એનો અર્થ એ કે કોઈ રેઝિલિયન્સ ટાઇમર સંકળાયેલ નથી (ચલાવવા માટે કંઈ નથી, અથવા દરેક એકાઉન્ટ ઉપલબ્ધતા પ્રોબમાં નિષ્ફળ ગયું). `targetResolution.ts` માં એકત્રિત થયેલા exclusion પરથી `open-sse/services/combo/pinRecovery.ts` માં બનાવેલ.
- પ્રોવાઇડરની તમામ કી સ્કિપ થઈ → સર્કિટ બ્રેકર સ્ટેટ અને દરેક કનેક્શનના `rateLimitedUntil`/`testStatus` બંને તપાસો.
- રીસેટ વિન્ડો પછી પ્રોવાઇડર કાયમી રીતે બાકાત → `getStatus()`/`canExecute()` ને બદલે કાચો `state` વાંચતો કોડ.
- એક કી નિષ્ફળ જાય, બાકીની કામ કરવી જોઈએ → સર્કિટ બ્રેકર કરતાં કનેક્શન કૂલડાઉનને પ્રાથમિકતા આપો.
- ફક્ત એક મોડેલ નિષ્ફળ જાય → કનેક્શન કૂલડાઉન કરતાં મોડેલ લોકઆઉટને પ્રાથમિકતા આપો.
- સ્ટેટ સ્વયં-પુનઃપ્રાપ્ત થવું જોઈએ પણ થતું નથી → ભવિષ્યનો ટાઇમસ્ટેમ્પ + સમાપ્ત સ્ટેટ રિફ્રેશ કરતો રીડ પાથ તપાસો. કાયમી સ્ટેટસ માટે મેન્યુઅલ ફેરફારો જરૂરી છે.

---

## પુષ્ટિ કરેલ મોડેલ અનુપલબ્ધતા

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` મૂળભૂત રીતે બંધ છે અને પુનઃપ્રારંભ કર્યા વિના સક્ષમ કરી શકાય છે. તે સતત, સિંગલ-કી OpenAI કનેક્શન્સ અને ચકાસી શકાય તેવા અપસ્ટ્રીમ ચેટ-સંપૂર્ણતા અથવા પ્રતિસાદો એન્ડપોઇન્ટ સાથે સુસંગત કનેક્શન્સને લાગુ પડે છે. સ્પષ્ટ HTTP 404 એ અપસ્ટ્રીમ પર મોકલેલ ચોક્કસ મોડેલને ઓળખવું આવશ્યક છે. 24 કલાકની અંદર બે સ્વતંત્ર વિનંતીઓ તે જોડાણ, પુનરાવર્તન, અંતિમ બિંદુ અને મોડેલ માટે ગેરહાજરીની પુષ્ટિ કરે છે. પુષ્ટિકરણ બીજા અવલોકન પછી 30 દિવસ પછી સમાપ્ત થાય છે. સમાન અવકાશ માટે સ્વીકારવામાં આવેલ સફળ પ્રતિસાદ તેને સાફ કરે છે, અને ઓળખપત્ર અથવા અંતિમ બિંદુ ફેરફારો અપડેટ કરેલ કનેક્શનને નવું પુનરાવર્તન આપે છે. ચકાસણીઓ હજુ પણ મોડેલને ચકાસી શકે છે, અને તેમની નિષ્ફળતા પુષ્ટિમાં ફાળો આપતી નથી.

રૂટીંગ પુષ્ટિ કરેલા લક્ષ્યોને છોડી દે છે અને હજુ પણ અન્ય કનેક્શન અથવા કોમ્બો લક્ષ્ય પસંદ કરી શકે છે. જો પુષ્ટિ ગેરહાજરીને કારણે કોઈ લક્ષ્ય પાત્ર રહેતું નથી, તો સીધી ચેટ `404 model_not_found` પરત કરે છે. સમાપ્તિ ક્યારેય ક્લાયન્ટ-ફેસિંગ `Retry-After` સપ્લાય કરતી નથી. કેટલોગ દૃશ્યતા અને સામાન્ય કૂલડાઉન અલગથી મેનેજ કરવામાં આવે છે.

<a id="runtime-state--agent-quick-reference"></a>

## રનટાઇમ સ્ટેટ — એજન્ટ ઝડપી સંદર્ભ

> `AGENTS.md` → "રેઝિલિયન્સ રનટાઇમ સ્ટેટ" (PR #12743) માંથી શબ્દશઃ ખસેડવામાં આવ્યું છે જેથી એજન્ટ માર્ગદર્શિકા 40k સંદર્ભ બજેટ હેઠળ રહે. તે ઉપરના વિભાગોનું કન્ડેન્સ્ડ, એજન્ટ-ફેસિંગ વ્યુ છે; ક્રમાંકિત વિભાગો સંપૂર્ણ સંદર્ભ રહે છે.

OmniRoute પાસે ત્રણ સંબંધિત પરંતુ અલગ અસ્થાયી-નિષ્ફળતા પદ્ધતિઓ છે. રૂટીંગ વર્તનને ડીબગ કરતી વખતે તેમનો અવકાશ અલગ રાખો. એક નજરમાં નકશા માટે [3-સ્તર સ્થિતિસ્થાપકતા ડાયાગ્રામ](../diagrams/exported/resilience-3layers.svg) (સ્રોત: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) જુઓ.

### પ્રદાતા સર્કિટ બ્રેકર

**અવકાશ** : સંપૂર્ણ પ્રદાતા, દા.ત. `glm`, `openai`, `anthropic`.

**હેતુ** : upstream/service સ્તરે વારંવાર નિષ્ફળ જતા પ્રદાતાને ટ્રાફિક મોકલવાનું બંધ કરો, તેથી એક બિનઆરોગ્યપ્રદ પ્રદાતા દરેક વિનંતીને ધીમું કરતું નથી.

**અમલીકરણ** :

- મુખ્ય વર્ગ: `src/shared/utils/circuitBreaker.ts`
- ચેટ gate/execution વાયરિંગ: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- રનટાઇમ સ્થિતિ API: `src/app/api/monitoring/health/route.ts`
- વહેંચાયેલ આવરણો: `open-sse/services/accountFallback.ts`
- સતત સ્ટેટ ટેબલ: `domain_circuit_breakers`

**રાજ્યો** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: સામાન્ય ટ્રાફિકને મંજૂરી છે.
- `DEGRADED`: પ્રારંભિક-ચેતવણી બેન્ડ — નિષ્ફળતાઓ ડિગ્રેડેશન થ્રેશોલ્ડને ઓળંગી ગઈ છે પરંતુ હજુ સુધી બ્રેકર થ્રેશોલ્ડ નથી; ટ્રાફિક હજુ પણ વહે છે, ડેશબોર્ડ ચેતવણી દર્શાવે છે. માન્ય કનેક્શન ટેસ્ટ અથવા કોઈ નવી નિષ્ફળતા વિના શાંત વિન્ડો તેને `CLOSED` પર પરત કરે છે (`docs/architecture/RESILIENCE_GUIDE.md` પાસે વિન્ડો છે).
- `OPEN`: પ્રદાતા અસ્થાયી રૂપે અવરોધિત છે; કૉલર્સને પ્રદાતા-સર્કિટ-ઓપન રિસ્પોન્સ મળે છે અથવા કૉમ્બો રૂટીંગ બીજા લક્ષ્ય પર જાય છે.
- `HALF_OPEN`: રીસેટ સમયસમાપ્તિ વીતી ગઈ છે; તપાસની વિનંતીને મંજૂરી આપો. સફળતા બ્રેકરને બંધ કરે છે, નિષ્ફળતા તેને ફરીથી ખોલે છે.

**ડિફૉલ્ટ** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `src/sse/handlers/chatHelpers.ts` માં `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` માં `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` દ્વારા ખવાય છે ). સંપૂર્ણ-પ્રદાતા બ્રેકર `circuitBreakerThreshold` / `circuitBreakerReset` પર ચાલે છે:

| પ્રોફાઇલ | ખાતે અધોગતિ કરે છે | (`circuitBreakerThreshold`) પર ખુલે છે | રીસેટ કરો (`circuitBreakerReset`) |
| ------- | --------------: | ----------------------------------: | -------------------------------: |
| OAuth   |             `5` |                                 `8` |                            `60s` |
| API કી  |             `7` |                                `12` |                            `30s` |

`local` પ્રોફાઇલ (`2` નિષ્ફળતાઓ / `15s`) `PROVIDER_PROFILES` માં પણ અસ્તિત્વમાં છે, પરંતુ તે બ્રેકરમાં જોડાયેલ નથી: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) માત્ર `oauth` અથવા `apikey` સ્વીકારે છે, અને `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) તે બેમાંથી એક પરત કરે છે (અનનોંધણી વિનાના પ્રદાતાઓને `apikey` મળે છે).

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) અને `providerCooldownMs` (5/10/1 min) — OAuth/API key/local ને પણ વ્યાખ્યાયિત કરે છે, જ્યાં સ્થાનિક મૂલ્યો ઉપરના સમાન કારણસર નિષ્ક્રિય છે: આ પાવર ધ** ઓપ્ટ-ઇન વૈશ્વિક પ્રદાતા કૂલડાઉનનો વિન્ડો ગેટ** (`PROVIDER_COOLDOWN_ENABLED`, ડિફોલ્ટ બંધ) — એ `open-sse/services/providerCooldownTracker.ts` માં પ્રદાતા-સ્તરની એન્ટ્રી માત્ર `providerFailureWindowMs` ની અંદર `providerFailureThreshold` નિષ્ફળતા પછી ઠંડક તરીકે ગણવામાં આવે છે, અને પછી `providerCooldownMs` માટે ઠંડુ થાય છે. તેઓ NOT છે લાઇવ બ્રેકરના થ્રેશોલ્ડ — તેમને બ્રેકર વર્તનની અપેક્ષા રાખતા નથી. દરેક ડિફોલ્ટ `OMNIROUTE_PROVIDER_BREAKER_*` અને `OMNIROUTE_CIRCUIT_BREAKER_*` env vars દ્વારા ઓવરરીડેબલ છે; રનટાઇમ-સચોટ સંદર્ભ કોષ્ટક `docs/architecture/RESILIENCE_GUIDE.md` માં રહે છે.

માત્ર પ્રદાતા-સ્તરની નિષ્ફળતાની સ્થિતિઓએ પ્રદાતા બ્રેકરને ટ્રિપ કરવું જોઈએ:

```ts
(408, 500, 502, 503, 504);
```

મોટાભાગના `401`, `403`, અથવા `429` કેસ જેવી સામાન્ય account/key/model ભૂલો માટે સંપૂર્ણ-પ્રદાતા બ્રેકરને ટ્રીપ કરશો નહીં. તે સામાન્ય રીતે કનેક્શન કૂલડાઉન અથવા મોડલ લોકઆઉટ સાથે સંબંધિત છે. એક સામાન્ય API-કી પ્રદાતા `403` પુનઃપ્રાપ્ત કરી શકાય તેવું હોવું જોઈએ સિવાય કે તેને ટર્મિનલ provider/account ભૂલ તરીકે વર્ગીકૃત કરવામાં આવે.

બ્રેકર બેકગ્રાઉન્ડ ટાઈમરનો નહીં પણ બેકગ્રાઉન્ડ ટાઈમરનો ઉપયોગ કરે છે. જ્યારે `OPEN` સમાપ્ત થાય છે, ત્યારે `getStatus()`, `canExecute()`, અને `getRetryAfterMs()` જેવા વાંચન રાજ્યને `HALF_OPEN` પર તાજું કરે છે, તેથી ડેશબોર્ડ્સ અને કૉમ્બો ઉમેદવાર બિલ્ડરો સમયસીમા સમાપ્ત થયેલ પ્રદાતાને કાયમ માટે બાકાત રાખતા નથી.

### કનેક્શન કૂલડાઉન

**અવકાશ** : એક પ્રદાતા connection/account/key.

**હેતુ** : સમાન પ્રદાતા માટે અન્ય કનેક્શન્સને વિનંતીઓ ચાલુ રાખવાની મંજૂરી આપતી વખતે અસ્થાયી રૂપે એક ખરાબ key/account છોડો.

**અમલીકરણ** :

- Write/update પાથ: `src/sse/services/auth.ts::markAccountUnavailable()`
- એકાઉન્ટ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- કૂલડાઉન ગણતરી: `open-sse/services/accountFallback.ts::checkFallbackError()`
- સેટિંગ્સ: `src/lib/resilience/settings.ts`

પ્રદાતા કનેક્શન્સ પર મહત્વપૂર્ણ ક્ષેત્રો:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

એકાઉન્ટ પસંદગી દરમિયાન, કનેક્શન છોડવામાં આવે છે જ્યારે:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

કૂલડાઉન પણ આળસુ છે: જ્યારે `rateLimitedUntil` ભૂતકાળમાં હોય, ત્યારે કનેક્શન ફરીથી લાયક બને છે. સફળ ઉપયોગ પર, `clearAccountError()` `testStatus`, `rateLimitedUntil`, એરર ફીલ્ડ્સ અને `backoffLevel` ને સાફ કરે છે.

ડિફૉલ્ટ કનેક્શન કૂલડાઉન વર્તન:

- OAuth બેઝ કૂલડાઉન: `5s`.
- API-કી બેઝ કૂલડાઉન: `3s`.
- API-key `429` જ્યારે ઉપલબ્ધ હોય ત્યારે અપસ્ટ્રીમ પુનઃપ્રયાસ સંકેતો (`Retry-After`, રીસેટ હેડર્સ અથવા પાર્સેબલ રીસેટ ટેક્સ્ટ) પસંદ કરવા જોઈએ.
- પુનરાવર્તિત પુનઃપ્રાપ્ત નિષ્ફળતા ઘાતાંકીય બેકઓફનો ઉપયોગ કરે છે:

```ts
baseCooldownMs * 2 ** failureIndex;
```

એન્ટી થંડરિંગ-હર્ડ ગાર્ડ એ જ કનેક્શન પર સહવર્તી નિષ્ફળતાઓને વારંવાર કૂલડાઉનને વિસ્તૃત કરવાથી અથવા `backoffLevel` ડબલ-ઇન્ક્રીમેન્ટ કરતા અટકાવે છે.

ટર્મિનલ સ્ટેટ્સ કૂલડાઉન નથી. `banned`, `expired` (જે `EXPIRED_RETRY_MAX` દ્વારા N બાઉન્ડેડ પુનઃપ્રયાસો પછી જ ટર્મિનલ બને છે), અને `credits_exhausted` જ્યાં સુધી credentials/settings ફેરફાર ન કરે અથવા ઑપરેટર તેમને ફરીથી સેટ ન કરે ત્યાં સુધી અનુપલબ્ધ રહેવાનો હેતુ છે. ક્ષણિક કૂલડાઉન સ્થિતિ સાથે ટર્મિનલ સ્ટેટ્સને ઓવરરાઇટ કરશો નહીં.

### મોડલ લોકઆઉટ

**અવકાશ** : પ્રદાતા + કનેક્શન + મોડેલ.

**હેતુ** : જ્યારે માત્ર એક મોડેલ અનુપલબ્ધ હોય અથવા તે કનેક્શન માટે ક્વોટા-મર્યાદિત હોય ત્યારે સંપૂર્ણ કનેક્શનને અક્ષમ કરવાનું ટાળો.

ઉદાહરણો:

- પ્રતિ-મોડલ ક્વોટા પ્રદાતાઓ `429` પરત કરે છે.
- એક ગુમ થયેલ મોડેલ માટે `404` પરત કરતા સ્થાનિક પ્રદાતાઓ.
- પ્રદાતા-વિશિષ્ટ mode/model પરવાનગી નિષ્ફળતાઓ જેમ કે પસંદ કરેલ Grok મોડ્સ.

મોડલ લોકઆઉટ `open-sse/services/accountFallback.ts` માં રહે છે અને તે જ કનેક્શનને અન્ય મોડલ્સને સેવા આપવાનું ચાલુ રાખવા દે છે.

### ડિબગીંગ માર્ગદર્શન

- જો પ્રદાતા માટેની બધી ચાવીઓ છોડી દેવામાં આવી હોય, તો પ્રદાતા બ્રેકર સ્થિતિ અને દરેક કનેક્શનના `rateLimitedUntil`/`testStatus` બંનેનું નિરીક્ષણ કરો.
- જો રીસેટ વિન્ડો પછી પ્રદાતા કાયમ માટે બાકાત દેખાય છે, તો તપાસો કે કોડ `getStatus()`/`canExecute()` ઉપયોગ કરવાને બદલે raw `state` વાંચી રહ્યો છે કે કેમ.
- જો એક પ્રદાતા કી નિષ્ફળ જાય પરંતુ અન્યે કામ કરવું જોઈએ, તો પ્રદાતા બ્રેકર કરતાં કનેક્શન કૂલડાઉનને પ્રાધાન્ય આપો.
- જો માત્ર એક મોડલ નિષ્ફળ જાય, તો કનેક્શન કૂલડાઉન પર મોડલ લોકઆઉટને પ્રાધાન્ય આપો.
- જો કોઈ રાજ્ય સ્વ-પુનઃપ્રાપ્ત થવું જોઈએ, તો તેની પાસે ભાવિ timestamp/reset સમયસમાપ્તિ અને રીડ પાથ હોવો જોઈએ જે સમાપ્ત થયેલ સ્થિતિને તાજું કરે છે. કાયમી સ્થિતિ માટે મેન્યુઅલ ઓળખપત્ર અથવા રૂપરેખા ફેરફારોની જરૂર છે.

---

## TLS ફિંગરપ્રિન્ટિંગ અને સ્ટીલ્થ

પ્રોવાઇડર-વિશિષ્ટ સ્ટીલ્થ (JA3/JA4, CCH, ઓબ્ફસ્કેશન) અલગથી દસ્તાવેજીકૃત છે — જુઓ `docs/security/STEALTH_GUIDE.md` (git; `/docs` માં કમ્પાઇલ થયેલ નથી).

---

## રેઝિલિયન્સ ટેસ્ટિંગ (ફેઝ 8 · બ્લોક C)

રેઝિલિયન્સ લોજિક માટેના યુનિટ ટેસ્ટ્સ ઉપરાંત, ત્રણ ટેસ્ટ્સ વાસ્તવિક સ્ટ્રેસ/નિષ્ફળતા
પરિસ્થિતિઓ હેઠળ રનટાઇમનું પરીક્ષણ કરે છે (બધા integration/nightly — કોઈપણ PRs ને બ્લોક કરતા નથી):

| ટેસ્ટ         | શું                                                                                                                                                                                   | ચલાવો                                    |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | ફેક-અપસ્ટ્રીમ નોડ વાસ્તવિક latency/reset/timeout/503 ઇન્જેક્ટ કરે છે; માન્ય કરે છે કે સર્કિટ બ્રેકર ખુલે છે/પુનઃપ્રાપ્ત થાય છે અને `checkFallbackError` 503 ને પુનઃપ્રાપ્ત કરી શકાય એવા ફોલબેક તરીકે વર્ગીકૃત કરે છે. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` હેઠળ `createSSEStream` દીઠ ~500 સ્ટ્રીમ્સ; જો હીપ સીમાથી આગળ વધે તો નિષ્ફળ થાય છે (OOM ગાર્ડ #3069).                                                                          | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` સામે સતત લોડ; p95/error થ્રેશોલ્ડ્સ.                                                                                                                            | `k6 run tests/load/k6-soak.js` (nightly) |

`.github/workflows/nightly-resilience.yml` (cron + dispatch) દ્વારા ઓર્કેસ્ટ્રેટેડ.
ડિફોલ્ટ `test:integration` માં, chaos અને heap સ્વ-સ્કિપ થાય છે (`RUN_CHAOS_INT`/`--expose-gc` વિના).

---

## આ પણ જુઓ

- [આર્કિટેક્ચર ગાઇડ](./ARCHITECTURE.md) — સિસ્ટમ આર્કિટેક્ચર અને આંતરિક બાબતો
- [યુઝર ગાઇડ](../guides/USER_GUIDE.md) — પ્રોવાઇડર્સ, કોમ્બો, CLI ઇન્ટિગ્રેશન
- [ઓટો-કોમ્બો એન્જિન](../routing/AUTO-COMBO.md) — 16-ફેક્ટર સ્કોરિંગ, મોડ પેક્સ
