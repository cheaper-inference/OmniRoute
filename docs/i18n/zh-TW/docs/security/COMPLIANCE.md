# Compliance & Audit (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md)

---

> **事實來源：** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute記錄管理操作、驗證事件、提供者憑證生命週期變更以及對 SQLite 支援的審核表的MCP工具呼叫。本頁介紹了記錄的內容、記錄的位置、保留的時間、 API密鑰如何選擇退出以及如何查詢資料。

實作位於`src/lib/compliance/index.ts` （T-43 — “合規控制”）和`src/lib/compliance/providerAudit.ts`中。審計寫入永遠不會拋出異常：任何失敗都會默默地吞掉呼叫，因此審計日誌記錄不會中斷主請求流。

## 記錄什麼

### 行政審計事件（`audit_log`）

每次呼叫`logAuditEvent({ action, actor, target, details, ... })`都會產生一行。操作字串遵循`domain.verb` （或`domain.verb.outcome`）模式。已確認的樹內操作類型包括：

| 行動                                 | 來源                                                                |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

每個條目捕獲`action`、 `actor` （預設為`"system"`）、 `target`、 `details`/`metadata` (JSON)、 `ip_address`、 `resource_type`、 `status`、 `request_id`和`timestamp`。敏感鍵（`apiKey`、 `accessToken`、 `refreshToken`、 `password`、任何匹配`*token`/`*secret`/`*apikey`等）在寫入行之前都會遞歸地編輯為`"[redacted]"`。

`api_key.auth.touch`行記錄成功的 API 金鑰元資料和發現讀取 (GET/HEAD)，這些讀取永遠不會到達請求日誌：哪個金鑰、何時以及規範化路徑，合併並上限為 1,000 行。帶有`noLog`金鑰和環境金鑰將被跳過。只有當`API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`功能標誌開啟（預設關閉）時，才會新增呼叫者的IP位址和使用者代理程式。

### MCP工具呼叫 (`mcp_tool_audit`)

每個MCP工具呼叫都會透過`open-sse/mcp-server/audit.ts`寫入一行。架構（來自`src/lib/db/migrations/002_mcp_a2a_tables.sql`）：

| 柱子             | 筆記                            |
| ---------------- | ------------------------------- |
| `id`             | 自動增量                        |
| `tool_name`      | MCP工具標識符                   |
| `input_hash`     | 輸入的 sha256（未儲存有效負載） |
| `output_summary` | 簡短的、被截斷的摘要            |
| `duration_ms`    | 牆上時間                        |
| `api_key_id`     | 呼叫者（可為空）                |
| `success`        | `1` / `0`                       |
| `error_code`     | 失敗時的終端錯誤代碼            |
| `created_at`     | ISO時間戳                       |

### 請求/使用日誌

這些是操作遙測（嚴格來說不是管理審核），但共享相同的保留管道：

- `usage_history` —每個請求使用情況總計
- `call_logs` —每個請求的完整日誌（受 row-cap 限制，見下文）
- `proxy_logs` —代理流量日誌（受 row-cap 限制）
- `request_detail_logs` —遺留詳細要求日誌（如果存在，仍會被刪除）

## 儲存結構

`audit_log` 會在首次使用時，由 `ensureAuditLogSchema()` 延遲建立：

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

系統會在 `timestamp`、`action`、`actor`、`resource_type`、`status` 和 `request_id` 上建立索引。舊版資料庫中缺少的欄位會視需要透過 `ALTER TABLE` 新增。

## 保留和清理

日誌保留和行限制的環境控制是：

| 環境變數                    | 預設     | 適用於                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs`的行帽裝飾                            |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs`的行帽裝飾                           |

啟動和計劃的使用歷史記錄清理都使用`retention.usageHistory`，並根據需要擴展以覆蓋活動的使用限制視窗。如果啟動階段無法讀取該策略，它將跳過使用歷史記錄刪除。

`cleanupExpiredLogs()`運行保留通行證。它是在伺服器從`src/instrumentation-node.ts`啟動後安排的，無需等待，因此啟動不會等待大量過期的`usage_history`積壓被匯總和刪除。該傳遞在每個語句UTC天的後台運行，並在幾天之間產生（每天的匯總和刪除仍然在SQLite上同步執行），並且計劃的保留傳遞在其後面序列化而不是重疊。每次執行都會記錄一個`compliance.cleanup`審核事件以及每個表的刪除計數，並且使用歷史記錄會在每個刪除的日子記錄一個進度行。代理日誌修剪是批量的（`BATCH_SIZE = 5000`）以避免長時間寫入鎖定。過期的`call_logs`行和超過`call_logs`上限的行一次刪除 500 個。在每個批次之後，傳遞都會產生事件循環，因此請求會在批次之間處理。

手動請求歷史記錄清理與保留是分開的。請求日誌頁面呼叫`POST /api/settings/purge-request-history`，這會刪除`call_logs`、舊版`request_detail_logs`和`${DATA_DIR}/call_logs/`下的本機請求工件。

預設值在`src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) 中定義。

## `noLog`選擇退出（每個API金鑰）

API金鑰可以被標記，這樣它們的下游呼叫流量就不會被記錄。此標誌位於`api_keys`表 (`no_log INTEGER DEFAULT 0`) 上，並被鏡像到記憶體集中以進行熱路徑查找。

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

幫助者（`src/lib/compliance/index.ts`）：

- `setNoLog(apiKeyId, true|false)` —切換記憶體條目
- `isNoLog(apiKeyId)` —檢查請求路徑；回退到`api_keys.no_log`的 30 秒快取讀取
- `NO_LOG_API_KEY_IDS` （env，逗號分隔） —在啟動時預先載入到記憶體集中；當您無法直接切換列時很有用

管理審計事件（登入、提供者變更、 MCP工具呼叫等）**不是**受`noLog` —影響，僅選擇退出每個請求的流量日誌記錄。

### 按請求選擇退出 (`x-omniroute-no-log`)

客戶端可以從有效負載持久性中選擇單一推理請求，而無需建立專用金鑰。根據請求發送`x-omniroute-no-log: true` （也接受`1`和`yes` ，不區分大小寫）。它適用於透過聊天處理程序運行的每個聊天系列路由：聊天完成、回應、訊息、完成和 Gemini 相容路徑。呼叫日誌行仍包含其時間戳記、模型、提供者、狀態、持續時間和令牌計數，但省略了`request_body`、 `response_body`、請求摘要和管道工件。

標頭是帶有金鑰標誌的ORed ：無論標頭如何，無日誌金鑰都保持無日誌，且標頭無法重新啟用無日誌金鑰的日誌記錄。在將請求轉發到上游之前，標頭將被剝離。

這個標頭的作用是**不是**禁用記憶體提取或語義快取。當請求也無法在這些子系統中保留內容時，將`x-omniroute-no-memory: true`和`x-omniroute-no-cache: true`與它一起傳送。

## REST API

| 端點                        | 方法  | 描述                       | 授權        |
| --------------------------- | ----- | -------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | 帶過濾器的分頁管理審核條目 | 管理        |
| `/api/mcp/audit`            | `GET` | 分頁MCP工具審核條目        | （開放-SS） |
| `/api/mcp/audit/stats`      | `GET` | 匯總MCP審核統計數據        | （開放-SS） |

今天沒有提供CSV導出端點—從儀表板匯出或直接查詢SQLite資料庫。

### 查詢`/api/compliance/audit-log`

支援的查詢參數（全部可選，全部使用`LIKE %value%`匹配文字過濾器）：

- `action`、 `actor`、 `target`、 `resourceType` （或`resource_type`）、 `status`、 `requestId` （或`request_id`）
- `from` / `since`、 `to` / `until` — ISO時間戳或單獨的日期 (`YYYY-MM-DD`)。單獨的日期從`from` / `since`中的午夜UTC開始，並包括UTC和`to` / `until`中的這一整天
- `limit` （預設`50`、最小`1`、最大`500`）
- `offset` （預設`0`，最大`10_000`）

回應是一個JSON數組。分頁元資料在標頭中傳回： `x-total-count`、 `x-page-limit`、 `x-page-offset`。

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## 儀表板

儀表板會在 **`/dashboard/audit`**
（`src/app/(dashboard)/dashboard/audit/page.tsx`）顯示稽核資料。此頁面有兩個分頁：

- **合規**（`ComplianceTab.tsx`）——來自
  `/api/compliance/audit-log` 的管理員稽核事件。可依事件類型、嚴重性（資訊 / 警告
  / 嚴重，由動作 + 狀態衍生）及日期範圍進行篩選。嚴重性會在
  用戶端根據動作／狀態字串計算。
- **MCP**（`McpAuditTab.tsx`）——來自 `/api/mcp/audit` 的 MCP 工具稽核資料，可
  依工具名稱及成功／失敗進行篩選。

兩個分頁皆採用分頁顯示，每頁筆數分別為 `50`（合規）與 `25`（MCP）。

## 提供者憑證輔助函式

`src/lib/compliance/providerAudit.ts` 提供資料塑形輔助函式，供
提供者管理路由在發出憑證事件時使用：

- `summarizeProviderConnectionForAudit(connection)`——在將連線快照寫入
  `details` 前，移除 `apiKey`、`accessToken`、`refreshToken`、`idToken`
  及 `providerSpecificData.consoleApiKey`。
- `getProviderAuditTarget(connection)`——為 `target` 欄位組合出穩定的
  `"<provider>:<name|id>"` 字串。
- `extractProviderWarnings(...payloads)`——掃描提供者回應中的
  政策／安全性警告（`[sanitizer]`、`prompt injection detected`、
  `content has been filtered`、`safety filter`、`policy violation`），並
  顯示最多 5 筆命中項目，每筆截斷為 400 個字元。

## 最佳實務

- 對於處理 PII（法律、醫療等）的 API 金鑰，請設定 `noLog: true`。
- 調整 `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`，以符合您的
  保留政策。預設的 7 天設定較為保守。
- 依照合規計畫要求的頻率，將稽核資料表匯出至平台外部（`sqlite3 dump`）
  ——目前沒有內建的封存功能。
- 追蹤 `auth.login.failed` 與 `auth.login.locked` 的計數，以偵測暴力破解。
- 新增管理員端點時，請以穩定的 `domain.verb.outcome` 動作字串呼叫
  `logAuditEvent({ ... })`，並透過 `getAuditRequestContext(request)` 傳入
  請求內容，系統便會自動擷取 IP 與 `requestId`。

## 另請參閱

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII 遮罩、提示注入
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP 工具目錄與範圍
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — 完整的環境變數參考
- 原始碼：`src/lib/compliance/`、`src/app/api/compliance/`、
  `src/app/api/mcp/audit/`、`src/lib/logEnv.ts`
