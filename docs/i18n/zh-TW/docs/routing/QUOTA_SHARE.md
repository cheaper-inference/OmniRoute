# Quota Sharing Engine (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/QUOTA_SHARE.md) · 🇪🇹 [am](../../../am/docs/routing/QUOTA_SHARE.md) · 🇸🇦 [ar](../../../ar/docs/routing/QUOTA_SHARE.md) · 🇦🇿 [az](../../../az/docs/routing/QUOTA_SHARE.md) · 🇧🇬 [bg](../../../bg/docs/routing/QUOTA_SHARE.md) · 🇧🇩 [bn](../../../bn/docs/routing/QUOTA_SHARE.md) · 🇧🇦 [bs](../../../bs/docs/routing/QUOTA_SHARE.md) · 🇨🇿 [cs](../../../cs/docs/routing/QUOTA_SHARE.md) · 🇩🇰 [da](../../../da/docs/routing/QUOTA_SHARE.md) · 🇩🇪 [de](../../../de/docs/routing/QUOTA_SHARE.md) · 🇬🇷 [el](../../../el/docs/routing/QUOTA_SHARE.md) · 🇪🇸 [es](../../../es/docs/routing/QUOTA_SHARE.md) · 🇪🇪 [et](../../../et/docs/routing/QUOTA_SHARE.md) · 🇮🇷 [fa](../../../fa/docs/routing/QUOTA_SHARE.md) · 🇫🇮 [fi](../../../fi/docs/routing/QUOTA_SHARE.md) · 🇫🇷 [fr](../../../fr/docs/routing/QUOTA_SHARE.md) · 🇮🇪 [ga](../../../ga/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [gu](../../../gu/docs/routing/QUOTA_SHARE.md) · 🇳🇬 [ha](../../../ha/docs/routing/QUOTA_SHARE.md) · 🇮🇱 [he](../../../he/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [hi](../../../hi/docs/routing/QUOTA_SHARE.md) · 🇭🇷 [hr](../../../hr/docs/routing/QUOTA_SHARE.md) · 🇭🇺 [hu](../../../hu/docs/routing/QUOTA_SHARE.md) · 🇦🇲 [hy](../../../hy/docs/routing/QUOTA_SHARE.md) · 🇮🇩 [id](../../../id/docs/routing/QUOTA_SHARE.md) · 🇳🇬 [ig](../../../ig/docs/routing/QUOTA_SHARE.md) · 🇮🇹 [it](../../../it/docs/routing/QUOTA_SHARE.md) · 🇯🇵 [ja](../../../ja/docs/routing/QUOTA_SHARE.md) · 🇬🇪 [ka](../../../ka/docs/routing/QUOTA_SHARE.md) · 🇰🇭 [km](../../../km/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [kn](../../../kn/docs/routing/QUOTA_SHARE.md) · 🇰🇷 [ko](../../../ko/docs/routing/QUOTA_SHARE.md) · 🇱🇹 [lt](../../../lt/docs/routing/QUOTA_SHARE.md) · 🇱🇻 [lv](../../../lv/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [ml](../../../ml/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [mr](../../../mr/docs/routing/QUOTA_SHARE.md) · 🇲🇾 [ms](../../../ms/docs/routing/QUOTA_SHARE.md) · 🇲🇹 [mt](../../../mt/docs/routing/QUOTA_SHARE.md) · 🇲🇲 [my](../../../my/docs/routing/QUOTA_SHARE.md) · 🇳🇵 [ne](../../../ne/docs/routing/QUOTA_SHARE.md) · 🇳🇱 [nl](../../../nl/docs/routing/QUOTA_SHARE.md) · 🇳🇴 [no](../../../no/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [or](../../../or/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [pa](../../../pa/docs/routing/QUOTA_SHARE.md) · 🇵🇭 [phi](../../../phi/docs/routing/QUOTA_SHARE.md) · 🇵🇱 [pl](../../../pl/docs/routing/QUOTA_SHARE.md) · 🇵🇹 [pt](../../../pt/docs/routing/QUOTA_SHARE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/QUOTA_SHARE.md) · 🇷🇴 [ro](../../../ro/docs/routing/QUOTA_SHARE.md) · 🇷🇺 [ru](../../../ru/docs/routing/QUOTA_SHARE.md) · 🇱🇰 [si](../../../si/docs/routing/QUOTA_SHARE.md) · 🇸🇰 [sk](../../../sk/docs/routing/QUOTA_SHARE.md) · 🇸🇮 [sl](../../../sl/docs/routing/QUOTA_SHARE.md) · 🇷🇸 [sr](../../../sr/docs/routing/QUOTA_SHARE.md) · 🇸🇪 [sv](../../../sv/docs/routing/QUOTA_SHARE.md) · 🇰🇪 [sw](../../../sw/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [ta](../../../ta/docs/routing/QUOTA_SHARE.md) · 🇮🇳 [te](../../../te/docs/routing/QUOTA_SHARE.md) · 🇹🇭 [th](../../../th/docs/routing/QUOTA_SHARE.md) · 🇹🇷 [tr](../../../tr/docs/routing/QUOTA_SHARE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/QUOTA_SHARE.md) · 🇵🇰 [ur](../../../ur/docs/routing/QUOTA_SHARE.md) · 🇺🇿 [uz](../../../uz/docs/routing/QUOTA_SHARE.md) · 🇻🇳 [vi](../../../vi/docs/routing/QUOTA_SHARE.md) · 🇳🇬 [yo](../../../yo/docs/routing/QUOTA_SHARE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/QUOTA_SHARE.md)

---

> **文件參考**：`docs/routing/QUOTA_SHARE.md`
> 屬於 B 組（計畫 16 + 22）。

---

## 概述

配額共享引擎會將提供者以時間為基礎的配額（例如 Codex 的
5 小時視窗、Kimi 的 1500 req/h）公平分配給共用相同連線的多個 API 金鑰。

**其解決的問題：** OmniRoute 會透過同一個上游提供者帳戶代理許多 API 金鑰。
若沒有共享邏輯，金鑰 A 突然產生的大量請求可能會耗盡該小時的提供者配額，
導致金鑰 B 和 C 在視窗重設之前都遭到封鎖。引擎透過以下方式避免此問題：

1. 追蹤每個金鑰在各維度（%、請求、權杖、$）的滾動用量。
2. 套用工作守恆的公平份額演算法：只要全域集區尚未飽和，金鑰即可借用閒置份額。
3. 在請求抵達上游執行器之前，於熱路徑（`chatCore.ts`）中強制執行結果。

---

## 演算法：公平共用且工作守恆

實作於 `src/lib/quota/fairShare.ts`。

### 模式

| 條件                                       | 模式     | 行為                                           |
| ------------------------------------------ | -------- | ---------------------------------------------- |
| `globalUsedPercent < saturationThreshold`  | **寬鬆** | 金鑰最多可借用全域上限扣除已消耗總量的剩餘額度 |
| `globalUsedPercent >= saturationThreshold` | **嚴格** | 嚴格執行個別公平配額                           |

預設 `saturationThreshold = 0.5`（環境變數 `QUOTA_SATURATION_THRESHOLD`）。

這兩種模式描述的是預設借用模式 `saturation` 中的資源池。處於 `consent` 模式的資源池
無論飽和程度為何，都一律套用嚴格規則。請參閱
[已同意的出借（每個資源池個別選擇加入）](#consented-lending-per-pool-opt-in)。

### 每個維度的判定

對資源池中的每個作用中維度，引擎會計算：

```
fairShareAllowed = poolLimit × (allocationWeight / 100)
consumed        = 此金鑰目前的滾動值（來自 QuotaStore.peek）
remaining       = fairShareAllowed - consumed
```

對於 `percent` 維度，`consumed` 改由歸因帳簿提供（請參閱
[百分比維度：依金鑰歸因](#percent-dimensions-per-key-attribution)）。

接著：

- **`policy = hard`**：若 `consumed > fairShareAllowed` 且模式為嚴格 → **封鎖**。
- **`policy = soft`**：若 `consumed > fairShareAllowed` 且模式為嚴格 → **處罰**（在組合中降低優先順序；絕不硬性封鎖）。
- **`policy = burst`**：只要仍有全域剩餘容量，即可使用，不受公平配額限制。

### 絕對上限

配置中的 `capValue` + `capUnit` 是獨立於模式或原則的硬性上限。任何
`consumed >= capValue` 的維度都會一律**封鎖**要求。
對於 `percent` 上限，`consumed` 僅包含歸因於該金鑰的部分。

### 多維度檢查

若資源池中的**任何**維度會封鎖要求，該要求就會被封鎖。各維度彼此獨立——5 小時百分比
耗盡不會影響每週百分比維度。

### 借用

在寬鬆模式下，配置尚未用盡的金鑰可以使用其他金鑰未配置的剩餘配額。公式如下：

```
maxAllowed = globalLimit - consumedByOtherKeys
```

其中 `consumedByOtherKeys = consumedTotal - consumedByThisKey`。全域上限
（該維度的資源池 `limit`）一律是硬性上限。

### 已同意的出借（每個資源池個別選擇加入）

每個資源池都有借用模式。`saturation` 是預設模式，並保留上述規則。在
`consent` 模式中，`hard` 金鑰只有在其他金鑰同意出借的容量內，才能超過自己的配額。
管理員會設定每個資源池的模式。每個金鑰持有人則透過
[出借同意](#lending-consent)設定自己的同意內容。

同意內容是 0 到 100 的百分比，以及以 epoch 毫秒表示的選擇性截止期限。只要截止期限尚未到期，
金鑰就會出借其閒置配額的該百分比。

對於一個維度，`L` 是有效上限：方案上限乘以資源池中的帳戶數量。
閘門會針對提出要求的金鑰計算：

```
share_k         = w_k / 100 × L
idle_k          = max(0, share_k − consumed_k)
lent            = Σ over the other keys of lend_k / 100 × idle_k
taken           = Σ over the other keys of max(0, consumed_k − share_k)
borrowAvailable = max(0, lent − taken)
```

`w_k` 是金鑰的權重；若沒有任何權重高於 0，則每個金鑰皆為 `100 / n`。
`lend_k` 是金鑰目前作用中的百分比，截止期限一到即為 0。提出要求的金鑰自身的同意內容永遠不計入。
當 `hard` 金鑰的使用量達到其配額加上 `borrowAvailable` 時，就會遭拒。

沒有任何配置認領的容量（100 減去權重總和）不可出借。沒有金鑰同意出借這部分容量。

**範例。** `L` 為 1000。

| 金鑰 | 權重 | 配額 | 已使用 | 出借 |
| ---- | ---- | ---- | ------ | ---- |
| A    | 50   | 500  | 530    | 0%   |
| B    | 30   | 300  | 100    | 50%  |
| C    | 0    | 0    | 60     | 0%   |

- B 出借其閒置 200 的 50%，也就是 100。C 已經超出其配額使用 60。A 可以借用 40。
- A 在使用量為 530 時可獲得服務，使用量達到 540 後即遭拒。
- 在 C 尚未使用任何額度前，且 A 的使用量不超過其配額時，C 可以借用 100。
- 在 C 尚未使用任何額度前，且 A 的使用量為 530 時，C 可以借用 70。

**零權重。** 權重為 0 的金鑰，其配額為 0。只有在其他金鑰出借的額度範圍內，
它才能獲得服務。沒有人出借時，它從第一次要求起就會遭拒。

**截止期限。** 沒有背景工作會讓同意內容到期。每個要求都會以自身的時間比較截止期限，
而等於該時間的截止期限也視為已到期。儲存的截止期限若不是有限數字，或超過 `Date` 可容納的
最大日期，也視為已到期。

**`soft` 與 `burst`。** 出借不會限制這兩者。`soft` 金鑰超過其配額後會降低優先順序。
只要資源池仍有空間，`burst` 金鑰就會通過。當資源池總使用量達到其上限後，
資源池上限仍會拒絕所有金鑰。

**要求路徑上的成本。** `saturation` 資源池的讀取量不會比之前增加。在 `consent`
資源池中，可計數維度只有在 `hard` 金鑰已達到或超過其配額、且另一個金鑰正在出借時，
才會讀取其他金鑰。接著會並行地對每個其他金鑰執行一次讀取。讀取失敗時，該金鑰的使用量會
計為 0。`percent` 維度不會增加讀取，因為歸因帳簿包含每個金鑰。

**編輯資源池。** 編輯會保留仍存在的金鑰之同意內容。這適用於配置編輯、群組範圍的取代
以及 `ensure` 呼叫。被移除的金鑰會失去其同意內容，重新加入的金鑰則從 0 開始。
管理員路由會回傳每個金鑰的同意內容，但絕不寫入該內容。將資源池切回 `saturation`
會保留所有已儲存的同意內容，而這些內容在該模式下不會產生作用。再次將資源池切換為
`consent` 時，會重新啟用截止期限尚未到期的已儲存同意內容。金鑰持有人在任一模式中
都可以清除已儲存的同意內容。

**升級。** 如果欄位 `lending_percent` 和 `lending_until` 已經存在，遷移作業只會新增
`borrow_mode`，而已儲存的百分比會維持不變。每個資金池一律以
`saturation` 模式開始。在資金池精靈中，逐一對資金池啟用 `consent`。系統不會根據
已儲存的值進行任何推斷。

**限制。**

- 出借方可能會在使用自己的份額之前，就發現資金池已達上限。其他人借用的容量
  會計入資金池的總量。
- 檢查會在請求之前執行，且不會保留任何容量。並行請求會在任何用量記錄之前讀取
  使用量，因此已出借的容量可能會被使用超過一次，但上限受處理中的請求數量限制。
  `saturation` 模式的份額檢查也具有相同特性。

## 滑動視窗計數器

實作於 `src/lib/quota/sqliteQuotaStore.ts` 和 `redisQuotaStore.ts`。

每個 `(apiKeyId, dimensionKey)` 有兩個分桶：

- `curr`：目前分桶（`floor(nowMs / windowMs)`）
- `prev`：前一個分桶（`curr - 1`）

有效滾動值：

```
effectiveBucketIndex = floor(nowMs / windowMs)
bucketStartMs        = effectiveBucketIndex × windowMs
elapsed              = nowMs - bucketStartMs
weight               = 1 - elapsed / windowMs

effective = prev × weight + curr
```

**精確度**：準確度約為 99%。在分桶邊界處，誤差最多為視窗大小的 1%
（這是雙分桶近似法的固有限制）。

### 並行處理

SQLite 驅動程式：針對每個 `(apiKeyId | dimensionKey)` 金鑰使用記憶體內互斥鎖，
以避免讀取－修改－寫入競爭。此模式仿照 `src/sse/services/auth.ts` 的防驚群機制。

Redis 驅動程式：使用 Lua EVAL 指令碼進行不可分割的遞增操作——以單一 Redis 命令執行。

---

## 驅動程式

### SQLite（預設、免安裝）

- 資料表：`quota_consumption`（請參閱遷移檔案 `073_quota_pools.sql` / `074_quota_consumption.sql`）。
- 最適合單一執行個體部署。
- 所有持久化資料皆儲存在現有的 OmniRoute SQLite DB（`DATA_DIR/storage.sqlite`）中。

### Redis（選用、多執行個體）

- 需要 `ioredis` npm 套件。
- 計數器儲存在 Redis 中；中繼資料（資源池／配額分配）仍儲存在 SQLite 中。
- 最適合需要共用計數器的多副本部署。

### 切換驅動程式

透過設定 UI（`/dashboard/settings` → 配額儲存區），或透過環境變數：

```bash
QUOTA_STORE_DRIVER=redis
QUOTA_STORE_REDIS_URL=redis://localhost:6379
```

DB 設定的優先順序高於環境變數。若 `driver=redis` 但未提供 URL，或未安裝
`ioredis`，工廠會回退至 SQLite 並記錄警告。

驅動程式選擇順序：

1. DB 設定 `quotaStore.driver`
2. 環境變數 `QUOTA_STORE_DRIVER`
3. 預設：`sqlite`

---

## 多維度

一個配額池可以有多個維度。每個維度彼此獨立：

```ts
QuotaDimension {
  unit: "percent" | "requests" | "tokens" | "usd",
  window: "5h" | "hourly" | "daily" | "weekly" | "monthly",
  limit: number,  // 此維度的全域配額池上限
}
```

**範例：Codex 方案**（5h% + weekly%）：

```json
[
  { "unit": "percent", "window": "5h", "limit": 100 },
  { "unit": "percent", "window": "weekly", "limit": 100 }
]
```

要求必須滿足所有維度才會獲准。

### 百分比維度：按金鑰歸屬

百分比方案會針對每個帳戶和方案期間回報一個使用量數值。提供者不會針對每個 API 金鑰提供計數器。

為了在金鑰之間分配該數值，每個配額池會針對每個帳戶和方案期間維護一本歸屬帳簿。`src/lib/quota/percentLedger.ts` 保存帳簿的規則。
`src/lib/quota/percentAttribution.ts` 會將帳簿轉換為執行強制措施所使用的數值。結果是根據每個金鑰所路由的權杖建立的估計值。

#### 會推動帳簿的讀數

帳簿只會根據提供者針對所請求方案期間提供的數值而變動。以下連線會回報一個數值：

| 提供者                  | 方案期間       |
| ----------------------- | -------------- |
| Claude，透過 OAuth 連線 | `5h`、`weekly` |
| Codex                   | `5h`、`weekly` |

以下情況不會算作讀數：

- 提供者用戶端標記為過時的回應
- 提供者未回報百分比的 Claude 期間
- 其他期間的數值，或跨期間的最壞情況
- 速率限制標頭的備援值
- 讀取失敗

其他提供者，包括使用 API 金鑰的 Claude，都沒有帳簿。和這項變更之前一樣，每個金鑰在其百分比維度上會被計為 0。

讀數會共用飽和訊號的 30 秒快取。Claude 讀數的日期取自標頭中觀察到數值的時間，或從使用量端點讀取數值的時間（若已知）。其他讀數的日期則取自建立該快取項目的時間。

#### 帳簿保存的內容

每個已記錄的要求會將其權杖一次加入每個配額池、帳戶和金鑰的計數器中。計數器只會增加。帳簿保存三項內容：

- 基準值：帳簿建立時或期間最後切換時的數值
- 最後套用的數值
- 對每個金鑰而言，該金鑰在同一時間點的權杖計數器，稱為其標記

當執行強制措施或使用量路由計算歸屬時，帳簿會更新。寫入會針對修訂編號執行 compare-and-set。寫入者若失敗，會在重新讀取後重試一次。

#### 如何計算金鑰的部分

每次讀取帳簿時都會計算每個金鑰的部分。自基準值以來數值的增長，會依照每個金鑰自其標記以來所路由的權杖數量比例，在各金鑰之間分配。

這些權杖合計最多只能解釋數值中的一個百分點，所需權杖數為
`QUOTA_PERCENT_MIN_TOKENS_PER_POINT`（預設為 1,000）。無法由這些權杖解釋的增長屬於外部增長。基準值也屬於外部值。

例如，帳簿以 0 開始。接著金鑰 A 路由 900,000 個權杖，金鑰 B 路由 100,000 個權杖。當數值為 60 時，A 的部分為 54 點，B 的部分為 6 點。

低於其金鑰標記的計數器已重新開始，會完整計算。沒有標記的金鑰（例如在期間中途加入配額池的金鑰）會計入其全部權杖。數值落後於權杖時會造成錯誤，該錯誤會在下一次讀數時消失，不會累積。

每次歸屬時都會讀取 `QUOTA_PERCENT_MIN_TOKENS_PER_POINT`。不是至少為 1 的有限數值時，會回退至 1,000。

#### 讀數如何變更帳簿

依序套用第一個符合的規則：

1. **尚無帳簿：**讀數會建立帳簿。其數值成為基準值，並標記每個計數器。
2. **較舊的讀數：**日期早於最後套用讀數的讀數會被忽略。如果其重設時間比已儲存的重設時間早超過 30 分鐘，也會被忽略。
3. **新的提供者期間：**比已儲存重設時間晚超過 30 分鐘的重設時間會使帳簿切換。數值成為基準值，並再次標記每個計數器。沒有計數器的金鑰會離開帳簿。
4. **已結束的期間：**已儲存的重設時間不晚於讀數資料時間，表示該期間已結束。無論數值為何，讀數都會使帳簿切換。
5. **較高數值：**只有最後數值會變動。基準值和標記保持不變。
6. **相同數值：**數值、基準值和標記保持不變。只會寫入帳簿中缺少的重設時間。
7. **較低數值：**較低數值永遠不會直接套用。只有同時符合三項條件時，才會使帳簿切換：它至少比最後套用的讀數新兩分鐘；沒有任何資訊表示期間仍是同一個已開啟的期間；它低於一個百分點以上。

當同時符合三項條件時，期間會被視為同一個已開啟的期間。兩個重設時間都已知。兩者相差在 30 分鐘內。已儲存的重設時間仍晚於讀數。該期間內的較低數值不會造成任何變更。

只有當重設時間晚於攜帶該重設時間的讀數資料時間時，才會儲存該重設時間。較高數值會在讀數的重設時間可用時儲存該時間，否則保留已儲存的時間。相同數值只有在帳簿沒有重設時間時，才會記錄其讀數的重設時間。其他內容不會變更。不會使帳簿切換的較低數值不會記錄重設時間。

#### 何時使用帳簿

讀數之後會使用帳簿，除非其已儲存的重設時間不晚於目前時間。這種情況可能發生在重設前不久取得的讀數（例如由快取提供的讀數）於重設後才被觀察到時。

若沒有可用的讀數，只有在已儲存的帳簿仍可能是目前期間的帳簿時，才會使用它。以下兩種情況符合此條件：

- 其重設時間已知，且仍晚於目前時間
- 沒有重設時間，且最後一次變更它的讀數距今不超過 15 分鐘

否則不會進行任何歸屬，就像沒有帳簿時一樣。已儲存重設時間已過的帳簿永遠不會被計費。

#### 強制措施

金鑰在百分比維度上的消耗量，是其歸屬部分加上外部部分的一定比例。外部部分會先使用無配置宣告的容量（100 減去權重總和）。只有超出的部分才會依權重在各金鑰之間分配。

該消耗量會像其他維度一樣，與金鑰的公平份額進行比較。當飽和度訊號達到 `QUOTA_SATURATION_THRESHOLD`（預設為 0.5）時，嚴格模式仍會開始。每個數值都會依有效限制進行縮放：每個帳戶的限制乘以集區中的帳戶數量。

`capUnit: "percent"` 的絕對上限只會計入歸屬於金鑰的部分，並以相同方式縮放。假設每個帳戶的限制為 100，且有 k 個帳戶。當服務帳戶的數值中，該金鑰的部分達到 N/k 點時，便會達到 N 的上限。每個帳戶都會根據自己的帳簿進行檢查。例如，有兩個帳戶時，上限為 10，則其中一個帳戶的數值達到 5 點時便會達到上限。

當無法讀取儲存區時，不會歸屬任何數值，且每個金鑰在該維度上都會計為 0。當帳簿寫入失敗時，該次歸屬會使用讀取時的帳簿。失敗的權杖寫入不會將該請求的權杖寫入帳簿。這些失敗都不會阻止請求。

在 `consent` 集區中，借用公式會使用上述每個金鑰在百分比維度上的消耗量。當另一個金鑰進行借用時，帳簿只會讀取一次，並歸屬給每個金鑰。沒有可用帳簿時，每個金鑰都會計為 0。具有權重的金鑰隨後會通過，而權重為 0 的金鑰只有在另一個金鑰進行借用時才會通過。

#### 使用量路由

`GET /api/quota/pools/{id}/usage` 會透過相同函式回報相同的數值。百分比維度在 `accounts` 中會為每個集區連線各有一個項目。其頂層的 `consumedTotal` 和 `perKey` 會鏡像第一個項目。

該路由也會套用目前的讀取值，因此可能像請求一樣推進帳簿。當沒有可用的讀取值，或較低的數值未被套用時，`internal + external` 可能會與 `consumedTotal` 不同。

#### 儲存與保留

兩個配額儲存區都會保留帳簿。在 SQLite 上，啟用自動資料庫清理時，會移除 60 天內未更新的資料列。在 Redis 上，集區連線的帳簿和計數器會共用一個金鑰。該金鑰會在上次權杖寫入或帳簿變更後 60 天到期。未變更的帳簿不會重新寫入，因此截止時間會設在最長方案視窗之上。手動重設使用量歷史記錄時，也會清除 SQLite 上的帳簿（請參閱限制）。

#### 限制

- 自基準值以來，帳戶數值的所有增長都會依各金鑰自那時起路由的 token 數量分攤。增長發生的時間並不重要。
- 因此，在 OmniRoute 外產生的使用量會依各金鑰所允許的 token 數量向金鑰收取。這也包括在某金鑰於該視窗首次發出請求之前產生的使用量，當時帳本已經開啟。
- 例如，外部使用量在沒有任何金鑰進行路由時，讓帳戶增加 60 點。接著某金鑰路由了 30,000 個 token，數值達到 60.6。
- 如果帳本在該使用量發生前就已開啟，該金鑰的部分是 30 點。它也承擔 7.65 點的外部使用量，因為有四個權重為 25 的金鑰。
- 如果帳本是在該使用量發生後才開啟，這 60 點就是基準值。該金鑰的部分是 0.6 點，並承擔 15 點的外部使用量。
- 請求或造訪使用量路由都會開啟帳本。因此，這類使用量是否計入基準值，取決於帳本何時開啟。
- 使用預設下限時，某金鑰路由 60,000 個 token，而外部使用量讓帳戶增加 60 點，該金鑰會將全部 60 點視為自身部分。
- 將下限設為 50,000 時，其自身部分為 1.2 點。其餘 58.8 點屬於外部使用量，會依權重收取，與任何外部使用量相同。
- 將 `QUOTA_PERCENT_MIN_TOKENS_PER_POINT` 設定為接近您方案中每點的成本。外部使用量包括同一帳戶上、來自池外金鑰的流量。
- 百分比上限適用於所有模式。即使帳戶數值遠低於飽和閾值，達到上限的金鑰仍可能遭到拒絕。
- 假設上限為 10%，且在該視窗較早時已有 12 點的外部使用量。此時，某金鑰路由 20,000 個 token，會在帳戶數值達到 12.4% 時遭到拒絕。
- 這種分攤是依 token 數量估算的。請求會計為其提示 token 加上完成 token。快取折扣和模型價格不會改變此計數。
- 未以狀態 200 結束的請求不會記錄任何 token。例如，串流期間用戶端中斷連線，以及在使用量已被消耗後發生上游錯誤的情況。
- 此類請求造成的使用量會向確實記錄 token 的金鑰收取，但以其 token 數量所允許的額度為上限。其餘部分屬於外部使用量，不會移回。一個回報沒有 token 使用量的回應也不會記錄任何 token。
- 進行中的請求所產生的使用量，可能會在整個請求期間顯示於另一個作用中金鑰的部分中。只有在請求以狀態 200 結束時，這些使用量才會移回。
- 帳本開啟時帳戶上已存在的使用量會計為外部使用量。這涵蓋升級、新建池和新建帳戶。新視窗在首次讀取前的使用量也會計為外部使用量。
- 每個金鑰會先取得該使用量依其權重分配的份額，然後才套用容量無分配聲明。在一個數值為 85% 且有五個權重為 20 的金鑰的帳戶中，每個金鑰一開始會將其 20 中的 17 視為已使用。
- 在包含多個帳戶的池中，服務帳戶的數值會套用至加總後的預算。帳本不會改變這項行為。
- 在提供者回報為開啟的視窗內，較低的數值不會套用。重設時間若向前移動超過 30 分鐘，會被視為舊讀取值。
- 在這兩種情況下，帳本都會保留其狀態，直到儲存的重設時間經過為止。之後，在讀取值使其轉換前，帳本不會收取使用量。
- 解決方法是手動重設使用量歷程記錄（`POST /api/settings/purge-usage-history`）。這會清除 SQLite 資料庫中的歸因帳本及其 token 計數器。
- `all` 期間會清除所有帳本和計數器。較短的期間會先清除在該期間內未寫入的帳本。接著會清除在該期間內未寫入的計數器，但僅限於沒有剩餘帳本的池連線。保留的帳本仍會在其計數器中標記每個金鑰。
- 數值未變動的帳本不會重新寫入，因此較短的期間也可能清除目前視窗的帳本。下一次讀取會以目前數值開啟新的帳本。
- 重設不會觸及 Redis 配額儲存區。在該儲存區中，帳本會隨其視窗結束，或在最後一次寫入後 60 天過期。
- 當提供者不傳送重設時間時，如果某個視窗在兩次讀取之間重設，並重新填充至高於舊數值的程度，看起來就會像是數值升高。帳本會保留舊的基準值和標記。
- 讀取值會以本機時鐘記錄日期。當本機時鐘超前提供者的時鐘，或來源回報的重設時間稍微偏早時，帳本可能會提前相應的時間轉換。
- 該短時間內的增長會依其中路由的 token 數量分攤。下一個視窗的首次讀取會修正這項分攤。當已轉換的帳本沒有重設時間時，該修正需要一個比上次套用的讀取值至少新 2 分鐘、且數值較低的讀取值。
- 共用 Redis 儲存區的執行個體會使用各自的時鐘為讀取值記錄日期，因此請保持這些時鐘同步。時鐘落後的執行個體所取得的讀取值會顯得較舊，並遭到忽略。
- 在儲存的重設時間過後，若沒有收到可用的讀取值，則在讀取值恢復前，不會強制執行每個金鑰的百分比分配和百分比上限。若沒有重設時間，則會從上次使帳本變動的讀取值起算 15 分鐘後開始。
- 在 Redis 儲存區中，閒置 60 天的帳本可能會在寫入者檢查與寫入之間過期。此時帳本會以高於 1 的修訂版本重新建立，這是有效狀態。

## 方案解析器

實作於 `src/lib/quota/planResolver.ts`。

優先順序（由高至低）：

1. **手動 DB 覆寫** — `provider_plans` 資料表，依各個 `connectionId` 設定。
2. **已知目錄** — `src/lib/quota/planRegistry.ts`（僅資料）。
3. **空白方案** — 無維度，需要手動設定。

### 已知目錄

| 提供者                | 維度                                                          |
| --------------------- | ------------------------------------------------------------- |
| `codex`               | `percent/5h/100`, `percent/weekly/100`                        |
| `glm`                 | `tokens/5h`（limit=0，未知）、`tokens/weekly`                 |
| `minimax`             | `tokens/5h`, `tokens/weekly`                                  |
| `bailian`             | `percent/5h/100`, `percent/weekly/100`, `percent/monthly/100` |
| `kimi`                | `requests/hourly/1500`                                        |
| `alibaba`             | `requests/monthly/90000`                                      |
| `openai`, `anthropic` | 無預設值 — 需要手動設定                                       |

---

## 管線整合

### PRE hook (`open-sse/handlers/chatCore.ts`)

在上游執行器之前、驗證與原則檢查之後執行：

```
resolveComboTargets / handleSingleModel
  → enforceQuotaShare(apiKeyId, connectionId, provider, estimatedCost)
      → getQuotaStore().peek() per dimension
      → fairShare.decideFairShare()
      → if block → return 429 (buildErrorBody, Hard Rule #12)
      → if allow + deprioritize → set quotaSoftPenalty=true on candidate
  → executor.execute()
```

**失效開放（Fail-open）**：如果 `enforceQuotaShare` 擲出例外，要求會在
`pino.warn` 記錄下繼續放行。這可避免配額引擎錯誤阻擋所有流量。

**容量恢復時。** 無論哪種借用模式，在金鑰的份額或池的上限遭拒時，結尾都會使用以下兩種句子之一：

- `percent` 視窗：`. The <window> window resets at <time>.` 時間是提供者回報的重設時間。
- 可計數單位：`. Enough <window> usage is expected to clear by <time>.` 時間是滑動視窗所推算的上限，前提是金鑰不再發送其他要求。

`<time>` 是 UTC 中的 ISO 8601 時刻。拒絕回應接著會帶有 `Retry-After`：距離該時刻的完整秒數再加一。等待該時間的用戶端，最多會在該時刻後一秒重試。當時刻未知時，拒絕回應既不會包含該句子，也不會包含標頭。絕對上限拒絕同樣不會包含這兩者。公開程式碼維持為 `quota_share_blocked`。

份額拒絕不會觸及共用連線。它不會設定冷卻時間、模型鎖定或提供者斷路器失敗狀態，池中的其他金鑰仍會繼續提供服務。當組合中的所有目標都因金鑰的份額而拒絕時，組合會立即回應 429，不會等待。其回應會透過 `Retry-After` 帶有提示。嵌入路徑會以相同句子結束其拒絕回應，但不會傳送 `Retry-After`。

### POST hook（記錄消耗）

成功回應後：

```
executor returns success
  → spendRecorder.recordConsumption(apiKeyId, connectionId, provider, actualCost)
      → getQuotaStore().consume() per dimension
      → fail-open: errors logged as pino.warn, never propagated to client
```

**偏移注意事項**：如果回應後 `consume` 失敗，滾動計數器會低估用量。
來自提供者的飽和度訊號（例如 `anthropic-ratelimit-unified-5h-utilization`）
會在下一個要求中修正全域估算值。

### 組合軟性懲罰（`open-sse/services/combo.ts`）

當 `decision.deprioritize === true` 時：

```ts
if (candidate.quotaSoftPenalty) {
  score *= QUOTA_SOFT_DEPRIORITIZE_FACTOR; // 預設為 0.7
}
```

此懲罰會在所有其他評分因素之後套用。它會降低自動組合選取飽和金鑰的機率，但不會硬性封鎖該金鑰。

## UI 導覽

### `/dashboard/costs/quota-share` — 主要集區頁面

元件（全部位於 `src/app/(dashboard)/dashboard/costs/quota-share/`）：

| 元件                   | 用途                                                   |
| ---------------------- | ------------------------------------------------------ |
| `QuotaConceptCard`     | 向新使用者說明配額共用的介紹卡片                       |
| `CreatePoolModal`      | 建立新的配額集區（連線 + 名稱 + 初始分配）             |
| `PoolCard`             | 每個集區的摘要：名稱、連線、分配數量                   |
| `DimensionBar`         | 每個維度的堆疊長條圖：各金鑰的分配比例 + 全域使用量    |
| `AllocationTable`      | 顯示已消耗量、公平分配量、缺額/盈餘及借用旗標的表格    |
| `BurnRateChart`        | EMA 消耗率折線圖（透過 `dynamic()` 延遲載入 Recharts） |
| `EditAllocationsModal` | 編輯集區的分配權重、上限及原則                         |
| `BorrowModeField`      | 精靈中的借用模式選擇器（`saturation` 或 `consent`）    |
| `LendingBadge`         | 僅在 `consent` 集區中，顯示於出借金鑰上的唯讀徽章      |

出借徽章會顯示百分比；若已設定期限，則會以 UTC 顯示期限並標示時區。
它會在使用量快照的時間點判斷期限。已過期或無法讀取的期限會顯示為
`lending expired`。

頁面 hooks：

- `usePools` — 每 30 秒擷取一次 `GET /api/quota/pools`。
- `usePoolUsage` — 按需擷取 `GET /api/quota/pools/[id]/usage`。
- `useLocalStoragePoolMigration` — 在掛載時執行一次，遷移舊版 LS 資料。

集區精靈的金鑰步驟包含一個 `Show usage by member to key holders` 方塊。它會設定
集區的 `memberBreakdown` 選項（請參閱[成員使用量](#member-usage)）。下方的精靈會警告：
知道某個金鑰使用量的人，可以將長條圖與該金鑰配對。勾選方塊後，若該步驟列出的金鑰少於三個
或多於 20 個，精靈會顯示此警告，因為此時長條圖會保持隱藏。它會計算該步驟中的金鑰數量，
但無法判斷其中哪些金鑰可以發出請求。

### `/dashboard/costs/quota-share/plans` — 提供者方案設定

- `ProviderPlanConfigClient.tsx`：下拉式選單，用於選取提供者、檢視解析後的
  方案（從目錄自動取得或手動覆寫），以及編輯維度。
- 變更會寫入 `PUT /api/quota/plans/[connectionId]`。
- 刪除後會還原為目錄方案或空方案。

## 自助式配額 API（選擇啟用）

`GET /api/v1/me/quota/{provider}`（也在 `/v1/me/quota/{provider}` 提供）可讓 API 金鑰持有人使用自己的金鑰讀取共享訂閱中屬於自己的額度，以及阻擋其使用的原因。此路由是 `src/server/selfService/quotaHandler.ts` 的精簡外層；檢視由 `src/lib/quota/selfView.ts` 建立，其回應契約為 `src/shared/schemas/selfQuota.ts`（`docs/openapi.yaml` 中的 `SelfQuotaView`）。

### 啟用與驗證

- 功能旗標 `QUOTA_SELF_PANEL` 的預設值為 `false`。停用時，到達此路由的請求會取得 404。設定 `REQUIRE_API_KEY=true` 時，無論旗標狀態為何，客戶端 API 政策都會在路由執行前拒絕缺少或無效的金鑰，並回傳 401。沒有金鑰但具有已登入儀表板工作階段的請求會通過該政策，並取得此路由本身的回應。此旗標的解析方式與其他旗標相同（儀表板或 REST 覆寫，接著是相同名稱的環境變數）；請參閱 [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md)。
- 每個集區的顯示名稱與每個排程的標籤，都會依管理員撰寫的原文傳回給其金鑰持有人。啟用旗標前，請確認這些內容適合讓這些金鑰持有人閱讀。
- 金鑰只會從標頭讀取：`Authorization: Bearer <key>` 或 `x-api-key: <key>`。兩者皆傳送時，會使用第一個驗證成功的金鑰。查詢字串或 Cookie 中的金鑰會被忽略。伺服器的環境金鑰會被拒絕（401）。
- 金鑰需要 `self:usage` 範圍（沒有此範圍時回傳 403）。
- provider 區段會先經過修剪、轉為小寫，並依 `^[a-z0-9][a-z0-9._-]{0,63}$` 檢查（否則回傳 400），接著透過 provider 登錄表解析，因此像 `cc` 這樣的別名會讀取 `claude` 集區。`claude` 與 `anthropic` 會讀取相同的集區。

### 各種可見性顯示的內容

| 可見性   | 需要                                                                                  | 欄位                                                                                                                                                                                                                                   |
| -------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 自有分額 | `self:usage`                                                                          | `pools[]`（ref、名稱、provider、政策、權重、上限）、`dimensions[].yourShare`、包含 `yourShare` 的 `accounts[]`（在沒有 `attributed` 與 `external` 的 `percent` 視窗上）、`blocks`、`availableModels`、`expiresAt`、`apiBaseUrl`        |
| 帳戶層級 | `self:usage` + `self:account-quota`，且 provider 位於金鑰的 `sharedQuotaProviders` 中 | 新增 `dimensions[].total`、`accounts[].dimensions[].account` 與 `accounts[].modelWindows`、`percent` 視窗的 `yourShare` 上的 `attributed` 與 `external`，以及已啟用成員使用量的集區上的 `members`（請參閱[成員使用量](#member-usage)） |

- `sharedQuotaProviders` 是每個金鑰的設定（`PUT /api/keys/[id]/self-service`）：`null`（預設值）表示金鑰可觸及的每個 provider；`[]` 表示沒有任何 provider。每個集區的 `accountVisible` 會指出套用於該集區的可見性。
- 只有金鑰可使用其連線的帳戶，才會顯示帳戶列與模型視窗。當金鑰具有允許連線清單時，清單外的帳戶仍會保留其 `Account N` 項目，但不包含 `account` 或 `modelWindows`。空清單表示不受限制，與 `/v1/me/status` 相同。集區總量（`dimensions[].total`）不受該清單影響。
- 僅有 `self:usage` 時顯示的兩個數值，來自其他金鑰的使用量。排程預算的 `exhausted` 反映該排程下所有金鑰的消耗量。在權重全部為零的集區中，金鑰的 `weight` 為 `100 / number of members`。這兩者都是實際套用於該金鑰的執行強制結果。
- 集區只能由 `ref` 識別；這是一個繫結至呼叫金鑰的不透明值。其顯示名稱（`name`）會依管理員撰寫的原文包含在內。`ref` 是使用伺服器的 API 金鑰密鑰（`API_KEY_SECRET`）從金鑰與集區衍生而來。用戶端不得持久化儲存它：該密鑰輪替時，`ref` 會變更。
- 帳戶會依集區順序列為 `Account 1`、`Account 2`、……。不會傳回集區 ID、連線 ID、帳戶電子郵件或帳戶名稱；回應也會經過契約結構描述，捨棄其中未定義的任何欄位。
- 可計數單位（`requests`、`tokens`、`usd`）會以配額閘門強制執行的集區桶形式回報：`limit` = 計畫上限 × 集區中的帳戶數、`fairShare` = 權重 / 100 × `limit`（所有權重皆為 0 時均分）、`consumed` = 金鑰在配額儲存區中的自有計數器、`remaining` = `fairShare` − `consumed`，最低為 0。
- `blocks.schedules` 會列出金鑰的排程視窗（`open`/`closed`、`blackout` 或 `outside-window`、`retryAfterSeconds`、保留量下限，以及視窗的預算是否已用盡）；`blocks.modelCaps` 會列出其每個模型的每小時上限與消耗量。
- 不屬於該 provider 任何集區的金鑰會取得 `pools: []` 的 200 回應；`availableModels`（金鑰在 `/v1/models` 中可見的 `qtSd/` ID）、`expiresAt` 與 `apiBaseUrl` 仍會填入。
- `apiBaseUrl` 的來源依序為 `OMNIROUTE_PUBLIC_API_BASE_URL`、`OMNIROUTE_PUBLIC_BASE_URL`，否則為 `null`。它絕不會是請求本身的 origin。

### `status` 與 `reason`

| `status`      | 意義                                                                                                                                                                                                                                |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ok`          | 目前的讀值。                                                                                                                                                                                                                        |
| `stale`       | 標記為過期的快取帳戶讀值，或自讀取後其重設時間已過的讀值。數字會保留。當一個模型視窗的重設時間已過時，整個 `modelWindows` 群組會標記為 `stale`。對於 `percent` 視窗中金鑰本身的佔比：讀取帳簿時，閘道的快取中沒有帳戶讀值可供確認。 |
| `unavailable` | 沒有讀值；數字為 `null`，絕不會是 `0`。`reason` 會說明原因。                                                                                                                                                                        |

| `reason`                          | 時機                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| `store_unavailable`               | 無法讀取配額儲存區，或其無法讀取歸屬帳簿。                                               |
| `percent_attribution_unavailable` | `percent` 視窗中金鑰本身的佔比：該帳戶和視窗尚不存在歸屬帳簿，或帳簿未列出該金鑰。       |
| `percent_window_ended`            | `percent` 視窗中金鑰本身的佔比：帳簿所屬的方案視窗已結束。                               |
| `account_not_used_by_key`         | `percent` 視窗中金鑰本身的佔比：帳戶的連線不在金鑰允許的連線範圍內。系統不會讀取其帳簿。 |
| `window_not_reported`             | 提供者限制快取中沒有該方案視窗的讀值。                                                   |
| `connection_lookup_failed`        | 無法讀取帳戶的連線。                                                                     |
| `not_supported`                   | OmniRoute 無法讀取該帳戶提供者的使用量限制。                                             |
| `fetch_failed`                    | 沒有可用的快取讀值，且提供者限制的重新整理失敗。                                         |
| `not_available`                   | 讀值不包含任何使用量視窗，或帳戶完全沒有讀值。                                           |

當無法讀取配額儲存區時，`blocks` 的儲存區支援欄位（排程預算的
`exhausted`、模型上限的 `consumed` 和 `reached`）也會是 `null`。

### 借用同意

`PATCH /api/v1/me/quota/{provider}` 記錄呼叫金鑰對某個集區本身的同意。它使用
`GET` 的旗標、標頭和提供者規則。`self:usage` 範圍授權此項寫入，儘管其名稱看起來像唯讀範圍。

```json
{
  "pool": "qpr_0123456789abcdef0123456789abcdef",
  "lendingPercent": 30,
  "lendingUntil": 1893456000000
}
```

- `pool` 是 `GET` 對該集區返回的 `ref`。
- `lendingPercent` 是介於 0 到 100 的整數。值為 0 會清除同意及其期限。
  在任一模式中，`lendingPercent` 為 0 的本文都會被接受。
- `lendingUntil` 為選用欄位：以 epoch 毫秒表示，或使用 `null` 表示沒有期限。它必須是未來的時間，且最多為 8640000000000000。小於 100000000000 的值會被視為秒，並遭拒絕。
- 任何其他欄位都會遭拒絕。超過 4096 位元組的本文會遭拒絕。讀取會在該大小處停止，因此較長的本文不會被完整保留。

檢查會依照此表格的順序執行。每次拒絕都會使用包含固定訊息的標準錯誤本文。這些檢查中的任一項拒絕都不會寫入任何內容。

| Status | Message                                                                                            | When                                                     |
| ------ | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 404    | `Not found`                                                                                        | `QUOTA_SELF_PANEL` 旗標已關閉。                          |
| 401    | `Valid API key required`                                                                           | 金鑰遺失或無效，或是伺服器的環境金鑰。                   |
| 403    | `API key lacks the self:usage scope`                                                               | 金鑰缺少 `self:usage`。                                  |
| 400    | `Invalid provider`                                                                                 | provider 區段無效。                                      |
| 429    | `Too many lending changes. Retry later.`                                                           | 金鑰已超過其限制。回應包含 `Retry-After`。               |
| 400    | `Body must be { pool, lendingPercent, lendingUntil }. lendingPercent is an integer from 0 to 100.` | body 不是 JSON、過長，或不符合結構描述。                 |
| 400    | `lendingUntil must be a Unix time in milliseconds`                                                 | 截止時間被解讀為秒。                                     |
| 400    | `lendingUntil must be in the future`                                                               | 截止時間早於或等於請求時間。                             |
| 404    | `Pool not found`                                                                                   | `ref` 未指向此金鑰在此 provider 中的任何集區。           |
| 403    | `Lending is not enabled for this pool`                                                             | 集區處於 `saturation` 模式，且 `lendingPercent` 大於 0。 |
| 500    | `Failed to build quota view`                                                                       | 任何其他失敗。其原因會記錄在伺服器上。                   |

每個金鑰在 60 秒內的限制為 20 個請求。每個通過 provider 檢查的請求都會計入，即使之後遭到拒絕，或請求未造成任何變更。它有自己的計數器，與金鑰的請求速率限制分開。

變更已儲存同意狀態的請求會寫入一筆 `quota.pool.lending.updated` 稽核記錄。該記錄會以舊值和新值標示金鑰。相同的 body 傳送兩次時只會寫入一次，也只會稽核一次。回應為 200，並包含寫入後建立的完整 `GET` 檢視。

`GET` 檢視會如下回報借用狀態：

- 每個集區都包含 `borrowMode`（`saturation` 或 `consent`），以及該金鑰自身的 `lendingPercent` 和 `lendingUntil`。
- `lendingActive` 僅在 `consent` 集區中、百分比大於 0 且截止時間尚未到達時為 `true`。
- 在 `consent` 集區中，每個可計數的 `dimensions[].yourShare` 都會包含 `borrowAvailable`。這是該金鑰目前可在自身配額之外使用的額度，由其他金鑰借出。
- `borrowAvailable` 使用閘道的公式。它會讀取每個其他金鑰，即使該金鑰尚未超過自身配額。對於 `hard` 金鑰，每個其他金鑰和可計數維度會額外讀取一次，且以平行方式進行。
- 對於 `soft` 或 `burst` 金鑰，`borrowAvailable` 為 `null`；讀取失敗時也為 `null`。
- `borrowAvailable` 是所有其他金鑰合計的一個數值。在只有兩個金鑰的集區中，它就是另一個金鑰自身的數值。
- `borrowAvailable` 尚不會在 `percent` 視窗或 `accounts[]` 中回報。
- 在 `saturation` 集區中，檢視會回報已儲存的同意狀態，`lendingActive: false`，且不包含 `borrowAvailable`。

### 錯誤

此路由的每個回應，無論成功或錯誤，都會攜帶 `Cache-Control: no-store`。在路由執行前發生的拒絕不會攜帶此標頭，例如用戶端 API 政策的 401 或 IP 篩選器的 403。此路由的錯誤會使用標準錯誤 body，並附帶固定訊息：400（無效的 provider）、401（遺失或無效的金鑰）、403（缺少 `self:usage`）、404（旗標已關閉）和 500（`Failed to build quota view`）。500 涵蓋請求抵達路由後發生的任何失敗，包括金鑰查詢本身；其原因會記錄在伺服器上，且絕不會回傳。
`PATCH` 的錯誤列於 [借用同意](#lending-consent)。

### 限制ablytyped

- `remaining` 是金鑰公平配額中尚未使用的部分。這不是保證。只要池中仍有空間，金鑰仍可能獲得超出此配額的服務。當池的總量達到 `limit` 後，池中的每個金鑰都會被拒絕，不論其自身的 `remaining` 為何；而沒有 `self:account-quota` 的金鑰無法看到該總量。
- `remaining` 不會將配置的絕對 `cap` 納入考量。當金鑰在以 `cap` 單位計算的視窗中，其自身消耗量達到上限值時，執行機制便會拒絕該金鑰。
- 帳戶層級的限制條來自 provider-limits 快取，可能比執行決策延遲幾分鐘。若讀值的重設時間已過，則會回報為 `stale`。
- 只有具有方案視窗對應的提供者才會回報每個模型的視窗（`modelWindows`）：目前為 Claude 和 Codex。對於其他提供者，當顯示帳戶資料時仍會提供 `modelWindows`，但其中的 `windows` 清單為空。
- 金鑰在 `percent` 視窗中自身所占的配額是估計值。它來自歸因記錄，並受上述「百分比維度：每金鑰歸因」中列出的所有限制影響。
- `consumed` 是執行機制用來與公平配額比較的數值，且恰好等於 `attributed` 加上 `external`。`attributed` 是記錄針對金鑰所路由的權杖分配給該金鑰的部分。`external` 是帳戶使用量中由該金鑰承擔、但池中的金鑰無法核算的部分。
- 只有當池的 `accountVisible` 為 true 時，才會傳送這兩個部分：也就是金鑰具有 `self:account-quota`，且提供者位於其 `sharedQuotaProviders` 中。沒有該權限的金鑰只會取得 `consumed`，以及相同的 `status` 和 `reason`。
- 取得這兩個部分及其自身權重後，持有者可以計算出池外產生、但計入池中金鑰的使用量。具有帳戶範圍的持有者已經可以看到帳戶總量。
- 在該視窗中沒有路由任何內容的金鑰，仍可從 `consumed` 讀取其外部負擔，因為此時其歸因部分為 0。
- 例如，記錄從 0 開始，金鑰 A 和 B 的權重各為 50。金鑰 A 路由 900,000 個權杖，而金鑰 B 路由 100,000 個權杖。接著帳戶達到上限 100 的 60%。此時金鑰 A 的 `attributed` 為 54，金鑰 B 的為 6，而兩者的 `external` 都為 0。
- 此檢視會讀取記錄，但絕不寫入其狀態。它不會開啟記錄，也絕不會向提供者請求讀值。使用 Redis 儲存區時，讀取會在背景中移除已被取代的修訂欄位，就如閘道的讀取操作一樣。
- 只有當閘道的快取保存著帳戶讀值時，配額才會是 `ok`。沒有讀值時會是 `stale`，因此在近期沒有請求的池中，它會顯示為可能已過時。
- 在請求經過池之前，配額都不可用。該請求會開啟記錄，而帳戶在該時刻的數值會計入池外產生的使用量。
- 在包含多個帳戶的池中，每個帳戶項目都會使用該帳戶自己的記錄及單一帳戶的限制。執行機制會依帳戶數量同時縮放兩側，因此比例相同。
- 每個模型的視窗不會攜帶金鑰配額。記錄不會保存每個模型的資料。
- 排程的保留底線不會由此檢視評估：排程可能顯示為 `open`，但請求仍可能因 `schedule-reserve` 而被拒絕。
- 當同一金鑰的兩個池共用連線時，執行機制會套用其中一個，而此檢視會列出兩者。
- 對失敗的金鑰嘗試沒有依位址設定的限制：位於反向代理後方的呼叫者可能共用同一個位址（這取決於是否信任轉送的用戶端位址），因此鎖定可能會拒絕所有金鑰持有者存取該路由。若 `REQUIRE_API_KEY=true`，無效金鑰會在路由執行前由用戶端 API 政策拒絕，回傳該政策的 401 內容，而不是此路由的內容。

### 成員使用量

管理員可以讓金鑰持有者查看某個視窗的使用量如何分配於池的成員之間。此選項為池的 `memberBreakdown`，預設為關閉。它可在池精靈中設定，或使用
`PATCH /api/quota/pools/{id}` 設定。`GET /api/quota/pools` 和 `GET /api/quota/pools/{id}` 會回報此設定。

只有在以下所有條件都成立時，檢視的某個維度才會攜帶 `members`：

- 池的選項已開啟
- 池最多有 20 個已分配的金鑰，且其中至少有三個可以發出請求：處於啟用狀態、未撤銷、未封鎖且未超過到期時間
- 池的 `accountVisible` 為 true：金鑰具有 `self:account-quota`，且提供者位於其 `sharedQuotaProviders` 中
- 對於 `percent` 視窗，帳戶的連線是金鑰可以使用的連線
- 已讀取該金鑰在該視窗中的自身配額：其 `status` 不是 `unavailable`

否則不會提供 `members`。它絕不會是空清單。

- 每個切片都是 `{ slot, consumed, isYou }`。回應結構描述會拒絕切片上的任何其他屬性，以及超過 20 個切片的清單。切片會依 slot 順序列出。
- 每個已配置的金鑰各有一個切片，包括已無法發出請求的金鑰。沒有使用量的成員會顯示實際的零值。
- Slot 1 永遠是提出請求的金鑰，且 `isYou` 為 true。其他 slot 編號是具金鑰雜湊的排名。雜湊使用 `API_KEY_SECRET` 作為金鑰，涵蓋池、提出請求的金鑰與成員。
- 因此，不同持有者之間的數字不會對應。對同一位持有者而言，數字在不同造訪之間會保持不變。當金鑰加入或離開池，或該祕密值輪替時，數字可能會變更。
- 在可計數視窗中，切片是成員在配額儲存區中的計數器，也就是其自身的 `consumed` 所使用的相同計數器。
- 在 `percent` 視窗中，切片是成員的 `attributed` 部分，取自與金鑰自身分攤額相同的帳冊。池外產生的使用量永遠不會拆分到切片中。該筆費用會依權重拆分，因此承擔該費用的切片會顯示權重。
- 每個檢視會並行讀取每個其他成員及每個可計數視窗各一個值。在 `percent` 視窗中，切片不會增加分攤額本身帳冊讀取以外的讀取操作。當某個值無法讀取時，該視窗不會有 `members`，而金鑰自身的分攤額會保留。
- 每個池只會讀取一次選項與可用金鑰數量，且只有可能查看帳戶資料的金鑰才會執行此操作。若選項或可用金鑰數量的讀取失敗，該池的長條圖會關閉。伺服器會記錄警告，並繼續建構檢視的其餘部分。

長條圖不包含名稱或 ID，但仍會讓金鑰持有者得知其他成員的資訊：

- 持有者仍可依數值比對切片。
- 穩定的編號可讓持有者隨時間追蹤某個成員。
- 切片數量會顯示池中配置了多少個金鑰。
- 在包含三個金鑰的池中，知道其中一個金鑰使用量的人，可以推算出最後一個金鑰的使用量。
- 當池中的可用金鑰少於三個時，長條圖會消失。較早取得的檢視仍會顯示每個成員的使用量。
- 在可計數視窗中，池總量減去切片後，可能會顯示已不再配置之金鑰的使用量。
- 如果某個成員在一個帳戶上顯示為零，但在另一個帳戶上有使用量，便可能看出哪個成員使用哪個帳戶。
- 在採用 `hard` 原則的可計數池中，若某個切片停止增長並停在成員的公平分攤額，便可暗示該成員的權重。

### 使用量序列 (`GET /api/v1/me/usage`)

`GET /api/v1/me/usage?range=<range>`（也由 `/v1/me/usage` 提供）會傳回提出請求之金鑰自身請求的使用量與成本：總計、每個 UTC 日期一筆的項目、每日與模型的使用量，以及每個模型與提供者的使用量。它與上述配額路由共用旗標、驗證規則、`self:usage` 範圍、`Cache-Control: no-store` 與錯誤行為。系統會先檢查金鑰，再檢查 `range`。錯誤狀態為 400（`Invalid range`）、401、403、404 及 500（`Failed to build usage`）。

- `range` 可以是 `1d`、`7d`、`30d`（預設值）或 `90d`。任何其他值、空值或重複參數都會產生 400。範圍上限為 `90d`，以限制呼叫成本。檢視只會讀取原始使用量歷程記錄，絕不讀取每日摘要，因為摘要不包含金鑰。
- 系統會依提出請求之金鑰的 ID 選取資料列。絕不會比對金鑰名稱欄位，而未記錄金鑰 ID 的資料列也永遠不會計入。
- 建立序列時，會對視窗內該金鑰的資料列執行五個分組查詢。建立的序列會依金鑰與範圍重複使用 60 秒，而重複使用的呼叫不會執行任何查詢。其 `generatedAt` 會提供序列的建立時間。
- 視窗會在建立序列時結束。之後記錄的資料列（例如因時鐘偏差而產生的資料列）不會計入。
- `coverage.retentionDays` 是操作員設定的原始使用量歷程保留設定（資料庫設定中的 `retention.usageHistory`）。當要求的範圍長於該設定時，`coverage.truncatedByRetention` 會是 true。它只會比較這兩個數字，不會檢查實際是否缺少資料列。
- Provider 會依金鑰自身請求的記錄值傳回。Model 是記錄名稱最後一個 `/` 之後的部分，資料列會依此分組。若組合請求的每個目標都遭拒，系統會將路由標籤（組合名稱、`auto` 或 `combo`）記錄為 provider，並使用用戶端傳送的模型字串。其他遭拒的請求（例如因開啟的斷路器、模型冷卻時間或配額暫停而略過的請求）則會保留目標 provider 與 model。
- 除了數量與成本之外，回應還包含平均延遲、成功率，以及第一個與最後一個請求的時間。
- `byModel` 會列出請求數最多的 50 個 provider 與 model 配對。若配對數量更多，其項目加總不會等於 `summary`，而 `summary.uniqueModels` 會計算每種記錄下來的模型拼寫。此時 `byModelTruncated` 為 true，而配對分列於截斷界線兩側的模型會顯示部分總計。
- 回應會報告兩種成本。`costUsd` 是帳單成本，如使用量分析所顯示。採固定費率訂閱的提供者（例如 Claude Code 方案）在此會計為 $0。`listPriceUsd` 是以牌價計算的相同使用量成本，其中包含訂閱方案。若請求所使用的模型沒有價格資料列，系統會計入其儲存的成本：提供者回報的成本，或在記錄請求時計算出的成本。只有在兩者皆不存在時才會計為 0，且不會加上任何標記，因此總計可能是不完整的。
- 回應契約位於 `src/shared/schemas/selfUsage.ts`（`docs/openapi.yaml` 中的 `SelfUsageSeries`）。

### 自助服務頁面

啟用 `QUOTA_SELF_PANEL` 後，`/quota/{provider}` 是公開頁面。持有金鑰的使用者可在其中輸入 API 金鑰，查看該金鑰在此 provider 的配額池。每個配額池會針對每個配額池視窗顯示一張卡片，其中包含所有人的配額池使用量，以及該金鑰本身所占的份額。配額池中的每個帳戶都有自己的卡片，其中包含該帳戶的使用量，以及該金鑰所占的份額。只有當金鑰有權查看帳戶資料時，才會顯示帳戶的使用量。頁面也會列出每個帳戶的各模型限制，以及該金鑰本身的使用量。如果排程目前阻擋了該金鑰，頁面會顯示通知。卡片會列出該金鑰的每個各模型上限及其使用量，並標記已達上限的項目。`{provider}` 可以是 provider ID 或其別名（`/quota/claude`、`/quota/cc`）。未知的 provider，以及旗標關閉時所有 `/quota/*` 路徑，都會回應 404。自訂的 OpenAI 或 Anthropic 相容節點上的配額池沒有頁面，但 API 仍會對其回應。

此頁面沒有工作階段。金鑰只會放在
`GET /api/v1/me/quota/{provider}`、`PATCH /api/v1/me/quota/{provider}` 和 `GET /api/v1/me/usage` 的 `Authorization` 標頭中，絕不會放在 URL 中。伺服器接受的金鑰會保存在該分頁的 `sessionStorage` 中。啟用「在此裝置上記住」後，金鑰會改存於 `localStorage`；「忘記金鑰」則會將其從兩者中移除。伺服器拒絕的金鑰會從儲存空間中移除。

處於 `consent` 模式的配額池會顯示借用卡片。金鑰持有者可在其中設定要借出的金鑰閒置份額，範圍為 0 到 100 的整數百分比。持有者也可選擇同意持續時間：直到關閉、1 小時、8 小時、24 小時、7 天或 30 天。持續時間從儲存的那一刻開始計算。在期限生效期間，持有者可以繼續保留該期限。如果在按下儲存前期限已過，卡片不會傳送任何內容，並會要求重新選擇。設定為 0% 時不會傳送期限。卡片會顯示已儲存的期限，並標明其時區。期限已過的同意會顯示為已結束。

對於 `hard` 金鑰，卡片也會依每個配額池視窗列出其他金鑰目前借給該金鑰的份額。每一列會將所有其他金鑰合併為一個數值。在只有兩把金鑰的配額池中，該數值就是另一把金鑰本身的數值。檢視結果未回報的數值會顯示為不可用，而不是 0。對於 `soft` 或 `burst` 金鑰，卡片會表示不適用任何數值。

處於 `saturation` 模式且金鑰儲存的百分比高於 0 的配額池，只會顯示提領操作。卡片會表示儲存的百分比在此處沒有作用。「提領」按鈕會傳送 0，且不帶期限。處於 `saturation` 模式且儲存值為 0 的配額池不會顯示借用卡片。儲存後，如果回傳的檢視結果不再需要某張卡片，該卡片會保留及其訊息，直到頁面的檢視再次變更為止。

在持有者按下「儲存」或「提領」之前，不會儲存任何內容。每次按下按鈕都會傳送一個
`PATCH /api/v1/me/quota/{provider}` 請求；當第一個請求仍在處理中時，第二次按下不會傳送任何內容。本文體會帶有檢視結果中的不透明 `ref`、百分比和期限。回應內容是重建後的配額檢視，頁面會直接顯示該結果，不會再次讀取。當兩次儲存作業重疊時，頁面會在最後一個回應後讀取一次配額。頁面不會將同意內容保存在瀏覽器儲存空間中。

遭拒的變更會根據 HTTP 狀態，以卡片上的文字說明。頁面不會讀取錯誤主體。401 表示金鑰未被接受，並重新載入配額。403 表示配額池不接受借用變更，404 表示配額池已不存在。兩者都會提供重新載入配額的按鈕。400 或其他 4xx 回應會要求持有者檢查百分比和期限。429 會要求持有者稍候；如果回應提供 `Retry-After` 的秒數，也會一併顯示。5xx 回應、408 或網路失敗會表示變更可能未儲存，並保留已輸入的值。超出合約定義的回應會重新載入配額。儲存失敗不會自行移除金鑰。
遭拒後重新載入時，頁面會像處理任何遭拒的讀取一樣移除金鑰。

金鑰接受後，頁面也會顯示包含三個分頁的「設定您的工具」卡片。「Claude
Code」提供 `~/.claude/settings.json` 的 `env` 區塊。「Shell」提供相同的變數，但以
`export` 行呈現。「Claude Desktop」提供其第三方推論視窗所需的值。模型是該金鑰可在此 provider 呼叫的配額份額模型。如果金鑰未提供此類清單，該區塊會改為啟用 gateway 模型探索。Gateway 位址是伺服器回報的公開 API origin（`OMNIROUTE_PUBLIC_API_BASE_URL`，接著是 `OMNIROUTE_PUBLIC_BASE_URL`）。兩者皆未設定時，卡片會顯示預留位置，並告知持有者詢問管理員。金鑰會顯示為預留位置。「包含我的金鑰」會將完整金鑰放入畫面上的文字，以及複製按鈕所複製的內容中。這會持續到清除核取方塊、忘記或替換金鑰，或離開頁面為止。卡片不會傳送請求，也不提供檔案下載。

API 標記為 `stale` 的讀取結果會顯示為可能已過時。標記為
`unavailable` 的讀取結果會顯示其原因，絕不會顯示為 0。

在百分比方案中，只要 API 回報該數值，頁面就會繪製該金鑰本身的份額。頁面會說明這個數值是估算值，並列出其兩個組成部分。各模型限制只會顯示帳戶的限制。

當視窗包含 `members` 時，其卡片也會顯示一個列，每位成員各有一個區段，並依插槽順序排列。要求中的金鑰所屬區段會使用強調色。其他區段會循環使用主題的圖表色彩。文字圖例會列出每個區段及其數值，因此不會依賴色彩。區段會標示為 `You` 或 `Member N`，其中 N 是插槽編號。

### 此頁面的專用連接埠

`QUOTA_PANEL_PORT` 會開啟第二個監聽器，且只提供自助服務頁面。除非設定此變數，否則功能會關閉。`QUOTA_PANEL_HOST` 是繫結位址，預設為 `127.0.0.1`。

監聽器會將以下路徑轉送至主要連接埠，其他所有路徑則回應 404：

| Path                                                                     | 提供內容                     |
| ------------------------------------------------------------------------ | ---------------------------- |
| `/quota/{provider}`                                                      | 頁面                         |
| `/api/v1/me/quota/{provider}`, `/v1/me/quota/{provider}`                 | 頁面讀取的配額檢視           |
| `/api/v1/me/usage`, `/v1/me/usage`                                       | 頁面讀取的使用量序列         |
| `/_next/static/`                                                         | 建置版本的指令碼、樣式和字型 |
| `/favicon.ico`、`/favicon.svg`、`/icon-512.png`、`/apple-touch-icon.png` | 圖示                         |

`GET` 和 `HEAD` 會在不帶主體的情況下轉送。還有一個帶有主體的要求也會轉送：頁面傳送的配額檢視路徑 `PATCH`，用於儲存借用選擇。其他任何方法都會回應 404，但 `CONNECT` 要求除外；其連線會在沒有回應的情況下關閉。其他任何宣告帶有主體的要求都會回應 404，且其連線會關閉。升級要求會被拒絕，且其連線會關閉。包含點號區段或片段標記的路徑會被拒絕，與 API 連接埠相同。要求目標包含可列印 ASCII 以外字元時也會被拒絕。目標中的原始控制字元會由 HTTP 剖析器在此連接埠自行檢查之前回應 400。框架保留供自身使用的要求標頭不會被轉送：名稱以 `x-middleware-`、`x-invoke-`、`x-nextjs-`、`x-now-` 或 `x-next-` 開頭的標頭，以及名稱為 `x-matched-path` 和 `next-resume` 的標頭。要求會在移除這些標頭後轉送。無法透過此連接埠存取儀表板、登入頁面、管理 API 和推論路由。

`PATCH` 必須攜帶 `Content-Type: application/json`，且不得包含參數，或只能包含 `charset=utf-8`。必須攜帶一個介於 1 到 4096 之間、以純數字表示的 `Content-Length`，且不得包含 `Transfer-Encoding`。違反其中任何規則的 `PATCH` 都會回應 404。某些格式錯誤的長度（例如帶正負號或重複的長度）會由 HTTP 剖析器在此連接埠自行檢查之前回應 400。連接埠會在連絡主要連接埠之前讀取宣告的位元組，並最多等待 5 秒。屆時尚未完整接收的主體會回應 404，且其連線會關閉。在這種情況下，或用戶端先離開時，不會有任何內容送達主要連接埠。連接埠會以完全相同的 `Content-Length` 轉送所宣告的位元組。其後的位元組會在該連線上讀取為下一個要求。前方的 TLS 反向 Proxy 必須轉送 `Content-Length`，且不得重新分塊要求主體。主要連接埠會如同處理 `GET` 一樣，檢查 `Authorization` 標頭中的 API 金鑰。

404 主體為 `{"error":"not_found","message":"Not found."}`。轉送失敗時，會回應 502（`api_bridge_unavailable`）或 504（`api_bridge_timeout`），且不包含 `detail` 欄位。

接聽程式不會讀取 `QUOTA_SELF_PANEL`，也不會啟用頁面。旗標關閉時，頁面及其 API 在主要連接埠上會回應 404，而接聽程式會轉送該回應。

在開發伺服器（`next dev`）下，頁面無法透過此連接埠變為互動狀態。開發環境的熱重新載入通訊端是升級要求，連接埠會拒絕該要求。進行開發時請使用主要連接埠。

此連接埠提供純 HTTP，而頁面會傳送 API 金鑰。請保留預設繫結位址，並在其前方放置具 TLS 的反向 Proxy。繫結位址不是迴路位置址時，會記錄以下通知：

```text
[Quota Panel] Bound to <host>. This port serves plain HTTP and the page sends API keys. Put a TLS reverse proxy in front of it.
```

在主要連接埠上，未傳送轉送標頭的迴路位置址對等端會被視為本機端。因此，同一主機上的 Proxy 必須傳送 `X-Forwarded-For`。只有在設定 `OMNIROUTE_TRUST_PROXY=private`（或 `lan`）時，才會信任來自私人位址之 Proxy 的該標頭。其他任何對等端都會以其連線位址回報，且會丟棄其傳送的轉送標頭。

接聽程式同時最多維持 256 個連線。用戶端有 10 秒可傳送要求標頭，並有 30 秒可傳送完整要求。閒置的持久連線約 5 秒後關閉。60 秒沒有活動的連線會關閉。這些值是固定的。也請在前方的反向 Proxy 上設定連線和速率限制。前方的反向 Proxy 應將其閒置上游連線維持少於 5 秒，或不要重複使用這些連線。轉送至主要連接埠時會使用 API 連接埠的上游逾時設定（`API_BRIDGE_*`）。

即使未設定 `API_PORT`，接聽程式也會啟動。`QUOTA_PANEL_PORT` 必須是介於 1 到 65535 之間、且只能以數字表示的連接埠。它必須不同於儀表板連接埠和 API 連接埠。啟用即時 WebSocket 伺服器時，它也必須不同於 `LIVE_WS_PORT`（預設為 20132）。任何其他值都不會開啟任何內容，並會記錄警告。針對遭拒值的警告會指出變數名稱，但不會重複該值。已被使用中的連接埠不會開啟任何內容，並會記錄以下警告：

```text
[Quota Panel] Port <port> is already in use. The quota panel port stays off.
```

設定 `OMNIROUTE_BASE_PATH` 時，接聽程式會要求上述每個路徑都位於該前置詞下。建置時和執行時請使用相同的 `OMNIROUTE_BASE_PATH`。請以斜線開頭且不含結尾斜線的形式書寫，例如 `/omniroute`。其他形式（包括 `/` 和 `/omniroute/`）會使連接埠保持關閉並發出警告，儘管建置接受這些形式。前置詞的第一個區段若以任何大小寫命名應用程式路由，也會有相同結果：`api`、`v1`、`v1beta`、`_next`、`quota`、`dashboard`、`docs`、`login`、`codex`、`responses`、`anthropic`、`openai`、`v0` 或 `connect`。

限制：

- 帶有結尾斜線的 `/quota/{provider}/` 在此埠上會回應 404。
- 服務工作執行緒和 Web 應用程式資訊清單不會在此埠上提供。
- 在儀表板中設定的自訂網站圖示不會在此埠上顯示。
- 應用程式在基底路徑下執行時，不會顯示圖示。
- 此埠使用純 HTTP/1.1。
- Bind 失敗後，直到程序重新啟動前都不會重試。
- 此監聽器沒有針對用戶端位址設定連線或速率限制。
- 本節未涵蓋容器設定。

---

## 環境變數

| Variable                             | Default     | Description                                         |
| ------------------------------------ | ----------- | --------------------------------------------------- |
| `QUOTA_STORE_DRIVER`                 | `sqlite`    | 要使用的驅動程式：`sqlite` 或 `redis`               |
| `QUOTA_STORE_REDIS_URL`              | _(empty)_   | Redis URL，例如 `redis://localhost:6379`            |
| `QUOTA_SATURATION_THRESHOLD`         | `0.5`       | 0..1；`>= threshold` 會啟用嚴格模式                 |
| `QUOTA_PERCENT_MIN_TOKENS_PER_POINT` | `1000`      | 在百分比方案期間，最多可說明一個點所需的 Token 數量 |
| `QUOTA_SOFT_DEPRIORITIZE_FACTOR`     | `0.7`       | 0..1；軟性原則組合分數的乘數                        |
| `QUOTA_CONSUMPTION_RETENTION_DAYS`   | `14`        | GC 移除舊 `quota_consumption` 儲存桶前的天數        |
| `QUOTA_PANEL_PORT`                   | _(unset)_   | 自助服務頁面的專用連接埠。未設定表示不監聽。        |
| `QUOTA_PANEL_HOST`                   | `127.0.0.1` | 該連接埠的繫結位址                                  |

DB 設定（`quotaStore.*`）會覆寫環境變數。

---

## 疑難排解

### 已設定 Redis 但無法連線

請確認已安裝 `ioredis`（`npm ls ioredis`），且可連線至 `QUOTA_STORE_REDIS_URL`。連線失敗時，factory 會退回使用 SQLite（以 `warn` 層級記錄）。

### `peek` 傳回過時資料／開放式失敗

如果 `peek` 擲回錯誤，`enforceQuotaShare` 會將結果視為「允許」（開放式失敗）。請檢查 `pino` 日誌中的 `quota:enforce` 與 `quota:factory` 項目，以找出根本原因。

### 消耗計數器偏移

如果實際提供者使用量與計數器不同，這屬於預期情況——雙儲存桶滑動視窗在視窗邊界約有 1% 的誤差，而且 `consume` 是在回應後以即發即棄方式執行。飽和度訊號（`saturationSignals.ts`）會以 30 秒 TTL 讀取真實的提供者使用率，並據此調整 `globalUsedPercent`。

### 集區的消耗速率顯示「無資料」

`computeBurnRate` 至少需要 2 個歷史樣本。先前沒有 `consume` 呼叫的新集區將顯示 `tokensPerSecond: 0` 和 `timeToExhaustionMs: null`。

---

## 從 localStorage 遷移

當 `/dashboard/costs/quota-share` 首次載入時，hook `useLocalStoragePoolMigration`
會檢查：

1. `localStorage.getItem("omniroute:quota-share:pools")` 不為空。
2. `GET /api/quota/pools` 傳回 `[]`（DB 為空）。

若兩者皆為真，則會將每個舊版資源池批次發送至 `POST /api/quota/pools`，
然後移除 localStorage 金鑰。此遷移具備冪等性：條件 2 可防止
重複遷移。

---

## 內部策略分類

`quota-share` 是一種**僅限內部使用**的路由策略（位於
`src/shared/constants/routingStrategies.ts` 中的 `INTERNAL_ROUTING_STRATEGY_VALUES`）。
它僅供系統建立的 `qtSd/` 資源池組合使用，並刻意從 `ROUTING_STRATEGY_VALUES` 中排除，
因此絕不會在 UI 或 API 中顯示為使用者可選取的選項。

---

## 測試覆蓋率

配額共享引擎提供兩層自動化覆蓋：

| 套房              | 命令                                                                   | 它涵蓋什麼                                                                                                                                                       |
| :---------------- | :--------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 單元（29 項測試） | `node --import tsx/esm --test tests/unit/quota-share-strategy.test.ts` | DRR調度程序、飽和門控、並發上限、 fairShare數學、積壓隊列                                                                                                        |
| 積分矩陣          | `npm run test:combo:matrix`                                            | 透過真實組合管道進行端對端路由決策； DRR公平性+透過即時接縫進行飽和度降低優先權（`registerQuotaFetcher`、 `setLKGP`、 `__setHeadroomSaturationFetcherForTests`） |

集成矩陣與所有 22 種公共策略一起在CI中運行。該單元套件可以獨立運作。

---

## DB 結構摘要

由遷移 `078`、`079` 和 `085` 新增的三個資料表：

- `quota_pools` + `quota_allocations` — 集區定義與每個金鑰的配置。
- `quota_consumption` — 每個 `(apiKeyId, dimensionKey)` 的滾動雙區段計數器。
- `provider_plans` — 手動的提供者方案覆寫（每個 connectionId 的維度 JSON）。

所有資料表皆透過具備冪等性的 `CREATE TABLE IF NOT EXISTS` 遷移新增。

同意借貸新增三個欄位：`quota_allocations.lending_percent`（整數，預設為 0）、
`quota_allocations.lending_until`（epoch 毫秒，或以 `NULL` 表示無截止期限），以及
`quota_pools.borrow_mode`（預設為 `saturation`）。其遷移只會新增這些欄位，
不會寫入任何既有資料列。

百分比歸屬帳本新增 `quota_percent_ledger`（每個集區、帳戶和方案
期間一列）以及 `quota_percent_ledger_tokens`（每個集區、帳戶和 API 金鑰一個
權杖計數器）。`src/lib/db/quotaPercentLedger.ts` 會讀取和寫入這些資料表。
