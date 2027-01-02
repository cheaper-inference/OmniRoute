# Resilience Guide (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute има три различита, али повезана механизма отпорности. Сваки има другачији обим и сврху. Држите их одвојено када отклањате грешке у понашању рутирања.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Извор: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Енв-вс-дасхбоард приоритет за промену отпорности.** Опт-ин отпорност пребацује из окружења — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — само _дефаулт_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Боолеан је остао у `resilienceSettings` (контролна табла →** Подешавања → Отпорност** / `PATCH /api/resilience`, ускладиштено у `key_value`) побеђује над вредношћу енв: нормализација (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) задржава сачувани логички податак кад год постоји. Подешавање такве енв вар на `true` у примени где је контролна табла већ сачувана `false` стога ништа не мења — окрените прекидач у** Подешавања → Отпорност** (или обришите сачувано поље).

## 1. Провајдерски прекидач

**Обим:** цео провајдер (нпр. `glm`, `openai`, `anthropic`).

**сврха:** зауставите слање саобраћаја провајдеру који више пута не успева на нивоу upstream/service.

**Имплементација:**

- Основна класа: `src/shared/utils/circuitBreaker.ts`
- Ожичење: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Статус API: `GET /api/monitoring/health`
- Ресетујте API: `POST /api/resilience/reset`
- Омоти: `open-sse/services/accountFallback.ts`
- DB табела: `domain_circuit_breakers`

**државе:**

- `CLOSED` — дозвољен нормалан саобраћај
- `DEGRADED` — саобраћај је и даље дозвољен, али се прате повећани пропусти провајдера; враћа се на `CLOSED` након довољно успеха, на валидном тесту везе или након најдужег `OPEN` задржавања за последњу врсту грешке (његова `cooldownByKind` вредност, иначе `resetTimeout`, × `maxBackoffMultiplier`, најмање једно хлађење) без новог отказа
- `OPEN` — провајдер привремено блокиран; комбиновано рутирање то прескаче
- `HALF_OPEN` — временско ограничење ресетовања је протекло; захтев за сондом дозвољен

**Подразумевана подешавања која се могу конфигурисати (`open-sse/config/constants.ts`, изложена на контролној табли → подешавања → отпорност):**

| Класа    | Деградирано на | Отвара се у | Ресетујте временско ограничење |
| -------- | -------------- | ----------- | ------------------------------ |
| OAuth    | 5 неуспеха     | 8 неуспеха  | 60с                            |
| АПИ-кључ | 7 неуспеха     | 12 неуспеха | 30с                            |

`degradationThreshold` контролише када провајдер уђе у `DEGRADED`; `failureThreshold` контролише када се отвори и прескочи. `PROVIDER_PROFILES.local` (2 отказа / 15с) је дефинисан у `open-sse/config/constants.ts` али** још није ожичен** : `getProviderCategory()` враћа само `oauth` или `apikey`, тако да локални провајдери користе профил OAuth или АПИ кључа.

**Шифре путовања:** само статуси на нивоу провајдера `[408, 500, 502, 503, 504]`. Урадите NOT трип за грешке на нивоу налога (већина 401/403/429 — оних који припадају хлађењу или закључавању).

**Лењи опоравак:** када `OPEN` истекне, `getStatus()`, `canExecute()`, `getRetryAfterMs()` освежавају стање у `HALF_OPEN`. Исто гласи (и следећи неуспех) распада застарели `DEGRADED` назад у `CLOSED`. Није потребан тајмер у позадини.

---

### Опт-ин глобално хлађење добављача (прозорска капија)

четврти,** опт-ин** слој (`PROVIDER_COOLDOWN_ENABLED`, подразумевано** искључено** ) чува меморију унакрсних захтева за неисправне провајдере у `open-sse/services/providerCooldownTracker.ts`, консултован у резолуцији комбинованог циља, тако да узастопни комбиновани захтеви престају да поново прате провајдера који управо није успео. Уноси на нивоу провајдера поштују капију `PROVIDER_PROFILES` прозора:

| Профиле | путовања после (`providerFailureThreshold`) | унутра (`providerFailureWindowMs`) | хлади за (`providerCooldownMs`) |
| ------- | ------------------------------------------: | ---------------------------------: | ------------------------------: |
| OAuth   |                                        `10` |                            `15min` |                          `5min` |
| API кеи |                                        `15` |                            `30min` |                         `10min` |

Испод прага је провајдер** не** сматра се хлађењем; успех чисти прозор. Уноси на нивоу везе (`provider:connectionId`) уместо тога задржавају експоненцијални `minRetryCooldownMs → maxRetryCooldownMs` бацкофф. Замена: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Заштитник регресије: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Хлађење везе

**Обим:** један провајдер connection/account/key.

**сврха:** прескочите један лош кључ док друге везе за истог провајдера настављају да служе.

**Имплементација:**

- Означи недоступно: `src/sse/services/auth.ts::markAccountUnavailable()`
- Избор: `getProviderCredentials*` у истој датотеци
- Израчун хлађења: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Подешавања: `src/lib/resilience/settings.ts`

**Поља по вези:**

- `rateLimitedUntil` — временска ознака до истека хлађења
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — експоненцијални бројач поврата

**Подразумевана времена хлађења:**

- OAuth база: 5с
- База АПИ кључева: 3 с
- АПИ-кључ 429: преферира упстреам `Retry-After` /reset headers/parseable текст ресетовања
- Бацкофф: `baseCooldownMs * 2 ** failureIndex`

**Одлагање поновног покушаја по добављачу.** Страница са детаљима о добављачу има а** Одлагање поновног покушаја** изаберите (Ауто, 15с до 1х). То штеди `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, кроз `PATCH /api/resilience`). Када грешка у ограничењу брзине не носи наговештај за поновни покушај узводно, та вредност замењује смањено повлачење за добављача и ресетује `backoffLevel` на 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Приоритет за грешку ограничену стопом, прва највиша: упстреам наговештај за поновни покушај, затим `providerSpecificData.rotationOverrides.rateLimitResetSeconds` по вези, затим кашњење поновног покушаја по провајдеру, затим енв `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, а затим смањено повлачење. Аутоматски уклања поље. То утиче само на разлог ограничења брзине, никада на терминална стања.

**Унутрашњи `Retry-After` плафон по провајдеру.** Опциони `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (цео број, 1–2592000, `PATCH /api/resilience`, подразумевано празно) ограничава NEW интерно чекање које долази из узводног `Retry-After` заглавља: connection/model хлађење у `checkFallbackError()`, интерно чекање које читају путање грешака у стримовању и нестримингу (`internalRetryAfterMs`), пауза за покретање и хлађење кључа и Codex. Претвара се у ефективни профил као `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Правила:

- Ограничена су само чекања креирана након што је подешавање сачувано; већ ускладиштена времена хлађења истичу у првобитно време.
- Са постављеним плафоном, `Retry-After` се чита стриктно: позитивне целе секунде или будући HTTP датум. `60junk`, `-1`, `0`, `1.5` и датуми истека се одбацују, а важећи `X-RateLimit-Reset` тада још увек важи са својим оригиналним трајањем (никада није ограничен).
- Експлицитна времена хлађења правила, дневне (TPD), недељне путање и путање квоте сесије, наговештаји тела/`RetryInfo` и поновно постављање синтетичког мрежног пролаза задржавају сопствене рокове.
- `Retry-After` послата клијентима није ограничена овом поставком, са или без вредности, у грешкама стриминга и нестриминга: остаје као што је упстреам послао, подложан само `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Провајдер без вредности тачно задржава претходно понашање. Не постоји обележје.

**Чувар стада против грома:** спречава истовремене грешке од прекомерног продужења хлађења или двоструког повећања `backoffLevel`.

**429 са ограничењем конкурентности се не пењу на лествици назадовања.** `429` чије тело пријављује ограничење истовремености („превише истовремених захтева“, „ограничење истовремености“, „ограничење паралелног захтева“, GLM `并发数过高`) значи да је налог здрав, али заузет. `checkFallbackError()` враћа разлог `concurrency_limited`: одмах пређите на следећу везу, охладите ову за фиксни `CONCURRENCY_LIMIT_COOLDOWN_MS` (1с) или упстреам наговештај за поновни покушај, оставите `backoffLevel` непромењеним и поставите `skipProviderBreaker`. Експлицитно тело квоте и даље побеђује, тако да тело које такође одговара шаблону квоте остаје пресуда квоте. Детекција: `looksLikeConcurrencyLimit()` у `src/shared/utils/classify429.ts`; пресуда: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` прекидача) је непромењен и још увек чита `rate_limit` за ова тела.

**Застоји са садржајем стрима не хладе налог.** Када чувар застоја садржаја (`open-sse/utils/streamHandler.ts`) одустане од тока који није послао никакав излаз модела на време, `markAccountUnavailable()` бележи грешку на вези, али не поставља хлађење: застој припада том захтеву, најчешће дуг круг размишљања без излаза. Оператери се могу поново укључити помоћу `resilienceSettings.streamStallCooldown.enabled` (подразумевано `false`).

**Сигнал кашњења за избор `p2c` налога.** Сваки послани покушај бележи своје време до првог бајта и исход по конекцији (и по моделу + везе) у сталном прозору у меморији: последњих 20 узорака у року од 15 минута (`open-sse/services/connectionLatencyTracker.ts`, снимљено из `safeLogEvents()` у `src/sse/handlers/chatHelpers.ts`). Када је `resilienceSettings.p2cLatency.weight` изнад `0` (опсег 0-20, подразумевано `0` = искључено), `compareP2CConnections()` у `src/sse/services/auth.ts` додаје до `weight` поена сваком кандидату из пара. Половина тога долази од кашњења као односа према бржем кандидату (два пута спорији заузима пуну половину), а половина од стопе грешака. Термин се примењује само када оба кандидата имају најмање 3 узорка, тако да се нови рачуни не кажњавају, а његов плафон остаје испод казни за блокиране и исцрпљене квоте. То правило значи да спор рачун наставља да побеђује против оног који никада није испробан, тако да неиспробани никада не добија прве узорке. `p2cLatency.oneSidedFloorMs` (опсег 0-600000, подразумевани `0` = искључен) се одлучује за једнострано поређење: када само један кандидат има 3 узорка, узима казну кашњења ако је његов просечни TTFB изнад пода, мерено у односу на под (два пута под заузима пуну половину), плус половину стопе грешке. Несуђени кандидат никада није кажњен. Не додаје сопствено коло: неисправним налозима и даље управљају слојеви хлађења, закључавања и прекида. Подесите га са `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` или `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` да бисте додали једнострани под.

**Оквири за образложење поново покрећу буџет за задржавање садржаја.** Модел расуђивања може размишљати неколико минута пре свог првог видљивог токена: Claude стримује `thinking_delta` оквире чији текст размишљања може бити празан, а Responses API стримује једну ставку резоновања за другом. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) препознаје ове оквире, а чувар поново покреће свој буџет за сваки од њих уместо да откаже скретање. Они још увек нису излазни модел, тако да се окрет који се завршава само расуђивањем и даље пријављује као празан, а окрет који зауставља резоновање и шаље само откуцаје срца и даље искључује надзорног пса.

Kiro-ови бинарни `reasoningContentEvent` оквири са непразним потписом чувају ову активност закључивања кроз извршилац као празну `reasoning_content` делту. Потпис се не прослеђује. Метаподаци, непотпуни оквири и празни потписи не покрећу поново буџет садржаја; и даље важи независно временско ограничење активног тока и отказивање клијента (`open-sse/executors/kiro/reasoning.ts`).

**Терминална стања (NOT хлађења):**

- `banned` — постављен детекцијом баннед-кеиворд / аццоунт-бан (погледајте [BAN_DETECTION](../security/BAN_DETECTION.md) ). Одбијања упстреам по захтеву (`request_rejected`, нпр. Anthropic OAuth 403 "Захтев није дозвољен") то никада не постављају: они се рачунају по конекцији и моделу и повлаче тај модел из ротације са растућим хлађењем ограниченим на `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 х), или хладе везу када није познат модел — `open-sse/services/requestRejectedStreak.ts`
- `expired` (прелази на терминал након ограничених покушаја — `EXPIRED_RETRY_MAX = 3` са експоненцијалним повлачењем — тако да се пролазне OAuth грешке могу самоисцијелити прије него што се рачун трајно деактивира)
- `credits_exhausted`

Они трају све док се акредитиви не промене или их оператер ресетује. Немојте преписивати терминална стања са пролазним стањем хлађења.

**Лењи опоравак:** када `rateLimitedUntil` прође, веза поново постаје квалификована. Након успешног коришћења, `clearAccountError()` брише сва поља грешке.

### Одустајање од хлађења по конекцији (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` одржава везу усмераваном кроз сваки пролазни квар. Грешка је и даље забележена (`lastError`, `errorCode`), али:

- упорно хлађење се никада не задржава: `buildMergedConnectionUpdate()` у `src/lib/db/providers.ts` испушта будући `rateLimitedUntil`, пролазни `testStatus` (`unavailable` / `rate_limited`) и `backoffLevel` кроз `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), који год писац их је произвео; `setConnectionRateLimitUntil()` је не-оп;
- омогућавање заставице брише оно што је већ постојало, а `clearCoolingForOptedOutConnections()` брише такве редове при покретању;
- закључавања модела (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex дете (codex/spark) хлађења, прекидач са опсегом везе, комбиновани пратилац хлађења по вези, блок семафора налога и упстреам менаџера за ограничење брзине паузира све читање `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2с).

Стања терминала (`banned`, `expired`, `credits_exhausted`, `deactivated`) и даље прекидају везу, а тако и Claude „блокирај додатну употребу“ заштиту потрошње (`lastErrorSource: "extra_usage"`), што је политика оператера, а не хлађење. Механизми широм провајдера (прекидач провајдера, прозор за хлађење провајдера) су непромењени.

### Claude OAuth зид употребе: трака нижег приоритета + ресетовање ограничења сесије

**Обим:** једна Claude претплата (OAuth) веза. Обе карактеристике су** опт-ин по вези** (Уреди везу → Claude одељак → `lowPriorityMode` / `autoLimitReset` у `providerSpecificData`, оба подразумевано искључена) и пресликавају Claude Code `/low-priority` и `/limit-reset` команде (жични уговор преузет из Claude Code 2.1.263).

**Имплементација:**

- Државна машина + класификација одговора: `open-sse/services/claudeLowPriority.ts`
- Ресетујте status/claim клијент: `open-sse/services/claudeLimitReset.ts`
- Закачивање извршиоца (ињекција заглавља + поновни покушај истог налога): `open-sse/executors/base.ts::execute()`
- Опт-ин постојаност: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Окидач:** зид за коришћење од 5 сати — а `429` чија заглавља носе `anthropic-ratelimit-unified-status: rejected` и, када налог испуњава услове, `anthropic-ratelimit-unified-slow-offer: treatment`. Ништа се не шаље пре тог првог зида 429; рафал 429 без обједињених заглавља пролази кроз нормалну путању хлађења.

**Трака нижег приоритета** (`lowPriorityMode`):

- На зиду 429 извршилац прихвата понуду и одмах поново покушава** исто** рачун са `anthropic-usage-limit: slow`; трака остаје активна до најављеног `anthropic-ratelimit-unified-reset` (+ 60с граце) и сваки захтев у том прозору носи заглавље. Пресретнути 429 никада не стиже до `handleChatCore`, тако да је веза** не** ставља на хлађење и не ротира се.
- `anthropic-ratelimit-unified-slow-status` на каснијим одговорима: `active` / `not_needed` задржи траку; `slot_busy` (429) или `529` сачекајте `anthropic-ratelimit-unified-slow-retry-after` сервера (подразумевано 20с, спајање 5–600с, ± 30% подрхтавање) и покушајте поново, ограничено са `anthropic-ratelimit-unified-slow-max-wait` (подразумевано 20 мин, спајање 1 мин–6 х) — након што се трака заврши и 10-акцепт се поново охлади. Чекање је додатно ограничено оним што је преостало од временског ограничења упстреам-старт захтева (`resolveFetchStartTimeout`, 10 мин по подразумеваној вредности) минус маргина од 5 с: без тог ограничења подразумевано максимално чекање од 20 минута би наџивело захтев и спавање би било прекинуто усред чекања, појављујући `TimeoutError` уместо `max_wait` цоол-офф +-офф.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, превртање прозора са 5 х или `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (што завршава као `extra_usage` у било ком статусу, пошто плаћени вишак сада покрива зид) завршавају траку; одговор затим тече на нормалну путању хлађења. `budget_exhausted` се памти до најављеног ресетовања буџета (≤ 8 дана).
- Провера зида се покреће након 400 вођених покушаја извршиоца унутар покушаја (уређивање контекста, thinking/effort стеге, аутоматско учење параметара), тако да је зид 429 који се појављује само на једном од тих покушаја и даље пресретнут уместо да стигне до путање хлађења.
- Стање је у меморији по вези (поновно покретање кошта један додатни зид 429 за поновно прихватање).

**Ресетовање ограничења сесије** (`autoLimitReset`, покушано пре траке када су обе укључене):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` блок; када `arm: "reset"` и `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` са `{ "program": "juniper_tide" }` (организација UUID из `providerSpecificData.organizationUUID`, резервни за покретање система).
- `result: reset|not_limited` → захтев се поново покушава пуном брзином (без спорог заглавља). `already_used` / `not_offered` мемоисе `next_available_at` (подразумевано једна недеља); сваки неуспех се повлачи за 15 минута. Ресетовање се врши једном недељно и још увек се рачуна у недељно ограничење.

Регресиони чувари: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Аутоматска примена банковних ресетовања

**Обим:** Codex и Claude претплатничке (OAuth) везе.** Опт-ин** : поставка `bankedResetAutoApply` је искључена и подразумевано је у `dry-run` режиму (Подешавања → AI → Аутоматска примена банковних ресетовања).

**сврха:** сами троше банковне ресетове када налог наиђе на зид коришћења, уместо да чека да оператер притисне „Искупи“ на страници Ограничења добављача.

| Врста кредита (`creditTypes`) | Оно што се откупљује                                | Где трчи                                                       |
| ----------------------------- | --------------------------------------------------- | -------------------------------------------------------------- |
| `codexCredits`                | Codex ресет кредита                                 | позадински посао, сваких 60 с                                  |
| `claudeCredits`               | Claude банковни грантови (`GRANT` кредити)          | позадински посао, сваких 60 с                                  |
| `claudeSessionReset`          | Claude недељно ресетовање ограничења сесије (изнад) | путању захтева, кроз исту политику као и пребацивање по налогу |

**Имплементација:**

- Чиста одлука (једно правило за оба пута): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Позадински посао: `src/lib/services/bankedResetAutoApply.ts` (започето у `src/instrumentation-node.ts`)
- Claude капија путање захтева: `src/lib/usage/claudeSessionResetPolicy.ts`, регистрована преко `setClaudeLimitResetPolicy()` у `open-sse/services/claudeLimitReset.ts`
- Историја, капи и веб-хук: `src/lib/usage/bankedResetAudit.ts`
- Историја API: `GET /api/settings/banked-reset-auto/history?limit=50` (ауторизација управљања)

**Редослед одлуке** (прво неуспешно правило је забележени разлог):

1. Функција је искључена, тип кредита искључен или налог ван опсега (`accountScope` `all` / `selected` плус `connections` мапа по налогу).
2. Изван опционог UTC распореда (`startHourUtc` > `endHourUtc` прелази поноћ).
3. Ограничења у последња 24 х: `maxPerAccountPerDay` (1), `maxPerDay` (3) и `minSpacingMinutes` (30) између било која два откупа.
4. Окидач: ограђени `session` или `weekly` прозор (читано из `getQuotaWindowStatus().reachedThreshold`, не `isAccountQuotaExhausted()`, који само извештава о налогу са сваким потрошеним прозором), или кредит који истиче унутар `expiringCreditHours` (24) на налогу који је користио најмање `expiringCreditMinUsedPercent` (50).
5. Заштита природног ресетовања: прескочите када се 5-часовни прозор са зидом ресетује унутар `sessionResetGuardMinutes` (90), или зазидани недељни прозор унутар `weeklyResetGuardHours` (12).
6. Недељни праг: прескочите 5-часовно ресетовање када је недељни преостали износ испод `weeklyFloorPercent` (10).
7. `last-resort` режим: прескочите док други налог у оквиру истог провајдера има најмање `poolHeadroomPercent` (10) преостало у оба прозора. Окидачи кредита који истичу ово заобилазе.
8. `dry-run` снима ред и ништа не откупљује; `last-resort` и `eager` откупити.

Недостајући подаци о квоти никада не откључавају откуп: непознато време ресетовања или недељна употреба прескаче.

**ресетовање Claude сесије:** када је функција искључена или `claudeSessionReset` искључен, `autoLimitReset` прекидач по налогу одлучује тачно као и раније. Када су оба укључена, ова функција замењује прекидаче по налогу: налог у оквиру опсега може захтевати само када смернице то дозвољавају, ау `dry-run` режиму се не подноси никакав захтев.

**безбедност:** посао откупљује највише један кредит по тику, одлучује пре него што наведе кредите (прескочени налог никада није наведен), користи кључеве идемпотенције `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` и повлачи налог на 1 х након неуспешне листе или откупа. Свака одлука о откупу, неуспеху и сухој вожњи се записује на `audit_log` (`action: "bankedReset.redeem"`, без токена или кредитних ИД-ова); капице се рачунају из тих редова, тако да преживљавају поновно покретање. Успешна искоришћавања такође активирају `provider.reset_redeemed` веб-хоок.

Регресиони чувари: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Афинитет сесије (#7274)

**Обим:** једна клијентска сесија (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` заглавље) закачена на једну везу, за** било који** провајдера.

**сврха:** задржите вишеструког агента (Claude Code, аидер, прилагођени агенти) на истом налогу за све захтеве, смањујући губитак контекста на више налога и поновљене 429 хладног покретања код провајдера са стањем сесије по налогу.

**Имплементација:**

- TTL резолуција: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Пин selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Нове чиоде: `fill-first`, `priority` и `cost-optimized` закачују нову сесију на први налог који испуњава услове по редоследу приоритета (прескачући налоге на њиховом ограничењу истовремености), тако да нижи приоритети остају само за прелазак на грешку. `expiry-first` са `expiryFirstOrder: "deadline"` га прикачује на налог чија се квота прва ресетира. Друге стратегије налога, и `expiry-first` у његовом подразумеваном `rate` редоследу, прикаче га на налог који је најмање коришћен (`startsNewSessionsOnLru()`).
- Екстракција заглавља (генеричко, било који провајдер): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Упорна табела пин: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Поставка: `sessionAffinityTtlMs` (глобални TTL у мс, `0` онемогућава) — `src/lib/db/settings.ts`. Преименовано из зкф- `codexSessionAffinityTtlMs` само за Цодек миграцијом `124_generic_session_affinity_ttl.sql`, који преноси било који претходно конфигурисани Codex TTL као нови подразумевани.

Пре #7274, `resolveSessionAffinityTtlMs()` је тешко пребацивао на `0` за сваког провајдера осим `codex`, тако да TTL поставка (и заглавља сесије) није имала ефекта нигде другде иако су механизам закачења и екстракција заглавља већ били агностички за провајдера. Исправка је уклонила тај рани повратак; TTL се сада уједначено примењује на сваког провајдера једном постављеног глобално изнад `0`.

Три заглавља афинитета сесије се никада не прослеђују узводно. — извршиоци граде своја сопствена узводна заглавља од нуле уместо да пролазе кроз њих заглавља клијента, тако да ово остаје само интерни ИД корелације.

### Напуштање након опозива акредитива (`revokedCredentialFailover`)

**Обим:** један захтев клијента (сваки циљ комбинованог захтева га дели). Опт-ин; одсутан или `any-account` задржава подразумевани прелазак на грешку.

**сврха:** када налог одговори са класом опозива 401 (`token_invalidated`, `token_revoked`, одбијени токен за освежавање, деактивирани налог), подразумевани рутер поново репродукује захтев на следећем налогу. За OAuth места која деле један узводни радни простор (на пример неколико ChatGPT Business/Team седишта), који поново репродукује разговор који је започео на опозваном месту на седишту брата и сестре истог радног простора. Оператери који би радије приказали 401 могу да ограниче или искључе тај прелаз.

- Поставка: `revokedCredentialFailover: { mode, providers }` — `mode` је `any-account` (подразумевано), `other-workspace` (прескочи налоге са истим `providerSpecificData.workspaceId`, вредност Codex шаље као `chatgpt-account-id`) или `none` (нема другог налога провајдера; клијент добија 401). `providers` замењује `mode` по ИД-у провајдера. Шема: `src/shared/validation/settingsSchemas.ts`; резолуција: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Спровођење: `src/sse/handlers/chat/revokedCredentialFailover.ts` (заштита на нивоу класификатора и захтева), повезана у `handleSingleModelChat` у `src/sse/handlers/chat.ts`. На комбиновану мету коју чувар блокира одговара се локално са `revoked_credential_failover_blocked`, кодом са опсегом захтева, тако да налог који никада није бирао се не хлади.
- Мења се само прелазак на грешку у захтеву. Повучени налог је и даље означен са `markAccountUnavailable` и путањом за освежавање као и раније, а каснији захтев се усмерава нормално. Налози без ИД-а радног простора се никада не третирају као да га деле; користите `none` када је то превише допуштено.

Регресиони чувар: `tests/unit/revoked-credential-failover.test.ts`.

### Ексклузивни закупи веза за управљане сесије

**Обим:** један активни управљани HTTP client/session поседује једну квалификовану OmniRoute везу.

**сврха:** обезбеди трајно ексклузивно власништво везе за клијенте којима је потребна чврста ограда за рутирање међу захтевима. Ово се разликује од афинитета сесије, што је мека преференција континуитета: ексклузивни закуп задржава стање животног циклуса у SQLite, спроводи глобалну јединственост активног власника и активне везе и одбија застарело генерисање пре слања провајдера.

Функција је могућност укључивања по API кључу. Управљани кључ мора имати `lease:exclusive` опсег и експлицитну непразну `allowedConnections` листу. Сваки HTTP клијент може да користи крајњу тачку животног циклуса; није потребно име клијента, кориснички агент, провајдер, OAuth метод или модел. Закуп поседује везу, а не модел, тако да промена модела задржава везивање док веза остаје обично квалификована. Правила нормалног модела, квоте, здравља, хлађења и листе дозвољених остају меродавна и могу да пренесу исту генерацију на другу бесплатну квалификовану везу.

Животни циклус је `POST /api/v1/session-leases` са JSON акцијама `acquire`, `renew` и `release`. Управљани захтеви за закључивање представљају непрозирну `X-OmniRoute-Lease-Owner` вредност и тачан `X-OmniRoute-Lease-Generation`. Власник користи `vlo_` праћен 43 басе64урл карактера; чува се само његов SHA-256 хеш. Свака коначна диспечерска ограда такође повезује аутентификовани API кључ ID и активну везу ID. Заглавља контроле закупа су уклоњена из евиденције, задржаних снимака захтева и заглавља извршиоца узвода.

Ако обично рутирање има квалификоване управљане кандидате, али је сваки слободни кандидат заузет страним активним закупом, OmniRoute враћа HTTP `429`, код закупни-капацитет-недоступан, стање чекања на капацитет и ограничени `Retry-After` изведен из најранијег релевантног истека. Уобичајена празна подобност није расправа о закупу и задржава постојећу семантику грешке рутирања.

Повезани механизми остају одвојени:

- Заузетост OAuth сесије је процесна локална мека дистрибуција за OAuth налоге.
- Семафори налога дају дозволе за истовременост захтева и завршавају се када се захтев заврши.
- Ексклузивни управљани закупи сесија су трајно власништво током животног циклуса са генерацијском оградом.

---

## 3. Закључавање модела

**Обим:** провајдер + конекција + модел троструки.

**Кључни опсег по статусу:** неуспешан статус одлучује на који кључ пише закључавање (`resolveLockoutScope()` у `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — квота или сигнал права — закључати** квотна породица** : за кодекс цео обим `codex` / `spark` (сваки `gpt-5*` модел везе), за друге провајдере `getQuotaScopedModelForProvider()`.
- `404` закључава голи модел (`getModelLockKey()` сужава `not_found`).
- Било који други статус — `5xx` transport/server кварови и OmniRoute-ов сопствени синтетизовани `502` из провере квалитета — закључава** тачно** само provider/connection/model тупле. Лош ток на једном моделу није доказ о квоти налога; пре овог правила један празан одговор на `codex/gpt-5.6-luna` уклонио је сваки `gpt-5*` модел те везе из рутирања на 2–30 мин (ескалирајући) док је његова квота била нетакнута.
- Експлицитна `scope` опција позиваоца увек побеђује (Antigravity пролази `"exact"`).

**сврха:** избегавајте онемогућавање целе везе када је само један модел недоступан или ограничен на квоту.

**Примери:**

- Провајдери квота по моделу враћају 429
- Локални провајдери враћају 404 за један модел који недостаје
- Грешке mode/model дозволе специфичне за провајдера (нпр. Grok режими)

**Имплементација:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Контролна табла за хлађење модела (в3.8.0)

UI: Подешавања → Модел Цоолдовнс (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Наводи активна закључавања са: провајдером, везом, моделом, разлогом, expiresAt. Оператери могу ручно поново омогућити модел са картице.

**REST API:**

- `GET /api/resilience/model-cooldowns` — листа активних закључавања
- `DELETE /api/resilience/model-cooldowns` — ручно поново омогући. Тело: `{provider, connection, model}`. Аутх: менаџмент.

### Цоолдовн Манагер

UI: Надзор → Цоолдовн Манагер-а (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Једна страница за сваку везу која је ван рутирања из пролазног разлога, уместо отварања сваке странице провајдера. Он наводи хлађење везе, закључавања модела и стања терминала, брише их по конекцији, за избор или за све везе провајдера и уређује најподешена правила хлађења: `streamStallCooldown.enabled` и OAuth / АПИ кључ `connectionCooldown` основно хлађење и максималне кораке повлачења (сачувано преко `PATCH /api/resilience`). Терминална стања (`banned`, `expired`, `credits_exhausted`) су наведена, али се овде никада не бришу.

Тхе** Правила хлађења до грешке** картица на истој страници уређује правила о грешци оператера (`settings.providerErrorRules`) и подразумеване вредности по добављачу (`settings.providerErrorDefaults`) до `PATCH /api/settings` — погледајте „Правила која је декларисао оператер“ под §7 да бисте сазнали како се подударају. Трајање је подразумевано (без експлицитног хлађења), 30 мин, 1 х, 5 х, 24 х или прилагођено од 1 до 43 200 минута (30 дана).

**REST API** (`src/lib/resilience/cooldownManager.ts`, аутх: менаџмент):

- `GET /api/resilience/cooldowns[?provider=]` — везе са статусом, преосталим хлађењем, нивоом повлачења, типом последње грешке и закључавањем модела (без акредитива)
- `POST /api/resilience/cooldowns` — тело `{connectionIds: string[]}` или `{all: true, provider?}`; враћа `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Подешавања закључавања + UI успешно-распадни опоравак (в3.8.23)

Закључавање модела је прешло са увек укљученог чврсто кодираног понашања на потпуно конфигурабилну функцију која се може укључити са сопственом картицом за подешавања и путањом опоравка која се самоизлечи.

**Картица подешавања:** Подешавања → Закључавање модела (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Ово је** различита** из горњег `ModelCooldownsCard` -а само за читање (који само _наводи_ активне блокаде) — нова картица _конфигурише параметре_. Подразумеване вредности живе у `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Подешавање              | Подразумевано                    | Значење                                                              |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------- |
| `enabled`               | `false`                          | Главни прекидач — модел закључавања је** подразумевано искључено** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Упстреам статуси који се рачунају као грешка у опсегу модела.        |
| `baseCooldownMs`        | `120_000` (120 с)                | Почетно трајање закључавања за први квар.                            |
| `maxCooldownMs`         | `1_800_000` (30 мин)             | Ограничите ескалирано хлађење.                                       |
| `maxBackoffSteps`       | `10`                             | Максимални кораци ескалације експоненцијалног повлачења.             |
| `useExponentialBackoff` | `true`                           | Да ли поновљени кварови експоненцијално ескалирају хлађење.          |

Подешавања трају кроз уобичајено складиште подешавања и потврђују се преко шеме подешавања отпорности; картица стеже `baseCooldownMs`/`maxCooldownMs` (са `maxCooldownMs ≥ baseCooldownMs`) и `maxBackoffSteps`.

**Успешан опоравак:** опоравак је** не** чисто тајмер истека. Здрав одговор прати одбројавање грешака модела уназад, тако да модел који је опорављен у средини прозора престане да ескалира (и брише се) пре него што би тајмер учинио. На успешној комбинованој мети, `open-sse/services/combo.ts` позива `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), што** половине** сачувани `failureCount` (`Math.floor(failureCount / 2)`); када достигне `0` унос за закључавање се у потпуности брише. Пар `recordModelLockoutFailure()` повећава број (и ескалира хлађење) на грешке унутар ескалационог прозора. Ово смањење успеха је поред истека обичног тајмера — било која путања може поново да омогући модел.

### Хлађење модела унакрсних кључева (омогућавање, подразумевано искључено)

**Обим:** провајдер + модел, у сваком connection/key тог провајдера.

**сврха:** спречи да се један пролазни узводни прекид помножи са величином групе кључева. Када неколико различитих кључева провајдера одговори на исти модел са пролазном грешком сервера, ротирање кроз преостале кључеве само спаљује сваки покушај истог неуспеха. Једном када се чувар откачи, хлади модел на ALL тастерима на кратак период, тако да рутирање одмах напредује до сродног модела или циља; остали модели код истог провајдера остају квалификовани.

**Имплементација:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), снимљен из `markAccountUnavailable()` у `src/sse/services/auth.ts`, консултован од `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` у `open-sse/services/accountFallback.ts`, и очишћен од `clearModelLock()`, `decayModelFailureCount()` (здрав одговор) и `clearAllModelLockouts()`. `scanTransientModelLock()` и комбиновани помоћник за хлађење класификују разлог `cross_key_model_cooldown` као пролазан за кратка чекања комбинованог поновног покушаја.

**Инваријанте:**

- Искључено осим ако `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (подразумевано `false`).
- Путовања само после >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (подразумевано `2`)** различита** `connectionId` с не успе са истим `(provider, model)` са квалификационим статусом унутар `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (подразумевано `120000`).
- Један кључ који више пута поквари никада га не активира; прозор за грешку се ресетује када дође до прекида хлађења.
- `429` се никада не рачуна, чак и ако је наведена; прихватају се само пролазни 5кк кодови (подразумевано `502,503,504`).
- Трајање хлађења је `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (подразумевано `45000`); екпири је лењи и застарели failures/entries се смањују при читању и писању, са ограниченом мапом тако да стање не може да пропушта меморију.
- Опциони филтер добављача: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (канонски ИД-ови раздвојени зарезима, поништити = све добављаче).

Регресиони чувар: `tests/unit/cross-key-model-cooldown.test.ts`.

**држава:** одржавају се блокаде** у меморији** (по процесу `Map` с од `ModelLockoutEntry` кључа `provider:connectionId:model`, тачан опсег закључава `provider:connectionId:exact:model`), нису опстали у DB — они се губе при поновном покретању. _подешавања_ се настављају; активно закључавање _стање_ је ефемерно.

---

## 4. Куота-Схаре Цонцурренци Цонтрол (в3.8.36)

Налози за претплату (GLM, MiniMax, итд.) често прихватају само ~ 1–3 истовремена захтева; прекорачење тога покреће 429с и хлађење. Ово је акутно под** квота-удео** (`qtSd/…`) комбинације, где неколико API кључева дели један упстреам налог. Три слоја чувају заједнички налог од поплаве.

### Ограничење конкурентности по вези (`max_concurrent`)

Свака веза провајдера може декларисати `max_concurrent` плафон (`provider_connections.max_concurrent`, постављен у модалној вези / API / DB). Оставите га празним без ограничења. Ово је једно дугме које покреће слој серијализације испод. — га поставља на стварну конкурентност налога (нпр. GLM ~ 1, MiniMax ~ 2).

У комбинацији са наређеном стратегијом, мета чије су све везе на врху се пребацује док друга мета може да испуни захтев. Када корак не именује везу, стратегија налога провајдера бира између веза које још увек имају слот. Када нико не може, или када комбинација има једну мету, корак који не именује везу чека слот. Корак који именује своју везу, или који се стратегија проширује на један циљ по вези, не чека осим ако његов провајдер нема сопствени ред налога: када се сваки корак прескочи на овај начин, одговор је `429 concurrency_limited`. Са `queueDepth` изнад `0` у комбинацији, обе врсте корака чекају до `queueTimeoutMs` за слот пре него што се комбинација настави.

### Ограничења истовремености по моделу (`modelConcurrency`)

Веза може додатно да декларише тачне горње границе истовремености по моделу унутар своје `rateLimitOverrides` мапе:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Поставите га у модалну везу (** Ограничење брзине превазилази → ограничења истовремености по моделу** , један `model=cap` по линији) или преко `PATCH /api/providers/[id]` са истим JSON обликом. Кључна семантика:

- **На нивоу везе у односу на специфичан модел:** `maxConcurrent` остаје заједнички плафон на нивоу везе. Када се примењују обе, обе капије се добијају атомски у истој композитној капији (`global → provider → account → model`); ефективно понашање је строжа применљива граница.
- **Тачно подударање модела и кључа:** кључ је стринг модела који се прослеђује извршиоцу након резолуције рутирања — обично је ИД голог узводног модела (`glm-5`), а не `provider/model` алиас на страни клијента (`zai/glm-5` се не поклапа `glm-5`). Вредности су максималне вредности истовременог захтева позитивног целог броја.
- **Локално чекање у реду, без откривања:** вишак захтева у реду локално са постојећом queue/timeout семантиком (откуцане грешке при пријему `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute не открива нити закључује политику упстреам — примењује тачне горње границе које је конфигурисао оператер. Засићена капија модела никада не онемогућава добављача и никада не ствара трајно закључавање модела; узводно 429/cooldown/fallback понашање остаје заустављање грешке.
- **По вези, опсег процеса:** цапс су по вези са базом података и држе се у меморији, тако да две везе које поново користе исти узводни API кључ не координирају једна са другом.
- **Неконфигурисано значи непромењено:** изостављање мапе (или остављање поља контролне табле празно) не додаје капију модела. Пример конфигурације без постављања ограничења универзалног добављача:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Ограничење дневног захтева по вези (`rpd`)

`rateLimitOverrides.rpd` ограничава колико захтева за ћаскање конекција шаље дневно. Поставите га у модалну везу (** Ограничење брзине замењује → RPD** ) или преко API; `0` или празно поље значи да нема ограничења:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Ресетуј:** `rolling` (подразумевано) броји последња 24 сата; `fixed` почиње нови дан у `rpdResetTime` (UTC, подразумевано `00:00`).
- **прозор:** `rpdWindowHours` (1–24, подразумевано 24) скраћује период који покрива капа. Роллинг броји толико сати уназад. Прозори фиксног бројања те дужине од `rpdResetTime` и почињу тамо сваки дан: `5` од `00:00` се ресетује у 05, 10, 15, 20 и 00 х.
- **Шта се рачуна:** сваки покушај ћаскања предат провајдеру, неуспели и тестови модела контролне табле су укључени. Захтев који локални ред одбије враћа свој слот.
- **на капи:** веза добија `rate_limited_until` = своје следеће ресетовање, а захтев иде на други налог или комбиновани циљ. Ако ништа не остане, клијент добија грешку ограничења брзине. То је локално одбијање: нема квара прекидача, нема блокаде модела.
- **Промена капице** подиже паузу коју је стари написао и наставља да броји. Дуже хлађење које је поставио провајдер никада се не скраћује или подиже.
- **Поново покрени:** Бројеви се чувају у `key_value` (именски простор `rpdCounters`), уписују се у року од 15 секунди и по гашењу.

### Серијализација захтева за дељење квоте

Када отпремање поделе квоте циља везу која декларише позитиван `max_concurrent`, истовремени захтеви за то** рачун** се серијализују преко семафора по вези (кључ `qsconn:<connectionId>`): вишак захтева** чекати у реду** уместо да поплави рачун. јесте** неуспешно отварање** — засићени ред или временско ограничење се настављају без слота уместо да икада одбије захтев који се може отпремити. Укључи** Подешавања → Отпорност → Конкурентност дељења квоте по конекцији** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, подразумевано укључено). Без `max_concurrent` капице понашање је непромењено.

> Капија за рутирање квоте дељења (`selectQuotaShareTarget`, DRR + P2C) је сама по себи отворена и само _деприоритетује_ ат-цап конекцију — са скупом са једном везом коју не може чврсто да ограничи, тако да је овај семафор оно што заправо садржи флоод.

### Поновни покушај комбинованог хлађења

За сваку комбиновану стратегију осим роунд-робин, фузије и цевовода (када је омогућено), захтев који би кристализовао 429 за SHORT пролазно хлађење чека га и поново шаље уместо враћања 429 — ово покрива TPM/RPM прозоре класе Близанаца (~ 60с поновни покушаји-моделег цом на мултибо-моделег цом) Комбинација од 2 модела достиже ограничење стопе по моделу. Ограничено `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) у** Подешавања → Отпорност** ; `COMBO_COOLDOWN_WAIT_*` енв варс поставља подразумеване вредности док се вредност не сачува тамо. Никада не чека на `quota_exhausted` (закључан до поноћи) или auth/not-found разлоге. Са `comboTimeoutMs` постављеним, чекање које не може да се заврши пре тог рока не почиње (#18998): комбинација одговара одмах својим терминалним одговором уместо `COMBO_TIMEOUT` 504.

Мета чије је закључавање понестало док је спорија мета још увек одбијала је већ слободна, тако да комбинација одмах почиње додатни круг уместо да чека спорију. Додатни круг се не рачуна у `maxAttempts`, али се његови позиви рачунају у `maxGlobalAttempts`. Ако не успе, следеће чекање је за мете које су још увек биле закључане када је почело, и то чекање се рачуна. Нема додатног круга када није дозвољено чекање, или када `comboTimeoutMs` остави мање времена него што је требало последњем кругу.

Роунд-робин и даље користи ово чекање да се изворни Цодек закачи на једну везу.

Комбинација се може искључити са `config.comboCooldownWaitEnabled: false`. Само литерални `false` онемогућава ова дељена комбинована чекања (хлађење након отпреме и чекања circuit-open/model-lock пре отпреме) и њихово продужење прага временског ограничења чекања и буџета. Недостаје или `true` чува глобалну политику; `true` не може омогућити глобално онемогућено чекање. Експлицитни `targetTimeoutMs` и даље побеђује. Ово одустајање не мења одвојено чекање пре отпреме у матичном Цодек-у.

Иста капија покрива случај пре отпреме (#16319): када се свака мета комбинације прескочи пре било каквог покушаја јер је њен модел у кратком пролазном закључавању, путања без покушаја чека закључавање под истим плафонима и поново шаље, уместо да одговори на `503 ALL_TARGETS_SKIPPED` без наговештаја. Када није дозвољено чекање (плафон, покушај или буџет је исцрпљен, или је функција искључена), одговор терминала се надогради на `429 rate_limit_error` који носи `retry_after` / `reset_at` од најранијег истека прелазног закључавања; куота, аутх и нот-фоунд браве задржавају 503 без наговештаја.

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

## 5. Kontrola prijema u red čekanja zahteva (v3.8.49 · issue #6593)

**Opseg**: lokalni red čekanja za ograničenje protoka po dobavljaču+konekciji (`open-sse/services/rateLimitManager.ts`, podržan od strane Bottleneck-a), jedan sloj ispod tri mehanizma opisana iznad.

**`maxWaitMs` ograničava čekanje u redu; `executionMaxWaitMs` ograničava izvršavanje.**
Ova dva su namerno odvojena i nijedno ne utiče na drugo.

`resilienceSettings.requestQueue.maxWaitMs` je **budžet čekanja u redu**: pokriva čekanje na slobodno mesto kod dobavljača, a zatim i boravak u statusu QUEUED, a njegov tajmer se poništava čim posao napusti QUEUED i počne da se izvršava (`rateLimitManager.ts`, `wrappedFn`). Zahtev koji ga prekorači nikada ne stiže do uzvodnog servisa. Podrazumevano 30000ms, definiše ga `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` u `src/lib/resilience/settings.ts` i fiksiran je testom `tests/unit/ratelimit-admission-control-6593.test.ts`, tako da promena te vrednosti čini da taj test padne, umesto da ovaj pasus tiho zastari.

`resilienceSettings.requestQueue.executionMaxWaitMs` je ono što Bottleneck prima kao `expiration` posla, čiji tajmer počinje tek nakon slanja na izvršavanje. To je krajnja zaštita za izvršioce koji nemaju sopstveni tajmaut za uzvodni servis, a podiže se na sopstveni tajmaut početka fetch-a izvršioca kada je taj duži, tako da ne može da prekine zdrav odgovor koji je već u toku. Podrazumevano 600000ms (10 min).

Prosleđivanje budžeta reda u `expiration` je ono što je ranije prekidalo neinkrementalne gejtveje usred izvršavanja — oni legitimno rade minutima pre prvih bajtova — i zato se istek `expiration` prikazuje kao `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), dok budžet reda nosi kod tajmauta reda. Obe vrednosti se mogu promeniti preko `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ili kontrolne table (**Settings → Resilience**). Obe se pri normalizaciji ograničavaju na 1ms–24h.

**Prioritet, za obe:** env promenljiva daje samo _podrazumevanu_ vrednost. Vrednost sačuvana u `resilienceSettings.requestQueue` (kontrolna tabla / API patch, skladištena u `key_value`) ima prednost nad njom, a `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` po konekciji ima prednost nad tom. Postavljanje env promenljive na instalaciji koja već ima sačuvanu vrednost zato ne menja ništa — umesto toga obrišite ili ažurirajte sačuvano podešavanje.

Boravak u redu ograničava `maxWaitMs`; `maxQueueDepth` ispod ograničava koliko pozivalaca može istovremeno biti u redu.

**Ponovni pokušaji navedeni u telu odgovora: tempiranje naspram blokade.** Telo odgovora 429 može samo da navede svoje čekanje (Gemini `RetryInfo.retryDelay`, tekst "retry after Ns"), koje čita `updateFromResponseBody`. Čekanje koje staje u `maxWaitMs` konekcije je tempiranje: limiter prazni svoj rezervoar na to vreme, a pozivi u redu se šalju na izvršavanje kada se on ponovo napuni. Čekanje duže od `maxWaitMs` nije nešto što red može da isčeka — Gemini na iscrpljenu dnevnu kvotu odgovara sa `retryDelay: "86399s"`. Prosleđeni `Retry-After` na ponovo izgrađenom odgovoru 429 (#16528) već tera fallback mehanizam da zaključa model na taj period, ali pauziranje limitera zbog njega bi i dalje blokiralo svaki poziv koji stigne do ključa prerano (na primer, nakon resetovanja otpornosti) na ceo `maxWaitMs`. Kada takvo čekanje dolazi iz tipiziranog Google `RetryInfo` detalja (poreklo `google_rpc_retry_info`) i limiter ključa je već ograničen na model (vidi `getLimiterKey`), 429 umesto toga postaje blokada modela na toj konekciji (`lockModelForLongBodyRetry` u `open-sse/services/rateLimitManager/bodyRetryPause.ts`, ograničeno na 24h), a limiter ostaje nepauziran. Izbor naloga preskače tu blokadu preko `isModelLocked()`, kao i kombinovana kapija pre slanja na izvršavanje za ciljeve vezane za konekciju. Na antigravity-ju, čiji je limiter po familiji kvota, blokada je na tačnom modelu, kao i njegove ostale blokade kvota. Ime koje je klijent zatražio takođe se zaključava kada ga je alias razrešio na taj model, jer te provere koriste zatraženo ime; zaključava se tačno (`lockExactModel`), tako da alias koji prelazi antigravity familiju kvota ili codex opseg nikada ne zaključava svoj sopstveni. Prozna naznaka, netipiziran `retryDelay` ili limiter koji deli cela konekcija zadržavaju pauzu. Kada se limiter koji je putanja 429 upravo ponovo izgradila ipak pauzira, pozivalac čije preostalo vreme u redu ističe pre pauze odmah se odbija kodom tajmauta reda (`checkLimiterPause`), umesto da to vreme isčekuje; zabeleženi kraj je usidren pre nego što se limiter izgradi, tamo gde Bottleneck pokreće svoj tajmer osvežavanja, a svaka kasnija promena rezervoara ga zaboravlja. Pokriveno testovima `tests/unit/rate-limit-long-body-retry-lockout.test.ts` i `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opciono ograničenje prijema (novo).** `resilienceSettings.requestQueue.maxQueueDepth`
ograničava koliko zahteva može istovremeno čekati u redu (još neposlatih na izvršavanje) za jednog dobavljača+konekciju. Kada red već sadrži `maxQueueDepth` zahteva, novi zahtev se brzo odbija tipiziranom greškom
`code: "RATE_LIMIT_QUEUE_FULL"` **pre** nego što uopšte stigne do `limiter.schedule()`
— tako da je odbijanje jeftino i dešava se pre svakog nizvodnog rada na kompresiji prompta / prevodu za taj zahtev. Podrazumevano `0` = onemogućeno, čime se zadržava postojeće ponašanje neograničenog reda; ograničeno na 0–100000.
Menja se preko `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ili
`resilienceSettings.requestQueue.maxQueueDepth` (kontrolna tabla/API patch).

Sama provera prijema je čista funkcija
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), tako da se može jedinično testirati bez pravog Bottleneck limitera.

> RFC koji je otvorio #6593 takođe je predložio zastavicu `bypassCompressionOnRateLimit`.
> Pipeline `open-sse/services/compression/` u ovom repozitorijumu predstavlja
> kompresiju prompt-a/konteksta na odlaznom LLM zahtevu (`chatCore.ts`,
> oko bloka `resolveCompressionSettings`/`selectCompressionStrategy`),
> a ne HTTP kompresiju odgovora na sintetisanim 429 telima — ne postoji
> odgovarajuća putanja koda za bukvalnu zastavicu zaobilaženja. Taj korak
> kompresije prompt-a takođe se trenutno izvršava _pre_ `withRateLimit()` u
> pipeline-u zahteva, pa je preraspoređivanje radi njegovog preskakanja pri
> odbijanju zbog popunjenog reda zasebna, veća izmena od obima ovog issue-a;
> ona je namerno **nije** implementirana ovde i ostavljena je kao naknadni
> korak u slučaju da ušteda CPU-a opravdava rizik preraspoređivanja.

### Sigurnosna mreža za automatsko omogućavanje ograničenja brzine i zaštita konekcija (`rateLimitProtection`)

**Sigurnosna mreža automatskog omogućavanja** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, podrazumevano `true`):
OmniRoute podrazumevano automatski omogućava zaštitu redom čekanja od ograničenja brzine za sve aktivne konekcije provajdera sa API ključem (`getProviderCategory(provider) === "apikey"`). Ovo obezbeđuje da dolazni zahtevi ka uzvodnim API ključevima osetljivim na brzinu budu stavljeni u red čekanja i prigušeni kroz Bottleneck, umesto da u naletu izazovu uzvodne 429 greške. Sigurnosna mreža se može prepisati putem promenljive okruženja `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` onemogućava, `true`/`1`/`on` prisilno uključuje), koja ima prednost nad sačuvanom postavkom na kontrolnoj tabli (**Podešavanja → Otpornost** / `PATCH /api/resilience`).

**Semantika `rateLimitProtection` po konekciji:**
Zaštita od ograničenja brzine po konekciji prati se putem bulovskog polja `rateLimitProtection` na konekcijama provajdera (trajno se čuva kao `rate_limit_protection` u SQLite-u):

- **Eksplicitno uključeno (`rateLimitProtection === true`)**: Zaštita od ograničenja brzine je eksplicitno omogućena za ovu konekciju, bez obzira na kategoriju provajdera ili na to da li je sigurnosna mreža automatskog omogućavanja uključena.
- **Eksplicitno isključeno (`rateLimitProtection === false`)**: Onemogućava eksplicitnu zaštitu, ali **ne** izuzima aktivnu konekciju sa API ključem iz globalne sigurnosne mreže automatskog omogućavanja. U `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` i `undefined` su ekvivalentni: samo se `rateLimitProtection === true` tretira kao eksplicitno prepisivanje. Ako je `rateLimitProtection` `false` (ili nije postavljeno), aktivna konekcija sa API ključem i dalje ispunjava uslov automatskog omogućavanja i ostaje zaštićena od ograničenja brzine.
- **Bez izuzimanja po konekciji**: Operator trenutno ne može da izrazi „ova jedna aktivna konekcija sa API ključem mora da radi bez zaštite redom čekanja od ograničenja brzine" dok automatsko omogućavanje ostaje aktivno za ostale. Da bi konekcije sa API ključem radile potpuno bez redova čekanja za ograničenje brzine, sigurnosna mreža mora biti isključena globalno (`RATE_LIMIT_AUTO_ENABLE=false` ili `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podržane putanje upisa:**

- **`POST /api/rate-limits`**: Podržana administrativna putanja upisa za prebacivanje `rateLimitProtection` za konekciju (`{ connectionId: string, enabled: boolean }`). Poziv sa `enabled: true` uključuje eksplicitnu zaštitu; poziv sa `enabled: false` uklanja eksplicitnu zaštitu (iako aktivne konekcije sa API ključem ostaju pokrivene globalnom sigurnosnom mrežom ako je automatsko omogućavanje uključeno).
- **`PUT /api/providers/[id]`**: Namerno **ne** prihvata niti menja `rateLimitProtection` (#11278). Ažuriranje metapodataka konekcije provajdera putem `PUT /api/providers/[id]` nikada neće promeniti sačuvano stanje zaštite od ograničenja brzine.

---

## 6. Надзор протока спорог тока (#9709)

Опциони `resilienceSettings.streamRecovery.throughputWatchdog` чувар детектује узводно које још увек шаље делове, али производи помоћни излаз испод конфигурисане стопе корисног излаза. Намерно се разликује од временског ограничења мировања: откуцаји срца и метаподаци не ресетују ни тајмер и не рачунају се као напредак. Такође се разликује од рока за тежак покушај (#9153), који остаје апсолутни сигурносни плафон без обзира на квалитет излаза.

Пасу чувару је потребан период загревања након чега следи потпуни покретни прозор пре него што може да прекине. Он броји делте текста из довршетка ћаскања и одговора API излазних догађаја (конзервативни UTF-8 бајт проки), игнорише само коришћење и празне догађаје и суспендује расуђивање док су догађаји позивања алата или расуђивања у току. Подразумевано је онемогућен и може се омогућити помоћу `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (та вредност енв поставља само подразумевани зкд — а сачувани `resilienceSettings.streamRecovery.throughputWatchdog.enabled` боолеан побеђује; погледајте белешку о приоритету енв-вс-дасхбоард на врху овог водича); прозор, загревање, минимална брзина и минимални мерљиви излаз су ограничени нормалним слојем нормализације подешавања отпорности.

Када је омогућено, прекид надзора се примењује само на активни покушај упстреам. Пре било којих бајтова видљивих клијенту, постојећа путања раног опоравка истог налога може поново да отвори покушај. Након урезивања, стрим се никада не репродукује слепо; само постојећи безбедни уговор за наставак средњег тока може да споји суфикс. Финализација остаје једнократна, тако да се обрачун употребе и издавање семафора не дуплирају.

---

## 7. Поновна изјава о статусу узвода (погрешне квоте грешке)

**Обим:** један узводни пролаз који пријављује привремено исцрпљивање квоте са погрешним статусом HTTP.

**сврха:** исправити погрешну класификацију статуса BEFORE, тако да потрошачи на нижем току (повратни механизам, комбинована агрегација, одговор окренут клијенту) виде праву природу грешке која се може поновити.

Неки мрежни пролази сигнализирају исцрпљивање TEMPORARY квоте са статусом HTTP који се не може поново покушати. `agentrouter.org` враћа `403` (понекад `400`) са кинеским телом (`用户额度不足` / `额度不足`) уместо стандардног `429`. Клијенти као што је Claude Цоде третирају `403` као трајни и прекидају сесију, а без исправке резервни механизам би га класификовао као `AUTH_ERROR` уместо као догађај квоте.

**Имплементација:**

- Регистри + матцхер: `open-sse/config/upstreamStatusRestatement.ts` — листа правила по добављачу (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), која се подудара преко `applyStatusRestatement()`.
- Место позива: `providerFailure:` блок у `open-sse/handlers/chatCore.ts` (око реда 3654), одмах након `parseUpstreamError()` анализира одговор узводно са грешком HTTP статус (`!providerResponse.ok`), и пре него што се покрене било каква класификација, тако да сваки низводни потрошач види исправљени статус. Грешке уграђене унутар `200` SSE тока прате посебну путању каснијег рашчлањивања тока и** не** покривено овом куком данас — познато ограничење, које још није потребно за погрешан статус агента (који се појављује као грешка HTTP статуса).
- Подобност за поновни покушај: `429` је у `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), тако да поново наведена грешка носи прави прозор за поновни покушај уместо да се појављује као мртав `403`.
- Синтетички `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) је само оно што преформулисани одговор говори** клијент** ; није само унутрашње cooldown/lockout трајање везе — које се управља одвојено од стране механизма који заиста обрађује поново исказану грешку (ескалирајуће повлачење везе, §2, база `3s` за добављаче АПИ кључева; или закључавање модела, §3, за добављаче квота по моделу као што је агентроутер). Рутер може постати квалификован за поновни интерни покушај раније од прозора 60-их који оглашава клијенту — намерно простора за главу, а не грешку.

Трајне грешке (агентроутер-ов `无权访问模型` — нема приступ овом моделу) су NEVER поново изражене: `excludeMarkers` ставља вето на правило чак и када `textMarkers` погоди, тако да грешка задржава свој оригинални статус и ништа је не покушава заувек. Правило класификације одговарајућег добављача (`agentrouter-model-access-denied` у `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, `6h` декларисано основно хлађење) консултује `checkFallbackError` (`open-sse/services/accountFallback.ts`) _пре_ генеричке апикеи-категорије `FORBIDDEN` рано враћање, затворено на `honorsRuleLockScope(provider)` (#10334 — тренутно дозвољава `HONORS_RULE_LOCK_SCOPE_PROVIDERS` преко `providerErrorRules.ts`). Правило декларисано хлађење од 6х тече кроз `fallbackResult.baseCooldownMs`, али и даље храни већ постојећу путању за закључавање квоте по моделу (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, непромењено од стране #10334 осим извора хлађења): ограничено је на `mlSettings.maxCooldownMs` оператера (подразумевано `1_800_000ms` / 30мин лоцкоут_, као сваки други разлог закључавања модела), остаје већ постојећи чврсто кодирани `"forbidden"`, а не `"auth_error"` — правила, само се трајање хлађења поштује од краја до краја, а не низ разлога. Сама веза остаје активна; модели браће и сестара на истој вези су непромењени.

Поново наведене грешке квоте (`额度不足`) достижу правило добављача у производњи (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, нема декларисаног хлађења сопственог — се примењује подразумевана вредност смањеног одустајања слоја постојаности). Пошто #10334, `scope` на `ProviderErrorRuleMatch` IS конзумира с краја на крај, али** само** за провајдере на листи дозвољених `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — данас само `"agentrouter"`, затворен преко `honorsRuleLockScope()`). За сваког другог провајдера `scope` остаје информативни, баш као и пре #10334. `checkFallbackError` приказује опсег усклађеног правила као `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) је заједнички чувар који потврђује да је `ruleScope` заиста безбедан за поштовање као сигнал који се самоопоравља на нивоу везе (опсег `"connection"`, разлог `quota_exhausted`, никад `permanent`, никад `creditsExhausted` — одбрана од будућег правила упаривања опсега `"connection"` са сталним стањем налога). Два потрошача то зову:

- **Упорност** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): уместо да пада у провајдера за пролаз** по моделу** лоцкоут грана (агентроутер је `passthroughModels: true` → `hasPerModelQuota()` враћа `true`), примењује** привремено хлађење везе** — `testStatus: "unavailable"` + `rateLimitedUntil`, никада статус терминала (`credits_exhausted`/`banned`/`expired`) — тако да се веза самоопоравља када хлађење истекне уместо да захтева ручно ресетовање акредитива. Прескочено за везе са `disableCooling: true` (#2997): то онемогућавање такође прескаче закључавање по моделу, тако да веза остаје рутабилна (погледајте „Отказивање хлађења по вези“ испод).
- **Комбиновано рутирање истог захтева** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): исти заштитник означава везу са `exhaustedConnections` скупом у меморији, са кључем `${provider}:${connectionId}`. Ово само прескаче преостали циљ САМЕ-РЕКУЕСТ који _сам већ носи тај тачан `connectionId`_ на сопственом циљном објекту (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` пре `exhaustedConnections` тражења) — обична комбинација листе модела, где мете брата и сестре немају сопствени закачени `connectionId` и један је само зке који се никада не разрешава по глави, а `X-OmniRoute-Selected-Connection-Id` никада није разрешен кључно подударање. За тај уобичајени случај, права заштита од преостале ноге која поново користи управо исцрпљени налог је NOT овај скуп — то је слој постојаности изнад ( `rateLimitedUntil` везе је сада у будућности) у комбинацији са овим истим заштитником који потискује `transientRateLimitedProviders` због неуспеха (погледајте „Двостепени дизајн“ и коментар кода на зкк грани зкк `isAgentrouterConnectionQuotaScope` остављеном у `targetExhaustion.ts`', `combo.ts`' у `allowRateLimitedConnection` ' форце-аллов (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) активира NOT за преостале краке провајдера, тако да се `rateLimitedUntil` филтер за избор акредитива (`src/sse/services/auth.ts:1238`) нормално поштује, а преостали део или бира другу, још увек квалификовану везу са рутером агента или не успева без расположивих акредитива — само не хлади ову грану.

### Двостепени дизајн: поновно навођење статуса, затим класификација

Поновно навођење статуса (`upstreamStatusRestatement.ts`) и правила класификације провајдера (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) су одвојени регистри који истовремено имају кључ за ИД провајдера и текстуалне маркере, али се покрећу на различитим местима и служе у различите сврхе: поновна изјава преписује HTTP статус рано у `chatCore.ts`; правила класификације бирају резервни `reason` и закључавају `scope` (`model` / `provider` / `connection`) унутар `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Правила класификације виде само пуну грешку** текст** (потребно да се подудара са ознакама тела као што `额度不足`) за провајдере наведене на `FULL_TEXT_RULE_PROVIDERS` листи дозвољених у `providerErrorRules.ts` — тренутно само `"agentrouter"`. За сваког другог** уграђени каталог** провајдер, `checkFallbackError` предаје `getProviderErrorRuleMatch` само структурисану грешку (`{code, type}`), што је довољно за header/status/code-based правила, али је слепо за маркере текста. Помоћник `resolveRuleMatchBody()` врши ову селекцију: цео текст грешке за провајдере на листи дозвољених, иначе структурисана грешка. Додавање а** уграђени** провајдер за `FULL_TEXT_RULE_PROVIDERS` је експлицитна опција за — по провајдеру и постоји тако да подразумевана путања за сваког провајдера који није на листи остаје бајт по бајт непромењена.

Правило `scope` (`model` / `provider` / `connection`) је одвојено прихватање од `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` га приказује само као `fallbackResult.ruleScope`, а потрошачи на нижем току га поштују само као нешто друго осим информативне ознаке, за добављаче на `HONORS_RULE_LOCK_SCOPE_PROVIDERS` листи дозвољених у истој датотеци (преко `honorsRuleLockScope()` — данас само `"agentrouter"`). Погледајте „Поновљене грешке у квотама“ изнад за шта `scope: "connection"` подударање заправо ради када се добављач нађе на тој листи дозвољених.

**#11104 — правила која су декларисана оператором заобилазе обе листе дозвољених.** Оператер може да декларише правило по добављачу у току извршавања преко `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) без уређивања ове датотеке. Убацивање правила оператора иза `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — листа дозвољених које треба да заштити** подразумевано** понашање уграђених каталошких правила — учинило би механизам подешавања инертним за све провајдере осим оних који су већ наведени, пошто је декларисање правила већ експлицитна опција оператора. `resolveRuleMatchBody()` и `honorsRuleLockScope()` прво проверавају `hasOperatorRuleForProvider()` : провајдер са правилом оператора добија необрађени текст грешке и његов декларисани `scope` се поштује, без обзира да ли се такође појављује на било којој листи дозвољених.

**Правила декларисана од стране оператера** (`OperatorProviderErrorRule`): свако правило има опциони `status` и опциони `match` (обичан подниз текста грешке неосетљив на велика и мала слова, никада RegExp, тако да не може да изазове ReDoS), и мора да постави бар једно од та два. Када су оба постављена, они су АНД-ед; изостављено поље одговара било чему, тако да `{match: "insufficient_quota"}` одговара било ком статусу који носи тај код. Прво правило поклапања побеђује. `cooldownMs` прихвата до 30 дана; највише 50 правила укупно.

**Свеобухватна подразумевана подешавања** (`settings.providerErrorDefaults`, опт-ин, постављено преко `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` са `cooldownMs` од 1 минута до 30 дана. Подразумевано се примењује само када се не подударају ниједно правило оператора и ниједно уграђено правило каталога и само на грешке 402, 403, 408, 429 и 5кк. Грешке у облику захтева (400, 404, 409, 413, 422) и голи 401 задржавају своје руковање. Без експлицитног `reason`, разлог долази из статуса, на исти начин на који то ради `classifyError`. Декларисање подразумеваног броја се рачуна као правило оператора за `hasOperatorRuleForProvider()`, тако да се поштује његов `scope` (подразумевано `"connection"`). Ефективно хлађење подразумеваног је дужи од његовог `cooldownMs` и сопственог савета за поновни покушај (`Retry-After`, `x-ratelimit-reset` или наговештај за ресетовање у телу, исти наговештај који мотор поштује када је укључена поставка за хлађење везе „користи упстреам савете за поновни покушај“), тако да подразумевана вредност може да продужи кратак упстреам наговештај за поновно постављање, али никада не пресече прави. Експлицитно правило оператора задржава свој тачан `cooldownMs`. Ни правило ни подразумевана вредност не заобилазе чуваре хлађења везе у `markAccountUnavailable`: активно, дуже хлађење се никада не скраћује и статус терминала се никада не преписује. Уграђени детектори текста који се покрећу раније у `checkFallbackError` (кредити су исцрпљени, дневна квота, налог деактивиран) и даље имају предност за сопствене фразе.

**Познати јаз — `providerRuleRegistry` се никада не консултује за HTTP 400.** `checkFallbackError`-ова `BAD_REQUEST` грана класификује статус 400 у потпуности кроз сопствене низове шаблона (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, итд. у `accountFallback.ts`) и враћа се пре него што се достигне `configuredRule`/`getProviderErrorRuleMatch` грана изнад њега. Уграђено каталошко правило (или правило оператора) са `status: 400` је синтаксички важеће, али се никада неће покренути. Ниједно постојеће правило не циља на 400 данас, тако да ништа у производњи није погођено —, али будуће правило 400 мора прво да додирне ову грану, што је већа промена од додавања правила (прекласификује 400 за сваког добављача који се већ ослања на понашање низа образаца) и ван је домета за додавање правила једног добављача.

### Додавање новог гејтвеја са погрешним навођењем квота

1. Региструјте један низ правила у `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Нека `textMarkers` буде специфичан за провајдера; никада не користите генеричке енглеске фразе које се сударају са `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Опционо региструјте правила класификације у `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) да бисте изабрали прави опсег закључавања (`connection` за квоту на нивоу налога, `model` за грешке по моделу). Овај корак ступа на снагу само у продукцији за провајдере чијим правилима је потребан цео текст грешке (ознаке тела): додајте ид добављача у `FULL_TEXT_RULE_PROVIDERS` у истој датотеци — иначе `checkFallbackError` правило само предаје структурисану `{code, type}` грешку и правило тела текста никада неће одговарати саобраћају уживо. Правила која се подударају искључиво на `status`/`headers` (попут Опенцоде-а или Минимак-а) не требају ову опцију. Одвојено, ако правило декларише `scope: "connection"` и намера је стварно хлађење на нивоу целе везе плус комбиновано прескакање истог захтева (не само информативна ознака), додајте ид провајдера у `HONORS_RULE_LOCK_SCOPE_PROVIDERS` у истој датотеци — то је оно што ограничава потрошњу `isAgentrouterConnectionQuotaScope()` -style у `markAccountUnavailable()` (`src/sse/services/auth.ts`) и `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); без њега, `scope` и даље тече кроз `fallbackResult.ruleScope`, али ништа не делује на њега.
3. Додајте јединичне тестове који пресликавају `tests/unit/upstream-status-restatement.test.ts` и `tests/unit/agentrouter-error-rules.test.ts` (укључујући чуваре који нису стални/не-цредитсЕкхаустед, и — ако је провајдеру потребна листа дозвољених — тест који потврђује `resolveRuleMatchBody()` враћа цео текст само за тог провајдера).

Нису потребне промене у `chatCore.ts`, `classifyError` или цомбо.

#### брава са излазом (#10880)

Провајдери у `EGRESS_BUCKETED_LOCK_PROVIDERS` (фамилија отвореног кода) се третирају као упстреам са ИП-ом (слободни ниво отвореног кода је ИП-бацкетед, а не убачен на налог — види #9611): status-429 класификован `quota_exhausted`** или** `rate_limit_exceeded` хлади сваку дозвољену везу породице чији се последњи познати излазни IP поклапа са неуспешном везом, пре него што ротација може да их покуша — избегавајући N-1 гарантовано неуспеле упстреам позиве (исти облик као #10460/#10525). `rate_limit_exceeded` је намерно укључен: на `markAccountUnavailable` путањи специфична правила за опенцоде се никада не поклапају (нема headers/body предатог `checkFallbackError`, опенцоде није у `FULL_TEXT_RULE_PROVIDERS`), тако да је 429 чије тело носи текст квоте за претплату („достигнуто је месечно ограничење коришћења“) класификовано као `quota_exhausted` према квоти-тексту, пре него што је `status_429` правило за хлађење (`buildSubscriptionQuotaFallback` `accountFallback.ts`; икада достигао — док се 429 без квоте текста (обично ограничење брзине) класификује преко `status_429` правила као `rate_limit_exceeded` и још увек хлади IP породицу. За провајдера са листе дозвољених, ограничење брзине са ИП-ом је исти сигнал као и исцрпљена квота. Искрене границе:

- **Најбољи напор** : закључавање разрешава последњу познату `egress_ip` везе из `proxy_logs` (24х прозор, синхроно, без кеша). Хладни кеш (излазни IP никада није испитан) или нема реда → неуспешна веза се још увек хлади граном (снимљено као данас), само ниједан брат и сестра није закључан.
- **Никад терминално** : хлађење је прозор квоте за обнављање (`testStatus: "unavailable"`); трајно стање се никада не изводи из сигнала на нивоу ИП. `disableCooling` везе у потпуности прескачу грану.
- **Промене грануларности закључавања за породицу на листи дозвољених** : ово је промена опсега, не само оптимизација брата и сестра. опенцоде је `passthroughModels` провајдер, тако да је пре ове гране 429 произвео закључавање по МОДЕЛУ; сада производи хлађење везе — укључујући и за оператера који покреће једну везу без брата и сестре. То је грануларност коју табела правила отвореног кода већ прогласи исправном (`scope: "connection"`, `providerErrorRules.ts`), која до сада није поштована јер опенцоде није у `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Грана сама уписује време хлађења неуспешне везе + `backoffLevel`, пресликавајући грану агентрутер-а са опсегом везе, и враћа — блок по моделу и генеричка путања испод никада нису достигнути.
- **Комбинација укључена** : као и грана агентроутер, опсег намерно игнорише `persistUnavailableState`/`isCombo` довнграде, а комбиновани позивалац се примењује на 429. Закључавање по моделу није слабији облик овог опсега, то је погрешна јединица: не говори ништа о исцрпљеном IP, тако да би комбинована ротација наставила да сагорева један позив по сиблингу.
- **Сигурност браће и сестара** : брат или сестра који је већ терминал (banned/credits_exhausted) или је већ у дужем хлађењу никада се не преписује.
- **Ексклузивна листа дозвољених** : проширење `EGRESS_BUCKETED_LOCK_PROVIDERS` је изричита одлука власника; нема генеричког ожичења (шаблон #10334/#10419). Сродни упит повезује ту исту листу дозвољених уместо да је понавља као SQL литерал, тако да његово проширење остаје промена у једном реду.
- **Излазна IP ротација, оба смера** : прозор за претрагу (24х) је далеко шири од излазне ИП кеш меморије TTL (5 мин), тако да је „последњи познати IP“ историја, а не тренутно стање. Ако се прокси везе ротирао унутар прозора, закључавање може** мисс** истински дељени IP (снимљени IP је нови, неисцрпљени) — и симетрично може** цоол брата и сестре који се од тада ротирао** од исцрпљеног IP. Други случај кошта тог брата и сестру један прозор за хлађење; оба су прихваћена ограничења најбољег напора претраживања заснованог на историји.
- **Цост** : два ограничена скенирања `proxy_logs` (прозорско филтрирана преко `idx_pl_timestamp`), само на 429 фреквенцији. Нема новог индекса (миграција 134 YAGNI). Измерено на DB копији реалног саобраћаја умерене величине; инстанца високе пропусности држи пропорционално више редова у истом прозору.

---

## Друге карактеристике отпорности

- **22 стратегије рутирања** (приоритет, пондерисан, роунд-робин, контекст-релеј, попуни прво, п2ц, насумично, најмање коришћен, оптимизован за цену, ресетовање, ресетовање прозора, прво истека, простор за задржавање, пондерисано квотом, строго-насумично, ауто, лкгп, оптимизовано за контекст, оптимизовано за контекст, кеш-оптимизовано, з-оптимизовано кеширање, [AUTO-COMBO.md](../routing/AUTO-COMBO.md) - — ) .
- **Ресетовање свесно рутирање** (в3.8.0) — даје приоритет везама према времену ресетовања квоте.
- **Деградација позадинског режима** — Responses API захтев који пролази кроз довршавање ћаскања губи `background: true` и завршава се синхроно, са упозорењем у евиденцији. Провајдери који директно користе Responses API га још увек не подржавају: погледајте [Решавање проблема](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Динамичка детекција ограничења алата** — повлачи провајдере када достигну ограничења броја алата.
- **Хитна помоћ** — контролише `OMNIROUTE_EMERGENCY_FALLBACK`; оператори га могу заменити са странице заставице функција без поновног покретања. Комбиновани циљеви и аутоматизоване пробе (тест налога на контролној табли, комбиновани тест уживо, процене) никада то не узимају, тако да тест извештава о сопственој грешци тестираног налога.

---

## Када је сама OmniRoute недостижна

Прекидач провајдера, хлађење везе и закључавање модела раде унутар мрежног пролаза. Ако клијент не може да дође до мрежног пролаза, добија грешку у вези. OmniRoute не може да пресретне тај неуспех. Клијент одлучује да ли да покуша поново и коју поруку да прикаже.

OmniRoute брзо не успева и не испоручује аутоматски резервни део на страни клијента. Слање захтева директно провајдеру док је мрежни пролаз неактиван би прескочио буџете, кључне смернице, заштитне ограде и евиденције захтева, и наплатило би рачун сопственог провајдера корисника без обавештења. Да бисте користили клијента без OmniRoute, пребаците га експлицитно:

- `omniroute config disconnect claude` (или `codex`) упућује клијента назад на сопственог провајдера. Ради са заустављеним мрежним пролазом: уређује само конфигурациону датотеку клијента и поново користи резервне копије у `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (или `codex`) упућује клијента назад на OmniRoute са поставкама сачуваним док је био повезан.

- `GET /api/health` проверава животност без аутентификације.
- `GET /api/health/ping` проверава спремност, укључујући да ли база података одговара.
- `GET /api/monitoring/health` даје аутентификованим позиваоцима дубљи преглед здравља.
- `omniroute launch <tool>` испитује `/api/monitoring/health` пре покретања клијента. Може аутоматски да покрене локални мрежни пролаз. Са `--no-start`, недоступни гатеваи резултира `GatewayUnreachable` и излазним кодом `69`.

Да бисте прекинули везу између клијента и OmniRoute, пратите [Поврати конфигурацију клијента](../guides/UNINSTALL.md#revert-client-configuration).

---

## Otklanjanje grešaka

- Weighted combo odgovara sa `503 all_targets_cooling_down` (`Retry-After` postavljen, `diagnostics.excluded` navodi svaki cilj sa `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool je konfigurisan i povezan, svaki cilj je samo isključen tajmerom otpornosti; upozorenje `[COMBO] Weighted selection: every target excluded before dispatch — …` navodi razloge i preostale sekunde. `404 no_executable_targets` iz istog komboa znači da nijedan tajmer otpornosti nije bio uključen (nema ništa za izvršavanje, ili svaki nalog nije prošao proveru dostupnosti). Izgrađeno u `open-sse/services/combo/pinRecovery.ts` na osnovu isključenja prikupljenih u `targetResolution.ts`.
- Svi ključevi za provajdera preskočeni → proverite i stanje circuit breaker-a I `rateLimitedUntil`/`testStatus` svake konekcije.
- Provajder trajno isključen nakon prozora reseta → kod čita sirovo `state` umesto `getStatus()`/`canExecute()`.
- Jedan ključ otkazuje, ostali bi trebalo da rade → dajte prednost connection cooldown-u nad circuit breaker-om.
- Samo jedan model otkazuje → dajte prednost model lockout-u nad connection cooldown-om.
- Stanje bi trebalo da se samo oporavi, ali se ne oporavlja → proverite vremensku oznaku u budućnosti + putanju čitanja koja osvežava isteklo stanje. Trajni statusi zahtevaju ručne izmene.

---

## Потврђена недоступност модела

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` је подразумевано искључен и може се омогућити без поновног покретања. Примјењује се на трајне OpenAI везе са једним кључем и компатибилне везе са провјерљивим упстреам довршењима ћаскања или крајњом тачком одговора. Експлицитни HTTP 404 мора да идентификује тачан модел који се шаље узводно. Два независна захтева у року од 24 сата потврђују одсуство за ту везу, ревизију, крајњу тачку и модел. Потврда истиче 30 дана након другог посматрања. Успешан одговор прихваћен за исти опсег га брише, а промене акредитива или крајње тачке дају ажурираној вези нову ревизију. Сонде још увек могу да провере модел, а њихови кварови не доприносе потврди.

Рутирање прескаче потврђене циљеве и још увек може да изабере другу везу или комбиновани циљ. Ако ниједан циљ не испуњава услове због потврђеног одсуства, директно ћаскање враћа `404 model_not_found`. Истек никада не испоручује `Retry-After` окренут клијенту. Видљивост каталога и уобичајена времена хлађења се управљају одвојено.

<a id="runtime-state--agent-quick-reference"></a>

## Брза референца — агент о стању извођења

> Дословно премештено из `AGENTS.md` → „Стање времена рада отпорности“ (PR #12743) тако да водич за агенте остаје испод буџета контекста од 40 хиљада. То је сажети, агентски поглед на горње секције; нумерисани делови остају пуна референца.

OmniRoute има три повезана, али различита механизма привременог квара. Нека њихов опсег буде одвојен када отклањате грешке у понашању рутирања. Погледајте [3-слојни дијаграм отпорности](../diagrams/exported/resilience-3layers.svg) (извор: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) за мапу на први поглед.

### Провајдерски прекидач

**Обим** : цео провајдер, нпр. `glm`, `openai`, `anthropic`.

**Сврха** : зауставите слање саобраћаја до провајдера који више пута не успева на нивоу upstream/service, тако да један нездрав провајдер не успорава сваки захтев.

**Имплементација** :

- Основна класа: `src/shared/utils/circuitBreaker.ts`
- Цхат gate/execution ожичење: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Рунтиме статус API: `src/app/api/monitoring/health/route.ts`
- Заједнички омоти: `open-sse/services/accountFallback.ts`
- Табела постојаних стања: `domain_circuit_breakers`

**државе** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: нормалан саобраћај је дозвољен.
- `DEGRADED`: — кварови у опсегу раног упозорења прешли су праг деградације, али још увек не прелазни праг; саобраћај и даље тече, контролне табле приказују упозорење. Исправан тест везе или тихи прозор без нових грешака враћа га у `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` има прозор).
- `OPEN`: провајдер је привремено блокиран; позиваоци добијају одговор на отварање кола провајдера или комбиновано рутирање прескаче на другу мету.
- `HALF_OPEN`: временско ограничење за ресетовање је истекло; дозволите захтев за испитивање. Успех затвара прекидач, неуспех га поново отвара.

**Дефаултс** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, конзумира се преко `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` у `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` у `src/sse/handlers/chatHelpers.ts`). Прекидач целог добављача ради на `circuitBreakerThreshold` / `circuitBreakerReset`:

| Профиле | деградира на | отвара се у (`circuitBreakerThreshold`) | ресетовање (`circuitBreakerReset`) |
| ------- | -----------: | --------------------------------------: | ---------------------------------: |
| OAuth   |          `5` |                                     `8` |                              `60s` |
| API кеи |          `7` |                                    `12` |                              `30s` |

`local` профил (`2` фаилс/ `15s`) такође постоји у `PROVIDER_PROFILES`, али није повезан са прекидачем: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) прихвата само `oauth` или `apikey`, а `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) враћа једно од та два (нерегистровани провајдери добијају `apikey`).

`PROVIDER_PROFILES` такође дефинише `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 мин) и `providerCooldownMs` (5/10/1 мин) — OAuth/API key/local, где су локалне вредности инертне из истог разлога као горе: ове снаге** прозорска капија глобалног хлађења добављача који се може укључити** (`PROVIDER_COOLDOWN_ENABLED`, подразумевано искључено) — унос на нивоу провајдера у `open-sse/services/providerCooldownTracker.ts` се рачуна само као хлађење након `providerFailureThreshold` грешака унутар `providerFailureWindowMs`, а затим се хлади за `providerCooldownMs`. Они су NOT прагови прекидача уживо — их не подешавају очекујући понашање прекидача. Свака подразумевана вредност се може заменити кроз `OMNIROUTE_PROVIDER_BREAKER_*` и `OMNIROUTE_CIRCUIT_BREAKER_*` енв варс; референтна табела која је тачна за време извршавања живи у `docs/architecture/RESILIENCE_GUIDE.md`.

Само статуси грешке на нивоу провајдера би требало да активирају прекидач провајдера:

```ts
(408, 500, 502, 503, 504);
```

Немојте искључивати прекидач целог добављача за нормалне account/key/model грешке као што је већина случајева `401`, `403` или `429`. Они обично припадају хлађењу везе или закључавању модела. Генерички добављач АПИ кључева `403` би требало да се врати осим ако није класификован као provider/account грешка терминала.

Прекидач користи лењи опоравак, а не тајмер у позадини. Када `OPEN` истекне, читања као што су `getStatus()`, `canExecute()` и `getRetryAfterMs()` освежавају стање у `HALF_OPEN`, тако да контролне табле и комбо градитељи кандидата не искључују заувек провајдера који је истекао.

### Хлађење везе

**Обим** : један провајдер connection/account/key.

**Сврха** : привремено прескочите једну лошу key/account док дозвољавате другим везама за истог провајдера да наставе да испоручују захтеве.

**Имплементација** :

- Write/update пут: `src/sse/services/auth.ts::markAccountUnavailable()`
- Рачун selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Прорачун хлађења: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Подешавања: `src/lib/resilience/settings.ts`

Важна поља за везе са провајдерима:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Током избора налога, веза се прескаче док:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Хлађења су такође лења: када је `rateLimitedUntil` у прошлости, веза поново постаје квалификована. Након успешног коришћења, `clearAccountError()` брише `testStatus`, `rateLimitedUntil`, поља грешке и `backoffLevel`.

Подразумевано понашање хлађења везе:

- OAuth басе цоолдовн: `5s`.
- Хлађење базе АПИ-кључа: `3s`.
- АПИ кључ `429` би требало да преферира упстреам савете за поновни покушај (`Retry-After`, заглавља за ресетовање или текст за ресетовање који се може рашчланити) када су доступни.
- Поновљени кварови који се могу поправити користе експоненцијално повлачење:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Заштита од грмљавине спречава да истовремени кварови на истој вези више пута продужавају хлађење или дупло повећавају `backoffLevel`.

Терминална стања нису хлађење. `banned`, `expired` (који постаје терминал тек након Н ограничених покушаја преко `EXPIRED_RETRY_MAX`) и `credits_exhausted` су намењени да остану недоступни док се credentials/settings не промени или их оператер не ресетује. Немојте преписивати терминална стања са пролазним стањем хлађења.

### Модел Лоцкоут

**Обим** : провајдер + конекција + модел.

**Сврха** : избегавајте онемогућавање целе везе када је само један модел недоступан или ограничен квотом за ту везу.

Примери:

- Добављачи квота по моделу враћају `429`.
- Локални провајдери враћају `404` за један модел који недостаје.
- Грешке за mode/model дозволе специфичне за провајдера, као што су изабрани Grok режими.

Закључавање модела живи у `open-sse/services/accountFallback.ts` и омогућава да иста веза настави да служи другим моделима.

### Смернице за отклањање грешака

- Ако су сви кључеви за провајдера прескочени, проверите и стање прекидача провајдера и `rateLimitedUntil`/`testStatus` сваке везе.
- Ако се добављач појави трајно искључен након прозора за ресетовање, проверите да ли код чита сирови `state` уместо да користите `getStatus()`/`canExecute()`.
- Ако један кључ провајдера поквари, али други треба да раде, радије хлађење везе у односу на прекидач провајдера.
- Ако само један модел не успе, дајте предност закључавању модела него хлађењу везе.
- Ако стање треба да се самоопоравља, требало би да има будуће timestamp/reset временско ограничење и путању за читање која освежава истекло стање. Трајни статуси захтевају ручне промене акредитива или конфигурације.

---

## TLS fingerprinting i prikrivanje (stealth)

Prikrivanje specifično za provajdera (JA3/JA4, CCH, obfuskacija) dokumentovano je zasebno — pogledajte `docs/security/STEALTH_GUIDE.md` (git; nije kompajlirano u `/docs`).

---

## Testiranje otpornosti (Faza 8 · Blok C)

Pored jediničnih testova za logiku otpornosti, tri testa izlažu runtime stvarnim
uslovima stresa/otkaza (svi su integracioni/noćni — nijedan ne blokira PR-ove):

| Test        | Šta radi                                                                                                                                                                                             | Pokretanje                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Lažni upstream čvor ubacuje stvarno kašnjenje/reset/timeout/503; proverava da se prekidač kola (circuit breaker) otvara i oporavlja i da `checkFallbackError` klasifikuje 503 kao povratni fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 tokova po `createSSEStream` pod `--expose-gc`; pada ako hip preraste zadati plafon (OOM zaštita #3069).                                                                                         | `npm run test:heap`                    |
| k6 soak     | Trajno opterećenje na `/api/monitoring/health`; pragovi za p95/greške.                                                                                                                               | `k6 run tests/load/k6-soak.js` (noćno) |

Orkestrirano putem `.github/workflows/nightly-resilience.yml` (cron + dispatch). U
podrazumevanom `test:integration`, chaos i heap testovi se sami preskaču (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Pogledajte takođe

- [Vodič kroz arhitekturu](./ARCHITECTURE.md) — Arhitektura sistema i interne komponente
- [Korisnički vodič](../guides/USER_GUIDE.md) — Provajderi, kombinacije, CLI integracija
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — Bodovanje po 16 faktora, paketi režima
