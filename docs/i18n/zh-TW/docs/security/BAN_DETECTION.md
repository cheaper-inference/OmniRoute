# Account-Ban / Banned-Keyword Detection (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md)

---

OmniRoute掃描上游錯誤回應以尋找指示提供者的訊號**帳戶永久失效**（暫停/停用/ToS 禁止），並且在匹配時將該連接移至**終端`banned`狀態**因此不再為請求選擇它。這就是**設定→彈性→禁止關鍵字**設定卡片配置（「觸發永久帳戶禁止偵測的其他關鍵字。內建關鍵字始終適用。」）。

本頁面記錄了內建清單、偵測流程、其範圍、如何安全地新增自訂關鍵字以及如何恢復標記的連線。終端狀態本身是彈性模型—的一部分，參見[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) （「終端狀態」）。

**事實來源：** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`)，加上`open-sse/services/errorClassifier.ts`用於非終端驗證類別 (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) 以及使用它的 403 分支。

## 內建關鍵字

無論任何自訂清單如何，這 7 個子字串始終適用（不區分大小寫）：

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> 該清單隨著提供者更改其禁令措辭而不斷變化。權威副本是`open-sse/services/accountFallback.ts`中的`ACCOUNT_DEACTIVATED_SIGNALS` ；將上面的區塊視為快照。

### 不是禁令：操作員可操作的驗證提示

`verify your account to continue`**曾經是**在上面的列表中。它不是禁止訊號，現在位於`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`中，它被歸類為可恢復的`PROJECT_ROUTE_ERROR`而不是終止連線。

Google雲代碼 / Antigravity將其傳回為`403 VALIDATION_REQUIRED`。這是**健康、完全配額的帳戶上的短暫和火災**—在即時部署（2026-09-25， `proxy_logs`）上進行了測量：一個Antigravity連接在 10 分鐘內返回了 33 個 403 並保持`active`，而在所有 17 個視窗上持有 100% 配額的同級連接被永久禁止**單身的**一。唯一的區別是哪個嘗試碰巧得到了滿足。

這種區別很重要，因為終端匹配是`permanent: true` （1 年冷卻時間，永不自動恢復），而操作員會在瀏覽器中清除驗證提示。將短語保留在禁止列表中也使得`classifyProviderError`中的可恢復雲代碼 403 分支對於此措辭無法訪問，因為`accountDeactivated`首先評估—因此為[#868](https://github.com/cheaper-inference/OmniRoute/pull/868)和[#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452)中的Gemini Code Assist 添加的項目路由恢復永遠無法運行。

三個相鄰，**分離**信號表不是禁止關鍵字檢測的一部分：

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota已耗盡（`insufficient_quota`、 `credit_balance_too_low`、 `payment required`…） →終端`credits_exhausted`。
- `OAUTH_INVALID_TOKEN_SIGNALS` —**非終結符**;令牌刷新可以恢復。
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —**非終結符**;運營商必須重新驗證上游帳戶。住在`open-sse/services/errorClassifier.ts` （另外兩個住在`accountFallback.ts`）。請參閱上面的部分。

注意：常見的瞬態短語如**`rate limit`** / `429`由速率限制/連接冷卻路徑處理，並且是**不是**禁止信號。

## 檢測流程

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- 這場比賽是一場**不區分大小寫的子字串**搜尋回應**身體**（`isAccountDeactivated`， `accountFallback.ts`）。
- 一個**內建**關鍵字僅計入提供者自己的字數。 HTML頁面來自提供者前面的代理人或CDN，因此它不是一個判決。錯誤僅在引號 (`Unknown value: '...'`) 之間重複的關鍵字也不是一個。**風俗**關鍵字也不例外。
- 永久`banned`終端化會在任何HTTP狀態下對禁止訊號體進行觸發**408、429 和 5xx 除外**（僅引用禁令短語的短暫狀態不是禁令），透過`markAccountUnavailable` → `checkFallbackError`。越窄**`deactivated`**標籤由內嵌`chatCore.ts`路徑寫入**HTTP 401 / 403** （透過`classifyProviderError` → `ACCOUNT_DEACTIVATED`分類）當連接沒有備用API密鑰且上述設定將其關閉時。當設定關閉或超出其範圍時，路徑將寫入`banned`並保持`isActive`不變。注意`markAccountUnavailable()`路徑寫入_不同_終端狀態—**`expired`** —對於相同的`ACCOUNT_DEACTIVATED`訊號（透過`resolveTerminalConnectionStatus`），因此相同的禁令可以表現為`deactivated`或`expired`取決於處理回應的路徑。 （較舊的程式碼註解說「當 401 主體包含這些字串時」 —低估了當前的行為。）
- 在任何終端狀態被過濾的地方（`isTerminalConnectionStatus`、組合`QUOTA_BLOCKING_CONNECTION_STATUSES`）， `banned`連線都會被排除在選擇之外。

## —掃描哪些提供者的範圍

**所有提供者。**檢查在通用錯誤處理管道中運行，確保每個失敗的上游請求都流過—**不是**門禁到OAuth/subscription刮刀。最終的最終狀態是**聯繫**，不是每個提供者。

也就是說，內建的 _strings_ 面向具有真正禁令風險的subscription/OAuth提供者（ChatGPT Web Codex、 Claude Web、 Codex、 Muse Spark 、 Antigravity）。只有當 API 金鑰提供者的錯誤正文確實包含子字串之一時，才會觸發偵測器。

`autoDisableBannedScope` （`all` | `subscription`，預設`all`）控制匹配是否也翻轉`isActive=false`。 `subscription`表示登入式席位（付費訂閱和免費帳戶，包括網路 cookie 會話）。它仍然記錄預付費API密鑰的`testStatus=banned`，但將它們保留在路由池中。耐用的設計是針對每個提供者和每個帳戶的覆蓋範圍；全域枚舉是第一個切口。

當`autoDisableBannedAccounts`關閉（預設）或超出範圍時，被拒絕的帳戶將保留`isActive=true`。它仍然沒有流量，因為`banned`狀態本身就將其排除在選擇之外，並且定期的憑證運行狀況測試會跳過它：通過的憑證測試並不能證明上游解除了拒絕。自行呼叫上游的後台作業（模型同步、模型運行狀況檢查、配額 ping 和喚醒、重設積分、每日簽入）也會跳過`banned`帳戶。令牌刷新、失敗的連線測試或新的冷卻時間不會取代保留的帳戶的`banned`狀態。

## 自訂禁止關鍵字

新增或刪除關鍵字**Settings → Resilience → Banned Keywords** （通过`PATCH /api/settings`保留为全域`customBannedSignals`设置）。他們是**添加到**內建清單—永遠不會取代—並透過`setCustomBannedSignals()`在儲存時（和啟動時）進行熱重載。每個關鍵字不得超過200個字元；沒有陣列長度限制。

**⚠ False-positive risk — choose specific phrases.**檢測是整個回應主體上的原始子字串匹配，並且匹配是**永恆的**（1年冷却时间，手动恢复）。寬泛的關鍵字可能會禁止完全健康的連線：

- **壞的：** `quota`、 `limit`、 `error`、 `denied` —出現在許多瞬時錯誤。
- **好的：**完整的禁令句子，例如`your account has been suspended for`、 `account permanently banned`、 `violation of our terms`。

更喜歡提供者在真正的禁令中返回的最長的明確短語。如有疑問，請先查看連接的`lastError`，然後添加準確的措辭。

## 恢復標記的連接

終端`banned` / `deactivated`狀態**從不自動恢復**（它們被排除在主動恢復標記—之外，只有`unavailable`冷卻時間可以自行恢復）。操作員必須明確清除它們：

1. **重新測試連接**—儀表板**測試**行動（`POST /api/providers/{id}/test`）；成功的探測會將`testStatus`重置為`active`並清除錯誤欄位。
2. **重新驗證/編輯憑證**—對於OAuth提供者，重新登入；對於 API 金鑰提供者，儲存新金鑰。提供者create/import路由設定`isActive = true`。僅憑令牌刷新並不能清除保留的帳戶。
3. **重新啟用連線**—如果自動停用設定`isActive = false` （範圍`all`或`subscription`用於OAuth/cookie/session連線），請在修復帳戶後將其重新開啟。如果帳戶保持開啟狀態，請將其關閉然後再次開啟。無論哪種方式，下一次定期憑證測試都可能會清除狀態，但Kimi編碼帳戶除外，其拒絕連線測試不會清除。

沒有單獨的「清除禁止標誌」按鈕—恢復是重新測試、重新驗證或重新啟用，與[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)中的一般終端狀態規則相符。

## 探測隔離（模型全部測試）

**源自探測的失敗**（在 `runAsProbe` 內執行的模型全部測試／健康檢查分派）
絕不會將連線從池中移除（#9817）：系統會**加以記錄以供檢視**
（`last_error`、`last_error_type`、`error_code`、`last_error_at`），
但會略過**所有**路由變更 — 冷卻、終止狀態（`banned`／`deactivated`／
`credits_exhausted`）、個別模型鎖定、提供者斷路器、5 分鐘配額快取、
OAuth 權杖重新整理及自動停用。只有實際請求路徑上的失敗才會停用連線。
所記錄的錯誤可讓被標記的帳號顯示在儀表板中，同時仍繼續提供流量服務。

唯一的決策點是 `shouldIsolateProbeFailures()`
（`src/shared/utils/probeOrigin.ts`），所有可能因源自探測的失敗而變更
路由狀態的位置都會查詢它：

- `markAccountUnavailable`（`auth.ts`）— 僅記錄（`lastError` 原始文字、
  `lastErrorType`、`errorCode`、`lastErrorAt`；刻意**不設定**
  `backoffLevel`，因為它會觸發選取時的自動衰減並抹除記錄）
- `maybeAutoDisableBannedAccount` — 不自動停用
- `chatCore` — FORBIDDEN、ACCOUNT_DEACTIVATED、QUOTA_EXHAUSTED（僅記錄，
  不設定終止狀態 `credits_exhausted`）、GEO_BLOCKED（不排除 24 小時）、
  MODEL_NOT_FOUND（不執行 `lockModel`）、Codex 429 帳號輪替容錯移轉
  （不執行 `markCodexScopeRateLimited`、不持久化 `rate_limited_until`、
  不清除工作階段親和性）、`persistCodexQuotaState`（不寫入配額狀態、
  不使快取失效）、`recordKeyHealthStatus`（不影響金鑰健康狀態輪替器）
- OAuth 重新整理 — 執行器基底中的主動重新整理
  （`base.ts` 的 `execute()`，不消耗重新整理權杖輪替）以及
  `chatCore` 中的反應式 401／403 路徑（不以 `expired` 狀態停用）
- `chat.ts` — 提供者斷路器與 5 分鐘配額快取
  （`markAccountExhaustedFrom429`）永不降級

所記錄的錯誤可讓被標記的帳號顯示在儀表板中，同時仍繼續提供流量服務。
請注意：探測記錄會儲存**原始**（未切割）的錯誤文字，不同於實際路徑的
`slice(0,100)` 截斷處理。

將全部測試用作維護工具的操作人員，可透過下列任一方式恢復歷史行為
（將探測視為實際生成）：

- `probeCanDisable` 設定（使用 `POST /api/settings` 並傳入
  `{"probeCanDisable": true}`，或直接編輯 `key_value` DB），或
- 功能旗標 **`PROBE_CAN_DISABLE=true`**（環境變數或 DB 覆寫；
  優先於該設定）。

失效安全機制：若旗標或設定查詢擲出例外，隔離會維持開啟。

## 原始檔案

| 關注事項               | 檔案                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| 訊號表 + 比對          | `open-sse/services/accountFallback.ts`                                                                        |
| 終止處理 / 持久化      | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| 自動停用範圍           | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| 內嵌分類               | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| 終止狀態復原排除       | `src/lib/quota/connectionRecovery.ts`                                                                         |
| 自訂關鍵字執行階段載入 | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| 設定 UI                | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
