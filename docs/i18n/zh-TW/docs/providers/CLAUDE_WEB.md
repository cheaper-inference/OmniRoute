# Providers — Claude Web (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web`透過經過驗證的`claude.ai`瀏覽器會話發送 OpenAI 格式的聊天請求。執行器規範化提供的 cookie，解析一個經過驗證的組織，準備會話狀態，選擇直接或瀏覽器傳輸，並嚴格轉換上游SSE回應。編排在`open-sse/executors/claude-web.ts:320`中。

> **對 Web Cookie 提供者不熟悉？**
>
> 讀**`docs/getting-started/WEB-COOKIE-GUIDE.md`**在遵循此特定於提供者的指南之前，請先了解一般設定流程、身分驗證指南、限制和故障排除。

### 型號目錄

提供者註冊表公開了這四個靜態模型IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`)：

| 型號ID                   | 顯示名稱                   |
| ------------------------ | -------------------------- |
| `claude-sonnet-5-5`      | Claude十四行詩 5.5（網路） |
| `claude-haiku-5-5`       | Claude俳句 5.5（網路）     |
| `claude-sonnet-5`        | Claude十四行詩 5（網路）   |
| `claude-3-opus-20240229` | Claude Opus 3（網路）      |

在將任何內容發送到`claude.ai`之前，任何其他型號的ID都會被拒絕並返回 400。

> **退役型號：**免費的 claude.ai 選擇器不再提供`claude-sonnet-4-6` （它在 2026 年 12 月 7 日捕獲中被列為退休，並於 2026 年 12 月 15 日刪除），因此它不在註冊表中。固定在`cw/claude-sonnet-4-6`請求現在返回 400；請改用列出的模型（預設為`claude-haiku-5-5` ）。

此提供者未實現動態模型發現。上面的列表是運行時目錄。

> [!WARNING]
> **Claude Web 是免費 claude.ai 用戶存取Claude的一種方式，而不是付費用戶的一種方式。**使用它的付費帳戶很可能因違反服務條款而被永久禁止。因此，該提供者的模型清單僅包含免費帳戶可使用的模型，以及Claude Code 不提供的 Opus 3。**強烈建議付費用戶使用Claude代碼或Anthropic API代替**，除非他們需要 Opus 3。

### 憑證和組織決議

提供完整的`claude.ai` Cookie 標頭或裸會話值。裸值標準化為`sessionKey`；如果提供其他 cookie，則予以保留。執行器透過`cookie`或`apiKey`接受 cookie，並從連線資料 (`open-sse/executors/claude-web.ts:72`) 讀取可選的`deviceId`和`orgId`值。

如果`orgId`不存在，則執行程式呼叫`GET https://claude.ai/api/organizations`並使用經過驗證的Claude Web 會話 (`open-sse/executors/claude-web.ts:141`) 傳回的第一個組織。當沒有返回有效組織時，它會失敗關閉，將拒絕的會話授權報告為 401，並將Cloudflare質詢與身份驗證失敗區分開來。

### 會話操作

可選的頂級`claude_web`物件是嚴格的。未知欄位將被拒絕。其接受的欄位在`open-sse/executors/claude-web/session.ts:50`中定義：

| 場地                  | 意義                                         |
| --------------------- | -------------------------------------------- |
| `operation`           | 預設為`completion` ；使用`retry`進行重試回合 |
| `conversation_id`     | 針對現有對話的顯式UUID                       |
| `parent_message_uuid` | 家長助理訊息的顯式UUID                       |
| `timezone`            | 有效的IANA時區名稱                           |
| `locale`              | 結構有效的區域設置                           |
| `tool_states`         | 選用帳戶工具狀態數組，僅限 128 項            |

準備好的請求使用兩個上游端點之一（`open-sse/executors/claude-web.ts:203`）：

- 新的或後續的輪次發佈到`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`。
- 重試發佈到`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`。

新的回合包括`create_conversation_params`。快取或明確連結的後續內容包括`parent_message_uuid`並省略`create_conversation_params`。重試需要對話和父訊息狀態，並且不發送提示（`open-sse/executors/claude-web/session.ts:254`）。新對話在`/new`處開啟經過驗證的UI ；快取或明確連結的後續內容開啟確切的對話頁面（`open-sse/executors/claude-web/session.ts:324`）。

對話狀態是一個記憶體中的快取，由SHA-256帳戶範圍和規範的呼叫者記錄作為鍵控。條目在 30 分鐘後過期，快取上限為 5,000 個條目 (`open-sse/executors/claude-web/session.ts:12`)。僅在嚴格流解析器觀察到`message_stop`後才會提交狀態；進程重新啟動丟棄它。當快取未命中時，多訊息請求將被序列化為一個恢復提示，而不是默默地丟棄較早的訊息。

區域設定和時區使用以下優先權：請求`claude_web`值、連線值、執行時間值，然後請求`en-US` （區域設定）或`UTC` （時區 (`open-sse/executors/claude-web/session.ts:218`)）。

### 工具和請求負載

直接請求僅轉換呼叫者提供的結構有效的OpenAI函數工具。沒有捏造的靜態預設工具清單（`open-sse/executors/claude-web/payload.ts:102`）。

相反，瀏覽器請求會捕獲經過驗證的UI請求並保留其帳戶工具、工具狀態和個人化樣式。準備好的對話、模型、推理、提示和訊息UUID欄位仍會覆蓋捕獲的請求 (`open-sse/executors/claude-web/browserTransport.ts:175`)。瀏覽器範本的範圍由帳戶、組織、cookie、區域設定和時區的雜湊決定，並在 30 分鐘後過期（`open-sse/executors/claude-web/browserTransport.ts:11`、 `open-sse/executors/claude-web/browserTransport.ts:158`）。當直接請求沒有呼叫者工具時，它可以重複使用該範圍範本；明確呼叫者工具優先（`open-sse/executors/claude-web/browserTransport.ts:214`）。

### 交通選擇

預設路徑是`sendClaudeWebDirect()`，它使用配置的 Chrome 146 設定檔和提供的 cookie (`open-sse/services/claudeTlsClient.ts:23`) 呼叫`tlsFetchClaude()` 。它不會啟動求解器或製造替代 cookie。

將`WEB_COOKIE_USE_BROWSER`設定為`1`、 `true`或`on`以使帳戶範圍的瀏覽器適配器成為主要傳輸。將`OMNIROUTE_BROWSER_POOL`設定為相同值之一，以允許識別的Cloudflare 403 質詢從直接傳輸回退到瀏覽器適配器 (`open-sse/executors/claude-web.ts:195`)。其他HTTP故障不會觸發該回退。

瀏覽器適配器將 cookie 保存在同一個池化Playwright上下文中，使用上述範圍內的雜湊金鑰，並從該上下文 (`open-sse/executors/claude-web/browserTransport.ts:444`) 發送完成。它從不將瀏覽器解析的 cookie 匯出到直接TLS客戶端。瀏覽器重試需要綁定到相同實際Playwright上下文 (`open-sse/executors/claude-web/browserTransport.ts:467`) 的未過期UI模板。瀏覽器回應讀取在經過驗證的頁面中增量運行，尊重請求取消，並在超過 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) 時立即取消上游正文。

執行器將經過編輯的稽核投影傳回共用請求記錄器：組織、對話和訊息UUIDs、提示文字、工具定義、cookie 和裝置識別碼被排除（`open-sse/executors/claude-web.ts:237`、 `open-sse/executors/claude-web.ts:252`）。傳輸異常也傳回一般連線錯誤而不是拋出的訊息。

### SSE行為

`createClaudeWebResponse()`處理LF或CRLF框架和多行`data:`欄位。它將文字增量映射到`content`，將思維增量映射到`reasoning_content`，並將已知元資料事件映射到`claude_web`回應擴展。每個元資料事件都透過自己的欄位白名單 (`open-sse/executors/claude-web/stream.ts:37`) 進行投影。對話、父訊息、助理訊息和操作元資料也會在`X-OmniRoute-Claude-Web-*`標頭 (`open-sse/executors/claude-web/stream.ts:364`) 中傳回。

解析器在出現格式錯誤的JSON、上游`error`事件、未知事件類型、無效排序、內容區塊不符或`message_stop`之前的EOF時失敗。流輸出發出一個 finish chunk 和一個`[DONE]`；緩衝輸出使用相同的解析器。解析器立即將`message_stop`視為終端，取消尾隨的上游數據，並將下游取消傳播到上游讀取器（`open-sse/executors/claude-web/stream.ts:461`、 `open-sse/executors/claude-web/stream.ts:563`）。未終止的SSE線和累積事件的上限為 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`)。

### 文件

| 文件                                                     | 目的                   |
| -------------------------------------------------------- | ---------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | 靜態提供者模型註冊表   |
| `open-sse/executors/claude-web.ts`                       | 執行器編排             |
| `open-sse/executors/claude-web/payload.ts`               | 有效負載和工具轉換     |
| `open-sse/executors/claude-web/session.ts`               | 轉動狀態和轉錄本快取   |
| `open-sse/executors/claude-web/transport.ts`             | 直接傳輸適配器         |
| `open-sse/executors/claude-web/browserTransport.ts`      | 帳戶範圍的瀏覽器適配器 |
| `open-sse/executors/claude-web/stream.ts`                | 嚴格的SSE翻譯          |
| `open-sse/services/claudeTlsClient.ts`                   | 原生TLS傳輸            |
| `open-sse/services/browserPool.ts`                       | 匯集Playwright上下文   |

### 測試

無需真實憑證即可執行確定性Claude Web 套件：

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

`tests/unit/claude-web-auto-refresh.test.ts`中與劇作家相關的案例被明確跳過。該儲存庫目前未定義經過認證的Claude Web 即時測試腳本，因此那些跳過的案例不是運行時證明。

### 設定

1. 使用`npm run dev`或建置的安裝啟動OmniRoute 。
2. 開啟儀表板→提供者→新增提供者。
3. 選擇 Web Cookie 類別和Claude Web。
4. 貼上從經過驗證的`claude.ai`請求複製的完整 Cookie 標頭。
