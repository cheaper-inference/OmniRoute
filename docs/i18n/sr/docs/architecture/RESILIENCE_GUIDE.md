# Resilience Guide (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute има три различита, али повезана механизма отпорности. Сваки има другачији обим и сврху. Држите их одвојено када отклањате грешке у понашању рутирања.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Извор: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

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
- АПИ-кључ 429: преферира упстреам `Retry-After`/ресет headers/parseable текст ресетовања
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

**Сигнал кашњења за избор `p2c` налога.** Сваки послани покушај бележи своје време до првог бајта и исход по конекцији (и по моделу + везе) у сталном прозору у меморији: последњих 20 узорака у року од 15 минута (`open-sse/services/connectionLatencyTracker.ts`, снимљено из `safeLogEvents()` у `src/sse/handlers/chatHelpers.ts`). Када је `resilienceSettings.p2cLatency.weight` изнад `0` (опсег 0-20, подразумевано `0` = искључено), `compareP2CConnections()` у `src/sse/services/auth.ts` додаје до `weight` поена сваком кандидату из пара. Половина тога долази од кашњења као односа према бржем кандидату (два пута спорији заузима пуну половину), а половина од стопе грешака. Термин се примењује само када оба кандидата имају најмање 3 узорка, тако да се нови рачуни не кажњавају, а његов плафон остаје испод казни за блокирање и исцрпљивање квота. Не додаје сопствено коло: неисправним налозима и даље управљају слојеви хлађења, закључавања и прекида. Поставите га са `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`.

**Оквири за образложење поново покрећу буџет за задржавање садржаја.** Модел резоновања може да размишља неколико минута пре свог првог видљивог токена: Claude стримује `thinking_delta` оквире чији текст размишљања може бити празан, а Респонсес API стримује једну ставку резоновања за другом. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) препознаје ове оквире, а чувар поново покреће свој буџет за сваки од њих уместо да откаже скретање. Они још увек нису излазни модел, тако да се окрет који се завршава само расуђивањем и даље пријављује као празан, а окрет који зауставља резоновање и шаље само откуцаје срца и даље искључује надзорног пса.

Kiro-ови бинарни `reasoningContentEvent` оквири са непразним потписом чувају ову активност закључивања кроз извршилац као празну `reasoning_content` делту. Потпис се не прослеђује. Метаподаци, непотпуни оквири и празни потписи не покрећу поново буџет садржаја; независно временско ограничење активног тока и отказивање клијента и даље важе (`open-sse/executors/kiro/reasoning.ts`).

**Терминална стања (NOT хлађења):**

- `banned` — постављен детекцијом баннед-кеиворд / аццоунт-бан (погледајте [BAN_DETECTION](../security/BAN_DETECTION.md) ). Одбијања упстреам по захтеву (`request_rejected`, нпр. Anthropic OAuth 403 "Захтев није дозвољен") то никада не постављају: они се рачунају по конекцији и моделу и повлаче тај модел из ротације са растућим хлађењем ограниченим на `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 х), или хладе везу када није познат модел — `open-sse/services/requestRejectedStreak.ts`
- `expired` (прелази на терминал након ограничених покушаја — `EXPIRED_RETRY_MAX = 3` са експоненцијалним повлачењем — тако да се пролазне OAuth грешке могу самоисцијелити прије него што се рачун трајно деактивира)
- `credits_exhausted`

Они трају све док се акредитиви не промене или их оператер ресетује. Немојте преписивати терминална стања са пролазним стањем хлађења.

**Лењи опоравак:** када `rateLimitedUntil` прође, веза поново постаје квалификована. Након успешног коришћења, `clearAccountError()` брише сва поља за грешке.

### Claude OAuth зид употребе: трака нижег приоритета + ресетовање ограничења сесије

**Обим:** једна Claude претплата (OAuth) веза. Обе карактеристике су** опт-ин по вези** (Уређивање везе → Claude одељак → `lowPriorityMode` / `autoLimitReset` у `providerSpecificData`, оба подразумевано искључена) и пресликавање `/low-priority` кода Claude и `/limit-reset` команди (жични уговор преузет из Claude кода 2.1.263).

**Имплементација:**

- Државна машина + класификација одговора: `open-sse/services/claudeLowPriority.ts`
- Ресетујте status/claim клијент: `open-sse/services/claudeLimitReset.ts`
- Закачивање извршиоца (ињекција заглавља + поновни покушај истог налога): `open-sse/executors/base.ts::execute()`
- Опт-ин постојаност: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Окидач:** зид за коришћење од 5 сати — а `429` чија заглавља носе `anthropic-ratelimit-unified-status: rejected` и, када налог испуњава услове, `anthropic-ratelimit-unified-slow-offer: treatment`. Ништа се не шаље пре тог првог зида 429; рафал 429 без обједињених заглавља пролази кроз нормалну путању хлађења.

**Трака нижег приоритета** (`lowPriorityMode`):

- На зиду 429 извршилац прихвата понуду и одмах поново покушава** исто** рачун са `anthropic-usage-limit: slow`; трака остаје активна до најављеног `anthropic-ratelimit-unified-reset` (+ 60с граце) и сваки захтев у том прозору носи заглавље. Пресретнути 429 никада не стиже до `handleChatCore`, тако да је веза** не** ставља на хлађење и не ротира се.
- `anthropic-ratelimit-unified-slow-status` на каснијим одговорима: `active` / `not_needed` задржи траку; `slot_busy` (429) или `529` сачекајте `anthropic-ratelimit-unified-slow-retry-after` сервера (подразумевано 20с, спајање 5–600с, ± 30% подрхтавање) и покушајте поново, ограничено са `anthropic-ratelimit-unified-slow-max-wait` (подразумевано 20 мин, спајање 1 мин–6 х) — након што се трака заврши и 10-акцепт се поново охлади. Чекање је додатно ограничено оним што је преостало од временског ограничења упстреам-старт захтева (`resolveFetchStartTimeout`, 10 мин по подразумеваној вредности) минус маргина од 5 с: без тог ограничења подразумевано максимално чекање од 20 минута би наџивело захтев и спавање би било прекинуто усред чекања, појављујући `TimeoutError` уместо `max_wait` цоол-офф + -офф.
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
8. `dry-run` бележи ред и ништа не откупљује; `last-resort` и `eager` откупити.

Недостајући подаци о квоти никада не откључавају откуп: непознато време ресетовања или недељна употреба прескаче.

**ресетовање Claude сесије:** када је функција искључена или `claudeSessionReset` искључен, `autoLimitReset` прекидач по налогу одлучује тачно као и раније. Када су оба укључена, ова функција замењује прекидаче по налогу: налог у оквиру опсега може захтевати само када смернице то дозвољавају, ау `dry-run` режиму се не подноси никакав захтев.

**безбедност:** посао откупљује највише један кредит по тику, одлучује пре него што наведе кредите (прескочени налог никада није наведен), користи кључеве идемпотенције `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` и повлачи налог на 1 х након неуспешне листе или откупа. Свака одлука о откупу, неуспеху и сухој вожњи се записује на `audit_log` (`action: "bankedReset.redeem"`, без токена или кредитних ИД-ова); капице се рачунају из тих редова, тако да преживљавају поновно покретање. Успешна искоришћавања такође активирају `provider.reset_redeemed` веб-хоок.

Регресиони чувари: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Афинитет сесије (#7274)

**Обим:** једна клијентска сесија (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` заглавље) закачена на једну везу, за** било који** провајдер.

**сврха:** држите вишеструког агента (Claude Цоде, аидер, прилагођени агенти) на истом налогу за све захтеве, смањујући губитак контекста на више налога и поновљене 429 хладног покретања код провајдера са стањем сесије по налогу.

**Имплементација:**

- TTL резолуција: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Пин selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Нове чиоде: `fill-first`, `priority` и `cost-optimized` закачују нову сесију на први налог који испуњава услове по редоследу приоритета (прескачући налоге на њиховом ограничењу истовремености), тако да нижи приоритети остају само за прелазак на грешку. Друге стратегије налога га везују за налог који је најмање коришћен (`startsNewSessionsOnLru()`).
- Екстракција заглавља (генеричко, било који провајдер): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Упорна табела пин: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Поставка: `sessionAffinityTtlMs` (глобални TTL у мс, `0` онемогућава) — `src/lib/db/settings.ts`. Преименовано из зкф- `codexSessionAffinityTtlMs` само за Цодек миграцијом `124_generic_session_affinity_ttl.sql`, који преноси било који претходно конфигурисани Codex TTL као нови подразумевани.

Пре #7274, `resolveSessionAffinityTtlMs()` је тешко пребацивао на `0` за сваког провајдера осим `codex`, тако да TTL поставка (и заглавља сесије) није имала ефекта нигде другде иако су механизам закачења и екстракција заглавља већ били агностички за провајдера. Исправка је уклонила тај рани повратак; TTL се сада уједначено примењује на сваког провајдера једном постављеног глобално изнад `0`.

Три заглавља афинитета сесије се никада не прослеђују узводно. — извршиоци граде своја сопствена узводна заглавља од нуле уместо да пролазе кроз њих заглавља клијента, тако да ово остаје само интерни ИД корелације.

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

## 3. Zaključavanje modela

**Opseg:** trojka provajder + veza + model.

**Opseg prema statusu:** status greške određuje u koji ključ zaključavanje upisuje
(`resolveLockoutScope()` u `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — signal kvote ili prava pristupa — zaključava **porodicu kvota**:
  za codex ceo opseg `codex` / `spark` (svaki `gpt-5*` model te veze), a za
  druge provajdere `getQuotaScopedModelForProvider()`.
- `404` zaključava osnovni model (`getModelLockKey()` sužava opseg
  `not_found`).
- Bilo koji drugi status — `5xx` greške prenosa/servera i OmniRoute-ov sopstveni
  sintetizovani `502` iz validacije kvaliteta — zaključava samo **tačnu**
  kombinaciju provajdera/veze/modela. Neuspešan tok jednog modela nije dokaz o
  kvoti naloga; pre ovog pravila jedan prazan odgovor na
  `codex/gpt-5.6-luna` uklanjao je svaki `gpt-5*` model te veze iz rutiranja na
  2–30 min (uz eskalaciju), dok je njena kvota ostajala netaknuta.
- Eksplicitna opcija `scope` pozivaoca uvek ima prednost (Antigravity prosleđuje `"exact"`).

**Svrha:** izbeći onemogućavanje cele veze kada je nedostupan ili ograničen kvotom samo jedan model.

**Primeri:**

- Provajderi sa kvotama po modelu koji vraćaju 429
- Lokalni provajderi koji vraćaju 404 za jedan model koji nedostaje
- Neuspešna provera dozvola specifična za provajdera/režim/model (npr. režimi za Grok)

**Implementacija:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Kontrolna tabla perioda hlađenja modela (v3.8.0)

Interfejs: Podešavanja → Periodi hlađenja modela (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Navodi aktivna zaključavanja sa podacima: provajder, veza, model, razlog, expiresAt. Operateri mogu ručno ponovo da omoguće model sa kartice.

**REST API:**

- `GET /api/resilience/model-cooldowns` — navodi aktivna zaključavanja
- `DELETE /api/resilience/model-cooldowns` — ručno ponovno omogućavanje. Telo: `{provider, connection, model}`. Autentifikacija: upravljanje.

### Upravljač periodima hlađenja

Interfejs: Nadzor → Upravljač periodima hlađenja (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna stranica za svaku vezu koja je van rutiranja iz privremenog razloga, umesto
otvaranja stranice svakog provajdera. Navodi periode hlađenja veza, zaključavanja
modela i terminalna stanja, uklanja ih po vezi, za izabrane veze ili za sve veze
jednog provajdera i uređuje najčešće podešavana pravila perioda hlađenja:
`streamStallCooldown.enabled` i osnovni period hlađenja `connectionCooldown` za OAuth /
API ključ, kao i maksimalan broj koraka eksponencijalnog povratnog čekanja (čuva se
putem `PATCH /api/resilience`). Terminalna stanja (`banned`, `expired`, `credits_exhausted`) su
navedena, ali se ovde nikada ne uklanjaju.

Kartica **Pravila perioda hlađenja za greške** na istoj stranici uređuje pravila
grešaka operatera (`settings.providerErrorRules`) i podrazumevane opšte vrednosti
po provajderu (`settings.providerErrorDefaults`) putem `PATCH /api/settings` — pogledajte
„Pravila koja je deklarisao operater“ u odeljku §7 za način njihovog uparivanja. Trajanja
su Podrazumevano (bez eksplicitnog perioda hlađenja), 30 min, 1 h, 5 h, 24 h ili
prilagođeno od 1 do 43.200 minuta (30 dana).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autentifikacija: upravljanje):

- `GET /api/resilience/cooldowns[?provider=]` — veze sa statusom, preostalim periodom hlađenja,
  nivoom povratnog čekanja, poslednjim tipom greške i zaključavanjima modela (bez akreditiva)
- `POST /api/resilience/cooldowns` — telo `{connectionIds: string[]}` ili
  `{all: true, provider?}`; vraća `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Interfejs podešavanja zaključavanja + oporavak smanjenjem nakon uspeha (v3.8.23)

Zaključavanje modela prešlo je sa ponašanja koje je uvek bilo uključeno i
hardkodovano na potpuno podesivu, opcionalnu funkciju sa sopstvenom karticom
podešavanja i putanjom za samoisceljujući oporavak.

**Kartica podešavanja:** Podešavanja → Zaključavanje modela
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Ovo je **različito** od kartice samo za čitanje `ModelCooldownsCard` iznad (koja samo
_navodi_ aktivna zaključavanja) — nova kartica _podešava parametre_. Podrazumevane
vrednosti se nalaze u `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Podešavanje             | Podrazumevano                    | Značenje                                                                |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------- |
| `enabled`               | `false`                          | Glavni prekidač — zaključavanje modela je **podrazumevano isključeno**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statusi uzvodnog sistema koji se računaju kao greška opsega modela.     |
| `baseCooldownMs`        | `120_000` (120 s)                | Početno trajanje zaključavanja pri prvom neuspehu.                      |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Ograničenje eskaliranog perioda hlađenja.                               |
| `maxBackoffSteps`       | `10`                             | Maksimalan broj koraka eskalacije eksponencijalnog povratnog čekanja.   |
| `useExponentialBackoff` | `true`                           | Da li ponovljeni neuspesi eksponencijalno povećavaju period hlađenja.   |

Podešavanja se čuvaju kroz uobičajeno skladište podešavanja i proveravaju prema
šemi podešavanja otpornosti; kartica ograničava `baseCooldownMs`/`maxCooldownMs`
(tako da važi `maxCooldownMs ≥ baseCooldownMs`) i `maxBackoffSteps`.

**Oporavak smanjenjem nakon uspeha:** oporavak se ne zasniva **isključivo** na
isteku tajmera. Zdrav odgovor smanjuje broj neuspeha modela, tako da model koji se
oporavio usred perioda prestaje da eskalira (i otključava se) pre isteka tajmera.
Nakon uspešne kombinacije ciljeva, `open-sse/services/combo.ts` poziva
`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), što
**prepolovljava** sačuvani `failureCount` (`Math.floor(failureCount / 2)`); kada
dostigne `0`, unos zaključavanja se u potpunosti briše. Suprotna funkcija
`recordModelLockoutFailure()` povećava broj (i eskalira period hlađenja) pri
neuspesima unutar prozora eskalacije. Ovo smanjenje nakon uspeha predstavlja
dodatak običnom isteku tajmera — bilo koji od ta dva puta može ponovo da omogući
model.

**Stanje:** blokade se čuvaju **u memoriji** (kao `Map` objekti po procesu, sa ključevima `ModelLockoutEntry` u obliku
`provider:connectionId:model`, dok brave za tačan opseg koriste ključeve
`provider:connectionId:exact:model`), a ne u bazi podataka — gube se nakon
ponovnog pokretanja. _Postavke_ se čuvaju; aktivno _stanje blokade_ je prolazno.

---

## 4. Куота-Схаре Цонцурренци Цонтрол (в3.8.36)

Налози за претплату (GLM, MiniMax, итд.) често прихватају само ~ 1–3 истовремена захтева; прекорачење тога покреће 429с и хлађење. Ово је акутно под** квота-удео** (`qtSd/…`) комбинације, где неколико API кључева дели један упстреам налог. Три слоја чувају заједнички налог од поплаве.

### Ограничење конкурентности по вези (`max_concurrent`)

Свака веза провајдера може декларисати `max_concurrent` плафон (`provider_connections.max_concurrent`, постављен у модалној вези / API / DB). Оставите га празним без ограничења. Ово је једно дугме које покреће слој серијализације испод. — га поставља на стварну конкурентност налога (нпр. GLM ~ 1, MiniMax ~ 2).

### Ограничења истовремености по моделу (`modelConcurrency`)

Веза може додатно декларисати тачне горње границе истовремености по моделу унутар своје `rateLimitOverrides` мапе:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Поставите га у модалну везу (** Ограничење брзине замењује → ограничења истовремености по моделу** , један `model=cap` по линији) или преко `PATCH /api/providers/[id]` са истим JSON обликом. Кључна семантика:

- **На нивоу везе у односу на специфичан модел:** `maxConcurrent` остаје заједнички плафон на нивоу везе. Када се примењују обе, обе капије се добијају атомски у истој композитној капији (`global → provider → account → model`); ефективно понашање је строжа применљива граница.
- **Тачно подударање модела и кључа:** кључ је стринг модела који се прослеђује извршиоцу након резолуције рутирања — обично је ИД голог узводног модела (`glm-5`), а не `provider/model` алиас на страни клијента (`zai/glm-5` се не поклапа `glm-5`). Вредности су максималне вредности истовременог захтева позитивног целог броја.
- **Локално чекање у реду, без откривања:** вишак захтева у реду локално са постојећом queue/timeout семантиком (откуцане грешке при пријему `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute не открива нити закључује политику упстреам — примењује тачне горње границе које је конфигурисао оператер. Засићена капија модела никада не онемогућава добављача и никада не ствара трајно закључавање модела; узводно 429/cooldown/fallback понашање остаје заустављање грешке.
- **По вези, опсег процеса:** цапс су по вези са базом података и држе се у меморији, тако да две везе које поново користе исти узводни API кључ не координирају једна са другом.
- **Неконфигурисано значи непромењено:** изостављање мапе (или остављање поља контролне табле празно) не додаје капију модела. Пример конфигурације без постављања ограничења универзалног добављача:

```text
glm-5=1
glm-4.7=3
```

### Серијализација захтева за дељење квоте

Када отпремање поделе квоте циља везу која декларише позитиван `max_concurrent`, истовремени захтеви за то** рачун** се серијализују преко семафора по вези (кључ `qsconn:<connectionId>`): вишак захтева** чекати у реду** уместо да поплави рачун. јесте** неуспешно отварање** — засићени ред или временско ограничење се настављају без слота уместо да икада одбије захтев који се може отпремити. Укључи** Подешавања → Отпорност → Конкурентност дељења квоте по конекцији** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, подразумевано укључено). Без `max_concurrent` капице понашање је непромењено.

> Капија за рутирање квоте дељења (`selectQuotaShareTarget`, DRR + P2C) је сама по себи отворена и само _деприоритетује_ ат-цап конекцију — са скупом са једном везом коју не може чврсто да ограничи, тако да је овај семафор оно што заправо садржи флоод.

### Поновни покушај комбинованог хлађења

За сваку комбиновану стратегију (када је омогућена), захтев који би кристализовао 429 за SHORT пролазно хлађење чека га и поново шаље уместо враћања 429 — ово покрива TPM/RPM прозоре класе Гемини (~ 60с поновни покушај након) на комбинацијама са више модела, нпр. лимит. Ограничено `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) у** Подешавања → Отпорност** . Никада не чека на `quota_exhausted` (закључано до поноћи) или auth/not-found разлоге. Са `comboTimeoutMs` постављеним, чекање које не може да се заврши пре тог рока не почиње (#18998): комбинација одмах одговара својим терминалним одговором уместо `COMBO_TIMEOUT` 504.

Комбинација се може искључити са `config.comboCooldownWaitEnabled: false`. Само литерални `false` онемогућава ова дељена комбинована чекања (хлађење након отпреме и чекања circuit-open/model-lock пре отпреме) и њихово продужење прага временског ограничења чекања и буџета. Недостаје или `true` чува глобалну политику; `true` не може омогућити глобално онемогућено чекање. Експлицитни `targetTimeoutMs` и даље побеђује. Ово одустајање не мења одвојено чекање пре отпреме у матичном Цодек-у.

Иста капија покрива случај пре отпреме (#16319): када се свака мета комбинације прескочи пре било каквог покушаја јер је њен модел у кратком пролазном закључавању, путања без покушаја чека закључавање под истим плафонима и поново шаље, уместо да одговори на `503 ALL_TARGETS_SKIPPED` без наговештаја. Када није дозвољено чекање (плафон, покушај или буџет је исцрпљен, или је функција искључена), одговор терминала се надогради на `429 rate_limit_error` који носи `retry_after` / `reset_at` од најранијег истека прелазног закључавања; закључавања квота, аутх и не-пронађено задржавају 503 без наговештаја.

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

## 7. Ponovno postavljanje statusa upstream-a (pogrešno navedene greške kvote)

**Obuhvat:** jedan upstream gateway koji prijavljuje privremenu iscrpljenost kvote pogrešnim HTTP statusom.

**Svrha:** ispraviti status koji dovodi u zabludu PRE klasifikacije, kako bi downstream potrošači (fallback engine, agregacija kombinacija, odgovor namenjen klijentu) videli stvarnu mogućnost ponovnog pokušaja.

Neki gateway-i signaliziraju PRIVREMENU iscrpljenost kvote HTTP statusom koji ne
dozvoljava ponovni pokušaj. `agentrouter.org` vraća `403` (ponekad `400`) sa
kineskim telom (`用户额度不足` / `额度不足`) umesto standardnog `429`. Klijenti
kao što je Claude Code tretiraju `403` kao trajnu grešku i prekidaju sesiju, a bez
ispravke bi fallback engine klasifikovao grešku kao `AUTH_ERROR`, umesto kao
događaj povezan sa kvotom.

**Implementacija:**

- Registar + matcher: `open-sse/config/upstreamStatusRestatement.ts` — lista
  pravila po provajderu (`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`), koja se podudaraju pomoću `applyStatusRestatement()`.
- Mesto poziva: blok `providerFailure:` u `open-sse/handlers/chatCore.ts`
  (oko linije 3654), neposredno nakon što `parseUpstreamError()` obradi upstream
  odgovor sa HTTP statusom greške (`!providerResponse.ok`), a pre pokretanja bilo
  kakve klasifikacije, tako da svaki downstream potrošač vidi ispravljeni status.
  Greške ugrađene u `200` SSE tok prate zasebnu, kasniju putanju za parsiranje toka
  i danas **nisu** obuhvaćene ovom tačkom integracije — to je poznato ograničenje,
  koje trenutno nije potrebno za pogrešan status agentrouter-a (koji se pojavljuje
  kao HTTP status greške).
- Podobnost za ponovni pokušaj: `429` se nalazi u
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), pa ispravljena greška
  nosi stvarni prozor za ponovni pokušaj, umesto da se prikazuje kao neaktivni
  `403`.
- Sintetički `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) samo
  je vrednost koju ispravljeni odgovor saopštava **klijentu**; ona sama nije
  interno trajanje hlađenja/blokade konekcije — njime zasebno upravlja mehanizam
  koji zaista obrađuje ispravljenu grešku (Connection Cooldown sa rastućim
  backoff-om, §2, osnovnih `3s` za provajdere API ključeva; ili Model Lockout, §3,
  za provajdere sa kvotom po modelu, kao što je agentrouter). Router interno može
  postati podoban za ponovni pokušaj pre isteka prozora od 60s koji oglašava
  klijentu — to je namerno obezbeđivanje rezerve, a ne greška.

Trajne greške (`无权访问模型` — nema pristupa ovom modelu) se NIKADA ne
ispravljaju: `excludeMarkers` poništava pravilo čak i kada se `textMarkers`
podudare, pa greška zadržava svoj prvobitni status i ništa je ne pokušava ponovo
u nedogled. Odgovarajuće pravilo klasifikacije provajdera
(`agentrouter-model-access-denied` u `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, deklarisano osnovno hlađenje od `6h`)
proverava `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_pre_ generičkog ranog vraćanja za kategoriju apikey `FORBIDDEN`, uz uslov
`honorsRuleLockScope(provider)` (#10334 — trenutno ekskluzivno za agentrouter
putem liste dozvoljenih provajdera `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u
`providerErrorRules.ts`). Deklarisano hlađenje od 6h iz pravila prosleđuje se
kao `fallbackResult.baseCooldownMs`, ali se i dalje koristi postojeća putanja
blokade po modelu za kvotu (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, koju #10334 nije promenio osim izvora trajanja
hlađenja): ono se ograničava na vrednost `mlSettings.maxCooldownMs` operatora
(podrazumevano `1_800_000ms` / 30min), kao i svaka druga blokada modela, a
_persisted lockout reason_ ostaje postojeća hardkodovana vrednost `"forbidden"`,
a ne `"auth_error"` iz pravila — kroz ceo tok uvažava se samo trajanje hlađenja,
ne i tekst razloga. Sama konekcija ostaje aktivna; povezani modeli na istoj
konekciji nisu pogođeni.

Ispravljene greške kvote (`额度不足`) u produkciji dolaze do pravila provajdera
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, bez sopstvenog deklarisanog hlađenja — primenjuje se podrazumevani
skalirani backoff sloja za perzistenciju). Od #10334, `scope` u
`ProviderErrorRuleMatch` SE koristi kroz ceo tok, ali **samo** za provajdere na
listi dozvoljenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — danas samo `"agentrouter"`, uz uslov
`honorsRuleLockScope()`). Za sve druge provajdere `scope` ostaje informativan,
upravo kao i pre #10334. `checkFallbackError` izlaže obuhvat podudarnog pravila
kao `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) je zajednička provera koja potvrđuje da je
`ruleScope` zaista bezbedno uvažiti kao signal koji važi za celu konekciju i
omogućava samostalni oporavak (obuhvat `"connection"`, razlog
`quota_exhausted`, nikada `permanent`, nikada `creditsExhausted` — zaštita od
budućeg uparivanja obuhvata `"connection"` sa trajnim stanjem naloga). Pozivaju
je dva potrošača:

- **Перзистенција** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  уместо да пређе у грану за **закључавање по моделу** passthrough-провајдера
  (agentrouter има `passthroughModels: true` → `hasPerModelQuota()`
  враћа `true`), примењује **привремени cooldown везе** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, никада терминални статус
  (`credits_exhausted`/`banned`/`expired`) — тако да се веза сама опоравља
  након истека cooldown-а, уместо да захтева ручно ресетовање акредитива.
  Прескаче се за везе са `disableCooling: true` (#2997): тај opt-out
  уместо тога прелази на закључавање по моделу (документовани компромис —
  погледајте коментар у коду изнад гране).
- **Комбиновано рутирање у оквиру истог захтева** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): иста заштита означава
  везу у меморијском скупу `exhaustedConnections`, чији је кључ
  `${provider}:${connectionId}`. Ово прескаче само преостали циљ у оквиру
  ИСТОГ ЗАХТЕВА који _сам већ садржи тај исти `connectionId`_ у сопственом
  објекту циља (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` пре претраге `exhaustedConnections`) — обичан combo са листом
  модела, где суседни циљеви немају сопствени закачени `connectionId`, а један
  се разрешава по диспечирању из заглавља одговора
  `X-OmniRoute-Selected-Connection-Id`, никада не погађа то подударање кључа. У
  том уобичајеном случају, стварна заштита од тога да преостала грана поново
  употреби управо исцрпљени налог НИЈЕ овај скуп — већ горенаведени слој
  перзистенције (вредност `rateLimitedUntil` везе је сада у будућности)
  у комбинацији са тиме што иста заштита потискује
  `transientRateLimitedProviders` за овај неуспех (погледајте „Двостепени дизајн“
  и коментар у коду на грани
  `isAgentrouterConnectionQuotaScope` у `targetExhaustion.ts`): пошто скуп
  остаје неозначен, `combo.ts`-ов `allowRateLimitedConnection` force-allow
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) НЕ активира се
  за преостале гране овог провајдера, па се филтер за `rateLimitedUntil` у
  избору акредитива (`src/sse/services/auth.ts:1238`) поштује уобичајено, а
  преостала грана или бира другу, и даље подобну agentrouter везу или не успева
  јер нема доступних акредитива — не пробија се назад до везе коју је ова грана
  управо ставила у cooldown.

### Двостепени дизајн: поновно навођење статуса, затим класификација

Поновно навођење статуса (`upstreamStatusRestatement.ts`) и правила
класификације провајдера (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) представљају одвојене регистре који оба користе
идентификатор провајдера и текстуалне маркере као кључеве, али се извршавају
на различитим местима и служе различитим сврхама: поновно навођење рано
преписује HTTP статус у `chatCore.ts`; правила класификације бирају резервни
`reason` и опсег закључавања `scope`
(`model` / `provider` / `connection`) унутар `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Правила класификације виде пун **текст** грешке (потребан за подударање са
маркерима у телу, као што је `额度不足`) само за провајдере наведене на
списку дозвољених `FULL_TEXT_RULE_PROVIDERS` у `providerErrorRules.ts` —
тренутно само `"agentrouter"`. За сваки други **уграђени провајдер**,
`checkFallbackError` прослеђује `getProviderErrorRuleMatch`-у само
структурисану грешку (`{code, type}`), што је довољно за правила заснована на
заглављу/статусу/коду, али не и за маркере у тексту тела. Помоћна функција
`resolveRuleMatchBody()` обавља овај избор: пун текст грешке за провајдере на
списку, а структурисану грешку у супротном. Додавање **уграђеног** провајдера
у `FULL_TEXT_RULE_PROVIDERS` представља експлицитно укључивање за сваки
провајдер појединачно — постоји како би подразумевана путања за сваки
провајдер који није на списку остала непромењена до нивоа бајта.

`scope` правила (`model` / `provider` / `connection`) представља одвојено
експлицитно укључивање у односу на `FULL_TEXT_RULE_PROVIDERS`:
`checkFallbackError` га само излаже као `fallbackResult.ruleScope`, а
низводни корисници га поштују као било шта осим информативне ознаке само за
провајдере на списку `HONORS_RULE_LOCK_SCOPE_PROVIDERS` у истој датотеци
(контролисано преко `honorsRuleLockScope()` — данас само `"agentrouter"`).
Погледајте „Поново наведене грешке квоте“ изнад за објашњење шта
подударање са `scope: "connection"` заправо ради након што се провајдер
дода на тај списак.

**#11104 — правила која је декларисао оператор заобилазе оба списка.**
Оператор може у време извршавања да декларише правило по провајдеру преко
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
без измене ове датотеке. Условљавање правила оператора списковима
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — списковима
намењеним заштити **подразумеваног** понашања правила уграђених провајдера —
учинило би механизам подешавања неактивним за сваки провајдер осим оних који
су већ наведени, пошто је декларисање правила већ експлицитно укључивање од
стране оператора. `resolveRuleMatchBody()` и `honorsRuleLockScope()` прво
проверавају `hasOperatorRuleForProvider()`: провајдер са правилом оператора
добија необрађени текст грешке и његов декларисани `scope` се поштује,
без обзира на то да ли се такође појављује на било ком од та два списка.

**Правила која је декларисао оператор** (`OperatorProviderErrorRule`): свако
правило има опциони `status` и опциони `match` (обична подниска текста грешке
без разликовања великих и малих слова, никада RegExp, па не може изазвати
ReDoS), а мора да постави најмање једно од та два поља. Када су оба постављена,
користи се логичко И; изостављено поље се подудара са било чим, па
`{match: "insufficient_quota"}` одговара било ком статусу који садржи тај код.
Побеђује прво правило које се подудара. `cooldownMs` прихвата највише 30 дана;
укупно је дозвољено највише 50 правила.

**Podrazumevane vrednosti za sve slučajeve** (`settings.providerErrorDefaults`, opcionalno uključivanje, podešava se putem
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
sa `cooldownMs` od 1 minuta do 30 dana. Podrazumevana vrednost se primenjuje samo kada se
ne podudara nijedno operatorsko pravilo niti ugrađeno pravilo kataloga, i samo na greške
402, 403, 408, 429 i 5xx. Greške oblika zahteva (400, 404, 409, 413, 422) i samostalne
401 greške zadržavaju sopstvenu obradu. Ako nije naveden eksplicitni `reason`, razlog se
određuje na osnovu statusa, na isti način kao što to radi `classifyError`. Deklarisanje
podrazumevane vrednosti računa se kao operatorsko pravilo za
`hasOperatorRuleForProvider()`, pa se njen `scope` (podrazumevano `"connection"`) uvažava.
Efektivno vreme hlađenja podrazumevane vrednosti je duže od njenog `cooldownMs` i sopstvenog
saveta provajdera za ponovno pokušavanje (`Retry-After`, `x-ratelimit-reset` ili savet o
resetovanju u telu, isti savet koji engine uvažava kada je podešavanje za hlađenje veze
„use upstream retry hints“ uključeno), tako da podrazumevana vrednost može produžiti kratak
savet provajdera, ali nikada ne može skratiti stvarno resetovanje. Eksplicitno operatorsko
pravilo zadržava svoj tačan `cooldownMs`. Ni pravilo ni podrazumevana vrednost ne zaobilaze
zaštite od hlađenja veze u `markAccountUnavailable`: aktivno, duže hlađenje se nikada ne
skraćuje, a terminalni status se nikada ne prepisuje. Ugrađeni detektori teksta koji se
ranije izvršavaju u `checkFallbackError` (iscrpljeni krediti, dnevna kvota, deaktiviran
nalog) i dalje imaju prednost za sopstvene fraze.

**Poznat nedostatak — `providerRuleRegistry` se nikada ne proverava za HTTP 400.**
Grana `BAD_REQUEST` u `checkFallbackError` klasifikuje status 400 u potpunosti putem
sopstvenih nizova obrazaca (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` itd. u `accountFallback.ts`) i vraća rezultat pre nego što
se dođe do grane `configuredRule`/`getProviderErrorRuleMatch` iznad nje.
Ugrađeno pravilo kataloga (ili operatorsko pravilo) sa `status: 400` sintaksički je
ispravno, ali se nikada neće aktivirati. Nijedno postojeće pravilo trenutno ne cilja
400, pa ništa u produkciji nije pogođeno — ali buduće pravilo za 400 zahteva da se
najpre izmeni ova grana, što je veća izmena od dodavanja pravila (ona menja klasifikaciju
400 za svakog provajdera koji se već oslanja na ponašanje nizova obrazaca) i izvan je
opsega dodavanja pravila za jednog provajdera.

### Dodavanje novog gateway-a koji pogrešno navodi kvotu

1. Registrujte jedan niz pravila u `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Održavajte `textMarkers`
   specifičnim za provajdera; nikada nemojte ponovo koristiti generičke engleske fraze
   koje se preklapaju sa `CREDITS_EXHAUSTED_SIGNALS`
   (`open-sse/services/accountFallback.ts`).
2. Opcionalno registrujte pravila klasifikacije u
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) da biste izabrali
   odgovarajući opseg zaključavanja (`connection` za kvotu na nivou naloga, `model` za
   greške po modelu). Ovaj korak u produkciji stupa na snagu samo za provajdere čija
   pravila zahtevaju puni tekst greške (markere iz tela): dodajte identifikator provajdera
   u `FULL_TEXT_RULE_PROVIDERS` u istoj datoteci — u suprotnom
   `checkFallbackError` pravilu prosleđuje samo strukturisanu grešku
   `{code, type}`, pa se pravilo zasnovano na tekstu tela nikada neće podudariti sa
   stvarnim saobraćajem. Pravila koja se podudaraju isključivo na osnovu
   `status`/`headers` (kao Opencode-ova ili Minimax-ova) ne zahtevaju ovo eksplicitno
   uključivanje. Odvojeno, ako pravilo navodi `scope: "connection"` i namera je stvarno
   hlađenje na nivou veze uz preskakanje kombinacije za isti zahtev (a ne samo
   informativna oznaka), dodajte identifikator provajdera u
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u istoj datoteci — to određuje da li se koristi
   potrošnja u stilu `isAgentrouterConnectionQuotaScope()` u
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) i
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); bez toga, `scope` i dalje prolazi kroz
   `fallbackResult.ruleScope`, ali ništa ne postupa na osnovu njega.
3. Dodajte jedinične testove po uzoru na
   `tests/unit/upstream-status-restatement.test.ts`
   i `tests/unit/agentrouter-error-rules.test.ts` (uključujući provere
   not-permanent / not-creditsExhausted, kao i — ako je provajderu potrebna lista
   dozvoljenih — test kojim se potvrđuje da `resolveRuleMatchBody()` vraća puni tekst
   samo za tog provajdera).

Nisu potrebne izmene u `chatCore.ts`, `classifyError` niti u combo.

#### Zaključavanje grupisano po izlazu (#10880)

Provajderi u `EGRESS_BUCKETED_LOCK_PROVIDERS` (porodica opencode) tretiraju se kao
uzvodni sistemi grupisani po IP adresi (besplatni nivo opencode-a grupisan je po IP
adresi, a ne po nalogu — pogledajte #9611): status-429 klasifikovan kao
`quota_exhausted` **ili** `rate_limit_exceeded` hladi svaku vezu iz porodice na listi
dozvoljenih čiji se poslednji poznati izlazni IP podudara sa IP adresom neuspešne veze,
pre nego što rotacija može da ih pokuša
— čime se izbegavaju N-1 garantovano neuspešnih poziva uzvodnom sistemu (isti obrazac kao
u #10460/#10525). `rate_limit_exceeded` je namerno uključen: na putanji
`markAccountUnavailable` pravila specifična za opencode nikada se ne podudaraju
(`checkFallbackError` ne dobija zaglavlja/telo, a opencode nije u
`FULL_TEXT_RULE_PROVIDERS`), pa 429 čije telo sadrži tekst o kvoti pretplate
("monthly usage limit reached") klasifikuje `quota_exhausted` rezervni mehanizam za
tekst kvote (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; hlađenje od 1
časa) pre nego što se uopšte dođe do pravila `status_429` — dok se 429 bez teksta o
kvoti (obično ograničavanje brzine) klasifikuje putem pravila `status_429` kao
`rate_limit_exceeded` i i dalje hladi IP porodicu. Za provajdera na listi dozvoljenih,
ograničenje brzine grupisano po IP adresi predstavlja isti signal kao i iscrpljena kvota.
Poštena ograničenja:

- **Најбољи могући покушај**: закључавање разрешава последњи познати `egress_ip` конекције
  из `proxy_logs` (прозор од 24 сата, синхроно, без кеша). Хладан кеш (`egress`
  IP никада није испитан) или непостојећи ред → неуспешна конекција се и даље
  хлади преко гране (бележи се као и данас), само се ниједна суседна конекција не закључава.
- **Никада терминално**: хлађење је обновљиви квотни прозор
  (`testStatus: "unavailable"`); трајно стање се никада не изводи из сигнала на нивоу IP адресе.
  Конекције са `disableCooling` у потпуности прескачу ову грану.
- **Грануларност закључавања се мења за породицу са allowlist-e**: ово је промена опсега, а не само
  оптимизација суседних конекција. opencode је `passthroughModels` провајдер, па је пре ове гране
  429 производио закључавање по-MODEL-у; сада производи хлађење конекције — укључујући и случај
  оператора који покреће само једну конекцију, без иједне суседне. То је грануларност коју табела
  правила за opencode већ проглашава исправном (`scope: "connection"`,
  `providerErrorRules.ts`), али до сада никада није била уважена јер opencode није у
  `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Грана сама уписује хлађење неуспешне
  конекције + `backoffLevel`, по узору на грану agentrouter-а са опсегом конекције, и враћа се —
  блокада по моделу и генерички пут испод се никада не досежу.
- **Комбо је укључен**: као и грана agentrouter-а, опсег намерно игнорише смањење
  `persistUnavailableState`/`isCombo` које комбо позивалац примењује на 429. Закључавање по моделу
  није слабији облик овог опсега, већ погрешна јединица: оно не говори ништа о исцрпљеном IP-у,
  па би комбо ротација наставила да троши по један гарантовано неуспешан позив по суседној конекцији.
- **Безбедност суседних конекција**: суседна конекција која је већ терминална (banned/credits_exhausted)
  или је већ у дужем хлађењу никада се не преписује.
- **Искључива allowlist-а**: проширивање `EGRESS_BUCKETED_LOCK_PROVIDERS` је
  експлицитна одлука власника; не постоји генеричко повезивање (образац #10334/#10419). Упит
  суседних конекција везује исту allowlist-у, уместо да је понавља као SQL литерал, па њено
  проширивање остаје промена у једном реду.
- **Ротација излазног IP-а у оба смера**: прозор претраге (24 сата) је
  знатно шири од TTL-а кеша излазног IP-а (5 минута), па је „последњи познати IP“ историја,
  а не тренутно стање. Ако је прокси конекције ротирао унутар прозора, закључавање може
  **промашити** заиста дељени IP (забележени IP је нови, неисцрпљени) — и симетрично може
  **охладити суседну конекцију која је у међувремену ротирала даље** од исцрпљеног IP-а.
  Други случај тој суседној конекцији одузима један прозор хлађења; оба случаја су прихваћена
  ограничења најбољег могућег покушаја заснованог на претрази историје.
- **Цена**: два ограничена скенирања `proxy_logs` (филтрирана по прозору преко
  `idx_pl_timestamp`), и то само учесталошћу 429. Нема новог индекса (миграција 134
  YAGNI). Измерено на копији базе са стварним саобраћајем умерене величине; инстанца
  са великим протоком садржи сразмерно више редова у истом прозору.

## Друге карактеристике отпорности

- **22 стратегије рутирања** (приоритет, пондерисан, роунд-робин, контекст-релеј, попуни прво, п2ц, насумично, најмање коришћен, оптимизовано за трошкове, ресетовање, ресетовање прозора, прво истека, простора за задржавање, пондерисано квотом, строго-насумично, аутоматски, лкгп, оптимизовано за контекст, оптимизовано за контекст, кеш-оптимизовано, з-оптимизовано кеширање, [AUTO-COMBO.md](../routing/AUTO-COMBO.md) - — ) .
- **Ресетовање свесно рутирање** (в3.8.0) — даје приоритет везама према времену ресетовања квоте.
- **Деградација позадинског режима** — Одговори API `background: true` деградирани на синхронизацију са упозорењем.
- **Динамичка детекција ограничења алата** — повлачи провајдере када достигну ограничења броја алата.
- **Хитна помоћ** — контролише `OMNIROUTE_EMERGENCY_FALLBACK`; оператори га могу заменити са странице заставице функција без поновног покретања.

---

## Када је сама OmniRoute недостижна

Прекидач провајдера, хлађење везе и закључавање модела раде унутар мрежног пролаза. Ако клијент не може да дође до мрежног пролаза, добија грешку у вези. OmniRoute не може да пресретне тај неуспех. Клијент одлучује да ли да покуша поново и коју поруку да прикаже.

OmniRoute тренутно не обезбеђује резервни део на страни клијента и не дефинише никакву политику за њега. Конфигуришите било коју алтернативну руту у клијенту или испред мрежног пролаза.

- `GET /api/health` проверава животност без аутентификације.
- `GET /api/health/ping` проверава спремност, укључујући да ли база података одговара.
- `GET /api/monitoring/health` пружа аутентификованим позиваоцима дубљи преглед здравља.
- `omniroute launch <tool>` испитује `/api/monitoring/health` пре покретања клијента. Може аутоматски да покрене локални мрежни пролаз. Са `--no-start`, недоступни гејтвеј резултира `GatewayUnreachable` и излазним кодом `69`.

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
