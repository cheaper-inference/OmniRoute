# Skills Framework (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **事实来源：** `src/lib/skills/`和`src/app/api/skills/`

OmniRoute公开了一个可扩展的技能框架，该框架允许语言模型（和运算符）组成可重用的功能—从文件系统读取和HTTP请求到沙盒代码执行和策划的市场技能。

技能是版本化的、模式定义的工作单元。 OmniRoute可以将技能作为工具定义注入到出站请求中，拦截从模型返回的工具调用，运行匹配的处理程序，并且在打开服务器拥有的工具循环的非流请求上，将结果反馈给模型，以便对话可以继续（请参阅[流和服务器拥有的工具循环](#streaming-and-the-server-owned-tool-loop)）。该模型永远看不到实现—只看到工具接口。

---

## 特工技能与全能技能

OmniRoute有两个不同但互补的技能系统：

| 方面       | **全能技能**（本文档）                              | **代理技巧**                                                                             |
| :--------- | :-------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| 目的       | LLM工具注入+沙盒执行                                | SKILL.md目录供外部代理发现和使用                                                         |
| 真相来源   | `src/lib/skills/` +市场                             | `src/lib/agentSkills/` + `skills/`目录                                                   |
| 运行时模式 | 注入出站请求，在工具调用事件上执行                  | 静态 Markdown 目录+ REST/MCP/A2A发现端点                                                 |
| 谁使用它   | OmniRoute本身（组合路由、入站LLM呼叫）              | 外部代理、 MCP客户端、 A2A协调器                                                         |
| 数数       | 变量（市场驱动）                                    | 45 个目录条目（23 API + 21 CLI + 1 配置）                                                |
| 格式       | `SkillDefinition`与工具架构+处理程序                | `SKILL.md` frontmatter + markdown body                                                   |
| 发现       | `/api/skills/*` REST + `omniroute_skills_*` MCP工具 | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP工具+ A2A `list-capabilities` |

**全能技能**—是执行引擎，它们定义OmniRoute在LLM调用工具时可以做什么。

**代理技巧**是他们向外部代理解释_如何使用OmniRoute的REST API和CLI的文档目录— ，以及可以直接输入代理提示的结构化SKILL.md文件。

有关代理技能目录、生成器、 MCP工具和A2A技能，请参阅[docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) 。

---

## 概念

### 技能来源

三个技能来源共存于同一个注册表中：

1. **内置技能**(`src/lib/skills/builtins.ts`) —与OmniRoute一起提供。涵盖常见案例：
   - `file_read`、 `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/`下的每个 API 密钥沙箱工作区
   - `http_request` —出站HTTP通过`safeOutboundFetch`和`guard: "public-only"`
   - `web_search` —带缓存的可插入搜索提供程序 (`executeWebSearch`)
   - `eval_code` — Docker 沙盒`node`或`python`执行
   - `execute_command` — Docker 沙盒 shell 命令
2. **SkillsMP** （ OmniRoute市场） —从`https://skillsmp.com/api/v1/skills/search`获取。需要设置中的`skillsmpApiKey` 。
3. **SkillsSH** （`skills.sh`社区目录） —从`https://skills.sh/api/search`获取。无需授权； SKILL.md内容从GitHub raw 中提取。

单个“活动提供程序”控制仪表板从哪个目录安装（`src/lib/skills/providerSettings.ts`）。切换到下面**设置→记忆和技能**。默认值： `skillsmp`。

### 技能识别

技能由`name@version`在内存注册表 (`src/lib/skills/registry.ts`) 中键入。版本必须是 semver (`^\d+\.\d+\.\d+$`)。 `resolveVersion()`理解`^`、 `~`、 `>`、 `>=`、 `<`、 `<=`、 `==`和精确匹配约束。

### 技能模式

每个技能都有一个运行时模式来控制何时注入：

| 模式   | 行为                                                             |
| ------ | ---------------------------------------------------------------- |
| `on`   | 始终作为工具定义注入                                             |
| `off`  | 从未注入，从未执行                                               |
| `auto` | 根据传入请求进行评分；仅在得分≥ `AUTO_MIN_SCORE`时注入（默认 3） |

`auto`是市场安装技能的默认设置。 `enabled=true`和`mode="off"`一起意味着“已注册但不活动” —通过旧列切换`enabled`也会碰撞`mode`因此较旧的代码路径保持一致（`src/app/api/skills/[id]/route.ts`）。

技能仅注入到OmniRoute运行非流式传输的请求中，因此使用`"stream": true`的请求通常不会得到任何内容，无论模式如何。请参阅[流式传输和服务器拥有的工具循环](#streaming-and-the-server-owned-tool-loop)。

### 状态（执行）

`skill_executions`表中跟踪技能执行情况，状态如下 (`src/lib/skills/types.ts`)：

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### 注册表缓存

`SkillRegistry`是一个具有 60 秒TTL缓存 (`registry.ts:14`) 的单例。 `loadFromDatabase()`是幂等的，并通过`pendingLoad`消除并发调用的重复数据。任何写入 (`register`/`unregister`/`unregisterById`) 都会使缓存失效。通过`getSkillVersions(name)`和`resolveVersion(name, constraint)`查找版本。

### 提供者感知注入

`src/lib/skills/injection.ts`中的`injectSkills()`是将注册技能转变为特定于提供者的工具定义的入口点：

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

工具名称被编码为`name@version` ，以便处理程序可以在模型回调时选择正确的版本。

### AUTO评分

当`mode="auto"`时，每个候选技能都会根据请求上下文（ `injection.ts`中的`scoreAutoSkill()` ）进行评分：

| 信号                               | 积分        |
| ---------------------------------- | ----------- |
| 技能名称在上下文中逐字显示         | +6          |
| 每个名称标记都与一个上下文标记匹配 | +2          |
| 每个标签子字符串与上下文匹配       | +3          |
| 每个描述标记都与上下文匹配         | +1          |
| 背景原因与名称标记匹配             | 每个代币+ 2 |
| 背景原因与标签匹配                 | 每个代币+ 2 |
| 标签中的提供者提示与请求提供者匹配 | +2 / −2     |

注入`score >= AUTO_MIN_SCORE = 3`的顶级`AUTO_MAX_SKILLS = 5`技能。关系由`installCount` (desc) 和字母名称 (`injection.ts:225-235`) 打破。

### 工具调用拦截

`src/lib/skills/interception.ts`中的`handleToolCallExecution()`在上游返回工具调用响应后由聊天处理程序调用：

1. `extractToolCalls()`读取特定于提供者的形状（OpenAI `tool_calls` / 响应`function_call`、 Anthropic `tool_use`、 Gemini `functionCalls`）。
2. 首先解析内置工具别名（例如`omniroute_web_search` → `web_search`）。内置处理程序内联运行。
3. 其他任何内容都通过`skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`路由。
4. 结果被拼接回响应中：聊天完成上的`tool_results`数组、响应API上的`function_call_output`项目以及Anthropic消息上的纯助理文本块，因为Anthropic仅接受用户消息中的`tool_result`块。 `omniroute_web_search`是个例外，它变成了`server_tool_use` + `web_search_tool_result`对。

执行上下文中的`customSkillExecutionEnabled`可以设置为`false`以仅允许内置拦截（由显式禁用用户定义处理程序的请求路径使用）。

### 流媒体和服务器拥有的工具循环

技能和内置内存工具仅注入到OmniRoute运行非流式（`open-sse/handlers/chatCore/memorySkillsInjection.ts`）的请求中。 OmniRoute仅在非流式传输路径上拦截工具调用，并且流式客户端本身运行其工具，因此使用`"stream": true`的请求不会获得注入的工具，并且永远不会收到未声明的工具。例外情况是流式响应API客户端或路由到CursorClaude客户端，它声明了`web_search`工具OmniRoute替换为其自己的后备： OmniRoute运行该请求非流式传输并将最终答案重播为SSE (`open-sse/handlers/chatCore.ts`)，因此它遵循下面的非流式规则。需要技能或内存的流代理可以使用`omniroute_skills_*`工具（请参阅[MCP工具](#mcp-tools)）和`omniroute_memory_*`工具通过MCP调用它们。

在非流式请求中，模型调用注入技能后会发生什么取决于`SERVER_OWNED_TOOL_LOOP_ENABLED`功能标志 ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) )，该标志默认情况下处于关闭状态：

- **标记关闭（默认）。** OmniRoute运行技能并将结果添加到响应中，如[工具调用拦截](#tool-call-interception)中所述，但它不会再次调用模型，因此模型永远看不到结果。在聊天完成时，响应仍然以模型的工具调用 (`finish_reason: "tool_calls"`) 结束，并在`tool_results`中携带输出。要继续，客户端必须将结果发送回自己。
- **旗帜开启。**对于聊天完成 (`/v1/chat/completions`) 和Anthropic消息 (`/v1/messages`)， OmniRoute将技能结果发送回模型并返回模型的下一个答案 (`src/lib/skills/serverOwnedToolLoop.ts`)。它在 120 秒预算 (`LOOP_BUDGET_MS`) 内最多进行 3 次后续调用 (`MAX_FOLLOW_UPS`)。当模型还调用客户端声明的工具时，当工具输出达到其大小限制时，或者当后续计数或时间预算用完时，循环会提前停止，并且响应会携带到目前为止收集的技能结果。

该循环仅针对这两个APIs运行。它永远不会针对流请求或响应API (`/v1/responses`) 运行，无论标志显示什么 (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)。在[#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478)中跟踪在流请求上运行它。

---

## Docker 沙箱

非内置代码路径（`eval_code`、`execute_command`）通过 `SandboxRunner`（`src/lib/skills/sandbox.ts`）在 Docker 内运行。每个容器启动时均使用：

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only（当 readOnly=true 时）
```

默认值（`SandboxRunner.DEFAULT_CONFIG`）：

| 字段             | 默认值           | 说明                                              |
| ---------------- | ---------------- | ------------------------------------------------- |
| `cpuLimit`       | 100（= 0.1 CPU） | 传递给 `--cpus` 前除以 1000                       |
| `memoryLimit`    | 256 MB           | 硬限制                                            |
| `timeout`        | 30000 ms         | 通过 `SIGTERM` + `docker kill` 进行软终止         |
| `networkEnabled` | `false`          | 转换为 `--network none`                           |
| `readOnly`       | `true`           | 根文件系统为只读；`/tmp` 和 `/workspace` 为 tmpfs |

提供了用于关闭的 `SandboxRunner.kill(id)` 和 `killAll()`；正在运行的容器记录在 `runningContainers: Map<string, ChildProcess>` 中。

### 沙箱环境变量

通过 `src/lib/skills/builtins.ts` 中的 `process.env` 配置：

| 环境变量                          | 默认值            | 用途                                                        |
| --------------------------------- | ----------------- | ----------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576`（1 MB） | 限制 `file_read` 和 `file_write` 的大小                     |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | 限制 `http_request` 响应正文的大小                          |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | 限制返回给调用方的 stdout/stderr 字符数                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | 沙箱命令的默认超时时间；上限为 60 s                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | 出站访问的总开关。设置为 `1` 或 `true` 可允许按调用选择启用 |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | （见下文）        | 以逗号分隔的 Docker 镜像允许列表                            |

默认允许的镜像：`alpine:3.20`、`node:22-alpine`、`python:3.12-alpine`。通过 `SKILLS_ALLOWED_SANDBOX_IMAGES` 添加的任何镜像都会与默认列表合并；未知镜像会被 `normalizeImage()` 拒绝。

> 注意：不存在单独的 `SKILLS_EXECUTION_TIMEOUT_MS` 环境变量。非沙箱处理程序的超时时间在 `SkillExecutor`（`executor.ts:13`）中硬编码为 30 s，但可在运行时通过 `skillExecutor.setTimeout(ms)` 覆盖。

### 工作区隔离

`file_read` 和 `file_write` 会将每个路径解析为相对于每个 API 密钥专属工作区 `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` 的路径。在执行任何磁盘 I/O 之前，都会拒绝路径遍历（`..`）和禁止的路径段（`.env`、`.git`、`.ssh`、`.omniroute`、`.codex`、`secrets`）。

### HTTP 加固

`http_request`（`builtins.ts:257`）：

- 方法允许列表：`GET, HEAD, POST, PUT, PATCH, DELETE`
- 禁止的出站请求头：`host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- 禁用重定向（`allowRedirect: false`）
- 通过 `safeOutboundFetch` 路由，并使用 `guard: "public-only"`（阻止私有/环回地址范围）
- 响应在达到 `SKILLS_MAX_HTTP_RESPONSE_BYTES` 时截断；客户端会看到 `truncated: true`

---

## 存储

架构位于两个迁移文件中：

- `src/lib/db/migrations/016_create_skills.sql` — 基础 `skills` 和 `skill_executions` 表，并为 `(api_key_id, name)` 和 `(skill_id, status, created_at)` 建立索引。
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — 向 `skills` 添加 `mode`、`source_provider`、`tags`（JSON）和 `install_count`。

`skill_executions.status` 在数据库级别受到约束：`CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`。

---

## REST API

所有端点都位于`src/app/api/skills/`下。管理端点（`/api/skills`、 `/api/skills/[id]`、 `/api/skills/install`）需要**管理授权**通过`requireManagementAuth()`。 marketplace/install流使用较轻的`isAuthenticated()` （会话或API密钥）。

| 端点 | 方法 | 目的 |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | 列出已注册的技能。支持`?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, 分页 |
| `/api/skills/[id]` | PUT | 更新`enabled`或`mode` |
| `/api/skills/[id]` | DELETE | 通过id注销 |
| `/api/skills/install` | POST | 安装自定义技能（处理程序代码+架构） |
| `/api/skills/marketplace` | GET | 搜索SkillsMP目录（当`q`为空时返回流行的默认值） |
| `/api/skills/marketplace/install` | POST | 安装SkillsMP技能（需要活跃的提供者= `skillsmp`） |
| `/api/skills/skillssh` | GET | 搜索skills.sh目录（`?q=&limit=`，上限为 100） |
| `/api/skills/skillssh/install` | POST | 安装skills.sh技能（需要活跃的提供者= `skillssh`） |
| `/api/skills/executions` | GET | 分页执行历史记录 (`?apiKeyId=`) |
| `/api/skills/executions` | POST | 临时执行已注册的技能 |

当`settings.skillsEnabled === false` (`executor.ts:42-45`) 时， `POST /api/skills/executions`端点返回HTTP `503`和`{ error: "Skills execution is disabled..." }` 。操作员可以将主开关从**设置→ AI** 。

### 示例：安装自定义技能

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

`handlerCode`字符串是**处理程序名称查找**—不是可执行代码。执行器通过`skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) 映射它。 Marketplace 安装将`SKILL.md`文本存储在此字段中：当模型调用此类工具时， OmniRoute会返回该文本作为工具结果，最多 32,000 个字符，并在被截断时发出通知。不会评估任意用户提供的源，并且不会执行来自市场的代码。

---

## MCP 工具

四个 MCP 工具封装了技能接口（`open-sse/mcp-server/tools/skillTools.ts`）。它们会在 MCP 服务器启动时自动注册。

| 工具                          | 说明                                                  |
| ----------------------------- | ----------------------------------------------------- |
| `omniroute_skills_list`       | 列出技能，可选筛选条件：`apiKeyId`、`name`、`enabled` |
| `omniroute_skills_enable`     | 通过 `skillId` 启用/禁用技能                          |
| `omniroute_skills_execute`    | 使用输入载荷执行技能                                  |
| `omniroute_skills_executions` | 最近的执行历史记录（默认 50 条，最多 100 条）         |

有关传输设置和作用域分配，请参阅 [MCP-SERVER.md](./MCP-SERVER.md)。

---

## 添加新的内置技能

1. **定义处理程序**在`src/lib/skills/builtins.ts`.签名： `(input, { apiKeyId, sessionId }) => Promise<output>`。
2. **沙盒代码路径？**打电话给`sandboxRunner.run(image, command, env, sandboxConfig({...}))`。对白名单使用`normalizeImage()` 。
3. **文件系统路径？**在接触磁盘之前始终通过`resolveWorkspacePath(input, context)` 。
4. **网络通话？**将`safeOutboundFetch`与`guard: "public-only"`一起使用；通过`sanitizeHeaders()`清理标头。
5. **登记**通过将条目添加到`builtinSkills`。
6. **连接内置工具别名**（可选）在`BUILTIN_TOOL_ALIASES` (`interception.ts:23`) 中，如果上游模型发出不同的名称。
7. **测试**在`src/lib/skills/__tests__/` (Vitest) 中。

---

## 添加自定义（非内置）技能

1. 在进程启动时注册处理程序：
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. 通过 `POST /api/skills/install` 插入技能（`handlerCode` 字段必须与已注册的处理程序名称一致）。
3. 通过 `PUT /api/skills/[id]` 将 `mode` 切换为 `on` 或 `auto`。

---

## 运维提示

- **总开关：** `settings.skillsEnabled = false` 会阻止所有执行，并使 `/api/skills/executions` 返回 HTTP `503`。注册表仍会继续加载。
- **限制出站访问：** 保持 `SKILLS_SANDBOX_NETWORK_ENABLED` 未设置（默认），以实现完全隔离网络的沙箱。每次调用设置 `networkEnabled: true` 时，仍需通过总开关。
- **允许特定镜像：** 设置 `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` 以扩展允许列表。
- **审计执行记录：** `/dashboard/skills/executions` 和 `omniroute_skills_executions` 都会查询 `skill_executions`。成功运行的记录包含 `durationMs`；失败记录包含 `errorMessage`。
- **缓存失效：** 手动编辑数据库后调用 `skillRegistry.invalidateCache()`；否则需等待 60 秒。
- **匿名工作区：** 当 `apiKeyId` 为空时，所有调用都会哈希到同一个 `"anonymous"` 工作区——涉及共享感知的代码应始终传入真实密钥。

---

## 执行生命周期 (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) 是**单例**管理每个技能调用。了解其生命周期对于调试超时、重试和执行状态至关重要。

### 5 阶段生命周期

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

### 默认配置

| 环境      | 默认          | 可配置通过                     |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **重要的**：执行器是一个单例—调用`setTimeout()`会影响全局的所有后续调用。目前不支持按技能超时；如果每个技能需要不同的超时，请提交单独的进程或分叉执行器。

### 状态值

来自`src/lib/skills/types.ts`：

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **笔记**： `TIMEOUT`状态在枚举中定义，但**实际上没有写入DB**当前执行器实现—超时表面为带有消息`"Skill execution timed out"` `ERROR` 。状态枚举保留供将来使用。

### 检查执行情况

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

### 重试行为

执行者不会重试。它的`execute()`方法进行了一次尝试。 `maxRetries`仍然是技能配置的一个字段（ `src/lib/skills/schemas.ts`中的`SkillConfigSchema` ，默认`3`），但执行器不会读取它。

目前，重试必须在技能处理程序本身内部实现。内置技能针对执行者注册（例如`registerBuiltinSkills(executor)`）；无论您注册哪个处理程序都可以包装自己的重试循环：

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

## SkillMode 详解

`SkillMode` 枚举（`src/lib/skills/types.ts`）控制技能在**何时以及如何**被调用：

```ts
enum SkillMode {
  AUTO = "auto", // 由 LLM 决定何时调用该技能
  MANUAL = "manual", // 仅在用户明确请求时调用
  HYBRID = "hybrid", // AUTO 评分 + 手动覆盖
}
```

> **注意**：代码库定义了 `SkillMode`（AUTO/MANUAL/HYBRID），而 `Skill.mode` 字段使用不同的形式（`"on" | "off" | "auto"`）。它们彼此相关但并不相同——`SkillMode` 用于执行器策略，`Skill.mode` 用于控制各个技能是否启用。

### 各模式的适用场景

| 模式     | LLM 行为                                                     | 使用场景                        |
| -------- | ------------------------------------------------------------ | ------------------------------- |
| `AUTO`   | LLM 可在认为有必要时调用该技能                               | 通用技能（文件读取、HTTP 请求） |
| `MANUAL` | LLM 无法调用该技能；仅显式调用 `executeSkill` API 时才会触发 | 敏感操作（数据库写入、支付）    |
| `HYBRID` | LLM 可以建议使用该技能；用户必须确认                         | 具有副作用但并不危险的技能      |

### AUTO 评分

启用 `AUTO` 模式时，`src/lib/skills/injection.ts` 中的 `scoreAutoSkill()` 会根据请求
上下文对每个候选技能进行评分——采用累加式整数计分系统（技能名称匹配、名称/标签/描述中的词元重叠、
后台原因提示、提供者提示加分/减分）。得分最高且满足 `score >= AUTO_MIN_SCORE = 3` 的
`AUTO_MAX_SKILLS = 5` 个技能会被注入为可调用工具；得分相同时，先按 `installCount`、再按名称决定顺序。
完整的分值表请参阅本文档前面的
[**工具架构生成 → AUTO 评分**](#auto-scoring)；这里不存在类似浮点数 `0.6` 的阈值，
`registry.ts` 中也不存在评分逻辑。

---

## 内置技能目录

OmniRoute附带一组精选的内置技能 (`src/lib/skills/builtins.ts`)。最常见的：

### 其他内置类别

| 类别     | 技能                                  | 模式   |
| -------- | ------------------------------------- | ------ |
| 文件I/O  | `file_read`, `file_write`             | AUTO   |
| HTTP     | `http_request`                        | AUTO   |
| 搜索     | `web_search`                          | AUTO   |
| 执行代码 | `eval_code` （沙盒JavaScript/Python） | HYBRID |
| 系统     | `execute_command` （沙盒CLI执行）     | MANUAL |

### 添加自定义技能

请参阅[插件SDK和技能集成，](./PLUGIN_SDK.md)了解如何通过插件系统添加自定义技能。

---

## 另请参阅

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP 工具注册与传输方式
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A 任务生命周期与技能分派
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — 面向用户的介绍
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — 请求管道与组件映射
- 源代码：`src/lib/skills/`、`src/app/api/skills/`、`open-sse/mcp-server/tools/skillTools.ts`
- 测试：`src/lib/skills/__tests__/integration.test.ts`
