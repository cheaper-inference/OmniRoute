# AgentBridge (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge 是 OmniRoute 的 MITM（中間人）代理，可攔截來自 IDE AI 代理程式的 HTTPS 流量，並透過 OmniRoute 的統一路由引擎重新路由。它支援 **10 種 IDE 代理程式**——Antigravity、Kiro、GitHub Copilot、GHE Copilot、OpenAI Codex、Cursor、Zed、Claude Code、Open Code，以及 Trae（調查中）——使 OmniRoute 成為市面上涵蓋範圍最廣的 AI 程式設計助理 MITM 代理。

**儀表板位置：** `/dashboard/tools/agent-bridge`
**側邊欄群組：** 工具（位於雲端代理程式之後）
**另請參閱：** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md)——即時監控所有遭攔截的流量；`docs/security/MITM-TPROXY-DECRYPT.md`（位於 git 中；不會編譯至 `/docs`）——由 `/api/tools/agent-bridge/tproxy` 路由驅動的 Linux TPROXY 透明解密擷取模式。

---

## §1 概述

### AgentBridge是什麼？

當IDE代理程式（例如GitHub Copilot、 Cursor、 Claude程式碼）進行API呼叫時，它直接連接到上游AI提供者（OpenAI、 Anthropic等）。 AgentBridge在TLS級別—透明地攔截該連接，無需更改任何代理配置—並透過OmniRoute重寫請求。

這意味著您可以：

- **將任何代理重新路由到任何提供者**: Copilot與OpenAI交談？將其重定向到Anthropic Claude、 Gemini或OmniRoute的 541 個提供者中的任何一個。
- **應用模型映射**: `gemini-3-flash` → `claude-sonnet-4.7`在處理程序層級透明。
- **觀察所有代理流量**：每個攔截的請求都會發佈到[Traffic Inspector](./TRAFFIC_INSPECTOR.md) 。
- **應用OmniRoute彈性**：組合路由、斷路器、後備和成本追蹤也適用於IDE代理流量。

### 定位與市場

| 特徵           | 9路由器 | 反API | llm攔截器 | **OmniRoute AgentBridge** |
| -------------- | :-----: | :---: | :-------: | :-----------------------: |
| Antigravity    |    ✓    |   ✓   |     —     |             ✓             |
| GitHub Copilot |    ✓    |   ✓   |     —     |             ✓             |
| Kiro (AWS)     |    ✓    |   ✓   |     —     |             ✓             |
| OpenAI Codex   |    —    |   ✓   |     —     |             ✓             |
| Cursor IDE     |    ✓    |   ✓   |     —     |             ✓             |
| Zed實業        |    —    |   ✓   |     —     |             ✓             |
| Claude代碼     |    —    |   —   |     ✓     |             ✓             |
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

### 2.1 元件概覽

```
IDE 代理程式（VS Code / Cursor / 等）
    │  HTTPS（連接埠 443）
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS 重新導向
    │
    ▼
src/mitm/server.cjs  （連接埠 443，CJS 子程序）
    │  依據 Host 標頭的 SNI 解析目標
    │  產生由 AgentBridge CA 簽署的各 SNI TLS 憑證
    ├── 符合略過清單？→ TCP 直通（不解密）
    ├── 符合目標？→ fetch → OmniRoute 路由器（連接埠 20128）
    │       └── handler.intercept() — TypeScript
    │               ├── 對請求主體／標頭執行 maskSecrets()
    │               ├── TrafficBuffer.push() — 發佈至流量檢查器
    │               └── fetchRouter() → /v1/chat/completions
    └── 不符合？→ TCP 直通（不解密）
```

### 2.2 MITM 伺服器（`src/mitm/server.cjs`）

核心 MITM 伺服器以 Node.js CJS 子程序執行（以避免重寫現有的 CJS 程式碼庫）。其功能如下：

- 監聽連接埠 443（需要權限或 `authbind`/`setcap`）
- 接收來自作業系統的 CONNECT 通道（透過 `/etc/hosts` DNS 重新導向）
- 產生由 AgentBridge CA（`DATA_DIR/mitm/ca.crt`）簽署的各 SNI TLS 憑證
- 透過 `targets/index.ts` 登錄，依據 Host 標頭解析目標代理程式
- 透過 HTTP 將請求分派至 `http://127.0.0.1:20128` 的 TypeScript 處理常式層

`TARGET_HOSTS` 會從 `DATA_DIR/mitm/targets.json` 載入（由 `targets/index.ts` 在啟動時寫入），因此無須重新啟動 CJS 伺服器即可動態更新。

> **根 CA 模型（#6684）。** 上述由 CA 簽署各 SNI 憑證的說明，
> 是在 #6684 中新增的持久化根 CA 模型（`src/mitm/cert/rootCa.ts` +
> `src/mitm/_internal/rootCaShim.cjs`，重複使用已在
> `src/mitm/tproxy/dynamicCert.ts` 中針對 TPROXY 驗證過的 CA／分葉憑證加密實作）——其取代了
> 較舊的單一靜態自簽分葉憑證（`src/mitm/cert/generate.ts`，其範圍仍
> 僅限於 antigravity 主機）；磁碟上僅有 `server.crt`/`server.key`
> 配對即代表使用此舊模型。**遷移行為**：全新安裝（不存在先前的
> `server.crt`）會自動採用根 CA 模型；已信任舊靜態分葉憑證的安裝則會
> 繼續使用該憑證，直到操作人員設定
> `MITM_ROOT_CA_ENABLED=true` 並重新啟動橋接器為止（`src/mitm/cert/migration.ts`
> 是純決策函式——可為
> **任何** 主機簽署分葉憑證的受信任 MITM CA，實質上比舊有固定 SAN 的分葉憑證擁有更大權限，因此
> 對於已信任舊憑證的安裝，絕不會在未告知的情況下切換）。CA 憑證會安裝
> 至舊分葉憑證所使用的相同 `omniroute-mitm.crt` 信任儲存區位置
> （`cert/install.ts::installCaCert`）——無須清理雙重信任。

### 2.3 處理常式基底（`src/mitm/handlers/base.ts`）

所有代理程式處理常式都擴充 `MitmHandlerBase`：

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // 受保護的輔助方法：fetchRouter、pipeSSE、hookBufferStart、hookBufferUpdate
}
```

每個處理常式都會在進行代理之前呼叫 `hookBufferStart()`，並在完成時呼叫 `hookBufferUpdate()`。這些方法會將 `InterceptedRequest` 項目推送至 `globalTrafficBuffer`（請參閱[流量檢查器](./TRAFFIC_INSPECTOR.md) §4）。

### 2.4 目標登錄（`src/mitm/targets/`）

每個代理程式都有一個宣告式目標檔案：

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

登錄（`targets/index.ts`）會匯出 `ALL_TARGETS`，並在啟動時產生 `DATA_DIR/mitm/targets.json`。

### 2.5 直通與略過清單（`src/mitm/passthrough.ts`）

**略過清單**（優先檢查，優先順序高於目標比對）：

- 預設模式：銀行主機、`.gov.`、OAuth/SSO 提供者（Okta、Auth0）等
- 使用者模式：儲存於資料庫資料表 `agent_bridge_bypass`
- 略過的主機會取得透明 TCP 通道——TLS **絕不會被解密**

**預設直通**（不符合目標且不在略過清單中）：

- 同樣會取得 TCP 通道——連線絕不會中斷
- 防止 AgentBridge 干擾一般系統 HTTPS 流量

路由優先順序：

```
略過清單 → 目標比對 → 直通
```

### 2.6 上游 CA 憑證（`src/mitm/upstreamTrust.ts`）

針對使用自訂 CA 的企業網路環境：

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

設定後，會使用額外的 CA 憑證設定 `undici` 的全域分派器，讓 AgentBridge 能夠透過企業 TLS 終止代理伺服器連線至上游提供者。

### 2.7 機密遮罩（`src/mitm/maskSecrets.ts`）

獨立的無塵室掃描器會在請求主體與認證標頭進入流量檢查器緩衝區或任何記錄
**之前**套用。它會執行單次線性掃描：

- 以 `sk-` / `ak-` / `pk-` 為前綴的權杖（OpenAI/Anthropic 樣式）
- RFC 6750 `Authorization: Bearer <token>` 認證，並優先比對完整權杖
- 通用長型不透明權杖（≥40 個字元），包括含點號與填補字元的形式

`sanitizeHeaders()` 會將保留的名稱轉為小寫，以確定性方式合併陣列值，移除
共用的逐跳／訊框處理拒絕清單（包括代理伺服器驗證），完整遮蔽 `cookie` 與
`set-cookie`，並將認證值交由掃描器處理。

---

## §3 設定

### 3.1 Start/stop MITM伺服器

Use the AgentBridge Server Card at `/dashboard/tools/agent-bridge`:

| 行動         | 描述                                                                                                                                                                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 啟動伺服器   | 在端口 443 上生成`src/mitm/server.cjs` 。在 root-CA 模型下，它會在首次啟動時建立`ca.crt` ，並在 sudo 密碼可用時信任活動證書                                                                                                                               |
| 停止伺服器   | 優雅地關閉子進程                                                                                                                                                                                                                                          |
| 重啟伺服器   | 停止+啟動（取得目標變更和重新產生的憑證）                                                                                                                                                                                                                 |
| 信任憑證     | 將活動憑證安裝到OS信任儲存：根 CA 模型下的`DATA_DIR/mitm/ca.crt` ，舊葉安裝上的`DATA_DIR/mitm/server.crt`                                                                                                                                                 |
| 下載證書     | 下載用於手動安裝的活動證書（舊葉安裝上的`omniroute-mitm-ca.crt` = `ca.crt`或`omniroute-mitm.crt` = `server.crt` ）                                                                                                                                        |
| 重新產生證書 | 永远不要更改证书模型。 Legacy-leaf 安裝：建立一個新的`server.crt`/`server.key` （重新啟動伺服器以提供服務）。 Root-CA 模型：輪換`ca.crt`/`ca.key`，在伺服器運行時拒絕；受信任的舊CA首先不受信任（需要 sudo 密碼），或輪換中止。之后客户必须再次信任新的CA |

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

#### Electron-based IDEs ignore the OS trust store (`NODE_EXTRA_CA_CERTS`)

Some IDEs — notably**Antigravity IDE** ，以及其他Electron / VS程式碼衍生應用程式—捆綁自己的Node.js運行時**不諮詢OS信託商店**對於出站`fetch`/HTTPS。對於IDE的本機來說，在OS/NSS等級信任CA就夠了**後端**（例如，使用OS CA捆綁包的 Go 語言伺服器。據報道， macOS上的Antigravity 2.25.0 中的伺服器拒絕作業系統信任的CA，請參閱§5 中的已知限制），但是**Electron前端**即使MITM日誌顯示後端的引導呼叫返回`200`， TLS —仍然會失敗，因為應用程式正在_註銷_或顯示_「連線錯誤」_。需要两个步骤，并且都很重要：

1. Point the runtime at the CA explicitly:
   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```
2. **Launch the IDE from that shell.** Starting it from the desktop icon / Dock / Start menu does**不是**繼承 shell 匯出，並且`~/.config/environment.d/*.conf`僅在全新的圖形登入後套用。完全退出IDE第一次— Electron的單例鎖定意味著第二次啟動僅專注於現有進程，而忽略新環境。

上面的作業系統信任+ NSS步驟仍然是必要的（某些身份驗證流程使用的 Chromium 網路堆疊讀取每個用戶的NSS存儲，並且有自己的`*.googleapis.com`靜態引腳，本地可信CA會覆蓋該引腳）。 `NODE_EXTRA_CA_CERTS`覆寫了其上的 Node `fetch`路徑。

### 3.3 DNS路由

對於您要攔截的每個代理，其API主機必須解析為`127.0.0.1`。當您在設定精靈中切換代理程式的DNS時， AgentBridge會自動管理`/etc/hosts`條目。

GitHub Copilot的`/etc/hosts`條目範例：

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

### 3.4 模型映射

使用每個代理卡中的模型映射表來定義來源→目標映射：

| 來源模型（代理本機） | 目標模型（OmniRoute） |
| -------------------- | --------------------- |
| `gpt-4o`             | `claude-sonnet-4.7`   |
| `*` （通配符）       | `claude-haiku-4.7`    |

通配符`*`將任何無法辨識的模型對應到指定的目標。保留在`agent_bridge_mappings`表中。

> **提示—發現代理人的真實模型IDs。** IDE可能會傳送與其UI標籤不同且在主要版本之間發生變化的模型名稱。例如**Antigravity 2**透過線路—發送`gemini-3.1-pro-low`、 `gemini-pro-agent`和`gemini-3.1-flash-lite` ，而不是舊文件中顯示的`gemini-2.5-pro` 。傳送一場沒有符合映射的聊天： MITM記錄確切的傳入`model:`並傳遞請求。映射該文字值，然後攔截下一個請求並將其路由到您的目標。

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

| 檢查姓名           | 它驗證什麼                                | 失敗提示                                                                                         |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `server-running`   | MITM伺服器進程處於活動狀態                | “ MITM伺服器未運行。從AgentBridge選項卡啟動它。”                                                 |
| `server-reachable` | MITM伺服器接受其連接埠上的連接（TCP探針） | “ MITM伺服器不接受其連接埠上的連接。請檢查該連接埠是否空閒以及您是否有綁定它的權限。”            |
| `cert-exists`      | MITM憑證已在磁碟上生成                    | “尚未產生MITM憑證。請從AgentBridge選項卡產生一個。”                                              |
| `cert-trusted`     | MITM根CA位於OS信任儲存中                  | “ MITM根CA不受OS儲存信任，因此TLS攔截將失敗。信任AgentBridge選項卡中的憑證。”                    |
| `dns-configured`   | 目標主機名稱在`/etc/hosts`中被欺騙        | “目標主機名稱不會在 /etc/hosts 中被欺騙，因此流量永遠不會到達代理。為您想要捕獲的代理啟用DNS 。” |

**孤兒州旗：**當頁面偵測到崩潰留下的狀態（DNS spoof / CA / 系統代理）時，該卡會顯示琥珀色橫幅— *“上一個會話留下系統狀態（DNS spoof、 CA或系統代理）。運行修復以清理它。”* —並突出顯示**維修**按鈕。 `Repair`是ProxyBridge的`--cleanup`標誌的應用層類似物（它委託給`src/mitm/manager.ts`中的`repairMitm()` ）。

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

**導入行為**(`POST /api/tools/agent-bridge/config`)：繞過模式和每個代理映射**替換批發**;新增自訂主機**冪等地**（`INSERT OR IGNORE`）。回應報告了每種應用的數量：

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

什麼是**NOT**在設定中：伺服器運作狀態、憑證路徑、每個代理DNS狀態、上游CA路徑和TPROXY設定—這些是host/runtime狀態，而不是可移植首選項。

---

## §4 各代理程式參考資訊

| #   | 代理程式           | 狀態      | 攔截的主機                                                         | 驗證類型       |
| --- | ------------------ | --------- | ------------------------------------------------------------------ | -------------- |
| 1   | **Antigravity**    | ✅ 支援   | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | Firebase OAuth |
| 2   | **Kiro (AWS)**     | ✅ 支援   | `prod.kiro.aws`, `dev.kiro.aws`                                    | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅ 支援   | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | GitHub OAuth   |
| 4   | **OpenAI Codex**   | ✅ 支援   | `api.openai.com`（Codex 路徑）、`chatgpt.com`                      | OpenAI 金鑰    |
| 5   | **Cursor IDE**     | ✅ 支援   | `api2.cursor.sh`, `api.cursor.sh`                                  | Cursor OAuth   |
| 6   | **Zed Industries** | ✅ 支援   | `api.zed.dev`, `llm.zed.dev`                                       | Zed OAuth      |
| 7   | **Claude Code**    | ✅ 支援   | `api.anthropic.com`（選擇啟用）                                    | Anthropic 金鑰 |
| 8   | **Open Code**      | ✅ 支援   | `openrouter.ai`, `api.openai.com`（zen 路徑）                      | API 金鑰       |
| 9   | **Trae**           | 🔍 調查中 | 待定 — 請參閱 §8                                                   | 待定           |

### 設定精靈步驟（各代理程式）

每張代理程式卡片都有一個分為 3 個步驟的設定精靈：

1. **驗證先決條件** — 伺服器是否正在執行？憑證是否受信任？IDE 是否已安裝（自動偵測）？
2. **啟用 DNS** — 新增 `/etc/hosts` 項目（需要 sudo）。會明確顯示將新增哪些行。
3. **對應模型** — 選用的模型對應表。接受萬用字元。

### 代理程式偵測

對於代理程式 1–8，AgentBridge 會嘗試自動偵測 IDE 安裝：

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// 傳回：{ installed: boolean, version?: string, path?: string }
```

偵測會使用作業系統特定的路徑和二進位檔檢查（例如，Copilot 使用 `code --list-extensions | grep github.copilot`，Antigravity 使用 `~/.config/antigravity/`）。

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

設定`AGENTBRIDGE_UPSTREAM_CA_CERT`時，啟動時讀取該檔案。如果路徑存在但檔案不可讀， AgentBridge會記錄一個明確的錯誤並拒絕啟動（防止企業環境中出現靜默TLS故障）。

### 已知的限制

- **連接埠 443 需要權限**：在Linux上， AgentBridge需要 Node 二進位檔案上的`setcap 'cap_net_bind_service=+ep'` ，或透過`authbind`運行。設定精靈顯示作業系統特定的說明。
- **需要重新啟動IDE** ： DNS重定向後，必須重新啟動IDE才能使新的主機解析生效。
- **硬編碼的OAuth令牌**：某些代理程式（Kiro、 Antigravity）在本機儲存OAuth刷新令牌。這些對AgentBridge —來說是透明的，它可以在每個請求中看到承載令牌，該令牌在記錄之前被屏蔽。
- **Electron前端需要`NODE_EXTRA_CA_CERTS`** ：前端在捆綁的Node/Electron運行時上運行的IDEs會忽略OS/NSS信任存儲，並且必須從設定了`NODE_EXTRA_CA_CERTS` shell 啟動（請參閱第 3.2 節）。缺失時的症狀： IDE後端進行身份驗證（MITM顯示`200`），但UI保持註銷狀態。
- **macOS上的Antigravity 2.25.0 ：語言伺服器不接受橋接CA** ：在Antigravity 2.25.0 (#18016) 的報告中，Go `language_server`因`x509: certificate signed by unknown authority`失敗，而`security verify-cert`和`curl`在同一台機器上接受橋接證書。該二進位檔案帶有嵌入的Google根列表，並且沒有自訂根的標誌。它的字串命名了一個`ca_cert_path`字段，但沒有找到任何設定它的內容。沒有已知的支援方式讓該構建接受橋接CA ，因此AgentBridge無法攔截它。其他Antigravity版本和其他平台未檢查。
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

或者，在AgentBridge設定中配置非特權連接埠並設定`iptables` / `pf`重定向規則。

### 憑證不受信任

如果啟動AgentBridge後IDE顯示TLS錯誤：

1. 驗證是否安裝了憑證： `security find-certificate -c "OmniRoute AgentBridge"` (macOS) 或`certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. 一些應用程式維護自己的信任儲存（Firefox、Chrome on Linux）。再次執行“Trust Cert”並檢查NSS/Firefox-specific憑證儲存。
3. 信任—後重新啟動IDE正在進行的TLS會話使用舊的信任狀態。

### 儘管有受信任的CA，但IDE已註銷/“連接錯誤”

症狀：重定向DNS並信任CA後，基於 Electron 的IDE （例如Antigravity）打開**註銷**或顯示authentication/connection錯誤，但MITM日誌顯示引導呼叫（`loadCodeAssist`、 `fetchAvailableModels`等）傳回`200`。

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

## §7 API 參考

所有路由皆為 `LOCAL_ONLY`（僅限迴路位址，於驗證前強制執行）及 `SPAWN_CAPABLE`。請參閱 `src/server/authz/routeGuard.ts`。

基礎路徑：`/api/tools/agent-bridge/`

| 方法                | 路徑                                           | 說明                                                                                                  |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | 全域伺服器狀態，以及各代理程式的偵測結果／狀態                                                        |
| GET                 | `/api/tools/agent-bridge/agents`               | 列出已註冊的代理程式（id、名稱、主機、可用性、狀態）                                                  |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | 單一代理程式的狀態（目標設定 + 偵測結果 + 已儲存狀態）                                                |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | 更新代理程式的 `setup_completed`                                                                      |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | 執行代理程式的偵測探查（`installed`、`version?`、`path?`）                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | 啟用／停用代理程式的 DNS（`{enabled: boolean}`）                                                      |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 代理程式的模型對應                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 取代模型對應                                                                                          |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | 還原預設值：取消此代理程式的 DNS 偽裝、清除其對應，並重設其狀態（請參閱 §3.6）                        |
| POST                | `/api/tools/agent-bridge/server`               | 啟動／停止／重新啟動伺服器（`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`）   |
| GET                 | `/api/tools/agent-bridge/cert`                 | 憑證狀態（`exists`、`trusted`、`path`）                                                               |
| POST                | `/api/tools/agent-bridge/cert`                 | 信任（安裝）MITM 根 CA                                                                                |
| DELETE              | `/api/tools/agent-bridge/cert`                 | 取消信任（移除）MITM 根 CA — 冪等操作（請參閱 §3.6）                                                  |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | 在不變更憑證模型的情況下重新產生活動憑證（舊版葉憑證或輪替根 CA — 請參閱 §3.1）                       |
| GET                 | `/api/tools/agent-bridge/cert/download`        | 串流傳輸活動中的 PEM 憑證以供下載（根 CA 模型下為 `ca.crt`，舊版葉憑證安裝則為 `server.crt`）         |
| GET                 | `/api/tools/agent-bridge/bypass`               | 列出略過模式（`default` + `user`）                                                                    |
| POST                | `/api/tools/agent-bridge/bypass`               | 完整取代使用者定義的略過模式                                                                          |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | 移除單一使用者定義的略過模式                                                                          |
| GET                 | `/api/tools/agent-bridge/diagnose`             | 擷取管線自我測試（請參閱 §3.6）                                                                       |
| POST                | `/api/tools/agent-bridge/repair`               | 復原孤立的 MITM 系統狀態（請參閱 §3.6）                                                               |
| GET                 | `/api/tools/agent-bridge/config`               | 匯出可攜式設定 JSON（請參閱 §3.7）                                                                    |
| POST                | `/api/tools/agent-bridge/config`               | 匯入可攜式設定 JSON（請參閱 §3.7）                                                                    |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | 取得已設定的上游 CA 路徑                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | 驗證並保存上游 CA 路徑                                                                                |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | 僅驗證（試執行）上游 CA 路徑，不會保存                                                                |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY 透明解密擷取模式 — 請參閱 `docs/security/MITM-TPROXY-DECRYPT.md`（位於 git；未編譯至 `/docs`） |

完整 OpenAPI 結構描述：`docs/openapi.yaml` → 標籤 `AgentBridge`。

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
