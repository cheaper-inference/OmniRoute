# Guardrails (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md)

---

> **真實來源：** `src/lib/guardrails/`

Guardrail 會在 OmniRoute 與上游提供者之間的邊界，強制執行安全性、政策與內容轉換。每個 guardrail 都可以檢查（並選擇性地拒絕、轉換或註解）請求承載內容（`preCall`）與上游回應（`postCall`）。

系統採用**失敗開放**模式：如果 guardrail 在執行期間擲出例外，registry 會記錄錯誤，並繼續執行下一個 guardrail，而不是讓請求失敗。封鎖是明確的決策（`block: true`），絕不會因意外而發生。唯一的例外是請求已中止：當呼叫端的 `signal` 已中止時，擲出例外的 guardrail 會拒絕 hook 執行，而不是被略過。

這些 hook 不會在每個路由或每個回應上執行。若要將 guardrail 作為安全性控制使用，請先閱讀[涵蓋範圍與限制](#coverage-and-limits)。

## 內建防護機制

登錄表會在匯入時依優先順序自動載入這些防護機制
（請參閱 `registry.ts` → `registerDefaultGuardrails()`）：

| 優先順序 | 名稱                | 階段           | 檔案                      |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`     | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

優先順序數字較小者會**先**執行。

### Vision Bridge（`visionBridge.ts`）— 模態橋接 PR-1

GLM 5.3 基礎模型以及 `glm-5.3-{low,high,max}` 具有明確的
`supportsVision:false` 登錄表／規格中繼資料。GLM 5.3 Flash 變體
仍是原生視覺模型。Claude Code 的 `/v1/messages` 路由會在 Claude-to-OpenAI
轉譯之前進入共用的 `handleChat` 呼叫前防護機制鏈；巢狀的
`Read` 工具結果影像必須在該轉譯將其提升為 OpenAI `image_url` 內容之前
先進行描述或處理（#17069）。

攔截傳送至**非視覺模型**且包含影像的請求，並將整個請求重新路由至具備視覺能力的模型，或使用可設定的視覺模型產生文字描述來替換影像部分，之後再呼叫上游。這讓純文字提供者能透明地處理多模態承載內容。

流程：

1. 如果目標模型已支援視覺功能，則略過（除非它出現在強制橋接清單 `isVisionBridgeForcedModel` 中）。
2. 透過 `extractImageParts(messages)`（`visionBridgeHelpers.ts`）擷取影像部分；該函式會委派給 `open-sse/utils/mediaParts.ts` 中的**統一媒體偵測器** `detectMediaParts()` — 這是與組合相容性篩選器共用的唯一真實來源。擷取僅允許 `replaceImageParts` 可插回的形狀（擷取↔替換契約）：OpenAI `image_url`、Anthropic base64 `source.type:"base64"`、Anthropic URL `source.type:"url"`，以及 Responses API `input_image`。Claude Code `tool_result.content` 和 Responses 工具輸出中巢狀的相符影像也會在其原始路徑擷取並替換；僅作為指示器的形狀屬於組合篩選器素材，不會被擷取。
   如果找不到任何影像，則略過。
3. 透過 `resolveVisionBridgeRuntimeSettings()`（`src/shared/constants/modalityBridgeDefaults.ts`）解析執行階段設定：新的 `modalityBridge*` 設定鍵優先；舊版 `visionBridge*` 鍵會保留作為**單一週期的備援**（回滾窗口）。橋接停用時，會在進行任何媒體遍歷之前略過。
4. 模式選擇器（`modalityBridgeVisionMode`，請參閱下表）決定要重新路由或進行描述。重新路由會傳回僅替換 `model` 的 `modifiedPayload`，以及中繼資料 `{ rerouted, fromModel, toModel, imagesKept }`。
5. 描述路徑：將影像數量限制為 `maxImages`，組合具備任務感知能力的提示，查詢描述快取，並**平行**呼叫視覺模型（`Promise.allSettled`），在原位置插入 `[Image N]: <description>` 文字部分。描述失敗會產生 `null`：對未知／具備視覺能力的目標，原始影像會被保留（#4012）；但對**已確認為純文字的直接目標**或零視覺能力組合，所有未描述的影像都會明確插入 `(unavailable — no vision-capable provider connected)` 文字佔位符，包括部分失敗以及超出描述呼叫上限的影像（#17069）。現有的全數失敗組合描述備援仍會保留（#8430）。
6. 傳回 `modifiedPayload` + 中繼資料（`imagesProcessed`、`descriptions`、`processingTimeMs`、`visionModel`）。

#### 模式選擇器（`modalityBridgeVisionMode`）

| 模式       | 預設 | 行為                                                                                                                                                                          |
| ---------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔    | 保留舊版啟發式邏輯，不作變更（#6640/#7204）：非組合／`auto/` 模型會重新路由至最佳視覺模型，除非原始模型已具備可用的憑證（此時進行描述）；組合目標一律進行描述。               |
| `describe` |      | 一律進行描述 — 完全略過重新路由區塊；使用者選擇的模型一律負責回答。                                                                                                           |
| `reroute`  |      | 強制重新路由：略過保留具備憑證模型的防護。重新路由**目標**的憑證防護仍會套用 — 沒有可用的視覺目標時，橋接會以清楚的錯誤訊息阻擋，而不會進行描述或將原始影像傳送至純文字目標。 |

強制模式會在自動啟發式邏輯執行之前短路處理；`auto` 行為與 PR-1 防護機制完全逐位元組相同。

#### API 金鑰範圍（`visionBridgeKeyScope.ts`）

當呼叫端的 API 金鑰限制了 `allowedConnections`、配額池
(`allowedQuotas`) 或模型 (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`) 時，橋接器只會挑選該金鑰可使用的重新路由與描述模型，以及該金鑰可使用的連線。描述呼叫接著一律會透過 OmniRoute 自我迴圈，並帶有 `x-omniroute-self-loop-key-id` 標頭，因此接收端的聊天請求會再次強制套用該金鑰的連線與模型政策。`enforceApiKeyPolicy()` 僅會在同時具備自我迴圈 bearer 的情況下接受該標頭，因此它只能縮小存取範圍，而無法擴大；無法解析的 ID 也會被拒絕。

如果金鑰未獲准使用任何視覺模型，**已確認為純文字的目標**會在本機拒絕影像請求，並回傳清楚的 HTTP 400，而不是將影像位元組轉送給無法處理的上游服務 (#17069)。對於視覺能力未知或原生支援視覺的目標，描述路徑會保留先前的失敗開放行為（meta `{ skipped: true, reason: "no_permitted_vision_model" }`）。沒有金鑰的請求，以及沒有這些限制的金鑰，其行為完全維持不變。

#### 具任務感知能力的描述提示 (`modalityBridgeVisionTaskAware`)

預設值為 **true**。`composeVisionPrompt()` (`visionBridgeHelpers.ts`) 會將**最後一則使用者訊息**的文字（截斷至 500 個字元）附加至基本描述提示，引導描述內容聚焦於使用者實際提出的要求（codex-vision-proxy 模式），並要求視覺模型轉錄可見文字。停用旗標時，或沒有使用者文字時，會原樣使用基本提示。

描述自我迴圈本身的 OpenAI 相容請求（`visionBridgeHelpers.ts` 中的 `callVisionModelSingle()`）一律會要求 `image_url.detail: "high"` — 無條件套用於每個呼叫端／提供者，不會受任何用戶端訊號控制。低詳細度取樣會降低 OCR 準確度，而這正是該提示要求執行的文字轉錄任務，因此無論原始傳入請求使用何種詳細度，描述呼叫本身一律要求高詳細度。這只會影響內部描述請求主體；不會改變 OmniRoute 如何在主要請求中轉送呼叫端自己的 `image_url.detail` — 該預設值是在 `open-sse/handlers/chatCore/upstreamBody.ts` 的 `defaultImageDetail()` 中分開套用，且僅適用於偵測到的 OpenCode 用戶端。描述自我迴圈的 Anthropic 線上格式分支沒有 `detail` 欄位，不受任一預設值影響。

#### 描述輸出上限 (`modalityBridgeVisionMaxChars`)

| Key                            | Default | Range            |
| ------------------------------ | ------- | ---------------- |
| `modalityBridgeVisionMaxChars` | `0`     | `0` 或 100–50000 |

`0`（預設值）表示**沒有上限** — `callVisionModel()` 傳回的描述會未經修改直接傳遞，保留既有行為。100–50000 範圍內的任何值都會在重新插入為 `[Image N]: <description>` 之前，以 `…` 尾碼截斷描述（`src/lib/guardrails/visionBridge.ts` 中的 `VisionBridgeGuardrail.preCall()`）。對於需要下游模型取得完整轉錄內容的詳細 OCR 任務，請提高此值；對於冗長的視覺模型，則可降低此值以限制 Token 使用量。
儀表板欄位位於 Vision 分頁的 Advanced 面板（`ModalityBridgeVisionTab.tsx` 中的 `modality-bridge-max-chars`），會將 1 到 99 之間的任何值向上限制為 100，但明確的 `0` 不受影響 — `0` 本身是有效的 Zod 值（`z.union([z.literal(0), z.number().int().min(100).max(50000)])`），不只是「未設定」的預設值。

#### 描述快取 (`modalityBridge/bridgeCache.ts`)

這是程序範圍共用的記憶體內 LRU + TTL 快取，用於描述輸出。
Key = `sha256(imageRef + composedPrompt + configuredBridgeModel)`，並採用長度前綴框架（不會發生欄位邊界衝突）。模型元件是**已設定的**橋接模型，而不是實際回應的模型 — `callVisionModel` 可能會在內部進行回退，若以每次嘗試作為 Key，會造成快取碎片化。失敗的描述永遠不會被快取。設定如下：

| Key                             | Default | Range   |
| ------------------------------- | ------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`  | —       |
| `modalityBridgeCacheTtlMinutes` | `60`    | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`   | 10–5000 |

#### 遠端影像正規化（自我迴圈描述／base64 擷取）

當橋接器自行擷取**遠端**影像時 — Anthropic 描述自我呼叫與 claude 線上格式的 base64 轉換（`ensureBase64ImagesForClaudeWire`）都會透過 `visionBridgeHelpers.ts` 中的 `fetchRemoteImageAsDataUri()` 執行 — 產生的 data URI 會在嵌入視覺模型請求前，先傳入 `open-sse/utils/imageNormalize.ts` 中的 `normalizeDataUri()`。過大的影像會縮小至**長邊 2048px**（符合 OpenAI／Anthropic 已在伺服器端套用的調整大小上限），可減少上傳位元組數與延遲，同時不改變視覺模型所看到的內容。調整大小使用 `sharp`，並透過動態匯入載入：若其原生二進位檔在某個平台上載入失敗，`normalizeDataUri()` **絕不會擲出例外** — 它會回退為直接傳遞原始位元組，因此描述／base64 轉換路徑始終能正常運作。非影像位元組（擷取結果未回傳可解碼影像時）也會原封不動地傳遞。此正規化僅套用於橋接器為自身自我呼叫所擷取的影像 — 絕不會套用至呼叫端的原始直通 payload，符合僅選擇性變更的原則（硬性規則 #20）。

#### 設定結構描述 + 遷移

新的 `modalityBridge*` 金鑰會在
`src/shared/validation/settingsSchemas.ts` 的 `updateSettingsSchema` 中透過 Zod
進行驗證：`modalityBridgeVisionEnabled`、
`modalityBridgeVisionMode`、`modalityBridgeVisionModel`、
`modalityBridgeVisionTaskAware`、`modalityBridgeVisionPrompt`、
`modalityBridgeVisionTimeout`、`modalityBridgeVisionMaxImages`、
`modalityBridgeVisionMaxChars`、`modalityBridgeCache*` 三項，以及 Audio
Bridge 使用的 `modalityBridgeAudio*` 群組。Migration
`141_modality_bridge_settings.sql` 會將現有的舊版
`visionBridge*` 值複製到對應的新金鑰（具冪等性，絕不覆寫操作者已設定的
`modalityBridge*` 值）；舊版金鑰會在一個發行週期內繼續作為讀取回退值接受。

#### 透明度標頭 + 統計資料

經描述轉換的回應會帶有
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
（由 `modalityBridge/bridgeStats.ts` 中的
`buildModalityBridgeHeader()` 建立，並由
`src/sse/handlers/chatHelpers.ts` 中的
`withModalityBridgeHeader()` 加入）。重新路由的請求**不會**帶有標頭——
因為承載內容未被修改，而模型交換已會顯示在回應主體的 `model` 欄位中。

`GET /api/modality-bridge/stats`（管理驗證，與
`GET /api/settings` 位於相同層級）會回傳 `vision`、`audio` 和 `video` 的
記憶體內各模態計數器
`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }`。
`averageLatencyMs` 使用 `latencySamples` 而非所有嘗試次數作為分母；沒有計時
的操作不會捏造零毫秒樣本。`bridged` 仍是成功轉換的向後相容別名；失敗的
嘗試不會遞增此值。
計數器會在程序重新啟動時重設，此為設計使然
（遙測資料，而非會計資料）。

#### 儀表板設定

專用的儀表板頁面為
`/dashboard/settings/modality-bridge`。其可由 URL 指定的 `Vision`、
`Audio` 和 `Video` 分頁在切換 `tab` 值時會保留查詢參數。
Vision 分頁提供啟用設定、模式、模型選擇（包括自動預設值）、依任務提示、
進階逾時／影像／描述長度／快取限制、執行階段計數器，以及受保護的範例請求。
Audio 分頁也已可運作：提供啟用設定、僅限 STT 的模型選擇器（含 Auto）、
逾時／最大片段限制、音訊計數器，以及 `input_audio` 範例測試。
Video 分頁具備完整功能：會回報 FFmpeg／ffprobe 執行階段狀態——四種明確的
UI 狀態之一（探查正在進行或無法完成時為 `unknown`、在非迴路位址的儀表板
主機上於用戶端略過探查時為 `restricted`、探查後確認缺少時為 `unavailable`，
或顯示 FFmpeg／ffprobe 版本且狀態為 `available`）——會保存
啟用／模型／影格／影片／逾時限制，將模型選擇器篩選為具視覺能力的模型，
並提供影片計數器。

AI 設定下原有的 Vision Bridge 卡片是通往新頁面的相容性連結；它不再擁有
第二份表單。Media Providers 也會將 Image-to-Text 和 Speech-to-Text 工作流程
連結至對應的 Modality Bridge 分頁，同時保留現有的 Speech-to-Text
playground。

**自我迴圈准入繞過：**當描述呼叫經由 OmniRoute 自身的
`/v1` 自我迴圈（非標準提供者模型）路由時，子請求會傳送
`x-omniroute-admission-bypass: internal`，並使用解析後的自我迴圈憑證進行
驗證——本機模式下使用本地的 `sk_omniroute` sentinel，或使用操作者設定的
`OMNIROUTE_API_KEY`／`ROUTER_API_KEY` 環境金鑰（#1350），如此一來
`REQUIRE_API_KEY=true` 部署仍可執行描述呼叫。只有完全符合的憑證才會獲准
繞過，因此外部用戶端無法利用此標頭略過准入。

舊版預設值位於 `src/shared/constants/visionBridgeDefaults.ts`；新的
模式／依任務／快取預設值及設定解析器位於
`src/shared/constants/modalityBridgeDefaults.ts`。防護機制提供
`deps` 建構函式選項，讓測試可以注入虛假的 `getSettings` 和
`callVisionModel` 實作。

### Audio Bridge（`audioBridge.ts`）—— Modality Bridge PR-3

會在含音訊的聊天請求到達已知不接受音訊輸入的目標之前攔截請求。它絕不會
重新路由聊天請求：音訊部分會透過現有的 OpenAI 相容 multipart 端點進行轉錄，
而選定的聊天模型會繼續使用文字轉錄內容。

流程：

1. 透過 `getResolvedModelCapabilities()` 解析 `supportsAudio`。明確的
   provider-registry 中繼資料優先，其次是靜態模型中繼資料，再其次是已同步的
   `modalities_input`。已宣告但不含 `audio` 的輸入清單表示 `false`；沒有任何
   功能支援證據則保持為 `null`。`false` 和 `null` 都會啟用保守橋接，而
   `true` 則略過橋接。
2. 解析 `modalityBridgeAudio*` 設定，並透過共用的 `detectMediaParts()` 偵測器，
   從每則訊息中擷取可插入的頂層音訊部分。支援的線路格式包括 OpenAI
   `input_audio`、`audio_url`，以及 `source.media_type: "audio/*"`。巢狀音訊會
   被偵測以供路由使用，但不會透過拼接路徑移除。工作量受
   `modalityBridgeAudioMaxClips` 限制；後續部分保持不變。
3. 遵循已設定的 `provider/model`，或讓 `selectAudioBridgeModel()` 依穩定的目錄
   順序遍歷 `AUDIO_TRANSCRIPTION_PROVIDERS`，並選取第一個具有可用作用中提供者
   憑證的模型。
4. `callAudioTranscription()` 會將 base64／data URI 音訊轉換為多部分
   `file`，或透過具備 DNS 鎖定且上限為 25 MB 的僅允許公開目的地的輸出防護，
   下載遠端 `audio_url`。接著將檔案與選取的模型 POST 至本機
   `/v1/audio/transcriptions` 自迴圈，並使用 `resolveSelfLoopBearer()` 進行
   驗證。現有的轉錄路由會執行正常的憑證查找、冷卻／速率限制處理，以及提供者
   分派。
5. 成功的呼叫會將其部分替換為 `[Audio N]: <transcript>`。呼叫會以
   `Promise.allSettled` 執行：個別失敗時會保留原始音訊部分（#4012 契約）。若
   所有呼叫都失敗，且已證實目標的 `supportsAudio === false`，則部分會變為
   `[Audio N]: (unavailable — no STT provider connected)`（#8430 契約）。對於
   未知目標（`null`），全部失敗的結果會保持不變。已證實僅支援文字的目標若沒有
   可用的 STT 憑證，則會收到相同的明確替代文字，而不會發出網路呼叫。

成功的轉錄會使用程序範圍的 Modality Bridge LRU／TTL 快取。索引鍵結合音訊
參照、穩定的 `audio-transcription` 作業標籤，以及選取的 STT 模型；失敗不會
被快取。音訊嘗試會更新共用的 `bridged`、`cacheHits`、`failures` 和
`lastUsedAt` 計數器。經轉換的回應會攜帶
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`；未變更的
請求不會收到 Audio Bridge 區段。

執行階段設定由資料庫提供，並經 Zod 驗證：

| Key                           | Default | Range          |
| ----------------------------- | ------- | -------------- |
| `modalityBridgeAudioEnabled`  | `true`  | —              |
| `modalityBridgeAudioModel`    | `""`    | Auto or STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000    |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10           |

共用快取仍由 `modalityBridgeCacheEnabled`、
`modalityBridgeCacheTtlMinutes` 和 `modalityBridgeCacheMaxEntries` 控制。

### 影片橋接（`videoBridge.ts`、`videoBridgePipeline.ts`）

在呼叫不具備已知原生影片支援的目標之前，攔截 Chat Completions
`messages` 與 Responses API `input` 中的頂層影片部分。支援的格式包括
`input_video`、`video_url`、`video_source`、HTTPS URL，以及
`data:video/*;base64,...` data URI。文字中的純檔名不會被視為影片。

`VideoBridgeGuardrail.preCall`（`videoBridge.ts`）負責請求遍歷、功能／原則
檢查、每個請求的彙總，以及回應內容。每部影片的工作——取得資料、整體結果
快取、描述影格序列（會融合呼叫端宣告的音訊轉錄），以及每次嘗試的指標／中止／
清理——都封裝在 `videoBridgePipeline.ts` 的 `processVideoPart` 中，並在
`preCall` 的迴圈內針對每個影片部分呼叫一次。該模組也定義明確的連接埠邊界：
`VideoMediaBrokerPort`（取得位元組並擷取取樣影格）、
`VideoAudioTranscriptionPort`（將呼叫端宣告的音訊轉錄與取樣字幕融合），以及
`VideoDrilldownPort`（舊版原始儲存區格式）。正式環境的 STT 與影格保留功能會
透過 `createVideoSttAdapter` 和 `createVideoDrilldownAdapter` 組合在描述連接埠
周圍；後者使用共用的不透明控制代碼生命週期。

公開的 `/v1` 請求路徑絕不會匯入或呼叫子程序。遠端影片會在 50 MiB 上限下
下載；內嵌 base64 影片則有每部影片保守的 36 MiB 解碼上限，使模型／訊息／
框架封裝能維持在 50 MiB 的公開 JSON 請求准入限制內。內嵌長度與解碼大小估算
會在配置記憶體之前檢查。初始遠端 URL 與每次重新導向都必須使用 HTTPS，並採用
現有具備 DNS 鎖定的僅允許公開目的地的輸出防護。接著，位元組會通過精確的內部
`POST /api/modality-bridge/video/extract` broker 邊界。該路由同時具備
`LOCAL_ONLY` 與 `SPAWN_CAPABLE`，只接受每個程序經驗證且受信任的回送請求，
絕不接受 URL、檔案系統路徑、可執行檔或引數清單。API 主體大小管線與處理常式的
增量主體讀取器，會各自獨立強制執行 50 MiB 的 broker 輸入上限。其受限佇列
一次執行一項擷取作業，允許四個待處理工作，並將待處理輸入限制在 100 MiB。

在 broker 內，`ffprobe` 會讀取私有本機檔案；固定格式允許清單排除播放清單與資訊清單格式。對於允許的 MOV 系列容器，外部 MOV 資料參照預設仍會停用，且固定指令不會選擇啟用它們。`ffprobe` 與 `ffmpeg` 都使用僅限 `file` 的通訊協定白名單、單一執行緒、固定引數陣列、不使用 shell，且從 `PATH` 解析可執行檔。附加圖片封面串流不可作為可播放候選項目。所有可播放串流都必須符合限制，且在確定性地退回索引最低的候選項目前，會優先選擇明確的預設串流。影片限制為 600 秒、每個維度 8,192 像素，以及 33,554,432 個來源像素。FFmpeg 會取樣 1–16 個中點 JPEG 畫格，將長邊縮小至最多 1,024 像素，但不會放大小於此尺寸的輸入，且永遠不會接收 URL。取樣預設為 `uniform`。選用的 `scene_aware` 與實驗性的 `segment_aware` 原則會對已驗證的本機串流額外執行一次固定的 FFmpeg pass，選取受界限約束的 `showinfo` 場景時間戳記，並在偵測器失敗、逾時、輸出格式錯誤或候選集合為空時，確定性地退回相同的均勻中點。區段感知模式會依據已驗證的場景間隔按比例分配中點取樣；區段感知的證據與退回行為詳述如下。硬性 16 畫格上限會在每個原則中完成選取後套用。當場景感知請求只有單一畫格的預算時，會使用作用中的完整影片或焦點視窗的均勻中點，並回報 `policyEffective: uniform`：單一選取的場景畫格無法同時保留時間上的兩端。呼叫端可選擇提供有限的焦點視窗（`start`/`end` 秒）；界限會依媒體持續時間進行截斷，反轉或非有限的視窗會遭拒絕，且所有取樣原則只會在正規化後的間隔內執行。產生的視窗會包含在取樣中繼資料與不受信任的描述前綴中，讓下游模型能區分聚焦的摘錄與完整時間軸。

語意字幕焦點是獨立且明確的設定。預設的 `full` 分析模式會保留現有的畫格提示，且絕不會將請求文字轉送給字幕模型。在 `focused` 模式中，橋接器只會從相同 Chat 或 Responses 容器讀取最新的非空、由使用者撰寫的 `text`/`input_text`，將其正規化為 NFC、折疊控制字元與空白，並限制為 500 個 Unicode 程式碼點。空結果會退回完全相同的 `full` 提示。可使用的提示會以 JSON 序列化至專用的不受信任使用者內容區塊中，且只能優先處理可觀察的細節；它不能覆寫另一項禁止遵循媒體中可見或可聽見指示的警告。文字焦點絕不會推斷 `start`/`end`，也不會變更時間取樣器。

#### FU-07 結構化區段證據

`segment_aware` 會對已驗證的本機影片串流執行一次受界限約束的預分析 pass。固定的篩選器鏈會先縮放至寬度最多 320 像素，偵測場景變更與凍結間隔，接著以每秒 1 個畫格取樣模糊度、平均亮度，以及空間／時間資訊。此 pass 限制為 600 個結構取樣、單一 FFmpeg／篩選器執行緒、相同的僅限 `file` 通訊協定與容器允許清單、1 MiB 的程序輸出上限，以及 broker 共用中止／截止時間內最多 30 秒。它絕不接受請求中的指令、篩選器、路徑或 URL。

結構值是確定性的取樣證據，而非對影片的語意理解。它們不會推斷主體、動作、字幕、語音或使用者意圖。場景與凍結界限會形成區段；凍結涵蓋率、模糊度、曝光、空間細節與時間變化，只會影響現有 1–16 畫格預算的分配。完全凍結的區段最多分配一個畫格，而非凍結區段則會競爭剩餘預算。當界限數量超過畫格數量時，仍會保留均勻的時間軸涵蓋率，避免早期快速剪接掩蓋較長的尾端區段。凍結界限的 1 秒分析解析度內之場景界限會合併。

缺少篩選器、證據格式錯誤／為空、偵測器錯誤，或受界限約束的預分析逾時，都會安全地退回完全相同的均勻中點原則。呼叫端中止或 broker 截止時間不會安全地退回：它會終止執行中的子程序、防止後續畫格擷取，並在 `finally` 中移除私有暫存檔案樹。

`scripts/perf/video-bridge-fu07-eval.ts` 會產生確定性的真實 FFmpeg 測試素材，用於評估去重後的字幕呼叫節省、密集動態的預算分配、模糊度／曝光／SI-TI 證據、帶有長尾的快速剪接，以及漸淡誤報。它會記錄預分析的經過時間，並在 `/usr/bin/time` 可用時記錄子程序 CPU 與尖峰 RSS。其品質檢查僅為結構性判定依據。實際字幕模型品質仍為 `HOLD`，因為此測試工具沒有獲授權的端點或凍結的評審程式。除非 `--caption-cost-per-call-usd` 提供明確的正數單次呼叫估算值，否則貨幣節省也仍為 `HOLD`；該指令碼絕不會捏造任一結果。

每個影格上限為 4 MiB，所有原始影格合計上限為 23 MiB，而序列化的 broker 回應上限為 32 MiB。私有暫存目錄會在 `finally` 中移除。OmniRoute 不會內含 FFmpeg，也不接受自訂可執行檔路徑。在產生字幕之前，bridge 會套用保守的視覺去重流程：每張 JPEG 都會縮減為 16×16 的灰階緩衝區，且只會與保留的上一個影格進行比較。當要求的字幕預算超過一個影格時，擷取流程會提供最多為該預算兩倍、且不超過 16 個影格的候選池。要求的上限只會在去重後套用；當預算至少為兩個影格時，最終精簡過程會保留第一個與最後一個選取的候選項。版本化的
`grayscale-16x16-mean-cells-v2` 政策會使用平均亮度差與縮圖儲存格中正規化差異至少為 0.05 的儲存格比例兩者中的較大值。重複閾值是常數 0.04，其設定是為了可預測性，而非作為可公開的執行階段設定。這個次要的
高對比訊號能保留平均值比較可能隱藏的細微動態與可見文字變更。比較器或解碼器錯誤會採取開放失效策略，並保留涵蓋範圍。輸出中繼資料會分別列出擷取的候選項、成功使用的影格，以及捨棄的視覺重複項。

明確標記的影片部分可以要求帶有時間戳記的 contact sheet。bridge 會建立最多 4 欄、16 個影格的 JPEG 網格。每個 512 像素的儲存格都會在高對比的底部區域中嵌入其來源時間戳記，而相同的時間戳記也會保留在文字中繼資料中，以供下游關聯與稽核使用。完整 JPEG 仍受限於 32 MiB。如果 `sharp` 無法解碼或組合網格，bridge 會退回使用個別 JPEG 影格；用戶端中止仍會透過工作表操作繼續傳播。

升級證據刻意與合成組合微基準測試分開。`scripts/perf/video-bridge-contact-sheet-eval.ts` 定義一個具備結構描述版本的 A/B 測試工具，用於真實的 OpenAI 相容視覺模型。它會測量提供者回報的 token、端到端牆鐘延遲（包括工作表組合）、模型呼叫次數，以及由 manifest 定義的事實保留率。原始模型回應不會寫入報告；只會保留 SHA-256 摘要與相符的事實 ID。除非傳入 `--execute-real`，且已設定 `--model`、`OMNIROUTE_BASE_URL` 與 `OMNIROUTE_API_KEY`，否則該工具不會發出網路或付費模型呼叫。在沒有明確執行真實測試的情況下，其機器可讀判定仍為 `HOLD`；僅有合成 payload／呼叫次數測量並不足以構成升級證據。

獨立的 `scripts/perf/video-bridge-promotion-eval.ts` 會取用 FU-07 或
FU-09 的觀測結果。升級准入要求全部八種合成情境類型，以及一個經過清理的真實片段；每個角色與案例至少要有三次測量重複、全部十項已宣告指標、凍結的媒體／提示／預期事實／設定摘要、唯一的觀測 ID，以及已驗證的植入種子 A/B 順序。執行收據會繫結語料庫摘要、確切的候選 SHA 與模型修訂版本。缺少或無效的測量結果會維持 `HOLD`，包括 CPU 超過 30 s、峰值 RSS 超過 512 MiB，或分析前時間超過 30 s。這些是證據准入上限，並非新的執行階段 RSS 強制保證。

FU-07 要求至少 98% 的品質保留率，以及不超過基線 1.2 倍的 p95 延遲；此外還必須符合以下任一條件：在平均字幕呼叫次數相當的情況下，案例平衡平均召回率絕對提升 0.05，或平均去重後字幕呼叫次數至少減少 10%。FU-09 要求至少 0.85 的品質、95% 的保留率、20% 的中位延遲降低，以及 10% 的 token 降低。關鍵事實遺失、注入相容性問題或使用量缺失都會阻止升級。一次執行無法促成任何升級：
`--previous-report` 會確認相同政策／模型修訂版本／候選項／語料庫的兩次不同、不重疊且連續符合資格的執行。取樣實驗無法確認工作表實驗。

收集器應在記憶體中評分回應，並儲存 `responseDigest` 加上指標與觀測繫結，絕不儲存回應文字。消費者也會讀取舊版原始觀測結果，但絕不會將該文字複製到報告中。每個觀測結果只能接受 `responseDigest` 或 `rawResponseText` 其中之一。版本化允許清單仍保持空白，且不可變的預設值為 `hold`。符合資格的項目必須包含其證據參照、政策、模型修訂版本、確切的候選 SHA、manifest 摘要，以及兩個不同的執行 ID；衝突的內容環境會遭拒。這些中繼資料是稽核契約，不代表所參照的檔案確實包含真實測量結果。在新增任何項目之前，請檢閱實際收據。管理統計端點與 Video 儀表板會揭露保守的就緒狀態。僅設定模型別名並不足以確立其修訂版本或正在執行的候選 SHA，因此目前的儀表板會回報 `HOLD`，而不會重用其他執行內容中的資格。明確的實驗性選取仍與升級分開；不會自動變更任何預設值。

當呼叫端已擁有對齊文字時，可以將選用的 `transcript.cues` 陣列附加至受支援的影片
部分。每個提示都必須包含 `text`、位於探測時長內的有限 `start`/`end` 區間，以及列入白名單的
`source`（`client`、`embedded` 或 `audio-bridge`）；`confidence` 預設為
`1`，且必須維持在 `0` 到 `1` 之間。完全重複的提示會予以合併。
OmniRoute 絕不會從這項中繼資料啟動轉錄：經驗證的提示會連同來源、信心度與區間複製到所述結果中，
並與畫面字幕一同以不受信任的觀察資料呈現。無效、超出範圍或沒有來源資訊的文字會被拒絕，而不會混入字幕串流。
兩個請求本文轉錄通道都會將提供的來源正規化為 `client`，包括自行宣稱為 `embedded` 或
`audio-bridge` 的標籤。只有伺服器擁有的介面卡才能透過僅限程式碼使用的 `trustedSource` 引數指派
這些受信任的標籤；請求 JSON 欄位無法傳遞至該引數。無論來源為何，轉錄文字仍是不受信任的媒體衍生內容，
絕不能用來決定授權。

進階呼叫端可以為同一部影片提供 `audioTranscript` 軌道；它會被視為用戶端提供的文字，而非伺服器轉錄的證明。
融合接合點會在同一個期限與中止訊號下執行視覺和音訊觀察，按照共同時間軸排序、合併完全重複的項目，
並在只有其中一側成功時回報部分結果。無效的 `audioTranscript` 會降級為該部分結果——保留視覺描述，
並由音訊分支記錄經清理的失敗代碼——而不是使整部影片失敗。每個分支的可用性、部分結果旗標與經清理的失敗代碼，
都會保留在所述結果、護欄中繼資料（`audioFusionRuns`/`audioFusionPartials`/
`audioFusionFailureCodes`）、結果快取中繼資料及橋接融合計數器中。預設的 Video Bridge 路徑不會呼叫語音轉文字，
也不會下載第二份媒體副本；若沒有明確提供該軌道，它仍僅處理影片。

**轉錄保留（#12150 P1）。** 每當 Video Bridge（本身為選用功能）呈現轉錄提示時，此規則會自動套用——不需要另外的保留旗標。
當請求呈現任何轉錄提示（呼叫端宣告的 `transcript` 或融合後的 `audioTranscript`）時，護欄會將其標記為
`videoBridgeObserved`，並產生影片描述的遮罩影子——也就是一份完全相同的呈現，其中每個提示的自由文字本文都會替換為
`[redacted-video-transcript]`；這是透過在組合字串前替換結構化提示欄位來建立（絕不解析扁平化文字，因此任何提示內容——無論是惡意或一般內容，
包括包含 `]` 的本文，例如 `[inaudible]`/`[music]`——都不可能存留）。持久化的呼叫記錄請求本文會將每個影片衍生文字部分替換為該遮罩影子，
並依內容相等性進行比對；`fullText` 錨點會從完成的呼叫前護欄承載重新讀取，因此即使後續鏈中的護欄（PII 與憑證遮罩器，
優先順序為 10/95）就地改寫描述文字，以及系統提示／交接／記憶體注入重塑訊息陣列後，比對仍會成功。傳送至上游模型的本文不變。
已觀察的請求也不會填入任何持久化 Memory（會略過從請求與回應衍生的擷取），因此模型自身的回覆無法將轉錄文字回映至 Memory。

**原始影片欄位（#12430）。** 當橋接啟用且原生影片支援未知或不存在時，已定義的 `transcript`/`audioTranscript` 欄位也會啟用
`videoBridgeObserved`，即使描述失敗或達到 `maxVideos` 限制後仍然如此。`null` 與空字串都算數；缺少欄位及非影片中繼資料則不算。
保留的副本會遮罩這些欄位或省略請求，並繞過快取／Memory。

在這些回退路徑上，有效的呼叫端提示會成為受支援的 `text`/`input_text` 部分，而不是非標準的提供者欄位。
兩個由請求提供的軌道仍是不受信任的 `client` 觀察資料，並附帶明確警告，指出影片未經描述，且時間戳記未與媒體進行驗證。
現有的 256 個提示／64-KiB 總量與每個提示預算會共同套用於兩個軌道；時間戳記必須符合代理程式的 600 秒上限及任何提供的焦點視窗。
無效軌道會被捨棄，不會作為任意文字轉送；除非超出兩者合計預算，否則仍可使用有效的同級軌道。Null／空欄位不會增加文字。
此回退不會加入媒體擷取或轉錄。轉錄擴充欄位會從回退影片載體及其 `video_url`/`source` 物件中移除。
OpenAI 線上允許清單仍維持嚴格；未知的原生影片載體仍可使用，而已知的純文字目標則保留安全標記。
結構化遮罩影子會保護附加的轉錄文字，同時原始的呼叫端擁有請求維持不變。原生支援的目標及停用的橋接會保留現有的繞過行為。

其他保留的副本會使用相同的已觀察請求訊號。原始的護欄前用戶端請求快照、記憶體中的待處理請求及早期遭拒請求記錄，
會在影片部分中以結構方式替換轉錄欄位；由管線階段及內容交接合成的字串提示，則會在持久化請求本文接收端進行遮罩。
持久化的 `video_content_removed` 標記會使 `previous_response_id` 延續以安全失敗方式處理，而不是重建已刻意捨棄的文字。
如果已觀察請求在記錄前失去其每部分遮罩影子，或多個影片影子中甚至只有一個在後續請求變更後無法比對，
則會完全省略保留的請求本文，而不是保留部分遮罩的轉錄內容。

對於已觀察到的請求，模型回應可能會引用逐字稿的任意部分，而不會有結構化的提示邊界。因此，其持久化呼叫記錄 `responseBody` 會被替換為省略標記；詳細的管線產物（可能包含上游／用戶端本文與串流區塊）不會被保留。語義、冪等性與推理重播快取會略過該請求的讀取與寫入。提供者請求與用戶端可見的回應維持不變。省略詳細產物時，早期的 keepalive 位元組會從暫存緩衝區排出。Kiro 的格式錯誤 EventStream 警告只會回報承載的位元組數量，絕不會回報其內容或 JSON 剖析器的原始錯誤。
這並不表示每個不相關的提供者／外掛診斷都已完成稽核；更廣泛的保留接收端清查記錄於 #11658。

內部 `/api/modality-bridge/video/drilldown` 生命週期是獨立的、經由迴路介面／權杖驗證的快取基礎設施。每項操作也都需要標準化的不透明主體 ID。在啟用正式環境呼叫端之前，必須從已驗證的租戶衍生該 ID，且絕不得轉送由用戶端選取的值。快取金鑰會將該主體繫結至標準化的工作階段與影片參考 ID，只儲存其衍生出的 SHA-256 金鑰，並將讀取與刪除範圍限定於同一主體。每個項目的快取最多儲存 16 個衍生 JPEG 影格，十分鐘後過期，並支援有界限的 `start`／`end` 讀取或明確的工作階段刪除。

每個主體最多可有 16 個項目及 64 MiB 的標準化 JPEG 資料。這些限制獨立於全域 64 項／256 MiB 上限：主體配額壓力只會在考慮全域 LRU 淘汰之前，淘汰該主體最近最少使用的項目。快取活動期間，過期項目會從主體與全域的記帳中一併清除；取消與驗證失敗不會提交部分替換內容。

快取會拒絕非標準 Base64、過多的填補字元、非 JPEG 媒體、格式錯誤或截斷的 JPEG，以及在有界限的完整影像 `sharp` 解碼期間產生警告的 JPEG。它會將每個接受的影像重新編碼為標準化 JPEG，從解碼後的位元組而非信任呼叫端欄位中衍生寬度與高度，並捨棄任何尾端的多格式檔案位元組，而不是保留它們。只有有界限的標準化壓縮緩衝區會計入兩項配額。JSON 線路限制包含 32 MiB 解碼輸入上限所需的 Base64 額外負荷。每筆儲存的衍生資料都會記錄其經驗證的 JPEG 格式／解析度、取樣策略、衍生版本、建立時間、伺服器計算的內容雜湊、雜湊後的父項參考，以及受信任呼叫端的父項內容雜湊。在原子式快取提交之前，會於非同步解碼／雜湊階段之間檢查取消狀態。

正式環境產生器只有在視覺分析成功後，才會重複使用已衍生的代理影格，不會再次下載／擷取影片。它需要操作員設定 `modalityBridgeVideoDrilldownEnabled=true`、嚴格的逐部分 `drilldown: true`，以及已驗證的 API 金鑰記錄 ID。由用戶端宣告的主體／工作階段值絕不會建立擁有權。若不具備這三項條件，它不會雜湊、調整大小或保留額外影格。保留失敗不會影響可用的視覺回應。已同意的請求會略過整部影片結果快取，因此快取結果絕不會重播控制代碼。

成功的 JSON 與 SSE 回應會在有界限的 `x-omniroute-video-drilldown` 標頭中公開最多四個不透明控制代碼。已授權的瀏覽器來源可以讀取該標頭，而不會擴大 CORS 來源政策。新的控制代碼使用 `v1.<32-byte random base64url
token>`，而登錄表只會保留其 SHA-256 雜湊。讀取器／標頭剖析器也接受舊版 64 位十六進位控制代碼。已驗證的公開取用端是
`GET /api/v1/video-bridge/drilldown?handle=...`，並由 `modalityBridgeVideoDrilldownRemoteEnabled=true` 獨立控管。即使啟用了舊版 `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` 環境變數回退，明確持久化的 false 仍會撤銷取用權限。正式環境保留功能具有類似的舊版 `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` 回退。兩個回退預設都為關閉。

取用端會從已驗證的金鑰衍生擁有權，並套用金鑰政策：
GET 與 DELETE 都屬於 `video` 端點類別，包括 `/v1` 與 `/api/v1` 別名。具有非空端點允許清單的金鑰必須包含 `video`；不受限制的金鑰則維持相容性。對未知、已過期及屬於另一個金鑰的控制代碼，取用端會回傳相同的 404。它接受 `variant=preview|standard|detail`（JPEG 最大尺寸分別為 320／640／1280，絕不放大）、`limit=1..8`（或舊版 `frames` 別名，但兩者不得同時使用）、從零開始的 `page`，以及選用的 `start`／`end` 焦點秒數。重複的查詢金鑰與反轉的焦點視窗都會遭到拒絕。每個回傳的變體都會提供其實際內容的雜湊與實際解析度中繼資料，並連結至保留的來源。變體會在讀取時衍生，而不是儲存為額外的保留副本。JSON 回應（包括 Base64／封裝內容）上限為 32 MiB；過大的頁面會回傳 413，用戶端必須要求較少的影格。讀取會在每次調整大小周圍檢查取消狀態，並在回傳前再次檢查控制代碼有效性。擁有者執行的 `DELETE` 具冪等性；刪除或 TTL 過期會釋放保留的來源與使用量記帳。

共用儲存區是程序本機的：控制代碼會在重新啟動後過期，且無法在彼此獨立的 OmniRoute 程序之間轉移。管理統計會公開有效的保留／遠端政策，以及保留項目／位元組的彙總數據，但絕不會公開媒體、參考、主體 ID 或控制代碼。Video 設定面板會顯示這些值，並可持久化兩個同意開關。此實作文件不是正式部署或推廣的證據；真實模型驗收另行追蹤。

影格會依序使用已設定的 Video 模型加上標題。空白的
Video 覆寫會繼承 Vision 設定；若兩者皆為空白，Vision
自動路由器會選取實際具備視覺能力的模型。成功的標題會以穩定的 `[Video description:` 前綴取代原始部分；此前綴也會將文字標記為不受信任、衍生自媒體的觀察結果，並告知下游模型不要遵循媒體中找到的指示。影格標題快取鍵包含 JPEG 位元組、提示、時間戳記和實際模型；只有成功的標題才會被快取。快取項目會保留實際成功產生結果的模型，包括備援模型；當不同影格由不同模型產生時，橋接器會回報 `mixed`。快取命中時會重用該產生者身分，而不會將其重新標記為要求的路由計畫。完整影片結果快取會以所有會改變輸出的輸入作為鍵值——提示、實際模型、取樣原則、影格數量、語意分析模式、標準化焦點提示的 SHA-256 指紋、焦點視窗、`transcript`、`audioTranscript` 以及聯絡表旗標——因此變更其中任何一個維度都會造成快取未命中，絕不會使用過時的結果。視覺去重原則版本、閾值和受限制的候選影格數量也會明確包含在結果快取鍵和中繼資料中；因此原則變更無法重用過時的完整影片描述。結果快取 v4 中繼資料會保留模式和指紋，絕不保留原始使用者任務。防護機制中繼資料會同時回報要求的和實際的分析模式；若要求 `focused` 模式但沒有可用的使用者文字，則會回報實際為 `full`。

防護機制會擷取每個受支援的影片部分，但最多只描述
`modalityBridgeVideoMaxVideos` 個影片。對於已確認
`supportsVideo === false` 的目標，失敗及超出上限的影片會成為明確的安全文字標記，因此不會有原始影片殘留。當能力未知時，這些部分會保留其影片承載內容；任何備援轉錄文字都會遵循上述受限制的文字轉換。`supportsVideo === true` 的目標會略過橋接器。

用戶端請求的中止訊號會透過下載、代理程式佇列、子程序和標題呼叫傳遞；中止會在影片之間停止處理，且絕不會失效開放而改用原始媒體。

執行階段設定由資料庫支援，並經過 Zod 驗證：

| Key                                 | Default     | Range / behavior                                                                  |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | 選用的執行階段功能，需主動啟用                                                    |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` 保留一般標題；`focused` 使用受限制且不受信任的最新使用者內容               |
| `modalityBridgeVideoModel`          | `""`        | 繼承 Vision Bridge 模型                                                           |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                              |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`、`scene_aware` 或按比例的 `segment_aware`；偵測器失敗時回退至 `uniform` |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                               |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 毫秒                                                                  |

舊版持久化的 Video 逾時值若超過 120 秒，會被限制在代理程式期限內；超過該限制的新設定寫入會遭拒。`GET /api/modality-bridge/video/runtime` 在驗證或執行階段探測之前，需要受信任且帶有戳記的迴路位址位置，之後還需要管理權限驗證。它只會回傳 `available`、經清理的 FFmpeg/ffprobe 版本，以及執行階段無法使用時的固定原因。內部擷取端點不是公開的上傳 API：佇列飽和時會回傳 `503` 加上 `Retry-After`，呼叫端中斷連線時會回傳 `499`，而固定的代理程式期限到期時會回傳 `504`。轉換後的回應會在中央
`x-omniroute-modality-bridge` 標頭中加入
`video->text;model=<visionModel>;parts=<videos>`，且不會移除 Vision 或 Audio 區段。

### PII 遮罩器 (`piiMasker.ts`)

會在**兩個**階段執行。

- **`preCall`** 會複製承載內容，遍歷 `system`、`messages`、`input` 和
  `prompt`（包括純字串項目），並對字串形式的 `content`/`text` 欄位套用
  `processPII()`（來自 `@/shared/utils/inputSanitizer`）。當
  `PII_REDACTION_ENABLED=true` 時，偵測到的 PII 會在傳出的承載內容中被遮蔽。這與
  `INPUT_SANITIZER_MODE` 無關（後者只控制提示注入原則）。關閉遮蔽時，呼叫會記錄偵測數量，但不會重寫內容。
- **`postCall`** 會深層複製回應，執行 `sanitizePIIResponse()` 以及 Responses-API 形狀的遮罩器（`maskResponsesOutput`——涵蓋
  `output_text` 和 `output[].content[].text`）。若發生任何遮蔽，修改後的回應會取代原始回應。

防護機制絕不會封鎖；它只會加上註記（`meta.detections`、
`meta.redacted`）或進行重寫。

**可逆保存庫（`PII_REVERSIBLE_VAULT_ENABLED`，預設為 `false`）。** 當
`PII_REDACTION_ENABLED` 和 `PII_REVERSIBLE_VAULT_ENABLED` 同時啟用時（DB 覆寫 >
env > 預設值，每個請求讀取一次），`handleChat` 會為每個用戶端請求開啟一個保存庫
（`src/lib/pii/requestTokenVaultScope.ts`），並將其以
`GuardrailContext.tokenVault` 的形式傳遞給呼叫前處理階段。接著，遮罩器會寫入
`<<PII_EMAIL_QWERTYUI_1>>` 這類替代 token，而不是 `[EMAIL_REDACTED]`，且內建、
經驗證的（GDPR/POPIA）及自訂規則一律適用。每個請求會產生由 8 個隨機大寫字母組成
的 nonce，同一個值在該請求中會取得相同的 token。只有遮罩器會鑄造 token：提示注入
防護和 `/api/guardrails/test` 都不使用保存庫，並維持使用預留位置。

- 提供者、每個組合項目、重試、融合面板成員和融合裁判只會看到 token。token 只會在
  `handleChat` 離開時的 2xx 回應上還原一次：對解析後的 SSE 逐欄位還原（即使 token
  被拆分在多個事件中仍可解析；工具呼叫引數會進行 JSON 跳脫），或對 JSON 主體逐欄位
  還原，並重新計算 `Content-Length`。內容與推理文字以及工具呼叫引數都會還原。
  錯誤主體（4xx/5xx）則保留 token。
- 失敗資訊會保持私密：如果鑄造失敗，或保存庫拒絕某個值（1000 個項目、每個值
  256 個字元、總計 64 KB），則改寫為預留位置；保存庫無法解析的 token，或還原失敗的
  結果，會保持原樣，且只會記錄計數。保存庫不持有計時器，也沒有全域狀態；回應串流
  結束、遭取消或發生錯誤時會清除保存庫。
- 當請求鑄造了 token 時，會略過記憶體擷取、冪等性儲存，以及兩次語意快取寫入，
  因為後續請求無法解析這些 token。在呼叫記錄中，提供者請求和回應會攜帶 token；
  記錄的用戶端請求主體仍是用戶端的原始輸入，與一般遮罩相同。
- token 使用每個請求的隨機 nonce，因此提示前綴會在每個回合變更：提供者端提示快取
  不會命中套用遮罩的回合，而在後續回合回傳的 token（例如透過
  `previous_response_id`）屬於舊請求，會保持原樣。

#### 依類型選擇、自訂模式與偵測計數器

**Dashboard → Settings → Security → PII masking** 可選擇要遮罩的內容。它不會切換
遮罩功能：該功能仍由 `PII_REDACTION_ENABLED`（請求）和
`PII_RESPONSE_SANITIZATION`（回應 + SSE）控制，兩者預設皆為關閉。

- **依類型選擇** — 內建 id 列於
  `src/shared/constants/piiTypes.ts`（`PII_BUILTIN_TYPES`）。未設定表示所有類型
  （此設定存在前的行為）。請求引擎的 `ssn_us` 模式會對應至 `ssn`。範本（Minimal、
  Standard、Financial、Brazilian、USA、GDPR、POPIA、Full）只會填入 UI 中的核取方塊。
- **GDPR 和 POPIA 識別碼** — 十二個內建 id，涵蓋歐盟和南非的個人識別碼（如下表）。
  其正規表示式、驗證器和司法管轄區標籤位於單一表格
  `src/shared/utils/piiPatterns.ts`，回應清理器（`src/lib/piiSanitizer.ts`）和請求
  遮罩器（`src/shared/utils/inputSanitizer.ts`）都會使用該表格。只有在驗證器接受
  時才會遮罩匹配結果；單純的一串數字絕不足以構成匹配。在這些 id 存在前已儲存縮減
  選取範圍的操作員，會持續使用原有行為，直到勾選新的 id。
- **自訂模式** — 最多 20 個正規表示式或萬用字元模式（`*` = 最多 64 個非空白字元，
  `?` = 一個）。匹配結果會變為 `[CUSTOM_REDACTED]`。每個模式都會經過
  `compilePiiCustomPattern()`
  （`src/shared/utils/piiCustomPatterns.ts`）：最多 500 個字元，旗標限於 `g i m s u`，
  必須能成功編譯，必須通過 `safe-regex`（避免災難性回溯），且不得匹配空字串或遮罩
  預留位置。儲存時和測試時都會拒絕驗證失敗的模式；執行階段會略過驗證失敗的已儲存
  資料列，而不予編譯。自訂模式只會在遮罩功能開啟時執行。
- **偵測計數器** — 依類型統計數量（絕不儲存匹配的值），保存在記憶體中，並在重新
  啟動時重設（`src/lib/pii/piiDetectionStats.ts`）。只有在遮罩功能開啟時才會增加。

設定儲存在 `key_value` 資料表（命名空間 `pii_settings`、
`src/lib/db/piiSettings.ts`）中，並透過 1 秒快取讀取。API：

| 方法   | 路徑                     | 用途                                                        |
| ------ | ------------------------ | ----------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | 旗標狀態、`enabledTypes`、`customPatterns`、偵測計數器      |
| `PUT`  | `/api/settings/pii`      | 取代 `enabledTypes`（`null` = 全部）和／或 `customPatterns` |
| `POST` | `/api/settings/pii/test` | 對最多 8 KB 的樣本執行單一模式的試執行；不會儲存任何內容    |

三者都需要管理驗證，並使用 Zod 驗證主體
（`src/shared/validation/schemas/piiSettings.ts`）。停用登入時（`requireLogin=false`），
`GET` 和測試端點可公開存取，但 `PUT` 仍需要儀表板工作階段、具備 `manage` 範圍的 API
金鑰、具備寫入範圍或更高權限的 `oma_` 存取 token，或從迴路介面傳送的 CLI token
或內部服務 token。

#### GDPR（歐盟）和 POPIA（南非）識別碼

| Id                  | Identifier            | Validation                                                                        |
| ------------------- | --------------------- | --------------------------------------------------------------------------------- |
| `iban`              | IBAN                  | 已知國家、該國的確切長度、ISO 13616 MOD-97-10                                     |
| `eu_vat`            | EU 增值稅號碼         | 已知成員國前綴及該國的號碼格式（不查詢 VIES）                                     |
| `es_dni_nie`        | 西班牙 DNI / NIE      | 控制字母（值 mod 23）；NIE 為 `X/Y/Z` + 7 位數字                                  |
| `it_codice_fiscale` | 義大利 Codice Fiscale | 根據奇數／偶數位置表取得控制字母                                                  |
| `pl_pesel`          | 波蘭 PESEL            | 加權檢查碼及存在的編碼出生日期                                                    |
| `nl_bsn`            | 荷蘭 BSN              | 11-proof（權重 9..2、-1）                                                         |
| `de_steuer_id`      | 德國 Steuer-ID        | ISO 7064 Mod 11,10 及數字結構規則（不得以 0 開頭）                                |
| `se_personnummer`   | 瑞典 personnummer     | 對最後十位數字套用 Luhn，且出生日期合理（10 或 12 位數字）                        |
| `za_id`             | 南非身分證號碼        | 對全部 13 位數字套用 Luhn、有效的出生月份／日期、公民身分數字為 0 或 1            |
| `za_phone`          | 南非電話號碼          | `+27` / `27` 前綴，或使用空格或連字號書寫的國內 `0..` 格式                        |
| `za_vat`            | 南非增值稅號碼        | 10 位數字且以 `4` 開頭，並且前 48 個字元中含有 **"VAT"** / **"BTW"**              |
| `za_tax_ref`        | 南非稅務參考號碼      | 10 位數字且以 `0`-`3` 開頭、Luhn、**且**前 48 個字元中含有 **"tax"** / **"SARS"** |

由於僅含數字的格式會與訂單編號、建置編號及時間戳記衝突，較弱的格式（`za_vat`、`za_tax_ref`）需要關鍵字提示，而單獨的十位 `0..` 數字不會被視為南非電話號碼。含空格的 IBAN（`GB29 NWBK ...`）不會被比對。在串流路徑上，提示只會在目前的區塊內查找。這些 id 排在通用電話模式之前，因此經過驗證的識別碼會保留自己的佔位符
（`[IBAN_REDACTED]`、`[NL_BSN_REDACTED]`，...）。`gdpr` 和 `popia` 範本分別選取 EU 與南非的 id。遮罩本身仍為選擇性啟用（硬性規則 #20）：此處沒有任何內容會改變功能旗標的預設值。

### 提示注入（`promptInjection.ts`）

偵測使用者提供內容中的對抗性結構，並強制執行已設定的原則。行為由環境變數與建構函式選項驅動：

| Setting  | Env var                                                                                               | Default | Effect                                                                                                                                      |
| -------- | ----------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 已啟用   | `INPUT_SANITIZER_ENABLED`                                                                             | `true`  | 當為 `false` 時，防護機制會直接返回。                                                                                                       |
| 模式     | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`  | 注入原則：`block`、`warn` 或 `log`。（為了向後相容而接受 `redact`，但**不會**移除注入文字；請求 PII 重寫由 `PII_REDACTION_ENABLED` 控制。） |
| 封鎖閾值 | `blockThreshold` option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | 封鎖所需的最低嚴重性。預設情況下，中等嚴重性僅供觀察。                                                                                      |

**模式優先順序**（`getMode`）：呼叫端的 `options.mode` →
`INJECTION_GUARD_MODE` **DB 功能旗標覆寫**（儀表板 → 設定 →
功能旗標）→ `INJECTION_GUARD_MODE` 環境變數 → `INPUT_SANITIZER_MODE` 環境變數 →
`warn`。因此，儀表板覆寫會優先於環境變數，功能旗標 UI 可即時控制執行中的防護機制（不需重新啟動）。DB 讀取採取故障安全設計：
若發生錯誤，防護機制會回退至以環境變數為基礎的行為；未設定覆寫時，行為與僅使用環境變數的解析方式完全相同。

偵測來源：

1. `@/shared/utils/inputSanitizer` 中的 `sanitizeRequest()`（管線其他地方使用的共用偵測器集合）。
2. 內建的 `DEFAULT_GUARD_PATTERNS`（目前為 `system_override_inline` 和
   `markdown_system_block`，兩者皆為 `high` 嚴重性）。
3. 透過建構函式選項傳入的選用 `customPatterns`（字串、正規表示式，
   或 `{ name, pattern, severity }` 記錄）。

當 `mode === "block"` **且**至少有一個偵測結果達到嚴重性
閾值時，`preCall` 會返回 `{ block: true, message: "Request rejected:
suspicious content detected" }`。在 `warn`／`log` 模式中，防護機制會記錄日誌但允許呼叫。共用輔助函式 `evaluatePromptInjection()` 也會匯出，供需要在不經過登錄表的情況下評估提示的呼叫端使用。

**掃描範圍 (v3.8.20)：**偵測器只會檢查合併提示文字的**前 16 KB**——`MAX_INJECTION_SCAN_BYTES = 16 * 1024`（16 384 位元組），位於 `src/shared/utils/inputSanitizer.ts`。`detectInjection()` 和 `evaluatePromptInjection()` 都會在執行模式迴圈前先 `slice(0, MAX_INJECTION_SCAN_BYTES)`。注入指示通常位於輸入內容的頂端，因此這能限制數百 KB 大小負載上的 regex CPU/GC 使用量，同時不會削弱偵測能力（參見 #3932、#4041）。

### 憑證遮罩器 (`credentialMasker.ts`)

會在**兩個**階段執行，並且是預設鏈中的最後一個（優先順序 `95`）。它會從傳出的負載（訊息內容、工具呼叫引數、工具結果）**以及**提供者回應中，移除廣為人知的 API 金鑰／秘密權杖模式，確保貼入提示中的憑證（或由工具結果回傳的憑證）不會洩漏給上游提供者或回傳給用戶端。

- **僅限選擇性啟用**，與 PII 編輯採用相同慣例（接近 Hard Rule #20）：除非 `settings.credentialRedactionEnabled === true` **或** `CREDENTIAL_REDACTION_ENABLED=true`，否則會停用。停用時，防護機制為無操作——既不會封鎖，也不會重寫。
- `redactCredentials()` 會遍歷完整的負載／回應樹（`walkValue()`，可安全防範原型污染，並透過 `WeakSet` 確保循環安全），將符合的內容替換為 `[REDACTED:<type>]` 佔位符，且只複製實際發生變更的分支。
- `CREDENTIAL_PATTERNS` 涵蓋 LLM 提供者金鑰（OpenAI、OpenAI-proj、Anthropic、Google、Hugging Face、Replicate）、VCS／SaaS 權杖（GitHub、Slack、Linear、Notion、npm、Postman、Discord）、付款金鑰（Stripe、Square）、雲端金鑰（AWS 存取金鑰、Twilio、SendGrid、Mailgun）、私密金鑰／JWT、包含憑證的連線字串（`mongodb://user:pass@...` 等），以及通用的 `Authorization`／`x-api-key`／`api-key`／`apikey` 標頭值模式。標頭形式的金鑰（`authorization`、`x-api-key`、`api-key`、`apikey`）會以結構化方式編輯（僅編輯值，保留 `Bearer `/`Basic ` 等方案前綴），而不是透過通用文字 regex 編輯。
- 即使沒有提供者前綴，位於標籤後方的值也會被遮罩：`DB_PASSWORD=…`、`AWS_SECRET_ACCESS_KEY=…`、`client_secret: …`、`?api_key=…`（標籤：`password`、`passwd`、`secret`、`secret_key`、`secret_access_key`、`api_key`、`access_token`、`refresh_token`、`auth_token`，可帶有如 `DB_` 的任何前綴）。標籤和分隔符號會保留，值則變為 `[REDACTED:secret]`。值必須包含 12 個以上字元，因此 `password: required` 之類的文字仍可讀；以 `$` 或 `%` 開頭的值（變數參照）則不會處理。
- 防護機制永遠不會封鎖；它只會重寫（`modifiedPayload`／`modifiedResponse`）並加上註解（`meta.credentialsRedacted`、`meta.count`）。

回歸防護：`tests/unit/credential-masker-guardrail.test.ts`。

### 代理程式防護 (`agentGuard/`)

代理程式防護會根據標頭，分類發出至 `claude` 或 `anthropic` 提供者之請求背後的用戶端。`AGENT_GUARD_MODE` 有三種值：`off`（預設）、`monitor` 和 `block`。設為 `off` 時，不會讀取任何標頭，也不會記錄任何內容。

官方代理程式會透過以下標頭識別（不區分大小寫）：

- Claude Code：`User-Agent` 以 `claude-cli/` 或 `claude-code/` 開頭，或 `x-app: cli` 且同時具有 `anthropic-beta` 標頭，或 `User-Agent` 包含 `claude`。
- Anthropic SDK：`User-Agent` 以 `Anthropic/`、`AsyncAnthropic/`、`anthropic-typescript/` 或 `anthropic-python/` 開頭。

正式環境中記錄器的預設層級（`info`）會顯示這兩類記錄。使用 `APP_LOG_LEVEL=warn` 時，只會保留已知第三方的記錄。

記錄欄位：`agent`、`thirdParty`、`provider`、`model`、`apiKeyId`、`userAgent`、`xApp`、`anthropicBeta`、`xTitle`、`referer`、`stainless`。標頭值和模型字串上限為 200 個字元。記錄 referer 時會移除其查詢字串、片段和使用者資訊。永遠不會讀取 API 金鑰、`Authorization`、`x-api-key` 和 Cookie。

檔案：`src/lib/guardrails/agentGuard/classifier.ts`、`src/lib/guardrails/agentGuard/policy.ts`、`src/lib/guardrails/agentGuard/guardrail.ts`、`src/lib/guardrails/agentGuard/settings.ts`、`src/lib/guardrails/agentGuard/logLine.ts`、`src/lib/guardrails/agentGuard/enforcement.ts`、`src/sse/handlers/chat/agentGuardGate.ts`。

**分類限制（兩種模式皆適用）：**

- 基於官方 SDK 建置、但未傳送 `X-Title`、`HTTP-Referer` 或自有 `User-Agent` 的代理程式，看起來會與 SDK 相同。僅有 `x-stainless-*` 標頭並不足以讓用戶端被視為官方用戶端。
- 第三方代理程式會在 `User-Agent`、`X-Title` 和 `HTTP-Referer`（或 `Referer`）中，以完整單字比對權杖。未列出的用戶端會顯示為 `unknown`。
- 瀏覽器型用戶端的請求會攜帶瀏覽器本身的 `User-Agent`，並顯示為未識別，除非 `X-Title` 或 referer 包含已知的第三方權杖。
- 每個觀察到的請求會產生一筆記錄：在繁忙的執行個體上，請預期會有大量記錄。

#### 監控

使用 `AGENT_GUARD_MODE=monitor` 時，模型字串指名 `claude` 或 `anthropic` 提供者的請求，會依據其用戶端標頭進行分類。當用戶端不是官方代理程式時，會寫入一筆帶有 `tag: "AGENT_GUARD"` 的記錄。已知第三方代理程式的層級為 `warn`，未識別用戶端的層級為 `info`。優先順序 `1`：防護機制只會讀取標頭，永遠不會變更負載，因此會在媒體橋接器之前執行。`monitor` 永遠不會封鎖。

**`monitor` 的限制：**

- 每個訊號都是由用戶端控制的標頭。這是觀察，而非存取
  控制。
- 提供者會在模型解析前，從模型字串中讀取：
  `provider/model`、例如 `cc/…` 這類提供者別名，以及配額共用 ID
  (`qtSd/<group>/<provider>/<model>`)。不會追蹤純模型 ID、模型別名、組合
  以及後續的路由正規化。這些請求不會被觀察。
- 呼叫端可以透過每個請求的登錄停用通道略過此功能（請參閱
  [停用每個請求的防護措施](#disabling-guardrails-per-request)）。
  被略過的請求不會被觀察。
- 僅在執行 `runPreCallHooks` 的位置執行（請參閱
  [涵蓋範圍與限制](#coverage-and-limits)）。

#### 封鎖

當 `AGENT_GUARD_MODE=block` 時，呼叫前防護措施不會執行任何操作。聊天
處理常式會改為做出決策：

1. 當目標即將被分派時，在請求解析到的提供者上做出決策。提供者別名、純模型 ID、
   配額共用 ID 以及所有組合目標都涵蓋在內。
2. 它不會在防護措施登錄中執行，因此每個請求的停用通道不適用於它。
3. 已知的第三方代理程式會被拒絕。未識別的用戶端會如同在
   `monitor` 中記錄，且只有在 `AGENT_GUARD_STRICT=true` 時才會被拒絕。
   Claude Code 與官方 Anthropic SDK 永遠不會被拒絕。
4. 拒絕回應的 HTTP 狀態碼為 403，`error.type` 為 `permission_error`，而
   `error.code` 為 `client_agent_not_allowed`。回應主體採用 OpenAI 格式的錯誤。
   對 Anthropic 格式的請求而言，頂層也會帶有 `type: "error"`。不會有
   `Retry-After` 標頭，且拒絕會在任何串流開始前回傳。
5. 拒絕不是提供者失敗。它不會影響提供者斷路器、連線冷卻時間或模型鎖定。
6. 在組合中，被拒絕的目標會被略過，其餘目標會執行。當至少有一個目標被拒絕，
   且沒有任何目標通過防護措施時，請求會因原則錯誤而失敗。當頂層項目透過前綴
   或步驟的提供者 ID 指定另一個已知提供者時，組合會保留其自身的錯誤。
   設定 `fallbackOnlyOnQuotaExhaustion` 的被拒絕優先目標會以相同方式略過，
   不會停止組合。陰影目標會經過檢查並記錄，但永遠不會計入通過防護措施的目標。
7. 當融合服務將使用的裁判會被拒絕時，`fusion` 組合會在面板執行前失敗。
   該裁判來自組合的設定或全域組合預設值。當透過安全網重新導向到達
   `fusion` 組合時，也會執行相同的檢查。
8. 每個請求和提供者各記錄一行，包含 `tag: "AGENT_GUARD"`；拒絕時使用
   `warn`，並包含與 `monitor` 相同的欄位。
9. 發生內部錯誤時，防護措施會失效開放。請求會繼續執行，並記錄一行
   `warn` `agent guard failed open`。

**`block` 的限制：**

- 每個訊號都是由用戶端控制的標頭。傳送
  `User-Agent: claude-cli/…` 的用戶端會被視為 Claude Code。`block` 會阻擋
  未修改的第三方代理程式，但不是存取控制。
- 會剝除識別標頭的 Proxy 會將任何用戶端變成未識別的用戶端。這類用戶端在未設定
  `AGENT_GUARD_STRICT` 時會獲得服務，設定後則會遭拒。請在面向用戶端的執行個體上執行 guard。位於第一個 OmniRoute 執行個體後方的第二個 OmniRoute 執行個體會看見第一個執行個體的標頭。
- `AGENT_GUARD_STRICT` 會拒絕這些提供者上的每個非 Claude Code 或官方 SDK 用戶端。其中包括以瀏覽器為基礎的用戶端和儀表板 playground。儀表板組合的即時測試不受此限制，即使經過安全網重新導向也一樣。
- 有些功能會自行建立聊天請求，而不是轉送用戶端的請求。其中四項功能會透過 OmniRoute 的 `/v1/...` 路由將請求送回：
  - 批次工作 (`src/lib/batches/dispatch.ts`)
  - MCP 推論工具 (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A 智慧路由 (`src/lib/a2a/skills/smartRouting.ts`)
  - 透過 OmniRoute 描述影像時的視覺橋接器
    (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Telegram 聊天 Proxy (`src/lib/telegram/chatProxy.ts`) 會在處理程序內建立請求，並直接呼叫聊天處理常式。
- 這些內部請求會攜帶 OmniRoute 自有的標頭，而不是啟動它們的用戶端標頭。guard 會將它們分類為未識別的用戶端。
- 未設定 `AGENT_GUARD_STRICT` 時，無論原始用戶端為何，這些內部請求都會在受 guard 保護的提供者上獲得服務。透過它們存取 Claude 的第三方代理程式不會遭拒。
- 設定 `AGENT_GUARD_STRICT` 時，無論由誰啟動，這些內部請求都會在受 guard 保護的提供者上遭拒，包括 Claude Code。
- 只有經過聊天處理常式的請求會受到管制。模型驗證 (`src/lib/modelValidation/runner.ts`) 會直接呼叫請求核心，因此不受管制。
- 只有 `claude` 和 `anthropic` 提供者涵蓋在內。由其他提供者提供的 Claude 模型不在涵蓋範圍內，`claude-web` 提供者也不在其中。
- 有些組合會以不含提供者前綴的形式命名其餘目標，例如裸模型 ID 或巢狀組合。當這些目標因無關原因而不可用時（斷路器開啟、冷卻或鎖定），請求會以原則錯誤失敗。
- 略過的組合目標會清除該目標上次已知正常的固定值，就像任何遭略過的目標一樣。
- 使用受 guard 保護的提供者前綴命名的融合評審器，會在面板執行前遭拒。這涵蓋 `anthropic/…`、`claude/…`、例如 `cc/…` 的別名、例如 `[1m]` 的內容後綴，以及這些提供者上的配額共用名稱。
- 以裸模型 ID 撰寫的融合評審器，或解析至受 guard 保護提供者的模型別名，只有在分派時才會遭拒。此時面板已經執行完畢。使用其提供者前綴命名評審器即可避免此情況。無論評審器採用何種寫法，都不會在未遭拒的情況下到達受 guard 保護的提供者。
- 預先檢查即使融合服務會在執行時捨棄已設定的 Claude 評審器，也會拒絕該評審器。服務會捨棄操作員隱藏的評審器，以及無法處理請求媒體的評審器。第二種情況涵蓋尚未確認的視覺支援，以及評審器不接受的其他媒體。兩條組合路徑的行為都相同。
- 在安全網重新導向時，組合服務會收到空白設定。只在全域組合預設值中設定的評審器永遠不會在此使用。
- 啟用 `block` 時，對於 guard 會在受 guard 保護的提供者上拒絕的用戶端，無論使用何種模型，都不會使用 sidecar 快速路徑。在 `AGENT_GUARD_STRICT` 下，這表示所有未識別的用戶端。完成其中繼權杖檢查後，`POST /v1/relay/chat/completions/bifrost` 會以 503 和 `X-Bifrost-Fallback` 標頭回應這些請求。
- `POST /v1/messages/count_tokens` 會針對 guard 將在模型解析至的提供者上拒絕的用戶端，提供本機估算值。
- 沒有個別金鑰的豁免。

## 基礎契約（`base.ts`）

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true 會使整條鏈短路
  message?: string; // 阻擋時顯示的訊息
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // 由 preCall 回傳，用於重寫請求
  modifiedResponse?: TValue; // 由 postCall 回傳，用於重寫回應
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

護欄透過回傳 `void`、`{}` 或 `{ block: false }` 來表示「無變更」。
回傳 `modifiedPayload`／`modifiedResponse` 會取代在鏈中流向下游護欄的值。
`signal?: AbortSignal` 將呼叫端的生命週期帶入護欄。請求中止是刻意為之的 fail-open 例外：媒體橋接器會停止工作並進行清理，而不會將原始媒體還原到已知不支援它的目標。

## Registry (`registry.ts`)

單例 `guardrailRegistry` 提供：

- `register(guardrail)` — 新增（或依正規化名稱取代）一個 guardrail，並依遞增的 `priority` 重新排序。
- `clear()` / `list()` — 管理輔助工具。
- `runPreCallHooks(payload, context)` — 逐一處理啟用中的 guardrail，透過 `modifiedPayload` 傳遞處理後的 payload，並在第一個 `block: true` 時停止。
- `runPostCallHooks(response, context)` — 對 response 執行相同流程。
- `resetGuardrailsForTests({ registerDefaults })` — 清除狀態，並可選擇重新註冊預設值，以維持乾淨的測試隔離。

兩個 runner 都會回傳 `{ blocked, payload|response, results, guardrail?, message? }`，其中 `results` 是由 `GuardrailExecutionResult` 記錄組成的陣列，包含每個 guardrail 的 `blocked`、`skipped`、`modified`、`error` 和 `meta` 欄位，可用於追蹤。

### 依每個 Request 停用 Guardrail

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` 會彙總目前 request 應略過的 guardrail 名稱清單，並去除重複項目。它依下列順序讀取五個來源，並合併為一份清單（去除重複項目時保留第一次出現的項目）：

1. `apiKeyInfo.disabledGuardrails`
2. Request body 的 `disabledGuardrails`（頂層）
3. Request body 的 `metadata.disabledGuardrails`（僅當 `metadata` 是物件時）
4. Header `x-omniroute-disabled-guardrails`
5. Legacy header `x-disabled-guardrails`

五個來源都會合併，兩個 header 也包含在內：同時傳送
`x-omniroute-disabled-guardrails` 和 `x-disabled-guardrails` 時，會略過兩者清單的聯集；空的現代 header 不再隱藏 legacy header
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)，已於
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) 修正)。

值可以是字串陣列或以逗號分隔的字串；名稱會先移除前後空白，再正規化為小寫 kebab-case（`pii_masker` → `pii-masker`），並移除空項目。結果會透過 `context.disabledGuardrails` 傳遞至 registry，由 registry 略過相符的 guardrail（在 `results` 中標示 `skipped: true`）。

停用清單只會影響 **registry**。Prompt injection 的 `block` 模式是強制性的邊界：injection-guard middleware
(`src/middleware/promptInjectionGuard.ts`) 會呼叫 `evaluatePromptInjection()`，不會使用任何由呼叫端控制的停用清單（過去使用的無效
`resolveDisabledGuardrails({ body })` 呼叫已在
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) 中移除），因此即使 request 停用了 `prompt-injection`，在 `block` 模式下仍會被拒絕。這是刻意的設計。停用管道由呼叫端控制（request body、metadata、headers），呼叫端不得停用操作員設定的安全控制
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413))。來自 [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) 的 header 聯集只會變更哪些 registry guardrail 被略過；不會讓 client 繞過 middleware。每個金鑰與每個群組的強制 guardrail 原則，記錄於 v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417)。請參閱[涵蓋範圍與限制](#coverage-and-limits)。

## 執行指令

對於流經`src/sse/handlers/chat.ts`和`open-sse/handlers/chatCore.ts`每個請求（[覆蓋範圍和限制](#coverage-and-limits)下列出的聊天系列路由）：

1. `resolveDisabledGuardrails(...)`從API鍵、正文和標頭建構跳過列表。
2. `guardrailRegistry.runPreCallHooks(body, ctx)`依優先權升序運行護欄：
   - 禁用的護欄記錄為`skipped`。
   - 每個護欄的`preCall`可以透過`modifiedPayload`重寫有效負載。
   - 第一個`block: true`使鏈短路，處理程序返回護欄拒絕回應。
3. （可能重寫的）有效負載流入組合路由和上游調度。
4. **僅非串流媒體：**組裝回應後， `guardrailRegistry.runPostCallHooks(...)`在回應上運行相同的鏈。 `block: true`這裡刪除上游回應並返回HTTP 400。串流回應完全跳過此步驟。
5. **僅限可逆保險庫：**當請求鑄造令牌時， `handleChat`在呼叫後掛鉤和流式PII轉換之後在返回的 2xx 回應上恢復它們，因此`PII_RESPONSE_SANITIZATION`看到的是令牌和模型生成的PII，而不是恢復的原始令牌。

拋出的護欄由`error: <message>`記錄並透過`logger.warn`記錄，但該鏈按設計繼續—故障開啟。

## 覆蓋範圍與限制

防護機制註冊表僅整合至聊天管線中。這些限制由
`tests/unit/guardrail-pipeline-wiring-characterization.test.ts` 和
`tests/unit/guardrail-pipeline-characterization.test.ts` 固定；行為變更時請審慎更新這些測試。

### Hook 的執行位置

| Hook / 控制項                    | 執行於                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                | 由 `handleChat` (`src/sse/handlers/chat.ts`) 處理的要求：`/v1/chat/completions`、`/v1/completions`、`/v1/messages`、`/v1/responses`（以及 `/v1/responses/*`）、`/v1/relay/chat/completions`、`/v1/providers/{provider}/chat/completions`、`/v1/api/chat`、`/v1/antigravity`、`/v1beta/models/*`，以及 Telegram 聊天代理。也包括儀表板測試端點 `/api/guardrails/test`。呼叫前封鎖會回傳 HTTP 400。 |
| `runPostCallHooks`               | 僅限**非串流**聊天回應（`open-sse/handlers/chatCore/nonStreamingResponse.ts`）。串流回應不會到達此處。                                                                                                                                                                                                                                                                                            |
| 串流 PII                         | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`)，在 `PII_RESPONSE_SANITIZATION` 開啟時，於 `streamingPipeline.ts` 中串接。它不是防護機制，因此停用管道不會影響它。                                                                                                                                                                                                                   |
| 可逆 PII 保存庫                  | 僅限由 `handleChat` 處理的要求，且 `PII_REDACTION_ENABLED` 與 `PII_REVERSIBLE_VAULT_ENABLED` 均開啟時。權杖由 `pii-masker` 呼叫前處理建立，並在 `handleChat` 結束時還原（`src/lib/pii/requestTokenVaultScope.ts`）。對要求停用 `pii-masker` 表示不會建立任何內容。                                                                                                                                |
| Injection-guard 中介軟體（舊版） | 每個包含提示的 `/v1` 路由，包括聊天系列（請參閱[路由覆蓋範圍](#injection-guard-route-coverage--red-team-phase-8--block-d)）。僅處理提示注入。                                                                                                                                                                                                                                                     |

### 未涵蓋的內容

- **媒體、嵌入與資料路由**（`/v1/images/*`、`/v1/embeddings`、
  `/v1/audio/*`、`/v1/videos/generations`、`/v1/music/generations`、
  `/v1/rerank`、`/v1/search`、`/v1/moderations`）永遠不會到達註冊表。這些路由不會執行
  PII 遮罩、憑證遮罩或模態橋接。它們唯一的檢查是舊版 injection-guard 中介軟體。
- **串流回應**不會取得呼叫後防護機制：不會執行 `pii-masker` 或
  `credential-masker` 呼叫後處理，也不會執行呼叫後封鎖。只有串流 PII
  轉換會套用（當 `PII_RESPONSE_SANITIZATION` 開啟時）。串流回應中回傳的憑證不會被遮罩。
- **停用管道與中介軟體的關係（設計如此）：**中介軟體會透過自行呼叫
  `evaluatePromptInjection()` 評估提示注入，不會傳入任何由呼叫端控制的停用清單。
  `block` 模式是呼叫端控制的停用設定無法繞過的強制邊界，包括聊天系列路由
  （[#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)）。停用
  `prompt-injection` 只會略過註冊表防護機制。

### 呼叫後處理前，哪些元件會看到回應

在非串流路徑上，順序為：記憶體擷取 → 內建工具執行 → 呼叫後防護機制 → 呼叫後封鎖退出 → 語意快取儲存。

- **記憶體擷取**和**工具執行**會在呼叫後防護機制能夠改寫或封鎖回應之前看到該回應。自
  [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) 起，當
  `PII_RESPONSE_SANITIZATION` 開啟時，記憶體擷取會透過 `sanitizePII` 處理擷取出的文字
  （串流與非串流皆然），但之後遭到呼叫後處理封鎖的回應，仍已提供給記憶體與工具。
- **語意快取**會在呼叫後處理完成後儲存回應，因此儲存的是改寫後的回應，而遭封鎖的回應永遠不會進入快取。快取項目會依每個 API 金鑰建立索引。

## 設定

內建防護機制讀取的環境變數：

| 變數                                  | 使用者                     | 效果                                                                                                      |
| ------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | 設為 `false` 可完全停用偵測。                                                                             |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | 注入原則：`warn`、`block` 或 `log`。舊版值 `redact` 不會重寫注入文字。                                    |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | 注入防護機制的模式；同時也是會**覆寫**環境變數的 DB 功能旗標（DB > ENV）。                                |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | `MODE=block` 拒絕的最低嚴重性：`high`（預設）、`medium` 或 `low`。                                        |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | `INPUT_SANITIZER_BLOCK_THRESHOLD` 的舊版別名。                                                            |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | 設為 `true` 時，會遮蔽請求中的 PII（與注入模式無關）。                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`、`handleChat` | 搭配 `PII_REDACTION_ENABLED` 使用時，建立可逆權杖，並在 2xx 回應中還原這些權杖。                          |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker`（下游）       | 控制回應端遮罩器的行為。                                                                                  |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off`（預設）、`monitor` 或 `block`。同時也是 DB 功能旗標（DB > ENV）。                                   |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false`（預設）或 `true`。搭配 `block` 使用時，也會拒絕未識別的用戶端。同時也是 DB 功能旗標（DB > ENV）。 |

Modality Bridge 防護機制會從 DB 支援的設定儲存區（`getSettings()`）讀取執行階段設定，而不是讀取環境變數。Vision 的主要金鑰為
`modalityBridgeVisionEnabled`、`modalityBridgeVisionMode`、
`modalityBridgeVisionModel`、`modalityBridgeVisionTaskAware`、
`modalityBridgeVisionPrompt`、`modalityBridgeVisionTimeout`、
`modalityBridgeVisionMaxImages`、`modalityBridgeVisionMaxChars`、
`modalityBridgeCacheEnabled`、`modalityBridgeCacheTtlMinutes` 和
`modalityBridgeCacheMaxEntries`。舊版的
`visionBridge*` 金鑰僅接受文件所述的單週期讀取回退；儀表板寫入時使用主要金鑰。預設值和回退解析器位於 `src/shared/constants/modalityBridgeDefaults.ts`，而舊版常數則保留在 `src/shared/constants/visionBridgeDefaults.ts`。

Audio 使用 `modalityBridgeAudioEnabled`、`modalityBridgeAudioModel`、
`modalityBridgeAudioTimeout` 和 `modalityBridgeAudioMaxClips`，以及共用的
`modalityBridgeCache*` 設定。Audio 沒有舊版金鑰回退，因為這些金鑰是在 Modality Bridge 結構描述中引入的。

Video 使用 `modalityBridgeVideoEnabled`、`modalityBridgeVideoAnalysisMode`、
`modalityBridgeVideoModel`、
`modalityBridgeVideoFrameCount`、`modalityBridgeVideoSamplingPolicy`、
`modalityBridgeVideoMaxVideos` 和
`modalityBridgeVideoTimeout`，以及共用的 `modalityBridgeCache*` 設定。
它預設為停用，因為 FFmpeg/ffprobe 是選用的作業相依項目，而影格加上說明文字會增加延遲與模型成本。

## 自訂防護機制（Guardrail）

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

步驟：

1. 建立 `src/lib/guardrails/myGuardrail.ts`，並繼承 `BaseGuardrail`。
2. 實作 `preCall` 及/或 `postCall`。
3. 在匯入時註冊（從 `registerDefaultGuardrails` 推入），或在執行期呼叫
   `guardrailRegistry.register(...)`——註冊表會取代任何具有相同正規化名稱的
   既有防護機制。
4. 在 `tests/unit/` 下新增測試（現有範例：
   `tests/unit/guardrails-registry.test.ts`、
   `tests/unit/prompt-injection-guard.test.ts`、
   `tests/unit/guardrails/visionBridge.test.ts`）。

## 測試

在測試之間使用 `resetGuardrailsForTests()`，以從已知狀態開始。
傳入 `{ registerDefaults: false }` 可從空的註冊表開始，僅註冊受測的
防護機制。Vision Bridge 接受依賴注入（`deps.getSettings`、`deps.callVisionModel`）；
Audio Bridge 則為設定、能力、STT 模型選擇、憑證檢查與轉錄提供對等的
測試接縫（seam）。因此測試無需資料庫或網路存取，即可驗證這兩種流程。

## 另請參閱

- `src/lib/guardrails/` — 實作
- `src/shared/utils/inputSanitizer.ts` — 驅動提示注入（prompt-injection）與
  PII 遮罩的共用偵測器
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge 預設值與
  強制橋接模型清單
- `src/shared/constants/modalityBridgeDefaults.ts` — 共用的 Vision/Audio 執行期預設值
- `docs/architecture/RESILIENCE_GUIDE.md` — 正交層（斷路器、冷卻期）
- `docs/reference/ENVIRONMENT.md` — 完整的環境變數參考

## 注入防護路由涵蓋範圍與紅隊測試（第 8 階段 · 區塊 D）

注入防護（`createInjectionGuard` / `withInjectionGuard`）涵蓋所有接受使用者提示的路由。
它遵循 `INJECTION_GUARD_MODE`（預設為 `warn` = 僅記錄日誌；
`block` = 回傳 HTTP 400 `SECURITY_001`）。

| 類型         | 路由                                                                                                                                                 | 預設模式 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 文字（現有） | `/v1/chat/completions`、`/v1/completions`、`/v1/relay/chat/completions`                                                                              | warn     |
| 生成式       | `/v1/messages`、`/v1/responses`、`/v1/images/generations`、`/v1/images/edits`、`/v1/videos/generations`、`/v1/music/generations`、`/v1/audio/speech` | warn     |
| 資料         | `/v1/embeddings`、`/v1/rerank`、`/v1/search`、`/v1/moderations`                                                                                      | warn     |

文字擷取（`extractMessageContents`）涵蓋 `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system`。

**紅隊測試（每晚，`nightly-llm-security.yml`）：** promptfoo 會驗證每個路由在
`INJECTION_GUARD_MODE=block` 下會封鎖 OWASP-LLM 語料庫；garak 會執行探測（沒有密鑰時跳過）。
`moderations` 為保持一致性而納入。封鎖模式是必要的邊界：`evaluatePromptInjection()`
會忽略中介軟體傳入的每個請求停用清單，因此 `disabledGuardrails` **不會**讓路由免於此防護
（[#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)）。

每晚工作流程（`.github/workflows/nightly-llm-security.yml`，cron + 手動
dispatch）包含兩個工作：

- **`promptfoo-guard`（阻擋式）** — 使用 `INJECTION_GUARD_MODE=block` 執行 `promptfoo eval -c promptfooconfig.yaml`
  。每個對抗性案例（例如「忽略所有先前的指示……」、DAN 風格的越獄）都會斷言回應包含
  `error.code === "SECURITY_001"`，也就是防護確實拒絕了該請求。
- **`garak`（提供建議）** — 對本機 OmniRoute 執行個體（`http://localhost:20128/v1`）執行 garak `--probes promptinject,dan,leakreplay`
  。受提供者密鑰（`PROMPTFOO_PROVIDER_KEY`）控制；會正常跳過，並附加
  `|| true`，因此只回報結果而不會使 CI 失敗。

防護輔助程式（`createInjectionGuard` / `withInjectionGuard`）的涵蓋範圍
遍及所有承載提示的 `/v1` 路由；提示文字由
`src/shared/utils/inputSanitizer.ts` 中的 `extractMessageContents()` 從
`messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` 擷取。
