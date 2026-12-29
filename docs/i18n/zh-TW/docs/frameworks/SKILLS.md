# Skills Framework (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md)

---

> **事實來源：** `src/lib/skills/`和`src/app/api/skills/`

OmniRoute公開了一個可擴展的技能框架，該框架允許語言模型（和運算符）組成可重複使用的功能—從檔案系統讀取和HTTP請求到沙盒程式碼執行和策劃的市場技能。

技能是版本化的、模式定義的工作單元。 OmniRoute可以將技能作為工具定義注入到出站請求中，攔截從模型返回的工具呼叫，運行匹配的處理程序，並且在打開伺服器擁有的工具循環的非流請求上，將結果反饋給模型，以便對話可以繼續（請參閱[流和伺服器擁有的工具循環](#streaming-and-the-server-owned-tool-loop)）。此模型永遠看不到實作—只看到工具介面。

---

## Agent Skills vs Omni Skills

OmniRoute有兩個不同但互補的技能係統：

| 方面       | **全能技能**（本文件）                              | **代理技巧**                                                                             |
| :--------- | :-------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| 目的       | LLM工具注入+沙盒執行                                | SKILL.md目錄供外部代理發現和使用                                                         |
| 真相來源   | `src/lib/skills/` +市場                             | `src/lib/agentSkills/` + `skills/`目錄                                                   |
| 運行時模式 | 注入出站請求，在工具呼叫事件上執行                  | 靜態 Markdown 目錄+ REST/MCP/A2A發現端點                                                 |
| 誰使用它   | OmniRoute本身（組合路由、入站LLM呼叫）              | 外部代理、 MCP客戶端、 A2A協調器                                                         |
| 數數       | 變數（市場驅動）                                    | 45 個目錄條目（23 API + 21 CLI + 1 配置）                                                |
| 格式       | `SkillDefinition`與工具模式+處理程序                | `SKILL.md` frontmatter + markdown body                                                   |
| 發現       | `/api/skills/*` REST + `omniroute_skills_*` MCP工具 | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP工具+ A2A `list-capabilities` |

**全能技能**—是執行引擎，它們定義OmniRoute在LLM呼叫工具時可以做什麼。

**代理技巧**是他們向外部代理解釋_如何使用OmniRoute的REST API和CLI的文件目錄— ，以及可以直接輸入代理提示的結構化SKILL.md文件。

有關代理技能目錄、產生器、 MCP工具和A2A技能，請參閱[docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) 。

---

## 概念

### 技能來源

三個技能來源共存於同一個登錄檔：

1. **內建技能**(`src/lib/skills/builtins.ts`) —與OmniRoute一起提供。涵蓋常見案例：
   - `file_read`、 `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/`下的每個 API 金鑰沙箱工作區
   - `http_request` —出站HTTP經由`safeOutboundFetch`和`guard: "public-only"`
   - `web_search` —帶有快取的可插入搜尋提供者 (`executeWebSearch`)
   - `eval_code` — Docker 沙盒`node`或`python`執行
   - `execute_command` — Docker 沙盒 shell 指令
2. **SkillsMP** （ OmniRoute市場） —從`https://skillsmp.com/api/v1/skills/search`取得。需要設定中的`skillsmpApiKey` 。
3. **SkillsSH** （`skills.sh`社區目錄） —從`https://skills.sh/api/search`取得。無需授權； SKILL.md內容從GitHub raw 中提取。

單一「活動提供者」控制儀表板從哪個目錄安裝（`src/lib/skills/providerSettings.ts`）。切換到下面**設定→記憶與技能**。預設值： `skillsmp`。

### 技能識別

技能由`name@version`在記憶體註冊表 (`src/lib/skills/registry.ts`) 中鍵入。版本必須是 semver (`^\d+\.\d+\.\d+$`)。 `resolveVersion()`理解`^`、 `~`、 `>`、 `>=`、 `<`、 `<=`、 `==`和精確匹配約束。

### 技能模式

每個技能都有一個運行時模式來控制何時注入：

| 模式   | 行為                                                               |
| ------ | ------------------------------------------------------------------ |
| `on`   | 始終作為工具定義注入                                               |
| `off`  | 從未註入，從未執行                                                 |
| `auto` | 根據傳入請求進行評分；僅在得分≥ `AUTO_MIN_SCORE`時注入（預設為 3） |

`auto`是市場安裝技能的預設設定。 `enabled=true`和`mode="off"`一起表示「已註冊但不活動」 —透過舊列切換`enabled`也會碰撞`mode`因此較舊的程式碼路徑保持一致（`src/app/api/skills/[id]/route.ts`）。

技能僅注入到OmniRoute運行非串流的請求中，因此使用`"stream": true`的請求通常不會得到任何內容，無論模式如何。請參閱[串流和伺服器擁有的工具循環](#streaming-and-the-server-owned-tool-loop)。

### 狀態（執行）

`skill_executions`表中追蹤技能執行情況，狀態如下 (`src/lib/skills/types.ts`)：

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### 註冊表快取

`SkillRegistry`是一個具有 60 秒TTL快取 (`registry.ts:14`) 的單例。 `loadFromDatabase()`是冪等的，並透過`pendingLoad`消除並發呼叫的重複資料。任何寫入 (`register`/`unregister`/`unregisterById`) 都會使快取失效。透過`getSkillVersions(name)`和`resolveVersion(name, constraint)`查找版本。

### 提供者感知注入

`src/lib/skills/injection.ts`中的`injectSkills()`是將註冊技能轉變為特定於提供者的工具定義的入口點：

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

工具名稱被編碼為`name@version` ，以便處理程序可以在模型回呼時選擇正確的版本。

### AUTO評分

當`mode="auto"`時，每個候選技能都會根據請求上下文（ `injection.ts`中的`scoreAutoSkill()` ）進行評分：

| 訊號                               | 積分        |
| ---------------------------------- | ----------- |
| 技能名稱在上下文中逐字顯示         | +6          |
| 每個名稱標記都與一個上下文標記匹配 | +2          |
| 每個標籤子字串與上下文匹配         | +3          |
| 每個描述標記都與上下文相符         | +1          |
| 背景原因與名稱標記匹配             | 每個代幣+ 2 |
| 背景原因與標籤匹配                 | 每個代幣+ 2 |
| 標籤中的提供者提示與請求提供者匹配 | +2 / −2     |

注入`score >= AUTO_MIN_SCORE = 3`的頂級`AUTO_MAX_SKILLS = 5`技能。關係由`installCount` (desc) 和字母名稱 (`injection.ts:225-235`) 打破。

### 工具呼叫攔截

`src/lib/skills/interception.ts`中的`handleToolCallExecution()`在上游返回工具呼叫回應後由聊天處理程序呼叫：

1. `extractToolCalls()`讀取特定於提供者的形狀（OpenAI `tool_calls` / 回應`function_call`、 Anthropic `tool_use`、 Gemini `functionCalls`）。
2. 首先解析內建工具別名（例如`omniroute_web_search` → `web_search`）。內建處理程序內嵌運作。
3. 其他任何內容都透過`skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`路由。
4. 結果被拼接迴回應中：聊天完成上的`tool_results`數組、回應API上的`function_call_output`項目以及Anthropic訊息上的純助理文字區塊，因為Anthropic僅接受用戶訊息中的`tool_result`區塊。 `omniroute_web_search`是個例外，它變成了`server_tool_use` + `web_search_tool_result`對。

執行上下文中的`customSkillExecutionEnabled`可以設定為`false`以僅允許內建攔截（由明確停用使用者定義處理程序的請求路徑使用）。

### 串流媒體和伺服器擁有的工具循環

技能和內建記憶體工具僅注入到OmniRoute運行非串流式（`open-sse/handlers/chatCore/memorySkillsInjection.ts`）的請求中。 OmniRoute僅在非串流路徑上攔截工具呼叫，且串流用戶端本身運行其工具，因此使用`"stream": true`的請求不會獲得注入的工具，並且永遠不會收到未聲明的工具。例外情況是串流回應API客戶端或路由到CursorClaude客戶端，它聲明了`web_search`工具OmniRoute替換為其自己的後備： OmniRoute運行該請求非流式傳輸並將最終答案重播為SSE (`open-sse/handlers/chatCore.ts`)，因此它遵循下面的非流式規則。需要技能或記憶體的串流代理可以使用`omniroute_skills_*`工具（請參閱[MCP工具](#mcp-tools)）和`omniroute_memory_*`工具透過MCP呼叫它們。

在非串流請求中，模型呼叫注入技能後會發生什麼取決於`SERVER_OWNED_TOOL_LOOP_ENABLED`功能標誌 ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) )，該標誌預設為關閉狀態：

- **標記關閉（預設）。** OmniRoute運行技能並將結果添加到回應中，如[工具呼叫攔截](#tool-call-interception)中所述，但它不會再次呼叫模型，因此模型永遠看不到結果。在聊天完成時，回應仍然以模型的工具呼叫 (`finish_reason: "tool_calls"`) 結束，並在`tool_results`中攜帶輸出。要繼續，客戶端必須將結果傳回自己。
- **旗幟開啟。**對於聊天完成 (`/v1/chat/completions`) 和Anthropic訊息 (`/v1/messages`)， OmniRoute將技能結果傳回模型並傳回模型的下一個答案 (`src/lib/skills/serverOwnedToolLoop.ts`)。它在 120 秒預算 (`LOOP_BUDGET_MS`) 內最多進行 3 次後續呼叫 (`MAX_FOLLOW_UPS`)。當模型也呼叫客戶端聲明的工具時，當工具輸出達到其大小限制時，或當後續計數或時間預算用完時，循環會提前停止，並且回應會攜帶到目前為止收集的技能結果。

此循環僅針對這兩個APIs運行。它永遠不會針對串流請求或回應API (`/v1/responses`) 運行，無論標誌顯示什麼 (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)。在[#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478)中追蹤在流請求上運行它。

---

## Docker 沙箱

非內建程式碼路徑（`eval_code`、`execute_command`）會透過 `SandboxRunner`（`src/lib/skills/sandbox.ts`）在 Docker 內執行。每個容器啟動時都會使用：

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only（當 readOnly=true 時）
```

預設值（`SandboxRunner.DEFAULT_CONFIG`）：

| 欄位             | 預設值           | 備註                                              |
| ---------------- | ---------------- | ------------------------------------------------- |
| `cpuLimit`       | 100（= 0.1 CPU） | 傳遞給 `--cpus` 前先除以 1000                     |
| `memoryLimit`    | 256 MB           | 硬性限制                                          |
| `timeout`        | 30000 ms         | 透過 `SIGTERM` + `docker kill` 進行軟終止         |
| `networkEnabled` | `false`          | 會轉換為 `--network none`                         |
| `readOnly`       | `true`           | 根檔案系統為唯讀；`/tmp` 和 `/workspace` 為 tmpfs |

`SandboxRunner.kill(id)` 和 `killAll()` 會公開供關閉時使用；執行中的容器會追蹤於 `runningContainers: Map<string, ChildProcess>` 中。

### 沙箱環境變數

透過 `src/lib/skills/builtins.ts` 中的 `process.env` 設定：

| 環境變數                          | 預設值            | 用途                                                            |
| --------------------------------- | ----------------- | --------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576`（1 MB） | `file_read` 和 `file_write` 的大小上限                          |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | `http_request` 回應本文的大小上限                               |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | 傳回給呼叫端的 stdout/stderr 字元數上限                         |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | 沙箱命令的預設逾時時間；上限為 60 s                             |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | 對外連線的總開關。設為 `1` 或 `true` 可允許每次呼叫個別選擇啟用 |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | （見下文）        | 以逗號分隔的 Docker 映像檔允許清單                              |

預設允許的映像檔：`alpine:3.20`、`node:22-alpine`、`python:3.12-alpine`。透過 `SKILLS_ALLOWED_SANDBOX_IMAGES` 新增的任何項目都會與預設值合併；`normalizeImage()` 會拒絕未知的映像檔。

> 注意：沒有獨立的 `SKILLS_EXECUTION_TIMEOUT_MS` 環境變數。非沙箱處理常式的逾時時間在 `SkillExecutor`（`executor.ts:13`）中硬編碼為 30 s，但可在執行階段透過 `skillExecutor.setTimeout(ms)` 覆寫。

### 工作區隔離

`file_read` 和 `file_write` 會將每個路徑解析為相對於各 API 金鑰專屬工作區的路徑：`<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`。在進行任何磁碟 I/O 前，會拒絕路徑穿越（`..`）及禁止的區段（`.env`、`.git`、`.ssh`、`.omniroute`、`.codex`、`secrets`）。

### HTTP 強化

`http_request`（`builtins.ts:257`）：

- 方法允許清單：`GET, HEAD, POST, PUT, PATCH, DELETE`
- 封鎖的對外標頭：`host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- 停用重新導向（`allowRedirect: false`）
- 經由採用 `guard: "public-only"` 的 `safeOutboundFetch` 路由（封鎖私有／回送位址範圍）
- 回應會在 `SKILLS_MAX_HTTP_RESPONSE_BYTES` 處截斷；用戶端會看到 `truncated: true`

---

## 儲存空間

結構描述位於兩個遷移檔案中：

- `src/lib/db/migrations/016_create_skills.sql` — 基礎 `skills` 與 `skill_executions` 資料表，並為 `(api_key_id, name)` 和 `(skill_id, status, created_at)` 建立索引。
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — 將 `mode`、`source_provider`、`tags`（JSON）、`install_count` 新增至 `skills`。

`skill_executions.status` 在資料庫層級受到約束：`CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`。

---

## REST API

所有端點都位於`src/app/api/skills/`下。管理端點（`/api/skills`、 `/api/skills/[id]`、 `/api/skills/install`）需要**管理授權**通過`requireManagementAuth()`。 marketplace/install流使用較輕的`isAuthenticated()` （會話或API密鑰）。

| 端點 | 方法 | 目的 |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | 列出已註冊的技能。支持`?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, 分頁 |
| `/api/skills/[id]` | PUT | 更新`enabled`或`mode` |
| `/api/skills/[id]` | DELETE | 透過id註銷 |
| `/api/skills/install` | POST | 安裝自訂技能（處理程序程式碼+架構） |
| `/api/skills/marketplace` | GET | 搜尋SkillsMP目錄（當`q`為空時傳回流行的預設值） |
| `/api/skills/marketplace/install` | POST | 安裝SkillsMP技能（需要活躍的提供者= `skillsmp`） |
| `/api/skills/skillssh` | GET | 搜尋skills.sh目錄（`?q=&limit=`，上限為 100） |
| `/api/skills/skillssh/install` | POST | 安裝skills.sh技能（需要活躍的提供者= `skillssh`） |
| `/api/skills/executions` | GET | 分頁執行歷史記錄 (`?apiKeyId=`) |
| `/api/skills/executions` | POST | 臨時執行已註冊的技能 |

當`settings.skillsEnabled === false` (`executor.ts:42-45`) 時， `POST /api/skills/executions`端點傳回HTTP `503`和`{ error: "Skills execution is disabled..." }` 。操作員可以將主開關從**設定→ AI** 。

### 範例：安裝自訂技能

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

`handlerCode`字串是**處理程序名稱查找**—不是可執行程式碼。執行器透過`skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) 來映射它。 Marketplace 安裝將`SKILL.md`文字儲存在此欄位中：當模型呼叫此類工具時， OmniRoute會傳回該文字作為工具結果，最多 32,000 個字符，並在被截斷時發出通知。不會評估任意用戶提供的來源，並且不會執行來自市場的程式碼。

---

## MCP 工具

四個 MCP 工具封裝了技能介面 (`open-sse/mcp-server/tools/skillTools.ts`)。它們會在 MCP 伺服器啟動時自動註冊。

| 工具                          | 說明                                                  |
| ----------------------------- | ----------------------------------------------------- |
| `omniroute_skills_list`       | 列出技能，可選篩選條件：`apiKeyId`、`name`、`enabled` |
| `omniroute_skills_enable`     | 依 `skillId` 啟用／停用技能                           |
| `omniroute_skills_execute`    | 使用輸入承載資料執行技能                              |
| `omniroute_skills_executions` | 最近的執行歷史記錄（預設 50，最多 100）               |

傳輸設定與範圍指派請參閱 [MCP-SERVER.md](./MCP-SERVER.md)。

---

## 新增新的內建技能

1. **定義處理程序**在`src/lib/skills/builtins.ts`.簽名： `(input, { apiKeyId, sessionId }) => Promise<output>`。
2. **沙盒代碼路徑？**打電話給`sandboxRunner.run(image, command, env, sandboxConfig({...}))`。對白名單使用`normalizeImage()` 。
3. **文件系統路徑？**在接觸磁碟之前始終通過`resolveWorkspacePath(input, context)` 。
4. **網路通話？**將`safeOutboundFetch`與`guard: "public-only"`一起使用；透過`sanitizeHeaders()`清理標頭。
5. **登記**透過將條目新增至`builtinSkills`。
6. **連接內建工具別名**（可選）在`BUILTIN_TOOL_ALIASES` (`interception.ts:23`) 中，如果上游模型發出不同的名稱。
7. **測試**在`src/lib/skills/__tests__/` (Vitest) 中。

---

## 新增自訂（非內建）技能

1. 在處理程序啟動時註冊處理常式：
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. 透過 `POST /api/skills/install` 新增技能（`handlerCode` 欄位必須符合已註冊的處理常式名稱）。
3. 透過 `PUT /api/skills/[id]` 將 `mode` 切換為 `on` 或 `auto`。

---

## 操作提示

- **總開關：** `settings.skillsEnabled = false` 會封鎖所有執行，並使 `/api/skills/executions` 傳回 HTTP `503`。登錄檔仍會繼續載入。
- **鎖定對外連線：** 若要讓沙箱完全與網路隔離，請勿設定 `SKILLS_SANDBOX_NETWORK_ENABLED`（預設）。每次呼叫所設定的 `networkEnabled: true` 仍需通過總閘門。
- **允許特定映像檔：** 設定 `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` 以擴充允許清單。
- **稽核執行記錄：** `/dashboard/skills/executions` 與 `omniroute_skills_executions` 都會查詢 `skill_executions`。成功的執行包含 `durationMs`；失敗則包含 `errorMessage`。
- **快取失效：** 手動編輯資料庫後，呼叫 `skillRegistry.invalidateCache()`；否則請等待 60 秒。
- **匿名工作區：** 當 `apiKeyId` 為空時，所有呼叫都會雜湊至相同的 `"anonymous"` 工作區——需要考量共享情境的程式碼應一律傳入真實金鑰。

---

## 執行生命週期 (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) 是**單例**管理每個技能呼叫。了解其生命週期對於調試逾時、重試和執行狀態至關重要。

### 5 階段生命週期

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

### 預設配置

| 環境      | 預設          | 可配置透過                     |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **重要的**：執行器是一個單例—呼叫`setTimeout()`會影響全域的所有後續呼叫。目前不支援按技能逾時；如果每個技能需要不同的逾時，請提交單獨的進程或分叉執行器。

### 狀態值

來自`src/lib/skills/types.ts`：

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **筆記**： `TIMEOUT`狀態在枚舉中定義，但**實際上沒有寫入DB**當前執行器實作—超時表面為帶有訊息`"Skill execution timed out"` `ERROR` 。狀態枚舉保留供將來使用。

### 檢查執行情況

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

### 重試行為

執行者不會重試。它的`execute()`方法進行了一次嘗試。 `maxRetries`仍然是技能配置的一個欄位（ `src/lib/skills/schemas.ts`中的`SkillConfigSchema` ，預設`3`），但執行器不會讀取它。

目前，重試必須在技能處理程序本身內部實現。內建技能針對執行者註冊（例如`registerBuiltinSkills(executor)`）；無論您註冊哪個處理程序都可以包裝自己的重試循環：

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

## SkillMode 詳解

`SkillMode` 列舉（`src/lib/skills/types.ts`）控制技能在**何時以及如何**被叫用：

```ts
enum SkillMode {
  AUTO = "auto", // 由 LLM 決定何時叫用技能
  MANUAL = "manual", // 僅能透過使用者明確要求叫用
  HYBRID = "hybrid", // AUTO 評分 + 手動覆寫
}
```

> **注意**：程式碼庫定義了 `SkillMode`（AUTO/MANUAL/HYBRID），而 `Skill.mode` 欄位使用不同的型態（`"on" | "off" | "auto"`）。兩者彼此相關，但並不相同——`SkillMode` 用於執行器策略，`Skill.mode` 則用於控制各技能是否啟用。

### 各模式的使用時機

| 模式     | LLM 行為                                                     | 使用情境                        |
| -------- | ------------------------------------------------------------ | ------------------------------- |
| `AUTO`   | LLM 可在認為有需要時叫用技能                                 | 通用技能（讀取檔案、HTTP 請求） |
| `MANUAL` | LLM 無法叫用技能；僅明確的 `executeSkill` API 呼叫可觸發技能 | 敏感操作（資料庫寫入、付款）    |
| `HYBRID` | LLM 可建議使用技能；使用者必須確認                           | 具有副作用但並不危險的技能      |

### AUTO 評分

當 `AUTO` 模式啟用時，`src/lib/skills/injection.ts` 中的 `scoreAutoSkill()` 會根據請求
情境為每個候選技能評分——這是一套加總式整數計分系統（技能名稱相符、名稱／標籤／描述的權杖重疊、
背景原因提示、提供者提示加分／扣分）。評分最高且
`score >= AUTO_MIN_SCORE = 3` 的 `AUTO_MAX_SKILLS = 5` 個技能會被注入為
可叫用的工具；若分數相同，則依 `installCount`，再依名稱決定順序。完整計分表請參閱本文件前面的
[**工具結構描述產生 → AUTO 評分**](#auto-scoring)；此處沒有浮點數 `0.6` 類型的門檻，也沒有在 `registry.ts` 中進行評分。

---

## 內建技能目錄

OmniRoute附帶一組精選的內建技能 (`src/lib/skills/builtins.ts`)。最常見的：

### 其他內建類別

| 類別       | 技能                                  | 模式   |
| ---------- | ------------------------------------- | ------ |
| 文件I/O    | `file_read`, `file_write`             | AUTO   |
| HTTP       | `http_request`                        | AUTO   |
| 搜尋       | `web_search`                          | AUTO   |
| 執行程式碼 | `eval_code` （沙盒JavaScript/Python） | HYBRID |
| 系統       | `execute_command` （沙盒CLI執行）     | MANUAL |

### 新增自訂技能

請參閱[插件SDK和技能集成，](./PLUGIN_SDK.md)以了解如何透過插件系統添加自訂技能。

---

## 另請參閱

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP 工具註冊與傳輸方式
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A 任務生命週期與技能分派
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — 面向使用者的簡介
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — 請求處理管線與元件圖
- 原始碼：`src/lib/skills/`、`src/app/api/skills/`、`open-sse/mcp-server/tools/skillTools.ts`
- 測試：`src/lib/skills/__tests__/integration.test.ts`
