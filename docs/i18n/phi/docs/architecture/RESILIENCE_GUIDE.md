# Resilience Guide (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ay may tatlong natatanging ngunit magkakaugnay na mekanismo ng resilience. Ang bawat isa ay may iba't ibang saklaw at layunin. Panatilihing hiwalay ang mga ito kapag nagde-debug ng gawi sa pagruruta.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Pinagmulan: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard precedence para sa resilience toggles.** Ang opt-in resilience ay nag-toggle ng seeded mula sa kapaligiran — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ang nagbibigay lang ng _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Nagpatuloy ang isang boolean sa `resilienceSettings` (Dashboard →** Mga Setting → Resilience** / `PATCH /api/resilience`, na nakaimbak sa `key_value`) ay nanalo sa halaga ng env: pinapanatili ng normalisasyon (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ang nakaimbak na boolean sa tuwing mayroon. Ang pagtatakda ng naturang env var sa `true` sa isang deployment kung saan na-save na ng dashboard `false` samakatuwid ay walang binabago — i-flip ang toggle in** Mga Setting → Resilience** (o i-clear ang nakaimbak na field) sa halip.

## 1. Tagapagbigay ng Circuit Breaker

**Saklaw:** buong provider (hal., `glm`, `openai`, `anthropic`).

**Layunin:** ihinto ang pagpapadala ng trapiko sa isang provider na paulit-ulit na nabigo sa antas upstream/service.

**Pagpapatupad:**

- Pangunahing klase: `src/shared/utils/circuitBreaker.ts`
- Mga kable: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- I-reset API: `POST /api/resilience/reset`
- Mga balot: `open-sse/services/accountFallback.ts`
- DB talahanayan: `domain_circuit_breakers`

**Estado:**

- `CLOSED` — pinapayagan ang normal na trapiko
- pinapayagan pa rin ang trapiko `DEGRADED` —, ngunit sinusubaybayan ang mga nakataas na pagkabigo ng provider; babalik sa `CLOSED` sa sapat na mga tagumpay, sa isang wastong pagsubok sa koneksyon, o pagkatapos ng pinakamahabang `OPEN` hold para sa huling uri ng pagkabigo ( `cooldownByKind` value nito, kung hindi `resetTimeout`, × `maxBackoffMultiplier`, kahit isang cooldown) nang walang bagong pagkabigo
- `OPEN` — provider pansamantalang hinarangan; Nilaktawan ito ng combo routing
- `HALF_OPEN` — reset timeout lumipas; pinapayagan ang kahilingan sa pagsisiyasat

**Mga nako-configure na default (`open-sse/config/constants.ts`, nakalantad sa Dashboard → Settings → Resilience):**

| Klase   | Nanghina sa | Nagbubukas sa | I-reset ang timeout |
| ------- | ----------- | ------------- | ------------------- |
| OAuth   | 5 kabiguan  | 8 pagkabigo   | 60s                 |
| API-key | 7 kabiguan  | 12 kabiguan   | 30s                 |

Kinokontrol ng `degradationThreshold` kapag pumasok ang isang provider `DEGRADED`; Kinokontrol ng `failureThreshold` kapag bumukas ito at nilaktawan. `PROVIDER_PROFILES.local` (2 pagkabigo / 15s) ay tinukoy sa `open-sse/config/constants.ts` ngunit** hindi pa naka-wire** : `getProviderCategory()` ay nagbabalik lamang `oauth` o `apikey`, kaya ginagamit ng mga lokal na provider ang OAuth o API-key na profile.

**Mga code ng biyahe:** tanging mga katayuan sa antas ng provider `[408, 500, 502, 503, 504]`. Mag NOT trip para sa mga error sa antas ng account (karamihan sa mga 401/403/429 — ay nabibilang sa cooldown o lockout).

**Tamad na pagbawi:** kapag nag-expire `OPEN`, `getStatus()`, `canExecute()`, `getRetryAfterMs()` refresh state to `HALF_OPEN`. Ang parehong nabasa (at ang susunod na kabiguan) ay nabubulok ng isang lipas na `DEGRADED` pabalik sa `CLOSED`. Walang background timer na kailangan.

---

### Mag-opt-in sa pandaigdigang Provider Cooldown (window gate)

Ang ikaapat,** mag-opt-in** layer (`PROVIDER_COOLDOWN_ENABLED`, default** off** ) nagpapanatili ng cross-request memory ng mga nabigong provider sa `open-sse/services/providerCooldownTracker.ts`, na kinonsulta ng combo target resolution kaya ang magkakasunod na combo request ay huminto sa muling paglalakad sa isang provider na nabigo lang. Pinarangalan ng mga entry sa antas ng provider ang `PROVIDER_PROFILES` window gate:

| Profile | mga biyahe pagkatapos (`providerFailureThreshold`) | sa loob (`providerFailureWindowMs`) | cool para kay (`providerCooldownMs`) |
| ------- | -------------------------------------------------: | ----------------------------------: | -----------------------------------: |
| OAuth   |                                               `10` |                             `15min` |                               `5min` |
| API key |                                               `15` |                             `30min` |                              `10min` |

Nasa ibaba ng threshold ang provider** hindi** itinuturing na paglamig; isang tagumpay ang naglilinis sa bintana. Ang mga entry sa antas ng koneksyon (`provider:connectionId`) ay pinapanatili sa halip ang exponential `minRetryCooldownMs → maxRetryCooldownMs` backoff. Mga override: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regression guard: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Cooldown ng Koneksyon

**Saklaw:** nag-iisang provider connection/account/key.

**Layunin:** laktawan ang isang masamang key habang ang ibang mga koneksyon para sa parehong provider ay patuloy na nagsisilbi.

**Pagpapatupad:**

- Markahang hindi magagamit: `src/sse/services/auth.ts::markAccountUnavailable()`
- Pinili: `getProviderCredentials*` sa parehong file
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Mga Setting: `src/lib/resilience/settings.ts`

**Mga field sa bawat koneksyon:**

- `rateLimitedUntil` — timestamp hanggang sa mag-expire ang cooldown
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponential backoff counter

**Mga default na cooldown:**

- OAuth base: 5s
- API-key base: 3s
- API-key 429: mas pinipili ang upstream `Retry-After` /reset headers/parseable reset text
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Pagkaantala sa muling pagsubok ng bawat provider.** Ang pahina ng detalye ng provider ay may a** Subukan muli ang pagkaantala** piliin (Auto, 15s hanggang 1h). Nakakatipid ito `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, hanggang `PATCH /api/resilience`). Kapag ang error sa rate-limit ay hindi nagdadala ng upstream retry hint, pinapalitan ng value na iyon ang scaled backoff para sa provider at ni-reset `backoffLevel` sa 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Pangunahin para sa isang error na limitado sa rate, una ang pinakamataas: pahiwatig sa upstream na muling subukan, pagkatapos ay `providerSpecificData.rotationOverrides.rateLimitResetSeconds` sa bawat koneksyon, pagkatapos ay ang pagkaantala sa muling pagsubok ng bawat provider, pagkatapos ay env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, pagkatapos ay ang naka-scale na backoff. Awtomatikong inaalis ang field. Naaapektuhan lamang nito ang dahilan ng limitasyon sa rate, hindi kailanman ang mga estado ng terminal.

**Panloob `Retry-After` ceiling bawat provider.** Ang isang opsyonal `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (integer, 1–2592000, `PATCH /api/resilience`, walang laman bilang default) ay nililimitahan ang isang NEW internal na paghihintay na nagmumula sa upstream `Retry-After` header: ang connection/model cooldown sa `checkFallbackError()`, ang internal na paghihintay na binabasa ng streaming at non-streaming na mga error path (`internalRetryAfterMs`), ang key-health pause at ang Codex rotation. Ito ay lumulutas sa epektibong profile bilang `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Mga Panuntunan:

- Ang mga paghihintay lamang na ginawa pagkatapos ma-save ang setting ay nililimitahan; Ang mga cooldown na nakaimbak na ay mawawalan ng bisa sa kanilang orihinal na oras.
- Gamit ang set ng kisame, mahigpit na binabasa `Retry-After` : positibong buong segundo o isang petsa HTTP sa hinaharap. `60junk`, `-1`, `0`, `1.5` at mga nag-expire na petsa ay itinatapon, at ang isang wastong `X-RateLimit-Reset` pagkatapos ay nalalapat pa rin sa orihinal na tagal nito (ito ay hindi kailanman nalimitahan).
- Ang mga tahasang cooldown ng panuntunan, ang pang-araw-araw (TPD), lingguhan at mga path ng quota ng session, body/`RetryInfo` na mga pahiwatig at ang synthetic na muling pagsasabi ng gateway ay nagpapanatili ng sarili nilang mga deadline.
- Ang `Retry-After` na ipinadala pabalik sa mga kliyente ay hindi nililimitahan ng setting na ito, mayroon man o walang value, sa mga error sa streaming at non-streaming: nananatili ito bilang upstream na ipinadala, napapailalim lamang sa `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Ang isang provider na walang halaga ay nagpapanatili sa dating gawi nang eksakto. Walang feature flag.

**Anti-kulog-herd guard:** pinipigilan ang mga kasabay na pagkabigo mula sa labis na pagpapahaba ng cooldown o dobleng pagtaas `backoffLevel`.

**Concurrency-limit 429s ay hindi umakyat sa backoff ladder.** Ang isang `429` na ang katawan ay nag-uulat ng isang concurrency limit ("masyadong maraming kasabay na mga kahilingan", "concurrency limit", "parallel request limit", GLM `并发数过高`) ay nangangahulugan na ang account ay malusog ngunit abala. ibinabalik ng `checkFallbackError()` ang dahilan `concurrency_limited`: mabigo sa susunod na koneksyon ngayon, palamig ang isang ito para sa isang nakapirming `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) o ang upstream na muling subukang pahiwatig, panatilihing hindi nagbabago `backoffLevel`, at itakda `skipProviderBreaker`. Panalo pa rin ang isang tahasang katawan ng quota, kaya ang katawan na tumutugma din sa pattern ng quota ay mananatiling hatol sa quota. Detection: `looksLikeConcurrencyLimit()` sa `src/shared/utils/classify429.ts`; hatol: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` ng breaker ) ay hindi nagbabago at nagbabasa pa rin `rate_limit` para sa mga katawan na ito.

**Hindi pinapalamig ng mga stall ng content ng stream ang account.** Kapag sumuko ang content-stall watchdog (`open-sse/utils/streamHandler.ts`) sa isang stream na hindi nagpadala ng modelong output sa oras, itinatala `markAccountUnavailable()` ang error sa koneksyon ngunit hindi nagtatakda ng cooldown: ang stall ay kabilang sa kahilingang iyon, kadalasan ay isang mahabang pagliko ng pangangatwiran na wala pang output. Maaaring mag-opt in muli ang mga operator gamit ang `resilienceSettings.streamStallCooldown.enabled` (default `false`).

**Opt-in latency signal para sa pagpili ng `p2c` account.** Itinatala ng bawat ipinadalang pagsubok ang oras-sa-unang-byte at kinalabasan nito sa bawat koneksyon (at bawat koneksyon + model) sa isang in-memory na rolling window: ang huling 20 sample sa loob ng 15 minuto (`open-sse/services/connectionLatencyTracker.ts`, naitala mula `safeLogEvents()` sa `src/sse/handlers/chatHelpers.ts`). Kapag `resilienceSettings.p2cLatency.weight` ay nasa itaas ng `0` (saklaw na 0-20, naka-off ang default `0` = ), `compareP2CConnections()` sa `src/sse/services/auth.ts` ay nagdaragdag ng hanggang `weight` na puntos sa bawat kandidato ng pares. Kalahati nito ay nagmumula sa latency bilang ratio sa mas mabilis na kandidato (dalawang beses nang mabagal ang buong kalahati) at kalahati mula sa rolling error rate. Ang termino ay nalalapat lamang kapag ang parehong kandidato ay may hindi bababa sa 3 sample, kaya ang mga bagong account ay hindi mapaparusahan, at ang kisame nito ay mananatiling mas mababa sa quota-block at quota-exhausted na mga parusa. Ang panuntunang iyon ay nangangahulugan na ang isang mabagal na account ay patuloy na nanalo ng mga ugnayan laban sa isang hindi pa nasusubukan, kaya ang hindi pa nasusubukan ay hindi nakakakuha ng mga unang sample nito. `p2cLatency.oneSidedFloorMs` (range 0-600000, default `0` = off) opts into a one-sided comparison: kapag isang kandidato lang ang may 3 sample, aabutin ang latency penalty kung ang average TTFB nito ay nasa itaas ng sahig, sinusukat laban sa sahig (dalawang beses na kinuha ng floor ang buong kalahati), kasama ang kalahati ng error-rate nito. Ang hindi pa nasubukang kandidato ay hindi kailanman mapaparusahan. Ito ay hindi nagdaragdag ng sarili nitong circuit: ang mga nabigong account ay pinangangasiwaan pa rin ng mga layer ng cooldown, lockout at breaker. Itakda ito ng `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, o `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` upang idagdag ang isang panig na palapag.

**I-restart ng mga reasoning frame ang content-stall na badyet.** Ang isang modelo ng pangangatwiran ay maaaring mag-isip ng ilang minuto bago ang unang nakikitang token nito: Claude ay nag-stream ng mga `thinking_delta` na frame na ang text ng pag-iisip ay maaaring walang laman, at ang Responses API ay nag-stream ng sunod-sunod na item sa pangangatwiran. Kinikilala ng `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ang mga frame na ito, at i-restart ng watchdog ang badyet nito sa bawat isa sa halip na kanselahin ang pagliko. Hindi pa rin ang mga ito ay output ng modelo, kaya ang isang pagliko na nagtatapos sa pangangatwiran lamang ay iniulat pa rin bilang walang laman, at ang isang pagliko na humihinto sa pangangatwiran at nagpapadala lamang ng mga tibok ng puso ay nagtutulak pa rin sa nagbabantay.

Ang mga binary `reasoningContentEvent` frame ng Kiro na may walang laman na lagda ay nagpapanatili sa aktibidad ng pangangatwiran na ito sa pamamagitan ng tagapagpatupad bilang isang walang laman `reasoning_content` delta. Hindi naipapasa ang lagda. Ang metadata, mga hindi kumpletong frame at mga walang laman na lagda ay hindi nagre-restart ng badyet ng nilalaman; nalalapat pa rin ang independent active-stream timeout at pagkansela ng kliyente (`open-sse/executors/kiro/reasoning.ts`).

**Mga estado ng terminal (NOT cooldowns):**

- `banned` — na itinakda ng banned-keyword / account-ban detection (tingnan ang [BAN_DETECTION](../security/BAN_DETECTION.md) ). Ang mga pagtanggi sa bawat kahilingan sa upstream (`request_rejected`, hal Anthropic OAuth 403 "Hindi pinapayagan ang kahilingan") ay hindi kailanman itinakda: binibilang ang mga ito sa bawat koneksyon at modelo at inaalis ang pag-ikot ng modelong iyon na may lumalagong cooldown na nilimitahan sa `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), o palamig ang koneksyon kapag walang modelong kilala — `open-sse/services/requestRejectedStreak.ts`
- `expired` (mga paglipat sa terminal pagkatapos ng bounded na muling subukan — `EXPIRED_RETRY_MAX = 3` na may exponential backoff — para makapag-self-heal ang mga transient OAuth error bago tuluyang ma-deactivate ang account)
- `credits_exhausted`

Magpapatuloy ang mga ito hanggang sa magbago ang mga kredensyal o i-reset ng operator ang mga ito. Huwag i-overwrite ang mga terminal state na may transient cooldown state.

**Tamad na pagbawi:** kapag lumipas na `rateLimitedUntil`, magiging kwalipikadong muli ang koneksyon. Sa matagumpay na paggamit, ki-clear ng `clearAccountError()` ang lahat ng field ng error.

### Pag-opt out sa paglamig ng bawat koneksyon (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ay nagpapanatili ng isang koneksyon na routable sa bawat lumilipas na pagkabigo. Ang error ay naitala pa rin (`lastError`, `errorCode`), ngunit:

- Ang patuloy na paglamig ay hindi nananatili: `buildMergedConnectionUpdate()` sa `src/lib/db/providers.ts` ay bumaba ng hinaharap `rateLimitedUntil`, isang lumilipas `testStatus` (`unavailable` / `rate_limited`) at `backoffLevel` sa pamamagitan ng `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), alinmang manunulat ang gumawa ng mga ito; `setConnectionRateLimitUntil()` ay isang no-op;
- ang pagpapagana sa bandila ay nag-aalis ng kung ano ang nagpapatuloy, at `clearCoolingForOptedOutConnections()` ay nagwawalis ng mga naturang hanay sa pagsisimula;
- model lockouts (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldowns, ang connection-scoped circuit breaker, ang combo per-connection cooldown tracker, ang account semaphore block at ang rate-limit manager's upstream ay naka-pause lahat ng read `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Ang terminal states (`banned`, `expired`, `credits_exhausted`, `deactivated`) ay inaalis pa rin ang koneksyon, at gayundin ang Claude na "block extra usage" spend guard (`lastErrorSource: "extra_usage"`), na isang patakaran ng operator sa halip na paglamig. Ang mga mekanismo sa buong provider (tagapagbigay ng circuit breaker, cooldown window ng provider) ay hindi naaapektuhan.

### Claude OAuth wall sa paggamit: lower-priority lane + session-limit reset

**Saklaw:** isang Claude subscription (OAuth) na koneksyon. Ang parehong mga tampok ay** mag-opt-in sa bawat koneksyon** (I-edit ang seksyong → Claude ng koneksyon → `lowPriorityMode` / `autoLimitReset` sa `providerSpecificData`, parehong naka-off ang default) at i-mirror ang `/low-priority` at `/limit-reset` command ng Claude Code(nakuha ang kontrata ng wire mula sa Claude Code 2.1.263).

**Pagpapatupad:**

- Pag-uuri ng tugon ng + ng makina ng estado: `open-sse/services/claudeLowPriority.ts`
- I-reset status/claim client: `open-sse/services/claudeLimitReset.ts`
- Executor hook (header injection + same-account retry): `open-sse/executors/base.ts::execute()`
- Pagtitiyaga sa pag-opt-in: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Trigger:** ang 5 oras na paggamit ng wall — a `429` na ang mga header ay may `anthropic-ratelimit-unified-status: rejected` at, kapag ang account ay karapat-dapat, `anthropic-ratelimit-unified-slow-offer: treatment`. Walang ipinadala bago ang unang pader na iyon 429; isang burst 429 na walang pinag-isang header ay dumadaan sa normal na cooldown path.

**Lower-priority lane** (`lowPriorityMode`):

- Sa dingding 429 tinatanggap ng tagapagpatupad ang alok at agad na muling sinubukan ang** pareho** account sa `anthropic-usage-limit: slow`; mananatiling aktibo ang lane hanggang sa inihayag na `anthropic-ratelimit-unified-reset` (+ 60s grace) at bawat kahilingan sa window na iyon ay nagdadala ng header. Ang naharang na 429 ay hindi umabot `handleChatCore`, kaya ang koneksyon ay** hindi** ilagay sa cooldown at hindi iniikot palayo.
- `anthropic-ratelimit-unified-slow-status` sa mga susunod na tugon: `active` / `not_needed` panatilihin ang lane; `slot_busy` (429) o isang `529` wait ang `anthropic-ratelimit-unified-slow-retry-after` ng server (default na 20s, clamp 5–600s, ± 30% jitter) at subukang muli, na nililimitahan ng `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp 1 min–6 h) — lampas sa dulo ng lane at isang 10 minutong re-cool-accept block. Ang paghihintay ay nililimitahan din ng kung ano ang natitira sa sariling upstream-start timeout ng kahilingan (`resolveFetchStartTimeout`, 10 min bilang default) minus 5 s margin: kung wala ang cap na iyon, ang 20-minutong default na max-wait ay matatapos sa kahilingan at ang tulog ay maa-abort sa kalagitnaan ng paghihintay, na lalabas ng `TimeoutError` sa halip na ang magandang `max_wait` na pagtatapos +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, isang 5h-window rollover, o `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (na nagtatapos dito bilang `extra_usage` sa anumang status, dahil sumasakop na ngayon sa dingding ang bayad na overage) tapusin ang lane; ang tugon ay dumadaloy sa normal na cooldown path. `budget_exhausted` ay naaalala hanggang sa inihayag na pag-reset ng badyet (≤ 8 araw).
- Gumagana ang wall check pagkatapos ng sariling 400-driven na intra-attempt retries ng executor (pag-edit ng konteksto, thinking/effort clamp, param auto-learn), kaya ang isang wall 429 na lumalabas lamang sa isa sa mga muling pagsubok na iyon ay naharang pa rin sa halip na maabot ang cooldown path.
- Nasa memorya ang estado sa bawat koneksyon (ang pag-restart ay nagkakahalaga ng isang karagdagang pader 429 upang muling tanggapin).

**Pag-reset ng limitasyon sa session** (`autoLimitReset`, sinubukan bago ang lane kapag pareho silang nasa):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` block; kapag `arm: "reset"` at `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` na may `{ "program": "juniper_tide" }` (organisasyon UUID mula sa `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → ang kahilingan ay muling sinubukan sa buong bilis (walang mabagal na header). `already_used` / `not_offered` memoise `next_available_at` (default isang linggo); anumang kabiguan ay aatras ng 15 minuto. Ang pag-reset ay isang beses sa isang linggo at binibilang pa rin sa lingguhang limitasyon.

Mga bantay ng regression: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Awtomatikong ilapat ang mga banked reset

**Saklaw:** Codex at Claude subscription (OAuth) na koneksyon.** Mag-opt-in** : naka-off ang setting `bankedResetAutoApply` at nasa `dry-run` mode bilang default (Mga Setting → AI → Auto-apply banked resets).

**Layunin:** gumastos ng mga naka-banked na pag-reset nang mag-isa kapag ang isang account ay tumama sa isang pader ng paggamit, sa halip na maghintay para sa isang operator na pindutin ang "Redeem" sa pahina ng Mga Limitasyon ng Provider.

| Uri ng kredito (`creditTypes`) | Ano ang natubos                                  | Kung saan ito tumatakbo                                                                 |
| ------------------------------ | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `codexCredits`                 | Codex i-reset ang mga kredito                    | trabaho sa background, tuwing 60 s                                                      |
| `claudeCredits`                | Claude banked grants (`GRANT` credits)           | trabaho sa background, tuwing 60 s                                                      |
| `claudeSessionReset`           | Claude lingguhang session-limit reset (sa itaas) | path ng kahilingan, sa pamamagitan ng parehong patakaran bilang toggle sa bawat account |

**Pagpapatupad:**

- Purong desisyon (isang panuntunang itinakda para sa parehong landas): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Trabaho sa background: `src/lib/services/bankedResetAutoApply.ts` (nagsimula sa `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, nakarehistro sa pamamagitan ng `setClaudeLimitResetPolicy()` sa `open-sse/services/claudeLimitReset.ts`
- History, caps at webhook: `src/lib/usage/bankedResetAudit.ts`
- History API: `GET /api/settings/banked-reset-auto/history?limit=50` (pamamahala ng auth)

**Order ng desisyon** (ang unang bagsak na panuntunan ay ang naitala na dahilan):

1. I-feature off, credit type off, o account out of scope (`accountScope` `all` / `selected` kasama ang per-account `connections` map).
2. Sa labas ng opsyonal UTC schedule (`startHourUtc` > `endHourUtc` crosses midnight).
3. Mga cap sa nakalipas na 24 na oras: `maxPerAccountPerDay` (1), `maxPerDay` (3), at `minSpacingMinutes` (30) sa pagitan ng alinmang dalawang redemption.
4. Trigger: isang naka-wall `session` o `weekly` window (basahin mula sa `getQuotaWindowStatus().reachedThreshold`, hindi `isAccountQuotaExhausted()`, na nag-uulat lang ng account sa bawat window na ginastos), o isang credit na mag-e-expire sa loob ng `expiringCreditHours` (24) sa isang account na gumamit ng hindi bababa sa `expiringCreditMinUsedPercent` (50).
5. Natural-reset guard: laktawan kapag ang naka-wall na 5-oras na window ay nag-reset sa loob ng `sessionResetGuardMinutes` (90), o ang naka-wall na lingguhang window sa loob ng `weeklyResetGuardHours` (12).
6. Lingguhang palapag: laktawan ang 5 oras na pag-reset kapag ang lingguhang natitira ay mas mababa sa `weeklyFloorPercent` (10).
7. `last-resort` mode: laktawan habang ang isa pang in-scope na account ng parehong provider ay may hindi bababa sa `poolHeadroomPercent` (10) na natitira sa parehong mga window. Na-bypass ito ng mga nag-trigger ng expiring-credit.
8. Nagre-record `dry-run` ng isang row at wala itong tinubos; `last-resort` at `eager` redeem.

Ang nawawalang data ng quota ay hindi kailanman nag-a-unlock ng isang redemption: isang hindi kilalang oras ng pag-reset o lingguhang paggamit ay lumalaktaw.

**Claude session reset:** kapag naka-off ang feature, o naka-off `claudeSessionReset`, ang per-account `autoLimitReset` toggle ay nagpapasya nang eksakto tulad ng dati. Sa parehong naka-on, pinapalitan ng feature ang mga toggle sa bawat account: ang isang nasa saklaw na account ay maaari lang mag-claim kapag pinayagan ito ng patakaran, at sa `dry-run` mode walang ginawang claim.

**Kaligtasan:** ang trabaho ay nagre-redeem ng hindi hihigit sa isang kredito sa bawat tik, nagpasya bago maglista ng mga kredito (ang isang nilaktawan na account ay hindi kailanman nakalista), gumagamit ng mga idempotency key `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, at i-back off ang isang account sa loob ng 1 h pagkatapos ng isang nabigong listahan o pagkuha. Ang bawat redemption, kabiguan at dry-run na desisyon ay isinulat sa `audit_log` (`action: "bankedReset.redeem"`, walang mga token o credit id); ang mga takip ay binibilang mula sa mga row na iyon, kaya nakaligtas ang mga ito sa pag-restart. Ang mga matagumpay na pagkuha ay pinapagana din ang `provider.reset_redeemed` webhook.

Mga bantay ng regression: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Affinity ng session (#7274)

**Saklaw:** isang session ng kliyente (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` header) na naka-pin sa isang koneksyon, para sa** anuman** provider.

**Layunin:** panatilihin ang isang multi-turn agent (Claude Code, aider, custom agents) sa parehong account sa lahat ng kahilingan, na binabawasan ang cross-account na pagkawala ng konteksto at paulit-ulit na cold-start 429s sa mga provider na may status ng bawat account na session.

**Pagpapatupad:**

- TTL resolution: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Mga bagong pin: `fill-first`, `priority` at `cost-optimized` pin ng bagong session sa unang karapat-dapat na account sa priority order (laktawan ang mga account sa kanilang concurrency cap), kaya ang mas mababang priyoridad ay mananatiling failover-only. Inilalagay ito ng `expiry-first` na may `expiryFirstOrder: "deadline"` sa account na unang nag-reset ng quota. Ang iba pang mga diskarte sa account, at `expiry-first` sa default `rate` order nito, i-pin ito sa pinakakaunting ginamit na account (`startsNewSessionsOnLru()`).
- Pagkuha ng header (generic, anumang provider): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Persisted pin table: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setting: `sessionAffinityTtlMs` (global TTL sa ms, hindi pinapagana `0` ) — `src/lib/db/settings.ts`. Pinalitan ng pangalan mula sa Codex-only `codexSessionAffinityTtlMs` sa pamamagitan ng migration `124_generic_session_affinity_ttl.sql`, na nagdadala sa anumang dating na-configure Codex TTL bilang bagong default.

Bago #7274, nag-hard-bailed `resolveSessionAffinityTtlMs()` sa `0` para sa bawat provider maliban `codex`, kaya walang epekto ang setting TTL (at ang mga header ng session) kahit saan pa kahit na provider-agnostic na ang mekanismo ng pag-pin at pagkuha ng header. Inalis ng pag-aayos ang maagang pagbabalik na iyon; pantay na nalalapat na ngayon ang TTL sa bawat provider kapag naitakda na sa buong mundo sa itaas ng `0`.

Ang tatlong session-affinity header ay hindi kailanman ipinapasa upstream — executors bumuo ng kanilang sariling upstream header mula sa simula sa halip na ipasa ang mga header ng kliyente, kaya ito ay mananatiling internal correlation id lamang.

### Failover pagkatapos ng binawi na kredensyal (`revokedCredentialFailover`)

**Saklaw:** isang kahilingan ng kliyente (bawat target ng isang kahilingan sa combo ay nagbabahagi nito). Mag-opt-in; absent o pinapanatili `any-account` ang default na failover.

**Layunin:** kapag ang isang account ay sumagot ng isang revocation-class na 401 (`token_invalidated`, `token_revoked`, isang tinanggihang refresh token, isang na-deactivate na account), ire-replay ng default na router ang kahilingan sa susunod na account. Para sa mga OAuth na upuan na nagbabahagi ng isang upstream na workspace (halimbawa, ilang ChatGPT Business/Team na upuan), na nagre-replay ng pag-uusap na nagsimula sa binawi na upuan sa isang upuan ng magkapatid sa parehong workspace. Maaaring limitahan o i-off ng mga operator na mas gustong lumabas ang 401 na failover na iyon.

- Setting: `revokedCredentialFailover: { mode, providers }` — `mode` ay `any-account` (default), `other-workspace` (laktawan ang mga account na may parehong `providerSpecificData.workspaceId`, ang value na Codex ay ipinapadala bilang `chatgpt-account-id`) o `none` (walang ibang account ng provider; nakukuha ng kliyente ang 401). Ino-override `providers` `mode` bawat provider id. Schema: `src/shared/validation/settingsSchemas.ts`; resolution: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Pagpapatupad: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classifier at request-scoped guard), naka-wire sa `handleSingleModelChat` sa `src/sse/handlers/chat.ts`. Ang isang combo na target na ang mga bloke ng bantay ay sinasagot nang lokal gamit ang `revoked_credential_failover_blocked`, isang code na saklaw ng kahilingan, kaya ang account na hindi nito na-dial ay hindi pinalamig.
- Ang in-request failover lang ang nagbabago. Ang binawi na account ay minarkahan pa rin ng `markAccountUnavailable` at ang landas ng pag-refresh gaya ng dati, at ang isang kahilingan sa ibang pagkakataon ay karaniwang iruruta. Ang mga account na walang workspace id ay hindi kailanman itinuturing bilang pagbabahagi ng isa; gamitin ang `none` kapag iyon ay masyadong permissive.

Regression guard: `tests/unit/revoked-credential-failover.test.ts`.

### Mga pagpapaupa ng eksklusibong pinamamahalaang koneksyon sa session

**Saklaw:** ang isang aktibong pinamamahalaang HTTP client/session ay nagmamay-ari ng isang karapat-dapat na koneksyon OmniRoute.

**Layunin:** magbigay ng matibay na eksklusibong pagmamay-ari ng koneksyon para sa mga kliyenteng nangangailangan ng mahigpit na bakod sa pagruruta sa mga kahilingan. Naiiba ito sa session affinity, na isang mahinang continuity preference: ang isang eksklusibong lease ay nagpapatuloy sa lifecycle state sa SQLite, nagpapatupad ng pandaigdigang pagiging aktibong may-ari at aktibong koneksyon, at tinatanggihan ang isang luma na henerasyon bago ang pagpapadala ng provider.

Ang feature ay opt-in sa bawat API key. Ang isang pinamamahalaang key ay dapat na may `lease:exclusive` scope at isang tahasang walang laman na listahan `allowedConnections`. Maaaring gamitin ng sinumang HTTP client ang lifecycle endpoint; walang pangalan ng kliyente, user-agent, provider, OAuth method, o modelo ang kailangan. Ang pag-upa ay nagmamay-ari ng isang koneksyon, hindi isang modelo, kaya ang isang pagbabago ng modelo ay nagpapanatili ng pagbubuklod habang ang koneksyon ay nananatiling karaniwang karapat-dapat. Ang normal na modelo, quota, kalusugan, cooldown, at mga panuntunan sa allowlist ay nananatiling may awtoridad at maaaring ilipat ang parehong henerasyon sa isa pang libreng karapat-dapat na koneksyon.

Ang lifecycle ay `POST /api/v1/session-leases` na may mga JSON action na `acquire`, `renew`, at `release`. Ang mga kahilingan sa pinamamahalaang hinuha ay nagpapakita ng opaque `X-OmniRoute-Lease-Owner` na halaga at eksaktong `X-OmniRoute-Lease-Generation`. Gumagamit ang may-ari `vlo_` na sinusundan ng 43 base64url character; tanging ang SHA-256 hash nito ang nakaimbak. Ang bawat huling dispatch fence ay nagbubuklod din sa napatotohanang API key ID at aktibong koneksyon na ID. Ang mga lease control header ay inaalis mula sa mga log, napanatili na mga snapshot ng kahilingan, at upstream na mga executor header.

Kung ang ordinaryong pagruruta ay may mga karapat-dapat na pinamamahalaang kandidato ngunit ang bawat libreng kandidato ay inookupahan ng isang dayuhang aktibong lease, ibinabalik ng OmniRoute HTTP `429`, lease-capacity-unavailable na code, isang waiting-for-capacity state, at isang bounded `Retry-After` na nagmula sa pinakamaagang nauugnay na expiry. Ang karaniwang walang laman na pagiging karapat-dapat ay hindi pagtatalo sa pag-arkila at pinapanatili ang umiiral na mga semantika ng error sa pagruruta.

Ang mga kaugnay na mekanismo ay nananatiling hiwalay:

- OAuth session occupancy ay proseso-lokal na soft distribution para sa mga OAuth account.
- Ang mga account semaphore ay nagbibigay ng mga permit sa kahilingan-kasabay at nagtatapos kapag nakumpleto ang isang kahilingan.
- Ang mga eksklusibong pinamamahalaang pag-upa ng session ay matibay na pagmamay-ari ng lifecycle na may henerasyong bakod.

---

## 3. Pagka-lockout ng Model

**Saklaw:** triple na provider + koneksyon + model.

**Saklaw ayon sa status:** tinutukoy ng status na nagdulot ng pagkabigo kung aling key ang susulatan ng lockout
sa (`resolveLockoutScope()` sa `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — signal ng quota o entitlement — ila-lock ang **pamilya ng quota**:
  para sa codex, ang buong saklaw na `codex` / `spark` (lahat ng model na
  `gpt-5*` ng koneksyon), at para sa ibang provider, `getQuotaScopedModelForProvider()`.
- Ila-lock ng `404` ang payak na model (`getModelLockKey()` ang nagpapaliit sa `not_found`).
- Anumang ibang status — mga pagkabigo sa transport/server na `5xx` at sariling
  synthesized na `502` ng OmniRoute mula sa quality validation — ang nagla-lock sa
  **eksaktong** tuple na provider/koneksyon/model lamang. Ang sirang stream sa isang
  model ay hindi ebidensiya tungkol sa quota ng account; bago ang panuntunang ito, isang
  walang-laman na response sa `codex/gpt-5.6-luna` ay nag-aalis sa bawat model na `gpt-5*`
  ng koneksyong iyon sa routing sa loob ng 2–30 minuto (lumalala sa bawat pag-ulit)
  habang hindi nagagalaw ang quota nito.
- Palaging mananaig ang tahasang opsyong `scope` ng tumatawag (ipinapasa ng Antigravity ang `"exact"`).

**Layunin:** maiwasang i-disable ang buong koneksyon kapag isang model lamang ang hindi available o limitado ang quota.

**Mga halimbawa:**

- Mga provider na may quota bawat model na nagbabalik ng 429
- Mga lokal na provider na nagbabalik ng 404 para sa isang nawawalang model
- Mga pagkabigo sa pahintulot na partikular sa provider para sa mode/model (hal., mga mode ng Grok)

**Implementasyon:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard ng mga Cooldown ng Model (v3.8.0)

UI: Mga Setting → Mga Cooldown ng Model (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Naglilista ng mga aktibong lockout kasama ang: provider, koneksyon, model, dahilan, expiresAt. Maaaring manu-manong muling paganahin ng mga operator ang isang model mula sa card.

**REST API:**

- `GET /api/resilience/model-cooldowns` — ilista ang mga aktibong lockout
- `DELETE /api/resilience/model-cooldowns` — manu-manong muling paganahin. Body: `{provider, connection, model}`. Auth: management.

### Tagapamahala ng Cooldown

UI: Monitoring → Tagapamahala ng Cooldown (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Isang page para sa bawat koneksyong wala sa routing dahil sa pansamantalang dahilan, sa halip na
buksan ang page ng bawat provider. Inililista nito ang mga cooldown ng koneksyon, mga lockout ng model at mga terminal
state, nililinis ang mga ito ayon sa koneksyon, para sa isang pinili, o para sa lahat ng koneksyon ng isang provider,
at ine-edit ang mga panuntunan ng cooldown na pinakadalas baguhin: `streamStallCooldown.enabled` at ang
base cooldown at maximum na bilang ng backoff step ng OAuth / API-key na `connectionCooldown` (sine-save sa pamamagitan ng
`PATCH /api/resilience`). Inililista ang mga terminal state (`banned`, `expired`, `credits_exhausted`) ngunit hindi kailanman
nililinis dito.

Ang card na **Mga panuntunan sa cooldown ng error** sa parehong page ang nag-e-edit sa mga panuntunan ng operator sa error
(`settings.providerErrorRules`) at sa mga default na catch-all ng bawat provider
(`settings.providerErrorDefaults`) sa pamamagitan ng `PATCH /api/settings` — tingnan ang "Mga panuntunang
idineklara ng operator" sa ilalim ng §7 para sa paraan ng pagtutugma ng mga ito. Ang mga tagal ay Default (walang tahasang cooldown), 30 minuto,
1 oras, 5 oras, 24 oras, o custom na 1 hanggang 43,200 minuto (30 araw).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — mga koneksyong may status, natitirang cooldown,
  antas ng backoff, huling uri ng error at mga lockout ng model (walang kredensyal)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` o
  `{all: true, provider?}`; nagbabalik ng `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Mga setting ng lockout UI + success-decay recovery (v3.8.23)

Ang lockout ng modelo ay napunta mula sa palaging naka-hardcode na gawi sa isang ganap na nako-configure, opt-in na feature na may sarili nitong card ng mga setting at isang self-healing recovery path.

**Card ng mga setting:** Mga Setting → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Ito ay** naiiba** mula sa read-only `ModelCooldownsCard` sa itaas (na _lists_ lamang ng mga aktibong lockout) — ang bagong card _configure ang mga parameter_. Ang mga default ay nakatira sa `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Setting                 | Default                          | Ibig sabihin                                                                     |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout ay** naka-off bilang default** .                   |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Mga upstream na status na binibilang bilang isang pagkabigo na saklaw ng modelo. |
| `baseCooldownMs`        | `120_000` (120 s)                | Paunang tagal ng lockout para sa unang pagkabigo.                                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Cap sa pinataas na cooldown.                                                     |
| `maxBackoffSteps`       | `10`                             | Max exponential-backoff na mga hakbang sa pagdami.                               |
| `useExponentialBackoff` | `true`                           | Kung ang mga paulit-ulit na pagkabigo ay magpapalaki ng cooldown nang husto.     |

Nagpapatuloy ang mga setting sa pamamagitan ng normal na tindahan ng mga setting at nagpapatunay sa pamamagitan ng schema ng mga setting ng resilience; ikinakapit ng card ang `baseCooldownMs`/`maxCooldownMs` (na may `maxCooldownMs ≥ baseCooldownMs`) at `maxBackoffSteps`.

**Pagbawi ng tagumpay-pagkabulok:** pagbawi ay** hindi** puro timer expired. Ang isang malusog na tugon ay nagpapababa sa hindi pagbibilang ng modelo upang ang isang modelo na na-recover sa kalagitnaan ng bintana ay huminto sa paglaki (at pag-alis) bago ang timer nito. Sa isang matagumpay na combo target, `open-sse/services/combo.ts` calls `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), which** kalahati** ang nakaimbak na `failureCount` (`Math.floor(failureCount / 2)`); kapag ito ay umabot sa `0` ang lockout entry ay ganap na tinanggal. Ang katapat na `recordModelLockoutFailure()` ay dinadagdagan ang bilang (at pinapataas ang cooldown) sa mga pagkabigo sa loob ng escalation window. Ang success-decay na ito ay karagdagan sa plain timer expiry — alinman sa path ay maaaring muling paganahin ang isang modelo.

### Cross-Key Model Cooldown (opt-in, naka-off bilang default)

**Saklaw:** provider + model, sa bawat connection/key ng provider na iyon.

**Layunin:** ihinto ang isang lumilipas na upstream outage mula sa pagpaparami sa laki ng key pool. Kapag maraming natatanging key ng isang provider ang sumagot sa parehong modelo na may lumilipas na error sa server, ang pag-ikot sa natitirang mga key ay masusunog lamang ang bawat pagtatangka sa parehong kabiguan. Sa sandaling makasakay ang bantay, pinapalamig nito ang modelo sa mga ALL key sa loob ng maikling panahon upang ang pagruruta ay umusad kaagad sa isang kapatid na modelo o target; ang ibang mga modelo sa parehong provider ay mananatiling karapat-dapat.

**Pagpapatupad:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), naitala mula sa `markAccountUnavailable()` sa `src/sse/services/auth.ts`, kinonsulta ng `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` sa `open-sse/services/accountFallback.ts`, at na-clear ng `clearModelLock()`, `decayModelFailureCount()` (malusog na tugon) at `clearAllModelLockouts()`. `scanTransientModelLock()` at ang combo cooldown helper ay inuuri ang dahilan `cross_key_model_cooldown` bilang lumilipas para sa maikling paghihintay ng muling pagsubok.

**Mga Invariant:**

- Naka-off maliban kung `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (default `false`).
- Mga biyahe lang pagkatapos >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (default `2`)** naiiba** `connectionId` s fail ang parehong `(provider, model)` na may qualifying status sa loob ng `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (default `120000`).
- Ang isang susi na paulit-ulit na nabigo ay hindi kailanman nagtutulak dito; nagre-reset ang window ng failure kapag nag-trip ang cooldown.
- `429` ay hindi kailanman binibilang, kahit na nakalista; mga transient 5xx code lang ang tinatanggap (default `502,503,504`).
- Ang tagal ng cooldown ay `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (default `45000`); ang expiry ay tamad at ang lipas na failures/entries ay pinuputol sa pagbasa at pagsulat, na may hangganan na mapa upang hindi ma-leak ng estado ang memorya.
- Opsyonal na filter ng provider: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (comma-separated canonical id, i-unset = lahat ng provider).

Regression guard: `tests/unit/cross-key-model-cooldown.test.ts`.

**Estado:** ginaganap ang mga lockout** nasa memorya** (bawat-proseso `Map` s ng `ModelLockoutEntry` na na-key ng `provider:connectionId:model`, eksaktong-saklaw na mga lock ng `provider:connectionId:exact:model`), hindi natuloy hanggang sa DB — na nawala ang mga ito sa pag-restart. Ang _setting_ ay nagpapatuloy; ang aktibong lockout _state_ ay ephemeral.

---

## 4. Quota-Share Concurrency Control (v3.8.36)

Ang mga subscription account (GLM, MiniMax, atbp.) ay kadalasang tumatanggap lamang ng ~ 1–3 sabay-sabay na kahilingan; paglampas doon ay nagti-trigger ng 429s at mga cooldown. Ito ay talamak sa ilalim** quota-share** (`qtSd/…`) combos, kung saan maraming API key ang nagbabahagi ng isang upstream na account. Pinipigilan ng tatlong layer na mabaha ang isang nakabahaging account.

### Bawat koneksyon na concurrency cap (`max_concurrent`)

Ang bawat koneksyon sa provider ay maaaring magdeklara ng `max_concurrent` ceiling (`provider_connections.max_concurrent`, itinakda sa connection modal / API / DB). Iwanan itong walang laman nang walang limitasyon. Ito ang solong knob na nagtutulak sa serialization layer sa ibaba — itakda ito sa totoong concurrency ng account (hal. GLM ~ 1, MiniMax ~ 2).

Sa isang combo na may nakaayos na diskarte, ang isang target na ang mga koneksyon ay nasa kanilang limitasyon ang lahat ay naipasa habang isa pang target ang maaaring maghatid ng kahilingan. Kapag walang koneksyon ang pangalan ng isang hakbang, pipili ang diskarte sa account ng provider sa mga koneksyon na mayroon pa ring slot. Kapag walang magagawa, o kapag may iisang target ang combo, naghihintay ng slot ang isang hakbang na walang pangalang koneksyon. Ang isang hakbang na nagpapangalan sa koneksyon nito, o na lumalawak ang diskarte sa isang target sa bawat koneksyon, ay hindi naghihintay maliban kung ang provider nito ay may sariling pila ng account: kapag ang bawat hakbang ay nilaktawan sa ganitong paraan, ang sagot ay `429 concurrency_limited`. Sa `queueDepth` sa itaas ng `0` sa combo, ang parehong uri ng hakbang ay naghihintay hanggang `queueTimeoutMs` para sa isang puwang bago magpatuloy ang combo.

### Mga cap ng concurrency bawat modelo (`modelConcurrency`)

Ang isang koneksyon ay maaari ring magdeklara ng eksaktong bawat modelo ng concurrency ceiling sa loob ng `rateLimitOverrides` map nito:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Itakda ito sa modal ng koneksyon (** Ino-override ng limitasyon sa rate → Mga cap ng concurrency bawat modelo** , isang `model=cap` bawat linya) o sa pamamagitan ng `PATCH /api/providers/[id]` na may parehong JSON na hugis. Mga pangunahing semantika:

- **Malawak na koneksyon kumpara sa partikular sa modelo:** `maxConcurrent` ay nananatiling nakabahaging kisame sa buong koneksyon. Kapag parehong nalalapat, ang parehong mga gate ay nakuha atomically sa parehong composite gate (`global → provider → account → model`); ang epektibong pag-uugali ay ang mas mahigpit na limitasyon.
- **Eksaktong modelo-key na tugma:** ang susi ay ang string ng modelo na ipinasa sa executor pagkatapos ng routing resolution — normally ang hubad upstream model id (`glm-5`), hindi isang client-side `provider/model` alias (`zai/glm-5` ay hindi tumutugma `glm-5`). Ang mga value ay positive-integer concurrent-request ceiling.
- **Lokal na pagpila, walang natuklasan:** ang mga labis na kahilingan ay lokal na nakapila sa mga umiiral nang queue/timeout semantics (mga error sa pagpasok `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` sa pag-type). OmniRoute ay hindi natutuklasan o naghihinuha ng upstream na patakaran — ipinapatupad nito ang eksaktong mga kisame na na-configure ng operator. Hindi kailanman dini-disable ng isang saturated model gate ang provider at hindi kailanman gumagawa ng permanenteng model lockout; nananatiling error backstop ang pag-uugali ng upstream 429/cooldown/fallback.
- **Bawat koneksyon, bawat proseso saklaw:** Ang mga takip ay bawat koneksyon sa database at hawak sa memorya, kaya ang dalawang koneksyon na muling gumagamit ng parehong upstream API key ay hindi nag-uugnay sa isa't isa.
- **Ang ibig sabihin ng hindi na-configure ay hindi nagbabago:** ang pag-alis sa mapa (o pag-iwan sa field ng dashboard na blangko) ay hindi nagdaragdag ng gate ng modelo. Halimbawang configuration nang hindi iginigiit ang anumang limitasyon sa unibersal na provider:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Bawat koneksyon sa pang-araw-araw na limitasyon ng kahilingan (`rpd`)

Nililimitahan ng `rateLimitOverrides.rpd` kung gaano karaming mga kahilingan sa chat ang ipinapadala ng koneksyon bawat araw. Itakda ito sa modal ng koneksyon (** Ino-override ng limitasyon sa rate → RPD** ) o sa pamamagitan ng API; `0` o isang blangkong field ay nangangahulugang walang takip:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **I-reset:** binibilang ng `rolling` (default) ang huling 24 na oras; Nagsisimula `fixed` ng bagong araw sa `rpdResetTime` (UTC, default `00:00`).
- **Bintana:** `rpdWindowHours` (1–24, default 24) ay nagpapaikli sa panahon na sakop ng cap. Ang pag-roll ay binibilang na maraming oras na ang nakalipas. Inayos ang pagbibilang ng mga window na ganoon ang haba mula sa `rpdResetTime` at magsisimula doon araw-araw: `5` mula sa `00:00` ay nagre-reset sa 05, 10, 15, 20 at 00 h.
- **Ano ang binibilang:** bawat pagsubok na makipag-chat na ibinibigay sa provider, mga nabigo at mga pagsubok sa modelo ng dashboard na kasama. Ang kahilingang tinatanggihan ng lokal na pila ay ibabalik ang puwang nito.
- **Sa takip:** ang koneksyon ay makakakuha ng `rate_limited_until` = sa susunod na pag-reset, at ang kahilingan ay mapupunta sa isa pang account o combo target. Nang walang natitira, nakakakuha ang kliyente ng error sa limitasyon sa rate. Ito ay isang lokal na pagtanggi: walang breaker failure, walang model lockout.
- **Pagbabago ng takip** itinaas ang pause na isinulat ng luma at pinapanatili ang bilang. Ang isang mas mahabang cooldown na itinakda ng provider ay hindi kailanman pinaikli o inaalis.
- **I-restart:** ang mga bilang ay pinananatili sa `key_value` (namespace `rpdCounters`), nakasulat sa loob ng 15 segundo at sa pagsara.

### serialization ng kahilingan sa pagbabahagi ng quota

Kapag ang isang quota-share dispatch ay nagta-target ng isang koneksyon na nagdedeklara ng isang positibong `max_concurrent`, sabay-sabay na mga kahilingan sa iyon** account** ay serialized sa pamamagitan ng per-connection semaphore (key `qsconn:<connectionId>`): labis na mga kahilingan** maghintay sa pila** sa halip na bahain ang account. Ito ay** mabibigo-bukas** — ang isang saturated queue o timeout ay nagpapatuloy nang walang slot sa halip na tanggihan ang isang dispatchable na kahilingan. I-toggle in** Mga Setting → Resilience → Quota-share per-connection concurrency** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, naka-on ang default). Kung walang `max_concurrent` cap ang pag-uugali ay hindi nagbabago.

> Ang quota-share routing gate (`selectQuotaShareTarget`, DRR + P2C) mismo ay fail-open at _deprioritize lang_ ang isang at-cap na koneksyon — na may single-connection pool na hindi nito maaaring ma-hard-limit, kaya ang semaphore na ito ang aktwal na naglalaman ng baha.

### Combo cooldown-aware na muling subukan

Para sa bawat diskarte ng combo maliban sa round-robin, fusion at pipeline (kapag naka-enable), naghihintay ang isang kahilingang magpapa-kristal sa isang 429 para sa isang SHORT transient cooldown at muling ipapadala sa halip na ibalik ang 429 — na sinasaklaw nito ang Gemini-class TPM/RPM windows (~ 60s retry-after) sa mga combo ng multi-modelo sa bawat target na combo, hal. Nililimitahan ng `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) sa** Mga Setting → Katatagan** ; itinakda ng `COMBO_COOLDOWN_WAIT_*` env vars ang mga default hanggang sa ma-save ang isang value doon. Hindi ito naghihintay sa `quota_exhausted` (naka-lock hanggang hatinggabi) o auth/not-found na dahilan. Sa set `comboTimeoutMs`, isang paghihintay na hindi matatapos bago magsimula ang deadline na iyon (#18998): ang combo ay sumasagot nang sabay-sabay kasama ang terminal na tugon nito sa halip na isang `COMBO_TIMEOUT` 504.

Ang target na naubos ang lock habang tumatanggi pa rin ang mas mabagal na target, kaya ang combo ay magsisimula ng dagdag na round nang sabay-sabay sa halip na maghintay ng mas mabagal. Ang dagdag na round ay hindi binibilang sa `maxAttempts`, ngunit ang mga tawag nito ay binibilang sa `maxGlobalAttempts`. Kung nabigo ito, ang susunod na paghihintay ay para sa mga target na naka-lock pa rin noong nagsimula ito, at ang paghihintay na iyon ay binibilang. Walang dagdag na round kapag walang paghihintay, o kapag `comboTimeoutMs` ay umalis ng mas kaunting oras kaysa sa huling round.

Ginagamit pa rin ng round-robin ang paghihintay na ito para sa isang native-Codex turn na naka-pin sa isang koneksyon.

Maaaring mag-opt out ang isang combo gamit ang `config.comboCooldownWaitEnabled: false`. Ang literal na `false` lang ang nagdi-disable sa mga nakabahaging combo na paghihintay na ito (post-dispatch cooldown at pre-dispatch circuit-open/model-lock waits) at ang kanilang wait-budget timeout-floor extension. Nawawala o pinapanatili `true` ang pandaigdigang patakaran; Hindi maaaring paganahin `true` ang paghihintay na may kapansanan sa buong mundo. Panalo pa rin ang tahasang `targetTimeoutMs`. Hindi binabago ng opt-out na ito ang hiwalay na native-Codex turn-pin pre-dispatch wait.

Ang parehong gate ay sumasaklaw sa pre-dispatch case (#16319): kapag ang bawat target ng isang combo ay nilaktawan bago ang anumang pagtatangka dahil ang modelo nito ay nakaupo sa isang maikling lumilipas na lockout, ang zero-attempt path ay naghihintay sa lock out sa ilalim ng parehong mga kisame at muling nagpapadala, sa halip na sumagot ng hint-less `503 ALL_TARGETS_SKIPPED`. Kapag hindi pinahihintulutan ang paghihintay (sa kisame, pagtatangka o badyet naubos, o ang feature ay naka-off), ang tugon sa terminal ay mag-a-upgrade sa `429 rate_limit_error` na nagdadala ng `retry_after` / `reset_at` mula sa pinakamaagang lumilipas na pag-expire ng lock; quota, auth at hindi nahanap na mga kandado ay nagpapanatili ng hint-less na 503.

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

## 5. Admission Control ng Request Queue (v3.8.49 · isyu #6593)

**Saklaw**: ang lokal na rate-limit queue na bawat provider+koneksyon (`open-sse/services/rateLimitManager.ts`, na nakabatay sa Bottleneck), isang layer sa ibaba ng tatlong mekanismo sa itaas.

**Ang `maxWaitMs` ang nagtatakda ng hangganan sa paghihintay sa queue; ang `executionMaxWaitMs` ang nagtatakda ng hangganan sa pagpapatupad.** Sinadyang hiwalay ang dalawa, at walang nagpapakain sa isa't isa.

Ang `resilienceSettings.requestQueue.maxWaitMs` ang **badyet sa paghihintay sa queue**: saklaw nito ang paghihintay para sa isang slot ng provider at pagkatapos ay ang pananatiling naka-QUEUE, at nalilinis ang timer nito sa mismong sandaling umalis ang job sa QUEUED at magsimulang magpatakbo (`rateLimitManager.ts`, `wrappedFn`). Ang isang request na lumampas dito ay hindi na aabot sa upstream. Default na 30000ms, mula sa `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` sa `src/lib/resilience/settings.ts` at nakapin ng `tests/unit/ratelimit-admission-control-6593.test.ts`, kaya ang pagbabago dito ay magpapapula sa test na iyon sa halip na pabayaang tahimik na maluma ang talatang ito.

Ang `resilienceSettings.requestQueue.executionMaxWaitMs` ang tinatanggap ng Bottleneck bilang `expiration` ng job, na nagsisimula lang ang timer nito matapos ang dispatch. Ito ay isang backstop para sa mga executor na walang sariling upstream timeout, at itinataas ito sa sariling fetch-start timeout ng executor kapag mas mahaba iyon, kaya hindi nito mapuputol ang isang malusog na in-flight na tugon. Default na 600000ms (10 min).

Ang pagpapasa ng badyet ng queue sa `expiration` ang dating pumapatay sa mga non-incremental na gateway habang nasa gitna ng paglipad — ayon sa disenyo, tumatakbo ang mga ito nang ilang minuto bago ang unang mga byte — at ito ang dahilan kung bakit ang isang expiration ay lumilitaw bilang `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) habang ang badyet ng queue ang may dalang queue-timeout na code. I-override ang alinman sa pamamagitan ng `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) o ng dashboard (**Mga Setting → Resilience**). Parehong naka-clamp sa 1ms–24h kapag na-normalize.

**Precedence, para sa dalawa:** ang env var ay nagbibigay lamang ng _default_. Ang isang halagang naka-persist sa `resilienceSettings.requestQueue` (dashboard / API patch, naka-imbak sa `key_value`) ang nananaig dito, at ang bawat-koneksyong `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ang nananaig roon. Kaya ang pag-set ng env var sa isang deployment na may naka-persist nang halaga ay walang binabago — i-clear o i-update na lang ang naka-persist na setting.

Ang pananatili sa queue ay may hangganang itinakda ng `maxWaitMs`; ang `maxQueueDepth` sa ibaba naman ang nagtatakda ng hangganan kung ilang caller ang maaaring naka-queue nang sabay-sabay.

**Mga retry na nakasaad sa body: pacing kontra lockout.** Ang isang 429 na body ay maaaring magbanggit ng sarili nitong paghihintay (Gemini `RetryInfo.retryDelay`, tekstong "retry after Ns"), na binabasa ng `updateFromResponseBody`. Ang paghihintay na umaayon sa `maxWaitMs` ng koneksyon ay pacing: inuubos ng limiter ang reservoir nito nang ganoon katagal at ang mga naka-queue na tawag ay nagdi-dispatch kapag ito ay napuno muli. Ang paghihintay na mas mahaba sa `maxWaitMs` ay hindi kayang pagtiisan ng queue — sumasagot ang Gemini sa isang naubos na pang-araw-araw na quota gamit ang `retryDelay: "86399s"`. Ang na-relay na `Retry-After` sa muling binuong 429 (#16528) ay nagpapalock na sa fallback engine ng model sa loob ng window na iyon, ngunit ang pag-pause rin sa limiter para dito ay magpapahinto pa rin sa anumang tawag na umaabot sa key nang maaga (halimbawa, matapos ang isang resilience reset) sa buong `maxWaitMs`. Kapag ang ganitong paghihintay ay nagmula sa isang typed na detalye ng Google `RetryInfo` (ang provenance na `google_rpc_retry_info`) at ang limiter ng key ay naka-scope na sa model (tingnan ang `getLimiterKey`), ang 429 ay nagiging model lockout na lang sa koneksyong iyon (`lockModelForLongBodyRetry` sa `open-sse/services/rateLimitManager/bodyRetryPause.ts`, may hangganang 24h), at ang limiter ay hinahayaang hindi naka-pause. Ang pagpili ng account ay lumalaktaw dahil sa lock na iyon sa pamamagitan ng `isModelLocked()`, at ganoon din ang combo pre-dispatch gate para sa mga target na nakapin sa koneksyon. Sa antigravity, na kung saan ang limiter ay bawat quota family, ang lock ay nasa eksaktong model, tulad ng iba nitong quota lock. Ang pangalang hiniling ng client ay nala-lock din kapag ang isang alias ay nag-resolve nito sa model na iyon, dahil ginagamit ng mga pagsusuring iyon ang hiniling na pangalan; ito ay naka-lock nang eksakto (`lockExactModel`), kaya ang isang alias na tumatawid sa isang antigravity quota family o isang codex scope ay hindi kailanman nagla-lock ng sarili nito. Ang isang pahiwatig na nasa prose, isang untyped na `retryDelay`, o isang limiter na pinagsasaluhan ng buong koneksyon ay nagpapanatili ng pause. Kapag ang limiter na kakabuo pa lang ng 429 path ay talagang nag-pause, ang isang caller na ang natitirang oras sa queue ay matatapos bago matapos ang pause ay agad na tinataboy gamit ang queue-timeout na code (`checkLimiterPause`) sa halip na hintaying lumipas ang oras na iyon; ang naitalang katapusan ay naka-angkla bago pa mabuo ang limiter, kung saan sinisimulan ng Bottleneck ang refresh clock nito, at anumang susunod na pagbabago sa reservoir ay nakakalimot dito. Sakop ng `tests/unit/rate-limit-long-body-retry-lockout.test.ts` at `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opt-in na admission cap (bago).** Ang `resilienceSettings.requestQueue.maxQueueDepth` ang nagtatakda ng hangganan kung ilang request ang maaaring naka-queue (hindi pa na-di-dispatch) para sa isang provider+koneksyon nang sabay. Kapag ang queue ay mayroon nang `maxQueueDepth` na request, ang isang bagong request ay agad na tinatanggihan (fast-reject) gamit ang isang typed na error na `code: "RATE_LIMIT_QUEUE_FULL"` **bago** pa man ito umabot sa `limiter.schedule()` — kaya mura ang pagtanggi at nangyayari ito bago ang anumang downstream na gawain sa prompt-compression / translation para sa request na iyon. Default na `0` = naka-disable, na pinapanatili ang kasalukuyang pag-uugali ng walang-hangganang queue; may hangganang 0–100000. I-override sa pamamagitan ng `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) o `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Ang admission check mismo ay isang purong function (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) kaya maaari itong i-unit-test nang walang tunay na Bottleneck limiter.

> Ang RFC na nagbukas ng #6593 ay nagpanukala rin ng flag na `bypassCompressionOnRateLimit`. Ang pipeline na `open-sse/services/compression/` ng repo na ito ay prompt/context compression sa papalabas na LLM request (`chatCore.ts`, sa paligid ng block na `resolveCompressionSettings`/`selectCompressionStrategy`), hindi HTTP response compression sa mga synthesized na 429 body — walang tumutugmang code path para sa isang literal na bypass flag. Ang prompt-compression step na iyon ay kasalukuyang tumatakbo _bago_ ang `withRateLimit()` sa request pipeline, kaya ang muling pag-aayos ng pagkakasunud-sunod upang laktawan ito sa isang queue-full rejection ay hiwalay at mas malaking pagbabago kaysa sa saklaw ng isyung ito; sinadyang **hindi** ito ipinatupad dito at iniiwan bilang follow-up kung sulit ang natitipid sa CPU laban sa panganib ng muling pag-aayos ng pagkakasunud-sunod.

### Auto-Enable Safety Net ng Rate-Limit at Proteksyon ng Koneksyon (`rateLimitProtection`)

**Safety net ng auto-enable** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, default na `true`):
Sa default, awtomatikong pinagagana ng OmniRoute ang proteksyon ng rate-limit queue para sa lahat ng aktibong API-key provider connection (`getProviderCategory(provider) === "apikey"`). Tinitiyak nito na ang mga papasok na request sa mga rate-sensitive na upstream API key ay nakapila at na-throttle sa pamamagitan ng Bottleneck sa halip na mag-burst patungo sa mga upstream 429 error. Maaaring i-override ang safety net sa pamamagitan ng environment variable na `RATE_LIMIT_AUTO_ENABLE` (ang `false`/`0`/`off` ay nagdi-disable, ang `true`/`1`/`on` ay nagpipilit na i-on), na may prayoridad kaysa sa naka-persist na setting ng dashboard (**Settings → Resilience** / `PATCH /api/resilience`).

**Semantika ng per-connection na `rateLimitProtection`:**
Ang per-connection na proteksyon ng rate-limit ay sinusubaybayan sa pamamagitan ng boolean field na `rateLimitProtection` sa mga provider connection (naka-persist bilang `rate_limit_protection` sa SQLite):

- **Explicit na naka-on (`rateLimitProtection === true`)**: Ang proteksyon ng rate-limit ay tahasang pinagana para sa koneksyong ito, anuman ang kategorya ng provider o kung naka-on man ang auto-enable safety net.
- **Explicit na naka-off (`rateLimitProtection === false`)**: Nagdi-disable ng explicit na proteksyon, ngunit **hindi** nag-a-opt-out ng isang aktibong API-key connection mula sa pandaigdigang auto-enable safety net. Sa `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), ang `false` at `undefined` ay magkatumbas: tanging ang `rateLimitProtection === true` ang itinuturing na explicit na override. Kung ang `rateLimitProtection` ay `false` (o hindi nakatakda), ang isang aktibong API-key connection ay tumutugma pa rin sa kondisyon ng auto-enable at nananatiling protektado ng rate-limit.
- **Walang per-connection na opt-out**: Kasalukuyang hindi maipapahayag ng operator na "ang iisang aktibong API-key connection na ito ay dapat tumakbo nang walang proteksyon ng rate-limit queue" habang pinananatiling aktibo ang auto-enable para sa iba. Upang ganap na patakbuhin ang mga API-key connection nang walang mga rate-limit queue, dapat i-off ang safety net nang pandaigdigan (`RATE_LIMIT_AUTO_ENABLE=false` o `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Mga sinusuportahang write path:**

- **`POST /api/rate-limits`**: Ang sinusuportahang management write path upang i-toggle ang `rateLimitProtection` para sa isang koneksyon (`{ connectionId: string, enabled: boolean }`). Ang pagtawag dito na may `enabled: true` ay nagpapagana ng explicit na proteksyon; ang pagtawag dito na may `enabled: false` ay nag-aalis ng explicit na proteksyon (bagaman ang mga aktibong API-key connection ay nananatiling saklaw ng pandaigdigang safety net kung naka-on ang auto-enable).
- **`PUT /api/providers/[id]`**: Sadyang **hindi** tumatanggap o nagpa-flip ng `rateLimitProtection` (#11278). Ang pag-update ng metadata ng provider connection sa pamamagitan ng `PUT /api/providers/[id]` ay hindi kailanman magbabago sa naka-persist na estado ng proteksyon ng rate-limit.

---

## 6. Slow-stream throughput watchdog (#9709)

Nakikita ng opsyonal `resilienceSettings.streamRecovery.throughputWatchdog` guard ang isang upstream na nagpapadala pa rin ng mga chunks ngunit gumagawa ng katulong na output na mas mababa sa naka-configure na rate ng useful-output. Ito ay sadyang naiiba sa idle timeout: ang mga tibok ng puso at metadata ay hindi nire-reset ang alinman sa timer at hindi binibilang bilang pag-unlad. Naiiba din ito sa deadline ng hard attempt (#9153), na nananatiling ganap na safety ceiling anuman ang kalidad ng output.

Ang asong tagapagbantay ay nangangailangan ng panahon ng pag-init na sinusundan ng isang kumpletong rolling window bago ito ma-abort. Binibilang nito ang mga text delta mula sa Mga Pagkumpleto ng Chat at Mga Tugon API na mga kaganapan sa output (isang konserbatibong UTF-8 byte na proxy), binabalewala ang paggamit-lamang at walang laman na mga kaganapan, at sinuspinde ang paghuhusga habang lumilipad ang mga kaganapan sa tool-call o pangangatwiran. Ito ay hindi pinagana bilang default at maaaring paganahin sa `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (na ang halaga ng env ay nagbubunga lamang ng default — na panalo ang isang naka-save `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean; tingnan ang env-vs-dashboard precedence note sa tuktok ng gabay na ito); ang window, warm-up, minimum rate, at minimum na masusukat na output ay nililimitahan ng normal na layer ng normalization ng mga setting ng resilience.

Kapag pinagana, ang isang watchdog abort ay ilalapat lamang sa aktibong upstream na pagtatangka. Bago ang anumang mga byte na nakikita ng kliyente, maaaring muling buksan ng kasalukuyang parehong-account na daanan sa pagbawi ang pagsubok. Pagkatapos gumawa, ang stream ay hindi kailanman bulag na replay; tanging ang kasalukuyang ligtas na mid-stream continuation contract lang ang makakapagtahi ng suffix. Ang finalization ay nananatiling single-shot, kaya ang paggamit ng accounting at semaphore release ay hindi nadoble.

---

## 7. Muling Pagpapahayag ng Status ng Upstream (maling quota errors)

**Saklaw:** isang upstream gateway na nag-uulat ng pansamantalang pagkaubos ng quota gamit ang maling HTTP status.

**Layunin:** itama ang mapanlinlang na status BAGO ang classification, upang makita ng mga downstream consumer (fallback engine, combo aggregation, at response na ipinapadala sa client) ang tunay na retryable na katangian ng failure.

May ilang gateway na nagsesenyas ng PANSAMANTALANG pagkaubos ng quota gamit ang HTTP
status na hindi maaaring i-retry. Nagbabalik ang `agentrouter.org` ng `403` (kung minsan ay `400`) na may Chinese body
(`用户额度不足` / `额度不足`) sa halip na karaniwang `429`. Itinuturing ng mga client gaya ng Claude
Code na permanente ang `403` at ina-abort ang session, at kung walang correction,
uuriin ito ng fallback engine bilang `AUTH_ERROR` sa halip na isang quota
event.

**Implementation:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — isang per-provider na listahan ng mga panuntunan (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), itinugma sa pamamagitan ng `applyStatusRestatement()`.
- Call site: ang `providerFailure:` block sa `open-sse/handlers/chatCore.ts`
  (bandang line 3654), kaagad matapos i-parse ng `parseUpstreamError()` ang isang upstream
  response na may error HTTP status (`!providerResponse.ok`), at bago tumakbo ang anumang
  classification, upang makita ng bawat downstream consumer ang itinamang status. Ang mga error
  na naka-embed sa loob ng `200` SSE stream ay dumadaan sa hiwalay at
  mas huling stream-parsing path at **hindi** saklaw ng hook na ito sa kasalukuyan —
  isang kilalang limitasyon na hindi pa kailangan para sa misstatus ng agentrouter
  (na lumilitaw bilang error HTTP status).
- Retry eligibility: kabilang ang `429` sa `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), kaya ang isang restated error
  ay may tunay na retry window sa halip na lumitaw bilang patay na `403`.
- Ang synthetic na `60s` na `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  ay ang sinasabi lamang ng restated response sa **client**; hindi ito mismo
  ang internal cooldown/lockout duration ng connection — hiwalay itong pinamamahalaan
  ng mekanismong aktuwal na humahawak sa restated error
  (Connection Cooldown na may lumalaking backoff, §2, base na `3s` para sa mga API-key
  provider; o Model Lockout, §3, para sa mga provider na may per-model-quota gaya ng
  agentrouter). Maaaring maging eligible ang router na mag-retry sa loob nang mas maaga
  kaysa sa 60s window na ipinapaalam nito sa client — sinadya itong karagdagang palugit,
  hindi bug.

Ang mga permanent error (ang `无权访问模型` ng agentrouter — walang access sa modelong ito) ay
HINDI KAILANMAN nire-restate: bina-veto ng `excludeMarkers` ang rule kahit tumama ang
`textMarkers`, kaya nananatili ang orihinal na status ng error at walang anumang
magre-retry rito nang walang hanggan. Ang tumutugmang provider classification rule
(`agentrouter-model-access-denied` sa `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, at may idineklarang `6h` na base cooldown) ay
sinusuri ng `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_bago_ ang generic na apikey-category na `FORBIDDEN` early-return, na may gate na
`honorsRuleLockScope(provider)` (#10334 — kasalukuyang eksklusibo sa agentrouter sa pamamagitan ng
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist sa
`providerErrorRules.ts`). Dumadaloy ang idineklarang 6h cooldown ng rule bilang
`fallbackResult.baseCooldownMs`, ngunit ipinapasok pa rin ito sa dati nang
per-model-quota lockout path (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, na hindi binago ng #10334 maliban sa pinagmumulan ng
cooldown): ibinababa ito hanggang sa `mlSettings.maxCooldownMs` ng operator
(default na `1_800_000ms` / 30min), gaya ng lahat ng iba pang model lockout, at ang
_naka-persist na lockout reason_ ay nananatiling dati nang hardcoded na `"forbidden"`,
hindi ang `"auth_error"` ng rule — ang tagal lamang ng cooldown ang pinararangalan
end-to-end, hindi ang reason string. Nananatiling aktibo ang connection mismo;
hindi naaapektuhan ang mga sibling model sa parehong connection.

Ang mga restated quota error (`额度不足`) ay umaabot sa isang provider rule sa production
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, walang sariling idineklarang cooldown — ginagamit ang scaled backoff default ng persistence layer).
Mula #10334, ang `scope` sa `ProviderErrorRuleMatch` AY ginagamit end-to-end, ngunit
para lamang sa mga provider na nasa `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist
(`providerErrorRules.ts` — sa kasalukuyan ay `"agentrouter"` lamang, na may gate sa pamamagitan ng
`honorsRuleLockScope()`). Para sa lahat ng iba pang provider, nananatiling
impormasyonal ang `scope`, eksakto gaya noong bago ang #10334.
Inilalabas ng `checkFallbackError` ang scope ng tumugmang rule bilang
`fallbackResult.ruleScope`; ang `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ang shared guard na kumukumpirmang tunay na ligtas
gamitin ang `ruleScope` bilang signal na sumasaklaw sa buong connection at
kusang makakabawi (scope na `"connection"`, reason na `quota_exhausted`, hindi kailanman
`permanent`, at hindi kailanman `creditsExhausted` — depensa laban sa posibleng
future rule na magtutugma ng scope na `"connection"` sa permanent account state). Dalawang consumer ang tumatawag dito:

- **Pagtitiyaga** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): sa halip na mahulog sa passthrough-provider** bawat modelo** lockout branch (agentrouter is `passthroughModels: true` → `hasPerModelQuota()` returns `true`), nalalapat ito ng** pansamantalang paglamig ng koneksyon** — `testStatus: "unavailable"` + `rateLimitedUntil`, hindi kailanman isang terminal status (`credits_exhausted`/`banned`/`expired`) — kaya ang koneksyon ay nagre-recover sa sarili kapag nawala ang cooldown sa halip na mangailangan ng manual na pag-reset ng kredensyal. Nilaktawan para sa mga koneksyon sa `disableCooling: true` (#2997): nilaktawan din ng pag-opt-out na iyon ang lockout ng bawat modelo, upang manatiling routable ang koneksyon (tingnan ang "Pag-opt out sa paglamig ng bawat koneksyon" sa ibaba).
- **Parehong kahilingan na combo routing** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): minarkahan ng parehong guard ang koneksyon sa in-memory `exhaustedConnections` set, na naka-key `${provider}:${connectionId}`. Nilalaktawan lang nito ang natitirang SAME-REQUEST na target na _sarili na rin ang nagdadala ng eksaktong `connectionId`_ sa sarili nitong target na object (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` bago ang `exhaustedConnections` lookup) — isang plain model-list combo, kung saan ang magkapatid na target ay walang dalang naka-pin na `connectionId` ng kanilang sarili at isa lang ang naresolba sa bawat pag-dispatch ng `X-OmniRoute-Selected-Connection-Id` na iyon na hindi kailanman tumutugma. Para sa karaniwang kaso na iyon, ang tunay na proteksyon laban sa natitirang paa na muling gumamit ng katatapos lang na account ay NOT itong Itakda — ito ay ang persistence layer sa itaas (ang `rateLimitedUntil` ng koneksyon ay nasa hinaharap na ngayon) na sinamahan ng parehong guard na pinipigilan `transientRateLimitedProviders` para sa pagkabigo (tingnan ang "Dalawang yugto na disenyo" at ang komento ng code sa `isAgentrouterConnectionQuotaScope` na `allowRateLimitedConnection` na iyon sa `combo.ts` na walang marka sa `targetExhaustion.ts`'): force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT ay pumapasok para sa natitirang mga binti ng provider, kaya ang credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) ay normal na pinarangalan at ang natitirang binti ay maaaring pumili ng ibang, karapat-dapat pa ring agentrouter na koneksyon o nabigo nang walang mga kredensyal na magagamit — hindi nito pinipilit ang branch nito pabalik sa koneksyon na ito.

### Disenyong may dalawang yugto: muling pagsasaad ng status, pagkatapos ay klasipikasyon

Ang muling pagsasaad ng status (`upstreamStatusRestatement.ts`) at ang mga panuntunan sa
klasipikasyon ng provider (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ay magkahiwalay na registry na parehong gumagamit ng provider id
at mga text marker bilang key, ngunit tumatakbo sa magkakaibang lugar at may magkakaibang
layunin: nire-rewrite ng restatement ang HTTP status nang maaga sa `chatCore.ts`;
pinipili naman ng mga classification rule ang fallback na `reason` at inaayos ang `scope`
(`model` / `provider` / `connection`) sa loob ng `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Nakikita lamang ng mga classification rule ang buong **text** ng error (kinakailangan upang
tumugma sa mga body marker tulad ng `额度不足`) para sa mga provider na nakalista sa
`FULL_TEXT_RULE_PROVIDERS` allowlist sa `providerErrorRules.ts` — sa kasalukuyan,
`"agentrouter"` lamang. Para sa bawat iba pang **built-in catalog** provider, ipinapasa ng
`checkFallbackError` sa `getProviderErrorRuleMatch` ang structured error lamang
(`{code, type}`), na sapat para sa mga panuntunang batay sa header/status/code ngunit hindi
nakakakita ng mga marker mula sa body text. Ang helper na `resolveRuleMatchBody()` ang
nagsasagawa ng pagpiling ito: buong text ng error para sa mga provider na nasa allowlist,
at structured error para sa iba pa. Ang pagdaragdag ng isang **built-in** provider sa
`FULL_TEXT_RULE_PROVIDERS` ay isang tahasang per-provider opt-in — umiiral ito upang manatiling
eksaktong pareho sa byte level ang default path para sa bawat provider na wala sa listahan.

Ang `scope` ng isang rule (`model` / `provider` / `connection`) ay hiwalay na opt-in mula sa
`FULL_TEXT_RULE_PROVIDERS`: inilalantad lamang ito ng `checkFallbackError` bilang
`fallbackResult.ruleScope`, at iginagalang lamang ito ng mga downstream consumer bilang
higit pa sa isang label na nagbibigay-impormasyon, para sa mga provider na nasa
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist sa parehong file (kinokontrol sa pamamagitan ng
`honorsRuleLockScope()` — sa kasalukuyan, `"agentrouter"` lamang). Tingnan ang "Mga error sa
quota na muling isininaad" sa itaas para sa aktuwal na ginagawa ng isang `scope: "connection"`
match kapag nasa allowlist na iyon ang isang provider.

**#11104 — nilalampasan ng mga panuntunang idineklara ng operator ang parehong allowlist.**
Maaaring magdeklara ang isang operator ng per-provider rule sa runtime sa pamamagitan ng
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) nang hindi
ine-edit ang file na ito. Ang pag-gate sa isang operator rule sa likod ng
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — mga allowlist na nilalayong
protektahan ang **default** na gawi ng mga built-in catalog rule — ay gagawing walang epekto
ang settings mechanism para sa bawat provider maliban sa mga nakalista na roon, dahil ang
pagdeklara ng rule ay tahasan nang opt-in ng operator. Parehong sinusuri muna ng
`resolveRuleMatchBody()` at `honorsRuleLockScope()` ang `hasOperatorRuleForProvider()`:
ang provider na may operator rule ay nakakakuha ng raw error text at iginagalang ang
idineklarang `scope`, kahit lumitaw man ito sa alinman sa dalawang allowlist.

**Mga panuntunang idineklara ng operator** (`OperatorProviderErrorRule`): bawat rule ay may
opsyonal na `status` at opsyonal na `match` (isang payak, case-insensitive na substring ng
error text, hindi kailanman isang RegExp, kaya hindi ito maaaring magdulot ng ReDoS), at dapat
magtakda ng kahit isa sa dalawa. Kapag parehong itinakda, AND ang kondisyon ng mga ito;
ang iniwang field ay tumutugma sa anuman, kaya ang `{match: "insufficient_quota"}` ay
tumutugma sa anumang status na may dalang code na iyon. Nauuna ang unang tumutugmang rule.
Tumatanggap ang `cooldownMs` ng hanggang 30 araw; hanggang 50 rule lamang sa kabuuan.

**Mga default na sumasaklaw sa lahat** (`settings.providerErrorDefaults`, opt-in, itinatakda sa pamamagitan ng
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
kung saan ang `cooldownMs` ay mula 1 minuto hanggang 30 araw. Nalalapat ang isang default
lamang kapag walang tumugmang operator rule at walang tumugmang built-in catalog rule, at
para lamang sa mga error na 402, 403, 408, 429 at 5xx. Ang mga error na may hugis ng
request (400, 404, 409, 413, 422) at ang mga simpleng 401 ay nananatili sa sarili nilang
handling. Kapag walang tahasang `reason`, kinukuha ang reason mula sa status, gaya ng
ginagawa ng `classifyError`. Ang pagdeklara ng default ay itinuturing na operator rule para sa
`hasOperatorRuleForProvider()`, kaya iginagalang ang `scope` nito (default na
`"connection"`). Ang epektibong cooldown ng isang default ay ang mas matagal sa
`cooldownMs` nito at sa sariling retry hint ng provider (`Retry-After`,
`x-ratelimit-reset` o reset hint sa body, ang parehong hint na iginagalang ng engine kapag
naka-on ang setting na "use upstream retry hints" ng connection-cooldown),
kaya maaaring pahabain ng default ang maikling upstream hint ngunit hindi nito kailanman
paiikliin ang isang aktuwal na reset. Pinananatili ng tahasang operator rule ang eksaktong
`cooldownMs` nito. Hindi nilalampasan ng rule o default ang mga guard ng
connection-cooldown sa `markAccountUnavailable`: hindi kailanman paiikliin ang aktibo at
mas mahabang cooldown, at hindi kailanman mapapalitan ang terminal status. Ang mga built-in
text detector na nauunang tumakbo sa `checkFallbackError` (naubos na credits, daily quota,
na-deactivate na account) ay nananatiling may priyoridad para sa sarili nilang mga parirala.

**Nabatid na puwang — hindi kailanman kinokonsulta ang `providerRuleRegistry` para sa HTTP 400.**
Ang sangay na `BAD_REQUEST` ng `checkFallbackError` ay ganap na nag-uuri sa status 400
gamit ang sarili nitong mga pattern array (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, at iba pa sa `accountFallback.ts`) at nagbabalik bago
maabot ang sangay na `configuredRule`/`getProviderErrorRuleMatch` sa itaas.
Ang isang built-in catalog rule (o operator rule) na may `status: 400` ay wastong
syntactically valid ngunit hindi kailanman gagana. Walang kasalukuyang rule na nagta-target
sa 400, kaya walang naaapektuhan sa production — ngunit kailangang baguhin muna ang
sangay na ito para sa isang 400 rule sa hinaharap. Mas malaking pagbabago ito kaysa sa
pagdaragdag ng rule (muli nitong inuuri ang 400 para sa bawat provider na umaasa na sa
gawi ng pattern-array) at wala ito sa saklaw ng pagdaragdag ng rule para sa isang provider
lamang.

### Pagdaragdag ng bagong gateway na nagkakamali sa quota

1. Magrehistro ng isang rule array sa `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Panatilihing partikular sa provider ang
   `textMarkers`; huwag kailanman gumamit muli ng mga generic na pariralang Ingles na
   sumasalungat sa `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opsyonal na magrehistro ng mga classification rule sa
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) upang piliin ang tamang
   saklaw ng lock (`connection` para sa quota ng buong account, `model` para sa mga error
   na partikular sa modelo). Nagkakabisa lamang ang hakbang na ito sa production para sa
   mga provider na nangangailangan ng buong error text ng kanilang mga rule (mga body
   marker): idagdag ang provider id sa `FULL_TEXT_RULE_PROVIDERS` sa parehong file —
   kung hindi, ang `checkFallbackError` ay magpapasa lamang sa rule ng structured
   `{code, type}` na error at hindi kailanman tutugma ang isang body-text rule sa live
   traffic. Ang mga rule na tumutugma lamang sa `status`/`headers` (gaya ng mga rule ng
   Opencode o Minimax) ay hindi nangangailangan ng opt-in na ito. Hiwalay dito, kung
   nagdedeklara ang rule ng `scope: "connection"` at ang layunin ay isang aktuwal na
   connection-wide cooldown kasama ang same-request combo skip (hindi lamang isang
   impormasyonal na label), idagdag ang provider id sa
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` sa parehong file — ito ang kumokontrol sa
   paggamit na gaya ng `isAgentrouterConnectionQuotaScope()` sa `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) at `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); kung wala ito, dumadaloy pa rin ang
   `scope` sa `fallbackResult.ruleScope` ngunit walang kikilos dito.
3. Magdagdag ng mga unit test na tumutulad sa
   `tests/unit/upstream-status-restatement.test.ts`
   at `tests/unit/agentrouter-error-rules.test.ts` (kabilang ang mga guard na
   not-permanent / not-creditsExhausted, at — kung kailangan ng provider ang allowlist —
   isang test na nagpapatunay na ang `resolveRuleMatchBody()` ay nagbabalik ng buong text
   para lamang sa provider na iyon).

Walang kinakailangang pagbabago sa `chatCore.ts`, `classifyError`, o combo.

#### Egress-bucketed lock (#10880)

Ang mga provider sa `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode family) ay itinuturing bilang IP-bucketed upstream (ang opencode free tier ay IP-bucketed, hindi account-bucketed — see #9611): isang status-429 classified `quota_exhausted`** o** Pinapalamig `rate_limit_exceeded` ang bawat koneksyon na pinapahintulutan ng pamilya na ang huling kilalang lumabas IP ay tumutugma sa nabigong koneksyon, bago ang pag-ikot ay maaaring subukan ang mga ito — iniiwasan N-1 na garantisadong-nabigong upstream na mga tawag (parehong hugis ng #10460/#10525). Sinasadyang isinama ang `rate_limit_exceeded` : sa `markAccountUnavailable` path ang mga panuntunang tukoy sa opencode ay hindi kailanman tumutugma (walang headers/body na ipinasa sa `checkFallbackError`, opencode hindi sa `FULL_TEXT_RULE_PROVIDERS`), kaya ang isang 429 na ang katawan ay nagdadala ng subscription-quota na text ("naabot na ang buwanang limitasyon sa paggamit") ay inuri `quota_exhausted` ng quota-text fallback (`buildSubscriptionQuotaFallback`; , ang `accountFallback.ts` ay naabot kailanman bago naabot ang `status_429` — habang ang isang quota-text-free na 429 (plain rate limiting) ay nag-uuri sa pamamagitan ng `status_429` rule bilang `rate_limit_exceeded` at pinapalamig pa rin ang IP na pamilya. Para sa isang pinapahintulutang provider, ang limitasyon sa rate ng IP-bucketed ay kapareho ng signal sa naubos na quota. Mga tapat na limitasyon:

- **Pinakamahusay na pagsisikap** : nireresolba ng lock ang huling alam na `egress_ip` ng koneksyon mula sa `proxy_logs` (24h window, kasabay, walang cache). Cold cache (egress IP never probed) or no row → the failing connection is still cooled by the branch (recorded like today), wala lang kapatid ang naka-lock.
- **Huwag kailanman terminal** : ang cooldown ay isang renewing quota window (`testStatus: "unavailable"`); ang isang permanenteng estado ay hindi kailanman nakukuha mula sa isang IP-level na signal. Ang mga koneksyon `disableCooling` ay ganap na laktawan ang sangay.
- **Mga pagbabago sa granularity ng lock para sa pinapahintulutang pamilya** : ito ay isang pagbabago sa saklaw, hindi lamang isang kapatid na pag-optimize. Ang opencode ay isang `passthroughModels` provider, kaya bago ang sangay na ito ay gumawa ang isang 429 ng per-MODEL lockout; ito ngayon ay gumagawa ng isang koneksyon cooldown — kabilang ang para sa isang operator na nagpapatakbo ng isang solong koneksyon na walang kapatid sa lahat. Iyon ang granularity na idineklara na ng opencode rule table na tama (`scope: "connection"`, `providerErrorRules.ts`), hindi kailanman pinarangalan sa ngayon dahil ang opencode ay wala sa `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Isinulat ng sangay ang mismong cooldown + `backoffLevel` ng nabigong koneksyon, na sinasalamin ang sangay na nasasakupan ng koneksyon na agentrouter, at ibinabalik ng — ang per-modelo na bloke at ang generic na landas sa ibaba ay hindi kailanman naabot.
- **Kasama ang combo** : tulad ng sangay ng agentrouter, sadyang binabalewala ng saklaw ang `persistUnavailableState`/`isCombo` na i-downgrade ang isang combo caller na nalalapat sa isang 429. Ang per-model lockout ay hindi isang mas mahinang anyo ng saklaw na ito, ito ay maling unit: wala itong sinasabi tungkol sa naubos na IP, kaya ang combo rotation ay patuloy na magsunog ng isang garantisadong-nabigong tawag sa bawat kapatid.
- **Kaligtasan ng magkapatid** : Ang isang kapatid na naka-terminal na (banned/credits_exhausted) o nasa mas mahabang cooldown ay hindi kailanman ma-overwrite.
- **Eksklusibong allowlist** : Ang pagpapalawak ng `EGRESS_BUCKETED_LOCK_PROVIDERS` ay isang tahasang desisyon ng may-ari; walang generic na mga kable (pattern #10334/#10419). Ang query ng magkakapatid ay nagbubuklod sa parehong allowlist na iyon sa halip na ulitin ito bilang SQL literal, kaya ang pagpapalawak nito ay nananatiling isang pagbabago sa isang linya.
- **Pag-ikot ng egress IP, parehong direksyon** : ang lookup window (24h) ay mas malawak kaysa sa egress-IP cache TTL (5 min), kaya ang "huling kilalang IP" ay kasaysayan, hindi kasalukuyang estado. Kung ang proxy ng isang koneksyon ay umikot sa loob ng window ang lock ay maaaring** miss** isang tunay na ibinahaging IP (ang naitala na IP ay ang bago, hindi pa naubos) — at maaaring simetriko ito** cool ang isang kapatid na mula noon ay umikot palayo** mula sa pagod na IP. Ang pangalawang kaso ay nagkakahalaga ng kapatid na iyon ng isang cooldown window; pareho ang tinatanggap na mga limitasyon sa pinakamahusay na pagsisikap ng isang paghahanap na batay sa kasaysayan.
- **Gastos** : dalawang bounded scan ng `proxy_logs` (window-filter sa pamamagitan ng `idx_pl_timestamp`), sa 429 frequency lang. Walang bagong index (migration 134 YAGNI). Sinusukat sa isang real-traffic DB na kopya ng katamtamang laki; ang isang high-throughput na instance ay nagtataglay ng proporsyonal na higit pang mga row sa parehong window.

---

## Iba pang Mga Tampok ng Resilience

- **22 mga diskarte sa pagruruta** (priyoridad, weighted, round-robin, context-relay, fill-first, p2c, random, hindi gaanong ginagamit, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion) — see, [AUTO-COMBO.md](../routing/AUTO-COMBO.md), pipeline
- **I-reset ang-aware na pagruruta** (v3.8.0) priyoridad ng — ang mga koneksyon ayon sa oras ng pag-reset ng quota.
- **Pagkasira ng background mode** — isang Responses API na kahilingan na dumaan sa Mga Pagkumpleto ng Chat ay nawawala `background: true` at nakumpleto nang sabay-sabay, na may babala sa log. Hindi pa ito sinusuportahan ng mga provider na direktang gumagamit ng Responses API : tingnan [ang Pag-troubleshoot](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamic na tool limit detection** aatrasado — sa mga provider kapag tumama ang mga limitasyon sa bilang ng tool.
- **Emergency fallback** — kontrolado ng `OMNIROUTE_EMERGENCY_FALLBACK`; maaaring i-override ito ng mga operator mula sa page ng Mga Flag ng Tampok nang walang pag-restart. Ang mga combo target at automated na probe (ang pagsubok sa dashboard account, ang combo live na pagsubok, mga pagtatasa) ay hindi kailanman kumukuha nito, kaya ang isang pagsubok ay nag-uulat ng sariling error ng nasubok na account.

---

## Kapag OmniRoute mismo ay hindi maabot

Ang circuit breaker ng provider, cooldown ng koneksyon, at lockout ng modelo ay tumatakbo lahat sa loob ng gateway. Kung hindi maabot ng kliyente ang gateway, nakakakuha ito ng error sa koneksyon. hindi maharang OmniRoute ang kabiguan na iyon. Nagpasya ang kliyente kung susubukang muli at kung anong mensahe ang ipapakita.

Mabilis na nabigo OmniRoute at hindi nagpapadala ng awtomatikong pagbabalik sa panig ng kliyente. Ang pagpapadala ng mga kahilingan nang diretso sa isang provider habang naka-down ang gateway ay laktawan ang mga badyet, pangunahing patakaran, guardrail at mga log ng kahilingan, at sisingilin ang sariling provider account ng user nang walang abiso. Upang gumamit ng isang kliyente na walang OmniRoute, tahasang ilipat ito:

- itinuturo ng `omniroute config disconnect claude` (o `codex`) ang kliyente pabalik sa sarili nitong provider. Gumagana ito nang tumigil ang gateway: ini-edit lang nito ang configuration file ng kliyente at muling ginagamit ang mga backup sa `<DATA_DIR>/backups/<tool>/`.
- itinuturo ng `omniroute config reconnect claude` (o `codex`) ang kliyente pabalik sa OmniRoute kasama ang mga setting na naka-save habang nakakonekta ito.

- sinusuri ng `GET /api/health` ang kasiglahan nang walang pagpapatunay.
- sinusuri ng `GET /api/health/ping` ang kahandaan, kabilang ang kung tumugon ang database.
- Binibigyan ng `GET /api/monitoring/health` ang mga authenticated na tumatawag ng mas malalim na pangkalahatang-ideya sa kalusugan.
- sinusuri ng `omniroute launch <tool>` `/api/monitoring/health` bago simulan ang kliyente. Maaari itong awtomatikong magsimula ng isang lokal na gateway. Sa `--no-start`, ang hindi maabot na gateway ay nagreresulta sa `GatewayUnreachable` at exit code `69`.

Upang idiskonekta ang isang client mula sa OmniRoute, sundin [ang Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Pag-debug

- Ang weighted combo ay sumasagot ng `503 all_targets_cooling_down` (nakatakda ang `Retry-After`, inililista ng `diagnostics.excluded` ang bawat target na may `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → naka-configure at nakakonekta ang pool, ang bawat target ay na-exclude lamang ng isang resilience timer; ang babalang `[COMBO] Weighted selection: every target excluded before dispatch — …` ang nagpapangalan ng mga dahilan at natitirang segundo. Ang `404 no_executable_targets` mula sa parehong combo ay nangangahulugang walang resilience timer na kasangkot (walang mapapatakbo, o bawat account ay nabigo sa availability probe). Ginawa sa `open-sse/services/combo/pinRecovery.ts` mula sa mga exclusion na nakolekta sa `targetResolution.ts`.
- Ang lahat ng key para sa isang provider ay na-skip → suriin kapwa ang estado ng circuit breaker AT ang `rateLimitedUntil`/`testStatus` ng bawat koneksyon.
- Ang provider ay permanenteng na-exclude pagkatapos ng reset window → may code na nagbabasa ng raw `state` sa halip na `getStatus()`/`canExecute()`.
- Isang key ang nabigo, dapat gumagana ang iba → mas piliin ang connection cooldown kaysa circuit breaker.
- Isang model lang ang nabigo → mas piliin ang model lockout kaysa connection cooldown.
- Ang estado ay dapat kusang bumabawi ngunit hindi → suriin kung may future timestamp + read path na nagre-refresh ng nag-expire na estado. Ang mga permanenteng estado ay nangangailangan ng manu-manong pagbabago.

---

## Kumpirmadong hindi available ang modelo

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ay naka-off bilang default at maaaring paganahin nang walang pag-restart. Nalalapat ito sa mga persisted, single-key OpenAI na koneksyon at mga katugmang koneksyon na may nabe-verify na upstream chat-completion o Responses endpoint. Dapat tukuyin ng isang tahasang HTTP 404 ang eksaktong modelong ipinadala sa upstream. Dalawang independiyenteng kahilingan sa loob ng 24 na oras ang nagkukumpirma ng kawalan para sa koneksyon, rebisyon, endpoint at modelong iyon. Mag-e-expire ang kumpirmasyon 30 araw pagkatapos ng pangalawang pagmamasid. Ang isang matagumpay na tugon na tinanggap para sa parehong saklaw ay nililinis ito, at ang mga pagbabago sa kredensyal o endpoint ay nagbibigay sa na-update na koneksyon ng isang bagong rebisyon. Maaari pa ring suriin ng mga probe ang modelo, at ang kanilang mga pagkabigo ay hindi nakakatulong sa pagkumpirma.

Nilalaktawan ng pagruruta ang mga nakumpirmang target at maaari pa ring pumili ng isa pang koneksyon o combo target. Kung walang target na nananatiling karapat-dapat dahil sa kumpirmadong kawalan, direktang chat ang magbabalik `404 model_not_found`. Ang pag-expire ay hindi kailanman nagbibigay ng `Retry-After` na nakaharap sa kliyente. Hiwalay na pinamamahalaan ang visibility ng catalog at mga ordinaryong cooldown.

<a id="runtime-state--agent-quick-reference"></a>

## Mabilis na sanggunian ng ahente — ng estado ng runtime

> Inilipat ang verbatim mula `AGENTS.md` → "Resilience Runtime State" (PR #12743) upang ang gabay ng ahente ay mananatili sa ilalim ng 40k na badyet ng konteksto. Ito ay ang condensed, agent-facing view ng mga seksyon sa itaas; ang mga may bilang na seksyon ay nananatiling buong sanggunian.

OmniRoute ay may tatlong magkakaugnay ngunit natatanging mekanismo ng pansamantalang pagkabigo. Panatilihing hiwalay ang kanilang saklaw kapag nagde-debug ng gawi sa pagruruta. Tingnan ang [3-layer na resilience diagram](../diagrams/exported/resilience-3layers.svg) (source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) para sa isang at-a-glance na mapa.

### Tagapagbigay ng Circuit Breaker

**Saklaw** : buong provider, hal `glm`, `openai`, `anthropic`.

**Layunin** : ihinto ang pagpapadala ng trapiko sa isang provider na paulit-ulit na nabigo sa antas upstream/service, kaya hindi pinapabagal ng isang hindi malusog na provider ang bawat kahilingan.

**Pagpapatupad** :

- Pangunahing klase: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Katayuan ng runtime API: `src/app/api/monitoring/health/route.ts`
- Mga nakabahaging wrapper: `open-sse/services/accountFallback.ts`
- Persisted state table: `domain_circuit_breakers`

**Estado** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: pinapayagan ang normal na trapiko.
- `DEGRADED`: ang mga pagkabigo — band ng maagang babala ay lumampas sa threshold ng degradasyon ngunit hindi pa sa breaker threshold; dumadaloy pa rin ang trapiko, ipinapakita ng mga dashboard ang babala. Ang isang wastong pagsubok sa koneksyon o isang tahimik na window na walang bagong pagkabigo ay ibabalik ito sa `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ang may window).
- `OPEN`: pansamantalang naka-block ang provider; ang mga tumatawag ay nakakakuha ng provider-circuit-open na tugon o combo routing na lumaktaw sa isa pang target.
- `HALF_OPEN`: reset timeout ay lumipas na; payagan ang isang kahilingan sa pagsisiyasat. Isinasara ng tagumpay ang breaker, binubuksan muli ito ng kabiguan.

**Mga Default** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, natupok sa pamamagitan ng `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` sa `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` sa `src/sse/handlers/chatHelpers.ts`). Ang breaker ng buong provider ay tumatakbo sa `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profile | nagpapababa sa | bubukas sa (`circuitBreakerThreshold`) | i-reset (`circuitBreakerReset`) |
| ------- | -------------: | -------------------------------------: | ------------------------------: |
| OAuth   |            `5` |                                    `8` |                           `60s` |
| API key |            `7` |                                   `12` |                           `30s` |

Umiiral din ang `local` profile (`2` failures / `15s`) sa `PROVIDER_PROFILES`, ngunit hindi ito naka-wire sa breaker: tumatanggap lang `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) `oauth` o `apikey`, at ibinabalik ng `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ang isa sa dalawang iyon (nakakakuha `apikey` ang mga hindi rehistradong provider).

Tinutukoy din ng `PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) at `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kung saan ang mga lokal na halaga ay inert para sa parehong dahilan tulad ng nasa itaas: pinapagana ng mga ito ang** window gate ng opt-in global Provider Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, naka-off ang default) — ang isang entry sa antas ng provider sa `open-sse/services/providerCooldownTracker.ts` ay binibilang lamang bilang paglamig pagkatapos ng mga pagkabigo `providerFailureThreshold` sa loob `providerFailureWindowMs`, at pagkatapos ay lumalamig para sa `providerCooldownMs`. Ang mga ito ay NOT ang mga threshold ng live na breaker — huwag tune sa kanila na umaasa sa pag-uugali ng breaker. Ang bawat default ay overridable sa pamamagitan ng `OMNIROUTE_PROVIDER_BREAKER_*` at `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; ang runtime-accurate na reference table ay nakatira sa `docs/architecture/RESILIENCE_GUIDE.md`.

Tanging ang mga katayuan ng pagkabigo sa antas ng provider ang dapat mag-trip sa breaker ng provider:

```ts
(408, 500, 502, 503, 504);
```

Huwag tripin ang buong provider na breaker para sa mga normal account/key/model error tulad ng karamihan `401`, `403`, o `429` case. Karaniwang nabibilang ang mga iyon sa cooldown ng koneksyon o lockout ng modelo. Ang isang generic na API-key provider `403` ay dapat na mabawi maliban kung ito ay nauuri bilang isang terminal provider/account error.

Gumagamit ang breaker ng tamad na pagbawi, hindi isang timer sa background. Kapag nag-expire `OPEN`, ang mga nabasa tulad ng `getStatus()`, `canExecute()`, at `getRetryAfterMs()` ay nagre-refresh ng estado sa `HALF_OPEN`, kaya ang mga dashboard at combo na tagabuo ng kandidato ay hindi patuloy na nagbubukod ng isang nag-expire na provider nang tuluyan.

### Cooldown ng Koneksyon

**Saklaw** : isang provider connection/account/key.

**Layunin** : pansamantalang laktawan ang isang masamang key/account habang pinapayagan ang iba pang mga koneksyon para sa parehong provider na magpatuloy sa paghahatid ng mga kahilingan.

**Pagpapatupad** :

- Write/update landas: `src/sse/services/auth.ts::markAccountUnavailable()`
- Account selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Pagkalkula ng cooldown: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Mga Setting: `src/lib/resilience/settings.ts`

Mahahalagang field sa mga koneksyon ng provider:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Sa panahon ng pagpili ng account, nilaktawan ang isang koneksyon habang:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Tamad din ang mga cooldown: kapag nakaraan na `rateLimitedUntil`, magiging kwalipikadong muli ang koneksyon. Sa matagumpay na paggamit, ki-clear ng `clearAccountError()` `testStatus`, `rateLimitedUntil`, mga field ng error, at `backoffLevel`.

Default na pagkilos ng cooldown ng koneksyon:

- OAuth base cooldown: `5s`.
- API-key base cooldown: `3s`.
- Mas gusto ng API-key `429` ang mga upstream na muling pagsubok na pahiwatig (`Retry-After`, reset header, o parseable reset text) kapag available.
- Ang mga paulit-ulit na nare-recover na mga pagkabigo ay gumagamit ng exponential backoff:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Pinipigilan ng anti-thundering-herd guard ang magkasabay na pagkabigo sa parehong koneksyon mula sa paulit-ulit na pagpapahaba ng cooldown o dobleng pagtaas `backoffLevel`.

Ang mga estado ng terminal ay hindi mga cooldown. `banned`, `expired` (na nagiging terminal lamang pagkatapos ng N bounded retries sa pamamagitan ng `EXPIRED_RETRY_MAX`), at `credits_exhausted` ay nilalayong manatiling hindi available hanggang credentials/settings change o i-reset ng operator ang mga ito. Huwag i-overwrite ang mga terminal state na may transient cooldown state.

### Model Lockout

**Saklaw** : provider + connection + model.

**Layunin** : iwasang i-disable ang buong koneksyon kapag isang modelo lang ang hindi available o limitado ang quota para sa koneksyon na iyon.

Mga halimbawa:

- Ang bawat modelong quota provider ay nagbabalik `429`.
- Ibinabalik ng mga lokal na provider `404` para sa isang nawawalang modelo.
- Mga pagkabigo sa pahintulot ng mode/model na partikular sa provider gaya ng mga napiling Grok mode.

Ang lockout ng modelo ay nakatira sa `open-sse/services/accountFallback.ts` at hinahayaan ang parehong koneksyon na magpatuloy sa paghahatid ng iba pang mga modelo.

### Gabay sa Pag-debug

- Kung nilaktawan ang lahat ng key para sa isang provider, suriin ang parehong estado ng breaker ng provider at `rateLimitedUntil`/`testStatus` ng bawat koneksyon.
- Kung lumilitaw na permanenteng ibinukod ang isang provider pagkatapos ng reset window, tingnan kung ang code ay nagbabasa ng raw `state` sa halip na gumamit ng `getStatus()`/`canExecute()`.
- Kung nabigo ang isang key ng provider ngunit dapat gumana ang iba, mas gusto ang cooldown ng koneksyon kaysa sa breaker ng provider.
- Kung isang modelo lang ang nabigo, mas gusto ang lockout ng modelo kaysa sa cooldown ng koneksyon.
- Kung ang isang estado ay dapat mag-self-recover, dapat itong magkaroon ng hinaharap timestamp/reset timeout at isang read path na nagre-refresh ng expired na estado. Ang mga permanenteng katayuan ay nangangailangan ng manu-manong kredensyal o mga pagbabago sa config.

---

## TLS Fingerprinting at Stealth

Ang stealth na partikular sa provider (JA3/JA4, CCH, obfuscation) ay hiwalay na nakadokumento — tingnan ang `docs/security/STEALTH_GUIDE.md` (git; hindi nakakompila sa `/docs`).

---

## Pagsubok sa resilience (Phase 8 · Block C)

Bukod sa mga unit test para sa resilience logic, tatlong pagsubok ang sumusubok sa runtime sa ilalim ng totoong mga kondisyon ng stress/pagkabigo (lahat ay integration/nightly — walang nagha-hold ng mga PR):

| Pagsubok    | Ano                                                                                                                                                                                                                     | Patakbuhin                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Ang fake-upstream na node ay nag-i-inject ng totoong latency/reset/timeout/503; bini-validate na ang circuit breaker ay nagbubukas/nagre-recover at inuuri ng `checkFallbackError` ang 503 bilang recoverable fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 stream bawat `createSSEStream` sa ilalim ng `--expose-gc`; nabibigo kapag ang heap ay lumalampas sa kisame (OOM guard #3069).                                                                                      | `npm run test:heap`                      |
| k6 soak     | Tuloy-tuloy na load laban sa `/api/monitoring/health`; mga threshold ng p95/error.                                                                                                                                      | `k6 run tests/load/k6-soak.js` (nightly) |

Ino-orchestrate ng `.github/workflows/nightly-resilience.yml` (cron + dispatch). Sa default na `test:integration`, awtomatikong nag-si-skip ang chaos at heap (kapag walang `RUN_CHAOS_INT`/`--expose-gc`).

---

## Tingnan Din

- [Gabay sa Arkitektura](./ARCHITECTURE.md) — Arkitektura ng sistema at mga panloob na detalye
- [Gabay ng User](../guides/USER_GUIDE.md) — Mga provider, combo, integrasyon ng CLI
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — Scoring na may 16 na salik, mga mode pack
