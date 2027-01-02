# RTK Compression (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md)

---

RTK 壓縮是 OmniRoute 針對終端機與工具輸出、可感知命令的壓縮引擎。它專為程式設計代理工作階段而設計，因為其中大部分的上下文增長來自測試日誌、建置輸出、套件管理器雜訊、shell 逐字記錄、Docker 輸出、git 輸出及堆疊追蹤。

RTK 可以透過 `defaultMode: "rtk"` 直接執行，也可以作為堆疊管線的第一個步驟，通常為：

```txt
rtk -> caveman
```

此順序會先壓縮充滿雜訊的機器輸出，再讓 Caveman 精簡其餘文字。

上游 RTK 報告可節省 `60-90%` 的命令輸出。其 README 中的範例工作階段從約 `~118,000` 個標準權杖減少至約 `~23,900` 個 RTK 權杖，節省了 `79.7%`（約 `~80%`）。OmniRoute 使用該上游平均值，搭配 Caveman 輸入壓縮來計算堆疊節省量：

```txt
RTK 平均：      節省 80%
Caveman 輸入： 節省 46%
堆疊：          1 - (1 - 0.80) * (1 - 0.46) = 節省 89.2%
範圍：          1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## 壓縮內容

內建目錄目前提供 56 個篩選器，涵蓋以下類別：

| 類別      | 範例                                                          |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`、`git branch`、`git diff`、`git log`             |
| `test`    | Vitest、Jest、Pytest、PHPUnit、Playwright、Go、Cargo 測試     |
| `build`   | TypeScript、ESLint、Biome、Prettier、Vite、Webpack、Turbo、Nx |
| `package` | `npm install`、`npm audit`、`pip`、`uv sync`、Poetry、Bundler |
| `shell`   | `ls`、`find`、`grep`、通用 shell 日誌                         |
| `docker`  | `docker ps`、Docker 日誌                                      |
| `infra`   | Terraform、OpenTofu、`systemctl status`                       |
| `generic` | JSON 輸出、堆疊追蹤、通用輸出後備方案                         |

`open-sse/services/compression/engines/rtk/commandDetector.ts` 中的偵測器會在選擇篩選器之前先對輸出進行分類。當僅憑命令類別不足以判斷時，篩選器也可以透過命令模式或輸出正規表示式來比對。

## 篩選器解析

RTK 會依照以下順序載入篩選器：

1. 來自 `.rtk/filters.toml` 和 `.rtk/filters.json` 的專案篩選器，僅在受信任時載入。
2. 來自 `DATA_DIR/rtk/filters.toml` 和 `DATA_DIR/rtk/filters.json` 的全域篩選器。
3. 來自 `open-sse/services/compression/engines/rtk/filters/` 的內建篩選器。

在相同範圍內，RTK TOML schema v1 篩選器的優先順序高於 OmniRoute JSON 篩選器。TOML `match_command` 運算式會在命令類型比對之前檢查，因此匯入的命令特定篩選器可覆寫該範圍內更廣泛的篩選器。無論檔案格式為何，專案範圍的優先順序仍高於全域範圍。

專案篩選器刻意受到信任機制管控，因為正規表示式篩選器可以改變工具輸出呈現給代理的方式。符合以下任一條件時，專案篩選器檔案會被接受：

- `rtkConfig.trustProjectFilters` 為 `true`。
- 已設定 `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`。
- `.rtk/trust.json` 包含專案篩選器檔案相符的 SHA-256 雜湊值。

信任檔案範例：

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

雜湊值彼此獨立：`filtersSha256` 信任 `.rtk/filters.json`，而 `filtersTomlSha256` 信任 `.rtk/filters.toml`。編輯任一檔案只會使其本身的信任項目失效。全域檔案由管理員安裝，並沿用現有的全域篩選器信任行為。

自訂篩選器可以是單一篩選器物件或篩選器物件陣列。無效的自訂篩選器會被略過，並由 `/api/context/rtk/filters` 診斷功能回報。無效的內建篩選器則會立即失敗。

## RTK TOML schema v1 相容性

OmniRoute 可以使用 RTK TOML schema v1 剖析、驗證、測試及安裝宣告式篩選器檔案。
支援的欄位包括 `description`、`match_command`、`strip_ansi`、`filter_stderr`、
`strip_lines_matching`、`keep_lines_matching`、`replace`、`match_output`、`truncate_lines_at`、
`head_lines`、`tail_lines`、`max_lines`、`on_empty`，以及 `[[tests.<filter>]]` 內嵌測試。
未知欄位、無效或不安全的正規表示式、同時使用移除與保留規則、超過
1 MiB 的檔案，以及對未知篩選器的參照，都會被拒絕。內嵌測試失敗的檔案仍可進行
驗證以供檢查，但無法安裝或載入。自訂檔案載入失敗時仍採用
失敗開放（fail-open）方式：略過無效檔案，其餘篩選器會繼續運作。

OmniRoute 會在用戶端已擷取工具輸出後才收到該輸出，因此 `filter_stderr = true`
無法變更程序的擷取行為。此欄位會被接受但不執行任何操作，且驗證會傳回警告。
這刻意被描述為 **RTK TOML schema v1 相容性**，而不是與 RTK 執行檔、shell 掛鉤、
Rust 命令實作或其信任存放區配置完全相容。

儀表板的進階 RTK 檢視接受貼上或上傳的 TOML。驗證為唯讀操作。
安裝時會以限制性權限將內容不可分割地寫入 `DATA_DIR/rtk/filters.toml`，並重新整理
即時篩選器目錄，無需重新啟動。取代現有檔案需要明確確認 `overwrite`，
並會先建立 `DATA_DIR/rtk/filters.toml.bak`。

## 篩選器 DSL

篩選器使用 [壓縮規則格式](./COMPRESSION_RULES_FORMAT.md) 中所述的 JSON schema。
執行階段會依序套用下列階段：

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> 捨棄/包含行
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

重要欄位：

| 欄位                         | 用途                                   |
| ---------------------------- | -------------------------------------- |
| `rules.stripAnsi`            | 在比對前移除終端機色彩／控制序列       |
| `rules.filterStderr`         | 在比對／篩選前正規化常見的 stderr 前綴 |
| `rules.replace`              | 依序套用正規表示式取代                 |
| `rules.matchOutput`          | 當輸出符合已知條件時傳回精簡摘要       |
| `rules.matchOutput[].unless` | 存在錯誤／失敗模式時略過捷徑           |
| `rules.dropPatterns`         | 移除干擾性行                           |
| `rules.includePatterns`      | 優先保留可採取行動的行                 |
| `rules.collapsePatterns`     | 收合重複的相符行                       |
| `rules.deduplicate`          | 各篩選器可選擇啟用：收合連續的重複行   |
| `rules.truncateLineAt`       | 以 Unicode 安全的方式逐行截斷          |
| `rules.onEmpty`              | 所有行都被篩除時顯示的備援訊息         |
| `tests[]`                    | 驗證閘門使用的內嵌範例                 |

內建篩選器應包含內嵌 `tests[]` 範例。自訂篩選器也應包含這些範例，
尤其是在跨專案共用時。

## 行去重（兩層）

RTK 會在兩個獨立層級合併重複行：

1. **各篩選器的 `deduplicate`（選用，預設為 `false`）。** 篩選器可設定 `rules.deduplicate: true`，
   以在截斷之前，合併_該篩選器所比對輸出內_連續的重複行。
   此處理在 `lineFilter.ts` 內執行。對於舊版篩選器，若篩選器定義了
   `collapsePatterns`，則會自動啟用此功能。結構描述：位於
   `open-sse/services/compression/engines/rtk/filterSchema.ts` 中的 `deduplicate: z.boolean().default(false)`。
2. **引擎全域的 `deduplicateThreshold`（預設為 `3`）。** 所有篩選器執行完畢後，引擎會合併
   整個結果中任何連續出現 `>= deduplicateThreshold` 次的相同行
   （`deduplicateRepeatedLines`，套用於 `engines/rtk/index.ts`）。正規化時，該值會限制在 2–100 之間。

各篩選器處理會先執行（在篩選器內），引擎全域處理則最後執行（針對合併後的
輸出），因此兩者可組合運作而不會重複計算。

## 行分組（`enableGrouping`）

當 `rtkConfig.enableGrouping` 為 `true`（預設為 `false`）時，RTK 會對去重後的結果額外執行一次 `groupSimilarLines`
處理，合併連續且_近似等價_（而非位元組完全相同）的行。`rtkConfig.groupingThreshold`（預設為 `3`）是觸發
分組的最小連續行數。這是 `deduplicateThreshold` 在結構層面的對應機制：去重處理完全相同的重複內容，
分組則處理「形態相同但有細微差異」的內容。這兩個旗標都屬於儲存在 `key_value` 資料表中的 `rtkConfig` JSON
（請參閱上方的「設定」），因此設定會在重新啟動後保留。

## 結構渲染器（選擇加入）

工具結果可以透過其格式進行總結，而不是透過過濾器進行切割。預設此功能處於關閉狀態，並且需要以下所有功能：功能標誌`OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` （請參閱[功能標誌](../reference/FEATURE_FLAGS.md)）、 `rtkConfig.enableRenderers: true`、 `rtkConfig.applyToToolResults: true`以及壓縮策略允許RTK的請求（ `safe`請求從不運行RTK，因此它永遠不會到達此路徑）。關閉其中任何一個後，輸出的位元組與傳統管道相同。每個請求在壓縮入口點讀取一次該標誌，並與請求一起傳送到記憶密鑰和壓縮工作器；無法從`stepConfig`設定。

第一種格式是統一的`git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`)。它保留每個檔案頭、重要元資料（創建、刪除、重新命名、複製和模式更改的檔案）、每個大塊頭和每個更改的行，添加根據整個輸入計算的每個檔案的`# +N -M`計數，並刪除 blob id 和未更改的上下文。 Dispatch 位於`engines/rtk/renderers/structural.ts`：

- 它在任何過濾器、重複資料刪除或截斷之前在原始輸出上運行。接受的摘要直接進入代幣會計和原始輸出保留。
- 如果有的話，格式來自相關的 shell 指令 (`git diff` / `git show`)，否則來自第一行的 diff 簽章。非 shell 工具、輔助文字和程式碼區塊永遠不會路由到這裡，但有一個例外：本機`Grep`工具（請參閱下面的「搜尋匹配項」），按工具名稱選擇；在回應正文中，只有符合條件的`local_shell_call_output`才是。與以前一樣，標記為`is_error: true`或攜帶`cache_control` Anthropic `tool_result`區塊將原封不動地返回。
- 返回無法忠實總結的已識別差異**不變**：組合（合併）差異、衝突標記、二進位部分（`Binary files … differ`、 `GIT binary patch`）、宣告行數不符的區塊、字差異輸出（`--word-diff`、 `--color-words`或沒有更改行的區塊）、截斷的部分或尾隨文字。當摘要超過`maxLinesPerResult` / `maxCharsPerResult` （在`effectiveMaxLines`的強度縮放之後，它永遠不會低於一行，因此`0`的`maxLinesPerResult`在這裡是一行預算；在遺留路徑上，它會削減任何超過一行的輸出，但保留完整的頭部和尾部）或在標記中不小於時，同樣適用。
- 分析上限：一行輸入超過 512 個KiB、8,192 行或 16 KiB （UTF-8位元組）會跳過解析器並使用舊版RTK；記錄規則`rtk:structural:over-budget`，以便可以測量發生率。
- 與命令相符的項目或全域過濾器、任何明確啟用的過濾器或明確停用的匹配過濾器都會保留舊路徑。 `rtkConfig.renderers`允許清單與格式名稱（`git-diff`、 `shell-grep`、 `git-status`、 `docker-logs`、 `json-output`、 `aws`、測試輸出的執行程式名稱以及下面的清單格式）進行比對。

### 文件清單

`engines/rtk/renderers/fileListing.ts`總結目錄和文件列表。每個名字和路徑都被保留；僅刪除不攜帶路徑資訊的列。將名稱列入白名單。

| 來源（`rtkConfig.renderers`名稱）       | 認可者                                                                                                                                                                | 概括                                                                                                                                                                                    |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                    | 與包含`l`的短選項簇相關的指令                                                                                                                                         | `total`行，然後每個條目`mode size name` （符號連結保留`name -> target`）。連結計數和日期被刪除；每行上相同的owner/group都會成為一個`owner:group`行，否則它會保留在每個條目中。          |
| `find` (`shell-find`)                   | 相關指令                                                                                                                                                              | 依目錄分組的路徑為`dir/ (N)`加上 N 個縮排名稱（依首次出現的順序）。條目少於 3 個的目錄保留其完整路徑。                                                                                  |
| `tree` (`shell-tree`)                   | 相關命令，或（無命令）根行、第 2 行上的連接器以及計數匹配的頁腳                                                                                                       | 每層兩個空格而不是繪製字元（Unicode、 ASCII和不間斷空格佈局）， `/`在有子目錄之後，頁腳逐字保留。                                                                                       |
| 本機`Glob`和目錄列表 (`native-listing`) | 工具名稱`glob`、 `glob_file_search`、 `ls`、 `list`、 `list_dir`、 `list_directory`、 `listfiles`、 `list_files`、 `find_files`、 `file_search`或`dir` （任意大小寫） | 每行一條路徑，可選擇位於計數必須匹配的`Found N files`標頭後面。與`find`一樣分組，但當目錄變更時，路徑運行結束，因為 Glob 結果的順序是有意義的。 `tool_result` /工具訊息信封從未被觸及。 |

返回列表**不變**當任何行未分類時：診斷（`find: …: Permission denied`、 `ls: cannot open …`）、截斷註釋、搜尋匹配（`path:12:text` `-F`、錯誤的`Found N`或樹頁腳計數、混合CRLF/LF結尾（單獨的CR可能是名稱的一部分）或更改佈局的選項（`ls -i` `-print0` `-R` `-printf` `--full-time`、 `tree -f` `-s` `find -exec` `-ls` `-J` CRLF列表是用LF讀取和總結的。沒有`-l`的`ls`、除`head`/`tail`/`sort`/`uniq`/`cat`之外的任何內容的管道以及沒有相關命令的`find`或`ls`結果保留在舊路徑上。如果沒有保存令牌，或超出RTK行和字元限制，則也會保留原始內容。

### 搜尋匹配項（`rg`、 `grep`、 `ag`、本機`Grep`）

`renderSearchMatches` （`renderers/searchMatches.ts`，格式`shell-grep`）總結內容模式搜尋輸出，其中每一行都是`path:line:text` （`rg -n`， `grep -rn`）。每個文件，按照首次看到的順序，它保留路徑、匹配總數、前五個匹配逐字記錄（包括行號）和`(+N omitted)`計數；一行`N matches in M files`標題可打開摘要。該命令是從相關的 shell 呼叫（`rg`、 `grep`、 `ag`）中識別的，輸出也必須像匹配列表一樣打開，否則將運行舊路徑。對於`rg`和`grep`該指令還必須要求提供行號（`-n`、 `--line-number`、 `--vimgrep`；最後一個`-n` / `-N` / `--no-line-number`獲勝）：如果沒有它們，數字前綴就是檔案內容，而不是位置，因此輸出回傳不變。

本機`Grep`工具以其工具名稱（不區分大小寫）透過`structural.ts`中的`NATIVE_TOOL_ROUTES`進行路由，因為RTK從不在非 shell 工具上執行 shell 過濾器。內容模式輸出以相同的方式總結；可選的`Found N matches`標頭和`[Showing results with pagination = …]`頁腳被逐字保留，因此信封得以保留。 `files_with_matches`、 count 和「無匹配項」輸出不會像匹配列表一樣打開並保留在舊路徑上。

渲染器驗證整個清單並拒絕不適合的第一行：上下文行（`path-12-text`）或`--`分隔符號、 `Binary file … matches`通知、 I/O錯誤（例如`rg: … No such file or directory`、空白行、非數字行欄位或帶有不明確冒號的路徑（ Windows磁碟機路徑）。因此，以有效行開始並以未知行結束的清單會完整返回，而不會返回部分計數。

### Git 狀態（`git status --porcelain`、 `--short`）

`renderGitStatus` （`renderers/gitStatus.ts`，格式`git-status`）只接受文字 v1 形狀：可選的`## branch`行，然後是`XY path`條目。它逐字保留分支行並將條目分為`staged`、 `unstaged`、 `unmerged`、 `untracked`和`ignored`，每個條目都有其總數。在兩個軸 (`MM`) 上更改的檔案出現在兩個軸下方，並帶有每個軸的字母；重新命名和複製保留雙方（`R old.ts -> new.ts`）。完整列出已暫存、未暫存和未合併的條目；未追蹤和忽略的文件按目錄分組，包含總數及其前三個名稱。引用的路徑（帶有空格或特殊位元組的名稱）以書面形式列出，從不重新分組。

該指令必須要求這種格式（`--porcelain`、 `--porcelain=v1`、 `-s`、 `--short`）；人類可讀的`git status`保留在遺留路徑上。 `-z`輸出（NUL分隔）、瓷器 v2、顏色代碼、未知狀態字母、無雙方的重命名、第一行後的`##`行或任何雜散行均完整返回： `-z`和 v2 單獨從命令中識別，因此它們永遠不會到達截斷過濾器。

### 測試運行器輸出（Vitest、 Jest 、 pytest ）

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) 總結了已證明通過的測試運行。格式由相關指令命名（`vitest`、 `jest`、 `pytest`，也位於`npx`、 `pnpm exec`、 `yarn`、 `python -m`和`uv run`後面）；像`npm test`這樣的套件腳本僅在輸出本身辨識執行器時進行路由。沒有命令就無法猜測。 `rtkConfig.renderers`白名單名稱為`test-vitest`、 `test-jest`和`test-pytest`，接受的摘要標示為`rtk-render:test-summary`。

- **保留：**跑者自己的總成績（Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items`和最後的`N passed, M skipped in Xs`行），在一行註記後面省略的進度行數。通過每個檔案、每個測試和進度點行都會被刪除。
- **分類嚴格。**讀取輸出時刪除了ANSI程式碼（摘要中不包含任何內容），且每個非空行都必須是跑步者為透過跑步列印的行。跑步者的計數必須彼此一致（聲明的總數等於結果）並與進度線一致（pytest 點和`PASSED`行與最終計數相對應， Vitest和 Jest 每個文件行與文件和套件計數一致），並且必須提供最終摘要。接受`failed: 0` / `0 failed` ；任何大於零的失敗或錯誤計數都不是。 `renderTestGreen` (`hasFailureSignal`) 的故障防護會在保留的線路上運作。
- **其他任何內容都會完整返回**，不交給遺留過濾器：失敗、快照差異或堆疊追蹤、控制台或`stdout |`區塊、pytest 警告、覆蓋率表、遺失或截斷的摘要、詳細的 Jest 標題、xdist 或監視模式輸出、終端重畫程式碼（遊標移動、擦除行）、混合運行程序格式或不相加的計數。
- 上面分析上限的輸入仍然使用舊版RTK （上限記錄`rtk:structural:over-budget`的測試命令）。

**重複日誌**（`docker logs`、 `docker compose logs`； `engines/rtk/renderers/repeatedLogs.ts`，格式名稱`docker-logs`）。格式僅來自相關指令。渲染器將一系列位元組相同、連續且常規的`>= 3`行（等級`TRACE`、 `DEBUG`、 `INFO`、 `NOTICE`，帶有可選的 compose 前綴和時間戳記）折疊到第一行加上`[N repetições omitidas]`，其中`N`是刪除的行數。它使用舊版重複資料刪除器使用的相同幫助器 (`identicalRunLength`) 來計算運行，其輸出未更改。其他所有內容都按順序逐字複製：診斷等級（`WARN`、 `ERROR`、 `FATAL`等）（即使重複）、例行行，從共享嚴重性詞彙中提到故障詞或攜帶結果（`started`、 `finished`、 `listening`等）、連續行（堆疊幀、有效負載、空幀）以及擁有連續行的例行記錄。由任何其他線分隔的兩個突發將單獨計數。已包含形狀類似於省略標記的線條的輸入是不明確的，並且會原封不動地返回，任何沒有運行折疊的文本也是如此。

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) 壓縮一份縮排的JSON文件。它使用`JSON.parse`驗證整個文本，然後透過線性字串感知掃描僅刪除標記（空格、製表符、 CR、 LF）之間的空格，因此輸出不是重新序列化：鍵順序、重複鍵、數字詞素（`9007199254740993`、 `1.50`、 `1E+400`）和字串轉義符在輸入時逐字節輸出，並且保留字串內的空格。

- 路由：相關指令必須是`jq`、 `cat <file>.json`或`aws`沒有`--output`標誌或`--output json` （任何其他`--output`保留在舊路徑上）。文字必須以`{`或`[`開頭。沒有命令的呼叫永遠不會路由到JSON。 `rtkConfig.renderers`允許清單與`jq`/`cat`的`json-output`和`aws`的`aws`匹配，與舊檢測器使用的名稱相同。
- 傳回已經緊湊的JSON或沒有要刪除的空格的文件**不變**。沒有採樣或遺漏模式。
- 不完全是一個有效文件的文字（截斷的、尾隨逗號、多個串聯文件、尾隨單字）將原樣傳回。
- 與任何其他格式一樣，不適合`maxCharsPerResult`壓縮文件將原樣傳回。
- 超過分析上限（512 KiB、8,192 行、一行 16 KiB ）的輸入將轉到舊版RTK而不呼叫解析器 (`rtk:structural:over-budget`)。
- 啟用結構路徑後，路由到JSON呼叫將不再到達舊版`structured-table`渲染器： JSON物件陣列會與每一行和每一列進行壓縮，或保持完整，而不是剪下到表中。表渲染器未更改，仍服務於所有其他情況（標記關閉、超出預算輸入、不同的命令）。

## 程式碼註解移除（`stripCodeComments` / `preserveDocstrings`）

啟用 `rtkConfig.applyToCodeBlocks` 時，RTK 也可以從有圍欄的程式碼區塊中移除註解：

- `stripCodeComments`（預設為 `false`）— 選用。設為 `true` 時，RTK 會移除 JavaScript
  與 TypeScript 有圍欄區塊中的註解。過去系統雖然會讀取此旗標，但從未實際套用，因此預設值仍為
  「保留」，以避免在正式環境中產生未告知的變更。
- `preserveDocstrings`（預設為 `true`）— 移除註解時，會保留 JSDoc/`/** … */` 區塊註解
  （它們所包含的 API 文件價值高於其占用的位元組成本）。設為 `false` 也會移除這些註解。

註解移除功能實作於 `open-sse/services/compression/engines/rtk/codeStripper.ts`。它使用
**TypeScript 解析器**（而非正規表示式），因此字串、範本與正規表示式常值絕不會被誤認為
註解；偵測到 JSX 時，則會完全中止處理（因此絕不會破壞 JSX 運算式容器中的註解）。
目前，註解移除僅適用於 **JavaScript 與 TypeScript** — 移除器的 `CodeLanguage` 集合中其他
語言（Python、Rust、Go、Ruby、Java）會執行空白行與空白字元合併，但不會移除註解。經移除處理的區塊執行會在
`rulesApplied` 中標記為 `rtk:code-strip`。

> **注意 — GCF／表格式編碼是另一個獨立引擎。** RTK **不**包含「GCF」
> （Graph Compact Format）表格式／欄式 JSON 編碼器。該編碼器取代了舊有的
> `omni-tabular` 編碼器，位於 **headroom** 引擎中
> （`open-sse/services/compression/engines/headroom/`，內附的編解碼器位於
> `headroom/gcf/`）。它與本文記載的 RTK 篩選器管線無關。

## 設定

全域設定可透過 `/api/settings/compression` 取得。RTK 專屬設定也可透過
`/api/context/rtk/config` 取得。

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` 和 `disabledFilters` 使用篩選器 ID，例如 `test-vitest` 或 `git-diff`。

完整的 `rtkConfig` 結構由
`open-sse/services/compression/types.ts` 中的 `RtkConfig` / `DEFAULT_RTK_CONFIG` 定義。整個物件會以單一 JSON 值持久化儲存在
SQLite 的 `key_value` 資料表中，其中 `namespace = "compression"`、`key = "rtkConfig"`
（`src/lib/db/compression.ts`），並在讀取時由 `normalizeRtkConfig` 正規化。因此，下列每個欄位
——包括 `enableGrouping`、`groupingThreshold`、`stripCodeComments` 和 `preserveDocstrings`——
都會透過相同的儲存區往返處理，並在重新啟動後保留。

| 鍵                     | 預設值  | 用途                                                             |
| ---------------------- | ------- | ---------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | 整個引擎：要折疊的最少連續相同行數（限制為 2–100）               |
| `enableGrouping`       | `false` | 選擇啟用：折疊連續且近似等同的行                                 |
| `groupingThreshold`    | `3`     | 觸發分組所需的最少連續相似行數                                   |
| `stripCodeComments`    | `false` | 選擇啟用：移除圍欄程式碼區塊中的註解（需要 `applyToCodeBlocks`） |
| `preserveDocstrings`   | `true`  | 移除註解時，保留 JSDoc/`/** … */` 區塊                           |

## API

| 路由                               | 方法 | 用途                               |
| ---------------------------------- | ---- | ---------------------------------- |
| `/api/context/rtk/config`          | GET  | 讀取 RTK 設定                      |
| `/api/context/rtk/config`          | PUT  | 更新 RTK 設定                      |
| `/api/context/rtk/filters`         | GET  | 列出篩選器目錄與載入診斷資訊       |
| `/api/context/rtk/import`          | POST | 驗證或安裝 RTK TOML schema v1 檔案 |
| `/api/context/rtk/test`            | POST | 預覽一個文字酬載的 RTK 壓縮結果    |
| `/api/context/rtk/raw-output/[id]` | GET  | 讀取已保留且經過遮蔽處理的原始輸出 |
| `/api/compression/preview`         | POST | 預覽任意壓縮模式                   |

RTK 測試酬載：

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

壓縮預覽酬載：

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

管理路由需要儀表板管理驗證或相符的 API 金鑰原則。

RTK TOML 驗證酬載：

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

使用 `"action": "install"` 來全域安裝已驗證的檔案。只有在檢閱並確認要取代現有的全域檔案後，
才加入 `"overwrite": true`。

## 原始輸出復原

RTK 通常僅傳回壓縮後的文字。為了偵錯，`rawOutputRetention` 可保留經過遮蔽處理的原始輸出：

| 值         | 行為                                        |
| ---------- | ------------------------------------------- |
| `never`    | 不保留原始輸出                              |
| `failures` | 僅保留可能發生失敗的輸出                    |
| `always`   | 經過遮蔽處理後，保留每一筆 RTK 壓縮原始輸出 |

保留的檔案會寫入：

```txt
DATA_DIR/rtk/raw-output/
```

機密資訊會在持久化前進行遮蔽，包括常見的 bearer 權杖、API 金鑰、Slack 權杖、AWS 存取金鑰，以及賦值形式的 `token=...`、`secret=...`、`password=...` 值。分析資料僅儲存指標 ID、大小及雜湊中繼資料。

## 驗證門

集中驗證門運行內建的內聯過濾器測試，而無需使用外部命令：

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

更廣泛的RTK門是：

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

釋放前運轉寬壓縮門：

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## 擴充 RTK

1. 新增或更新篩選器 JSON 檔案。
2. 至少加入一個可證明重要行為的 `tests[]` 範例。
3. 針對新的命令系列，在 `tests/unit/compression/fixtures/rtk/` 下新增 fixture。
4. 引入新的輸出類別時，新增命令偵測涵蓋範圍。
5. 執行驗證關卡與完整 RTK 關卡。
6. 如果篩選器是專案本機專用，請提交 `.rtk/filters.json`，並僅在審查後更新 `.rtk/trust.json`。

---

## 強度等級 (v3.8.16 +)

RTK支持**3 個強度級別**之間的權衡**壓縮攻擊性**和**安全**。等級透過引擎配置中的`config.intensity`設定。

### 3個級別

| 等級                | 線路預算 (`maxLinesPerResult` x) | 保留頭/尾 | 代幣節省 | 風險   | 最適合                   |
| ------------------- | -------------------------------- | --------- | -------- | ------ | ------------------------ |
| `minimal`           | x1.5（預設 120 行 180 行）       | 24 / 24   | ~20-40%  | 很低   | 具有關鍵背景的生產       |
| `standard` （預設） | x1（120 行）                     | 24 / 24   | ~50-70%  | 低的   | 每日編碼課程             |
| `aggressive`        | x0.5（60 行）                    | 16 / 16   | ~70-90%  | 中等的 | 長時間會話，最大程度節省 |

強度僅縮放**line/char預算**。它不是一個安全開關：每個過濾器階段都在每個層級運行，因此`minimal`仍然會刪除過濾器的`dropPatterns`匹配行，並且仍然套用其`includePatterns`。

### 截斷發生的地方

預算在`open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`) 中計算，在呼叫站點 (`index.ts:369-374`) 上縮放到`maxLinesPerResult` / `maxCharsPerResult`，並由`smartTruncate()` (`engines/rtk/smartTruncate.ts`) 強制執行：

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

兩者都**頭**和**尾巴**每個部分的內容都被保留；當截斷開始時，中間內容將被刪除。嚴重性行和與過濾器的`preserve.*Patterns`匹配的行保留在這些切片之外，並且`[rtk:truncated N lines]`標記在字元傳遞後重新計數，因此文字中的數字始終與缺少的數字匹配。

當`maxLinesPerResult`等於`1`或更大時，縮放後的預算對於完整的頭部和尾部來說太小，最終的上限會按比例縮小，直到它們適合（包括標記線）。嚴重性線仍排在首位，因此包含許多嚴重性線的產出可能會比預算長。這行步驟總是留下第一行和最後一行，所以它的最小結果是三行；字元限制還可以進一步削減。 `0`保留完整的頭部和尾部，並且過濾器自己的`headLines` / `tailLines`永遠不會縮小。

### 哪些內容保留，哪些內容刪除

| 內容                 | 最小的   | 標準     | 挑釁的   |
| -------------------- | -------- | -------- | -------- |
| 錯誤/堆疊追蹤        | 保留✅   | 保留✅   | 保留✅   |
| 測試失敗             | 保留✅   | 保留✅   | 保留✅   |
| 建構錯誤             | 保留✅   | 保留✅   | 保留✅   |
| 測試通過（詳細）     | 保留✅   | 🟡崩潰了 | 🟡崩潰了 |
| 例程輸出（資訊日誌） | 🟡崩潰了 | 🟡崩潰了 | ❌掉落   |
| 進度條               | 🟡崩潰了 | ❌掉落   | ❌掉落   |
| 橫幅 / ASCII藝術     | 🟡崩潰了 | ❌掉落   | ❌掉落   |

### 生產線階段的保證

- **結果線仍然存在。**退出狀態列 (`exit code 0` / `exit code 1`)、大寫狀態標記（例如通過檢查時打印的腳本）以及管道自己的`[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`標記不受`dropPatterns`約束，始終由`includePatterns`保留，並且從不折疊（`severityVocabulary.ts:isOutcomeLine`，從`lineFilter.ts`）呼叫。詳細的每個測試行（以`ok`結尾的每個測試行，或命名測試檔案的`PASS`行）仍然是可刪除的：這就是jest/cargo包含清單的用途。
- **過濾器僅在其命令被確認時才能刪除行。**過濾器選擇也回落到過濾器自己的`match.patterns`，並且內容命中之一是置信度`0.25`。因此，行刪除階段（`includePatterns` / `dropPatterns` / `collapsePatterns`）需要偵測器置信度`>= 0.5`或篩選器自己的`commands`模式與偵測到的指令（`index.ts:258`， `filterLoader.ts:filterMatchesCommand`）相符。在較弱的證據上，過濾器仍然貢獻其preserve/priority模式，它只是無法刪除任何內容。
- **每個文件都會忽略多個文件結果。**連接多個檔案（`--- path ---`、 `=== path ===`、 `<file path=...>`）的工具結果被分成多個段，每個段都保留自己的標頭以及自己內容的切片，每個段都有自己的掉落計數（`smartTruncate.ts:splitFileSegments`）。少於兩個標頭意味著不會分割，因此單一檔案讀取永遠不會被重新調整。
- **非 shell 讀取不限於一次內容偵測器命中。**對於`read`/`glob`/`grep`風格的工具，在應用通用line/char上限 (`index.ts:isDocumentLikeRead`) 之前，分類需要兩個對齊的內容模式。

### 選擇正確的強度

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### 配置強度

**每個組合**（在組合配置中）：

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**以程式設計方式**:

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) 是一個`CompressionEngine`且沒有`updateConfig`方法。透過註冊表助手更新引擎的配置：

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### 驗證效果

使用**驗證門**（請參閱下文）以確認您的過濾器在您選擇的強度下是安全的：

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## 自訂過濾器開發 (v3.8.16 +)

`engines/rtk/filters/`目錄包含**49個+內建過濾器JSON文件**。您可以新增自己的壓縮工具來壓縮預設工具未涵蓋的自訂工具的輸出。

### 過濾器架構 (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### 範例：Python 回溯過濾器

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### 載入自訂過濾器

將文件放在可識別的位置：

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

過濾器在啟動時會透過`open-sse/services/compression/engines/rtk/filterLoader.ts`中的`loadRtkFilters()`自動載入。載入器從以下位置發現過濾器：

- 內建目錄： `open-sse/services/compression/engines/rtk/filters/`
- 使用者目錄： `~/.omniroute/rtk/filters/`
- 專案目錄： `<project>/.rtk/filters/`

以程式設計方式載入過濾器：

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### 驗證

過濾器在載入時根據Zod模式進行驗證。結構不良的過濾器將無法載入並記錄錯誤：

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

若要驗證所有已安裝的篩選器，請呼叫從`open-sse/services/compression/engines/rtk/verify.ts`匯出的`runRtkFilterTests()`。

### 最佳實踐

1. **始終包含`tests[]`** —他們證明你的過濾器有效並防止回歸
2. **使用`matchOutput`進行短路**—如果單行說故事，則替換整個區塊
3. **喜歡`keep`而不是`strip`** —明確的「始終保留」規則比「始終刪除」更安全
4. **在所有 3 個強度等級進行測試**— `minimal`只會擴大線路預算，因此刪除太多的過濾器在那裡同樣可見； `aggressive`應該仍然保留錯誤
5. **使用`unless`字段**—防護短路“如果 X 存在則不觸發”

---

## 原始輸出恢復和驗證閘

當RTK積極壓縮輸出時，您可以**恢復原始文字**用於調試、審核或重播。

### 原始輸出恢復的工作原理

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### 啟用原始輸出存儲

**按請求**（在組合配置中）：

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**預設**： `rawOutput.enabled: false` （節省儲存空間）。

### 倉儲成本

| 按請求                 | 1MB上限      | 10MB上限      |
| ---------------------- | ------------ | ------------- |
| 平均壓縮輸出           | ~            | ~             |
| 儲存原始輸出           | ~ 50-500KB   | ~ 500KB-5MB   |
| 擁有 1000 requests/day | 50-500MB/day | 500MB-5GB/day |

> **推薦**：僅啟用原始輸出**偵錯會話**或者**抽樣審計**，並非始終在線。

### 恢復原件

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId`在壓縮後以`CompressionStats.rtkRawOutputPointers[]`返回。有關函數簽名，請參閱`open-sse/services/compression/engines/rtk/rawOutput.ts:102` 。

### 驗證門

這**RTK過濾器驗證**(`open-sse/services/compression/engines/rtk/verify.ts`) 根據其`tests[]`驗證所有濾波器，並確保所有 3 個強度等級的行為都是正確的。

**致電`runRtkFilterTests()`**運行驗證：

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**它驗證了什麼**:

1. 每個過濾器都會加載並通過架構驗證
2. 每個`tests[]`條目都會產生預期的輸出
3. `minimal`強度擴大了線路預算 (x1.5)，但仍適用於每個濾波器級
4. `aggressive`強度保留錯誤、測試失敗和堆疊追蹤
5. 壓縮輸出永遠不會大於原始輸入

- 來源： `open-sse/services/compression/engines/rtk/` （引擎模組加上`filters/`）

- **合併過濾器更改之前**—始終確保測試通過
- **升級RTK引擎後**—架構可能已更改
- **定期監測**—防止測試夾具漂移
- **加入新的tool/command家族時**—證明新過濾器有效

---

## 參見

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) —完整壓縮管路概述
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) —引擎註冊表和內建引擎
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) —自訂引擎、語言套件、堆疊管道
- 來源： `open-sse/services/compression/engines/rtk/` （引擎模組加上`filters/`）
