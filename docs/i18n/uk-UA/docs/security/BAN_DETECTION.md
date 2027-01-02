# Account-Ban / Banned-Keyword Detection (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute сканує відповіді на помилки висхідного каналу на предмет сигналів, які вказують на постачальника** обліковий запис назавжди мертвий** (призупинено/дезактивовано/заборонено ToS) і, коли збігається, переміщує це з’єднання в** стан терміналу `banned`** тому він більше не вибирається для запитів. Це те, що** Налаштування → Resilience → Заборонені ключові слова** конфігурації картки налаштувань («Додаткові ключові слова, які активують виявлення постійної заборони облікового запису. Вбудовані ключові слова застосовуються завжди.»).

На цій сторінці описано вбудований список, потік виявлення, його область, як безпечно додати власні ключові слова та як відновити позначене з’єднання. Сам термінальний стан є частиною моделі стійкості — див. [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Кінцеві стани»).

**Джерело правди:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), плюс `open-sse/services/errorClassifier.ts` для нетермінального класу перевірки (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) і для гілки 403, яка його використовує.

## Вбудовані ключові слова

Ці 7 підрядків завжди застосовуються (незалежно від регістру), незалежно від будь-якого спеціального списку:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Цей список змінюється, оскільки постачальники змінюють формулювання заборони. Достовірною копією є `ACCOUNT_DEACTIVATED_SIGNALS` в `open-sse/services/accountFallback.ts`; розглядати блок вище як знімок.

### Не заборона: запити на перевірку за допомогою оператора

`verify your account to continue`** колись був** у списку вище. Це не сигнал заборони, і тепер він міститься в `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, який класифікується як відновлюваний `PROJECT_ROUTE_ERROR` а не завершує з’єднання.

Google Cloud Code / Antigravity повертає його як `403 VALIDATION_REQUIRED`. Це так** тимчасові та пожежі на здорових, повністю квотованих облікових записах** — виміряно під час живого розгортання (2026-09-25, `proxy_logs`): одне з’єднання Antigravity повернуло 33 з цих 403 протягом 10 хвилин і залишилося `active`, тоді як однорідне з’єднання, яке утримувало 100% своєї квоти на всі 17 вікон, було назавжди заборонено** неодружений** один. Єдина різниця полягала в тому, яка спроба була подана.

Ця різниця має значення, оскільки термінальний збіг — це `permanent: true` (1 рік відновлення, без автоматичного відновлення), тоді як оператор очищає підказку перевірки в браузері. Зберігання фрази в списку заборони також зробило відновлювану гілку хмарного коду 403 у `classifyProviderError` недоступною для цього формулювання, оскільки `accountDeactivated` оцінюється спочатку —, тому відновлення маршруту проекту, додане для Gemini Code Assist у [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) та [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ніколи не могло запуститися.

Три поруч,** окремо** таблиці сигналів _не_ є частиною виявлення заборонених ключових слів:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota виснажено (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → термінал `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** нетермінальний** ; оновлення маркера може відновитися.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** нетермінальний** ; оператор повинен повторно підтвердити обліковий запис вище за течією. Живе в `open-sse/services/errorClassifier.ts` (інші двоє живуть у `accountFallback.ts`). Дивіться розділ вище.

Примітка: загальні перехідні фрази, такі як**`rate limit`** / `429` обробляються шляхом обмеження швидкості / відновлення підключення** ні** сигнали заборони.

## Потік виявлення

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

- Збіг - це a** підрядок без урахування регістру** пошук відповіді** тіло** (`isAccountDeactivated`, `accountFallback.ts`).
- А** вбудований** ключове слово зараховується лише словами постачальника. Сторінка HTML надходить з проксі або CDN перед провайдером, тому це не вирок. Ключове слово, яке помилка повторюється лише між лапками (`Unknown value: '...'`), також не є одним.** Custom** ключові слова не мають винятків.
- Постійна терміналізація `banned` спрацьовує на тілі із забороненим сигналом у будь-якому статусі HTTP** крім 408, 429 і 5хх** (перехідний статус, який містить лише фразу заборони, не є забороною), через `markAccountUnavailable` → `checkFallbackError`. Чим вужчий**`deactivated`** мітка записується вбудованим шляхом `chatCore.ts`**HTTP 401 / 403** (класифікується через `classifyProviderError` → `ACCOUNT_DEACTIVATED`), коли підключення не має запасних ключів API і налаштування вище вимикає його. Якщо налаштування вимкнено або виходить за його межі, цей шлях записує `banned` і залишає `isActive` таким, яким він є. Зауважте, що шлях `markAccountUnavailable()` записує _різний_ статус терміналу —**`expired`** — для того самого сигналу `ACCOUNT_DEACTIVATED` (через `resolveTerminalConnectionStatus`), тому одна й та сама заборона може з’явитися як `deactivated` або `expired` залежно від того, який шлях обробив відповідь. (У старішому коментарі до коду сказано «коли тіло 401 містить ці рядки» —, що занижує поточну поведінку.)
- З’єднання `banned` виключається з вибору скрізь, де фільтруються статуси терміналів (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Область —, які постачальники скануються

**Всі провайдери.** Перевірка виконується в загальному конвеєрі обробки помилок, у якому кожен невдалий висхідний запит проходить через —.** ні** приєднані до скребків OAuth/subscription. Результуючий кінцевий стан - пер** підключення** , а не для кожного постачальника.

Тим не менш, вбудовані _рядки_ орієнтовані на постачальників subscription/OAuth із реальним ризиком заборони (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Постачальник API-ключа відключить детектор, лише якщо його тіло помилки буквально містить один із підрядків.

`autoDisableBannedScope` (`all` | `subscription`, за замовчуванням `all`) контролює, чи збіг також перевертає `isActive=false`. `subscription` означає місця в стилі входу (платні підписки та безкоштовні облікові записи, включаючи веб-сеанси файлів cookie). Він усе ще записує `testStatus=banned` для передплачених ключів API, але залишає їх у пулі маршрутизації. Надійна конструкція є заміною для кожного постачальника та кожного облікового запису; глобальний перелік є першим розрізом.

Якщо `autoDisableBannedAccounts` вимкнено (за замовчуванням) або поза межами, відхилений обліковий запис зберігає `isActive=true`. Він все ще не отримує трафіку, тому що лише статус `banned` виключає його з вибору, а періодична перевірка облікових даних пропускає його: проходження перевірки облікових даних не доводить, що вихідний канал скасував відмову. Фонові завдання, які самостійно викликають висхідний канал (синхронізація моделі, перевірка працездатності моделі, запити квоти та пробудження, скидання кредитів, щоденна реєстрація), також пропускають обліковий запис `banned`. Оновлення маркера, невдала перевірка з’єднання або нове відновлення не замінюють статус `banned` облікового запису, який залишився ввімкненим.

## Спеціальні заборонені ключові слова

Додайте або видаліть ключові слова** Налаштування → Стійкість → Заборонені ключові слова** (зберігається як глобальне налаштування `customBannedSignals` через `PATCH /api/settings`). Вони є** додано до** вбудований список — ніколи не є заміною — і гаряче перезавантаження під час збереження (і під час запуску) через `setCustomBannedSignals()`. Кожне ключове слово обмежене 200 символами; немає обмежень на довжину масиву.

**⚠ Ризик помилкового позитивного результату — виберіть конкретні фрази.** Виявлення — це необроблений збіг підрядка з усім тілом відповіді, а збіг — це** постійний** (1 рік відновлення, ручне відновлення). Широке ключове слово може заборонити абсолютно здорове з’єднання:

- **погано:** `quota`, `limit`, `error`, `denied` — з’являються у багатьох тимчасових помилках.
- **Добре:** речення повної заборони, наприклад, `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Віддайте перевагу найдовшій однозначній фразі, яку провайдер повертає на реальний бан. Якщо сумніваєтеся, спочатку перегляньте `lastError` підключення, а потім додайте точне формулювання.

## Відновлення позначеного з'єднання

Стани терміналу `banned` / `deactivated`** ніколи не відновлювати автоматично** (вони виключені з галочки проактивного відновлення — лише час відновлення `unavailable` відновлюється самостійно). Оператор повинен очистити їх явно:

1. **Перевірте підключення ще раз** — інформаційну панель** Тест** дія (`POST /api/providers/{id}/test`); успішний тест скидає `testStatus` до `active` і очищає поля помилок.
2. **Повторна автентифікація / редагування облікових даних** — для провайдерів OAuth, увійдіть знову; для постачальників ключів API збережіть новий ключ. Постачальник create/import маршрутів набір `isActive = true`. Лише оновлення маркера не очищає обліковий запис, який залишився ввімкненим.
3. **Знову ввімкніть підключення** — якщо автоматичне вимкнення встановлено `isActive = false` (область `all` або `subscription` для з’єднання OAuth/cookie/session ), увімкніть його знову після виправлення облікового запису. Якщо обліковий запис залишився ввімкненим, вимкніть його та знову ввімкніть. У будь-якому випадку наступний періодичний тест облікових даних може очистити статус, за винятком облікових записів Kimi Coding, чиї відмови не очищаються жодним тестом з’єднання.

Немає окремої кнопки «очистити прапор заборони», відновлення — — це повторна перевірка, повторна автентифікація або повторна активація, що відповідає загальному правилу стану терміналу в [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Ізоляція перевірок (тестування всіх моделей)

**Помилка, що виникла під час перевірки** (диспетчеризація тестування всіх
моделей / перевірки працездатності, виконана всередині `runAsProbe`), ніколи
не вилучає підключення з пулу (#9817): вона **записується для видимості**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), але пропускає
**кожну** зміну маршрутизації — періоди очікування, термінальний стан
(`banned` / `deactivated` / `credits_exhausted`), блокування для окремих моделей,
автоматичний вимикач провайдера, 5-хвилинний кеш квоти, оновлення токена OAuth
та автоматичне вимкнення. Деактивацію спричиняє лише помилка на шляху реального
запиту. Записана помилка робить позначений обліковий запис видимим на
інформаційній панелі, водночас він продовжує обслуговувати трафік.

Єдиною точкою ухвалення рішення є `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), яку перевіряє **кожне** місце, здатне
змінити стан маршрутизації через помилку, що виникла під час перевірки:

- `markAccountUnavailable` (`auth.ts`) — лише запис (`lastError` із
  необробленим текстом, `lastErrorType`, `errorCode`, `lastErrorAt`; навмисно
  **без** `backoffLevel`, який активував би автоматичне зменшення під час
  вибору та стер запис)
- `maybeAutoDisableBannedAccount` — без автоматичного вимкнення
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (лише запис,
  без термінального стану `credits_exhausted`), GEO_BLOCKED (без виключення
  на 24 години), MODEL_NOT_FOUND (без `lockModel`), перемикання на інший
  обліковий запис Codex у разі 429 (без `markCodexScopeRateLimited`, без
  збереженого `rate_limited_until`, без очищення прив’язки сеансу),
  `persistCodexQuotaState` (без запису стану квоти, без інвалідації кешу),
  `recordKeyHealthStatus` (ротатор стану ключів залишається без змін)
- Оновлення OAuth — як проактивне оновлення в базовому виконавці
  (`base.ts` `execute()`, без використання ротації токена оновлення), так і
  реактивний шлях 401/403 у `chatCore` (без деактивації `expired`)
- `chat.ts` — автоматичний вимикач провайдера та 5-хвилинний кеш квоти
  (`markAccountExhaustedFrom429`) ніколи не погіршуються

Записана помилка робить позначений обліковий запис видимим на інформаційній
панелі, водночас він продовжує обслуговувати трафік. Примітка: запис перевірки
зберігає **необроблений** (необрізаний) текст помилки, на відміну від обрізання
`slice(0,100)` на шляху реального запиту.

Оператори, які використовують тестування всіх моделей як інструмент технічного
обслуговування, можуть відновити попередню поведінку (перевірка вважається
реальною генерацією) одним із таких способів:

- налаштування `probeCanDisable` (`POST /api/settings` із
  `{"probeCanDisable": true}` або безпосереднє редагування `key_value` у БД), або
- прапорець функції **`PROBE_CAN_DISABLE=true`** (перевизначення через середовище
  або БД; має пріоритет над налаштуванням).

Відмовостійка поведінка: якщо отримання прапорця або налаштувань завершується
помилкою, ізоляція залишається ВВІМКНЕНОЮ.

## Вихідні файли

| Аспект                                                      | Файл                                                                                                          |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Таблиці сигналів + зіставлення                              | `open-sse/services/accountFallback.ts`                                                                        |
| Терміналізація / збереження                                 | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Область автоматичного вимкнення                             | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Вбудована класифікація                                      | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Виключення відновлення термінального стану                  | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Завантаження користувацьких ключових слів під час виконання | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Інтерфейс налаштувань                                       | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
