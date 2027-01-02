# Compliance & Audit (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Джерело правди:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute записує адміністративні дії, події автентифікації, зміни життєвого циклу облікових даних постачальника та виклики інструменту MCP до таблиць аудиту, що підтримуються SQLite. На цій сторінці описано, що реєструється, де живе, як довго зберігається, як можна відмовитися від ключів API і як запитувати дані.

Реалізація існує в `src/lib/compliance/index.ts` (T-43 — "Контроль відповідності") і `src/lib/compliance/providerAudit.ts`. Записи аудиту ніколи не викидаються: у разі будь-якої помилки виклик мовчки проковтується, тому журнал аудиту не може порушити основний потік запитів.

## Що реєструється

### Події адміністративного аудиту (`audit_log`)

Кожен виклик `logAuditEvent({ action, actor, target, details, ... })` створює один рядок. Рядки дій відповідають шаблону `domain.verb` (або `domain.verb.outcome`). Підтверджені типи дій у дереві включають:

| Дія                                  | Джерело                                                             |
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

Кожен запис фіксує `action`, `actor` (за замовчуванням `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` і `timestamp`. Чутливі ключі (`apiKey`, `accessToken`, `refreshToken`, `password`, будь-що, що відповідає `*token`/`*secret`/`*apikey` тощо) рекурсивно редагуються до `"[redacted]"` перед записом рядка.

Рядки `api_key.auth.touch` записують успішні метадані ключа API та зчитування виявлення (GET/HEAD), які ніколи не досягають журналу запитів: який ключ, коли та нормалізований шлях, об’єднані та обмежені 1000 рядками. Ключі з `noLog` і ключ середовища пропускаються. IP адреса абонента та агент користувача додаються лише тоді, коли прапор функції `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` увімкнено (за замовчуванням вимкнено).

### виклики інструменту MCP (`mcp_tool_audit`)

Кожен виклик інструменту MCP записує рядок через `open-sse/mcp-server/audit.ts`. Схема (від `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Колонка          | Примітки                                            |
| ---------------- | --------------------------------------------------- |
| `id`             | автоінкремент                                       |
| `tool_name`      | ідентифікатор інструменту MCP                       |
| `input_hash`     | sha256 введення (корисне навантаження не збережено) |
| `output_summary` | коротке, скорочене резюме                           |
| `duration_ms`    | настінний час                                       |
| `api_key_id`     | абонент (нульовий)                                  |
| `success`        | `1` / `0`                                           |
| `error_code`     | код помилки терміналу при збої                      |
| `created_at`     | мітка часу ISO                                      |

### Журнали запитів / використання

Це оперативна телеметрія (а не суто адміністративний аудит), але спільний конвеєр зберігання:

- `usage_history` — зведене використання за запитом
- `call_logs` — повний журнал кожного запиту (підлягає обмеженню рядків, див. нижче)
- Журнал трафіку проксі-сервера `proxy_logs` — (підлягає обмеженню рядків)
- `request_detail_logs` — legacy докладний журнал запитів (все ще скорочено, якщо є)

## Схема зберігання

`audit_log` створюється відкладено функцією `ensureAuditLogSchema()` під час першого використання:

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

Індекси створюються для `timestamp`, `action`, `actor`, `resource_type`,
`status` і `request_id`. Відсутні стовпці в застарілих БД додаються за допомогою
`ALTER TABLE` за потреби.

## Зберігання та очищення

Елементи керування середовищем для збереження журналу та обмежень рядків:

| Env вар                     | За замовчуванням | Застосовується до                                |
| --------------------------- | ---------------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`              | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`              | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`         | Оздоблення кришки рядка для `call_logs`          |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`         | Оздоблення кришки рядка для `proxy_logs`         |

Запуск і заплановане очищення історії використання використовують `retention.usageHistory`, розширену за потреби, щоб охопити вікна активного обмеження використання. Якщо пропуск запуску не може прочитати цю політику, він пропускає видалення історії використання.

`cleanupExpiredLogs()` запускає проход утримання. Він запланований після запуску сервера з `src/instrumentation-node.ts` без очікування, тому запуск не чекає, поки великий застарілий резерв `usage_history` буде згорнутий і видалений. Прохід виконується у фоновому режимі один день UTC на оператор і дає вихід між днями (кожне денне зведення та видалення все ще виконуються синхронно на SQLite), а запланований пропуск збереження серіалізується за ним, а не накладається. Кожен запуск реєструє подію аудиту `compliance.cleanup` із підрахунками видалень для кожної таблиці, а проход історії використання реєструє один рядок прогресу за видалений день. Обрізка журналу проксі виконується пакетно (`BATCH_SIZE = 5000`), щоб уникнути довгих блокувань запису. Рядки `call_logs`, термін дії яких минув, і рядки, що перевищують обмеження `call_logs` видаляються по 500 за раз. Передача поступається циклу подій після кожного з цих пакетів, тому запити обслуговуються між ними.

Очищення історії запитів вручну не зберігається. Сторінка журналів запитів викликає `POST /api/settings/purge-request-history`, який видаляє `call_logs`, застарілий `request_detail_logs` і локальні артефакти запитів у `${DATA_DIR}/call_logs/`.

Типові значення визначено в `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Відмова від `noLog` (за ключ API )

Ключі API можуть бути позначені прапорцями, щоб їхній трафік вихідних викликів не реєструвався. Прапор живе в таблиці `api_keys` (`no_log INTEGER DEFAULT 0`) і відображається в наборі в пам’яті для пошуку гарячих шляхів.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Помічники (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — перемкнути запис у пам’яті
- `isNoLog(apiKeyId)` — перевірено на шляху запиту; повертається до 30-секундного кешованого читання з `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, розділені комами) — попередньо завантажений у набір у пам’яті під час завантаження; корисно, коли ви не можете безпосередньо перемикати стовпець

Події адміністративного аудиту (вхід, зміни провайдера, виклики інструменту MCP тощо) є** ні** на який впливає `noLog` — лише журнал трафіку для кожного запиту вимкнено.

### Відмова за запитом (`x-omniroute-no-log`)

Клієнт може відмовитися від єдиного запиту на висновок із збереження корисного навантаження без створення спеціального ключа. Надішліть `x-omniroute-no-log: true` на запит (`1` і `yes` також приймаються, регістр не враховується). Це стосується кожного сімейного маршруту чату, який проходить через обробник чату: завершення чату, відповіді, повідомлення, завершення та шлях, сумісний із Gemini. Рядок журналу викликів все ще записується з міткою часу, моделлю, постачальником, статусом, тривалістю та кількістю токенів, але `request_body`, `response_body`, підсумки запитів і артефакти конвеєра опущені.

Заголовок — це ORed з прапором ключа: ключ без реєстрації залишається нереєстрованим незалежно від заголовка, і заголовок не може повторно ввімкнути журналювання для ключа без реєстрації. Заголовок видаляється перед тим, як запит пересилається вгору.

Цей заголовок робить** ні** вимкнути вилучення пам’яті або семантичний кеш. Надішліть `x-omniroute-no-memory: true` та `x-omniroute-no-cache: true` разом із ним, якщо запит також не повинен зберігати вміст у цих підсистемах.

## REST API

| Кінцева точка               | метод | опис                                                  | Авт        |
| --------------------------- | ----- | ----------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | Розбиті на сторінки записи адміністратора з фільтрами | управління |
| `/api/mcp/audit`            | `GET` | Записи аудиту інструменту MCP з розбивкою на сторінки | (open-sse) |
| `/api/mcp/audit/stats`      | `GET` | Зведена статистика аудиту MCP                         | (open-sse) |

Жодна кінцева точка експорту CSV сьогодні не постачається Експорт — з інформаційної панелі або запит безпосередньо до бази даних SQLite.

### Запит `/api/compliance/audit-log`

Підтримувані параметри запиту (усі необов’язкові, усі використовують відповідність `LIKE %value%` для текстових фільтрів):

- `action`, `actor`, `target`, `resourceType` (або `resource_type`), `status`, `requestId` (або `request_id`)
- `from` / `since`, `to` / `until` — ISO мітки часу або лише дата (`YYYY-MM-DD`). Лише дата починається опівночі UTC у `from` / `since` і включає весь цей день у UTC, у `to` / `until`
- `limit` (за замовчуванням `50`, min `1`, max `500`)
- `offset` (за замовчуванням `0`, макс. `10_000`)

Відповіддю є масив JSON. Метадані поділу на сторінки повертаються в заголовках: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Панель керування

Панель керування надає доступ до даних аудиту за адресою **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Сторінка має дві вкладки:

- **Відповідність вимогам** (`ComplianceTab.tsx`) — події аудиту адміністраторів із
  `/api/compliance/audit-log`. Фільтрування за типом події, рівнем серйозності (інформаційний / попередження
  / критичний, визначається на основі дії та статусу) і діапазоном дат. Рівень серйозності
  обчислюється на стороні клієнта з рядків дії та статусу.
- **MCP** (`McpAuditTab.tsx`) — аудит інструментів MCP із `/api/mcp/audit` із
  фільтрами за назвою інструмента та успіхом/невдачею.

Обидві вкладки використовують пагінацію з розмірами сторінки `50` (відповідність вимогам) і `25` (MCP).

## Допоміжні функції облікових даних постачальника

`src/lib/compliance/providerAudit.ts` надає допоміжні функції формування даних, які використовуються маршрутами
керування постачальниками під час створення подій облікових даних:

- `summarizeProviderConnectionForAudit(connection)` — вилучає `apiKey`,
  `accessToken`, `refreshToken`, `idToken` і
  `providerSpecificData.consoleApiKey` перед записом знімка підключення в
  `details`.
- `getProviderAuditTarget(connection)` — формує стабільний рядок
  `"<provider>:<name|id>"` для поля `target`.
- `extractProviderWarnings(...payloads)` — перевіряє відповіді постачальника на
  попередження щодо політик/безпеки (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) і
  повертає до 5 збігів, кожен з яких обрізається до 400 символів.

## Найкращі практики

- Позначайте API-ключі, що обробляють персональні дані (юридичні, медичні тощо), параметром `noLog: true`.
- Налаштуйте `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` відповідно до вашої
  політики зберігання. Стандартні значення в 7 днів є консервативними.
- Експортуйте таблицю аудиту за межі платформи (`sqlite3 dump`) з періодичністю,
  якої вимагає ваша програма відповідності вимогам, — вбудованого архівування немає.
- Відстежуйте кількість подій `auth.login.failed` і `auth.login.locked` для виявлення
  атак методом повного перебору.
- Додаючи нові адміністративні кінцеві точки, викликайте `logAuditEvent({ ... })` зі стабільним
  рядком дії `domain.verb.outcome` і передавайте контекст запиту через
  `getAuditRequestContext(request)`, щоб IP-адреса та `requestId` фіксувалися
  автоматично.

## Див. також

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — маскування персональних даних, ін’єкція підказок
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — каталог інструментів MCP та області дії
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — повний довідник змінних середовища
- Вихідний код: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
