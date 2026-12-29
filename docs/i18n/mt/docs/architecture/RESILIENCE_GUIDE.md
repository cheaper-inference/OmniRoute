# Resilience Guide (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute għandha tliet mekkaniżmi ta’ reżiljenza distinti iżda relatati. Kull wieħed għandu skop u skop differenti. Żommhom separati meta tiddibaggja l-imġieba tar-rotot.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Sors: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Preċedenza Env-vs-dashboard għal toggles ta' reżiljenza.** Ir-reżiljenza opt-in toggles miżrugħa mill-ambjent — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — jipprovdu biss il-_default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean jippersisti `resilienceSettings` (Dashboard →** Settings → Reżiljenza** / `PATCH /api/resilience`, maħżun `key_value`) jirbaħ fuq il-valur env: normalizzazzjoni (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) iżżomm il-boolean maħżun kull meta jeżisti wieħed. L-issettjar ta' tali env var għal `true` fuq skjerament fejn id-dashboard diġà ssejvjat `false` għalhekk ma jbiddel xejn — flip the toggle in** Settings → Reżiljenza** (jew neħħi l-qasam maħżun) minflok.

## 1. Fornitur Circuit Breaker

**Skop:** fornitur kollu (eż., `glm`, `openai`, `anthropic`).

**Għan:** tieqaf tibgħat traffiku lil fornitur li ripetutament qed ifalli fil-livell upstream/service.

**Implimentazzjoni:**

- Core class: `src/shared/utils/circuitBreaker.ts`
- Wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Irrisettja API: `POST /api/resilience/reset`
- Kisi: `open-sse/services/accountFallback.ts`
- DB table: `domain_circuit_breakers`

**Stati:**

- `CLOSED` — traffiku normali permess
- `DEGRADED` — traffiku għadu permess, iżda fallimenti elevati tal-fornitur qed jiġu ssorveljati; jirritorna għal `CLOSED` fuq suċċessi biżżejjed, fuq test ta 'konnessjoni validu, jew wara l-itwal `OPEN` hold għall-aħħar tip ta' falliment (il-valur `cooldownByKind` tiegħu, inkella `resetTimeout`, × `maxBackoffMultiplier`, mill-inqas cooldown wieħed) mingħajr falliment ġdid
- `OPEN` — provider imblukkat temporanjament; kombo routing taqbeżha
- `HALF_OPEN` — reset timeout għadda; it-talba għal sonda permessa

**Defaults konfigurabbli (`open-sse/config/constants.ts`, esposti fid-Dashboard → Settings → Reżiljenza):**

| Klassi  | Degradat fi  | Jiftaħ fi       | Reset timeout |
| ------- | ------------ | --------------- | ------------- |
| OAuth   | 5 fallimenti | 8 fallimenti    | 60s           |
| API-key | 7 fallimenti | 12-il falliment | 30s           |

`degradationThreshold` tikkontrolla meta fornitur jidħol `DEGRADED`; `failureThreshold` jikkontrolla meta jinfetaħ u jinqabeż. `PROVIDER_PROFILES.local` (2 fallimenti / 15s) huwa definit `open-sse/config/constants.ts` but** għadu mhux bil-fili** : `getProviderCategory()` jirritorna biss `oauth` jew `apikey`, għalhekk il-fornituri lokali jużaw il-profil OAuth jew API-key.

**Kodiċi tal-vjaġġ:** statuss fil-livell tal-fornitur biss `[408, 500, 502, 503, 504]`. Agħmel NOT trip għal żbalji fil-livell tal-kont (il-biċċa l-kbira 401/403/429 — dawk jappartjenu għal cooldown jew lockout).

**Irkupru għażżien:** meta `OPEN` jiskadi, `getStatus()`, `canExecute()`, `getRetryAfterMs()` aġġorna l-istat għal `HALF_OPEN`. L-istess jaqra (u l-falliment li jmiss) decay a `DEGRADED` friska lura għal `CLOSED`. Ebda timer fl-isfond meħtieġ.

---

### Opt-in Global Provider Cooldown (bieb tat-tieqa)

Ir-raba',** opt-in** saff (`PROVIDER_COOLDOWN_ENABLED`, default** mitfi** ) iżomm memorja ta' talbiet inkroċjati ta' fornituri li qed ifallu `open-sse/services/providerCooldownTracker.ts`, ikkonsultati permezz ta' riżoluzzjoni ta' mira combo sabiex it-talbiet kombo konsekuttivi jieqfu jerġgħu jimxu fornitur li għadu kemm falla. L-entrati fil-livell tal-fornitur jonoraw il-bieb tat-tieqa `PROVIDER_PROFILES` :

| Profil  | vjaġġi wara (`providerFailureThreshold`) | ġewwa (`providerFailureWindowMs`) | jibred ghal (`providerCooldownMs`) |
| ------- | ---------------------------------------: | --------------------------------: | ---------------------------------: |
| OAuth   |                                     `10` |                           `15min` |                             `5min` |
| API key |                                     `15` |                           `30min` |                            `10min` |

Taħt il-limitu l-fornitur huwa** le** meqjus bħala tkessiħ; suċċess ineħħi t-tieqa. L-entrati fil-livell tal-konnessjoni (`provider:connectionId`) iżommu l-backoff esponenzjali `minRetryCooldownMs → maxRetryCooldownMs` minflok. Jissupera: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Gwardja tar-rigressjoni: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Tkessiħ tal-Konnessjoni

**Skop:** single provider connection/account/key.

**Għan:** aqbeż ċavetta waħda ħażina filwaqt li konnessjonijiet oħra għall-istess fornitur jibqgħu jservu.

**Implimentazzjoni:**

- Mark mhux disponibbli: `src/sse/services/auth.ts::markAccountUnavailable()`
- Għażla: `getProviderCredentials*` fl-istess file
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Settings: `src/lib/resilience/settings.ts`

**Oqsma għal kull konnessjoni:**

- `rateLimitedUntil` — timestamp sakemm jiskadi t-tkessiħ
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — esponenzjali backoff counter

**Tkessiħ default:**

- OAuth bażi: 5s
- Bażi API-key: 3s
- API-key 429: jippreferi upstream `Retry-After`/reset headers/parseable reset test
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Dewmien mill-ġdid għal kull fornitur.** Il-paġna tad-dettalji tal-fornitur għandha a** Erġa' pprova dewmien** agħżel (Auto, 15s sa 1h). Issejvja `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, permezz ta `PATCH /api/resilience`). Meta żball fil-limitu tar-rata ma jkollu l-ebda ħjiel upstream retry, dak il-valur jissostitwixxi l-backoff skalat għall-fornitur u reset `backoffLevel` għal 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Preċedenza għal żball limitat bir-rata, l-ogħla l-ewwel: ħjiel upstream retry, imbagħad għal kull konnessjoni `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, imbagħad id-dewmien mill-ġdid għal kull fornitur, imbagħad env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, imbagħad il-backoff skalat. Auto tneħħi l-qasam. Taffettwa biss ir-raġuni tal-limitu tar-rata, qatt stati terminali.

**Limitu intern `Retry-After` kull provider.** `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` fakultattiv (numru sħiħ, 1–2592000, `PATCH /api/resilience`, vojt b'mod awtomatiku) tillimita stennija interna NEW li ġejja mill-header `Retry-After` upstream: il-cooldown connection/model `checkFallbackError()`, l-istennija interna moqrija mill-mogħdijiet tal-iżball ta' streaming u non-streaming (`internalRetryAfterMs`), it-tidwir u t-tkessiħ tas Codex saħħa. Jirrisolvi fil-profil effettiv bħala `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regoli:

- Tistenna biss maħluqa wara li l-issettjar jiġi ffrankat huma limitati; cooldowns diġà maħżuna jiskadu fil-ħin oriġinali tagħhom.
- Bil-limitu stabbilit, `Retry-After` jinqara strettament: sekondi sħaħ pożittivi jew data HTTP futura. `60junk`, `-1`, `0`, `1.5` u d-dati skaduti huma mormija, u `X-RateLimit-Reset` validu mbagħad xorta japplika bit-tul oriġinali tiegħu (qatt ma jkun limitat).
- It-tkessiħ tar-regoli espliċiti, il-mogħdijiet tal-kwota ta' kuljum (TPD), ta' kull ġimgħa u ta' sessjoni, ħjiel tal-ġisem/`RetryInfo` u d-dikjarazzjoni mill-ġdid tal-portal sintetiku jżommu l-iskadenzi tagħhom stess.
- Iż `Retry-After` mibgħuta lura lill-klijenti mhijiex limitata b'dan l-issettjar, b'valur jew mingħajru, fl-iżbalji ta' streaming u mhux ta' streaming bl-istess mod: tibqa' kif mibgħuta upstream, soġġetta biss għal `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Fornitur mingħajr valur iżomm eżattament l-imġieba preċedenti. M'hemm l-ebda bandiera karatteristika.

**Gwardja kontra r-ragħad tal-merħla:** jipprevjeni fallimenti konkorrenti milli jestendu żżejjed cooldown jew inkrement doppju `backoffLevel`.

**429s tal-limitu tal-konkorrenza ma jitilgħux is-sellum backoff.** `429` li l-korp tiegħu jirrapporta limitu ta' konkorrenza ("wisq talbiet konkorrenti", "limitu ta' konkors", "limitu ta' rikjesta parallela", GLM `并发数过高`) tfisser li l-kont huwa b'saħħtu iżda okkupat. `checkFallbackError()` jirritorna raġuni `concurrency_limited`: ifalli għall-konnessjoni li jmiss issa, kessaħ din għal `CONCURRENCY_LIMIT_COOLDOWN_MS` fiss (1s) jew il-ħjiel upstream retry, żomm `backoffLevel` mhux mibdul, u ssettja `skipProviderBreaker`. Korp ta' kwota espliċita xorta jirbaħ, għalhekk korp li jaqbel ukoll ma' mudell ta' kwota jibqa' verdett tal-kwota. Sejbien: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; verdett: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (l-interruttur `FailureKind`) ma nbidlux u għadu jaqra `rate_limit` għal dawn il-korpi.

**Tilari tal-kontenut tal-flussi ma jkessħux il-kont.** Meta l-watchdog tal-kontenut-stall (`open-sse/utils/streamHandler.ts`) iċedi fuq nixxiegħa li ma bagħat l-ebda output tal-mudell fil-ħin, `markAccountUnavailable()` jirreġistra l-iżball fuq il-konnessjoni iżda ma jistabbilixxi l-ebda cooldown: il-stall jappartjeni għal dik it-talba, ħafna drabi dawra twila ta 'raġunament mingħajr l-ebda output s'issa. L-operaturi jistgħu jagħżlu lura `resilienceSettings.streamStallCooldown.enabled` (default `false`).

**Sinjal ta' latenza ta' opt-in għall-għażla tal-kont `p2c`.** Kull tentattiv mibgħut jirreġistra l-ħin tiegħu għall-ewwel byte u r-riżultat għal kull konnessjoni (u għal kull mudell + ta 'konnessjoni) f'tieqa rolling fil-memorja: l-aħħar 20 kampjun fi żmien 15-il minuta (`open-sse/services/connectionLatencyTracker.ts`, irreġistrat minn `safeLogEvents()` `src/sse/handlers/chatHelpers.ts`). Meta `resilienceSettings.p2cLatency.weight` huwa 'l fuq minn `0` (medda 0-20, default `0` = off), `compareP2CConnections()` `src/sse/services/auth.ts` iżid sa `weight` punti għal kull kandidat tal-par. Nofs dak jiġi minn latency bħala proporzjon għall-kandidat aktar mgħaġġel (doppju bil-mod jieħu n-nofs sħiħ) u nofs mir-rata ta 'żball rolling. It-terminu japplika biss meta ż-żewġ kandidati jkollhom mill-inqas 3 kampjuni, għalhekk kontijiet ġodda ma jiġux penalizzati, u l-limitu massimu tiegħu jibqa' taħt il-penali mblukkati bil-kwota u eżawriti mill-kwota. Dik ir-regola tfisser li kont bil-mod iżomm rabtiet rebbieħa kontra wieħed li qatt ma ġie ppruvat, u għalhekk dak mhux ippruvat qatt ma jieħu l-ewwel kampjuni tiegħu. `p2cLatency.oneSidedFloorMs` (medda 0-600000, default `0` = off) jagħżel f'paragun fuq naħa waħda: meta kandidat wieħed biss ikollu 3 kampjuni, jieħu l-penali ta 'latency jekk TTFB medja tiegħu huwa 'l fuq mill-art, imkejjel mal-art (darbtejn l-art jieħu n-nofs sħiħ), flimkien ma' nofs ir-rata ta 'żball tiegħu. Il-kandidat mhux ippruvat qatt ma jiġi penalizzat. Hija ma żżid l-ebda ċirkwit tagħha stess: il-kontijiet li qed ifallu għadhom jiġu ttrattati mill-cooldown, lockout u breaker saffi. Issettjaha `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, jew `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` biex iżżid l-art fuq naħa waħda.

**Il-frejms tar-raġunament jerġgħu jibdew il-baġit tal-istalla tal-kontenut.** Mudell ta 'raġunament jista' jaħseb għal minuti qabel l-ewwel token viżibbli tiegħu: Claude streams `thinking_delta` frames li t-test tal-ħsieb tagħhom jista 'jkun vojt, u r-Respons API streams oġġett ta' raġunament wieħed wara l-ieħor. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) jirrikonoxxi dawn il-frejms, u l-għassies jerġa' jibda l-baġit tiegħu fuq kull wieħed minflok jikkanċella d-dawran. Għadhom mhumiex output tal-mudell, għalhekk dawra li tispiċċa b'raġunament biss għadha rrapportata bħala vojta, u dawra li twaqqaf ir-raġunament u tibgħat biss taħbit tal-qalb xorta tbattal lill-għassies.

Il-frejms Kiro binarji ta' `reasoningContentEvent` b'firma mhux vojta jippreservaw din l-attività ta' raġunament permezz tal-eżekutur bħala delta `reasoning_content` vojta. Il-firma ma tintbagħatx. Metadata, frames mhux kompluti u firem vojta ma jerġgħux jibdew il-baġit tal-kontenut; il-timeout indipendenti attiva-stream u l-kanċellazzjoni tal-klijent għadhom japplikaw (`open-sse/executors/kiro/reasoning.ts`).

**Stati terminali ( cooldowns NOT ):**

- `banned` — issettjat permezz ta' skoperta banned-keyword / account-ban (ara [BAN_DETECTION](../security/BAN_DETECTION.md) ). Rifjut għal kull talba upstream (`request_rejected`, eż. Anthropic OAuth 403 "Talba mhux permessa") qatt ma jistabbilixxuha: huma magħduda għal kull konnessjoni u mudell u jieħdu dak il-mudell barra mir-rotazzjoni b'coodown dejjem jikber b'limitu ta `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), jew kessaħ il-konnessjoni meta l-ebda mudell ma jkun magħruf — `open-sse/services/requestRejectedStreak.ts`
- `expired` (tranżizzjonijiet għat-terminal wara bounded retry — `EXPIRED_RETRY_MAX = 3` b'backoff esponenzjali — sabiex żbalji OAuth temporanji jkunu jistgħu jfejqu lilhom infushom qabel ma l-kont jiġi diżattivat b'mod permanenti)
- `credits_exhausted`

Dawn jippersistu sakemm il-kredenzjali jinbidlu jew operatur jissettjahom mill-ġdid. Tiktibx fuq l-istati terminali bi stat ta' cooldown temporanju.

**Irkupru għażżien:** meta `rateLimitedUntil` tkun passata, il-konnessjoni terga ssir eligibbli. Meta jintuża b'suċċess, `clearAccountError()` ineħħi l-oqsma kollha ta' żball.

### Opt-out tat-tkessiħ għal kull konnessjoni (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` iżomm konnessjoni routable permezz ta' kull falliment temporanju. L-iżball għadu rreġistrat (`lastError`, `errorCode`), iżda:

- tkessiħ persistenti qatt ma jeħel: `buildMergedConnectionUpdate()` fi `src/lib/db/providers.ts` qatra `rateLimitedUntil` futur , `testStatus` transitorju (`unavailable` / `rate_limited`) u `backoffLevel` permezz `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), liema kittieb ipproduċihom; `setConnectionRateLimitUntil()` huwa no-op;
- l-abilitazzjoni tal-bandiera tikklerja dak li kien diġà ppersisti, u `clearCoolingForOptedOutConnections()` jiknes ringieli bħal dawn fl-istartjar;
- lockouts tal-mudell (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldowns, il-connection-scoped circuit breaker, il-combo per-connect cooldown tracker, il-blokk tas-semafori tal-kont u l-pawżi upstream tal-maniġer tal-limitu tar-rata kollha jaqraw `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts` cache ).

L-istati terminali (`banned`, `expired`, `credits_exhausted`, `deactivated`) għadhom jieħdu l-konnessjoni barra, u hekk ukoll iż- Claude "blokk użu żejjed" tonfoq gwardja (`lastErrorSource: "extra_usage"`), li hija politika tal-operatur aktar milli tkessiħ. Mekkaniżmi għall-fornitur kollu (interruttur taċ-ċirkwit tal-fornitur, tieqa tat-tkessiħ tal-fornitur) mhumiex affettwati.

### Ħajt tal-użu Claude OAuth : korsija bi prijorità aktar baxxa + reset-limitu tas-sessjoni

**Skop:** one Claude subscription (OAuth) connection. Iż-żewġ karatteristiċi huma** opt-in għal kull konnessjoni** (Editja konnessjoni → Claude sezzjoni → `lowPriorityMode` / `autoLimitReset` `providerSpecificData`, it-tnejn default off) u mera l-kmandi `/low-priority` u `/limit-reset` tal-Kodiċi Claude (kuntratt tal-wajer maqbud minn Kodiċi Claude 2.1.263).

**Implimentazzjoni:**

- Klassifikazzjoni tar-rispons + tal-magna tal-Istat: `open-sse/services/claudeLowPriority.ts`
- Irrisettja status/claim client: `open-sse/services/claudeLimitReset.ts`
- Ganċ tal-eżekutur (injezzjoni tal-header + mill-ġdid tal-istess kont): `open-sse/executors/base.ts::execute()`
- Opt-in persistenza: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Trigger:** il-ħajt ta' użu ta' 5 sigħat — a `429` li l-headers tiegħu jġorru `anthropic-ratelimit-unified-status: rejected` u, meta l-kont ikun eliġibbli, `anthropic-ratelimit-unified-slow-offer: treatment`. Xejn ma jintbagħat qabel dak l-ewwel ħajt 429; fqigħ 429 mingħajr headers unifikati jgħaddi mill-mogħdija ta 'tkessiħ normali.

**Korsija ta' prijorità aktar baxxa** (`lowPriorityMode`):

- Fuq il-ħajt 429 l-eżekutur jaċċetta l-offerta u immedjatament jerġa’ jipprova l-** l-istess** kont ma `anthropic-usage-limit: slow`; il-karreġġjata tibqa’ attiva sal- `anthropic-ratelimit-unified-reset` imħabbra (+ 60s grace) u kull talba f’dik it-tieqa ġġorr l-header. L-429 interċettat qatt ma jilħaq `handleChatCore`, għalhekk il-konnessjoni hija** le** jitqiegħed fil cooldown u mhux imdawwar bogħod.
- `anthropic-ratelimit-unified-slow-status` fuq risposti aktar tard: `active` / `not_needed` iżommu l-karreġġjata; `slot_busy` (429) jew a `529` stenna `anthropic-ratelimit-unified-slow-retry-after` tas-server (default 20s, clamp 5–600s, ± 30% jitter) u erġa pprova, delimitat minn `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp 1 min–6 h) — passat li l-korsija tispiċċa u aċċetta mill-ġdid a-10-minuta blokk. L-istennija hija wkoll limitata minn dak li fadal mit-timeout tal-bidu upstream tar-rikjesta stess (`resolveFetchStartTimeout`, 10 min awtomatikament) nieqes marġni ta' 5 s: mingħajr dak il-limitu l-max-wait default ta' 20 minuta tibqa' tul it-talba u l-irqad jiġi abortit f'nofs stennija, b'wiċċ `TimeoutError` minflok it-tmiem gracefulzqm + `max_wait`.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-window rollover, jew `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (li jispiċċa bħala `extra_usage` fuq kwalunkwe status, peress li l-eċċess imħallas issa jkopri l-ħajt) jispiċċa l-korsija; ir-rispons imbagħad jiċċirkola lejn il-mogħdija ta 'tkessiħ normali. `budget_exhausted` jiġi mfakkar sakemm ir-reset tal-baġit imħabbra (≤ 8 ijiem).
- Il-kontroll tal-ħajt imur wara li l-eżekutur stess 400-driven intra-attempt (editjar tal-kuntest, thinking/effort clamps, param auto-learn), għalhekk ħajt 429 li jissupera biss fuq wieħed minn dawk retry għadu interċettat minflok jilħaq il-passaġġ ta 'cooldown.
- L-istat huwa fil-memorja għal kull konnessjoni (startjar mill-ġdid jiswa ħajt ieħor 429 biex jerġa 'jaċċetta).

**Reset tal-limitu tas-sessjoni** (`autoLimitReset`, ippruvat qabel il-karreġġjata meta t-tnejn ikunu mixgħula):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blokk; meta `arm: "reset"` u `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ma `{ "program": "juniper_tide" }` (organizzazzjoni UUID minn `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → it-talba terġa' tiġi ppruvata b'veloċità sħiħa (l-ebda header bil-mod). `already_used` / `not_offered` memoise `next_available_at` (default ġimgħa); kwalunkwe falliment imur lura 15-il minuta. Ir-reset huwa darba fil-ġimgħa u għadu jgħodd għal-limitu ta' kull ġimgħa.

Gwardji tar-rigressjoni: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Applika awtomatikament resets banked

**Skop:** Konnessjonijiet ta' abbonament Codex u Claude (OAuth).** Opt-in** : l-issettjar `bankedResetAutoApply` huwa mitfi u fil-modalità `dry-run` awtomatikament (Settings → AI → Awto-apply banked resets).

**Għan:** jonfqu resets bankarji waħedhom meta kont jolqot ħajt tal-użu, minflok ma jistennew li operatur jagħfas "Ifdi" fuq il-paġna Limiti tal-Fornitur.

| Tip ta' kreditu (`creditTypes`) | Dak li hu mifdi                                                 | Fejn tmur                                                           |
| ------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------- |
| `codexCredits`                  | Codex reset credits                                             | xogħol fl-isfond, kull 60 s                                         |
| `claudeCredits`                 | għotjiet banked Claude (krediti `GRANT` )                       | xogħol fl-isfond, kull 60 s                                         |
| `claudeSessionReset`            | reset tal-limitu tas-sessjoni ta' kull ġimgħa Claude (hawn fuq) | triq talba, permezz tal-istess politika bħall-toggle għal kull kont |

**Implimentazzjoni:**

- Deċiżjoni pura (regola waħda stabbilita għaż-żewġ mogħdijiet): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Xogħol fl-isfond: `src/lib/services/bankedResetAutoApply.ts` (beda `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, registered through `setClaudeLimitResetPolicy()` in `open-sse/services/claudeLimitReset.ts`
- Storja, brieret u webhook: `src/lib/usage/bankedResetAudit.ts`
- Storja API: `GET /api/settings/banked-reset-auto/history?limit=50` (management auth)

**Ordni ta' deċiżjoni** (l-ewwel regola li tonqos hija r-raġuni rreġistrata):

1. Karatteristika mitfija, tip ta' kreditu mitfi, jew kont barra mill-ambitu (`accountScope` `all` / `selected` flimkien mal-mappa `connections` għal kull kont).
2. Barra l-iskeda UTC fakultattiva (`startHourUtc` > `endHourUtc` jaqsam nofsillejl).
3. Limiti matul l-aħħar 24 siegħa: `maxPerAccountPerDay` (1), `maxPerDay` (3), u `minSpacingMinutes` (30) bejn kwalunkwe żewġ fidwa.
4. Trigger: tieqa `session` jew `weekly` b'ħitan (aqra minn `getQuotaWindowStatus().reachedThreshold`, mhux `isAccountQuotaExhausted()`, li tirrapporta biss kont ma' kull tieqa minfuqa), jew kreditu li jiskadi fi ħdan `expiringCreditHours` (24) fuq kont li jkun uża mill-inqas `expiringCreditMinUsedPercent` (50).
5. Gwardja naturali-reset: aqbeż meta t-tieqa tal-ħitan ta '5 sigħat tirrisettja fi ħdan `sessionResetGuardMinutes` (90), jew it-tieqa ta' kull ġimgħa b'ħitan fi ħdan `weeklyResetGuardHours` (12).
6. Art ta' kull ġimgħa: aqbeż reset ta' 5 sigħat meta l-bqija ta' kull ġimgħa tkun taħt `weeklyFloorPercent` (10).
7. Modalità `last-resort` : aqbeż filwaqt li kont ieħor fl-ambitu tal-istess fornitur fadal mill-inqas `poolHeadroomPercent` (10) fiż-żewġ twieqi. Jiskadi-kreditu jqajjem bypass dan.
8. `dry-run` jirreġistra ringiela u ma jifdi xejn; `last-resort` u `eager` jifdu.

Id-dejta tal-kwota nieqsa qatt ma tagħti lok għal fidwa: ħin ta' reset mhux magħruf jew skips ta' użu ta' kull ġimgħa.

**reset sessjoni Claude :** bil-karatteristika mitfija, jew `claudeSessionReset` off, il-toggle `autoLimitReset` għal kull kont jiddeċiedi eżattament bħal qabel. Bit-tnejn mixgħula, il-karatteristika tissostitwixxi l-toggles għal kull kont: kont fl-ambitu jista’ jitlob biss meta l-politika tippermetti dan, u fil-modalità `dry-run` ma ssir l-ebda talba.

**Sigurtà:** ix-xogħol jifdi l-iktar kreditu wieħed għal kull qurdien, jiddeċiedi qabel ma jelenka l-krediti (kont maqbuż qatt mhu elenkat), juża ċ-ċwievet tal-idempotenza `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, u jsostni kont off għal siegħa wara elenkar fallut jew fidwa. Kull deċiżjoni ta' fidwa, falliment u dry-run tinkiteb lil `audit_log` (`action: "bankedReset.redeem"`, l-ebda tokens jew ids ta 'kreditu); il-limiti huma magħduda minn dawk ir-ringieli, sabiex jibqgħu ħajjin mill-ġdid. Fidji b'suċċess jisparaw ukoll il-webhook `provider.reset_redeemed`.

Gwardji tar-rigressjoni: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Affinità tas-sessjoni (#7274)

**Skop:** sessjoni waħda tal-klijent ( header `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) ippinjat ma' konnessjoni waħda, għal** kwalunkwe** fornitur.

**Għan:** żomm aġent multi-turn (Claude Code, aider, aġenti tad-dwana) fuq l-istess kont bejn it-talbiet, tnaqqas it-telf tal-kuntest bejn il-kontijiet u 429s ripetuti ta 'bidu kiesaħ fuq fornituri bi stat ta' sessjoni għal kull kont.

**Implimentazzjoni:**

- TTL riżoluzzjoni: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Pinnijiet ġodda: `fill-first`, `priority` u `cost-optimized` pin sessjoni ġdida għall-ewwel kont eliġibbli f'ordni ta' prijorità (taqbeż il-kontijiet fil-limitu tal-konkorrenza tagħhom), sabiex prijoritajiet aktar baxxi jibqgħu failover biss. L-istrateġiji tal-kont l-oħra jpinġuh mal-kont l-inqas użat reċentement (`startsNewSessionsOnLru()`).
- Estrazzjoni ta' header (ġeneriku, kwalunkwe fornitur): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabella tal-pin persistenti: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setting: `sessionAffinityTtlMs` ( TTL globali f'ms, `0` disables) — `src/lib/db/settings.ts`. Imsemmi mill-ġdid mill-Codex- `codexSessionAffinityTtlMs` biss mill-migrazzjoni `124_generic_session_affinity_ttl.sql`, li jġorr fuq kwalunkwe Codex TTL konfigurat qabel bħala l-inadempjenza l-ġdida.

Qabel #7274, `resolveSessionAffinityTtlMs()` hard-baled għal `0` għal kull fornitur ħlief `codex`, għalhekk l-issettjar TTL (u l-headers tas-sessjoni) ma kellu l-ebda effett imkien ieħor minkejja li l-mekkaniżmu tal-pinning u l-estrazzjoni tal-header kienu diġà agnostiċi għall-fornitur. It-tiswija neħħa dak ir-ritorn kmieni; l- TTL issa japplika b'mod uniformi għal kull fornitur darba stabbilit globalment 'il fuq minn `0`.

It-tliet headers tal-affinità tas-sessjoni qatt ma jintbagħtu upstream — executors jibnu l-headers upstream tagħhom stess mill-bidu aktar milli jgħaddu headers tal-klijenti, għalhekk dan jibqa' id ta' korrelazzjoni interna biss.

### Failover wara kredenzjali revokata (`revokedCredentialFailover`)

**Skop:** talba ta' klijent waħda (kull mira ta' talba kombinata taqsamha). Opt-in; assenti jew `any-account` iżomm il-failover default.

**Għan:** meta kont iwieġeb bi klassi ta 'revoka 401 (`token_invalidated`, `token_revoked`, token ta' aġġornament miċħud, kont diżattivat), ir-router default jerġa 'jagħmel it-talba fuq il-kont li jmiss. Għal siġġijiet OAuth li jaqsmu spazju tax-xogħol upstream wieħed (pereżempju diversi siġġijiet ChatGPT Business/Team ), li jerġa' jdaqq konversazzjoni li bdiet fuq is-sedil revokat fuq siġġu aħwa tal-istess spazju tax-xogħol. Operaturi li jippreferu wiċċ l-401 jistgħu jillimitaw jew itfi dak il-falliment.

- Issettjar: `revokedCredentialFailover: { mode, providers }` — `mode` huwa `any-account` (default), `other-workspace` (skip kontijiet bl-istess `providerSpecificData.workspaceId`, il-valur Codex jibgħat bħala `chatgpt-account-id`) jew `none` (l-ebda kont ieħor tal-fornitur; il-klijent jieħu l-401). `providers` jegħleb `mode` għal kull fornitur id. Skema: `src/shared/validation/settingsSchemas.ts`; riżoluzzjoni: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Infurzar: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klassifikatur u gwardja b'ambitu tar-rikjesta), wired `handleSingleModelChat` `src/sse/handlers/chat.ts`. Mira kombinata l-blokki tal-gwardja hija mwieġba lokalment `revoked_credential_failover_blocked`, kodiċi b'ambitu ta' talba, għalhekk il-kont li qatt ma ċemplika ma jitkessaħx.
- Jinbidel biss il-failover li hemm fit-talba. Il-kont revokat għadu mmarkat `markAccountUnavailable` u l-mogħdija ta' aġġornament bħal qabel, u talba aktar tard tiġi indirizzata b'mod normali. Il-kontijiet mingħajr id tal-ispazju tax-xogħol qatt ma jiġu ttrattati bħala kondiviżjoni waħda; uża `none` meta dan ikun permess wisq.

Gwardja tar-rigressjoni: `tests/unit/revoked-credential-failover.test.ts`.

### Kirjiet esklussivi ta' konnessjoni ta' sessjoni ġestiti

**Skop:** one active managed HTTP client/session proprjetarja ta' konnessjoni OmniRoute waħda eliġibbli.

**Għan:** jipprovdu sjieda ta 'konnessjoni esklussiva dejjiema għal klijenti li jeħtieġu ċint ta' rotta iebes fuq talbiet. Din hija differenti mill-affinità tas-sessjoni, li hija preferenza ta' kontinwità artab: kirja esklussiva tippersisti stat taċ-ċiklu tal-ħajja SQLite, tinforza l-uniċità globali tas-sid attiv u tal-konnessjoni attiva, u tirrifjuta ġenerazzjoni skaduta qabel id-dispaċċ tal-fornitur.

Il-karatteristika hija opt-in għal kull ċavetta API. Ċavetta ġestita għandu jkollha l-ambitu `lease:exclusive` u lista `allowedConnections` espliċita mhux vojta. Kwalunkwe klijent HTTP jista' juża l-endpoint taċ-ċiklu tal-ħajja; l-ebda isem tal-klijent, utent-aġent, fornitur, metodu OAuth, jew mudell mhu meħtieġ. Il-kirja għandha konnessjoni, mhux mudell, għalhekk bidla fil-mudell iżomm l-irbit filwaqt li l-konnessjoni tibqa' ordinarjament eliġibbli. Il-mudell normali, il-kwota, is-saħħa, it-tkessiħ u r-regoli tal-lista ta' permessi jibqgħu awtorevoli u jistgħu jagħmlu tranżizzjoni tal-istess ġenerazzjoni għal konnessjoni oħra eliġibbli b'xejn.

Iċ-ċiklu tal-ħajja huwa `POST /api/v1/session-leases` b'azzjonijiet JSON `acquire`, `renew`, u `release`. It-talbiet ta' inferenza ġestiti jippreżentaw il-valur `X-OmniRoute-Lease-Owner` opak u `X-OmniRoute-Lease-Generation` eżatt. Is-sid juża `vlo_` segwit minn 43 karattru base64url; biss SHA-256 hash tiegħu huwa maħżun. Kull ċint tad-dispaċċ finali jorbot ukoll iċ-ċavetta API awtentikata ID u l-konnessjoni attiva ID. L-intestaturi tal-kontroll tal-kiri jitneħħew minn zkuk, snapshots tat-talbiet miżmuma, u headers tal-eżekutur upstream.

Jekk ir-rotot ordinarju għandu kandidati amministrati eliġibbli iżda kull kandidat ħieles huwa okkupat minn kirja attiva barranija, OmniRoute jirritorna HTTP `429`, kodiċi ta' kapaċità ta' kera mhux disponibbli, stat ta' stennija għall-kapaċità, u `Retry-After` ilimitat derivat mill-iskadenza rilevanti l-aktar kmieni. L-eliġibilità vojta ordinarja mhijiex kontestazzjoni tal-kera u żżomm is-semantika eżistenti tal-iżball tar-routing tagħha.

Mekkaniżmi relatati jibqgħu separati:

- L-okkupanza tas-sessjoni OAuth hija distribuzzjoni artab lokali tal-proċess għall-kontijiet OAuth.
- Is-semafori tal-kontijiet jagħtu permessi ta' rikjesta-konkorrenza u jispiċċaw meta talba titlesta.
- Kirjiet ta' sessjoni ġestiti esklussivi huma sjieda dejjiema taċ-ċiklu tal-ħajja b'ċint ta' ġenerazzjoni.

---

## 3. Mudell Lockout

**Skop:** provider + connection + model triple.

**Ambitu ewlieni skont l-istatus:** l-istatus li jonqos jiddeċiedi liema ċavetta jikteb lockout (`resolveLockoutScope()` `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — sinjal ta' kwota jew intitolament — tissakkar il-** familja tal-kwota** : għal codex l-ambitu kollu `codex` / `spark` (kull mudell `gpt-5*` tal-konnessjoni), għal fornituri oħra `getQuotaScopedModelForProvider()`.
- `404` jillokkja l-mudell vojt (`getModelLockKey()` narrows `not_found`).
- Kwalunkwe status ieħor — `5xx` transport/server fallimenti u OmniRoute stess sintetizzati `502` mill-validazzjoni tal-kwalità — jillokkja l-** eżatt** provider/connection/model tuple biss. Fluss ħażin fuq mudell wieħed mhuwiex evidenza dwar il-kwota tal-kont; qabel din ir-regola rispons vojt wieħed fuq `codex/gpt-5.6-luna` neħħa kull mudell `gpt-5*` ta' dik il-konnessjoni mir-routing għal 2–30 min (jieżla) filwaqt li l-kwota tagħha ma kinitx mittiefsa.
- L-għażla `scope` espliċita ta' min iċempel dejjem tirbaħ (Antigravity jgħaddi `"exact"`).

**Għan:** evita li tiddiżattiva konnessjoni sħiħa meta mudell wieħed biss ma jkunx disponibbli jew ikun limitat mill-kwota.

**Eżempji:**

- Fornituri tal-kwota għal kull mudell li jirritornaw 429
- Fornituri lokali li jirritornaw 404 għal mudell wieħed nieqes
- Ħsara fil-permess mode/model speċifiċi għall-fornitur (eż., modi Grok )

**Implimentazzjoni:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard tat-Tkessiħ tal-Mudell (v3.8.0)

UI: Settings → Mudell Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Jelenka lockouts attivi bi: fornitur, konnessjoni, mudell, raġuni, expiresAt. L-operaturi jistgħu jerġgħu jippermettu manwalment mudell mill-karta.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista lockouts attivi
- `DELETE /api/resilience/model-cooldowns` — re-enable manwali. Korp: `{provider, connection, model}`. Awth: ġestjoni.

### Maniġer tat-tkessiħ

UI: Monitoraġġ → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Paġna waħda għal kull konnessjoni li tkun barra mir-rotta għal raġuni temporanja, minflok tiftaħ kull paġna tal-fornitur. Jelenka cooldowns tal-konnessjoni, lockouts tal-mudell u stati terminali, ikklerjahom għal kull konnessjoni, għal għażla, jew għall-konnessjonijiet kollha ta 'fornitur, u jeditja r-regoli ta' cooldown l-aktar sintonizzati: `streamStallCooldown.enabled` u t-tkessiħ tal-bażi OAuth / API-key `connectionCooldown` u passi ta 'backoff massimi (salvati permezz `PATCH /api/resilience`). L-istati terminali (`banned`, `expired`, `credits_exhausted`) huma elenkati iżda qatt ma jitneħħew hawn.

Il-** Regoli ta' cooldown ta' żball** karta fl-istess paġna teditja r-regoli tal-iżball tal-operatur (`settings.providerErrorRules`) u l-inadempjenzi ta’ kull fornitur (`settings.providerErrorDefaults`) permezz `PATCH /api/settings` — ara "Regoli ddikjarati mill-operatur" taħt §7 għal kif jaqblu. It-tul ta' żmien huma Default (l-ebda cooldown espliċitu), 30 min, 1 h, 5 h, 24 h, jew custom 1 sa 43,200 minuta (30 jum).

**REST API** (`src/lib/resilience/cooldownManager.ts`, awth: ġestjoni):

- `GET /api/resilience/cooldowns[?provider=]` — konnessjonijiet bi status, cooldown li jifdal, livell ta’ backoff, l-aħħar tip ta’ żball u lockouts tal-mudell (l-ebda kredenzjali)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` jew `{all: true, provider?}`; jirritorna `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### L-issettjar tal-lockout UI + success-decay irkupru (v3.8.23)

Il-lockout tal-mudell mar minn imġieba kkodifikata dejjem fuq għal karatteristika kompletament konfigurabbli, opt-in bil-karta tas-settings tagħha stess u mogħdija ta 'rkupru awto-fejqan.

**Karta tas-settings:** Settings → Mudell Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Dan hu** distinti** mill-qari biss `ModelCooldownsCard` hawn fuq (li biss _listes_ lockouts attivi) — il-karta l-ġdida _konfigura l-parametri_. Defaults jgħixu fi `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| L-issettjar             | Default                          | Tifsira                                                              |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout is** mitfi awtomatikament** .          |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Status upstream li jgħoddu bħala falliment b'ambitu ta' mudell.      |
| `baseCooldownMs`        | `120_000` (120 s)                | It-tul tal-lockout inizjali għall-ewwel falliment.                   |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Kap fuq it-tkessiħ eskalat.                                          |
| `maxBackoffSteps`       | `10`                             | Passi ta 'eskalazzjoni ta' backoff esponenzjali massimu.             |
| `useExponentialBackoff` | `true`                           | Jekk il-fallimenti ripetuti jeskalawx it-tkessiħ b'mod esponenzjali. |

Is-settings jippersistu permezz tal-maħżen tas-settings normali u jivvalidaw permezz tal-iskema tas-settings tar-reżistenza; il-kard clamps `baseCooldownMs`/`maxCooldownMs` (bil- `maxCooldownMs ≥ baseCooldownMs`) u `maxBackoffSteps`.

**Irkupru b'suċċess-tħassir:** l-irkupru huwa** le** skadenza purament timer. Rispons b'saħħtu jimxi 'l isfel mill-għadd tal-fallimenti tal-mudell sabiex mudell li rkupra f'nofs it-tieqa jieqaf jeskala (u jiċċara) qabel it-tajmer tiegħu. Fuq mira combo ta 'suċċess, `open-sse/services/combo.ts` sejħiet `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), li** nofsijiet** l `failureCount` maħżun (`Math.floor(failureCount / 2)`); meta tilħaq `0` l-entrata tal-lockout titħassar għal kollox. Il-kontroparti `recordModelLockoutFailure()` iżid l-għadd (u teskala t-tkessiħ) fuq fallimenti fit-tieqa tal-eskalazzjoni. Dan it-tħassir tas-suċċess huwa minbarra l-iskadenza tal-timer sempliċi — jew il-mogħdija tista 'terġa' tippermetti mudell.

### Tkessiħ tal-Mudell Cross-Key (opt-in, off awtomatikament)

**Skop:** mudell + tal-fornitur, f'kull connection/key ta' dak il-fornitur.

**Għan:** twaqqaf qtugħ wieħed temporanju upstream milli jiġi mmultiplikat bid-daqs tal-grupp ewlieni. Meta diversi ċwievet distinti ta 'fornitur iwieġbu l-istess mudell bi żball tas-server temporanju, id-dawrien taċ-ċwievet li jifdal biss jaħarqu kull tentattiv fuq l-istess falliment. Ladarba l-gwardja tivvjaġġa tkessaħ il-mudell fuq iċ-ċwievet ALL għal perjodu qasir sabiex ir-rotta tavvanza għal mudell jew mira ta 'aħwa immedjatament; mudelli oħra fuq l-istess fornitur jibqgħu eliġibbli.

**Implimentazzjoni:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), irreġistrat minn `markAccountUnavailable()` fi `src/sse/services/auth.ts`, ikkonsultat minn `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` fi `open-sse/services/accountFallback.ts`, u approvat minn `clearModelLock()`, `decayModelFailureCount()` (healthy response) u `clearAllModelLockouts()`. `scanTransientModelLock()` u l-helper tat-tkessiħ tal-combo jikklassifikaw ir-raġuni `cross_key_model_cooldown` bħala temporanja għal stennija qasira ta' retry combo.

**Invarjanti:**

- Mitfi sakemm `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (default `false`).
- Vjaġġi biss wara >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (default `2`)** distinti** `connectionId` s jonqsu l-istess `(provider, model)` bi status kwalifikanti fi ħdan `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (default `120000`).
- Waħda taċ-ċavetta li tonqos ripetutament qatt ma tħawwadha; it-tieqa tal-falliment tirrisettja meta t-tkessiħ vjaġġi.
- `429` qatt ma jingħadd, anke jekk elenkat; kodiċijiet 5xx temporanji biss huma aċċettati (default `502,503,504`).
- It-tul tat-tkessiħ huwa `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (default `45000`); l-iskadenza hija għażżien u failures/entries friska huma mqaxxra fuq il-qari u l-kitba, b'mappa delimitata sabiex l-istat ma jkunx jista 'jnixxi l-memorja.
- Filtru tal-fornitur mhux obbligatorju: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (ids kanoniċi separati minn virgola, mhux issettjat = il-fornituri kollha).

Gwardja tar-rigressjoni: `tests/unit/cross-key-model-cooldown.test.ts`.

**Stat:** jinżammu lockouts** fil-memorja** (per-process `Map` s of `ModelLockoutEntry` keyed by `provider:connectionId:model`, exact-scope locks by `provider:connectionId:exact:model`), ma jippersistux għall- DB — huma mitlufa mal-bidu mill-ġdid. Il-_settings_ huma persistenti; il-lockout attiv _state_ huwa effimeru.

---

## 4. Kontroll tal-Konkorrenza tal-Kwoti-Sehem (v3.8.36)

Kontijiet ta' abbonament (GLM, MiniMax, eċċ.) ħafna drabi jaċċettaw biss ~ 1–3 talbiet konkorrenti; jaqbeż dak iqajjem 429s u cooldowns. Dan huwa akut taħt** sehem tal-kwota** (`qtSd/…`) combos, fejn diversi ċwievet API jaqsmu kont wieħed upstream. Tliet saffi jżommu kont kondiviż milli jiġi mgħarraq.

### Limitu tal-konkorrenza għal kull konnessjoni (`max_concurrent`)

Kull konnessjoni tal-fornitur tista 'tiddikjara limitu `max_concurrent` (`provider_connections.max_concurrent`, stabbilit fil-modal ta' konnessjoni / API / DB). Ħalliha vojta għall-ebda limitu. Dan huwa l-pum wieħed li jmexxi s-saff tas-serializzazzjoni taħt — issettjah għall-konkorrenza reali tal-kont (eż. GLM ~ 1, MiniMax ~ 2).

### Limiti tal-konkorrenza għal kull mudell (`modelConcurrency`)

Konnessjoni tista' wkoll tiddikjara limiti ta' konkorrenza eżatti għal kull mudell ġewwa l-mappa `rateLimitOverrides` tagħha:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Issettjah fil-modal tal-konnessjoni (** Il-limitu tar-rata jegħleb → -limiti tal-konkorrenza għal kull mudell** , `model=cap` wieħed għal kull linja) jew permezz ta `PATCH /api/providers/[id]` bl-istess forma JSON. Semantika ewlenija:

- **Konnessjoni kollha vs mudell speċifiku:** `maxConcurrent` jibqa l-limitu tal-konnessjoni mifruxa. Meta t-tnejn japplikaw, iż-żewġ gradi huma akkwistati atomikament fl-istess xatba kompost (`global → provider → account → model`); l-imġiba effettiva hija l-limitu applikabbli aktar strett.
- **Taqbila eżatta mudell-ċavetta:** iċ-ċavetta hija s-sekwenza tal-mudell mgħoddija lill-eżekutur wara r-riżoluzzjoni tar-routing — normalment l-id tal-mudell upstream vojt (`glm-5`), mhux alias `provider/model` min-naħa tal-klijent (`zai/glm-5` ma jaqbilx ma `glm-5`). Il-valuri huma limiti ta' rikjesta konkorrenti b'numri interi pożittivi.
- **Kju lokali, l-ebda skoperta:** talbiet żejjed jagħmlu kju lokalment bis-semantika queue/timeout eżistenti (iżbalji ta' ammissjoni `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ittajpjati). OmniRoute ma jiskoprix jew ma jiddeduċix politika upstream — jinforza l-limiti eżatti li kkonfigura l-operatur. Gejt tal-mudell saturat qatt ma jiskonnettja lill-fornitur u qatt ma joħloq lockout permanenti tal-mudell; imġieba upstream 429/cooldown/fallback tibqa 'backstop ta' żball.
- **Għal kull konnessjoni, ambitu għal kull proċess:** il-limiti huma għal kull konnessjoni tad-database u miżmuma fil-memorja, għalhekk żewġ konnessjonijiet li jużaw mill-ġdid l-istess ċavetta API upstream ma jikkoordinawx ma 'xulxin.
- **Mhux ikkonfigurat ifisser mhux mibdul:** jekk tħalli barra l-mappa (jew tħalli l-qasam tad-dashboard vojt) ma żżid l-ebda bieb mudell. Eżempju ta' konfigurazzjoni mingħajr ma jiġi affermat l-ebda limitu universali tal-fornitur:

```text
glm-5=1
glm-4.7=3
```

### Serializzazzjoni tat-talba għal qsim tal-kwota

Meta dispaċċ ta' kwota-share jimmira konnessjoni li tiddikjara `max_concurrent` pożittiva, talbiet konkorrenti għal dik** kont** huma serializzati permezz ta' semaforu għal kull konnessjoni (ċavetta `qsconn:<connectionId>`): talbiet żejda** stenna fil-kju** minflok għargħar il-kont. Huwa** fail-miftuħ** — kju saturat jew timeout jipproċedi mingħajr slot aktar milli qatt ma tiċħad talba li tista' tintbagħat. Toggle in** Settings → Reżiljenza → Konkorrenza tal-kwota għal kull konnessjoni** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, default on). Mingħajr limitu `max_concurrent` l-imġieba mhix mibdula.

> Il-bieb tar-routing tal-kwota-share (`selectQuotaShareTarget`, DRR + P2C) huwa nnifsu huwa fail-open u _deprioritizes_ biss konnessjoni at-cap — b'pool ta 'konnessjoni waħda ma jistax jillimita iebes, għalhekk dan is-semafor huwa dak li fil-fatt fih l-għargħar.

### Ipprova mill-ġdid Combo cooldown konxju

Għal kull strateġija combo (meta tkun attivata), talba li tikkristallizza 429 għal cooldown temporanju SHORT tistennieha u tibgħat mill-ġdid minflok ma terġa 'lura l-429 — dan ikopri twieqi TPM/RPM tal-klassi Gemini (~ 60s retry-after) fuq multi-mudell combos ta' mudelli, eż. limitu. Marbut bi `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) fi** Settings → Reżiljenza** . Qatt ma jistenna fuq `quota_exhausted` (imsakkar sa nofs il-lejl) jew raġunijiet auth/not-found. `comboTimeoutMs` issettjat, stennija li ma tistax tispiċċa qabel dik l-iskadenza ma tibdax (#18998): il-combo twieġeb minnufih bir-rispons terminali tagħha minflok `COMBO_TIMEOUT` 504.

A combo tista 'tagħżel barra ma' `config.comboCooldownWaitEnabled: false`. `false` letterali biss jiskonnettja dawn il-combo waits kondiviżi (wara d-dispatch cooldown u qabel id-dispatch circuit-open/model-lock waits) u l-estensjoni tal-floor tal-wait-budget timeout tagħhom. Nieqes jew `true` jippreserva l-politika globali; `true` ma jistax jippermetti stennija b'diżabbiltà globali. `targetTimeoutMs` espliċitu xorta jirbaħ. Din l-opt-out ma tbiddilx l-istennija separata native-Codex turn-pin qabel id-dispaċċ.

L-istess gate jkopri l-każ ta 'qabel id-dispaċċ (#16319): meta kull mira ta' combo tinqabeż qabel ma jsir kwalunkwe tentattiv minħabba li l-mudell tiegħu joqgħod f'lockout temporanju qasir, il-mogħdija ta 'zero-attempt tistenna l-lock out taħt l-istess limiti u terġa' tibgħat, minflok ma twieġeb `503 ALL_TARGETS_SKIPPED` mingħajr ħjiel. Meta l-ebda stennija ma tkun permessa (il-limitu, l-attentat jew il-baġit eżawriti, jew il-karatteristika mitfija), ir-rispons tat-terminal jaġġorna għal `429 rate_limit_error` li jġorr `retry_after` / `reset_at` mill-iskadenza tal-lock temporanju l-aktar kmieni; kwota, awth u serraturi mhux misjuba jżommu l-ħjiel inqas 503.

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

## 5. Kontroll tal-Ammissjoni tal-Kju tat-Talbiet (v3.8.49 · issue #6593)

**Skop**: il-kju lokali tal-limitu tar-rata għal kull provider+konnessjoni (`open-sse/services/rateLimitManager.ts`, mibbni fuq Bottleneck), saff wieħed taħt it-tliet mekkaniżmi ta' hawn fuq.

**`maxWaitMs` jillimita l-istennija fil-kju; `executionMaxWaitMs` jillimita l-eżekuzzjoni.**
It-tnejn huma deliberatament separati, u l-ebda wieħed minnhom ma jitma' lill-ieħor.

`resilienceSettings.requestQueue.maxWaitMs` huwa l-**baġit tal-istennija fil-kju**: jkopri l-istennija għal slot tal-provider u mbagħad il-qagħda QUEUED, u t-tajmer tiegħu jitneħħa fil-mument li x-xogħol joħroġ minn QUEUED u jibda jiġi eżegwit (`rateLimitManager.ts`, `wrappedFn`). Talba li taqbeżu qatt ma tasal fl-upstream. Default 30000ms, fornut minn `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` f'`src/lib/resilience/settings.ts` u ffissat minn `tests/unit/ratelimit-admission-control-6593.test.ts`, għalhekk bidla fih tagħmel dak it-test aħmar minflok ma tħalli dan il-paragrafu jiskadi bil-moda.

`resilienceSettings.requestQueue.executionMaxWaitMs` huwa dak li Bottleneck jirċievi bħala l-`expiration` tax-xogħol, li t-tajmer tiegħu jibda biss wara d-dispatch. Huwa salvagwardja għal eżekuturi mingħajr timeout tal-upstream tagħhom stess, u jitgħolla sat-timeout tal-bidu tal-fetch tal-eżekutur innifsu meta dak jkun itwal, sabiex ma jistax jaqta' rispons b'saħħtu li diġà għaddej. Default 600000ms (10 min).

Li ddahħal il-baġit tal-kju fl-`expiration` huwa dak li kien joqtol il-gateways mhux inkrementali f'nofs it-titjira — huma leġittimament jaħdmu għal minuti qabel l-ewwel bytes — u hu għalhekk li expiration titfaċċa bħala `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) filwaqt li l-baġit tal-kju jġorr il-kodiċi tat-timeout tal-kju. Jista' jiġi overridden kull wieħed minnhom permezz ta' `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) jew id-dashboard (**Settings → Resilience**). It-tnejn jiġu kklemjati għal 1ms–24h meta jiġu normalizzati.

**Preċedenza, għal it-tnejn:** il-varjabbli env tipprovdi biss id-_default_. Valur persistit f'`resilienceSettings.requestQueue` (dashboard / API patch, maħżun f'`key_value`) jirbaħ fuqu, u `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` għal kull konnessjoni jirbaħ fuq dak. L-issettjar tal-varjabbli env fuq deployment li diġà għandu valur persistit għalhekk ma jibdel xejn — neħħi jew aġġorna s-setting persistit minflok.

Il-żmien li talba tgħaddi fil-kju huwa limitat minn `maxWaitMs`; `maxQueueDepth` hawn taħt jillimita kemm sejħiet jistgħu jkunu kkewwati f'daqqa.

**Erġa' pprova ddikjarat fil-body: pacing vs lockout.** Body ta' 429 jista' jissemma l-istennija tiegħu stess (Gemini `RetryInfo.retryDelay`, test "retry after Ns"), li `updateFromResponseBody` jaqra. Stennija li taqbel fil-`maxWaitMs` tal-konnessjoni hija pacing: il-limiter joħtolli r-riżerva tiegħu għal dak iż-żmien u s-sejħiet kkewwati jitbagħtu meta terġa' timtle. Stennija itwal minn `maxWaitMs` mhijiex xi ħaġa li l-kju jista' jistenna sal-aħħar — Gemini tweġiba għal kwota ta' kuljum eżawrita bi `retryDelay: "86399s"`. Il-`Retry-After` trasmess fuq il-429 mibni mill-ġdid (#16528) diġà jagħmel lill-magna tal-fallback tagħlaq il-mudell għal dik it-tieqa, iżda li l-limiter jiġi ppawzat għaliha wkoll xorta jwaqqaf kwalunkwe sejħa li tasal għall-key bikri (wara reset tar-reżiljenza, per eżempju) għall-`maxWaitMs` kollu. Meta stennija bħal din tiġi minn dettal Google `RetryInfo` ttajpjat (il-provenjenza `google_rpc_retry_info`) u l-limiter tal-key diġà huwa skopjat għall-mudell (ara `getLimiterKey`), il-429 minflok isir lockout tal-mudell fuq dik il-konnessjoni (`lockModelForLongBodyRetry` f'`open-sse/services/rateLimitManager/bodyRetryPause.ts`, limitat għal 24h), u l-limiter jitħalla mhux ppawzat. L-għażla tal-kont taqbeż fuq dak il-lock permezz ta' `isModelLocked()`, u hekk tagħmel ukoll il-gate tal-qabel id-dispatch tal-combo għal targets mwaħħlin mal-konnessjoni. Fuq antigravity, li l-limiter tiegħu huwa għal kull familja ta' kwota, il-lock huwa fuq il-mudell eżatt, bħall-locks l-oħra tal-kwota tiegħu. L-isem li l-klijent talab jiġi mblukkat ukoll meta alias jirriżolvih għal dak il-mudell, għax dawk il-kontrolli jużaw l-isem mitlub; jiġi mblukkat eżattament (`lockExactModel`), għalhekk alias li jaqbeż familja ta' kwota ta' antigravity jew skop ta' codex qatt ma jimblukka tiegħu stess. Ħjiel fit-test, `retryDelay` mhux ttajpjat, jew limiter maqsum mill-konnessjoni kollha iżommu l-pawza. Meta l-limiter li l-mogħdija tal-429 għadu kif bena tippawza, caller li l-ħin li fadal lu fil-kju jintemm qabel ma tispiċċa l-pawza jiġi mrefuġat minnufih bil-kodiċi tat-timeout tal-kju (`checkLimiterPause`) minflok ma jistenna dak iż-żmien sal-aħħar; it-tmiem irreġistrat huwa ankrat qabel ma jinbena l-limiter, fejn Bottleneck jibda l-arloġġ tar-refresh tiegħu, u kwalunkwe bidla aktar tard fir-riżerva tinsieh. Kopert minn `tests/unit/rate-limit-long-body-retry-lockout.test.ts` u `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — limitu tal-ammissjoni opt-in (ġdid).** `resilienceSettings.requestQueue.maxQueueDepth` jillimita kemm talbiet jistgħu jibqgħu kkewwati (għadhom ma ġewx dispatched) għal provider+konnessjoni waħda f'daqqa. Meta l-kju diġà jkun fih `maxQueueDepth` talbiet, talba ġdida tiġi mrifużata malajr b'żball ttajpjat `code: "RATE_LIMIT_QUEUE_FULL"` **qabel** qatt ma tasal f'`limiter.schedule()` — allura r-rifjut huwa rħis u jiġri qabel kwalunkwe xogħol ta' kompressjoni tal-prompt / traduzzjoni downstream għal dik it-talba. Default `0` = diżabilitat, u b'hekk jippreżerva l-imġiba eżistenti ta' kju bla limitu; limitat 0–100000. Override permezz ta' `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) jew `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Il-kontroll tal-ammissjoni innifsu huwa funzjoni pura (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) sabiex ikun jista' jiġi ttestjat b'unit tests mingħajr limiter Bottleneck reali.

> L-RFC li fetaħ #6593 ppropona wkoll flag `bypassCompressionOnRateLimit`. Il-pipeline `open-sse/services/compression/` ta' dan ir-repo hija kompressjoni tal-prompt/kuntest fuq it-talba LLM li toħroġ (`chatCore.ts`, madwar il-blokka `resolveCompressionSettings`/`selectCompressionStrategy`), mhux kompressjoni ta' rispons HTTP fuq korpi 429 sinterizzati — m'hemm l-ebda mogħdija ta' kodiċi li tikkorrispondi ma' flag bypass letterali. Dak il-pass tal-kompressjoni tal-prompt bħalissa jaħdem wkoll _qabel_ `withRateLimit()` fil-pipeline tat-talba, għalhekk ir-riordnar biex jiġi msaħħab f'każ ta' rifjut minħabba kju mimli hija bidla separata u akbar mill-ambitu ta' din l-issue; apposta **ma** ġietx implimentata hawn u ġiet ħallata bħala follow-up jekk il-qligħ fl-iffrankar tal-CPU jiswa r-riskju tar-riordnar.

### Xibka ta' Sigurtà għall-Attivazzjoni Awtomatika tar-Rate-Limit u Protezzjoni tal-Konnessjoni (`rateLimitProtection`)

**Xibka ta' sigurtà għall-attivazzjoni awtomatika** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, default `true`):
B'mod default, OmniRoute jattiva awtomatikament il-protezzjoni tal-kju tar-rate-limit għall-konnessjonijiet kollha attivi tal-fornituri b'ċavetta API (`getProviderCategory(provider) === "apikey"`). Dan jiżgura li t-talbiet li jaslu lejn ċwievet API upstream sensittivi għar-rata jitqiegħdu f'kju u jiġu mrażżna permezz ta' Bottleneck minflok ma jisplodu fi żbalji 429 upstream. Ix-xibka ta' sigurtà tista' tiġi mbażżla permezz tal-varjabbli tal-ambjent `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` jiddiżattiva, `true`/`1`/`on` jisfurzaha mixgħula), li għandu preċedenza fuq l-issettjar persistenti fid-dashboard (**Settings → Resilienza** / `PATCH /api/resilience`).

**Semantika ta' `rateLimitProtection` għal kull konnessjoni:**
Il-protezzjoni tar-rate-limit għal kull konnessjoni tiġi rrakkjata permezz tal-kamp boolean `rateLimitProtection` fuq il-konnessjonijiet tal-fornituri (persistenti bħala `rate_limit_protection` f'SQLite):

- **Mixgħul esplicitament (`rateLimitProtection === true`)**: Il-protezzjoni tar-rate-limit hija attivata b'mod esplicitu għal din il-konnessjoni, irrispettivament mill-kategorija tal-fornitur jew jekk ix-xibka ta' sigurtà għall-attivazzjoni awtomatika hix mixgħula.
- **Mitfi esplicitament (`rateLimitProtection === false`)**: Jiddiżattiva l-protezzjoni esplicita, iżda **ma** joħroġx konnessjoni attiva b'ċavetta API minn taħt ix-xibka ta' sigurtà globali għall-attivazzjoni awtomatika. F'`reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` u `undefined` huma ekwivalenti: biss `rateLimitProtection === true` jiġi ttrattat bħala override esplicitu. Jekk `rateLimitProtection` ikun `false` (jew mhux issettjat), konnessjoni attiva b'ċavetta API xorta waħda tissodisfa l-kundizzjoni tal-attivazzjoni awtomatika u tibqa' protetta mir-rate-limit.
- **L-ebda opt-out għal konnessjoni waħedha**: Operatur bħalissa ma jistax jesprimi "din il-konnessjoni waħedha attiva b'ċavetta API għandha taħdem mingħajr protezzjoni tal-kju tar-rate-limit" filwaqt li jżomm l-attivazzjoni awtomatika attiva għall-oħrajn. Biex il-konnessjonijiet b'ċavetta API jimxu kompletament mingħajr kjus tar-rate-limit, ix-xibka ta' sigurtà trid tintefa' globalment (`RATE_LIMIT_AUTO_ENABLE=false` jew `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Mogħdijiet ta' kitba appoġġjati:**

- **`POST /api/rate-limits`**: Il-mogħdija appoġġjata ta' kitba għall-ġestjoni biex tbiddel `rateLimitProtection` għal konnessjoni (`{ connectionId: string, enabled: boolean }`). Meta tiġi msejħa b'`enabled: true`, tixgħel il-protezzjoni esplicita; meta tiġi msejħa b'`enabled: false`, tneħħi l-protezzjoni esplicita (għalkemm il-konnessjonijiet attivi b'ċavetta API jibqgħu koperti tax-xibka ta' sigurtà globali jekk l-attivazzjoni awtomatika tkun mixgħula).
- **`PUT /api/providers/[id]`**: Apposta **ma** jaċċettax u lanqas jibdel `rateLimitProtection` (#11278). L-aġġornament tal-metadata tal-konnessjoni tal-fornitur permezz ta' `PUT /api/providers/[id]` qatt ma jibdel l-istat persistenti tal-protezzjoni tar-rate-limit.

---

## 6. Watchdog tal-fluss bil-mod (#9709)

Il-gwardja `resilienceSettings.streamRecovery.throughputWatchdog` fakultattiva tiskopri upstream li għadu jibgħat biċċiet iżda jipproduċi output ta 'assistent taħt ir-rata ta' output utli konfigurata. Huwa deliberatament distint mill-timeout idle: it-taħbit tal-qalb u l-metadejta reset la timer u ma jgħoddux bħala progress. Hija wkoll distinta mill-iskadenza tal-attentat iebsa (#9153), li tibqa 'limitu ta' sikurezza assolut irrispettivament mill-kwalità tal-produzzjoni.

Il-kelb tal-għassies jeħtieġ perjodu ta' tisħin segwit minn tieqa sħiħa tal-irrumblar qabel ma tkun tista' tabortixxi. Jgħodd deltas tat-test mill-avvenimenti tal-output ta' Tlestija u Rispons ta' Chat API (proxy UTF-8 byte konservattiv), jinjora avvenimenti ta' użu biss u avvenimenti vojta, u jissospendi l-ġudizzju waqt li l-avvenimenti tas-sejħa tal-għodda jew tar-raġunament ikunu għaddejjin. Hija diżattivata b'mod awtomatiku u tista 'tiġi attivata `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (dak il-valur env żerriegħa biss il-default — a `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean salvata jirbaħ; ara n-nota ta' preċedenza env-vs-dashboard fil-quċċata ta 'din il-gwida); it-tieqa, it-tisħin, ir-rata minima, u l-output minimu li jista 'jitkejjel huma konfinati mis-saff normali ta' normalizzazzjoni ta 'reżiljenza-settings.

Meta jkun attivat, abort ta' għassies jiġi applikat biss għat-tentattiv upstream attiv. Qabel kwalunkwe bytes viżibbli mill-klijent, il-mogħdija ta' rkupru bikri eżistenti tal-istess kont tista' terġa' tiftaħ it-tentattiv. Wara li tikkommetti, in-nixxiegħa qatt ma tintlagħab mill-ġdid bl-addoċċ; biss il-kuntratt ta 'kontinwazzjoni tan-nofs tan-nixxiegħa sikur eżistenti biss jista' joħloq suffiss. Il-finalizzazzjoni tibqa 'shot wieħed, għalhekk il-kontabilità tal-użu u r-rilaxx tas-semafori mhumiex duplikati.

---

## 7. Dikjarazzjoni mill-ġdid tal-Istat Upstream (iżbalji tal-kwota ddikjarati ħażin)

**Skop:** gateway upstream wieħed li jirrapporta eżawriment temporanju tal-kwota bi status HTTP ħażin.

**Għan:** tikkoreġi status qarrieqi BEFORE klassifikazzjoni, sabiex il-konsumaturi downstream (magna fallback, aggregazzjoni combo, ir-rispons li jiffaċċja l-klijent) jaraw in-natura vera retryable tal-falliment.

Xi gateways jindikaw l-eżawriment tal-kwota TEMPORARY bi status HTTP li ma jistax jerġa 'jipprova. `agentrouter.org` jirritorna `403` (xi kultant `400`) b'korp Ċiniż (`用户额度不足` / `额度不足`) minflok l-istandard `429`. Klijenti bħal Claude Code jittrattaw `403` bħala permanenti u abort is-sessjoni, u mingħajr korrezzjoni l-magna ta 'riżerva tikklassifikah bħala `AUTH_ERROR` minflok avveniment ta' kwota.

**Implimentazzjoni:**

- Reġistru + matchr: `open-sse/config/upstreamStatusRestatement.ts` — lista ta' regoli għal kull fornitur (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), imqabbla permezz `applyStatusRestatement()`.
- Is-sit tas-sejħa: il-blokk `providerFailure:` `open-sse/handlers/chatCore.ts` (madwar il-linja 3654), eżatt wara `parseUpstreamError()` janalizza rispons upstream bi status HTTP ta 'żball (`!providerResponse.ok`), u qabel ma tibda kwalunkwe klassifikazzjoni, sabiex kull konsumatur downstream jara l-istatus ikkoreġut. Żbalji inkorporati ġewwa fluss `200` SSE isegwu mogħdija separata, aktar tard ta' parsing tal-flussi u huma** le** kopert minn dan il-ganċ illum — limitazzjoni magħrufa, għadha mhix meħtieġa għall-istat ħażin ta 'agentrouter (li joħroġ bħala stat HTTP ta' żball).
- Eliġibilità mill-ġdid: `429` huwa `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), għalhekk żball iddikjarat mill-ġdid ikollu tieqa reali mill-ġdid minflok ma joħroġ bħala `403` mejta .
- `defaultRetryAfterMs` `60s` sintetiku (`upstreamStatusRestatement.ts`) huwa biss dak li r-risposta ddikjarata mill-ġdid tgħid lill-** klijent** ; mhuwiex innifsu l-konnessjoni interna cooldown/lockout duration — li hija rregolata separatament minn kwalunkwe mekkaniżmu fil-fatt jimmaniġġa l-iżball dikjarat mill-ġdid (backoff escalating tal-Connection Cooldown, §2, bażi `3s` għal fornituri API-key; jew Model Lockout, §3, għal kull mudell-fornituri tal-kwota bħal agentrouter). Ir-router jista 'jsir eliġibbli biex jerġa' jipprova internament aktar kmieni mit-tieqa tas-snin 60 li tirreklama lill-klijent — headroom intenzjonat, mhux bug.

Żbalji permanenti ( `无权访问模型` — ta 'agentrouter l-ebda aċċess għal dan il-mudell) huma NEVER dikjarati mill-ġdid: `excludeMarkers` jivvota r-regola anke meta `textMarkers` hit, għalhekk l-iżball iżomm l-istatus oriġinali tiegħu u xejn jerġa' jipprovah għal dejjem. Ir-regola tal-klassifikazzjoni tal-fornitur li tqabbel (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) hija kkonsultata minn `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ l `providerErrorRules.ts` apikey-category ġenerika `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — exclusive agent bħalissa permezz `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ). It-tkessiħ ta' 6h iddikjarat tar-regola jgħaddi bħala `fallbackResult.baseCooldownMs`, iżda xorta jgħaddi l-mogħdija ta' lockout għal kull mudell-kwota pre-eżistenti (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, mhux mibdula minn #10334 ħlief għas-sors ta' cooldown): hija kklampjata fuq `mlSettings.maxCooldownMs` tal-operatur (default `1_800_000ms` ), bħal kull mudell lockout / 30_min ieħor. raġuni_ tibqa 'l- `"forbidden"` hardcoded pre-eżistenti, mhux ir-regola `"auth_error"` — biss it-tul ta' cooldown huwa onorat minn tarf sa tarf, mhux is-sekwenza tar-raġuni. Il-konnessjoni nnifisha tibqa’ attiva; mudelli aħwa fuq l-istess konnessjoni mhumiex affettwati.

Żbalji tal-kwota ddikjarati mill-ġdid (`额度不足`) jilħqu regola tal-fornitur fil-produzzjoni (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, l-ebda cooldown iddikjarat tiegħu stess — tapplika l-inadempjenza ta' backoff skalat tas-saff ta' persistenza). Peress li #10334, `scope` fuq `ProviderErrorRuleMatch` IS kkunsmat minn tarf sa tarf, iżda** biss** għall-fornituri fil-lista ta' permessi `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — illum biss `"agentrouter"`, gated via `honorsRuleLockScope()`). Għal kull fornitur ieħor `scope` jibqa' informattiv, eżattament bħal qabel #10334. `checkFallbackError` uċuħ l-ambitu tar-regola mqabbla bħala `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) hija l-gwardja kondiviża li tikkonferma li `ruleScope` huwa ġenwinament sikur biex tonora bħala sinjal li jirkupra lilha nnifisha mal-konnessjoni kollha (skop `"connection"`, raġuni `quota_exhausted`, qatt `permanent`, qatt `creditsExhausted` — difiża kontra regola futura tgħaqqad ambitu `"connection"` bi stat ta’ kont permanenti). Żewġ konsumaturi jsejħuha:

- **Persistenza** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): minflok taqa’ fil-passthrough-provider** għal kull mudell** fergħa tal-lockout (agentrouter huwa `passthroughModels: true` → `hasPerModelQuota()` jirritorna `true`), tapplika a** cooldown temporanju tal-konnessjoni** — `testStatus: "unavailable"` + `rateLimitedUntil`, qatt status terminali (`credits_exhausted`/`banned`/`expired`) — sabiex il-konnessjoni tirkupra lilha nnifisha ladarba l-cooldown jiskadi minflok ma teħtieġ reset manwali tal-kredenzjali. Maqbeż għal konnessjonijiet ma `disableCooling: true` (#2997): dak l-opt-out taqbeż ukoll il-lockout għal kull mudell, u għalhekk il-konnessjoni tibqa 'routable (ara "Opt-out għat-tkessiħ għal kull konnessjoni" hawn taħt).
- **Rotot combo bl-istess talba** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): l-istess gwardja timmarka l-konnessjoni fis-sett `exhaustedConnections` fil-memorja, keyed `${provider}:${connectionId}`. Dan biss taqbeż mira li fadal SAME-REQUEST li _nfisha diġà ġġorr dik `connectionId` eżatta _ fuq l-oġġett fil-mira tagħha stess (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` qabel il-lookup `exhaustedConnections` ) — combo sempliċi tal-lista tal-mudelli, fejn il-miri aħwa ma jġorru l-ebda `connectionId` ippinjat tagħhom stess u wieħed qatt ma jintlaqat biss minn kull rispons għal `X-OmniRoute-Selected-Connection-Id` header. taqbila. Għal dak il-każ komuni, il-protezzjoni reali kontra sieq li jifdal li tuża mill-ġdid il-kont li għadu kemm eżawrit hija NOT dan Set — huwa s-saff ta 'persistenza hawn fuq ( `rateLimitedUntil` tal-konnessjoni issa huwa fil-futur) flimkien ma' din l-istess gwardja li trażżan `transientRateLimitedProviders` għall-falliment (ara "Disinn f'żewġ stadji" u l-kodiċi kumment fuq il-fergħa `isAgentrouterConnectionQuotaScope` `allowRateLimitedConnection` `targetExhaustion.ts`): `combo.ts` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) ma NOT jibda għas-saqajn li fadal tal-fornitur, għalhekk il-filtru `rateLimitedUntil` tal-għażla tal-kredenzjali (`src/sse/services/auth.ts:1238`) huwa onorat b'mod normali u sieq li jifdal jew jagħżel konnessjoni ta' agentrouter differenti, li għadu eliġibbli jew jonqos mingħajr l-ebda kredenzjali disponibbli — ma jġiegħelx il-konnessjoni lura f'din il-fergħa.

### Disinn f'żewġ stadji: dikjarazzjoni mill-ġdid tal-istatus, imbagħad klassifikazzjoni

Id-dikjarazzjoni mill-ġdid tal-istatus (`upstreamStatusRestatement.ts`) u r-regoli tal-klassifikazzjoni tal-fornitur (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) huma reġistri separati li t-tnejn li huma jsaħħu l-id tal-fornitur u l-markers tat-test, iżda jimxu f’postijiet differenti u jservu skopijiet differenti: id-dikjarazzjoni mill-ġdid tikteb l-istatus HTTP kmieni `chatCore.ts`; regoli ta' klassifikazzjoni pick the fallback `reason` u lock `scope` (`model` / `provider` / `connection`) inside `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Ir-regoli tal-klassifikazzjoni jaraw biss żball sħiħ** test** (meħtieġa biex tqabbel il-markaturi tal-ġisem bħal `额度不足`) għal fornituri elenkati fil-lista ta' permessi `FULL_TEXT_RULE_PROVIDERS` `providerErrorRules.ts` — bħalissa biss `"agentrouter"`. Għal kull ieħor** katalgu inkorporat** fornitur, `checkFallbackError` hands `getProviderErrorRuleMatch` biss l-iżball strutturat (`{code, type}`), li huwa biżżejjed għar-regoli header/status/code-based iżda blind għall-markaturi tat-test tal-ġisem. L-helper `resolveRuleMatchBody()` iwettaq din l-għażla: test sħiħ ta 'żball għal fornituri elenkati permessi, l-iżball strutturat mod ieħor. Żieda a** built-in** fornitur għal `FULL_TEXT_RULE_PROVIDERS` huwa — opt-in espliċitu għal kull fornitur li jeżisti sabiex il-mogħdija default għal kull fornitur mhux fil-lista tibqa 'byte għal byte mhux mibdula.

`scope` ta’ regola (`model` / `provider` / `connection`) hija opt-in separata minn `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` biss tixgħelha bħala `fallbackResult.ruleScope`, u l-konsumaturi downstream jonorawha biss bħala xi ħaġa oħra għajr tikketta informattiva, għal fornituri fil-lista ta’ permessi `HONORS_RULE_LOCK_SCOPE_PROVIDERS` fl-istess fajl (gated permezz ta `honorsRuleLockScope()` — `"agentrouter"` biss). Ara "Żbalji ta' kwota riformulati" hawn fuq għal dak li taqbila `scope: "connection"` fil-fatt tagħmel ladarba fornitur ikun fuq dik il-lista ta' permessi.

**#11104 — regoli ddikjarati mill-operatur jaqbżu ż-żewġ allowlists.** Operatur jista' jiddikjara regola għal kull fornitur waqt ir-runtime permezz ta' `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) mingħajr ma jeditja dan il-fajl. Gting an operatur regola wara `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — allowlists maħsuba biex jipproteġu l-** default** l-imġiba tar-regoli tal-katalgu integrati — tagħmel il-mekkaniżmu tas-settings inert għal kull fornitur ħlief dawk diġà elenkati hemmhekk, peress li d-dikjarazzjoni tar-regola hija diġà l-opt-in espliċitu tal-operatur. `resolveRuleMatchBody()` u `honorsRuleLockScope()` it-tnejn jiċċekkjaw `hasOperatorRuleForProvider()` l-ewwel: fornitur b'regola tal-operatur jikseb it-test tal-iżball mhux ipproċessat u jkollu `scope` iddikjarat onorat, irrispettivament minn jekk jidherx ukoll f'xi lista ta' permessi.

**Regoli ddikjarati mill-operatur** (`OperatorProviderErrorRule`): kull regola għandha `status` fakultattiv u `match` fakultattiv (substring sempliċi, insensittiv għall-każi tat-test tal-iżball, qatt RegExp, għalhekk ma tistax tikkawża ReDoS), u għandha tistabbilixxi mill-inqas waħda mit-tnejn. Meta t-tnejn huma stabbiliti huma AND-ed; qasam li jitħalla barra jaqbel ma' xi ħaġa, għalhekk `{match: "insufficient_quota"}` jaqbel ma' kwalunkwe status li jġorr dak il-kodiċi. L-ewwel regola li tqabbel tirbaħ. `cooldownMs` jaċċetta sa 30 jum; l-iktar 50 regola b'kollox.

**Catch-all defaults** (`settings.providerErrorDefaults`, opt-in, issettjat permezz `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` ma `cooldownMs` minn minuta sa 30 jum. Default japplika biss meta l-ebda regola tal-operatur u l-ebda regola tal-katalgu integrata ma jaqblux, u biss għal żbalji 402, 403, 408, 429 u 5xx. Żbalji fil-forma ta 'talba (400, 404, 409, 413, 422) u 401s vojta jżommu l-immaniġġjar tagħhom stess. Bla ebda `reason` espliċita , ir-raġuni ġejja mill-istatus, bl-istess mod kif tagħmel dan `classifyError`. Id-dikjarazzjoni ta' default tgħodd bħala regola ta' operatur għal `hasOperatorRuleForProvider()`, għalhekk `scope` tagħha (default `"connection"`) hija onorata. It-tkessiħ effettiv ta 'inadempjenza huwa l-itwal ta' `cooldownMs` tiegħu u l-ħjiel mill-ġdid tal-fornitur stess (`Retry-After`, `x-ratelimit-reset` jew ħjiel ta 'reset fil-ġisem, l-istess ħjiel li l-magna tonora meta l-issettjar ta' konnessjoni-cooldown "uża ħjiel mill-ġdid upstream retry" huwa mixgħul), għalhekk default jista 'jtawwal ħjiel qasir upstream iżda qatt ma jaqta' qasir reset reali. Regola ta' operatur espliċita żżomm `cooldownMs` eżatt tagħha. La regola u lanqas default ma tevita l-gwardji tat-tkessiħ tal-konnessjoni `markAccountUnavailable`: cooldown attiv u itwal qatt ma jitqassar u status terminali qatt ma jinkiteb fuqu. L-intraċċar tat-test inkorporat li jaħdem qabel `checkFallbackError` (krediti eżawriti, kwota ta' kuljum, kont diżattivat) għadhom jieħdu preċedenza għall-frażijiet tagħhom stess.

**Gap magħruf — `providerRuleRegistry` qatt ma jiġi kkonsultat għal HTTP 400.** Il-fergħa `BAD_REQUEST` ta' `checkFallbackError` tikklassifika l-istatus 400 kompletament permezz tal-arrays tal-mudelli tagħha stess (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, eċċ. `accountFallback.ts`) u tirritorna qabel ma tintlaħaq il-fergħa `configuredRule`/`getProviderErrorRuleMatch` ta' fuqha. Regola ta 'katalogu inkorporata (jew regola ta' operatur) `status: 400` hija sintassikament valida iżda qatt ma tispara. L-ebda regola eżistenti ma timmira 400 illum, għalhekk xejn fil-produzzjoni mhu affettwat — iżda regola futura 400 teħtieġ li din il-fergħa tintmess l-ewwel, li hija bidla akbar milli żżid regola (jikklassifika mill-ġdid 400 għal kull fornitur li diġà jiddependi fuq l-imġiba tal-mudell-array) u hija barra mill-ambitu għal żieda ta 'regola ta' fornitur wieħed.

### Żieda ta 'portal ġdid ta' misstating tal-kwota

1. Irreġistra firxa ta' regola waħda `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Żomm `textMarkers` speċifiku għall-fornitur; qatt ma terġa’ tuża frażijiet ġeneriċi bl-Ingliż li jaħbtu ma’ `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. B'mod fakultattiv, irreġistra r-regoli tal-klassifikazzjoni `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) biex tagħżel l-ambitu tal-lock it-tajjeb (`connection` għal kwota mal-kont kollu, `model` għal żbalji għal kull mudell). Dan il-pass jidħol fis-seħħ biss fil-produzzjoni għall-fornituri li r-regoli tagħhom jeħtieġu t-test sħiħ tal-iżball (markaturi tal-ġisem): żid l-id tal-fornitur ma `FULL_TEXT_RULE_PROVIDERS` fl-istess fajl — inkella `checkFallbackError` qatt jgħaddi biss ir-regola l-iżball strutturat `{code, type}` u regola tat-test tal-ġisem qatt ma se taqbel mat-traffiku dirett. Regoli li jaqblu purament fuq `status`/`headers` (bħal Opencode jew Minimax's) m'għandhomx bżonn dan l-opt-in. Separatament, jekk ir-regola tiddikjara `scope: "connection"` u l-intenzjoni hija cooldown attwali mal-konnessjoni kollha flimkien ma' skip combo tal-istess talba (mhux biss tikketta informattiva), żid il-fornitur id ma `HONORS_RULE_LOCK_SCOPE_PROVIDERS` fl-istess fajl — dan huwa dak li jġib `isAgentrouterConnectionQuotaScope()` -style konsum `markAccountUnavailable()` (`src/sse/services/auth.ts`) u `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); mingħajru, `scope` xorta jgħaddi minn `fallbackResult.ruleScope` imma xejn ma jaġixxi fuqu.
3. Żid testijiet tal-unità li jirriflettu `tests/unit/upstream-status-restatement.test.ts` u `tests/unit/agentrouter-error-rules.test.ts` (inklużi l-gwardji mhux permanenti / mhux krediti eżawriti, u — jekk il-fornitur jeħtieġ il-lista ta’ permessi — test li jasserixxi `resolveRuleMatchBody()` jirritorna t-test sħiħ għal dak il-fornitur biss).

M'hemmx bżonn ta' bidliet għal `chatCore.ts`, `classifyError`, jew combo.

#### Serratura tal-bucketed tal-ħruġ (#10880)

Fornituri `EGRESS_BUCKETED_LOCK_PROVIDERS` (familja opencode) huma ttrattati bħala IP-bucketed upstream (il-livell ħieles opencode huwa IP-bucketed, mhux account-bucketed — ara #9611): status-429 ikklassifikat `quota_exhausted`** jew** `rate_limit_exceeded` jiksaħ kull konnessjoni allowlisted-family li l-aħħar ħruġ magħruf tagħha IP jaqbel mal-konnessjoni tfalli, qabel ir-rotazzjoni tista 'tipprovahom — tevita sejħiet upstream N-1 garantit-falluti (l-istess forma bħal #10460/#10525). `rate_limit_exceeded` huwa inkluż deliberatament: fuq il-mogħdija `markAccountUnavailable` ir-regoli speċifiċi għall-opencode qatt ma jaqblu (l-ebda headers/body mogħtija lil `checkFallbackError`, opencode mhux `FULL_TEXT_RULE_PROVIDERS`), għalhekk 429 li l-korp tiegħu jġorr it-test tal-abbonament-kwota ("limitu ta 'użu ta' kull xahar milħuq") huwa kklassifikat `quota_exhausted` mill-kwota-test fallback (`buildSubscriptionQuotaFallback`) qabel `accountFallback.ts` `status_429` cooldown ; regola qatt tintlaħaq — filwaqt li 429 mingħajr kwota ta’ test (limitazzjoni tar-rata sempliċi) tikklassifika permezz tar-regola `status_429` bħala `rate_limit_exceeded` u xorta tkessaħ il-familja IP. Għal fornitur elenkat permess, limitu tar-rata IP-bucketed huwa l-istess sinjal bħal kwota eżawrita. Limiti onesti:

- **L-aħjar sforz** : il-lock isolvi l-aħħar `egress_ip` magħrufa tal-konnessjoni minn `proxy_logs` (tieqa ta' 24 siegħa, sinkroniku, mingħajr cache). Cold cache (ħruġ IP qatt sondat) jew l-ebda ringiela → il-konnessjoni fin-nuqqas għadha mkessħa mill-fergħa (irreġistrata bħal-lum), biss l-ebda aħwa ma huwa msakkar.
- **Qatt terminali** : it-tkessiħ huwa tieqa tal-kwota li tiġġedded (`testStatus: "unavailable"`); stat permanenti qatt ma jiġi derivat minn sinjal fil-livell IP. konnessjonijiet `disableCooling` jaqbżu l-fergħa għal kollox.
- **Lock bidliet granularità għall-familja elenkat permess** : din hija bidla fl-ambitu, mhux biss ottimizzazzjoni tal-aħwa. opencode huwa fornitur `passthroughModels`, għalhekk qabel din il-fergħa 429 ipproduċa lockout għal kull MUDELL; issa jipproduċi konnessjoni cooldown — inkluż għal operatur li jmexxi konnessjoni waħda mingħajr ebda aħwa. Dik hija l-granularità li t-tabella tar-regoli tal-opencode diġà tiddikjara korretta (`scope: "connection"`, `providerErrorRules.ts`), qatt ma ġie onorat s'issa minħabba li l-opencode mhuwiex `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Il-fergħa tikteb it-tkessiħ tal-konnessjoni tfalli + `backoffLevel` innifsu, li tirrifletti l-fergħa tal-agentrouter b'ambitu ta 'konnessjoni, u tirritorna — il-blokk għal kull mudell u l-mogħdija ġenerika hawn taħt qatt ma jintlaħqu.
- **Combo inkluża** : bħall-fergħa agentrouter, l-ambitu deliberatament jinjora l- `persistUnavailableState`/`isCombo` downgrade a combo sejjieħ japplika għal 429. A lockout għal kull mudell mhix forma aktar dgħajfa ta 'dan l-ambitu, hija l-unità ħażina: ma tgħid xejn dwar l- IP eżawriti, sabiex il-combo rotazzjoni se jżomm ħruq wieħed garantit għal kull sejħa aħwa.
- **Sigurtà aħwa** : aħwa diġà terminali (banned/credits_exhausted) jew diġà fi cooldown itwal qatt ma jinkiteb fuqu.
- **Lista ta' permess esklussiva** : it-twessigħ `EGRESS_BUCKETED_LOCK_PROVIDERS` hija deċiżjoni espliċita tas-sid; ebda wiring ġeneriku (mudell #10334/#10419). Il-mistoqsija tal-aħwa torbot dik l-istess lista ta' permessi aktar milli tirrepetiha bħala SQL letterali, u għalhekk it-twessigħ jibqa' bidla f'linja waħda.
- **Ħruġ IP rotazzjoni, iż-żewġ direzzjonijiet** : it-tieqa tal-ħarsa (24h) hija ferm usa 'mill-cache tal-egress-IP TTL (5 min), għalhekk "l-aħħar IP magħruf" hija l-istorja, mhux l-istat attwali. Jekk il-prokura ta 'konnessjoni mdawwar fit-tieqa l-lock jista'** miss** IP ġenwinament kondiviż (iż- IP irreġistrat huwa dak il-ġdid, mhux eżawrit) — u b'mod simetriku jista'** kessaħ aħwa li minn dak iż-żmien idur** mill IP eżawriti. It-tieni każ jiswa lil dik l-aħwa tieqa waħda ta’ cooldown; it-tnejn huma aċċettati limiti ta 'l-aħjar sforz ta' tfittxija bbażata fuq l-istorja.
- **Spiża** : żewġ skans delimitati ta' `proxy_logs` (ffiltrati bit-tieqa permezz ta `idx_pl_timestamp`), biss bi frekwenza 429. L-ebda indiċi ġdid (migrazzjoni 134 YAGNI). Imkejla fuq kopja DB ' traffiku reali ta' daqs moderat; istanza ta' prestazzjoni għolja żżomm proporzjonalment aktar ringieli fl-istess tieqa.

---

## Karatteristiċi oħra ta 'Reżiljenza

- **22 strateġiji ta' rotta** (prijorità, peżata, round-robin, context-relay, fill-first, p2c, każwali, l-inqas użat, kost-ottimizzat, reset-aware, reset-window, expiry-first, headroom [AUTO-COMBO.md](../routing/AUTO-COMBO.md) quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline —, jevz)
- **Ir-rotot konxju mill-ġdid** (v3.8.0) — tipprijoritizza l-konnessjonijiet bil-ħin tar-reset tal-kwota.
- **Degradazzjoni tal-mod tal-isfond** — Risposti API `background: true` degradati biex jissinkronizzaw mat-twissija.
- **Sejbien tal-limitu tal-għodda dinamiku** — jagħti lura lill-fornituri meta jintlaqgħu l-limiti tal-għadd tal-għodda.
- **Fallback ta 'emerġenza** — kkontrollata minn `OMNIROUTE_EMERGENCY_FALLBACK`; l-operaturi jistgħu jegħlbuha mill-paġna tal-Bnadar tal-Karatteristiċi mingħajr ma jerġgħu jibdew. Miri Combo u sondi awtomatizzati (it-test tal-kont tad-dashboard, it-test combo live, valutazzjonijiet) qatt ma jeħduh, għalhekk test jirrapporta l-iżball tal-kont ittestjat stess.

---

## Meta OmniRoute nnifisha ma tistax tintlahaq

Is-circuit breaker tal-fornitur, it-tkessiħ tal-konnessjoni, u l-lockout tal-mudell kollha jimxu ġewwa l-gateway. Jekk il-klijent ma jistax jilħaq il-portal, ikollu żball ta 'konnessjoni. OmniRoute ma tistax tintercetta dak in-nuqqas. Il-klijent jiddeċiedi jekk jerġax jipprova u liema messaġġ juri.

OmniRoute jonqos malajr u ma jibgħat ebda fallback awtomatiku min-naħa tal-klijent. Jekk jintbagħtu talbiet direttament lil fornitur waqt li l-portal huwa mwaqqaf, jaqbeż il-baġits, il-politiki ewlenin, il-guardrails u r-reġistri tat-talbiet, u jħallas kont tal-fornitur tal-utent stess mingħajr avviż. Biex tuża klijent mingħajr OmniRoute, jaqilbu b'mod espliċitu:

- `omniroute config disconnect claude` (jew `codex`) tipponta lill-klijent lura lill-fornitur tiegħu stess. Jaħdem bil-portal waqfien: jeditja biss il-fajl tal-konfigurazzjoni tal-klijent u juża mill-ġdid il-backups `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (jew `codex`) tipponta lill-klijent lura lejn OmniRoute bis-settings salvati waqt li kien konness.

- `GET /api/health` jiċċekkja l-ħajja mingħajr awtentikazzjoni.
- `GET /api/health/ping` jiċċekkja r-rieda, inkluż jekk id-database tirrispondix.
- `GET /api/monitoring/health` jagħti lil dawk li jċemplu awtentikati ħarsa ġenerali aktar profonda tas-saħħa.
- `omniroute launch <tool>` sondi `/api/monitoring/health` qabel tibda l-klijent. Jista 'jibda gateway lokali awtomatikament. `--no-start`, gateway li ma jintlaħaqx jirriżulta `GatewayUnreachable` u kodiċi tal-ħruġ `69`.

Biex skonnettja klijent minn OmniRoute, segwi [Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Debugging

- Il-combo weighted jirrispondi `503 all_targets_cooling_down` (`Retry-After` issettjat, `diagnostics.excluded` jelenka kull target b'`model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → il-pool huwa kkonfigurat u konness, kull target huwa sempliċiment eskluż minn timer tar-reżiljenza; it-twissija `[COMBO] Weighted selection: every target excluded before dispatch — …` tissemma r-raġunijiet u s-sekondi li jifdal. `404 no_executable_targets` mill-istess combo tfisser li ma kien hemm l-ebda timer tar-reżiljenza involut (xejn x'inħaddem, jew kull kont falla l-probe tal-availabbiltà). Mibni f'`open-sse/services/combo/pinRecovery.ts` mill-esklużjonijiet miġburin f'`targetResolution.ts`.
- Il-keys kollha ta' provider jiġu skipjati → iċċekkja kemm l-istat tal-circuit breaker U kemm il-`rateLimitedUntil`/`testStatus` ta' kull konnessjoni.
- Provider eskluż b'mod permanenti wara t-tieqa tar-reset → kodiċi li jaqra l-`state` mhux ipproċessat minflok `getStatus()`/`canExecute()`.
- Key wieħed ifalli, l-oħrajn għandhom jaħdmu → ippreferi l-cooldown tal-konnessjoni fuq il-circuit breaker.
- Mudell wieħed biss ifalli → ippreferi l-lockout tal-mudell fuq il-cooldown tal-konnessjoni.
- L-istat għandu jirkupra waħdu iżda ma jagħmilx hekk → iċċekkja għal timestamp fil-futur + read path li jirrifreska stat skadut. L-istatusijiet permanenti jeħtieġu bidliet manwali.

---

## Indisponibbiltà tal-mudell ikkonfermata

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` huwa mitfi awtomatikament u jista' jiġi attivat mingħajr bidu mill-ġdid. Japplika għal konnessjonijiet OpenAI persistenti, b'ċavetta waħda u konnessjonijiet kompatibbli b'endpoint ta' chat-kompleti jew Rispons upstream verifikabbli. HTTP 404 espliċitu għandu jidentifika l-mudell eżatt mibgħut lill-upstream. Żewġ talbiet indipendenti fi żmien 24 siegħa jikkonfermaw l-assenza għal dik il-konnessjoni, reviżjoni, endpoint u mudell. Il-konferma tiskadi 30 jum wara t-tieni osservazzjoni. Tweġiba ta' suċċess aċċettata għall-istess ambitu tikklerjaha, u bidliet fil-kredenzjali jew fl-endpoint jagħtu lill-konnessjoni aġġornata reviżjoni ġdida. Is-sondi xorta jistgħu jiċċekkjaw il-mudell, u l-fallimenti tagħhom ma jikkontribwixxux għall-konferma.

Ir-rotot taqbeż il-miri kkonfermati u xorta jista 'jagħżel konnessjoni oħra jew mira combo. Jekk l-ebda mira ma tibqa’ eliġibbli minħabba assenza konfermata, iċ-chat dirett jirritorna `404 model_not_found`. L-iskadenza qatt ma tipprovdi `Retry-After` li jiffaċċja l-klijent. Il-viżibilità tal-katalogu u t-tkessiħ ordinarju huma ġestiti separatament.

## Runtime state — agent quick reference

> Tċaqlaq verbatim minn `AGENTS.md` → "Resilience Runtime State" (PR #12743) sabiex il-gwida tal-aġent tibqa' taħt il-baġit tal-kuntest ta' 40k. Hija l-vista kondensata, li tħares lejn l-aġent tat-taqsimiet ta 'hawn fuq; it-taqsimiet numerati jibqgħu r-referenza sħiħa.

OmniRoute għandha tliet mekkaniżmi ta’ falliment temporanju relatati iżda distinti. Żomm l-ambitu tagħhom separat meta tiddibaggja l-imġieba tar-rotot. Ara [d-dijagramma tar-reżiljenza bi 3 saffi](../diagrams/exported/resilience-3layers.svg) (sors: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) għal mappa f'daqqa t'għajn.

### Fornitur Circuit Breaker

**Ambitu** : fornitur sħiħ, eż. `glm`, `openai`, `anthropic`.

**Għan** : tieqaf tibgħat it-traffiku lil fornitur li qed ifalli ripetutament fil-livell upstream/service, sabiex fornitur wieħed mhux tajjeb għas-saħħa ma jnaqqasx kull talba.

**Implimentazzjoni** :

- Core class: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtime status API: `src/app/api/monitoring/health/route.ts`
- Shared wrappers: `open-sse/services/accountFallback.ts`
- Tabella tal-istat persistenti: `domain_circuit_breakers`

**l-Istati** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: traffiku normali huwa permess.
- `DEGRADED`: fallimenti — tal-banda ta' twissija bikrija qasmu l-limitu tad-degradazzjoni iżda għadu mhux il-limitu tal-interruttur; it-traffiku għadu jiċċirkola, dashboards juru t-twissija. Test ta' konnessjoni validu jew tieqa kwieta mingħajr ebda falliment ġdid jirritornaha għal `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` għandu t-tieqa).
- `OPEN`: il-fornitur huwa temporanjament imblukkat; dawk li jċemplu jiksbu rispons fornitur-ċirkwit-miftuħ jew kombo routing skips għal mira oħra.
- `HALF_OPEN`: il-timeout ta' reset ikun għadda; jippermetti talba għal sonda. Is-suċċess jagħlaq il-breaker, il-falliment jerġa’ jiftaħ.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). L-interruttur tal-fornitur kollu jaħdem fuq `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil  | tiddegrada fi | jiftaħ fi (`circuitBreakerThreshold`) | reset (`circuitBreakerReset`) |
| ------- | ------------: | ------------------------------------: | ----------------------------: |
| OAuth   |           `5` |                                   `8` |                         `60s` |
| API key |           `7` |                                  `12` |                         `30s` |

Profil `local` (`2` fallimenti / `15s`) jeżisti wkoll `PROVIDER_PROFILES`, iżda mhuwiex irbit fil-breaker: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) jaċċetta biss `oauth` jew `apikey`, u `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) jirritorna wieħed minn dawk it-tnejn (fornituri mhux reġistrati jiksbu `apikey`).

`PROVIDER_PROFILES` jiddefinixxi wkoll `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) u `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, fejn il-valuri lokali huma inerti għall-istess raġuni bħal hawn fuq:** tieqa gate tal-opt-in globali Fornitur Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, default off) — dħul fil-livell tal-fornitur `open-sse/services/providerCooldownTracker.ts` jgħodd biss bħala tkessiħ wara `providerFailureThreshold` fallimenti ġewwa `providerFailureWindowMs`, u mbagħad jiksaħ għal `providerCooldownMs`. Huma NOT il-limiti tal-breaker ħajjin — ma tixgħelhomx jistennew imġieba tal-breaker. Kull default huwa overridable permezz tal-vars `OMNIROUTE_PROVIDER_BREAKER_*` u `OMNIROUTE_CIRCUIT_BREAKER_*` env; it-tabella ta' referenza preċiża tar-runtime tgħix `docs/architecture/RESILIENCE_GUIDE.md`.

L-istatus ta' falliment fil-livell tal-fornitur biss għandu jxekkel l-interruttur tal-fornitur:

```ts
(408, 500, 502, 503, 504);
```

Tfixkilx l-interruttur tal-fornitur kollu għal żbalji account/key/model normali bħall-biċċa l-kbira tal-każijiet `401`, `403`, jew `429`. Dawk normalment jappartjenu għal cooldown tal-konnessjoni jew lockout tal-mudell. Fornitur ġeneriku ta' API-key `403` għandu jkun jista' jiġi rkuprat sakemm ma jkunx ikklassifikat bħala żball terminali provider/account.

Il-breaker juża irkupru għażżien, mhux timer fl-isfond. Meta `OPEN` jiskadi, jaqra bħal `getStatus()`, `canExecute()`, u `getRetryAfterMs()` jġedded l-istat għal `HALF_OPEN`, sabiex dashboards u bennejja kandidati combo ma jibqgħux jeskludu fornitur skadut għal dejjem.

### Tkessiħ tal-Konnessjoni

**Ambitu** : fornitur wiehed connection/account/key.

**Għan** : aqbeż temporanjament key/account ħażina waħda filwaqt li tippermetti konnessjonijiet oħra għall-istess fornitur biex ikompli jservi t-talbiet.

**Implimentazzjoni** :

- Write/update moghdija: `src/sse/services/auth.ts::markAccountUnavailable()`
- Kont selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Kalkolu tat-tkessiħ: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Settings: `src/lib/resilience/settings.ts`

Oqsma importanti dwar il-konnessjonijiet tal-fornitur:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Waqt l-għażla tal-kont, konnessjoni tinqabeż waqt li:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns huma wkoll għażżien: meta `rateLimitedUntil` huwa fil-passat, il-konnessjoni ssir eliġibbli mill-ġdid. Meta jintuża b'suċċess, `clearAccountError()` ineħħi `testStatus`, `rateLimitedUntil`, oqsma ta' żball, u `backoffLevel`.

Imġieba tat-tkessiħ tal-konnessjoni default:

- OAuth base cooldown: `5s`.
- Cooldown bażi API-key: `3s`.
- API-key `429` għandu jippreferi ħjiel upstream retry (`Retry-After`, reset headers, jew reset test parseable) meta disponibbli.
- Fallimenti ripetuti li jistgħu jiġu rkuprati jużaw backoff esponenzjali:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Il-gwardja tal-merħla kontra r-ragħad tipprevjeni fallimenti konkorrenti fuq l-istess konnessjoni milli jestendi ripetutament it-tkessiħ jew iż- `backoffLevel` inkrement doppju.

L-istati terminali mhumiex cooldowns. `banned`, `expired` (li jsir terminali biss wara N bounded tentattivi mill-ġdid permezz ta' `EXPIRED_RETRY_MAX`), u `credits_exhausted` huma maħsuba biex jibqgħu mhux disponibbli sakemm credentials/settings jinbidel jew operatur jerġa' jissettjahom. Tiktibx fuq l-istati terminali bi stat ta' cooldown temporanju.

### Mudell Lockout

**Ambitu** : provider + connection + model.

**Għan** : evita li tiddiżattiva konnessjoni sħiħa meta mudell wieħed biss ma jkunx disponibbli jew ikun limitat għal kwota għal dik il-konnessjoni.

Eżempji:

- Fornituri tal-kwota għal kull mudell li jirritornaw `429`.
- Fornituri lokali jirritornaw `404` għal mudell wieħed nieqes.
- Ħsarat tal-permess mode/model speċifiċi għall-fornitur bħal modi Grok magħżula.

Model lockout jgħix `open-sse/services/accountFallback.ts` u ħalli l-istess konnessjoni tkompli sservi mudelli oħra.

### Gwida ta' Debugging

- Jekk iċ-ċwievet kollha għal fornitur jinqabżu, spezzjona kemm l-istat tal-interruttur tal-fornitur kif ukoll `rateLimitedUntil`/`testStatus` ta' kull konnessjoni.
- Jekk fornitur jidher eskluż b'mod permanenti wara t-tieqa ta' reset, iċċekkja jekk il-kodiċi huwiex jaqra `state` mhux maħdum minflok ma tuża `getStatus()`/`canExecute()`.
- Jekk ċavetta tal-fornitur waħda tfalli iżda oħrajn għandhom jaħdmu, tippreferi tkessiħ tal-konnessjoni fuq interruttur tal-fornitur.
- Jekk mudell wieħed biss ifalli, tippreferi lockout tal-mudell fuq cooldown tal-konnessjoni.
- Jekk stat għandu jirkupra lilu nnifsu, għandu jkollu timeout timestamp/reset futur u mogħdija tal-qari li jġedded l-istat skadut. Status permanenti jeħtieġu kredenzjali manwali jew bidliet konfigurazzjoni.

---

## TLS Fingerprinting u Stealth

L-istealth speċifiku għall-provider (JA3/JA4, CCH, obfuskazzjoni) huwa dokumentat separatament — ara `docs/security/STEALTH_GUIDE.md` (git; mhux ikkompilat f'`/docs`).

---

## Ittestjar tar-reżiljenza (Fażi 8 · Blokk C)

Minbarra t-testijiet tal-unità għall-loġika tar-reżiljenza, tlieta testijiet jeżerċitaw ir-runtime taħt kundizzjonijiet reali ta' stress/falliment (kollha ta' integrazzjoni/nightly — l-ebda wieħed minnhom ma jimblokka l-PRs):

| Test             | X'inhu                                                                                                                                                                                 | Eżekuzzjoni                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos            | Nodu fake-upstream jinjetta latency/reset/timeout/503 reali; jivvalida li l-circuit breaker jiftaħ/jirkupra u li `checkFallbackError` jikklassifika l-503 bħala fallback rikuperabbli. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Tkabbir tal-heap | ~500 stream għal kull `createSSEStream` taħt `--expose-gc`; ifalli jekk il-heap jikber lil hinn mil-limitu massimu (protezzjoni OOM #3069).                                            | `npm run test:heap`                      |
| k6 soak          | Tagħbija sostnuta kontra `/api/monitoring/health`; limiti ta' p95/iżbalji.                                                                                                             | `k6 run tests/load/k6-soak.js` (nightly) |

Orrkestrat minn `.github/workflows/nightly-resilience.yml` (cron + dispatch). Fil-`test:integration` default, it-testijiet chaos u heap jinqabżu awtomatikament (mingħajr `RUN_CHAOS_INT`/`--expose-gc`).

---

## Ara wkoll

- [Gwida tal-Arkitettura](./ARCHITECTURE.md) — Arkitettura tas-sistema u dettalji interni
- [Gwida tal-Utent](../guides/USER_GUIDE.md) — Providers, combos, integrazzjoni tal-CLI
- [Magna Auto-Combo](../routing/AUTO-COMBO.md) — Skorjar b'16-il fattur, pakketti tal-modi
