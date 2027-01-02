# OmniRoute A2A Server Documentation (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Протокол Agent-to-Agent v0.3 — OmniRoute як інтелектуальний агент маршрутизації

Інтерфейс A2A має дві форми:

- **JSON-RPC 2.0** за адресою `POST /a2a` (канонічна точка входу, визначена в `src/app/a2a/route.ts`).
- **REST** у просторі `/api/a2a/*` для панелей моніторингу та інструментів (стан, список завдань, скасування).

Завдання відстежуються за допомогою `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL за замовчуванням — 5 хвилин). Навички спрямовуються через `A2A_SKILL_HANDLERS` у `src/lib/a2a/taskExecution.ts`.

## Виявлення агента

```bash
curl http://localhost:20128/.well-known/agent.json
```

Повертає картку агента, яка описує можливості, навички та вимоги до автентифікації OmniRoute.

Поле `version` картки агента отримується з `process.env.npm_package_version` (див. `src/app/.well-known/agent.json/route.ts:13`), тому воно автоматично синхронізується з `package.json` під час кожного випуску.

---

## Автентифікація

Усі запити до `/a2a` вимагають API-ключа в заголовку `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Якщо на сервері не налаштовано API-ключ, автентифікація пропускається.

## Увімкнення

A2A керується перемикачем **Endpoints → A2A** і за замовчуванням вимкнений. Коли його вимкнено,
`GET /api/a2a/status` повідомляє `status: "disabled"` і `online: false`; виклики JSON-RPC до
`POST /a2a` повертають HTTP 503 із кодом помилки JSON-RPC `-32000`.

---

## Методи JSON-RPC 2.0

### `message/send` — Синхронне виконання

Надсилає повідомлення навичці та очікує на повну відповідь.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a hello world in Python"}],
      "metadata": {"model": "auto", "combo": "fast-coding"}
    }
  }'
```

Для `smart-routing` `metadata.combo` є явним перевизначенням `metadata.model` для запиту шлюзу; воно надсилається як справжній `model`, а не як ігноруване поле `x-combo` JSON. Звичайний ключ API шлюзу та авторизація для кожної цілі все ще застосовуються. Недійсний або порожній комбо відхиляється.

Результат розкриває `requested_combo` (намір абонента), `dispatched_model` (фактичний запит шлюзу), `response_model` (відповідь шлюзу) і `confirmed_combo`. Останнє поле – це `null` якщо тільки шлюз явно не визначає комбо. Журнали рішень A2A приписують виконання лише підтвердженому комбо, зберігаючи непідтверджений запит як `requestedCombo`.

**Відповідь:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": {
    "task": { "id": "uuid", "state": "completed" },
    "artifacts": [{ "type": "text", "content": "..." }],
    "metadata": {
      "routing_explanation": "Selected claude-sonnet via provider \"anthropic\" (latency: 1200ms, cost: $0.003)",
      "requested_combo": "fast-coding",
      "confirmed_combo": null,
      "dispatched_model": "fast-coding",
      "response_model": "claude-sonnet",
      "cost_envelope": { "estimated": 0.005, "actual": 0.003, "currency": "USD" },
      "resilience_trace": [
        { "event": "primary_selected", "provider": "anthropic", "timestamp": "..." }
      ],
      "policy_verdict": { "allowed": true, "reason": "within budget and quota limits" }
    }
  }
}
```

#### Неблокуючий режим — `configuration.returnImmediately`

`message/send` за умовчанням очікує навик. З `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; протоім’я `return_immediately` також приймається) відповідь повертається, щойно створюється завдання, а навичка продовжує працювати. Слідкуйте за завданням за допомогою `tasks/get` доки його стан не стане `completed` (артефакти знаходяться в завданні), `failed` (навичка, яка не вдається, залишає один артефакт `error` який передає повідомлення; завдання, яке переживе свій TTL має порожній масив `artifacts`, а його останній запис `events` несе повідомлення, `Task expired` або `TTL expired`) або `cancelled`. Результат навички `metadata` (для `smart-routing`: пояснення маршрутизації, конверт вартості, вердикт політики) не зберігається в завданні: `tasks/get` повертає артефакти, і лише відповідь на блокування або потік переносить ці метадані.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a long report"}],
      "configuration": {"returnImmediately": true}
    }
  }'
```

**Відповідь:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Викликаний як `SendMessage`, той самий запит відповідає `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Потім клієнт A2A 1.0 виконує завдання за допомогою `GetTask` і зупиняє його за допомогою `CancelTask`.

Завдання живе 5 хвилин: одне, яке все ще виконується, коли закінчується його TTL позначається як `failed`. Навичка `smart-routing` також обмежує свій висхідний виклик, 30 с за замовчуванням; встановити `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` для більш довгих запитів.

### `message/stream` — SSE потокове передавання

Те саме, що й `message/send` але повертає події, надіслані сервером, для трансляції в реальному часі.

```bash
curl -N -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/stream",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Explain quantum computing"}]
    }
  }'
```

**Події SSE :**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Статус завдання запиту

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Назва A2A 1.0 — `GetTask` із завданням у `params.id`. Його результатом є саме завдання без обгортки `task` : стан у `status.state` (`"TASK_STATE_COMPLETED"`), текст виконаного завдання в `artifacts` і `status.message`, а невдале завдання вказує чому в `status.message`.

### `tasks/cancel` — Скасувати завдання

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Назва A2A 1.0 — `CancelTask`. Він повертає завдання так, як це робить `GetTask`, зі станом `"TASK_STATE_CANCELED"`.

---

## Доступні навички

OmniRoute розкриває 6 навичок A2A, підключених до `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Кожен модуль навичок знаходиться в `src/lib/a2a/skills/`.

| Майстерність            | ID                   | опис                                                                                                                                                             | Теги                        | Приклади                                     |
| :---------------------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- | :------------------------------------------- |
| Розумна маршрутизація   | `smart-routing`      | Направляє підказку через оптимальний provider/combo за допомогою OmniRoute механізму +.                                                                          | маршрутизація, провайдери   | «Направити цей запит через найкращу модель»  |
| Управління квотами      | `quota-management`   | Звітує про стан квоти для кожного постачальника, допомагає абонентам вирішити, коли використовувати throttle/switch                                              | квота, провайдери           | «Перевірити квоту на антропік»               |
| Виявлення постачальника | `provider-discovery` | Перераховує встановлені постачальники з можливостями, прапорами вільного рівня, статусом OAuth                                                                   | провайдери, відкриття       | "Які постачальники доступні?"                |
| Аналіз витрат           | `cost-analysis`      | Оцінка вартості request/conversation з урахуванням нещодавнього використання + каталогу                                                                          | вартість, використання      | «Оцінка вартості цієї розмови»               |
| Звіт про здоров'я       | `health-report`      | Агрегує автоматичний вимикач, час відновлення, стан блокування для кожного постачальника                                                                         | здоров'я, стійкість         | «Показати стан здоров'я всіх постачальників» |
| Список можливостей      | `list-capabilities`  | Повертає повний каталог навичок агента з 45 записів (23 API + 21 CLI + 1 конфігурація) як таблицю уцінки з необробленим SKILL.md URLs для впровадження контексту | каталог, відкриття, навички | «Перерахувати всі можливості OmniRoute »     |

> Картка агента повинна бути узгоджена з поточним каталогом постачальників 590; кількість провайдерів і метадані free/no-auth отримані з реєстру часу виконання.

### Деталі навичок `list-capabilities`

Навички `list-capabilities` особливо корисні для зовнішніх агентів, яким потрібно дізнатися, що розкриває OmniRoute перш ніж надсилати виклики API. Він повертає артефакт структурованої таблиці розцінок:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Кожен рядок містить стовпець `rawUrl`, щоб агенти могли негайно отримати повний SKILL.md. Поле `metadata.totalSkills` відображає розмір каталогу (сьогодні 45). Реалізація: `src/lib/a2a/skills/listCapabilities.ts`. Дивіться також [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (допоміжний)

Кінцева точка JSON-RPC `/a2a` є канонічною точкою входу A2A. Наведені нижче кінцеві точки REST забезпечують допоміжний доступ до інформаційних панелей і зовнішніх інструментів:

| Кінцева точка                | метод | опис                                                       | Авт                                                                                                         |
| :--------------------------- | :---- | :--------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET   | Статус сервера, зареєстровані навички                      | (публічний)                                                                                                 |
| `/api/a2a/tasks`             | GET   | Список завдань з фільтрами                                 | керування або ключ API (див. нижче)                                                                         |
| `/api/a2a/tasks/[id]`        | GET   | Отримати завдання через ID                                 | керування або ключ API (див. нижче)                                                                         |
| `/api/a2a/tasks/[id]/cancel` | POST  | Скасувати запущене завдання                                | керування або ключ API (див. нижче)                                                                         |
| `/.well-known/agent.json`    | GET   | Картка агента ( виявлення A2A )                            | (публічний, кешований 3600-х)                                                                               |
| `/api/a2a/tasks`             | POST  | Вхідне делегування флоту OmniConductor (Conductor PRD RF5) | те саме, що `GET`, плюс `OMNIROUTE_API_KEY` якщо встановлено, коли `REQUIRE_API_KEY` вимкнено; `a2aEnabled` |

Хто потрапить на маршрути `/api/a2a/tasks*` залежить від логіна та налаштувань API-ключа:

- `requireLogin=true` (за замовчуванням): проміжне програмне забезпечення допускає лише облікові дані керування (сеанс інформаційної панелі, ключ `manage` -scope API, маркер доступу `oma_` ) і `OMNIROUTE_API_KEY`. Простий ключ виведення отримує `403`. У заголовку `Authorization` проміжне програмне забезпечення приймає лише `OMNIROUTE_API_KEY` як `Bearer <key>`; гола клавіша або вкладка після `Bearer` отримує `401`.
- `requireLogin=false` або вікно зворотного зв’язку перед підключенням: за допомогою `REQUIRE_API_KEY=true` приймається будь-який дійсний ключ OmniRoute API або облікові дані керування, а анонімні абоненти отримують `401`; з `REQUIRE_API_KEY` off маршрути відкриті.
- `POST /api/a2a/tasks` додатково вимагає `OMNIROUTE_API_KEY` у заголовку `Authorization` коли цю змінну встановлено, а `REQUIRE_API_KEY` вимкнено. Інші заголовки, такі як `x-api-key`, тут не враховуються. Якщо вхід вимкнено або перед реєстрацією, ключ передається з префіксом `Bearer` або без нього; з увімкненим входом лише `Bearer <key>` проходить повз проміжне програмне забезпечення.

Там, де потрібні облікові дані, маркер `read` -scope `oma_` працює лише для `GET`.

**Делегування вхідного провідника (`POST /api/a2a/tasks`):** зовнішні агенти A2A делегують роботу з кодування парку OmniConductor через OmniRoute. Тіло: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — можна делегувати лише навички парку провідників (ті, що оголошено на картці агента); потрібен `metadata.conductor.repo.url` (флот працює на git repos). Маршрут перетворюється на `POST /v1/tasks` хаба за допомогою `CONDUCTOR_ORCHESTRATOR_TOKEN` на стороні сервера (резервний `CONDUCTOR_HUB_TOKEN`) і повертає `201 { conductor_task_id, state: "submitted" }`; стани завдань повертаються через дзеркало SSE→A2A (RF1) і видимі через `GET /api/a2a/tasks?skill=conductor`.

---

## Додавання нового навику

1. **Створити файл навичок:** `src/lib/a2a/skills/<your-skill>.ts`

   Експортуйте асинхронну функцію `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Дотримуйтеся форми наявних навичок, таких як `smartRouting.ts`. Якщо навичка повертається в OmniRoute через HTTP, створіть заголовки з `buildSelfLoopHeaders(caller)` з `src/lib/a2a/selfLoopAuth.ts`, щоб виклик запускався з ключем абонента A2A, а не `OMNIROUTE_API_KEY`, і передайте `redirect: "error"` в `fetch`, щоб перенаправлення ніколи не отримувало ключ. Помічник створює лише заголовки; кожен навик самостійно встановлює політику перенаправлення. Він викидає `UnsafeSelfLoopTargetError` а не приєднує ключ, коли розв’язаний базовий URL є звичайним http поза межами приватної мережі (шлейф, ім’я контейнера чи служби та приватні адреси підходять) або зберігає облікові дані, тому навичка, яка ковтає відхилені виклики, повинна повторно видавати цю помилку.

2. **Обробник реєстрації:** у `src/lib/a2a/taskExecution.ts` додайте запис до `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Викрити в картці агента:** у `src/lib/a2a/agentCardMetadata.ts` (спільно для `/.well-known/agent.json` і `/.well-known/agent-card.json`), додайте до масиву `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Написати тести:** `tests/unit/a2a-<your-skill>.test.ts`. Cover happy path + error path.

5. **документ** новий навик у таблиці `Available Skills` цього файлу.

---

## TTL завдання

Термін дії завдань спливає через `ttlMinutes` (за замовчуванням — 5 хв) — це налаштовується в конструкторі `A2ATaskManager` у `src/lib/a2a/taskManager.ts:82`. Щоб змінити це значення, створіть власний екземпляр `A2ATaskManager` і передайте інше значення (наприклад, `new A2ATaskManager(15)` для TTL тривалістю 15 хвилин). Фоновий інтервал перевіряє та видаляє прострочені завдання кожні 60 секунд.

---

## Життєвий цикл завдання

```
submitted → working → completed
                    → failed
                    → cancelled
```

- За замовчуванням термін дії завдань спливає через 5 хвилин (див. [TTL завдання](#task-ttl))
- Кінцеві стани: `completed`, `failed`, `cancelled`
- Журнал подій відстежує кожен перехід між станами

---

## Коди помилок

| Код    | Значення                                         |
| :----- | :----------------------------------------------- |
| -32700 | Помилка синтаксичного аналізу (некоректний JSON) |
| -32600 | Некоректний запит / Немає авторизації            |
| -32601 | Метод або навичку не знайдено                    |
| -32602 | Некоректні параметри                             |
| -32603 | Внутрішня помилка                                |
| -32000 | Кінцеву точку A2A вимкнено                       |

---

## Приклади інтеграції

### Python (запити)

```python
import requests

resp = requests.post("http://localhost:20128/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {
        "skill": "smart-routing",
        "messages": [{"role": "user", "content": "Hello"}]
    }
}, headers={"Authorization": "Bearer YOUR_KEY"})

result = resp.json()["result"]
print(result["artifacts"][0]["content"])
print(result["metadata"]["routing_explanation"])
```

### TypeScript (вибірка)

```typescript
const resp = await fetch("http://localhost:20128/a2a", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_KEY",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "1",
    method: "message/send",
    params: {
      skill: "smart-routing",
      messages: [{ role: "user", content: "Hello" }],
    },
  }),
});
const { result } = await resp.json();
console.log(result.metadata.routing_explanation);
```
