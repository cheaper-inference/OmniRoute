# Radar Free-Model Catalog (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md)

---

> **唯一真實來源：** `src/lib/radar/`、`src/lib/db/radar.ts`、`src/app/api/radar/`
> **託管服務證據範圍：** 此處所述的伺服器端規則已於
> 2026-09-01，針對版本為
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` 的刻意設為私有的 Radar 伺服器完成驗證。該實作並未發布於
> 此 OSS 儲存庫中；託管服務的可用性仍是獨立的營運狀態。

Radar 是一個**選用的附加元件**，會在發布基準（
`open-sse/config/freeModelCatalog.data.ts` 中的 `FREE_MODEL_BUDGETS`）上疊加一份經簽署且新近整理的免費模型
目錄。之所以存在，是因為免費層級的生態變化速度比發布週期更快——提供者會在版本發布之間新增、縮減或停止提供免費配額，而基準目錄只能在新版本發布時重新整理。

發布目錄不需要 GitHub star 即可使用。Radar 會在讀取時更新限制與
狀態，也能在版本發布之間加入新發現的模型。營運人員可以在本機隱藏及還原模型。請參閱[讀取時覆蓋合併規則](#read-time-overlay-merge-rules)。

---

## 交付狀態

| 區域       | 用戶端行為                                                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 已簽署型錄 | `RADAR_ENABLED` 會公開 Radar。啟用選擇加入後，伺服器端會開始下載，並進行 Ed25519 驗證、在本機快取，以及在讀取時套用模型覆寫。 |
| 推薦連結   | 個別簽署的資訊來源會依照自身的更新排程提供固定連結和行銷活動。                                                                |
| 促銷活動   | 簽署的資訊來源會提供促銷活動頁面。卡片會顯示金額、條件、日期和驗證狀態。                                                      |
| 情報       | 個別簽署的資訊來源會提供排名、型錄新鮮度和型錄變動。當快取可用時，Radar 頁面會連結至情報。                                    |
| CLI        | `omniroute radar status` 和 `omniroute radar sync` 命令會使用本機 API。                                                       |

---

## 公開公告讀取器

通用公告讀取器與 Radar 功能旗標分離。儀表板首頁和
變更記錄檢視器會透過對 `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`) 執行純
`GET`，取得儲存庫的公開 `news.json`。它們不會傳送任何 Radar 設定、提示、提供者
設定、使用量記錄或本機關閉狀態。

`news.json` 使用由 `parseNewsPayload()` 實作的封閉式 v2 結構描述：

- `schemaVersion: 2` 和有數量上限的 `items[]` 集合；
- 穩定且唯一的公告 `id` 值；
- 明確的 `active` 和 ISO `publishedAt` 欄位；
- 必要的英文內容，以及選用的在地化內容；
- 選用的不需憑證的 HTTPS 連結，以及允許清單中的圖示；
- 依最新啟用項目優先選取、語系回退至英文，以及按 ID 進行本機關閉。

剖析器會暫時接受原先單數的 `{ active, title, message, ... }` 形狀，讓較舊的分支能夠
遷移，而不會使變更記錄檢視畫面失效。無效的資訊來源不會產生作用。Radar 發布項目
以 `active: false` 隨附；將其變更為 `true` 是獨立的合併後、部署後發布動作，不會變更
`RADAR_ENABLED` 或獨立的資訊來源同步選擇加入設定。

### 嚴重性與到期時間（v3，選擇加入）

啟用 `ANNOUNCEMENT_SEVERITY_ENABLED` 功能旗標時（預設關閉），讀取器也會了解同一
頻道的 v3 表示方式，發布於 `public/announcements/v3.json`
（`src/shared/utils/releaseNotes.ts` 中的 `NEWS_V3_JSON_URL`）。旗標關閉時，儀表板只會
讀取 `news.json`，完全如上所述，且絕不會要求 v3 檔案。

`parseSeverityNewsPayload()` 會驗證封閉式 v3 結構描述：

- `schemaVersion: 3`、與 v2 相同的項目欄位，另加必要的 `severity`（值為 `info`、`warning`
  或 `critical`）以及選用的 `expiresAt`（ISO 日期時間，且晚於 `publishedAt`）；
- `critical` 項目必須帶有 `expiresAt`；不會顯示阻擋式模態視窗，critical 項目會是醒目的
  可關閉橫幅；
- 與 v2 相同的限制：ID 必須唯一、連結必須不需憑證的 HTTPS 連結、圖示必須在允許清單中，
  且英文內容為必要項目。

讀取規則（`fetchNewsPayload()`、`listVisibleNews()`、`selectVisibleNews()`）：

- v3 要求是不需憑證的 `GET`，並設有位元組限制（64 KiB）和時間限制（5 秒）；
- 有效的 v3 資訊來源具有權威性，包括空的資訊來源，因此在 v3 中發布的撤回不會讓 v2
  項目重新出現；無法取得、超過大小限制或無效的 v3 檔案會回退至 `news.json`；
- v2 和原先的單數形狀維持其行為，並視為 `info`；
- 項目在 `publishedAt <= now < expiresAt` 期間可見；儀表板會在下一個發布或到期時間點
  （`nextNewsTransitionMs()`）重新評估，因此具有限時的公告會在開啟的頁面上離開，而不需
  重新載入或提出新的要求；
- 首頁會顯示一則公告，先依嚴重性、再依日期排序，並略過已關閉的 ID
  （關閉狀態仍以 ID 為單位）；變更記錄的新聞分頁維持時間順序，並標示每個項目的嚴重性。

v3 檔案必須與 `news.json` 保持相同的 ID 和啟用狀態（Radar 項目仍為
`active: false`）；`tests/unit/news-feed-contract.test.ts` 會固定驗證此項。

---

<a id="flag-radar_enabled-default-off"></a>

## 旗標：`RADAR_ENABLED`（預設開啟畫面；同步功能需選擇加入）

`RADAR_ENABLED` 功能旗標預設顯示 Radar 畫面
（`src/shared/constants/featureFlags/RADAR_ENABLED.ts`，類別為 `policies`，
`defaultValue: "true"`）。Feed 下載需要另外取得同意。

**明確關閉旗標時：**

- Radar API 的讀取與寫入會在驗證前回傳 `404`，包括本機模型狀態端點。
- Radar 目錄、組合、優惠與 Intel 頁面會呈現 `notFound()`。
  引導式設定在嘗試載入提供者時，會顯示旗標已停用的訊息。
- `getRadarCatalog()`（`src/lib/radar/index.ts`）會回傳未經變更的基準資料 —
  項目數量相同、值相同，且每個項目都標記為 `origin: "baseline"` — 並且絕不讀取 Feed 快取。
- 每個同步模組都會在連線至 Feed 服務前回傳 `{ status: "disabled" }`。

---

## 資料同步是獨立的選擇加入項目 — 隱私承諾

同步選擇加入狀態儲存在 `radar_settings.opt_in`（`src/lib/db/radar.ts`、
migration `136_radar_cache_settings.sql`）。`syncRadar()` 在聯絡 feed 服務前會檢查旗標和同意狀態：

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

在選擇加入之前，排程器會保持閒置，目錄會提供發行基線，而 feed 讀取器會暫不提供快取資料和中繼資料。

當旗標和選擇加入狀態都開啟時，伺服器端同步會透過 HTTPS 下載已發布的 Radar feed。目錄請求會使用 `x-omniroute-radar-schema: 2`。自行託管者可以發布個別簽署的 v1 成品，供省略 schema 標頭的用戶端使用。

Feed 服務會看到來源 IP。如果您授權 [Star 解鎖](#star-unlock)，OmniRoute 只會將 GitHub token 傳送給 Radar 以驗證 star。每次目錄、促銷、優惠或 Intel 同步時，它都會傳送儲存的通行憑證，其中包含您的 GitHub 使用者 ID 和登入名稱。health 和 referrals 請求不會攜帶通行憑證。

Radar 同步絕不會傳送提示、回應、對話、提供者憑證、模型流量、正常運作時間、延遲或本機提供者設定。OmniRoute 會在快取每個 feed 回應的 payload 前先進行驗證。請參閱[安全性模型](#security-model)。

排程器大約每天檢查一次目錄、舊版優惠和 Intel。對於這些 feed，符合的版本可以更新 `fetchedAt`，而不取代已快取的 payload。Referrals 和 promotions 的新鮮度時限為六小時。Referrals 也可以在讀取時重新整理。關閉同步會清除已簽署的 feed 快取、star 通行憑證和 GitHub token。本機模型覆寫設定會予以保留。

---

## opt-in 前顯示的存取與安全性規則

未啟用的儀表板會在 opt-in 按鈕前顯示同步存取權與隱私權規則。如需瞭解動態消息伺服器的存取規則，請參閱 [解鎖星號](#star-unlock)。
具有結束日期的促銷活動會在動態消息所載的時間到期。

---

## 端到端啟用與引導式設定

1. 開啟 `/dashboard/radar` 並選取 **Keep the catalog updated**，或在 `/dashboard/free-tiers` 上接受
   即時更新。這兩項操作都會透過
   `POST /api/radar/settings` 和 `{ optIn: true }` 儲存同意設定。
2. 讓頁面同步目錄，或選取 **Sync now**，然後確認顯示的版本和擷取時間。經過驗證的 `GET /api/radar/status` 會顯示每個資訊來源的啟用狀態和快取狀態。`POST /api/radar/sync-all` 可重新整理所有資訊來源。
3. 開啟 `/dashboard/radar/setup?provider=<provider>` 並依照提供者的設定指南操作。透過 Providers 儀表板儲存連線，返回 Radar，然後選取 **Test connection**。
4. 相容的提供者連線啟用後，開啟 `/dashboard/radar/combos`。
   檢視建議的系列並建立組合。
5. 重新載入 Radar 和設定頁面，以確認啟用狀態、快取的目錄及提供者連線仍然存在。

## 私有管理面板連結

`RADAR_ADMIN_URL` 可選擇在 Costs 側邊欄區段中、面向使用者的 Radar 項目後方立即加入 **Radar 管理 ↗**。它刻意沒有預設值：當變數未設定或無效時，靜態側邊欄、命令面板和側邊欄自訂畫面中都不會包含管理項目，也不會包含私有 URL。

此值會在伺服器端解析，且只會透過管理驗證的 `GET /api/settings` 回應傳送給已驗證的儀表板工作階段，或在本機無登入啟動期間傳送給受信任的回送位址擁有者。CLI、內部服務以及管理範圍 API 金鑰驗證不會收到此值。瀏覽器會在建立外部連結前再次驗證回應，並以 `noopener noreferrer` 開啟。

請使用不含憑證的 HTTPS 通道／tailnet URL。只有像 `http://127.0.0.1:9351` 這樣的回送位址 SSH 轉送才接受純 HTTP；其他配置、嵌入的憑證、格式錯誤的 URL，以及遠端 HTTP 目的地都會安全失效，並使導覽保持停用。

---

## 安全模型

### Ed25519 精確位元組簽名

Feed 有效負載使用 Ed25519 進行簽章。 `verifyFeedBytes()` (`src/lib/radar/verify.ts`) 驗證簽名**確切的回應位元組**通过线路—接收到的有效负载在验证之前永远不会重新序列化，因此逐字节重新编码不能默默地使或绕过签名检查。驗證失敗 (`invalid_signature`) 會在解析或快取有效負載之前中止同步。

### 固定公鑰+輪換

驗證公鑰固定在`src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`) 中。今天簽署的金鑰首先出現，並且離線保留金鑰已固定在其後，因此輪換不會等待客戶端釋放。提要會驗證任何固定金鑰何時接受其簽章。在輪換時，新的簽章金鑰移到前面，舊的簽章金鑰保留下來，直到每個快取的提要都重新簽署。 `RADAR_FEED_PUBKEY`取代整個數組，因此分叉不會繼承保留密鑰。

### Fork 友善的環境覆蓋

Two env vars let forks and self-hosters point the client at their own feed instead of the default OmniRoute service — see [How to self-host a feed](#how-to-self-host-a-feed) below:

| 瓦爾                | 目的                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | 覆蓋 feed 基礎URL （預設`https://radar.omniroute.online`）。       |
| `RADAR_FEED_PUBKEY` | 覆寫固定的公鑰（base64-DER SPKI或PEM），用此單一機密取代內建數組。 |

### 版底

`syncRadar()`將下載目錄的簽章`version`與快取版本進行比較。 `compareVersions()`一次讀取`YYYY.MM.DD.n`一個數字分量。更高版本取代了快取。舊版本或同等版本傳回`{ status: "stale" }`並保留快取的有效負載。這可以防止受損或配置錯誤的提要端點將客戶端回滾到較舊的有效負載。具有相同層級的同等版本仍會更新`fetchedAt`。

兩種相容情況替換底層或底層的快取：

- 充當`community`目錄會取代快取的`live`目錄，即使其版本較舊。
- 架構 v2 目錄將取代具有相同版本和服務層的快取架構 v1 目錄。

### Two dates, and why both are kept

快取的提要帶有兩個不同的日期，混淆它們是保留兩者的全部目的：

| 場地          | 來自           | 答案                     |
| ------------- | -------------- | ------------------------ |
| `generatedAt` | 簽名的提要正文 | 幾歲了**數據**是         |
| `fetchedAt`   | 此安裝的時鐘   | 此安裝上次確認快取的時間 |

幾分鐘前獲取的提要可以攜帶幾週前的數據，因此`fetchedAt`無法單獨告訴操作員覆蓋層是否比其所在的基線更新。兩者都保存在`radar_feed_cache`中，由`getRadarCatalog().meta`返回，並由`GET /api/radar/status`單獨報告。在`generated_at`列存在之前快取的行（遷移 163）會讀回，因為`null` —未知保持未知，而不是藉用獲取時間。 `radar_referrals_cache`自遷移 142 以來一直保留自己的`generated_at` 。

上面的版本比較的是`version`，而不是任何一個日期。

儀表板顯示`Last fetched`。 Offers 和 Intel 快取僅儲存`fetchedAt`，因此它們在`GET /api/radar/status`中的條目省略了`generatedAt`。

### 模式驗證

下載的位元組根據`RadarFeedSchema` （`src/lib/radar/feedSchema.ts`， Zod模式）進行解析和驗證**後**簽名驗證。模式不匹配返回`{ status: "invalid_schema" }`且快取保持不變。每次读取 (`getRadarCatalog()`) —时，缓存的有效负载都会再次进行防御性重新验证，损坏或手动编辑的缓存行会回退到基线而不是被提供服务。

### 反應大小上限 (10 MB)

`syncRadar()`強制執行**10 MB硬頂**在 feed 响应主体—上，签名的 feed 是一个 KB 级的JSON文档，因此超过此范围的任何内容都指向配置错误或恶意的`RADAR_FEED_URL` （或上游服务垃圾），而不是合法的目录。執法分為兩層：

1. 當標頭已經宣告超過上限的值時， `Content-Length`預檢檢查會完全跳過讀取正文。
2. 即使`Content-Length`不存在或低估了—实际大小，读取正文时的运行总计检查也会强制执行上限，而头本身永远不会受到信任。連接累積的區塊可以保留之後 Ed25519 簽章檢查所需的確切位元組。

超過上限將傳回`{ status: "too_large" }`並保持快取不變，遵循與其他所有同步失敗（`invalid_signature`、 `invalid_schema`、 `stale`）相同的非破壞性模式。

---

## 託管和飼料合約

官方 Radar 主機是一個靜態網站。它發布簽署的JSON文件，並且不會根據每個請求決定其內容。 OmniRoute在解析或快取提要之前，會根據確切的回應位元組驗證 Ed25519 簽章。請參閱[安全模型](#security-model)。

Feed 主機會回答這些請求。只需要目錄。

| 要求                        | OmniRoute讀什麼                        |
| --------------------------- | -------------------------------------- |
| `GET /v1/catalog/latest`    | 簽署的自由模式目錄。                   |
| `GET /v1/referrals/latest`  | 簽名的推薦連結來源。                   |
| `GET /v1/promotions/latest` | 已簽署的促銷訊息。                     |
| `GET /v1/offers/latest`     | 已簽署的遺產提供提要。                 |
| `GET /v1/intel/latest`      | 已簽署的英特爾來源。                   |
| `GET /health`               | `starGate`中的星門狀態。此回覆未簽名。 |

該合約使用三個標頭。

| 標頭                         | 方向     | 合約                                                                 |
| ---------------------------- | -------- | -------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | 回覆     | 每個簽名的 feed 上的確切正文字節的 Base64 Ed25519 簽名。             |
| `x-omniroute-feed-tier`      | 回覆     | 兼容性標籤。請參閱[層級](#tiers-community-and-live)。                |
| `x-omniroute-radar-schema`   | 索取目錄 | OmniRoute發送`2`。無論有或沒有，官方主機都會提供相同的架構 v2 檔案。 |

### 版本和發布節奏

官方出版商根據UTC的出版分鐘得出目錄`version` 。格式為`YYYY.MM.DD.n`，其中`n`是 100 加上自午夜UTC以來經過的分鐘數。稍後的一分鐘會給出更高的版本，因此即使目錄資料沒有更改，每個出版物也會透過[版本下限](#version-floor)。官方主辦單位每天至少發布一次。

選擇加入後， OmniRoute每小時檢查其快取的壽命。 24 小時後，它會再次下載目錄、舊優惠和英特爾。推薦和促銷有六個小時的窗口。

### 添加劑目錄字段

`totals.rowSum`、 `totals.socialGatedTokensPerMonth`和`priceReference`是目錄中的可選添加項目。如果其中一個未通過驗證，用戶端會將其視為不存在並仍接受提要。 `priceReference`是一個具有兩個正數`yearlyUsd`和`lifetimeUsd`以及`YYYY-MM-DD`格式的`checkedAt`日期的物件。

### 有門的行

官方發布者給出了一個目錄行，其中列出了`rate_only`的`gates`和`budget.kind` ，其中沒有每月分配。當門控配額已知時，該行在`gatedTokensPerMonth`中單獨攜帶它，並帶有可選的`gatedPoolId`。 OmniRoute僅當該行具有`new-accounts-only`以外的閘門時才使用該數量。

---

## 等級： `community`和`live`

靜態主機為每個提要發布一個簽名檔。每個可以取得提要的用戶端都會收到相同的內容。該層是兼容性標籤。主機發送包含目錄和推薦的`community` ，以及包含促銷、舊優惠和 Intel 的`live` 。目錄架構仍然接受這兩個值。

當星型強制執行處於活動狀態時，對星型門控源的請求需要有效的通行證。如果服務因缺少有效通行證而拒絕請求，sync 可以返回`star_required`並保留現有快取。

### OmniRoute如何讀取服務層

服務層來自`x-omniroute-feed-tier`回應標頭。在官方主機上，簽署的目錄主體為`live` ，標頭為`community`。 OmniRoute信任標頭。

對於目錄和引用， `parseServedTierHeader()`接受`community`或`live`。如果標頭遺失或無效，目錄讀取器將使用簽名正文的`tier`字段，引用讀取器將使用`community`。 OmniRoute快取解析的值並將其顯示在儀表板中。

促銷要求標頭中包含`live` ，並為任何其他值傳回`wrong_tier` 。傳統報價和英特爾不讀取標頭。一旦他們接受簽署的 feed，他們就會儲存`live` 。

---

## Star 解鎖

Feed 的 `GET /health` 會回報包含 `mode`（`off` 或 `enforce`）與
`enforceAfter`（時間戳記或 `null`）的 `starGate`。目前閘門為 `off`。只有在 feed 伺服器將
`mode` 設為 `enforce`，且任何 `enforceAfter` 時間戳記已到達時，存取權才會變更。
當 `enforceAfter` 設為 `null` 時，會立即開始強制執行。

強制執行開始後，即時目錄更新、促銷活動、優惠方案與 Intel
都需要在 [OmniRoute GitHub 儲存庫](https://github.com/cheaper-inference/OmniRoute) 上加星號。
公開頁面、目錄總數與方法論、推薦、以及 feed 健康狀態，無需加星號即可使用。
發行目錄也會持續提供。路由、`/v1/models` 和 `auto` 都會使用發行目錄。

### 授權與驗證

1. 當解鎖卡片出現時，在 Radar 或 Free Tiers 儀表板上選取 **Unlock with GitHub**。
   在終端機中執行 `omniroute radar star`。
2. 在 [github.com/login/device](https://github.com/login/device) 輸入顯示的代碼，
   並授權此裝置。GitHub 裝置流程不會要求任何 OAuth 範圍。
3. OmniRoute 會將權杖傳送至 Radar feed 伺服器。Radar 會檢查您的星號狀態，
   並回傳已簽署的通行證。當檢查成功且同步功能已啟用時，儀表板會重試同步。
   如果 Radar 找不到星號，請為儲存庫加星號，然後選取 **Check again**，或使用
   `--recheck` 來重複使用已儲存的權杖。

OmniRoute 會呼叫 `POST https://github.com/login/device/code` 以要求代碼，並呼叫
`POST https://github.com/login/oauth/access_token` 以輪詢權杖。Radar
會在其 feed 伺服器上處理儲存庫星號檢查。在同步期間，OmniRoute
會嘗試在通行證即將到期或 feed 回報通行證已到期後，更新通行證。

### 儲存與移除

OmniRoute 會將通行證、GitHub 權杖、登入資訊及通行證到期時間儲存在本機
SQLite `radar_settings` 資料表中。當設定
`STORAGE_ENCRYPTION_KEY` 時，會在靜態儲存期間加密通行證與權杖。
若未設定該金鑰，則會以純文字儲存。Feed 伺服器不會保存權杖或通行證。

若要移除授權，請執行 `omniroute radar star --forget`，或向儀表板傳送已驗證的
`DELETE /api/radar/star`。這兩種方式都會清除已儲存的通行證與權杖，
以及登入資訊和通行證到期時間。關閉 Radar 同步功能也會清除這些資料。

### CLI 選項

| 選項        | 行為                                       |
| ----------- | ------------------------------------------ |
| `--status`  | 顯示目前的解鎖狀態。                       |
| `--forget`  | 清除本機授權。                             |
| `--recheck` | 使用已儲存的權杖再次驗證星號狀態。         |
| `--json`    | 將結果寫入 JSON。將裝置提示傳送至 stderr。 |

每次呼叫只能使用 `--status`、`--forget` 或 `--recheck` 其中一個。
`--json` 可與其中任一選項搭配使用。

### 本機儀表板路由

這些路由需要驗證，且必須啟用 `RADAR_ENABLED` 旗標。

| 方法     | 路由                      | 行為                           |
| -------- | ------------------------- | ------------------------------ |
| `POST`   | `/api/radar/star/start`   | 開始裝置授權並回傳使用者代碼。 |
| `POST`   | `/api/radar/star/poll`    | 輪詢授權並驗證星號狀態。       |
| `POST`   | `/api/radar/star/recheck` | 使用已儲存的權杖驗證星號狀態。 |
| `DELETE` | `/api/radar/star`         | 清除已儲存的授權。             |

---

## 讀取時的 overlay 合併規則

`applyFeed()` (`src/lib/radar/applyFeed.ts`) 會在**讀取時**於
`getRadarCatalog()` 內，將快取的 feed **覆蓋到**
靜態基準上。基準陣列 (`FREE_MODEL_BUDGETS`) 永遠不會被變更——每次呼叫都會重新計算
`MergedEntry[]`。

以下四項規則依優先順序排列：

1. **Feed 永遠不會覆寫本機覆寫值。** 以欄位為單位：如果操作員已在某個項目上自訂欄位（`localOverrides` map，以 `provider:modelId` 為鍵），則會略過 feed 對該特定欄位提供的值——以操作員的值為準。
2. **`enabled: false` 會停用項目，並保留來源資訊。** 將項目關閉的 feed 項目會在合併結果中設定 `enabled: false` 和 `disabledBy: "radar"`，讓 UI 能夠說明某個項目為何從可用變為停用。
3. **Feed 中不存在的使用者新增項目仍會保留。** 僅存在於基準中（或由本機新增）且沒有對應 feed 項目的項目，會原樣傳遞。
4. **已標記刪除的項目永遠不會重新出現。** 如果操作員明確刪除某個項目（`tombstones` set），則 feed 在後續版本重新加入該 `provider:modelId` 時，不會將其恢復。

可編輯欄位與 tombstone 會持久化於
`radar_local_model_state`（遷移檔 `153_radar_local_model_state.sql`）。公開 DB
adapter（`src/lib/db/radar.ts`）會將這些資料列轉換為 `localOverrides` map 和
`tombstones` set，供 `applyFeed()` 使用；正式環境的 `getRadarCatalog()` 會在旗標、快取與 schema 閘門通過後載入該狀態。只有 `displayName` 和 `enabled` 可由操作員編輯。Provider/model 身分、feed 來源資訊、配額、功能、服務條款與設定資料，都無法透過此介面寫入。

儀表板提供四個本機操作：

- **編輯**會變更本機顯示名稱與啟用狀態。
- **重設本機變更**會清除兩個可編輯欄位，但不會變更 tombstone。
- **隱藏**會建立 tombstone，因此後續 feed 更新無法重新建立該列。
- **恢復**會移除 tombstone；任何個別儲存的覆寫值仍會生效。

Feed 的 `enabled: false` 仍是安全性例外：它會勝過過期的本機
`enabled: true`，讓合併後的項目維持停用狀態，並記錄 `disabledBy: "radar"`。

目錄發布使用 `schemaVersion: 2`。`contextWindow` 以及 `tools`、`vision` 和
`thinking` 各自都是獨立的 `number | null` / `boolean | null`：`null` 表示未知，而
`false` 表示經 D16 確認的官方 provider 來源明確指出該功能不存在。
內部 OmniRoute registry/model-spec 旗標永遠不會直接提升為 feed 事實。用戶端
仍接受 v1 snapshot；由於舊版 builder 使用 `false` 作為不存在的佔位值，因此 v1 的 `false` 會
正規化為未知，而 v1 的 `true` 仍保留為事實。未知的 schema 版本會安全失敗，而最後一個有效的快取仍可用。每個具有非 null context/capability 的 v2 model 都必須包含不需憑證的 HTTPS `metadataEvidenceUrls[]`；否則 schema 驗證會失敗，且不會替換快取。目錄資料表會將三種狀態分別呈現為 `✓`、`✕` 和 `?`。

### 引導式組合與 MCP 存取

已確認的 `familyId` 值會在讀取時 overlay 後保留，並驅動純函式
`buildRadarComboSuggestions()` 模組 (`src/lib/radar/comboSuggestions.ts`)。只有在至少兩個不同的 provider 具有作用中的連線，且提供完全相符的精選 model ID 時，才會建議某個 family。停用的 model、非作用中的 provider、缺少的 model ID、只有單一成員的 family，以及不明確的別名／前綴比對，都會安全失敗。建議會使用現有的 `priority` 策略，先排序每月重複預算最高者；UI 只會透過 `POST /api/combos` 建立這些建議。

引導式 UI 位於 `/dashboard/radar/combos`。它只會讀取本機的
`GET /api/radar/catalog` 和 `GET /api/combos/builder/options` 端點。它不會觸發 Radar 同步、不會讀取 provider 憑證，也不會直接寫入 combo 資料庫。

MCP 用戶端可以透過 `omniroute_radar_catalog` (`read:radar`) 讀取相同的本機投影。選用的
`provider`、`familyId` 和 `enabledOnly` 篩選條件會在一次本機
`GET /api/radar/catalog` 讀取後套用。其封閉式輸出包含目錄中繼資料，以及 provider/model、
顯示名稱、`familyId`、配額、功能、啟用狀態、來源和 `disabledBy`；設定 URL、
步驟、連線、電子郵件地址、金鑰與推薦資料永遠不會回傳。此工具為唯讀，且永遠不會呼叫 `/api/radar/sync`。
當快取的 feed 早於已安裝的目錄時，`meta.olderThanRelease` 會是 `true`，且
此工具會回傳已套用本機覆寫值與 tombstone 的已安裝目錄中的 model。

### 來源標記

每個合併後的項目都帶有 `origin` 欄位，UI 會將其呈現為徽章：

- `"baseline"` — 未經變更，來自靜態發布目錄。
- `"radar"` — 有一個或多個欄位由 feed 更新。
- `"local"` — 操作員在此項目上至少有一個本機覆寫值（依規則 1，本機覆寫值永遠勝過 feed，
  不論 feed 提供何種值）。

---

## 本機介面 — 絕非動態來源 Proxy

以下本機 Radar 路由系列支援 `src/app/api/radar/` 下的 UI：

| Route                                 | Method | Purpose                                                                                              |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | 從本機快取傳回合併後的目錄（`getRadarCatalog()`）。                                                  |
| `/api/radar/sync`                     | POST   | 在伺服器端觸發 `syncRadar()`；傳回產生的狀態。                                                       |
| `/api/radar/settings`                 | GET    | 傳回 `{ optIn }`。                                                                                   |
| `/api/radar/settings`                 | POST   | 從 `{ optIn: boolean }` 設定選擇加入狀態。                                                           |
| `/api/radar/referrals`                | GET    | 從本機快取傳回 `{ fixed, campaigns, tier }` — 請參閱下方的[推薦連結](#referral-links-free-credits)。 |
| `/api/radar/promotions`               | GET    | 從本機促銷快取傳回 `{ promotions, meta }`。                                                          |
| `/api/radar/promotions/sync`          | POST   | 在選擇加入時於伺服器端執行 `syncRadarPromotions()`。                                                 |
| `/api/radar/promotions/{id}/feedback` | POST   | 在選擇加入 Radar 同步時，提交匿名的 `works` 或 `ended` 投票。                                        |
| `/api/radar/offers`                   | GET    | 傳回舊版 offers 快取中的有效項目。                                                                   |
| `/api/radar/offers/sync`              | POST   | 在選擇加入時於伺服器端執行 `syncRadarOffers()`。                                                     |
| `/api/radar/intel`                    | GET    | 傳回經驗證的本機 Intel 及其快取中繼資料。                                                            |
| `/api/radar/intel/sync`               | POST   | 在選擇加入時於伺服器端觸發 `syncRadarIntel()`。                                                      |
| `/api/radar/status`                   | GET    | 傳回目錄、推薦、offers 和 Intel 的唯讀本機設定／快取狀態，不包含機密資訊。                           |
| `/api/radar/sync-all`                 | POST   | 在伺服器端執行目錄、推薦、舊版 offers、促銷和 Intel 的同步。傳回每個動態來源的狀態。                 |
| `/api/radar/local-model-state`        | GET    | 列出用於編輯／還原控制項的持久化覆寫項目和 tombstone。                                               |
| `/api/radar/local-model-state`        | PATCH  | 設定或清除經驗證的 `displayName`／`enabled` 覆寫欄位。                                               |
| `/api/radar/local-model-state`        | PUT    | 使用 `{ provider, modelId, tombstoned }` 建立或移除 tombstone。                                      |
| `/api/radar/local-model-state`        | DELETE | 清除可編輯的覆寫欄位，同時保留任何 tombstone。                                                       |

瀏覽器會與本機 OmniRoute 伺服器通訊。動態來源下載會在
`src/lib/radar/sync.ts`、`referralsSync.ts`、`offersSync.ts`、`promotionsSync.ts` 和
`intelSync.ts` 中於伺服器端執行。

當 `RADAR_ENABLED` 關閉時，所有 Radar 端點都會傳回 `404`（請參閱上方的
[Flag](#flag-radar_enabled-default-off)），並依照全存放庫的錯誤清理規則
（`docs/security/ERROR_SANITIZATION.md`），透過
`buildErrorBody()`／`sanitizeErrorMessage()` 處理路由錯誤回應。

### 驗證

所有 Radar 端點都需要透過 `isAuthenticated()`
（`src/shared/utils/apiAuth.ts`）進行驗證 — 可以是儀表板工作階段 Cookie，或具管理範圍的
API 金鑰；這與保護 `/api/settings/*` 其餘部分的閘門相同。旗標關閉時的 `404` 檢查一律會在
驗證檢查**之前**執行，因此在 `RADAR_ENABLED`
關閉的安裝中，不會僅為了得知該介面不存在而顯示驗證提示，且位元組內容保持完全相同；
旗標開啟後，未經驗證的要求會在任何資料庫讀取或寫入之前取得 `401`。

`GET /api/free-tier/summary` 提供儀表板使用的免費層目錄。
目前的 Radar 覆蓋資料可供所有呼叫者使用。當目前的覆蓋資料無法取得時，
會使用發行目錄作為後援。
現有的總計和 `perModel` 會遵循 `?excludeTosAvoid=1`。
執行個體的使用量和剩餘權杖僅在通過驗證時可用。

- `source` 提供目錄的 `kind`（`release` 或 `radar`）、`version`、
  `generatedAt` 和 `servedAt`（皆為 UTC）。對於發行版，`version` 為 `null`，
  而 `generatedAt` 是發行目錄的整理日期。
- `realTokens` 計算符合資格的週期性 tokens，每個共用配額只計算一次，
  不包括 ToS-`avoid` 項目。`socialGatedTokens` 回報受社群門檻限制的獨立總數。
  兩者皆使用提供時的目錄，並套用公開標題規則，不論查詢篩選條件為何。
- `rowSum` 包含 `row-sum-v1` 方法、`liveTokens`、`retiredTokens`、
  `totalTokens` 和 `retiredShare`。它會逐列加總週期性配額，包括符合資格的已結束方案。
  `rowSumSource` 指出資料來源或發行版計算方式。
  缺少或不受支援的資料來源方法會使用發行版計算方式。
  只有在 `rowSumSource` 符合 `source.kind` 時，客戶端才應將 row sum 與
  `realTokens` 並列顯示。
- 當提供時的 Radar 資料來源包含有效參考值時，`priceReference` 為
  `{ yearlyUsd, lifetimeUsd, checkedAt }`。否則為 `null`。`checkedAt` 使用
  `YYYY-MM-DD`。
- 每個 `perModel` 列都包含 `inRelease`，表示是否屬於隨附的免費模型目錄；以及
  `routable`，表示提供者是否屬於本機登錄表。
- `activePromotions` 從本機促銷快取回報 `{ tokens, count, nextExpiry, asOf }`。
  當 Radar 停用或快取無法使用時，值為 `null`。
  資格規則列於[促銷](#promotions)之下。

### 如何提交促銷線索

請使用 [GitHub 上的 Radar 促銷線索表單](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
告訴我們提供者的優惠方案。請輸入提供者名稱、其網站上的優惠連結，以及
優惠內容。如果提供者沒有優惠頁面，請連結至其首頁，並在詳細資料中說明
你在哪裡看到該優惠。

如果你知道結束日期，請一併填寫；也請填寫你在哪裡看到該優惠，以及獨立的來源連結（若有）。
請完成兩項確認。獎勵核取方塊為選填項目。
推薦連結和推薦計畫條款欄位皆為選填，且會公開顯示。

每條線索在任何優惠發布前，都會由人員進行檢查。

### 優惠俱樂部政策

1. 貼文是線索，不是證明。我們會在每項優惠列入清單前進行檢查。如果我們在提供者自己的網站上找到該優惠，就會加上「已驗證」標章以及檢查日期。如果無法在該網站上找到，仍可將其列入清單，但會標示為未驗證。
2. 可列入的內容：註冊額度、週期性額度、限時促銷、限時免費的模型、提供者官方推薦計畫提供的獎勵，以及我們自行協商的優惠。
3. 絕不列入的內容：第三方代碼、共用金鑰、縮短連結、提供者網域以外的連結、多帳號技巧、帳務漏洞、「連結你的錢包」優惠，以及任何需要第三方軟體的內容。只接受真正的優惠，不接受任何花招。
4. 部分連結是推薦連結，其中大多數是我們的連結。如果你推薦一項我們核准的優惠，並同時提供自己的推薦連結，只要該計畫條款允許公開發布，我們就會在該優惠上展示你的連結 7 天。之後，該優惠會恢復使用我們的連結或官方頁面。每個推薦連結都會在按鈕旁標示「推薦連結」，並在旁邊附上官方連結。我們只列出條款允許公開發布的推薦計畫。
5. 促銷不會改變我們的免費 token 數量。促銷有效期間，會以標示為額外優惠的形式顯示在官方數量之上，促銷結束後即會消失。只有提供者以 tokens 表示的促銷才會計入這項額外數量。美元額度仍以美元表示。
6. 機器人只負責尋找優惠。每項優惠都會由人員逐一核准。只有在優惠到期，或我們檢查的頁面連續兩次無法使用時，機器人才會移除優惠。
7. 預設情況下，我們不會保留提交線索者的姓名、帳號名稱或文字內容。想要獲得獎勵？請在線索表單中勾選方塊、加入你的推薦連結，或兩者都做。第一個提交後證實有效的優惠者，會在優惠上線後獲得獎勵。你提供的推薦連結會在該優惠上保留 7 天（見第 4 點），而計畫針對透過該連結完成註冊所支付的任何款項都會給你。兩個推薦欄位都會公開顯示，如同議題的其他內容。
8. 任何人都可以將優惠標記為「有效」或「已結束」。計數會顯示在卡片上，並在我們再次檢查該優惠時重新開始計算。當「已結束」票數達到三票以上且超過「有效」票數時，該優惠會移至我們檢查佇列的前端，並加上「我們正在檢查」的備註。投票絕不會移除優惠。我們不會儲存投票者的身分。投票只會保留一個混淆後的 ID，而防濫用限制會將你的 IP 位址以混淆形式保留 10 分鐘。

## 促銷活動

在 Radar 中開啟 **促銷活動**，即可查看簽署的 `GET /v1/promotions/latest`
摘要中的優惠。儀表板頁面為 `/dashboard/radar/offers`。頁面會在項目到期時
隱藏這些項目，並在摘要提供開始與結束日期時顯示它們。

每張卡片都會列出條件，包括必要卡片或電話號碼等門檻。僅能在提供者工具內取得的
優惠會顯示 **僅限在工具內** 標籤。卡片會根據 `verified` 顯示
**已在提供者頁面上驗證** 或 **未驗證**。檢查日期會另外顯示在
**已於提供者頁面上檢查，日期為** 或 **已手動檢查，日期為** 之後，具體取決於檢查方式。
以美元標示的額度會以美元顯示。
當卡片含有推薦連結時，**推薦連結** 會顯示在 **註冊** 旁邊。
**官方頁面（無推薦）** 連結會與其並列。

瀏覽器會讀取 `GET /api/radar/promotions` 以載入本機快取。它可以透過
`POST /api/radar/promotions/sync` 要求重新整理。`syncRadarPromotions()` 會在使用者選擇加入後下載
摘要，並在剖析及快取有效負載之前驗證簽章。
每小時排程器會在促銷活動快取至少已有六小時時重新整理一次。
摘要版本相同時會更新擷取時間。重新整理失敗時，快取仍可使用。

`GET /api/free-tier/summary` 會在 `activePromotions` 中個別計算有效促銷活動。
優惠符合資格的條件是：已開始、具有未來的結束日期、提供 API 權杖，且沒有
任何門檻。總和會接受每日、每月及一次性權杖數量。每日數量會使用 30 天計算。
對每個提供者而言，總和會取符合資格的最大數量。兩種驗證狀態都可能符合資格。
定期數值、`rowSum` 及 `socialGatedTokens` 會根據免費方案目錄計算。

---

## 雷達情報、支持者徽章與 CLI

情報是位於 `GET /v1/intel/latest` 的簽署成品。封閉的 `RadarIntelFeedSchema` 僅接受由私人策展人根據已確認的比較所推導、且歸 Radar 所有的 ELO 排名，以及根據已簽署目錄快照所推導的實際目錄年齡／數量差異。方法固定使用初始評分 1000 和 K=32。尚未確認任何比較時，空的排名仍屬有效；用戶端不會自行產生排名。

`syncRadarIntel()` 會在使用者選擇加入後下載公開資訊源，並在進行結構描述驗證前，使用 Ed25519 驗證完整的回應位元組。較新的版本會取代本機快照，而相同版本只會更新其擷取時間。上游 `404` 會回傳 `{ status: "unpublished" }` 並清除情報快取。其他 HTTP 錯誤則會保留快取。當本機狀態回報有可用快取時，主要 Radar 頁面會顯示情報連結。直接開啟 `/dashboard/radar/intel` 且沒有可用快照時，會顯示空白狀態。

`radar-supporter` 徽章用於表彰早期 Radar 支持者。現有的授予紀錄仍會保留。Radar 同步不再授予該徽章。

CLI 提供 `omniroute radar status` 和 `omniroute radar sync`。兩者都會與本機 OmniRoute API 通訊。`status` 讀取 `GET /api/radar/status`。`sync` 會傳送一次 `POST /api/radar/sync-all`，並輸出每個資訊源的結果。

---

## 推薦連結（免費額度）

Radar 會依照自身排程，從獨立的 `GET /v1/referrals/latest` feed
同步推薦連結。此 feed 不需 GitHub star 即可存取。

```ts
// GET /v1/referrals/latest 回應本文（Ed25519 簽署，使用與
// catalog feed 相同的固定金鑰）：
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — 具決定性：所有推薦
                                  // 連結中 updatedAt 的最大值，因此兩個相同的請求會產生完全
                                  // 相同的已簽署位元組／簽章
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure 以可選的揭露欄位擴充 RadarReferral。
```

本文不含 `tier` 欄位。`x-omniroute-feed-tier` 回應標頭是所提供層級的
來源（`referralsSync.ts::syncRadarReferrals`）；缺少或無法辨識的標頭會降級為
`"community"`，也就是權限最低的假設。`RadarReferralsFeedSchema`
（`src/lib/radar/referralsFeedSchema.ts`）會驗證整個本文。兩個清單都使用
`RadarReferralWithDisclosureSchema`，該 schema 以可選的
`officialUrl`、`userBenefit`、`projectBenefit` 和 `termsUrl` 欄位擴充
`RadarReferralSchema`。解析器會忽略格式錯誤的可選欄位，並保留該項目的其餘內容。每個推薦 URL 都必須使用 HTTPS。

`RadarFeedSchema`（`feedSchema.ts`）中舊有、嵌入 catalog 的 `referrals` 欄位仍
會保留，以向後相容於已快取的 catalog feed，但 `getRadarReferrals()`
不再讀取該欄位 — 請參閱下方的[存取器](#accessor)。

### 同步

`syncRadarReferrals()`（`src/lib/radar/referralsSync.ts`）是唯一會為推薦連結
存取網路的模組，完全比照 `syncRadar()` 的契約：功能旗標關閉 →
`disabled`；選擇加入為 false → `opt_out`；下載
`${RADAR_FEED_URL}/v1/referrals/latest`
（與 catalog 相同的 `RADAR_FEED_URL`／`RADAR_FEED_PUBKEY` fork 覆寫）；驗證
針對確切回應位元組的 Ed25519 簽章（`verifyFeedBytes`）；依據
`RadarReferralsFeedSchema` 驗證；並快取至 `radar_referrals_cache` 資料表
（遷移檔 `142_radar_referrals_cache.sql`）— 此資料表完全獨立於 catalog 的
`radar_feed_cache`。10 MB 回應上限和 `generatedAt` 下限會拒絕比快取內容更舊的
傳入 feed，以防止重播較舊的已簽署成品。時間戳相同時會接受：伺服器刻意讓
community 與 live 推薦變體使用相同的決定性 `generatedAt`，因此即使底層連結
集合未變更，已簽署的 payload 和提供的層級仍可變更。絕不拋出例外 — 一律回傳狀態物件；錯誤的 `reason` 絕不包含堆疊追蹤
資訊。

兩個觸發條件會讓推薦快取保持最新，且都獨立於 catalog 自身的 24 小時週期：

- **讀取時同步** — 選擇加入後，`GET /api/radar/referrals` 會在快取不存在或至少
  已經過 `REFERRALS_STALE_MS`（6 小時，
  `shouldSyncReferralsOnRead()`）時，於內嵌流程呼叫 `syncRadarReferrals()`，
  然後才提供回應。這能讓固定連結在下一次載入 dashboard 時「永遠保持最新」，不必等待任何背景計時器。
- **排程器側邊同步** — `radarSchedulerTick()`（`scheduler.ts`）會在 catalog
  使用的相同每小時 tick 上，獨立評估推薦連結是否過期，並在到期時呼叫
  `syncRadarReferrals()`。無論 catalog 本身是否在該 tick 到期，此流程都會執行，
  且絕不影響 `RadarTickResult` 的形狀（僅為盡力而為的側邊效果，發生錯誤時會吞除）。

### 存取器

`src/lib/radar/index.ts` 匯出兩個唯讀存取器。當功能旗標關閉、同步沒有同意、
或快取遺失或無效時，兩者都會回傳空結果。

- `getRadarReferrals()` 從 `radar_referrals_cache` 讀取固定連結和行銷活動，並使用
  `RadarReferralsFeedSchema` 驗證。`filterLiveCampaigns()` 會保留沒有結束日期的
  行銷活動，以及 `validUntil` 位於未來的行銷活動。行銷活動在結束時間到達時會從回應中移除。
- `getDefaultReferralFor(provider)` → 對該 provider 而言具有 `isDefault: true` 的
  `fixed` 推薦連結，或 `null`。只會查看 `fixed` — 行銷活動絕不會被用作 provider 的「預設」連結。

實際的「某個 provider 的預設推薦連結是哪一個」規則位於
`findDefaultReferral()`（`src/lib/radar/referrals.ts`），這是一個不含 **DB import**
的簡單純函式 — 可安全地匯入 `"use client"` 元件。`getRadarReferrals`／
`getDefaultReferralFor`（位於 `index.ts`）會引入 `@/lib/db/radar`，因此維持
為僅限伺服器端使用；providers dashboard 會直接匯入 `referrals.ts`，而非
`index.ts`（如下所述），以避免將 `better-sqlite3` 打包至瀏覽器。

### `GET /api/radar/referrals`

遵循所有其他 Radar 路由完全相同的閘道順序：`RADAR_ENABLED` 關閉 →
`404`（優先檢查，保持位元組完全相同的慣性）；未驗證 → `401`；否則在過期時
觸發讀取時同步（見上文），然後以
`{ fixed, campaigns, tier }` 回傳 `200` — `tier` 直接來自（可能剛更新的）
快取資料列，且純粹提供資訊用途。絕不直接代理 feed 伺服器 — 該路由自身的來源碼不包含 `fetch(` 呼叫；
網路存取只會在 `syncRadarReferrals()` 內發生，與 `/api/radar/catalog` 遵循相同的僅使用本機快取原則。

### Dashboard UI — `/dashboard/radar` 上的「免費額度」分頁

重複使用現有的 Radar 頁面（`src/app/(dashboard)/dashboard/radar/page.tsx`）作為
第二個分頁，而不是新增路由 — 對於一項只是頁面已擷取資料之變體的功能而言，
可減少路由／i18n 的涵蓋範圍。選擇加入後，分頁列會提供
**Catalog**（現有資料表）和 **免費額度**：

- `requiredAction` 開頭為 `Referral link · Prefer no referral?` 的卡片會在
  **Sign up** 旁顯示 **Referral link**，並在旁邊顯示 **Official page (no referral)**。
  當 `userBenefit` 不存在或為 `null` 時，官方連結為主要連結。若有方案條款，
  則會有其專屬連結。
- 動作以 `No referral ·` 開頭的卡片只顯示官方連結。舊版卡片會顯示原有的指示
  以及 **Claim credits** 連結。
- 活動在有結束日期時會顯示該日期。連結會在新分頁中開啟，並使用
  `noopener noreferrer`。

### 提供者標頭

提供者名稱會連結至官方網站。當有推薦連結時，
`ReferralDisclosure` 會在 **Sign up** 旁顯示 **Referral link**。官方頁面是主要
動作。若有方案條款，則會有其專屬連結。

`ProviderDetailPageClient` 會從 `GET /api/radar/referrals` 讀取固定清單。
當 Radar 項目的 kind 為 `fixo`、`isDefault` 為 true、
`referralDisclosureOf(requiredAction)` 回傳 `"referral"`，且存在
`officialUrl` 時，該項目會提供標頭連結。其官方 URL 和推薦連結優先於目錄連結。

若沒有符合條件的 Radar 項目，`resolveProviderHeaderLinks()` 會使用目錄中的
`website` 和選用的 `referral`。這涵蓋停用 Radar、未取得同意的同步作業、空的
快取，以及沒有預設推薦連結的提供者。舊版贊助商連結會使用目錄 URL。

`ProviderSchema` 會驗證提供者常數中選用的 `referral` 欄位：

- `url` 是 HTTPS 推薦 URL。
- `userBenefitKey` 是英文 UI 訊息中的索引鍵，或為 `null`。
- `termsUrl` 是方案條款所需的 HTTPS URL。

---

## 如何自行託管 Feed

想要完全控制目錄的分叉或自託管者可以發布自己的提要，而無需接觸客戶端程式碼。任何為每個路徑設定回應標頭的靜態主機都可以為其提供服務。

1. 建構滿足`RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) 和`schemaVersion: 2` JSON目錄。為每個新快照指定比之前更高的`version` 。請參閱[版本地板](#version-floor)。
2. 使用 Ed25519 金鑰對對確切的文件位元組進行簽署。使用`x-omniroute-feed-signature`回應標頭中的 base64 簽章在`GET /v1/catalog/latest`上提供檔案。將文件及其簽名一起發布，因為OmniRoute拒絕與其簽名不匹配的正文。將`x-omniroute-feed-tier`也設定為`community` 。如果沒有該標頭， OmniRoute將使用簽名正文的`tier`欄位。 OmniRoute發送`x-omniroute-radar-schema: 2`和目錄請求，靜態主機可以忽略它。
3. 將`RADAR_FEED_URL`設定為新的基礎URL ，將`RADAR_FEED_PUBKEY`設定為符合的公鑰（base64-DER SPKI或PEM） —請參閱[環境變數參考](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)。
4. 啟用雷達螢幕後，透過`POST /api/radar/settings` (`{ optIn: true }`) 選擇加入。

無需更改其他程式碼— `verifyFeedBytes()`自動選擇覆蓋（ `src/lib/radar/pinnedKeys.ts`中的`getFeedPublicKeys()` ），且版本比較、架構驗證和合併規則同樣適用於自架提要。

建議連結（請參閱上面的[建議連結（免費積分）](#referral-links-free-credits) ）是一個單獨的可選工件：僅服務`/v1/catalog/latest`分叉仍然可以完全工作— `syncRadarReferrals()`在`404`上從`/v1/referrals/latest`降級為`{ status: "error" }` ，並且快取只是保持為空，因此`GET /api/radar/referrals`不斷返回`{ fixed: [], campaigns: [], tier: null }`而不是使頁面的其餘部分失敗。要同時提供推薦連結，請提供滿足`RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) 的`GET /v1/referrals/latest`並使用與目錄提要相同的 Ed25519 密鑰對對其進行簽名。

促銷使用可選的`GET /v1/promotions/latest`工件。在`src/lib/radar/promotionsSchema.ts`中提供`parseRadarPromotionsFeed()`接受的形狀。將`x-omniroute-feed-tier`回應標頭設為`live`並使用相同的金鑰對確切的位元組進行簽署。

英特爾以同樣的方式是可選的。自託管者可以使用`RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) 提供`GET /v1/intel/latest`服務，並使用共享的 Ed25519 金鑰對確切的位元組進行簽署。來自此端點的`404`會清除本機 Intel 快取。

---

## 相關文件

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — `/api/radar/*` 路由所遵循的錯誤回應模式。
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` 參考。
