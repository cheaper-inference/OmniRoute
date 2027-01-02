# 🗜️ Prompt Compression Guide — OmniRoute (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md)

---

> 節省的費用取決於引擎和每個請求中的合格內容。請參閱[README壓縮概述](../../README.md#save-1595-tokens--automatically)。

<a id="enable-and-verify-compression"></a>

## 啟用並驗證壓縮

1. 打開**儀表板→上下文→設定**。立即壓縮，引擎關閉。打開即時壓縮，然後選擇所需的引擎。例如，選擇**回應工具輸出**取得Responses API上支援的工具結果，或者**RTK**對於嘈雜的命令輸出。
2. 查看**有效管道**用於普通請求將使用的內容。預設情況下，普通請求使用安全計劃，直到操作員選擇加入。打開**允許有損壓縮，無需客戶端標頭**當您希望在不更改每個客戶端的情況下運行配置的有損步驟時。您可以在開啟壓縮之前設定此策略。當允許有損步驟時，Lite 可以預設將早期的工具結果截斷為 2,000 個字元。若要停用 Lite 的截斷，請開啟 Lite 頁面並關閉**主動截斷長工具結果**。
3. 發送包含合適內容的請求並檢查**儀表板→分析→壓縮**。即使引擎運行，引擎保護的簡短提示或工具結果也可能無法挽救任何後果。**有效管道**告訴您選擇了哪些引擎；分析會告訴您他們節省了什麼。對於HTTP請求， `X-OmniRoute-Compression`回應標頭（如果存在）標識所選模式和來源。

**從 3.8.56 升級：**此版本要求[客戶端覆蓋](#per-request-override)有損步驟，即使它們的開關打開也是如此。在 3.8.57 中，儀表板選擇預設為關閉狀態，因此已選擇壓縮和有損引擎的現有安裝在升級後將繼續使用安全計畫來處理普通請求，直到操作員轉向**允許有損壓縮，無需客戶端標頭**在。關閉壓縮的站點不受影響。

## 概述

OmniRoute應用選定的提示壓縮管道**前**向上游發送請求。

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## 壓縮模式

### 離開

未應用壓縮。所有訊息均保持不變地傳遞。

### 精簡模式（~節省 15%， < 1 毫秒延遲）

Lite 會進行格式化清理，並且在啟用`compressToolResults`時可以截斷早期的工具結果。此安全計畫使用`compressToolResults: false`運行 Lite，並逐字保留獨特的工具輸出。

| 科技                     | 描述                                             |
| ------------------------ | ------------------------------------------------ |
| `collapseWhitespace`     | 合併連續的空白行和尾隨空格                       |
| `dedupSystemPrompt`      | 刪除重複的系統訊息                               |
| `compressToolResults`    | 當允許有損步驟時，將早期工具結果截斷至 Lite 上限 |
| `removeRedundantContent` | 刪除重複的指令                                   |
| `replaceImageUrls`       | 縮短base64影像資料URIs                           |

**最適合：**始終在線、安全關鍵的工作流程。

### 標準模式（~節省 30%）

受到[穴居人](https://github.com/JuliusBrussee/caveman)的啟發， —刪除了填充詞和冗長的措辭，同時保留了含義：

- 刪除填充詞（「請」、「基本上」、「實際上」）
- 壓縮冗長的短語（“in order to” → “to”、“as a result of” → “because”）
- 去掉禮貌的框架（“我想知道你是否可以......”，“是否可以......”）
- 保留懷疑的字詞（「可能」、「我認為」），因為刪除它們會將猜測陳述為事實
- 30 個針對編碼提示調整的+正規表示式規則

**最適合：**日常編碼工作流程，具有成本意識的團隊。

### 激進模式（~節省 50%）

長時間會話的智慧歷史記錄管理：

- **訊息時效**—較舊的消息逐漸被壓縮
- **工具結果壓縮**—長工具輸出被截斷或省略（first/last行、匹配行過濾、 JSON鍵壓縮）
- **結構完整性守衛**—確保`tool_use` + `tool_result`對保持一致
- **上下文視窗感知**—尊重每個模型的代幣限制

**最適合：**擴充的調試會話、大型程式碼庫。

### 超級模式（~節省 75%）

令牌關鍵場景的最大壓縮：

- **啟發式剪枝**基於—分數的散文標記修剪
- **結構保存**—圍欄程式碼區塊、內聯代碼、 URLs和標識符均被邏輯刪除並逐字重新縫合，從未被修剪
- **可選SLM等級**—一個小的本地模型可以在配置時最佳化修剪
- 獨立於積極模式：它不運行訊息老化、工具結果壓縮或回退摘要器（只有 SLM 層故障才能透過積極方式路由回退傳遞）

**最適合：**當您反覆達到上下文限制時。

### RTK模式（60-90% 上游範圍）

RTK模式針對編碼代理會話中出現的詳細工具輸出進行了最佳化：

- 偵測command/output類，例如`git status`、 `git diff`、 `git log`、測試運行程序、 TypeScript/Vite/Webpack建置、 ESLint/Biome/Prettier、 npm audit/installs、 Docker日誌、基礎設施輸出和通用 shell 輸出
- 應用`open-sse/services/compression/engines/rtk/filters/`的JSON過濾器包
- 從專案或全域`filters.toml`檔案匯入RTK TOML模式 v1 過濾器，並對專案檔案進行內聯測試驗證和信任門控
- 運送 56 個帶有線上驗證樣品的內建過濾器
- 刪除ANSI控制序列、進度條、重複行和不可操作的噪音
- 保留失敗、錯誤、警告、更改的文件、摘要和長輸出的尾部
- 支援信任門控項目過濾器、全域過濾器和可選的編輯原始輸出恢復

**最適合：**具有 shell、建置、測試、git、grep 和檔案輸出記錄的代理會話。

### 堆疊模式（78-95% 合格範圍）

堆疊模式依序運行多個引擎。內建的**標準儲蓄**設定檔以`session-dedup → lite`開頭。嘈雜的工具輸出和冗長的散文的範例堆疊是：

```txt
RTK -> Caveman
```

此順序首先保持terminal/tool輸出緊湊，然後將 Caveman 語義壓縮應用於剩餘的自然語言提示。堆疊管道可以全域配置，也可以透過分配給路由組合的壓縮組合進行配置。

**最適合：**具有大型工具日誌以及人工指令或輔助摘要的混合上下文。

---

## 上游儲蓄數學

OmniRoute記錄了來自兩個來源的壓縮節省：上游專案基準測試和OmniRoute自己的引擎組合。

| 來源   | 此處使用上游README號碼                                                              |
| ------ | ----------------------------------------------------------------------------------- |
| 穴居人 | `~75%`更少的輸出令牌、 `65%`基準平均輸出節省、 `22-87%`範圍和`~46%`輸入壓縮工具     |
| RTK    | `60-90%`指令輸出節省；範例會話`~118,000 -> ~23,900`令牌，或已儲存的`79.7%` (`~80%`) |

對於重疊的tool/context有效負載， RTK和 Caveman 範例堆疊引擎：

```txt
RTK -> Caveman
```

綜合節省是乘法而非加法：

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

當RTK和 Caveman 都可以減少相同的input/context有效負載時，該`78-95%`數字適用。 Caveman 回應輸出模式是獨立的：啟用後，使用 Caveman 自己的輸出節省（`65%`平均值、 `~75%`標題、 `22-87%`範圍）。總的帳單節省取決於您的prompt/output組合。

### 「符合資格」的實際意義是什麼

15-95% 的標題範圍是真實的，但它僅適用於**多餘或冗長**內容—重複的錯誤行、垃圾郵件相同警告的建置日誌、超大的`grep` /file-read轉儲。確實如此**不是**意味著每個請求都可以節省這麼多。

經驗驗證 (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`)： `stacked` (RTK + Caveman) 針對包含 300 個相同錯誤行的人擇形狀`tool_result`區塊運行**省 95.93% 代幣/省 96.26% 角色**—完全在廣告範圍內。但是，針對正常的非冗餘工具輸出（乾淨的`grep`匹配列表、短文件讀取、普通對話文字）運行的相同管道會正確生成**幾乎為零的節省**，因為沒有任何重複內容需要刪除，且`validateCompression()` (`validation.ts`) 拒絕發布會刪除或更改程式碼區塊、 URLs、標題、版本或全大寫常數標識符的重寫。

這是預期的安全行為，而不是錯誤：即使完全啟用壓縮，大多數reads/greps乾淨檔案的編碼會話也將看到適度的總節省，而遇到失敗循環或喋喋不休的 linter 的會話將看到該流量的完整 78-95% 範圍。不要使用單一會話的低聚合節省百分比，因為證據壓縮配置錯誤—首先檢查底層工具輸出是否實際上是冗餘的。

---

## Token 節省量視覺化

```
不使用壓縮：       傳送 47K 個 token 至 LLM
使用 Lite：        傳送 40K 個 token        （節省 15%——安全且永遠啟用）
使用 Standard：    傳送 33K 個 token        （節省 30%——caveman-speak 規則）
使用 Aggressive：  傳送 24K 個 token        （節省 50%——老化處理 + 摘要）
使用 Ultra：       傳送 12K 個 token        （節省 75%——啟發式剪枝）
使用 RTK：         傳送 19K-5K 個 token     （命令／工具輸出節省 60-90%）
使用 Stacked：     傳送 10K-2.5K 個 token   （符合條件的 RTK+Caveman 範圍為 78-95%）
```

---

## 配置

### 儀表板

打開**情境**在儀表板中：

- **穴居人**—模式選擇、語言包、預覽和全域預設值
- **RTK** —命令過濾器預覽、 RTK安全性設定和過濾器目錄
- **壓縮組合**—命名引擎管道分配給路由組合
- **設定**—主開關、引擎選擇、有損壓縮選擇和自動觸發閾值

### 每個組合覆蓋

在**儀表板→上下文→壓縮組合**，將壓縮組合分配給路由組合：

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

這使您可以在free/coding提供者上使用堆疊壓縮，同時在付費訂閱上保持精簡模式。

此“Per-Combo Override”分配是與**路由組合壓縮模式**覆蓋（Default/Off/Lite/Standard/Aggressive/Ultra/Codex回應—欄位的架構也接受`rtk`、 `stacked`和`omniglyph`） —覆蓋不選擇命名壓縮組合管道；它只是設定`resolveCompressionPlan`諮詢的`compressionMode`欄位。它可以在組合卡 (`Dashboard → Combos`) 上設置，或者從#6760開始，在`Dashboard → Context & Cache → Compression Combos`上「分配到路由」列表中的每個路由組合上設置，就在上面記錄的管道分配複選框旁邊。兩個表面透過相同的`PUT /api/combos/{id}`端點持續存在。

### 每個請求覆蓋

省略`x-omniroute-compression`以使用配置的計劃，除非操作員選擇加入，否則會跳過有損步驟。發送標頭以覆蓋HTTP請求的計劃，或在Codex回應WebSocket握手上設定每次開啟該連線的覆蓋。全域和每鍵關閉開關仍然適用；標頭無法重新開啟壓縮。具有顯式引擎列表的鍵限制了請求可以使用的引擎。

| 價值          | 影響                                                               |
| ------------- | ------------------------------------------------------------------ |
| `off`         | 此請求不壓縮。                                                     |
| `default`     | 面板派生的預設設定檔（忽略活動設定檔）。有損引擎保留。             |
| `safe`        | 使用已配置的計劃並刪除有損步驟。                                   |
| `allow-lossy` | 保留此請求的操作員計劃，包括摘要、相關性篩選器和樣式重寫。         |
| `engine:<id>` | 啟用時為單一引擎，例如`engine:rtk`。這是該引擎的每個請求選擇加入。 |
| `<combo>`     | 命名組合，首先按名稱（不區分大小寫）匹配，然後按 id 匹配。         |

例如`x-omniroute-compression: engine:codex-responses`選擇啟用**回應工具輸出**引擎。 `x-omniroute-compression: allow-lossy`保留配置的計畫。裸模式名稱（例如`standard`不是選擇器，除非已儲存的壓縮設定檔具有該名稱。無法識別的值將被忽略，因此請求遵循配置的策略。

當有損預設、自動觸發或路由覆蓋降級時， OmniRoute會依序保留配置的堆疊管道中已識別的無損步驟。只有當沒有配置的無損步驟存活時，它才會回退到`session-dedup → lite`。

設定面板的**有效管道**預覽顯示普通請求的計劃，如果配置，也會顯示滿足自動觸發閾值的請求的單獨計劃。

應用的計劃在`X-OmniRoute-Compression: <mode>; source=<source>`回應標頭中回顯，其中`<source>`是`request-header`、 `api-key`、 `routing-override`、 `active-profile`、 `auto-trigger`、 `default`或`off`之一。

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## 受保護的內容

壓縮引擎**一律保留：**

- ✅ 程式碼區塊（圍欄式與行內）
- ✅ URL 與檔案路徑
- ✅ JSON 結構與結構化資料
- ✅ 識別碼與受保護的技術權杖
- ✅ 數學運算式
- ✅ 工具／函式呼叫定義
- ✅ 系統提示（在 lite 模式下）

在持久化任何內容之前，RTK 原始輸出復原功能會遮蔽常見的 API 金鑰、bearer 權杖、Slack 權杖、AWS 存取金鑰、
密碼、權杖與密鑰。

---

## 壓縮統計

每個壓縮請求都包含伺服器日誌中的統計資料：

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## 階段路線圖

| 階段     | 模式                                                                                                                         | 狀態      |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- |
| Phase 1  | Off, Lite                                                                                                                    | ✅ 已發布 |
| Phase 2  | Standard, Aggressive, Ultra                                                                                                  | ✅ 已發布 |
| Phase 3  | RTK, Stacked, Compression Combos                                                                                             | ✅ 已發布 |
| Phase 4  | Output Styles, SLM-tier Ultra, 評估框架                                                                                      | ✅ 已發布 |
| Phase 4C | 自適應上下文預算（「旋鈕」）— 運算引擎 + API（`PUT /api/settings/compression` 上的 `contextBudget`）+ 儀表板模式／政策控制項 | ✅ 已發布 |

---

## 致謝

Standard 模式的壓縮規則靈感來自 **[JuliusBrussee](https://github.com/JuliusBrussee)** 所開發的 **[Caveman](https://github.com/JuliusBrussee/caveman)**（⭐ 51K+）——這個爆紅專案的理念是「能用較少權杖完成，為何要用很多權杖」。Caveman 報告指出，輸出權杖減少約 `~75%`、基準測試的平均輸出節省量為 `65%`、輸出節省範圍為 `22-87%`，而輸入壓縮工具則可節省約 `~46%`。

RTK 模式的靈感來自 **[RTK AI](https://github.com/rtk-ai)** 所開發的 **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)**——這是一個高效能的命令輸出壓縮專案，用於終端機、建置、測試、git 與工具輸出篩選。RTK 報告指出可節省 `60-90%`，其 README 範例工作階段顯示節省了約 `~80%`。

---

## 先進的壓縮系統

除了上述 7 種模式（原始碼也接受`codex-responses`和`omniglyph`模式，本指南未涵蓋）之外，以下部分介紹了在這些模式內部或與這些模式一起工作的功能：工具結果壓縮和漸進老化是積極引擎的步驟`ultra`和 2（積極模式和堆疊管道的`aggressive`步驟），堆疊壓縮管道是`standard`模式的運行方式，快取`aggressive`輸出模式和輸出樣式是選擇加入的系統提示指令，預設關閉，它們塑造模型的輸出而不是壓縮請求。

### 快取感知壓縮

一些提供者（例如帶有提示快取的Anthropic ）支持**提示快取**，這讓他們可以快取部分提示，以降低成本和延遲。啟用快取後，主動壓縮實際上可以**傷害**效能，因為它更改了快取的令牌，使快取無效。

`cachingAware.ts`模組透過以下方式解決了這個問題**檢測快取上下文**和**調整壓縮策略**因此。

#### 它是如何運作的

1. **檢測快取上下文**—掃描請求正文中的`cache_control`標記
2. **識別快取提供者**—檢查目標提供者是否支援快取
3. **調整策略**—將快取提供者`aggressive`/`ultra`降級為`standard`
4. **跳過系統提示**—系統提示通常會被快取，所以不要壓縮它們

策略助理也傳回一個`deterministicOnly`標誌，但計畫建構器僅使用策略—下游今天不會讀取該標誌。

#### 程式碼範例

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### 何時使用

快取感知壓縮是**始終開啟**—無需配置。只要壓縮開啟且目標提供者支援提示快取（Anthropic、 OpenAI等），它就會啟動；不需要明確的`cache_control`標記—快取提供者單獨觸發降級，而單獨的標記永遠不會觸發降級（標記偵測提供快取遙測，而不是策略決策）。

OpenRouter僅算作`anthropic/*`模型的快取提供者：請求保留客戶端發送的`cache_control`斷點（最多 4 個），並且防護保護前綴，而其他所有OpenRouter系列（`openai/`、 `google/`、 `qwen/`等）保持剝離和不受防護。

#### 前綴穩定性（滾動斷點）

提供者透過內容來匹配快取的前綴，而不是透過斷點所在的位置—而是斷點決定快取哪個前綴**根本不**。當客戶端每回合移動其斷點時（Claude Code標記倒數第二個訊息），在標記區塊上表現不同的轉換會產生一個主體，其早期訊息隨著標記的前進而變化。然後，提供者僅匹配仍與— （通常是系統提示符號—相符的最後一個斷點，並重新計費之後的所有內容。

Compression therefore has to stay a **pure function of the content**: `cache_control` is metadata that is carried through untouched, never a reason to skip a block. That rule binds the per-message engines; `session-dedup` (content already sent this session), `read-lifecycle` (only after a later read/write touches the same path) and progressive aging (turn distance) are not functions of the message alone, which is why those ids are outside the deterministic memo whitelist (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` compresses a marked `tool_result` exactly like an unmarked one for this reason (regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), and the live zone (`liveZone.ts`) enforces the same rule one level up by reusing a frozen, byte-stable prefix and overlaying only the current request's markers.

### 漸進式老化

長時間的對話會累積許多訊息輪次，但較舊的輪次變得不那麼相關。 `progressiveAging.ts`模組**根據轉彎距離降低訊息質量**（從對話結束開始測量的距離）。使用附帶的預設值（`verbatim: 2, light: 2, moderate: 3`）：

- **最後 2 回合（距離≤ 2）** : 逐字保留
- **距離3** ：穴居人壓縮（填充物去除）
- **距離 4 +** ：助理訊息匯總；用戶訊息減少到第一行，上限為 120 個字元；其他角色不變。無論距離如何，系統提示、已過期的訊息和最新的用戶訊息始終逐字保留。沒有任何內容被徹底刪除，並且`light`帶無法透過附帶的預設值（`light`等於`verbatim`）存取。

#### 程式碼範例

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### 何時使用

漸進式老化是**始終開啟**對於`aggressive`模式—它是`compressAggressive()`的步驟 2。超級模式不運行它。它對於以下方面特別有效：

- 長時間運行的編碼會話
- 多日對話
- 具有許多工具呼叫的代理工作流程

### 穴居人輸出模式

穴居人輸出模式增加**系統提示說明**要求模型本身提供簡潔的輸出— `lite`級別要求保持完整句子的簡潔答案， `full`要求它“像聰明的穴居人一樣回答簡潔”， `ultra`要求電報輸出；說明只是詢問，他們不能保證。請求透過`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) 接收它們： `open-sse/handlers/chatCore.ts`首先使用 back-compat shim ( `open-sse/services/compression/outputStyles/backCompat.ts`中的`resolveOutputStyleSelection()` ) 解析選擇，當`outputStyles`為空時，它將啟用的`cavemanOutputMode`映射到`cavemanOutputMode.intensity`處的`terse-prose`輸出樣式（請參閱下面`cavemanOutputMode.enabled` `autoClarity` `intensity` compat ）； `outputStyles` `outputMode.ts`保存指令文字（`CAVEMAN_INSTRUCTION_BY_LANGUAGE`）、內容旁路和注入使用的放置助手；它自己的`applyCavemanOutputMode()`注入器沒有生產呼叫者。

#### 它是如何運作的

此模式不壓縮輸入。它將指令區塊新增至系統提示字元（請參閱下方的注入如何運作），並且為請求選擇的任何輸入壓縮模式仍然會在現在攜帶該區塊的主體上執行。在每個層級結束的共享邊界子句之前，英語`full`等級如下：

> 「像聰明的穴居人一樣簡潔地回答。刪除文章（a/an/the）、填充物（just/really/basically/actually/simply）、寒暄、對沖。片段OK。簡短的同義詞（大而不廣泛，修復而不實施）。保持所有技術實質、代碼、錯誤、 URLs、標識符準確。」

這尤其適用於：

- 程式碼產生（terser 輸出=更少的標記）
- 快速問答（無需詳細解釋）
- 批次（最大化吞吐量）

#### 何時使用

Caveman輸出模式是**選擇加入**。開啟壓縮（`enabled: true`，壓縮設定頁面上的主開關），使用`cavemanOutputMode.enabled`將其開啟； `intensity`選擇`lite`、 `full`或`ultra`：

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

壓縮組合**輸出方式**切換（`outputMode`， `outputModeIntensity`中的等級）為組合適用的請求設定相同的開關，並且`omniroute_set_compression_engine` MCP工具透過其布林`outputMode`參數寫入它。非空`outputStyles`選擇優先於此開關。在儀表板中，啟用**簡潔的散文**輸出樣式註入相同的區塊（請參閱下面的輸出樣式）。

### 輸出樣式（目錄）

上面的Caveman輸出模式是**遺留單一樣式路徑**。階段 4 將其概括為可組合輸出樣式的目錄： `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`。每種風格都是系統提示指令，要求模型本身提供更便宜的輸出；樣式可以一起啟用並按目錄順序注入。

| 風格                         | `id`            | 它的作用                                                                                                                                                                   | 教學語言                                      |
| ---------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 簡潔的散文                   | `terse-prose`   | 刪除filler/articles/hedging；保持技術實質準確。與傳統穴居人輸出模式相同的文字（引用，未重新輸入）。                                                                        | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| 更少的程式碼                 | `less-code`     | YAGNI階梯：最小的工作變化，沒有未請求的抽象。                                                                                                                              | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| 馬尾辮（懶惰的高級開發人員） | `ponytail`      | 「最好的程式碼是從未寫過的程式碼」：重用>重寫、根本原因>症狀、最短工作差異。                                                                                               | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| 我有ADHD （行動優先）        | `i-have-adhd`   | 先行動（command/path/snippet在散文之前），編號有界步驟， ONE具體下一步，無preamble/recap/closers.改編自[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT)。 | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| UI防滑過濾器                 | `antislop-ui`   | 每一種視覺技術都必須通過目的測試（層次結構、同一性、可讀性）；沒有預設的gradients/glass/glow、上限調色盤、沒有模板佈局。兩種防傾斜樣式都添加了無死點控制/無製造聲明邊界。  | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| 防傾斜複製和人工過濾         | `antislop-copy` | 具體的文案（無破折號、通用CTAs、流行語、聊天機器人終結者、發明的事實）加上人員規則： WCAG AA對比、可見焦點、鍵盤範圍、 empty/loading/error狀態、移動回流。                 | en、pt-BR、es、de、fr、it、ru、zh、ja、id、vi |
| 簡潔的CJK （文言）           | `terse-cjk`     | `full`/`ultra`用文言回答； `lite`只要求簡短的回答，不帶虛詞、寒暄或修飾。                                                                                                  | zh（區域設定門控，見下文）                    |

每種樣式都提供三個強度等級— `lite`、 `full`、 `ultra` —，每個等級都以共享邊界子句（`SHARED_BOUNDARIES` in `outputMode.ts`）結尾，這使程式碼區塊、檔案路徑、命令、錯誤和URLs保持精確。 `terse-prose`和`terse-cjk`等級文字將標識符新增至該清單。

`terse-cjk`在兩個地方被區域設定連接到`zh`。只有當儀表板UI語言為中文（`zh-CN`或`zh-TW`）時，「壓縮設定」頁面才會列出其行，並且僅當請求解析的語言（請參閱下面的語言選擇）為`zh`時， `applyOutputStyles()`才會注入它。隱藏該行不會清除已儲存的`terse-cjk`選擇：設定API接受任何樣式 ID，並且在頁面上儲存其他樣式會保留它。在請求時， `applyOutputStyles()`語言檢查是唯一的區域設定門。

#### 注射的工作原理

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) 根據目錄解析選擇（未知 id 和區域設定不匹配的樣式將被刪除，絕不會出現錯誤；解析為無樣式的選擇不會使正文保持不變，作為`no_styles`跳過），按目錄順序連接所選指令，附加邊界子句**一次**（加上安全子句`SAFETY_BOUNDARIES`或其翻譯，當選擇`less-code`或`ponytail` ），並使用單一冪等性標記（`[OmniRoute Output Styles]`）啟動區塊，因此重新應用是無操作的。當解析的語言（請參閱下面的語言選擇）有翻譯時，將注入在地化指令而不是英文。

冪等性檢查在內容繞過之前運行。如果`[OmniRoute Output Styles]`標記已出現在頂級`system`欄位、具有字串內容的系統訊息或對應請求格式的回應`instructions`欄位中，則正文將保持不變，為`already_applied`。這**自動清晰度繞過**切換（`cavemanOutputMode.autoClarity`，預設開啟）檢查人類使用者文字的安全性、不可逆操作、澄清或順序敏感關鍵字。它會跳過助理回應、工具輸出，並利用使用者文字中的`<system-reminder>`段。原始提醒文字仍然到達模型。預設情況下，每回合都會由最新的人類文字決定。當`cavemanOutputMode.cacheStableDecision`開啟（預設關閉；透過`PUT /api/settings/compression`設定）時，目標支援提示快取或攜帶快取標記的請求可以讓第一個人工提示設定對話的選擇。稍後的文字提示將保留相同的系統前綴和樣式的現有安全邊界。關閉自動清晰度會跳過關鍵字檢查。攜帶媒體的請求仍然跳過樣式註入以保持多模式接地。

當旁路讓訊息通過時， `placeSystemInstruction()`使用第一個匹配位置：

1. 帶有字串內容的前導系統訊息：該區塊附加在其文字之後。
2. 頂級`system`欄位：此區塊附加在字串文字之後，或作為新文字區塊新增至內容區塊陣列。
3. 第一條帶有字串內容的後續系統訊息：該區塊附加在其文字之後。
4. 無需系統提示即可快取的Claude Messages請求，啟用`cacheStableDecision` ：新的頂級`system`欄位將區塊保留在前綴中。
5. 一個可快取的聊天完成請求，無需系統提示，啟用`cacheStableDecision` ：領先的系統訊息將區塊保持在同一位置。
6. 否則附加尾隨系統訊息。 Claude翻譯根據路由的系統轉向策略來處理它。

對於回應正文，自動清晰度檢查`input`字串或人類使用者提交的`input`陣列。該區塊被附加到`instructions`字串，或者如果主體攜帶`input`且沒有`instructions`字串，則變成`instructions`。既沒有字串`instructions`欄位也沒有字串或陣列`input`的主體保持不變並作為`no_messages`跳過。

#### 如何啟用

在儀表板中：**壓縮上下文→壓縮設定**(`/dashboard/context/settings`)，輸出樣式部分：每個樣式一行，帶有on/off切換器和等級選擇器。樣式在壓縮本身開啟時注入（頁面的主切換， `enabled`）。這**自動清晰度繞過**切換開關位於**穴居人**頁 (`/dashboard/context/caveman`)，在其**輸出方式**卡片。以程式設計方式，壓縮配置將選擇保留為：

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

向後相容：當`outputStyles`為空時，舊的`cavemanOutputMode.enabled`設定映射到`cavemanOutputMode.intensity`處的`terse-prose`。然後該區塊以`[OmniRoute Output Styles]`標記開始，舊的`applyCavemanOutputMode()`注入器在其中寫入`[OmniRoute Caveman Output Mode]`。在標記下方，文字與 en、pt-BR、es、de、fr、it、ru、id 和 vi 中的遺留注入相匹配；在 ja 和 zh 中，它在邊界子句之前帶有一個額外的空格。 `terse-prose`翻譯為 pt-BR、es、de、fr、it、ru、zh、ja、id 和 vi，因此解析語言為`hu`的請求將獲取舊注入器使用匈牙利語文本的英語文本。

Output-style language selection (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): with `languageConfig.enabled` on, `autoDetect` samples human user text from `messages` or Responses `input` and runs the Caveman engine's language detector (`detectCompressionLanguage()`). It reads the latest text-bearing user prompt, or the first one on a cacheable request when `cavemanOutputMode.cacheStableDecision` is on. The detector returns `zh` for text with Han characters and no kana; otherwise it returns whichever of `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` and `id` has the most hint matches, and `en` when none match — text it cannot classify gets English, never `defaultLanguage`, and `vi` is never detected although the styles ship `vi` text. When the request has no human user text, or with `autoDetect` off, `defaultLanguage` applies, then English. With `languageConfig.enabled` off, the language is English — unless a compression combo applies to the request (a combo assigned to the request's routing combo, or the default compression combo chatCore falls back to for the built-in stacked pipeline): applying a combo turns `languageConfig.enabled` on for that request and sets `defaultLanguage` from the combo's language packs (the saved value if it is one of the combo's packs, otherwise the combo's first pack, which defaults to `en`), while the saved `autoDetect` (on by default) still applies. The Caveman input engine picks its rule-pack language differently — per text part and, with auto-detect off, gated on `enabledPacks`.

樣式×語言矩陣由`tests/unit/compression/output-styles-i18n-matrix.test.ts`固定：每個目錄樣式都需要測試的`BASELINE_LANGUAGES`中的一個條目；非語言環境門控的樣式必須提供 pt-BR 翻譯（語言環境門控`terse-cjk`不受此規則約束），除非它列在`KNOWN_ENGLISH_ONLY`中，它可能只包含根本沒有翻譯的樣式—列出的具有任何測試的`BASELINE_LANGUAGES`通過測試；若要新增樣式，請參閱[EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style)。

### 工具結果壓縮

`open-sse/services/compression/toolResultCompressor.ts`中的`compressToolResult()`壓縮工具結果文本**5個策略**。它按此順序嘗試它們，並且檢查與內容相符的第一個啟用的策略決定結果：

1. **`fileContent`**: content of 3 or more lines in which at least one line, ignoring leading indentation, starts with `import`, `export`, `function`, `class`, `const`, `let`, `var` or `return` (the keyword plus a space), or with `if`, `for` or `while` followed by `(` or a space followed by `(`, keeps its first 20 and last 5 lines, with the elided middle marked.
2. **`grepSearch`** ：至少有一行`<path>:<digits>:`形式的內容，其中第一個冒號之前的文字沒有空格，僅保留這些行，最多 30 行，後跟任何進一步匹配的計數和匹配文件的列表；其他所有行都會被刪除。這樣的一行足以觸發該策略，因此以`12:30:45`等時間戳記開頭的日誌行也算在內。
3. **`shellOutput`** ：包含ANSI CSI序列（`ESC[`然後數字或分號然後字母，如顏色代碼）或`$`後跟文本中任何位置的空格的輸出將丟失這些序列（保留其他轉義符，例如`ESC[?25l`或OSC窗口標題序列）並保留最後 50 行，連續重複的行折疊。因為此檢查在`json`和`errorMessage`之前運行，所以當`shellOutput`打開時，包含此類`$`的JSON或錯誤輸出永遠不會到達它們。
4. **`json`** ：以`{`或`[`開頭（可選空格之後）並解析的超過 2,000 個字元的JSON負載被總結為：超過 7 個項目的數組保留其前 5 個和最後 2 個項目及其總數，對象保留其前 20 個鍵，每個嵌套對像或數組值替換為`_remaining_<N>_keys`鍵標（對於計數組，Nq 對數字） `{…N keys}`數字值被整個複製，因此 20 個或更少的鍵且沒有嵌套值的物件只會重新縮排—一個縮小的物件會獲得字元並保持不變。
5. **`errorMessage`** ：輸出包含任意字母大小寫的`error:`、 `error` （後跟空格的單詞，如`no error found`）、 `[error]`、 `exception:`、 `exception`後跟空格， `[exception]`或`traceback`保留其第一行、接下來的 10 行和最後 3 行，並用`… [N frames elided] …`標記它們之間的行。只有當第一行後面有超過 13 行時，標記才會出現，因此 14 行或更少的錯誤輸出不會縮短（在 12 或 13 行時，最後 3 行重複行已經保留）。

一個策略匹配後，即使是沒有保存任何內容的策略，後面的策略也不會被嘗試。當匹配策略未保存估計標記（長度÷ 4，向上舍入） —，例如 25 行或更少的類似代碼的文件，或包含 7 個或更少—超過 2,000 個字元的JSON數組，激進引擎將保留原始`compressToolResult()`結果：當`compressAggressive()`為`saved`或`compressAnthropicToolResultBlock()`工具結果步驟並不是最終結論：引擎的後備摘要器仍然可以縮短長度超過 8,192 個字元的`tool`或`function`訊息（`maxTokensPerMessage`， 2,048，乘以 4）。

#### 何時使用

工具結果壓縮是積極引擎（`compressAggressive()` in `open-sse/services/compression/aggressive.ts`）的第一步，因此它在積極模式和堆疊管道的`aggressive`步驟中運作。它壓縮 OpenAI 形狀的`tool`和`function`訊息以及Anthropic `tool_result`區塊內的文字。每個策略在`aggressive.toolStrategies`下都有自己的開關，預設全部開啟。在儀表板中，開關位於 Caveman 頁面的**先進的**壓縮開啟時的視圖，預設模式為「積極」。

### 堆疊式管道

堆疊模式運行**多個引擎按順序排列**—通常先RTK （工具輸出節省 60-90%），然後 Caveman 處理剩餘文字（~節省 46% 輸入）。組成的，就是**78-95% 合格範圍**（請參閱上面的上游儲蓄數學）： `1 - (1 - 0.60..0.90) × (1 - 0.46)`平均≈ 89%。

#### 它是如何運作的

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### 何時使用

使用堆疊模式用於：

- 工具密集型工作流程（代理編碼、研究）
- 成本敏感的批次
- 當您需要最大限度地節省代幣時

堆疊管道是透過全域`stackedPipeline`壓縮設定或透過指派給路由組合的命名壓縮組合（請參閱上面的每個組合覆蓋） —進行配置，而不是透過自動組合`modePack` （此欄位僅重新權重自動組合模型選擇，且`stacked`不是有效的套件名稱）。

---

## 壓縮組合覆寫

您可以針對**每個組合**覆寫全域壓縮模式，以針對不同使用情境微調行為：

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

這適用於：

- **程式設計組合**：長時間工作階段使用 `aggressive` 模式
- **快速問答組合**：使用 `lite` 模式以快速回應
- **大量使用工具的組合**：使用 `stacked` 模式以最大化節省效果
- **正式環境組合**：對快取提供者停用覆寫——持續啟用的快取感知調整會自動將 `aggressive`/`ultra` 降級為 `standard`（沒有可選取的 `cache-aware` 模式）

---

## 另請參閱

- [環境設定](../reference/ENVIRONMENT.md) — 壓縮環境變數
- [架構指南](../architecture/ARCHITECTURE.md) — 壓縮管線內部機制
- [使用者指南](../guides/USER_GUIDE.md) — 開始使用壓縮
- [RTK 壓縮](./RTK_COMPRESSION.md) — RTK 篩選器、信任模型、驗證閘門、原始輸出復原
- [壓縮引擎](./COMPRESSION_ENGINES.md) — Caveman、RTK、stacked、API、MCP、儀表板
- [壓縮規則格式](./COMPRESSION_RULES_FORMAT.md) — JSON 規則套件格式
- [壓縮語言套件](./COMPRESSION_LANGUAGE_PACKS.md) — 特定語言的 Caveman 規則
