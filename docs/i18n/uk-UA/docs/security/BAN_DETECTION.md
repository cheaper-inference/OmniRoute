# Account-Ban / Banned-Keyword Detection (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute сканує відповіді з помилками від вищих за рівнем сервісів на наявність ознак, які вказують, що **обліковий запис провайдера остаточно недієздатний** (призупинений / деактивований / заблокований через порушення Умов використання), і в разі збігу переводить це підключення в **термінальний стан `banned`**, щоб воно більше не вибиралося для запитів. Саме це налаштовує картка параметрів **Security → Banned Keywords** («Додаткові ключові слова, які запускають виявлення безстрокового блокування облікового запису. Вбудовані ключові слова застосовуються завжди.»).

На цій сторінці описано вбудований список, процес виявлення, область його дії, безпечне додавання власних ключових слів і відновлення позначеного підключення. Сам термінальний стан є частиною моделі стійкості — див.
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Термінальні стани»).

**Джерело істини:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
а також `open-sse/services/errorClassifier.ts` для нетермінального класу перевірки
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) і для
гілки 403, яка його використовує.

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
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Збіг - це a** підрядок без урахування регістру** пошук відповіді** тіло** (`isAccountDeactivated`, `accountFallback.ts`).
- Постійна терміналізація `banned` спрацьовує на тілі із забороненим сигналом у будь-якому статусі HTTP** крім 408, 429 і 5хх** (перехідний статус, який містить лише фразу заборони, не є забороною), через `markAccountUnavailable` → `checkFallbackError`. Чим вужчий**`deactivated`** мітка (`isActive=false` коли підключення не має запасних ключів API ) записується вбудованим шляхом `chatCore.ts` на**HTTP 401 / 403** (класифіковано через `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Зауважте, що шлях `markAccountUnavailable()` записує _різний_ статус терміналу —**`expired`** — для того самого сигналу `ACCOUNT_DEACTIVATED` (через `resolveTerminalConnectionStatus`), тому одна й та сама заборона може з’явитися як `deactivated` або `expired` залежно від того, який шлях обробив відповідь. (У старішому коментарі до коду сказано «коли тіло 401 містить ці рядки» —, що занижує поточну поведінку.)
- З’єднання `banned` виключається з вибору скрізь, де фільтруються статуси терміналів (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Область дії — які провайдери скануються

**Усі провайдери.** Перевірка виконується в загальному конвеєрі обробки помилок,
через який проходить кожен невдалий запит до зовнішнього сервісу — вона **не**
обмежується скраперами OAuth/підписок. Отриманий термінальний стан установлюється
для кожного **підключення**, а не для кожного провайдера.

Водночас вбудовані _рядки_ орієнтовані на провайдерів підписок/OAuth із реальним
ризиком блокування (ChatGPT Web Codex, Claude Web, Codex, Muse Spark,
Antigravity). Провайдер з API-ключем активує детектор лише тоді, коли тіло його
помилки буквально містить один із підрядків.

`autoDisableBannedScope` (`all` | `subscription`, типово `all`) визначає, чи
встановлюватиметься в разі збігу також `isActive=false`. `subscription` означає
облікові місця з авторизацією через вхід (платні підписки та безкоштовні облікові
записи, включно з вебсеансами на основі cookie). Для передплачених API-ключів
стан `testStatus=banned` усе одно записується, але вони залишаються в пулі
маршрутизації. Надійним рішенням є перевизначення для кожного провайдера та
облікового запису; глобальне перелічення — це перша реалізація.

## Власні ключові слова блокування

Додавайте або видаляйте ключові слова в розділі **Безпека → Ключові слова блокування**
(вони зберігаються як глобальне налаштування `customBannedSignals` через
`PATCH /api/settings`). Вони **додаються до** вбудованого списку, а не замінюють
його, і перезавантажуються без перезапуску після збереження (а також під час
запуску) через `setCustomBannedSignals()`. Довжина кожного ключового слова
обмежена 200 символами; обмеження на довжину масиву немає.

**⚠ Ризик хибних спрацювань — вибирайте конкретні фрази.** Виявлення виконується
за допомогою простого пошуку підрядка в усьому тілі відповіді, а збіг є
**постійним** (період відновлення — 1 рік, відновлення вручну). Надто загальне
ключове слово може заблокувати цілком справне підключення:

- **Погано:** `quota`, `limit`, `error`, `denied` — трапляються в багатьох
  тимчасових помилках.
- **Добре:** повні речення про блокування, наприклад
  `your account has been suspended for`, `account permanently banned`,
  `violation of our terms`.

Надавайте перевагу найдовшій однозначній фразі, яку провайдер повертає в разі
справжнього блокування. Якщо сумніваєтеся, спочатку перегляньте `lastError`
підключення, а потім додайте точне формулювання.

## Відновлення позначеного підключення

Термінальні стани `banned` / `deactivated` **ніколи не відновлюються автоматично**
(їх виключено з циклу проактивного відновлення — самостійно відновлюються лише
стани `unavailable` після завершення періоду очікування). Оператор повинен
явно очистити їх:

1. **Повторно протестувати підключення** — дія **Тест** на інформаційній панелі
   (`POST /api/providers/{id}/test`); успішна перевірка скидає `testStatus` до
   `active` й очищає поля помилок.
2. **Повторно автентифікуватися / відредагувати облікові дані** — для
   OAuth-провайдерів повторно виконайте процес входу / оновлення; маршрути
   створення/імпорту провайдера встановлюють `isActive = true`.
3. **Повторно ввімкнути підключення** — якщо автоматичне вимкнення встановило
   `isActive = false` (область дії `all` або `subscription` для підключення
   OAuth/cookie/сеансу), увімкніть його знову після виправлення облікового
   запису.

Окремої кнопки «очистити позначку блокування» немає — відновлення виконується
через повторне тестування, повторну автентифікацію або повторне ввімкнення
відповідно до загального правила термінальних станів у
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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
