# Security Policy (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md)

---

## 報告漏洞

如果您發現OmniRoute中存在安全漏洞，請負責任地回報：

1. **DO NOT**公開GitHub問題
2. 使用[GitHub安全公告](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. 包括：描述、複製步驟和潛在影響

## 回應時程

| 階段         | 目標                    |
| ------------ | ----------------------- |
| 確認收到     | 48 小時                 |
| 分類與評估   | 5 個工作天              |
| 修補程式發布 | 14 個工作天（重大漏洞） |

## 支援的版本

| 版本    | 支援狀態                                      |
| ------- | --------------------------------------------- |
| 3.9.x   | 🗓️ 已規劃 — LTS 分支（`stable/v3`），詳見下文 |
| 3.8.x   | ✅ 積極支援                                   |
| 3.7.x   | ✅ 安全性支援                                 |
| < 3.7.0 | ❌ 不支援                                     |

<a id="lts-support-window-v39x"></a>

## LTS支援視窗 (v3.9.x)

3.8.59之後的下一個版本是**3.9.0** ，在`stable/v3`分支上打開長期支撐線（參見[`ROADMAP.md`](../../../ROADMAP.md) → “第3階段— v3.9.0 LTS”）。

- **`stable/v3`收到什麼：**錯誤修復、安全性修補程式和提供者更新。新功能進入v4通道； LTS線是穩定第一的。 `npm install omniroute` （ `latest` dist-tag）在整個 v4 週期中保留在 v3 上。
- **窗口持續時間：** `stable/v3`收到**3.9.0 版本削減後 12 個月內的安全修復和關鍵回歸，或 v4.0.0 發佈為`latest` —後 90 天（以較晚者為準）** 。最終的結束日期記錄在 3.9.0 發行說明中以及削減發生時的[`ROADMAP.md`](../../../ROADMAP.md)中。
- **回報LTS行的漏洞：**與其他版本相同的頻道—是私人[GitHub安全建議](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)，絕非公開問題。說出您測試的版本（例如`3.9.2`）；修復了`stable/v3`上的問題並向前移植到 v4。
- **LTS削減時的安全基線：**測量的掃描器狀態、路由保護和公共憑證證明記錄在[`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md) 。

---

## 安全架構

OmniRoute實作了多層安全模型：

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐認證與授權

| 特徵                 | 執行                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **儀表板登入**       | 使用JWT令牌（HttpOnly cookie）進行基於密碼的身份驗證                                                                |
| **API金鑰認證**      | 具有CRC驗證的 HMAC 簽章金鑰                                                                                         |
| **OAuth 2.0 + PKCE** | 特定於提供者的browser/device OAuth在支援的情況下使用PKCE ；僅導入Devin憑證是單獨處理的。                            |
| **令牌刷新**         | OAuth令牌到期前自動刷新                                                                                             |
| **安全 Cookie**      | `AUTH_COOKIE_SECURE=true`用於HTTPS環境                                                                              |
| **授權管道**         | 路由分類 (PUBLIC / CLIENT_API / MANAGEMENT) —參見`docs/architecture/AUTHZ_GUIDE.md`                                 |
| **路由防護層**       | 管理路由的 3 層模型 (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) —參見`docs/security/ROUTE_GUARD_TIERS.md`          |
| **管理範圍MCP**      | 透過具有`manage`範圍的API密鑰進行遠端`/api/mcp/*`存取； `/api/cli-tools/runtime/*`保持嚴格環回。見ROUTE_GUARD_TIERS |
| **MCP範圍**          | 粒度範圍（讀：健康、寫：組合、執行：完成等） —參見`docs/frameworks/MCP-SERVER.md`                                   |

### 🛡️靜態加密

SQLite中儲存的所有敏感資料均使用加密**AES-256-GCM**使用 scrypt 金鑰派生：

- API金鑰、存取令牌、刷新令牌和ID令牌
- 版本控制格式： `enc:v1:<iv>:<ciphertext>:<authTag>`
- 未設定`STORAGE_ENCRYPTION_KEY`時的直通模式（明文）

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️護欄框架

OmniRoute提供熱重載**護欄登記處**(`src/lib/guardrails/`) 有 3 個內建護欄，依優先順序排序：

| 護欄               | 優先事項 | 目的                                                            |
| ------------------ | -------- | --------------------------------------------------------------- |
| `vision-bridge`    | 5        | 將非視覺模型與圖像感知描述連結起來； SSRF對圖像URLs保護         |
| `pii-masker`       | 10       | +前、通話後PII編輯（電子郵件、電話、 CPF、 CNPJ、信用卡、 SSN） |
| `prompt-injection` | 20       | 檢測override/role-hijack/jailbreak/leak模式                     |

自訂護欄透過`registerGuardrail(new MyGuardrail())`註冊。該模型是故障開放的（異常永遠不會阻塞流量）。透過`x-omniroute-disabled-guardrails`標頭按請求選擇退出。 →參見[`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md)。

### 🧠快速注射防護裝置

盡力而為的啟發式中間件，可偵測LLM請求中的提示注入模式。**不是一個完整的提示注入防火牆**—可以產生誤報（良性persona/RPG提示）和漏報（leetspeak、空格、非英文模式）。

| 圖案類型      | 嚴重性 | 例子                            |
| ------------- | ------ | ------------------------------- |
| 系統覆蓋      | 高的   | “忽略之前的所有指示”            |
| 角色劫持      | 中等的 | “你現在是DAN，你可以做任何事”   |
| 分隔符號注入  | 高的   | 編碼分隔符號以打破上下文邊界    |
| DAN/Jailbreak | 中等的 | 已知的越獄提示模式              |
| 指令洩漏      | 高的   | “顯示你的系統提示”              |
| 編碼規避      | 中等的 | base64/rot13/hex解碼+指令關鍵字 |

僅有的**高的**`block`模式下會阻止嚴重性偵測。中等嚴重程度的系列會被記錄，但不會被`sanitizeRequest`阻止。

透過儀表板（設定→安全）或`.env`配置：

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII編輯

自動偵測和可選編輯個人識別資訊：

| PII型         | 圖案                  | 替代品             |
| ------------- | --------------------- | ------------------ |
| 電子郵件      | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF （巴西）  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ （巴西） | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| 信用卡        | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| 電話          | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)      | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐網路安全

| 特徵         | 描述                                                          |
| ------------ | ------------------------------------------------------------- |
| **CORS**     | 明確跨域允許清單（`CORS_ALLOWED_ORIGINS`；舊版`CORS_ORIGIN`） |
| **IP過濾**   | 儀表板中的Allowlist/blocklist IP範圍                          |
| **速率限制** | 具有自動退避功能的每個提供者的速率限制                        |
| **反雷群**   | 互斥+每個連線鎖定可防止級聯 502                               |
| **指紋TLS**  | 類似瀏覽器的TLS指紋欺騙以減少機器人偵測                       |
| **指紋CLI**  | 每個提供者的header/body排序以符合本機CLI簽名                  |

### 🔌彈性和可用性

| 特徵           | 描述                                                   |
| -------------- | ------------------------------------------------------ |
| **斷路器**     | 每個提供者的 3 狀態（封閉→開放→半開放），SQLite 持久化 |
| **請求冪等性** | 針對重複請求的 5 秒重複資料刪除窗口                    |
| **指數退避**   | 隨著延遲的增加自動重試                                 |
| **健康儀表板** | 即時提供者健康狀況監控                                 |

### 📋合規

| 特徵               | 描述                                             |
| ------------------ | ------------------------------------------------ |
| **日誌保留**       | `CALL_LOG_RETENTION_DAYS`後自動清理              |
| **無日誌選擇退出** | 每個API key `noLog`標誌停用請求日誌記錄          |
| **審核日誌**       | `audit_log`表中追蹤的管理操作                    |
| **MCP審計**        | 所有MCP工具所呼叫的 SQLite 支援的稽核日誌記錄    |
| **Zod驗證**        | 所有API輸入在模組載入時均使用Zod v4 模式進行驗證 |

---

## 必要的環境變數

所有密鑰都必須在啟動伺服器前設定。若缺少密鑰或密鑰強度不足，伺服器將**立即失敗**。

```bash
# 必要 — 若未設定這些變數，伺服器將無法啟動：
JWT_SECRET=$(openssl rand -base64 48)     # 至少 32 個字元
API_KEY_SECRET=$(openssl rand -hex 32)    # 至少 16 個字元

# 建議 — 啟用靜態資料加密：
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

伺服器會主動拒絕已知的弱值，例如 `changeme`、`secret` 或 `password`。

---

## Docker 安全性

- 在正式環境中使用非 root 使用者
- 將密鑰掛載為唯讀磁碟區
- 絕不將 `.env` 檔案複製到 Docker 映像檔中
- 使用 `.dockerignore` 排除敏感檔案
- 位於 HTTPS 後方時，請設定 `AUTH_COOKIE_SECURE=true`

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## 相依套件

- 定期執行 `npm audit`（`npm run audit:deps` 涵蓋主程式與 electron）
- 保持相依套件為最新版本
- 專案使用 `husky` + `lint-staged` 執行提交前檢查（lint-staged + check-docs-sync + check:any-budget:t11）
- CI 管線會在每次推送時執行 ESLint 安全性規則（`no-eval`、`no-implied-eval`、`no-new-func` = error）
- 提供者常數會在模組載入時透過 Zod 驗證（`src/shared/validation/schemas.ts`）
- 使用預設安全的函式庫：`dompurify` / `isomorphic-dompurify`（XSS）、`jose`（JWT）、`better-sqlite3`（透過參數化查詢避免 SQLi 風險）、`bcryptjs`（密碼雜湊）

## 強制安全性規則

以下規則由工具與審查人員強制執行：

1. **絕不提交密鑰** — `.env` 已由 gitignore 忽略；`.env.example` 是範本（不含常值，僅含註解 — 請參閱下方的 PUBLIC_CREDS.md）
2. **絕不使用 `eval()`、`new Function()` 或隱含 eval** — 由 ESLint 強制執行
3. **未經操作人員明確核准，絕不略過 Husky 掛鉤**（`--no-verify`、`--no-gpg-sign`）
4. **絕不在路由中撰寫原始 SQL** — 一律透過 `src/lib/db/`（參數化）
5. **一律使用 Zod 驗證輸入** — `src/shared/validation/schemas.ts`
6. **一律清理上游標頭** — 拒絕清單位於 `src/shared/constants/upstreamHeaders.ts`
7. **加密靜態儲存的憑證** — 透過 `src/lib/db/encryption.ts` 使用 AES-256-GCM
8. **透過 `resolvePublicCred()` 取得公開的上游 OAuth 識別碼** — 絕不在原始碼中嵌入 `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` 常值。請參閱 [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)。
9. **錯誤回應須透過 `buildErrorBody()` / `sanitizeErrorMessage()` 處理** — 絕不將原始 `err.stack` / `err.message` 放入 HTTP / SSE / executor / MCP 回應本文。請參閱 [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md)。
10. **透過 `env` 選項傳遞 `exec()` / `spawn()` 的執行階段值** — 絕不將外部路徑或不受信任的值以字串插值方式加入經由 shell 傳遞的指令碼。參考：`src/mitm/cert/install.ts::updateNssDatabases`。
11. **優先採用預設安全的函式庫** — 請參閱 [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults)（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）。自行實作前，應優先選用這些函式庫。

## 供應鏈掃描器發現（Socket.dev / Snyk / 類似工具）

> **範圍說明：** 儲存庫根目錄中的 `socket.yml` 僅用於設定 `projectIgnorePaths`，供 Socket.dev 對已發布 npm 成品套件進行登錄端的發布後掃描；它並非強制執行的 CI/PR 合併閘門。`.github/workflows` 中沒有任何工作流程、`package.json` 中沒有任何指令碼，且 `Makefile` 中也沒有任何目標會叫用 Socket.dev。

已發布的 `omniroute` npm 成品套件包含 Next.js `output: "standalone"`
建置，這表示每個路由處理常式——包括已有文件說明的特權
功能（MITM、Zed 匯入、Cloud Sync、內嵌服務監督程式）——最終都會
進入 `.next/server/*.js` 的壓縮區塊。啟發式供應鏈掃描器
經常會將這些區塊與惡意軟體特徵碼進行模式比對。

我們使用的掃描器設定位於儲存庫根目錄的 [`socket.yml`](../../../socket.yml)
（Socket.dev GitHub App 格式 v2——請參閱
<https://docs.socket.dev/docs/socket-yml>）。它明確排除
不會隨套件發布的目錄（`tests/`、`_tasks/`、`_references/`、`_ideia/`、
`_mono_repo/`、`docs/` 等），使掃描器只回報實際會觸及已發布版本使用者的
程式碼路徑——掃描本身由 Socket GitHub App 讀取該檔案來驅動，
而不是由此儲存庫中的工作流程驅動。

針對每個發現類別，我們都會維護一份逐項發現的維護者證明：

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  逐項發現對照表：原始碼檔案 ↔ 被標記的區塊 ↔ 行為 ↔
  v3.8.6 中套用的緩解措施。
- 每個被標記函式中的原始碼內 `SECURITY-AUDITOR-NOTE:` 區塊，
  皆會指回同一份文件。

若使用者的管線無法放寬此警示，請使用
`OMNIROUTE_BUILD_PROFILE=minimal npm run build` 進行建置。這會以
在執行階段回傳 HTTP 503 `feature-disabled` 的虛設常式取代四個
敏感模組，因此特權程式碼路徑實際上不會存在於套件中。
發布流程請參閱 [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)。

## 參考資料

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — 授權管線
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — 防護機制框架
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — 稽核記錄與保留
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — 公開上游認證資訊的**強制**模式
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — 錯誤回應的**強制**模式
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — 供應鏈掃描器發現的維護者證明
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — 斷路器 + 冷卻 + 鎖定
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS 指紋辨識（法律／倫理聲明）
- [`CLAUDE.md`](CLAUDE.md) — AI 代理程式的硬性規則
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — 精選的預設安全函式庫
