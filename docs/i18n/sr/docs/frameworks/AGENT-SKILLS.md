# OmniRoute Agent Skills Catalog (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Извор истине:** `src/lib/agentSkills/` (каталог, генератор, парсери) + `skills/` директоријум (SKILL.md датотеке)

Вештине агената су структуриране SKILL.md датотеке које подучавају спољне агенте, MCP клијенте и A2A оркестраторе како да користе OmniRoute-ове REST API и CLI. За разлику од [Омни вештина](./SKILLS.md) (које су дефиниције LLM алата које се извршавају унутар OmniRoute), вештине агента су _документациони каталог_ — статичка ознака која се може унети директно у контекст агента.

---

## Преглед

Каталог садржи** 45 Вештине агента** (23 REST API + 21 CLI + 1 радни ток конфигурације). Свака вештина има:

- А** канонски ID** (`omni-auth`, `cli-serve`, итд.)
- А**SKILL.md** датотека у `skills/{id}/SKILL.md` са YAML фронтматтер (`name`, `description`) + богата маркдовн боди
- **REST крајње тачке** (API вештине) или**CLI подкоманде** (CLI вештине) изведено из OpenAPI спец и CLI регистра
- А**GitHub сирово URL** за преузимање уживо: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Архитектура

```
src/shared/constants/agentSkills.ts    — уређена листа од 45 ставки (назив/опис/категорија/област/икона)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() уписује SKILL.md у skills/{id}/
  openapiParser.ts                     — издваја REST крајње тачке из docs/openapi.yaml
  cliRegistryParser.ts                 — издваја CLI поткоманде из bin/cli-registry.ts
  schemas.ts                           — Zod шеме: AgentSkillSchema, SkillCoverageSchema итд.
  types.ts                             — TypeScript интерфејси: AgentSkill, SkillCoverage итд.

skills/{id}/SKILL.md                   — генерисане + ручно уређене markdown датотеке (укупно 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (захтева аутентификацију)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP алата (листа, преузимање, покривеност)
src/lib/a2a/skills/listCapabilities.ts        — A2A вештина: list-capabilities
```

---

## Формат SKILL.md датотеке

```markdown
---
name: omni-providers
description: "Управљајте везама са добављачима: додајте, тестирајте, ротирајте и уклањајте акредитиве."
---

<!-- генерисано помоћу src/lib/agentSkills/generator.ts; ручне измене ће бити замењене -->

## Преглед

...

## Аутентификација

...

## Крајње тачке

...

<!-- skill:custom-start -->

## Прилагођени одељак (чува се приликом поновног генерисања)

...

<!-- skill:custom-end -->
```

Генератор приликом поновног генерисања чува садржај између `<!-- skill:custom-start -->` и `<!-- skill:custom-end -->`. Десет вештина има ручно уређене прилагођене блокове:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Дисцовери

| Крајња тачка                 | Метод | Опис                                                             | Аутх      |
| :--------------------------- | :---- | :--------------------------------------------------------------- | :-------- |
| `/api/agent-skills`          | GET   | Каталог листе (опционо `?category=api\|cli\|config&area=<area>`) | менаџмент |
| `/api/agent-skills/{id}`     | GET   | Набавите метаподатке о једној вештини                            | менаџмент |
| `/api/agent-skills/{id}/raw` | GET   | Дохвати SKILL.md као `text/markdown`                             | менаџмент |
| `/api/agent-skills/coverage` | GET   | Статистика покривености (колико SKILL.md датотека постоји)       | менаџмент |
| `/api/agent-skills/generate` | POST  | Генератор окидача (dryRun/prune/onlyIds)                         | менаџмент |

Када је пријава на контролну таблу искључена, четири GET руте су отворене и `generate` и даље захтева аутентификацију. Када је пријављивање укључено, додајте `-H "Authorization: Bearer YOUR_KEY"` примерима `GET /api/agent-skills` у овом водичу, са API кључем који има `manage` опсег. Пример GitHub не треба кључ. Пошаљите кључ на другу машину само преко HTTPS.

Пример — наводи све API вештине:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Пример — преузима један SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Откривање MCP-а

Три MCP алатке су регистроване у оквиру опсега `read:catalog`:

| Алатка                            | Опис                                                        |
| :-------------------------------- | :---------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Приказ вештина (опциони филтери `category` / `area`)        |
| `omniroute_agent_skills_get`      | Преузимање метаподатака + SKILL.md за једну вештину по `id` |
| `omniroute_agent_skills_coverage` | Статистика покривености (API/CLI доступно/укупно)           |

Погледајте [MCP-SERVER.md](./MCP-SERVER.md) за повезивање опсега и аутентификацију.

---

## Откривање A2A

A2A вештина `list-capabilities` враћа комплетан каталог од 45 вештина као артефакт у облику markdown табеле. Спољни оркестратори могу да је позову путем:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Прикажи све могућности" }]
  }
}
```

Погледајте [A2A-SERVER.md](./A2A-SERVER.md) за детаље протокола.

---

## Каталог — 45 Скилл IDs

### API вештине (23)

| ID                     | Подручје            | Улазна тачка                         |
| :--------------------- | :------------------ | :----------------------------------- |
| `omni-auth`            | аутх                | Аутх + управљање сесијом             |
| `omni-providers`       | провајдери          | Управљање везом провајдера           |
| `omni-models`          | модели              | Каталог модела и могућности          |
| `omni-combos-routing`  | цомбос-роутинг      | Комбиноване стратегије рутирања      |
| `omni-api-keys`        | апи-кључеви         | API управљање кључевима              |
| `omni-usage-logs`      | евиденције употребе | Дневници коришћења и трошкова        |
| `omni-budget`          | буџета              | Буџетски чувари                      |
| `omni-settings`        | подешавања          | Глобална подешавања                  |
| `omni-proxies`         | пуномоћници         | Управљање проки поолом               |
| `omni-cache`           | цацхе               | Семантичка + промпт кеш меморија     |
| `omni-compression`     | компресије          | Мотори за компресију контекста       |
| `omni-context-rtk`     | цонтект-ртк         | RTK цомпрессион                      |
| `omni-resilience`      | отпорност           | Прекидачи + цоолдовнс                |
| `omni-cli-tools`       | кли-алати           | CLI тоолс REST проки                 |
| `omni-tunnels`         | тунели              | Управљање тунелима                   |
| `omni-sync-cloud`      | синц-цлоуд          | Цлоуд синц                           |
| `omni-db-backups`      | дб-бацкупс          | Резервне копије базе података        |
| `omni-webhooks`        | вебхоокс            | Диспечер догађаја Вебхоок            |
| `omni-mcp`             | мцп                 | MCP сервер (стдио, SSE, HTTP стреам) |
| `omni-agents-a2a`      | agents-a2a          | A2A агент протокол                   |
| `omni-version-manager` | менаџер верзија     | Управљање верзијама и ажурирањима    |
| `omni-inference`       | закључивање         | Директно закључивање / довршавање    |

### CLI вештине (21)

| ID                    | Подручје              | CLI командни корен      |
| :-------------------- | :-------------------- | :---------------------- |
| `cli-serve`           | цли-серве             | `omniroute serve`       |
| `cli-health`          | кли-здравље           | `omniroute health`      |
| `cli-providers`       | кли-провајдери        | `omniroute providers`   |
| `cli-keys`            | кли-тастери           | `omniroute keys`        |
| `cli-models`          | кли-модели            | `omniroute models`      |
| `cli-chat`            | кли-чет               | `omniroute chat`        |
| `cli-routing`         | цли-роутинг           | `omniroute combo`       |
| `cli-resilience`      | кли-отпорност         | `omniroute resilience`  |
| `cli-compression`     | кли-компресија        | `omniroute compression` |
| `cli-contexts`        | кли-контексти         | `omniroute contexts`    |
| `cli-cost-usage`      | кли-трошак-употреба   | `omniroute cost`        |
| `cli-mcp`             | цли-мцп               | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a               | `omniroute a2a`         |
| `cli-tunnel`          | кли-тунел             | `omniroute tunnel`      |
| `cli-backup-sync`     | цли-бацкуп-синц       | `omniroute backup`      |
| `cli-policy-audit`    | кли-политика-ревизија | `omniroute policy`      |
| `cli-batches`         | кли-серије            | `omniroute batches`     |
| `cli-eval`            | кли-евал              | `omniroute eval`        |
| `cli-plugins-skills`  | цли-плугинс-скиллс    | `omniroute plugin`      |
| `cli-setup`           | цли-сетуп             | `omniroute setup`       |
| `cli-skill-collector` | цли-сетуп             | `omniroute skills`      |

### Ток рада конфигурације (1)

| ID                 | Подручје         | Улазна тачка                      |
| :----------------- | :--------------- | :-------------------------------- |
| `config-codex-cli` | цонфиг-цодек-цли | радни ток конфигурације Codex CLI |

---

## Како спољни агенти троше вештине

### 1. Откриће преко REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Откриће преко MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Откриће преко A2A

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

### 4. Директно GitHub сирово преузимање (није потребан сервер)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Генератор

Генератор чита уређени каталог + OpenAPI спецификацију + CLI регистар и уписује `skills/{id}/SKILL.md` за сваку ставку:

```bash
# Преглед (пробно покретање, без уписивања)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Потпуно поновно генерисање
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Поновно генерисање одређених ID-јева
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Одговор генератора је `GeneratorReport`:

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

## Покривеност API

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

## Повезано

- [SKILLS.md](./SKILLS.md) — оквир Omni Skills (убризгавање LLM алата + тржиште)
- [MCP-SERVER.md](./MCP-SERVER.md) — каталог MCP алата (алати `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A протокол (вештина `list-capabilities`)
- `src/lib/agentSkills/` — каталог, генератор, парсери
- `skills/` — генерисане SKILL.md датотеке (45 ставки)
