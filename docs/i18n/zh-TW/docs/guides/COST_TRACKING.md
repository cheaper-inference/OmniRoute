# Cost & Spend Tracking (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇸 [es](../../../es/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇫🇷 [fr](../../../fr/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇯🇵 [ja](../../../ja/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇳🇴 [no](../../../no/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/COST_TRACKING.md)

---

OmniRoute 如何估算、記錄及回報每個請求的成本——以及為什麼儀表板上的數字是**節省追蹤器**，而不是帳單。

另請參閱：[使用者指南](./USER_GUIDE.md) · [功能展示](./FEATURES.md)

---

## 它是什麼（以及不是什麼）

OmniRoute 會將權杖數量乘以模型的定價費率，為每個補全請求計算以美元計價的單次請求成本。這些數字會用於**成本**儀表板、`omniroute cost` / `omniroute usage` CLI、CSV/JSON 匯出，以及各 API 金鑰的預算。

> **儀表板上的「成本」是節省追蹤器，而不是帳單。** OmniRoute 絕不會向你收費
> ——它會將你的請求路由至你已連接的提供者（你自己的訂閱、免費方案及 API
> 金鑰）。如果「總成本 $290」完全來自免費模型，這表示你大約**省下了原本可能要支付給付費 API 的 $290**。此數字是以標準牌價估算相同流量原本可能產生的費用，讓你能查看用量集中在哪裡，以及透過路由至較便宜／免費的提供者節省了多少費用。

此定位已直接載明於專案的 [README](../../README.md)（「儀表板上的『成本』是節省追蹤器，而不是帳單」）。

由於此數字是估算值：

- 它取決於 OmniRoute 為每個模型提供的定價表。沒有定價項目的模型會產生 `0` 成本（在瀏覽器中顯示為「舊版／免費」資料列）。
- 免費方案及訂閱流量仍會累計_估算_成本——這是你節省的金額，而不是應付金額。

---

## 如何估算成本

### 定價來源

成本來自[`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts)中的合併定價表，依優先順序排列（**最高的第一個**）：

1. **使用者覆蓋**—價格在儀表板中或透過`PATCH /api/pricing` （ `pricing`命名空間）設定。
2. **提供者目錄**—提供者在`/v1/models`中為其自己的模型發布的價格，在匯入或同步時與模型清單一起儲存。僅適用於註冊表項設定了`catalogPricing`的提供者，因為目錄在單位上不一致。今天就是FreeTheAi。當帳戶看到某個型號的不同價格時，將使用每種型號的最高費率。
3. **models.dev 同步**—定價從`https://models.dev/api.json` （ `models_dev_pricing`命名空間）取得。
4. **LiteLLM同步**—價格從LiteLLM的公共`model_prices_and_context_window.json` （ `pricing_synced`命名空間）取得。
5. **硬編碼預設值**—費率以[`src/shared/constants/pricing/`](../../src/shared/constants/pricing/)出貨。

對於相同的provider/model，來自較高優先層的值會覆寫較低層中的匹配欄位；上層缺少的欄位仍然可以來自下層。即使兩個獨立的同步作業同時運行，順序也是固定的。 `GET /api/pricing?includeSources=1`傳回`pricing`和`sourceMap`，其每個模型標籤（`user`、 `catalog`、 `modelsDev`、 `litellm`、 `default`）標識包含該模型的最高優先權層。

**LiteLLM同步**是選擇加入，預設為停用。它的環境變數（參見[`.env.example`](../../.env.example) ）是：

| 環境變數                | 預設      | 目的                                                 |
| ----------------------- | --------- | ---------------------------------------------------- |
| `PRICING_SYNC_ENABLED`  | `false`   | 啟用後台LiteLLM定價同步。                            |
| `PRICING_SYNC_INTERVAL` | `86400`   | 同步間隔以秒為單位（每天）。                         |
| `PRICING_SYNC_SOURCES`  | `litellm` | 僅用於此同步的來源選擇；支援`litellm`和`freetheai`。 |

**models.dev 同步**與LiteLLM同步是分開的，預設也是停用的。在設定（models.dev 同步）中啟用它或使用這些變數：

| 環境變數                   | 預設         | 目的                                                                                              |
| -------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| `MODELS_DEV_SYNC_ENABLED`  | _（未設定）_ | 取消設定遵循設定切換； `1/true/on/yes`強制打開， `0/false/off/no`強制關閉（即使「設定」啟用它）。 |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`      | 預設 models.dev 同步間隔（以秒為單位）（每日）。                                                  |

`PRICING_SYNC_SOURCES`確實**不是**啟用 models.dev；它僅控制LiteLLM同步。刪除使用者覆蓋不會清除同步的命名空間；下一個可用的定價層將生效。對於未定價的型號，請在新增手動覆蓋之前檢查同步設定和`sourceMap`。

### 成本公式

成本是根據[`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`) 中的代幣計數和每百萬代幣費率計算每個請求的成本：

- **輸入令牌**（減去快取讀取和快取創建令牌） × `input`速率。
- **快取讀取令牌**× `cached`速率（回落到輸入速率）。
- **快取創建令牌**× `cache_creation`速率（回落到輸入速率）。
- **輸出代幣**× `output`率。
- **推理標記**× `reasoning`速率（回落到輸出速率）。

所有費率均解釋為每 1,000,000 個代幣的USD。 Codex 「快速」/「優先」或「flex」服務層應用成本乘數 (`getCodexFastCostMultiplier`) —例如，flex 以 50% 代幣折扣計費，表現為**彈性儲蓄**在儀表板中。

模型名稱首先被規範化（提供者路徑前綴，例如`openai/`或`accounts/fireworks/models/`被刪除），因此歷史行仍然與價格相符。

### 如何記錄支出

- 每個請求的成本是在請求完成時計算的。共享配額消耗透過[`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts)安排在下一個事件循環標記上。
- API 金鑰支出由[`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts)批次緩衝和刷新（預設 60 秒刷新間隔，1,000 個條目緩衝區）。可透過以下方式調整：

  | 環境變數                            | 預設    | 目的                       |
  | ----------------------------------- | ------- | -------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000` | 刷新間隔（以毫秒為單位）。 |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`  | 刷新前的最大緩衝條目。     |

成本更喜歡提供者報告的確切費用（`provider_cost_usd`），然後是目錄定價的請求快照（`calculated_cost_usd`），然後是當前目錄中的令牌重新定價。存儲的成本不會透過其代幣計數再次收取。當目錄價格發生變化時，舊的僅令牌行仍然會發生變化。

### OCR和嵌入

- 成功的`/v1/ocr`請求使用上游`usage_info.pages_processed`，而不是請求的頁面範圍或傳回的頁面物件的數量。估計是頁數× `ocr_cost_per_page` （絕對USD/page，**不是**USD/million）。
- 帶有文件或邊界框註釋的請求需要單獨的`ocr_cost_per_annotated_page`關稅。如果沒有它，成本仍然未知；普通的OCR關稅並沒有悄悄被取代。
- LiteLLM同步 將其上游`annotation_cost_per_page`欄位對應到`ocr_cost_per_annotated_page`，保留絕對USD/page值和僅註解條目，包括顯式零。提供的規範欄位優先；無效的別名值將被忽略。用戶定價覆蓋保留其正常優先順序。請參閱[LiteLLM的OCR定價要點](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking)。
- OCR用法儲存頁數、單價、計算的USD成本、 API鑰和選定的連線。頁面永遠不會表示為令牌。呼叫日誌包含計費元數據，而不是文件URLs、 PDF位元組或提取的文字。
- 成功的`/v1/embeddings`請求會記錄每個實體批次的一個使用行，包括在同一毫秒內完成的單獨批次。提供者報告的費用優先於代幣估算；組合包裝不增加費用。
- 使用歷史記錄、成本分析、 provider/account視窗、API 金鑰支出限制、請求成本分類帳和每日使用情況匯總包含這些費用。無日誌鍵保留數位記錄而不保留來源文字。
- 缺少使用量或資費的是**未知**，不是免費的：省略回應成本標頭，現有的無價使用策略適用於有限的API密鑰。明確配置的零費率仍然有效的零成本使用。

這是僅向前會計。從未寫入使用歷史記錄的舊OCR/embedding呼叫無法從此遷移重建。目錄估算是USD估算，而不是發票，且不包括貨幣兌換、稅金或折扣。

### 語音和圖像

- 成功的`/v1/audio/transcriptions`、 `/v1/audio/speech`和圖像生成嘗試共享數值計算。直接和組合呼叫攜帶呼叫者的API密鑰和所選連接；組合包裝絕不會增加第二次借記。
- 提供者報告的USD勝過目錄估計，包括明確的零收費。 OpenRouter的JSON `usage.cost`標準化為`cost_usd`。否則，測量的令牌使用令牌價格，轉錄秒數使用每秒價格，語音輸入使用 Unicode 字元計數，固定價格圖像使用實際返回的數字，而不是請求的`n`。
- 二進位OpenRouter TTS沒有JSON使用主體。音訊完成或呼叫者取消後， OmniRoute在上查詢其產生ID**相同的**配置了OpenRouter原點。 EU請求永遠不會回退到全域原點。這是一個有界的、只讀的查找；不會重試合成進行記帳。音訊結束後會出現計費記錄：尋找重試在背景運行最多約 52 秒，包括網路截止時間。
- 在該查找過程中，音訊回應具有`X-OmniRoute-Cost-Status: pending`並且沒有回應成本標頭。其最終費用出現在使用歷史記錄、分析和對帳後的關鍵帳本中。如果元資料不可用，則使用配置的費率快照；否則成本仍然未知。
- 秒、字元和圖像計數具有單獨的計費單位字段，絕不會偽造令牌計數。會計僅保留數位用法，而不保留語音文字、文字記錄或圖像位元組。現有的未定價圖像豁免保持不變：真正缺少的圖像資費不會新鎖定有限密鑰，並且回應會省略成本標頭而不是聲明呼叫免費。定價商店故障仍保留故障關閉執行的使用證據。

歷史上的speech/image費用沒有被發明或回填。提供者帳單仍然是發票和未報告費用的電話的參考。

---

## 儀表板：成本頁面

這**成本**頁面位於`/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`)。其主要觀點是**成本概覽**選項卡 (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`)，它會載入`GET /api/usage/analytics`中的所有內容。

它顯示的內容：

- **花磚**—預計_今天（1 天）_、_7 天_、_30 天_ 和選定視窗的支出。範圍選擇器： `7d`、 `30d`、 `90d`、 `all`。
- **標題指標**視窗中的—請求、活動提供者、活動模型、每個請求的平均成本。
- **成本管理器**—和sortable/filterable表分組依據**提供者**,**模型**,**API鍵**,**帳戶**， 或者**服務層**，包含成本、請求、代幣、平均cost/request和總份額 %。
- **代幣使用**—總/輸入/輸出令牌和輸入：輸出比率。
- **路由效率**—回退計數、回退率和請求模型覆蓋率。
- **每月預測**—本月迄今的支出，加上該月剩餘每一天的最近日均支出。
- **期間比較**—視窗前半部和後半部之間的變化百分比。
- **圖表**—每日成本趨勢、提供者份額 (圓餅圖)、頂級提供者、頂級型號、 API密鑰成本、帳戶成本、每週使用模式和活動熱圖。
- **出口**—目前視窗下載為**CSV**或者**JSON** （一旦存在非零成本數據，按鈕就會出現）。

當沒有定價流量時，行呈現為「舊版/免費」標籤而不是`$0`，反映了節省追蹤器模型。

### 相關費用子頁面

成本區域也託管（全部位於`/dashboard/costs/`下）：

- **定價**(`/dashboard/costs/pricing`) —查看並覆蓋每個型號的價格（呈現共享定價標籤）。
- **預算**(`/dashboard/costs/budget`) —設定每個範圍的支出限制（呈現共享預算標籤）。
- **配額份額**(`/dashboard/costs/quota-share`) —共享配額池和燃燒速率視圖。

---

## API端點

除非另有說明，所有這些都需要管理身份驗證（loopback/JWT，透過`requireManagementAuth`）。

### 使用情況和成本分析

| 方法  | 端點                     | 目的                                                                                                                                                                  |
| ----- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET` | `/api/usage/analytics`   | 完整的cost/usage分析：摘要、每日趨勢，作者： provider/model/API key/account/tier.查詢： `range`、 `startDate`、 `endDate`、 `apiKeyIds`、 `billingType`、 `presets`。 |
| `GET` | `/api/usage/utilization` | 隨著時間的推移，每個提供者的配額利用率。查詢： `range` （`1h`/`24h`/`7d`/`30d`）， `provider`。                                                                       |
| `GET` | `/api/usage/history`     | 原始使用歷史記錄行。                                                                                                                                                  |
| `GET` | `/api/usage/call-logs`   | 每個請求的呼叫日誌（模型、令牌、成本、延遲、狀態）。                                                                                                                  |
| `GET` | `/api/usage/quota`       | 提供者配額狀態。                                                                                                                                                      |
| `GET` | `/api/usage/proxy-logs`  | 代理請求日誌。                                                                                                                                                        |

`billingType`是`all` （預設）、 `api`或`subscription`，且 Analytics 頁面具有相同的選擇。 `subscription`涵蓋固定費率計劃、網路會話、 OAuth登入和ClinePass。 `api`涵蓋其他所有內容，包括Cline和 Kilo Code，即使在您登入後也會花費預付積分。存檔日不保持連接，因此它們僅按提供者分類：來自Codex上API密鑰的流量在存檔當天之前計為`api`，之後計為`subscription`。

### 預算

| 方法   | 端點                     | 目的                                                     |
| ------ | ------------------------ | -------------------------------------------------------- |
| `GET`  | `/api/usage/budget`      | 成本摘要+預算檢查一個API金鑰（需要`apiKeyId`查詢參數）。 |
| `POST` | `/api/usage/budget`      | 設定daily/weekly/monthly USD限制API密鑰的+警告閾值。     |
| `GET`  | `/api/usage/budget/bulk` | 跨API鍵的批次預算摘要。                                  |

> 預算API範圍為**API鍵**（`apiKeyId`）。 `GET /api/usage/budget`回傳的限制包括`dailyLimitUsd`、 `weeklyLimitUsd`、 `monthlyLimitUsd`、 a `warningThreshold`和運行總計（`totalCostToday`、 `totalCostMonth`…）。

### 定價

| 方法     | 端點                    | 目的                                                                                                                |
| -------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/pricing`          | 合併五層定價（使用者、提供者目錄、models.dev、 LiteLLM、預設值）。 `?includeSources=1`返回`pricing` + `sourceMap`。 |
| `PATCH`  | `/api/pricing`          | 覆蓋`{ provider: { model: { input, output, cached, … } } }`的定價。                                                 |
| `DELETE` | `/api/pricing`          | 刪除使用者價格覆蓋（可選範圍由`?provider=&model=`決定）；同步利率或內建預設值仍作為後備。                           |
| `GET`    | `/api/pricing/defaults` | 顯示預設per-1M回退率。                                                                                              |
| `GET`    | `/api/pricing/models`   | 定價按型號決定。                                                                                                    |
| `POST`   | `/api/pricing/sync`     | 從外部來源觸發手動同步 (LiteLLM)。                                                                                  |
| `GET`    | `/api/pricing/sync`     | 目前同步狀態。                                                                                                      |
| `DELETE` | `/api/pricing/sync`     | 僅清除 LiteLLM 同步定價 (`pricing_synced`)； models.dev 資料是獨立的。                                              |

### 其他與成本相關的終點

| 方法  | 端點                          | 目的                                           |
| ----- | ----------------------------- | ---------------------------------------------- |
| `GET` | `/api/free-tier/summary`      | 本月使用的免費模型代幣總數以及剩餘的免費配額。 |
| `GET` | `/api/quota/pools/[id]/usage` | 共享配額池的使用。                             |

---

## CLI

OmniRoute的CLI公開成本、使用情況和定價命令（在[`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs)中註冊）。

### `omniroute cost`

從`/api/usage/analytics`匯總的成本報告。

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since`和`--until`採用日期或UTC時間戳，例如`2026-06-13T12:00:00Z`。 `--until`中的單獨日期包括這一整天，在UTC中： `--until 2026-06-13`持續到 6 月 13 日結束。 `/api/usage/analytics`和`/api/usage/requests-by-provider-date`的`endDate`參數的工作方式相同。

列：群組、請求、令牌in/out、成本 (USD) 和總計百分比。最後列印總計行（用`--quiet`或`--output json`抑制）。

`--group-by combo`會讀取呼叫日誌，因此它僅涵蓋經過組合且仍在呼叫日誌保留範圍內的請求。

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

在登入Antigravity CLI的電腦上執行`omniroute usage agy`。它轉發來自`agy usage`的[本機配額報告](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22)。 `--json`和`--output json`都回傳本機JSON回應。該報告屬於登入該本地CLI帳戶。對於購買的信用餘額，請開啟本機[`/credits`面板](https://antigravity.google/docs/cli/commands/credits/)。信用使用是可選擇的。在Antigravity CLI設定中啟用[`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration)，以便符合資格的個人帳戶可以在計劃配額用完後使用積分。

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list`透過 id 或別名匹配`--provider`，透過模型 id 的一部分來匹配`--model`。 `pricing diff`僅在上游價格旁邊列印您更改的價格。
>
> `pricing defaults show`讀取`GET /api/pricing/defaults`。若要編輯單一型號的價格，請使用**定價**儀表板頁面或`PATCH /api/pricing`。

---

## 疑難排解

- **所有成本都顯示為 $0／「舊版／免費」。** 使用中的模型沒有定價項目。
  啟用外部同步（`PRICING_SYNC_ENABLED=true`）並執行 `omniroute pricing sync`，或
  透過定價頁面／`PATCH /api/pricing` 手動設定價格。
- **歷史模型的定價不正確。** 修正價格（覆寫或重新同步）——每次讀取分析資料時，
  都會根據 token 數重新計算成本，因此估算值會溯及更新。
- **支出資料落後於即時狀況。** 各金鑰的支出會批次處理；如果需要更新的數字，請調低
  `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS`。

---

如需瞭解此功能在整體儀表板中的位置，請參閱[使用者指南](./USER_GUIDE.md)與
[功能展示](./FEATURES.md)。

## 更便宜的推理PAYG平衡

提供者限制可以顯示 Cheaper Inference 帳戶的可用和預留USD金額。

1. 開啟[Cheaper Inference API Keys](https://api.cheaperinference.com/dashboard/keys)並編輯OmniRoute使用的現有金鑰。
2. 使能夠**讀取帳戶數據**（`account:read`）並保存。保持**運行推理**如果此鍵也滿足模型請求，則啟用。
3. 在OmniRoute中，打開**提供者配額→提供者限制**並刷新**更便宜的推理**。如果提供者發布了替換金鑰值，請在刷新之前更新已儲存的提供者連線。

此卡使用可消費的`available_usd`**可用的**並顯示任何飛行中的等待時間**預訂的**。
