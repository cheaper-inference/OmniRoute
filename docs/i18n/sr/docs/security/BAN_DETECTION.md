# Account-Ban / Banned-Keyword Detection (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute скенира упстреам одговоре на грешке у потрази за сигналима који указују на провајдера** налог је трајно мртав** (суспендовано / деактивирано / забрањено за ТоС) и, када се подудара, премешта ту везу у** терминал `banned` стање** па се више не бира за захтеве. Ово је оно што** Подешавања → Отпорност → Забрањене кључне речи** картица подешавања конфигурише („Додатне кључне речи које покрећу откривање трајне забране налога. Уграђене кључне речи увек важе.“).

Ова страница документује уграђену листу, ток детекције, његов обим, како безбедно додати прилагођене кључне речи и како повратити означену везу. Само терминално стање је део модела отпорности — види [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) („Терминална стања“).

**Извор истине:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), плус `open-sse/services/errorClassifier.ts` за нетерминалну верификациону класу (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) и за грану 403 која га користи.

## Уграђене кључне речи

Ових 7 подстрингова се увек примењују (не разликују велика и мала слова), без обзира на било коју прилагођену листу:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Ова листа се развија како провајдери мењају формулацију забране. Веродостојна копија је `ACCOUNT_DEACTIVATED_SIGNALS` у `open-sse/services/accountFallback.ts`; третирајте горњи блок као снимак.

### Није забрана: упити за верификацију које може да уради оператер

`verify your account to continue`** некада је било** у горњој листи. То није сигнал забране и сада живи у `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, који се класификује као `PROJECT_ROUTE_ERROR` који се може опоравити, а не као терминализирање везе.

Google Цлоуд Цоде / Antigravity га враћа као `403 VALIDATION_REQUIRED`. јесте** пролазан и пали на здраве, потпуно квотиране рачуне** — мерено при примени уживо (2026-09-25, `proxy_logs`): једна Antigravity веза вратила је 33 од ових 403 у року од 10 минута и остала `active`, док је сродна веза која држи 100% своје квоте на свих 17 прозора трајно забрањена од стране** самац** један. Једина разлика је била који је покушај сервиран.

Разлика је битна зато што је подударање терминала `permanent: true` (1-годишње хлађење, никада се не враћа аутоматски), док оператер брише промпт за верификацију у претраживачу. Одржавање фразе на листи забрана такође је учинило да грана Цлоуд-цоде 403 која се може опоравити у `classifyProviderError` није доступна за ову формулацију, јер се `accountDeactivated` процењује први — тако да опоравак руте пројекта додат за Gemini Цоде Ассист у [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) и [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) никада не би могао да се покрене.

Три суседна,** одвојено** сигналне табеле _нису_ део детекције забрањених кључних речи:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota исцрпљен (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → терминал `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** нетерминални** ; освежавање токена се може опоравити.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** нетерминални** ; оператер мора поново да верификује налог узводно. Живи у `open-sse/services/errorClassifier.ts` (друга два живе у `accountFallback.ts`). Погледајте одељак изнад.

Напомена: уобичајене пролазне фразе попут**`rate limit`** / `429` управљају путањом ограничења брзине / хлађења везе и су** не** сигнали забране.

## Ток детекције

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Утакмица је а** подниз без обзира на велика и мала слова** потражите одговор** тело** (`isAccountDeactivated`, `accountFallback.ts`).
- А** уграђени** кључна реч се рачуна само у речима провајдера. HTML страница долази од проксија или CDN испред провајдера, тако да то није пресуда. Кључна реч коју грешка понавља само између наводника (`Unknown value: '...'`) такође није једна.** Цустом** кључне речи немају ниједан изузетак.
- Трајна `banned` терминализација се активира на тело забрањеног сигнала у било ком HTTP статусу** осим 408, 429 и 5кк** (прелазни статус који само цитира фразу забране није бан), преко `markAccountUnavailable` → `checkFallbackError`. Што ужи**`deactivated`** ознака је написана инлине `chatCore.ts` путањом на**HTTP 401 / 403** (класификовано преко `classifyProviderError` → `ACCOUNT_DEACTIVATED`) када веза нема резервних API кључева и горња поставка је искључује. Када је подешавање искључено, или ван његовог опсега, та путања уписује `banned` и оставља `isActive` онакав какав јесте. Имајте на уму да `markAccountUnavailable()` путања уписује _различити_ статус терминала —**`expired`** — за исти `ACCOUNT_DEACTIVATED` сигнал (преко `resolveTerminalConnectionStatus`), тако да се иста забрана може појавити као `deactivated` или `expired` у зависности од тога која путања је обрадила одговор. (Коментар старијег кода каже „када тело 401 садржи ове низове“ — који потцењује тренутно понашање.)
- `banned` веза је искључена из избора свуда где су статуси терминала филтрирани (`isTerminalConnectionStatus`, цомбо `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Опсег — који провајдери се скенирају

**Сви провајдери.** Провера се покреће у генеричком цевоводу за руковање грешкама да сваки неуспели захтев узводно тече кроз —.** не** од врата до OAuth/subscription стругача. Резултирајуће стање терминала је пер** везу** , не по провајдеру.

Уз то, уграђени _стрингс_ су оријентисани на subscription/OAuth провајдере са стварним ризиком од забране (ChatGPT Веб Codex, Claude Web, Codex, Мусе Спарк, Antigravity). Добављач АПИ кључева ће искључити детектор само ако његово тело грешке буквално садржи један од поднизова.

`autoDisableBannedScope` (`all` | `subscription`, подразумевано `all`) контролише да ли се подударање такође окреће `isActive=false`. `subscription` значи места у стилу пријављивања (плаћене претплате и бесплатни налози, укључујући сесије веб-колачића). И даље бележи `testStatus=banned` за препаид API кључеве, али их оставља у групи за рутирање. Издржљив дизајн је замена по провајдеру и по налогу; глобални енум је први рез.

Када `autoDisableBannedAccounts` искључен (подразумевано) или ван опсега, одбијени налог задржава `isActive=true`. И даље нема саобраћаја, јер га сам статус `banned` искључује из селекције, а периодични тест здравља акредитива га прескаче: пролазни тест акредитива не доказује да је узводно укинуо одбијање. Послови у позадини који сами позивају упстреам (синхронизација модела, провера стања модела, пингови квоте и буђења, ресетовање кредита, дневна пријава) такође прескачу `banned` налог. Освежавање токена, неуспели тест везе или ново хлађење не замењују `banned` статус налога који је остао укључен.

## Прилагођене забрањене кључне речи

Додајте или уклоните кључне речи у** Подешавања → Отпорност → Забрањене кључне речи** (задржао се као глобална `customBannedSignals` поставка преко `PATCH /api/settings`). јесу** додато у** уграђена листа — никада није замена — а и поновно учитавање при чувању (и при покретању) преко `setCustomBannedSignals()`. Свака кључна реч је ограничена на 200 знакова; не постоји ограничење дужине низа.

**⚠ Лажно позитиван ризик — изаберите одређене фразе.** Детекција је сирово подударање подниза на целом телу одговора, а подударање јесте** трајна** (1-годишње хлађење, ручни опоравак). Широка кључна реч може забранити савршено здраву везу:

- **Лоше:** `quota`, `limit`, `error`, `denied` — се појављују у многим пролазним грешкама.
- **добро:** пуне забране реченице, нпр. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Преферирајте најдужу недвосмислену фразу коју провајдер враћа на стварну забрану. Када сте у недоумици, прво погледајте `lastError` везе, а затим додајте тачан текст.

## Опоравак означене везе

Терминална `banned` / `deactivated` стања** никада аутоматски опоравак** (они су искључени из проактивног опоравка тицк — само `unavailable` хлађења се опорављају сами). Оператер мора да их експлицитно обрише:

1. **Поново тестирајте везу** — контролну таблу** Тест** акција (`POST /api/providers/{id}/test`); успешна сонда ресетује `testStatus` на `active` и брише поља грешке.
2. **Поново потврдите / уредите акредитиве** — за OAuth провајдере, пријавите се поново; за добављаче АПИ кључева, сачувајте нови кључ. Провајдер create/import руте поставља `isActive = true`. Само освежавање токена не брише налог који је остављен укључен.
3. **Поново омогућите везу** — ако аутоматски онемогућите сет `isActive = false` (опсег `all` или `subscription` за OAuth/cookie/session везу), поново га укључите након што поправите налог. Ако је налог остављен укључен, искључите га и поново укључите. У сваком случају, следећи периодични тест акредитива може да обрише статус, осим на Kimi налозима за кодирање, чија одбијања ниједан тест везе не брише.

Не постоји одвојено дугме „обриши заставу забране“ — опоравак се поново тестира, поново потврђује или поново омогућава, што одговара општем правилу терминалног стања у [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Изолација пробе (тестирање свих модела)

**Неуспех који потиче од пробе** (диспечирања за тестирање свих модела / проверу исправности извршена
унутар `runAsProbe`) никада не уклања везу из скупа (#9817): он се
**бележи ради видљивости** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), али прескаче **сваку** измену усмеравања — периоде чекања, терминални
статус (`banned` / `deactivated` / `credits_exhausted`), блокаде по моделу,
прекидач кола провајдера, петоминутни кеш квоте, освежавање OAuth токена
и аутоматско онемогућавање. Само неуспех на путањи стварног захтева доводи до деактивације. Забележена
грешка чини означени налог видљивим на контролној табли док он наставља да
опслужује саобраћај.

Јединствена тачка одлучивања је `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), коју проверава **свако** место које би могло
да измени стање усмеравања услед неуспеха који потиче од пробе:

- `markAccountUnavailable` (`auth.ts`) — само бележење (`lastError` сирови текст,
  `lastErrorType`, `errorCode`, `lastErrorAt`; намерно **без**
  `backoffLevel`, који би покренуо аутоматско опадање током избора и обрисао
  запис)
- `maybeAutoDisableBannedAccount` — без аутоматског онемогућавања
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (само бележење,
  без терминалног `credits_exhausted`), GEO_BLOCKED (без искључења од 24 часа),
  MODEL_NOT_FOUND (без `lockModel`), codex 429 пребацивање услед ротације налога
  (без `markCodexScopeRateLimited`, без чувања `rate_limited_until`, без
  брисања афинитета сесије), `persistCodexQuotaState` (без уписа стања квоте,
  без поништавања кеша), `recordKeyHealthStatus` (ротатор исправности кључева
  остаје нетакнут)
- Освежавање OAuth-а — и проактивно освежавање у бази извршиоца
  (`base.ts` `execute()`, без трошења ротације токена за освежавање) и
  реактивна путања 401/403 у `chatCore` (без `expired` деактивације)
- `chat.ts` — прекидач кола провајдера и петоминутни кеш квоте
  (`markAccountExhaustedFrom429`) никада се не деградирају

Забележена грешка чини означени налог видљивим на контролној табли
док он наставља да опслужује саобраћај. Напомена: запис пробе чува **сирови**
(нескраћени) текст грешке, за разлику од скраћивања путем `slice(0,100)` на стварној путањи.

Оператери који користе тестирање свих као алатку за одржавање могу да врате претходно
понашање (проба се рачуна као стварно генерисање) на један од следећих начина:

- подешавањем `probeCanDisable` (`POST /api/settings` са
  `{"probeCanDisable": true}`, или директном изменом `key_value` у бази података), или
- заставицом функције **`PROBE_CAN_DISABLE=true`** (замена преко окружења или базе података; има предност над
  подешавањем).

Безбедно подразумевано понашање: ако провера заставице или подешавања изазове грешку, изолација остаје УКЉУЧЕНА.

## Изворне датотеке

| Област                                               | Датотека                                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Табеле сигнала + подударање                          | `open-sse/services/accountFallback.ts`                                                                        |
| Терминализација / перзистенција                      | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Опсег аутоматског онемогућавања                      | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Уграђена класификација                               | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Искључење опоравка терминалног стања                 | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Учитавање прилагођених кључних речи током извршавања | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Кориснички интерфејс подешавања                      | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
