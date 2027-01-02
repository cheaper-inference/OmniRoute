# OmniRoute Agent Skills Catalog (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Източник на истината:** `src/lib/agentSkills/` (каталог, генератор, парсери) + `skills/` директория (SKILL.md файлове)

Agent Skills са структурирани SKILL.md файлове, които учат външни агенти, MCP клиенти и A2A оркестратори как да използват OmniRouteREST и API на CLI. За разлика от [Omni Skills](./SKILLS.md) (които са дефиниции на инструменти LLM, изпълнявани в OmniRoute), Agent Skills са _документационен каталог_ — статичен маркдаун, който може да бъде въведен директно в контекста на агента.

---

## Преглед

Каталогът съдържа** 45 агентски умения** (23 REST API + 21 CLI + 1 работен поток за конфигурация). Всяко умение има:

- А** каноничен ID** (`omni-auth`, `cli-serve` и т.н.)
- А**SKILL.md** файл в `skills/{id}/SKILL.md` с YAML frontmatter (`name`, `description`) + rich markdown body
- **REST крайни точки** (API умения) или**CLI подкоманди** (CLI умения), получени от OpenAPI spec и CLI регистър
- А**GitHub суров URL** за извличане на живо: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Архитектура

```
src/shared/constants/agentSkills.ts    — Подбран списък с 45 записа (име/описание/категория/област/икона)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() записва SKILL.md в skills/{id}/
  openapiParser.ts                     — извлича REST крайни точки от docs/openapi.yaml
  cliRegistryParser.ts                 — извлича CLI подкоманди от bin/cli-registry.ts
  schemas.ts                           — Zod схеми: AgentSkillSchema, SkillCoverageSchema и т.н.
  types.ts                             — TypeScript интерфейси: AgentSkill, SkillCoverage и т.н.

skills/{id}/SKILL.md                   — Генерирани + ръчно редактирани markdown файлове (общо 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (изисква удостоверяване)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP инструмента (списък, извличане, покритие)
src/lib/a2a/skills/listCapabilities.ts        — A2A умение: list-capabilities
```

---

## Формат на SKILL.md

```markdown
---
name: omni-providers
description: "Управлявайте връзките с доставчици: добавяйте, тествайте, подменяйте и премахвайте идентификационни данни."
---

<!-- генерирано от src/lib/agentSkills/generator.ts; ръчните редакции ще бъдат презаписани -->

## Общ преглед

...

## Удостоверяване

...

## Крайни точки

...

<!-- skill:custom-start -->

## Персонализиран раздел (запазва се при повторно генериране)

...

<!-- skill:custom-end -->
```

При повторно генериране генераторът запазва съдържанието между `<!-- skill:custom-start -->` и `<!-- skill:custom-end -->`. Десет умения имат ръчно редактирани персонализирани блокове:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Крайна точка                 | Метод | Описание                                                               | авт        |
| :--------------------------- | :---- | :--------------------------------------------------------------------- | :--------- |
| `/api/agent-skills`          | GET   | Каталог със списък (по избор `?category=api\|cli\|config&area=<area>`) | управление |
| `/api/agent-skills/{id}`     | GET   | Вземете метаданни за едно умение                                       | управление |
| `/api/agent-skills/{id}/raw` | GET   | Извличане на SKILL.md като `text/markdown`                             | управление |
| `/api/agent-skills/coverage` | GET   | Статистика на покритието (колко SKILL.md файла съществуват)            | управление |
| `/api/agent-skills/generate` | POST  | Задействащ генератор (dryRun/prune/onlyIds)                            | управление |

Когато влизането в таблото е изключено, четирите GET маршрута са отворени и `generate` все още изисква удостоверяване. Когато влизането е включено, добавете `-H "Authorization: Bearer YOUR_KEY"` към примерите `GET /api/agent-skills` в това ръководство с ключ API, който има обхват `manage`. Примерът GitHub не се нуждае от ключ. Изпратете ключа на друга машина само през HTTPS.

Пример — изброява всички API умения:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Пример — извлича единичен SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Откриване чрез MCP

Три MCP инструмента са регистрирани в обхвата `read:catalog`:

| Инструмент                        | Описание                                                    |
| :-------------------------------- | :---------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Списък с умения (незадължителни филтри `category` / `area`) |
| `omniroute_agent_skills_get`      | Получаване на метаданни + SKILL.md за едно умение по `id`   |
| `omniroute_agent_skills_coverage` | Статистика за покритието (налични/общо за API/CLI)          |

Вижте [MCP-SERVER.md](./MCP-SERVER.md) за свързването на обхвата и удостоверяването.

---

## Откриване чрез A2A

A2A умението `list-capabilities` връща пълния каталог от 45 умения като артефакт с markdown таблица. Външните оркестратори могат да го извикат чрез:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "List all capabilities" }]
  }
}
```

Вижте [A2A-SERVER.md](./A2A-SERVER.md) за подробности относно протокола.

---

## Каталог — 45 Умение IDs

### API умения (23)

| ID                     | Площ                                 | Входна точка                            |
| :--------------------- | :----------------------------------- | :-------------------------------------- |
| `omni-auth`            | авт                                  | Управление + сесии за удостоверяване    |
| `omni-providers`       | доставчици                           | Управление на връзката на доставчика    |
| `omni-models`          | модели                               | Каталог с модели и възможности          |
| `omni-combos-routing`  | комбо-маршрутизиране                 | Комбинирани стратегии за маршрутизиране |
| `omni-api-keys`        | api-ключове                          | API управление на ключове               |
| `omni-usage-logs`      | регистрационни файлове за използване | Дневници за използване и разходи        |
| `omni-budget`          | бюджет                               | Бюджетни пазачи                         |
| `omni-settings`        | настройки                            | Глобални настройки                      |
| `omni-proxies`         | пълномощници                         | Управление на прокси пул                |
| `omni-cache`           | кеш памет                            | Семантичен + промпт кеш                 |
| `omni-compression`     | компресия                            | Машини за компресиране на контекста     |
| `omni-context-rtk`     | контекст-rtk                         | RTK компресия                           |
| `omni-resilience`      | устойчивост                          | Разхлаждания на прекъсвачи +            |
| `omni-cli-tools`       | cli-инструменти                      | CLI инструменти REST прокси             |
| `omni-tunnels`         | тунели                               | Управление на тунели                    |
| `omni-sync-cloud`      | синхронизиращ облак                  | Синхронизиране в облак                  |
| `omni-db-backups`      | db-бекъпи                            | Архивиране на бази данни                |
| `omni-webhooks`        | уеб кукички                          | Диспечер на събития на Webhook          |
| `omni-mcp`             | mcp                                  | MCP сървър (stdio, SSE, HTTP поток)     |
| `omni-agents-a2a`      | agents-a2a                           | A2A агент протокол                      |
| `omni-version-manager` | мениджър на версиите                 | Управление на версии и актуализации     |
| `omni-inference`       | умозаключение                        | Директен извод/завършване               |

### CLI умения (21)

| ID                    | Площ               | Корен на командата CLI  |
| :-------------------- | :----------------- | :---------------------- |
| `cli-serve`           | cli-serve          | `omniroute serve`       |
| `cli-health`          | cli-здраве         | `omniroute health`      |
| `cli-providers`       | cli-доставчици     | `omniroute providers`   |
| `cli-keys`            | cli-ключове        | `omniroute keys`        |
| `cli-models`          | cli-модели         | `omniroute models`      |
| `cli-chat`            | кли-чат            | `omniroute chat`        |
| `cli-routing`         | cli-маршрутизиране | `omniroute combo`       |
| `cli-resilience`      | cli-устойчивост    | `omniroute resilience`  |
| `cli-compression`     | cli-компресия      | `omniroute compression` |
| `cli-contexts`        | cli-контексти      | `omniroute contexts`    |
| `cli-cost-usage`      | cli-cost-usage     | `omniroute cost`        |
| `cli-mcp`             | cli-mcp            | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a            | `omniroute a2a`         |
| `cli-tunnel`          | cli-тунел          | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync    | `omniroute backup`      |
| `cli-policy-audit`    | cli-политика-одит  | `omniroute policy`      |
| `cli-batches`         | cli-партиди        | `omniroute batches`     |
| `cli-eval`            | cli-eval           | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills | `omniroute plugin`      |
| `cli-setup`           | cli-настройка      | `omniroute setup`       |
| `cli-skill-collector` | cli-настройка      | `omniroute skills`      |

### Работен процес за конфигуриране (1)

| ID                 | Площ             | Входна точка                                |
| :----------------- | :--------------- | :------------------------------------------ |
| `config-codex-cli` | config-codex-cli | работен поток за конфигуриране на CLI Codex |

---

## Как външни агенти консумират умения

### 1. Откриване чрез REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Откриване чрез MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Откриване чрез A2A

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

### 4. Директно извличане GitHub raw (не е необходим сървър)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Генератор

Генераторът прочита ръчно подбрания каталог, OpenAPI спецификацията и регистъра на CLI и записва `skills/{id}/SKILL.md` за всеки запис:

```bash
# Преглед (пробно изпълнение без записване)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Пълно повторно генериране
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Повторно генериране на конкретни идентификатори
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Отговорът на генератора е `GeneratorReport`:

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

## Покритие API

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

## Свързани ресурси

- [SKILLS.md](./SKILLS.md) — рамка Omni Skills (добавяне на инструменти към LLM + пазар)
- [MCP-SERVER.md](./MCP-SERVER.md) — каталог с MCP инструменти (инструментите `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A протокол (умението `list-capabilities`)
- `src/lib/agentSkills/` — каталог, генератор, анализатори
- `skills/` — генерирани файлове SKILL.md (45 записа)
