# Account-Ban / Banned-Keyword Detection (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute сканирует ответы об ошибках восходящего потока на предмет сигналов, указывающих на провайдера.** аккаунт навсегда мертв** (приостановлено/деактивировано/запрещено ToS) и при совпадении перемещает это соединение в** состояние терминала `banned`** поэтому он больше не выбирается для запросов. Это то, что** Настройки → Устойчивость → Запрещенные ключевые слова** настраивает карту настроек («Дополнительные ключевые слова, которые вызывают обнаружение постоянной блокировки учетной записи. Всегда применяются встроенные ключевые слова».).

На этой странице описаны встроенный список, поток обнаружения, его область действия, способы безопасного добавления пользовательских ключевых слов и способы восстановления помеченного соединения. Терминальное состояние само по себе является частью модели устойчивости — см. [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Терминальные состояния»).

**Источник истины:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`) плюс `open-sse/services/errorClassifier.ts` для класса нетерминальной проверки (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) и для ветки 403, которая его использует.

## Встроенные ключевые слова

Эти 7 подстрок применяются всегда (без учета регистра), независимо от любого пользовательского списка:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Этот список развивается по мере того, как поставщики услуг меняют формулировку запрета. Полномочной копией является `ACCOUNT_DEACTIVATED_SIGNALS` в `open-sse/services/accountFallback.ts`; рассматривайте блок выше как снимок.

### Не бан: подсказки для проверки, выполняемые оператором

`verify your account to continue`** раньше был** в списке выше. Это не сигнал запрета, и теперь он находится в `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, который классифицируется как восстанавливаемый `PROJECT_ROUTE_ERROR` а не завершает соединение.

Google Cloud Code/ Antigravity возвращает его как `403 VALIDATION_REQUIRED`. Это** временный и срабатывает на исправных, полностью квотированных аккаунтах** — измерено при реальном развертывании (25 сентября 2026 г., `proxy_logs`): одно соединение Antigravity вернуло 33 из этих 403 в течение 10 минут и осталось `active`, в то время как родственное соединение, удерживающее 100 % своей квоты во всех 17 окнах, было навсегда заблокировано** одинокий** один. Единственная разница заключалась в том, какая попытка была удовлетворена.

Это различие имеет значение, поскольку совпадение терминала — это `permanent: true` (время восстановления составляет 1 год, автоматическое восстановление никогда не происходит), тогда как оператор удаляет запрос на проверку в браузере. Сохранение этой фразы в списке запретов также сделало восстанавливаемую ветку облачного кода 403 в `classifyProviderError` недоступной для этой формулировки, поскольку `accountDeactivated` оценивается первым —, поэтому восстановление маршрута проекта, добавленное для Gemini Code Assist в [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) и [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) никогда не может быть запущено.

Три смежных,** отдельный** Таблицы сигналов _не_ являются частью обнаружения запрещенных ключевых слов:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota исчерпан (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → терминал `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** нетерминальный** ; обновление токена может восстановиться.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** нетерминальный** ; оператор должен повторно подтвердить учетную запись вверх по течению. Живет в `open-sse/services/errorClassifier.ts` (двое других живут в `accountFallback.ts`). См. раздел выше.

Примечание: распространенные переходные фразы, такие как**`rate limit`** / `429` обрабатываются путем ограничения скорости/перезарядки соединения и** нет** запрещающие сигналы.

## Процесс обнаружения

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

- Матч представляет собой** подстрока без учета регистра** поиск по ответу** тело** (`isAccountDeactivated`, `accountFallback.ts`).
- А** встроенный** Ключевое слово учитывается только словами провайдера. Страница HTML исходит от прокси-сервера или CDN перед провайдером, поэтому это не приговор. Ключевое слово, ошибка которого повторяется только между кавычками (`Unknown value: '...'`), также не является таковым.** Обычай** ключевые слова не имеют ни одного исключения.
- Постоянная терминализация `banned` срабатывает на теле запрещенного сигнала при любом статусе HTTP** кроме 408, 429 и 5xx** (временный статус, который цитирует только фразу запрета, не является баном), через `markAccountUnavailable` → `checkFallbackError`. Чем уже**`deactivated`** метка записывается встроенным путем `chatCore.ts` на**HTTP 401 / 403** (классифицируется через `classifyProviderError` → `ACCOUNT_DEACTIVATED`), когда в соединении нет запасных ключей API и указанная выше настройка отключает его. Если этот параметр отключен или находится вне его области действия, этот путь записывает `banned` и оставляет `isActive` как есть. Обратите внимание, что путь `markAccountUnavailable()` записывает _различный_ статус терминала —**`expired`** — для того же сигнала `ACCOUNT_DEACTIVATED` (через `resolveTerminalConnectionStatus`), поэтому один и тот же запрет может появиться как у `deactivated` так и `expired` в зависимости от того, какой путь обработал ответ. (В более старом комментарии к коду говорится: «Когда тело ошибки 401 содержит эти строки», — это преуменьшает текущее поведение.)
- Соединение `banned` исключается из выбора везде, где фильтруются статусы терминалов (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Область — какие провайдеры сканируются

**Все провайдеры.** Проверка выполняется в общем конвейере обработки ошибок: каждый неудачный восходящий запрос проходит через —.** нет** закрыто для скребков OAuth/subscription. Результирующее состояние терминала соответствует** связь** , а не для каждого провайдера.

Тем не менее, встроенные _strings_ ориентированы на провайдеров subscription/OAuth с реальным риском бана (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Поставщик API-ключа отключит детектор только в том случае, если его тело ошибки буквально содержит одну из подстрок.

`autoDisableBannedScope` (`all` | `subscription`, default `all`) контролирует, будет ли совпадение также переворачивать `isActive=false`. `subscription` означает места для входа в систему (платные подписки и бесплатные учетные записи, включая сеансы веб-куки). Он по-прежнему записывает `testStatus=banned` для предоплаченных ключей API, но оставляет их в пуле маршрутизации. Надежная конструкция предусматривает переопределение для каждого провайдера и для каждой учетной записи; глобальное перечисление — это первый разрез.

Если `autoDisableBannedAccounts` отключена (по умолчанию) или находится вне области действия, отклоненная учетная запись сохраняет `isActive=true`. Он по-прежнему не получает трафика, поскольку сам по себе статус `banned` исключает его из выбора, а периодическая проверка работоспособности учетных данных пропускает его: прохождение проверки учетных данных не доказывает, что восходящий поток отменил отказ. Фоновые задания, которые самостоятельно вызывают восходящий поток (синхронизация модели, проверка работоспособности модели, запросы квот и пробуждение, сброс кредитов, ежедневная регистрация), также пропускают учетную запись `banned`. Обновление токена, неудачная проверка соединения или новое время восстановления не заменяют статус `banned` учетной записи, которая осталась включенной.

## Пользовательские запрещенные ключевые слова

Добавьте или удалите ключевые слова в** Настройки → Устойчивость → Запрещенные ключевые слова** (сохраняется как глобальная настройка `customBannedSignals` через `PATCH /api/settings`). Они есть** добавлено в** встроенный список — никогда не заменяет — и не выполняет горячую перезагрузку при сохранении (и при запуске) через `setCustomBannedSignals()`. Каждое ключевое слово ограничено 200 символами; ограничения на длину массива нет.

**⚠ Риск ложноположительного результата — Выберите конкретные фразы.** Обнаружение — это необработанное совпадение подстроки во всем теле ответа.** постоянный** (время восстановления 1 год, восстановление вручную). Широкое ключевое слово может запретить совершенно здоровое соединение:

- **Плохой:** `quota`, `limit`, `error`, `denied` — появляются во многих временных ошибках.
- **Хороший:** полные предложения о запрете, например, `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Отдавайте предпочтение самой длинной однозначной фразе, которую провайдер возвращает при реальном бане. Если у вас есть сомнения, сначала посмотрите `lastError` соединения, а затем добавьте точную формулировку.

## Восстановление помеченного соединения

Состояния терминала `banned` / `deactivated`** никогда не выполнять автоматическое восстановление** (они исключены из галочки проактивного восстановления — только время восстановления `unavailable` восстанавливается самостоятельно). Оператор должен очистить их явно:

1. **Повторно проверьте соединение** — приборная панель** Тест** действие (`POST /api/providers/{id}/test`); успешная проверка сбрасывает `testStatus` на `active` и очищает поля ошибок.
2. **Повторная аутентификация/редактирование учетных данных** — для поставщиков OAuth, войдите еще раз; для поставщиков ключей API сохраните новый ключ. Маршруты create/import поставщика установлены `isActive = true`. Само по себе обновление токена не очищает оставшуюся учетную запись.
3. **Повторно включите соединение** — если установлено автоматическое отключение `isActive = false` (область действия `all` или `subscription` для соединения OAuth/cookie/session ), снова включите его после исправления учетной записи. Если учетная запись осталась включенной, выключите ее и снова включите. В любом случае следующая периодическая проверка учетных данных может очистить статус, за исключением учетных записей Kimi Coding, отказы которых не сбрасываются при проверке соединения.

Отдельной кнопки «сбросить флаг запрета» нет. При восстановлении — выполняется повторное тестирование, повторная аутентификация или повторное включение, что соответствует общему правилу состояния терминала в [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Изоляция проверок (массовое тестирование моделей)

**Сбой, возникший при проверке** (отправки в рамках массового тестирования
моделей / проверки работоспособности, выполняемые внутри `runAsProbe`), никогда
не удаляет подключение из пула (#9817): он **записывается для обеспечения
наблюдаемости** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), но при этом пропускаются **все** изменения маршрутизации —
периоды ожидания, терминальные состояния (`banned` / `deactivated` /
`credits_exhausted`), блокировки для отдельных моделей, автоматический
выключатель провайдера, 5-минутный кэш квоты, обновление OAuth-токена и
автоматическое отключение. Деактивацию вызывает только сбой в реальном пути
запроса. Записанная ошибка делает помеченный аккаунт видимым на панели
управления, при этом он продолжает обслуживать трафик.

Единой точкой принятия решения является `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), которая проверяется в **каждом** месте,
способном изменить состояние маршрутизации из-за сбоя, возникшего при проверке:

- `markAccountUnavailable` (`auth.ts`) — только запись (`lastError` с исходным
  текстом, `lastErrorType`, `errorCode`, `lastErrorAt`; намеренно **без**
  `backoffLevel`, который активировал бы автоматическое затухание при выборе
  и удалил запись)
- `maybeAutoDisableBannedAccount` — без автоматического отключения
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (только запись,
  без терминального состояния `credits_exhausted`), GEO_BLOCKED (без исключения
  на 24 часа), MODEL_NOT_FOUND (без `lockModel`), переключение аккаунта при
  ошибке codex 429 (без `markCodexScopeRateLimited`, без сохранения
  `rate_limited_until`, без очистки привязки сеанса), `persistCodexQuotaState`
  (без записи состояния квоты и без инвалидации кэша), `recordKeyHealthStatus`
  (механизм ротации по состоянию ключей не затрагивается)
- Обновление OAuth — как проактивное обновление в базовом классе исполнителя
  (`base.ts` `execute()`, без расходования ротации refresh-токена), так и
  реактивный путь 401/403 в `chatCore` (без деактивации `expired`)
- `chat.ts` — автоматический выключатель провайдера и 5-минутный кэш квоты
  (`markAccountExhaustedFrom429`) никогда не переводятся в ухудшенное состояние

Записанная ошибка делает помеченный аккаунт видимым на панели управления,
при этом он продолжает обслуживать трафик. Примечание: запись проверки хранит
**исходный** (необрезанный) текст ошибки, в отличие от усечения
`slice(0,100)` в реальном пути.

Операторы, использующие массовое тестирование как инструмент обслуживания,
могут восстановить историческое поведение (проверка считается реальной
генерацией) одним из следующих способов:

- настройка `probeCanDisable` (`POST /api/settings` с
  `{"probeCanDisable": true}` либо непосредственное изменение `key_value`
  в БД), или
- флаг функции **`PROBE_CAN_DISABLE=true`** (переопределение через окружение
  или БД; имеет приоритет над настройкой).

Отказобезопасность: если при получении флага или настройки возникает ошибка,
изоляция остаётся ВКЛЮЧЁННОЙ.

## Исходные файлы

| Назначение                                                  | Файл                                                                                                          |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Таблицы сигналов + сопоставление                            | `open-sse/services/accountFallback.ts`                                                                        |
| Терминализация / сохранение состояния                       | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Область автоматического отключения                          | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Встроенная классификация                                    | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Исключение восстановления терминального состояния           | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Загрузка пользовательских ключевых слов во время выполнения | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Интерфейс настроек                                          | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
