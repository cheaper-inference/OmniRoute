# Resilience Guide (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute turi tris skirtingus, bet susijusius atsparumo mechanizmus. Kiekvienas iš jų turi skirtingą taikymo sritį ir tikslą. Derindami maršruto elgesį laikykite juos atskirai.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Šaltinis: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Atsparumo perjungimo env-vs-dashboard pirmenybė.** Pasirenkamas atsparumas perjungiamas iš aplinkos — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — pateikia tik _numatytąjį_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Būlis išliko `resilienceSettings` (prietaisų skydelis →** Nustatymai → atsparumas** / `PATCH /api/resilience`, saugomas `key_value`) laimi env reikšmę: normalizavimas (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) išsaugo saugomą loginę reikšmę, kai tik ji egzistuoja. Tokio env var nustatymas į `true` kai prietaisų skydelis jau išsaugojo `false` todėl niekas nekeičia — įjunkite jungiklį** Nustatymai → Atsparumas** (arba išvalykite išsaugotą lauką).

## 1. Tiekėjo grandinės pertraukiklis

**Taikymo sritis:** visas teikėjas (pvz., `glm`, `openai`, `anthropic`).

**Paskirtis:** nustokite siųsti srautą tiekėjui, kuris nuolat žlunga upstream/service lygiu.

**Įgyvendinimas:**

- Pagrindinė klasė: `src/shared/utils/circuitBreaker.ts`
- Laidai: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Būsena API: `GET /api/monitoring/health`
- Iš naujo nustatyti API: `POST /api/resilience/reset`
- Įvyniojimai: `open-sse/services/accountFallback.ts`
- DB stalas: `domain_circuit_breakers`

**Valstybės:**

- `CLOSED` — leidžiamas normalus eismas
- `DEGRADED` — srautas vis dar leidžiamas, tačiau stebimi didesni teikėjo gedimai; grįžta į `CLOSED`, kai pakankamai sėkmingų rezultatų, atlikus galiojantį ryšio testą arba po ilgiausio `OPEN` palaikymo paskutiniam gedimo tipui (jo `cooldownByKind` vertė, kitaip `resetTimeout`, × `maxBackoffMultiplier`, bent vienas atvėsimas) be naujo gedimo
- `OPEN` — teikėjas laikinai užblokuotas; kombinuotas maršrutas jį praleidžia
- `HALF_OPEN` — reset skirtasis laikas praėjo; zondo prašymas leidžiamas

**Konfigūruojami numatytieji nustatymai (`open-sse/config/constants.ts`, rodomi prietaisų skydelyje → nustatymai → atsparumas):**

| Klasė      | Degradavo ties | Atidaroma val | Iš naujo nustatyti skirtąjį laiką |
| ---------- | -------------- | ------------- | --------------------------------- |
| OAuth      | 5 nesėkmės     | 8 nesėkmės    | 60-ieji                           |
| API raktas | 7 nesėkmės     | 12 nesėkmių   | 30s                               |

`degradationThreshold` valdo, kada teikėjas įveda `DEGRADED`; `failureThreshold` valdo, kada jis atsidaro ir praleidžiamas. `PROVIDER_PROFILES.local` (2 gedimai / 15s) yra apibrėžtas `open-sse/config/constants.ts` bet** dar neprijungta** : `getProviderCategory()` pateikia tik `oauth` arba `apikey`, todėl vietiniai teikėjai naudoja OAuth arba API rakto profilį.

**Kelionės kodai:** tik teikėjo lygio būsenos `[408, 500, 502, 503, 504]`. Atlikite NOT trikdymą paskyros lygio klaidoms (dauguma 401/403/429 — tų, kurios priklauso atšalimui arba blokavimui).

**Tingus atsigavimas:** kai baigiasi `OPEN` galiojimo laikas, `getStatus()`, `canExecute()`, `getRetryAfterMs()` atnaujinama būsena į `HALF_OPEN`. Tas pats skaitymas (ir kita nesėkmė) pasenusią `DEGRADED` suskaido atgal į `CLOSED`. Nereikia foninio laikmačio.

---

### Pasirinkimas visuotinis teikėjo atšalimas (langų vartai)

Ketvirtasis,** pasirinkti** sluoksnis (`PROVIDER_COOLDOWN_ENABLED`, numatytasis** išjungti** ) išsaugo kryžminių užklausų atmintį apie nesėkmingus teikėjus `open-sse/services/providerCooldownTracker.ts`, nagrinėjant kombinuotą tikslinę skiriamąją gebą, todėl iš eilės pateikiamos kombinuotos užklausos nustoja pakartotinai nukreipti teikėją, kuriam ką tik nepavyko. Teikėjo lygio įrašai gerbia `PROVIDER_PROFILES` lango vartus:

| Profilis   | kelionės po (`providerFailureThreshold`) | viduje (`providerFailureWindowMs`) | vėsina (`providerCooldownMs`) |
| ---------- | ---------------------------------------: | ---------------------------------: | ----------------------------: |
| OAuth      |                                     `10` |                            `15min` |                        `5min` |
| API raktas |                                     `15` |                            `30min` |                       `10min` |

Teikėjas yra žemiau slenksčio** ne** laikomas vėsinimu; sėkmė išvalo langą. Ryšio lygio įrašai (`provider:connectionId`) išlaiko eksponentinį `minRetryCooldownMs → maxRetryCooldownMs` atsitraukimą. Nepaisoma: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regresijos apsauga: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ryšio vėsinimas

**Taikymo sritis:** vienas tiekėjas connection/account/key.

**Paskirtis:** praleisti vieną blogą raktą, o kiti to paties teikėjo ryšiai toliau teikiami.

**Įgyvendinimas:**

- Žymėti neprieinamas: `src/sse/services/auth.ts::markAccountUnavailable()`
- Pasirinkimas: `getProviderCredentials*` tame pačiame faile
- Atvėsimo apskaičiavimas: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nustatymai: `src/lib/resilience/settings.ts`

**Vienos jungties laukai:**

- `rateLimitedUntil` — laiko žyma, kol baigsis atvėsimo laikas
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — eksponentinis atsitraukimo skaitiklis

**Numatytieji atvėsimai:**

- OAuth bazė: 5s
- API raktų bazė: 3 sek
- API raktas 429: teikia pirmenybę `Retry-After` /reset headers/parseable atstatymo tekstui
- Atsitraukimas: `baseCooldownMs * 2 ** failureIndex`

**Teikėjo pakartotinio bandymo delsa.** Teikėjo informacijos puslapyje yra a** Bandykite dar kartą vėluoti** pasirinkite (Automatinis, 15s iki 1h). Tai taupo `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, per `PATCH /api/resilience`). Kai greičio ribojimo klaidoje nėra užuominos apie pakartotinį bandymą prieš srovę, ši vertė pakeičia teikėjo sumažintą atsitraukimą ir iš naujo nustato `backoffLevel` į 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Ribotos spartos klaidos pirmenybė, pirmiausia didžiausia: užuomina apie pakartotinį bandymą prieš srovę, tada kiekvienam ryšiui `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, tada kiekvieno teikėjo pakartotinio bandymo delsa, tada env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, tada sumažintas atsitraukimas. Automatiškai pašalina lauką. Tai turi įtakos tik tarifo ribos priežasčiai, o ne galutinėms būsenoms.

**Vidinės `Retry-After` lubos vienam teikėjui.** Pasirenkamas `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (sveikas skaičius, 1–2592000, `PATCH /api/resilience`, tuščias pagal numatytuosius nustatymus) apriboja NEW vidinį laukimą, gaunamą iš priešsrovinės `Retry-After` antraštės: connection/model atvėsimas `checkFallbackError()`, vidinis laukimas, kurį nuskaito srautinio ir ne srautinio perdavimo klaidų keliai (`internalRetryAfterMs` Codex, sukimosi klavišo-hzealth pause. Jis paverčiamas efektyviu profiliu kaip `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Taisyklės:

- Apribojamas tik laukimas, sukurtas išsaugojus nustatymą; jau saugomi atvėsimai baigiasi pradiniu laiku.
- Nustačius lubas, `Retry-After` skaitomas griežtai: teigiamos visos sekundės arba būsima HTTP data. `60junk`, `-1`, `0`, `1.5` ir galiojimo pabaigos datos atmetamos, o galiojantis `X-RateLimit-Reset` vis tiek taikomas su pradine trukme (ji niekada neribojama).
- Aiškūs taisyklių atšalimai, dienos (TPD), savaitės ir seanso kvotų keliai, kūno /`RetryInfo` užuominos ir sintetinės šliuzo pertvarkymas išlaiko savo terminus.
- Srautinio perdavimo ir ne srautinio perdavimo klaidos šis nustatymas neapriboja klientams siunčiamų `Retry-After` su verte ar be jos: jis išlieka toks, koks buvo išsiųstas prieš srovę, taikomas tik `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Teikėjas, neturintis vertės, tiksliai laikosi ankstesnio elgesio. Funkcijos vėliavėlės nėra.

**Apsauga nuo griaustinio:** neleidžia vienu metu atsirandantiems gedimams per daug pailginti aušinimo arba dvigubai padidinti `backoffLevel`.

**Lygiagretumo limitas 429 nepakyla atsitraukimo laiptais.** `429` kurio kūnas praneša apie lygiagretumo ribą („per daug vienu metu esančių užklausų“, „lygiagretumo riba“, „lygiagrečios užklausos limitas“, GLM `并发数过高`), reiškia, kad paskyra yra sveika, bet užimta. `checkFallbackError()` grąžina priežastį `concurrency_limited`: neperjunkite prie kito ryšio dabar, atvėsinkite šį ryšį, kad gautumėte fiksuotą `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) arba užuominą prieš srovę pakartotinai, palikite `backoffLevel` nepakeistą ir nustatykite `skipProviderBreaker`. Aiškus kvotos tekstas vis tiek laimi, todėl tekstas, kuris taip pat atitinka kvotos šabloną, lieka kvotos verdiktas. Aptikimas: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; verdiktas: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (pertraukiklio `FailureKind`) yra nepakitęs ir vis dar skaito šių kūnų `rate_limit`.

**Srautinio turinio prekystaliai neatvėsina paskyros.** Kai turinio stabdymo sargybinis (`open-sse/utils/streamHandler.ts`) atsisako srauto, kuris laiku neatsiuntė modelio išvesties, `markAccountUnavailable()` įrašo ryšio klaidą, bet nenustato atvėsimo: sustabdymas priklauso tai užklausai, dažniausiai ilgas samprotavimo posūkis be išvesties. Operatoriai gali vėl pasirinkti naudodami `resilienceSettings.streamStallCooldown.enabled` (numatytasis `false`).

**Pasirinkimo delsos signalas `p2c` paskyros pasirinkimui.** Kiekvienas išsiųstas bandymas įrašo laiką iki pirmojo baito ir kiekvieno ryšio (ir jungties + modelio) rezultatą: paskutinius 20 mėginių per 15 minučių (`open-sse/services/connectionLatencyTracker.ts`, įrašytas iš `safeLogEvents()` į `src/sse/handlers/chatHelpers.ts`). Kai `resilienceSettings.p2cLatency.weight` yra didesnis nei `0` (diapazonas 0–20, numatytasis `0` = išjungtas), `compareP2CConnections()` `src/sse/services/auth.ts` prideda iki `weight` taškų kiekvienam poros kandidatui. Pusė to gaunama iš delsos kaip santykio su greitesniu kandidatu (du kartus lėtesnis užtrunka visą pusę), o pusė – iš slenkančio klaidų dažnio. Terminas taikomas tik tada, kai abu kandidatai turi bent 3 pavyzdžius, todėl naujos paskyros nėra baudžiamos, o jo viršutinė riba neviršija kvotos blokuotų ir kvotų išnaudotų baudų. Ši taisyklė reiškia, kad lėta sąskaita ir toliau laimi santykius prieš tą, kuri niekada nebuvo išbandyta, todėl neišbandyta niekada negauna pirmųjų pavyzdžių. `p2cLatency.oneSidedFloorMs` (diapazonas 0–600 000, numatytasis `0` = išjungtas) pasirenka vienpusį palyginimą: kai tik vienas kandidatas turi 3 pavyzdžius, taikoma delsos bauda, jei jo vidutinis TTFB yra virš grindų, matuojant nuo grindų (du kartus aukštis užima visą pusę), pridėjus pusę klaidos rodiklio. Nebandytas kandidatas niekada nėra baudžiamas. Ji neprideda jokios savo grandinės: sugedusias paskyras vis tiek tvarko atšaldymo, blokavimo ir pertraukiklio sluoksniai. Nustatykite jį naudodami `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` arba `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`, kad pridėtumėte vienpuses grindis.

**Samprotavimo rėmeliai iš naujo paleidžia turinio sustabdymo biudžetą.** Samprotavimo modelis gali mąstyti kelias minutes prieš pirmą matomą prieigos raktą: Claude perduoda `thinking_delta` kadrus, kurių mąstymo tekstas gali būti tuščias, o Responses API srautu perduoda vieną samprotavimo elementą po kito. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) atpažįsta šiuos kadrus, o budėtojas iš naujo pradeda savo biudžetą kiekvienam iš jų, užuot atšaukęs posūkį. Jie vis dar nėra modelio išvestis, todėl posūkis, kuris baigiasi tik samprotavimu, vis tiek pranešamas kaip tuščias, o posūkis, kuris sustabdo samprotavimą ir siunčia tik širdies plakimus, vis tiek suveikia sarginis šuo.

Kiro dvejetainiai `reasoningContentEvent` kadrai su netuščiu parašu išsaugo šią samprotavimo veiklą per vykdytoją kaip tuščią `reasoning_content` delta. Parašas nepersiunčiamas. Metaduomenys, neužbaigti kadrai ir tušti parašai nepaleidžia turinio biudžeto iš naujo; nepriklausomas aktyvaus srauto skirtasis laikas ir kliento atšaukimas vis dar galioja (`open-sse/executors/kiro/reasoning.ts`).

**Galinės būsenos (NOT atvėsimai):**

- `banned` — nustatytas pagal uždrausto raktinio žodžio / paskyros uždraudimo aptikimą (žr. [BAN_DETECTION](../security/BAN_DETECTION.md) ). Atmetimai pagal užklausą prieš srovę (`request_rejected`, pvz. Anthropic OAuth 403 "Užklausa neleidžiama") jo niekada nenustato: jie skaičiuojami pagal ryšį ir modelį ir pašalinami tą modelį iš rotacijos su didėjančiu vėsinimo ribojimu iki `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) arba atvėsinkite ryšį, kai nežinomas joks modelis — `open-sse/services/requestRejectedStreak.ts`
- `expired` (perėjimai į terminalą po ribotų pakartotinių bandymų — `EXPIRED_RETRY_MAX = 3` su eksponenciniu atsitraukimu — todėl trumpalaikės OAuth klaidos gali savaime išgyti prieš visam laikui išjungiant paskyrą)
- `credits_exhausted`

Jie išlieka tol, kol kredencialai pasikeičia arba operatorius juos nustato iš naujo. Neperrašykite terminalų būsenų trumpalaikio vėsinimo būsena.

**Tingus atsigavimas:** kai `rateLimitedUntil` praeina, ryšys vėl tampa tinkamas. Sėkmingai naudojant, `clearAccountError()` išvalo visus klaidų laukus.

### Vienos jungties aušinimo atsisakymas (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` palaiko ryšį per kiekvieną trumpalaikį gedimą. Klaida vis tiek įrašoma (`lastError`, `errorCode`), bet:

- nuolatinis aušinimas niekada neprilimpa: `buildMergedConnectionUpdate()` į `src/lib/db/providers.ts` nuleidžia būsimą `rateLimitedUntil`, trumpalaikį `testStatus` (`unavailable` / `rate_limited`) ir `backoffLevel` per `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), nesvarbu, kuris rašytojas juos sukūrė; `setConnectionRateLimitUntil()` yra neveiksmingas;
- vėliavėlės įjungimas išvalo tai, kas jau buvo išsaugota, o `clearCoolingForOptedOutConnections()` iššluoja tokias eilutes paleidžiant;
- modelio blokavimai (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex antriniai (codex/spark) atvėsimai, ryšio apimties grandinės pertraukiklis, kombinuotas kiekvieno ryšio atšalimo stebėjimo įrankis, paskyros semaforo blokas ir greičio apribojimo valdytojo prieš srovę pristabdančios visos skaitymo talpyklos `isConnectionCoolingDisabled()`, (2 `src/lib/db/providers/rateLimit.ts`).

Galinės būsenos (`banned`, `expired`, `credits_exhausted`, `deactivated`) vis tiek atjungia ryšį, taip pat Claude „blokuoti papildomą naudojimą“ išlaidų apsauga (`lastErrorSource: "extra_usage"`), kuri yra operatoriaus politika, o ne vėsinimas. Viso teikėjo mechanizmai (tiekėjo grandinės pertraukiklis, teikėjo vėsinimo langas) neturi įtakos.

### Claude OAuth naudojimo siena: žemesnio prioriteto juosta + seanso ribos nustatymas iš naujo

**Taikymo sritis:** vienas Claude abonementinis (OAuth) ryšys. Abi savybės yra** pasirinkti kiekvienam ryšiui** (Redaguoti ryšio → Claude skyrių → `lowPriorityMode` / `autoLimitReset` `providerSpecificData`, abi išjungtos pagal numatytuosius nustatymus) ir atspindėti Claude Code komandas `/low-priority` ir `/limit-reset` (laido sutartis paimta iš Claude Code 2.1.263).

**Įgyvendinimas:**

- Būsenos mašinos + atsako klasifikacija: `open-sse/services/claudeLowPriority.ts`
- Iš naujo nustatyti status/claim klientą: `open-sse/services/claudeLimitReset.ts`
- Vykdytojo kabliukas (antraštės įpurškimas + tos pačios paskyros pakartotinis bandymas): `open-sse/executors/base.ts::execute()`
- Pasirinkimo patvarumas: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Suaktyvinimas:** 5 valandų naudojimo siena — a `429`, kurios antraštėse yra `anthropic-ratelimit-unified-status: rejected` ir, kai paskyra tinkama, `anthropic-ratelimit-unified-slow-offer: treatment`. Niekas nesiunčiamas prieš tą pirmąją sieną 429; 429 serija be suvienodintų antraščių eina įprastu atvėsimo keliu.

**Žemesnio prioriteto juosta** (`lowPriorityMode`):

- Ant sienos 429 vykdytojas priima pasiūlymą ir nedelsdamas bando iš naujo** tas pats** sąskaita su `anthropic-usage-limit: slow`; juosta lieka aktyvi iki paskelbto `anthropic-ratelimit-unified-reset` (+ 60s grace) ir kiekviena tame lange pateikta užklausa turi antraštę. Perimtas 429 niekada nepasiekia `handleChatCore`, todėl ryšys yra** ne** įdėti į šaldymą ir nepasukti.
- `anthropic-ratelimit-unified-slow-status` vėlesniuose atsakymuose: `active` / `not_needed` išlaikyti juostą; `slot_busy` (429) arba `529` palaukite serverio `anthropic-ratelimit-unified-slow-retry-after` (numatytasis 20 s, fiksavimas 5–600 s, ± 30 % virpėjimas) ir bandykite dar kartą, apriboti `anthropic-ratelimit-unified-slow-max-wait` (numatytasis 20 min., spaustukas 1 min.–6 val.) — praėjus, kad juosta baigiasi. Laukimą papildomai apriboja tai, kas liko iš pačios užklausos prieš srovę pradžios skirtojo laiko (`resolveFetchStartTimeout`, pagal numatytuosius nustatymus 10 min.), atėmus 5 s ribą: be šios ribos 20 minučių numatytasis maksimalus laukimas būtų ilgesnis už užklausą, o miego režimas būtų nutrauktas laukimo viduryje, o ne atvėsus `TimeoutError` `max_wait` +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h lango apvertimas arba `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (kuris baigiasi kaip `extra_usage` bet kokioje būsenoje, nes mokamas perviršis dabar apima sieną) baigia juostą; tada atsakas patenka į įprastą vėsinimo kelią. `budget_exhausted` prisimenamas iki paskelbto biudžeto nustatymo iš naujo (≤ 8 dienos).
- Sienų patikra vykdoma po paties vykdytojo 400 pakartotų bandymų (konteksto redagavimas, thinking/effort gnybtai, param automatinis mokymasis), todėl siena 429, kuri iškyla tik viename iš tų bandymų, vis tiek sulaikoma, o ne pasiekia atvėsimo kelią.
- Vieno ryšio būsena yra atmintyje (paleidimas iš naujo kainuoja vieną papildomą sieną 429, kad būtų priimtas iš naujo).

**Seanso limito nustatymas iš naujo** (`autoLimitReset`, bandyta prieš juostą, kai abi yra įjungtos):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blokas; kai `arm: "reset"` ir `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` su `{ "program": "juniper_tide" }` (organizacija UUID iš `providerSpecificData.organizationUUID`, bootstrap atsarginė dalis).
- `result: reset|not_limited` → užklausa bandoma dar kartą visu greičiu (nėra lėtos antraštės). `already_used` / `not_offered` memoise `next_available_at` (numatytasis viena savaitė); bet koks gedimas atsitraukia po 15 minučių. Iš naujo nustatoma kartą per savaitę ir vis tiek įskaičiuojama į savaitės limitą.

Regresijos apsauga: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatiškai taikyti banko nustatymų atkūrimą

**Taikymo sritis:** Codex ir Claude prenumeratos (OAuth) jungtys.** Pasirinkti** : pagal numatytuosius nustatymus `bankedResetAutoApply` nustatymas yra išjungtas ir veikia `dry-run` režimu (Nustatymai → AI → Automatiškai taikyti bankinius nustatymus).

**Paskirtis:** išleidžia banko nustatymų atstatymą, kai sąskaita atsitrenkia į naudojimo sieną, užuot laukę, kol operatorius paspaus „Išpirkti“ teikėjo limitų puslapyje.

| Kredito tipas (`creditTypes`) | Kas išpirkta                                                 | Kur bėga                                                                  |
| ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `codexCredits`                | Codex atstatyti kreditus                                     | foninis darbas, kas 60 s                                                  |
| `claudeCredits`               | Claude banko dotacijos (`GRANT` kreditai)                    | foninis darbas, kas 60 s                                                  |
| `claudeSessionReset`          | Claude savaitės seanso limito nustatymas iš naujo (aukščiau) | užklausos kelias, taikant tą pačią politiką kaip ir paskyros perjungiklis |

**Įgyvendinimas:**

- Grynas sprendimas (viena taisyklė nustatyta abiem keliams): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Pagrindinis darbas: `src/lib/services/bankedResetAutoApply.ts` (pradėtas `src/instrumentation-node.ts`)
- Claude užklausos kelio vartai: `src/lib/usage/claudeSessionResetPolicy.ts`, užregistruotas per `setClaudeLimitResetPolicy()` `open-sse/services/claudeLimitReset.ts`
- Istorija, dangteliai ir „webhook“: `src/lib/usage/bankedResetAudit.ts`
- Istorija API: `GET /api/settings/banked-reset-auto/history?limit=50` (valdymo autentifikavimas)

**Sprendimo tvarka** (pirmoji nesėkminga taisyklė yra įrašyta priežastis):

1. Funkcija išjungta, kredito tipas išjungtas arba paskyra nepatenka į taikymo sritį (`accountScope` `all` / `selected` plius paskyros `connections` žemėlapis).
2. Už pasirenkamo UTC tvarkaraščio ribų (`startHourUtc` > `endHourUtc` kerta vidurnaktį).
3. Didžiausios ribos per pastarąsias 24 valandas: `maxPerAccountPerDay` (1), `maxPerDay` (3) ir `minSpacingMinutes` (30) tarp bet kurių dviejų išpirkimų.
4. Trigeris: uždengtas `session` arba `weekly` langas (skaitykite iš `getQuotaWindowStatus().reachedThreshold`, o ne `isAccountQuotaExhausted()`, kuris praneša tik apie sąskaitą su kiekvienu išnaudotu langu) arba kreditas, kurio galiojimo laikas baigiasi per `expiringCreditHours` (24) paskyroje, kuri naudojo bent `expiringCreditMinUsedPercent` (50).
5. Natūralaus atstatymo apsauga: praleiskite, kai sieninis 5 valandų langas atstatomas `sessionResetGuardMinutes` (90) ribose arba sieninis savaitinis langas `weeklyResetGuardHours` (12) ribose.
6. Savaitės minimumas: praleiskite 5 valandų nustatymą iš naujo, kai savaitės likutis yra mažesnis nei `weeklyFloorPercent` (10).
7. `last-resort` režimas: praleiskite, o kitoje to paties teikėjo paskyroje abiejuose languose liko bent `poolHeadroomPercent` (10). Kredito galiojimo pabaigos aktyvikliai tai apeina.
8. `dry-run` įrašo eilutę ir nieko neišperka; `last-resort` ir `eager` išpirkti.

Trūksta kvotos duomenų niekada neatrakina išpirkimo: nežinomas nustatymo iš naujo laikas arba savaitinis naudojimas praleidžiamas.

**Claude seanso nustatymas iš naujo:** kai funkcija išjungta arba `claudeSessionReset` išjungta, paskyroje esantis `autoLimitReset` perjungiklis nusprendžia tiksliai taip, kaip anksčiau. Kai abi įjungtos, ši funkcija pakeičia paskyros perjungiklius: į taikymo sritį patenkanti paskyra gali pareikšti teises tik tada, kai tai leidžia politika, o `dry-run` režimu paraiška nepateikiama.

**Sauga:** darbas išperka daugiausiai vieną kreditą vienam varnelei, nusprendžia prieš įtraukdamas kreditus (praleista sąskaita niekada neįtraukiama), naudoja idempotencijos raktus `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ir grąžina sąskaitą 1 valandai po nesėkmingo įtraukimo į sąrašą arba išpirkimo. Kiekvienas išpirkimo, nesėkmės ir sauso paleidimo sprendimas yra parašytas `audit_log` (`action: "bankedReset.redeem"`, be žetonų ar kredito ID); kepurės skaičiuojamos iš tų eilučių, todėl jos išgyvena iš naujo. Sėkmingas išpirkimas taip pat suaktyvina `provider.reset_redeemed` webhook.

Regresijos apsauga: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Seanso bendrumas (#7274)

**Taikymo sritis:** viena kliento sesija (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` antraštė) prisegta prie vieno ryšio,** bet koks** teikėjas.

**Paskirtis:** laikykite kelių kartų agentą (Claude Code, aider, custom agents) toje pačioje paskyroje visoms užklausoms, sumažindami kelių paskyrų konteksto praradimą ir pasikartojančius šaltojo paleidimo 429s paslaugų teikėjams, kurių seanso būsena yra vienai paskyrai.

**Įgyvendinimas:**

- TTL skiriamoji geba: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Smeigtukas selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nauji smeigtukai: `fill-first`, `priority` ir `cost-optimized` prisega naują seansą prie pirmosios tinkamos paskyros prioritetine tvarka (praleidžiant paskyras, kai jos yra lygiagrečios ribos), todėl žemesni prioritetai lieka tik pertrūkiai. `expiry-first` su `expiryFirstOrder: "deadline"` prisega jį prie paskyros, kurios kvota nustatoma iš naujo. Kitos paskyros strategijos ir `expiry-first` pagal numatytąją `rate` tvarką prisega ją prie mažiausiai neseniai naudotos paskyros (`startsNewSessionsOnLru()`).
- Antraštės ištraukimas (bendras, bet koks teikėjas): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Stalas su smeigtukais: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Nustatymas: `sessionAffinityTtlMs` (visuotinis TTL ms, `0` išjungiamas) — `src/lib/db/settings.ts`. Pervadintas iš tik Codex `codexSessionAffinityTtlMs` perkeliant `124_generic_session_affinity_ttl.sql`, kuris perkelia bet kokį anksčiau sukonfigūruotą Codex TTL kaip naują numatytąjį.

Prieš #7274, `resolveSessionAffinityTtlMs()` buvo sunkiai prijungtas prie `0` kiekvienam teikėjui, išskyrus `codex`, todėl TTL nustatymas (ir seanso antraštės) neturėjo jokios įtakos niekur kitur, nors prisegimo mechanizmas ir antraštės ištraukimas jau buvo teikėjo agnostikas. Pataisymas pašalino tą ankstyvą grąžinimą; TTL dabar vienodai taikomas kiekvienam teikėjui, kai pasauliniu mastu nustatytas aukščiau `0`.

Trys seanso giminingumo antraštės niekada nepersiunčiamos, — vykdytojai sukuria savo antraštes nuo nulio, o ne perduoda kliento antraštes, todėl tai lieka tik vidinės koreliacijos ID.

### Nepavyko po atšaukto kredencialo (`revokedCredentialFailover`)

**Taikymo sritis:** viena kliento užklausa (kiekvienas kombinuotosios užklausos taikinys ja dalijasi). Pasirinkimas; absent arba `any-account` išlaiko numatytąjį failover.

**Paskirtis:** kai paskyra atsako su 401 atšaukimo klase (`token_invalidated`, `token_revoked`, atmestas atnaujinimo prieigos raktas, išjungta paskyra), numatytasis maršrutizatorius pakartoja užklausą kitoje paskyroje. Jei OAuth sėdynės dalijasi viena darbo vieta prieš srovę (pavyzdžiui, kelios ChatGPT Business/Team sėdynės), tai atkuria pokalbį, prasidėjusį anuliuotoje toje pačioje darbo srities seserinėje sėdynėje. Operatoriai, kurie mieliau norėtų naudoti 401, gali apriboti arba išjungti šį perkėlimą.

- Nustatymas: `revokedCredentialFailover: { mode, providers }` — `mode` yra `any-account` (numatytasis), `other-workspace` (praleisti paskyras su tuo pačiu `providerSpecificData.workspaceId`, reikšmė Codex siunčiama kaip `chatgpt-account-id`) arba `none` (jokia kita teikėjo paskyra; klientas gauna 401). `providers` nepaiso `mode` pagal teikėjo ID. Schema: `src/shared/validation/settingsSchemas.ts`; skiriamoji geba: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Vykdymas: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasifikatorius ir užklausų apsauga), prijungtas prie `handleSingleModelChat` `src/sse/handlers/chat.ts`. Į kombinuotą taikinį, kurį blokuoja apsauga, lokaliai atsakoma `revoked_credential_failover_blocked`, užklausos apimties kodu, todėl paskyra, kurią jis niekada nesurinko, nėra atšaldomas.
- Keičiasi tik perkėlimas pagal užklausą. Panaikinta paskyra vis dar pažymėta `markAccountUnavailable` ir atnaujinimo keliu, kaip ir anksčiau, o vėlesnė užklausa nukreipiama įprastai. Paskyros be darbo srities ID niekada nelaikomos bendrinamomis; naudokite `none` kai tai per daug leistina.

Regreso apsauga: `tests/unit/revoked-credential-failover.test.ts`.

### Išskirtinės valdomos sesijos ryšio nuomos sutartys

**Taikymo sritis:** vienam aktyviam valdomam HTTP client/session priklauso vienas tinkamas OmniRoute ryšys.

**Paskirtis:** Suteikite ilgalaikę išskirtinę ryšio nuosavybę klientams, kuriems reikia tvirtos maršruto tvoros per užklausas. Tai skiriasi nuo seanso giminystės, kuri yra švelnaus tęstinumo pirmenybė: išskirtinė nuoma išlieka gyvavimo ciklo būsena SQLite, užtikrina visuotinį aktyvaus savininko ir aktyvaus ryšio unikalumą ir atmeta pasenusią generaciją prieš teikėjo išsiuntimą.

Ši funkcija pasirenkama pagal API klavišą. Valdomas raktas turi turėti `lease:exclusive` taikymo sritį ir aiškų netuščią `allowedConnections` sąrašą. Bet kuris HTTP klientas gali naudoti gyvavimo ciklo galutinį tašką; Kliento vardo, vartotojo agento, teikėjo, OAuth metodo ar modelio nereikia. Nuomos sutarčiai priklauso ryšys, o ne modelis, todėl modelio pakeitimas išlaiko įpareigojimus, o ryšys paprastai išlieka tinkamas. Įprasto modelio, kvotos, sveikatos, atvėsimo ir leidžiamųjų sąrašo taisyklės išlieka autoritetingos ir gali perkelti tą pačią kartą į kitą nemokamą tinkamą ryšį.

Gyvenimo ciklas yra `POST /api/v1/session-leases` su JSON veiksmais `acquire`, `renew` ir `release`. Tvarkomose išvadų užklausose pateikiama nepermatoma `X-OmniRoute-Lease-Owner` reikšmė ir tiksli `X-OmniRoute-Lease-Generation`. Savininkas naudoja `vlo_` ir 43 base64url simbolius; saugoma tik jos SHA-256 maiša. Kiekviena galutinė siuntimo tvora taip pat susieja autentifikuotą API raktą ID ir aktyvų ryšį ID. Nuomos valdymo antraštės pašalinamos iš žurnalų, išsaugotų užklausų momentinių kopijų ir ankstesnių vykdytojų antraščių.

Jei įprastas maršrutas turi tinkamų valdomų kandidatų, bet kiekvienas laisvas kandidatas yra užimtas užsienio aktyvios nuomos sutarties, OmniRoute pateikia HTTP `429`, nuomos pajėgumo nepasiekiamas kodas, laukimo pajėgumo būsena ir ribotas `Retry-After` gautas iš anksčiausio atitinkamo galiojimo pabaigos. Įprastas tuščias tinkamumas nėra ginčas dėl nuomos ir išlaiko esamą maršruto klaidos semantiką.

Susiję mechanizmai lieka atskiri:

- OAuth seanso užimtumas yra proceso vietinis minkštas paskirstymas OAuth paskyroms.
- Paskyros semaforai suteikia užklausų sutapimo leidimus ir baigiasi, kai užklausa baigiama.
- Išskirtinės valdomos sesijos nuomos sutartys yra ilgalaikė nuosavybė su kartos tvora.

---

## 3. Modelio blokavimas

**Taikymo sritis:** teikėjas + ryšys + modelis trigubas.

**Raktų apimtis pagal būseną:** gedimo būsena nusprendžia, į kurį klavišą rašo užraktas (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — kvotos arba teisių suteikimo signalas — užrakinkite** kvotų šeima** : Codex visa `codex` / `spark` apimtis (kiekvienas `gpt-5*` ryšio modelis), kitiems tiekėjams `getQuotaScopedModelForProvider()`.
- `404` užrakina pliką modelį (`getModelLockKey()` susiaurina `not_found`).
- Bet kokios kitos būsenos — `5xx` transport/server gedimai ir paties OmniRoute susintetintas `502` iš kokybės patvirtinimo — užrakina** tiksli** tik provider/connection/model eilutė. Blogas srautas naudojant vieną modelį nėra paskyros kvotos įrodymas; prieš šią taisyklę vienas tuščias `codex/gpt-5.6-luna` atsakymas pašalino kiekvieną to ryšio `gpt-5*` modelį nuo maršruto 2–30 min (padidėjęs), kol jo kvota buvo nepaliesta.
- Skambintojo aiškus `scope` variantas visada laimi (Antigravity praeina `"exact"`).

**Paskirtis:** vengti viso ryšio išjungimo, kai nepasiekiamas tik vienas modelis arba kvota ribojama.

**Pavyzdžiai:**

- Kiekvienam modeliui taikomų kvotų teikėjai grąžina 429
- Vietiniai paslaugų teikėjai grąžina 404 už vieną trūkstamą modelį
- Konkretaus teikėjo mode/model leidimo triktys (pvz., Grok režimai)

**Įgyvendinimas:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### „Model Cooldowns“ prietaisų skydelis (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Išvardija aktyvius užraktus su: teikėjas, ryšys, modelis, priežastis, expiresAt. Operatoriai gali rankiniu būdu iš naujo įjungti modelį iš kortelės.

**REST API:**

- `GET /api/resilience/model-cooldowns` — aktyvių blokavimų sąrašas
- `DELETE /api/resilience/model-cooldowns` — rankinis iš naujo įgalinimas. Korpusas: `{provider, connection, model}`. Auth: valdymas.

### „Cooldown Manager“.

UI: → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`) stebėjimas.

Vienas puslapis kiekvienam ryšiui, kuris dėl trumpalaikės priežasties nutrūksta, užuot atidarius kiekvieną teikėjo puslapį. Jame pateikiami ryšio atšalimo, modelio blokavimų ir terminalų būsenų sąrašai, išvalomi kiekvienam ryšiui, pasirinktam arba visoms tiekėjo ryšiams ir redaguojamos labiausiai suderintos atvėsimo taisyklės: `streamStallCooldown.enabled` ir OAuth / API raktas `connectionCooldown` bazinis atšalimas ir maksimalūs atsitraukimo žingsniai (išsaugomi naudojant `PATCH /api/resilience`). Galinės būsenos (`banned`, `expired`, `credits_exhausted`) yra išvardytos, bet čia niekada neišvalytos.

The** Atvėsinimo taisyklių klaida** tame pačiame puslapyje esanti kortelė redaguoja operatoriaus klaidų taisykles (`settings.providerErrorRules`) ir pagal tiekėjo numatytuosius numatytuosius nustatymus (`settings.providerErrorDefaults`) iki `PATCH /api/settings` — žr. „Operatoriaus deklaruojamos taisyklės“ pagal §7, kaip jos atitinka. Trukmė yra numatytoji (be aiškaus atvėsimo), 30 min., 1 val., 5 val., 24 val. arba tinkinta nuo 1 iki 43 200 minučių (30 dienų).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: valdymas):

- `GET /api/resilience/cooldowns[?provider=]` — ryšiai su būsena, likusiu atšalimu, atsitraukimo lygiu, paskutinės klaidos tipu ir modelio blokavimais (be kredencialų)
- `POST /api/resilience/cooldowns` — korpusas `{connectionIds: string[]}` arba `{all: true, provider?}`; grąžina `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Blokavimo nustatymai UI + sėkmės ir mažėjimo atkūrimo (v3.8.23)

Modelio blokavimas nuo visada įjungto koduoto veikimo tapo visiškai konfigūruojama, pasirenkama funkcija su savo nustatymų kortele ir savaiminio atkūrimo keliu.

**Nustatymų kortelė:** Nustatymai → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Tai yra** skiriasi** iš aukščiau esančio tik skaitymo `ModelCooldownsCard` (kuris tik _sąrašo_ aktyvius užraktus) — naujoji kortelė _konfigūruoja parametrus_. Numatytieji nustatymai yra `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Nustatymas              | Numatytoji                       | Reikšmė                                                                           |
| ----------------------- | -------------------------------- | --------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Pagrindinis — modelio užraktas yra** išjungtas pagal numatytuosius nustatymus** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Būsenos prieš srovę, kurios laikomos modelio gedimu.                              |
| `baseCooldownMs`        | `120_000` (120 s)                | Pradinė blokavimo trukmė po pirmojo gedimo.                                       |
| `maxCooldownMs`         | `1_800_000` (30 min.)            | Padidėjusio vėsinimo dangtelis.                                                   |
| `maxBackoffSteps`       | `10`                             | Maks. eksponentinės atbulinės eigos eskalavimo žingsniai.                         |
| `useExponentialBackoff` | `true`                           | Ar pasikartojantys gedimai eksponentiškai padidina atvėsimą.                      |

Nustatymai išlieka įprastoje nustatymų saugykloje ir patvirtinami naudojant atsparumo nustatymų schemą; kortelė suspaudžia `baseCooldownMs`/`maxCooldownMs` (su `maxCooldownMs ≥ baseCooldownMs`) ir `maxBackoffSteps`.

**Sėkmės ir nuosmukio atkūrimas:** atsigavimas yra** ne** grynai laikmačio galiojimo laikas. Tinkamas atsakas sumažina modelio gedimų skaičių atgal, todėl modelis, kuris atsikūrė lango viduryje, nustoja didėti (ir išsivalo) anksčiau nei jo laikmatis. Sėkmingo kombinuoto tikslo atveju `open-sse/services/combo.ts` iškviečia `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), kuris** puselės** saugomas `failureCount` (`Math.floor(failureCount / 2)`); pasiekus `0` blokavimo įrašas ištrinamas visiškai. Kolektyvas `recordModelLockoutFailure()` padidina gedimų skaičių (ir padidina atvėsimą) eskalavimo lange. Šis sėkmės sumažėjimas yra papildomas prie paprasto laikmačio galiojimo pabaigos — bet kuriuo keliu galima iš naujo įjungti modelį.

### Kryžminis modelio atšalimas (pasirinkimas, išjungtas pagal numatytuosius nustatymus)

**Taikymo sritis:** teikėjo + modelį, kiekviename to teikėjo connection/key.

**Paskirtis:** neleisti, kad vienas trumpalaikis prieš srovę įvykęs atjungimas nebūtų padaugintas iš pagrindinių telkinio dydžio. Kai keli skirtingi tiekėjo raktai atsako į tą patį modelį su trumpalaike serverio klaida, likusių raktų sukimas tiesiog sudegina kiekvieną bandymą dėl tos pačios gedimo. Kai apsauga suveikia, ji trumpam atvėsina modelį su ALL klavišais, todėl maršrutas iš karto pereina į brolio modelį arba taikinį; kiti to paties teikėjo modeliai išlieka tinkami.

**Įgyvendinimas:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), įrašytas iš `markAccountUnavailable()` į `src/sse/services/auth.ts`, peržiūrėtas `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` `open-sse/services/accountFallback.ts`, o išvalytas `clearModelLock()`, `decayModelFailureCount()` (sveikas atsakas) ir `clearAllModelLockouts()`. `scanTransientModelLock()` ir kombinuotas atšaldymo pagalbininkas klasifikuoja `cross_key_model_cooldown` priežastį kaip trumpalaikę, kai laukiama trumpų kombinuotų bandymų.

**Invariantai:**

- Išjungta, nebent `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (numatytasis `false`).
- Kelionės tik po >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (numatytasis `2`)** skiriasi** `connectionId` nesugeba to paties `(provider, model)`, kurio kvalifikacinė būsena yra `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (numatytasis `120000`).
- Pakartotinai sugedęs raktas niekada jo nesuveda; gedimo langas iš naujo nustatomas, kai suveikia vėsinimas.
- `429` niekada neskaičiuojamas, net jei nurodytas; priimami tik trumpalaikiai 5xx kodai (numatytasis `502,503,504`).
- Atvėsimo trukmė yra `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (numatytasis `45000`); galiojimo laikas yra tingus, o pasenę failures/entries yra apkarpomi skaitymo ir rašymo metu, su ribotu žemėlapiu, todėl būsena negali nutekėti atminties.
- Pasirenkamas teikėjo filtras: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kableliais atskirti kanoniniai ID, panaikinti = visų teikėjų nustatymą).

Regreso apsauga: `tests/unit/cross-key-model-cooldown.test.ts`.

**Būsena:** vykdomi lokautai** atmintyje** (vienam procesui `Map` `ModelLockoutEntry` raktas `provider:connectionId:model`, tikslios apimties užraktai `provider:connectionId:exact:model`), neišliko DB — jie prarandami paleidus iš naujo. _nustatymai_ išlieka; aktyvaus blokavimo _būsena_ yra trumpalaikė.

---

## 4. Kvotos pasidalijimo lygiagretumo valdymas (v3.8.36)

Prenumeratos paskyros (GLM, MiniMax ir kt.) dažnai priima tik ~ 1–3 vienu metu vykstančias užklausas; viršijus tai suaktyvina 429s ir atvėsimus. Tai ūmus pagal** kvotos dalis** (`qtSd/…`) deriniai, kai keli API klavišai dalijasi viena išankstine paskyra. Trys sluoksniai apsaugo bendrinamą paskyrą nuo užtvindymo.

### Vieno ryšio lygiagretumo riba (`max_concurrent`)

Kiekvienas teikėjo ryšys gali deklaruoti `max_concurrent` lubas (`provider_connections.max_concurrent`, nustatytas ryšio modal / API / DB). Palikite tuščią be jokių apribojimų. Tai vienintelė rankenėlė, kuri valdo serializacijos sluoksnį, esantį žemiau — nustato jį į tikrąją paskyros sugretinimą (pvz., GLM ~ 1, MiniMax ~ 2).

Derinant su sutvarkyta strategija, taikinys, kurio visi ryšiai yra neriboti, perduodamas, o kitas taikinys gali patenkinti užklausą. Kai veiksmas nenurodo ryšio, teikėjo paskyros strategija pasirenka iš jungčių, kuriose vis dar yra lizdas. Kai niekas negali arba kai derinys turi vieną tikslą, veiksmas, kuriame nėra jokio ryšio, laukia lizdo. Žingsnis, kuriame įvardijamas jo ryšys arba strategija išplečiama į vieną tikslą kiekvienam ryšiui, nelaukia, nebent jo teikėjas turi savo paskyros eilę: kai kiekvienas veiksmas praleidžiamas tokiu būdu, atsakymas yra `429 concurrency_limited`. Kai kombinacijoje `queueDepth` yra aukščiau `0`, abiejų tipų žingsniai palaukia iki `queueTimeoutMs`, kol bus pateiktas lizdas, kol derinys judės toliau.

### Vienalaikio modelio viršutinės ribos (`modelConcurrency`)

Ryšys gali papildomai nurodyti tikslias vieno modelio lygiagretumo ribas savo `rateLimitOverrides` žemėlapyje:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Nustatykite jį ryšio modale (** Kainos limitas nepaiso → Kiekvienam modeliui taikomų lygiagrečiųjų ribų** , vienas `model=cap` eilutėje) arba per `PATCH /api/providers/[id]` su ta pačia JSON forma. Pagrindinė semantika:

- **Viso ryšio ir konkretaus modelio:** `maxConcurrent` išlieka bendro ryšio lubos. Kai taikomi abu, abu vartai atomiškai įgyjami tuose pačiuose sudėtiniuose vartuose (`global → provider → account → model`); efektyvus elgesys yra griežtesnė taikoma riba.
- **Tiksli modelio ir rakto atitiktis:** raktas yra modelio eilutė, perduodama vykdytojui po maršruto parinkimo rezoliucijos — paprastai yra atviras priešsrovinio modelio ID (`glm-5`), o ne kliento pusės `provider/model` slapyvardis (`zai/glm-5` neatitinka `glm-5`). Vertės yra teigiamų sveikųjų skaičių vienu metu teikiamos užklausos viršutinės ribos.
- **Vietinė eilė, jokių atradimų:** perteklinių užklausų eilė vietoje su esama queue/timeout semantika (įvestos `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` priėmimo klaidos). OmniRoute neatranda ir nenurodo ankstesnės politikos — ji įgyvendina tikslias operatoriaus sukonfigūruotas ribas. Prisotintas modelio vartai niekada neišjungia teikėjo ir nesukuria nuolatinio modelio blokavimo; prieš srovę 429/cooldown/fallback elgesys išlieka klaida.
- **Kiekvienam ryšiui, vienam procesui:** viršutinės ribos yra duomenų bazės ryšiui ir laikomos atmintyje, todėl du ryšiai, pakartotinai naudojantys tą patį API raktą, nederina vienas kito.
- **Nekonfigūruota reiškia nepakeista:** praleidžiant žemėlapį (arba palikus prietaisų skydelio lauką tuščią), modelio vartai nepridedami. Konfigūracijos pavyzdys, nenurodant jokio universalaus teikėjo apribojimo:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Vieno prisijungimo dienos užklausos riba (`rpd`)

`rateLimitOverrides.rpd` nustato, kiek pokalbių užklausų ryšys siunčia per dieną. Nustatykite jį ryšio modale (** Kainos riba nepaiso → RPD** ) arba per API; `0` arba tuščias laukas reiškia, kad nėra ribos:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Nustatyti iš naujo:** `rolling` (numatytasis) skaičiuoja paskutines 24 valandas; `fixed` pradeda naują dieną `rpdResetTime` (UTC, numatytasis `00:00`).
- **Langas:** `rpdWindowHours` (1–24, numatytasis 24) sutrumpina laikotarpį, kurį dengia dangtelis. Riedėjimas skaičiuoja tiek valandų atgal. Fiksuotas skaičiuoja tokio ilgio langus nuo `rpdResetTime` ir pradeda ten kiekvieną dieną: `5` iš `00:00` iš naujo nustato 05, 10, 15, 20 ir 00 val.
- **Kas skaičiuojama:** įtrauktas kiekvienas teikėjui perduotas pokalbio bandymas, nesėkmingi ir prietaisų skydelio modelio testai. Užklausa, kurią vietinė eilė atmeta, grąžina savo vietą.
- **Ant dangtelio:** ryšys gauna `rate_limited_until` = kitą atstatymą, o užklausa siunčiama į kitą paskyrą arba kombinuotą tikslą. Nelikęs nei vieno, klientas gauna greičio ribojimo klaidą. Tai yra vietinis atsisakymas: nėra pertraukiklio gedimo, nėra modelio blokavimo.
- **Dangtelio keitimas** panaikina pauzę, kurią parašė senasis, ir toliau skaičiuoja. Teikėjo nustatytas ilgesnis atvėsimas niekada nėra sutrumpinamas ar panaikinamas.
- **Paleisti iš naujo:** skaičiai saugomi `key_value` (vardų erdvėje `rpdCounters`), įrašomi per 15 sekundžių ir išjungiant.

### Kvotos pasidalijimo užklausos serializavimas

Kai kvotos pasidalijimo siuntimas nukreipiamas į ryšį, kuris deklaruoja teigiamą `max_concurrent`, tuo pačiu metu pateikiamos užklausos** sąskaitą** yra nuosekliai suskirstyti per kiekvieno ryšio semaforą (raktas `qsconn:<connectionId>`): perteklinės užklausos** laukti eilėje** užuot užtvindę sąskaitą. Tai yra** nesėkmingas** — užpildyta eilė arba skirtasis laikas tęsiasi be tarpo, o ne kada nors atmetė siunčiamą užklausą. Įjungti** Parametrai → Atsparumas → Kvotos dalies vieno ryšio lygiagretumas** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, numatytasis įjungtas). Be `max_concurrent` ribos elgesys nesikeičia.

> Kvotos pasidalijimo maršruto parinkimo vartai (`selectQuotaShareTarget`, DRR + P2C) pats savaime yra neatidarytas ir tik _atima pirmenybę_ didelės apimties ryšiui — su vieno ryšio telkiniu, kurio negali griežtai apriboti, todėl šis semaforas iš tikrųjų yra potvynis.

### Kombinuotas atšalimo bandymas dar kartą

Kiekvienoje kombinuotoje strategijoje, išskyrus apvalų, sintezę ir konvejerį (jei įjungta), užklausa, kuri iškristalizuoja 429 SHORT trumpalaikiam atšalimui, laukia ir išsiunčiama iš naujo, o ne grąžina 429 —, tai apima Dvynių klasės TPM/RPM langus (~ 60s pakartotinis bandymas po abiejų modelių). derinys pasiekia vieno modelio normos ribą. Apribota `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`)** Nustatymai → Atsparumas** ; `COMBO_COOLDOWN_WAIT_*` env vars nustato numatytuosius nustatymus, kol ten bus išsaugota reikšmė. Jis niekada nelaukia `quota_exhausted` (užrakintas iki vidurnakčio) arba auth/not-found priežasčių. Nustačius `comboTimeoutMs`, laukimas, kuris negali baigtis iki nurodyto termino, neprasideda (#18998): kombinacija iš karto atsako galiniu atsakymu, o ne `COMBO_TIMEOUT` 504.

Taikinys, kurio užraktas baigėsi, o lėtesnis taikinys vis dar atsisakė, jau yra laisvas, todėl kombinacija pradeda papildomą raundą iš karto, o ne laukia lėtesnio. Papildomas raundas neįskaičiuojamas į `maxAttempts`, bet jo skambučiai įskaičiuojami į `maxGlobalAttempts`. Jei nepavyksta, kitą kartą reikia laukti taikinių, kurie vis dar buvo užrakinti, kai jis prasidėjo, ir šis laukimas skaičiuojamas. Nėra papildomo raundo, kai neleidžiama laukti arba kai `comboTimeoutMs` lieka mažiau laiko nei truko paskutinis raundas.

„Round-robin“ vis dar naudoja šį laukimą, kol prie vieno ryšio prisegtas „native-Codex“ posūkis.

Kombinuotame variante galima atsisakyti su `config.comboCooldownWaitEnabled: false`. Tik pažodinis `false` išjungia šias bendrinamas kombinuotas laukimas (atšalimas po išsiuntimo ir circuit-open/model-lock laukimas prieš išsiuntimą) ir jų laukimo biudžeto skirtojo laiko pratęsimas. Trūksta arba `true` išsaugo pasaulinę politiką; `true` negali įjungti visuotinai išjungto laukimo. Aiškus `targetTimeoutMs` vis tiek laimi. Šis atsisakymas nekeičia atskiro vietinio kodo pasukimo laukimo prieš išsiuntimą.

Tie patys vartai dengia išankstinį išsiuntimo atvejį (#16319): kai kiekvienas kombinacijos taikinys praleidžiamas prieš bet kokį bandymą, nes jo modelis yra trumpame laikiname blokavime, nulinio bandymo kelias laukia užrakinimo po tomis pačiomis lubomis ir išsiunčiamas iš naujo, užuot atsakęs į be užuominų `503 ALL_TARGETS_SKIPPED`. Kai laukti neleidžiama (lubos, bandymas ar biudžetas išnaudotas arba funkcija išjungta), terminalo atsakas atnaujinamas į `429 rate_limit_error` pernešantį `retry_after` / `reset_at` nuo anksčiausio pereinamojo užrakto galiojimo pabaigos; kvota, autentifikavimas ir nerasta užraktai išlaiko užuominą be užuominų 503.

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

## 5. Užklausų eilės priėmimo kontrolė (v3.8.49 · problema #6593)

**Apimtis**: vietinė, pagal porą „teikėjas+ryšys“ taikoma užklausų tempo ribojimo eilė (`open-sse/services/rateLimitManager.ts`, paremta Bottleneck), esanti vienu sluoksniu žemiau trijų anksčiau aprašytų mechanizmų.

**`maxWaitMs` riboja laukimo eilėje laiką; `executionMaxWaitMs` riboja vykdymą.**
Šie du parametrai sąmoningai atskirti, ir nei vienas kito nevaldo.

`resilienceSettings.requestQueue.maxWaitMs` yra **laukimo eilėje biudžetas**: jis apima laukimo teikėjo laisvos vietos ir vėlesnį būvimą būsenoje QUEUED laiką, o jo laikmatis išvalomas tuo momentu, kai užduotis išeina iš QUEUED būsenos ir pradedama vykdyti (`rateLimitManager.ts`, `wrappedFn`). Užklausa, šį biudžetą viršijanti, niekada nepasiekia pirminio (upstream) serverio. Numatytoji reikšmė — 30000 ms; ją pateikia `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` faile `src/lib/resilience/settings.ts`, o užfiksuoja `tests/unit/ratelimit-admission-control-6593.test.ts`, todėl pakeitus šią reikšmę tas testas paraus, o ši pastraipa tyliai nepasens.

`resilienceSettings.requestQueue.executionMaxWaitMs` yra tai, ką Bottleneck gauna kaip užduoties `expiration`; šio laikmačio laikas pradedamas skaičiuoti tik po išsiuntimo (dispatch). Tai apsauginis ribojimas vykdytojams, kurie patys neturi upstream skirtuoju laiko, ir jis padidinamas iki paties vykdytojo fetch pradžios skirtuoju laiko, jei tas yra ilgesnis, todėl negali nutraukti sveiko, jau vykstančio atsakymo. Numatytoji reikšmė — 600000 ms (10 min.).

Eilės biudžeto padavimas į `expiration` yra tai, kas anksčiau nutraukdavo neinkrementinius šliuzus darbo eigoje — jie teisėtai veikia minutes iki pirmųjų baitų — ir būtent dėl to expiration paviršiuje pasirodo kaip `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), o eilės biudžetas turi eilės skirtuoju laiko kodą. Bet kurį iš jų galima pakeisti per `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (aplinkos kintamieji) arba valdymo pulte
(**Nustatymai → Atsparumas**). Normalizuojant abu apribojami nuo 1 ms iki 24 val.

**Pirmenybė abiem atvejais:** aplinkos kintamasis nustato tik _numatytąją_ reikšmę. Reikšmė, išsaugota
`resilienceSettings.requestQueue` (valdymo pulto / API pataisa, saugoma
`key_value`), turi pirmenybę prieš ją, o pagal ryšį nustatyta
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` — prieš pastarąją. Todėl nustačius aplinkos kintamąjį dieginyje, kuriame jau yra išsaugota reikšmė, niekas nepasikeičia — vietoj to išvalykite arba atnaujinkite išsaugotą nustatymą.

Buvimą eilėje riboja `maxWaitMs`; toliau aprašomas `maxQueueDepth` riboja, kiek kvietėjų vienu metu gali būti eilėje.

**Atsakymo kūne nurodyti pakartojimai: tempas arba blokavimas.** 429 atsakymo kūnas gali pats nurodyti laukimo laiką
(Gemini `RetryInfo.retryDelay`, tekstas „retry after Ns“), kurį nuskaito
`updateFromResponseBody`. Laukimo laikas, kuris telpa į ryšio `maxWaitMs`, yra tempas: ribotuvas tam laikui ištuština savo rezervuarą, o eilėje laukiančios užklausos išsiunčiamos, kai jis vėl pripildomas. Laukimo laikas, ilgesnis nei `maxWaitMs`, nėra kažkas, ko eilė galėtų išlaukti — Gemini į išnaudotą dienos kvotą atsako su
`retryDelay: "86399s"`. Perduota `Retry-After` ant atkurtos 429 klaidos (#16528) jau verčia atsarginį variklį užrakinti modelį tam laiko langui, tačiau papildomas ribotuvo pristabdymas tam pačiam laikui vis tiek sustabdytų bet kurį kvietimą, pasiekiantį raktą per anksti (pavyzdžiui, po atsparumo atstatymo), visam `maxWaitMs` laikui. Kai toks laukimo laikas gaunamas iš tipizuoto Google `RetryInfo`
elemento (kurio kilmė — `google_rpc_retry_info`) ir rakto ribotuvas jau yra priskirtas modeliui (žr. `getLimiterKey`), 429 vietoj to tampa modelio blokavimu tame ryšyje (`lockModelForLongBodyRetry` faile
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, apribota 24 val.), o ribotuvas paliekamas nepristabdytas. Paskyros pasirinkimas tą blokavimą praleidžia per
`isModelLocked()`, kaip ir combo išankstinio išsiuntimo kontrolė taikiniams, pririštiems prie ryšio. Antigravity, kurio ribotuvas taikomas pagal kvotų šeimą, blokavimas taikomas konkrečiam modeliui, kaip ir kiti jo kvotų blokavimai. Kliento prašytas vardas taip pat blokuojamas, kai pseudonimas jį išsprendė į tą modelį, nes tos patikros naudoja prašomą vardą; jis blokuojamas tiksliai (`lockExactModel`), todėl pseudonimas, kertantis antigravity kvotų šeimą arba codex apimtį, niekada neužrakina savojo. Laisvo teksto užuomina, netipizuotas `retryDelay` arba visam ryšiui bendras ribotuvas išsaugo pristabdymą. Kai ribotuvas, kurį ką tik atstatė 429 kelias, vis dėlto pristabdomas, kvietėjas, kurio likęs eilės laikas baigiasi anksčiau nei pristabdymas, iš karto atmetamas su eilės skirtuoju laiko kodu
(`checkLimiterPause`), o ne išlaukia to laiko; užfiksuota pabaiga pritvirtinama prie momentą prieš ribotuvo sukūrimą, kuriame Bottleneck pradeda savo atnaujinimo laiką, o bet koks vėlesnis rezervuaro pakeitimas ją užmiršta. Tai padengia
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` ir
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — pasirenkamas priėmimo apribojimas (nauja).** `resilienceSettings.requestQueue.maxQueueDepth`
riboja, kiek užklausų vienu metu gali laukti eilėje (dar neišsiųstų) vienam
teikėjui+ryšiui. Kai eilėje jau yra `maxQueueDepth`
užklausų, nauja užklausa greitai atmetama su tipizuota
`code: "RATE_LIMIT_QUEUE_FULL"` klaida **dar prieš** jai apskritai pasiekiant `limiter.schedule()`
— todėl atmetimas yra pigus ir įvyksta anksčiau nei bet koks tolesnis
tos užklausos prompt glaudinimo / vertimo darbas. Numatytoji reikšmė `0` =
išjungta, išsaugant esamą neribotos eilės elgesį; ribojama 0–100000.
Pakeiskite per `RATE_LIMIT_MAX_QUEUE_DEPTH` (aplinkos kintamąjį) arba
`resilienceSettings.requestQueue.maxQueueDepth` (valdymo pulto / API pataisa).

Pati priėmimo patikra yra grynoji funkcija
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), todėl
ją galima testuoti vienetais be tikro Bottleneck ribotuvo.

> RFC, kuris atvėrė #6593, taip pat pasiūlė `bypassCompressionOnRateLimit`
> vėliavėlę. Šio repo `open-sse/services/compression/` konvejeris yra
> prompt/konteksto glaudinimas išsiunčiamoje LLM užklausoje (`chatCore.ts`,
> maždaug ties `resolveCompressionSettings`/`selectCompressionStrategy` bloku),
> o ne HTTP atsakymo glaudinimas sintetintuose 429 atsakymų kūnuose — nėra
> atitinkamo kodo kelio tiesioginei aplenkimo vėliavėlei. Tas prompt
> glaudinimo žingsnis šiuo metu taip pat vykdomas _prieš_ `withRateLimit()`
> užklausų konvejeryje, todėl pertvarkymas, kad jis būtų praleidžiamas esant
> atmetimui dėl pilnos eilės, yra atskiras, didesnis pakeitimas nei šio issue
> apimtis; jis sąmoningai **ne**buvo įgyvendintas čia ir paliktas kaip tęstinis
> darbas, jei CPU taupymo nauda verta pertvarkymo rizikos.

### Užklausų dažnio ribojimo automatinio įjungimo apsauginis tinklas ir ryšių apsauga (`rateLimitProtection`)

**Automatinio įjungimo apsauginis tinklas** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, numatytoji reikšmė `true`):
Pagal numatymą OmniRoute automatiškai įjungia užklausų dažnio ribojimo eilės apsaugą visiems aktyviems API rakto teikėjo ryšiams (`getProviderCategory(provider) === "apikey"`). Tai užtikrina, kad gaunamos užklausos į dažniui jautrius išorinius API raktus yra dedamos į eilę ir ribojamos per Bottleneck, o ne staigiai plūsta ir sukelia išorines 429 klaidas. Apsauginį tinklą galima pakeisti per `RATE_LIMIT_AUTO_ENABLE` aplinkos kintamąjį (`false`/`0`/`off` išjungia, `true`/`1`/`on` priverstinai įjungia), kuris turi pirmenybę prieš išsaugotą valdymo skydo nustatymą (**Nustatymai → Atsparumas** / `PATCH /api/resilience`).

**Atskirų ryšių `rateLimitProtection` semantika:**
Atskirų ryšių užklausų dažnio ribojimo apsauga stebima per `rateLimitProtection` loginį lauką teikėjo ryšiuose (išsaugomą kaip `rate_limit_protection` SQLite):

- **Aiškiai įjungta (`rateLimitProtection === true`)**: Užklausų dažnio ribojimo apsauga aiškiai įjungta šiam ryšiui, nepriklausomai nuo teikėjo kategorijos ar to, ar automatinio įjungimo apsauginis tinklas įjungtas.
- **Aiškiai išjungta (`rateLimitProtection === false`)**: Išjungia aiškią apsaugą, bet **ne**išima aktyvaus API rakto ryšio iš globalaus automatinio įjungimo apsauginio tinklo. Funkcijoje `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) `false` ir `undefined` yra lygiaverčiai: tik `rateLimitProtection === true` laikomas aiškiu perrašymu. Jei `rateLimitProtection` yra `false` (arba nenustatytas), aktyvus API rakto ryšys vis tiek atitinka automatinio įjungimo sąlygą ir lieka apsaugotas užklausų dažnio ribojimo.
- **Nėra galimybės atsisakyti atskiram ryšiui**: Operatorius šiuo metu negali išreikšti „šis vienas aktyvus API rakto ryšys turi veikti be užklausų dažnio ribojimo eilės apsaugos“, išlaikydamas automatinį įjungimą aktyvų kitiems. Norint visiškai leisti API raktų ryšius be užklausų dažnio ribojimo eilių, apsauginis tinklas turi būti išjungtas globaliai (`RATE_LIMIT_AUTO_ENABLE=false` arba `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Palaikomi rašymo keliai:**

- **`POST /api/rate-limits`**: Palaikomas valdymo rašymo kelias, perjungiantis `rateLimitProtection` ryšiui (`{ connectionId: string, enabled: boolean }`). Iškvietus su `enabled: true` aiški apsauga įjungiama; iškvietus su `enabled: false` aiški apsauga pašalinama (nors aktyvūs API raktų ryšiai vis tiek lieka padengti globaliu apsauginiu tinklu, jei automatinis įjungimas įjungtas).
- **`PUT /api/providers/[id]`**: Sąmoningai **ne**priima ir neperjungia `rateLimitProtection` (#11278). Teikėjo ryšio metaduomenų atnaujinimas per `PUT /api/providers/[id]` niekada nepakeis išsaugotos užklausų dažnio ribojimo apsaugos būsenos.

---

## 6. Lėto srauto pralaidumo stebėjimo priemonė (#9709)

Pasirenkama `resilienceSettings.streamRecovery.throughputWatchdog` apsauga aptinka prieš srovę, kuri vis dar siunčia gabalus, bet sukuria asistento išvestį, mažesnį už sukonfigūruotą naudingos išvesties spartą. Jis sąmoningai skiriasi nuo tuščiosios eigos skirtojo laiko: širdies plakimai ir metaduomenys nenustato iš naujo nei laikmačio, nei pažanga. Tai taip pat skiriasi nuo sunkaus bandymo termino (#9153), kuris išlieka absoliučia saugia riba, nepaisant išvesties kokybės.

Kad sargybinis šuo galėtų nutraukti, jam reikalingas apšilimo laikotarpis, po kurio eina visas langas. Jis skaičiuoja teksto deltus iš pokalbių užbaigimų ir atsakymų API išvesties įvykių (konservatyvus UTF-8 baitų tarpinis serveris), nepaiso tik naudojimo ir tuščių įvykių ir sustabdo sprendimo priėmimą, kol vyksta įrankių iškvietimo ar samprotavimo įvykiai. Jis yra išjungtas pagal numatytuosius nustatymus ir gali būti įjungtas naudojant `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ši env reikšmė tik įveda numatytąjį — laimi išsaugotas `resilienceSettings.streamRecovery.throughputWatchdog.enabled` loginis; žr. šio vadovo viršuje pateiktą pastabą dėl env-vs-dashboard pirmenybės); langas, apšilimas, minimalus greitis ir mažiausia išmatuojama galia yra apriboti įprasto atsparumo nustatymų normalizavimo sluoksniu.

Kai įjungta, stebėjimo nutraukimas taikomas tik aktyviam bandymui prieš srovę. Prieš bet kokius klientui matomus baitus, esamas tos pačios paskyros ankstyvo atkūrimo kelias gali iš naujo atidaryti bandymą. Po commit srautas niekada aklai neperleidžiamas; tik esama saugaus tarpinio srauto tęsimo sutartis gali susiūti galūnę. Užbaigimas lieka vienu kadru, todėl naudojimo apskaita ir semaforo išleidimas nesidubliuoja.

---

## 7. Būsenos perstatymas prieš srautą (neteisingai nurodytos kvotos klaidos)

**Taikymo sritis:** vienas prieš srovę esantis šliuzas, kuris praneša apie laikiną kvotos išnaudojimą ir netinkamą HTTP būseną.

**Paskirtis:** ištaisyti klaidinančią būsenos BEFORE klasifikaciją, kad paskesni vartotojai (atsarginis variklis, kombinuotas agregavimas, kliento atsakymas) matytų tikrąjį gedimo pobūdį, kurį galima pakartoti.

Kai kurie šliuzai signalizuoja TEMPORARY kvotos išnaudojimą, o HTTP būsena yra nebandoma. `agentrouter.org` grąžina `403` (kartais `400`) su kinišku korpusu (`用户额度不足` / `额度不足`) vietoj standartinio `429`. Tokie klientai kaip Claude Code“ traktuoja `403` kaip nuolatinį ir nutraukia seansą, o be pataisymo atsarginis variklis jį klasifikuotų kaip `AUTH_ERROR` o ne kvotos įvykį.

**Įgyvendinimas:**

- Registro + atitikmuo: `open-sse/config/upstreamStatusRestatement.ts` — teikėjo taisyklių sąrašas (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), suderintas per `applyStatusRestatement()`.
- Skambinimo svetainė: `providerFailure:` blokas `open-sse/handlers/chatCore.ts` (apie 3654 eilutę), iškart po to, kai `parseUpstreamError()` išanalizuoja atsakymą prieš srovę su klaida HTTP būsena (`!providerResponse.ok`), ir prieš atliekant bet kokį klasifikavimą, todėl kiekvienas paskesnis vartotojas mato pataisytą būseną. Klaidos, įterptos `200` SSE sraute, eina atskiru, vėliau srauto analizavimo keliu ir yra** ne** Šis kabliukas šiandien — žinomą apribojimą, kuris dar nereikalingas agento maršrutizatoriaus klaidingai būsenai (kuri pasirodo kaip klaida HTTP būsena).
- Tinkamumas bandyti dar kartą: `429` yra `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), todėl iš naujo nurodytos klaidos atsiranda tikras pakartotinio bandymo langas, o ne pasirodo kaip miręs `403`.
- Sintetinis `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) yra tik tai, ką pakartotinis atsakymas nurodo** klientas** ; Tai nėra pati ryšio vidinė cooldown/lockout trukmė — kurią atskirai valdo tas mechanizmas, kuris iš tikrųjų apdoroja pakartotinę klaidą (ryšio atšalimo didėjantis atsitraukimas, §2, bazinis `3s` API rakto teikėjams; arba Model Lockout, §3, kiekvienam modeliui kvotos teikėjams, pvz., agentrouter). Maršrutizatorius gali tapti tinkamas pakartotiniam vidaus bandymui anksčiau nei 60-ųjų langas, kurį jis reklamuoja klientui — tyčia, o ne klaida.

Permanent errors (agentrouter's `无权访问模型` — no access to this model) are NEVER restated: `excludeMarkers` vetoes the rule even when `textMarkers` hit, so the error keeps its original status and nothing retries it forever. The matching provider classification rule (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) is consulted by `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ the generic apikey-category `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — currently agentrouter-exclusive via the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in `providerErrorRules.ts`). The rule's declared 6h cooldown flows through as `fallbackResult.baseCooldownMs`, but it still feeds the pre-existing per-model-quota lockout path (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, unchanged by #10334 except for the cooldown source): it is clamped down to the operator's `mlSettings.maxCooldownMs` (default `1_800_000ms` / 30min), like every other model lockout, and the _persisted lockout reason_ stays the pre-existing hardcoded `"forbidden"`, not the rule's `"auth_error"` — only the cooldown duration is honored end-to-end, not the reason string. The connection itself stays active; sibling models on the same connection are unaffected.

Atnaujintos kvotos klaidos (`额度不足`) pasiekia tiekėjo taisyklę gamyboje (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, nėra deklaruoto savo — atšalimo, taikomas patvarumo sluoksnio sumažintas atsitraukimo numatytasis nustatymas). Kadangi #10334, `scope` `ProviderErrorRuleMatch` IS sunaudojama nuo galo iki galo, bet** tik** teikėjams, esantiems `HONORS_RULE_LOCK_SCOPE_PROVIDERS` leidžiamajame sąraše (`providerErrorRules.ts` — šiandien tik `"agentrouter"`, ribojamas per `honorsRuleLockScope()`). Kiekvienam kitam teikėjui `scope` išlieka informacinis, lygiai taip pat, kaip ir anksčiau #10334. `checkFallbackError` atitinka suderintos taisyklės apimtį kaip `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) yra bendra apsauga, kuri patvirtina, kad `ruleScope` tikrai saugu gerbti kaip ryšio masto, savaime atkuriantis signalas (apimtis `"connection"`, priežastis `quota_exhausted`, niekada `permanent`, niekada `creditsExhausted` — apsauga nuo būsimos taisyklės susiejimo `"connection"` su nuolatine paskyros būsena). Du vartotojai tai vadina:

- **Patvarumas** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): užuot patekęs į perėjimo teikėją** pagal modelį** blokavimo šaka (agentrouter yra `passthroughModels: true` → `hasPerModelQuota()` grąžina `true`), taiko** laikinas ryšio atšalimas** — `testStatus: "unavailable"` + `rateLimitedUntil`, niekada nėra terminalo būsenos (`credits_exhausted`/`banned`/`expired`) — todėl ryšys atsistato savaime pasibaigus atšalimui, o ne rankiniu būdu iš naujo nustatyti kredencialus. Praleista jungtims su `disableCooling: true` (#2997): šis atsisakymas taip pat praleidžia blokavimą pagal modelį, todėl ryšys išlieka nukreipiamas (žr. toliau esantį skyrių „Aušinimo pagal ryšį atsisakymas“).
- **Tos pačios užklausos kombinuotas maršrutas** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ta pati apsauga žymi ryšį su atmintyje esančiu `exhaustedConnections` rinkiniu, raktu `${provider}:${connectionId}`. Taip praleidžiamas tik likęs SAME-REQUEST taikinys, kuris _pati jau neša tikslią `connectionId`_ savo tiksliniame objekte (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` prieš `exhaustedConnections` paiešką) — paprastas modelių sąrašo derinys, kuriame broliai ir seseriai neturi prisegtų `connectionId` savo pačių ir tik iš vieno siuntimo `X-OmniRoute-Selected-Connection-Id` pataiko į tą pagrindinį mačą. Šiuo įprastu atveju tikroji apsauga nuo likusios kojos, pakartotinai naudojant ką tik išnaudotą paskyrą, yra NOT šis rinkinys — tai yra aukščiau esantis išliekamumo sluoksnis (ryšio `rateLimitedUntil` dabar yra ateityje) kartu su ta pačia apsauga, slopinančia `transientRateLimitedProviders` dėl gedimo (žr. „Dviejų pakopų dizainas“ ir kodo komentarą `isAgentrouterConnectionQuotaScope` šakoje ir su tuo, `combo.ts` `allowRateLimitedConnection` leidimas (`open-sse/services/combo.ts:1005-1013`, `targetExhaustion.ts`) veikia NOT likusioms teikėjo dalims, todėl kredencialų pasirinkimo `rateLimitedUntil` filtras (`src/sse/services/auth.ts:1238`) laikomas normaliai, o likusi dalis pasirenka kitą, vis dar tinkamą agento maršrutizatoriaus ryšį `:2734-2738` arba sugenda, — nėra atšaldomo prisijungimo būdo.

### Dviejų etapų projektavimas: būsenos pakartotinis nustatymas, tada klasifikavimas

Būsenos perteikimas (`upstreamStatusRestatement.ts`) ir teikėjo klasifikavimo taisyklės (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) yra atskiri registrai, kurie įvedami tiek teikėjo ID, tiek teksto žymekliuose, tačiau jie veikia skirtingose vietose ir tarnauja skirtingiems tikslams: perrašant HTTP būseną perrašoma `chatCore.ts` pradžioje; klasifikavimo taisyklės pasirenka atsarginį `reason` ir užrakina `scope` (`model` / `provider` / `connection`) `checkFallbackError()` (`open-sse/services/accountFallback.ts`) viduje.

Klasifikavimo taisyklės mato tik visą klaidą** tekstą** (reikia, kad atitiktų kūno žymeklius, pvz. `额度不足`) teikėjams, išvardytiems `FULL_TEXT_RULE_PROVIDERS` leistinų sąraše `providerErrorRules.ts` — šiuo metu tik `"agentrouter"`. Už kiekvieną kitą** įmontuotas katalogas** teikėjas, `checkFallbackError` perduoda `getProviderErrorRuleMatch` tik struktūrinę klaidą (`{code, type}`), kurios pakanka header/status/code-based taisyklėms, bet aklina teksto žymenims. Pagalbininkas `resolveRuleMatchBody()` atlieka šį pasirinkimą: visas klaidos tekstas leidžiamų teikėjų sąraše, kitu atveju struktūrinė klaida. Pridedant a** įmontuotas** teikėjas į `FULL_TEXT_RULE_PROVIDERS` yra aiškus teikėjo pasirinkimas. — jis egzistuoja, todėl numatytasis kiekvieno sąraše neįtraukto teikėjo kelias lieka nepakitęs baitais už baitą.

Taisyklės `scope` (`model` / `provider` / `connection`) yra atskiras pasirinkimas nuo `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` ją pateikia tik kaip `fallbackResult.ruleScope`, o paskesni vartotojai ją vertina tik kaip bet ką kitą nei informacinę etiketę, skirtą teikėjams tame pačiame faile esančiame `HONORS_RULE_LOCK_SCOPE_PROVIDERS` leistinų sąraše (šiandien `"agentrouter"` `honorsRuleLockScope()` — Žr. aukščiau esantį skyrių „Pakartotinės kvotos klaidos“, kad sužinotumėte, ką iš tikrųjų daro `scope: "connection"` atitiktis, kai teikėjas yra tame leidžiamųjų sąraše.

**#11104 — operatoriaus paskelbtos taisyklės apeina abu leidžiamuosius sąrašus.** Operatorius gali deklaruoti vienam teikėjui skirtą taisyklę vykdymo metu naudodamas `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) neredaguodamas šio failo. Operatoriaus taisyklės blokavimas už `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — leidžiamųjų sąrašų, skirtų apsaugoti** numatytasis** Įtaisytųjų katalogo taisyklių veikimas — padarytų nustatymų mechanizmą inertišką kiekvienam teikėjui, išskyrus tuos, kurie ten jau yra išvardyti, nes taisyklės paskelbimas jau yra aiškus operatoriaus pasirinkimas. `resolveRuleMatchBody()` ir `honorsRuleLockScope()` pirmiausia patikrina `hasOperatorRuleForProvider()` : operatorius, turintis operatoriaus taisyklę, gauna neapdorotą klaidos tekstą ir paiso jo deklaruoto `scope`, neatsižvelgiant į tai, ar jis taip pat rodomas bet kuriame leidžiamajame sąraše.

**Operatoriaus paskelbtos taisyklės** (`OperatorProviderErrorRule`): kiekviena taisyklė turi pasirenkamą `status` ir pasirenkamą `match` (paprasta, didžiųjų ir mažųjų raidžių nejautri klaidos teksto poeilutė, niekada RegExp, todėl ji negali sukelti ReDoS) ir turi nustatyti bent vieną iš dviejų. Kai abu yra nustatyti, jie yra AND-ed; praleistas laukas atitinka bet ką, todėl `{match: "insufficient_quota"}` atitinka bet kokią būseną, kurioje yra tas kodas. Pirmoji atitikimo taisyklė laimi. `cooldownMs` priima iki 30 dienų; iš viso daugiausia 50 taisyklių.

**Numatytieji nustatymai** (`settings.providerErrorDefaults`, pasirinkti, nustatyta per `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` su `cooldownMs` nuo 1 minutės iki 30 dienų. Numatytasis nustatymas taikomas tik tada, kai neatitinka jokios operatoriaus taisyklės ir integruoto katalogo taisyklės, ir tik 402, 403, 408, 429 ir 5xx klaidoms. Užklausos formos klaidos (400, 404, 409, 413, 422) ir tuščios 401 tvarkomos pačios. Jei nėra aiškaus `reason`, priežastis kyla iš būsenos, lygiai taip pat, kaip tai daro `classifyError`. Numatytosios reikšmės paskelbimas skaičiuojamas kaip `hasOperatorRuleForProvider()` operatoriaus taisyklė, todėl jo `scope` (numatytasis `"connection"`) laikomasi. Veiksmingas numatytųjų parametrų atšaldymas yra ilgesnis iš jo `cooldownMs` ir paties teikėjo užuominos pakartotinai (`Retry-After`, `x-ratelimit-reset` arba užuomina dėl atstatymo korpuse, tą pačią užuominą variklis gerbia, kai įjungtas ryšio atšaldymo nustatymas „naudoti prieš srovę bandomus pakartotinius patarimus“), todėl numatytasis nustatymas gali ištempti trumpą užuominą prieš srovę, bet niekada nesutrumpinti. Aiškioji operatoriaus taisyklė išlaiko tikslų `cooldownMs`. Nei taisyklė, nei numatytasis nustatymas neapeina `markAccountUnavailable` prisijungimo ir vėsinimo apsaugos: aktyvus, ilgesnis vėsinimas niekada netrumpinamas ir terminalo būsena niekada neperrašoma. Integruoti teksto detektoriai, kurie veikia anksčiau `checkFallbackError` (išnaudoti kreditai, dienos kvota, paskyra išjungta), vis dar turi pirmenybę savo frazėms.

**Žinomas tarpas — `providerRuleRegistry` niekada nekonsultuojamas dėl HTTP 400.** `checkFallbackError` `BAD_REQUEST` šaka klasifikuoja būseną 400 tik per savo šablonų masyvus (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` ir tt `accountFallback.ts`) ir grįžta prieš pasiekiant `configuredRule`/`getProviderErrorRuleMatch` šaką virš jos. Integruota katalogo taisyklė (arba operatoriaus taisyklė) su `status: 400` galioja sintaksiškai, bet niekada neįsijungia. Nė viena esama taisyklė šiandien netaikoma 400, todėl — niekam nedaro įtakos gamyboje, tačiau būsimai 400 taisyklei reikia pirmiausia paliesti šią šaką, o tai yra didesnis pakeitimas nei pridėti taisyklę (ji perklasifikuoja 400 kiekvienam teikėjui, kuris jau remiasi šablono masyvo elgesiu) ir nėra tinkamas pridėti vieno teikėjo taisyklę.

### Pridedamas naujas kvotos neatitinkantis šliuzas

1. Užregistruokite vieną taisyklių masyvą `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Laikyti konkretų `textMarkers` teikėją; niekada pakartotinai nenaudokite bendrinių angliškų frazių, kurios susiduria su `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Pasirinktinai užregistruokite klasifikavimo taisykles `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), kad pasirinktumėte tinkamą užrakto apimtį (`connection` visos paskyros kvotai, `model` kiekvieno modelio klaidoms). Šis veiksmas galioja tik gamyboje tiems teikėjams, kurių taisyklėms reikalingas visas klaidos tekstas (turinio žymekliai): pridėkite teikėjo ID prie `FULL_TEXT_RULE_PROVIDERS` tame pačiame faile — kitaip `checkFallbackError` taisyklei visada pateikia struktūrizuotą `{code, type}` klaidą, o pagrindinio teksto taisyklė niekada neatitiks tiesioginio srauto. Taisyklėms, kurios atitinka tik `status`/`headers` (pvz., Opencode ar Minimax), šio pasirinkimo nereikia. Atskirai, jei taisyklė deklaruoja `scope: "connection"`, o tikslas yra tikrasis viso ryšio atvėsimas ir tos pačios užklausos kombinuotas praleidimas (ne tik informacinė etiketė), pridėkite teikėjo ID prie `HONORS_RULE_LOCK_SCOPE_PROVIDERS` tame pačiame faile — štai kas apriboja `isAgentrouterConnectionQuotaScope()` -style suvartojimą `markAccountUnavailable()` (`src/sse/services/auth.ts`) ir `applyComboTargetExhaustion()` `open-sse/services/combo/targetExhaustion.ts`); be jo `scope` vis tiek teka per `fallbackResult.ruleScope`, bet niekas jo neveikia.
3. Pridėkite vienetų testus, atspindinčius `tests/unit/upstream-status-restatement.test.ts` ir `tests/unit/agentrouter-error-rules.test.ts` (įskaitant nenuolatinius / nekreditusIšnaudotus apsauginius elementus ir — jei teikėjui reikia leistinų sąrašo — testas, kuriame teigiama, kad `resolveRuleMatchBody()` pateikia visą tekstą tik to teikėjo).

Jokių `chatCore.ts`, `classifyError` ar kombinuotų pakeitimų nereikia.

#### Užraktas su išėjimo kibiru (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (atvirojo kodo šeima) teikėjai laikomi IP segmentais prieš srovę (atvirojo kodo nemokama pakopa yra IP segmentai, o ne paskyros segmentai — žr #9611): a status-429 klasifikuojamas `quota_exhausted`** arba** `rate_limit_exceeded` atšaldo kiekvieną leidžiamų sąraše esantį šeimos ryšį, kurio paskutinis žinomas išėjimas IP sutampa su nepavykusio ryšio jungtimi, prieš pasukant juos bandant — išvengti N-1 garantuotų ir nesėkmingų skambučių prieš srovę (tokios pačios formos kaip #10460/#10525). `rate_limit_exceeded` įtrauktas sąmoningai: `markAccountUnavailable` kelyje atvirojo kodo taisyklės niekada nesutampa (ne headers/body perduodamas `checkFallbackError`, atvirasis kodas ne `FULL_TEXT_RULE_PROVIDERS`), todėl 429, kurio turinys yra prenumeratos kvotos tekstas ("pasiektas mėnesio naudojimo limitas"), klasifikuojamas kaip `quota_exhausted` pagal atšaukimą `accountFallback.ts` `buildSubscriptionQuotaFallback`; `status_429` taisyklė visada pasiekiama — o be kvotos teksto 429 (paprastas greičio apribojimas) pagal `status_429` taisyklę klasifikuoja kaip `rate_limit_exceeded` ir vis tiek atvėsina IP šeimą. Į leidžiamų paslaugų sąrašą įtrauktam teikėjui IP sugrupuotos spartos riba yra toks pat signalas, kaip išnaudota kvota. Sąžiningos ribos:

- **Geriausias pastangas** : užraktas išsprendžia paskutinį žinomą ryšio `egress_ip` iš `proxy_logs` (24 val. langas, sinchroninis, be talpyklos). Šalta talpykla (išėjimas IP niekada nebuvo zonduotas) arba jokios eilutės → nutrūkęs ryšys vis dar aušinamas šaka (įrašyta kaip šiandien), tik joks brolis ir sesuo neužrakinta.
- **Niekada ne terminalas** : atvėsimas yra kvotos lango atnaujinimas (`testStatus: "unavailable"`); nuolatinė būsena niekada nėra gaunama iš IP lygio signalo. `disableCooling` jungtys visiškai praleidžia šaką.
- **Užrakinkite į leidžiamų sąrašą įtrauktos šeimos detalumo pakeitimus** : tai apimties pakeitimas, ne tik optimizavimas. „Opencode“ yra `passthroughModels` tiekėjas, todėl prieš šią šaką 429 gamino blokavimą pagal MODELĮ; dabar jis sukuria ryšio cooldown —, įskaitant operatoriui, kuris naudoja vieną ryšį be jokio brolio. Tai yra detalumas, kurį atvirojo kodo taisyklių lentelė jau skelbia teisinga (`scope: "connection"`, `providerErrorRules.ts`), iki šiol niekada nebuvo laikomasi, nes atvirojo kodo nėra `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Filialas rašo pats sugedusio ryšio atšalinimo + `backoffLevel`, atspindėdamas ryšio apimties agento maršrutizatoriaus šaką, ir grąžina — kad modelio blokas ir toliau nurodytas bendrasis kelias niekada nepasiekiamas.
- **Komplekte** : kaip ir agentrouter atšaka, taikymo sritis sąmoningai ignoruoja `persistUnavailableState`/`isCombo` pažeminimą, kombinuotas skambutis taikomas 429. Modelio blokavimas nėra silpnesnė šios apimties forma, tai yra neteisingas vienetas: jis nieko nesako apie išnaudotą IP, todėl kombinuotas sukimasis ir toliau sudegintų vieną skambutį, kuriam garantuotai nepavyko.
- **Brolių saugumas** : brolis ir sesuo, kuris jau yra terminale (banned/credits_exhausted) arba jau yra ilgiau atvėsęs, niekada neperrašomas.
- **Išskirtinis leidimų sąrašas** : `EGRESS_BUCKETED_LOCK_PROVIDERS` platinimas yra aiškus savininko sprendimas; nėra bendrų laidų (modelis #10334/#10419). Užklausa su seserimi susieja tą patį leidžiamųjų sąrašą, o ne kartoja jį kaip SQL literalą, todėl jo išplėtimas lieka vienos eilutės pakeitimu.
- **Išėjimo IP sukimasis į abi puses** : peržvalgos langas (24 val.) yra daug platesnis nei išėjimo IP talpyklos TTL (5 min.), todėl „paskutinis žinomas IP“ yra istorija, o ne dabartinė būsena. Jei ryšio tarpinis serveris pasisuko lange, užraktas gali** panele** tikrai bendrinamas IP (įrašytas IP yra naujas, neišnaudotas) — ir simetriškai jis gali** atvėsinti brolį ir seserį, kuris nuo to laiko pasisuko** nuo išsekusio IP. Antrasis atvejis kainuoja vieną atvėsimo langą; abu yra priimtinos geriausios istorijos žvalgybos pastangų ribos.
- **Kaina** : du riboti `proxy_logs` nuskaitymai (filtruojama per langą per `idx_pl_timestamp`), tik 429 dažniu. Naujo indekso nėra (migracija 134 YAGNI). Išmatuota pagal realaus eismo DB vidutinio dydžio kopiją; didelio našumo egzempliorius turi proporcingai daugiau eilučių tame pačiame lange.

---

## Kitos atsparumo savybės

- **22 maršruto parinkimo strategijos** (prioritetas, svertinis, apvalus, konteksto relė, užpildymas pirmiausia, p2c, atsitiktinis, mažiausiai naudojamas, optimizuotas sąnaudoms, iš naujo nustatomas, iš naujo nustatytas langas, galiojimo laikas pirmiausia, aukštis, pagal kvotą, griežtai atsitiktinis, automatinis, lkgp, kontekstui optimizuotas, talpyklos optimizuotas, suliejimas) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Iš naujo nustatyti maršrutą** (v3.8.0) — teikia pirmenybę ryšiams pagal kvotos nustatymo iš naujo laiką.
- **Fono režimo pablogėjimas** — Responses API užklausa, einanti per pokalbių užbaigimus, praranda `background: true` ir užbaigiama sinchroniškai su įspėjimu žurnale. Tiekėjai, kurie tiesiogiai naudoja Responses API jo dar nepalaiko: žr. [Trikčių šalinimas](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dinaminis įrankio limito aptikimas** — atsisako tiekėjų, kai pasiekia įrankių skaičiaus apribojimus.
- **Avarinis atsarginis atšaukimas** — valdomas `OMNIROUTE_EMERGENCY_FALLBACK`; operatoriai gali jį nepaisyti puslapyje Funkcijų vėliavėlės nepaleidę iš naujo. Kombinuoti taikiniai ir automatiniai zondai (prietaisų skydelio paskyros testas, kombinuotas tiesioginis testas, vertinimai) niekada to neatlieka, todėl bandymas praneša apie pačios išbandytos paskyros klaidą.

---

## Kai pats OmniRoute nepasiekiamas

Tiekėjo grandinės pertraukiklis, ryšio aušinimas ir modelio užraktas veikia šliuzo viduje. Jei klientas negali pasiekti šliuzo, jis gauna ryšio klaidą. OmniRoute negali perimti tos nesėkmės. Klientas nusprendžia, ar bandyti dar kartą ir kokį pranešimą rodyti.

OmniRoute greitai sugenda ir nesiunčia automatinio kliento atsarginio ryšio. Siunčiant užklausas tiesiai tiekėjui, kai šliuzas neveikia, bus praleisti biudžetai, pagrindinės strategijos, apsauginiai turėklai ir užklausų žurnalai, be to, be įspėjimo būtų apmokestinta paties vartotojo paslaugų teikėjo paskyra. Norėdami naudoti klientą be OmniRoute, perjunkite jį aiškiai:

- `omniroute config disconnect claude` (arba `codex`) nukreipia klientą atgal į savo teikėją. Jis veikia, kai šliuzas yra sustabdytas: redaguoja tik kliento konfigūracijos failą ir pakartotinai naudoja atsargines kopijas `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (arba `codex`) nukreipia klientą atgal į OmniRoute su nustatymais, išsaugotais, kai jis buvo prijungtas.

- `GET /api/health` tikrina gyvumą be autentifikavimo.
- `GET /api/health/ping` patikrina pasirengimą, įskaitant tai, ar duomenų bazė reaguoja.
- `GET /api/monitoring/health` suteikia autentiškiems skambintojams išsamesnę sveikatos apžvalgą.
- `omniroute launch <tool>` patikrina `/api/monitoring/health` prieš paleidžiant klientą. Jis gali automatiškai paleisti vietinį šliuzą. Naudojant `--no-start`, nepasiekiamas šliuzas sukelia `GatewayUnreachable` ir išėjimo kodą `69`.

Norėdami atjungti klientą nuo OmniRoute, vadovaukitės [Grąžinti kliento konfigūraciją](../guides/UNINSTALL.md#revert-client-configuration).

---

## Derinimas

- Svertinis combo atsako `503 all_targets_cooling_down` (`Retry-After` nustatyta, `diagnostics.excluded` išvardija kiekvieną taikinį su `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → telkinys sukonfigūruotas ir prijungtas, tiesiog kiekvienas taikinys atmestas atsparumo laikmačio; įspėjimas `[COMBO] Weighted selection: every target excluded before dispatch — …` nurodo priežastis ir likusias sekundes. `404 no_executable_targets` iš to paties combo reiškia, kad atsparumo laikmatis nedalyvavo (nėra ką vykdyti arba visos paskyros neatlaikė pasiekiamumo patikros). Įgyvendinta `open-sse/services/combo/pinRecovery.ts` naudojant iš `targetResolution.ts` surinktas išimtis.
- Visi teikėjo raktai praleidžiami → patikrinkite tiek grandinės pertraukiklio būseną, TIEK kiekvienos jungties `rateLimitedUntil`/`testStatus`.
- Teikėjas visam laikui atmestas po atstatymo lango → kodas skaito neapdorotą `state` vietoj `getStatus()`/`canExecute()`.
- Vienas raktas nepavyksta, kiti turėtų veikti → pirmiausia tikrinkite jungties atvėsimą, o ne grandinės pertraukiklį.
- Nepavyksta tik vienas modelis → pirmiausia tikrinkite modelio blokavimą, o ne jungties atvėsimą.
- Būsena turėtų atsistatyti savaime, bet neatsistato → patikrinkite, ar nėra ateities laiko žymos ir ar skaitymo kelias atnaujina pasibaigusią būseną. Nuolatinės būsenos reikalauja rankinių pakeitimų.

---

## Patvirtinta, kad modelis nepasiekiamas

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` pagal numatytuosius nustatymus yra išjungtas ir gali būti įjungtas neperkraunant. Tai taikoma nuolatiniams, vieno klavišo OpenAI ryšiams ir suderinamiems ryšiams su patikrinamu pokalbio užbaigimu arba atsakymų galutiniu tašku. Aiškus HTTP 404 turi identifikuoti tikslų modelį, siunčiamą prieš srovę. Dvi nepriklausomos užklausos per 24 valandas patvirtina, kad to ryšio, peržiūros, galutinio taško ir modelio nėra. Patvirtinimas baigiasi praėjus 30 dienų po antrojo stebėjimo. Sėkmingas atsakymas, priimtas tai pačiai apimčiai, jį išvalo, o kredencialų arba galutinio taško pakeitimai suteikia atnaujintam ryšiui naują versiją. Zondai vis tiek gali patikrinti modelį, o jų gedimai neprisideda prie patvirtinimo.

Maršrutas praleidžia patvirtintus tikslus ir vis tiek gali pasirinkti kitą ryšį arba kombinuotą tikslą. Jei joks tikslas nėra tinkamas dėl patvirtinto nebuvimo, tiesioginis pokalbis grąžina `404 model_not_found`. Pasibaigus galiojimo laikui, niekada neteikiamas į klientą nukreiptas `Retry-After`. Katalogo matomumas ir įprasti atvėsimai valdomi atskirai.

<a id="runtime-state--agent-quick-reference"></a>

## Vykdymo laiko būsenos — agento greita nuoroda

> Pažodžiui perkelta iš `AGENTS.md` → „Atsparumo vykdymo būsena“ (PR #12743), todėl agento vadovas neviršija 40 000 kontekstinio biudžeto. Tai sutrumpintas, į agentą nukreiptas aukščiau pateiktų skyrių vaizdas; sunumeruoti skyriai lieka visa nuoroda.

OmniRoute turi tris susijusius, bet skirtingus laikinų gedimų mechanizmus. Derindami maršruto elgesį, jų taikymo sritį laikykite atskirai. Žr. [3 sluoksnių atsparumo diagramą](../diagrams/exported/resilience-3layers.svg) (šaltinis: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ), kad gautumėte trumpą žemėlapį.

### Tiekėjo grandinės pertraukiklis

**Taikymo sritis** : visas teikėjas, pvz., `glm`, `openai`, `anthropic`.

**Tikslas** : nustokite siųsti srautą tiekėjui, kuriam pakartotinai nepavyksta upstream/service lygiu, kad vienas nesveikas teikėjas nesustabdytų kiekvienos užklausos.

**Įgyvendinimas** :

- Pagrindinė klasė: `src/shared/utils/circuitBreaker.ts`
- Pokalbių gate/execution laidai: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Vykdymo laiko būsena API: `src/app/api/monitoring/health/route.ts`
- Bendri įvyniojimai: `open-sse/services/accountFallback.ts`
- Išlikusios būsenos lentelė: `domain_circuit_breakers`

**valstybėse** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: leidžiamas įprastas eismas.
- `DEGRADED`: išankstinio įspėjimo juostos — gedimai peržengė degradacijos slenkstį, bet dar ne pertraukimo slenkstį; eismas vis dar teka, prietaisų skydeliai rodo įspėjimą. Tinkamas ryšio testas arba tylus langas be naujo gedimo grąžina jį į `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` turi langą).
- `OPEN`: teikėjas laikinai užblokuotas; skambinantieji sulaukia atviros teikėjo grandinės atsakymo arba kombinuoto maršruto parinkimo peršoka į kitą taikinį.
- `HALF_OPEN`: iš naujo nustatytas laikas baigėsi; leisti pateikti tyrimo užklausą. Sėkmė uždaro pertraukiklį, nesėkmė vėl atidaro.

**Numatytieji nustatymai** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, suvartojama per `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). Viso teikėjo pertraukiklis veikia `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profilis   | degraduoja ties | atsidaro (`circuitBreakerThreshold`) | atstatyti (`circuitBreakerReset`) |
| ---------- | --------------: | -----------------------------------: | --------------------------------: |
| OAuth      |             `5` |                                  `8` |                             `60s` |
| API raktas |             `7` |                                 `12` |                             `30s` |

`local` profilis (`2` errors / `15s`) taip pat egzistuoja `PROVIDER_PROFILES`, bet jis nėra prijungtas prie pertraukiklio: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) priima tik `oauth` arba `apikey`, o `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) grąžina vieną iš šių dviejų (neregistruoti teikėjai gauna `apikey`).

`PROVIDER_PROFILES` taip pat apibrėžia `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) ir `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kur vietinės reikšmės yra inertiškos dėl tos pačios priežasties, kaip nurodyta aukščiau: šios galios** pasirenkamo pasaulinio teikėjo atvėsimo lango vartai** (`PROVIDER_COOLDOWN_ENABLED`, numatytasis išjungtas) — teikėjo lygio įrašas `open-sse/services/providerCooldownTracker.ts` laikomas vėsinimu tik po `providerFailureThreshold` gedimų `providerFailureWindowMs` viduje, o tada vėsinamas `providerCooldownMs`. Jie yra NOT gyvo pertraukiklio slenksčiai — nesuderina jų tikintis pertraukiklio elgesio. Kiekvienas numatytasis nustatymas yra nepaisomas naudojant `OMNIROUTE_PROVIDER_BREAKER_*` ir `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; Vykdymo laiko tikslumo nuorodų lentelė yra `docs/architecture/RESILIENCE_GUIDE.md`.

Tik teikėjo lygio gedimo būsenos turėtų išjungti tiekėjo pertraukiklį:

```ts
(408, 500, 502, 503, 504);
```

Neišjunkite viso teikėjo pertraukiklio dėl įprastų account/key/model klaidų, tokių kaip dauguma `401`, `403` arba `429` atvejų. Paprastai jie priklauso ryšio vėsinimui arba modelio blokavimui. Bendrojo API rakto teikėjo `403` turėtų būti atkuriamas, nebent jis klasifikuojamas kaip terminalo provider/account klaida.

Pertraukiklis naudoja tingų atkūrimą, o ne foninį laikmatį. Pasibaigus `OPEN` galiojimo laikui, skaitymai, pvz. `getStatus()`, `canExecute()` ir `getRetryAfterMs()` atnaujina būseną į `HALF_OPEN`, todėl prietaisų skydeliai ir kombinuoti kūrėjai nenustoja visam laikui išskirti pasibaigusio galiojimo teikėjo.

### Ryšio vėsinimas

**Taikymo sritis** : vienas tiekėjas connection/account/key.

**Tikslas** : laikinai praleisti vieną blogą key/account, o kitiems to paties teikėjo ryšiams toliau teikti užklausas.

**Įgyvendinimas** :

- Write/update kelias: `src/sse/services/auth.ts::markAccountUnavailable()`
- Sąskaita selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Atvėsinimo skaičiavimas: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nustatymai: `src/lib/resilience/settings.ts`

Svarbūs teikėjo ryšių laukai:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Pasirinkus paskyrą ryšys praleidžiamas, kai:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Atvėsimai taip pat yra tingūs: kai `rateLimitedUntil` yra praeityje, ryšys vėl tampa tinkamas. Sėkmingai naudojant, `clearAccountError()` išvalo `testStatus`, `rateLimitedUntil`, klaidų laukus ir `backoffLevel`.

Numatytasis ryšio aušinimo veiksmas:

- OAuth bazinis aušinimas: `5s`.
- API rakto bazės vėsinimas: `3s`.
- API raktas `429` turėtų teikti pirmenybę prieš srovę bandomoms pakartotinėms užuominoms (`Retry-After`, iš naujo nustatyti antraštes arba analizuojamą atstatymo tekstą), kai jie yra.
- Pasikartojančios atkuriamos gedimai naudoja eksponentinį atsitraukimą:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Apsauga nuo griaustinio apsaugo, kad dėl tos pačios jungties gedimų tuo pačiu metu pakartotinai pratęsiamas atvėsimas arba dvigubai padidinamas `backoffLevel`.

Terminalo būsenos nėra atvėsimai. `banned`, `expired` (kuris tampa terminalu tik po N ribotų bandymų per `EXPIRED_RETRY_MAX`) ir `credits_exhausted` turi likti nepasiekiami, kol credentials/settings nepakeis arba operatorius juos nenustatys iš naujo. Neperrašykite terminalų būsenų trumpalaikio vėsinimo būsena.

### Modelio blokavimas

**Taikymo sritis** : teikėjo + ryšio + modelis.

**Tikslas** : venkite išjungti viso ryšio, kai nepasiekiamas tik vienas modelis arba tam ryšiui taikoma kvota.

Pavyzdžiai:

- Pagal modelį kvotos teikėjai grąžina `429`.
- Vietiniai tiekėjai grąžina `404` už vieną trūkstamą modelį.
- Konkretaus teikėjo mode/model leidimo triktys, pvz., pasirinkti Grok režimai.

Modelio blokavimas veikia `open-sse/services/accountFallback.ts` ir leidžia ta pačia jungtimi ir toliau aptarnauti kitus modelius.

### Derinimo gairės

- Jei visi teikėjo klavišai yra praleisti, patikrinkite tiek teikėjo pertraukiklio būseną, tiek kiekvieno ryšio `rateLimitedUntil`/`testStatus`.
- Jei po atstatymo lango teikėjas pasirodo visam laikui pašalintas, patikrinkite, ar kodas skaito neapdorotą `state` o ne naudoja `getStatus()`/`canExecute()`.
- Jei vienas teikėjo raktas sugenda, bet kiti turėtų veikti, pirmenybę teikite ryšio atvėsimui, o ne teikėjo pertraukikliui.
- Jei sugenda tik vienas modelis, pirmenybę teikite modelio blokavimui, o ne ryšio vėsinimui.
- Jei būsena turėtų atsistatyti savaime, ji turėtų turėti būsimą timestamp/reset skirtąjį laiką ir skaitymo kelią, kuris atnaujina pasibaigusio galiojimo būseną. Nuolatinėms būsenoms reikia rankiniu būdu pakeisti kredencialus arba konfigūraciją.

---

## TLS atspaudų fiksavimas ir slėpimasis

Nuo tiekėjo priklausantis slėpimasis (JA3/JA4, CCH, obfuskacija) dokumentuojamas atskirai — žr. `docs/security/STEALTH_GUIDE.md` (git; nekompiliuojama į `/docs`).

---

## Atsparumo testavimas (8 fazė · C blokas)

Be atsparumo logikos vienetų testų, trys testai tikrina vykdymo aplinką
realiomis apkrovos / gedimo sąlygomis (visi — integraciniai / naktiniai, nė vienas neblokuoja PR):

| Testas         | Aprašymas                                                                                                                                                                                                                        | Paleidimas                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Chaos          | Netikras (fake) upstream mazgas sukelia realią delsą / atstatymą / laiko limitą / 503; patikrina, ar grandinės pertraukiklis atsidaro ir atsistato, o `checkFallbackError` klasifikuoja 503 kaip atkuriamą atsarginį perjungimą. | `RUN_CHAOS_INT=1 npm run test:chaos`      |
| Krūvos augimas | ~500 srautų vienam `createSSEStream` su `--expose-gc`; nepavyksta, jei krūva (heap) viršija leistiną ribą (OOM apsauga #3069).                                                                                                   | `npm run test:heap`                       |
| k6 soak        | Ilgalaikė apkrova `/api/monitoring/health`; p95 / klaidų slenksčiai.                                                                                                                                                             | `k6 run tests/load/k6-soak.js` (naktinis) |

Orchestruoja `.github/workflows/nightly-resilience.yml` (cron + dispatch). Numatytojo
`test:integration` metu chaos ir heap testai savaime praleidžiami (be `RUN_CHAOS_INT` / `--expose-gc`).

---

## Taip pat žr.

- [Architektūros vadovas](./ARCHITECTURE.md) — sistemos architektūra ir vidinė sandara
- [Naudotojo vadovas](../guides/USER_GUIDE.md) — tiekėjai, deriniai, CLI integracija
- [Auto-Combo variklis](../routing/AUTO-COMBO.md) — 16 veiksnių vertinimas, režimų paketai
