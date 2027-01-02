# Compliance & Audit (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Источник истины:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute записывает административные действия, события аутентификации, изменения жизненного цикла учетных данных поставщика и вызовы инструментов MCP в таблицы аудита на базе SQLite. На этой странице рассказывается о том, что регистрируется, где оно хранится, как долго оно хранится, как ключи API могут отказаться от этого и как запрашивать данные.

Реализация находится в `src/lib/compliance/index.ts` (T-43 — «Контроль соответствия») и `src/lib/compliance/providerAudit.ts`. Записи аудита никогда не выбрасывают: при любом сбое вызов молча проглатывается, поэтому ведение журнала аудита не может нарушить основной поток запросов.

## Что регистрируется

### Мероприятия по административному аудиту (`audit_log`)

Каждый вызов `logAuditEvent({ action, actor, target, details, ... })` создает одну строку. Строки действий следуют шаблону `domain.verb` (или `domain.verb.outcome`). Подтвержденные типы действий в дереве включают:

| Действие                             | Источник                                                            |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Каждая запись захватывает `action`, `actor` (по умолчанию `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` и `timestamp`. Чувствительные ключи (`apiKey`, `accessToken`, `refreshToken`, `password`, все, что соответствует `*token`/`*secret`/`*apikey` и т. д.) рекурсивно редактируются до `"[redacted]"` перед записью строки.

Строки `api_key.auth.touch` записывают успешные метаданные API-ключа и операции обнаружения (GET/HEAD), которые никогда не попадают в журнал запросов: какой ключ, когда и нормализованный путь объединены и ограничены 1000 строками. Ключи с `noLog` и ключом среды пропускаются. Адрес IP и пользовательский агент вызывающего абонента добавляются только в том случае, если флаг функции `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` включен (по умолчанию отключен).

### Вызов инструмента MCP (`mcp_tool_audit`)

Каждый вызов инструмента MCP записывает строку через `open-sse/mcp-server/audit.ts`. Схема (из `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Столбец          | Примечания                                      |
| ---------------- | ----------------------------------------------- |
| `id`             | автоинкремент                                   |
| `tool_name`      | идентификатор инструмента MCP                   |
| `input_hash`     | sha256 ввода (полезная нагрузка не сохраняется) |
| `output_summary` | краткое, усеченное резюме                       |
| `duration_ms`    | время на стене                                  |
| `api_key_id`     | вызывающий абонент (обнуляемый)                 |
| `success`        | `1` / `0`                                       |
| `error_code`     | код ошибки терминала при сбое                   |
| `created_at`     | временная метка ISO                             |

### Журналы запросов/использования

Это оперативная телеметрия (не строго административный аудит), но они используют один и тот же конвейер хранения:

- `usage_history` — свертка использования по каждому запросу
- `call_logs` — полный журнал каждого запроса (с учетом ограничений по строкам, см. ниже)
- журнал трафика прокси-сервера `proxy_logs` — (с учетом ограничений по строкам)
- `request_detail_logs` — устаревший подробный журнал запросов (все еще удален, если присутствует)

## Схема хранилища

`audit_log` создаётся отложенно функцией `ensureAuditLogSchema()` при первом использовании:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Индексы создаются для `timestamp`, `action`, `actor`, `resource_type`,
`status` и `request_id`. Отсутствующие столбцы в устаревших БД добавляются
по мере необходимости с помощью `ALTER TABLE`.

## Хранение и очистка

Элементы управления средой для хранения журналов и ограничений по строкам:

| Конверт вар                 | По умолчанию | Применяется к                                    |
| --------------------------- | ------------ | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`          | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`          | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`     | Накладка на ряд для `call_logs`                  |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`     | Накладка на ряд для `proxy_logs`                 |

При запуске и запланированной очистке истории использования используется `retention.usageHistory`, который при необходимости расширяется для покрытия активных окон ограничения использования. Если этап запуска не может прочитать эту политику, он пропускает удаление истории использования.

`cleanupExpiredLogs()` запускает этап хранения. Он запланирован после запуска сервера из `src/instrumentation-node.ts` без ожидания, поэтому запуск не ждет, пока будет собран и удален большой невыполненный журнал `usage_history`. Этот проход выполняется в фоновом режиме один UTC день на каждый оператор и дает результаты между днями (сведение и удаление каждого дня по-прежнему выполняются синхронно на SQLite), а запланированный этап хранения сериализуется за ним, а не перекрывается. При каждом запуске регистрируется событие аудита `compliance.cleanup` с количеством удалений для каждой таблицы, а при проходе истории использования регистрируется одна строка прогресса за каждый удаленный день. Обрезка журнала прокси выполняется пакетно (`BATCH_SIZE = 5000`), чтобы избежать длительных блокировок записи. Строки `call_logs` с истекшим сроком действия и строки, превышающие ограничение `call_logs` удаляются по 500 за раз. После каждого из этих пакетов проход переходит в цикл событий, поэтому запросы обслуживаются между ними.

Ручная очистка истории запросов не связана с хранением. Страница «Журналы запросов» вызывает `POST /api/settings/purge-request-history`, который удаляет `call_logs`, устаревший `request_detail_logs` и артефакты локальных запросов под `${DATA_DIR}/call_logs/`.

Значения по умолчанию определены в `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Отказ от участия в `noLog` (для каждого ключа API )

Ключи API могут быть помечены, чтобы трафик их нисходящих вызовов не регистрировался. Флаг находится в таблице `api_keys` (`no_log INTEGER DEFAULT 0`) и отражается в наборе в памяти для поиска по «горячему» пути.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Помощники (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — переключить запись в памяти
- `isNoLog(apiKeyId)` — проверен на пути запроса; возвращается к 30-секундному кэшированному чтению из `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, через запятую) — предварительно загруженный в память при загрузке; полезно, когда вы не можете напрямую переключить столбец

События административного аудита (вход в систему, смена провайдера, вызовы инструментов MCP и т. д.)** нет** Затрагивается `noLog` — отключена регистрация трафика только для каждого запроса.

### Отказ от участия по запросу (`x-omniroute-no-log`)

Клиент может отключить сохранение полезной нагрузки для одного запроса вывода без создания специального ключа. Отправьте `x-omniroute-no-log: true` по запросу (также принимаются `1` и `yes`, без учета регистра). Это применимо к каждому маршруту семейства чатов, который проходит через обработчик чата: Завершения чата, Ответы, Сообщения, Завершения и путь, совместимый с Gemini. Строка журнала вызовов по-прежнему записывается с указанием временной метки, модели, поставщика, статуса, продолжительности и количества токенов, но `request_body`, `response_body`, сводки запросов и артефакты конвейера опускаются.

Заголовок — это ORed с флагом ключа: ключ без регистрации остается без регистрации независимо от заголовка, и заголовок не может повторно включить ведение журнала для ключа без регистрации. Заголовок удаляется перед пересылкой запроса вверх по течению.

Этот заголовок делает** нет** отключите извлечение памяти или семантический кеш. Отправьте вместе с ним `x-omniroute-no-memory: true` и `x-omniroute-no-cache: true` если запрос также не должен сохранять контент в этих подсистемах.

## REST API

| Конечная точка              | Метод | Описание                                                             | Авторизация |
| --------------------------- | ----- | -------------------------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | Записи административного аудита с разбивкой по страницам и фильтрами | управление  |
| `/api/mcp/audit`            | `GET` | Записи аудита инструмента MCP с разбивкой на страницы                | (открытое)  |
| `/api/mcp/audit/stats`      | `GET` | Совокупная статистика аудита MCP                                     | (открытое)  |

Конечная точка экспорта CSV сегодня не поставляется. Экспортируйте — с панели мониторинга или напрямую обращайтесь к базе данных SQLite.

### Запрос `/api/compliance/audit-log`

Поддерживаемые параметры запроса (все необязательные, все используют сопоставление `LIKE %value%` для текстовых фильтров):

- `action`, `actor`, `target`, `resourceType` (или `resource_type`), `status`, `requestId` (или `request_id`)
- `from` / `since`, `to` / `until` — ISO временные метки или только дата (`YYYY-MM-DD`). Сама дата начинается в полночь UTC в `from` / `since` и включает в себя весь день в UTC, в `to` / `until`
- `limit` (по умолчанию `50`, мин `1`, макс `500`)
- `offset` (по умолчанию `0`, максимум `10_000`)

Ответом является массив JSON. Метаданные нумерации страниц возвращаются в заголовках: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Панель управления

Данные аудита доступны в панели управления по адресу **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Страница содержит две вкладки:

- **Соответствие требованиям** (`ComplianceTab.tsx`) — события аудита администраторов из
  `/api/compliance/audit-log`. Фильтрация по типу события, уровню серьёзности (info / warning
  / critical, определяется на основе действия и статуса) и диапазону дат. Уровень серьёзности
  вычисляется на стороне клиента на основе строк действия и статуса.
- **MCP** (`McpAuditTab.tsx`) — аудит инструментов MCP из `/api/mcp/audit` с
  фильтрами по имени инструмента и успешному/неуспешному выполнению.

На обеих вкладках используется пагинация с размером страницы `50` (соответствие требованиям) и `25` (MCP).

## Вспомогательные функции для учётных данных провайдеров

`src/lib/compliance/providerAudit.ts` предоставляет вспомогательные функции формирования данных, используемые
маршрутами управления провайдерами при создании событий, связанных с учётными данными:

- `summarizeProviderConnectionForAudit(connection)` — удаляет `apiKey`,
  `accessToken`, `refreshToken`, `idToken` и
  `providerSpecificData.consoleApiKey` перед записью снимка подключения в
  `details`.
- `getProviderAuditTarget(connection)` — формирует стабильную строку
  `"<provider>:<name|id>"` для поля `target`.
- `extractProviderWarnings(...payloads)` — сканирует ответы провайдеров на наличие
  предупреждений о политиках/безопасности (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) и
  возвращает до 5 совпадений, каждое из которых сокращается до 400 символов.

## Рекомендации

- Помечайте API-ключи, используемые для обработки персональных данных (юридических, медицинских и т. д.), с помощью `noLog: true`.
- Настройте `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` в соответствии с вашей
  политикой хранения данных. Значения по умолчанию в 7 дней являются консервативными.
- Экспортируйте таблицу аудита за пределы платформы (`sqlite3 dump`) с периодичностью,
  требуемой вашей программой соответствия требованиям, — встроенная архивация отсутствует.
- Отслеживайте количество событий `auth.login.failed` и `auth.login.locked` для обнаружения
  атак методом перебора.
- При добавлении новых административных эндпоинтов вызывайте `logAuditEvent({ ... })`, используя стабильную
  строку действия `domain.verb.outcome`, и передавайте контекст запроса через
  `getAuditRequestContext(request)`, чтобы IP-адрес и `requestId` фиксировались
  автоматически.

## См. также

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — маскирование PII, инъекции промптов
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — каталог инструментов MCP и области доступа
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — полный справочник переменных окружения
- Исходный код: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
