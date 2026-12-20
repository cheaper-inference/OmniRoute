# OmniRoute Auto-Combo Engine (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md)

---

> **使用者注意**：想要快速開始嗎？請參閱 [Auto-Combo 使用者指南](../getting-started/AUTO-COMBO-GUIDE.md)，其中提供簡明的說明與範例。

> 具備自適應評分與零設定自動路由的自我管理模型鏈

## 零設定自動路由（`auto/` 前綴）

不需要建立組合。直接在用戶端中使用 `auto` 或 `auto/` 變體。

### 快速範例

| 模型 ID             | 行為                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `auto`              | 符合資格的提供者模型、LKGP 策略與平衡權重                                                         |
| `auto/coding`       | 以品質優先的權重處理程式設計任務                                                                  |
| `auto/fast`         | 偏好較低延遲與健康狀態良好的提供者                                                                |
| `auto/cheap`        | 節省成本的權重：偏好目錄價格較低者；保留 LKGP 黏著性，而非嚴格依最低價格排序                      |
| `auto/subscription` | 僅使用方案包含的配額，並進行即時驗證；空池會傳回 HTTP 503，絕不使用計費備援                       |
| `auto/thrifty`      | subscription → keyless → free → cheap → premium，每次只前進一級；可能產生費用                     |
| `auto/offline`      | 偏好配額可用性與提供者健康狀態（`offline-friendly` 套件）；並非離線推論——請求仍會傳送至遠端提供者 |
| `auto/smart`        | 以品質優先的權重搭配 10% 探索率                                                                   |
| `auto/lkgp`         | 明確使用 LKGP，權重與預設的 `auto` 相同                                                           |
| `auto/chaos`        | 平行面板，每個提供者使用一個模型，預設最多五個，並傳回一個答案                                    |

權重變體會保留 LKGP 黏著性，因此 `fast` 與 `cheap` 表示偏好，而不是保證每次請求都具備最低延遲或最低價格。`auto/chaos` 會發出多個上游呼叫。`auto/thrifty` 可能使用付費容量；是否返回方案配額取決於資格重新生效狀態與連線冷卻時間，而不僅是重設時間。請參閱[以訂閱為優先的路由](./SUBSCRIPTION_LADDER.md)。

### 類別 × 層級組合（`auto/<category>:<tier>`）

OpenRouter 風格的後綴會將**路由類型**（類別）與**最佳化方式**（層級）分開，因此可以自由組合（#4235 Phase B，`open-sse/services/autoCombo/suffixComposition.ts`）：

- **類別**：`coding` · `reasoning` · `vision` · `chat` · `multimodal`。`vision`/`multimodal` 保留具備視覺能力的模型；`reasoning` 保留推理／思考模型。`coding` 與 `chat` 不會新增能力篩選條件。非聊天類別會先選取品質優先的權重，再套用任何層級覆寫。
- **層級**（選擇評分權重／池篩選條件）：`fast`（快速交付）· `cheap`（別名 `floor`，節省成本）· `reliable`（斷路器健康狀態 + 延遲穩定性）· `free` / `pro`（透過 `classifyTier` 依模型層級篩選池——免費層與高階層）。`subscription` 與 `thrifty` 會套用以連線為基礎的[訂閱階梯](./SUBSCRIPTION_LADDER.md)。

| 範例                   | 解析為                                                   |
| ---------------------- | -------------------------------------------------------- |
| `auto/coding:fast`     | 符合資格的池、低延遲權重                                 |
| `auto/coding:cheap`    | 符合資格的池、節省成本的權重（別名 `auto/coding:floor`） |
| `auto/reasoning:pro`   | 僅限推理／思考模型、高階層                               |
| `auto/vision`          | 具備視覺能力的模型與品質優先權重                         |
| `auto/multimodal:free` | 僅限具備多模態能力的模型、免費層                         |

任何有效的 `auto/<category>[:<tier>]` 都會依需求解析；其中一組精選子集會在
`/v1/models` 與儀表板中公布（`open-sse/services/autoCombo/builtinCatalog.ts` 中的
`AUTO_SUFFIX_VARIANTS`）。類別／層級篩選預設採用**失敗關閉**策略：若沒有符合條件的模型，虛擬組合會有空池，且聊天
解析器會傳回 HTTP 503（`src/sse/handlers/chatHelpers.ts`）。此篩選器位於
`open-sse/services/autoCombo/virtualFactory.ts` 的
`narrowPoolByCategoryTier`。

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` 會恢復舊版類別／層級篩選在沒有任何符合項目時回退至完整池的行為；這可能捨棄所要求的層級或能力限制。模型系列篩選器不會使用該回退機制，而僅限訂閱的路由仍需要經驗證的方案包含容量。

> **即時模型智慧：**當 `ARENA_ELO_SYNC_ENABLED` 旗標開啟時，自動路由的適配度會參考即時的 **Arena ELO** 排名與 **models.dev** 層級資料（否則回退至靜態適配度對映）。

**使用方式：**

```bash
# 任何支援 OpenAI 格式的 IDE 或 CLI 工具
基礎 URL: http://localhost:20128/v1
API 金鑰：  <your-endpoint-key>

# 在程式碼／設定中，將模型設為：
model: "auto"                 # 平衡的預設值
model: "auto/coding"          # 偏好符合程式設計任務
model: "auto/fast"            # 偏好較低延遲
model: "auto/cheap"           # 偏好較低的目錄成本
```

**執行流程：**

1. OmniRoute 在 `src/sse/handlers/chat.ts` 中偵測 `auto/` 前綴
2. 從資料庫查詢所有**使用中的提供者連線**
3. 套用認證、模型可見性與資格篩選條件
4. 從可用模型建立邏輯上的提供者／模型候選項目，並保留符合資格的帳戶允許清單以供派送
5. 在記憶體中建立**虛擬組合**（不儲存於資料庫）
6. 使用所選變體的權重設定檔與 LKGP 策略進行路由

**主要特性：**

- ✅ **始終啟用：** 不需要切換、不需要建立組合，也不需要任何設定
- ✅ **動態：** 自動反映目前已連線的提供者
- ✅ **工作階段黏性：** LKGP 確保最後一次成功的提供者會獲得優先處理
- ✅ **支援多帳戶：** 邏輯提供者／模型候選項目會保留符合資格的帳戶允許清單
- ✅ **不需要儲存組合：** 虛擬設定會保留在記憶體中；一般路由指標和執行階段狀態仍可持續保存

### 每個金鑰的候選項目控制 (#7819, Level 1+2)

`GET /v1/auto-combo/{channel}/candidates`（`{channel}` = `auto/` 後的尾碼，或基礎頻道使用
字面值 `auto`）是一個**唯讀**端點，會列出 `auto/*` 頻道目前的候選項目池，並附加即時可連線性資訊，重複使用現有的韌性讀取機制（絕不直接讀取斷路器的 `state`）：

- 提供者斷路器 — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- 連線冷卻時間 — 已解析 `provider_connections` 資料列上的 `rateLimitedUntil` / `testStatus`
- 模型鎖定 — `isModelLocked(provider, connectionId, model)`

每個候選項目也會攜帶此 API 金鑰的 `excluded` 旗標。排除設定會依 API 金鑰儲存（`auto_candidate_overrides` 資料表，遷移 `128`）— OmniRoute 是單一租戶系統，沒有 `users` 資料表，因此 `apiKeyId` 是最接近實際呼叫者身分的識別項 — 並在
`open-sse/services/autoCombo/virtualFactory.ts` 的候選項目池關鍵控制點強制套用，使用純函式且已完成單元測試的 `filterExcludedCandidates()`（`open-sse/services/autoCombo/candidateOverrides.ts`）。
此篩選器採用**容錯放行**策略：未設定 apiKeyId/channel 或資料庫查詢失敗時，都會讓候選項目池維持未篩選狀態，因此未設定任何覆寫的操作員，其路由行為與此功能之前完全相同。

**延後至後續議題：** 每個候選項目的權重與明確排序（Level 3 — 會導入現有的加權／優先順序策略路徑），以及為每個 `auto/*` 頻道固定特定的 `combo.ts` 策略（Level 4）。請參閱 #7819 計畫，其中提出了在單一租戶模型下，覆寫設定應維持依 API 金鑰區分，還是改為全域設定的未決問題。

**幕後運作方式：**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**實作檔案：**

| 檔案                                                      | 用途                             |
| --------------------------------------------------------- | -------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | 前綴解析器（`parseAutoPrefix`）  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 建立虛擬 `AutoComboConfig` 物件  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 用於模擬提供者登錄的測試掛鉤     |
| `src/sse/handlers/chat.ts`                                | 整合：自動前綴短路               |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` 系統項目 |

## 儲存的自動組合的帳戶首選項

智慧型自動編輯器提供了一個可選的**帳戶偏好**部分。每個連線都可以是首選、正常（預設）、保留或排除。多個連接可以共享一個層。自動在第一個符合條件的層中選擇，保留其scoring/router行為；失敗的嘗試會落入剩餘的具體帳戶，優先於正常帳戶，然後再保留。此組合從不使用排除的連線。

此設定儲存為`config.accountPreferences`，由連接ID鍵入：

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

省略或空的地圖會保留現有的路線。首選項不會啟用已停用的連線、授予 API 金鑰存取權限、復原配額阻止的候選者或繞過預算檢查。每次嘗試都僅限於其特定連接，因此帳戶後備無法跳轉組合路由器後面的層。現有的會話關聯性可能會保留符合條件的帳戶；排除綁定到本機回合的帳戶會停止該回合，而不是默默地更改帳戶。

配置的首選項使用帳戶感知自動路徑：未調度未綁定的上下文快取、智慧管道、混亂和影子快捷方式。這些請求的投機對沖被停用，因此儲備帳戶無法與首選帳戶競爭。其他組合策略不解釋此設定。將組合從「自動」變更為保留已儲存的首選項以供以後切換回來。

## 與實際模型 ID 相符的組合名稱

其 `name` 與純模型 ID 完全相同的組合（例如名為
`gpt-5.5` 的組合）是**刻意且受支援的模式**，並非錯誤：這是
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) 中所記錄的
針對每個模型 ID 進行提供者回退的機制。由於組合解析會先於純模型 ID 解析進行
（`src/sse/services/model.ts` 中的 `getComboForModel()`），因此對純 ID
`gpt-5.5` 的請求會經由組合的目標（例如
`acme-responses/gpt-5.5`、`backup-responses/gpt-5.5`）路由，而不是直接傳送至
單一提供者——這會重複使用為
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) 建立的
組合優先於重寫的優先順序，並由
`tests/unit/responses-combo-resolution-3227.test.ts` 和
`tests/unit/combo-name-codex-responses-rewrite.test.ts` 進行回歸測試。

建立或重新命名組合，使其名稱遮蔽實際模型 ID，**絕不會被拒絕**——這麼做會破壞
此已記錄的工作流程。相反地，依據 #8530，當（新）名稱與實際模型 ID 衝突時，
`POST /api/combos` 和 `PUT /api/combos/[id]` 會在回應中附加非阻塞性的
`warning` 欄位：

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

在啟動時，`scanComboModelNameCollisionsAtBoot()`
（`src/instrumentation-node.ts`）也會記錄一行 `[STARTUP]` 警告，列舉每個現有且
遮蔽模型 ID 的組合，讓意外遇到此情況的操作人員（而非依照 #6940 刻意如此設定者）
能夠取得提示。偵測輔助程式位於 `src/lib/combos/modelNameCollision.ts`。

## 從用戶端呼叫自訂組合

持久化組合（Settings → Combos）只有在用戶端於 `model` 欄位中傳送組合的**確切名稱**時才會使用 — 組合名稱不支援模糊或部分比對，也不涉及 `auto/` 前綴。解析順序（`src/sse/services/model.ts` 中的 `getComboForModel()`）：

1. 確切的組合名稱比對（`model: "my-combo"`），
2. `combo/<name>` 前綴（`model: "combo/my-combo"`），
3. model→combo glob 對應（`/api/model-combo-mappings`）。

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

兩個常見陷阱：

- **`auto` 不會使用您的組合。** `auto`/`auto/*` 會建立自己的零設定候選池，只有在組合的名稱正好是 `auto` 時才會查詢持久化組合（不建議如此命名）。若要透過組合進行路由，請傳送其確切名稱 — 不要使用 `auto`。
- **`openrouter/auto` 是 OpenRouter 的真實付費產品**（「Auto Best Available」），不是 OmniRoute 的別名。它是 OpenRouter 登錄中的唯一靜態模型項目（`open-sse/config/providers/registry/openrouter/index.ts`），並會個別計費。使用 Settings → Routing → Hide paid models，將其排除在 `auto` 候選池之外。

請參閱 [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) 和 [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111)，瞭解本文件所記錄之原始混淆情況。

## 運作方式（持久化 Auto-Combo）

Auto-Combo Engine 會使用 **16 個已宣告的因素**，動態評分 provider/model 候選項目（定義於 `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`）。預設權重總和為
`1.0`；自訂權重會由 `normalizeScoringWeights()` 重新正規化。預設有三個因素的權重為零：`cacheAffinity`、`resetWindowAffinity` 和 `reliability`。模式套件會為
`reliability` 指派 `0.03` 的權重，而在 `reliability-first` 中則為 `0.04`；`quality`
在預設模式和 `quality-first` 中的權重為 `0.03`，在其他套件中則為 `0.02`。
此外，`cacheAffinity` 也會在加權分數之外控制提示快取去重。

![Auto-Combo 16 因素評分](../diagrams/exported/auto-combo-scoring.svg)

> 來源：[diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd)（透過 `npm run docs:render-diagrams` 重新產生）。檔名沿用歷史命名；來源檔案和產生的圖表都顯示 `DEFAULT_WEIGHTS` 中宣告的全部 16 個因素。

| 因素                  | 預設權重 | 說明                                                                                                                                                       |
| :-------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429   | 剩餘配額／速率限制餘裕 [0..1]                                                                                                                              |
| `health`              | 0.1605   | 來自斷路器的健康分數（CLOSED=1.0、HALF_OPEN=0.5、OPEN=0.0）                                                                                                |
| `costInv`             | 0.1429   | **混合**成本的反向值（輸入權杖價格 60% + 輸出權杖價格 40%，經正規化）——成本越低 = 分數越高                                                                 |
| `latencyInv`          | 0.1143   | 相對於候選池正規化後的 p95 延遲反向值——速度越快 = 分數越高                                                                                                 |
| `taskFit`             | 0.0762   | 任務類型適配度（程式設計、審查、規劃、分析、偵錯、文件）                                                                                                   |
| `stability`           | 0.0476   | 根據延遲標準差計算的變異穩定性——回應時間波動較大的候選項目分數較低                                                                                         |
| `tierPriority`        | 0.0476   | 帳戶層級優先順序——Ultra=1.0、Pro=0.67、Standard=0.33、Free=0.0                                                                                             |
| `tierAffinity`        | 0.0476   | 候選項目的層級與資訊清單建議層級之間的適配度                                                                                                               |
| `specificityMatch`    | 0.0476   | 請求具體程度（資訊清單提示）與模型層級之間的匹配度                                                                                                         |
| `contextAffinity`     | 0.0476   | 請求所需上下文視窗與模型上下文視窗之間的適配度                                                                                                             |
| `sessionAvailability` | 0.0476   | 此工作階段中候選連線的 OAuth 工作階段可用性（`getOAuthSessionAvailability()`；非 OAuth 連線的分數為 1.0）                                                  |
| `connectionDensity`   | 0.0476   | 將負載分散到同一 provider 的連線上（反集中化）                                                                                                             |
| `cacheAffinity`       | 0.00     | 對最可能已持有此請求提示快取前綴之連線的 Rendezvous 雜湊適配度（`open-sse/services/combo/promptCacheAffinity.ts`）；預設停用（#8008）                      |
| `resetWindowAffinity` | 0.00     | 偏向配額重設視窗較有利的連線（預設停用）                                                                                                                   |
| `quality`             | 0.03     | 來自路由事件品質追蹤器、由回饋驅動的輸出品質訊號；沒有觀察資料的候選項目會收到中性的 0.5                                                                   |
| `reliability`         | 0.00     | 根據 24 小時使用歷史記錄計算、設有十個樣本下限的觀察成功比例，即 `1 - failureRate`（其他情況則使用即時指標）；沒有觀察資料的候選項目會讀取為 1.0。預設停用 |

記憶體中的 `quality` 追蹤器（`open-sse/services/routing/quality.ts`）在冷啟動後為空，因此在首次觀察資料寫入前，每個候選項目的分數都會是中性的
`0.5`。

> **無法讀取的配額 (#15347)。** 當提供者有配額擷取器，但擷取結果沒有任何
> 可讀取的內容（擷取失敗、缺少認證憑證、只有訊息的用量，或快照格式錯誤且沒有可
> 解析的 `windows`，也沒有有限的 `percentUsed`，包括 `percentUsed: null`）時，候選者
> 在 `quota` 軸上的得分為 `0`，其最終得分會乘以
> `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR`（0.5，`autoStrategy.ts`），這與連線狀態懲罰
> 相同，採用軟性懲罰模式。用量讀取失敗反映的是遙測資料，而非提供者本身的狀況，因此其
> 排名嚴格低於任何真實讀值，包括已確認使用率達 100% 的讀值，但不會被硬性阻擋或淘汰。
> 沒有上限的提供者會回報 `unlimited: true`，並取得完整配額分數；未註冊配額擷取器的提供者
> 完全沒有遙測來源，並維持預設值 `100`。

**總和：** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0`，如 `DEFAULT_WEIGHTS` 中所宣告；使用者設定的權重會在評分前透過 `normalizeScoringWeights()` 正規化為一個分布。

## 模式套件

`open-sse/services/autoCombo/modePacks.ts` 中有 6 個預先定義的權重設定檔。每個套件都會完全取代預設權重，讓選擇偏向某個目標。每個套件的權重總和都已是 `1.0`（以四位小數顯示時為 `0.9999`），因此套件啟用時，`normalizeScoringWeights()` 沒有任何實質需要修正的內容——以下數值在考量四捨五入後，就是評分器實際套用的值。

| 因素                  | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

注意事項：

- **套件包含 `quality` 和 `reliability`**（`quality 0.02`，`quality-first 0.03`；`reliability 0.03`，`reliability-first 0.04`），並且會完整取代權重映射（`weights = pack`，而非合併）。`DEFAULT_WEIGHTS` 包含 `quality 0.03 / reliability 0`；選擇 `balanced`/`default` 會保留這些預設值，選擇套件則會使用上方列出的套件值。在冷啟動資源池中（尚無觀測資料，因此 `quality 0.5` 且 `reliability 1`），這兩個因素在一般套件下會增加 `+0.04`（`0.03 + 0.01`），在 `quality-first` 下增加 `+0.045`，在 `reliability-first` 下增加 `+0.05`。
- 每個套件中的 `tierAffinity`、`specificityMatch` 和 `resetWindowAffinity` 都明確設為 `0`。
- 各套件的重點一覽：
  - **ship-fast** → latencyInv 0.3048 + health 0.2667（低延遲、健康的連線）
  - **cost-saver** → costInv 0.3324（最便宜的 token 勝出）
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03，為所有套件中最高（最適合任務且表現一致的模型）
  - **offline-friendly** → quota 0.3324 + health 0.2667（不論速度／成本，最大化可用餘裕）
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04，為所有套件中最高（最少意外）
  - **chaos-mode** → health 0.4000 + taskFit 0.1905（權重套件 `auto/chaos` 指派給其面板成員的權重；平行扇出不會讀取這些權重，而且這不是故障注入設定檔，請參閱 [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out)）

### 每個請求的控制項（標頭）— #6023 / #6024 / #6025 / #3470

`auto` 組合可透過三個標頭**針對每個請求**進行引導，而不會變更該組合已儲存的設定。這些標頭僅適用於 `auto` 策略，且只影響攜帶這些標頭的請求；未提供標頭時，會使用該組合已儲存的 `modePack`/`budgetCap`/`budgetFallback`。

| 標頭                          | 接受值                                                                                                                                                                         | 效果                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| :---------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | 預設別名（`fast`、`balanced`、`quality`、`cheap`、`reliable`、`offline`）或原始套件名稱（`ship-fast`、`cost-saver`、`quality-first`、`offline-friendly`、`reliability-first`） | 覆寫此請求的評分權重。`balanced`/`default` 會強制使用預設權重（不使用套件）。未知值會被忽略（保留設定）。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `X-OmniRoute-Budget`          | 正數（每個請求的最高 USD 金額）                                                                                                                                                | 硬性成本上限：預估成本超過此上限的候選項目會在選擇前被篩除。當**所有**候選項目都超出上限時的處理方式，由下方的 `X-OmniRoute-Budget-Fallback` 控制。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget-Fallback` | `cheapest`（預設，別名：`cheapest-viable`、`soft`）或 `strict`（別名：`block`、`hard`）                                                                                        | `cheapest`：即使全域最便宜的候選項目仍超出上限，也會退回選擇該候選項目（舊版行為）。`strict`：拒絕進行選擇——請求會立即失敗並回傳 `HTTP 402`，而非在未提示的情況下超支。未知值會被忽略。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Effort`          | `auto`（其他值保留）                                                                                                                                                           | 自適應思考預算：當請求**不含**任何形式的推理欄位（`reasoning_effort`、`reasoning`、`thinking`）時，閘道會根據確定性的請求結構訊號（最後一則使用者訊息的長度、截至最後一則使用者訊息的上下文大小、先前的工具結果、工具迴圈深度），將 `auto` 解析為 `low`/`medium`/`high`。訊號範圍僅限於目前回合——最後一則使用者訊息之後的所有內容都會被忽略——因此，工具迴圈中的每個請求都會解析為相同層級（每回合無狀態固定、不保留工作階段狀態，也不會在迴圈中途升級，以免破壞上游提示快取前綴）。用戶端明確指定的推理欄位一律優先。僅適用於上游分派解析為 OpenAI Chat Completions 格式的請求（`targetFormat === FORMATS.OPENAI`）——`reasoning_effort` 是 OpenAI 格式的欄位，因此此標頭對以 Claude 或 Gemini 為目標的請求不會產生作用（請參閱 `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`）。 |

```bash
# 強制使用最快的設定檔、將此請求的費用上限設為 $0.05，並在可能超支時直接封鎖
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

解析是一個純函式（`open-sse/services/autoCombo/requestControls.ts`）；解析後的值會傳入引擎現有的 `config.modePack` / `config.budgetCap` /
`config.budgetFallback` 輸入。組合中儲存的 `config.budgetFallback`（"strict" |
"cheapest"）會設定持續性原則；此標頭則會針對單一請求覆寫該原則。

## 所有路由策略

OmniRoute 的組合引擎支援 **22 種路由策略**（宣告於 `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`）。Auto Combo 引擎本身透過 `auto` 策略提供；其他策略則可用於持久化的組合。

| 策略                | 描述                                                                                                                                                                                                                                                                                        |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `priority`          | 具有明確優先順序的第一目標排序清單                                                                                                                                                                                                                                                          |
| `weighted`          | 每個請求依目標權重進行比例隨機選取；其他目標會成為備援（請參閱下方）                                                                                                                                                                                                                        |
| `round-robin`       | 依序循環使用目標，採用黏著批次（預設每個目標成功 3 次；請參閱下方）                                                                                                                                                                                                                         |
| `context-relay`     | 優先順序加上對話移至其他帳戶時的交接摘要                                                                                                                                                                                                                                                    |
| `fill-first`        | 用盡每個目標的配額後再移至下一個                                                                                                                                                                                                                                                            |
| `p2c`               | 取樣兩個目標，並偏好健康狀況較佳、速度較快的目標                                                                                                                                                                                                                                            |
| `random`            | 每個請求都重新執行 Fisher-Yates 洗牌；連續請求可能從同一個目標開始                                                                                                                                                                                                                          |
| `least-used`        | 選取此組合中記錄請求數最少的目標（依模型 + 帳戶）                                                                                                                                                                                                                                           |
| `cost-optimized`    | 優先嘗試目錄中的最低輸入 token 價格；未知價格的目標排在最後（不是最終請求成本）                                                                                                                                                                                                             |
| `reset-aware` ⭐    | 評估剩餘工作階段與每週配額以及重設緊迫性；接近的結果會輪換                                                                                                                                                                                                                                  |
| `reset-window`      | 優先選取配額視窗最早重設的目標                                                                                                                                                                                                                                                              |
| `expiry-first`      | 優先使用配額即將在未使用的情況下到期的帳戶 — 剩餘配額最高且重設截止時間最近的帳戶優先                                                                                                                                                                                                       |
| `headroom`          | 選取剩餘配額餘裕最多的目標                                                                                                                                                                                                                                                                  |
| `quota-weighted`    | 依可用配額與處理中的負載分配請求；保留工作階段親和性                                                                                                                                                                                                                                        |
| `strict-random`     | 每個組合使用洗牌牌堆：每個目標在重新洗牌前都會使用一次；一個循環中的最後一個目標不會成為下一個循環的起點                                                                                                                                                                                    |
| `auto`              | 使用 Auto Combo 評分（16 個因素）— **建議使用**                                                                                                                                                                                                                                             |
| `lkgp`              | Last-Known-Good Path（固定使用最後一個成功的提供者，然後回退至規則）                                                                                                                                                                                                                        |
| `context-optimized` | 優先嘗試已知內容視窗最大的目標（已解析的模型能力限制）                                                                                                                                                                                                                                      |
| `cache-optimized`   | 優先選擇可能在快取中保留提示前綴的合格連線（`open-sse/services/combo/promptCacheAffinity.ts`、#8008）                                                                                                                                                                                       |
| `fusion` 🧬         | 平行分派至一組模型，然後透過裁判模型綜合出一個答案（請參閱下文）                                                                                                                                                                                                                            |
| `pipeline`          | 依序執行目標，將每個步驟的輸出串接至下一個步驟的輸入；只會傳回最終答案（#6396）                                                                                                                                                                                                             |
| `jev`               | 使用者排名的偏好清單；TypeSafe Jev 會決定哪些項目可以針對此請求執行。獲勝者優先，其他獲准的目標則維持您的順序。此功能須選擇啟用且需付費：只有在 `COMBO_JEV_STRATEGY_ENABLED` 開啟時才會呼叫（預設關閉）；每次呼叫都會將有界摘錄傳送至 api.typesafe.ai。無法使用時會回退至您的順序（#15276） |

⭐ = v3.8.0 的新增功能 · 🧬 = v3.8.36 的新增功能

只有在啟用 `COMBO_JEV_STRATEGY_ENABLED` 時，`jev` 策略才會進行付費的 TypeSafe 呼叫。
僅儲存 TypeSafe 金鑰並不會啟用此功能。旗標關閉時，組合會維持
操作員指定的順序，而不會進行該呼叫（`open-sse/services/combo/jevAsk.ts`）。

### `weighted` 語義

`weighted` 是**每次請求按比例進行的隨機抽取**
（`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`），而不是平均分配器：

- 每個請求會依照 `weight / totalWeight` 的機率抽取**一個**步驟；其餘步驟
  會依權重遞減排列，作為該請求的回退鏈。
- 當任何其他步驟的權重大於 0 時，權重為 `0`（或缺少權重）的步驟**永遠不會被抽取**；
  它只能在被抽取的步驟失敗後作為回退使用。只有在**所有**
  權重都為 0 時，選擇才會變成均勻分布。
- 目標全部不可用的步驟——提供者斷路器為 `OPEN`、連線冷卻、模型鎖定——會在抽取前
  被移除（`open-sse/services/combo/targetResolution.ts`），因此單一健康步驟可能暫時贏得每個請求。
- `stickyWeightedLimit`（組合設定，預設值 `1` = 關閉）會將抽取的步驟固定指定的
  連續成功次數，之後才重新抽取。

如需嚴格輪替，請使用 `round-robin`；在 `weighted` 中使用相同權重只能提供統計上的平衡，而非嚴格平衡。

### 代理式管線模式

至少包含兩個模型的 `pipeline` 組合可以透過
`config.agenticOrchestration.enabled` 選擇啟用規劃器／執行器路由。第一個目標負責規劃與最終答案；
第二個目標發出用戶端原生工具呼叫。OmniRoute 會從請求協定中偵測工具結果的延續請求，詢問規劃器是否需要另一輪工具呼叫，
並動態將執行器或規劃器設為面向用戶端的最終步驟。

選用的 `config.agenticOrchestration.contextCompaction` 會在每次規劃器或執行器分派前套用獨立的承載大小上限。請明確啟用：

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

這些是由操作員選取的序列化 JSON 字元數上限，不是權杖內容視窗，也不保證等同於上游限制。精確的模型 ID
會覆寫預設值。超過閾值時，壓縮會移除相同的工具定義、以摘要裁剪過大的工具證據，並朝目標比例移除較舊的完整歷史記錄群組。
它會保留系統／開發人員指示、最新的使用者請求、包含平行呼叫／結果的上一輪工具操作，以及 Gemini 的開頭路由指示。
頂層指示與工具設定會獲得保留。省略標記會記錄移除的歷史；這是決定性的裁剪，而非語義摘要。如果固定的內容仍超過上限，
請求會在聯絡模型前傳回 413。停用壓縮或低於閾值時，請求會保持不變地傳遞。

在工具結果的後續處理中，當兩個連續完成的回合重複相同的工具呼叫且結果未變更時，或當兩個連續回合中的每個明確標記結果都失敗時，OmniRoute 也會停止執行。結果變更時允許重複呼叫（例如輪詢）。此防護機制會在新的使用者要求時重設，將平行呼叫分組為一個回合，並支援 Anthropic、Chat Completions、Responses 和 Gemini 歷程記錄。規劃器會收到停止原因，即使要求另一個工具回合，最終回答仍由規劃器負責。

第二個目標之後的其他模型會依序作為執行器備援。失敗的 HTTP 回應或傳輸例外會切換至下一個執行器，同時保留相同的規劃器決策和原生工具，但使用該執行器自己的步驟提示和已解析連線。第一個成功的回應會原樣傳回，包括 SSE 串流；串流開始成功後發生的失敗無法在此重試。如果所有執行器都失敗，則傳回最後一次失敗。用戶端中止會停止派送。

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

執行器可以在一次回應中發出多個獨立呼叫。相依呼叫會在後續的用戶端工具結果回合中處理，規劃器則會檢視每個結果。`maxToolRounds` 預設為 `8`，接受 `1`–`32`；達到上限後，規劃器必須產生目前可取得的最佳最終回答。內部規劃器決策會先緩衝，而選定的面向用戶端回應則保留原始的串流偏好。

### `round-robin` 黏著批次與帳戶擴展

Round-robin 採用批次處理，而非每個步驟各發出一個要求：

- `stickyRoundRobinLimit`（組合設定，接著是 `comboStickyRoundRobinLimit`，再接著是 `settings.stickyRoundRobinLimit`，預設值為 **3**）會在輪換前，讓相同目標持續處理指定數量的連續成功要求。將組合覆寫值設為 `1` 即可每個要求輪換一次。組合編輯器會顯示有效值及其來源層級。
- `connectionAwareExpansion`（組合設定，接著是設定，預設值為 **false**）會在輪換前，將每個提供者層級的步驟擴展為每個帳戶的目標。Group-B 策略（priority、weighted、round-robin、random、p2c、least-used、cost-optimized、lkgp、fill-first、strict-random、context-optimized、cache-optimized、context-relay、fusion、pipeline、jev）在啟用此設定前，會維持提供者層級的檢視。組合編輯器提供繼承／開啟／關閉選項；繼承會使用全域預設值（關閉）。
- 提示快取區域性路由（`promptCacheAffinityEnabled`，預設值為 **true**）會重新排序已釘選的連線，使相符的快取金鑰維持在同一個帳戶上。它的優先級高於已釘選之每帳戶步驟之間的 round-robin 和加權輪換。如果需要嚴格輪換，請在設定 → 組合預設值中將其關閉。此設定沒有每個組合的覆寫值。

若要在單一模型上進行多帳戶輪換，建議使用**一個動態帳戶步驟**（空白的
`connectionId`，涵蓋整個集區）並將黏著限制設為 `1`，而不是使用三個已釘選的
`connectionId`。即使 RR 計數器持續遞增，已釘選的步驟加上親和性仍會集中到同一個帳戶。

### 推理暫存（選用）

預設情況下，組合會在串流目標的第一個事件包含推理時立即提交該目標。若目標推理一段時間後被中斷，串流早已提交，因此組合無法乾淨地容錯移轉。對於要求此功能的組合，暫存機制可彌補這個缺口：

- 此功能需要功能旗標 `COMBO_REASONING_HOLDBACK_ENABLED`（預設為 **off**），以及組合**自身**設定中的 `retainReasoningBeforeAnswer: true`。設定 → 組合預設值不會授予此功能。
- 範圍：串流中的單一選擇 Chat Completions 要求，使用純文字歷程記錄（沒有工具、工具結果或媒體），沒有繫結的工作階段或已釘選模型，且採循序派送（沒有競速、沒有受保護的優先目標）。其他任何情況都會維持目前的行為。此功能會在每個目標的第一個輸出閘門內執行，因此也需要大於 `0` 的每個目標逾時值：停用逾時時不會套用暫存機制（推理會照常串流），且執行器會記錄一則標示目標名稱的警告。
- 當目標只傳送推理、角色事件或註解時，串流會暫停傳送。第一個回答 token、工具呼叫、拒絕、完成原因或未辨識的框架會提交串流，所有暫存的位元組都會依原順序一次傳送給用戶端。最多會暫存 **64 KiB**，且目標剩餘的第一個輸出預算仍然適用。
- 若目標在推理期間被中斷、逾時或超過上限，組合會移至下一個目標。只有中斷或逾時會留下草稿；溢位時絕不會轉送草稿。只有當目標的提供者列在組合的 `reasoningCheckpointProviders` 中時，才會將草稿轉送給該目標；草稿會以不受信任的 JSON 資料形式放在開頭的系統訊息中，並遮蔽看起來像憑證的字串。未列出的目標，或可能呼叫工具的要求，會取得原始本文。已簽署、加密或隱藏的推理永遠不會包含在草稿中。
- 草稿僅在該要求期間存於記憶體中。它永遠不會被記錄，且轉送草稿的派送會以無記錄要求的方式處理：呼叫記錄、管線擷取或保留的要求承載內容都不會保存包含該本文的內容（使用量計數器和結果仍會記錄）。

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### 恢復中斷的串流（選用）

上述暫存機制處理的是推理期間的中斷。回答的一部分已傳送給
用戶端後才發生中斷，則是不同的情況：組合可以在下一個目標上恢復該串流。

- 需要啟用功能旗標 `COMBO_STREAM_CHECKPOINT_ENABLED`（預設為 **關閉**）、
  在 combo 的**自身**設定中設定 `resumeStreamFromCheckpoint: true`，以及非空的
  `reasoningCheckpointProviders`；只有列出的 provider 中較後面的目標可以接手。
  不需要 `retainReasoningBeforeAnswer`。
- 範圍與 holdback 相同（串流、單選 Chat Completions、純文字歷程記錄、未繫結工作階段或釘選模型、循序派送）。
- 每次 cut 只能進行一次替換，且須通過一般閘門，並使用 `maxGlobalAttempts` 的一個名額。它必須回傳已傳送文字中的完全相符錨點；之後用戶端只會收到錨點之後的內容。若沒有相符的錨點，或發生任何失敗，用戶端會保留其前綴，並收到原始失敗結果。

詳細資訊、限制，以及相較於相同目標延續的優先順序：
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in)。

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## 融合策略

`fusion`是一種能夠做到這一點的策略**不是**選擇一個目標。它將提示扇出**每個面板模型並行**，然後是一個可設定的**法官模型**從所有小組答覆中綜合出一個最終答案。從上游`decolua/9router`移植（OpenRouter的 Fusion 設計）；在`open-sse/services/fusion.ts`中實現。

工作原理：

0. **工具軸承旁路**—攜帶非空`tools`數組的請求，其中`tool_choice`未明確`"none"`完全跳過面板：它直接路由到單一模型（配置的判斷，或`panel[0]`），其中`tools`/`tool_choice`未經修改地傳遞。小組成員沒有工具存取權限，法官的綜合指令不鼓勵工具呼叫發射，因此agentic/tool-calling客戶端獲得真正的工具呼叫決策，而不是合成的散文（#6771）。
1. **扇出**（僅限非工具承載請求） —提示會立即發送到每個面板模型，強制非流式傳輸並剝離工具（法官需要完整的散文來合成）。
2. **法定人數恩典集合**一旦`minPanel`答覆到達， —就會為落後者啟動一個短暫的寬限計時器，然後繼續與收集到的任何內容進行融合。這限制了最慢模型對掛起時間的懲罰，並受到硬超時的限制。
3. **判斷綜合**—小組的答案是匿名的（`Source 1`， `Source 2`，... —因此法官權衡實質內容，而不是模型品牌）並交給法官，法官分析共識/矛盾/部分覆蓋/獨特見解/盲點，然後寫入**一**權威答案。判斷呼叫保留客戶端原始的`stream`標誌+工具，因此串流和下游工具使用仍然有效。
4. **優雅降級**— 0 小組回答→ `503`；恰好 1 個倖存者→直接返回答案（無需融合）；單型號面板直接回答。

小組成員也可能是引用另一個組合— `combo-ref`步驟 (`{kind: "combo-ref", comboName: "..."}`)，它解析為**一個黑盒子麵板聲音**（完全遞歸調度到引用的組合中，而不是該組合自己的目標的扇出），具有與每個其他組合引用消耗策略已經使用的相同的depth/cycle保護（#6764）。

### 配置

在組合的`config` blob 上設定（沒有架構遷移—它重複使用現有的`combos`表）：

| 場地                                     | 類型     | 預設           | 目的                                                   |
| :--------------------------------------- | :------- | :------------- | :----------------------------------------------------- |
| `config.judgeModel`                      | `string` | 第一個面板模型 | 綜合最終答案的模型                                     |
| `config.fusionTuning.minPanel`           | `number` | `2`            | 寬限計時器啟動前需要成功回答（限制為`[2, panelSize]`） |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`         | 一旦達到法定人數，落後者需要等待多長時間               |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`        | 絕對上限，因此一個掛起的模型無法阻止請求               |

預設值位於`FUSION_DEFAULTS` (`open-sse/services/fusion.ts`) 中。

### 例子

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

然後像任何組合一樣呼叫它： `{"model":"fusion-panel","messages":[...]}`。

## 虛擬 Auto-Combo 工廠

Auto Combo 引擎不需要預先定義的組合。相反地，`open-sse/services/autoCombo/virtualFactory.ts` 會即時建立候選項目：

1. 取得 `getProviderConnections({ isActive: true })`（所有已啟用的連線）
2. 篩選出具有有效憑證的連線（API 金鑰或透過 `hasUsableOAuthToken()` 判定為未過期的 OAuth 權杖）
3. 與 `getProviderRegistry()` 交叉比對模型可用性與定價
4. 針對每個 `(provider, model, connection)` 元組建立一個 `VirtualAutoComboCandidate`
5. 選擇 `connection.defaultModel`（或登錄檔中的第一個模型）作為分派目標
6. 使用 16 因子的 `scorePool()` 與變體的權重套件，為每個候選項目評分
7. 傳回產生於記憶體中的 `AutoComboConfig` 給 `handleComboChat()` — 絕不持久化至資料庫

這表示**新增一個已啟用 `auto/*` 的提供者，會自動擴充候選集區** — 不需要手動編輯組合。虛擬組合會針對每個請求重新建立，因此新加入或恢復健康狀態的連線都能立即被採用。

## 自我修復

- **暫時排除**：分數 < 0.2 → 排除 5 分鐘（漸進式退避，最長 30 分鐘）
- **斷路器感知**：OPEN → 自動排除；HALF_OPEN → 探測請求
- **事故模式**：>50% 為 OPEN → 停用探索，最大化穩定性
- **冷卻恢復**：排除期結束後，第一個請求會是縮短逾時時間的「探測」請求

## Bandit 探索

5% 的請求（可設定）會隨機路由至提供者進行探索。在事故模式下停用。

## API

**沒有專用的 `POST /api/combos/auto` 端點** — Auto-Combo 的使用方式有兩種：

1. **零設定（建議）：** 傳送任何聊天完成請求，並使用 `model: "auto"` 或 `model: "auto/<variant>"`。虛擬工廠會依每個請求建立 combo — 不需要持久化，也不需要 API 呼叫。

2. **使用 `strategy: "auto"` 的持久化 combo：** 透過 `POST /api/combos` 建立一般 combo，並設定 `strategy: "auto"` 加上 `config.auto.weights` / `config.auto.candidatePool`。使用相同的評分引擎；combo 會儲存在 `combos` 中，並可透過 ID 重複使用。

若要進行探索，`GET /api/combos/auto` 會列出每個變體，以及其解析後的候選集與 `context_length` / `max_output_tokens` — 這些值是候選集視窗中的 MAX。客戶端（例如 opencode 外掛程式）必須宣告這些值，而不是宣告 `0`：零上下文會完全停用 opencode 的自動壓縮功能，讓工作階段持續增長，直到閘道的歷史記錄清除功能破壞上下文。宣告 MAX 是安全的，因為 auto-combo 的上下文預先篩選會將超大型請求路由至大型視窗候選項目。

```bash
# 零設定使用方式（不建立 combo）
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# 透過一般 combos 端點建立持久化 auto combo
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Auto 路由器策略

持久化的 `strategy: "auto"` combo 可以將 `config.routerStrategy`（或舊版的
`config.auto.routerStrategy`）設定為以下其中之一：

- `rules` — 預設的加權評分
- `score` — 選取設定的加權分數最高者。完全平手時會保留設定的候選順序；現有的 `explorationRate` 會從完整的排名候選池中取樣。
- `cost` / `eco` — 最便宜的健康提供者
- `latency` / `fast` — 具有可靠性懲罰的最低 p95 延遲
- `sla-aware` / `sla` — 優先選擇符合 p95 延遲、錯誤率及選用成本 SLO 的候選項目
- `lkgp` — 優先使用最後已知正常的提供者
- `nadir` — 詢問 [Nadir](https://getnadir.com) 的決策 API，判斷提示需要候選池中的哪個模型；選用功能，失敗時開放回退至 `rules`
- `decision` — 詢問已設定的決策器（TypeSafe System One、自有決策 URL，或 combo 自身的其中一個模型），判斷候選池中的哪個模型適合此請求；受預設關閉的 `COMBO_DECISION_ROUTER_ENABLED` 旗標控制，失敗時開放回退至 `rules`

### 路由器策略詳細資訊

auto-combo 引擎提供 7 個可插拔的 **RouterStrategy** 實作，
你可以透過 `config.routerStrategy`（或舊版的 `config.auto.routerStrategy`）切換。
每個策略都會根據 `RoutingContext`
（工作類型、工具/視覺提示、token 預估值、選用的 SLA 政策、選用的
最後已知正常提供者），從候選池中選取一個提供者。

#### 1. `rules`（預設）— 16 因子加權評分

包裝現有的評分引擎。先篩除斷路器狀態為
`OPEN` 的候選項目，再以目前的工作類型和 `getTaskFitness()` 執行
`scorePool()`，選取得分最高的提供者。

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**適用時機**：預設選項。當你希望在所有訊號之間取得平衡的取捨時使用。

**別名**：`rules`（無別名）

---

#### 2. `cost` / `eco` — 最便宜的健康提供者

依 `costPer1MTokens`（升冪）排序候選池，並選取最便宜者。
會先篩除 `OPEN` 候選項目。

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**適用時機**：對成本敏感的工作負載、批次處理或背景工作。

**別名**：`cost`、`eco`

---

#### 3. `latency` / `fast` — 具有可靠性懲罰的最低 p95 延遲

依 `p95LatencyMs + (errorRate * 1000)` 排序。錯誤率懲罰可確保即使名義延遲較低，不可靠的提供者仍會被排在較後面。

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**適用時機**：對延遲敏感的工作負載，例如即時聊天、自動完成或
互動式程式設計助理。

**別名**：`latency`、`fast`

---

#### 4. `sla-aware` / `sla` — 延遲/錯誤/成本 SLO 合規性

根據每個候選項目符合所設定 SLO 政策的程度進行評分：

| 因素       | 權重 | 公式                                              |
| ---------- | ---- | ------------------------------------------------- |
| 延遲分數   | 35%  | `threshold / max(value, ε)`                       |
| 錯誤分數   | 35%  | `threshold / max(value, ε)`                       |
| 健康度分數 | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| 成本分數   | 10%  | `threshold / max(value, ε)` 或反向正規化          |
| 穩定性分數 | 5%   | 延遲標準差的反向正規化                            |

當 `hardConstraints: true` 時，候選項目會先依**違規分數**
（超出任何 SLO 的程度）排序，再依綜合分數排序。否則只會依
綜合分數排序。

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... 依據原則為每個候選項目評分：{ targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA 欄位**（設定於組合設定中）：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**適用時機**：具有嚴格延遲、錯誤率或成本預算的正式環境工作負載。

**別名**：`sla-aware`、`sla`

---

#### 5. `lkgp` — 優先使用上次已知的正常提供者

優先嘗試**上次已知的正常提供者**（若已設定），然後回退至
`rules` 策略。適合工作階段黏著性——同一個提供者會處理對話中的後續請求。

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // 回退至 rules 策略
    return getStrategy("rules").select(pool, context);
  }
}
```

**適用時機**：多輪對話中，希望由同一個提供者處理後續請求時
（例如為了快取、上下文連續性或定價一致性）。

**別名**：`lkgp`（無別名）

---

#### 6. `nadir` — 透過 Nadir 依提示選擇模型

上述每個策略都會根據自身的遙測資料為候選項目排序；它們都不會讀取
請求內容。`nadir` 會將上一個使用者回合以及集區的模型 id 傳送至
[Nadir](https://getnadir.com) 的決策 API（`POST /v1/bucket`），並將請求路由至
Nadir 從該選單中選出的模型（`simple` → 能力足夠且最便宜的模型，`complex` →
最前沿的模型）。提供該模型的連線仍由 `rules` 選擇，因此配額、
健康度與成本仍會決定使用哪個帳戶。

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` 和 `OMNIROUTE_NADIR_BASE_URL` 是這兩個
字串的環境變數備援。自託管 Nadir 時才需要 `baseUrl`（可容許結尾帶有 `/v1`）。
不含金鑰的呼叫會進入 Nadir 的匿名層級，並依 IP 位址受到速率限制。使用金鑰後
（[建立金鑰](https://app.getnadir.com/dashboard/api-keys)），每個決策都會
記錄至您的 Nadir 儀表板。完整的設定與驗證方式：
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/)。

離開本機的資料：上一則使用者訊息的文字（前 16k 個字元）、候選
模型 id，以及 `source: "omniroute"` 通道標籤。不包含系統提示、歷史記錄、工具或
標頭。

失敗行為採取故障開放（fail-open）：逾時（預設 2000 ms）、非 2xx 回應、無法連線的
主機、格式錯誤的回應，或不在集區中的選擇，都會解析為 `rules`
決策，且原因前綴為 `NadirStrategy: fallback (…)`。呼叫失敗後，
該策略會在 30 秒內略過網路，因此服務中斷每 30 秒只會產生一次逾時，而不是每個請求
各產生一次。只有在 Nadir 實際做出選擇時，路由事件才會回報
`strategy: "nadir"`。

**適用時機**：流量難度混合，且集區涵蓋多個模型層級（小型、中型
與最前沿模型）時；此時您希望降低的成本正是始終使用最前沿模型所產生的成本。

**別名**：`nadir`（無別名）

---

#### 7. `decision` — 可插拔的決策器選擇模型

`decision` 會詢問**決策器**集區中哪個模型適合該請求，接著將集區縮小至該模型，
再交由 `rules` 選擇連線（配額、健康度與成本仍會選擇帳戶）。決策器會設定在組合的決策區塊中——當路由器設定位於 `config` 頂層時使用 `config.decision`（儀表板寫入的形式），或使用位於
`config.auto.routerStrategy` 旁的 `config.auto.decision`：

| `decider`     | 回答者                                                                                                         | 需求                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`)，預設模型為 `jev-latest`                     | `typesafe` 連線或環境金鑰                        |
| `http`        | 位於 `baseUrl` 的您自己的決策器：`wire: "systemone"`（`{baseUrl}/v1/systemone`）或 `"openai-chat"`（聊天完成） | `baseUrl` + `model`；金鑰選填                    |
| `combo-model` | 您的其中一個提供者模型，在程序中以類似融合評審的方式呼叫                                                       | `model`，格式為 `provider/model`（不可為 combo） |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

欄位（儲存時及再次提出請求時，皆由嚴格結構描述驗證）：

- `decider` — `systemone`、`http` 或 `combo-model`。
- `model` — TypeSafe 模型、您 URL 上的決策模型，或 combo-model 呼叫的
  `provider/model`（最多 200 個字元）。
- `baseUrl` — 僅適用於 `http`：長度最多 500 個字元的 `http(s)` URL，不含認證資訊、
  查詢或片段。指向此 OmniRoute（迴環位址 + `PORT`）的 URL 會遭拒。
- `wire` — 僅適用於 `http`：`systemone`（預設）或 `openai-chat`。
- `connectionId` — 使用其金鑰的已儲存連線（僅限呼叫端 API
  金鑰允許的連線）。若未提供，`systemone` 會讀取 `typesafe` 連線，而每個網路決策器
  都會回退至 `OMNIROUTE_DECISION_API_KEY`。沒有 `apiKey` 欄位：金鑰絕不會儲存在 combo 中。
- `timeoutMs` — 整數，範圍為 100–5000，預設為 2000。
- `minConfidence` — 0–1；信心度較低的回答會回退至 `rules`（未回報信心度的決策器
  會以 0 計算）。
- `descriptions` — 最多 50 個項目（鍵最多 300 個字元，文字最多 1000 個字元），以模型
  ID 或 `provider/model` 為鍵；未設定的項目會取得產生的成本排名描述。

**旗標。** `COMBO_DECISION_ROUTER_ENABLED`（預設為 `false`）控制每個決策器是否啟用。停用時，
`decision` combo 不會讀取認證資訊、不會發出呼叫，並使用 `rules` 進行路由；日誌會顯示
`fallback (disabled)`。僅儲存金鑰絕不會啟用此功能。不含 decision 區塊的 combo 完全不受影響。

**離開此方的資料。** 僅會傳送最後一則使用者訊息的文字（最多 8000 個字元；
chat/Claude 的 `messages` 或 Responses 的 `input`），以及包含其描述的模型 ID 選單。絕不會傳送系統提示、
Responses 的 `instructions`、工具、歷史記錄、標頭或帳戶資料。網路呼叫會通過提供者對外連線防護，
不重試、不重新導向，且回應上限為 64 KB。`combo-model` 呼叫不使用串流、不使用工具、
`temperature: 0`，且權杖預算為 256；在決策呼叫中啟動的決策會遭拒。

**失敗行為**採取容錯開放（fail-open）：任何失敗都會解析為 `rules` 決策，且原因會顯示為
`decision(<decider>): fallback (<reason>)`，其中 `<reason>` 會是
`disabled`、`not_configured`、`missing_credential`、`timeout`、`http_error`、
`invalid_response`、`out_of_menu`、`refused`、`cooldown`、`network_error`、`recursion`、
`low_confidence`、`single_option` 或 `no_user_text` 之一。逾時、HTTP 錯誤或網路錯誤後，端點會略過
30 秒。成功選取時會顯示
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`。URL、
金鑰、提示或上游主體內容都不會寫入日誌。

當路由器策略為 `decision` 時，combo 建立器會顯示這些欄位，並以產生的描述作為預留位置；其中的
**Test decision** 按鈕會使用未儲存的設定呼叫一次
`POST /api/combos/decision-preview`（使用相同旗標）。

**使用時機**：難度混合的流量，您希望每次請求都由自行選擇的分類器挑選層級，而不是特別由 Nadir 挑選。

**別名**：`decision`（無別名）

---

### 自訂路由器策略

您可以透過公開 API 註冊自己的 `RouterStrategy` 實作：

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

接著使用它：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### 路由器策略選擇指南

| 使用情境       | 策略        | 原因                             |
| -------------- | ----------- | -------------------------------- |
| 平衡工作負載   | `rules`     | 預設 — 考量所有因素              |
| 將成本降至最低 | `cost`      | 一律選擇最便宜的                 |
| 將延遲降至最低 | `latency`   | 選擇可靠性最高且速度最快的提供者 |
| 嚴格的 SLO     | `sla-aware` | 依 p95／錯誤／成本閾值篩選       |
| 多輪聊天       | `lkgp`      | 工作階段黏著性                   |
| 混合難度       | `nadir`     | 依提示選擇模型層級               |
| 自有分類器     | `decision`  | 由您的決策器選擇模型             |

SLA-aware 欄位：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## 任務適用性

針對 6 種任務類型（`coding`、`review`、`planning`、`analysis`、`debugging`、`documentation`）為 30 多個模型評分。支援萬用字元模式（例如，`*-coder` → 高程式設計分數）。

## Auto 變體回顧

`AutoVariant` in `autoPrefix.ts` 宣告了 **7 個值**（`coding`、`fast`、`cheap`、`offline`、
`smart`、`lkgp`、`chaos`）。加上未帶變體的 `auto`（由 `parseAutoPrefix()` 以
`variant: undefined` 處理），以及兩個扁平層級覆寫 `auto/subscription` 和 `auto/thrifty`
（位於 `builtinCatalog.ts` 的 `FLAT_TIER_OVERLAY_IDS`），共有 **10 個扁平模型 ID**：

`auto`、`auto/coding`、`auto/fast`、`auto/cheap`、`auto/offline`、`auto/smart`、`auto/lkgp`、
`auto/chaos`、`auto/subscription`、`auto/thrifty`

除此之外，`auto/<category>[:<tier>]` 組合、模型系列 ID（例如
`auto/claude-opus`），以及 `builtinCatalog.ts` 中的 `auto/best-*` / `auto/pro-*` 別名也
會解析。

## 層級如何融入 Auto-Combo

這個 16 因子評分函式（`open-sse/services/autoCombo/scoring.ts`）將層級歸屬視為兩個訊號：`tierPriority`（0.0476）與 `tierAffinity`（0.0476）。如需完整的 `DEFAULT_WEIGHTS` 設定，請參閱上方的標準[評分因子表](#how-it-works-persisted-auto-combos)；各套件的覆寫設定（ship-fast/cost-saver/quality-first/offline-friendly）則列於「各套件的權重設定檔」表格中。

僅憑層級**不會**強制優先選擇第 1 層級——如果第 1 層級的延遲表現不佳，或成本與品質的取捨並非最佳，第 2 層級就會勝出。若要強制遵循層級順序，請使用組合策略 `priority`，並依層級排列提供者。

若要大幅偏好第 1 層級（訂閱制），請提高 `tierPriority` 的權重：

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

如需層級定義與提供者分類，請參閱 [`docs/guides/TIERS.md`](../guides/TIERS.md)。

## 測試與涵蓋範圍

### 確定性的路由決策矩陣（`npm run test:combo:matrix`）

`tests/integration/combo-matrix/*.test.ts` 透過使用模擬上游的實際 combo pipeline，端到端驗證其涵蓋之公開策略的路由**決策**。

涵蓋範圍包括：

- 22 個公開 `ROUTING_STRATEGY_VALUES` 策略中的 18 個（ordered、weighted、cost、context、fusion 等）；`quota-weighted`、`cache-optimized`、`pipeline` 和 `jev` 未由此矩陣測試，並依賴各自的單元測試。
- `quota-share`（內部）端到端測試：透過實際的 `selectQuotaShareTarget` 接合點（`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`）驗證 DRR 公平性與飽和降優先級。
- 涵蓋所有目標數量的 `context-relay` 通用交接測試。

此測試套件會在 CI 的（`test:integration` 工作）中執行，並使用 `--test-concurrency=1` 和 `--test-force-exit`，因此具有確定性，且不需要有效的認證資料。

### 受門控的即時冒煙測試（不在 CI 中 — 實際提供者）

| 命令                                   | 功能說明                                                                   |
| :------------------------------------- | :------------------------------------------------------------------------- |
| `npm run test:combo:live`              | 使用 `RUN_COMBO_LIVE=1` 在程序內進行實際路由；擷取即時 OmniRoute DB 的快照 |
| `npm run test:combo:live:vps`          | 對即時 OmniRoute 伺服器進行 HTTP 呼叫（設定 `COMBO_LIVE_BASE_URL`）        |
| `npm run test:combo:live:vps:failover` | 相同，但加入刻意安排的容錯移轉情境                                         |

這些冒煙測試會執行實際的線路路徑（combo → provider → completion）。由於需要有效的認證資料和 VPS 存取權，這些測試特意排除在 CI 之外。

---

## 文件

| 文件                                                      | 目的                                                                         |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 因素評分函數、 `DEFAULT_WEIGHTS`、池範數                                  |
| `open-sse/services/autoCombo/taskFitness.ts`              | 模型×任務適應度查找                                                          |
| `open-sse/services/autoCombo/engine.ts`                   | 選擇邏輯、強盜、預算上限                                                     |
| `open-sse/services/autoCombo/selfHealing.ts`              | 排除、探測、事件模式                                                         |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 種重量配置（快速運輸、節省成本、品質第一、離線友好、可靠性第一、混沌模式） |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/`前綴解析器+ 6 個變體                                                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 從即時連接建立記憶體中的`AutoComboConfig`                                    |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 用於模擬提供者註冊表的測試鉤子                                               |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` （22個策略）                                       |
| `src/sse/handlers/chat.ts`                                | 整合：自動前綴短路                                                           |
