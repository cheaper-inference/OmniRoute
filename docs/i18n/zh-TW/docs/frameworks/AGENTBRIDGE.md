# AgentBridge (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge是OmniRoute的MITM （中間人）代理。它攔截來自IDE AI代理的HTTPS流量，將其記錄在流量檢查器中，並透過OmniRoute的路由引擎發送具有模型對應的請求。模型映射適用於Antigravity、 GitHub Copilot、 GHE Copilot、 OpenAI Codex、 Claude Code和開放式程式碼。對於Kiro， AgentBridge只攔截`api.anthropic.com`，而不攔截Kiro發布的主機。 Cursor和Zed僅被捕獲，Trae仍在調查中。 §4 包含每個代理的詳細資訊。

**儀表板位置：** `/dashboard/tools/agent-bridge`**側邊欄組：**工具（雲代理之後）**參見：** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) —即時監控所有攔截的流量; `docs/security/MITM-TPROXY-DECRYPT.md` (git; 未編譯成`/docs`) —由`/api/tools/agent-bridge/tproxy`路由驅動的Linux TPROXY透明解密擷取模式。

---

## §1 概述

### AgentBridge是什麼？

當IDE代理（例如GitHub Copilot、 Cursor、 Claude Code）進行API呼叫時，它直接連接到上游AI提供者（OpenAI、 Anthropic等）。 AgentBridge在TLS級別—透明地攔截該連接，無需更改任何代理配置。模型已儲存映射的請求將發送至OmniRoute；任何其他請求均不變地繼續向原始提供者提出。

這意味著您可以：

- **將代理重新路由到另一個提供者**（對於支援映射的代理，請參閱§4）： Copilot要求OpenAI模型嗎？將其發送到Anthropic Claude、 Gemini或OmniRoute的 590 個提供者中的任何一個。
- **應用模型映射**： `gemini-3-flash` → `claude-sonnet-4.7`，無需更換代理程式。
- **觀察所有代理流量**：每個攔截的請求都會發佈到[Traffic Inspector](./TRAFFIC_INSPECTOR.md)。
- **應用OmniRoute彈性**：組合路由、斷路器、回退和成本追蹤也適用於映射的請求。

### 定位與市場

| 特徵           | 9路由器 | 反API | llm攔截器 | **OmniRoute AgentBridge** |
| -------------- | :-----: | :---: | :-------: | :-----------------------: |
| Antigravity    |    ✓    |   ✓   |     —     |             ✓             |
| GitHub Copilot |    ✓    |   ✓   |     —     |             ✓             |
| Kiro (AWS)     |    ✓    |   ✓   |     —     |       有限（見§4）        |
| OpenAI Codex   |    —    |   ✓   |     —     |             ✓             |
| Cursor IDE     |    ✓    |   ✓   |     —     |          僅捕獲           |
| Zed實業        |    —    |   ✓   |     —     |          僅捕獲           |
| Claude Code    |    —    |   —   |     ✓     |             ✓             |
| 開放程式碼     |    —    |   —   |     ✓     |             ✓             |
| 特雷           |    —    |   —   |     —     |          🔍調查           |
| 儀表板UI       |    ✓    |   ✗   |     ✗     |             ✓             |
| 交通督察       |    ✗    |   ✗   |     ✓     |             ✓             |
| OmniRoute路由  |    ✗    |   ✗   |     ✗     |             ✓             |
| 模型映射UI     |    ✗    |   ✗   |     ✗     |             ✓             |
| 繞過列表       |    ✗    |   ✗   |     ✓     |             ✓             |
| 上游CA證書     |    ✗    |   ✗   |     ✓     |             ✓             |

---

## §2 架構

### 2.1 組件概述

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 MITM伺服器（`src/mitm/server.cjs`）

核心MITM伺服器以Node.js CJS子程序運作（以避免重寫現有的CJS程式碼庫）。它：

- 偵聽連接埠 443（需要權限或`authbind`/`setcap`）
- 從OS接收CONNECT隧道（透過`/etc/hosts` DNS重定向）
- 產生由AgentBridge CA (`DATA_DIR/mitm/ca.crt`) 簽署的 per-SNI TLS證書
- 透過`targets/index.ts`註冊表透過主機標頭解析目標代理
- 透過HTTP到`http://127.0.0.1:20128`調度到TypeScript處理程序層

`TARGET_HOSTS`是從`DATA_DIR/mitm/targets.json` （由`targets/index.ts`在啟動時寫入）加載的，允許動態更新而無需重新啟動CJS伺服器。

> **根 CA 模型 (#6684)。**上面的 per-SNI-cert-signed-by-a-CA 描述是#6684中添加的持久根 CA 模型（`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`，重用了已經在`src/mitm/tproxy/dynamicCert.ts`中為TPROXY證明的CA/leaf加密） —，它取代了磁碟上裸葉（僅限`src/mitm/cert/generate.ts` `server.crt` `server.key`對指示的舊主機）。**遷移行為**：全新安裝（沒有先前的`server.crt`）會自動取得 root-CA 模型；已經信任舊靜態葉子的安裝會繼續使用它，直到操作員設定`MITM_ROOT_CA_ENABLED=true`並重新啟動橋（`src/mitm/cert/migration.ts`是純決策函數—一個受信任的MITM CA，可以為葉子簽名**任何**主機本質上比舊的固定 SAN 葉子更強大，因此交換器對於已經受信任的安裝永遠不會保持沉默）。 CA憑證安裝到舊葉子使用的同一個`omniroute-mitm.crt`信任儲存槽 (`cert/install.ts::installCaCert`) —不需要雙重信任清理。

### 2.3 處理程序基礎（`src/mitm/handlers/base.ts`）

所有代理處理程序都擴充`MitmHandlerBase`：

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

每個處理程序在代理之前呼叫`hookBufferStart()`，完成時呼叫`hookBufferUpdate()`。這些將`InterceptedRequest`條目推送到`globalTrafficBuffer` （請參閱[Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4）。

### 2.4 目標註冊表（`src/mitm/targets/`）

每個代理都有一個聲明性目標檔：

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

註冊表 (`targets/index.ts`) 匯出`ALL_TARGETS`並在啟動時發出`DATA_DIR/mitm/targets.json`。

### 2.5 直通和旁路列表（`src/mitm/passthrough.ts`）

**繞過列表**（首先檢查，優先於目標匹配）：

- 預設模式：銀行主機、 `.gov.`、 OAuth/SSO提供者（Okta、Auth0）等。
- 使用者模式：儲存在DB表`agent_bridge_bypass`中
- 繞過的主機接收透明TCP隧道— TLS是**從未解密**

**預設直通**（沒有目標匹配且不在旁路中）：

- 也接收TCP隧道—連線永遠不會中斷
- 防止AgentBridge中斷一般系統HTTPS流量

路由優先：

```
bypass list → target match → passthrough
```

### 2.6 上游CA證書（`src/mitm/upstreamTrust.ts`）

對於具有自訂CA企業網路環境：

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

設定後，使用額外的CA憑證配置`undici`的全域調度程序，允許AgentBridge透過公司TLS終止代理到達上游提供者。

### 2.7 秘密屏蔽（`src/mitm/maskSecrets.ts`）

獨立的無塵室掃描器應用於請求正文和憑證標頭**前**它們進入 Traffic Inspector 緩衝區或任何日誌。它執行單次線性傳遞：

- `sk-` / `ak-` / `pk-`前綴標記 (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>`憑證，具有整體令牌優先權
- 通用長不透明標記（≥ 40 個字元），包括點和填充形式

`sanitizeHeaders()`小寫保留名稱，確定性地連接數組值，刪除共享hop-by-hop/framing拒絕列表（包括代理身份驗證），完全編輯`cookie`和`set-cookie`，並將憑證值委託給掃描器。

---

## §3 設定

### 3.1 Start/stop MITM伺服器

在`/dashboard/tools/agent-bridge`使用AgentBridge伺服器卡：

| 行動         | 描述                                                                                                                                                                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 啟動伺服器   | 在連接埠 443 上產生`src/mitm/server.cjs`。在 root-CA 模型下，它會在首次啟動時建立`ca.crt`，並在 sudo 密碼可用時信任活動證書                                                                                                                               |
| 停止伺服器   | 優雅地關閉子進程                                                                                                                                                                                                                                          |
| 重啟伺服器   | 停止+啟動（取得目標變更和重新產生的憑證）                                                                                                                                                                                                                 |
| 信任憑證     | 將活動憑證安裝到OS信任儲存：根 CA 模型下的`DATA_DIR/mitm/ca.crt`，舊葉安裝上的`DATA_DIR/mitm/server.crt`                                                                                                                                                  |
| 下載證書     | 下載用於手動安裝的活動證書（舊葉安裝上的`omniroute-mitm-ca.crt` = `ca.crt`或`omniroute-mitm.crt` = `server.crt` ）                                                                                                                                        |
| 重新產生證書 | 永遠不要更改證書模型。 Legacy-leaf 安裝：建立一個新的`server.crt`/`server.key` （重新啟動伺服器以提供服務）。 Root-CA 模型：輪換`ca.crt`/`ca.key`，在伺服器運行時拒絕；受信任的舊CA首先不受信任（需要 sudo 密碼），或輪換中止。之後顧客必須再次信任新的CA |

### 3.2 信任證書

AgentBridge CA憑證必須被OS信任， IDEs才會接受MITM連線。

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS （鑰匙圈）：**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows （certmgr）：**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

或使用儀表板中的「信任憑證」按鈕（為您的OS執行適當的命令，如果需要，請使用 sudo 提示符號）。

#### 基於電子的IDEs忽略OS信任儲存 (`NODE_EXTRA_CA_CERTS`)

一些IDEs —值得注意**Antigravity IDE** ，以及其他Electron / VS程式碼衍生應用程式—捆綁自己的Node.js運行時**不諮詢OS信託商店**對於出站`fetch` /HTTPS。對於IDE的本機來說，在OS/NSS等級信任CA就夠了**後端**（例如，使用OS CA捆綁包的 Go 語言伺服器。據報道， macOS上的Antigravity 2.25.0 中的伺服器拒絕作業系統信任的CA，請參閱§5 中的已知限制），但是**Electron前端**即使MITM日誌顯示後端的引導呼叫返回`200`， TLS —仍然會失敗，因為應用程式正在_註銷_或顯示_「連線錯誤」_。需要兩個步驟，而且都很重要：

1. 將運行時明確指向CA ：

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **從該 shell 啟動IDE。**從桌面圖示/Dock/開始功能表啟動它**不是**繼承 shell 匯出，並且`~/.config/environment.d/*.conf`僅在全新的圖形登入後套用。完全退出IDE第一次— Electron的單例鎖定意味著第二次啟動僅專注於現有進程，而忽略新環境。

上面的作業系統信任+ NSS步驟仍然是必要的（某些身份驗證流程使用的 Chromium 網路堆疊讀取每個用戶的NSS存儲，並且有自己的`*.googleapis.com`靜態引腳，本地可信CA會覆蓋該引腳）。 `NODE_EXTRA_CA_CERTS`覆寫了其上的 Node `fetch`路徑。

### 3.3 DNS路由

對於您要攔截的每個代理，其API主機必須解析為`127.0.0.1`。當您在設定精靈中切換代理程式的DNS時， AgentBridge會自動管理`/etc/hosts`條目。

GitHub Copilot的`/etc/hosts`條目範例：

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 模型映射

使用每個代理卡中的模型映射表來定義來源→目標映射：

| 來源模型（代理本機） | 目標模型（OmniRoute） |
| -------------------- | --------------------- |
| `gpt-4o`             | `claude-sonnet-4.7`   |
| `*` （通配符）       | `claude-haiku-4.7`    |

通配符`*`將任何無法辨識的模型對應到指定的目標。保留在`agent_bridge_mappings`表中。

代理僅將映射應用於`src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`) 中列出的路徑（作為整個路徑進行比較）。 Antigravity是例外：包含`:generateContent`或`:streamGenerateContent`的任何路徑都符合。任何其他請求都會原封不動地發送給代理商自己的提供者。代理標記**僅捕獲**§4 中沒有這樣的路徑：它們的請求出現在流量檢查器中，但對映對它們沒有影響。

對於Antigravity，此處保存的映射優先於CLI代碼頁或模型同步為同一模型存儲的映射，並且此處保存的`*`優先於它們中的任何映射。在CLI代碼頁上設定的推理工作仍然適用，直到再次儲存Antigravity卡的對應。

> **提示—發現代理人的真實模型IDs。** IDE可能會傳送與其UI標籤不同且在主要版本之間發生變化的模型名稱。例如**Antigravity 2**透過線路—發送`gemini-3.1-pro-low`、 `gemini-pro-agent`和`gemini-3.1-flash-lite`，而不是舊文件中顯示的`gemini-2.5-pro`。傳送一場沒有符合映射的聊天： MITM記錄確切的傳入`model:`並傳遞請求。映射該文字值，然後攔截下一個請求並將其路由到您的目標。

### 3.5 風險提示

AgentBridge攔截IDE用於向上游提供者進行身份驗證的憑證（OAuth令牌、 API金鑰）。這些都是**記錄前屏蔽**（參見§2.7）但對OmniRoute的MITM層可見。每個代理程式的首次啟動都會顯示可忽略的風險通知模式。

### 3.6 維護與診斷

儀表板暴露了一個**維護與診斷**卡（`AgentBridgeMaintenanceCard`，在`src/app/(dashboard)/dashboard/tools/agent-bridge/components/`中），顯示以前沒有UI可操作MITM路線。它的副標題：_“自測試捕獲管道，撤消剩餘的系統狀態，並在機器之間移動您的設定。”_卡客戶端助手位於`src/lib/inspector/agentBridgeMaintenanceApi.ts`中。

| 按鈕         | 路線                                   | 它的作用                                                                                                             |
| ------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **診斷**     | `GET /api/tools/agent-bridge/diagnose` | 執行捕獲管道自檢並顯示每次檢查報告（✓/✗ +修復提示）。                                                                |
| **維修**     | `POST /api/tools/agent-bridge/repair`  | 撤銷崩潰或SIGKILL留下的孤立MITM系統狀態（DNS欺騙條目、根CA、系統代理）。當狀態乾淨時，冪等—報告“Nothing to Repair”。 |
| **刪除CA**   | `DELETE /api/tools/agent-bridge/cert`  | 取消信任MITM根CA並將其從OS信任儲存中刪除（明確、冪等）。僅當CA目前受信任時顯示；需要內嵌「刪除CA？」確認。           |
| **匯出配置** | `GET /api/tools/agent-bridge/config`   | 下載可移植設定JSON （請參閱第 3.7 節）。                                                                             |
| **導入配置** | `POST /api/tools/agent-bridge/config`  | 上傳先前匯出的設定JSON （請參閱第 3.7 節）。                                                                         |

每個代理卡也有自己的**恢復預設值**按鈕 (`POST /api/tools/agent-bridge/agents/{id}/reset`) —一鍵式、每個代理撤消，僅取消欺騙該代理的主機，清除其保存的模型映射，並重置其`dns_enabled`/`setup_completed`狀態，以便IDE在完全重新啟動後再次與真正的上游對話。確實如此**不是**觸摸共享MITM伺服器或根CA （其他代理可能仍依賴它們） —那些透過伺服器卡和**刪除CA**上面的動作。在Windows上，它也會盡力執行`ipconfig /flushdns`，因為Windows DNS客戶端會快取主機檔案條目，否則不會丟棄剛剛刪除的欺騙內容。

**診斷檢查**（ `src/mitm/inspector/diagnostics.ts`中的`summarizeDiagnostics()` ）。該路徑對每個路徑運行有效的探測，並將布林值輸入純摘要器；返回單一`healthy`判決以及每次失敗的提示：

| 檢查姓名           | 它驗證什麼                                | 失敗提示                                                                                      |
| ------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `server-running`   | MITM伺服器進程處於活動狀態                | “ MITM伺服器未運行。從AgentBridge選項卡啟動它。”                                              |
| `server-reachable` | MITM伺服器接受其連接埠上的連接（TCP探針） | “ MITM伺服器不接受其連接埠上的連接。請檢查該連接埠是否空閒以及您是否有綁定它的權限。”         |
| `cert-exists`      | MITM憑證已在磁碟上生成                    | “尚未產生MITM憑證。請從AgentBridge選項卡產生一個。”                                           |
| `cert-trusted`     | MITM根CA位於OS信任儲存中                  | “ MITM根CA不受OS儲存信任，因此TLS攔截將失敗。信任AgentBridge選項卡中的憑證。”                 |
| `dns-configured`   | 目標主機名稱在`/etc/hosts`中被欺騙        | “目標主機名稱在/etc/hosts中不會被欺騙，因此流量永遠不會到達代理。為您想要捕獲的代理啟用DNS。” |

**孤兒州旗：**當頁面偵測到崩潰留下的狀態（DNS spoof / CA / 系統代理）時，該卡會顯示琥珀色橫幅— *“上一個會話留下系統狀態（DNS spoof、 CA或系統代理）。運行修復以將其清理。”* —並突出顯示**維修**按鈕。 `Repair`是ProxyBridge的`--cleanup`標誌的應用層類似物（它委託給`src/mitm/manager.ts`中的`repairMitm()` ）。

> MITM根CA保持安裝在stop/start中以避免重複的 sudo 提示（與mitmproxy/Charles行為相同），因此刪除它是一個明確的操作**刪除CA**動作而不是停止時自動發生的事情。

### 3.7 便攜式配置import/export

AgentBridge可以序列化**操作員可調**狀態到版本化的JSON blob 中，以便可以跨機器複製設定。序列化器是`src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`)，由`AgentBridgeConfigSchema`驗證。

導出正好包含三個部分（內建預設值是故意的**NOT**匯出，因此匯入永遠不會重複或對抗它們）：

| 場地             | 來源                                          | 筆記                                                          |
| ---------------- | --------------------------------------------- | ------------------------------------------------------------- |
| `bypassPatterns` | 使用者定義的旁路模式 (`agent_bridge_bypass`)  | 排除預設bank/gov/okta模式                                     |
| `customHosts`    | 流量檢查器自訂主機 (`inspector_custom_hosts`) | 每個： `{ host, kind: "llm"\|"app"\|"custom", label? }`       |
| `agentMappings`  | 每個代理模型映射 (`agent_bridge_mappings`)    | `{ [agentId]: [{ source, target }] }`適用於每個具有映射的代理 |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**導入行為**(`POST /api/tools/agent-bridge/config`)：繞過模式和每個代理映射**替換批發**;新增自訂主機**冪等地**（`INSERT OR IGNORE`）。 `400`會拒絕為一個代理程式多次映射同一模型的文件，並且不會儲存任何內容。回應報告了每種應用的數量：

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

什麼是**NOT**在設定中：伺服器運作狀態、憑證路徑、每個代理DNS狀態、上游CA路徑和TPROXY設定—這些是host/runtime狀態，而不是可移植首選項。

---

## §4 每個代理參考

| #   | 代理人             | 地位       | 主機被攔截                                                         | 模型映射適用於                                                              | 認證類型       |
| --- | ------------------ | ---------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**    | ✅         | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth |
| 2   | **Kiro (AWS)**     | 有限 (1)   | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅         | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth   |
| 4   | **OpenAI Codex**   | 支持✅ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI鍵       |
| 5   | **Cursor IDE**     | 僅捕獲 (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth   |
| 6   | **Zed實業**        | 僅捕獲 (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth      |
| 7   | **Claude Code**    | ✅ (1)     | `api.anthropic.com` （選擇加入）                                   | `/v1/messages`                                                              | Anthropic鍵    |
| 8   | **開放程式碼**     | ✅         | `opencode.ai`                                                      | `/zen/v1`和`/zen/go/v1`下的`/chat/completions`、 `/responses`、 `/messages` | API鍵          |
| 9   | **特雷**           | 🔍調查     | TBD —參見§8                                                        | —                                                                           | TBD            |
| 10  | **GHE Copilot**    | ✅ (5)     | 您的GHE Copilot連接的主機                                          | 與GitHub Copilot相同的路徑                                                  | GitHub OAuth   |

透過使用假伺服器而不是代理自己的應用程式透過代理程式發送每條路徑來檢查映射列。

1. Kiro和Claude Code共享`api.anthropic.com`。 `User-Agent`以`claude-cli/`或`claude-code/`開頭的請求屬於Claude Code；對該主機的任何其他請求都屬於Kiro。雖然Claude Code卡沒有與目標的映射， Claude Code使用Kiro卡的映射，因此為Claude Code停止它們需要清除兩張卡。 Kiro自己的[防火牆文件](https://kiro.dev/docs/privacy-and-security/firewalls/)沒有列出`api.anthropic.com`；它列出了`runtime.<region>.kiro.dev`和`q.<region>.amazonaws.com`， AgentBridge不會攔截。
2. 僅HTTP請求。 Codex首先嘗試WebSocket ；代理使用`426`拒絕它，然後Codex使用HTTP進行會話（在Codex 0.180.0 的源代碼中讀取）。擴展超過 16 MiB zstd 主體不會被映射。
3. The Cursor IDE talks to `api2.cursor.sh` over Connect/gRPC protobuf, which the proxy does not read.
4. OmniRoute自己的Zed提供者呼叫`cloud.zed.dev`， AgentBridge不會攔截。
5. **啟動DNS**不會將這些主機加入`/etc/hosts`，因為代理沒有固定主機。自己新增條目。

### 設定精靈步驟（每個代理程式）

每個代理卡都有一個 3 步驟設定精靈：

1. **驗證先決條件**—伺服器正在運作嗎？證書可信嗎？ IDE已安裝（自動偵測）？
2. **啟用DNS** —添加`/etc/hosts`條目（需要 sudo）。準確顯示將新增哪些行。
3. **地圖模型**—可選型號映射表。接受通配符。

### 代理檢測

對於代理 1-8， AgentBridge嘗試自動偵測IDE安裝：

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

偵測使用特定於作業系統的路徑和二進位檢查（例如， `code --list-extensions | grep github.copilot`用於Copilot， `~/.config/antigravity/`用於Antigravity）。

---

## §5 安全

### 應用硬性規則

| 規則                              | 應用                                                                           |
| --------------------------------- | ------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | 所有處理程序錯誤在回應或進入緩衝區之前都會清除                                 |
| **#13** Shell 環境傳遞            | `/etc/hosts`編輯使用`env`選項—無路徑字串插值                                   |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/`是LOCAL_ONLY + SPAWN_CAPABLE —在驗證之前強制執行環回 |

### 繞過敏感主機列表

繞過清單可確保金融機構、 OAuth/SSO提供者和其他敏感主機**從未解密**。他們的TLS流量作為透明的TCP隧道— OmniRoute永遠不會看到明文。

預設繞過模式包括：

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`、 `*.icloud.com` （蘋果系統服務）

使用者新增的旁路模式儲存在`agent_bridge_bypass`表中，並優先於所有內容。

### 秘密掩蔽

應用`src/mitm/maskSecrets.ts`中的`maskSecrets()` ：

- 在`TrafficBuffer.push()`之前的每個請求正文上
- 在錄音或廣播之前的每個標頭上

模式： `sk-`/`ak-`/`pk-`前綴標記、 `Bearer`標記和通用標記≥ 40 個字元。

### 上游CA證書

設定`AGENTBRIDGE_UPSTREAM_CA_CERT`時，啟動時讀取該檔案。如果路徑存在但檔案不可讀， AgentBridge會記錄一個明確的錯誤並拒絕啟動（防止企業環境中出現無提示的TLS故障）。

### 已知的限制

- **連接埠 443 需要權限**：在Linux上， AgentBridge需要 Node 二進位檔案上的`setcap 'cap_net_bind_service=+ep'`，或透過`authbind`運行。設定精靈顯示作業系統特定的說明。
- **需要重新啟動IDE** ： DNS重定向後，必須重新啟動IDE才能使新的主機解析生效。
- **硬編碼的OAuth令牌**：某些代理程式（Kiro、 Antigravity）在本機儲存OAuth刷新令牌。這些對於AgentBridge —來說是透明的，它可以在每個請求中看到承載令牌，該令牌在記錄之前被屏蔽。
- **Electron前端需要`NODE_EXTRA_CA_CERTS`** ：前端在捆綁的Node/Electron運行時上運行的IDEs會忽略OS/NSS信任存儲，並且必須從設定了`NODE_EXTRA_CA_CERTS` shell 啟動（請參閱第 3.2 節）。缺失時的症狀： IDE後端進行身份驗證（MITM顯示`200`），但UI保持註銷狀態。
- **macOS上的Antigravity 2.25.0 ：語言伺服器不接受橋接CA** ：在Antigravity 2.25.0 (#18016) 的報告中，Go `language_server`因`x509: certificate signed by unknown authority`失敗，而`security verify-cert`和`curl`在同一台機器上接受橋接證書。該二進位檔案帶有嵌入的Google根列表，並且沒有自訂根的標誌。它的字串命名了一個`ca_cert_path`字段，但沒有找到任何設定它的內容。沒有已知的支援方式讓該構建接受橋接CA，因此AgentBridge無法攔截它。其他Antigravity版本和其他平台未檢查。
- **映射無法以OmniRoute在代理自己的主機上到達的提供者為目標**：例如，當OmniRoute在DNS被重定向的機器上運行時， Codex會對應到`codex/`模型（`chatgpt.com`）。 OmniRoute自己的請求然後返回代理。它在證書上失敗。如果OmniRoute啟動時`NODE_EXTRA_CA_CERTS`指向橋CA，則請求將通過，或者當OmniRoute請求的模型也被映射時，請求將不斷重複。映射到另一台主機上的提供者。
- **同一IDE的多次安裝是獨立的**：系統安裝（例如`/usr/share/antigravity/antigravity`）和使用者本機「完整」安裝（例如`~/AntigravityIDE_Full/antigravity-ide`）是單獨的進程，具有自己的執行時間—每個進程都必須使用注入的CA重新啟動。在重新啟動之前，透過二進位路徑識別正在執行的程式。
- **身份由代理的系統提示符設置，而不是路由模型**：當您將代理程式的模型重新對應到不同的提供者時，回應仍然會聲明代理程式的本機身分（例如Antigravity回答「我由Gemini提供支援」），因為IDE會將其註入系統提示字元中。確認`call_logs` / `proxy_logs` （`provider`、 `model`、 `target_format`）中的真實後端，而不是透過詢問模型是誰。

---

## §6 故障排除

### 443埠衝突

如果另一個進程已經在監聽連接埠 443（Web 伺服器、 VPN等）：

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

或將其他服務移至不同的連接埠。 AgentBridge本身無法移動： DNS重定向將代理的主機傳送到`127.0.0.1` `MITM_LOCAL_PORT` OmniRoute更改這一點。

### 憑證不受信任

如果啟動AgentBridge後IDE顯示TLS錯誤：

1. 驗證是否安裝了憑證： `security find-certificate -c "OmniRoute AgentBridge"` (macOS) 或`certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. 一些應用程式維護自己的信任儲存（Firefox、Chrome on Linux）。再次執行“Trust Cert”並檢查NSS/Firefox-specific憑證儲存。
3. 信任—後重新啟動IDE正在進行的TLS會話使用舊的信任狀態。

### 儘管有受信任的CA，但IDE已註銷/“連接錯誤”

症狀：重定向DNS並信任CA後，打開基於 Electron 的IDE （例如Antigravity）**註銷**或顯示authentication/connection錯誤，但MITM日誌顯示引導呼叫（`loadCodeAssist`、 `fetchAvailableModels`等）傳回`200`。

原因： IDE的**捆綁的Node/Electron運行時忽略OS信任存儲**。本機後端（Go 語言伺服器）信任OS CA並進行身份驗證，但Electron前端不信任—因此UI認為它已離線。

如果語言伺服器日誌（`~/Library/Logs/Antigravity/language_server.log` on macOS）顯示`x509: certificate signed by unknown authority`，則後端本身拒絕CA且下列修復不適用。請參閱第 5 節中的已知限制。

修復（兩個步驟）：導出`NODE_EXTRA_CA_CERTS=<ca.crt>`**並從該 shell 重新啟動IDE** ，而不是來自桌面圖示。完全退出IDE第一次— Electron的單例鎖定意味著第二次啟動僅專注於現有進程，而忽略新環境。請參閱第 3.2 節。這鏡像了一個開放的上游報告，其中獨立代理透過MITM工作，但IDE變體在相同的設定下失敗。

### DNS未傳播

檢查`/etc/hosts`是否已更新：

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

刷新DNS快取：

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### 未檢測到IDE

自動偵測使用通用安裝路徑。如果偵測失敗但IDE已安裝：

- 檢查IDE二進位檔案是否位於非標準位置
- 安裝精靈仍然有效—偵測失敗只是表示徽章不會顯示安裝路徑

### 處理程序錯誤（上游獲取失敗）

如果AgentBridge攔截但所有請求都失敗：

1. 驗證`/dashboard/providers`上至少連接了一個提供者
2. 檢查OmniRoute伺服器日誌： `APP_LOG_LEVEL=debug` in `.env`
3. 驗證`OMNIROUTE_BASE_URL`指向正確的路由器端點（預設值： `http://127.0.0.1:20128`）

---

## §7 API參考

所有路由都是`LOCAL_ONLY` （僅環回，在身份驗證之前強制執行）和`SPAWN_CAPABLE`。參見`src/server/authz/routeGuard.ts`。

基本路徑： `/api/tools/agent-bridge/`

| 方法                | 小路                                           | 描述                                                                                              |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | 全域伺服器狀態+每個代理detection/status                                                           |
| GET                 | `/api/tools/agent-bridge/agents`               | 列出已註冊的代理（ID、名稱、主機、生存能力、狀態）                                                |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | 一個代理的狀態（目標配置+檢測+儲存狀態）                                                          |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | 更新代理的`setup_completed`                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | 執行代理檢測探針（`installed`、 `version?`、 `path?`）                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS代理 (`{enabled: boolean}`)                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 代理的模型映射                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 取代模型映射                                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | 恢復預設值：取消欺騙該代理的DNS，清除其映射，重設其狀態（參見§3.6）                               |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart伺服器（`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`） |
| GET                 | `/api/tools/agent-bridge/cert`                 | 憑證狀態（`exists`、 `trusted`、 `path`）                                                         |
| POST                | `/api/tools/agent-bridge/cert`                 | 信任（安裝） MITM root CA                                                                         |
| DELETE              | `/api/tools/agent-bridge/cert`                 | 不信任（刪除） MITM根CA —冪等（參見§3.6）                                                         |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | 重新產生活動憑證而不更改憑證模型（舊葉或根 CA 輪替—請參閱第 3.1 節）                              |
| GET                 | `/api/tools/agent-bridge/cert/download`        | 串流活動PEM憑證以供下載（根 CA 模型下的`ca.crt`，舊葉安裝上的`server.crt` ）                      |
| GET                 | `/api/tools/agent-bridge/bypass`               | 列出繞過模式 (`default` + `user`)                                                                 |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | 批次替換使用者定義的旁路模式；伺服器啟動時讀取它們                                                |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | 刪除單一使用者定義的繞過模式                                                                      |
| GET                 | `/api/tools/agent-bridge/diagnose`             | 捕獲管道自測試（參見§3.6）                                                                        |
| POST                | `/api/tools/agent-bridge/repair`               | 撤銷孤立的MITM系統狀態（參見§3.6）                                                                |
| GET                 | `/api/tools/agent-bridge/config`               | 匯出可移植配置JSON （參見§3.7）                                                                   |
| POST                | `/api/tools/agent-bridge/config`               | 導入可移植配置JSON （參見§3.7）                                                                   |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | 取得配置的上游CA路徑                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | 驗證+持續上游CA路徑                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | 僅驗證（空運行）上游CA路徑—不持久                                                                 |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY透明解密捕獲模式—參見`docs/security/MITM-TPROXY-DECRYPT.md` （git；未編譯到`/docs`中）      |

完整的OpenAPI模式： `docs/openapi.yaml` →標籤`AgentBridge`。

---

## §8 路線圖

### 特雷調查

Trae 是一個相對較新的AI編碼助理。在實作處理程序之前：

1. 識別VS Code / JetBrains市場中的binary/extension或作為獨立應用程式
2. 使用 mitmproxy 擷取流量以發現API主機和端點形狀
3. 確定認證機制
4. 基於TOS和API可發現性評估go/no-go

在調查完成之前，儀表板中的 Trae 卡會顯示「正在調查」徽章以及「報告可行性」連結。 `src/mitm/handlers/trae.ts`處的處理程序存根拋出結構化`Not yet implemented`錯誤。

### 積壓代理（MITM需要—沒有自訂基礎URL支援）

以下工具目前版本不支援自訂基礎URLs ，這使得MITM成為唯一的攔截路徑。可行性評估正在進行中：

- **Windsurf** (Codeium/Cognition)
- **擴大機**（來源圖）
- **Amazon Q / Kiro CLI** （AWS基岩—與Kiro IDE分開）
- **協同工作**（Anthropic桌面）

注意： GitHub Copilot CLI ≥ v1.0.19 支援`COPILOT_PROVIDER_BASE_URL` —使用直接設定而不是該工具的MITM 。
