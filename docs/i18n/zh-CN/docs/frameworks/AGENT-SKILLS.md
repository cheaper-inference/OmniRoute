# OmniRoute Agent Skills Catalog (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **事实来源：** `src/lib/agentSkills/` （目录、生成器、解析器） + `skills/`目录（SKILL.md文件）

代理技能是结构化的SKILL.md文件，用于教授外部代理、 MCP客户端和A2A协调器如何使用OmniRoute的REST API和CLI。与[Omni Skills](./SKILLS.md) （在OmniRoute内执行的LLM工具定义）不同，Agent Skills 是一个_文档目录_ —静态标记，可以直接输入到代理上下文中。

---

## 概述

目录包含**45 特工技能**（23 REST API + 21 CLI + 1 配置工作流程）。每个技能有：

- 一个**规范ID** （`omni-auth`、 `cli-serve`等）
- 一个**SKILL.md** `skills/{id}/SKILL.md`中的文件，带有YAML frontmatter (`name`, `description`) +丰富的 Markdown 正文
- **REST端点**（API技能）或**CLI命令**（CLI技能）源自OpenAPI规范和CLI注册表
- 一个**GitHub原始URL**对于实时获取： `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## 架构

```
src/shared/constants/agentSkills.ts    — 包含 45 个条目的精选列表（名称/描述/类别/领域/图标）
src/lib/agentSkills/
  catalog.ts                           — getCatalog()、getSkillById()、filterCatalog()、computeCoverage()
  generator.ts                         — generateAgentSkills() 将 SKILL.md 写入 skills/{id}/
  openapiParser.ts                     — 从 docs/openapi.yaml 提取 REST 端点
  cliRegistryParser.ts                 — 从 bin/cli-registry.ts 提取 CLI 子命令
  schemas.ts                           — Zod 模式：AgentSkillSchema、SkillCoverageSchema 等
  types.ts                             — TypeScript 接口：AgentSkill、SkillCoverage 等

skills/{id}/SKILL.md                   — 生成并精选的 Markdown 文件（共 45 个）

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw（text/markdown）
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate（需要身份验证）

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 个 MCP 工具（列表、获取、覆盖率）
src/lib/a2a/skills/listCapabilities.ts        — A2A 技能：list-capabilities
```

---

## SKILL.md 格式

```markdown
---
name: omni-providers
description: "管理提供者连接：添加、测试、轮换和移除凭据。"
---

<!-- 由 src/lib/agentSkills/generator.ts 生成；手动编辑将被覆盖 -->

## 概述

...

## 身份验证

...

## 端点

...

<!-- skill:custom-start -->

## 自定义部分（重新生成时会保留）

...

<!-- skill:custom-end -->
```

生成器在重新生成时会保留 `<!-- skill:custom-start -->` 和 `<!-- skill:custom-end -->` 之间的内容。以下十个技能包含精选的自定义内容块：

`omni-mcp`、`omni-compression`、`cli-providers`、`cli-eval`、`omni-agents-a2a`、`omni-combos-routing`、`omni-auth`、`omni-resilience`、`omni-inference`、`cli-serve`。

---

## REST API发现

| 端点                         | 方法 | 描述                                                     | 授权 |
| :--------------------------- | :--- | :------------------------------------------------------- | :--- |
| `/api/agent-skills`          | GET  | 列出目录（可选`?category=api\|cli\|config&area=<area>`） | 管理 |
| `/api/agent-skills/{id}`     | GET  | 获取单一技能元数据                                       | 管理 |
| `/api/agent-skills/{id}/raw` | GET  | 获取SKILL.md为`text/markdown`                            | 管理 |
| `/api/agent-skills/coverage` | GET  | 覆盖率统计（存在多少个SKILL.md文件）                     | 管理 |
| `/api/agent-skills/generate` | POST | 触发发生器（dryRun/prune/onlyIds）                       | 管理 |

当仪表板登录关闭时，四个GET路由打开， `generate`仍然需要身份验证。当登录打开时，将`-H "Authorization: Bearer YOUR_KEY"`添加到本指南中的`GET /api/agent-skills`示例中，并使用具有`manage`范围的API密钥。 GitHub示例不需要密钥。仅通过HTTPS将密钥发送到另一台机器。

示例—列出所有API技能：

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

示例—获取单个SKILL.md：

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP 发现

在 `read:catalog` 作用域下注册了三个 MCP 工具：

| 工具                              | 描述                                          |
| :-------------------------------- | :-------------------------------------------- |
| `omniroute_agent_skills_list`     | 列出技能（可选 `category` / `area` 筛选条件） |
| `omniroute_agent_skills_get`      | 按 `id` 获取某项技能的元数据和 SKILL.md       |
| `omniroute_agent_skills_coverage` | 覆盖率统计（API/CLI 已有数量/总数）           |

有关作用域连接和认证，请参阅 [MCP-SERVER.md](./MCP-SERVER.md)。

---

## A2A 发现

A2A 技能 `list-capabilities` 以 markdown 表格构件的形式返回完整的 45 项技能目录。外部编排器可以通过以下方式调用它：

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

有关协议详情，请参阅 [A2A-SERVER.md](./A2A-SERVER.md)。

---

## 目录— 45 技能IDs

### API技能 (23)

| ID                     | 区域       | 切入点                            |
| :--------------------- | :--------- | :-------------------------------- |
| `omni-auth`            | 授权       | Auth +会话管理                    |
| `omni-providers`       | 提供者     | 提供者连接管理                    |
| `omni-models`          | 型号       | 型号目录和功能                    |
| `omni-combos-routing`  | 组合路由   | 组合路由策略                      |
| `omni-api-keys`        | API 密钥   | API密钥管理                       |
| `omni-usage-logs`      | 使用日志   | 使用和成本日志                    |
| `omni-budget`          | 预算       | 预算卫士                          |
| `omni-settings`        | 设置       | 全局设置                          |
| `omni-proxies`         | 代理       | 代理池管理                        |
| `omni-cache`           | 缓存       | 语义+提示缓存                     |
| `omni-compression`     | 压缩       | 上下文压缩引擎                    |
| `omni-context-rtk`     | 上下文RTK  | RTK压缩                           |
| `omni-resilience`      | 弹力       | 断路器+冷却时间                   |
| `omni-cli-tools`       | cli工具    | CLI工具REST代理                   |
| `omni-tunnels`         | 隧道       | 隧道管理                          |
| `omni-sync-cloud`      | 同步云     | 云同步                            |
| `omni-db-backups`      | 数据库备份 | 数据库备份                        |
| `omni-webhooks`        | 网络钩子   | Webhook 事件调度程序              |
| `omni-mcp`             | MCP        | MCP服务器（stdio、 SSE、 HTTP流） |
| `omni-agents-a2a`      | agents-a2a | A2A代理协议                       |
| `omni-version-manager` | 版本管理器 | 版本和更新管理                    |
| `omni-inference`       | 推理       | 直接推理/完成                     |

### CLI技能 (21)

| ID                    | 区域          | CLI命令根               |
| :-------------------- | :------------ | :---------------------- |
| `cli-serve`           | 命令行服务    | `omniroute serve`       |
| `cli-health`          | 气候健康      | `omniroute health`      |
| `cli-providers`       | cli 提供者    | `omniroute providers`   |
| `cli-keys`            | CLI键         | `omniroute keys`        |
| `cli-models`          | 气候模型      | `omniroute models`      |
| `cli-chat`            | cli聊天       | `omniroute chat`        |
| `cli-routing`         | cli 路由      | `omniroute combo`       |
| `cli-resilience`      | 气候弹性      | `omniroute resilience`  |
| `cli-compression`     | CLI压缩       | `omniroute compression` |
| `cli-contexts`        | cli 上下文    | `omniroute contexts`    |
| `cli-cost-usage`      | cli 成本使用  | `omniroute cost`        |
| `cli-mcp`             | cli-mcp       | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a       | `omniroute a2a`         |
| `cli-tunnel`          | 气候隧道      | `omniroute tunnel`      |
| `cli-backup-sync`     | cli 备份同步  | `omniroute backup`      |
| `cli-policy-audit`    | cli-策略-审计 | `omniroute policy`      |
| `cli-batches`         | cli 批次      | `omniroute batches`     |
| `cli-eval`            | cli-评估      | `omniroute eval`        |
| `cli-plugins-skills`  | cli 插件技能  | `omniroute plugin`      |
| `cli-setup`           | cli 设置      | `omniroute setup`       |
| `cli-skill-collector` | cli 设置      | `omniroute skills`      |

### 配置工作流程 (1)

| ID                 | 区域           | 切入点                |
| :----------------- | :------------- | :-------------------- |
| `config-codex-cli` | 配置-codex-cli | Codex CLI配置工作流程 |

---

## 外部代理如何使用技能

### 1.通过REST发现

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2.通过MCP发现

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3.通过A2A发现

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

### 4.直接GitHub原始获取（不需要服务器）

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## 发电机

生成器读取策划目录+ OpenAPI spec + CLI注册表并为每个条目写入`skills/{id}/SKILL.md` ：

```bash
# Preview (dry run, no writes)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Full regeneration
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenerate specific IDs
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

生成器响应是`GeneratorReport`：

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

## 覆盖范围API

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

## 相关内容

- [SKILLS.md](./SKILLS.md) — Omni Skills 框架（LLM 工具注入 + 市场）
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP 工具目录（`omniroute_agent_skills_*` 工具）
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A 协议（`list-capabilities` 技能）
- `src/lib/agentSkills/` — 目录、生成器、解析器
- `skills/` — 生成的 SKILL.md 文件（45 个条目）
