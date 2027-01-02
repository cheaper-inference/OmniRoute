# Resilience Guide (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute有三種不同但相關的彈性機制。每個都有不同的範圍和目的。調試路由行為時將它們分開。

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> 來源： [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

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
- API-key 429：偏好上游`Retry-After` /reset headers/parseable重置文本
- 退避： `baseCooldownMs * 2 ** failureIndex`

**每個提供者的重試延遲。**提供者詳細資訊頁面有一個**重試延遲**選擇（自動，15 秒至 1 小時）。它保存`resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` （1–21600，到`PATCH /api/resilience`）。當速率限制錯誤不攜帶上游重試提示時，該值將替換提供者的縮放後退並將`backoffLevel`重設為 0 (`open-sse/services/rotationConfig.ts::overrideFor`)。速率限制錯誤的優先級，最高優先級：上游重試提示，然後是每個連接`providerSpecificData.rotationOverrides.rateLimitResetSeconds`，然後是每個提供者重試延遲，然後是 env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`，然後是縮放後的退避。自動刪除該欄位。它只影響速率限制原因，從不影響終端狀態。

**每個提供者的內部`Retry-After`上限。**可選的`resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` （整數，1–2592000， `PATCH /api/resilience`，預設為空）限制來自上游`Retry-After`標頭的NEW內部等待： `checkFallbackError()`中的connection/model冷卻時間、流式和非流式錯誤路徑 (`internalRetryAfterMs`) 讀取的內部等待、key-health 暫停時間和Codex旋轉時間。它解析為有效設定檔`retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`)。規則：

- 僅對儲存設定後建立的等待進行限制；已儲存的冷卻時間將在其原始時間到期。
- 設定上限後， `Retry-After`會被嚴格讀取：正整秒或未來的HTTP日期。 `60junk`、 `-1`、 `0`、 `1.5`和過期日期將被丟棄，並且有效的`X-RateLimit-Reset`仍然適用於其原始持續時間（永遠不會上限）。
- 明確的規則冷卻時間、每日（TPD）、每周和會話配額路徑、正文/`RetryInfo`提示和綜合網關重述均保留自己的截止日期。
- 在串流和非串流錯誤中，發送回客戶端的`Retry-After`不受此設定的限制，無論是否有值：它保持上游發送的狀態，僅受`CLIENT_RETRY_AFTER_MAX_SECONDS`影響。
- 沒有價值的提供者會準確地保留先前的行為。沒有功能標誌。

**防雷群守衛：**防止因過度延長冷卻時間或雙倍遞增`backoffLevel`而導致併發故障。

**並發限制 429 不會爬上退避階梯。**一個`429`的主體報告並發限制（「同時請求太多」、「並發限制」、「並行請求限制」、 GLM `并发数过高`）意味著該帳戶健康但繁忙。 `checkFallbackError()`返回原因`concurrency_limited`：現在故障轉移到下一個連接，冷卻此連接以獲得固定的`CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) 或上游重試提示，保持`backoffLevel`不變，並設定`skipProviderBreaker`。顯式配額主體仍獲勝，因此也符合配額模式的主體仍保留配額裁決。檢測： `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`；結論： `open-sse/services/accountFallback/concurrencyLimit429.ts`。 `classify429()` （斷路器的`FailureKind`）未更改，仍然讀取這些實體的`rate_limit`。

**串流內容停滯不會讓帳戶冷卻。**當內容停頓看門狗 (`open-sse/utils/streamHandler.ts`) 放棄未及時發送模型輸出的流時， `markAccountUnavailable()`會記錄連接上的錯誤，但不設定冷卻時間：停頓屬於該請求，通常是一個尚未輸出的長時間推理回合。操作員可以選擇使用`resilienceSettings.streamStallCooldown.enabled` （預設`false`）重新加入。

**`p2c`帳戶選擇的選擇加入延遲訊號。**每次分派的嘗試都會在記憶體滾動視窗中記錄每個連接的首字節時間和結果（以及每個連接+模型）：15 分鐘內的最後 20 個樣本（`open-sse/services/connectionLatencyTracker.ts`，從`src/sse/handlers/chatHelpers.ts`中的`safeLogEvents()`記錄）。當`resilienceSettings.p2cLatency.weight`高於`0` （範圍0-20，預設`0` =關閉）時， `src/sse/services/auth.ts`中的`compareP2CConnections()`加起來為該對中每個候選的`weight`點。其中一半來自延遲與較快候選者的比率（慢者的兩倍佔全部一半），一半來自滾動錯誤率。該條款僅在兩位候選人都擁有至少 3 個樣本時適用，因此新帳戶不會受到處罰，並且其上限低於配額凍結和配額用盡的處罰。這條規則意味著一個緩慢的帳戶不斷地贏得與從未嘗試過的帳戶的平局，因此未經嘗試的帳戶永遠不會獲得第一個樣本。 `p2cLatency.oneSidedFloorMs` （範圍 0-600000，預設`0` =關閉）選擇進行片面比較：當只有一個候選者有 3 個樣本時，如果其平均TTFB高於下限（相對於下限進行測量（下限的兩倍佔整個一半）），則它會受到延遲懲罰，加上其一半的錯誤率。未經考驗的候選人永遠不會受到懲罰。它沒有添加自己的電路：失敗的帳戶仍然由冷卻、鎖定和斷路器層處理。使用`PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`或`{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`設定以添加單面地板。

**推理框架重新啟動內容停滯預算。**推理模型可以在第一個可見標記之前思考幾分鐘： Claude串流傳輸`thinking_delta`幀，其思考文本可能為空，而Responses API串流傳輸一個又一個推理項。 `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) 識別這些幀，並且看門狗在每一幀上重新啟動其預算，而不是取消回合。它們仍然不是模型輸出，因此僅以推理結束的回合仍被報告為空，而停止推理且僅發送心跳的回合仍會使看門狗跳閘。

Kiro的具有非空簽章的二進位`reasoningContentEvent`幀透過致動器將推理活動保留為空`reasoning_content`增量。簽名不會被轉發。元資料、不完整的框架和空簽章不會重新啟動內容預算；獨立的活動流逾時和客戶端取消仍然適用（`open-sse/executors/kiro/reasoning.ts`）。

**終端狀態（NOT冷卻時間）：**

- `banned` —透過禁止關鍵字/帳戶禁止偵測設定（請參閱[BAN_DETECTION](../security/BAN_DETECTION.md) ）。上游每個請求拒絕（`request_rejected`，例如Anthropic OAuth 403「不允許請求」）從不設定它：它們按連接和模型進行計數，並以`REQUEST_REJECTED_MAX_COOLDOWN_MS` （1 小時）為上限的不斷增長的冷卻時間使該模型停止旋轉，或者在沒有已知模型時冷卻連接— `open-sse/services/requestRejectedStreak.ts`
- `expired` （在有界重試— `EXPIRED_RETRY_MAX = 3`和指數退避—後轉換到終端，因此瞬態OAuth錯誤可以在帳戶永久停用之前自我修復）
- `credits_exhausted`

這些持續存在，直到憑證變更或操作員重置它們為止。不要用瞬態冷卻狀態覆蓋最終狀態。

**惰性恢復：**當`rateLimitedUntil`過去時，連接再次變得合格。成功使用後， `clearAccountError()`會清除所有錯誤欄位。

### 每個連接冷卻選擇退出（`disableCooling`、 #2997）

`providerSpecificData.disableCooling === true`在每次瞬時故障時保持連接可路由。錯誤仍然被記錄（`lastError`， `errorCode`），但是：

- 持續冷卻永遠不會黏住： `src/lib/db/providers.ts`中的`buildMergedConnectionUpdate()`會丟棄未來的`rateLimitedUntil`、瞬態的`testStatus` (`unavailable` / `rate_limited`) 和`backoffLevel`到`stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`)，無論是由哪個編寫者產生的； `setConnectionRateLimitUntil()`是一個空操作；
- 啟用該標誌會清除已經持久化的內容，並且`clearCoolingForOptedOutConnections()`在啟動時會清除這些行；
- 模型鎖定（`lockModel`、 `lockExactModel`、 `recordModelLockoutFailure`、 `isModelLocked`）、 Codex子級（codex/spark）冷卻、連接範圍斷路器、組合每個連接冷卻追蹤器、帳戶信號量區塊和速率限制管理器的上游暫停所有讀取`isConnectionCoolingDisabled()` （`src/lib/db/providers/rateLimit.ts`、2s 快取）。

終端狀態（`banned`、 `expired`、 `credits_exhausted`、 `deactivated`）仍然會斷開連接， Claude “阻止額外使用”支出保護（`lastErrorSource: "extra_usage"`）也是如此，這是運營商策略而不是冷卻。提供者範圍內的機制（提供者斷路器、提供者冷卻視窗）不受影響。

### Claude OAuth使用牆：低優先權通道+會話限制重置

**範圍：**一個Claude訂閱 (OAuth) 連線。這兩個功能都是**每個連接選擇加入**（在`providerSpecificData`中編輯連接→ Claude部分→ `lowPriorityMode` / `autoLimitReset`，兩者預設為關閉）並鏡像Claude Code的`/low-priority`和`/limit-reset`命令（從Claude Code 2.1.263 捕獲的電匯合約）。

**執行：**

- 狀態機+回應分類： `open-sse/services/claudeLowPriority.ts`
- 重置status/claim客戶端： `open-sse/services/claudeLimitReset.ts`
- 執行器hook（頭注入+同帳號重試）： `open-sse/executors/base.ts::execute()`
- 選擇加入持久性： `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**扳機：** 5 小時使用牆— a `429`，其標頭帶有`anthropic-ratelimit-unified-status: rejected`，當帳戶符合條件時，帶有`anthropic-ratelimit-unified-slow-offer: treatment`。在第一牆429之前沒有發送任何內容；沒有統一標頭的突發 429 會經歷正常的冷卻路徑。

**低優先車道**（`lowPriorityMode`）：

- 在牆上 429 執行者接受報價並立即重試**相同的**`anthropic-usage-limit: slow`帳戶；該通道保持活動狀態，直到宣布`anthropic-ratelimit-unified-reset` （+ 60s 寬限期）並且該視窗中的每個請求都帶有標頭。攔截到的 429 永遠不會到達`handleChatCore`，因此連接是**不是**放入冷卻時間並且不會被旋轉走。
- `anthropic-ratelimit-unified-slow-status`稍後回應： `active` / `not_needed`保持車道； `slot_busy` (429) 或`529`等待伺服器的`anthropic-ratelimit-unified-slow-retry-after` （預設 20 秒，限制 5–600 秒， ± 30% 抖動）並重試，以`anthropic-ratelimit-unified-slow-max-wait` （預設為 20 分鐘，限制 1 分鐘–6 小時）並重試，以— （預設為 20 分鐘，限制 1 分鐘–6 小時）並重試，重新qi 10 分鐘。等待也受到請求自身上游啟動超時（`resolveFetchStartTimeout`，預設為 10 分鐘）減去 5 秒餘量的剩餘部分的限制：如果沒有該上限，20 分鐘的預設最大等待時間將超過請求，並且睡眠將在等待中中止，出現`TimeoutError`而不是優雅的`max_wait` end +冷靜。
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`，5小時窗口翻轉，或`ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` （在任何狀態下都以`extra_usage`結束，因為付費超額現在覆蓋了牆）結束車道；然後回應流向正常的冷卻路徑。 `budget_exhausted`會被記住，直到宣布預算重置（≤ 8 天）。
- 牆檢查在執行器自己的 400 次驅動的內部嘗試重試（上下文編輯、 thinking/effort箝位、參數自動學習）之後運行，因此僅在其中一次重試中出現的牆 429 仍然會被攔截，而不是到達冷卻路徑。
- 每個連線的狀態都在記憶體中（重新啟動需要額外花費一面牆 429 來重新接受）。

**會話限制重置**（`autoLimitReset`，在兩者都打開時在車道之前嘗試過）：

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide`區塊；當`arm: "reset"`和`available: true`、 `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits`和`{ "program": "juniper_tide" }` （來自`providerSpecificData.organizationUUID`組織UUID，引導回退）。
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

**目的：**在跨請求時將多輪代理（Claude Code、 aider 、自訂代理程式）保留在同一帳戶上，從而減少跨帳戶上下文遺失以及對具有每個帳戶會話狀態的提供者重複冷啟動 429。

**執行：**

- TTL解析度： `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- 引腳selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- 新固定： `fill-first`、 `priority`和`cost-optimized`將新會話按優先順序固定到第一個符合條件的帳戶（在並發上限時跳過帳戶），因此較低優先順序保持僅故障轉移。 `expiry-first`和`expiryFirstOrder: "deadline"`將其固定到首先重置配額的帳戶。其他帳戶策略以及`expiry-first`的預設`rate`順序將其固定到最近最少使用的帳戶 (`startsNewSessionsOnLru()`)。
- 標頭提取（通用，任何提供者）： `src/sse/services/auth.ts::extractSessionAffinityKey()`
- 持久化引腳表： `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- 設定： `sessionAffinityTtlMs` （全域TTL以毫秒為單位， `0`停用） — `src/lib/db/settings.ts`。透過遷移`124_generic_session_affinity_ttl.sql`從 Codex-only `codexSessionAffinityTtlMs`重命名，它將繼承任何先前配置的Codex TTL作為新的預設值。

在#7274之前， `resolveSessionAffinityTtlMs()`對於除`codex`之外的每個提供者都硬綁定到`0`，因此TTL設定（和會話標頭）在其他任何地方都沒有效果，即使固定機制和標頭提取已經與提供者無關。此修復程式取消了提前返回的功能； TTL現在統一適用於在`0`之上全域設定的每個提供者。

三個會話親和性標頭永遠不會轉發到上游—執行器從頭開始建立自己的上游標頭，而不是傳遞客戶端標頭，因此這僅保留內部相關 ID。

### 撤銷憑證後的故障轉移 (`revokedCredentialFailover`)

**範圍：**一個客戶端請求（組合請求的每個目標都共用它）。選擇加入；缺席或`any-account`保留預設故障轉移。

**目的：**當帳戶以撤銷級 401（`token_invalidated`、 `token_revoked`、拒絕的刷新令牌、停用帳戶）應答時，預設路由器會在下一個帳戶上重播該請求。對於共享一個上游工作區的OAuth席位（例如多個ChatGPT Business/Team席位），將重播在同一工作區的同級席位上的已撤銷席位上開始的對話。更願意使用 401 的操作員可以限製或關閉該故障轉移。

- 設定： `revokedCredentialFailover: { mode, providers }` — `mode`是`any-account` （預設）、 `other-workspace` （跳過具有相同`providerSpecificData.workspaceId`帳戶， Codex值是作為`chatgpt-account-id`發送）或`none` （沒有提供者的其他帳戶；客戶端收到 401）。 `providers`會覆寫每個提供者 ID 的`mode`。模式： `src/shared/validation/settingsSchemas.ts`；解析度： `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`。
- 執行： `src/sse/handlers/chat/revokedCredentialFailover.ts` （分類器和請求範圍的防護），連接到`src/sse/handlers/chat.ts`中的`handleSingleModelChat`。守衛阻止的組合目標在本地透過`revoked_credential_failover_blocked`請求範圍的代碼）進行應答，因此它從未撥打過的帳戶不會被冷卻。
- 僅請求中的故障轉移發生變化。被撤銷的帳戶仍然和之前一樣被`markAccountUnavailable`標記，刷新路徑也一樣，後面的請求也能正常路由。沒有工作區 ID 的帳戶永遠不會被視為共享帳戶；當過於寬鬆時使用`none`。

回歸守衛： `tests/unit/revoked-credential-failover.test.ts`。

### 獨佔託管會話連線租用

**範圍：**一個主動管理的HTTP client/session擁有 1 個合格的OmniRoute連線。

**目的：**為需要跨請求的硬路由圍籬的用戶端提供持久的獨佔連線所有權。這與會話親和力不同，會話親和力是一種軟連續性偏好：獨佔租約在SQLite中保留生命週期狀態，強制全域活動所有者和活動連接唯一性，並在提供者分派之前拒絕陳舊的生成。

此功能是根據API密鑰選擇加入的。託管金鑰必須具有`lease:exclusive`範圍和顯式非空`allowedConnections`清單。任何HTTP客戶端都可以使用生命週期端點；不需要客戶端名稱、使用者代理、提供者、 OAuth方法或模型。租約擁有一個連接，而不是一個模型，因此模型變更會保留綁定，而連接通常仍然合格。正常模型、配額、運行狀況、冷卻時間和許可名單規則仍然具有權威性，並且可能會將同一代過渡到另一個免費的合格連接。

生命週期是`POST /api/v1/session-leases`和JSON操作`acquire`、 `renew`和`release`。託管推理請求提供不透明的`X-OmniRoute-Lease-Owner`值和精確的`X-OmniRoute-Lease-Generation`。擁有者使用`vlo_`後跟 43 個 base64url 字元；僅儲存其SHA-256雜湊值。每個最終調度柵欄也綁定經過驗證的API金鑰ID和活動連接ID。租約控制標頭已從日誌、保留的請求快照和上游執行程序標頭中刪除。

如果普通路由具有合格的託管候選，但每個空閒候選都被外部活動租約佔用， OmniRoute返回HTTP `429`、租約容量不可用代碼、等待容量狀態以及從最早相關到期派生的有界`Retry-After`。普通空資格不是租約爭用，並且保留其現有的路由錯誤語意。

相關機制保持獨立：

- OAuth會話佔用率是OAuth帳戶的程序本機軟體分配。
- 帳戶信號量授予請求並發許可並在請求完成時結束。
- 獨佔託管會話租賃是具有代圍欄的持久生命週期所有權。

---

## 3. 模型鎖定

**範圍：**提供者+連接+模型三元組。

**按狀態劃分的關鍵範圍：**失敗狀態決定鎖定寫入哪個鍵（`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`）：

- `429` / `403` / `402` —配額或權利訊號—鎖定**配額家庭**：對於 codex 整個`codex` / `spark`範圍（連接的每個`gpt-5*`模型），對於其他提供者`getQuotaScopedModelForProvider()`。
- `404`鎖定裸模型（`getModelLockKey()`縮小`not_found`）。
- 任何其他狀態— `5xx` transport/server失敗和OmniRoute自己從質量驗證合成的`502` —都會鎖定**精確的**僅provider/connection/model元組。一個模型上的不良流並不能證明該帳戶的配額；在此規則之前， `codex/gpt-5.6-luna`上的一個空回應會將該連接的每個`gpt-5*`模型從路由中刪除 2-30 分鐘（不斷升級），同時其配額不變。
- 呼叫者的顯式`scope`選項總是獲勝（Antigravity傳遞`"exact"`）。

**目的：**避免在只有一種模型不可用或配額有限時停用整個連接。

**範例：**

- 每個型號的配額提供者返回 429
- 本地提供者因缺少一種型號而返回 404
- 特定於提供者的mode/model權限失敗（例如Grok模式）

**執行：** `open-sse/services/accountFallback.ts` — `lockModel()`、 `clearModelLock()`、 `getAllModelLockouts()`。

### 模型冷卻儀表板 (v3.8.0)

UI：設定→模型冷卻時間 (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

列出活動鎖定：provider、connection、model、reason、 expiresAt。操作員可以從卡片上手動重新啟用模型。

**REST API:**

- `GET /api/resilience/model-cooldowns` —列出活動鎖定
- `DELETE /api/resilience/model-cooldowns` —手動重新啟用。正文： `{provider, connection, model}`.授權：管理。

### 冷卻管理器

UI：監控→冷卻管理器 (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)。

每個因暫時原因而無法路由的連線都有一個頁面，而不是開啟每個提供者頁面。它列出了連接冷卻時間、模型鎖定和終端狀態，針對每個連接、選擇或提供程序的所有連接清除它們，並編輯最優化的冷卻規則： `streamStallCooldown.enabled`和OAuth / API 密鑰`connectionCooldown`基本冷卻時間和最大退避步驟（透過`PATCH /api/resilience`保存）。終端狀態（`banned`、 `expired`、 `credits_exhausted`）已列出，但從未在此清除。

這**錯誤冷卻規則**同一頁面上的卡片通過`PATCH /api/settings` —編輯操作員錯誤規則 (`settings.providerErrorRules`) 和每個提供者的包羅萬象的預設值 (`settings.providerErrorDefaults`)，請參閱第 7 節下的「操作員聲明的規則」以了解它們如何匹配。持續時間為預設（無明確冷卻時間）、30 分鐘、1 小時、5 小時、24 小時或自訂 1 至 43,200 分鐘（30 天）。

**REST API** （`src/lib/resilience/cooldownManager.ts`，授權：管理）：

- `GET /api/resilience/cooldowns[?provider=]` —連線狀態、剩餘冷卻時間、退避等級、最後錯誤類型和模型鎖定（無憑證）
- `POST /api/resilience/cooldowns` —主體`{connectionIds: string[]}`或`{all: true, provider?}`；返回`{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### 鎖定設定UI +成功-衰減恢復（v3.8.23）

模型鎖定從始終在線的硬編碼行為轉變為完全可配置的選擇加入功能，具有自己的設定卡和自我修復恢復路徑。

**設定卡：**設定→模型鎖定 (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)。這是**清楚的**從上面的唯讀`ModelCooldownsCard` （僅列出_主動鎖定） —新卡_配置參數_。預設值位於`DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) 中：

| 環境                    | 預設                             | 意義                                   |
| ----------------------- | -------------------------------- | -------------------------------------- |
| `enabled`               | `false`                          | 主開關—模型鎖定是**預設關閉**。        |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | 視為模型範圍內的故障的上游狀態。       |
| `baseCooldownMs`        | `120_000` （120秒）              | 第一次故障的初始鎖定持續時間。         |
| `maxCooldownMs`         | `1_800_000` （30 分鐘）          | 限制逐步升級的冷卻時間。               |
| `maxBackoffSteps`       | `10`                             | 最大指數退避升級步驟。                 |
| `useExponentialBackoff` | `true`                           | 重複失敗是否會使冷卻時間呈指數級增長。 |

設定透過正常設定儲存保留並透過彈性設定模式進行驗證；卡夾`baseCooldownMs`/`maxCooldownMs` （帶有`maxCooldownMs ≥ baseCooldownMs`）和`maxBackoffSteps`。

**成功-衰退恢復：**恢復是**不是**純粹的定時器到期。健康的反應會使模型的故障計數回落，因此在視窗中間恢復的模型會在其計時器之前停止升級（並清除）。在成功的組合目標上， `open-sse/services/combo.ts`呼叫`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`)，這**一半**儲存的`failureCount` (`Math.floor(failureCount / 2)`);當它到達`0`時，鎖定條目將被完全刪除。對應的`recordModelLockoutFailure()`會增加升級視窗內失敗的計數（並升級冷卻時間）。這種成功衰減是除了普通計時器到期—之外，任何一條路徑都可以重新啟用模型。

### 十字鍵模型冷卻（選擇加入，預設為關閉）

**範圍：**提供者+模型，跨該提供者的每個connection/key 。

**目的：**阻止單一瞬時上游中斷乘以金鑰池的大小。當提供者的幾個不同的金鑰以暫時的伺服器錯誤回答相同的模型時，輪換其餘的金鑰只會燒毀對相同故障的每次嘗試。一旦守衛跳閘，它就會在短時間內冷卻ALL密鑰上的模型，以便路由立即前進到同級模型或目標；同一提供者的其他型號仍然符合資格。

**執行：** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)，從`src/sse/services/auth.ts`中的`markAccountUnavailable()`記錄，由`open-sse/services/accountFallback.ts`中的`isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()`查閱，並由`clearModelLock()`、 `decayModelFailureCount()` （健康回應）和`clearAllModelLockouts()`清除。 `scanTransientModelLock()`和組合冷卻助手將`cross_key_model_cooldown`原因分類為短暫組合重試等待的瞬態。

**不變量：**

- 關閉，除非`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` （預設`false`）。
- 僅在>= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD`之後行程（預設`2`）**清楚的**`connectionId`未能通過相同的`(provider, model)`並具有`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS`內的合格狀態（預設`120000`）。
- 一把鑰匙反覆失靈永遠不會觸發它；當冷卻時間結束時，失敗視窗會重置。
- `429`永遠不會被計算在內，即使被列出；僅接受瞬態 5xx 代碼（預設`502,503,504`）。
- 冷卻時間為`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` （預設`45000`）；過期是惰性的，過時的failures/entries在讀取和寫入時會被修剪，並使用有界映射，因此狀態不會洩漏記憶體。
- 可選的提供者過濾器： `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` （逗號分隔的規範 ID，取消設定=所有提供者）。

回歸守衛： `tests/unit/cross-key-model-cooldown.test.ts`。

**狀態：**停工**記憶體中**（ `ModelLockoutEntry`的每個進程`Map`由`provider:connectionId:model`鍵控，精確範圍鎖定由`provider:connectionId:exact:model`），不會持久化到DB —它們在重新啟動時會遺失。 _設定_被保留；主動鎖定_狀態_是短暫的。

---

## 4. 配額共享並發控制 (v3.8.36)

訂閱帳戶（GLM、 MiniMax等）通常只接受~ 1-3 個並發請求；超過會觸發 429 秒和冷卻時間。這是嚴重的**配額份額**(`qtSd/…`) 組合，其中多個API金鑰共用一個上游帳戶。三層保護共享帳戶不被淹沒。

### 每個連接的並發上限 (`max_concurrent`)

每個提供者連接都可以宣告一個`max_concurrent`上限（`provider_connections.max_concurrent`，在連接模式 / API / DB中設定）。將其留空，沒有限制。這是驅動—下面的序列化層的單一旋鈕，將其設定為帳戶的實際並發性（例如GLM ~ 1、 MiniMax ~ 2）。

在具有有序策略的組合中，連接全部達到上限的目標將被忽略，而另一個目標可以服務該請求。當步驟指定沒有連線時，提供者的帳戶原則會在仍具有插槽的連線中進行選擇。當沒有人可以，或當組合只有一個目標時，指定無連線的步驟會等待一個插槽。命名其連接的步驟，或策略擴展到每個連接一個目標的步驟，不會等待，除非其提供者有自己的帳戶佇列：當以這種方式跳過每個步驟時，答案是`429 concurrency_limited`。當組合上的`queueDepth`高於`0`時，兩種步驟都會在組合繼續前進之前等待`queueTimeoutMs`的槽位。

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

在連接模式中設定它（**速率限制覆蓋→每個模型的並發上限**，每行一個`model=cap` ）或通過具有相同JSON形狀的`PATCH /api/providers/[id]`。關鍵語意：

- **連接範圍與特定模型：** `maxConcurrent`仍然是共享連接範圍的上限。當兩者都適用時，兩個門都在同一個複合門（`global → provider → account → model`）中以原子方式獲取；有效行為是更嚴格的適用限制。
- **精確的型號-密鑰匹配：**關鍵是路由解析—之後傳遞給執行器的模型字串，通常是裸露的上游模型 id (`glm-5`)，而不是客戶端`provider/model`別名 (`zai/glm-5`與`glm-5`不符)。值是正整數並發請求上限。
- **本地排隊，沒有發現：**多餘的請求使用現有的queue/timeout語意在本地排隊（輸入`SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`准入錯誤）。 OmniRoute不會發現或推斷上游策略—它強制執行操作員配置的確切上限。飽和的模型門永遠不會禁用提供者，也永遠不會造成永久的模型鎖定；上游429/cooldown/fallback行為仍然是錯誤後備。
- **每個連線、每個進程範圍：** caps 是針對每個資料庫連接的，並保存在記憶體中，因此重複使用相同上游API金鑰的兩個連接不會相互協調。
- **未配置意味著未更改：**省略地圖（或將儀表板欄位留空）不會新增模型閘。不聲明任何通用提供者限制的範例配置：

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### 每個連線每日請求上限 (`rpd`)

`rateLimitOverrides.rpd`限制連線每天發送的聊天請求數。在連接模式中設定它（**速率限制覆蓋→ RPD** ) 或透過API; `0`或空白欄位表示沒有上限：

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **重置：** `rolling` （預設）統計最近24小時； `fixed`在`rpdResetTime` （UTC，預設`00:00`）開始新的一天。
- **窗戶：** `rpdWindowHours` （1–24，預設 24）縮短上限涵蓋的期限。滾動可以追溯到幾個小時前。固定從`rpdResetTime`開始計算該長度的視窗並每天從那裡開始： `00:00`中的`5`在 05、10、15、20 和 00 點重置。
- **重要的是：**交付給提供者的每一次聊天嘗試，包括失敗的聊天嘗試和儀表板模型測試。本機佇列拒絕的請求會返還其插槽。
- **在上限：**連線得到`rate_limited_until` =的下一次重置，並且請求轉到另一個帳戶或組合目標。如果沒有剩餘，客戶端會收到速率限制錯誤。這是本地拒絕：沒有斷路器故障，沒有模型鎖定。
- **更換帽子**解除舊的暫停並保留計數。提供者設定的較長冷卻時間永遠不會縮短或解除。
- **重新啟動：**計數保存在`key_value` （命名空間`rpdCounters`）中，在 15 秒內和關閉時寫入。

### 配額共享請求序列化

當配額共享調度針對聲明正`max_concurrent`連接時，對該連接的並發請求**帳戶**透過每個連接信號量（鍵`qsconn:<connectionId>`）進行序列化：多餘的請求**在隊列中等待**而不是淹沒帳戶。這是**故障開放**—飽和佇列或逾時在沒有插槽的情況下繼續進行，而不是拒絕可分派請求。切換進入**設定→彈性→每個連接的配額共享並發數**（`resilienceSettings.quotaShareConcurrencyLimit.enabled`，預設開啟）。如果沒有`max_concurrent`上限，行為不會改變。

> 配額共享路由門（`selectQuotaShareTarget`、 DRR + P2C）本身是故障開放的，並且僅_deprioritize_具有單連接池的 at-cap 連接—它無法硬限制，因此該信號量實際上包含洪水。

### 組合冷卻感知重試

對於循環、融合和管道（啟用時）之外的每個組合策略，將具體化 429 進行SHORT短暫冷卻的請求會等待它結束並重新分派，而不是返回 429 —這涵蓋了多模型組合上的 Gemini 級TPM/RPM視窗（~ 60 秒重試後），例如 2 模型組合的兩個目標都達到了每個模型的目標都達到了每個模型的目標。以`comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) 為界**設定→彈性**; `COMBO_COOLDOWN_WAIT_*` env vars 設定預設值，直到在那裡儲存一個值。它從不等待`quota_exhausted` （鎖定到午夜）或auth/not-found原因。設定`comboTimeoutMs`後，無法在截止日期之前完成的等待不會開始 (#18998)：組合立即使用其終端回應而不是`COMBO_TIMEOUT` 504 進行回應。

當較慢的目標仍在拒絕時鎖定已耗盡的目標已經空閒，因此組合會立即開始一輪額外的回合，而不是等待較慢的目標。額外回合不計入`maxAttempts`，但其跟注計入`maxGlobalAttempts`。如果失敗，則下一次等待的是啟動時仍處於鎖定狀態的目標，並且該等待計數。如果不允許等待，或`comboTimeoutMs`留下的時間少於上一輪所花費的時間，則不會進行額外的回合。

循環法仍然使用此等待來等待固定到一個連接的本機 Codex 輪次。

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

## 7. 上游狀態重述（誤報配額錯誤）

**範圍：**一個上游網關會報告臨時配額耗盡並顯示錯誤的HTTP狀態。

**目的：**修正誤導性的狀態BEFORE分類，以便下游消費者（後備引擎、組合聚合、面向客戶端的回應）看到失敗的真正可重試性質。

某些網關透過不可重試的HTTP狀態發出TEMPORARY配額耗盡訊號。 `agentrouter.org`傳回帶有中文正文 (`用户额度不足` / `额度不足`) 的`403` （有時是`400`），而不是標準`429`。像Claude Code 這樣的客戶端將`403`視為永久的併中止會話，並且如果不進行更正，後備引擎會將其分類為`AUTH_ERROR`而不是配額事件。

**執行：**

- 註冊表+匹配器： `open-sse/config/upstreamStatusRestatement.ts` —每個提供者的規則清單 (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)，透過`applyStatusRestatement()`進行匹配。
- 呼叫網站： `open-sse/handlers/chatCore.ts`中的`providerFailure:`區塊（第 3654 行左右），就在`parseUpstreamError()`解析帶有錯誤HTTP狀態 (`!providerResponse.ok`) 的上游回應之後，並且在任何分類運行之前，因此每個下游消費者都會看到正確的狀態。嵌入`200` SSE流中的錯誤遵循單獨的、稍後的流解析路徑，並且是**不是**今天這個鉤子涵蓋了—一個已知的限制，但代理路由器的錯誤狀態（表現為錯誤HTTP狀態）還不需要。
- 重試資格： `429`位於`RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) 中，因此重述的錯誤帶有真正的重試窗口，而不是表現為死`403`。
- 合成的`60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) 只是重述的回應所告訴的內容**客戶**;它本身不是連接的內部cooldown/lockout持續時間—它由實際處理重述錯誤的機制單獨管理（連接冷卻的逐步退避，第 2 節，API 密鑰提供程序的基本`3s` ；或模型鎖定，第 3 節，適用於代理路由器等每個模型配額提供程序）。路由器可以在其向客戶端通告的 60 秒視窗之前獲得內部重試資格—有意的餘量，而不是錯誤。

永久錯誤（agentrouter 的`无权访问模型` —無法存取此模型）由NEVER重述：即使`textMarkers`命中， `excludeMarkers`也會否決該規則，因此錯誤將保持其原始狀態，並且不會永遠重試。匹配的提供者分類規則（ `open-sse/config/providerErrorRules.ts`中的`agentrouter-model-access-denied` ： `reason: "auth_error"`、 `scope: "model"`、 `6h`聲明的基本冷卻時間）由`checkFallbackError` (`open-sse/services/accountFallback.ts`) 在通用 apikey-category `FORBIDDEN`早期返回之前進行查詢，在`honorsRuleLockScope(provider)`上門控（#10334 —目前透過一個由`HONORS_RULE_LOCK_SCOPE_PROVIDERS` `providerErrorRules.ts`代理程式獨佔）。此規則聲明的 6 小時冷卻時間為`fallbackResult.baseCooldownMs`，但它仍然提供預先存在的每個模型配額鎖定路徑（`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`，除冷卻源外， #10334未更改）：它被限制為操作員的`mlSettings.maxCooldownMs` （預設`1_800_000ms` / 30min），就像所有其他模型鎖定一樣，並且 _persqisted —預先鎖定的原因`"auth_error"` `"forbidden"`僅端到端遵守冷卻持續時間，而不是原因字串。連線本身保持活動狀態；同一連線上的同級模型不受影響。

重述的配額錯誤 (`额度不足`) 在生產中達到提供程序規則 (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`、 `scope: "connection"`，沒有聲明其自己的—冷卻時間，持久層的縮放退避預設值適用)。由於#10334、 `scope`對`ProviderErrorRuleMatch` IS進行端對端消耗，但是**僅有的**對於`HONORS_RULE_LOCK_SCOPE_PROVIDERS`白名單中的提供者（`providerErrorRules.ts` —目前僅`"agentrouter"`，透過`honorsRuleLockScope()`控制）。對於每個其他提供者， `scope`仍然是資訊性的，就像以前的#10334一樣。 `checkFallbackError`將匹配規則的範圍顯示為`fallbackResult.ruleScope`； `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) 是共享防護，它確認`ruleScope`確實可以安全地作為連接範圍內的自恢復信號（範圍`"connection"`、原因`quota_exhausted`、從不`permanent`、從不`creditsExhausted` —是針對將範圍`"connection"`與永久帳戶狀態配對的未來規則的防禦）。兩個消費者稱之為：

- **堅持**（`markAccountUnavailable()`， `src/sse/services/auth.ts`）：而不是陷入直通提供者**每個模型**鎖定分支（agentrouter 是`passthroughModels: true` → `hasPerModelQuota()`回傳`true`），它應用**臨時連接冷卻時間**— `testStatus: "unavailable"` + `rateLimitedUntil`，絕不是終端狀態 (`credits_exhausted`/`banned`/`expired`) —因此，一旦冷卻時間過去，連接就會自行恢復，而不需要手動重置憑證。跳過與`disableCooling: true` (#2997) 的連接：此選擇退出也會跳過每個模型的鎖定，因此連線保持可路由（請參閱下方的「每個連線冷卻選擇退出」）。
- **相同請求組合路由**(`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`)：相同的保護將連接標記到記憶體中`exhaustedConnections`集，鍵控`${provider}:${connectionId}`。這只會跳過剩餘的 SAME-REQUEST 目標，該目標本身已經在其自己的目標物件上攜帶了確切的`connectionId`_（`getExhaustedTargetSkipReason()`、 `open-sse/services/combo/comboPredicates.ts`、 `if (provider && connectionId)`在`exhaustedConnections`查找之前） —一個簡單的模型列表組合，其中同級目標不攜帶每個數字的固定`connectionId` ，並且僅在每次中分析`X-OmniRoute-Selected-Connection-Id`頭回應的新標頭回應。對於這種常見情況，防止剩餘分支重用剛剛耗盡的帳戶的真正保護是NOT這個 Set —它是上面的持久層（連接的`rateLimitedUntil`現在是未來的）與抑制`transientRateLimitedProviders`失敗的相同保護相結合（請參閱“兩階段設計”和`targetExhaustion.ts`中`isAgentrouterConnectionQuotaScope` NOT `src/sse/services/auth.ts:1238` `open-sse/services/combo.ts:1005-1013` `combo.ts` `allowRateLimitedConnection` `rateLimitedUntil` `:2734-2738`剩餘分支要么選擇不同的、仍然合格的代理路由器連接，要么因沒有可用憑證而失敗—它不會強制返回到該分支剛剛冷卻的連接。

### 兩階段設計：狀態重述，然後分類

狀態重述 (`upstreamStatusRestatement.ts`) 和提供者分類規則 (`open-sse/config/providerErrorRules.ts`、 `providerRuleRegistry`) 是單獨的註冊表，它們都以提供`open-sse/services/accountFallback.ts` `checkFallbackError()`和`connection`標記為關鍵，但它們在不同的位置運行並服務於不同的目的：重述會在`chatCore.ts`早期重寫HTTP `scope` ；分類規則選擇後備`reason` `provider` `model`

分類規則只能看到完整的錯誤**文字**（需要匹配`额度不足`等正文標記）對於`providerErrorRules.ts` —中的`FULL_TEXT_RULE_PROVIDERS`名單中列出的提供者，目前僅`"agentrouter"`。對於每一個其他人**內建目錄**提供者， `checkFallbackError`只向`getProviderErrorRuleMatch`提供結構化錯誤（`{code, type}`），這對於header/status/code-based規則來說足夠了，但對正文標記視而不見。幫助器`resolveRuleMatchBody()`執行此選擇：對於列入白名單的提供者，提供完整的錯誤文字，否則為結構化錯誤。添加一個**內建**`FULL_TEXT_RULE_PROVIDERS`的提供者是一個明確的每個提供者選擇加入的—它的存在是為了使不在清單中的每個提供者的預設路徑保持逐字節不變。

規則的`scope` (`model` / `provider` / `connection`) 是與`FULL_TEXT_RULE_PROVIDERS`分開的選擇加入： `checkFallbackError`僅將其表面為`fallbackResult.ruleScope`，下游消費者僅將其視為除資訊標籤之外的任何內容，對於同一文件中`HONORS_RULE_LOCK_SCOPE_PROVIDERS`白名單中的提供者（透過`honorsRuleLockScope()` —目前僅透過`"agentrouter"`控）。請參閱上面的“重述的配額錯誤”，以了解一旦提供者位於該允許清單中， `scope: "connection"`匹配實際上會執行什麼操作。

**#11104 —操作員聲明的規則會繞過兩個允許清單。**操作員可以在執行時透過`settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) 聲明每個提供者的規則，而無需編輯此檔案。將操作員規則設在`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` —允許清單後面，旨在保護**預設**內建目錄規則—的行為將使設定機制對每個提供者都無效，除了已經列出的提供者之外，因為聲明規則已經是運營商的明確選擇加入。 `resolveRuleMatchBody()`和`honorsRuleLockScope()`都首先檢查`hasOperatorRuleForProvider()` ：具有運算符規則的提供者獲取原始錯誤文字並遵守其聲明的`scope` ，無論它是否也出現在任一白名單中。

**運營商聲明的規則**(`OperatorProviderErrorRule`)：每個規則都有一個可選的`status`和一個可選的`match` （錯誤文字的簡單、不區分大小寫的子字串，絕不是RegExp，因此它不會導致ReDoS），並且必須至少設定兩者之一。當兩者都設定時，它們是「與」；省略的欄位匹配任何內容，因此`{match: "insufficient_quota"}`匹配攜帶該代碼的任何狀態。第一個匹配的規則獲勝。 `cooldownMs`接受最長 30 天；總共最多 50 條規則。

**包羅萬象的預設值**（`settings.providerErrorDefaults`、選擇加入、透過`setOperatorProviderErrorDefaults`設定）： `{[provider]: {cooldownMs, scope?, reason?}}`和`cooldownMs`從 1 分鐘到 30 天。僅當沒有操作員規則和內建目錄規則匹配時，並且僅適用於 402、403、408、429 和 5xx 錯誤，才套用預設值。請求形狀錯誤（400、404、409、413、422）和裸 401 保留自己的處理方式。如果沒有明確的`reason`，原因來自於狀態，與`classifyError`做法相同。聲明預設值算作`hasOperatorRuleForProvider()`的運算子規則，因此遵守其`scope` （預設`"connection"`）。預設值的有效冷卻時間是其`cooldownMs`和提供者自己的重試提示（`Retry-After`、 `x-ratelimit-reset`或正文中的重置提示，當連接冷卻設定「使用上游重試提示」開啟時引擎遵循的相同提示）中較長的一個，因此預設值可以延長較短的上游提示，但永遠不會縮短真正的重置。顯式運算符規則保持其精確的`cooldownMs`。規則和預設值都不會繞過`markAccountUnavailable`中的連接冷卻時間保護：活動的、較長的冷卻時間永遠不會縮短，終端狀態也永遠不會被覆蓋。在`checkFallbackError`中較早運行的內建文字偵測器（積分耗盡、每日配額、帳戶停用）仍然優先考慮其自己的短語。

**HTTP 400 從未諮詢過已知間隙— `providerRuleRegistry` 。** `checkFallbackError`的`BAD_REQUEST`分支完全透過自己的模式數組（ `accountFallback.ts`中的`MODEL_ACCESS_DENIED_PATTERNS`、 `CONTEXT_OVERFLOW_PATTERNS`等）對狀態 400 進行分類，並在到達其上方的`configuredRule`/`getProviderErrorRuleMatch`分支之前返回。使用`status: 400`內建目錄規則（或運算子規則）在語法上是有效的，但永遠不會觸發。今天沒有現有的規則以 400 為目標，因此生產中的任何內容都不會影響— ，但未來的 400 規則需要首先觸及此分支，這比添加規則更大的更改（它為已經依賴模式數組行為的每個提供者重新分類 400），並且超出了單個提供者規則添加的範圍。

### 新增的配額錯誤網關

1. 在`statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) 註冊一個規則陣列。保持`textMarkers`提供者特定；切勿重複使用與`CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) 衝突的通用英語短語。
2. 可以選擇在`open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) 中註冊分類規則以選擇正確的鎖定範圍（`connection`表示帳戶範圍的配額， `model`表示每個模型的錯誤）。此步驟僅在其規則需要完整錯誤文字（正文標記）的提供者的生產中生效：將提供者 ID 新增至相同檔案—中的`FULL_TEXT_RULE_PROVIDERS` ，否則`checkFallbackError`只會處理結構化`{code, type}`錯誤的規則，且正文文字規則永遠不會符合即時流量。純粹在`status`/`headers`上匹配的規則（例如 Opencode 或 Minimax）不需要此選擇加入。另外，如果規則聲明了`scope: "connection"`並且意圖是實際的連接範圍冷卻加上相同請求組合跳過（不僅僅是資訊標籤），請將提供者 id 添加到同一文件中的`HONORS_RULE_LOCK_SCOPE_PROVIDERS` —這就是`markAccountUnavailable()` (`src/sse/services/auth.ts`) 和`applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`) 中`isAgentrouterConnectionQuotaScope()` -style消耗的門控；如果沒有它， `scope`仍然對其`fallbackResult.ruleScope`進行流。
3. 新增鏡像`tests/unit/upstream-status-restatement.test.ts`和`tests/unit/agentrouter-error-rules.test.ts`單元測試（包括非永久/非creditsExhausted 防護，以及—如果提供者需要白名單—測試，斷言`resolveRuleMatchBody()`僅傳回該提供者的全文）。

不需要對`chatCore.ts`、 `classifyError`或組合進行任何更改。

#### 出口桶鎖 (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` （opencode 系列）中的提供者被視為 IP-bucketed 上游（opencode 免費層是 IP-bucketed，而不是 account-bucketed —請參閱#9611）： status-429分類為`quota_exhausted`**或者**`rate_limit_exceeded`會冷卻最後已知出口IP與失敗連接的每個允許清單系列連接，然後輪換可以嘗試它們—避免N-1保證失敗的上游呼叫（與#10460/#10525形狀相同）。 `rate_limit_exceeded`是故意包含的：在`markAccountUnavailable`路徑上，特定於 opencode 的規則永遠不會匹配（沒有headers/body交給`checkFallbackError`， opencode 不在`FULL_TEXT_RULE_PROVIDERS`中），因此，在達到`status_429`規則—且無配額文本之前，其主體攜帶訂閱配額文本（「達到每月使用限製」）的`quota_exhausted` `buildSubscriptionQuotaFallback`分類429（普通速率限制）透過`status_429`規則`accountFallback.ts`為`rate_limit_exceeded` ，並且仍然冷卻IP系列。對於列入許可名單的提供者，IP 桶速率限制與配額耗盡是相同的訊號。誠實的限度：

- **盡力而為**：鎖從`proxy_logs`解析連接的最後已知`egress_ip` （24 小時窗口，同步，無快取）。冷快取（出口IP從未探測到）或沒有行→失敗的連接仍然由分支冷卻（像今天一樣記錄），只是沒有同級被鎖定。
- **永不終結**：冷卻時間是續訂配額視窗（`testStatus: "unavailable"`）；永久狀態永遠不會源自 IP 級訊號。 `disableCooling`連線完全跳過該分支。
- **允許清單系列的鎖定粒度更改**：這是一個範圍變化，而不僅僅是同級優化。 opencode 是一個`passthroughModels`提供者，因此在此分支之前，429 產生了每個模型的鎖定；它現在產生一個連接冷卻—包括運行單一連接且根本沒有同級連接的操作員。這是 opencode 規則表已經宣告正確的粒度（`scope: "connection"`、 `providerErrorRules.ts`），但迄今為止從未兌現，因為 opencode 不在`HONORS_RULE_LOCK_SCOPE_PROVIDERS`中。此分支寫入失敗連接的冷卻+ `backoffLevel`本身，鏡像連接範圍的 agentrouter 分支，並返回—每個模型塊和下面的通用路徑永遠不會到達。
- **包括組合**：與 agentrouter 分支一樣，作用域故意忽略組合呼叫者應用於 429 的`persistUnavailableState`/`isCombo`降級。按模型鎖定並不是此作用域的較弱形式，它是錯誤的單位：它沒有提及耗盡的IP，因此組合輪換將繼續燒錄每個同級的一個保證失敗的呼叫。
- **兄弟姊妹安全**：已經終止的同級（banned/credits_exhausted）或已經處於較長冷卻時間的同級永遠不會被覆蓋。
- **獨家許可名單**：擴大`EGRESS_BUCKETED_LOCK_PROVIDERS`是業主的明確決定；沒有通用接線（模式#10334/#10419）。同級查詢綁定相同的允許列表，而不是將其作為SQL文字重複，因此擴大它仍然是一行更改。
- **出口IP旋轉，雙向**：查找視窗（24 小時）比出口 IP 快取TTL （5 分鐘）寬得多，因此「最後已知的IP」是歷史記錄，而不是當前狀態。如果連接的代理在視窗內旋轉，鎖可能會**錯過**一個真正共享的IP （記錄的IP是新的、未耗盡的） —並且對稱地它可能**給已經輪值的兄弟姊妹降溫**來自筋疲力盡的IP。第二種情況會導致兄弟姐妹花費一個冷卻時間；兩者都是基於歷史記錄的查找的盡力限制。
- **成本**： `proxy_logs`的兩次有界掃描（透過`idx_pl_timestamp`進行視窗過濾），僅在 429 頻率。沒有新索引（遷移 134 YAGNI）。在中等大小的真實流量DB副本上測量；高吞吐量實例在同一視窗中按比例保存更多行。

---

## 其他彈性功能

- **22種路由策略**（優先順序、加權、循環、上下文中繼、填充優先順序、p2c、隨機、最少使用、成本優化、重置感知、重置視窗、到期優先順序、淨空、配額加權、嚴格隨機、自動、lkgp、上下文優化、快取優化、融合、管道、jev） —參見[AUTO-COMBO.md](../routing/AUTO-COMBO.md)。
- **重置感知路由**(v3.8.0) —依配額重置時間對連線進行優先排序。
- **後台模式降級**經過聊天完成的— Responses API請求會遺失`background: true`並同步完成，並在日誌中發出警告。直接使用Responses API的提供者尚不支援它：請參閱[故障排除](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored)。
- **動態刀限檢測**當工具數量達到限制時， —會拒絕提供者。
- **緊急後備**—由`OMNIROUTE_EMERGENCY_FALLBACK`控制；操作員可以從「功能標誌」頁面覆蓋它，而無需重新啟動。組合目標和自動探測（儀表板帳戶測試、組合即時測試、評估）從不接受它，因此測試會報告測試帳戶本身的錯誤。

---

## 當OmniRoute本身不可達時

提供者斷路器、連接冷卻和模型鎖定都在網關內運作。如果用戶端無法到達網關，則會出現連線錯誤。 OmniRoute無法攔截該故障。客戶端決定是否重試以及顯示什麼訊息。

OmniRoute失敗很快，且不提供自動客戶端回退。在網關關閉時直接向提供者發送請求會跳過預算、關鍵策略、護欄和請求日誌，並且會在不通知的情況下向使用者自己的提供者帳戶計費。若要使用不含OmniRoute客戶端，請明確切換它：

- `omniroute config disconnect claude` （或`codex`）將客戶端指向其自己的提供者。它在網關停止的情況下工作：它僅編輯客戶端的設定檔並重複使用`<DATA_DIR>/backups/<tool>/`中的備份。
- `omniroute config reconnect claude` （或`codex`）將客戶端指向OmniRoute ，並在連線時儲存設定。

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

<a id="runtime-state--agent-quick-reference"></a>

## 運行時狀態—代理快速參考

> 從`AGENTS.md` → 「彈性運行時狀態」(PR #12743) 中逐字移動，因此代理指南保持在 40k 上下文預算以下。這是上面各部分的面向代理人的濃縮視圖；編號部分仍然是完整的參考。

OmniRoute有三種相關但不同的臨時故障機制。調試路由行為時，保持它們的作用域是分開的。請參閱[3 層彈性圖](../diagrams/exported/resilience-3layers.svg)（來源： [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ）以取得概覽圖。

### 提供者斷路器

**範圍**：整個提供者，例如`glm`、 `openai`、 `anthropic`。

**目的**：停止向在upstream/service層級反覆失敗的提供者發送流量，因此不健康的提供者不會減慢每個請求。

**執行**：

- 核心類別： `src/shared/utils/circuitBreaker.ts`
- 聊天gate/execution接線： `src/sse/handlers/chatHelpers.ts`、 `src/sse/handlers/chat.ts`
- 運行時狀態API: `src/app/api/monitoring/health/route.ts`
- 共享包裝器： `open-sse/services/accountFallback.ts`
- 持久狀態表： `domain_circuit_breakers`

**州**(4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`：允許正常流量。
- `DEGRADED`：預警帶—故障已超過降級閾值，但尚未達到斷路器閾值；交通仍暢通，儀表板顯示警告。有效的連線測試或沒有新故障的安靜視窗將其傳回給`CLOSED` （`docs/architecture/RESILIENCE_GUIDE.md`有該視窗）。
- `OPEN`：提供者被暫時阻止；呼叫者取得提供者電路開放回應或組合路由跳到另一個目標。
- `HALF_OPEN`: 重置逾時已過；允許偵測請求。成功關閉斷路器，失敗再次開啟斷路器。

**預設值**（`open-sse/config/constants.ts` → `PROVIDER_PROFILES`，透過`DEFAULT_RESILIENCE_SETTINGS.providerBreaker` `src/lib/resilience/settings.ts` → in `src/sse/handlers/chatHelpers.ts`中的`getCircuitBreaker(provider, …)`消耗）。整體提供者斷路器在`circuitBreakerThreshold` / `circuitBreakerReset`上運作：

| 輪廓  | 降解於 | 開盤於 (`circuitBreakerThreshold`) | 重置（`circuitBreakerReset`） |
| ----- | -----: | ---------------------------------: | ----------------------------: |
| OAuth |    `5` |                                `8` |                         `60s` |
| API鍵 |    `7` |                               `12` |                         `30s` |

`local`設定檔 (`2` Failures / `15s`) 也存在於`PROVIDER_PROFILES`中，但它沒有連接到斷路器： `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) 只接受`oauth`或`apikey`，而`getProviderCategory()` (`open-sse/config/providerRegistry.ts`) 傳回這兩個之一（未註冊的提供者取得`apikey`）。

`PROVIDER_PROFILES`也定義了`providerFailureThreshold` (10/15/2)、 `providerFailureWindowMs` (15/30/5 min) 和`providerCooldownMs` (5/10/1 min) — OAuth/API key/local，其中局部值是惰性的，原因與上述相同：這些為**選擇加入全球提供者冷卻時間的窗口**（`PROVIDER_COOLDOWN_ENABLED`，預設為關閉） — `open-sse/services/providerCooldownTracker.ts`中的提供者等級條目僅在`providerFailureWindowMs`內的`providerFailureThreshold`失敗後才算作冷卻，然後為`providerCooldownMs`冷卻。它們是NOT實時斷路器的閾值—不會根據期望的斷路器行為來調整它們。每個預設值都可以透過`OMNIROUTE_PROVIDER_BREAKER_*`和`OMNIROUTE_CIRCUIT_BREAKER_*`環境變數覆蓋；運行時精確的參考表位於`docs/architecture/RESILIENCE_GUIDE.md`。

只有提供程式層級的故障狀態才應使提供者斷路器跳脫：

```ts
(408, 500, 502, 503, 504);
```

不要因正常的account/key/model錯誤（如大多數`401`、 `403`或`429`情況）而觸發整個提供者斷路器。這些通常屬於連接冷卻或模型鎖定。通用 API 金鑰提供者`403`應該是可恢復的，除非它被分類為終端provider/account錯誤。

斷路器使用延遲恢復，而不是後台計時器。當`OPEN`過期時， `getStatus()`、 `canExecute()`和`getRetryAfterMs()`等讀取會將狀態刷新為`HALF_OPEN`，因此儀表板和組合候選建構器不會永遠排除過期的提供者。

### 連接冷卻

**範圍**： 一位提供者connection/account/key.

**目的**：暫時跳過一個壞的key/account同時允許同一提供者的其他連線繼續服務請求。

**執行**：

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
- 如果一個提供者金鑰失敗，但其他提供者金鑰應該可以工作，則優先選擇連接冷卻而不是提供程式斷路器。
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
