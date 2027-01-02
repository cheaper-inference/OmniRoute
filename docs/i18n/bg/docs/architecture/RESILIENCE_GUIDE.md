# Resilience Guide (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute има три различни, но свързани механизма за устойчивост. Всеки има различен обхват и цел. Дръжте ги отделно, когато отстранявате грешки в поведението на маршрутизирането.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Източник: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard приоритет за устойчивост превключва.** `QUOTA_PREFLIGHT_CUTOFF_ENABLED` `PROVIDER_COOLDOWN_ENABLED` `STREAM_RECOVERY_ENABLED` — `src/lib/resilience/settings.ts` — `STREAM_THROUGHPUT_WATCHDOG_ENABLED` `STREAM_RECOVERY_MIDSTREAM_ENABLED` `DEFAULT_RESILIENCE_SETTINGS` Булева стойност се запазва в `resilienceSettings` (табло за управление →** Настройки → Resilience** / `PATCH /api/resilience`, съхранен в `key_value`) печели над стойността на env: нормализирането (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) запазва съхраненото булево значение, когато такова съществува. Задаване на такава env var на `true` при внедряване, където таблото за управление вече е запазило `false` следователно не променя нищо — завъртете превключвателя** Настройки → Resilience** (или вместо това изчистете съхраненото поле).

## 1. Прекъсвач на доставчика

**Обхват:** целият доставчик (напр. `glm`, `openai`, `anthropic`).

**Цел:** спрете да изпращате трафик към доставчик, който многократно се проваля на ниво upstream/service.

**Изпълнение:**

- Основен клас: `src/shared/utils/circuitBreaker.ts`
- Окабеляване: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Статус API: `GET /api/monitoring/health`
- Нулирайте API: `POST /api/resilience/reset`
- Опаковки: `open-sse/services/accountFallback.ts`
- DB таблица: `domain_circuit_breakers`

**държави:**

- `CLOSED` — нормален трафик разрешен
- `DEGRADED` — трафикът все още е разрешен, но повдигнатите грешки на доставчика се проследяват; връща се към `CLOSED` при достатъчно успехи, при валиден тест за свързване или след най-дългото задържане `OPEN` за последния вид грешка (неговата `cooldownByKind` стойност, иначе `resetTimeout`, × `maxBackoffMultiplier`, поне едно охлаждане) без нова грешка
- `OPEN` — доставчик временно блокиран; комбинираното маршрутизиране го пропуска
- `HALF_OPEN` — нулиране изтече времето за изчакване; разрешена заявка за сонда

**Конфигурируеми настройки по подразбиране (`open-sse/config/constants.ts`, изложени в таблото за управление → Настройки → устойчивост ):**

| Клас     | Деградира при | Отваря в   | Нулиране на времето за изчакване |
| -------- | ------------- | ---------- | -------------------------------- |
| OAuth    | 5 неуспеха    | 8 неуспеха | 60-те години                     |
| API-ключ | 7 неуспеха    | 12 провала | 30-те години                     |

`degradationThreshold` контролира кога доставчик влиза в `DEGRADED`; `failureThreshold` контролира кога се отваря и се пропуска. `PROVIDER_PROFILES.local` (2 неуспеха / 15s) е дефиниран в `open-sse/config/constants.ts` но** все още не е окабелен** : `getProviderCategory()` връща само `oauth` или `apikey`, така че местните доставчици използват OAuth или API-ключ профил.

**Кодове за пътуване:** само статуси на ниво доставчик `[408, 500, 502, 503, 504]`. Извършете NOT пътуване за грешки на ниво акаунт (повечето 401/403/429 — принадлежат на охлаждане или блокиране).

**Мързеливо възстановяване:** когато `OPEN` изтече, `getStatus()`, `canExecute()`, `getRetryAfterMs()` състояние на опресняване до `HALF_OPEN`. Същото чете (и следващият отказ) разпадане на остарял `DEGRADED` обратно към `CLOSED`. Не е необходим фонов таймер.

---

### Opt-in Global Provider Cooldown (window gate)

четвърти,** включване** слой (`PROVIDER_COOLDOWN_ENABLED`, по подразбиране** изключено** ) поддържа памет за кръстосани заявки на неуспешни доставчици в `open-sse/services/providerCooldownTracker.ts`, консултирана от комбо целева резолюция, така че последователните комбо заявки спират повторното пренасочване на доставчик, който току-що се е провалил. Записите на ниво доставчик зачитат вратата на прозореца `PROVIDER_PROFILES` :

| Профил   | пътувания след (`providerFailureThreshold`) | вътре (`providerFailureWindowMs`) | охлажда за (`providerCooldownMs`) |
| -------- | ------------------------------------------: | --------------------------------: | --------------------------------: |
| OAuth    |                                        `10` |                           `15min` |                            `5min` |
| API ключ |                                        `15` |                           `30min` |                           `10min` |

Доставчикът е под прага** не** считано за охлаждане; успехът изчиства прозореца. Вместо това записите на ниво връзка (`provider:connectionId`) запазват експоненциалното `minRetryCooldownMs → maxRetryCooldownMs` backoff. Замени: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Защита на регресия: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Изчакване на връзката

**Обхват:** един доставчик connection/account/key.

**Цел:** пропуснете един лош ключ, докато други връзки за същия доставчик продължават да обслужват.

**Изпълнение:**

- Маркирайте като недостъпно: `src/sse/services/auth.ts::markAccountUnavailable()`
- Избор: `getProviderCredentials*` в същия файл
- Изчисление за изчакване: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Настройки: `src/lib/resilience/settings.ts`

**Полета за връзка:**

- `rateLimitedUntil` — времево клеймо до изтичане на времето за охлаждане
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — експоненциален брояч на забавяне

**Разхлаждания по подразбиране:**

- OAuth база: 5s
- База API-ключ: 3s
- API-ключ 429: предпочита upstream `Retry-After` /reset headers/parseable reset text
- Отстъпка: `baseCooldownMs * 2 ** failureIndex`

**Закъснение при повторен опит за всеки доставчик.** Страницата с подробности за доставчика има a** Закъснение при повторен опит** изберете (Автоматично, 15 секунди до 1 час). Спестява `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, през `PATCH /api/resilience`). Когато грешка при ограничение на скоростта не носи подсказка за повторен опит нагоре по веригата, тази стойност замества мащабираното забавяне за доставчика и нулира `backoffLevel` на 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Предимство за грешка с ограничена скорост, първо най-високата: подсказка за повторен опит нагоре по веригата, след това `providerSpecificData.rotationOverrides.rateLimitResetSeconds` за връзка, след това закъснението за повторен опит за доставчик, след това env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, след това мащабираното забавяне. Автоматично премахва полето. Той засяга само причината за ограничение на скоростта, никога терминални състояния.

**Вътрешен `Retry-After` таван за всеки доставчик.** Незадължителен `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (цяло число, 1–2592000, `PATCH /api/resilience`, празен по подразбиране) ограничава вътрешно изчакване NEW, което идва от заглавката `Retry-After` нагоре: изчакването connection/model в `checkFallbackError()`, вътрешното изчакване, прочетено от пътищата за грешки при поточно предаване и непоточно предаване (`internalRetryAfterMs`), паузата за изправност на ключа и изчакването на въртенето Codex. Той се разрешава в ефективния профил като `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). правила:

- Само чаканията, създадени след като настройката е запазена, са ограничени; вече съхранените изчаквания изтичат в първоначалното им време.
- При зададен таван `Retry-After` се чете стриктно: положителни цели секунди или бъдеща HTTP дата. `60junk`, `-1`, `0`, `1.5` и изтеклите дати се отхвърлят и тогава валиден `X-RateLimit-Reset` все още се прилага с първоначалната си продължителност (никога не се ограничава).
- Изричните времена за изчакване на правилата, дневните (TPD), седмичните и сесийните квоти, подсказките за тяло/`RetryInfo` и повторното формулиране на синтетичния шлюз запазват своите собствени крайни срокове.
- `Retry-After`, изпратено обратно на клиентите, не е ограничено от тази настройка, със или без стойност, както при поточно предаване, така и при грешки без поточно предаване: то остава както е изпратено нагоре по веригата, предмет само на `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Доставчик без стойност запазва точно предишното поведение. Няма флаг за функция.

**Защита от гръмотевици:** предотвратява едновременни повреди от прекалено удължаване на охлаждането или двойно увеличаване `backoffLevel`.

**Ограничение на паралелността 429 не се изкачват по стълбата за отстъпка.** `429` чието тяло отчита лимит за едновременност („твърде много едновременни заявки“, „ограничение за едновременност“, „ограничение за паралелни заявки“, GLM `并发数过高`), означава, че акаунтът е здрав, но зает. `checkFallbackError()` връща причина `concurrency_limited`: преминете към следващата връзка сега, охладете тази за фиксиран `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) или подсказката за повторен опит нагоре по веригата, запазете `backoffLevel` непроменен и задайте `skipProviderBreaker`. Изрично тяло с квота все още печели, така че тяло, което също съответства на модел на квота, остава присъда за квота. Откриване: `looksLikeConcurrencyLimit()` в `src/shared/utils/classify429.ts`; присъда: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` на прекъсвача) е непроменен и все още чете `rate_limit` за тези тела.

**Сергиите на поточно съдържание не охлаждат акаунта.** Когато пазачът за задържане на съдържанието (`open-sse/utils/streamHandler.ts`) се откаже от поток, който не е изпратил изходен модел навреме, `markAccountUnavailable()` записва грешката във връзката, но не задава време за изчакване: спирането принадлежи на тази заявка, най-често дълъг ход на разсъждение без все още изход. Операторите могат да се включат отново с `resilienceSettings.streamStallCooldown.enabled` (по подразбиране `false`).

**Сигнал за латентност при включване за избор на `p2c` акаунт.** Всеки изпратен опит записва своето време до първия байт и резултат за връзка (и за връзка + модел) в подвижен прозорец в паметта: последните 20 проби в рамките на 15 минути (`open-sse/services/connectionLatencyTracker.ts`, записани от `safeLogEvents()` в `src/sse/handlers/chatHelpers.ts`). Когато `resilienceSettings.p2cLatency.weight` е над `0` (диапазон 0-20, `0` = по подразбиране е изключен), `compareP2CConnections()` в `src/sse/services/auth.ts` добавя до `weight` точки за всеки кандидат от двойката. Половината от това идва от закъснението като съотношение към по-бързия кандидат (два пъти по-бавен отнема цялата половина) и половината от честотата на грешките. Терминът се прилага само когато и двамата кандидати имат поне 3 проби, така че новите акаунти не се наказват и таванът му остава под санкциите за блокирани и изчерпани квоти. Това правило означава, че бавният акаунт продължава да печели равенства срещу такъв, който никога не е бил опитван, така че непробваният никога не получава първите си проби. `p2cLatency.oneSidedFloorMs` (диапазон 0-600000, по подразбиране `0` = изключено) се включва в едностранно сравнение: когато само един кандидат има 3 проби, той поема наказанието за латентност, ако неговият среден TTFB е над пода, измерен спрямо пода (два пъти подът отнема пълната половина), плюс половината му процент грешка. Неопитваният кандидат никога не се наказва. Той не добавя собствена верига: неуспешните акаунти все още се управляват от слоевете за охлаждане, блокиране и прекъсване. Задайте го с `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` или `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`, за да добавите едностранния под.

**Разсъждаващите рамки рестартират бюджета за задържане на съдържанието.** Един логически модел може да мисли минути преди първия си видим токен: Claude предава `thinking_delta` кадри, чийто мислещ текст може да е празен, а Responses API предава един логически елемент след друг. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) разпознава тези кадри и кучето-пазач рестартира бюджета си за всеки от тях, вместо да отменя хода. Те все още не са моделен изход, така че ход, който завършва само с разсъждение, все още се отчита като празен, а ход, който спира разсъждението и изпраща само сърдечни удари, все още изключва наблюдателя.

Двоичните `reasoningContentEvent` рамки на Kiro с непразен подпис запазват тази логическа дейност чрез изпълнителя като празна `reasoning_content` делта. Подписът не се препраща. Метаданните, непълните рамки и празните подписи не рестартират бюджета за съдържание; времето за изчакване на независим активен поток и отмяната на клиента все още се прилагат (`open-sse/executors/kiro/reasoning.ts`).

**Терминални състояния (NOT cooldowns):**

- `banned` — зададен от забранена ключова дума / откриване на забрана на акаунт (вижте [BAN_DETECTION](../security/BAN_DETECTION.md) ). Отказите нагоре по веригата на заявка (`request_rejected`, напр. Anthropic OAuth 403 „Заявката не е разрешена“) никога не го задават: те се броят за връзка и модел и изваждат този модел от ротация с нарастващо охлаждане, ограничено до `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 час), или охлаждат връзката, когато не е известен модел — `open-sse/services/requestRejectedStreak.ts`
- `expired` (преходи към терминал след ограничени повторни опити — `EXPIRED_RETRY_MAX = 3` с експоненциално забавяне — така че преходните OAuth грешки могат да се самоизлекуват, преди акаунтът да бъде деактивиран за постоянно)
- `credits_exhausted`

Те продължават да съществуват, докато идентификационните данни се променят или операторът не ги нулира. Не презаписвайте терминалните състояния с преходно състояние на охлаждане.

**Мързеливо възстановяване:** когато `rateLimitedUntil` изтече, връзката става отново допустима. При успешна употреба `clearAccountError()` изчиства всички полета за грешки.

### Отказ от охлаждане за всяка връзка (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` поддържа връзката маршрутизирана през всяка преходна грешка. Грешката все още се записва (`lastError`, `errorCode`), но:

- постоянното охлаждане никога не се задържа: `buildMergedConnectionUpdate()` в `src/lib/db/providers.ts` изпуска бъдещ `rateLimitedUntil`, преходен `testStatus` (`unavailable` / `rate_limited`) и `backoffLevel` до `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), независимо от автора, който ги е създал; `setConnectionRateLimitUntil()` е no-op;
- активирането на флага изчиства това, което вече е запазено, и `clearCoolingForOptedOutConnections()` почиства такива редове при стартиране;
- блокиране на модела (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), изчакване Codex дете (codex/spark), прекъсвач с обхват на връзката, комбинирано проследяване на изчакване за връзка, семафорен блок на акаунта и паузи нагоре по веригата на мениджъра за ограничаване на скоростта, всички четат `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s кеш).

Състоянията на терминала (`banned`, `expired`, `credits_exhausted`, `deactivated`) все още прекъсват връзката, както и Claude "блокиране на допълнителна употреба" преходната защита (`lastErrorSource: "extra_usage"`), което е политика на оператора, а не охлаждане. Механизмите за целия доставчик (прекъсвач на веригата на доставчика, прозорец за охлаждане на доставчика) не са засегнати.

### Claude OAuth стена за използване: лента с по-нисък приоритет + нулиране на лимита на сесията

**Обхват:** една Claude абонаментна (OAuth) връзка. И двете функции са** включване на връзка** (Редактиране на връзката → Claude раздел → `lowPriorityMode` / `autoLimitReset` в `providerSpecificData`, и двете по подразбиране са изключени) и огледални команди Claude Code и `/limit-reset` (договор за свързване `/low-priority` заснет от Claude Code 2.1.263).

**Изпълнение:**

- Класификация на отговора + на държавната машина: `open-sse/services/claudeLowPriority.ts`
- Нулиране на status/claim клиент: `open-sse/services/claudeLimitReset.ts`
- Изпълнител кука (инжектиране на заглавка + повторен опит за същия акаунт): `open-sse/executors/base.ts::execute()`
- Устойчивост на включване: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Тригер:** стената за 5-часова употреба — a `429`, чиито заглавки носят `anthropic-ratelimit-unified-status: rejected` и, когато акаунтът отговаря на условията, `anthropic-ratelimit-unified-slow-offer: treatment`. Нищо не се изпраща преди тази първа стена 429; пакет 429 без унифицирани заглавки преминава през нормалния път на охлаждане.

**Лента с по-нисък приоритет** (`lowPriorityMode`):

- На стената 429 изпълнителят приема офертата и незабавно прави повторен опит** същото** акаунт в `anthropic-usage-limit: slow`; лентата остава активна до обявения `anthropic-ratelimit-unified-reset` (+ 60s grace) и всяка заявка в този прозорец носи заглавката. Прихванатият 429 никога не достига `handleChatCore`, така че връзката е** не** поставя се в разхлаждане и не се завърта.
- `anthropic-ratelimit-unified-slow-status` при по-късни отговори: `active` / `not_needed` пазете лентата; `slot_busy` (429) или `529` изчакайте `anthropic-ratelimit-unified-slow-retry-after` на сървъра (по подразбиране 20s, затягане 5–600s, ± 30% трептене) и опитайте отново, ограничено от `anthropic-ratelimit-unified-slow-max-wait` (по подразбиране 20 минути, затягане 1 min–6 h) — след края на лентата и 10-минутно охлаждане блокира повторното приемане. Чакането е допълнително ограничено от това, което е останало от собственото време за изчакване за стартиране нагоре по веригата на заявката (`resolveFetchStartTimeout`, 10 минути по подразбиране) минус марж от 5 s: без това ограничение 20-минутното максимално изчакване по подразбиране ще надживее заявката и заспиването ще бъде прекратено по време на изчакване, извеждайки `TimeoutError` вместо грациозното `max_wait` + охлаждане.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, преобръщане на 5h-прозорец или `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (което завършва като `extra_usage` при всеки статус, тъй като платеният излишък сега покрива стената) завършва лентата; отговорът след това преминава към нормалния път на охлаждане. `budget_exhausted` се запомня до обявеното нулиране на бюджета (≤ 8 дни).
- Проверката на стената се изпълнява след собствените 400 повторни опита на изпълнителя (редактиране на контекст, thinking/effort скоби, автоматично обучение на параметри), така че стена 429, която се появява само при един от тези повторни опити, все още се прихваща, вместо да достигне пътя за охлаждане.
- Състоянието е в паметта за всяка връзка (рестартирането струва една допълнителна стена 429 за повторно приемане).

**Нулиране на ограничението на сесията** (`autoLimitReset`, пробвано преди лентата, когато и двете са включени):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` блок; когато `arm: "reset"` и `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` с `{ "program": "juniper_tide" }` (организация UUID от `providerSpecificData.organizationUUID`, резервен вариант на първоначално зареждане).
- `result: reset|not_limited` → заявката се опитва отново с пълна скорост (без бавен хедър). `already_used` / `not_offered` memoise `next_available_at` (по подразбиране една седмица); всяка повреда се отдръпва за 15 минути. Нулирането е веднъж седмично и все още се брои към седмичния лимит.

Регресивни предпазители: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Автоматично прилагане на банкови нули

**Обхват:** Codex и Claude абонаментни (OAuth) връзки.** Включване** : настройката `bankedResetAutoApply` е изключена и е в режим `dry-run` по подразбиране (Настройки → AI → Автоматично прилагане на банкирани нули).

**Цел:** прекарват банкови нулирания сами, когато даден акаунт достигне стена за използване, вместо да чакате оператор да натисне „Осребряване“ на страницата с ограничения на доставчика.

| Тип кредит (`creditTypes`) | Какво е изкупено                                        | Където тече                                                       |
| -------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------- |
| `codexCredits`             | Codex нулиране на кредити                               | фонова работа, на всеки 60 s                                      |
| `claudeCredits`            | Claude банкови субсидии (`GRANT` кредити)               | фонова работа, на всеки 60 s                                      |
| `claudeSessionReset`       | Claude нулиране на седмичния лимит на сесията (по-горе) | път на заявка, чрез същата политика като превключвателя за акаунт |

**Изпълнение:**

- Чисто решение (един набор от правила за двата пътя): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Фоново задание: `src/lib/services/bankedResetAutoApply.ts` (започнато в `src/instrumentation-node.ts`)
- Claude портал за път на заявка: `src/lib/usage/claudeSessionResetPolicy.ts`, регистриран чрез `setClaudeLimitResetPolicy()` в `open-sse/services/claudeLimitReset.ts`
- История, шапки и уебкукичка: `src/lib/usage/bankedResetAudit.ts`
- История API: `GET /api/settings/banked-reset-auto/history?limit=50` (удостоверяване на управление)

**Ред на решение** (първото неуспешно правило е записаната причина):

1. Функцията е изключена, типът кредит е изключен или акаунтът е извън обхват (`accountScope` `all` / `selected` плюс `connections` картата за всеки акаунт).
2. Извън незадължителния график UTC (`startHourUtc` > `endHourUtc` пресича полунощ).
3. Ограничения през последните 24 часа: `maxPerAccountPerDay` (1), `maxPerDay` (3) и `minSpacingMinutes` (30) между всеки две изкупувания.
4. Задействане: заграден прозорец `session` или `weekly` (прочетено от `getQuotaWindowStatus().reachedThreshold`, а не `isAccountQuotaExhausted()`, което отчита само акаунт с всеки изразходван прозорец) или кредит, изтичащ в рамките на `expiringCreditHours` (24) на акаунт, който е използвал поне `expiringCreditMinUsedPercent` (50).
5. Защита за естествено нулиране: пропуснете, когато заграденият 5-часов прозорец се нулира в `sessionResetGuardMinutes` (90) или заграденият седмичен прозорец в `weeklyResetGuardHours` (12).
6. Седмичен праг: пропуснете 5-часово нулиране, когато оставащото време за седмицата е под `weeklyFloorPercent` (10).
7. `last-resort` режим: пропуснете, докато друг акаунт в обхвата на същия доставчик има най-малко `poolHeadroomPercent` (10) в двата прозореца. Тригерите за изтичащ кредит заобикалят това.
8. `dry-run` записва ред и не изкупува нищо; `last-resort` и `eager` осребряват.

Липсващите данни за квота никога не отключват обратно изкупуване: неизвестно време за нулиране или пропуски на седмично използване.

**Claude сесия нулиране:** с изключена функция или `claudeSessionReset`, превключвателят `autoLimitReset` за всеки акаунт решава точно както преди. Когато и двете са включени, функцията замества превключванията за всеки акаунт: акаунт в обхвата може да претендира само когато правилата го позволяват, а в режим `dry-run` не се прави иск.

**Безопасност:** заданието осребрява най-много един кредит на отметка, взема решение преди изброяване на кредити (пропуснат акаунт никога не се изброява), използва ключове за идемпотентност `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` и отменя акаунт за 1 час след неуспешно изброяване или осребряване. Всяко решение за обратно изкупуване, провал и пробив се записва в `audit_log` (`action: "bankedReset.redeem"`, без токени или кредитни идентификатори); капачките се броят от тези редове, така че те оцеляват при рестартиране. Успешните изкупувания също задействат `provider.reset_redeemed` webhook.

Регресионни предпазители: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Афинитет на сесията (#7274)

**Обхват:** една клиентска сесия (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` заглавка), прикачена към една връзка, за** всякакви** доставчик.

**Цел:** поддържайте многооборотен агент (Claude Code, aider, персонализирани агенти) в един и същ акаунт при различни заявки, намалявайки загубата на контекст между акаунти и повтарящите се 429s при студено стартиране на доставчици със състояние на сесия за всеки акаунт.

**Изпълнение:**

- TTL резолюция: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Нови щифтове: `fill-first`, `priority` и `cost-optimized` фиксират нова сесия към първия отговарящ на условията акаунт в приоритетен ред (прескачане на акаунти при тяхното ограничение на паралелността), така че по-ниските приоритети остават само при отказ. `expiry-first` със `expiryFirstOrder: "deadline"` го прикрепя към акаунта, чиято квота се нулира първа. Другите стратегии за акаунти и `expiry-first` в неговия ред по подразбиране `rate` го закачат към най-малко използвания акаунт (`startsNewSessionsOnLru()`).
- Извличане на заглавка (генерично, всеки доставчик): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Постоянна пинова таблица: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Настройка: `sessionAffinityTtlMs` (глобален TTL в ms, `0` деактивира) — `src/lib/db/settings.ts`. Преименуван от `codexSessionAffinityTtlMs` само за Codex чрез миграция `124_generic_session_affinity_ttl.sql`, който пренася всички предишни конфигурирани Codex TTL като нов по подразбиране.

Преди #7274, `resolveSessionAffinityTtlMs()` се хвърли към `0` за всеки доставчик с изключение `codex`, така че настройката TTL (и заглавките на сесията) нямаха ефект никъде другаде, въпреки че механизмът за фиксиране и извличането на заглавки вече бяха независими от доставчика. Корекцията премахна това ранно връщане; TTL сега се прилага еднакво за всеки доставчик, след като бъде зададен глобално над `0`.

Трите заглавки за афинитет на сесията никога не се препращат нагоре. — изпълнителите изграждат свои собствени нагоре заглавки от нулата, вместо да предават клиентски заглавки, така че това остава само вътрешен идентификатор на корелация.

### Преминаване след отказ след анулирани идентификационни данни (`revokedCredentialFailover`)

**Обхват:** една клиентска заявка (всяка цел на комбо заявка я споделя). Включване; отсъства или `any-account` запазва файлоувъра по подразбиране.

**Цел:** когато даден акаунт отговори с клас на анулиране 401 (`token_invalidated`, `token_revoked`, отхвърлен токен за опресняване, деактивиран акаунт), рутерът по подразбиране възпроизвежда заявката на следващия акаунт. За OAuth седалки, които споделят едно работно пространство нагоре по веригата (например няколко ChatGPT Business/Team седалки), това възпроизвежда разговор, който е започнал на отменената седалка на седалка на брат или сестра на същото работно пространство. Операторите, които биха предпочели да изведат 401, могат да ограничат или изключат този отказ.

- Настройка: `revokedCredentialFailover: { mode, providers }` — `mode` е `any-account` (по подразбиране), `other-workspace` (пропускане на акаунти със същия `providerSpecificData.workspaceId`, стойността, Codex изпраща като `chatgpt-account-id`) или `none` (няма друг акаунт на доставчика; клиентът получава 401). `providers` отменя `mode` за идентификатор на доставчик. Схема: `src/shared/validation/settingsSchemas.ts`; резолюция: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Налагане: `src/sse/handlers/chat/revokedCredentialFailover.ts` (класификатор и защита с обхват на заявка), свързано към `handleSingleModelChat` в `src/sse/handlers/chat.ts`. На комбинирана цел, която пазачът блокира, се отговаря локално с `revoked_credential_failover_blocked`, код с обхват на заявка, така че акаунтът, който никога не е набирал, не се охлажда.
- Промените се променят само при срив в заявката. Отнетият акаунт все още е маркиран от `markAccountUnavailable` и пътя за опресняване както преди, а по-късна заявка се маршрутизира нормално. Акаунтите без идентификатор на работно пространство никога не се третират като споделящи; използвайте `none` когато това е твърде разрешително.

Защита на регресия: `tests/unit/revoked-credential-failover.test.ts`.

### Изключителни наеми за връзка с управлявана сесия

**Обхват:** един активен управляван HTTP client/session притежава една отговаряща на условията OmniRoute връзка.

**Цел:** осигурете трайна изключителна собственост върху връзката за клиенти, които се нуждаят от твърда ограда за маршрутизиране между заявките. Това се различава от афинитета на сесията, който е предпочитание за мека непрекъснатост: изключителен лизинг запазва състоянието на жизнения цикъл в SQLite, налага глобална уникалност на активен собственик и активна връзка и отхвърля остаряло генериране преди изпращане на доставчика.

Функцията е включване на API ключ. Управляваният ключ трябва да има `lease:exclusive` обхват и изричен непразен `allowedConnections` списък. Всеки HTTP клиент може да използва крайната точка на жизнения цикъл; не се изисква име на клиент, потребителски агент, доставчик, OAuth метод или модел. Лизингът притежава връзка, а не модел, така че промяната на модела запазва обвързването, докато връзката остава обикновено допустима. Правилата за нормален модел, квота, здраве, изчакване и разрешен списък остават авторитетни и могат да прехвърлят същото поколение към друга безплатна отговаряща на условията връзка.

Жизненият цикъл е `POST /api/v1/session-leases` с JSON действия `acquire`, `renew` и `release`. Заявките за управлявани изводи представят непрозрачната стойност `X-OmniRoute-Lease-Owner` и точното `X-OmniRoute-Lease-Generation`. Собственикът използва `vlo_` последван от 43 символа base64url; само неговият SHA-256 хеш се съхранява. Всяка окончателна диспечерска ограда също обвързва удостоверения API ключ ID и активната връзка ID. Заглавките за контрол на наема се премахват от регистрационните файлове, запазените моментни снимки на заявки и заглавките на изпълнителя нагоре по веригата.

Ако обикновеното маршрутизиране има отговарящи на условията управлявани кандидати, но всеки свободен кандидат е зает от чужд активен лизинг, OmniRoute връща HTTP `429`, код за недостъпен капацитет за наем, състояние на изчакване за капацитет и ограничен `Retry-After` получен от най-ранното съответно изтичане. Обикновената празна допустимост не е спор за лизинг и запазва съществуващата си семантика на грешка при маршрутизиране.

Свързаните механизми остават отделни:

- заетостта на сесията OAuth е локално меко разпределение за OAuth акаунти.
- Семафорите на акаунта предоставят разрешения за паралелност на заявките и приключват, когато заявката завърши.
- Ексклузивните управлявани лизингови сесии са трайна собственост върху жизнения цикъл с ограда за генериране.

---

## 3. Блокиране на модела

**Обхват:** доставчик + връзка + модел троен.

**Ключов обхват по статус:** неуспешният статус решава кой ключ записва блокирането (`resolveLockoutScope()` в `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — квота или сигнал за правомощия — заключване на** квотно семейство** : за codex целият обхват на `codex` / `spark` (всеки `gpt-5*` модел на връзката), за други доставчици `getQuotaScopedModelForProvider()`.
- `404` заключва голия модел (`getModelLockKey()` стеснява `not_found`).
- Всяко друго състояние — `5xx` transport/server неизправности и собствен синтезиран OmniRoute `502` от проверка на качеството — заключва** точно** само provider/connection/model кортеж. Лош поток на един модел не е доказателство за квотата на акаунта; преди това правило един празен отговор на `codex/gpt-5.6-luna` премахваше всеки `gpt-5*` модел на тази връзка от маршрутизиране за 2–30 минути (ескалиране), докато квотата му беше недокосната.
- Изричната опция `scope` на повикващия винаги печели (Antigravity преминава `"exact"`).

**Цел:** избягвайте деактивирането на цяла връзка, когато само един модел не е наличен или е ограничен от квота.

**Примери:**

- Доставчици на квота за модел, връщащи 429
- Местните доставчици връщат 404 за един липсващ модел
- Специфични за доставчика грешки mode/model разрешение (напр. Grok режими)

**Изпълнение:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Табло за управление на охлажданията на модела (v3.8.0)

UI: Настройки → Модел Изчакване (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Изброява активните блокирания с: доставчик, връзка, модел, причина, expiresAt. Операторите могат ръчно да активират отново модел от картата.

**REST API:**

- `GET /api/resilience/model-cooldowns` — списък с активни блокировки
- `DELETE /api/resilience/model-cooldowns` — ръчно повторно активиране. Тяло: `{provider, connection, model}`. Удостоверяване: управление.

### Мениджър за изчакване

UI: Наблюдение → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Една страница за всяка връзка, която е извън маршрутизиране поради временна причина, вместо да се отваря всяка страница на доставчика. Той изброява времето за изчакване на връзката, блокирането на модела и състоянията на терминала, изчиства ги за връзка, за селекция или за всички връзки на доставчик и редактира най-настроените правила за изчакване: `streamStallCooldown.enabled` и OAuth / API-ключ `connectionCooldown` базово изчакване и максимални стъпки за изчакване (запазени чрез `PATCH /api/resilience`). Терминалните състояния (`banned`, `expired`, `credits_exhausted`) са изброени, но никога не се изчистват тук.

The** Правила за изчакване на грешки** карта на същата страница редактира правилата за грешка на оператора (`settings.providerErrorRules`) и настройките по подразбиране за всеки доставчик (`settings.providerErrorDefaults`) чрез `PATCH /api/settings` — вижте „Декларирани от оператор правила“ под §7 за това как съвпадат. Продължителностите са по подразбиране (без изрично изчакване), 30 минути, 1 час, 5 часа, 24 часа или персонализирани от 1 до 43 200 минути (30 дни).

**REST API** (`src/lib/resilience/cooldownManager.ts`, удостоверяване: управление):

- `GET /api/resilience/cooldowns[?provider=]` — връзки със състояние, оставащо време за изчакване, ниво на забавяне, последен тип грешка и блокировки на модела (без идентификационни данни)
- `POST /api/resilience/cooldowns` — тяло `{connectionIds: string[]}` или `{all: true, provider?}`; връща `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Настройки за блокиране UI + успех-затихване възстановяване (v3.8.23)

Блокирането на модела премина от винаги включено твърдо кодирано поведение до напълно конфигурируема функция за включване със собствена карта с настройки и път за самовъзстановяване.

**Карта с настройки:** Настройки → Блокиране на модела (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Това е** различен** от `ModelCooldownsCard` само за четене по-горе (който само _изброява_ активни блокирания) — новата карта _конфигурира параметрите_. По подразбиране в `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Настройка               | По подразбиране                  | Значение                                                                     |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Главно превключване — модел заключване е** изключено по подразбиране** .     |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Състояния нагоре по веригата, които се считат за грешка в обхвата на модела. |
| `baseCooldownMs`        | `120_000` (120 s)                | Първоначална продължителност на блокиране за първата повреда.                |
| `maxCooldownMs`         | `1_800_000` (30 минути)          | Ограничете ескалираното охлаждане.                                           |
| `maxBackoffSteps`       | `10`                             | Максимални стъпки на ескалация на експоненциално отстъпление.                |
| `useExponentialBackoff` | `true`                           | Дали повтарящите се грешки ескалират експоненциално времето за охлаждане.    |

Настройките се запазват през нормалното хранилище за настройки и се валидират чрез схемата за настройки за устойчивост; картата затяга `baseCooldownMs`/`maxCooldownMs` (със `maxCooldownMs ≥ baseCooldownMs`) и `maxBackoffSteps`.

**Възстановяване след спад на успеха:** възстановяването е** не** чисто изтичане на таймера. Здравословният отговор връща обратното броене на грешките на модела, така че модел, който е възстановил средата на прозореца, спира да ескалира (и изчиства), преди неговият таймер да го направи. При успешна комбинирана цел `open-sse/services/combo.ts` извиква `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), което** половинки** съхраненият `failureCount` (`Math.floor(failureCount / 2)`); когато достигне `0` записът за блокиране се изтрива изцяло. Дрогът `recordModelLockoutFailure()` увеличава броя (и ескалира времето за изчакване) при грешки в рамките на прозореца за ескалация. Този спад на успеха е в допълнение към изтичането на обикновения таймер — който и от двата пътя може да активира отново модел.

### Cross-Key Model Cooldown (включване, изключено по подразбиране)

**Обхват:** доставчик + модел, във всеки connection/key на този доставчик.

**Цел:** спре еднократно преходно прекъсване нагоре по веригата да бъде умножено по размера на набора ключове. Когато няколко отделни ключа на доставчик отговарят на един и същи модел с преходна сървърна грешка, ротацията през останалите ключове просто изгаря всеки опит за същата грешка. След като предпазителят се задейства, той охлажда модела на ALL ключове за кратък период от време, така че маршрутизирането незабавно напредва към модел или цел; други модели на същия доставчик остават допустими.

**Изпълнение:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), записано от `markAccountUnavailable()` в `src/sse/services/auth.ts`, консултирано от `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` в `open-sse/services/accountFallback.ts` и изчистено от `clearModelLock()`, `decayModelFailureCount()` (здрав отговор) и `clearAllModelLockouts()`. `scanTransientModelLock()` и помощникът за изчакване на комбинацията класифицират причината `cross_key_model_cooldown` като преходна за кратко чакане на повторен опит на комбинация.

**Инварианти:**

- Изключено, освен ако `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (по подразбиране `false`).
- Пътува само след >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (по подразбиране `2`)** различен** `connectionId` s не успява същия `(provider, model)` с квалифициращ статус в рамките на `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (по подразбиране `120000`).
- Един многократен отказ на ключ никога не го задейства; прозорецът за повреда се нулира, когато охлаждането се задейства.
- `429` никога не се брои, дори ако е в списъка; приемат се само преходни 5xx кодове (по подразбиране `502,503,504`).
- Продължителността на изчакване е `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (по подразбиране `45000`); expiry е мързелив и остарелите failures/entries се отрязват при четене и запис, с ограничена карта, така че състоянието не може да изпусне памет.
- Допълнителен филтър за доставчик: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (разделени със запетая канонични идентификатори, деактивиране = за всички доставчици).

Защита на регресията: `tests/unit/cross-key-model-cooldown.test.ts`.

**състояние:** провеждат се локаути** в паметта** (за процес `Map` s на `ModelLockoutEntry`, ключ от `provider:connectionId:model`, заключвания с точен обхват от `provider:connectionId:exact:model`), не се запазват до DB — те се губят при рестартиране. _Настройките_ се запазват; активното _състояние_ на блокиране е ефимерно.

---

## 4. Контрол на паралелността на квотата (v3.8.36)

Абонаментните акаунти (GLM, MiniMax и т.н.) често приемат само ~ 1–3 едновременни заявки; надвишаването на това задейства 429s и охлаждане. Това е остро под** квотен дял** (`qtSd/…`) комбинации, където няколко API ключа споделят един възходящ акаунт. Три слоя предпазват споделен акаунт от наводняване.

### Ограничение за едновременност на връзка (`max_concurrent`)

Всяка връзка на доставчик може да декларира `max_concurrent` таван (`provider_connections.max_concurrent`, зададен в връзката modal / API / DB). Оставете го празно за без ограничение. Това е единичното копче, което управлява слоя за сериализация под — задайте го на реалната едновременност на акаунта (напр. GLM ~ 1, MiniMax ~ 2).

В комбо с подредена стратегия, цел, чиито връзки са в максималната си граница, се пропуска, докато друга цел може да обслужи заявката. Когато стъпка не посочи връзка, стратегията на акаунта на доставчика избира между връзките, които все още имат слот. Когато никой не може или когато комбото има една цел, стъпка, която не посочва връзка, чака слот. Стъпка, която наименува връзката си или че стратегията се разширява в една цел на връзка, не чака, освен ако нейният доставчик няма собствена опашка за акаунти: когато всяка стъпка се пропуска по този начин, отговорът е `429 concurrency_limited`. При `queueDepth` над `0` в комбото, и двата вида стъпка чакат до `queueTimeoutMs` за слот, преди комбото да продължи.

### Ограничения за паралелност за модел (`modelConcurrency`)

Връзката може допълнително да декларира точни тавани за паралелност за всеки модел в своята `rateLimitOverrides` карта:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Задайте го в режим на връзка (** Ограничението на скоростта отменя ограниченията → за едновременност на модел** , един `model=cap` на ред) или чрез `PATCH /api/providers/[id]` със същата форма JSON. Ключова семантика:

- **Цяла връзка срещу специфичен модел:** `maxConcurrent` остава споделеният таван за цялата връзка. Когато се прилагат и двете, и двете порти се придобиват атомно в една и съща съставна порта (`global → provider → account → model`); ефективното поведение е по-строгата приложима граница.
- **Точно съвпадение на модел-ключ:** ключът е низът на модела, предаден на изпълнителя след разрешаване на маршрута — обикновено голият id на модела нагоре (`glm-5`), а не `provider/model` псевдоним от страна на клиента (`zai/glm-5` не съвпада `glm-5`). Стойностите са положително цяло число на таваните за едновременни заявки.
- **Локална опашка, без откриване:** излишните заявки се поставят на опашка локално със съществуващата queue/timeout семантика (въведени грешки при допускане `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute не открива или извежда политиката нагоре по веригата — той налага точните тавани, конфигурирани от оператора. Гейтът на наситения модел никога не деактивира доставчика и никога не създава постоянно блокиране на модела; поведението 429/cooldown/fallback нагоре по веригата остава обратната спирка на грешката.
- **Обхват на връзка, на процес:** caps са за връзка с база данни и се съхраняват в паметта, така че две връзки, използващи повторно един и същ API ключ нагоре, не се координират една с друга.
- **Неконфигурирано означава непроменено:** пропускането на картата (или оставянето на полето на таблото празно) не добавя порта за модел. Примерна конфигурация без утвърждаване на ограничение за универсален доставчик:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Дневно ограничение на заявките за всяка връзка (`rpd`)

`rateLimitOverrides.rpd` ограничава колко заявки за чат изпраща връзка на ден. Задайте го в режим на връзка (** Ограничението на скоростта отменя → RPD** ) или чрез API; `0` или празно поле означава, че няма ограничение:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Нулиране:** `rolling` (по подразбиране) отчита последните 24 часа; `fixed` започва нов ден в `rpdResetTime` (UTC, по подразбиране `00:00`).
- **прозорец:** `rpdWindowHours` (1–24, по подразбиране 24) скъсява периода, който капачката покрива. Превъртането отброява толкова часове назад. Fixed брои прозорци с тази дължина от `rpdResetTime` и започва от там всеки ден: `5` от `00:00` се нулира в 05, 10, 15, 20 и 00 часа.
- **Какво се брои:** всеки опит за чат, предаван на доставчика, включително неуспешни и тестове на модела на таблото. Заявка, която локалната опашка отказва, връща своя слот.
- **На капачката:** връзката получава `rate_limited_until` = следващото си нулиране и заявката отива към друг акаунт или комбинирана цел. След като не остане нищо, клиентът получава грешка за ограничение на скоростта. Това е локален отказ: няма повреда на прекъсвача, няма блокиране на модела.
- **Смяна на капачката** вдига паузата, която старият е написал и запазва броенето. По-дълго време на изчакване, зададено от доставчика, никога не се съкращава или отменя.
- **Рестартиране:** преброяванията се съхраняват в `key_value` (именно пространство `rpdCounters`), записват се в рамките на 15 секунди и при изключване.

### Сериализация на искане за споделяне на квота

Когато изпращането на квота е насочено към връзка, която декларира положителен `max_concurrent`, едновременни заявки към това** сметка** се сериализират чрез семафор за всяка връзка (ключ `qsconn:<connectionId>`): излишни заявки** чакай на опашката** вместо да наводнявате сметката. Така е** неуспешно отворен** — наситена опашка или изчакване продължава без слот, вместо изобщо да отхвърли заявка за изпращане. Включване** Настройки → Устойчивост → Квота-споделяне на връзка едновременност** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, включено по подразбиране). Без `max_concurrent` капачка поведението е непроменено.

> Вратата за маршрутизиране на споделяне на квота (`selectQuotaShareTarget`, DRR + P2C) сама по себе си е отворена при отказ и само _деприоритизира_ връзка с капачка — с пул от единични връзки, която не може да ограничи, така че този семафор е това, което всъщност съдържа наводнението.

### Комбиниран повторен опит с разхлаждане

За всяка комбинирана стратегия, с изключение на кръгов режим, сливане и конвейер (когато е активирана), заявка, която би изкристализирала 429 за преходно охлаждане SHORT, го изчаква и изпраща отново, вместо да върне 429 — това обхваща TPM/RPM прозорци от клас Gemini (~ 60s retry-after) при комбинации от няколко модела, напр. и двете цели на 2-модел комбо, достигащо ограничение на скоростта за модел. Ограничен от `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) в** Настройки → Устойчивост** ; `COMBO_COOLDOWN_WAIT_*` env vars задават настройките по подразбиране, докато там не се запише стойност. Никога не чака по причини `quota_exhausted` (заключен до полунощ) или auth/not-found. При зададен `comboTimeoutMs` изчакване, което не може да завърши преди този краен срок, не започва (#18998): комбото отговаря веднага с терминалния си отговор вместо `COMBO_TIMEOUT` 504.

Цел, чието заключване е изтекло, докато по-бавна цел все още е отказвала, вече е свободна, така че комбото започва допълнителен рунд наведнъж, вместо да чака по-бавната. Допълнителният кръг не се брои към `maxAttempts`, но неговите извиквания се броят към `maxGlobalAttempts`. Ако не успее, следващото изчакване е за целите, които все още са били заключени, когато е започнало, и това изчакване се брои. Няма допълнителен рунд, когато не е позволено изчакване или когато `comboTimeoutMs` оставя по-малко време, отколкото отне последният рунд.

Round-robin все още използва това изчакване за завой на родния Codex, прикрепен към една връзка.

Комбо може да се откаже с `config.comboCooldownWaitEnabled: false`. Само литералът `false` деактивира тези споделени комбинирани изчаквания (изчакване след изпращане и изчаквания circuit-open/model-lock преди изпращане) и тяхното разширение за изчакване-бюджет за изчакване-под. Липсва или `true` запазва глобалната политика; `true` не може да активира глобално деактивирано чакане. Изричният `targetTimeoutMs` все още печели. Това отказване не променя отделното изчакване преди изпращане за завъртане на щифта на родния Codex.

Същата порта обхваща случая преди изпращане (#16319): когато всяка цел от комбо е пропусната преди да бъде направен какъвто и да е опит, защото нейният модел се намира в кратко преходно блокиране, пътят с нулев опит чака заключването под същите тавани и изпраща отново, вместо да отговори на `503 ALL_TARGETS_SKIPPED` без подсказки. Когато не е позволено изчакване (таван, опит или бюджет е изчерпан или функцията е изключена), отговорът на терминала се надгражда до `429 rate_limit_error` носещ `retry_after` / `reset_at` от най-ранното изтичане на временното заключване; квота, автентичност и не-намерени ключалки запазват 503 без подсказки.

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

## 5. Контрол на приемането в опашката на заявките (v3.8.49 · issue #6593)

**Обхват**: локалната опашка за ограничаване на честотата за всеки доставчик+връзка (`open-sse/services/rateLimitManager.ts`, поддържана от Bottleneck), един слой под трите механизма по-горе.

**`maxWaitMs` ограничава изчакването в опашката; `executionMaxWaitMs` ограничава изпълнението.**
Двете са умишлено разделени и нито едното не захранва другото.

`resilienceSettings.requestQueue.maxWaitMs` е **бюджетът за изчакване в опашката**: той покрива изчакването за слот при доставчика и последващия престой в състояние QUEUED, а таймерът му се изчиства в момента, в който задачата напусне QUEUED и започне да се изпълнява (`rateLimitManager.ts`, `wrappedFn`). Заявка, която го превиши, никога не достига до upstream. Стойност по подразбиране 30000ms, зададена от `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` в `src/lib/resilience/settings.ts` и покована от `tests/unit/ratelimit-admission-control-6593.test.ts`, така че промяна в нея прави този тест червен, вместо да остави този параграф тихо да остарее.

`resilienceSettings.requestQueue.executionMaxWaitMs` е това, което Bottleneck получава като `expiration` на задачата, чийто таймер стартира едва след изпращането. Това е краен предпазител (backstop) за изпълнители без собствен upstream таймаут и се повишава до собствения таймаут за начало на fetch на изпълнителя, когато той е по-дълъг, така че не може да прекъсне здрав отговор в движение. Стойност по подразбиране 600000ms (10 мин).

Подаването на бюджета на опашката в `expiration` е това, което преди убиваше неинкременталните шлюзове по средата на изпълнението — те легитимно работят минути преди първите байтове — и именно затова изтичането на срока се излага като `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), докато бюджетът на опашката носи кода за таймаут на опашката. Заменете която и да е от двете чрез `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) или чрез таблото за управление (**Настройки → Устойчивост**). И двете се ограничават до 1ms–24h при нормализиране.

**Приоритет, и за двете:** променливата на средата предоставя само стойността _по подразбиране_. Стойност, запазена в `resilienceSettings.requestQueue` (табло за управление / API patch, съхранена в `key_value`), има предимство пред нея, а `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` за конкретна връзка има предимство пред нея. Затова задаването на променливата на средата при разгръщане, което вече има запазена стойност, не променя нищо — вместо това изчистете или актуализирайте запазената настройка.

Престоят в опашката се ограничава от `maxWaitMs`; `maxQueueDepth` по-долу ограничава колко повикващи могат да бъдат едновременно на опашка.

**Повторни опити, заявени в тялото: темпориране срещу блокиране.** Тялото на 429 може да посочи собствено изчакване (Gemini `RetryInfo.retryDelay`, текст "retry after Ns"), което `updateFromResponseBody` прочита. Изчакване, което се побира в `maxWaitMs` на връзката, е темпориране: лимитерът изпразва резервоара си за толкова време и заявките на опашката се изпращат, когато той се презареди. Изчакване, по-дълго от `maxWaitMs`, не е нещо, което опашката може да изтърпи — Gemini отговаря на изчерпана дневна квота с `retryDelay: "86399s"`. Препратеният `Retry-After` във възстановения 429 (#16528) вече кара механизма за резервен преход (fallback) да заключи модела за този прозорец, но паузирането на лимитера за същото време пак би спряло всяко повикване, което достигне ключа твърде рано (например след нулиране на устойчивостта), за целия `maxWaitMs`. Когато такова изчакване идва от типизирана Google `RetryInfo` подробност (произходът `google_rpc_retry_info`) и лимитерът на ключа вече е с обхват до модела (виж `getLimiterKey`), 429 вместо това се превръща в блокиране на модела за тази връзка (`lockModelForLongBodyRetry` в `open-sse/services/rateLimitManager/bodyRetryPause.ts`, ограничено до 24h), а лимитерът остава непаузиран. Изборът на акаунт пропуска при това заключване чрез `isModelLocked()`, както и преддиспечерната порта на комбинацията за цели, фиксирани към връзката. При antigravity, чийто лимитер е за всяко квотно семейство, заключването е върху точния модел, както и останалите му квотни заключвания. Името, което клиентът е поискал, също се заключва, когато псевдоним (alias) го е разрешил до този модел, защото тези проверки използват поисканото име; то се заключва точно (`lockExactModel`), така че псевдоним, който пресича квотно семейство на antigravity или обхват на codex, никога не заключва собствения си. Подсказка в свободен текст, нетипизиран `retryDelay` или лимитер, споделен от цялата връзка, запазват паузата. Когато лимитерът, който пътят на 429 току-що е възстановил, наистина паузира, повикващ, чието оставащо време в опашката изтича преди края на паузата, се отхвърля незабавно с кода за таймаут на опашката (`checkLimiterPause`), вместо да изчака изтичането на това време; записаният край се закотвя преди изграждането на лимитера, там където Bottleneck стартира часовника си за опресняване, и всяка по-късна промяна на резервоара го забравя. Покрито от `tests/unit/rate-limit-long-body-retry-lockout.test.ts` и `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — граница на приемане по избор (ново).** `resilienceSettings.requestQueue.maxQueueDepth` ограничава колко заявки могат да стоят на опашка (още не изпратени) за един доставчик+връзка едновременно. Когато опашката вече съдържа `maxQueueDepth` заявки, нова заявка се отхвърля бързо с типизирана грешка `code: "RATE_LIMIT_QUEUE_FULL"` **преди** изобщо да достигне `limiter.schedule()` — така че отхвърлянето е евтино и се случва преди каквато и да е последваща работа по компресиране на промптове / превод за тази заявка. Стойност по подразбиране `0` = изключено, което запазва съществуващото поведение на неограничена опашка; ограничено в диапазона 0–100000. Заменя се чрез `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) или `resilienceSettings.requestQueue.maxQueueDepth` (табло за управление/API patch).

Самата проверка за приемане е чиста функция (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), така че подлежи на модулно тестване без реален Bottleneck лимитер.

> RFC документът, с който беше открит #6593, също предложи флаг
> `bypassCompressionOnRateLimit`. Конвейерът `open-sse/services/compression/`
> в това хранилище е компресия на промпт/контекст върху изходящата LLM заявка
> (`chatCore.ts`, около блока `resolveCompressionSettings`/`selectCompressionStrategy`),
> а не HTTP компресия на отговорите върху синтезирани тела със статус 429 — няма
> съответстващ кодов път за буквален bypass флаг. Тази стъпка на компресия на
> промпта в момента също се изпълнява _преди_ `withRateLimit()` в конвейера на
> заявките, така че пренареждането ѝ, за да се пропуска при отхвърляне поради
> пълна опашка, е отделна и по-голяма промяна от обхвата на този проблем; тя
> съзнателно **не** беше имплементирана тук и е оставена като последваща задача,
> ако ползата от спестяване на CPU си струва риска от пренареждането.

### Предпазна мрежа за автоматично активиране на rate-limit защитата и защита на връзките (`rateLimitProtection`)

**Предпазна мрежа за автоматично активиране** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, по подразбиране `true`):
По подразбиране OmniRoute автоматично активира rate-limit защита с опашка за всички активни връзки към доставчици с API ключ (`getProviderCategory(provider) === "apikey"`). Това гарантира, че входящите заявки към чувствителните към честота upstream API ключове се нареждат на опашка и се ограничават по честота чрез Bottleneck, вместо да предизвикват вълна от upstream грешки 429. Предпазната мрежа може да бъде отменена чрез променливата на средата `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` я изключва, `true`/`1`/`on` я включва принудително), която има приоритет пред запазената настройка в таблото (**Настройки → Устойчивост** / `PATCH /api/resilience`).

**Семантика на `rateLimitProtection` за всяка връзка:**
Rate-limit защитата за всяка връзка се проследява чрез булевото поле `rateLimitProtection` във връзките към доставчици (запазва се като `rate_limit_protection` в SQLite):

- **Изрично включено (`rateLimitProtection === true`)**: Rate-limit защитата е изрично активирана за тази връзка, независимо от категорията на доставчика и от това дали предпазната мрежа за автоматично активиране е включена.
- **Изрично изключено (`rateLimitProtection === false`)**: Изключва изричната защита, но **не** изважда активна връзка с API ключ от глобалната предпазна мрежа за автоматично активиране. В `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) `false` и `undefined` са еквивалентни: само `rateLimitProtection === true` се третира като изрично презаписване. Ако `rateLimitProtection` е `false` (или не е зададено), активната връзка с API ключ все пак отговаря на условието за автоматично активиране и остава с rate-limit защита.
- **Без възможност за отказ за отделна връзка**: Операторът в момента не може да зададе „само тази активна връзка с API ключ трябва да работи без rate-limit защита с опашка“, като същевременно запази автоматичното активиране за останалите. За да работят връзките с API ключ напълно без rate-limit опашки, предпазната мрежа трябва да бъде изключена глобално (`RATE_LIMIT_AUTO_ENABLE=false` или `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Поддържани пътища за запис:**

- **`POST /api/rate-limits`**: Поддържаният път за управленски запис за превключване на `rateLimitProtection` за дадена връзка (`{ connectionId: string, enabled: boolean }`). Извикването му с `enabled: true` включва изричната защита; извикването му с `enabled: false` премахва изричната защита (въпреки че активните връзки с API ключ остават покрити от глобалната предпазна мрежа, ако автоматичното активиране е включено).
- **`PUT /api/providers/[id]`**: Съзнателно **не** приема и не променя `rateLimitProtection` (#11278). Актуализирането на метаданните на връзка към доставчик чрез `PUT /api/providers/[id]` никога няма да промени запазеното състояние на rate-limit защитата.

---

## 6. Watchdog за пропускателната способност на бавни потоци (#9709)

Незадължителният пазач `resilienceSettings.streamRecovery.throughputWatchdog` открива upstream, който все още изпраща фрагменти, но генерира изход от асистента под конфигурираната полезна скорост на извеждане. Той умишлено се различава от таймаута за неактивност: heartbeat съобщенията и метаданните не нулират нито един от таймерите и не се считат за напредък. Също така се различава от крайния срок за опита (#9153), който остава абсолютна граница за безопасност независимо от качеството на изхода.

Watchdog-ът изисква период на загряване, последван от пълен плъзгащ се прозорец, преди да може да прекрати потока. Той брои текстовите делти от събитията за изход от Chat Completions и Responses API (консервативен прокси за UTF-8 байтове), игнорира събития, съдържащи само информация за използването, както и празни събития, и преустановява оценката, докато се изпълняват събития за извикване на инструменти или разсъждение. По подразбиране е изключен и може да бъде активиран с `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true`
(тази стойност на env променливата задава само стойността по подразбиране — запазена булева стойност в
`resilienceSettings.streamRecovery.throughputWatchdog.enabled` има предимство;
вижте бележката за приоритета между env и таблото в началото на това ръководство); прозорецът, периодът на загряване, минималната скорост и минималният измерим изход са ограничени от стандартния слой за нормализиране на настройките за устойчивост.

Когато е активиран, прекратяването от watchdog-а се прилага само към активния upstream опит. Преди изпращането на видими за клиента байтове съществуващият път за ранно възстановяване за същия акаунт може да отвори опита отново. След commit потокът никога не се възпроизвежда безусловно; само съществуващият безопасен договор за продължаване по средата на потока може да съедини суфикс. Финализирането остава еднократно, така че счетоводството на използването и освобождаването на семафора да не се дублират.

---

## 7. Преизчисляване на състоянието нагоре по веригата (грешно посочени грешки в квотата)

**Обхват:** един шлюз нагоре по веригата, който отчита временно изчерпване на квотата с грешен статус HTTP.

**Цел:** коригирайте подвеждаща BEFORE класификация на състоянието, така че потребителите надолу по веригата (резервен двигател, комбинирано агрегиране, отговорът, обърнат към клиента) да видят истинската природа на повредата, която може да се повтори.

Някои шлюзове сигнализират за изчерпване на квотата TEMPORARY със състояние HTTP без възможност за повторен опит. `agentrouter.org` връща `403` (понякога `400`) с китайско тяло (`用户额度不足` / `额度不足`) вместо стандартното `429`. Клиенти като Claude Code третират `403` като постоянен и прекъсват сесията и без корекция резервният механизъм ще го класифицира като `AUTH_ERROR` вместо събитие от квота.

**Изпълнение:**

- Съпоставяне + в регистъра: `open-sse/config/upstreamStatusRestatement.ts` — списък с правила за всеки доставчик (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), съпоставени чрез `applyStatusRestatement()`.
- Сайт за обаждане: блокът `providerFailure:` в `open-sse/handlers/chatCore.ts` (около ред 3654), веднага след като `parseUpstreamError()` анализира отговор нагоре по веригата с грешка HTTP status (`!providerResponse.ok`) и преди да се изпълни каквато и да е класификация, така че всеки потребител надолу по веригата вижда коригирания статус. Грешките, вградени в `200` SSE поток, следват отделен, по-късен път за анализиране на потока и са** не** обхванат от тази кука днес — известно ограничение, което все още не е необходимо за неправилно състояние на agentrouter (което се появява като грешка HTTP status).
- Допустимост за повторен опит: `429` е в `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), така че преизразената грешка носи реален прозорец за повторен опит, вместо да се показва като мъртъв `403`.
- Синтетичният `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) е само това, което казва преработеният отговор** клиент** ; самата вътрешна cooldown/lockout продължителност на връзката — не се управлява отделно от механизма, който действително обработва преизчислената грешка (ескалиращото забавяне на Connection Cooldown, §2, базов `3s` за доставчици на API-ключ; или Блокиране на модела, §3, за доставчици на квота за модел като agentrouter). Рутерът може да отговаря на условията за повторен вътрешен опит по-рано от прозореца на 60-те години, който рекламира на клиента — умишлено пространство, а не грешка.

Постоянните грешки ( `无权访问模型` — на агента няма достъп до този модел) се преработват NEVER : `excludeMarkers` налага вето на правилото, дори когато `textMarkers` е ударено, така че грешката запазва първоначалния си статус и нищо не го опитва отново завинаги. Правилото за класификация на съвпадащия доставчик (`agentrouter-model-access-denied` в `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, `6h` декларирано базово изчакване) се консултира от `checkFallbackError` (`open-sse/services/accountFallback.ts`) _преди_ генеричната apikey-категория `FORBIDDEN` ранно връщане, ограничено на `honorsRuleLockScope(provider)` (#10334 — понастоящем ексклузивно за agentrouter чрез `HONORS_RULE_LOCK_SCOPE_PROVIDERS` разрешен списък в `providerErrorRules.ts`). Декларираното от правилото 6 часа охлаждане протича като `fallbackResult.baseCooldownMs`, но все още захранва съществуващия път за блокиране на квота за модел (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, непроменен от #10334 с изключение на източника на охлаждане): той е ограничен до `mlSettings.maxCooldownMs` на оператора (по подразбиране `1_800_000ms` / 30 минути), както всеки друг модел заключване, и _постоянната причина за блокиране_ остава съществуващият твърдо кодиран `"forbidden"`, а не `"auth_error"` — на правилото, само продължителността на охлаждане се зачита от край до край, а не низът за причина. Самата връзка остава активна; братски модели на една и съща връзка не са засегнати.

Грешките на преизчислената квота (`额度不足`) достигат правило на доставчика в производството (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, няма декларирано време за изчакване на собственото си — се прилага мащабираното забавяне по подразбиране на слоя за устойчивост). Тъй като #10334, `scope` на `ProviderErrorRuleMatch` IS консумира от край до край, но** само** за доставчици в списъка с разрешени `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — днес само `"agentrouter"`, достъпен чрез `honorsRuleLockScope()`). За всеки друг доставчик `scope` остава информационен, точно както преди #10334. `checkFallbackError` показва обхвата на съответстващото правило като `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) е споделеният пазач, който потвърждава, че `ruleScope` е наистина безопасно да се почита като самовъзстановяващ се сигнал за цялата връзка (обхват `"connection"`, причина `quota_exhausted`, никога `permanent`, никога `creditsExhausted` — защита срещу бъдещо правило, сдвояващо обхват `"connection"` с постоянно състояние на акаунт). Двама потребители го наричат:

- **Упоритост** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): вместо да попада в passthrough-provider** за модел** блокиращ клон (agentrouter е `passthroughModels: true` → `hasPerModelQuota()` връща `true`), той прилага** временно изчакване на връзката** — `testStatus: "unavailable"` + `rateLimitedUntil`, никога състояние на терминал (`credits_exhausted`/`banned`/`expired`) — така че връзката се възстановява сама, след като времето за охлаждане изтече, вместо да се изисква ръчно нулиране на идентификационни данни. Пропуска се за връзки с `disableCooling: true` (#2997): това отказване също пропуска блокирането за всеки модел, така че връзката остава маршрутизирана (вижте „Отказ от охлаждане за всяка връзка“ по-долу).
- **Комбинирано маршрутизиране със същата заявка** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): същият предпазител маркира връзката към набора `exhaustedConnections` в паметта, с ключ `${provider}:${connectionId}`. Това прескача само оставаща цел SAME-REQUEST, която _сама вече носи точно този `connectionId`_ на собствения си целеви обект (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` преди `exhaustedConnections` търсенето) — обикновена комбинация от списък на модели, където целевите братя не носят собствен закрепен `connectionId` и една се разрешава само за изпращане от `X-OmniRoute-Selected-Connection-Id` заглавката на отговора, никога не удря този ключ мач. За този често срещан случай истинската защита срещу оставащ крак, използващ повторно току-що изчерпания акаунт, е NOT този набор — това е слоят за постоянство по-горе ( `rateLimitedUntil` на връзката вече е в бъдещето), комбиниран със същия този предпазител, който потиска `transientRateLimitedProviders` за повреда (вижте „Двуетапен дизайн“ и коментара на кода за клона `isAgentrouterConnectionQuotaScope` в `targetExhaustion.ts`): с този набор, оставен немаркиран, `combo.ts` на `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) прави NOT задействане за останалите крака на доставчика, така че `rateLimitedUntil` филтърът за избор на идентификационни данни (`src/sse/services/auth.ts:1238`) се зачита нормално и оставащият крак или избира различна, все още отговаряща на условията връзка с agentrouter, или се проваля без налични идентификационни данни — не се връща обратно към връзката, която този клон току-що охлади.

### Двуетапно проектиране: преформулиране на статуса, след това класификация

Правилата за преизчисляване на състоянието (`upstreamStatusRestatement.ts`) и правилата за класификация на доставчика (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) са отделни регистри, които и двете ключват идентификатора на доставчика и текстовите маркери, но те се изпълняват на различни места и служат за различни цели: преизразяването пренаписва състоянието на HTTP в началото на `chatCore.ts`; класификационни правила изберете резервния `reason` и заключете `scope` (`model` / `provider` / `connection`) вътре в `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Правилата за класификация виждат само пълна грешка** текст** (необходими за съвпадение на маркери на тялото като `额度不足`) за доставчици, изброени в списъка с разрешени `FULL_TEXT_RULE_PROVIDERS` в `providerErrorRules.ts` — понастоящем само `"agentrouter"`. За всеки друг** вграден каталог** доставчик, `checkFallbackError` предава на `getProviderErrorRuleMatch` само структурираната грешка (`{code, type}`), която е достатъчна за правилата header/status/code-based, но е сляпа за маркерите на основния текст. Помощникът `resolveRuleMatchBody()` извършва тази селекция: пълен текст на грешката за разрешени доставчици, в противен случай структурирана грешка. Добавяне на a** вградена** доставчик към `FULL_TEXT_RULE_PROVIDERS` е изрично включване за всеки доставчик — съществува, така че пътят по подразбиране за всеки доставчик, който не е в списъка, остава непроменен байт по байт.

`scope` на правило (`model` / `provider` / `connection`) е отделна опция за включване от `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` го показва само като `fallbackResult.ruleScope`, а потребителите надолу по веригата го почитат само като нещо различно от информационен етикет за доставчиците в списъка с разрешени `HONORS_RULE_LOCK_SCOPE_PROVIDERS` в същия файл (защитен чрез `honorsRuleLockScope()` — днес само `"agentrouter"`). Вижте „Преработени грешки в квотата“ по-горе за това какво всъщност прави съвпадението `scope: "connection"`, след като доставчик е в този разрешен списък.

**#11104 — декларираните от оператор правила заобикалят и двата разрешени списъка.** Оператор може да декларира правило за всеки доставчик по време на изпълнение чрез `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`), без да редактира този файл. Гейтиране на операторско правило зад `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — разрешени списъци, предназначени да защитят** по подразбиране** поведението на вградените каталожни правила — би направило механизма за настройки инертен за всеки доставчик, с изключение на вече изброените там, тъй като декларирането на правилото вече е изричното включване на оператора. `resolveRuleMatchBody()` и `honorsRuleLockScope()` първо проверяват `hasOperatorRuleForProvider()` : доставчик с правило за оператор получава необработения текст за грешка и декларираният му `scope` се зачита, независимо дали се появява и в някой от разрешените списъци.

**Правила, декларирани от оператора** (`OperatorProviderErrorRule`): всяко правило има незадължителен `status` и незадължителен `match` (обикновен, нечувствителен към главни и малки букви подниз на текста за грешка, никога RegExp, така че не може да причини ReDoS) и трябва да зададе поне едно от двете. Когато и двете са зададени, те са AND-ed; пропуснато поле съответства на всичко, така че `{match: "insufficient_quota"}` съответства на всеки статус, който носи този код. Първото съвпадащо правило печели. `cooldownMs` приема до 30 дни; най-много общо 50 правила.

**Всички настройки по подразбиране** (`settings.providerErrorDefaults`, включване, настройка чрез `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` с `cooldownMs` от 1 минута до 30 дни. По подразбиране се прилага само когато няма съвпадение на правило на оператор или вградено правило за каталог и само за грешки 402, 403, 408, 429 и 5xx. Грешки във формата на заявка (400, 404, 409, 413, 422) и голи 401 запазват собствената си обработка. Без изричен `reason`, причината идва от състоянието, по същия начин, по който го прави `classifyError`. Декларирането на стойност по подразбиране се счита за правило на оператора за `hasOperatorRuleForProvider()`, така че нейният `scope` (по подразбиране `"connection"`) се зачита. Ефективното изчакване на подразбиране е по-дългото от неговия `cooldownMs` и собствената подсказка за повторен опит на доставчика (`Retry-After`, `x-ratelimit-reset` или подсказка за нулиране в тялото, същата подсказка, която двигателят зачита, когато настройката за разхлаждане на връзката „използване на подсказки за повторен опит нагоре“ е включена), така че по подразбиране може да разтегне кратка подсказка нагоре по веригата, но никога да не съкрати истинско нулиране. Изрично правило за оператор запазва точния си `cooldownMs`. Нито правило, нито по подразбиране заобикалят предпазителите за охлаждане на връзката в `markAccountUnavailable`: активно, по-дълго време на охлаждане никога не се съкращава и състоянието на терминала никога не се презаписва. Вградените текстови детектори, които работят по-рано в `checkFallbackError` (изчерпани кредити, дневна квота, деактивиран акаунт), все още имат предимство за собствените си фрази.

**Известен пропуск — `providerRuleRegistry` никога не се консултира за HTTP 400.** `checkFallbackError` клонът на `BAD_REQUEST` класифицира статус 400 изцяло чрез собствените си масиви от шаблони (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` и т.н. в `accountFallback.ts`) и се връща преди да бъде достигнат `configuredRule`/`getProviderErrorRuleMatch` клонът над него. Вградено правило за каталог (или правило за оператор) със `status: 400` е синтактично валидно, но никога няма да се задейства. Нито едно съществуващо правило не е насочено към 400 днес, така че нищо в производството не е засегнато —, но бъдещо правило 400 трябва първо да докосне този клон, което е по-голяма промяна от добавянето на правило (прекласифицира 400 за всеки доставчик, който вече разчита на поведението на масива от шаблони) и е извън обхвата за добавяне на правило за един доставчик.

### Добавяне на нов шлюз за неправилно посочване на квота

1. Регистрирайте един масив от правила в `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Поддържайте `textMarkers` специфичен за доставчика; никога не използвайте повторно общи английски фрази, които се сблъскват с `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. По избор регистрирайте правила за класификация в `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), за да изберете правилния обхват на заключване (`connection` за квота за целия акаунт, `model` за грешки на модел). Тази стъпка влиза в сила само в производството за доставчици, чиито правила се нуждаят от пълния текст на грешката (маркери на тялото): добавете идентификационния номер на доставчика към `FULL_TEXT_RULE_PROVIDERS` в същия файл — в противен случай `checkFallbackError` предава на правилото само структурираната `{code, type}` грешка и правилото за основен текст никога няма да съответства на живия трафик. Правилата, които съответстват само на `status`/`headers` (като тези на Opencode или Minimax), не се нуждаят от това включване. Отделно, ако правилото декларира `scope: "connection"` и намерението е действително изчакване за цялата връзка плюс комбинирано пропускане на същата заявка (не само информационен етикет), добавете идентификатора на доставчика към `HONORS_RULE_LOCK_SCOPE_PROVIDERS` в същия файл — това е, което ограничава потреблението `isAgentrouterConnectionQuotaScope()` -style в `markAccountUnavailable()` (`src/sse/services/auth.ts`) и `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); без него `scope` все още преминава през `fallbackResult.ruleScope`, но нищо не действа върху него.
3. Добавете модулни тестове, дублиращи `tests/unit/upstream-status-restatement.test.ts` и `tests/unit/agentrouter-error-rules.test.ts` (включително не-постоянните / не-кредититеИзчерпани предпазители и —, ако доставчикът се нуждае от списъка с разрешени — тест, който твърди, че `resolveRuleMatchBody()` връща пълния текст само за този доставчик).

Не са необходими промени в `chatCore.ts`, `classifyError` или combo.

#### Заключване с кофа за излизане (#10880)

Доставчиците в `EGRESS_BUCKETED_LOCK_PROVIDERS` (фамилия с отворен код) се третират като IP-bucketed upstream (нивото без отворен код е IP-bucketed, а не account bucketed — вижте #9611): status-429 класифициран `quota_exhausted`** или** `rate_limit_exceeded` охлажда всяка семейна връзка от списъка с разрешени, чийто последен известен изход IP съвпада с неуспешната връзка, преди ротацията да може да ги изпробва — избягвайки N-1 гарантирано неуспешни повиквания нагоре (същата форма като #10460/#10525). `rate_limit_exceeded` е включен умишлено: в пътя на `markAccountUnavailable` специфичните за отворения код правила никога не съвпадат (няма headers/body предадено на `checkFallbackError`, отвореният код не е в `FULL_TEXT_RULE_PROVIDERS`), така че 429, чието тяло носи текста на абонаментната квота („достигнат месечен лимит на използване“) се класифицира `quota_exhausted` от резервния текст на квотата (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1 час охлаждане), преди `status_429` правилото да бъде достигнато — докато 429 без квотен текст (обикновено ограничаване на скоростта) се класифицира чрез правилото `status_429` като `rate_limit_exceeded` и все още охлажда семейството IP. За доставчик в списъка с разрешени IP ограничение на скоростта е същият сигнал като изчерпана квота. Честни граници:

- **Най-доброто усилие** : заключването разрешава последния известен `egress_ip` на връзката от `proxy_logs` (24-часов прозорец, синхронно, без кеш). Студен кеш (изходният IP никога не е изследван) или няма ред → неуспешната връзка все още се охлажда от клона (записано като днес), само че нито един брат не е заключен.
- **Никога терминал** : времето за изчакване е подновяващ се квотен прозорец (`testStatus: "unavailable"`); постоянно състояние никога не се извлича от сигнал на IP ниво. `disableCooling` връзките пропускат изцяло клона.
- **Заключване на промените в детайлността за групата от разрешени** : това е промяна на обхвата, а не само братска оптимизация. opencode е доставчик `passthroughModels`, така че преди този клон 429 произвеждаше заключване за МОДЕЛ; сега произвежда — за изчакване на връзката, включително за оператор, изпълняващ една връзка без изобщо брат или сестра. Това е степента на детайлност, която таблицата с правила за отворен код вече декларира правилна (`scope: "connection"`, `providerErrorRules.ts`), никога не е спазена досега, защото отвореният код не е в `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Клонът записва самото време за изчакване на неуспешната връзка + `backoffLevel`, отразявайки клона agentrouter с обхват на връзката и връща — блокът за модел и общият път по-долу никога не са достигнати.
- **Комбо включено** : подобно на клона agentrouter, обхватът умишлено игнорира `persistUnavailableState`/`isCombo` понижаване на комбиниран повикващ се прилага към 429. Блокирането за модел не е по-слаба форма на този обхват, това е грешната единица: не казва нищо за изчерпания IP, така че комбо ротацията ще продължи да записва по едно гарантирано неуспешно повикване на брат или сестра.
- **Безопасност на братя и сестри** : брат или сестра, който вече е терминален (banned/credits_exhausted) или вече е в по-дълъг период на изчакване, никога не се презаписва.
- **Изключителен разрешен списък** : разширяването на `EGRESS_BUCKETED_LOCK_PROVIDERS` е изрично решение на собственика; няма общо окабеляване (модел #10334/#10419). Родствената заявка обвързва същия списък с разрешени, вместо да го повтаря като SQL литерал, така че разширяването му остава промяна от един ред.
- **Изходящо въртене IP, в двете посоки** : прозорецът за справка (24 часа) е много по-широк от изходящия IP кеш TTL (5 минути), така че „последно известно IP“ е история, а не текущо състояние. Ако проксито на връзката се е завъртяло в прозореца, заключването може** мис** истински споделен IP (записаният IP е новият, неизчерпан) — и симетрично може** готин брат или сестра, който оттогава се е завъртял** от изчерпания IP. Вторият случай струва на този брат един прозорец за охлаждане; и двете са приети граници за най-добри усилия за търсене, базирано на история.
- **цена** : две ограничени сканирания на `proxy_logs` (филтрирани през прозореца чрез `idx_pl_timestamp`), само при честота 429. Няма нов индекс (миграция 134 YAGNI). Измерено върху DB копие с реален трафик с умерен размер; екземпляр с висока производителност съдържа пропорционално повече редове в един и същ прозорец.

---

## Други функции за устойчивост

- **22 стратегии за маршрутизиране** (приоритетно, претеглено, кръгово, контекстно реле, първо попълване, p2c, произволно, най-малко използвано, оптимизирано за разходи, нулиране, прозорец за нулиране, първо изтичане, пространство, претеглено по квота, строго произволно, автоматично, lkgp, оптимизирано за контекст, оптимизирано за кеш, сливане, конвейер, jev) — вижте [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Маршрутизиране с нулиране** (v3.8.0) — дава приоритет на връзките според времето за нулиране на квотата.
- **Влошаване на фоновия режим** — Responses API заявка, която преминава през Chat Completions, губи `background: true` и завършва синхронно, с предупреждение в журнала. Доставчиците, които използват директно Responses API все още не го поддържат: вижте [Отстраняване на неизправности](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Динамично откриване на границата на инструмента** — отстъпва на доставчиците, когато ограниченията за броя на инструментите достигнат.
- **Авариен резерв** — контролиран от `OMNIROUTE_EMERGENCY_FALLBACK`; операторите могат да го заменят от страницата с флагове на функции без рестартиране. Комбинираните цели и автоматизираните проби (тестът на акаунта на таблото за управление, комбинираният тест на живо, оценките) никога не го вземат, така че тестът отчита собствената грешка на тествания акаунт.

---

## Когато самата OmniRoute е недостъпна

Прекъсвачът на доставчика, охлаждането на връзката и блокирането на модела работят вътре в шлюза. Ако клиентът не може да достигне до шлюза, той получава грешка при свързване. OmniRoute не може да прихване тази грешка. Клиентът решава дали да опита отново и какво съобщение да покаже.

OmniRoute се проваля бързо и не доставя автоматичен резервен вариант от страна на клиента. Изпращането на заявки направо до доставчик, докато шлюзът не работи, би пропуснало бюджети, ключови политики, парапети и регистрационни файлове на заявки и би таксувало собствения акаунт на доставчика на потребителя без предизвестие. За да използвате клиент без OmniRoute, превключете го изрично:

- `omniroute config disconnect claude` (или `codex`) насочва клиента обратно към неговия собствен доставчик. Работи със спрян шлюз: редактира само конфигурационния файл на клиента и използва повторно архивите в `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (или `codex`) насочва клиента обратно към OmniRoute със запазените настройки, докато е бил свързан.

- `GET /api/health` проверява жизнеността без удостоверяване.
- `GET /api/health/ping` проверява готовността, включително дали базата данни отговаря.
- `GET /api/monitoring/health` дава на удостоверените обаждащи се по-задълбочен преглед на здравето.
- `omniroute launch <tool>` проверява `/api/monitoring/health` преди стартиране на клиента. Може автоматично да стартира локален шлюз. При `--no-start` недостъпен шлюз води до `GatewayUnreachable` и код за изход `69`.

За да прекъснете връзката на клиент от OmniRoute, следвайте [Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Отстраняване на грешки

- Weighted combo отговаря с `503 all_targets_cooling_down` (зададен е `Retry-After`, `diagnostics.excluded` изброява всяка цел с `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → пулът е конфигуриран и свързан, всяка цел просто е изключена от таймер за устойчивост; предупреждението `[COMBO] Weighted selection: every target excluded before dispatch — …` посочва причините и оставащите секунди. `404 no_executable_targets` от същото combo означава, че не е участвал никакъв таймер за устойчивост (няма какво да се изпълни или всеки акаунт е провалил проверката за наличност). Изградено е в `open-sse/services/combo/pinRecovery.ts` от изключенията, събрани в `targetResolution.ts`.
- Всички ключове за даден доставчик са пропуснати → проверете както състоянието на прекъсвача, ТАКА И `rateLimitedUntil`/`testStatus` на всяка връзка.
- Доставчикът е трайно изключен след прозореца за нулиране → код, който чете суровото `state` вместо `getStatus()`/`canExecute()`.
- Един ключ се проваля, а другите трябва да работят → предпочитайте охлаждане на връзката пред прекъсвача на веригата.
- Само един модел се проваля → предпочитайте заключване на модела пред охлаждане на връзката.
- Състоянието трябва да се самовъзстановява, но не го прави → проверете за бъдещ времеви печат + път на четене, който обновява изтеклото състояние. Трайните статуси изискват ръчни промени.

---

## Потвърдена липса на модел

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` е изключен по подразбиране и може да се активира без рестартиране. Прилага се за постоянни OpenAI връзки с един ключ и съвместими връзки с проверяема крайна точка за завършване на чат нагоре или за отговори. Изричен HTTP 404 трябва да идентифицира точния модел, изпратен към възходящия поток. Две независими заявки в рамките на 24 часа потвърждават липсата на тази връзка, ревизия, крайна точка и модел. Потвърждението изтича 30 дни след второто наблюдение. Успешен отговор, приет за същия обхват, го изчиства, а промените в идентификационните данни или крайната точка дават на актуализираната връзка нова ревизия. Сондите все още могат да проверяват модела и техните повреди не допринасят за потвърждението.

Маршрутизирането пропуска потвърдените цели и все още може да избере друга връзка или комбинирана цел. Ако никоя цел не остане допустима поради потвърдено отсъствие, директният чат връща `404 model_not_found`. Изтичането никога не доставя `Retry-After`, обърнат към клиента. Видимостта на каталога и обикновените изчаквания се управляват отделно.

<a id="runtime-state--agent-quick-reference"></a>

## Бърза справка за — агент за състояние на изпълнение

> Преместено дословно от `AGENTS.md` → „Resilience Runtime State“ (PR #12743), така че ръководството на агента остава под контекстния бюджет от 40 000. Това е съкратеният, обърнат към агента изглед на секциите по-горе; номерираните раздели остават пълната справка.

OmniRoute има три свързани, но различни механизма за временна повреда. Съхранявайте техния обхват отделен, когато отстранявате грешки в поведението на маршрутизиране. Вижте [3-слойната диаграма на устойчивост](../diagrams/exported/resilience-3layers.svg) (източник: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) за карта с един поглед.

### Прекъсвач на доставчика

**Обхват** : цял доставчик, напр. `glm`, `openai`, `anthropic`.

**Цел** : спрете да изпращате трафик към доставчик, който многократно се проваля на ниво upstream/service, така че един нездравословен доставчик да не забавя всяка заявка.

**Внедряване** :

- Основен клас: `src/shared/utils/circuitBreaker.ts`
- Чат gate/execution окабеляване: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Състояние на изпълнение API: `src/app/api/monitoring/health/route.ts`
- Споделени обвивки: `open-sse/services/accountFallback.ts`
- Постоянна таблица на състоянието: `domain_circuit_breakers`

**държави** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: нормален трафик е разрешен.
- `DEGRADED`: неизправностите на лентата за ранно предупреждение — са преминали прага на влошаване, но все още не и прага на прекъсване; трафикът все още тече, таблата за управление показват предупреждението. Валиден тест за свързване или тих прозорец без нов отказ го връща към `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` има прозореца).
- `OPEN`: доставчикът е временно блокиран; обаждащите се получават отговор за отворена верига на доставчика или комбо маршрутизирането прескача към друга цел.
- `HALF_OPEN`: времето за изчакване за нулиране е изтекло; разреши заявка за сонда. Успехът затваря прекъсвача, провалът го отваря отново.

**По подразбиране** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, изразходвано чрез `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` в `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` в `src/sse/handlers/chatHelpers.ts`). Разбивачът на целия доставчик работи на `circuitBreakerThreshold` / `circuitBreakerReset`:

| Профил   | разгражда при | отваря в (`circuitBreakerThreshold`) | нулиране (`circuitBreakerReset`) |
| -------- | ------------: | -----------------------------------: | -------------------------------: |
| OAuth    |           `5` |                                  `8` |                            `60s` |
| API ключ |           `7` |                                 `12` |                            `30s` |

`local` профил (`2` failures / `15s`) също съществува в `PROVIDER_PROFILES`, но не е свързан към прекъсвача: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) приема само `oauth` или `apikey`, а `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) връща един от тези два (нерегистрираните доставчици получават `apikey`).

`PROVIDER_PROFILES` също дефинира `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) и `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, където локалните стойности са инертни поради същата причина като по-горе: те захранват** врата на прозореца на глобалното изчакване на доставчика за включване** (`PROVIDER_COOLDOWN_ENABLED`, изключено по подразбиране) — запис на ниво доставчик в `open-sse/services/providerCooldownTracker.ts` се брои само като охлаждане след откази `providerFailureThreshold` вътре в `providerFailureWindowMs` и след това охлажда за `providerCooldownMs`. Те са NOT праговете на прекъсвача на живо — не ги настройват, очаквайки поведение на прекъсвача. Всяка по подразбиране може да бъде заменена чрез `OMNIROUTE_PROVIDER_BREAKER_*` и `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; точната по време на изпълнение справочна таблица живее в `docs/architecture/RESILIENCE_GUIDE.md`.

Само състоянията на повреда на ниво доставчик трябва да задействат прекъсвача на доставчика:

```ts
(408, 500, 502, 503, 504);
```

Не изключвайте прекъсвача на целия доставчик за нормални account/key/model грешки като повечето случаи `401`, `403` или `429`. Те обикновено принадлежат към изчакване на връзката или блокиране на модела. Общият доставчик на API ключ `403` трябва да може да се възстанови, освен ако не е класифициран като грешка provider/account на терминала.

Разбивачът използва отложено възстановяване, а не фонов таймер. Когато `OPEN` изтече, четения като `getStatus()`, `canExecute()` и `getRetryAfterMs()` опресняват състоянието до `HALF_OPEN`, така че таблата за управление и създателите на кандидати за комбо не продължават да изключват доставчик с изтекъл срок завинаги.

### Време за изчакване на връзката

**Обхват** : един доставчик connection/account/key.

**Цел** : временно пропуснете една лоша key/account като същевременно позволите на други връзки за същия доставчик да продължат да обслужват заявки.

**Внедряване** :

- Write/update път: `src/sse/services/auth.ts::markAccountUnavailable()`
- Акаунт selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Изчисление на изчакване: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Настройки: `src/lib/resilience/settings.ts`

Важни полета за връзки с доставчик:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

По време на избор на акаунт връзката се пропуска, докато:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Изчакванията също са мързеливи: когато `rateLimitedUntil` е в миналото, връзката става отново допустима. При успешна употреба `clearAccountError()` изчиства `testStatus`, `rateLimitedUntil`, полета за грешка и `backoffLevel`.

Поведение за охлаждане на връзката по подразбиране:

- OAuth базово изчакване: `5s`.
- Основно изчакване на API-ключ: `3s`.
- API-ключът `429` трябва да предпочита подсказките за повторен опит нагоре (`Retry-After`, заглавки за нулиране или анализируем текст за нулиране), когато са налични.
- Повтарящите се възстановими повреди използват експоненциално забавяне:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Предпазителят против гръмотевично стадо предотвратява едновременни повреди на една и съща връзка от многократно удължаване на охлаждането или двойно увеличаване `backoffLevel`.

Терминалните състояния не са охлаждане. `banned`, `expired` (който става терминален само след N ограничени повторни опита чрез `EXPIRED_RETRY_MAX`) и `credits_exhausted` са предназначени да останат недостъпни, докато credentials/settings не се промени или оператор не ги нулира. Не презаписвайте терминалните състояния с преходно състояние на охлаждане.

### Блокиране на модела

**Обхват** : доставчик + връзка + модел.

**Цел** : избягвайте деактивирането на цяла връзка, когато само един модел не е наличен или е ограничен от квота за тази връзка.

Примери:

- Доставчици на квоти за модел, връщащи `429`.
- Местни доставчици връщат `404` за един липсващ модел.
- Специфични за доставчика грешки mode/model разрешения, като например избрани Grok режими.

Блокирането на модела съществува в `open-sse/services/accountFallback.ts` и позволява същата връзка да продължи да обслужва други модели.

### Ръководство за отстраняване на грешки

- Ако всички ключове за даден доставчик са пропуснати, проверете както състоянието на прекъсвача на доставчика, така и `rateLimitedUntil`/`testStatus` на всяка връзка.
- Ако даден доставчик изглежда окончателно изключен след прозореца за нулиране, проверете дали кодът чете необработен `state` вместо да използва `getStatus()`/`canExecute()`.
- Ако ключът на един доставчик се повреди, но други трябва да работят, предпочитайте изчакване на връзката пред прекъсвача на доставчика.
- Ако само един модел се повреди, предпочитайте блокирането на модела пред изчакването на връзката.
- Ако дадено състояние трябва да се самовъзстанови, то трябва да има бъдещо време за изчакване timestamp/reset и път за четене, който опреснява изтеклото състояние. Постоянните състояния изискват ръчни промени на идентификационните данни или конфигурацията.

---

## TLS фингерпринтинг и скритост

Специфичната за доставчика скритост (JA3/JA4, CCH, обфускация) е документирана отделно — вижте `docs/security/STEALTH_GUIDE.md` (git; не се компилира в `/docs`).

---

## Тестване на устойчивостта (Фаза 8 · Блок C)

Освен модулните тестове за логиката на устойчивост, три теста проверяват средата за изпълнение при реални условия на натоварване/отказ (всички са интеграционни/нощни — никой не блокира PR-ите):

| Тест        | Какво                                                                                                                                                                                                                                         | Изпълнение                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Фалшив upstream възел инжектира реална латентност/reset/timeout/503; проверява дали прекъсвачът на веригата (circuit breaker) се отваря/възстановява и дали `checkFallbackError` класифицира 503 като възстановим резервен преход (fallback). | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 потока на `createSSEStream` под `--expose-gc`; неуспешен, ако heap-ът надрасне тавана (защита срещу OOM #3069).                                                                                                                          | `npm run test:heap`                    |
| k6 soak     | Продължително натоварване срещу `/api/monitoring/health`; прагове за p95/грешки.                                                                                                                                                              | `k6 run tests/load/k6-soak.js` (нощен) |

Оркестрирано от `.github/workflows/nightly-resilience.yml` (cron + dispatch). В стандартния `test:integration` chaos и heap тестовете се самопропускат (без `RUN_CHAOS_INT`/`--expose-gc`).

---

## Вижте също

- [Ръководство за архитектурата](./ARCHITECTURE.md) — Системна архитектура и вътрешно устройство
- [Потребителско ръководство](../guides/USER_GUIDE.md) — Доставчици, комбинации, CLI интеграция
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — Оценяване по 16 фактора, пакети от режими
