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

`open-sse/services/autoCombo/modePacks.ts`中有 6 個預先定義的權重設定檔。每個包都會完全替換預設權重，以使選擇偏向於一個目標。每個包的總和已等於`1.0` （`0.9999`以四位小數列印），因此當包處於活動狀態時， `normalizeScoringWeights()`沒有任何意義需要修正—以下值是四捨五入後記分器應用的值。

| 因素                  | 快速出貨   | 節省成本   | 品質第一   | 離線友善   | 可靠性第一 | 混沌模式   |
| :-------------------- | :--------- | :--------- | :--------- | :--------- | :--------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752     | **0.3324** | 0.1133     | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714     | 0.2667     | **0.3524** | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276     | 0.0752     | 0.0181     | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524** | 0.0000     | 0.0952     | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429     | 0.0952     | 0.1905     | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276     | 0.0376     | 0.0276     | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**   | 0.02       | 0.02       | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03       | 0.03       | **0.04**   | 0.03       |

筆記：

- **包帶有`quality`和`reliability`** （`quality 0.02`， `quality-first 0.03`； `reliability 0.03`， `reliability-first 0.04`）並批量替換權重圖（`weights = pack`，不是合併）。 `DEFAULT_WEIGHTS`攜帶`quality 0.03 / reliability 0`；選擇`balanced`/`default`保留這些預設值，選擇包使用上麵包的值。在冷池上（還沒有觀察，所以`quality 0.5`和`reliability 1`）這兩個因子在通用包（`0.03 + 0.01`）下添加`+0.04` ，在`quality-first`下`+0.045` ，在`reliability-first`下添加`+0.05` 。
- `tierAffinity`、 `specificityMatch`和`resetWindowAffinity`在每個包中都明確為`0` 。
- 每個包的重點一目了然：
  - **快速出貨**→ latencyInv 0.3048 + health 0.2667（低延遲、健康連結）
  - **節省成本**→ costInv 0.3324（最便宜的代幣獲勝）
  - **品質第一**→ taskFit 0.3524 +穩定性 0.1429 +質量 0.03，所有包中最高的（任務的最佳模型，一致）
  - **離線友善**→配額 0.3324 +運轉狀況 0.2667（最大淨空，與speed/cost無關）
  - **可靠性第一**→健康度 0.3524 +穩定性 0.1905 +可靠度 0.04，所有包中最高（意外最少）
  - **混沌模式**→ health 0.4000 + taskFit 0.1905（權重包`auto/chaos`分配給其面板成員；並行扇出不讀取這些權重，這不是故障注入配置文件，請參閱[CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) ）

### 每個請求控制（標頭） — #6023 / #6024 / #6025 / #3470

可以操縱`auto`組合**根據要求**透過三個標頭，而不改變組合的儲存配置。這些僅適用於`auto`策略並且僅適用於攜帶它們的請求；當標頭不存在時，請使用組合保存的`modePack`/`budgetCap`/`budgetFallback` 。

| 標頭                          | 接受                                                                                                                                                                                    | 影響                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | 預設別名（`fast`、 `balanced`、 `quality`、 `cheap`、 `reliable`、 `offline`）或原始套件名稱（`ship-fast`、 `cost-saver`、 `quality-first`、 `offline-friendly`、 `reliability-first`） | 覆蓋此請求的評分權重。 `balanced`/`default`強制使用預設權重（無包）。未知值將被忽略（保留配置）。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Budget`          | 正數（每個請求的最大USD ）                                                                                                                                                              | 硬成本上限：估計成本超過該上限的候選人將在選擇前被過濾。當發生什麼**每一個**候選人超過它由下面的`X-OmniRoute-Budget-Fallback`控制。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `X-OmniRoute-Budget-Fallback` | `cheapest` （預設，別名： `cheapest-viable`、 `soft`）或`strict` （別名： `block`、 `hard`）                                                                                            | `cheapest`：回落到全球最便宜的候選者，即使它仍然超過上限（遺留行為）。 `strict`：拒絕選擇—使用`HTTP 402`請求會快速失敗，而不是默默地超支。未知值將被忽略。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Effort`          | `auto` （保留其他值）                                                                                                                                                                   | 在OpenAI聊天完成目標上，網關會根據當前回合之前的最後一條用戶訊息、上下文長度和工具結果將`auto`解析為`low`、 `medium`或`high` 。它會忽略最後一條使用者訊息之後的事件，以保持工具循環中的工作穩定。顯式客戶端控制優先。僅包含布林`exclude`的`reasoning`物件控制可見性，因此每個組合目標仍然可以應用其工作。網關保留`exclude`並將`reasoning.effort`加入接受該物件的目標上。標頭對Claude或Gemini目標沒有影響（請參閱`open-sse/handlers/chatCore/adaptiveEffortWiring.ts`）。例如，對於`reasoning: {"exclude": true}`， `-medium`主要和`-xhigh`後備都請求隱藏推理，但使用不同的工作等級。發送`reasoning: {"exclude": true, "effort": "low"}`會在兩次嘗試中保留`low` 。單獨的可見性標誌永遠不會將請求選擇為自適應工作。 |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

解析度是一個純函數（`open-sse/services/autoCombo/requestControls.ts`）；解析後的值將提供給引擎現有的`config.modePack` / `config.budgetCap` / `config.budgetFallback`輸入。組合的儲存`config.budgetFallback` （“嚴格” | “最便宜”）設定持久策略；對於單一請求，標頭會覆蓋它。

對於軟體預算，無論路由器策略如何，都會使用相同組合格模型進行初始選擇和重試。如果至少有一個模型適合，則失敗的嘗試不會落入估計成本超過上限的模型。如果沒有一個初始候選模型適合，則只有最低估計模型保留在初始重試順序中。符合條件的同族恢復仍然可以使用組合中未列出的兄弟姐妹，但只能使用上限內的已知估計值（或在軟回退應用時不高於最低估計值）。在嚴格的預算下，恢復也必須在上限內有一個已知的估計。

## 所有路由策略

OmniRoute的組合引擎支持**22種路由策略**（在`src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`中聲明）。 Auto Combo引擎本身暴露在`auto`策略下；其他可用於持久組合。

| 策略                | 描述                                                                                                                                                                                                                                                       |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | 具有明確優先順序的第一目標有序列表                                                                                                                                                                                                                         |
| `weighted`          | 根據目標重量按比例隨機抽取；其他目標成為後備目標（見下文）                                                                                                                                                                                                 |
| `round-robin`       | 按黏性批次依序循環瀏覽目標（預設情況下每個目標 3 次成功；見下文）                                                                                                                                                                                          |
| `context-relay`     | 當對話轉移到另一個帳戶時，優先順序加上移交摘要                                                                                                                                                                                                             |
| `fill-first`        | 完成每個目標的配額，然後再轉到下一個目標                                                                                                                                                                                                                   |
| `p2c`               | 對兩個目標進行採樣，並選擇更健康、更快的一個                                                                                                                                                                                                               |
| `random`            | 根據要求提供新鮮的 Fisher-Yates 洗牌；連續請求可以從同一目標開始                                                                                                                                                                                           |
| `least-used`        | 選擇此組合中記錄請求最少的目標（每個模型+帳戶）                                                                                                                                                                                                            |
| `cost-optimized`    | 首先嘗試最低的目錄輸入代幣價格；未知價格排在最後（不是最終請求成本）                                                                                                                                                                                       |
| `reset-aware` ⭐    | 對剩餘會話和每週配額以及重置緊急程度進行評分；近鄰輪換                                                                                                                                                                                                     |
| `reset-window`      | 優先選擇配額視窗重置最快的目標                                                                                                                                                                                                                             |
| `expiry-first`      | 首先使用其配額將過期的帳戶，未使用的—最接近重置截止日期的最高剩餘金額先行                                                                                                                                                                                  |
| `headroom`          | 選擇剩餘配額空間最多的目標                                                                                                                                                                                                                                 |
| `quota-weighted`    | 按配額可用性和飛行負載分配請求；保留會話關聯性                                                                                                                                                                                                             |
| `strict-random`     | 每個組合洗牌：每個目標在洗牌前使用一次；一個週期的最後一個永遠不會開始下一個週期                                                                                                                                                                           |
| `auto`              | 使用自動組合評分（16 因素） —**受到推崇的**                                                                                                                                                                                                                |
| `lkgp`              | 最後已知的良好路徑（固定到最後一個成功的提供者，然後退回到規則）                                                                                                                                                                                           |
| `context-optimized` | 首先嘗試最大的已知上下文視窗（已解決模型能力限制）                                                                                                                                                                                                         |
| `cache-optimized`   | 優先選擇可能在快取中保存提示前綴的合格連線（`open-sse/services/combo/promptCacheAffinity.ts`、 #8008）                                                                                                                                                     |
| `fusion` 🧬         | 並行地扇出一組模型，然後透過法官綜合一個答案（見下文）                                                                                                                                                                                                     |
| `pipeline`          | 依序運行目標，將每個步驟的輸出執行緒化到下一步的輸入；只傳回最終答案（#6396）                                                                                                                                                                              |
| `jev`               | 使用者偏好清單； TypeSafe Jev 承認哪些條目針對此請求執行。獲勝者優先，其他承認的目標保留您的順序。選擇加入並付費：僅在`COMBO_JEV_STRATEGY_ENABLED`開啟時呼叫（預設為關閉）；每個呼叫都會向 api.typesafe.ai 發送有界摘錄。當不可用時返回到您的訂單 (#15276) |

⭐ = v3.8.0 新增功能 · 🧬 = v3.8.36 新增功能

`jev`策略僅在啟用`COMBO_JEV_STRATEGY_ENABLED`時才會進行付費TypeSafe呼叫。單獨儲存的TypeSafe密鑰並不能啟用它。當標誌關閉時，組合保持操作員的命令，而不進行該呼叫（`open-sse/services/combo/jevAsk.ts`）。

### 優先順序和請求相容性

`priority`從組合中保存的順序開始。這是基線，而不是對每個請求都會嘗試第一個配置的目標的承諾。

例如，短請求可以保留已儲存的順序，而長請求可以先嘗試排名較低的模型。如果估計請求超出目標的已知上下文限制並且仍然存在多個候選者，則相容性過濾器可以提升看起來合適的目標。估算可以包括輸入預算和請求的輸出預算。提升的目標保持其保存的順序，上下文視窗過小或未知的目標也按照保存的順序跟隨它們。過小的或未知的上下文視窗本身並不是硬性排除。一種情況仍然對擬合目標重新排序：當估計值高於手動上下文覆蓋但不超過其五倍時，首先是具有存儲覆蓋的擬合目標，然後是手動覆蓋目標，然後是其限制僅來自目錄的擬合目標。儲存的覆蓋範圍可以來自自動模型發現以及操作員編輯。

另外，如果啟用了`evalRouting` ，則符合條件的最近評估結果可以在相容性過濾器運行之前對目標重新排序。

調查順序變更時，請將實際要求的嘗試目標與已儲存的清單進行比較。檢查評估驅動的路由以及目標的上下文視窗和覆蓋。 `Trying model N/M`日誌給出了請求嘗試順序中的位置，而不是配置的插槽。 MCP工具`omniroute_simulate_route`報告配置清單中的後備樹。它接受用於成本計算的令牌估計，而不是請求正文，並且不運行即時請求相容性過濾器。因此，短探測或模擬可以顯示與長請求不同的順序。

### `weighted`語意

`weighted`是一個**根據請求按比例隨機抽取**(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`)，不是均衡器：

- 每個請求都會吸引**一**以機率`weight / totalWeight`步進；其餘步驟依權重降序排列，作為該請求的後備鏈。
- 權重為`0` （或缺失）的步驟是**從未畫過**雖然任何其他步驟的權重為> 0 —但它只能在繪製的步驟失敗後作為後備。僅當**全部**權重為 0 時選擇變得均勻。
- 目標全部不可用的—提供者斷路器`OPEN`、連接冷卻、模型鎖定—的步驟都會在發生之前從抽籤中刪除（`open-sse/services/combo/targetResolution.ts`），因此單一健康的步驟可以暫時贏得每個請求。
- `stickyWeightedLimit` （組合配置，預設`1` =關閉）在重新繪製之前固定多次連續成功的繪製步驟。

對於嚴格輪換，請使用`round-robin`； `weighted`上的相同權重給出了統計—而不是嚴格的—平衡。

### 代理管道模式

具有至少兩個模型的`pipeline`組合可以選擇使用`config.agenticOrchestration.enabled`進行planner/executor路由。第一個目標有規劃和最終答案；第二個目標發出客戶端本機工具呼叫。 OmniRoute從請求協定中偵測工具結果延續，詢問規劃器是否需要另一輪工具，並動態地使執行器或規劃器成為面向客戶端的最後一步。

可選的`config.agenticOrchestration.contextCompaction`在每個計劃者或執行者調度之前應用單獨的有效負載預算。明確啟用它：

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

這些是操作員選擇的序列化JSON字元預算，而不是令牌上下文視窗或保證的上游限制。精確模型IDs覆蓋預設值。高於閾值時，壓縮會刪除相同的工具定義，透過摘要修剪過大的工具證據，並根據目標比率刪除舊的完整歷史記錄組。它保留了system/developer指令、最新的使用者請求、最後一輪工具（包括並行calls/results）和Gemini的領先路由指令。保留頂級指令和工具設定。遺漏標記記錄刪除的歷史記錄；這是確定性的修剪，而不是語義總結。如果固定上下文仍然超出預算，則請求在聯絡模型之前返回 413。當禁用壓縮或壓縮低於閾值時，請求將保持不變地通過。

在工具結果延續上，當兩個連續完成的輪次重複相同的工具呼叫但結果不變時，或當兩個連續輪次中每個明確標記的結果失敗時， OmniRoute也會停止執行。更改的結果允許重複呼叫（例如輪詢）。此防護根據新的使用者請求進行重置，將並行呼叫分組為一輪，並支援Anthropic、聊天完成、回應和Gemini歷史記錄。規劃者收到原因並擁有最終答案，即使它要求另一輪工具也是如此。

第二個目標之後的其他模型是有序執行程式備份。失敗的HTTP回應或傳輸異常將前進到下一個執行器，攜帶相同的規劃器決策和本機工具，但該執行器自己的步驟提示和已解決的連接。第一個成功的回應原樣返回，包括SSE流；成功的流啟動後的失敗無法在此處重試。如果所有執行器都失敗，則傳回最後一個失敗的執行器。客戶端中止停止調度。

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

執行器可以在一個回應中發出多個獨立的呼叫。相關呼叫在稍後的客戶端工具結果輪流中進行處理，規劃人員會審查每個結果。 `maxToolRounds`預設為`8`並接受`1`–`32`；一旦達成，規劃者必須給出最佳的最終答案。內部規劃器決策被緩衝，而選定的面向客戶的回應保留原始的流首選項。

### `round-robin`黏性批次和帳戶擴展

循環是批量的，而不是每一步一個請求：

- `stickyRoundRobinLimit` （組合配置，然後`comboStickyRoundRobinLimit`，然後`settings.stickyRoundRobinLimit`，預設**3** ）在輪換之前連續多次成功保持相同的目標。將組合覆蓋設定為`1`以進行單一請求輪換。組合編輯器顯示有效值及其來自哪一層。
- `connectionAwareExpansion` （組合配置，然後設置，預設**錯誤的**）在輪換之前將每個提供者層級的步驟擴展為每個帳戶的目標。 B 組策略（優先順序、加權、循環、隨機、p2c、最少使用、成本優化、lkgp、填充優先順序、嚴格隨機、上下文優化、快取優化、上下文中繼、融合、管道、jev）保持提供者層級的視圖，直到開啟。組合編輯器公開了繼承/開/關；繼承使用全域預設值（關閉）。
- 提示快取局部路由（`promptCacheAffinityEnabled`，預設**真的**) 對固定連線重新排序，以便符合的快取金鑰保留在一個帳戶上。它優先於固定的每個帳戶步驟的循環法和加權輪替。如果您需要嚴格旋轉，請在「設定→組合預設值」下將其關閉。沒有每個組合的覆蓋。

對於一種模型上的多帳戶輪換，首選**一個動態帳戶步驟**（空`connectionId`，整個池）具有黏性限制`1`，而不是三個固定的`connectionId`。即使RR計數器前進，固定步驟加上親和力也會折疊到同一帳戶上。

### 推理阻礙（選擇加入）

預設情況下，組合在其第一個事件攜帶推理時提交流目標。原因一段時間然後被切斷的目標已經提交了流，因此組合無法乾淨地進行故障轉移。對於需要它的組合來說，阻礙縮小了這一差距：

- 它需要功能標誌`COMBO_REASONING_HOLDBACK_ENABLED` （預設**離開**) 和`retainReasoningBeforeAnswer: true`在組合中**自己的**配置。設定→ Combo 預設從不授予它。
- 範圍：串流單選聊天完成要求，具有純文字歷史記錄（無工具、工具結果或媒體）、無綁定會話或固定模型以及順序調度（無對沖、無受保護的優先目標）。其他任何事情都會保持今天的行為。它在每個目標的第一個輸出閘內運行，因此它還需要高於`0`每個目標超時：在停用逾時後，不會套用保留（推理流照常），並且執行程式會記錄一個命名目標的警告。
- 當目標僅發送推理、角色事件或評論時，流將被保留。第一個應答令牌、工具呼叫、拒絕、完成原因或無法識別的幀提交它，並且每個保存的位元組按順序到達客戶端一次。最多**第64 KiB**舉行，目標剩餘的第一產出預算仍然適用。
- 如果推理時目標被切斷、逾時或超出上限，則組合將移動到下一個目標。只有切入或暫停才會留下草稿；溢出從不轉發。該草稿僅轉發到其提供者在組合的`reasoningCheckpointProviders`中列出的目標，在領先的系統訊息中引用為不受信任的JSON數據，並編輯了憑證形狀的字串。未列出的目標或可以呼叫工具的請求將獲取原始正文。簽名、加密或隱藏的推理絕不是草稿的一部分。
- 草稿僅針對請求而存在於記憶體中。它永遠不會被記錄，轉發它的調度就像無日誌請求一樣處理：沒有呼叫日誌、管道捕獲或保留的請求有效負載保留攜帶它的正文（仍然記錄使用計數器和結果）。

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

### 恢復剪切流（選擇加入）

上面的保留處理推理過程中的中斷。在部分答案到達客戶端後進行剪切是一種不同的情況：組合可以在下一個目標處恢復它。

- 它需要功能標誌`COMBO_STREAM_CHECKPOINT_ENABLED` （預設**離開**), `resumeStreamFromCheckpoint: true`在組合中**自己的**配置和非空`reasoningCheckpointProviders`；只有列出的提供者的後續目標才能接管。它不需要`retainReasoningBeforeAnswer`。
- 範圍與保留相同（串流、單選聊天完成、純文字歷史記錄、無綁定會話或固定模型、順序調度）。
- 每次切割一次更換，由普通門允許，使用`maxGlobalAttempts`的一個插槽。它必須與所傳遞的文本中的精確錨點相呼應；然後客戶端僅收到以下內容。如果沒有匹配的錨點，或發生任何故障，客戶端將保留其前綴並取得原始故障。

相同目標延續的詳細資訊、限制和優先順序： [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in) 。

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

## 虛擬汽車組合工廠

自動組合引擎不需要預先定義的組合。相反， `open-sse/services/autoCombo/virtualFactory.ts`即時建置候選：

1. 拉取`getProviderConnections({ isActive: true })` （所有已啟用的連線）
2. 過濾具有有效憑證的使用者（API金鑰或透過`hasUsableOAuthToken()`的未過期OAuth令牌）
3. 與`getProviderRegistry()`交叉引用模型可用性+定價
4. 對於每個元組`(provider, model, connection)`，建構一個`VirtualAutoComboCandidate`
5. 選擇`connection.defaultModel` （或註冊中心的第一個模型）作為調度目標
6. 使用 16 因素`scorePool()`和變體的權重包對每個候選人進行評分
7. 返回`handleComboChat()`記憶體中`AutoComboConfig`的結果—從未持久化到DB

這意味著**新增啟用`auto/*`的新提供者會自動擴展候選池**—無需手動組合編輯。虛擬組合是根據請求重建的，因此新添加的或新健康的連接會立即被拾取。

只有噹噹前SQLite值未更改時，候選建構器才會重複使用已解碼的同步和自訂目錄行。它不會快取候選池，因此目錄編輯和刪除會反映在下一個建置中。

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
