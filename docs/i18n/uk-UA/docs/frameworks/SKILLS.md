# Skills Framework (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Джерело правди:** `src/lib/skills/` і `src/app/api/skills/`

OmniRoute надає розширювану структуру навичок, яка дозволяє мовним моделям (та операторам) створювати багаторазові можливості — від читання файлової системи та запитів HTTP до виконання коду в ізольованому програмному середовищі та підібраних навичок ринку.

Навички — це визначена схемою одиниця роботи з версіями. OmniRoute може впроваджувати навички як визначення інструментів у вихідні запити, перехоплювати виклики інструментів, що повертаються з моделі, запускати відповідний обробник, а на непотокові запити з увімкненим циклом інструментів, що належать серверу, повертати результат до моделі, щоб розмова могла продовжуватися (див. [Потокове передавання та цикл інструментів, що належать серверу](#streaming-and-the-server-owned-tool-loop) ). Модель ніколи не бачить реалізацію — лише інтерфейс інструменту.

---

## Навички агента проти навичок Omni

OmniRoute має дві різні, але взаємодоповнюючі системи навичок:

| Розмір               | **Всебічні навички** (цей документ)                                          | **Навички агента**                                                                    |
| :------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| призначення          | LLM tool injection + ізольоване виконання                                    | каталог SKILL.md для виявлення та споживання зовнішніми агентами                      |
| Джерело правди       | `src/lib/skills/` + ринок                                                    | `src/lib/agentSkills/` + `skills/` каталог                                            |
| Режим виконання      | Впроваджується у вихідні запити, виконується за подіями виклику інструментів | Статичний каталог розцінок + REST/MCP/A2A відкриття кінцевих точок                    |
| Хто ним користується | сама OmniRoute (комбінована маршрутизація, вхідні виклики LLM )              | Зовнішні агенти, клієнти MCP, оркестратори A2A                                        |
| Граф                 | Змінна (керована ринком)                                                     | 45 записів каталогу (23 API + 21 CLI + 1 конфігурація)                                |
| Формат               | `SkillDefinition` зі схемою інструментів, обробником +                       | `SKILL.md` frontmatter + markdown body                                                |
| Відкриття            | `/api/skills/*` REST + `omniroute_skills_*` MCP інструменти                  | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Всебічні навички** є механізмом виконання — вони визначають, що _може робити_ OmniRoute коли LLM викликає інструмент.

**Навички агента** це каталог документації — API OmniRouteREST CLI зі структурованими файлами SKILL.md, які можна вводити безпосередньо в підказки агента.

Для каталогу навичок агента, генератора, інструментів MCP та навичок A2A див. [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Концепції

### Джерела навичок

Три джерела навичок співіснують в одному реєстрі:

1. **Вбудовані навички** (`src/lib/skills/builtins.ts`) — поставляється разом із OmniRoute. Розглянемо типові випадки:
   - `file_read`, `file_write` — робоча область ізольованого програмного середовища для кожного ключа API під `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — вихідний HTTP через `safeOutboundFetch` з `guard: "public-only"`
   - `web_search` — підключається пошукова служба з кешуванням (`executeWebSearch`)
   - `eval_code` — Виконання `node` або `python` у пісочниці Docker
   - `execute_command` — Команда оболонки Docker ізольованого програмного середовища
2. **SkillsMP** (ринок OmniRoute ) — отримано з `https://skillsmp.com/api/v1/skills/search`. Потрібен `skillsmpApiKey` у налаштуваннях.
3. **SkillsSH** (каталог спільноти `skills.sh` ) — отримано з `https://skills.sh/api/search`. Авторизація не потрібна; Вміст SKILL.md отримано з GitHub raw.

Єдиний «активний постачальник» контролює, з якого каталогу встановлюється інформаційна панель (`src/lib/skills/providerSettings.ts`). Перемкніть його** Налаштування → Пам'ять і навички** . За замовчуванням: `skillsmp`.

### Ідентичність навичок

Навички вводяться за допомогою `name@version` в реєстрі в пам’яті (`src/lib/skills/registry.ts`). Версія має бути semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` розуміє `^`, `~`, `>`, `>=`, `<`, `<=`, `==` і обмеження точної відповідності.

### Режим навичок

Кожна навичка має режим виконання, який контролює, коли вона вводиться:

| Режим  | Поведінка                                                                                          |
| ------ | -------------------------------------------------------------------------------------------------- |
| `on`   | Завжди вводиться як визначення інструменту                                                         |
| `off`  | Ніколи не вводили, ніколи не виконували                                                            |
| `auto` | Оцінюється за вхідним запитом; вводиться, лише якщо оцінка ≥ `AUTO_MIN_SCORE` (за замовчуванням 3) |

`auto` є типовим для навичок, встановлених на ринку. `enabled=true` і `mode="off"` разом означають «зареєстрований, але неактивний». — перемикає `enabled` через застарілий стовпець також накладає `mode` тому старіші кодові шляхи залишаються послідовними (`src/app/api/skills/[id]/route.ts`).

Навички вводяться лише в запити, які OmniRoute виконує без потокового передавання, тому запит із `"stream": true` зазвичай не отримує жодного, незалежно від режиму. Див. [Потокове передавання та цикл інструментів, що належать серверу](#streaming-and-the-server-owned-tool-loop).

### Статус (виконання)

Виконання навичок відстежується в таблиці `skill_executions` з такими статусами (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Кеш реєстру

`SkillRegistry` — одиночний файл із 60-секундним кешом TTL (`registry.ts:14`). `loadFromDatabase()` є ідемпотентним і дедуплює одночасні виклики через `pendingLoad`. Будь-який запис (`register`/`unregister`/`unregisterById`) робить кеш недійсним. Шукайте версії через `getSkillVersions(name)` та `resolveVersion(name, constraint)`.

### Ін’єкція з урахуванням постачальника

`injectSkills()` в `src/lib/skills/injection.ts` є точкою входу, яка перетворює зареєстровані навички в визначення інструментів для конкретного постачальника:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Ім’я інструменту закодовано як `name@version`, щоб обробник міг вибрати правильну версію, коли модель викликає її назад.

### AUTO підрахунок очок

Коли `mode="auto"`, кожна навичка кандидата оцінюється за контекстом запиту (`scoreAutoSkill()` у `injection.ts`):

| Сигнал                                                         | Очки         |
| -------------------------------------------------------------- | ------------ |
| Назва навички відображається дослівно в контексті              | +6           |
| Кожен маркер імені відповідає лексемі контексту                | +2           |
| Кожен підрядок тегу відповідає контексту                       | +3           |
| Кожен маркер опису відповідає контексту                        | +1           |
| Фонова причина відповідає маркеру імені                        | + 2 за токен |
| Фонова причина відповідає тегу                                 | + 2 за токен |
| Підказка постачальника в тегах відповідає постачальнику запиту | +2 / −2      |

Найкращі навички `AUTO_MAX_SKILLS = 5` з `score >= AUTO_MIN_SCORE = 3` вводяться. Зв'язки розриваються за допомогою `installCount` (desc), потім за алфавітною назвою (`injection.ts:225-235`).

### Інструмент перехоплення викликів

`handleToolCallExecution()` в `src/lib/skills/interception.ts` викликається обробником чату після того, як висхідний поток повертає відповідь на виклик інструменту:

1. `extractToolCalls()` зчитує специфічні фігури провайдера (OpenAI `tool_calls` / Відповіді `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Вбудовані псевдоніми інструментів (наприклад `omniroute_web_search` → `web_search`) вирішуються першими. Вбудовані обробники виконуються вбудовано.
3. Все інше маршрутизується через `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Результати об’єднуються у відповідь: масив `tool_results` у завершених чатах, елементи `function_call_output` у відповідях API і звичайні текстові блоки помічника в повідомленнях Anthropic, оскільки Anthropic приймає блоки `tool_result` лише в повідомленнях користувача. Винятком є `omniroute_web_search`, який стає парою `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` в контексті виконання можна встановити на `false`, щоб дозволити лише вбудоване перехоплення (використовується шляхами запитів, які явно вимикають визначені користувачем обробники).

### Потокове передавання та цикл інструментів, що належать серверу

Навички та вбудовані інструменти пам’яті вводяться лише в запити, які OmniRoute виконує без потокового передавання (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute перехоплює виклики інструментів лише на непотоковому шляху, а потоковий клієнт запускає свої інструменти сам, тому запит із `"stream": true` не отримує ін’єкційних інструментів і ніколи не передає інструмент, який він не декларував. Винятком є клієнт потокових відповідей API або клієнт Claude, спрямований на Cursor, який оголошує інструмент `web_search` OmniRoute замінює власним резервним варіантом: OmniRoute запускає цей запит без потокового передавання та відтворює остаточну відповідь як SSE (`open-sse/handlers/chatCore.ts`), тому він дотримується наведених нижче правил без потокового передавання. Потоковий агент, якому потрібні навички або пам’ять, може викликати їх через MCP замість цього за допомогою інструментів `omniroute_skills_*` (див. [Інструменти MCP](#mcp-tools) ) та інструментів `omniroute_memory_*`.

У непотоковому запиті те, що відбувається після того, як модель викликає введений навик, залежить від прапора функції `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), який за замовчуванням вимкнено:

- **Відмітити (за замовчуванням).** OmniRoute запускає навик і додає результат до відповіді, як описано в [розділі Перехоплення виклику інструменту](#tool-call-interception), але він не викликає модель знову, тому модель ніколи не бачить результат. На завершення чату відповідь усе ще закінчується викликом інструменту моделі (`finish_reason: "tool_calls"`) і переносить вихідні дані в `tool_results`. Щоб продовжити, клієнт повинен сам надіслати результат.
- **Прапор увімкнено.** Для завершення чату (`/v1/chat/completions`) і повідомлень Anthropic (`/v1/messages`) OmniRoute надсилає результати навичок назад до моделі та повертає наступну відповідь моделі (`src/lib/skills/serverOwnedToolLoop.ts`). Він здійснює не більше 3 додаткових дзвінків (`MAX_FOLLOW_UPS`) протягом 120-секундного бюджету (`LOOP_BUDGET_MS`). Цикл припиняється рано, і відповідь несе результати навичок, зібрані на даний момент, коли модель також викликає інструмент, оголошений клієнтом, коли результат інструменту досягає свого ліміту розміру, або коли підрахунок подальших дій чи бюджет часу закінчуються.

Цикл виконується лише для цих двох APIs. Він ніколи не запускається для потокових запитів або для відповідей API (`/v1/responses`), незалежно від того, що вказує прапор (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Його запуск на потокових запитах відстежується в [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Пісочниця Docker

Шляхи виконання невбудованого коду (`eval_code`, `execute_command`) запускаються всередині Docker через `SandboxRunner` (`src/lib/skills/sandbox.ts`). Кожен контейнер запускається з такими параметрами:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (коли readOnly=true)
```

Значення за замовчуванням (`SandboxRunner.DEFAULT_CONFIG`):

| Поле             | Значення за замовчуванням | Примітки                                                    |
| ---------------- | ------------------------- | ----------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)           | Ділиться на 1000 перед передаванням до `--cpus`             |
| `memoryLimit`    | 256 MB                    | Жорстке обмеження                                           |
| `timeout`        | 30000 ms                  | М’яке завершення через `SIGTERM` + `docker kill`            |
| `networkEnabled` | `false`                   | Перетворюється на `--network none`                          |
| `readOnly`       | `true`                    | Коренева ФС лише для читання; `/tmp` і `/workspace` — tmpfs |

`SandboxRunner.kill(id)` і `killAll()` доступні для завершення роботи; запущені контейнери відстежуються в `runningContainers: Map<string, ChildProcess>`.

### Змінні середовища пісочниці

Налаштовуються через `process.env` у `src/lib/skills/builtins.ts`:

| Змінна середовища                 | Значення за замовчуванням | Призначення                                                                                                    |
| --------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)          | Обмеження для `file_read` і `file_write`                                                                       |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`                  | Обмеження розміру тіла відповіді `http_request`                                                                |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`                  | Обмеження stdout/stderr, що повертаються виклику                                                               |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`                   | Стандартний тайм-аут для команд у пісочниці; обмежений до 60 s                                                 |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`                   | Головний перемикач вихідного трафіку. Установіть `1` або `true`, щоб дозволити ввімкнення для окремого виклику |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (див. нижче)              | Розділений комами список дозволених образів Docker                                                             |

Дозволені за замовчуванням образи: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Будь-які доповнення через `SKILLS_ALLOWED_SANDBOX_IMAGES` об’єднуються зі стандартними значеннями; невідомі образи відхиляються функцією `normalizeImage()`.

> Примітка: окремої змінної середовища `SKILLS_EXECUTION_TIMEOUT_MS` немає. Тайм-аут обробника поза пісочницею жорстко задано як 30 s у `SkillExecutor` (`executor.ts:13`), але його можна перевизначити під час виконання через `skillExecutor.setTimeout(ms)`.

### Ізоляція робочого простору

`file_read` і `file_write` визначають кожен шлях відносно окремого для кожного ключа API робочого простору в `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Обхід шляху (`..`) і заборонені сегменти (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) відхиляються до виконання будь-яких операцій введення-виведення на диску.

### Посилений захист HTTP

`http_request` (`builtins.ts:257`):

- Список дозволених методів: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Заблоковані вихідні заголовки: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Перенаправлення вимкнено (`allowRedirect: false`)
- Маршрутизація через `safeOutboundFetch` із `guard: "public-only"` (приватні діапазони й діапазони зворотного зв’язку заблоковано)
- Відповідь обрізається на рівні `SKILLS_MAX_HTTP_RESPONSE_BYTES`; клієнт отримує `truncated: true`

---

## Сховище

Схема міститься у двох міграціях:

- `src/lib/db/migrations/016_create_skills.sql` — базові таблиці `skills` і `skill_executions` з індексами для `(api_key_id, name)` та `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — додає до `skills` поля `mode`, `source_provider`, `tags` (JSON), `install_count`.

Значення `skill_executions.status` обмежується на рівні бази даних: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Усі кінцеві точки живуть під `src/app/api/skills/`. Кінцеві точки керування (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) вимагають** управління авт** через `requireManagementAuth()`. Потоки marketplace/install використовують легший ключ `isAuthenticated()` (ключ сесії або API ).

| Кінцева точка | метод | призначення |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Список зареєстрованих навичок. Підтримує `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, нумерацію сторінок |
| `/api/skills/[id]` | PUT | Оновіть `enabled` або `mode` |
| `/api/skills/[id]` | DELETE | Скасувати реєстрацію за id |
| `/api/skills/install` | POST | Встановіть спеціальний навик (схема коду обробки + ) |
| `/api/skills/marketplace` | GET | Пошук у каталозі SkillsMP (повертає популярні значення за замовчуванням, коли `q` порожній) |
| `/api/skills/marketplace/install` | POST | Встановити навик SkillsMP (потрібен активний провайдер = `skillsmp`) |
| `/api/skills/skillssh` | GET | Пошук у каталозі skills.sh (`?q=&limit=`, обмеження 100) |
| `/api/skills/skillssh/install` | POST | Встановити навик skills.sh (потрібен активний провайдер = `skillssh`) |
| `/api/skills/executions` | GET | Розбита на сторінки історія виконання (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Виконайте зареєстровану навичку ad hoc |

Кінцева точка `POST /api/skills/executions` повертає HTTP `503` із `{ error: "Skills execution is disabled..." }`, коли `settings.skillsEnabled === false` (`executor.ts:42-45`). Оператори можуть перемкнути головний вимикач з** Налаштування → AI** .

### Приклад: установіть спеціальний навик

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

Рядок `handlerCode` є a** пошук імені обробника** — невиконуваний код. Виконавець відображає його через `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Натомість інсталяції Marketplace зберігають текст `SKILL.md` у цьому полі: коли модель викликає такий інструмент, OmniRoute повертає цей текст як результат інструмента, довжиною до 32 000 символів і з повідомленням, коли його було скорочено. Довільне джерело, надане користувачем, не оцінюється, і код із ринку не виконується.

---

## Інструменти MCP

Чотири інструменти MCP надають доступ до функціоналу навичок (`open-sse/mcp-server/tools/skillTools.ts`). Вони автоматично реєструються під час запуску сервера MCP.

| Інструмент                    | Опис                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Виводить список навичок; необов’язкові фільтри: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Вмикає/вимикає навичку за `skillId`                                           |
| `omniroute_skills_execute`    | Виконує навичку з вхідними даними                                             |
| `omniroute_skills_executions` | Історія останніх виконань (типово 50, максимум 100)                           |

Налаштування транспортного протоколу та призначення областей доступу див. у [MCP-SERVER.md](./MCP-SERVER.md).

---

## Додавання нового вбудованого навику

1. **Визначте обробник** в `src/lib/skills/builtins.ts`. Підпис: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Шлях коду в ізольованому середовищі?** Виклик `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Використовуйте `normalizeImage()` проти білого списку.
3. **Шлях файлової системи?** Завжди проходьте через `resolveWorkspacePath(input, context)` перш ніж торкатися диска.
4. **Мережевий дзвінок?** Використовуйте `safeOutboundFetch` разом із `guard: "public-only"`; очистити заголовки через `sanitizeHeaders()`.
5. **зареєструватися** додавши запис до `builtinSkills`.
6. **Псевдоніми вбудованих інструментів** (необов’язково) у `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), якщо вищестояща модель видає інше ім’я.
7. **Тести** у `src/lib/skills/__tests__/` (Vitest).

---

## Додавання користувацької (невбудованої) навички

1. Зареєструйте обробник під час запуску процесу:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Додайте навичку через `POST /api/skills/install` (поле `handlerCode` має відповідати назві зареєстрованого обробника).
3. Перемкніть `mode` на `on` або `auto` через `PUT /api/skills/[id]`.

---

## Поради з експлуатації

- **Головний перемикач:** `settings.skillsEnabled = false` блокує всі виконання та повертає HTTP `503` для `/api/skills/executions`. Реєстр продовжує завантажуватися.
- **Обмеження вихідного мережевого доступу:** не задавайте `SKILLS_SANDBOX_NETWORK_ENABLED` (типове налаштування), щоб забезпечити повністю ізольоване від мережі середовище виконання. Значення `networkEnabled: true` для окремого виклику все одно потребує ввімкнення головного дозволу.
- **Дозвіл конкретних образів:** задайте `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, щоб розширити список дозволених образів.
- **Аудит виконань:** `/dashboard/skills/executions` і `omniroute_skills_executions` виконують запити до `skill_executions`. Успішні запуски містять `durationMs`, а невдалі — `errorMessage`.
- **Інвалідація кешу:** викличте `skillRegistry.invalidateCache()` після внесення змін до БД вручну; інакше зачекайте 60 с.
- **Анонімний робочий простір:** коли `apiKeyId` порожній, усі виклики хешуються в один робочий простір `"anonymous"` — код, що враховує спільний доступ, завжди має передавати справжній ключ.

---

## Життєвий цикл виконання (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) є a** синглтон** який керує кожним викликом навичок. Розуміння його життєвого циклу є критичним для налагодження тайм-аутів, повторних спроб і стану виконання.

### 5-етапний життєвий цикл

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Конфігурація за замовчуванням

| Налаштування | За замовчуванням     | Налаштовується через           |
| ------------ | -------------------- | ------------------------------ |
| `timeout`    | `30000` (30-ті роки) | `skillExecutor.setTimeout(ms)` |

> **важливо** : Виконавець є одиночним — виклик `setTimeout()` впливає на всі наступні виклики глобально. Час очікування для кожного навику наразі не підтримується; якщо вам потрібні різні тайм-аути для кожної навички, надішліть окремі процеси або розгалужуйте виконавця.

### Значення стану

Від `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Примітка** : Статус `TIMEOUT` визначено в enum, але є** насправді не записаний у DB** поточною реалізацією виконавця — тайм-аути з’являються як `ERROR` із повідомленням `"Skill execution timed out"`. Перелік статусу зарезервовано для майбутнього використання.

### Перевірка виконання

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Повторити поведінку

Виконавець не повторює спробу. Його метод `execute()` робить одну спробу. `maxRetries` все ще є полем конфігурації навичок (`SkillConfigSchema` у `src/lib/skills/schemas.ts`, за замовчуванням `3`), але виконавець не читає його.

Наразі повторні спроби мають бути реалізовані в самому обробнику навичок. Вбудовані навички реєструються проти виконавця (наприклад, `registerBuiltinSkills(executor)`); будь-який обробник, який ви зареєстрували, може завершити власний цикл повторення:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## Докладно про SkillMode

Перелік `SkillMode` (`src/lib/skills/types.ts`) визначає, **коли та як** викликаються навички:

```ts
enum SkillMode {
  AUTO = "auto", // LLM вирішує, коли викликати навичку
  MANUAL = "manual", // Викликається лише за явним запитом користувача
  HYBRID = "hybrid", // Оцінювання AUTO + ручне перевизначення
}
```

> **Примітка**: У кодовій базі визначено `SkillMode` (AUTO/MANUAL/HYBRID), тоді як поле `Skill.mode` використовує інший формат (`"on" | "off" | "auto"`). Вони пов’язані, але не ідентичні — `SkillMode` призначений для політики виконавця, а `Skill.mode` — для ввімкнення окремих навичок.

### Коли використовувати кожен режим

| Режим    | Поведінка LLM                                                                   | Сценарій використання                                        |
| -------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `AUTO`   | LLM може викликати навичку, коли вважає це за потрібне                          | Навички загального призначення (читання файлів, HTTP-запити) |
| `MANUAL` | LLM не може викликати навичку; її запускає лише явний виклик API `executeSkill` | Чутливі операції (запис у базу даних, платежі)               |
| `HYBRID` | LLM може запропонувати навичку; користувач має підтвердити                      | Навички, що мають побічні ефекти, але не є небезпечними      |

### Оцінювання AUTO

Коли активний режим `AUTO`, кожна навичка-кандидат оцінюється відносно контексту
запиту функцією `scoreAutoSkill()` у `src/lib/skills/injection.ts` — за адитивною
цілочисельною системою балів (збіг назви навички, перетин токенів назви/тегів/опису,
підказки щодо фонової причини, бонус/штраф за підказку провайдера). Найкращі
`AUTO_MAX_SKILLS = 5` навичок з `score >= AUTO_MIN_SCORE = 3` додаються як
інструменти, доступні для виклику; у разі однакових оцінок перевага визначається
спочатку за `installCount`, а потім за назвою. Повну таблицю балів наведено вище
в цьому документі в розділі [**Генерування схеми інструментів → Оцінювання AUTO**](#auto-scoring);
порогового значення з рухомою комою на кшталт `0.6` немає, як і оцінювання в `registry.ts`.

---

## Вбудований каталог навичок

OmniRoute поставляється з підібраним набором вбудованих навичок (`src/lib/skills/builtins.ts`). Найпоширеніші:

### Інші вбудовані категорії

| Категорія | Навички                                                         | Режим  |
| --------- | --------------------------------------------------------------- | ------ |
| Файл I/O  | `file_read`, `file_write`                                       | AUTO   |
| HTTP      | `http_request`                                                  | AUTO   |
| Пошук     | `web_search`                                                    | AUTO   |
| Код Exec  | `eval_code` (ізольоване програмне середовище JavaScript/Python) | HYBRID |
| система   | `execute_command` (ізольоване виконання CLI )                   | MANUAL |

### Додавання спеціального навику

Перегляньте [розділ Plugin SDK & Skills Integration](./PLUGIN_SDK.md), щоб дізнатися, як додати спеціальний навик за допомогою системи плагінів.

---

## Див. також

- [MCP-SERVER.md](./MCP-SERVER.md) — реєстрація інструментів MCP і транспорти
- [A2A-SERVER.md](./A2A-SERVER.md) — життєвий цикл завдань A2A та диспетчеризація навичок
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — вступ для користувачів
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — конвеєр обробки запитів і карта компонентів
- Вихідний код: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Тести: `src/lib/skills/__tests__/integration.test.ts`
