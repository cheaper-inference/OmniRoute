# OmniRoute A2A Server Documentation (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute 作為智慧路由代理程式

A2A 介面有兩種形式：

- **JSON-RPC 2.0**：位於 `POST /a2a`（標準進入點，定義於 `src/app/a2a/route.ts`）。
- **REST**：位於 `/api/a2a/*`，供儀表板與工具使用（狀態、任務清單、取消）。

任務由 `A2ATaskManager` 追蹤（`src/lib/a2a/taskManager.ts`，預設 TTL 為 5 分鐘）。技能透過 `src/lib/a2a/taskExecution.ts` 中的 `A2A_SKILL_HANDLERS` 分派。

## 代理程式探索

```bash
curl http://localhost:20128/.well-known/agent.json
```

傳回描述 OmniRoute 功能、技能及驗證需求的代理程式資訊卡。

代理程式資訊卡的 `version` 欄位來源為 `process.env.npm_package_version`（請參閱 `src/app/.well-known/agent.json/route.ts:13`），因此每次發行時都會與 `package.json` 自動同步。

---

## 驗證

所有 `/a2a` 請求都必須透過 `Authorization` 標頭提供 API 金鑰：

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

若伺服器未設定 API 金鑰，則會略過驗證。

## 啟用

A2A 由 **Endpoints → A2A** 切換開關控制，預設為停用。停用時，
`GET /api/a2a/status` 會回報 `status: "disabled"` 與 `online: false`；對
`POST /a2a` 的 JSON-RPC 呼叫會傳回 HTTP 503，並包含 JSON-RPC 錯誤代碼 `-32000`。

---

## JSON-RPC 2.0 方法

### `message/send` — 同步執行

將訊息傳送至技能，並等待完整回應。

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

對於 `smart-routing`，`metadata.combo` 是閘道請求中對
`metadata.model` 的明確覆寫；它會作為真正的 `model` 傳送，
而不是作為被忽略的 `x-combo` JSON 欄位。閘道的一般 API 金鑰與
各目標授權仍然適用。無效或空白的組合會被拒絕。

結果會公開 `requested_combo`（呼叫者意圖）、`dispatched_model`
（實際的閘道請求）、`response_model`（閘道回應）以及
`confirmed_combo`。除非閘道明確識別出某個組合，否則最後一個欄位會是 `null`。
A2A 決策日誌只會將執行歸因於已確認的組合，並將未確認的請求保留為 `requestedCombo`。

**回應：**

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

### `message/stream` — SSE 串流

與 `message/send` 相同，但會傳回伺服器傳送事件，以進行即時串流。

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

**SSE 事件：**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — 查詢任務狀態

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

### `tasks/cancel` — 取消任務

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

---

## 可用技能

OmniRoute公開了`src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`中連結的 6 個A2A技能。每個技能模組都位於`src/lib/a2a/skills/`。

| 技能       | ID                   | 描述                                                                                                        | 標籤             | 範例                                   |
| :--------- | :------------------- | :---------------------------------------------------------------------------------------------------------- | :--------------- | :------------------------------------- |
| 智慧路由   | `smart-routing`      | 使用OmniRoute的組合引擎+評分透過最佳provider/combo路由提示                                                  | 路由、提供者     | "Route this prompt via the best model" |
| 配額管理   | `quota-management`   | 報告每個提供者的配額狀態，幫助呼叫者決定何時進行throttle/switch                                             | 配額、提供者     | “檢查人類配額”                         |
| 提供者發現 | `provider-discovery` | 列出已安裝的提供者及其功能、免費層標誌、 OAuth狀態                                                          | 提供者、發現     | "What providers are available?"        |
| 成本分析   | `cost-analysis`      | 根據目錄+最近的使用情況估計request/conversation的成本                                                       | 成本、使用量     | “估計這次對話的成本”                   |
| 健康報告   | `health-report`      | 聚合每個提供者的斷路器、冷卻時間、鎖定狀態                                                                  | 健康、韌性       | “顯示所有提供者的健康狀況”             |
| 列出能力   | `list-capabilities`  | 返回完整的 45 條目代理技能目錄（23 API + 21 CLI + 1 配置）作為降價表，並使用原始SKILL.md URLs進行上下文注入 | 目錄、發現、技能 | "List all OmniRoute capabilities"      |

> 代理卡應與即時 412 提供者目錄保持一致；提供者計數和free/no-auth資料源自運行時註冊表。

### `list-capabilities`技能詳情

`list-capabilities`技能對於需要在發送API呼叫之前發現OmniRoute公開的內容的外部代理特別有用。它傳回一個結構化的 Markdown 表工件：

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

每行都包含`rawUrl`列，因此代理可以立即取得完整的SKILL.md。 `metadata.totalSkills`欄位反映了目錄大小（今天為 45）。實作： `src/lib/a2a/skills/listCapabilities.ts`。另請參見[AGENT-SKILLS.md](./AGENT-SKILLS.md) 。

---

## REST API (輔助)

JSON-RPC 端點`/a2a`是規範的A2A入口點。下面的REST端點為儀表板和外部工具提供輔助存取：

| 端點                         | 方法 | 描述                                       | 授權                                                                                      |
| :--------------------------- | :--- | :----------------------------------------- | :---------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET  | 伺服器狀態、註冊技能                       | （民眾）                                                                                  |
| `/api/a2a/tasks`             | GET  | 使用過濾器列出任務                         | 管理或API金鑰（見下文）                                                                   |
| `/api/a2a/tasks/[id]`        | GET  | 透過ID獲取任務                             | 管理或API金鑰（見下文）                                                                   |
| `/api/a2a/tasks/[id]/cancel` | POST | 取消正在運行的任務                         | 管理或API金鑰（見下文）                                                                   |
| `/.well-known/agent.json`    | GET  | 代理卡（A2A發現）                          | （公共，快取 3600 秒）                                                                    |
| `/api/a2a/tasks`             | POST | OmniConductor車隊入境代表團（指揮PRD RF5） | 與`GET`相同，如果在`REQUIRE_API_KEY`關閉時設置，則加上`OMNIROUTE_API_KEY` ； `a2aEnabled` |

誰可以存取`/api/a2a/tasks*`路由取決於登入和 API 金鑰設定：

- `requireLogin=true` （預設）：中間件僅允許管理憑證（儀表板會話、 `manage` -scope API金鑰、 `oma_`存取權杖）和`OMNIROUTE_API_KEY`。簡單的推理密鑰得到`403`。在`Authorization`標頭中，中間件僅將`OMNIROUTE_API_KEY`視為`Bearer <key>`； `Bearer`取得`401`後的裸鍵或製表符。
- `requireLogin=false`，或加入先前的環回視窗：使用`REQUIRE_API_KEY=true`時，任何有效的OmniRoute API密鑰或管理憑證都會被接受，匿名呼叫者將獲得`401`； `REQUIRE_API_KEY`關閉後，路線就打開了。
- 當設定變數且`REQUIRE_API_KEY`關閉時，`POST /api/a2a/tasks`還需要`Authorization`標頭中的`OMNIROUTE_API_KEY` 。其他標頭（例如`x-api-key`）不計入其中。在關閉登入或登入之前，密鑰會通過（有或沒有`Bearer`前綴）；登入後，只有`Bearer <key>`通過中間件。

在需要憑證的情況下， `read` -scope `oma_`令牌僅適用於`GET`。

**入境指揮委派 (`POST /api/a2a/tasks`):**外部A2A代理透過OmniRoute將編碼工作委託給OmniConductor佇列。本體： `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` —僅指揮艦隊技能（特工卡上公佈的技能）可委託； `metadata.conductor.repo.url`是必需的（艦隊在 git 儲存庫上工作）。此路由使用伺服器端`CONDUCTOR_ORCHESTRATOR_TOKEN` （後備`CONDUCTOR_HUB_TOKEN`）轉換為集線器的`POST /v1/tasks`並傳回`201 { conductor_task_id, state: "submitted" }`；任務狀態透過SSE→A2A鏡像 (RF1) 回流，並透過`GET /api/a2a/tasks?skill=conductor`可見。

---

## 新增技能

1. **建立技能文件：** `src/lib/a2a/skills/<your-skill>.ts`

   導出異步函數`(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`。遵循`smartRouting.ts`等現有技能的形狀。如果技能透過HTTP回調到OmniRoute ，請使用`buildSelfLoopHeaders(caller)`從`src/lib/a2a/selfLoopAuth.ts`建立標頭，以便呼叫使用A2A呼叫者的金鑰（而不是`OMNIROUTE_API_KEY`）運行，並將`redirect: "error"`傳遞給`fetch`以便重定向永遠不會取得金鑰。助手僅建立標頭；每個技能都會自行設定重定向策略。當解析的基本URL是私有網路以外的普通 http（環回、容器或服務名稱以及私有位址都可以）或保存憑證時，它會拋出`UnsafeSelfLoopTargetError`而不是附加金鑰，因此吞下拒絕的呼叫的技能必須重新拋出該錯誤。

2. **註冊處理程序：**在`src/lib/a2a/taskExecution.ts`中，在`A2A_SKILL_HANDLERS`中新增一個條目：

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **在代理卡中公開：**在`src/lib/a2a/agentCardMetadata.ts` （由`/.well-known/agent.json`和`/.well-known/agent-card.json`共享）中，追加到`skills`陣列：

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **編寫測試：** `tests/unit/a2a-<your-skill>.test.ts`.覆蓋快樂路徑+錯誤路徑。

5. **文件**該文件的`Available Skills`表中的新技能。

---

## 任務 TTL

任務會在 `ttlMinutes` 後到期（預設為 5 分鐘）— 此設定是在 `src/lib/a2a/taskManager.ts:82` 的 `A2ATaskManager` 建構函式中配置。若要自訂，請分叉 `A2ATaskManager` 的實例化程式碼，並傳入不同的值（例如，使用 `new A2ATaskManager(15)` 設定 15 分鐘的 TTL）。背景計時器每 60 秒會清除一次已到期的任務。

---

## 任務生命週期

```
已提交 → 處理中 → 已完成
                → 失敗
                → 已取消
```

- 任務預設會在 5 分鐘後到期（請參閱[任務 TTL](#task-ttl)）
- 終止狀態：`completed`、`failed`、`cancelled`
- 事件日誌會記錄每次狀態轉換

---

## 錯誤代碼

| 代碼   | 含義                    |
| :----- | :---------------------- |
| -32700 | 解析錯誤（無效的 JSON） |
| -32600 | 無效的請求／未授權      |
| -32601 | 找不到方法或技能        |
| -32602 | 無效的參數              |
| -32603 | 內部錯誤                |
| -32000 | A2A 端點已停用          |

---

## 整合範例

### Python（請求）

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

### TypeScript （取得）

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
