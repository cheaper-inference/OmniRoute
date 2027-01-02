# OmniRoute A2A Server Documentation (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — 将 OmniRoute 作为智能路由代理

A2A 接口包含两种形式：

- **JSON-RPC 2.0**：位于 `POST /a2a`（规范入口点，定义于 `src/app/a2a/route.ts`）。
- **REST**：位于 `/api/a2a/*` 下，供仪表盘和工具使用（状态、任务列表、取消）。

任务由 `A2ATaskManager` 跟踪（`src/lib/a2a/taskManager.ts`，默认 TTL 为 5 分钟）。技能通过 `src/lib/a2a/taskExecution.ts` 中的 `A2A_SKILL_HANDLERS` 分派。

## 代理发现

```bash
curl http://localhost:20128/.well-known/agent.json
```

返回描述 OmniRoute 功能、技能和身份验证要求的代理卡片。

代理卡片的 `version` 字段来源于 `process.env.npm_package_version`（参见 `src/app/.well-known/agent.json/route.ts:13`），因此每次发布时都会与 `package.json` 自动保持同步。

---

## 身份验证

所有 `/a2a` 请求都需要通过 `Authorization` 标头提供 API 密钥：

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

如果服务器上未配置 API 密钥，则会跳过身份验证。

## 启用

A2A 由 **Endpoints → A2A** 开关控制，默认处于禁用状态。禁用后，
`GET /api/a2a/status` 会报告 `status: "disabled"` 和 `online: false`；对
`POST /a2a` 的 JSON-RPC 调用会返回 HTTP 503，并包含 JSON-RPC 错误代码 `-32000`。

---

## JSON-RPC 2.0 方法

### `message/send` —同步执行

向技能发送消息并等待完整响应。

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

对于`smart-routing`， `metadata.combo`是网关请求的`metadata.model`的显式覆盖；它作为真正的`model`发送，而不是作为忽略的`x-combo` JSON字段发送。网关的正常 API 密钥和每个目标授权仍然适用。无效或空的组合将被拒绝。

结果公开`requested_combo` （调用者意图）、 `dispatched_model` （实际网关请求）、 `response_model` （网关响应）和`confirmed_combo`。最后一个字段是`null`，除非网关明确标识组合。 A2A决策仅将属性执行记录到已确认的组合，将未确认的请求保留为`requestedCombo`。

**回复：**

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

#### 非阻塞模式— `configuration.returnImmediately`

`message/send`默认等待技能。使用`configuration.returnImmediately: true` （A2A 1.0 `SendMessageConfiguration`；原型名称`return_immediately`也被接受），任务一创建就会返回回复，同时技能继续运行。使用`tasks/get`跟踪任务，直到其状态为`completed` （工件位于任务上）、 `failed` （失败的技能留下一个`error`工件携带消息；超过其TTL寿命的任务有一个空`artifacts`数组，并且其最后`events`条目携带消息`Task expired`或`TTL expired`）或`cancelled`。技能的结果`metadata` （对于`smart-routing`：路由解释、成本包络、策略判决）不存储在任务中： `tasks/get`返回工件，并且只有阻塞答复或流携带该元数据。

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

**回复：**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

称为`SendMessage`，相同的请求回答`{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`。然后， A2A 1.0 客户端使用`GetTask`执行该任务，并使用`CancelTask`停止该任务。

任务的生存时间为 5 分钟：当其TTL过期时仍在运行的任务被标记为`failed`。 `smart-routing`技能也对其上游调用进行了限制，默认30秒；为更长的请求设置`OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS`。

### `message/stream` — SSE流媒体

与`message/send`相同，但返回服务器发送的事件以进行实时流处理。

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

**SSE活动：**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` —查询任务状态

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 名称是`GetTask`，任务在`params.id`中。其结果是任务本身，没有`task`包装器：状态位于`status.state` (`"TASK_STATE_COMPLETED"`) 中，已完成任务的文本位于`artifacts`和`status.message`中，失败的任务在`status.message`中说明原因。

### `tasks/cancel` —取消任务

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 名称是`CancelTask`。它以`GetTask`的方式返回任务，状态为`"TASK_STATE_CANCELED"`。

---

## 可用技能

OmniRoute公开了`src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`中连接的 6 个A2A技能。每个技能模块都位于`src/lib/a2a/skills/`中。

| 技能       | ID                   | 描述                                                                                                        | 标签             | 示例                       |
| :--------- | :------------------- | :---------------------------------------------------------------------------------------------------------- | :--------------- | :------------------------- |
| 智能路由   | `smart-routing`      | 使用OmniRoute的组合引擎+评分通过最佳provider/combo路由提示                                                  | 路由、提供者     | “通过最佳模型路由此提示”   |
| 配额管理   | `quota-management`   | 报告每个提供者的配额状态，帮助调用者决定何时进行throttle/switch                                             | 配额、供应商     | “检查人类配额”             |
| 提供者发现 | `provider-discovery` | 列出已安装的提供者及其功能、免费层标志、 OAuth状态                                                          | 提供者、发现     | “有哪些供应商可用？”       |
| 成本分析   | `cost-analysis`      | 根据目录+最近的使用情况估计request/conversation的成本                                                       | 成本、使用量     | “估计这次对话的成本”       |
| 健康报告   | `health-report`      | 聚合每个提供者的断路器、冷却时间、锁定状态                                                                  | 健康、韧性       | “显示所有提供者的健康状况” |
| 列出能力   | `list-capabilities`  | 返回完整的 45 条目代理技能目录（23 API + 21 CLI + 1 配置）作为降价表，并使用原始SKILL.md URLs进行上下文注入 | 目录、发现、技能 | “列出所有OmniRoute功能”    |

> 代理卡应与实时 590 提供者目录保持一致；提供者计数和free/no-auth数据源自运行时注册表。

### `list-capabilities`技能详情

`list-capabilities`技能对于需要在发送API调用之前发现OmniRoute公开的内容的外部代理特别有用。它返回一个结构化的 Markdown 表工件：

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

每行都包含`rawUrl`列，因此代理可以立即获取完整的SKILL.md。 `metadata.totalSkills`字段反映了目录大小（今天为 45）。实现： `src/lib/a2a/skills/listCapabilities.ts`。另请参见[AGENT-SKILLS.md](./AGENT-SKILLS.md)。

---

## REST API (辅助)

JSON-RPC 端点`/a2a`是规范的A2A入口点。下面的REST端点为仪表板和外部工具提供辅助访问：

| 端点                         | 方法 | 描述                                       | 授权                                                                                      |
| :--------------------------- | :--- | :----------------------------------------- | :---------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET  | 服务器状态、注册技能                       | （民众）                                                                                  |
| `/api/a2a/tasks`             | GET  | 使用过滤器列出任务                         | 管理或API密钥（见下文）                                                                   |
| `/api/a2a/tasks/[id]`        | GET  | 通过ID获取任务                             | 管理或API密钥（见下文）                                                                   |
| `/api/a2a/tasks/[id]/cancel` | POST | 取消正在运行的任务                         | 管理或API密钥（见下文）                                                                   |
| `/.well-known/agent.json`    | GET  | 代理卡（A2A发现）                          | （公共，缓存 3600 秒）                                                                    |
| `/api/a2a/tasks`             | POST | OmniConductor车队入境代表团（指挥PRD RF5） | 与`GET`相同，如果在`REQUIRE_API_KEY`关闭时设置，则加上`OMNIROUTE_API_KEY` ； `a2aEnabled` |

谁可以访问`/api/a2a/tasks*`路由取决于登录和 API 密钥设置：

- `requireLogin=true` （默认）：中间件仅允许管理凭据（仪表板会话、 `manage` -scope API密钥、 `oma_`访问令牌）和`OMNIROUTE_API_KEY`。简单的推理密钥得到`403`。在`Authorization`标头中，中间件仅将`OMNIROUTE_API_KEY`视为`Bearer <key>`； `Bearer`获取`401`后的裸键或制表符。
- `requireLogin=false`，或加入之前的环回窗口：使用`REQUIRE_API_KEY=true`时，任何有效的OmniRoute API密钥或管理凭证都会被接受，匿名调用者将获得`401`； `REQUIRE_API_KEY`关闭后，路线就打开了。
- 当设置该变量且`REQUIRE_API_KEY`关闭时，`POST /api/a2a/tasks`还需要`Authorization`标头中的`OMNIROUTE_API_KEY` 。其他标头（例如`x-api-key`）不计入其中。关闭登录或登录之前，密钥会通过（带或不带`Bearer`前缀）；登录后，只有`Bearer <key>`通过中间件。

在需要凭证的情况下， `read` -scope `oma_`令牌仅适用于`GET`。

**入境指挥委派 (`POST /api/a2a/tasks`):**外部A2A代理通过OmniRoute将编码工作委托给OmniConductor队列。本体： `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` —仅指挥舰队技能（特工卡上公布的技能）可委托； `metadata.conductor.repo.url`是必需的（舰队在 git 存储库上工作）。该路由使用服务器端`CONDUCTOR_ORCHESTRATOR_TOKEN` （后备`CONDUCTOR_HUB_TOKEN`）转换为集线器的`POST /v1/tasks`并返回`201 { conductor_task_id, state: "submitted" }`；任务状态通过SSE→A2A镜像 (RF1) 回流，并通过`GET /api/a2a/tasks?skill=conductor`可见。

---

## 添加新技能

1. **创建技能文件：** `src/lib/a2a/skills/<your-skill>.ts`

   导出异步函数`(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`。遵循`smartRouting.ts`等现有技能的形状。如果技能通过HTTP回调到OmniRoute ，请使用`buildSelfLoopHeaders(caller)`从`src/lib/a2a/selfLoopAuth.ts`构建标头，以便调用使用A2A调用者的密钥（而不是`OMNIROUTE_API_KEY`）运行，并将`redirect: "error"`传递给`fetch`以便重定向永远不会获取密钥。助手仅构建标头；每个技能都会自行设置重定向策略。当解析的基本URL是私有网络之外的普通 http（环回、容器或服务名称以及私有地址都可以）或保存凭据时，它会抛出`UnsafeSelfLoopTargetError`而不是附加密钥，因此吞下拒绝的调用的技能必须重新抛出该错误。

2. **注册处理程序：**在`src/lib/a2a/taskExecution.ts`中，向`A2A_SKILL_HANDLERS`添加一个条目：

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **在代理卡中公开：**在`src/lib/a2a/agentCardMetadata.ts` （由`/.well-known/agent.json`和`/.well-known/agent-card.json`共享）中，追加到`skills`数组：

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **编写测试：** `tests/unit/a2a-<your-skill>.test.ts`.覆盖快乐路径+错误路径。

5. **文档**该文件的`Available Skills`表中的新技能。

---

## 任务 TTL

任务会在 `ttlMinutes` 后过期（默认为 5 分钟）——该值在 `src/lib/a2a/taskManager.ts:82` 的 `A2ATaskManager` 构造函数中配置。如需自定义，请派生 `A2ATaskManager` 实例化逻辑，并传入其他值（例如，使用 `new A2ATaskManager(15)` 将 TTL 设置为 15 分钟）。后台定时任务每 60 秒清理一次过期任务。

---

## 任务生命周期

```
已提交 → 处理中 → 已完成
                 → 失败
                 → 已取消
```

- 默认情况下，任务会在 5 分钟后过期（请参阅[任务 TTL](#task-ttl)）
- 终止状态：`completed`、`failed`、`cancelled`
- 事件日志会记录每次状态转换

---

## 错误代码

| 代码   | 含义                    |
| :----- | :---------------------- |
| -32700 | 解析错误（无效的 JSON） |
| -32600 | 无效请求 / 未授权       |
| -32601 | 未找到方法或技能        |
| -32602 | 无效参数                |
| -32603 | 内部错误                |
| -32000 | A2A 端点已禁用          |

---

## 集成示例

### Python（请求）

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

### TypeScript （获取）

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
