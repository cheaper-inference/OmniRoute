# Resilience Guide (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute有三種不同但相關的彈性機制。每個都有不同的範圍和目的。調試路由行為時將它們分開。

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> 來源： [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **彈性切換的環境與儀表板優先權。**從環境— `QUOTA_PREFLIGHT_CUTOFF_ENABLED`、 `PROVIDER_COOLDOWN_ENABLED`、 `STREAM_RECOVERY_ENABLED`、 `STREAM_RECOVERY_MIDSTREAM_ENABLED`、 `STREAM_THROUGHPUT_WATCHDOG_ENABLED` —播種的選擇加入彈性切換僅提供 *default* （`DEFAULT_RESILIENCE_SETTINGS`、 `src/lib/resilience/settings.ts`）。 `resilienceSettings`中保留了一個布林值（儀表板→**設定→彈性**/ `PATCH /api/resilience`，儲存在`key_value`中）勝過 env 值：規範化（`toBoolean`， `src/lib/resilience/settings/normalize.ts`）在存在時保留儲存的布林值。在儀表板已儲存`false`部署上將這樣的環境變數設為`true`因此不會改變任何—翻轉切換**設定→彈性**（或清除儲存的欄位）。

## 1. 提供者熔斷機制

**範圍：**整個提供者（例如， `glm`、 `openai`、 `anthropic`）。

**目的：**停止向在upstream/service層級重複失敗的提供者發送流量。

**執行：**

- 核心類別： `src/shared/utils/circuitBreaker.ts`
- 接線： `src/sse/handlers/chatHelpers.ts`、 `src/sse/handlers/chat.ts`
- 狀態API: `GET /api/monitoring/health`
- 重置API: `POST /api/resilience/reset`
- 包裝： `open-sse/services/accountFallback.ts`
- DB表： `domain_circuit_breakers`

**國家：**

- `CLOSED` —允許正常流量
- `DEGRADED` —流量仍然允許，但正在追蹤增加的提供者故障；在足夠成功的情況下、在有效的連接測試中或在最後一種失敗類型的最長`OPEN`保持之後（其`cooldownByKind`值，否則`resetTimeout`、 × `maxBackoffMultiplier`，至少一次冷卻）後返回`CLOSED` ，而沒有新的失敗
- `OPEN` —提供者暫時被屏蔽；組合路由會跳過它
- `HALF_OPEN` —重置逾時已過；允許偵測請求

**可設定的預設值（`open-sse/config/constants.ts`，在儀表板→設定→彈性中公開）：**

| 班級    | 降級於  | 開放時間 | 重置超時 |
| ------- | ------- | -------- | -------- |
| OAuth   | 5次失敗 | 8次失敗  | 60年代   |
| API金鑰 | 7次失敗 | 12次失敗 | 30秒     |

`degradationThreshold`控制提供者何時進入`DEGRADED`; `failureThreshold`控制何時打開並被跳過。 `PROVIDER_PROFILES.local` （2次失敗/15秒）在`open-sse/config/constants.ts`中定義，但是**還沒接線**： `getProviderCategory()`僅傳回`oauth`或`apikey`，因此本機提供者使用OAuth或 API 金鑰設定檔。

**行程代碼：**僅提供者層級的狀態`[408, 500, 502, 503, 504]`。做NOT行程為帳戶級錯誤（大多數401/403/429 —屬於冷卻或鎖定）。

**惰性恢復：**當`OPEN`過期時， `getStatus()`、 `canExecute()`、 `getRetryAfterMs()`刷新狀態為`HALF_OPEN`。相同的讀取（以及下一次失敗）將陳舊的`DEGRADED`衰減回`CLOSED`。無需後台計時器。

---

### 選擇加入全球提供者冷卻（窗口門）

第四個，**選擇加入**層（`PROVIDER_COOLDOWN_ENABLED`，預設**離開**）在`open-sse/services/providerCooldownTracker.ts`中保留失敗提供者的交叉請求記憶體，並透過組合目標解析進行諮詢，以便連續的組合請求停止重新遍歷剛剛失敗的提供者。提供者層級的條目尊重`PROVIDER_PROFILES`視窗門：

| 輪廓  | (`providerFailureThreshold`) 之後的行程 | 裡面（`providerFailureWindowMs`） | 冷卻 (`providerCooldownMs`) |
| ----- | --------------------------------------: | --------------------------------: | --------------------------: |
| OAuth |                                    `10` |                           `15min` |                      `5min` |
| API鍵 |                                    `15` |                           `30min` |                     `10min` |

提供者低於閾值**不是**考慮冷卻；成功清除了視窗。連接級條目 (`provider:connectionId`) 保留指數`minRetryCooldownMs → maxRetryCooldownMs`退避。覆蓋： `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`。回歸守衛： `tests/unit/provider-cooldown-window-gate.test.ts`。

## 2. 連接冷卻

**範圍：**單一提供者connection/account/key.

**目的：**跳過一個壞密鑰，同時同一提供者的其他連線繼續提供服務。

**執行：**

- 標記不可用： `src/sse/services/auth.ts::markAccountUnavailable()`
- 選擇： `getProviderCredentials*`在同一文件中
- 冷卻時間計算： `open-sse/services/accountFallback.ts::checkFallbackError()`
- 設定： `src/lib/resilience/settings.ts`

**每個連接的欄位：**

- `rateLimitedUntil` —時間戳記直到冷卻時間結束
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` —指數退避計數器

**預設冷卻時間：**

- OAuth基礎：5s
- API 金鑰基礎：3s
- API-key 429：偏好上游`Retry-After`/reset headers/parseable重置文本
- 退避： `baseCooldownMs * 2 ** failureIndex`

**每個提供者的重試延遲。**提供者詳細資訊頁面有一個**重試延遲**選擇（自動，15 秒至 1 小時）。它保存`resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` （1–21600，到`PATCH /api/resilience`）。當速率限制錯誤不攜帶上游重試提示時，該值將替換提供者的縮放後退並將`backoffLevel`重設為 0 (`open-sse/services/rotationConfig.ts::overrideFor`)。速率限制錯誤的優先級，最高優先級：上游重試提示，然後是每個連接`providerSpecificData.rotationOverrides.rateLimitResetSeconds`，然後是每個提供者重試延遲，然後是 env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`，然後是縮放後的退避。自動刪除該欄位。它只影響速率限制原因，從不影響終端狀態。

**每個提供者的內部`Retry-After`上限。**可選的`resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` （整數，1–2592000， `PATCH /api/resilience`，預設為空）限制來自上游`Retry-After`標頭的NEW內部等待： `checkFallbackError()`中的connection/model冷卻時間、流式和非流式錯誤路徑 (`internalRetryAfterMs`) 讀取的內部等待、key-health 暫停時間和Codex旋轉時間。它解析為有效設定檔`retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`)。規則：

- 僅對儲存設定後建立的等待進行限制；已儲存的冷卻時間將在其原始時間到期。
- 設定上限後， `Retry-After`會被嚴格讀取：正整秒或未來的HTTP日期。 `60junk`、 `-1`、 `0`、 `1.5`和過期日期將被丟棄，並且有效的`X-RateLimit-Reset`仍然適用於其原始持續時間（永遠不會上限）。
- 明確的規則冷卻時間、每日（TPD）、每周和會話配額路徑、正文/`RetryInfo`提示和綜合網關重述均保留自己的截止日期。
- 在串流和非串流錯誤中，發送回客戶端的`Retry-After`不受此設定的限制，無論是否有值：它保持上游發送的狀態，僅受`CLIENT_RETRY_AFTER_MAX_SECONDS`影響。
- 沒有價值的提供者會準確地保留先前的行為。沒有功能標誌。

**防雷群守衛：**防止因過度延長冷卻時間或雙倍遞增`backoffLevel`而導致併發故障。

**並發限制 429 不會爬上退避階梯。**一個`429`的主體報告並發限制（「同時請求太多」、「並發限制」、「並行請求限制」、 GLM `并发数过高`）意味著該帳戶健康但繁忙。 `checkFallbackError()`返回原因`concurrency_limited`：現在故障轉移到下一個連接，冷卻此連接以獲得固定的`CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) 或上游重試提示，保持`backoffLevel`不變，並設定`skipProviderBreaker`。顯式配額主體仍獲勝，因此也符合配額模式的主體仍保留配額裁決。檢測： `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`；結論： `open-sse/services/accountFallback/concurrencyLimit429.ts`。 `classify429()` （斷路器的`FailureKind`）未更改，仍然讀取這些實體的`rate_limit` 。

**串流內容停滯不會讓帳戶冷卻。**當內容停頓看門狗 (`open-sse/utils/streamHandler.ts`) 放棄未及時發送模型輸出的流時， `markAccountUnavailable()`會記錄連接上的錯誤，但不設定冷卻時間：停頓屬於該請求，通常是一個尚未輸出的長時間推理回合。操作員可以選擇使用`resilienceSettings.streamStallCooldown.enabled` （預設`false`）重新加入。

**`p2c`帳戶選擇的選擇加入延遲訊號。**每次分派的嘗試都會在記憶體滾動視窗中記錄每個連接的首字節時間和結果（以及每個連接+模型）：15 分鐘內的最後 20 個樣本（`open-sse/services/connectionLatencyTracker.ts`，從`src/sse/handlers/chatHelpers.ts`中的`safeLogEvents()`記錄）。當`resilienceSettings.p2cLatency.weight`高於`0` （範圍0-20，預設`0` =關閉）時， `src/sse/services/auth.ts`中的`compareP2CConnections()`加起來為該對中每個候選的`weight`點。其中一半來自延遲與較快候選者的比率（慢者的兩倍佔全部一半），一半來自滾動錯誤率。該條款僅在兩位候選人都擁有至少 3 個樣本時適用，因此新帳戶不會受到處罰，並且其上限低於配額凍結和配額用盡的處罰。它沒有添加自己的電路：失敗的帳戶仍然由冷卻、鎖定和斷路器層處理。使用`PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`設定它。

**推理框架重新啟動內容停滯預算。**推理模型可以在第一個可見標記之前思考幾分鐘： Claude流式傳輸`thinking_delta`幀，其思考文本可能為空，而回應API流式傳輸一個又一個推理項。 `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) 識別這些幀，並且看門狗在每一幀上重新啟動其預算，而不是取消回合。它們仍然不是模型輸出，因此僅以推理結束的回合仍被報告為空，而停止推理且僅發送心跳的回合仍會使看門狗跳閘。

Kiro的具有非空簽章的二進位`reasoningContentEvent`幀透過致動器將推理活動保留為空`reasoning_content`增量。簽名不會被轉發。元資料、不完整的框架和空簽章不會重新啟動內容預算；獨立的活動流逾時和客戶端取消仍然適用（`open-sse/executors/kiro/reasoning.ts`）。

**終端狀態（NOT冷卻時間）：**

- `banned` —由禁止關鍵字/帳號禁止偵測設定（請參閱[BAN_DETECTION](../security/BAN_DETECTION.md) ）。上游每個請求拒絕（`request_rejected`，例如Anthropic OAuth 403「不允許請求」）從不設定它：它們按連接和模型進行計數，並以`REQUEST_REJECTED_MAX_COOLDOWN_MS` （1 小時）為上限的不斷增長的冷卻時間使該模型停止旋轉，或者在沒有已知模型時冷卻連接— `open-sse/services/requestRejectedStreak.ts`
- `expired` （在有界重試— `EXPIRED_RETRY_MAX = 3`和指數退避—後轉換到終端，因此瞬態OAuth錯誤可以在帳戶永久停用之前自我修復）
- `credits_exhausted`

這些持續存在，直到憑證變更或操作員重置它們為止。不要用瞬態冷卻狀態覆蓋最終狀態。

**惰性恢復：**當`rateLimitedUntil`過去時，連接再次變得合格。成功使用後， `clearAccountError()`會清除所有錯誤欄位。

### Claude OAuth使用牆：低優先權通道+會話限制重置

**範圍：**一個Claude訂閱 (OAuth) 連線。這兩個功能都是**每個連接選擇加入**（編輯`providerSpecificData`中的連接→ Claude部分→ `lowPriorityMode` / `autoLimitReset` ，兩者預設為關閉）並鏡像Claude Code 的`/low-priority`和`/limit-reset`命令（從Claude Code 2.1.263 捕獲的電匯合約）。

**執行：**

- 狀態機+回應分類： `open-sse/services/claudeLowPriority.ts`
- 重置status/claim客戶端： `open-sse/services/claudeLimitReset.ts`
- 執行器hook（頭注入+同帳號重試）： `open-sse/executors/base.ts::execute()`
- 選擇加入持久性： `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**扳機：** 5 小時使用牆— a `429` ，其標頭帶有`anthropic-ratelimit-unified-status: rejected` ，當帳戶符合條件時，帶有`anthropic-ratelimit-unified-slow-offer: treatment`。在第一牆429之前沒有發送任何內容；沒有統一標頭的突發 429 會經歷正常的冷卻路徑。

**低優先車道**（`lowPriorityMode`）：

- 在牆上 429 執行者接受報價並立即重試**相同的**`anthropic-usage-limit: slow`帳戶；該通道保持活動狀態，直到宣布`anthropic-ratelimit-unified-reset` （+ 60s 寬限期）並且該視窗中的每個請求都帶有標頭。攔截到的 429 永遠不會到達`handleChatCore`，因此連接是**不是**放入冷卻時間並且不會被旋轉走。
- `anthropic-ratelimit-unified-slow-status`稍後回應： `active` / `not_needed`保持車道； `slot_busy` (429) 或`529`等待伺服器的`anthropic-ratelimit-unified-slow-retry-after` （預設 20 秒，限制 5–600 秒， ± 30% 抖動）並重試，以`anthropic-ratelimit-unified-slow-max-wait` （預設為 20 分鐘，限制 1 分鐘–6 小時）並重試，以— （預設為 20 分鐘，限制 1 分鐘–6 小時）並重試，重新qi 10 分鐘。等待也受到請求自身上游啟動超時（`resolveFetchStartTimeout`，預設為 10 分鐘）減去 5 秒餘量的剩餘部分的限制：如果沒有該上限，20 分鐘的預設最大等待時間將超過請求，並且睡眠將在等待中中止，出現`TimeoutError`而不是優雅的`max_wait` end +冷靜。
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`，5小時窗口翻轉，或`ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` （在任何狀態下都以`extra_usage`結束，因為付費超額現在覆蓋了牆）結束車道；然後回應流向正常的冷卻路徑。 `budget_exhausted`會被記住，直到宣布預算重置（≤ 8 天）。
- 牆檢查在執行器自己的 400 次驅動的內部嘗試重試（上下文編輯、 thinking/effort箝位、參數自動學習）之後運行，因此僅在其中一次重試中出現的牆 429 仍然會被攔截，而不是到達冷卻路徑。
- 每個連線的狀態都在記憶體中（重新啟動需要額外花費一面牆 429 來重新接受）。

**會話限制重置**（`autoLimitReset`，在兩者都打開時在車道之前嘗試過）：

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide`區塊；當`arm: "reset"`和`available: true`、 `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits`和`{ "program": "juniper_tide" }` （來自`providerSpecificData.organizationUUID`組織UUID ，引導回退）。
- `result: reset|not_limited` →全速重試請求（無慢速標頭）。 `already_used` / `not_offered` memoise `next_available_at` （預設一週）；任何失敗都會後退 15 分鐘。重置每週一次，並且仍計入每週限制。

回歸守衛： `tests/unit/claude-low-priority-mode.test.ts`、 `tests/unit/claude-limit-reset.test.ts`、 `tests/unit/claude-low-priority-executor.test.ts`。

### 自動應用儲存重置

**範圍：** Codex和Claude訂閱 (OAuth) 連線。**選擇加入**： `bankedResetAutoApply`設定已關閉並預設為`dry-run`模式（設定→ AI →自動套用分組重設）。

**目的：**當帳戶達到使用限制時，銀行支出會自行重置，而不是等待操作員在提供者限制頁面上按「兌換」。

| 信用類型（`creditTypes`） | 贖回的是什麼                   | 它運行在哪裡                           |
| ------------------------- | ------------------------------ | -------------------------------------- |
| `codexCredits`            | Codex重置積分                  | 後台作業，每 60 秒                     |
| `claudeCredits`           | Claude銀行補助（`GRANT`學分）  | 後台作業，每 60 秒                     |
| `claudeSessionReset`      | Claude每週會話限制重置（上圖） | 請求路徑，透過與每個帳戶切換相同的策略 |

**執行：**

- 純粹決策（一條規則集適用於兩條路徑）： `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- 後台作業： `src/lib/services/bankedResetAutoApply.ts` （在`src/instrumentation-node.ts`中啟動）
- Claude請求路徑門： `src/lib/usage/claudeSessionResetPolicy.ts`，透過`setClaudeLimitResetPolicy()`在`open-sse/services/claudeLimitReset.ts`中註冊
- 歷史、上限和 webhook： `src/lib/usage/bankedResetAudit.ts`
- 歷史API： `GET /api/settings/banked-reset-auto/history?limit=50` （管理授權）

**決策順序**（第一個失敗規則是記錄的原因）：

1. 功能關閉、信用類型關閉或帳戶超出範圍（`accountScope` `all` / `selected`加上每個帳戶的`connections`對應）。
2. 在可選的UTC時間表之外（`startHourUtc` > `endHourUtc`跨越午夜）。
3. 過去 24 小時內的上限：任兩次兌換之間的`maxPerAccountPerDay` (1)、 `maxPerDay` (3) 和`minSpacingMinutes` (30)。
4. 觸發器：受圍牆的`session`或`weekly`視窗（從`getQuotaWindowStatus().reachedThreshold`讀取，而不是`isAccountQuotaExhausted()`，後者僅報告每個視窗花費的帳戶），或至少使用`expiringCreditMinUsedPercent` (50) 的帳戶在`expiringCreditHours` (24) 內到期的信用。
5. 自然重置守衛：當`sessionResetGuardMinutes` (90) 內的圍牆 5 小時窗口重置或`weeklyResetGuardHours` (12) 內的圍牆每週窗口重置時跳過。
6. 每週下限：每週剩餘時間低於`weeklyFloorPercent` (10) 時，跳過 5 小時重置。
7. `last-resort`模式：當同一提供者的另一個範圍內帳戶在兩個視窗中至少保留`poolHeadroomPercent` (10) 時跳過。到期信用觸發器繞過了這個。
8. `dry-run`記錄了一行並且沒有贖回任何東西； `last-resort`和`eager`兌換。

遺失配額資料永遠無法解鎖兌換：未知的重置時間或每週使用量跳過。

**Claude會話重置：**關閉該功能或關閉`claudeSessionReset`後，每個帳戶的`autoLimitReset`切換將按照以前的方式進行決定。啟用兩者後，此功能將取代每個帳戶的切換：範圍內的帳戶僅在策略允許時才可以提出索賠，並且在`dry-run`模式下不會提出索賠。

**安全：**該作業每次蜱最多兌換一個積分，在列出積分之前決定（跳過的帳戶永遠不會列出），使用冪等性密鑰`auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`，並在列出或兌換失敗後將帳戶退回 1 小時。每個兌換、失敗和試運行決策都會寫入`audit_log` （`action: "bankedReset.redeem"`，無代幣或信用 ID）；上限是從這些行中計算的，因此它們在重新啟動後仍然存在。成功兌換也會觸發`provider.reset_redeemed` webhook。

回歸守衛： `tests/unit/banked-reset-policy.test.ts`、 `tests/unit/banked-reset-auto-apply.test.ts`、 `tests/unit/claude-limit-reset-policy-gate.test.ts`、 `tests/unit/banked-reset-history-route.test.ts`。

### 會話關聯性 (#7274)

**範圍：**一個客戶端會話（`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session`標頭）固定到一個連接，用於**任何**提供者。

**目的：**跨請求將多輪代理（Claude代碼、輔助程序、自訂代理）保留在同一帳戶上，從而減少跨帳戶上下文遺失以及對具有每個帳戶會話狀態的提供者重複冷啟動 429。

**執行：**

- TTL解析度： `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- 引腳selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- 標頭提取（通用，任何提供者）： `src/sse/services/auth.ts::extractSessionAffinityKey()`
- 持久化引腳表： `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- 設定： `sessionAffinityTtlMs` （全域TTL以毫秒為單位， `0`停用） — `src/lib/db/settings.ts`。透過遷移`124_generic_session_affinity_ttl.sql`從 Codex-only `codexSessionAffinityTtlMs`重命名，它將繼承任何先前配置的Codex TTL作為新的預設值。

在#7274之前， `resolveSessionAffinityTtlMs()`對於除`codex`之外的每個提供者都硬綁定到`0` ，因此TTL設定（和會話標頭）在其他任何地方都沒有效果，即使固定機制和標頭提取已經與提供者無關。此修復程式取消了提前返回的功能； TTL現在統一適用於在`0`之上全域設定的每個提供者。

三個會話親和性標頭永遠不會轉發到上游—執行器從頭開始建立自己的上游標頭，而不是傳遞客戶端標頭，因此這僅保留內部相關 ID。

### 獨佔託管會話連線租用

**範圍：**一個主動管理的HTTP client/session擁有 1 個合格的OmniRoute連線。

**目的：**為需要跨請求的硬路由圍籬的用戶端提供持久的獨佔連線所有權。這與會話親和力不同，會話親和力是一種軟連續性偏好：獨佔租約在SQLite中保留生命週期狀態，強制全域活動所有者和活動連接唯一性，並在提供者分派之前拒絕陳舊的生成。

此功能是根據API密鑰選擇加入的。託管金鑰必須具有`lease:exclusive`範圍和顯式非空`allowedConnections`清單。任何HTTP客戶端都可以使用生命週期端點；不需要客戶端名稱、使用者代理、提供者、 OAuth方法或模型。租約擁有一個連接，而不是一個模型，因此模型變更會保留綁定，而連接通常仍然合格。正常模型、配額、運行狀況、冷卻時間和許可名單規則仍然具有權威性，並且可能會將同一代過渡到另一個免費的合格連接。

生命週期是`POST /api/v1/session-leases`和JSON操作`acquire`、 `renew`和`release`。託管推理請求提供不透明的`X-OmniRoute-Lease-Owner`值和精確的`X-OmniRoute-Lease-Generation`。擁有者使用`vlo_`後跟 43 個 base64url 字元；僅儲存其SHA-256雜湊值。每個最終調度柵欄也綁定經過驗證的API金鑰ID和活動連接ID。租約控制標頭已從日誌、保留的請求快照和上游執行程序標頭中刪除。

如果普通路由具有合格的託管候選，但每個空閒候選都被外部活動租約佔用， OmniRoute返回HTTP `429`、租約容量不可用代碼、等待容量狀態以及從最早相關到期派生的有界`Retry-After` 。普通空資格不是租約爭用，並且保留其現有的路由錯誤語意。

相關機制保持獨立：

- OAuth會話佔用率是OAuth帳戶的程序本機軟體分配。
- 帳戶信號量授予請求並發許可並在請求完成時結束。
- 獨佔託管會話租賃是具有代圍欄的持久生命週期所有權。

---

## 3. 模型鎖定

**範圍：** provider + connection + model 三元組。

**依狀態決定範圍：**失敗狀態決定鎖定寫入哪個金鑰
（`open-sse/services/accountFallback/exactModelLock.ts` 中的
`resolveLockoutScope()`）：

- `429` / `403` / `402` — 配額或權限訊號 — 鎖定**配額系列**：
  對 codex 而言，是整個 `codex` / `spark` 範圍（該連線的所有
  `gpt-5*` 模型）；對其他 provider，則使用
  `getQuotaScopedModelForProvider()`。
- `404` 鎖定基礎模型（`getModelLockKey()` 會縮小 `not_found` 的範圍）。
- 任何其他狀態 — `5xx` 傳輸／伺服器失敗，以及 OmniRoute 在品質驗證中自行
  合成的 `502` — 僅鎖定**確切的** provider/connection/model 三元組。某個模型的
  串流異常不能代表帳戶的配額；在此規則之前，`codex/gpt-5.6-luna` 的一次空
  回應就會讓該連線的所有 `gpt-5*` 模型在 2–30 分鐘內（逐步延長）停止
  路由，而其配額完全不受影響。
- 呼叫端明確指定的 `scope` 選項永遠優先（Antigravity 傳入 `"exact"`）。

**目的：**避免只因單一模型無法使用或受配額限制，就停用整個連線。

**範例：**

- 回傳 429 的模型級配額 provider
- 對某個缺少的模型回傳 404 的本機 provider
- Provider 特定的模式／模型權限失敗（例如 Grok 模式）

**實作：**`open-sse/services/accountFallback.ts` — `lockModel()`、`clearModelLock()`、`getAllModelLockouts()`。

### 模型冷卻時間儀表板（v3.8.0）

UI：設定 → 模型冷卻時間（`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`）

列出作用中的鎖定項目，包括：provider、connection、model、reason、expiresAt。操作人員可以從卡片中手動重新啟用模型。

**REST API：**

- `GET /api/resilience/model-cooldowns` — 列出作用中的鎖定項目
- `DELETE /api/resilience/model-cooldowns` — 手動重新啟用。Body：`{provider, connection, model}`。驗證：management。

### 冷卻時間管理員

UI：監控 → 冷卻時間管理員（`src/app/(dashboard)/dashboard/resilience/cooldowns/`）。

為每個因暫時性原因而停止路由的連線提供單一頁面，無需逐一開啟各 provider 頁面。此頁面列出連線冷卻時間、模型鎖定項目與終止狀態，並可針對單一連線、選取的連線，或某個 provider 的所有連線清除這些狀態；同時也能編輯最常調整的冷卻規則：`streamStallCooldown.enabled` 以及 OAuth／API-key 的 `connectionCooldown` 基礎冷卻時間與最大退避步數（透過 `PATCH /api/resilience` 儲存）。終止狀態（`banned`、`expired`、`credits_exhausted`）會列出，但絕不會在此處清除。

同一頁上的**錯誤冷卻規則**卡片會透過 `PATCH /api/settings` 編輯操作人員錯誤規則（`settings.providerErrorRules`）與各 provider 的全域預設值（`settings.providerErrorDefaults`）— 關於其比對方式，請參閱 §7 的「操作人員宣告的規則」。持續時間可選擇預設值（無明確冷卻時間）、30 分鐘、1 小時、5 小時、24 小時，或自訂 1 至 43,200 分鐘（30 天）。

**REST API**（`src/lib/resilience/cooldownManager.ts`，驗證：management）：

- `GET /api/resilience/cooldowns[?provider=]` — 列出連線狀態、剩餘冷卻時間、退避等級、上次錯誤類型與模型鎖定項目（不含憑證）
- `POST /api/resilience/cooldowns` — Body `{connectionIds: string[]}` 或 `{all: true, provider?}`；回傳 `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### 鎖定設定 UI + 成功衰減復原（v3.8.23）

模型鎖定已從永遠啟用的硬編碼行為，改為完全可設定、選擇性啟用的功能，並具備獨立的設定卡片與自動修復復原路徑。

**設定卡片：**設定 → 模型鎖定
（`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`）。
這與上方僅供讀取的 `ModelCooldownsCard` **不同**（該卡片只會
_列出_作用中的鎖定項目）— 新卡片用來_設定參數_。預設值位於
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
（`src/lib/resilience/modelLockoutSettings.ts`）：

| 設定                    | 預設值                           | 說明                                   |
| ----------------------- | -------------------------------- | -------------------------------------- |
| `enabled`               | `false`                          | 主開關 — 模型鎖定**預設為關閉**。      |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | 計為模型範圍失敗的上游狀態。           |
| `baseCooldownMs`        | `120_000`（120 秒）              | 第一次失敗時的初始鎖定持續時間。       |
| `maxCooldownMs`         | `1_800_000`（30 分鐘）           | 逐步延長的冷卻時間上限。               |
| `maxBackoffSteps`       | `10`                             | 指數退避延長的最大步數。               |
| `useExponentialBackoff` | `true`                           | 重複失敗時是否以指數方式延長冷卻時間。 |

設定會透過一般設定儲存區保存，並透過復原能力設定結構描述進行驗證；該卡片會限制
`baseCooldownMs`／`maxCooldownMs`（其中 `maxCooldownMs ≥ baseCooldownMs`）及
`maxBackoffSteps` 的範圍。

**成功衰減復原：**復原**不只是**等待計時器到期。健康的
回應會逐步降低模型的失敗計數，因此已在期間中復原的模型會停止
延長冷卻（並在計時器到期前解除鎖定）。在成功的組合目標上，
`open-sse/services/combo.ts` 會呼叫 `decayModelFailureCount()`
（`open-sse/services/accountFallback.ts`），將儲存的
`failureCount` **減半**（`Math.floor(failureCount / 2)`）；當其降至 `0` 時，鎖定項目會完全刪除。對應的
`recordModelLockoutFailure()` 會在延長期間內發生失敗時遞增計數（並延長冷卻時間）。這項成功衰減機制是在單純計時器到期之外的額外復原方式 —
任一路徑都能重新啟用模型。

**狀態：** 鎖定狀態保留在**記憶體中**（每個程序中，以 `provider:connectionId:model` 為鍵的
`ModelLockoutEntry` `Map`，精確範圍鎖定則使用
`provider:connectionId:exact:model`），不會持久化至
DB — 重新啟動後即會遺失。_設定_會持久化；作用中的鎖定_狀態_則是暫時性的。

---

## 4. 配額共享並發控制 (v3.8.36)

訂閱帳戶（GLM、 MiniMax等）通常只接受~ 1-3 個並發請求；超過會觸發 429 秒和冷卻時間。這是嚴重的**配額份額**(`qtSd/…`) 組合，其中多個API金鑰共用一個上游帳戶。三層保護共享帳戶不被淹沒。

### 每個連接的並發上限 (`max_concurrent`)

每個提供者連接都可以宣告一個`max_concurrent`上限（`provider_connections.max_concurrent`，在連接模式 / API / DB中設定）。將其留空，沒有限制。這是驅動—下面的序列化層的單一旋鈕，將其設定為帳戶的實際並發性（例如GLM ~ 1、 MiniMax ~ 2）。

### 每個模型的同時上限 (`modelConcurrency`)

連接還可以在其`rateLimitOverrides`映射中聲明精確的每個模型並發上限：

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

在連接模式中設定它（**速率限制覆蓋→每個模型的並發上限**，每行一個`model=cap` ）或通過具有相同JSON形狀的`PATCH /api/providers/[id]` 。關鍵語意：

- **連接範圍與特定模型：** `maxConcurrent`仍然是共享連接範圍的上限。當兩者都適用時，兩個門都在同一個複合門（`global → provider → account → model`）中以原子方式獲取；有效行為是更嚴格的適用限制。
- **精確的型號-密鑰匹配：**關鍵是路由解析—之後傳遞給執行器的模型字串，通常是裸露的上游模型 id (`glm-5`)，而不是客戶端`provider/model`別名 (`zai/glm-5`與`glm-5`不符)。值是正整數並發請求上限。
- **本地排隊，沒有發現：**多餘的請求使用現有的queue/timeout語意在本地排隊（輸入`SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`准入錯誤）。 OmniRoute不會發現或推斷上游策略—它強制執行操作員配置的確切上限。飽和的模型門永遠不會禁用提供者，也永遠不會造成永久的模型鎖定；上游429/cooldown/fallback行為仍然是錯誤後備。
- **每個連線、每個進程範圍：** caps 是針對每個資料庫連接的，並保存在記憶體中，因此重複使用相同上游API金鑰的兩個連接不會相互協調。
- **未配置意味著未更改：**省略地圖（或將儀表板欄位留空）不會新增模型閘。不聲明任何通用提供者限制的範例配置：

```text
glm-5=1
glm-4.7=3
```

### 配額共享請求序列化

當配額共享調度針對聲明正`max_concurrent`連接時，對該連接的並發請求**帳戶**透過每個連接信號量（鍵`qsconn:<connectionId>`）進行序列化：多餘的請求**在隊列中等待**而不是淹沒帳戶。這是**故障開放**—飽和佇列或逾時在沒有插槽的情況下繼續進行，而不是拒絕可分派請求。切換進入**設定→彈性→每個連接的配額共享並發數**（`resilienceSettings.quotaShareConcurrencyLimit.enabled`，預設開啟）。如果沒有`max_concurrent`上限，行為不會改變。

> 配額共享路由門（`selectQuotaShareTarget`、 DRR + P2C）本身是故障開放的，並且僅_deprioritize_具有單連接池的 at-cap 連接—它無法硬限制，因此該信號量實際上包含洪水。

### 組合冷卻感知重試

對於每個組合策略（啟用時），將具體化 429 進行SHORT短暫冷卻的請求會等待其結束並重新分派，而不是返回 429 —這涵蓋了多模型組合上的 Gemini 級TPM/RPM視窗（~ 60 秒後重試），例如 2 模型組合的兩個目標都達到了每個模型的目標速率。以`comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) 為界**設定→彈性**。它從不等待`quota_exhausted` （鎖定到午夜）或auth/not-found原因。設定`comboTimeoutMs`後，無法在截止日期之前完成的等待不會開始 (#18998)：組合立即用其終端回應而不是`COMBO_TIMEOUT` 504 進行應答。

組合可以使用`config.comboCooldownWaitEnabled: false`選擇退出。只有文字`false`會停用這些共享組合等待（調度後冷卻和調度前circuit-open/model-lock等待）及其等待預算逾時下限擴展。缺失或`true`保留全域策略； `true`無法啟用全域停用等待。明確的`targetTimeoutMs`仍然獲勝。此選擇退出不會變更單獨的本機 Codex 轉針預調度等待。

相同的門涵蓋了預調度情況（#16319）：當組合的每個目標在進行任何嘗試之前被跳過時，因為其模型處於短暫的瞬時鎖定狀態，零嘗試路徑會在相同的上限下等待鎖定並重新調度，而不是回答無提示的`503 ALL_TARGETS_SKIPPED`。當不允許等待時（上限、嘗試或預算耗盡、或功能關閉），終端回應從最早的瞬時鎖到期開始升級為攜帶`retry_after` / `reset_at`的`429 rate_limit_error` ；配額、身份驗證和未找到鎖定保留無提示 503。

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. 請求佇列准入控制(v3.8.49 · issue #6593)

**範圍**:本機的每個「提供者+連線」速率限制佇列(`open-sse/services/rateLimitManager.ts`,由 Bottleneck 支撐),位於上述三個機制的下一層。

**`maxWaitMs` 限制佇列等待;`executionMaxWaitMs` 限制執行。** 兩者是刻意分開的,彼此互不回饋給對方。

`resilienceSettings.requestQueue.maxWaitMs` 是**佇列等待預算**:它涵蓋等待提供者槽位以及隨後處於 QUEUED 狀態的時間,其計時器在工作離開 QUEUED 並開始執行的那一刻即被清除(`rateLimitManager.ts`,`wrappedFn`)。超過此預算的請求永遠不會到達上游。預設為 30000ms,由 `src/lib/resilience/settings.ts` 中的 `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` 提供,並由 `tests/unit/ratelimit-admission-control-6593.test.ts` 鎖定,因此變更該值會讓該測試變紅,而不會讓本段悄悄過時。

`resilienceSettings.requestQueue.executionMaxWaitMs` 是 Bottleneck 所接收的工作 `expiration`,其計時器僅在派送後才啟動。它是為本身沒有上游逾時的執行器所設的後備保護,且當執行器自己的 fetch 起始逾時更長時,它會被提高到該值,因此不會截斷健康的傳輸中回應。預設為 600000ms(10 分鐘)。

將佇列預算餵給 `expiration`,正是過去會在傳輸中途殺死非增量式閘道的原因——它們在收到第一個位元組之前,合法地執行長達數分鐘——這也是為什麼 expiration 會以 `code: "RATE_LIMIT_EXECUTION_TIMEOUT"`(HTTP 504)呈現,而佇列預算則帶有佇列逾時代碼。可透過 `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS`(環境變數)或儀表板(**設定 → 韌性**)覆寫任一者。兩者在正規化時都會被夾限在 1ms–24h 之間。

**兩者的優先順序:**環境變數僅提供_預設值_。持久化在 `resilienceSettings.requestQueue` 中的值(儀表板 / API patch,儲存於 `key_value`)優先於它,而每個連線的 `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` 又優先於前者。因此,在已有持久化值的部署上設定環境變數不會改變任何事——請改為清除或更新持久化的設定。

佇列停留時間由 `maxWaitMs` 限制;下方的 `maxQueueDepth` 則限制同時可有多少呼叫者排入佇列。

**回應內文聲明的重試:配速與鎖定。** 429 回應內文可以自行指定等待時間(Gemini 的 `RetryInfo.retryDelay`、"retry after Ns" 文字),由 `updateFromResponseBody` 讀取。符合連線 `maxWaitMs` 的等待時間屬於配速(pacing):限制器會在該段時間內耗盡其儲量,待其重新填充時,佇列中的呼叫便會派送。比 `maxWaitMs` 更長的等待時間並非佇列能坐等的——Gemini 對已用盡的每日配額會回以 `retryDelay: "86399s"`。重建後 429 上所轉發的 `Retry-After`(#16528)已使備援引擎在該時間窗內鎖定模型,但若同時為此暫停限制器,仍會讓任何提早到達金鑰的呼叫(例如在韌性重置之後)停滯整整 `maxWaitMs`。當此類等待來自有類型的 Google `RetryInfo` 詳細資訊(`google_rpc_retry_info` 來源),且金鑰的限制器已限定於模型範圍(見 `getLimiterKey`)時,429 會改為在該連線上成為模型鎖定(`open-sse/services/rateLimitManager/bodyRetryPause.ts` 中的 `lockModelForLongBodyRetry`,上限 24 小時),而限制器保持不暫停。帳號選擇會透過 `isModelLocked()` 在該鎖定上跳過,針對綁定到該連線之目標的 combo 派送前閘門亦然。在 antigravity 上,其限制器是按配額家族劃分的,鎖定落在確切模型上,如同其其他配額鎖定。當別名將客戶端請求的名稱解析到該模型時,該名稱也會被鎖定,因為這些檢查使用的是請求的名稱;它是精確鎖定的(`lockExactModel`),因此跨越 antigravity 配額家族或 codex 範圍的別名永遠不會鎖定自身。純文字提示、無類型的 `retryDelay`,或整個連線共用的限制器,則保留暫停行為。當 429 路徑剛重建的限制器確實暫停時,剩餘佇列時間早於暫停結束的呼叫者會立即以佇列逾時代碼被拒絕(`checkLimiterPause`),而非等待那段時間耗盡;記錄的結束時間錨定在限制器建立之前——即 Bottleneck 啟動其刷新時鐘之處——之後對儲量的任何變更都會忘記它。由 `tests/unit/rate-limit-long-body-retry-lockout.test.ts` 與 `tests/unit/rate-limit-body-retry-pause.test.ts` 涵蓋。

**`maxQueueDepth` — 選擇加入的准入上限(新)。** `resilienceSettings.requestQueue.maxQueueDepth` 限制單一「提供者+連線」同時可有多少請求處於佇列中(尚未派送)。當佇列已持有 `maxQueueDepth` 個請求時,新請求會在到達 `limiter.schedule()` **之前**就以帶類型的 `code: "RATE_LIMIT_QUEUE_FULL"` 錯誤被快速拒絕——因此拒絕成本低廉,且發生在該請求的任何下游 prompt 壓縮 / 翻譯工作之前。預設 `0` = 停用,保留現有的無界佇列行為;範圍 0–100000。可透過 `RATE_LIMIT_MAX_QUEUE_DEPTH`(環境變數)或 `resilienceSettings.requestQueue.maxQueueDepth`(儀表板 / API patch)覆寫。

准入檢查本身是一個純函式(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`),因此無需真實的 Bottleneck 限制器即可進行單元測試。

> 建立 #6593 的那份 RFC 同時也提出了一個 `bypassCompressionOnRateLimit`
> 旗標。此儲存庫的 `open-sse/services/compression/` 管線是針對外送 LLM 請求的
> 提示詞/上下文壓縮（`chatCore.ts`，大約在 `resolveCompressionSettings`/`selectCompressionStrategy` 區塊附近），
> 而不是針對合成的 429 回應主體進行 HTTP 回應壓縮——因此沒有與字面上的 bypass 旗標相對應的程式碼路徑。
> 該提示詞壓縮步驟目前也在請求管線中於 `withRateLimit()` _之前_執行，
> 因此要重新排序以便在佇列已滿的拒絕情況下跳過它，是一個超出此議題範圍的獨立且更大的變更；
> 此處刻意**未**實作，若節省 CPU 的效益值得承擔重新排序的風險，則留待後續處理。

### 速率限制自動啟用安全網與連線保護（`rateLimitProtection`）

**自動啟用安全網**（`resilienceSettings.requestQueue.autoEnableApiKeyProviders`，預設 `true`）：
預設情況下，OmniRoute 會自動為所有使用中的 API 金鑰提供者連線（`getProviderCategory(provider) === "apikey"`）啟用速率限制佇列保護。這可確保送往對速率敏感的上游 API 金鑰的傳入請求會透過 Bottleneck 排隊並節流，而不是突發湧入上游而產生 429 錯誤。此安全網可透過 `RATE_LIMIT_AUTO_ENABLE` 環境變數覆寫（`false`/`0`/`off` 為停用，`true`/`1`/`on` 為強制啟用），其優先順序高於已持久化的儀表板設定（**設定 → 韌性** / `PATCH /api/resilience`）。

**各連線 `rateLimitProtection` 的語意：**
各連線的速率限制保護是透過提供者連線上的 `rateLimitProtection` 布林欄位追蹤（在 SQLite 中持久化為 `rate_limit_protection`）：

- **明確開啟（`rateLimitProtection === true`）**：無論提供者類別為何，或自動啟用安全網是否開啟，皆會明確為此連線啟用速率限制保護。
- **明確關閉（`rateLimitProtection === false`）**：停用明確保護，但**不會**讓使用中的 API 金鑰連線退出全域自動啟用安全網。在 `reconcileEnabledConnections`（`open-sse/services/rateLimitManager.ts`）中，`false` 與 `undefined` 是等價的：只有 `rateLimitProtection === true` 會被視為明確覆寫。若 `rateLimitProtection` 為 `false`（或未設定），使用中的 API 金鑰連線仍符合自動啟用條件，並持續受到速率限制保護。
- **無各連線退出機制**：在保持其他連線的自動啟用功能運作的情況下，操作者目前無法表達「這個單一使用中的 API 金鑰連線必須在沒有速率限制佇列保護的情況下執行」。若要完全讓 API 金鑰連線在沒有速率限制佇列的情況下執行，必須全域關閉安全網（`RATE_LIMIT_AUTO_ENABLE=false` 或 `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`）。

**支援的寫入路徑：**

- **`POST /api/rate-limits`**：用於切換連線 `rateLimitProtection` 的受支援管理寫入路徑（`{ connectionId: string, enabled: boolean }`）。以 `enabled: true` 呼叫會開啟明確保護；以 `enabled: false` 呼叫會移除明確保護（不過若自動啟用已開啟，使用中的 API 金鑰連線仍受全域安全網涵蓋）。
- **`PUT /api/providers/[id]`**：刻意**不**接受或翻轉 `rateLimitProtection`（#11278）。透過 `PUT /api/providers/[id]` 更新提供者連線中繼資料，永遠不會改變已持久化的速率限制保護狀態。

---

## 6. 慢流吞吐量看門狗 (#9709)

可選的`resilienceSettings.streamRecovery.throughputWatchdog`防護偵測到仍在發送區塊但產生低於配置的有用輸出速率的輔助輸出的上游。它故意與空閒超時不同：心跳和元資料都不會重置計時器，也不計為進度。它也與硬嘗試截止日期（#9153）不同，無論輸出品質如何，它仍然是絕對的安全上限。

看門狗需要一段預熱期，然後是一個完整的滾動窗口，然後才能中止。它計算聊天完成和回應API輸出事件（保守的UTF-8位元組代理）的文字增量，忽略僅使用事件和空事件，並在工具呼叫或推理事件正在進行時暫停判斷。預設情況下它是停用的，可以透過`STREAM_THROUGHPUT_WATCHDOG_ENABLED=true`啟用（此 env 值僅種子預設—已儲存的`resilienceSettings.streamRecovery.throughputWatchdog.enabled`布林值獲勝；請參閱本指南頂部的 env-vs-dashboard 優先註解）；視窗、預熱、最小速率和最小可測量輸出受到正常彈性設定歸一化層的限制。

啟用後，看門狗中止僅應用於活動的上游嘗試。在任何用戶端可見位元組之前，現有的相同帳戶早期復原路徑可能會重新開始嘗試。提交後，串流不會盲目重播；只有現有的安全中游延續合約才可以拼接後綴。最終確定仍然是單次的，因此使用情況統計和信號量釋放不會重複。

---

## 7. 上游狀態重述（錯誤陳述的配額錯誤）

**範圍：** 一個以錯誤 HTTP 狀態回報暫時配額耗盡的上游閘道。

**目的：** 在分類之前更正誤導性的狀態，讓下游取用者（fallback 引擎、組合彙總、面向用戶端的回應）看見失敗的真正可重試性質。

部分閘道會以不可重試的 HTTP 狀態表示暫時配額耗盡。`agentrouter.org` 會回傳 `403`（有時為 `400`），並附帶中文本文（`用户额度不足` / `额度不足`），而不是標準的 `429`。Claude
Code 等用戶端會將 `403` 視為永久錯誤並中止工作階段；若不加以更正，
fallback 引擎會將其分類為 `AUTH_ERROR`，而不是配額事件。

**實作：**

- 登錄表 + 比對器：`open-sse/config/upstreamStatusRestatement.ts` — 每個提供者各自擁有規則清單（`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`），透過 `applyStatusRestatement()` 進行比對。
- 呼叫位置：`open-sse/handlers/chatCore.ts` 中的 `providerFailure:` 區塊
  （約第 3654 行），緊接在 `parseUpstreamError()` 解析出帶有錯誤 HTTP 狀態的上游回應（`!providerResponse.ok`）之後，且在任何分類執行之前，因此每個下游取用者都能看見更正後的狀態。嵌入 `200` SSE 串流中的錯誤會遵循另一個較晚的串流解析路徑，目前**不**涵蓋在此 hook 中 — 這是已知限制，目前 agentrouter 的錯誤狀態尚不需要此功能（因為它會以錯誤 HTTP 狀態呈現）。
- 重試資格：`429` 位於 `RETRY_AFTER_ELIGIBLE_STATUSES`
  （`open-sse/services/combo/unavailableRetryGate.ts`）中，因此重述後的錯誤會攜帶實際的重試時間窗，而不是以失效的 `403` 呈現。
- 合成的 `60s` `defaultRetryAfterMs`（`upstreamStatusRestatement.ts`）僅是重述後的回應告知**用戶端**的值；它本身不是連線內部的冷卻／鎖定持續時間 — 該時間由實際處理重述錯誤的機制另行控管（Connection Cooldown 的遞增退避，第 2 節，API 金鑰提供者的基準值為 `3s`；或 Model Lockout，第 3 節，適用於 agentrouter 等每模型配額提供者）。路由器可能會在對用戶端宣告的 60 秒時間窗之前，於內部更早具備重試資格 — 這是刻意保留的緩衝空間，而非錯誤。

永久錯誤（agentrouter 的 `无权访问模型` — 無權存取此模型）**絕不會**被重述：即使 `textMarkers` 命中，`excludeMarkers` 也會否決該規則，因此錯誤會保留原始狀態，且不會永遠重試。相符的提供者分類規則
（`open-sse/config/providerErrorRules.ts` 中的 `agentrouter-model-access-denied`：
`reason: "auth_error"`、`scope: "model"`，宣告的基準冷卻時間為 `6h`）會由
`checkFallbackError`（`open-sse/services/accountFallback.ts`）
在通用 apikey 類別 `FORBIDDEN` 提前返回之前進行查詢，條件是
`honorsRuleLockScope(provider)`（#10334 — 目前僅透過
`providerErrorRules.ts` 中的 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允許清單專屬於 agentrouter）。規則宣告的 6h 冷卻時間會以
`fallbackResult.baseCooldownMs` 的形式傳遞，但仍會進入既有的每模型配額鎖定路徑
（`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`，#10334 僅變更冷卻時間來源）：如同其他模型鎖定一樣，該時間會被限制在操作員的
`mlSettings.maxCooldownMs`（預設為 `1_800_000ms` / 30 分鐘）以下，而_persisted lockout reason_仍維持既有的硬編碼值 `"forbidden"`，不會改為規則的 `"auth_error"` — 端到端遵循的只有冷卻時間長度，而非原因字串。連線本身會保持啟用；同一連線上的兄弟模型不受影響。

重述後的配額錯誤（`额度不足`）在正式環境中會命中提供者規則
（`agentrouter-user-quota-exhausted`：`reason: "quota_exhausted"`、`scope:
"connection"`，本身未宣告冷卻時間 — 持久化層的縮放退避預設值會套用）。自 #10334 起，
`ProviderErrorRuleMatch` 中的 `scope` 會端到端地被使用，但**僅**適用於
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允許清單中的提供者（`providerErrorRules.ts` —
目前僅有 `"agentrouter"`，透過 `honorsRuleLockScope()` 控制）。對於其他所有提供者，`scope` 仍僅具參考資訊，與 #10334 之前完全相同。
`checkFallbackError` 會將相符規則的 scope 暴露為
`fallbackResult.ruleScope`；`isAgentrouterConnectionQuotaScope()`
（`src/sse/services/auth.ts`）是共用的防護，會確認 `ruleScope` 確實可安全地作為一個全連線範圍、可自行恢復的訊號來遵循（scope `"connection"`、原因為 `quota_exhausted`，絕不為 `permanent`，也絕不為 `creditsExhausted` — 用於防範未來將 scope `"connection"` 與永久帳戶狀態配對的情況）。有兩個取用者會呼叫它：

- **持久化**（`markAccountUnavailable()`、`src/sse/services/auth.ts`）：
  不再落入 passthrough-provider 的**按模型**鎖定分支（agentrouter 的設定為 `passthroughModels: true` → `hasPerModelQuota()` 回傳 `true`），而是套用**暫時性連線冷卻** — `testStatus: "unavailable"` + `rateLimitedUntil`，絕不設定終端狀態（`credits_exhausted`/`banned`/`expired`）— 如此一來，連線會在冷卻期結束後自行恢復，不需要手動重設憑證。
  對設定 `disableCooling: true` 的連線會跳過（#2997）：這個退出選項會改為落入按模型鎖定分支（這是已記錄的取捨 — 請參閱分支上方的程式碼註解）。
- **相同請求的組合路由**（`applyComboTargetExhaustion()`、`open-sse/services/combo/targetExhaustion.ts`）：相同的防護條件會將連線標記到記憶體中的 `exhaustedConnections` 集合，索引鍵為 `${provider}:${connectionId}`。這只會跳過仍在處理中的相同請求目標，且該目標本身必須在自己的 target 物件上帶有完全相同的 `connectionId`（`getExhaustedTargetSkipReason()`、`open-sse/services/combo/comboPredicates.ts`、在 `exhaustedConnections` 查找前的 `if (provider && connectionId)`）— 一般的模型清單組合中，同層目標本身不會帶有固定的 `connectionId`，而是每次分派時才從回應的 `X-OmniRoute-Selected-Connection-Id` 標頭解析其中一個，因此絕不會命中該索引鍵。對於這個常見情況，防止剩餘步驟重用剛剛耗盡額度的帳戶，真正發揮作用的不是這個 Set — 而是上方的持久化層（連線的 `rateLimitedUntil` 現在位於未來）與相同的防護條件共同抑制該失敗的 `transientRateLimitedProviders`（請參閱「兩階段設計」以及 `targetExhaustion.ts` 中 `isAgentrouterConnectionQuotaScope` 分支上的程式碼註解）：由於該 Set 未被標記，`combo.ts` 的 `allowRateLimitedConnection` 強制允許（`open-sse/services/combo.ts:1005-1013`、`:2734-2738`）不會對該提供者的剩餘步驟生效，因此憑證選取的 `rateLimitedUntil` 篩選條件（`src/sse/services/auth.ts:1238`）會正常獲得遵守，剩餘步驟要麼選取其他仍符合資格的 agentrouter 連線，要麼因沒有可用憑證而失敗 — 不會強行回到這個分支剛剛冷卻的連線。

### 兩階段設計：狀態重述，然後分類

狀態重述（`upstreamStatusRestatement.ts`）與提供者分類規則（`open-sse/config/providerErrorRules.ts`、`providerRuleRegistry`）是分開的登錄表，兩者都以提供者 ID 和文字標記作為索引，但執行位置及用途不同：重述會在 `chatCore.ts` 中及早改寫 HTTP 狀態；分類規則則會在 `checkFallbackError()` 中選取後援 `reason` 並鎖定 `scope`（`model` / `provider` / `connection`）（`open-sse/services/accountFallback.ts`）。

只有對 `providerErrorRules.ts` 中 `FULL_TEXT_RULE_PROVIDERS` 允許清單所列的提供者，分類規則才會看到完整的錯誤**文字**（這是比對 `额度不足` 等本文標記所需的內容）— 目前只有 `"agentrouter"`。對於其他所有**內建目錄**提供者，`checkFallbackError` 傳給 `getProviderErrorRuleMatch` 的只有結構化錯誤（`{code, type}`），這對基於標頭／狀態／程式碼的規則已經足夠，但無法看到本文文字標記。輔助函式 `resolveRuleMatchBody()` 會執行這項選擇：對允許清單中的提供者使用完整錯誤文字，否則使用結構化錯誤。將**內建**提供者加入 `FULL_TEXT_RULE_PROVIDERS` 是針對每個提供者的明確選擇加入 — 其存在目的，是讓不在清單中的每個提供者仍維持位元組層級完全不變的預設路徑。

規則的 `scope`（`model` / `provider` / `connection`）與 `FULL_TEXT_RULE_PROVIDERS` 是彼此獨立的選擇加入項目：`checkFallbackError` 只會將其提供為 `fallbackResult.ruleScope`，而下游取用者只有在同一檔案中的 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允許清單所列提供者上，才會將其視為不只是資訊標籤的內容（透過 `honorsRuleLockScope()` 控制 — 目前只有 `"agentrouter"`）。關於提供者加入該允許清單後，`scope: "connection"` 比對實際會執行什麼操作，請參閱上方的「重述後的配額錯誤」。

**#11104 — 操作者宣告的規則會繞過這兩個允許清單。**操作者可以在執行階段透過 `settings.providerErrorRules`（`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`）宣告每個提供者的規則，而不必編輯此檔案。讓操作者規則受 `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` 限制 — 這兩個允許清單的用途是保護內建目錄規則的**預設**行為 — 會使設定機制對除清單中已列出的提供者以外的所有提供者失去作用，因為宣告規則本身已是操作者明確的選擇加入。`resolveRuleMatchBody()` 與 `honorsRuleLockScope()` 都會先檢查 `hasOperatorRuleForProvider()`：具有操作者規則的提供者會取得原始錯誤文字，並遵循其宣告的 `scope`，不論它是否同時出現在任一允許清單中。

**操作者宣告的規則**（`OperatorProviderErrorRule`）：每個規則都有選用的 `status` 與選用的 `match`（對錯誤文字執行簡單的不分大小寫子字串比對，絕不使用 RegExp，因此不會造成 ReDoS），且至少必須設定其中一項。兩者同時設定時會以 AND 條件組合；省略的欄位會比對任何內容，因此 `{match: "insufficient_quota"}` 會比對任何帶有該程式碼的狀態。第一個符合的規則會生效。`cooldownMs` 最多接受 30 天；規則總數最多為 50 個。

**兜底預設值**（`settings.providerErrorDefaults`，選擇性啟用，透過
`setOperatorProviderErrorDefaults` 設定）：`{[provider]: {cooldownMs, scope?, reason?}}`
其中 `cooldownMs` 的範圍為 1 分鐘至 30 天。只有在沒有任何操作員規則或內建目錄規則符合時，且錯誤為 402、403、408、429 或 5xx 時，才會套用預設值。請求形狀錯誤（400、404、409、413、422）以及單獨的 401 會維持各自的處理方式。若未明確指定 `reason`，原因會根據狀態碼取得，方式與 `classifyError` 相同。宣告預設值會在 `hasOperatorRuleForProvider()` 中被視為操作員規則，因此其 `scope`（預設為 `"connection"`）會受到遵循。預設值的實際冷卻時間取 `cooldownMs` 與提供者自身重試提示（`Retry-After`、`x-ratelimit-reset` 或本文中的重設提示，亦即當連線冷卻設定「使用上游重試提示」開啟時引擎所遵循的相同提示）兩者中較長者，因此預設值可以延長較短的上游提示，但絕不會縮短真正的重設時間。明確的操作員規則會保留其確切的 `cooldownMs`。規則與預設值都不會繞過 `markAccountUnavailable` 中的連線冷卻防護：作用中的較長冷卻時間絕不會被縮短，終止狀態也絕不會被覆寫。在 `checkFallbackError` 中較早執行的內建文字偵測器（額度耗盡、每日配額、帳戶停用）仍會優先處理其各自的詞組。

**已知缺口 — `providerRuleRegistry` 永遠不會針對 HTTP 400 進行查詢。**
`checkFallbackError` 的 `BAD_REQUEST` 分支完全透過自身的模式陣列（`accountFallback.ts` 中的 `MODEL_ACCESS_DENIED_PATTERNS`、`CONTEXT_OVERFLOW_PATTERNS` 等）對狀態 400 進行分類，並會在抵達上方的 `configuredRule`/`getProviderErrorRuleMatch` 分支之前返回。具有 `status: 400` 的內建目錄規則（或操作員規則）在語法上有效，但永遠不會觸發。目前沒有任何現有規則以 400 為目標，因此不會影響生產環境 — 但未來的 400 規則必須先修改此分支，這比新增規則更大的變更（因為會重新分類所有已依賴模式陣列行為的提供者所收到的 400），不在單一提供者規則新增的範圍內。

### 新增會錯誤陳述配額的閘道

1. 在 `statusRestatementRegistry` 中註冊一個規則陣列（`open-sse/config/upstreamStatusRestatement.ts`）。讓 `textMarkers`
   僅限於提供者專用；絕不要重複使用會與
   `CREDITS_EXHAUSTED_SIGNALS`（`open-sse/services/accountFallback.ts`）衝突的通用英文詞組。
2. 可選擇在
   `open-sse/config/providerErrorRules.ts`（`providerRuleRegistry`）中註冊分類規則，以選擇正確的鎖定範圍（帳戶層級配額使用
   `connection`，每個模型的錯誤使用 `model`）。此步驟只有在生產環境中，對於規則需要完整錯誤文字（本文標記）的提供者才會生效：將提供者 id 加入同一檔案中的 `FULL_TEXT_RULE_PROVIDERS` — 否則 `checkFallbackError` 只會將結構化的
   `{code, type}` 錯誤傳給規則，而本文文字規則在實際流量中永遠不會符合。純粹根據 `status`/`headers` 進行比對的規則（例如 Opencode 或 Minimax 的規則）不需要此選擇性啟用。另外，如果規則宣告 `scope: "connection"`，且目的是實際的全連線冷卻加上相同請求的組合跳過（而不只是資訊標籤），請將提供者 id 加入同一檔案中的 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` — 這是控制 `markAccountUnavailable()`（`src/sse/services/auth.ts`）中的 `isAgentrouterConnectionQuotaScope()` 類型消費，以及
   `applyComboTargetExhaustion()`
   （`open-sse/services/combo/targetExhaustion.ts`）的閘門；若未加入，`scope` 仍會透過 `fallbackResult.ruleScope` 傳遞，但不會有任何實際作用。
3. 新增對應的單元測試，參照
   `tests/unit/upstream-status-restatement.test.ts` 和
   `tests/unit/agentrouter-error-rules.test.ts`（包括
   not-permanent / not-creditsExhausted 防護；如果提供者需要允許清單，還要新增測試，確認 `resolveRuleMatchBody()` 僅會對該提供者返回完整文字）。

不需要修改 `chatCore.ts`、`classifyError` 或 combo。

#### Egress 分桶鎖定 (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` 中的提供者（opencode 系列）會被視為以 IP 分桶的上游（opencode 免費層是以 IP 分桶，而非以帳戶分桶 — 參見 #9611）：被分類為 `quota_exhausted`
**或** `rate_limit_exceeded` 的 status-429，會在輪替嘗試連線之前，冷卻所有列入允許清單的系列連線，只要其最後已知的 egress IP 與失敗連線的 IP 相符
— 避免 N-1 次必然失敗的上游呼叫（形態與 #10460/#10525 相同）。
此處特意納入 `rate_limit_exceeded`：在 `markAccountUnavailable` 路徑中，opencode 專用規則永遠不會符合（沒有將標頭/本文傳給 `checkFallbackError`，且 opencode 不在 `FULL_TEXT_RULE_PROVIDERS` 中），因此，本文帶有訂閱配額文字（「monthly usage limit reached」）的 429，會先由配額文字後備處理（`buildSubscriptionQuotaFallback`、`accountFallback.ts`；1 小時冷卻）分類為 `quota_exhausted`，之後才會到達 `status_429` 規則 — 而不含配額文字的 429（一般速率限制）則會透過 `status_429` 規則分類為 `rate_limit_exceeded`，同樣會冷卻整個 IP 系列。對於列入允許清單的提供者而言，IP 分桶的速率限制與配額耗盡是相同的訊號。合理限制：

- **盡力而為**：鎖定會從 `proxy_logs`（24 小時視窗、同步、無快取）解析連線最後已知的 `egress_ip`
  。快取為冷狀態（從未探測過 egress IP）或沒有資料列時 → 失敗的連線仍會由分支進入冷卻狀態（如同目前的記錄方式），只是
  不會鎖定任何同層連線。
- **永不進入終止狀態**：冷卻是一個會續期的配額視窗
  （`testStatus: "unavailable"`）；永遠不會從 IP 層級訊號推導出永久狀態。`disableCooling` 連線會完全略過此分支。
- **允許清單家族的鎖定粒度變更**：這是範圍變更，而不只是同層連線最佳化。opencode 是 `passthroughModels`
  提供者，因此在此分支之前，429 會產生每個 MODEL 的鎖定；現在則會產生連線冷卻——包括操作人員只有單一連線、完全沒有同層連線的情況。這正是 opencode 規則表已宣告為正確的粒度（`scope: "connection"`、
  `providerErrorRules.ts`），只是到目前為止從未生效，因為 opencode 不在
  `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 中。此分支會自行寫入失敗連線的冷卻狀態與 `backoffLevel`，仿照
  connection-scoped agentrouter 分支，然後返回——每個模型的封鎖與下方的通用路徑都不會被執行。
- **包含 Combo**：與 agentrouter 分支相同，此範圍會刻意忽略 Combo 呼叫端針對 429 套用的
  `persistUnavailableState`/`isCombo` 降級。每個模型的鎖定並不是此範圍的較弱形式，而是錯誤的單位：它完全無法表示耗盡的 IP，因此 Combo
  輪替仍會在每個同層連線上各消耗一次必然失敗的呼叫。
- **同層連線安全性**：已進入終止狀態（banned/credits_exhausted）的同層連線，或已處於更長冷卻狀態的同層連線，永遠不會被覆寫。
- **專屬允許清單**：擴大 `EGRESS_BUCKETED_LOCK_PROVIDERS` 是明確的擁有者決策；不使用通用接線（pattern #10334/#10419）。同層連線查詢會繫結相同的允許清單，而不是在 SQL
  常值中重複它，因此擴大清單時只需變更一行。
- **雙向的 Egress IP 輪替**：查詢視窗（24 小時）遠大於 egress-IP 快取 TTL（5 分鐘），因此「最後已知 IP」代表的是歷史記錄，而非目前狀態。如果連線的 Proxy 在視窗內輪替過，鎖定可能會**遺漏**實際共用的 IP（記錄中的 IP 是新的、尚未耗盡的 IP）——反過來，也可能會讓已經從耗盡 IP
  輪替離開的同層連線進入冷卻狀態。第二種情況會讓該同層連線承受一次冷卻視窗；兩者都是基於歷史記錄查詢的盡力而為限制，並予以接受。
- **成本**：對 `proxy_logs` 執行兩次有界掃描（透過 `idx_pl_timestamp` 篩選視窗），且只在 429 頻率下執行。不新增索引（migration 134
  YAGNI）。測量結果來自中等規模、具有實際流量的資料庫副本；高吞吐量執行個體在相同視窗中會按比例保留更多資料列。

## 其他彈性功能

- **22種路由策略**（優先順序、加權、循環、上下文中繼、填充優先順序、p2c、隨機、最少使用、成本優化、重置感知、重置視窗、到期優先順序、淨空、配額加權、嚴格隨機、自動、lkgp、上下文優化、快取優化、融合、管道、jev） —參見[AUTO-COMBO.md](../routing/AUTO-COMBO.md) 。
- **重置感知路由**(v3.8.0) —依配額重置時間對連線進行優先排序。
- **後台模式降級**—回應API `background: true`降級以與警告同步。
- **動態刀限檢測**當工具數量達到限制時， —會拒絕提供者。
- **緊急後備**—由`OMNIROUTE_EMERGENCY_FALLBACK`控制；操作員可以從「功能標誌」頁面覆蓋它，而無需重新啟動。

---

## 當OmniRoute本身不可達時

提供者斷路器、連接冷卻和模型鎖定都在網關內運作。如果用戶端無法到達網關，則會出現連線錯誤。 OmniRoute無法攔截該故障。客戶端決定是否重試以及顯示什麼訊息。

OmniRoute目前不提供客戶端回退，也沒有為其定義任何策略。在客戶端或網關前面設定任何備用路由。

- `GET /api/health`無需身份驗證即可檢查活性。
- `GET /api/health/ping`檢查準備情況，包括資料庫是否有回應。
- `GET /api/monitoring/health`為經過身份驗證的呼叫者提供更深入的健康狀況概覽。
- `omniroute launch <tool>`在啟動客戶端之前探測`/api/monitoring/health` 。它可以自動啟動本地網關。使用`--no-start`，無法存取的網關會導致`GatewayUnreachable`和退出代碼`69`。

若要中斷客戶端與OmniRoute的連接，請遵循[復原客戶端設定](../guides/UNINSTALL.md#revert-client-configuration)。

---

## 除錯

- 加權組合回應 `503 all_targets_cooling_down`（已設定 `Retry-After`，`diagnostics.excluded` 列出每個目標及其 `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` 狀態）→ 表示集區已設定並連線，只是每個目標都被韌性計時器排除；`[COMBO] Weighted selection: every target excluded before dispatch — …` 警告會註明原因與剩餘秒數。同一組合若回應 `404 no_executable_targets`，則表示與韌性計時器無關（沒有可執行的目標，或每個帳號都未通過可用性探測）。此功能建置於 `open-sse/services/combo/pinRecovery.ts`，使用 `targetResolution.ts` 所收集的排除項目。
- 某提供者的所有金鑰都被略過 → 請同時檢查熔斷器狀態以及每個連線的 `rateLimitedUntil`/`testStatus`。
- 提供者在重置窗口過後仍被永久排除 → 程式碼直接讀取原始的 `state`，而非使用 `getStatus()`/`canExecute()`。
- 單一金鑰失敗、其他金鑰應可運作 → 優先使用連線冷卻而非熔斷器。
- 僅單一模型失敗 → 優先使用模型鎖定而非連線冷卻。
- 狀態應自動恢復但未恢復 → 檢查是否存在未來時間戳，以及讀取路徑是否會刷新過期狀態。永久狀態需要手動變更。

---

## 已確認型號不可用

`MODEL_AVAILABILITY_EVIDENCE_ENABLED`預設為關閉，無需重新啟動即可啟用。它適用於持久的單鍵OpenAI連線以及與可驗證的上游聊天完成或回應端點的相容連線。顯式HTTP 404 必須辨識發送到上游的確切模型。 24 小時內的兩個獨立請求確認不存在該連線、修訂版、端點和模型。確認在第二次觀察後 30 天後到期。對於相同範圍接受的成功回應會清除它，並且憑證或端點變更將為更新的連線提供新的修訂。探針仍然可以檢查模型，而且它們的失敗不會有助於確認。

路由會跳過已確認的目標，但仍可選擇另一個連線或組合目標。如果由於確認缺席而沒有目標仍然符合資格，則直接聊天將返回`404 model_not_found`。到期永遠不會提供面向客戶的`Retry-After`。目錄可見性和普通冷卻時間是分開管理的。

## 運行時狀態—代理快速參考

> Moved verbatim from `AGENTS.md` → "Resilience Runtime State" (PR #12743) so the agent guide stays under the 40k context budget. It is the condensed, agent-facing view of the sections above; the numbered sections remain the full reference.

OmniRoute has three related but distinct temporary-failure mechanisms. Keep their scope separate when debugging routing behavior. See the [3-layer resilience diagram](../diagrams/exported/resilience-3layers.svg) (source: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)) for an at-a-glance map.

### 提供者斷路器

**範圍**：整個提供者，例如`glm`、 `openai`、 `anthropic`。

**目的**: stop sending traffic to a provider that is repeatedly failing at the upstream/service level, so one unhealthy provider does not slow down every request.

**執行**:

- 核心類別： `src/shared/utils/circuitBreaker.ts`
- 聊天gate/execution接線： `src/sse/handlers/chatHelpers.ts`、 `src/sse/handlers/chat.ts`
- 運行時狀態API: `src/app/api/monitoring/health/route.ts`
- 共享包裝器： `open-sse/services/accountFallback.ts`
- 持久狀態表： `domain_circuit_breakers`

**州**(4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`：允許正常流量。
- `DEGRADED`：預警帶—故障已超過降級閾值，但尚未達到斷路器閾值；交通仍暢通，儀表板顯示警告。有效的連線測試或沒有新故障的安靜視窗將其傳回給`CLOSED` （`docs/architecture/RESILIENCE_GUIDE.md`有該視窗）。
- `OPEN`：提供者被暫時阻止；呼叫者得到提供者電路開放回應或組合路由跳到另一個目標。
- `HALF_OPEN`: 重置逾時已過；允許偵測請求。成功關閉斷路器，失敗再次開啟斷路器。

**預設值**（`open-sse/config/constants.ts` → `PROVIDER_PROFILES`，透過`DEFAULT_RESILIENCE_SETTINGS.providerBreaker` `src/lib/resilience/settings.ts` → in `src/sse/handlers/chatHelpers.ts`中的`getCircuitBreaker(provider, …)`消耗）。整體提供者斷路器在`circuitBreakerThreshold` / `circuitBreakerReset`上運作：

| 輪廓  | 降解於 | 開盤於 (`circuitBreakerThreshold`) | 重置（`circuitBreakerReset`） |
| ----- | -----: | ---------------------------------: | ----------------------------: |
| OAuth |    `5` |                                `8` |                         `60s` |
| API鍵 |    `7` |                               `12` |                         `30s` |

A `local` profile (`2` failures / `15s`) also exists in `PROVIDER_PROFILES`, but it is not wired into the breaker: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) only accepts `oauth` or `apikey`, and `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) returns one of those two (unregistered providers get `apikey`).

`PROVIDER_PROFILES`也定義了`providerFailureThreshold` (10/15/2)、 `providerFailureWindowMs` (15/30/5 min) 和`providerCooldownMs` (5/10/1 min) — OAuth/API key/local，其中局部值是惰性的，原因與上述相同：這些為**選擇加入全球提供者冷卻時間的窗口**（`PROVIDER_COOLDOWN_ENABLED`，預設為關閉） — `open-sse/services/providerCooldownTracker.ts`中的提供者等級條目僅在`providerFailureWindowMs`內的`providerFailureThreshold`失敗後才算作冷卻，然後為`providerCooldownMs`冷卻。它們是NOT實時斷路器的閾值—不會根據期望的斷路器行為來調整它們。每個預設值都可以透過`OMNIROUTE_PROVIDER_BREAKER_*`和`OMNIROUTE_CIRCUIT_BREAKER_*`環境變數覆蓋；運行時精確的參考表位於`docs/architecture/RESILIENCE_GUIDE.md`。

Only provider-level failure statuses should trip the provider breaker:

```ts
(408, 500, 502, 503, 504);
```

不要因正常的account/key/model錯誤（如大多數`401`、 `403`或`429`情況）而觸發整個提供者斷路器。這些通常屬於連接冷卻或模型鎖定。通用 API 金鑰提供者`403`應該是可恢復的，除非它被分類為終端provider/account錯誤。

斷路器使用延遲恢復，而不是後台計時器。当`OPEN`过期时， `getStatus()`、 `canExecute()`和`getRetryAfterMs()`等读取会将状态刷新为`HALF_OPEN`，因此仪表板和组合候选构建器不会永远排除过期的提供程序。

### 連接冷卻

**範圍**： 一位提供者connection/account/key.

**目的**：暫時跳過一個壞的key/account同時允許同一提供者的其他連線繼續服務請求。

**執行**:

- Write/update路徑： `src/sse/services/auth.ts::markAccountUnavailable()`
- 帳號selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- 冷卻時間計算： `open-sse/services/accountFallback.ts::checkFallbackError()`
- 設定： `src/lib/resilience/settings.ts`

提供者連線的重要欄位：

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

在帳戶選擇過程中，在以下情況下會跳過連線：

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

冷卻時間也是惰性的：當`rateLimitedUntil`過去時，連接再次變得合格。成功使用後， `clearAccountError()`會清除`testStatus`、 `rateLimitedUntil`、錯誤欄位和`backoffLevel`。

預設連線冷卻行為：

- OAuth基礎冷卻時間： `5s`。
- API 金鑰基礎冷卻時間： `3s`。
- API 金鑰`429`應該更喜歡上游重試提示（`Retry-After`、重置標頭或可解析重置文字）（如果可用）。
- 重複的可恢復故障使用指數退避：

```ts
baseCooldownMs * 2 ** failureIndex;
```

反雷群保護可防止在同一連接上重複延長冷卻時間或雙倍遞增`backoffLevel`而發生併發故障。

終止狀態不是冷卻時間。 `banned`、 `expired` （僅在通過`EXPIRED_RETRY_MAX` N 次有界重試後才變為終端）和`credits_exhausted`旨在保持不可用，直到credentials/settings更改或操作員重置它們。不要用瞬態冷卻狀態覆蓋最終狀態。

### 型號鎖定

**範圍**：提供者+連接+模型。

**目的**：當只有一個模型無法使用或該連線受到配額限制時，避免停用整個連線。

範例：

- 每個模型的配額提供者回傳`429`。
- 本地提供者針對一種缺失型號返回`404` 。
- 特定於提供者的mode/model權限失敗，例如選定的Grok模式。

模型鎖定存在於`open-sse/services/accountFallback.ts`中，並允許相同的連接繼續為其他模型提供服務。

### 調試指導

- 如果跳過提供者的所有鍵，請檢查提供者斷路器狀態和每個連接的`rateLimitedUntil`/`testStatus`。
- 如果提供者在重置視窗後顯示為永久排除，請檢查程式碼是否正在讀取原始`state`而不是使用`getStatus()`/`canExecute()`。
- 如果一個提供程式金鑰失敗，但其他提供者金鑰應該可以工作，則優先選擇連接冷卻而不是提供程式斷路器。
- 如果只有一個模型失敗，則優先選擇模型鎖定而不是連接冷卻。
- 如果一個狀態應該自我恢復，它應該有一個未來的timestamp/reset逾時和一個刷新過期狀態的讀取路徑。永久狀態需要手動憑證或設定變更。

---

## TLS 指紋識別與隱匿

針對特定提供者的隱匿技術(JA3/JA4、CCH、混淆)另有專文說明 — 請參閱 `docs/security/STEALTH_GUIDE.md`(git;未編譯進 `/docs`)。

---

## 韌性測試(Phase 8 · Block C)

除了韌性邏輯的單元測試之外,另有三項測試會在真實的壓力/故障條件下檢驗執行時期(全部為整合/夜間測試 — 皆不會阻擋 PR):

| 測試        | 說明                                                                                                               | 執行                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| Chaos       | 假上游節點注入真實的延遲/重設/逾時/503;驗證斷路器會開啟/恢復,且 `checkFallbackError` 會將 503 分類為可恢復的備援。 | `RUN_CHAOS_INT=1 npm run test:chaos` |
| Heap-growth | 在 `--expose-gc` 下透過 `createSSEStream` 建立約 500 個串流;若堆積(heap)增長超過上限則測試失敗(OOM 防護 #3069)。   | `npm run test:heap`                  |
| k6 soak     | 對 `/api/monitoring/health` 施加持續負載;p95/錯誤率門檻。                                                          | `k6 run tests/load/k6-soak.js`(夜間) |

由 `.github/workflows/nightly-resilience.yml`(cron + dispatch)統籌執行。在預設的
`test:integration` 中,chaos 與 heap 會自行略過(若未設定 `RUN_CHAOS_INT`/`--expose-gc`)。

---

## 另請參閱

- [架構指南](./ARCHITECTURE.md) — 系統架構與內部運作
- [使用者指南](../guides/USER_GUIDE.md) — 提供者、組合、CLI 整合
- [Auto-Combo 引擎](../routing/AUTO-COMBO.md) — 16 因子評分、模式組合包
