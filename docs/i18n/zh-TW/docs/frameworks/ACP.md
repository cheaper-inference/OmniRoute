# ACP registry and registered CLI launchers (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md)

---

OmniRoute 將 **CLI 探索**、**原生 Agent Client Protocol** 與
**舊版 stdio 轉接器**分開處理。找到已安裝的二進位檔，並不代表其
驗證狀態、模型相容性，或處理提示的就緒狀態已獲確認。

儀表板使用 `GET /api/acp/agents` 與 `POST /api/acp/agents` 進行清查
及自訂代理程式註冊。這些是僅限本機使用的管理路由，而不是用於
產生程序或提交提示的公開 API。內部的
`AcpManager` 不會自動成為 HTTP 提供者的備援。

## 註冊合約

`config/cli-tools-manifest.json`是內建啟動二進位檔案、參數和後端模式的真實來源。註冊表從該清單中得出其定義。檢測結果快取 60 秒。

- `acp`： Gemini合約推出`gemini --acp`。單獨的Antigravity CLI條目 (`agy`) 偵測`agy --version`並啟動`agy acp`。兩者都透過官方TypeScript SDK使用換行符號分隔的ACP JSON-RPC。
- `stdio-adapter`：其他註冊合約保留舊版換行輸入、stdout 輸出適配器。兩秒的輸出空閒期結束其回應。這個適配器可以**不是**驗證ACP對這些CLIs的本機支援。

請參閱[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/)和[Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/)的官方啟動文件。客戶端使用[官方的ACP SDK](https://github.com/agentclientprotocol/typescript-sdk)進行初始化、會話建立、提示請求、通知和取消。

自訂代理定義仍然由管理員控制的啟動合約。註冊二進位檔案和參數授予處理伺服器使用者的本機執行權限；註冊不是沙箱。版本偵測器僅接受已註冊的可執行檔和已識別的版本標誌。

## 內部啟動API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)`解析註冊定義中的可執行檔和參數，並接受`cwd`和`env`作為其啟動選項。可信任應用程式程式碼可以透過`httpMcpServers`傳遞單獨的第三個參數以及本機會話的工具更新回呼。預設授權為空。代理必須在收到`session/new`中的任何伺服器描述符之前通告HTTP MCP支援。管理器在啟動時捕獲授權並使用相同的值來建立會話。 Antigravity的啟動使用`--process-per-session`來獲得此類資助。

子進程繼承與CLI啟動器相同的作業系統、終端機、區域設定和憑證允許清單。 Server/provider機密不是從父環境複製的。所選CLI所需的憑證必須明確傳遞或透過該CLI自己的本地身份驗證提供。子進程仍然具有本地用戶的檔案系統權限，並且可以讀取自己的配置。

## 本機生命週期與限制

1. 產生已註冊的二進位文件，初始化ACP，並建立以所選工作目錄為根的會話。初始化有十秒的限制。
2. 僅提交該會話的提示並收集文字通知。 `sendPromptResult`傳回擷取的文字以及本機提示RPC回應中報告的原因。 `sendPrompt`傳回任一後端的文字。
3. 使用一個提示期限，包括任何未完成的初始化；預設值為 120 秒。同一進程中的並發提示將被拒絕。
4. 在本機超時時，嘗試`session/cancel`並終止進程。有界的 100 毫秒視窗讓通知在終止前刷新。
5. 當初始化失敗、連線關閉、進程退出或呼叫者終止進程時，關閉傳輸狀態並刪除會話。

工具權限請求被拒絕。沒有公佈任何檔案系統或終端客戶端功能。這些限制不會對子二進位檔案本身進行沙箱處理，也不會取代CLI自己的授權設定。

本機文字和舊版stdout/stderr都最多保留 1 個MiB字符，並保留最新的輸出並帶有截斷通知。在SDK解析之前，單一本機線幀限制為 2 MiB位元組。根據提示重置緩衝區。

`kill(sessionId)`發送SIGTERM，如果進程尚未退出，則在五秒後SIGKILL。傳統的提示逾時會釋放偵聽器和計時器，但使會話可用於另一個提示；完成後，呼叫者仍對`kill()`或`killAll()`負責。

## 活動及檢查

管理器發出`stdout`、 `stderr`和`exit`，每個都帶有`sessionId`。 `sessionError`報告已清理的傳輸錯誤。相容性`error`事件僅在具有訂閱者時才會發出，因此遺失的二進位檔案不會導致未處理的EventEmitter錯誤。

選用工具更新回呼觀察原始會話目前回合的`tool_call`和`tool_call_update`通知。每個更新都帶有工具呼叫ID，並且可能包括結果或錯誤資料。工作人員執行工具呼叫並直接接收其結果。將所有觀察到的有效負載視為不可信資料。

- `getSession(sessionId)`傳回託管會話或`undefined`。
- `getActiveSessions()`排除已停止或正在停止的會話。
- `sendInput(sessionId, input)`僅適用於即時舊版轉接器；本機ACP拒絕原始輸入以保護其 JSON-RPC 串流。
- `killAll()`終止該實例管理的每個會話。

## 驗證界限

確定性測試夾具涵蓋原生交握、文字輸出、遭拒絕的
權限、取消、並行提示、初始化失敗、程序
結束、輸出限制與密鑰隔離。現有的舊版緩衝區／監聽器
迴歸問題仍在涵蓋範圍內。這些測試無法證明即時 Gemini 登入
或成功的提供者推論；這些項目需要在目標環境中
另外執行已授權的煙霧測試。

## 相關文件

- [代理程式通訊協定](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI 啟動合約](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI 工具](../reference/CLI-TOOLS.md)
- [A2A 伺服器](./A2A-SERVER.md)
- [雲端代理程式](./CLOUD_AGENT.md)
