# OmniRoute A2A Server Documentation (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Протокол Agent-to-Agent v0.3 — OmniRoute като интелигентен агент за маршрутизиране

A2A интерфейсът има две лица:

- **JSON-RPC 2.0** на `POST /a2a` (каноничната входна точка, дефинирана в `src/app/a2a/route.ts`).
- **REST** под `/api/a2a/*` за табла и инструменти (състояние, списък със задачи, отмяна).

Задачите се проследяват от `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL по подразбиране от 5 минути). Уменията се изпращат чрез `A2A_SKILL_HANDLERS` в `src/lib/a2a/taskExecution.ts`.

## Откриване на агента

```bash
curl http://localhost:20128/.well-known/agent.json
```

Връща картата на агента, описваща възможностите, уменията и изискванията за удостоверяване на OmniRoute.

Полето `version` на картата на агента се извлича от `process.env.npm_package_version` (вижте `src/app/.well-known/agent.json/route.ts:13`), така че остава автоматично синхронизирано с `package.json` при всяко издание.

---

## Удостоверяване

Всички заявки към `/a2a` изискват API ключ чрез заглавката `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Ако на сървъра не е конфигуриран API ключ, удостоверяването се пропуска.

## Активиране

A2A се управлява чрез превключвателя **Крайни точки → A2A** и по подразбиране е деактивиран. Когато е деактивиран,
`GET /api/a2a/status` връща `status: "disabled"` и `online: false`; JSON-RPC извикванията към
`POST /a2a` връщат HTTP 503 с JSON-RPC код за грешка `-32000`.

---

## JSON-RPC 2.0 методи

### `message/send` — Синхронно изпълнение

Изпраща съобщение до умение и изчаква пълния отговор.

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

За `smart-routing`, `metadata.combo` е изрично заместване на `metadata.model` за заявката за шлюз; то се изпраща като истинското `model`, а не като игнорирано `x-combo` JSON поле. Нормалният API ключ на шлюза и оторизацията за цел все още се прилагат. Невалидна или празна комбинация се отхвърля.

Резултатът разкрива `requested_combo` (намерение на обаждащия се), `dispatched_model` (действителната заявка за шлюз), `response_model` (отговор на шлюза) и `confirmed_combo`. Последното поле е `null` освен ако шлюзът изрично не идентифицира комбо. регистрационните файлове за решения A2A приписват изпълнение само на потвърдено комбо, запазвайки непотвърдена заявка като `requestedCombo`.

**отговор:**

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

#### Неблокиращ режим — `configuration.returnImmediately`

`message/send` чака умението по подразбиране. Със `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; протоимето `return_immediately` също се приема), отговорът се връща веднага щом задачата бъде създадена, докато умението продължава да работи. Следвайте задачата с `tasks/get` докато състоянието й стане `completed` (артефактите са върху задачата), `failed` (умение, което се провали, оставя един `error` артефакт, носещ съобщението; задача, която надживява своя TTL има празен `artifacts` масив и последният й запис в `events` носи съобщението, `Task expired` или `TTL expired`) или `cancelled`. Резултатът от умението `metadata` (за `smart-routing`: обяснение на маршрута, разходна обвивка, присъда на политиката) не се съхранява в задачата: `tasks/get` връща артефактите и само блокиращият отговор или потокът носи тези метаданни.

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

**отговор:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Извикана като `SendMessage`, същата заявка отговаря на `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. След това A2A 1.0 клиент следва задачата с `GetTask` и я спира с `CancelTask`.

Една задача живее 5 минути: една, която все още се изпълнява, когато нейният TTL изтече, е отбелязана `failed`. Умението `smart-routing` също ограничава своето повикване нагоре, 30 s по подразбиране; задайте `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` за по-дълги заявки.

### `message/stream` — SSE Поточно предаване

Същото като `message/send`, но връща изпратени от сървъра събития за поточно предаване в реално време.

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

**SSE събития:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Статус на задачата за заявка

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Името на A2A 1.0 е `GetTask`, със задачата в `params.id`. Неговият резултат е самата задача, без `task` обвивка: състоянието е в `status.state` (`"TASK_STATE_COMPLETED"`), текстът на завършена задача е в `artifacts` и в `status.message`, а неуспешната задача казва защо в `status.message`.

### `tasks/cancel` — Отмяна на задача

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Името на A2A 1.0 е `CancelTask`. Той връща задачата по начина, по който го прави `GetTask`, със състоянието `"TASK_STATE_CANCELED"`.

---

## Налични умения

OmniRoute разкрива 6 A2A умения, свързани в `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Всеки модул за умения живее в `src/lib/a2a/skills/`.

| Умение                      | ID                   | Описание                                                                                                                                                               | Етикети                    | Примери                                                      |
| :-------------------------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------- | :----------------------------------------------------------- |
| Интелигентно маршрутизиране | `smart-routing`      | Насочва подкана през оптималния provider/combo, използвайки + точкуването на комбинираната машина на OmniRoute                                                         | маршрутизиране, доставчици | „Маршрутизиране на тази подкана чрез най-добрия модел“       |
| Управление на квоти         | `quota-management`   | Отчита състоянието на квотата за всеки доставчик, помага на обаждащите се да решат кога да throttle/switch                                                             | квота, доставчици          | „Проверете квотата за антропик“                              |
| Откриване на доставчик      | `provider-discovery` | Списъци с инсталирани доставчици с възможности, флагове за безплатни нива, състояние OAuth                                                                             | доставчици, откритие       | „Какви доставчици са налични?“                               |
| Анализ на разходите         | `cost-analysis`      | Оценява цената на request/conversation като се има предвид скорошното използване + в каталога                                                                          | цена, използване           | „Приблизителна цена за този разговор“                        |
| Здравен доклад              | `health-report`      | Агрегати прекъсвач, охлаждане, състояние на блокиране за всеки доставчик                                                                                               | здраве, устойчивост        | „Показване на здравословното състояние на всички доставчици“ |
| Списък с възможности        | `list-capabilities`  | Връща пълния каталог с умения на агент с 45 записа (23 API + 21 CLI + 1 конфигурация) като таблица за маркиране с необработен SKILL.md URLs за инжектиране на контекст | каталог, откритие, умения  | „Избройте всички OmniRoute възможности“                      |

> Картата на агента трябва да се поддържа в съответствие с живия каталог на 590 доставчици; броят на доставчиците и free/no-auth метаданните се извличат от регистъра по време на изпълнение.

### `list-capabilities` Подробности за умение

Умението `list-capabilities` е особено полезно за външни агенти, които трябва да открият какво излага OmniRoute, преди да изпратят API повиквания. Той връща структуриран артефакт на таблица за маркиране:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Всеки ред включва колоната `rawUrl`, така че агентите могат незабавно да извлекат пълния SKILL.md. Полето `metadata.totalSkills` отразява размера на каталога (45 днес). Внедряване: `src/lib/a2a/skills/listCapabilities.ts`. Вижте също [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (спомагателен)

JSON-RPC крайната точка `/a2a` е каноничната входна точка A2A. REST крайните точки по-долу осигуряват спомагателен достъп за табла за управление и външни инструменти:

| Крайна точка                 | Метод | Описание                                                      | авт                                                                                                           |
| :--------------------------- | :---- | :------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------ |
| `/api/a2a/status`            | GET   | Състояние на сървъра, регистрирани умения                     | (публичен)                                                                                                    |
| `/api/a2a/tasks`             | GET   | Избройте задачи с филтри                                      | управление или API ключ (вижте по-долу)                                                                       |
| `/api/a2a/tasks/[id]`        | GET   | Вземете задача от ID                                          | управление или API ключ (вижте по-долу)                                                                       |
| `/api/a2a/tasks/[id]/cancel` | POST  | Отменете изпълняваната задача                                 | управление или API ключ (вижте по-долу)                                                                       |
| `/.well-known/agent.json`    | GET   | Карта на агент (откриване A2A )                               | (публичен, кеширан 3600s)                                                                                     |
| `/api/a2a/tasks`             | POST  | Входящо делегиране към OmniConductor флота (Диригент PRD RF5) | същото като `GET`, плюс `OMNIROUTE_API_KEY` ако е зададено, докато `REQUIRE_API_KEY` е изключен; `a2aEnabled` |

Кой ще достигне до `/api/a2a/tasks*` маршрутите зависи от настройките за вход и API-ключ:

- `requireLogin=true` (по подразбиране): междинният софтуер допуска само идентификационни данни за управление (сесия на таблото, ключ `manage` -scope API, токен за достъп `oma_` ) и `OMNIROUTE_API_KEY`. Обикновен ключ за извод получава `403`. В заглавката `Authorization` междинният софтуер приема само `OMNIROUTE_API_KEY` като `Bearer <key>`; гол ключ или раздел след `Bearer` получава `401`.
- `requireLogin=false` или прозореца за обратна връзка преди включване: с `REQUIRE_API_KEY=true` всеки валиден OmniRoute API ключ или удостоверение за управление се приема и анонимните обаждащи се получават `401`; с изключен `REQUIRE_API_KEY` маршрутите са отворени.
- `POST /api/a2a/tasks` допълнително изисква `OMNIROUTE_API_KEY` в заглавката `Authorization`, когато тази променлива е зададена и `REQUIRE_API_KEY` е изключен. Други заглавки, като `x-api-key`, не се броят там. При изключено влизане или преди влизане ключът преминава със или без префикс `Bearer` ; с включено влизане само `Bearer <key>` преминава през междинния софтуер.

Когато се изискват идентификационни данни, `read` -scope `oma_` токен работи само за `GET`.

**Делегиране на входящ проводник (`POST /api/a2a/tasks`):** външни A2A агенти делегират работа по кодиране на OmniConductor флота чрез OmniRoute. Тяло: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — могат да се делегират само умения за флота на кондуктора (тези, обявени в картата на агента); `metadata.conductor.repo.url` е необходим (паркът работи на git repos). Маршрутът се преобразува в `POST /v1/tasks` на хъба, използвайки `CONDUCTOR_ORCHESTRATOR_TOKEN` от страна на сървъра (резервен `CONDUCTOR_HUB_TOKEN`) и връща `201 { conductor_task_id, state: "submitted" }`; състоянията на задачите се връщат обратно през SSE→A2A огледалото (RF1) и се виждат чрез `GET /api/a2a/tasks?skill=conductor`.

---

## Добавяне на ново умение

1. **Създайте файл с умения:** `src/lib/a2a/skills/<your-skill>.ts`

   Експортирайте асинхронна функция `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Следвайте формата на съществуващите умения като `smartRouting.ts`. Ако умението извика обратно в OmniRoute през HTTP, създайте заглавките с `buildSelfLoopHeaders(caller)` от `src/lib/a2a/selfLoopAuth.ts` така че повикването да се изпълнява с ключа на повикващия A2A, а не `OMNIROUTE_API_KEY`, и предайте `redirect: "error"` на `fetch` така че пренасочването никога да не получи ключа. Помощникът изгражда само заглавки; всяко умение задава самата политика за пренасочване. Той хвърля `UnsafeSelfLoopTargetError` вместо да прикачва ключ, когато разрешеният базов URL е обикновен http извън частната мрежа (loopback, име на контейнер или услуга и частни адреси са добри) или притежава идентификационни данни, така че умение, което поглъща отхвърлени повиквания, трябва да хвърли отново тази грешка.

2. **Манипулатор на регистъра:** в `src/lib/a2a/taskExecution.ts` добавете запис към `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Разкриване в картата на агента:** в `src/lib/a2a/agentCardMetadata.ts` (споделено от `/.well-known/agent.json` и `/.well-known/agent-card.json`), добавете към масива `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Напишете тестове:** `tests/unit/a2a-<your-skill>.test.ts`. Cover щастлив път + грешка път.

5. **Документ** новото умение в `Available Skills` таблицата на този файл.

---

## TTL на задачите

Задачите изтичат след `ttlMinutes` (по подразбиране 5 минути) — конфигурира се в конструктора на `A2ATaskManager` в `src/lib/a2a/taskManager.ts:82`. За да го персонализирате, създайте разклонение на инстанцирането на `A2ATaskManager` и подайте различна стойност (напр. `new A2ATaskManager(15)` за TTL от 15 минути). Фонов интервал проверява за изтекли задачи на всеки 60 секунди.

---

## Жизнен цикъл на задачите

```
подадена → изпълнява се → завършена
                        → неуспешна
                        → отменена
```

- По подразбиране задачите изтичат след 5 минути (вижте [TTL на задачите](#task-ttl))
- Крайни състояния: `completed`, `failed`, `cancelled`
- Дневникът на събитията проследява всеки преход между състоянията

---

## Кодове за грешки

| Код    | Значение                                |
| :----- | :-------------------------------------- |
| -32700 | Грешка при анализиране (невалиден JSON) |
| -32600 | Невалидна заявка / Неупълномощен        |
| -32601 | Методът или умението не е намерено      |
| -32602 | Невалидни параметри                     |
| -32603 | Вътрешна грешка                         |
| -32000 | A2A крайната точка е деактивирана       |

---

## Примери за интегриране

### Python (заявки)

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

### TypeScript (извличане)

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
