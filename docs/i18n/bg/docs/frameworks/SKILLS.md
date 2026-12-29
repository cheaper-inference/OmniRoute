# Skills Framework (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Източник на истината:** `src/lib/skills/` и `src/app/api/skills/`

OmniRoute разкрива разширяема рамка на уменията, която позволява на езиковите модели (и операторите) да съставят възможности за многократна употреба — от четения на файловата система и HTTP заявки до изпълнение на код в пясъчна среда и курирани пазарни умения.

Умението е версияна, дефинирана от схема единица работа. OmniRoute може да инжектира умения като дефиниции на инструменти в изходящи заявки, да прихваща извиквания на инструменти, връщащи се от модела, да изпълнява съвпадащия манипулатор и, при заявки без поточно предаване с включен цикъл на инструмента, притежаван от сървъра, да подава резултата обратно към модела, така че разговорът да може да продължи (вижте [Поточно предаване и цикъл на инструмент, притежаван от сървъра](#streaming-and-the-server-owned-tool-loop) ). Моделът никога не вижда изпълнението — само интерфейса на инструмента.

---

## Агентски умения срещу Omni умения

OmniRoute има две различни, но допълващи се системи от умения:

| Измерение            | **Омни умения** (този документ)                                                | **Агентски умения**                                                                               |
| :------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Цел                  | LLM инжектиране на инструмент + изпълнение в пясъчна среда                     | SKILL.md каталог за външни агенти за откриване и потребление                                      |
| Източник на истината | `src/lib/skills/` + пазар                                                      | `src/lib/agentSkills/` + `skills/` директория                                                     |
| Режим на изпълнение  | Инжектирани в изходящи заявки, изпълнени при събития с извикване на инструмент | Статичен маркдаун каталог + REST/MCP/A2A крайни точки за откриване                                |
| Който го използва    | самата OmniRoute (комбинирано маршрутизиране, входящи LLM повиквания)          | Външни агенти, MCP клиенти, A2A оркестратори                                                      |
| Брой                 | Променлива (задвижвана от пазара)                                              | 45 записа в каталога (23 API + 21 CLI + 1 конфигурация)                                           |
| формат               | `SkillDefinition` със схема на инструмента + манипулатор                       | `SKILL.md` frontmatter + markdown body                                                            |
| Откриване            | `/api/skills/*` REST + `omniroute_skills_*` MCP инструменти                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP инструменти + A2A `list-capabilities` |

**Омни умения** са изпълнителната машина — те определят какво _може да направи_ OmniRoute когато LLM извиква инструмент.

**Агентски умения** са каталогът на документацията — те обясняват на външните агенти _как да използват_ OmniRouteREST и CLIAPI със структурирани SKILL.md файлове, които могат да се подават директно в подканите на агента.

За каталога на агентските умения, генератора, MCP инструментите и A2A умението вижте [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Концепции

### Източници на умения

Три източника на умения съществуват едновременно в един регистър:

1. **Вградени умения** (`src/lib/skills/builtins.ts`) — се доставя със OmniRoute. Покрийте често срещаните случаи:
   - `file_read`, `file_write` — работно пространство на пясъчна среда за ключ на API под `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — изходящ HTTP през `safeOutboundFetch` с `guard: "public-only"`
   - `web_search` — pluggable доставчик на търсене с кеширане (`executeWebSearch`)
   - `eval_code` — Изпълнение на `node` или `python` в тестова среда на Docker
   - `execute_command` — Docker-sandboxed shell команда
2. **SkillsMP** (пазарът OmniRoute ) — извлечен от `https://skillsmp.com/api/v1/skills/search`. Изисква `skillsmpApiKey` в настройките.
3. **SkillsSH** (каталог на общността `skills.sh` ) — извлечен от `https://skills.sh/api/search`. Не е необходимо удостоверяване; SKILL.md съдържание, изтеглено от GitHub raw.

Един „активен доставчик“ контролира от кой каталог се инсталира таблото за управление (`src/lib/skills/providerSettings.ts`). Превключете го под** Настройки → Памет и умения** . По подразбиране: `skillsmp`.

### Идентичност на уменията

Уменията се въвеждат от `name@version` в регистъра в паметта (`src/lib/skills/registry.ts`). Версията трябва да е semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` разбира `^`, `~`, `>`, `>=`, `<`, `<=`, `==` и ограничения за точно съвпадение.

### Режим на умения

Всяко умение има режим на изпълнение, който контролира кога се инжектира:

| Режим  | Поведение                                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------------- |
| `on`   | Винаги се инжектира като дефиниция на инструмента                                                             |
| `off`  | Никога не е инжектиран, никога не е изпълним                                                                  |
| `auto` | Оценява се спрямо входящата заявка; инжектира се само ако резултатът е ≥ `AUTO_MIN_SCORE` (по подразбиране 3) |

`auto` е по подразбиране за умения, инсталирани на пазара. `enabled=true` и `mode="off"` заедно означават „регистриран, но неактивен“ — превключващ `enabled` чрез наследената колона, също сблъсква `mode` така че по-старите кодови пътища остават последователни (`src/app/api/skills/[id]/route.ts`).

Уменията се инжектират само в заявки, които OmniRoute изпълнява без поточно предаване, така че заявка с `"stream": true` обикновено не получава нищо, независимо от режима. Вижте [Поточно предаване и цикъл на инструмента, притежаван от сървъра](#streaming-and-the-server-owned-tool-loop).

### Статус (изпълнения)

Изпълненията на умения се проследяват в таблицата `skill_executions` със следните статуси (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Кеш на системния регистър

`SkillRegistry` е сингълтон с 60-секунден TTL кеш (`registry.ts:14`). `loadFromDatabase()` е идемпотентен и дедуплира едновременните повиквания чрез `pendingLoad`. Всеки запис (`register`/`unregister`/`unregisterById`) обезсилва кеша. Потърсете версии чрез `getSkillVersions(name)` и `resolveVersion(name, constraint)`.

### Инжектиране в зависимост от доставчика

`injectSkills()` в `src/lib/skills/injection.ts` е входната точка, която превръща регистрираните умения в дефиниции на инструменти, специфични за доставчика:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Името на инструмента е кодирано като `name@version` така че манипулаторът да може да избере правилната версия, когато моделът го извика обратно.

### AUTO точкуване

Когато `mode="auto"`, всяко кандидат умение се оценява спрямо контекста на заявката (`scoreAutoSkill()` в `injection.ts`):

| Сигнал                                                                   | Точки        |
| ------------------------------------------------------------------------ | ------------ |
| Името на умението се появява дословно в контекста                        | +6           |
| Всеки токен за име съответства на контекстен токен                       | +2           |
| Всеки подниз на етикет съответства на контекста                          | +3           |
| Всеки токен за описание съответства на контекста                         | +1           |
| Основната причина съвпада с токен за име                                 | + 2 на жетон |
| Основната причина съвпада с етикет                                       | + 2 на жетон |
| Подсказката за доставчик в етикетите съответства на доставчика на заявка | +2 / −2      |

Инжектират се най-добрите `AUTO_MAX_SKILLS = 5` умения с `score >= AUTO_MIN_SCORE = 3`. Връзките се прекъсват от `installCount` (desc), след това от азбучно име (`injection.ts:225-235`).

### Инструмент за прихващане на повикване

`handleToolCallExecution()` в `src/lib/skills/interception.ts` се извиква от манипулатора на чат, след като възходящият поток върне отговор за извикване на инструмент:

1. `extractToolCalls()` чете специфични за доставчика форми (OpenAI `tool_calls` / Отговори `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Псевдонимите на вградените инструменти (напр. `omniroute_web_search` → `web_search`) се разрешават първо. Вградените манипулатори работят инлайн.
3. Всичко друго минава през `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Резултатите се обединяват обратно в отговора: `tool_results` масив в Chat Completions, `function_call_output` елементи в Responses API и обикновени помощни текстови блокове в Anthropic Messages, тъй като Anthropic приема `tool_result` блокове само в потребителски съобщения. Изключение прави `omniroute_web_search`, който става двойка `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` в контекста на изпълнение може да бъде настроен на `false`, за да позволи само вградено прихващане (използвано от пътеки на заявка, които изрично деактивират дефинирани от потребителя манипулатори).

### Поточно предаване и цикъл на инструменти, собственост на сървъра

Уменията и вградените инструменти за памет се инжектират само в заявки, които OmniRoute изпълнява без поточно предаване (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute прихваща извикванията на инструменти само по пътя без поточно предаване и клиентът за поточно предаване изпълнява сам своите инструменти, така че заявка с `"stream": true` не получава инжектирани инструменти и никога не получава инструмент, който не е декларирал. Изключение е API клиент за поточно предаване на отговори или Claude клиент, насочен към Cursor, който декларира `web_search` инструмент OmniRoute заменя със собствен резервен вариант: OmniRoute изпълнява тази заявка без поточно предаване и възпроизвежда крайния отговор като SSE (`open-sse/handlers/chatCore.ts`), така че следва правилата за непоточно предаване по-долу. Стрийминг агент, който се нуждае от умения или памет, може вместо това да ги извика през MCP с инструментите `omniroute_skills_*` (вижте [Инструменти MCP](#mcp-tools) ) и инструментите `omniroute_memory_*`.

При заявка без стрийминг какво се случва, след като моделът извика инжектирано умение, зависи от флага на функцията `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), който е изключен по подразбиране:

- **Флаг изключен (по подразбиране).** OmniRoute изпълнява умението и добавя резултата към отговора, както е описано в [Прехващане на извикване на инструмент](#tool-call-interception), но не извиква отново модела, така че моделът никога не вижда резултата. При завършвания на чат отговорът все още завършва с извикване на инструмента на модела (`finish_reason: "tool_calls"`) и носи изхода в `tool_results`. За да продължи, клиентът трябва сам да изпрати резултата обратно.
- **Включен флаг.** За завършвания на чат (`/v1/chat/completions`) и Anthropic съобщения (`/v1/messages`), OmniRoute изпраща резултатите от уменията обратно на модела и връща следващия отговор на модела (`src/lib/skills/serverOwnedToolLoop.ts`). Той прави най-много 3 последващи обаждания (`MAX_FOLLOW_UPS`) в рамките на бюджет от 120 секунди (`LOOP_BUDGET_MS`). Цикълът спира рано и отговорът носи резултатите от уменията, събрани до момента, когато моделът също така извиква инструмент, деклариран от клиента, когато изходът на инструмента достигне ограничението на размера си или когато последващият брой или бюджетът за време изтече.

Цикълът работи само за тези два APIs. Той никога не се изпълнява за стрийминг заявки или за отговорите API (`/v1/responses`), каквото и да казва флагът (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Изпълнението му при заявки за поточно предаване се проследява в [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Пътищата за код, който не е вграден (`eval_code`, `execute_command`), се изпълняват в Docker чрез `SandboxRunner` (`src/lib/skills/sandbox.ts`). Всеки контейнер се стартира с:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (когато readOnly=true)
```

Стойности по подразбиране (`SandboxRunner.DEFAULT_CONFIG`):

| Поле             | По подразбиране | Бележки                                                       |
| ---------------- | --------------- | ------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Разделя се на 1000, преди да бъде подадено на `--cpus`        |
| `memoryLimit`    | 256 MB          | Твърдо ограничение                                            |
| `timeout`        | 30000 ms        | Плавно прекратяване чрез `SIGTERM` + `docker kill`            |
| `networkEnabled` | `false`         | Преобразува се в `--network none`                             |
| `readOnly`       | `true`          | Основната ФС е само за четене; `/tmp` и `/workspace` са tmpfs |

`SandboxRunner.kill(id)` и `killAll()` са достъпни за спиране; изпълняващите се контейнери се проследяват в `runningContainers: Map<string, ChildProcess>`.

### Променливи на средата за Sandbox

Конфигурирани чрез `process.env` в `src/lib/skills/builtins.ts`:

| Променлива на средата             | По подразбиране  | Предназначение                                                                                                  |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Ограничение за `file_read` и `file_write`                                                                       |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Ограничение за тялото на отговора от `http_request`                                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Ограничение за stdout/stderr, върнати на извикващата страна                                                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Време за изчакване по подразбиране за команди в sandbox; ограничено до 60 s                                     |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Главен превключвател за изходящ трафик. Задайте `1` или `true`, за да разрешите включване за отделни извиквания |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (вижте по-долу)  | Разделен със запетаи списък с разрешени Docker образи                                                           |

Разрешени образи по подразбиране: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Всички допълнения чрез `SKILLS_ALLOWED_SANDBOX_IMAGES` се обединяват със стойностите по подразбиране; непознатите образи се отхвърлят от `normalizeImage()`.

> Бележка: няма отделна променлива на средата `SKILLS_EXECUTION_TIMEOUT_MS`. Времето за изчакване на обработчика извън sandbox е твърдо зададено на 30 s в `SkillExecutor` (`executor.ts:13`), но може да бъде презаписано по време на изпълнение чрез `skillExecutor.setTimeout(ms)`.

### Изолиране на работното пространство

`file_read` и `file_write` разрешават всеки път спрямо отделно за всеки API ключ работно пространство в `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Обхождането на пътища (`..`) и забранените сегменти (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) се отхвърлят преди каквито и да било дискови операции.

### Подсилване на сигурността на HTTP

`http_request` (`builtins.ts:257`):

- Списък с разрешени методи: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Блокирани изходящи заглавки: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Пренасочванията са деактивирани (`allowRedirect: false`)
- Маршрутизира се чрез `safeOutboundFetch` с `guard: "public-only"` (частните диапазони и диапазоните за обратна връзка са блокирани)
- Отговорът се съкращава при `SKILLS_MAX_HTTP_RESPONSE_BYTES`; клиентът получава `truncated: true`

---

## Съхранение

Схемата се намира в две миграции:

- `src/lib/db/migrations/016_create_skills.sql` — основните таблици `skills` и `skill_executions`, с индекси върху `(api_key_id, name)` и `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — добавя `mode`, `source_provider`, `tags` (JSON), `install_count` към `skills`.

`skill_executions.status` е ограничено на ниво база данни: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Всички крайни точки живеят под `src/app/api/skills/`. Крайните точки за управление (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) изискват** авт** чрез `requireManagementAuth()`. Потоците marketplace/install използват по-лекия `isAuthenticated()` (ключ за сесия или API ).

| Крайна точка | Метод | Цел |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Избройте регистрирани умения. Поддържа `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, пагинация |
| `/api/skills/[id]` | PUT | Актуализирайте `enabled` или `mode` |
| `/api/skills/[id]` | DELETE | Отмяна на регистрацията по id |
| `/api/skills/install` | POST | Инсталирайте персонализирано умение (схема + код на манипулатора) |
| `/api/skills/marketplace` | GET | Търсене в SkillsMP каталога (връща популярните стойности по подразбиране, когато `q` е празен) |
| `/api/skills/marketplace/install` | POST | Инсталирайте SkillsMP умение (изисква активен доставчик = `skillsmp`) |
| `/api/skills/skillssh` | GET | Търсете в каталога skills.sh (`?q=&limit=`, ограничен до 100) |
| `/api/skills/skillssh/install` | POST | Инсталирайте skills.sh умение (изисква активен доставчик = `skillssh`) |
| `/api/skills/executions` | GET | Пагинирана история на изпълнение (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Изпълнете регистрирано умение ad hoc |

Крайната точка `POST /api/skills/executions` връща HTTP `503` със `{ error: "Skills execution is disabled..." }`, когато `settings.skillsEnabled === false` (`executor.ts:42-45`). Операторите могат да превключват главния превключвател от** Настройки → AI** .

### Пример: инсталирайте персонализирано умение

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

`handlerCode` низът е a** търсене на име на манипулатор** — не е изпълним код. Изпълнителят го картографира чрез `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Вместо това инсталациите на Marketplace съхраняват `SKILL.md` текста в това поле: когато моделът извиква такъв инструмент, OmniRoute връща този текст като резултат от инструмента, до 32 000 знака и с известие, когато е бил съкратен. Произволен източник, предоставен от потребителя, не се оценява и не се изпълнява код от пазара.

---

## MCP инструменти

Четири MCP инструмента обгръщат интерфейса за умения (`open-sse/mcp-server/tools/skillTools.ts`). Те се регистрират автоматично при стартирането на MCP сървъра.

| Инструмент                    | Описание                                                                |
| ----------------------------- | ----------------------------------------------------------------------- |
| `omniroute_skills_list`       | Изброява уменията; незадължителни филтри: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Активира/деактивира умение чрез `skillId`                               |
| `omniroute_skills_execute`    | Изпълнява умение с входни данни                                         |
| `omniroute_skills_executions` | Скорошна хронология на изпълненията (по подразбиране 50, максимум 100)  |

Вижте [MCP-SERVER.md](./MCP-SERVER.md) за настройването на транспорта и присвояването на обхвати.

---

## Добавяне на ново вградено умение

1. **Дефинирайте манипулатора** в `src/lib/skills/builtins.ts`. Подпис: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Кодов път в пясъчна среда?** Обадете се `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Използвайте `normalizeImage()` срещу списъка с разрешени.
3. **Път на файловата система?** Винаги минавайте през `resolveWorkspacePath(input, context)` преди да докоснете диска.
4. **Мрежово обаждане?** Използвайте `safeOutboundFetch` с `guard: "public-only"`; дезинфекцирайте заглавките чрез `sanitizeHeaders()`.
5. **Регистрирайте се** чрез добавяне на запис към `builtinSkills`.
6. **Псевдоними на вграден инструмент** (по избор) в `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), ако моделът нагоре по веригата излъчва различно име.
7. **Тестове** в `src/lib/skills/__tests__/` (Vitest).

---

## Добавяне на персонализирано (невградено) умение

1. Регистрирайте обработчика при стартиране на процеса:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Добавете умението чрез `POST /api/skills/install` (полето `handlerCode` трябва да съвпада с името на регистрирания обработчик).
3. Превключете `mode` на `on` или `auto` чрез `PUT /api/skills/[id]`.

---

## Съвети за експлоатация

- **Главен превключвател:** `settings.skillsEnabled = false` блокира всички изпълнения и връща HTTP `503` за `/api/skills/executions`. Регистърът продължава да се зарежда.
- **Ограничаване на изходящия трафик:** оставете `SKILLS_SANDBOX_NETWORK_ENABLED` без зададена стойност (по подразбиране) за напълно изолирана от мрежата пясъчна среда. `networkEnabled: true` за отделно извикване все пак изисква главният механизъм за разрешаване да е активиран.
- **Разрешаване на конкретни образи:** задайте `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, за да разширите списъка с разрешени образи.
- **Одит на изпълненията:** `/dashboard/skills/executions` и `omniroute_skills_executions` изпълняват заявки към `skill_executions`. Успешните изпълнения включват `durationMs`; неуспешните включват `errorMessage`.
- **Инвалидиране на кеша:** извикайте `skillRegistry.invalidateCache()` след ръчни промени в базата данни; в противен случай изчакайте 60 s.
- **Анонимно работно пространство:** когато `apiKeyId` е празно, всички извиквания се хешират към едно и също работно пространство `"anonymous"` — кодът, който отчита споделянето, трябва винаги да подава реален ключ.

---

## Жизнен цикъл на изпълнение (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) е a** единичен** който управлява всяко извикване на умение. Разбирането на неговия жизнен цикъл е от решаващо значение за отстраняване на грешки при изчакване, повторни опити и състояние на изпълнение.

### 5-етапният жизнен цикъл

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

### Конфигурация по подразбиране

| Настройка | По подразбиране | Конфигурируем чрез             |
| --------- | --------------- | ------------------------------ |
| `timeout` | `30000` (30-те) | `skillExecutor.setTimeout(ms)` |

> **важно** : Изпълнителят е един единствен —, извикващ `setTimeout()` засяга всички последващи извиквания глобално. Понастоящем не се поддържат изчаквания за отделни умения; ако имате нужда от различни изчаквания за всяко умение, изпратете отделни процеси или разклонете изпълнителя.

### Стойности на състоянието

От `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Забележка** : Статусът `TIMEOUT` е дефиниран в enum, но е** всъщност не е записано в DB** от текущото изпълнение на изпълнителя — таймаутите се появяват като `ERROR` със съобщението `"Skill execution timed out"`. Статусът enum е запазен за бъдеща употреба.

### Проверка на екзекуциите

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

### Повторно поведение

Изпълнителят не прави повторен опит. Неговият `execute()` метод прави един опит. `maxRetries` все още е поле от конфигурацията на уменията (`SkillConfigSchema` в `src/lib/skills/schemas.ts`, по подразбиране `3`), но изпълнителят не го чете.

Засега повторните опити трябва да се изпълняват в самия манипулатор на умения. Вградените умения се регистрират срещу изпълнителя (напр. `registerBuiltinSkills(executor)`); който и манипулатор да регистрирате, може да обвие свой собствен цикъл за повторен опит:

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

## SkillMode в детайли

Изброяването `SkillMode` (`src/lib/skills/types.ts`) определя **кога и как** се извикват уменията:

```ts
enum SkillMode {
  AUTO = "auto", // LLM решава кога да извика умението
  MANUAL = "manual", // Извиква се само при изрична заявка от потребителя
  HYBRID = "hybrid", // AUTO оценяване + ръчно заместване
}
```

> **Забележка**: Кодовата база дефинира `SkillMode` (AUTO/MANUAL/HYBRID), докато полето `Skill.mode` използва различна структура (`"on" | "off" | "auto"`). Те са свързани, но не са идентични — `SkillMode` служи за политиката на изпълнителя, а `Skill.mode` — за активиране на отделните умения.

### Кога да използвате всеки режим

| Режим    | Поведение на LLM                                                                                  | Случай на употреба                                            |
| -------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `AUTO`   | LLM може да извика умението, когато прецени, че е необходимо                                      | Умения с общо предназначение (четене на файлове, HTTP заявки) |
| `MANUAL` | LLM не може да извика умението; то се задейства само чрез изрично API извикване на `executeSkill` | Чувствителни операции (запис в база данни, плащания)          |
| `HYBRID` | LLM може да предложи умението; потребителят трябва да го потвърди                                 | Умения със странични ефекти, които не са опасни               |

### AUTO оценяване

Когато режимът `AUTO` е активен, всяко кандидат-умение се оценява спрямо контекста
на заявката чрез `scoreAutoSkill()` в `src/lib/skills/injection.ts` — адитивна
система с целочислени точки (съвпадение с името на умението, припокриване на токени
в име/етикет/описание, подсказки от причината във фоновия контекст, бонус/наказание
за подсказка за доставчик). Първите `AUTO_MAX_SKILLS = 5` умения с
`score >= AUTO_MIN_SCORE = 3` се добавят като инструменти, които могат да бъдат
извиквани, като равенствата се разрешават първо по `installCount`, а след това по
име. Вижте пълната таблица с точки в [**Генериране на схема за инструменти → AUTO оценяване**](#auto-scoring)
по-рано в този документ; няма праг с плаваща запетая от типа `0.6` и няма
оценяване в `registry.ts`.

---

## Вграден каталог с умения

OmniRoute се доставя с подбран набор от вградени умения (`src/lib/skills/builtins.ts`). Най-често срещаните:

### Други вградени категории

| Категория | Умения                                                | Режим  |
| --------- | ----------------------------------------------------- | ------ |
| Файл I/O  | `file_read`, `file_write`                             | AUTO   |
| HTTP      | `http_request`                                        | AUTO   |
| Търсене   | `web_search`                                          | AUTO   |
| Код Exec  | `eval_code` (в пясъчна среда JavaScript/Python)       | HYBRID |
| система   | `execute_command` (изпълнение на CLI в пясъчна среда) | MANUAL |

### Добавяне на персонализирано умение

Вижте [Plugin SDK & Интегриране на умения](./PLUGIN_SDK.md) за това как да добавите персонализирано умение чрез системата за добавки.

---

## Вижте също

- [MCP-SERVER.md](./MCP-SERVER.md) — регистриране на MCP инструменти и транспорти
- [A2A-SERVER.md](./A2A-SERVER.md) — жизнен цикъл на A2A задачите и пренасочване към умения
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — въведение за потребители
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — конвейер за заявки и карта на компонентите
- Изходен код: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Тестове: `src/lib/skills/__tests__/integration.test.ts`
