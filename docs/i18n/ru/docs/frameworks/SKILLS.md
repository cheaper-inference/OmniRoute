# Skills Framework (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Источник истины:** `src/lib/skills/` и `src/app/api/skills/`

OmniRoute предоставляет расширяемую структуру Skills, которая позволяет языковым моделям (и операторам) формировать многократно используемые возможности — из операций чтения файловой системы и запросов HTTP для выполнения изолированного кода и курируемых рыночных навыков.

Навык — это версионная, определяемая схемой единица работы. OmniRoute может вводить навыки в виде определений инструментов в исходящие запросы, перехватывать вызовы инструментов, возвращающиеся из модели, запускать соответствующий обработчик и при непотоковых запросах с включенным циклом инструментов, принадлежащих серверу, передавать результат обратно в модель, чтобы диалог мог продолжиться (см. [Потоковая передача и цикл инструментов, принадлежащих серверу](#streaming-and-the-server-owned-tool-loop) ). Модель никогда не видит реализации — только интерфейс инструмента.

---

## Навыки агента против омни-навыков

OmniRoute есть две разные, но взаимодополняющие системы навыков:

| Измерение          | **Омни Навыки** (этот документ)                                                           | **Навыки агента**                                                                                 |
| :----------------- | :---------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Цель               | Внедрение инструмента LLM, выполнение + в песочнице                                       | Каталог SKILL.md для обнаружения и использования внешними агентами                                |
| Источник истины    | торговая площадка `src/lib/skills/` +                                                     | каталог `src/lib/agentSkills/` + `skills/`                                                        |
| Режим выполнения   | Внедряется в исходящие запросы, выполняется при возникновении событий вызова инструмента. | Статический каталог уценок + REST/MCP/A2A, конечные точки обнаружения                             |
| Кто это использует | сама OmniRoute (комбинированная маршрутизация, входящие вызовы LLM )                      | Внешние агенты, клиенты MCP, оркестраторы A2A                                                     |
| Считать            | Переменная (зависит от рынка)                                                             | 45 записей каталога (23 API + 21 CLI + 1 конфигурация)                                            |
| Формат             | `SkillDefinition` со схемой инструмента обработчик +                                      | `SKILL.md` frontmatter + уценка тело                                                              |
| Открытие           | `/api/skills/*` REST + `omniroute_skills_*` инструменты MCP                               | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` инструменты MCP + A2A `list-capabilities` |

**Омни Навыки** являются механизмом выполнения — они определяют, что OmniRoute _может_ делать_, когда LLM вызывает инструмент.

**Навыки агента** представляют собой каталог документации — в API они объясняют внешним агентам, как использовать OmniRouteREST и CLI, со структурированными файлами SKILL.md, которые можно вводить непосредственно в подсказки агента.

Каталог навыков операторов, генератор, инструменты MCP и навыки A2A см. в [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Концепции

### Источники навыков

В одном реестре сосуществуют три источника навыков:

1. **Встроенные навыки** (`src/lib/skills/builtins.ts`) — поставляется вместе с OmniRoute. Охватите распространенные случаи:
   - `file_read`, `file_write` — Рабочая среда песочницы для каждого API-ключа под `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — исходящий HTTP через `safeOutboundFetch` с `guard: "public-only"`
   - `web_search` подключаемый поставщик поиска — с кэшированием (`executeWebSearch`)
   - `eval_code` — Выполнение `node` или `python` в изолированной среде Docker
   - `execute_command` — Команда оболочки в изолированной программной среде Docker
2. **SkillsMP** (торговая площадка OmniRoute ) — получен из `https://skillsmp.com/api/v1/skills/search`. Требуется `skillsmpApiKey` в настройках.
3. **SkillsSH** (каталог сообщества `skills.sh` ) — получен из `https://skills.sh/api/search`. Никакая авторизация не требуется; Содержимое SKILL.md извлекается из GitHub raw.

Один «активный поставщик» контролирует, из какого каталога устанавливается панель мониторинга (`src/lib/skills/providerSettings.ts`). Переключите его под** Настройки → Память и навыки** . По умолчанию: `skillsmp`.

### Навык Идентичность

Навыки фиксируются `name@version` в реестре в памяти (`src/lib/skills/registry.ts`). Версия должна быть semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` понимает `^`, `~`, `>`, `>=`, `<`, `<=`, `==` и ограничения точного соответствия.

### Режим навыков

У каждого навыка есть режим выполнения, который контролирует время его применения:

| Режим  | Поведение                                                                                                         |
| ------ | ----------------------------------------------------------------------------------------------------------------- |
| `on`   | Всегда вводится как определение инструмента                                                                       |
| `off`  | Никогда не внедряется, никогда не исполняется                                                                     |
| `auto` | Засчитывается по входящему запросу; вводится только в том случае, если оценка ≥ `AUTO_MIN_SCORE` (по умолчанию 3) |

`auto` используется по умолчанию для навыков, установленных на рынке. `enabled=true` и `mode="off"` вместе означают «зарегистрированный, но неактивный» — переключение `enabled` через устаревший столбец также увеличивает `mode`, поэтому старые кодовые пути остаются согласованными (`src/app/api/skills/[id]/route.ts`).

Навыки внедряются только в запросы, которые OmniRoute выполняет в режиме потоковой передачи, поэтому запрос с `"stream": true` обычно не получает ни одного, независимо от режима. См. [Потоковая передача и цикл принадлежащих серверу инструментов](#streaming-and-the-server-owned-tool-loop).

### Статус (исполнения)

Выполнение навыков отслеживается в таблице `skill_executions` со следующими статусами (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Кэш реестра

`SkillRegistry` — это синглтон с 60-секундным кешем TTL (`registry.ts:14`). `loadFromDatabase()` является идемпотентным и выполняет дедупликацию одновременных вызовов через `pendingLoad`. Любая запись (`register`/`unregister`/`unregisterById`) делает кеш недействительным. Найдите версии через `getSkillVersions(name)` и `resolveVersion(name, constraint)`.

### Внедрение с учетом поставщика

`injectSkills()` в `src/lib/skills/injection.ts` — это точка входа, которая превращает зарегистрированные навыки в определения инструментов, специфичные для поставщика:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Имя инструмента закодировано как `name@version`, поэтому обработчик может выбрать правильную версию, когда модель вызывает его обратно.

### AUTO Подсчет очков

При использовании `mode="auto"` каждый навык кандидата оценивается в зависимости от контекста запроса (`scoreAutoSkill()` в `injection.ts`):

| Сигнал                                                        | Очки         |
| ------------------------------------------------------------- | ------------ |
| Название навыка отображается дословно в контексте             | +6           |
| Каждый токен имени соответствует токену контекста.            | +2           |
| Каждая подстрока тега соответствует контексту                 | +3           |
| Каждый токен описания соответствует контексту                 | +1           |
| Фоновая причина соответствует токену имени                    | + 2 за токен |
| Фоновая причина соответствует тегу                            | + 2 за токен |
| Подсказка поставщика в тегах соответствует поставщику запроса | +2 / −2      |

Вводятся лучшие навыки `AUTO_MAX_SKILLS = 5` с `score >= AUTO_MIN_SCORE = 3`. Связи разрываются по `installCount` (дескриптор), а затем по алфавитному имени (`injection.ts:225-235`).

### Перехват вызова инструмента

`handleToolCallExecution()` в `src/lib/skills/interception.ts` вызывается обработчиком чата после того, как восходящий поток возвращает ответ на вызов инструмента:

1. `extractToolCalls()` считывает формы, специфичные для поставщика (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Псевдонимы встроенных инструментов (например `omniroute_web_search` → `web_search`) разрешаются в первую очередь. Встроенные обработчики выполняются в режиме онлайн.
3. Все остальное проходит через `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Результаты объединяются обратно в ответ: массив `tool_results` в сообщениях чата, элементы `function_call_output` в ответах API и блоки простого текста помощника в сообщениях Anthropic, поскольку Anthropic принимает блоки `tool_result` только в сообщениях пользователя. Исключением является `omniroute_web_search`, который становится парой `server_tool_use` + `web_search_tool_result`.

Для `customSkillExecutionEnabled` в контексте выполнения можно установить значение `false`, чтобы разрешить только встроенный перехват (используемый путями запросов, которые явно отключают определяемые пользователем обработчики).

### Потоковая передача и цикл серверных инструментов

Навыки и встроенные инструменты памяти внедряются только в те запросы, которые OmniRoute выполняет в режиме потоковой передачи (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute перехватывает вызовы инструментов только на непотоковом пути, а клиент потоковой передачи сам запускает свои инструменты, поэтому запрос с `"stream": true` не получает внедренных инструментов и никогда не передает инструмент, который он не объявил. Исключением является клиент API для потоковой передачи ответов или клиент Claude, маршрутизируемый к Cursor, который объявляет, что инструмент `web_search` OmniRoute заменяет его собственным резервным вариантом: OmniRoute запускает этот запрос без потоковой передачи и воспроизводит окончательный ответ как SSE (`open-sse/handlers/chatCore.ts`), поэтому он следует приведенным ниже правилам потоковой передачи. Агент потоковой передачи, которому необходимы навыки или память, может вместо этого вызывать их через MCP с помощью инструментов `omniroute_skills_*` (см. [Инструменты MCP](#mcp-tools) ) и инструментов `omniroute_memory_*`.

В непотоковом запросе то, что происходит после того, как модель вызывает внедренный навык, зависит от флага функции `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), который по умолчанию отключен:

- **Флаг выключен (по умолчанию).** OmniRoute запускает навык и добавляет результат к ответу, как описано в [разделе «Перехват вызова инструмента»](#tool-call-interception), но не вызывает модель повторно, поэтому модель никогда не увидит результат. При завершении чата ответ по-прежнему заканчивается вызовом инструмента модели (`finish_reason: "tool_calls"`) и переносит выходные данные в `tool_results`. Чтобы продолжить, клиент должен сам отправить результат обратно.
- **Флаг включен.** Для завершений чата (`/v1/chat/completions`) и сообщений Anthropic (`/v1/messages`) OmniRoute отправляет результаты навыков обратно в модель и возвращает следующий ответ модели (`src/lib/skills/serverOwnedToolLoop.ts`). Он совершает не более 3 последующих вызовов (`MAX_FOLLOW_UPS`) в течение 120-секундного бюджета (`LOOP_BUDGET_MS`). Цикл останавливается раньше, и в ответ передаются результаты навыков, собранные на данный момент, когда модель также вызывает инструмент, объявленный клиентом, когда выходные данные инструмента достигают ограничения по размеру или когда заканчивается счетчик последующих действий или бюджет времени.

Цикл выполняется только для этих двух APIs. Он никогда не запускается для потоковых запросов или ответов API (`/v1/responses`), что бы ни говорил флаг (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Запуск его по потоковым запросам отслеживается в [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Песочница Docker

Пути выполнения невстроенного кода (`eval_code`, `execute_command`) запускаются внутри Docker через `SandboxRunner` (`src/lib/skills/sandbox.ts`). Каждый контейнер запускается со следующими параметрами:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (когда readOnly=true)
```

Значения по умолчанию (`SandboxRunner.DEFAULT_CONFIG`):

| Поле             | Значение по умолчанию | Примечания                                                            |
| ---------------- | --------------------- | --------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)       | Делится на 1000 перед передачей в `--cpus`                            |
| `memoryLimit`    | 256 MB                | Жёсткое ограничение                                                   |
| `timeout`        | 30000 ms              | Мягкое завершение через `SIGTERM` + `docker kill`                     |
| `networkEnabled` | `false`               | Преобразуется в `--network none`                                      |
| `readOnly`       | `true`                | Корневая ФС доступна только для чтения; `/tmp` и `/workspace` — tmpfs |

`SandboxRunner.kill(id)` и `killAll()` доступны для завершения работы; запущенные контейнеры отслеживаются в `runningContainers: Map<string, ChildProcess>`.

### Переменные окружения песочницы

Настраиваются через `process.env` в `src/lib/skills/builtins.ts`:

| Переменная окружения              | Значение по умолчанию | Назначение                                                                                                           |
| --------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)      | Ограничение для `file_read` и `file_write`                                                                           |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`              | Ограничение размера тела ответа `http_request`                                                                       |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`              | Ограничение объёма stdout/stderr, возвращаемого вызывающей стороне                                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`               | Тайм-аут по умолчанию для команд в песочнице; ограничен максимумом в 60 s                                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`               | Главный переключатель исходящего трафика. Установите `1` или `true`, чтобы разрешить включение для отдельных вызовов |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (см. ниже)            | Разделённый запятыми список разрешённых образов Docker                                                               |

Образы, разрешённые по умолчанию: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Все дополнения через `SKILLS_ALLOWED_SANDBOX_IMAGES` объединяются со значениями по умолчанию; неизвестные образы отклоняются функцией `normalizeImage()`.

> Примечание: отдельной переменной окружения `SKILLS_EXECUTION_TIMEOUT_MS` нет. Тайм-аут обработчика вне песочницы жёстко задан как 30 s в `SkillExecutor` (`executor.ts:13`), но может быть переопределён во время выполнения через `skillExecutor.setTimeout(ms)`.

### Изоляция рабочей области

`file_read` и `file_write` разрешают каждый путь относительно отдельной рабочей области для каждого API-ключа по адресу `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Обход каталогов (`..`) и запрещённые сегменты (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) отклоняются до выполнения любых операций ввода-вывода на диске.

### Усиление защиты HTTP

`http_request` (`builtins.ts:257`):

- Список разрешённых методов: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Заблокированные исходящие заголовки: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Перенаправления отключены (`allowRedirect: false`)
- Запросы маршрутизируются через `safeOutboundFetch` с `guard: "public-only"` (частные диапазоны и диапазоны loopback блокируются)
- Ответ обрезается до `SKILLS_MAX_HTTP_RESPONSE_BYTES`; клиент получает `truncated: true`

---

## Хранение данных

Схема определена в двух миграциях:

- `src/lib/db/migrations/016_create_skills.sql` — базовые таблицы `skills` и `skill_executions` с индексами по `(api_key_id, name)` и `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — добавляет в `skills` поля `mode`, `source_provider`, `tags` (JSON), `install_count`.

На `skill_executions.status` наложено ограничение на уровне базы данных: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Все конечные точки находятся под `src/app/api/skills/`. Конечные точки управления (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) требуют** авторизация управления** через `requireManagementAuth()`. Потоки marketplace/install используют более легкий ключ `isAuthenticated()` (сессионный или API ).

| Конечная точка | Метод | Цель |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Перечислите зарегистрированные навыки. Поддерживает `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, нумерацию страниц. |
| `/api/skills/[id]` | PUT | Обновите `enabled` или `mode` |
| `/api/skills/[id]` | DELETE | Отменить регистрацию по идентификатору |
| `/api/skills/install` | POST | Установите специальный навык (схема + кода обработчика) |
| `/api/skills/marketplace` | GET | Поиск в каталоге SkillsMP (возвращает популярные значения по умолчанию, если `q` пуст) |
| `/api/skills/marketplace/install` | POST | Установите навык SkillsMP (требуется активный поставщик = `skillsmp`) |
| `/api/skills/skillssh` | GET | Выполните поиск в каталоге skills.sh (`?q=&limit=`, максимум 100). |
| `/api/skills/skillssh/install` | POST | Установите навык skills.sh (требуется активный поставщик = `skillssh`) |
| `/api/skills/executions` | GET | История выполнения с разбивкой на страницы (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Специально выполнить зарегистрированный навык |

Конечная точка `POST /api/skills/executions` возвращает HTTP `503` с `{ error: "Skills execution is disabled..." }`, когда `settings.skillsEnabled === false` (`executor.ts:42-45`). Операторы могут переключить главный выключатель из** → AI** .

### Пример: установка пользовательского навыка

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

Строка `handlerCode` представляет собой** поиск имени обработчика** — не исполняемый код. Исполнитель отображает его через `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Вместо этого установки Marketplace сохраняют в этом поле текст `SKILL.md` : когда модель вызывает такой инструмент, OmniRoute возвращает этот текст как результат инструмента, длиной до 32 000 символов и с уведомлением о его усечении. Произвольный исходный код, предоставленный пользователем, не оценивается, и никакой код из магазина не выполняется.

---

## Инструменты MCP

Четыре инструмента MCP предоставляют доступ к возможностям навыков (`open-sse/mcp-server/tools/skillTools.ts`). Они автоматически регистрируются при запуске сервера MCP.

| Инструмент                    | Описание                                                                    |
| ----------------------------- | --------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Вывод списка навыков; необязательные фильтры: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Включение или отключение навыка по `skillId`                                |
| `omniroute_skills_execute`    | Выполнение навыка с входной полезной нагрузкой                              |
| `omniroute_skills_executions` | История последних выполнений (по умолчанию — 50, максимум — 100)            |

Настройка транспорта и назначение областей доступа описаны в [MCP-SERVER.md](./MCP-SERVER.md).

---

## Добавление нового встроенного навыка

1. **Определить обработчик** в `src/lib/skills/builtins.ts`. Подпись: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Путь к изолированному коду?** Позвоните `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Используйте `normalizeImage()` для просмотра белого списка.
3. **Путь к файловой системе?** Всегда проходите через `resolveWorkspacePath(input, context)` прежде чем прикасаться к диску.
4. **Сетевой звонок?** Используйте `safeOutboundFetch` с `guard: "public-only"`; очистить заголовки через `sanitizeHeaders()`.
5. **Зарегистрироваться** добавив запись в `builtinSkills`.
6. **Псевдонимы встроенных инструментов Wire** (необязательно) в `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), если исходная модель выдает другое имя.
7. **Тесты** в `src/lib/skills/__tests__/` (Vitest).

---

## Добавление пользовательского (не встроенного) навыка

1. Зарегистрируйте обработчик при запуске процесса:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Добавьте навык через `POST /api/skills/install` (поле `handlerCode` должно соответствовать имени зарегистрированного обработчика).
3. Переключите `mode` в `on` или `auto` через `PUT /api/skills/[id]`.

---

## Рекомендации по эксплуатации

- **Главный переключатель:** `settings.skillsEnabled = false` блокирует все выполнения и возвращает HTTP `503` для `/api/skills/executions`. Реестр продолжает загружаться.
- **Ограничение исходящего трафика:** не задавайте `SKILLS_SANDBOX_NETWORK_ENABLED` (по умолчанию переменная не установлена), чтобы обеспечить полностью изолированное выполнение в песочнице. Значение `networkEnabled: true` для отдельного вызова всё равно требует включения главного переключателя.
- **Разрешение определённых образов:** задайте `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, чтобы расширить список разрешённых образов.
- **Аудит выполнений:** `/dashboard/skills/executions` и `omniroute_skills_executions` выполняют запросы к `skill_executions`. Успешные запуски содержат `durationMs`, а неудачные — `errorMessage`.
- **Инвалидация кеша:** вызывайте `skillRegistry.invalidateCache()` после ручного редактирования БД; в противном случае подождите 60 с.
- **Анонимное рабочее пространство:** когда `apiKeyId` пуст, все вызовы хешируются в одно и то же рабочее пространство `"anonymous"` — код, учитывающий совместное использование, всегда должен передавать реальный ключ.

---

## Жизненный цикл выполнения (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) — это** синглтон** который управляет каждым вызовом навыка. Понимание его жизненного цикла имеет решающее значение для отладки тайм-аутов, повторных попыток и состояния выполнения.

### 5-этапный жизненный цикл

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

### Конфигурация по умолчанию

| Параметр  | По умолчанию     | Настраивается через            |
| --------- | ---------------- | ------------------------------ |
| `timeout` | `30000` (30 лет) | `skillExecutor.setTimeout(ms)` |

> **Важный** : Исполнитель — это одноэлементный — вызывающий `setTimeout()` который влияет на все последующие вызовы глобально. Тайм-ауты для каждого навыка в настоящее время не поддерживаются; если вам нужны разные тайм-ауты для каждого навыка, отправьте отдельные процессы или создайте форк исполнителя.

### Значения статуса

Из `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Примечание** : Статус `TIMEOUT` определен в перечислении, но** на самом деле не записано в DB** в текущей реализации исполнителя таймауты — отображаются как `ERROR` с сообщением `"Skill execution timed out"`. Перечисление статуса зарезервировано для использования в будущем.

### Проверка исполнения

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

### Повторная попытка

Исполнитель не повторяет попытку. Его метод `execute()` делает одну попытку. `maxRetries` по-прежнему является полем конфигурации навыка (`SkillConfigSchema` в `src/lib/skills/schemas.ts`, `3` по умолчанию), но исполнитель его не читает.

На данный момент повторные попытки должны быть реализованы внутри самого обработчика навыков. Встроенные навыки регистрируются у исполнителя (например `registerBuiltinSkills(executor)`); какой бы обработчик вы ни зарегистрировали, он может обернуть собственный цикл повторов:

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

## Подробное описание SkillMode

Перечисление `SkillMode` (`src/lib/skills/types.ts`) определяет, **когда и как** вызываются навыки:

```ts
enum SkillMode {
  AUTO = "auto", // LLM решает, когда вызывать навык
  MANUAL = "manual", // Вызывается только по явному запросу пользователя
  HYBRID = "hybrid", // Оценка AUTO + ручное переопределение
}
```

> **Примечание**: В кодовой базе определён `SkillMode` (AUTO/MANUAL/HYBRID), а поле `Skill.mode` использует другую структуру (`"on" | "off" | "auto"`). Они связаны, но не идентичны: `SkillMode` задаёт политику исполнителя, а `Skill.mode` управляет включением отдельного навыка.

### Когда использовать каждый режим

| Режим    | Поведение LLM                                                                      | Сценарий использования                                     |
| -------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `AUTO`   | LLM может вызвать навык, когда сочтёт это необходимым                              | Навыки общего назначения (чтение файлов, HTTP-запросы)     |
| `MANUAL` | LLM не может вызвать навык; он запускается только явным вызовом API `executeSkill` | Критичные операции (запись в базу данных, платежи)         |
| `HYBRID` | LLM может предложить навык; пользователь должен подтвердить его вызов              | Навыки с побочными эффектами, которые не являются опасными |

### Оценка AUTO

Когда активен режим `AUTO`, каждый потенциальный навык оценивается относительно контекста запроса функцией `scoreAutoSkill()` из `src/lib/skills/injection.ts` — используется аддитивная целочисленная система баллов (совпадение имени навыка, пересечение токенов имени/тегов/описания, подсказки фоновой причины, бонус/штраф за подсказку провайдера). В качестве вызываемых инструментов внедряются первые `AUTO_MAX_SKILLS = 5` навыков с `score >= AUTO_MIN_SCORE = 3`; при равенстве баллов приоритет определяется сначала по `installCount`, затем по имени. Полную таблицу баллов см. выше в этом документе в разделе [**Генерация схемы инструментов → Оценка AUTO**](#auto-scoring); порогового значения с плавающей точкой в стиле `0.6` не существует, как и оценки в `registry.ts`.

---

## Встроенный каталог навыков

OmniRoute поставляется с тщательно подобранным набором встроенных навыков (`src/lib/skills/builtins.ts`). Наиболее распространенные из них:

### Другие встроенные категории

| Категория | Навыки                                                   | Режим  |
| --------- | -------------------------------------------------------- | ------ |
| Файл I/O  | `file_read`, `file_write`                                | AUTO   |
| HTTP      | `http_request`                                           | AUTO   |
| Поиск     | `web_search`                                             | AUTO   |
| Код Exec  | `eval_code` ( JavaScript/Python в песочнице)             | HYBRID |
| Система   | `execute_command` (выполнение CLI в изолированной среде) | MANUAL |

### Добавление пользовательского навыка

См. раздел [«Интеграция плагинов SDK и навыков»](./PLUGIN_SDK.md), чтобы узнать, как добавить собственный навык через систему плагинов.

---

## См. также

- [MCP-SERVER.md](./MCP-SERVER.md) — регистрация инструментов MCP и транспорты
- [A2A-SERVER.md](./A2A-SERVER.md) — жизненный цикл задач A2A и диспетчеризация навыков
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — введение для пользователей
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — конвейер обработки запросов и карта компонентов
- Исходный код: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Тесты: `src/lib/skills/__tests__/integration.test.ts`
