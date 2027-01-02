# OmniRoute Agent Skills Catalog (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Источник истины:** `src/lib/agentSkills/` (каталог, генератор, парсеры) каталог + `skills/` файлы SKILL.md )

Навыки агента — это структурированные файлы SKILL.md API которые обучают внешних агентов, клиентов MCP и оркестраторов A2A использованию OmniRouteREST и CLI. В отличие от [Omni Skills](./SKILLS.md) (которые представляют собой определения инструментов LLM, выполняемые внутри OmniRoute), Agent Skills представляют собой статическую уценку _каталога_ документации_ —, которую можно вводить непосредственно в контекст агента.

---

## Обзор

Каталог содержит** 45 навыков агента** (23 REST API + 21 CLI + 1 рабочий процесс настройки). Каждый навык имеет:

- А** канонический ID** (`omni-auth`, `cli-serve` и т. д.)
- А**SKILL.md** файл в `skills/{id}/SKILL.md` с фронтальной частью YAML (`name`, `description`) тело + с расширенной уценкой
- **конечные точки REST** (навыки API ) или** подкоманды CLI** (навыки CLI ), полученные из спецификации OpenAPI и реестра CLI
- А**GitHub необработанный URL** для прямой выборки: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Архитектура

```
src/shared/constants/agentSkills.ts    — курируемый список из 45 записей (имя/описание/категория/область/значок)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() записывает SKILL.md в skills/{id}/
  openapiParser.ts                     — извлекает конечные точки REST из docs/openapi.yaml
  cliRegistryParser.ts                 — извлекает подкоманды CLI из bin/cli-registry.ts
  schemas.ts                           — схемы Zod: AgentSkillSchema, SkillCoverageSchema и т. д.
  types.ts                             — интерфейсы TypeScript: AgentSkill, SkillCoverage и т. д.

skills/{id}/SKILL.md                   — сгенерированные и курируемые Markdown-файлы (всего 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (требуется аутентификация)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 инструмента MCP (список, получение, покрытие)
src/lib/a2a/skills/listCapabilities.ts        — навык A2A: list-capabilities
```

---

## Формат SKILL.md

```markdown
---
name: omni-providers
description: "Управление подключениями поставщиков: добавление, тестирование, ротация и удаление учётных данных."
---

<!-- сгенерировано src/lib/agentSkills/generator.ts; изменения, внесённые вручную, будут перезаписаны -->

## Обзор

...

## Аутентификация

...

## Конечные точки

...

<!-- skill:custom-start -->

## Пользовательский раздел (сохраняется при повторной генерации)

...

<!-- skill:custom-end -->
```

При повторной генерации генератор сохраняет содержимое между `<!-- skill:custom-start -->` и `<!-- skill:custom-end -->`. Десять навыков содержат курируемые пользовательские блоки:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Дискавери

| Конечная точка               | Метод | Описание                                                                  | Авторизация |
| :--------------------------- | :---- | :------------------------------------------------------------------------ | :---------- |
| `/api/agent-skills`          | GET   | Список каталогов (необязательно `?category=api\|cli\|config&area=<area>`) | управление  |
| `/api/agent-skills/{id}`     | GET   | Получить метаданные одного навыка                                         | управление  |
| `/api/agent-skills/{id}/raw` | GET   | Получить SKILL.md как `text/markdown`                                     | управление  |
| `/api/agent-skills/coverage` | GET   | Статистика покрытия (сколько существует файлов SKILL.md )                 | управление  |
| `/api/agent-skills/generate` | POST  | Триггерный генератор (dryRun/prune/onlyIds)                               | управление  |

Если вход в панель управления отключен, четыре маршрута GET открыты, а `generate` по-прежнему требует аутентификации. Когда вход в систему включен, добавьте `-H "Authorization: Bearer YOUR_KEY"` к примерам `GET /api/agent-skills` в этом руководстве с помощью ключа API, имеющего область действия `manage`. Для примера GitHub ключ не нужен. Отправляйте ключ на другую машину только через HTTPS.

Пример — со списком всех навыков API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Пример — для получения одного SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Обнаружение MCP

В области действия `read:catalog` зарегистрированы три инструмента MCP:

| Инструмент                        | Описание                                                    |
| :-------------------------------- | :---------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Список навыков (необязательные фильтры `category` / `area`) |
| `omniroute_agent_skills_get`      | Получение метаданных и SKILL.md одного навыка по `id`       |
| `omniroute_agent_skills_coverage` | Статистика покрытия (имеется/всего для API/CLI)             |

Настройку областей действия и аутентификацию см. в [MCP-SERVER.md](./MCP-SERVER.md).

---

## Обнаружение A2A

Навык A2A `list-capabilities` возвращает полный каталог из 45 навыков в виде артефакта с таблицей Markdown. Внешние оркестраторы могут вызвать его следующим образом:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Перечисли все возможности" }]
  }
}
```

Подробности протокола см. в [A2A-SERVER.md](./A2A-SERVER.md).

---

## Каталог — 45 Skill IDs

### API Навыки (23)

| ID                     | Область                    | Точка входа                                        |
| :--------------------- | :------------------------- | :------------------------------------------------- |
| `omni-auth`            | авторизация                | Управление сеансом аутентификации +                |
| `omni-providers`       | поставщики                 | Управление подключением к провайдеру               |
| `omni-models`          | модели                     | Каталог моделей и возможности                      |
| `omni-combos-routing`  | комбо-маршрутизация        | Стратегии комбинированной маршрутизации            |
| `omni-api-keys`        | API-ключи                  | управление ключами API                             |
| `omni-usage-logs`      | журналы использования      | Журналы использования и затрат                     |
| `omni-budget`          | бюджет                     | Стражи бюджета                                     |
| `omni-settings`        | настройки                  | Глобальные настройки                               |
| `omni-proxies`         | прокси                     | Управление пулом прокси                            |
| `omni-cache`           | кэш                        | Семантический кэш подсказок +                      |
| `omni-compression`     | сжатие                     | Механизмы сжатия контекста                         |
| `omni-context-rtk`     | контекст-rtk               | сжатие RTK                                         |
| `omni-resilience`      | устойчивость               | Время восстановления автоматических выключателей + |
| `omni-cli-tools`       | Cli-инструменты            | CLI инструменты REST прокси                        |
| `omni-tunnels`         | туннели                    | Управление туннелями                               |
| `omni-sync-cloud`      | синхронизация-облако       | Облачная синхронизация                             |
| `omni-db-backups`      | резервные копии баз данных | Резервные копии базы данных                        |
| `omni-webhooks`        | вебхуки                    | Диспетчер событий вебхука                          |
| `omni-mcp`             | мкп                        | сервер MCP (stdio, SSE, поток HTTP )               |
| `omni-agents-a2a`      | agents-a2a                 | протокол агента A2A                                |
| `omni-version-manager` | менеджер версий            | Управление версиями и обновлениями                 |
| `omni-inference`       | вывод                      | Прямой вывод/дополнения                            |

### CLI Навыки (21)

| ID                    | Область                                 | CLI Корень команды      |
| :-------------------- | :-------------------------------------- | :---------------------- |
| `cli-serve`           | cli-обслуживание                        | `omniroute serve`       |
| `cli-health`          | Кли-здоровье                            | `omniroute health`      |
| `cli-providers`       | cli-провайдеры                          | `omniroute providers`   |
| `cli-keys`            | клавиши управления                      | `omniroute keys`        |
| `cli-models`          | cli-модели                              | `omniroute models`      |
| `cli-chat`            | Кли-чат                                 | `omniroute chat`        |
| `cli-routing`         | cli-маршрутизация                       | `omniroute combo`       |
| `cli-resilience`      | Кли-устойчивость                        | `omniroute resilience`  |
| `cli-compression`     | cli-сжатие                              | `omniroute compression` |
| `cli-contexts`        | Кли-контексты                           | `omniroute contexts`    |
| `cli-cost-usage`      | использование стоимости клика           | `omniroute cost`        |
| `cli-mcp`             | Кли-MCP                                 | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                                 | `omniroute a2a`         |
| `cli-tunnel`          | Кли-туннель                             | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-резервное копирование-синхронизация | `omniroute backup`      |
| `cli-policy-audit`    | Кли-политика-аудит                      | `omniroute policy`      |
| `cli-batches`         | cli-пакеты                              | `omniroute batches`     |
| `cli-eval`            | Кли-оценка                              | `omniroute eval`        |
| `cli-plugins-skills`  | cli-плагины-навыки                      | `omniroute plugin`      |
| `cli-setup`           | Кли-настройка                           | `omniroute setup`       |
| `cli-skill-collector` | Кли-настройка                           | `omniroute skills`      |

### Рабочий процесс настройки (1)

| ID                 | Область                 | Точка входа                         |
| :----------------- | :---------------------- | :---------------------------------- |
| `config-codex-cli` | конфигурация-кодекс-кли | Рабочий процесс настройки Codex CLI |

---

## Как внешние агенты потребляют навыки

### 1. Обнаружение через REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Обнаружение через MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Обнаружение через A2A

```python
import requests

resp = requests.post("https://your-omniroute/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {"skill": "list-capabilities", "messages": [{"role": "user", "content": "list"}]}
})
table = resp.json()["result"]["artifacts"][0]["content"]
# table is a markdown table with all 45 skill IDs + rawUrl columns
```

### 4. Прямая выборка необработанных данных GitHub (сервер не требуется)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Генератор

Генератор считывает подготовленный каталог, спецификацию OpenAPI и реестр CLI, а затем записывает `skills/{id}/SKILL.md` для каждой записи:

```bash
# Предварительный просмотр (пробный запуск без записи)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Полная повторная генерация
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Повторно сгенерировать указанные идентификаторы
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Ответ генератора представляет собой `GeneratorReport`:

```json
{
  "generated": ["omni-providers", "cli-serve"],
  "unchanged": [],
  "pruned": [],
  "orphansDetected": [],
  "errors": []
}
```

---

## Покрытие API

```bash
curl "http://localhost:20128/api/agent-skills/coverage"
```

```json
{
  "api": { "have": 23, "total": 23 },
  "cli": { "have": 21, "total": 21 },
  "config": { "have": 1, "total": 1 },
  "totalSkills": 45,
  "generatedAt": "2026-08-02T00:00:00.000Z"
}
```

---

## Связанные материалы

- [SKILLS.md](./SKILLS.md) — фреймворк Omni Skills (внедрение инструментов LLM + маркетплейс)
- [MCP-SERVER.md](./MCP-SERVER.md) — каталог инструментов MCP (инструменты `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — протокол A2A (навык `list-capabilities`)
- `src/lib/agentSkills/` — каталог, генератор, парсеры
- `skills/` — сгенерированные файлы SKILL.md (45 записей)
