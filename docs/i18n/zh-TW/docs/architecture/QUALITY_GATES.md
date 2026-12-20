# Quality Gates Reference (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md)

---

本文件是 OmniRoute 中所有 CI 品質閘門的權威參考資料。
其中描述每個閘門、其驗證內容、執行所在的 CI 作業、是否使用
棘輪基準或通過／失敗政策，以及其會阻擋建置還是僅提供建議。

如需簡短摘要與允許清單政策，請參閱 `AGENTS.md` 中的「Quality Gates & Ratchets」章節。
如需同一套系統的關鍵評估、成熟度分類，以及與工具無關的
複製計畫，請參閱
[品質閘門實務手冊](../ops/QUALITY_GATE_PLAYBOOK.md)。

---

## Gate 清單與執行設定檔

### 候選項目納入

CI 和 Quality Gates 工作流程各自會產生穩定的判定結果：`Gate / CI` 和
`Gate / Quality`。其版本化的納入政策會將每個上游工作列舉為必要或建議。適用的必要工作必須成功：遺失、
已取消、已跳過、待處理和未知結果都無法建立 PASS。有效的僅文件或僅目錄分類可以使程式碼 lane 不適用；
沒有程式碼的 PR 必須改由 `test-doc-pinned` 工作（條件 `pr-without-code`）負責；草稿 PR 不會被接受為候選項目。
`hotfix` 標籤不會免除證據要求。

兩個工作流程都涵蓋合併至 main/release 分支的 PR、推送至 `main`、手動分派和 merge-group 事件。
推送、分派和 merge-group 會執行完整選取。推送至 `release/**` 不會啟動它們（2026-10-18）：每項變更
已在其 PR 上執行過矩陣，而合併後的組合則由 Release-Green 負責（`docs/ops/RUNNER_BOX.md` → Hosted lane）。
Fork 和 merge group 對於原本會選取 self-hosted runner 的工作會使用 hosted runner；在推出前必須驗證
hosted 容量充足。

一般 PR 會執行快速選取。納入政策中的 `full-code` lanes（套件成品、Electron smoke、Bun SQLite、
生態系統和通訊協定用戶端）只會在 Mergify queue 草稿或完整執行時執行：
`gh workflow run ci.yml --ref <branch>`。整合測試套件（`test-integration`，兩個 shard）已於 2026-11-28
離開這些 lanes，並會在每個準備就緒的程式碼 PR 上執行：當它只在 omni-queue 批次中執行時，單獨破壞
整合測試的 PR 會呈現綠色，而在批次中則呈現紅色。

瀏覽器 E2E（`test-e2e`，九個 shard，條件 `e2e-surface`）已於 2026-11-29 因相同原因離開這些 lanes：
#21442 變更了儀表板 modal，在其自身的 CI 中跳過 E2E，卻在 omni-queue 批次中讓一個規格失敗。完整執行
仍會對每個包含非僅測試程式碼差異的 diff 執行它。當 diff 觸及 E2E surface 時，準備就緒的 PR 會執行它，
而 `Gate / CI` 也會要求它；其他 PR 則跳過它。該 surface 是單一分類器輸出 `e2eSurface`
（`scripts/quality/classify-pr-changes.mjs` 中的 `touchesE2eSurface()`），並由工作本身的
`if` 和納入條件共同讀取。它會讀取 PR 在基底 tip 之上所變更的內容：執行所 checkout 的合併提交檔案，
並與其第一個父提交比較（`scripts/quality/pr-merge-files.mjs`，透過 `--e2e-surface-from` 傳入）。
其他旗標會讀取 `base.sha..head.sha`，而在 PR 落後其基底時，該 diff 也會反向列出分支點之後基底所變更的內容
（#21344，落後 103 個提交：相對於 8 個檔案的 333 個檔案）。當無法讀取合併提交的清單時，
`e2eSurface` 會是 `true`。該 surface 包括：

- 介面：`ui` 變更網域（`src/app/(dashboard)/**` 和
  `src/shared/components/**`）、`src/app/**` 中排除 `src/app/api/**` 和 route handlers 後的其餘部分
  （儀表板外的頁面、layouts、`globals.css`、錯誤頁面），以及 vendor 提供的 kit `packages/ui-kit/**`；
  在每種情況下都排除其中的測試和文件；
- 每個頁面都會經過的項目：`src/proxy.ts` 和 `src/server/authz/**`（authz
  pipeline 決定每個頁面的存取權限，包括前往 `/login` 的方式）、`next.config.*`、
  `postcss.config.*`、`package-lock.json`（`next`、`react` 或 `@playwright/test` 的升級會變更應用程式
  或套件本身的 runner）、`src/i18n/request.ts` 和 `src/i18n/routeNamespaces.generated.json`，
  並排除其中的測試和文件；
- 套件本身的檔案：`tests/e2e/**`，但排除其中的 `*.test.*` 檔案（`ecosystem`、
  `protocol-clients` 和 `system-failover` 屬於其他工作；Playwright 的 `testMatch` 是
  `**/*.spec.ts`，因此計入的是規格以及它們所匯入的旁邊模組）、
  `playwright.config.*`、`scripts/quality/balance-e2e-shards.mjs`、
  `config/quality/e2e-timings.json` 和 `scripts/dev/run-next-playwright.mjs`（Playwright 啟動的伺服器）。

刻意排除的項目，因此這類 PR 仍會先在 omni-queue 批次中符合 E2E 規格：

- 單獨的 `package.json`：其 scripts 經常變更，但不會變更應用程式（相依套件升級也會變更
  `package-lock.json`，而該檔案會計入）；
- `public/**`：伺服器照原樣提供的靜態檔案；
- `src/i18n/messages/**`：僅目錄 diff 不屬於程式碼，因此 E2E 工作所需的建置不會為此執行，
  而翻譯批次屬於發行流程；
- 這些路徑之外的共用 hooks 和 stores：沒有 import graph 就無法以路徑前綴界定它們；
- 後端程式碼：`src/app/api/**` 以及 `src/app/**` 下其他位置的所有 Next route handler
  （`route.ts`、`.tsx`、`.js`、`.mjs`），例如 `src/app/a2a/route.ts`
  和 `src/app/healthz/route.ts`。`src/app/(dashboard)/**` 下的 handler 仍屬於
  `ui` 網域。

自此條件起，除了位於該 surface 上的功能 PR 外，以下 PR 必須在 `Gate / CI` 之前完成九個 shard：

- 發行 PR 合併至 `main`，一旦離開草稿狀態：其合併提交承載整個週期；
- 同步回推 PR（將 `main` 合併至下一個 `release/vX.Y.Z`），其合併帶入介面檔案或上述項目之一；
- 來自 `chore/derived-refresh` 的機器人 PR，當它變更 `config/quality/e2e-timings.json` 時。

每份 JSON 收據都會識別已 checkout 的 SHA、工作流程執行和嘗試次數。
CLI 會拒絕 checkout/event SHA 不相符的情況。工作流程測試會將政策成員資格綁定至判定工作的 `needs` 清單，
因此新增或移除的 lane 不會靜默消失。這些收據涵蓋其自身的工作流程，不涵蓋發布、部署或現有建議掃描器的
內部作業。在分支規則中啟用兩個檢查名稱是另一項管理變更；加入這些工作本身不會保護分支。

### 合併佇列

> **2026-11-19：Mergify 合併佇列已停用**（擁有者決策）。`.mergify.yml` 不再定義佇列，並拒絕會合併或重寫提取要求的 Mergify 命令。發布 PR 會依據儲存庫規則集「Require green gates on the active release」手動合併（`Gate / CI` + `Gate / Quality`），直到 omni-queue 以即時模式執行；之後則透過 omni-queue 合併（[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)）。下方所述的 Mergify 草稿處理工作流程仍位於 `ci.yml` 和 `quality.yml` 中，但現在不再開啟任何 Mergify 草稿。

`queue` 標籤會將 PR 傳送至 Mergify 佇列（`.mergify.yml`）。Mergify 會在 `mergify/merge-queue/` 分支上開啟草稿 PR，CI 會在該處執行完整的選取流程，而原始 PR 則會在 `Gate / CI`、`Gate / Quality` 與 `Merge integrity (changelog + generated skills)` 通過後合併。

取消佇列後，推送不一定會讓 PR 重新進入佇列。在該 PR 上留言 `@mergifyio queue`。

### PR 標題／內文編輯與重新指定目標

`ci.yml`、`quality.yml` 和 `api-route-typecheck.yml` 會監聽 `pull_request` 的 `edited` 事件；GitHub 會因兩種不同情況傳送此事件：

- **基底變更**（重新指定目標，如每次發布凍結時）。事件會包含 `changes.base`。執行會在共用並行群組中，完全如同 `synchronize` 一樣，針對新的基底驗證 head，因此會取消舊基底上的過時執行。
- **標題或內文編輯**（`changes.title` 或 `changes.body`，不含 `changes.base`）。機器人會對每個提取要求進行多次此類操作：Mergify 將其佇列摘要寫入草稿，CodeRabbit 寫入其摘要，Blacksmith 應用程式寫入其頁尾。此類執行會採用自己的並行群組（`-metadata-edit-<run_id>`），因此無法取消同一 head 上的實際執行，且每個工作都會被略過，包括 `Merge integrity`。執行最後以 `skipped` 結束。

未指定任何變更的 `edited` 事件會執行所有內容。

略過的工作會以尚未評估的 `name:` 運算式命名，因此每個檢查會被消費者依名稱讀取的工作（`Gate / CI`、`Gate / Quality`、`Merge integrity (changelog + generated skills)`、`API Route Typecheck`）都有運算式名稱。編輯執行中被略過的工作隨後不會取得必要名稱，而實際執行的檢查則仍是分支規則、Mergify 和 omni-queue 所使用之該分支名稱中最新的檢查。若具有必要名稱的檢查被略過，分支規則會將其讀為通過，而 Mergify 會將其讀為失敗；這曾在一次執行中使 #18961 退出佇列（2026-11-04）。omni-queue 不允許結論為 `skipped` 的執行取代該 head 上的實際執行（[`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)）。此合約由 `tests/unit/ci-mergify-candidate.test.mjs` 和 `tests/unit/merge-queue/workflows.test.mjs` 固定。

### 驗收縮減器中保留的證據

`scripts/quality/validate-release-acceptance.mjs` 會縮減所提供的計畫及其資訊清單；它不會證明該計畫涵蓋完整的發布流程。其報告會明確設定 `releaseAcceptance: false`，即使該計畫為 `VERIFIED` 亦然。`release-acceptance.yml` 工作流程仍使用陰影測試固定資料，而非實際的建置、套件、啟動或推廣收據。

CLI 要求使用 `--evidence-root` 來驗證保留的證據。檔案會解析為 `<evidence-root>/<artifact_id>/<member>`，並以 SHA-256 雜湊。沒有證據的 PASS 記錄、遺失或變更的檔案、不安全的路徑或符號連結都會阻止驗證。遺失檔案不等同於空白的成功記錄。現有的 SHA／執行／嘗試檢查仍彼此獨立：相符的位元組無法挽救過期的收據。檔案完整性並不代表執行真實性或成品推廣已完成。

### 靜態掃描清單

版本控制中的 npm 別名清單與靜態掃描成員資格位於 `config/quality/gate-manifest.json`。執行 `npm run check:gate-manifest`，以根據 `package.json` 驗證指令碼名稱與精確命令；新增、移除與命令漂移都會使本機 hook 以及 CI 中的變更分類工作失敗。別名不是工作流程工作、矩陣執行個體或測試案例：不得將這些數量視為可互換。

使用 `npm run quality:scan -- --list` 或 `npm run quality:scan:fast -- --list`，即可在不執行的情況下檢視選取的別名。執行器會呼叫 npm 進入點，因此會保留其執行環境（包括設定使用時的 Bun）。資訊清單會將這些設定檔之外的別名記錄為分開呼叫，而維護命令則禁止出現在唯讀掃描設定檔中。

這些設定檔只涵蓋靜態掃描。它們不會認證產品測試、涵蓋率、套件化、外部檢查或候選版本的完整發布驗收。工作流程准入會使用連結的 `config/quality/admission-policy.json` 與 `scripts/quality/admission-verdict.mjs`。發布觀察器設定檔仍然分開；請獨立檢查其適用的檢查與收據。完整觀察器的靜態命令宣告於 `config/quality/release-green-static-profile.json` 中，包括 `audit:deps`、突變測試選取與翻譯檢查。載入器會根據 package.json 及建模的 CI/Quality 宣告驗證 npm 命令；它會拒絕漂移，而不是將 shell token 作為引數執行。必要的掃描器 SKIP／INCOMPLETE 輸出無法建立 PASS。該設定檔會記錄其外部排除項目，且不會取代託管涵蓋率、測試矩陣、套件或部署證據。下方的文字清單是參考資料，不能證明某個閘門確實執行過。

指令碼位於 `scripts/check/`（政策閘門）和 `scripts/quality/`（遞增引擎）下。CI 的真實來源是 `.github/workflows/ci.yml`。

### 發布 PR 快速路徑（`quality.yml`）

`.github/workflows/quality.yml` 補充 main/release PR、推送至 `main`、手動派送和合併群組的 CI。PR 會使用路徑篩選的快速檢查。永久停用的重複建置已移除；實際的建置／封裝／啟動檢查仍保留在 CI 中。
單元測試套件和 vitest 僅在 CI 中執行（`Unit Tests (N/16)` 和 `Vitest`）。

| 工作                                             | 範圍                                                                                                       | 阻擋         |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------ |
| `Docs Gates (fast-path)`                         | 文件／程式碼 PR；API 文件參照和 docs-all                                                                   | 是           |
| `Fast Quality Gates`                             | 程式碼 PR；ci.yml 中沒有任何工作執行的靜態檢查、新程式碼遞進檢查、TS7 遞進檢查、遺漏的同層測試（提供建議） | 是           |
| `Impacted unit tests (TIA shadow)`               | 程式碼 PR；變更所影響的單元測試，作為 #8084 的佐證（位於 `Gate / Quality` 之外）                           | 否           |
| `Merge integrity (changelog + generated skills)` | 非草稿 PR；變更日誌和產生的技能同步                                                                        | 是，包括分支 |

#### 遺漏的同層測試報告

`npm run check:forgotten-sibling-tests` 會作為 `Fast Quality Gates` 的建議步驟執行，並重複使用測試影響對應表背後的匯入解析器。
對於每個變更的正式環境模組，它會在候選測試不存在於提取要求差異中時，報告具決定性的
`changed module/symbol -> static consumer -> candidate sibling test` 鏈結。Markdown 摘要和 JSON 結果會保留為
`forgotten-sibling-tests` 工作流程成品，以便在任何阻擋式上線前進行校準。

Barrel 重新匯出和動態匯入僅供解析診斷使用；它們絕不會建立阻擋性發現。已審查的例外位於
`config/quality/forgotten-sibling-allowlist.json`。每個項目都必須指定消費者和候選測試、提供具體理由，
並連結至 GitHub issue 或 pull request。格式錯誤的項目會以失敗關閉。例外無法抑制已刪除的候選測試或新增
`.skip`／`.todo` 的差異；斷言弱化和其他遮蔽行為仍由獨立且具阻擋性的
`check:test-masking` 閘門負責。

### 工作：`lint`

會在納入的 PR 對 `main` 或 `release/**` 進行程式碼變更時執行。失敗時會阻擋合併。

| Script (`npm run ...`)            | 驗證                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 阻擋                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `check:node-runtime`              | Node.js 版本位於支援範圍內                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是                                      |
| `check:cycles`                    | 所有 `src/` + `open-sse/` 中的循環匯入（基於 AST，已解析 tsconfig `paths`）。只要存在任何循環，Bare 就會退出並回傳 1（自 #15281 起採取失敗關閉策略），並列出 SCC。`check:cycles:ratchet`（CI 執行的項目）會在計數超過 `quality-baseline.json` 中的 `metrics.cycles` 上限時阻擋——目前為 14，`direction: down`，因此只能下降（#15159 G-01/G-02）                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是（ratchet）                           |
| `check:boundary`                  | `open-sse → src` 耦合：從引擎匯入應用程式的檔案對檔案唯一匯入（`scripts/quality/measure-boundary.mjs`；邊緣清單是 v4 核心／模組拆分修正待辦事項）。Bare = 僅提供建議性報告（與 `quality:boundary` 相同）。`check:boundary:ratchet`（CI 執行的項目，也包含在 `quality.yml` fast-gates ratchet 迴圈中）會在計數超過 `quality-baseline.json` 中的 `metrics.boundaryOpenSseToSrc` 上限時阻擋——初始值設為測得的 771，`direction: down`；`--update` 只能降低該值；PR 上以基準相對值計算（`--base-ref`，請參閱下方）                                                                                                                                                                                                                                                                              | 是（ratchet）                           |
| `check:route-validation:t06`      | 所有路由上均存在 Zod 結構描述（Tier 6 原則）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 是                                      |
| `check:any-budget:t11`            | `@ts-expect-error // any` 計數不得超過預算（第 11 層 catraca）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是                                      |
| `check:provider-consistency`      | `providers.ts` 中的每個 provider 都有相符的 `providerRegistry.ts` 項目（反之亦然，且須在允許清單內）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是                                      |
| `check:model-lifecycle`           | 三個手動維護的路由表與已提交的生命週期快照 (#11503) 保持一致：`FITNESS_TABLE`（`taskFitness.ts`）不會為 `REGISTRY` 能夠路由的任何已退役 id 評分；每個 `BUILT_IN_ALIASES` 目標都存在於 `REGISTRY` 中，且不在已退役 id 快照中；`REGISTRY` 中仍存在的每個已退役 id 都會被轉送，或列於 `allowedRetiredInCatalog` 中；此外，`DEFAULT_DEGRADATION_MAP` 的任何來源或目標都不會出現在該快照中。這無法證明模型目前由運作中的上游服務提供。離線執行 — 會比對 `config/quality/model-lifecycle.json`，該檔案由手動執行 `npm run quality:refresh-model-lifecycle` 更新（需要網路；未接入 CI）。`allowedRetiredInCatalog` 是一個逐步清除的棘輪機制：只有在有追蹤 issue 的情況下才能新增項目。                                                                                                            | 是                                      |
| `check:fetch-targets`             | 用戶端 `src/` 中的每個 `fetch("/api/...")` 都會解析至實際存在的 `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是                                      |
| `check:deps`                      | 儲存庫中每個 `package.json` 內所有可透過 `npm install` 安裝的相依套件，都必須列於 `dependency-allowlist.json` 中；新的未鎖定版本或仿冒套件會被標記                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是                                      |
| `audit:deps`                      | 對五個獨立的鎖定檔（根目錄、Electron、OpenCode 外掛程式 v1/v2 及 provider）執行 npm audit。高風險和重大風險的公告會阻擋變更這些根目錄之 `package.json` 或 `package-lock.json` 的提取要求，以及所有非 PR 執行（nightly Release-Green 會開啟 base-red）；其他提取要求則會收到警告。`config/quality/dependency-audit-exceptions.json` 中經過審查且具有到期日的例外（與 `check:vuln-ratchet` 共用）可涵蓋開發專用套件列出的非重大公告；請參閱下方的「相依套件公告例外」。缺少或失敗的稽核會被視為未完成，並會阻擋流程。系統會保留各範圍的鎖定雜湊值與報告。                                                                                                                                                                                                                                    | 是                                      |
| `check:lockfile`                  | `package-lock.json` 完整性 — https 登錄、完整性雜湊、無主機覆寫                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 是                                      |
| `check:licenses`                  | 生產環境相依性的 SPDX 授權允許清單                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是                                      |
| `check:tracked-artifacts`         | 無建置產物／已提交的 `node_modules` 符號連結（也會在 husky pre-commit 中執行；pre-push 刻意保持精簡 — #6716）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 是                                      |
| `check:ai-attribution`            | PR 提交、標題或本文中不得有 AI／機器人 `Co-Authored-By` 尾註或 AI 產生頁尾 — 硬性規則 #16（位於 `quality.yml` 中 PR→`release/**` 的快速閘門迴圈內 — 讀取事件 payload，非 PR 時不執行 — 以及 `ci.yml` lint 中僅限 PR、針對 PR→`main` 的步驟；也包含 husky `commit-msg` hook；允許人類共同作者；#14436）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:vitest-exclusions`         | 每個 Vitest 排除項目都必須指定追蹤 issue，並出現在 `config/quality/vitest-exclusions.json` 中（#13204）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 是                                      |
| `check:file-size`                 | 來源檔案（`src/`、`open-sse/`、`electron/`、`bin/` 中的 `.ts`／`.tsx`）必須維持在 `cap` 以內，測試檔案（`*.test.ts(x)`）必須維持在 `testCap` 以內；在 `file-size-baseline.json`（`frozen`／`testFrozen`）中凍結的檔案不得增長至超過其記錄的大小                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 是                                      |
| `check:error-helper`              | executor/handler 中的錯誤回應使用 `buildErrorBody()` / `sanitizeErrorMessage()`（Hard Rule #12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 是                                      |
| `check:migration-numbering`       | Migration 檔案名稱：舊有的 `001`–`241` 系列已凍結，新檔案則使用 `YYYYMMDDHHMMSS_<description>.sql`。相較於 PR 基準版本，它會拒絕遭移除的 migration、沒有相容性項目的重新命名 migration，以及順序錯誤或經編輯且其最終 schema 不具交換性的 migration。當 commit 將 `src/lib/db/migrations/` 下的檔案加入暫存區時，也會在 husky pre-commit hook 中執行（僅檢查名稱、重複項目與已凍結系列；與基準版本的比較仍在 CI 中執行 — #20578）                                                                                                                                                                                                                                                                                                                                                           |
| `check:public-creds`              | `publicCreds.ts` 以外不得有字面值 OAuth `client_id`/`client_secret` 或 Firebase Web 金鑰（Hard Rule #11）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是                                      |
| `check:db-rules`                  | `src/lib/db/` 模組以外不得使用原始 SQL；不得從 `localDb.ts` 進行 barrel-import（Hard Rules #2/#5）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是                                      |
| `check:known-symbols`             | 註冊於 dispatch table 中的 provider executor、路由策略與 translator 必須與磁碟上的檔案相符 — 不得有孤立或未宣告的符號                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 是                                      |
| `check:route-guard-membership`    | 每個會產生子程序的路由都必須透過 `isLocalOnlyPath()` 進行分類（Hard Rules #15/#17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 是                                      |
| `check:test-discovery`            | 儲存庫中的每個 `*.test.ts` / `*.spec.ts` 檔案，至少會由一個測試執行器收集（棘輪機制：`test-discovery-baseline.json` 中的孤立清單只能縮減）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是                                      |
| `check:test-tla-order`            | `tests/unit` 下沒有任何 `node:test` 檔案在註冊測試、執行頂層 `await` 後又註冊更多測試（#18045；棘輪機制：`test-tla-order-allowlist.json` 只能縮減）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 是                                      |
| `check:agent-skills-sync`         | 產生的 agent-skills 成品與其來源目錄一致（沒有偏差）。發布模式會檢查每個技能；功能 PR（`pr` 模式）只會檢查其產生文字有被編輯的技能 — 請參閱[產生的檔案與衍生基準（於發布時寫入）](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:provider-asset-provenance` | Provider 標誌／資產都附有已記錄的來源資訊                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `lint:json`                       | JSON 設定檔可剖析，並符合儲存庫的 lint 規則                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `typecheck:core`                  | TypeScript 編譯無錯誤（僅提供建議性警告）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是                                      |
| `typecheck:noimplicit:core`       | 嚴格的 `noImplicitAny` — 面向未來；許多既有呼叫位置仍需要加上註解                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | **建議性**（`continue-on-error: true`） |
| `check:dashboard-typecheck`       | 將 `tsc` 限定於 `src/app/(dashboard)/**`（#7033）— `typecheck:core` 精選的 27 個檔案允許清單不包含任何 dashboard TSX，而 `next build` 也完全不會對其進行類型檢查（`next.config.mjs` 設定了 `ignoreBuildErrors: true`），因此其中孤立識別碼的回歸問題（#6625/#6909）對 CI 不可見。與每個檔案／每個 TS 程式碼的凍結計數基準（`config/quality/dashboard-typecheck-baseline.json`，採用與 `check:known-symbols` 相同的過時基準強制模式）進行差異比較 — 只有超出基準計數的全新錯誤會使閘門失敗；修復既有錯誤後，使用 `--update` 逐步降低基準。                                                                                                                                                                                                                                                  | 是                                      |
| `check:build-typecheck`           | 對 `tsconfig.build.json`（`src`、`open-sse`、`packages`、`bin`、`scripts`、`electron/**/*.d.ts`）執行整個應用程式的正式環境類型檢查；`typecheck:core` 的 27 個檔案允許清單和 dashboard 閘門未涵蓋此範圍。與 `config/quality/build-typecheck-baseline.json` 進行差異比較；新增或增加的每個（檔案、程式碼）計數會使檢查失敗，較低的計數則要求你逐步調整基準。當執行結果包含新增或增加的配對時，`--update` 會拒絕執行，除非傳入 `--force-regressions`；當新出現的檔案被靜默處理時也會拒絕執行，除非傳入 `--force-nocheck`。因此，為了取得綠燈而擴大基準，以及授予永久性的靜默處理，是兩個分開且刻意的操作。單獨使用 `--force` 會被拒絕。它也會針對 `config/quality/ts-nocheck-baseline.json` 掃描建置範圍內的 `@ts-nocheck`，因為使用它的檔案完全不會回報診斷資訊，否則將對所有閘門都不可見。 | 是                                      |

#### 兩個類型檢查程式的回答不同

`typecheck:core` 和 `check:build-typecheck` 會在不同選項下編譯不同的程式，
同一個檔案可能在其中一個程式中沒有問題，在另一個程式中卻充滿錯誤。

`tsconfig.build.json` 設定 `"strict": false`，因此 `noImplicitAny` 已關閉。核心
設定會使用更嚴格的選項編譯精選的 27 個檔案允許清單，並遵循每個項目的匯入圖，
因此從未出現在建置程式中的檔案仍會在此處接受檢查。

在判斷檔案是否已完成類型化時，這項結果很重要：`check:build-typecheck` 下的**零個診斷
不代表零個**。從 26 個檔案移除 `@ts-nocheck` 後，其中 23 個在建置程式中沒有問題；
其中 16 個在嚴格的程式中出現了約 120 個隱含 any 錯誤。在宣稱檔案乾淨之前，請同時檢查兩者。

### 工作：`quality-gate`

在 `lint` 之後執行（它會讀取 lint 工作的 ESLint 報告），與單元測試分片和
`test-coverage` 並行執行：它不會等待覆蓋率檢查。失敗時會阻止合併。

| 指令                         | 驗證                                                                                                                                       | 阻擋                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `quality:collect`            | 產生 `quality-metrics.json`（來自 lint 工作報告的 ESLint 警告／錯誤計數、OpenAPI 與 i18n UI 涵蓋率；此工作不包含涵蓋率報告）               | 是（位於 ratchet 上游） |
| `quality:ratchet`            | `quality-baseline.json` 中除了 `coverage.*` 以外的每個指標都未發生回退（`--allow-missing --except coverage.`；ESLint 警告數 ≤ 基準）       | 是                      |
| `check:duplication`          | 程式碼重複率（jscpd@4）不超過 `quality-baseline.json` 中的基準                                                                             | 是                      |
| `check:complexity`           | 檔案層級的循環複雜度不超過上限（核心 ESLint `complexity` + `max-lines-per-function`）                                                      | 是                      |
| `check:cognitive-complexity` | 認知複雜度 ratchet（`eslint-plugin-sonarjs`）——獨立的 ESLint 通過；CI 會將兩者合併為單一 `check:complexity-ratchets` 步驟                  | 是                      |
| `check:dead-code`            | 未使用的匯出／檔案 ratchet（knip）相較於基準沒有回退                                                                                       | 是                      |
| `check:compression-budget`   | 壓縮基準測試預算——每個引擎的 token 節省量下限不得回退                                                                                      | 是                      |
| `check:type-coverage`        | 類型覆蓋率 ratchet（`type-coverage`）沒有回退；大致上涵蓋 `typecheck:noimplicit:core`                                                      | 是                      |
| `check:codeql-ratchet`       | 開啟的 CodeQL 警示數沒有增加（透過 `gh api` 讀取；沒有權杖時會正常略過）——重新整理週期與手動觸發方式：請參閱下方的「CodeQL ratchet」       | 是                      |
| `check:type-scale-ratchet`   | Kit 類型比例：`src/` 中小於 12 px 的尺寸與 `font-bold` 只能減少（`typeScaleSubFloorSizes`、`typeScaleFontBold`）；也套用於 pre-commit hook | 是                      |

#### 涵蓋率 ratchet 在 `test-coverage` 中執行

`quality-baseline.json` 的 `coverage.*` 指標不會在 `quality-gate` 中判定。`test-coverage` 工作（「涵蓋率」）會在建置合併報告（`coverage/coverage-summary.json`）的步驟之後立即自行判定這些指標：

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` 會保留名稱以該前綴開頭的指標，`--except <prefix>`
  會保留其他所有指標（`scripts/quality/lib/metric-filter.mjs`）。使用 `--only coverage.`
  時，收集器只會讀取涵蓋率摘要，不會讀取其他內容：不執行 ESLint 掃描，也不讀取 lint
  成品，因此 `test-coverage` 不依賴 `lint`。
- `test-coverage` 中的執行是嚴格的：不含 `--allow-missing`，因此基準中的 `coverage.*` 指標若報告未包含，
  工作就會失敗。若篩選器未選取任何基準指標（前綴拼寫錯誤），會以 2 結束，而不是以零個指標通過。
- 基準中的每個指標都會由兩個工作中的其中一個且僅一個進行判定；
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` 會讀取基準與 `ci.yml`，
  並在兩個切片重疊或遺漏指標時失敗。

為何要拆分：`quality-gate` 過去必須等待 `test-coverage`，只是為了讀取涵蓋率摘要，這使整個工作位於 CI 關鍵路徑的末端；而其 `--allow-missing`
會將缺少涵蓋率報告的情況轉為略過涵蓋率 ratchet。現在，無論單元測試分片或涵蓋率工作實際發生什麼情況，deterministic ratchet 都會執行。涵蓋率回退會使
`test-coverage` 工作（檢查「涵蓋率」）失敗，不再是「品質 Ratchet」。

#### 單元測試涵蓋率：按分片合併

每個 `test-unit` 分片會折疊自己的原始 V8 涵蓋率，而 `test-coverage` 會將 16 個結果折疊成決定判定結果的報告。在每個事件上（提取要求、推送、全域佇列候選項、`merge_group`、調度）：

- 每個分片都會以原始 V8 涵蓋率執行測試套件，將其封裝（`prepare-v8-coverage.mjs pack`），
  將封裝後的成品折疊成一個部分彙總（`prepare-v8-coverage.mjs merge-shard`，
  使用 `prepare` 採用的納入、驗證與折疊流程），並將其上傳為
  `coverage-partial-<attempt>-<shard>`。該部分彙總會攜帶其折疊來源的封裝後原始資訊清單
  （`pack-manifest.json`，逐位元組相同）。成功的分片不會上傳其他內容；失敗的分片仍會將其原始檔案上傳為
  `failed-unit-coverage-<attempt>-<shard>`；
- `test-coverage` 會使用 `select-v8-coverage.mjs <receipt> 16 partial` 選取每個分片的產生者（該分片最新的執行嘗試、
  已成功完成封裝、合併與上傳步驟：原始成品遵循的規則，並受其自身的收據政策
  `v8-shard-partial-provenance-v1` 約束），依成品 ID 下載這 16 個部分彙總，將其折疊
  （`prepare-v8-coverage.mjs combine`），並使用上述的門檻與涵蓋率 ratchet 產生 c8 報告。

它採取失敗即關閉的策略。當 partial 遺失、屬於另一個 attempt、run 或 candidate、遭到修改（其 packed 或 raw 雜湊值改變）、是以 partial 名稱命名的 raw artifact、不是 receipt 所選出的 partial、在不同於其他 partial 的 checkout 根目錄下合併，或宣告的 raw inputs、bytes 或 candidate sources 不同於其攜帶的 sealed manifest 時，`combine` 會在 c8 執行前停止工作。`prepare` 和 `merge-shard` 會拒絕以 raw artifact 名稱命名的 partial，而且每個預期的 shard 都必須帶有 instrumented coverage。針對 sealed manifest 的檢查是宣告式的：它證明 partial 與其攜帶的 manifest 彼此一致，而不是證明 partial 是由那些 raw 檔案折疊而成，因此，以相符 manifest 偽造並重新封存的 partial 仍會通過，就像先前偽造的 raw artifact 也能通過一樣。`tests/unit/build/v8-shard-partials.test.mjs` 和
`tests/unit/build/v8-partial-selection.test.mjs` 固定了這些拒絕行為；
`tests/unit/build/ci-coverage-per-shard.test.mjs` 固定了工作流程，並端到端執行其步驟。

在實際執行（46251359087 和 46277472990）中測得：partial 的大小為 25–29 MB，而該 shard 的 raw artifact 大小為 2.6–2.8 GB。每個 shard 多執行 40–70 秒：`merge-shard` 需要
55–90 秒，而它所取代的 raw upload 需要 15–26 秒。包含合併在內測得的最慢 shard 執行了 27.8 分鐘，比 `test-unit` 在（每個事件上的）35 分鐘限制少約 7 分鐘。合併步驟有兩層上限，因此如果合併卡住，該步驟會失敗，而 shard 仍會保留其 raw 檔案：命令在工作執行器的 shell 中以 `timeout --kill-after=30s 300` 執行，而步驟的 6 分鐘 `timeout-minutes` 仍作為 runner agent 的最後防線。當 candidate b156 的 shard 3 卡住時，單靠 agent 的上限並未觸發（job 142010779551 在 30 分鐘後達到工作限制而取消）。每個 V8 isolate 的 heap 為 2048 MB：主執行緒與最多 4 個驗證執行緒都會維持在 runner 的 16 GB 記憶體內；此前每個執行緒允許 8192 MB，總計可達 40 GB。節省的時間會在 `test-coverage` 中取回：它不再下載 raw artifacts（126–259 秒；改為下載 211 MB 的 partials，而非 21.8 GB），不再先釋放 runner 磁碟空間（52–147 秒；託管 runner 在該步驟執行前有 87 GB 可用空間），也不再執行 raw fold；過去這些操作使 Merge + report + gate 需要 711–764 秒，而 `combine` 只需要 26–29 秒。

**數據中的一項變化。** 每個 shard 的 fold 在每個函式的每個 offset 上，其 execution count 都與所有 raw input 的完整 fold 一致（該次執行比較了 87,079 個函式，沒有任何函式的 count 不同）；statements、lines 和 functions 也都一致。它不會以相同方式處理相鄰範圍的巢狀關係：合併函式庫會在每個步驟將 count 相等的相鄰範圍合併，因此巢狀關係取決於 samples 相遇的順序，而 c8 會對每個範圍計算一個 branch。在那次執行中，每個 shard 的 fold 多計算了 1,360 個 covered branches，總 branches 也多了 1,359 個：84.86% 變成 84.93%（+0.07 個百分點）。這是方法的一次性變化，而非雜訊：在 159 個 raw files 的樣本中，將完整 fold 的相同 inputs 重新排序，其 branch count 最多只變動 5（10,838 個中）。Coverage ratchet 不會因此移動：`coverage.branches`（基準為 65.08，方向為 up）只會在數值下降時失敗，而 `--require-tighten` 在 `_policy.requireTighten` 為 `false` 時僅具建議性（velocity 階段）。基準會由 release 重新測量，絕不會由這項變更測量。

**如何決定切換。** 在切換之前，每個 shard 的合併會在 pull request 上以 shadow 模式執行，並與完整 fold 並行；`scripts/ci/compare-v8-coverage-shadow.mjs` 會比較兩者（artifact `coverage-shadow-compare`，保留 14 天）。其 `acceptable` 還要求 branch totals 維持在測得的順序雜訊範圍內（reference 的 0.05%），但上述巢狀差異按其定義必然會超出該範圍，因此切換的判準是 `equivalent`：相同的 inputs、scripts、functions 和 source maps，每個 offset 上的 count 相同，且 statements、lines 和 functions 相同。完整 fold
（`prepare`；當未指定 kind 時，`select-v8-coverage.mjs` 仍會提供它）和比較流程仍保留供本機使用：以兩種方式折疊相同的 sealed raw artifacts 並進行比較。

**已知限制。** Partial 不帶有 transform 證據，因此 `combine` 無法將某個 shard 對 source 的 layout 投射到另一個 shard：它會預先拒絕在不同 checkout 根目錄下合併的 partial（`partial-checkout-roots-differ`）。託管 runner 都會在同一路徑下 checkout，因此其中的 shard 不會有所差異。將 pull request 的 test shards 傳送到 self-hosted slots 的 repository variable（自 2026-10-28 起關閉）會讓它們在不同路徑下執行：啟用後，每個這類 pull request 的 Coverage job 都會因該拒絕而失敗，直到 partial 帶有這項證據為止（`docs/ops/RUNNER_BOX.md`）。

已知有一種情況會改變 execution counts：攜帶 count 的函式層級 sample（沒有 block detail）。V8 只會在函式從未執行時回報沒有 block detail 的函式，而在 171,000 個實際函式 samples 中沒有任何一個帶有 count；增量合併會保留前兩個此類 samples 的 count，因此結果會取決於哪些 samples 先相遇。

### 工作：`quality-extended`

混合工作，沒有工作層級的 `continue-on-error`：傳入 `--ratchet` 的步驟若相對於 `quality-baseline.json` 出現測得的回歸，就會使工作失敗。只有 `check:circular-deps` 和 scanner install 步驟具有建議性（步驟層級的 `continue-on-error: true`）。外部 scanners 會透過 `gh release download` 安裝；缺少 gitleaks 時，`check:secrets` 會自行略過（exit 0），而當測量結果缺失時，`check:vuln-ratchet`、`check:workflows` 和 `check:openapi-breaking` 會採取失敗即關閉的策略。

| Script                   | Validates                                                                                                                                                                  | Blocking                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `check:circular-deps`    | 無循環相依性（dpdm）                                                                                                                                                       | **建議性**                            |
| `check:bundle-size`      | Bundle 大小不得超過上限；無法測量的大小也會導致失敗                                                                                                                        | **使用 --ratchet 時阻擋**             |
| `check:secrets`          | 秘密掃描（gitleaks）— 若二進位檔不存在則跳過                                                                                                                               | **使用 --ratchet 時阻擋**             |
| `check:vuln-ratchet`     | 相依性漏洞（osv-scanner）不得惡化 — 若未測量，`--ratchet` 會以 INCOMPLETE 失敗（退出碼 2）                                                                                 | **使用 --ratchet 時阻擋**             |
| `check:workflows`        | 工作流程 lint（actionlint + zizmor）；缺少或損壞的掃描器、無效的報告，或缺少 ratchet 基準線時會失敗並標記為 INCOMPLETE。有效發現項目則遵循所選的嚴格／建議性／ratchet 政策 | 必須執行；CI 中 zizmor ratchet 會阻擋 |
| `check:openapi-breaking` | 針對固定事件提交的公開 API 契約（PR merge-base、push 前一個提交、merge-group 基底；排程／手動 checkout 使用第一個父提交）；必要的測量若失敗則視為失敗                      | **使用 --ratchet 時阻擋**             |

### 工作：`docs-sync-strict`

在納入 `main` 或 `release/**` 的 PR 中，若有文件或程式碼變更則執行。失敗時阻擋合併。  
`quality.yml` 中的 `docs-gates` 工作也會針對這些變更執行 `check:docs-all`。

| Script                         | Validates                                                                                                                          | Blocking                   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | 依序執行以下 6 個子閘道的中繼閘道                                                                                                  | 是                         |
| ↳ `check:docs-sync`            | CHANGELOG 與 OpenAPI 版本一致性、PR 編輯根目錄時的嚴格 `llm.txt` 鏡像，以及 release 模式下的完整鏡像檢查                           | 是                         |
| ↳ `check:docs-counts`          | 內文中的計數（提供者數量、遷移數量等）。兩種模式：功能 PR 使用 `pr`，其他情況使用 `release` — 請參閱下方的「衍生值」               | 是                         |
| ↳ `check:env-doc-sync`         | `.env.example` 中的每個環境變數都記錄在文件表格中，反之亦然                                                                        | 是                         |
| ↳ `check:deprecated-versions`  | 標記明確歸因於 OmniRoute 的版本（3.6.x 及更早版本）。忽略日期。                                                                    | 僅使用 `--strict` 時       |
| ↳ `check:doc-links`            | 文件中的內部 Markdown 連結解析為實際檔案（`[text]`／`(path)` 形式）                                                                | 是                         |
| ↳ `check:fabricated-docs`      | 文件中引用的路由、環境變數、CLI 命令、hook 名稱及檔案路徑都存在於程式碼庫中。使用 `--strict` 時為硬性閘道；未使用旗標時則軟失敗。  | 是（CI 中透過 `--strict`） |
| `check:cli-i18n`               | CLI `t()` 索引鍵存在於 `bin/cli/locales/en.json` 中（兩種模式）；僅在 release 模式下檢查 pt-BR／zh-CN／zh-TW 與 `en.json` 的一致性 | 是                         |
| `check:openapi-coverage`       | OpenAPI 規格至少涵蓋實際路由的 ratchet 下限                                                                                        | 是                         |
| `check:openapi-security-tiers` | `openapi.yaml` 中的安全層級註解與 `routeGuard.ts` 分類一致                                                                         | **建議性**                 |
| `check:openapi-routes`         | `openapi.yaml` 中的每個路徑都解析為實際的 `route.ts`（防止幻覺）                                                                   | 是                         |
| `check:docs-symbols`           | `docs/**/*.md` 中的每個 `/api/...` 參照都解析為實際的 `route.ts`（防止幻覺）                                                       | 是                         |
| `i18n translation drift`       | `docs/i18n/**` 鏡像與 `.i18n-state.json` 的差異 — PR 上為建議性（鏡像由翻譯波次更新），push 與每晚執行時則為嚴格檢查               | PR 上為 **建議性**         |

#### 翻譯鏡像是衍生檔案（PR 模式與 release 模式）

翻譯波次（`docs/i18n-*` / `chore/i18n-*`，包括排程的
`i18n-mirror-refresh.yml`）以及發布重新整理會重寫已翻譯的鏡像與 `.i18n-state.json`。
變更根目錄 `llm.txt` 的功能 PR 也會提交其機械複本。鏡像閘道會透過
`scripts/check/lib/gateMode.mjs`，依照以下順序解析其模式：`--mode=pr|release`、
`OMNIROUTE_GATE_MODE`，接著是 Actions 事件。本機執行預設為 `release`。

- `check:docs-sync` 會在 release 模式中執行所有檢查。PR 模式會檢查 package.json/OpenAPI
  版本、根目錄 CHANGELOG 標題與已被取代的文件。在 `config/quality/derived-paths/*.json` 中
  宣告為翻譯撰稿者的 head 分支會嚴格執行兩個鏡像檢查。修改 `llm.txt` 或其複本的 PR 會執行
  嚴格的 `llm.txt` 檢查，而修改已翻譯 CHANGELOG 鏡像的 PR 會執行嚴格的 CHANGELOG 檢查。
  兩個文件工作都會使用 Actions PR merge commit 的第一個父提交作為差異基準。當 PR 變更根目錄
  `llm.txt` 時，請執行 `node scripts/i18n/sync-llm-mirrors.mjs`，並將其輸出與根目錄變更一併
  提交。對於其他 PR，當每個鏡像都存在、保留其 `---` 分隔符，且包含根目錄內文或多數鏡像共用的
  內文時，一致性檢查會容許繼承的 `llm.txt` 漂移。
- `check:pr-derived-paths` 允許在根目錄 `llm.txt` 變更旁加入這些機械複本，前提是已提交的複本
  符合從基準版本產生的複製器輸出，包括其地區設定標頭。其他翻譯則遵循現有的衍生族群規則。
- 預提交 hook 會執行 `check-docs-sync.mjs --mode=pr`，因為單純的本機執行預設為 release
  模式；在該模式中，從基準繼承而來的過期鏡像會阻擋後續每次提交，直到翻譯波次執行為止。相同規則
  也適用於 Husky hook 執行的任何具模式感知能力的閘道：hook 傳入 `--mode=pr`，而 release
  模式的執行則提供嚴格判定。
- 鏡像內容單元測試（`tests/_helpers/mirrorFreshness.ts`：`cycle-docs-mirror-contract`、
  `resilience-pre-dispatch-docs-mirrors`、`cli-env-quality-docs-mirrors`、
  `docs/*-locales`）——release 模式會確認每個地區設定。PR 模式只會確認依據
  `.i18n-state.json` 與英文來源保持最新的鏡像（整個檔案的雜湊，或測試固定之區段所記錄的區段
  雜湊），並附上原因略過過期鏡像。`target_hash` 來源檢查在兩種模式中都會針對每個地區設定執行。
  新鮮度以每個 `## ` 區段為單位，單元 `run-translation.mjs` 會計算雜湊；較長的區段（此檔案的
  閘道清單約佔一半）表示其中任何編輯都會使那些鏡像過期，而其 PR 模式判定會略過它們，直到下一
  個波次為止。若英文來源不再包含某個錨點，則會回退至整個檔案的比較。
- `i18n translation drift` —— PR 上為建議性檢查，在推送、 nightly 與發布截點上為嚴格檢查，
  因此過期鏡像無法在發布中出貨。

`scripts/i18n/sync-llm-mirrors.mjs`（也以 `syncLlmMirrors()` 匯出，支援 `--dry-run`）
會在變更其來源的 PR 中重寫 `llm.txt` 鏡像。發布重新整理、翻譯波次與排程的
`i18n-mirror-refresh.yml` 也會執行它。排程重新整理會透過 dry run 偵測繼承的漂移，並在
`check:docs-all` 之前同步複本。

`docs/diagrams/` 下的十二個 README SVG 是產生的（`scripts/docs/gen-readme-<name>.mjs`；
`npm run docs:readme-diagrams` 會重新產生全部檔案）。每個檔案都有一個位元組比較單元測試
（`tests/unit/docs/readme-*-svg.test.ts`，工作 `test-unit`），在 release 模式中，若提交的檔案
已過期便會失敗；在 PR 中，`check:generated-artifacts` 會判定 PR 編輯的 SVG，而基準版本的漂移
會留給發布重新整理（請參閱[產生的檔案與發布時寫入的衍生基準](#generated-files-and-derived-baselines-written-at-release)）——
同時 `check:docs-counts` 會從其 `<text>` 節點讀取標準數字——這就是為什麼外框化步驟會將每個
外框化字串都以不可見的 `<text>` 保留在檔案中。SVG 標準數字檢查會讀取
`SVG_DIAGRAM_FILES`（`scripts/check/check-docs-counts-sync.mjs`）中列出的檔案：
`docs/diagrams/readme-hero.svg`、`free-tier-budget.svg`、`promise-pillars.svg`、
`comparison-table.svg`、`cli-terminal.svg`、`tier-cascade.svg`，以及
`public/images/tier-flow-dark.svg` 與 `tier-flow-light.svg`；free-forever、catalog-entry、
recurring-pool 與 scoring-factors 宣稱也會讀取 `promise-pillars.svg`、
`free-tier-budget.svg` 與 `strategies-grid.svg`。這些產生器繪製的數量（提供者總數、MCP 工具、
路由策略、free-forever 提供者等）來自事實快照 `docs/reference/derived-facts.json`，透過
`scripts/docs/readmeFacts.mjs` 取得，而不是來自常值，因此在任何分支上重新產生圖表都會重現
已提交的檔案。`free-tier-budget.svg` 會從相同快照（`code.freeTierBudget`，即 facts probe
記錄的目錄摘要）繪製其列，因此對 `FREE_MODEL_BUDGETS` 的變更會在下一次重新整理時抵達卡片，
而不會使 CI 變紅。

### 衍生值：`pr` 與 `release` 閘道模式

功能 PR 絕不會寫入依賴其基準狀態的值：提供者、遷移、MCP 工具與策略數量、README SVG 數字、
facts 快照。其中一個步驟會重新計算所有這些值，即由發布流程與 nightly 衍生重新整理 PR 執行的
`npm run release:refresh-derived`。因此，**在發布之間，基準版本刻意落後於即時程式碼**，而若閘道
或測試將樹狀目錄與即時程式碼比較，則在某個同儕新增提供者後的每個 PR 都會變紅。判定衍生值的
閘道因此會在兩種模式之一中執行，模式由 `scripts/check/lib/gateMode.mjs` 解析（採用第一個符合項）：

1. 命令列中的 `--mode=pr|release`；
2. `OMNIROUTE_GATE_MODE` 環境變數（`pr` 或 `release`）；
3. 根據 GitHub Actions 事件自動判定：其 head 並非 `release/v*` 的 `pull_request`、`merge_group`，或推送至 `omni-queue/**` → `pr`；其他所有情況（推送、排程、dispatch、發布 PR `release/v* → main`、任何本機執行）→ `release`。

`check:docs-counts`（`scripts/check/check-docs-counts-sync.mjs`）在各模式中的失敗條件：

| 模式      | 失敗條件                                                                                                                                                                                                                                                                                    | 需要即時事實 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `release` | 每項檢查都會與從樹狀結構收集的事實進行嚴格相等比對（閘門一直以來的行為）：過時的計數、版本、涵蓋率下限或 SVG 數字都屬於 STRICT 漂移                                                                                                                                                         | 是           |
| `pr`      | 僅檢查變更所造成的內容，使用相同的宣告擷取器，與 PR 基準進行差異比對：(1) 對於該檢查和檔案，基準中不存在的受管理值（「PR 編輯了受管理數字——請將該行還原為基準文字」）；(2) 基準包含但 head 遺失的必要宣告。不需要事實的內容不變量會如同 release 模式執行；僅限 release 的檢查則會列出並跳過 | 否           |

代理程式指示檔完全不包含任何衍生計數：`AGENTS.md`、`llm.txt`（及其
`docs/i18n/*/llm.txt` 副本）、bs `AGENTS.md` 分支、
`open-sse/services/AGENTS.md`、`src/shared/constants/agentSkills.ts`、
`skills/README.md` 以及每個 `skills/*/SKILL.md` 都會指向來源（例如
`src/shared/constants/routingStrategies.ts` 中的 `ROUTING_STRATEGY_VALUES`），並改為指向
`npm run facts`。因此，不變量「No derived counts (agent-instruction file …)」在兩種模式中都會因其中存在計數而失敗（提供者、遷移、MCP 工具與範圍、路由策略、評分因素、模式套件），如此一來發布重新整理就不必改寫指示檔。

在 `pr` 模式中，寫入器分支可以編輯受管理值：`chore/derived-*`（夜間重新整理
PR）、`release/v*`，以及翻譯批次 `docs/i18n-*` 和 `chore/i18n-*`
（`scripts/check/lib/derivedClaimsDiff.mjs`）。佇列批次（`merge_group`、Mergify 草稿、
`omni-queue/**`）不會再次進行判定：它們只是彙總閘門已逐一判定過的 PR。

結束代碼：`0` 表示乾淨 · `1` 表示 STRICT 漂移（或使用 `--strict` 時的軟性漂移）或受管理值違規 · `2` 表示基礎設施問題——無法收集程式碼事實（tsx 探測失敗或逾時；逾時設定為 `OMNIROUTE_FACTS_TIMEOUT_MS`，預設為 600000 ms），或在 CI 中無法解析 PR 差異基準。結束代碼 2 絕不代表文件發生偏差：請重新執行工作或修正環境。

各模式的執行位置：

| 位置                                                                                       | 模式                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 功能 PR — `ci.yml` 工作 `docs-sync-strict`、`quality.yml` 步驟「Docs accuracy」            | `pr`（自動）；工作會將基底傳入 `BASE_SHA`，並使用 `fetch-depth: 2` 取出                                                                                                            |
| `merge_group`、`omni-queue/**` 候選項目、合併佇列的完整閘道清單                            | `pr`                                                                                                                                                                               |
| 發行 PR（`release/v* → main`）、推送、排程與手動執行                                       | `release`                                                                                                                                                                          |
| Release-Green（`scripts/quality/validate-release-green.mjs`）                              | HARD 項目以 `OMNIROUTE_GATE_MODE=pr` 執行（「基底是否造成問題？」）；DRIFT 項目 `derived-refresh` 執行 `npm run release:refresh-derived -- --check`（嚴格檢視，絕不開啟 base-red） |
| Release（`/generate-release` 階段 0a 與 1；技能連接是由個別擁有者核准的變更）              | `npm run release:refresh-derived` 會寫入衍生檔案；接著發行 PR 自身的檢查會以 `release` 模式執行                                                                                    |
| `nightly-derived-refresh.yml`（每日、最高的 `release/vX.Y.Z`，在 release-freeze 期間跳過） | `npm run release:refresh-derived -- --profile=nightly`；有差異時會從 `chore/derived-refresh` 保持一個 PR 開啟；絕不合併                                                            |

其背後的命令：

- `npm run facts` 會以 JSON 列印每個衍生數字（`scripts/release/facts.mjs`）。
  `--key=code.mcpTools` 會列印一個值，`--snapshot` 會讀取已提交的快照，而不是即時樹狀目錄。無法收集 facts 時退出碼為 2。
- `npm run release:refresh-derived`（`scripts/release/refresh-derived.mjs`）會依以下順序，在單次執行中重新計算衍生檔案（供 `--only=` 使用的步驟 ID）：`provider-reference`
  （`docs/reference/PROVIDER_REFERENCE.md`）、`facts`（快照）、`docker-pulls`、`numbers`
  （將 counts gate 的重寫計畫套用至文件，接著同步至其 `docs/i18n/` 鏡像）、
  `readme-diagrams`、`skills`（產生的 `SKILL.md`）、`e2e-timings`（在樹狀目錄包含
  `syncE2eTimings` 前跳過）、`ui-keys`（刪除 `en.json` 移除的鍵，並使用
  `--rewritten-since=<ref>` — 預設為 `origin/main` — 重新佇列自上次發行後重寫的英文值；這些值會在同一次執行中，透過環境或 `.env` 中設定的後端（只讀取 `OMNIROUTE_TRANSLATION_*` 這些鍵）或 Google 引擎進行翻譯。沒有後端時，絕不會寫入 `__MISSING__` 標記：發行設定檔會失敗，nightly 會跳過這些鍵，而 `--allow-untranslated` 則會刻意寫入這些標記）、`llm-mirrors` 與 `verify-generated`（寫入後，release 模式中的 `check:generated-artifacts`
  與 `check:agent-skills-sync` 必須通過；在 `--check` 中，以及 `--only`
  排除該步驟時跳過；失敗時退出碼為 2）。`changelog` 步驟為選擇性啟用（僅限 release 設定檔使用 `--with-changelog`）。`--profile=nightly`
  絕不處理版本聲明。使用 `-- --check` 時不會寫入任何內容；任何檔案將會變更或受管理的值需要手動編輯時，退出碼為 1（兩者都會列出）；基礎設施失敗時退出碼為 2。`--json` 會以 JSON 列印結果。`docker-pulls` 步驟會加總 Docker Hub 上 `diegosouzapw/omniroute` 與 `cheaperinference/omniroute` 的拉取次數，並將格式化的徽章寫入 `docs/badges/docker-pulls.json`。在 `--check` 中會跳過此步驟；若 Docker Hub 請求失敗，重新整理仍會保留現有的徽章檔案。
- `docs/reference/derived-facts.json` 是上次重新整理所使用 facts 的快照。只有重新整理程序會寫入它。README SVG 產生器會讀取它，而 PR 時的單元測試會以它比較已提交的文件與產生檔案 — 絕不使用即時程式碼。測試套件唯一的即時比較是 `tests/unit/check-docs-counts-sync.test.ts` 中的「發行重新整理會關閉循環」：使用即時 facts 時，將重新整理的重寫計畫套用至記憶體後，不會留下任何未回報的 STRICT 漂移，且重新規劃不會造成任何變更。

若要在本機重現（本機執行預設為 `release`）：

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

若沒有可解析的基底（沒有 `BASE_SHA`/`BASE_REF`，且沒有本機的 `origin/release/v<version>`），本機
`pr` 執行會列印警告並跳過差異，而不是失敗。

### 工作：`i18n-ui-coverage`

| Script                            | 驗證內容                                                                                                                                                            | 阻擋                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n 金鑰涵蓋率 ≥ 65%                                                                                                                                            | 是（兩種模式）          |
| `check:ui-icu`                    | 每個 UI 目錄中的每則訊息都能以 `IntlMessageFormat` 編譯                                                                                                             | 是（兩種模式）          |
| `check-ui-value-drift` (inline)   | 重寫的英文 **值** 不會留下過時的翻譯                                                                                                                                | 是（僅限 release 模式） |
| `check-new-key-coverage` (inline) | 每個 **新增**的英文金鑰都已翻譯至每個語系 — `__MISSING__:` 標記會被拒絕                                                                                             | 是（僅限 release 模式） |
| `check-key-completeness` (inline) | 每個 UI 目錄（以及使用 `--catalog=cli` 時的每個 CLI 目錄）都具備與其 `en.json` 完全相同的金鑰集合；在 `pr` 模式中，每個 PR 變更的目錄都會與合併基準中的自身版本比對 | 是（兩種模式）          |
| `check-translation-ratio`         | 每個語系的實際翻譯比例（與英文相同／佔位符／缺少的項目在允許清單之外）不得超過 `config/quality/i18n-translation-baseline.json` + 寬限值                             | 是（僅限 release 模式） |

需要 `fetch-depth: 0` — 值漂移閘門會將 `en.json` 與合併基準進行差異比較。

**兩種模式（自 2026-11-13 起）。** 功能 PR 會在 `en.json`（以及
`bin/cli/locales/en.json`）中新增或重寫金鑰，且不會變更其他語系；`check:pr-derived-paths`（工作
`pr-test-policy`，系列 `config/quality/derived-paths/translation.json`）會使變更其他語系的功能 PR
失敗。其他語系會由 `release:refresh-derived` 每個版本完成一次更新；此命令會呼叫
`scripts/i18n/sync-ui-keys.mjs` 中的 `syncUiKeys()`（新增缺少的金鑰、刪除已移除的金鑰、以
`rewrittenSinceRef` 標記英文已重寫的翻譯、進行翻譯），或透過翻譯批次完成。
閘門會從 `scripts/check/lib/gateMode.mjs` 讀取模式：在 `pr` 模式（功能 PR、
`merge_group`、`omni-queue/**`）中，上述 release 模式閘門會印出 `SKIP reason=pr-mode` 並以
0 結束；在 `release` 模式（版本 PR、推送至 `main`、`workflow_dispatch`、本機執行）中，閘門會如
往常般嚴格執行，而在版本 PR 上，具差異感知能力的閘門會取得 `BASE_REF=origin/main`，因此
會判定本週期新增或重寫的每個金鑰。使用 `--mode=pr` 可在本機預覽功能 PR 的判定結果。

在 `pr` 模式中仍變更語系目錄的 PR（翻譯批次、版本更新、僅翻譯修正）不會被跳過：
`check-key-completeness` 會將每個變更的目錄與合併基準中的相同目錄進行判定
（`scripts/i18n/lib/touched-catalogs.mjs`），若目錄遺失金鑰、包含 `en.json` 沒有的金鑰、
將實際翻譯變成 `__MISSING__:` 標記或英文文字，或某個 PR 未變更的英文字串其值不再插入
相同的佔位符／標籤，就會失敗。PR 中新增的目錄必須包含完整的 `en.json` 金鑰集合。這涵蓋了
PR 所變更目錄中，比例閘門與 CLI 奇偶一致性閘門會檢查的內容。

語系奇偶一致性單元測試（`cli-i18n-catalog`、`i18n-pt-br`、`i18n-vi-completeness`、
`i18n-placeholder-parity`）會透過 `tests/_helpers/localeParityMode.ts` 遵循相同模式：在
`pr` 模式中，它們會跳過金鑰奇偶一致性判定，並將英文自合併基準以來已變更之金鑰的佔位符
奇偶一致性留給版本更新處理（若單元測試工作使用的淺層簽出無法讀取合併基準，則會涵蓋每個
金鑰）。該 helper 是唯一獲核准的依模式條件跳過方式：
`check:test-masking` 會計算 `.skip(` 與 `{ skip: true }`，但不會計算它所回傳的計算結果
`{ skip: "<reason>" }`，因此 `tests/unit/locale-parity-mode.test.ts` 會固定允許使用它的
測試清單 — 新增項目必須以審查過的方式編輯該清單。

#### `check-ui-value-drift` — 過時翻譯閘門

捕捉其他閘門在結構上無法察覺的唯一 i18n 回歸：英文值被重寫，而從先前英文衍生的翻譯
仍停留在原處，導致非英文使用者持續看到措辭肯定、如今卻已錯誤的內容。

此功能已正式上線。`oauthModal.googleOAuthWarning` 在 Antigravity 登入 helper
合併時被重寫（#5203）；**43 個語系中有 39 個**仍保留著告訴操作人員「複製完整 URL 並貼到下方」
的文字 — 但該流程無法在該提供者上完成。直到 #8463 才被發現，原因如下：

- `sync-ui-keys` 只會回填**不存在**的金鑰，絕不會處理已**過時**的金鑰；
- `check-ui-keys-coverage` 計算的是金鑰的_存在性_，因此過時的翻譯仍會被視為已涵蓋；
- `check-translation-drift` 追蹤的是 `docs/i18n/<locale>/**.md` 文件鏡像 —
  它從不讀取 `src/i18n/messages/*.json`。它會在工作 `docs-sync-strict` 中執行：
  PR 上提供建議、推送與每晚執行時嚴格檢查；翻譯批次會更新鏡像，而不是功能 PR。

**具差異感知，而非以基準線為依據。** 它會比較合併基準點中的 `en.json` 與
工作樹；對於每個英文值有所變更的鍵，任何仍保留未更新翻譯的 locale 都會被視為過時。這會刻意**凍結既有債務**——差異無法揭示長期存在的翻譯源自哪個舊英文，因此閘門只會判斷目前變更觸及的部分。另一種方式（按鍵建立雜湊基準）會耗用約 600 KB 的產生檔案，是現有最大基準檔的 3 倍，並且每個 i18n PR 都會造成變動。

有兩種方式可以滿足要求：

1. 更新受影響的翻譯，或
2. 將其設為 `__MISSING__:<new english>`——執行階段接著會提供修正後的英文
   （`src/i18n/request.ts::deepMergeFallback`、#7258），並將該鍵排入翻譯佇列。

如果字串的**意義**有所變更，請優先**重新命名鍵**：新鍵無法繼承過時的翻譯。#8463 採用的就是這種模式。

```bash
npm run i18n:check-value-drift          # 嚴格模式（CI 執行的內容）
npm run i18n:check-value-drift:warn     # 僅回報
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

當無法讀取基準目錄（沒有基準 ref 的淺層複製）時，會以 `SKIP reason=base-unresolved` 結束並回傳 0，與 `check-openapi-breaking` 的行為一致。僅限發布模式：功能 PR 會重寫英文並停在此處；發布更新則會標記其留下的翻譯（`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`，使用相同的 `findStaleTranslations`）。

### 工作：`i18n`

完整的 i18n 驗證矩陣（每個 locale 一個工作）。整個工作僅供參考。

| 指令                            | 驗證內容                 | 是否阻擋                                               |
| ------------------------------- | ------------------------ | ------------------------------------------------------ |
| `validate_translation.py quick` | 每個 locale 的翻譯完整性 | **僅供參考**（整個工作設定 `continue-on-error: true`） |

### 工作：`pr-test-policy`

僅在提取要求上執行。

| 指令                   | 驗證內容                                                                                             | 是否阻擋 |
| ---------------------- | ---------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | 變更 `src/`、`open-sse/`、`electron/` 或 `bin/` 中生產程式碼的 PR，必須包含或更新測試（硬性規則 #8） | 是       |
| `check:test-masking`   | 變更後的測試檔案不會減少淨斷言數量，也不會加入 `assert.ok(true)` 恆真式                              | 是       |
| `check:pr-evidence`    | PR 內文引用變更的測試／VPS 證據（透過搜尋 PR 文字將硬性規則 #18 機械化——不穩健，請參閱待辦事項）     | 是       |

### 工作：`test-vitest`

在 `build` 後執行。失敗時會阻擋合併。

| 測試套件         | 驗證內容                                                 | 是否阻擋                                                              |
| ---------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| `test:vitest`    | MCP 伺服器（110 個工具）、autoCombo、快取——vitest 執行器 | 是                                                                    |
| `test:vitest:ui` | UI 元件測試——vitest 執行器                               | **會阻擋**——`vitest.config.ts` 明確排除既有失敗；新的失敗會使工作失敗 |

### 工作：`test-doc-pinned`

在沒有變更程式碼、文件或訊息目錄的提取要求上執行
（`code != 'true'` 且 `docs == 'true'` 或 `i18n == 'true'`）。失敗時會阻擋合併
（核准條件為 `pr-without-code`，與該工作的 `if` 條件一致）。

這類 PR 會略過單元測試、Vitest 與整合測試工作，但有些測試會以檔案形式讀取文件或
目錄（`AGENTS.md`、`docs/ops/OMNI_QUEUE.md`、`docs/openapi.yaml`、
`src/i18n/messages/en.json`）。在 2026-11-28 之前，這些測試只在 omni-queue 批次中執行；當
文件 PR 使其中一項測試失敗時，會導致整個批次變紅。

| 指令                                          | 功能                                                                                                                       |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 列出提及變更文件或目錄的受追蹤測試檔案，或列出包含該文件的目錄                                                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | 使用從 `package.json` 讀取的 `test:unit:ci:shard`、`test:integration:ci`、`test:vitest` 和 `test:vitest:ui` 指令執行該清單 |

變更檔案會從提取要求的合併提交中讀取，將第一個父提交與合併提交進行比較
（`git diff --name-only --no-renames HEAD^1 HEAD`）：也就是 PR 在基準尖端之上所變更的內容，
並包含重新命名的兩個路徑。此工作不會命名任何事件 SHA，也不會取得任何內容；如果
簽出不是雙父合併提交，便會失敗。

測試可以透過路徑常值、匯入（相對路徑，或透過 `@/` 與
`@omniroute/open-sse/` 別名），或帶有插值的範本來命名檔案；其中靜態目錄會被計入
（`docs/i18n/${locale}/...` 會命名 `docs/i18n`）。會追蹤一層輔助程式：若
`tests/` 或 `scripts/` 下的非測試模組命名了變更檔案，則所有匯入該模組或命名其路徑的
測試都會被固定選取。選取機制會傾向於多執行測試。若某個檔案沒有任何測試套件會收集
（例如 e2e 規格、子套件測試），該檔案會列在工作摘要中，但不會執行。

空的選取會在任何安裝之前結束工作。有程式碼變更時，該工作會略過：單元測試、Vitest 和整合測試工作會執行每項測試。

選取機制仍然無法看見以下內容，因此這些內容仍只會在批次中執行：

- 透過兩個或更多輔助模組（輔助模組的輔助模組）才能到達的文件；
- 測試所產生的指令碼讀取的文件，但未以常值指定該指令碼的路徑，或測試所匯入的 `src/` 或 `open-sse/` 下的模組。

### 每晚工作流程（排程、參考性）

這些工作會依據 cron 排程（以及 `workflow_dispatch`）執行，絕不會在 PR 上執行。全部皆為參考性工作。

| 工作流程               | 驗證                                                                                                                                      | 阻斷性     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `nightly-property`     | 使用隨機種子與高執行次數的 fast-check 屬性測試                                                                                            | **參考性** |
| `nightly-resilience`   | 堆積成長閘門、混沌故障注入、k6 負載／浸泡測試                                                                                             | **參考性** |
| `nightly-llm-security` | promptfoo 注入防護（阻擋模式）及 garak 探測（沒有提供者密鑰時跳過）                                                                       | **參考性** |
| `nightly-schemathesis` | 使用 `docs/openapi.yaml`，針對執行中的 OmniRoute 進行 OpenAPI 契約模糊測試（schemathesis）——呈現規格違規／未處理的 500 錯誤（階段 8 B.4） | **參考性** |
| `nightly-mutation`     | 快速單元測試階段的 Stryker 變異測試分數——存活的變異體會呈現不夠嚴謹的 assert                                                              | **參考性** |
| `nightly-compat`       | 支援的 `engines.node` 範圍之間的 Node 引擎相容性矩陣                                                                                      | **參考性** |

效能基準（堆積、TTFB、建置時間）會予以記錄，但不會作為閘門：請參閱 [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md)（`npm run perf:lts-baseline`）。

---

## Velocity 階段（2026-08-30 → v4.0 LTS）：所有基準線放寬 20%

擁有者決策（2026-08-30）：在 v4.0 模組化完成前，交付速度比維持債務上限更重要。所有**數值型**調整基準線都在一次可稽核的操作中放寬 20%，並在 `config/quality/quality-baseline.json` 中宣告此階段：

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| 變更內容                                                                                                                                             | 位置                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — 越低越佳的計數 ×1.2，越高越佳的百分比 ÷1.2（保留 60 的涵蓋率下限，`eslintErrors` 維持 0，`eslintWarnings` 為凍結抑制計數的 20%） | `quality-baseline.json`（`_relax_velocity_2026_08_30` 註記列出每個變更的前值 → 後值）                  |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                     | `complexity-baseline.json`、`duplication-baseline.json`                                                |
| `cap`、`testCap`、每個 `frozen[*]` / `testFrozen[*]` 的行數上限 ×1.2                                                                                 | `file-size-baseline.json`                                                                              |
| 每個檔案／每個 TS 程式碼的計數 ×1.2                                                                                                                  | `api-typecheck-baseline.json`、`dashboard-typecheck-baseline.json`、`open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                  | `scripts/check/check-openapi-coverage.mjs`                                                             |
| 當 `_policy.requireTighten === false` 時，`--require-tighten` 改為提供建議                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nightly `bank-ratchet-shrinks` 暫停（它會儲存測得的縮減並抵銷預留空間）                                                                              | `.github/workflows/nightly-release-green.yml`                                                          |

允許清單（`eslint-suppressions.json`、`test-masking-allowlist.json`、`test-discovery-baseline.json`、…）**不是**預算，因此未予變更。通過／失敗政策閘門（秘密、SQL 規則、文件／環境合約、i18n 同步性、單元測試）維持不變 — 紅色測試仍然是紅色測試。

**工具**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — 一次性放寬操作（`scripts/quality/relax-baselines.mjs`）；拒絕以相同註記執行兩次。
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — 以 CI 的方式測量每個數值閘門，並輸出各閘門剩餘的預留空間（`scripts/quality/baseline-headroom.mjs`）。每晚的 `baseline-headroom` 工作會將表格發佈在工作流程執行摘要中，並將其 JSON／Markdown 報告以上傳至 `baseline-headroom-<run_id>`，保留 90 天。警告與嚴重列會標示距離上限 10% 以內或已超過上限的閘門。請將這些報告視為預算即將耗盡的早期警告；檢查有問題閘門的 `_rebaseline_*` 註記。此工作不再建立或更新永久議題；#12149 保留較早的報告歷史。

**新程式碼模式（Clean-as-You-Code）— 自 2026-08-30 起，僅限 PR 快速路徑**

在 `pull_request` 事件中，`quality.yml` 會將 `--base-ref <PR base SHA>` 傳給 `check:file-size`、`check:complexity-ratchets` 和 `check:dead-code`。對於 `check:complexity-ratchets` 和 `check:dead-code`，閘門會將 HEAD 與合併基準進行比較，且**僅限於 PR 修改過的檔案**（`scripts/check/newCodeMode.mjs`：合併基準會具體化到一次性的 `git worktree` 中，ESLint／knip 會在該處及 HEAD 上執行，並比較每個檔案的計數）：

- **阻擋** — PR 在其修改的檔案中新增圈複雜度／認知複雜度違規或無效匯出（記錄中會出現 `complexityNewCode=`、`cognitiveComplexityNewCode=`、`deadExportsNewCode=`）；
- **提供建議** — 全域總數與凍結基準線的比較。繼承的漂移不會使無辜的 PR 變紅；漂移會在版本發佈協調時重新凍結，並由預留空間工作加以監控。

`check:file-size` 會依自身規則使用基準參照（`scripts/check/check-file-size.mjs`、#8522）：它會檢查樹狀結構中的每個原始碼與測試檔案，透過 `git show` 讀取每個檔案在 PR 基準版本的行數，且只有當檔案成長超過其基準線上限（`frozen`／`testFrozen`，或基準線之外檔案的 `cap`／`testCap`）與其基準版本大小兩者中較大者時，才會使檔案失敗。因此，在基準版本上已經漂移的檔案不會使無辜的 PR 變紅。

`check:boundary:ratchet` 對其單一數值套用相同規則
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`)：在 PR 事件中，
`quality.yml` 的快速閘門與 `ci.yml` 的 lint 工作都會傳入 PR 基底 SHA，基底提交會從
`git archive` 匯出內容進行測量，而 PR 僅在其 `open-sse → src` 邊數超過
`metrics.boundaryOpenSseToSrc` 與基底計數兩者中較大者時失敗。基底超過上限的漂移會被回報
（`base drift herdado`），但絕不會讓原本無辜的 PR 失敗；push → main 維持絕對上限，而
無法解析的基底 SHA 則會在發出警告後回退至該上限。

一個 omni-queue 候選項目（推送至 `omni-queue/**`，請參閱
[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)）會獲得與 pull request 相同的處理方式：
兩個工作流程都會將候選基底（`needs.changes.outputs.candidateBase`）作為 `--base-ref`
傳入，而 `check:ts7-diagnostics-ratchet` 也會針對它執行。對於兩個新程式碼閘門，比較基底
就是該 SHA 本身，而不是頂端 merge 提交的第一個父提交，因此批次中的每個 pull request
都會受到評估。

`workflow_dispatch` 執行、release-green sweep 與 nightly headroom 工作都沒有 PR 基底，
因此維持絕對（全域）比較。目前覆蓋率、重複程式碼與類型覆蓋率仍維持全域（這些工具
無法以低成本產生逐檔差異）——候選項目將採用相同處理方式。

**在 v4.0 完成階段（LTS = 比之前更嚴格，而非「恢復正常」）**

1. 在純粹的 `release/v4.0.0` 頂端執行 `npm run quality:headroom --json` 以保留紀錄，接著
   執行 `npm run quality:ratchet -- --update`、`check:file-size --update`、
   `check:complexity-ratchets --update`、`check:dead-code --update`，以及每個 typecheck 閘門的
   `--update`——每個基準都會降至測量值。
2. 從 `quality-baseline.json` 刪除 `_policy`（重新啟用 `--require-tighten` 與 nightly
   banking），並在 `check-openapi-coverage.mjs` 中還原 `THRESHOLD = 36`（或更高）。
3. 在模組化帶來改善的部分，進一步收緊至低於測量值的門檻：檔案大小的 `cap` 恢復為 1000
   （或 800）、覆蓋率下限提高 5，以及模組化套件的 dead exports 設為 0。

## Ratchet 基準線 (`quality-baseline.json`)

Ratchet 引擎 (`scripts/quality/check-quality-ratchet.mjs`) 會讀取 `quality-baseline.json`
並將其與最新收集的 `quality-metrics.json` 進行比較。任何超過其 epsilon 而退步的指標都會使建置失敗。在
`ci.yml` 中，引擎會對基準線的不相交切片執行兩次：在 `test-coverage` 中使用
`--only coverage.`，在 `quality-gate` 中使用 `--except coverage.`（請參閱
[涵蓋率 ratchet 在 `test-coverage` 中執行](#the-coverage-ratchet-runs-in-test-coverage)）。

目前追蹤的指標：

| 指標                  | 方向   | 意義                    |
| --------------------- | ------ | ----------------------- |
| `eslintWarnings`      | `down` | ESLint 警告數量不得增加 |
| `coverage.statements` | `up`   | 陳述式涵蓋率不得下降    |
| `coverage.lines`      | `up`   | 行涵蓋率不得下降        |
| `coverage.functions`  | `up`   | 函式涵蓋率不得下降      |
| `coverage.branches`   | `up`   | 分支涵蓋率不得下降      |

若要在確實改善後更新基準線：

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` 旗標會將目前測量的值寫入 `quality-baseline.json`。
納入改善是發行／夜間工作的事項，而不是功能 PR 的事項：`--require-tighten`
（階段 6A.5）只會在發行模式（push、schedule、發行 PR、本機執行）中，讓未納入基準線的改善失敗。在功能 PR（`pr` gate 模式）中，它會將改善列為資訊並通過；在兩種模式中，退步都會失敗。在速度階段期間，任何地方都僅提供建議
（`_policy.requireTighten: false`）。請參閱
[在發行時寫入的產生檔案與衍生基準線](#generated-files-and-derived-baselines-written-at-release)。

### CodeQL ratchet：重新整理週期與手動觸發

**範圍。** 在提取要求中（`ci.yml` → `quality-gate` 和
`quality.yml` → `lint-guard` 中的 `CODEQL_RATCHET_SCOPE: auto`），閘門會判斷 PR 引入的內容：PR 自身分析（`refs/pull/N/head`，位於 head commit）的開啟 CodeQL 警示，且其警示編號在基底分支上並未開啟。只有在 PR 至少引入一個警示，且基底數量加上所引入的警示通過 `metrics.codeqlAlerts.value` 時才會失敗。它會等待 head 的分析，最長等待
`CODEQL_RATCHET_WAIT_SECONDS`（兩個工作流程中皆為 900；`--wait` 的優先權高於此值），每 60 秒輪詢一次。
5xx 錯誤會重試一次。若沒有分析或發生其他 API 錯誤，則會退回下方的發行範圍，並在記錄中說明。當基底已超過上限時，PR 範圍會在 PR 檢查中輸出 `::warning` 註解（「release over the CodeQL ceiling: N > M」），但不會使 PR 失敗。使用以下指令，可在本機重現 PR 判定：
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`。

**發行範圍在哪裡會阻擋。** 發行範圍會將預設分支的開啟警示數量與上限比較。它只會阻擋推送至 `main` 的操作：`ci.yml` 和 `quality.yml` 僅在推送至 `main` 和
`omni-queue/**` 時執行，步驟在 omni-queue 候選項目上設定為 `continue-on-error`，而 Release-Green 會將其記錄為 DRIFT 項目，永遠不會開啟 base-red。因此在進入 `main` 前，超過上限的發行不會阻擋任何事項：兩個各自新增一個警示的 PR，即使基底已有 5 個警示，也都會通過，而發行會在沒有紅色檢查的情況下到達 7 個警示；後續 PR 只會收到 `::warning`。選用的
`validate-release-green.mjs --codeql-hard`（預設關閉；由擁有者決定）會將測量到的超過上限數量視為 HARD，因此會開啟阻擋合併的 base-red 問題。跳過的測量會維持為 DRIFT。在 `nightly-release-green.yml` 中啟用它還需要驗證步驟具備
`security-events: read` 和 `GH_TOKEN`。若缺少這些項目，ratchet 會跳過，而該項目會回報「not
measured」。

發行範圍讀取的是**依排程重新整理的儲存庫狀態，而不是每個 PR 的狀態。**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` 會回報
`state: configured`、`schedule: weekly`：這是 GitHub 的預設設定掃描，而不是每次推送時進行的
分析。結果是：修正警示的 PR 合併後，發行範圍仍會讀取較舊、較高的數量，直到下一次排程掃描執行為止。
開啟的 PR 會在 PR 範圍中判定，因此過時的發行數量不會再使它們變成紅色。

**手動重新整理**：`gh workflow run codeql.yml --ref release/vX.Y.Z` 會重新執行
分析，並在數分鐘內重新發布警示。請先閱讀 `.github/workflows/codeql.yml`——其標頭說明它僅限於
`workflow_dispatch`，**因為它會與 GitHub 的「default setup」衝突**（`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`）。恢復 `push`／`pull_request`／
`schedule` 觸發程序前，需要先由**擁有者執行操作**：Settings → Code security →
CodeQL: Default → Advanced。未切換該設定前，不要新增 `schedule:` 觸發程序——這只會產生失敗的執行結果。

**在數量下降後收緊基準線**——`node scripts/check/check-codeql-ratchet.mjs
--update` 會將新的測量數量寫入 `quality-baseline.json` →
`metrics.codeqlAlerts.value`，使 ratchet 不會悄悄允許回升至舊的上限。實際範例（2026-09-02/03）：PR #12502 修正了 7 個實際警示（測量到的開啟警示數量從 13 降至 6）；PR #12530 將凍結的基準線從 11 收緊至 6 以符合現況；接著剩餘的 6 個警示都附上逐項理由被駁回，使開啟數量降至 0。

**駁回警示是操作人員的決定（硬性規則 #14）**——未記錄技術理由於駁回註解中時，絕不駁回 CodeQL 警示：上游通訊協定要求使用 `won't fix`，測試 fixture 使用 `used in tests`，CodeQL 無法辨識的清理器誤判使用 `false positive`（先例：`docs/security/ERROR_SANITIZATION.md`）。

---

## 測試重試原則（WS5.4，v3.8.49）

重試是以執行器為單位，絕不是全域套用——全面重試會將真正的回歸問題
轉化為無法察覺的不穩定測試：

| 執行器                | 原則                                                                                         | 原因                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Playwright（e2e）     | 僅在 CI 中使用 `retries: 2`，並設定 `trace: on-first-retry`                                  | 瀏覽器／網路時序確實具有非決定性；任何附帶追蹤記錄的重試，都能將不穩定測試轉化為可診斷的成品 |
| Vitest                | 不使用全域重試。已證實不穩定的測試應明確設定每項測試的重試次數（差異中可見，並在 PR 中審查） | 讓隔離清單保留在儲存庫中，絕不使用不透明的方式                                               |
| node:test（單元測試） | 永不重試                                                                                     | 不穩定的單元測試代表測試本身存在錯誤——應修正，而不是重新執行                                 |

待不穩定測試遙測資料完成後（WS5.2/5.3），目標 SLO：每項測試的不穩定率 <1%
（「立即修正」門檻），每條管線的通過率 ≥95%。業界參考值——
應根據我們自己的測量結果重新校準。

## 發布層級的棘輪漂移（WS5.5, v3.8.49）

當棘輪（檔案大小、複雜度、eslint 警告）在純粹的發布
tip 上發生迴歸——亦即多次合併的組合導致迴歸，但沒有任何單一 PR 能在其自身分支上重現
該迴歸——則應由**發布負責人一次性地在發布分支上**修正：優先採用抽取／重構；只有在附有已記錄的
理由條目時才能重新建立基準。絕不可將組合漂移推給貢獻者的 PR，也絕不可
針對每個 PR 重新建立基準（那會掩蓋真正的迴歸）。請先加以判別：在認定是你的 PR 導致問題之前，
先於探測用 worktree 中，針對純粹的 tip 重現紅燈狀態。

## 產生的檔案與衍生基準（在發布時寫入）

計畫 2026-11-13（「衍生數字與文字僅在發布時解析」）：功能 PR 會變更
**來源** — `src/shared/constants/providers.ts`、`docs/openapi.yaml`、技能目錄、
免費方案目錄，以及新的 e2e 規格。它不會重新產生由該來源計算出的檔案，也不會將測得的改進寫入基準。
這些檔案會由發布重新整理（`release:refresh-derived`）或每夜重新整理 PR 一次性重寫。在此之前，每個同級
PR 都會攜帶自己重新產生的副本，並與下一次合併發生衝突（2026-11-13：321 個開放
PR 中有 30 個重寫了 `PROVIDER_REFERENCE.md`，26–28 個重寫了 README 圖表）。

**守門檢查。** `check:pr-derived-paths`（工作 `pr-test-policy`）會使修改了
`config/quality/derived-paths/` 中某個檔案族群檔案的功能 PR 失敗：

| 族群        | 檔案                                                                                                                                                                                                                               | 重寫者                                                                                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`；`docs/reference/reach-facts.json`；`docs/badges/docker-pulls.json`；`docs/reference/PROVIDER_REFERENCE.md`；十二個產生的 README SVG；`skills/*/references/**`；沒有自訂區塊的 `SKILL.md` 檔案 | `release:refresh-derived`（facts、docker-pulls）、`node scripts/release/reach-facts.mjs`（每夜）、`gen:provider-reference`、`docs:readme-diagrams`、`generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync`（`syncE2eTimings()`）                                                                                                                                   |

寫入者（`release/v*`、`chore/derived-*`，以及基準的 `chore/bank-ratchet-*`）可獲豁免；僅變更一個族群及其
相應伴隨檔案的 PR 也可獲豁免（對於 `generated`：產生器指令碼、其測試、代理程式技能輸入 — `src/shared/constants/agentSkills.ts`、手寫的 `skills/**`
文件、`docs/openapi.yaml` — 以及 `changelog.d/**`），例如英雄區塊版面變更及其重新產生的 SVG，
或測試會讀取重新產生的 `SKILL.md` 檔案的技能修正。含有手寫
`<!-- skill:custom-start -->` 區塊的 `SKILL.md` 不屬於該族群：其自訂區塊可在功能旁邊維持可編輯。

孤立項目清理也不會依族群判定：當合併基準有該鏡像，而 `<doc>` 不再存在於 PR 的 head 時，PR 可以刪除
`docs/i18n/<locale>/<doc>`，也可以只編輯
`.i18n-state.json` 以從 `sources` 中移除這些文件。守門檢查會在 `orphan-cleanup` 下列出這些檔案。
刪除仍然存在之文件的鏡像仍屬違規：沒有其他管線會追蹤該狀態，而
`llm.txt` 和 `CHANGELOG.md` 鏡像各自有其寫入者。

**各閘道模式下的檢查**（`scripts/check/lib/gateMode.mjs`；輔助程式
`scripts/check/lib/derivedArtifactScope.mjs`）：

| 檢查                                                                 | `release`（push、schedule、release PR、本機）               | `pr`（功能 PR、queue batch）                                                                                                                                                |
| -------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                            | 每項 skill 都必須符合產生器輸出                             | 僅檢查 PR 編輯的 skill（其產生文字（自訂區塊以外）或 `references/`）；否則為 `SKIP reason=pr-mode`                                                                          |
| `check:generated-artifacts`（README SVG + e2e timing；需要完整歷程） | 每個 SVG 都必須符合其產生器；每個 spec 都必須有 timing 項目 | 僅檢查 PR 編輯的 artifacts；其餘為 `SKIP reason=pr-mode`；沒有 diff base → 判定每個 artifact（fail-closed）                                                                 |
| README SVG 位元組比較測試（`tests/unit/docs/readme-*-svg.test.ts`）  | 每個 SVG                                                    | 僅檢查 PR 編輯的 SVG（base 可解析時）；`test-unit` 的淺層 PR checkout 沒有 base，因此該處會以 `SKIP reason=base-unresolved` 略過，並由 `check:generated-artifacts` 負責比較 |
| e2e timing 完整性（`tests/unit/balance-e2e-shards.test.ts`）         | 每個 spec 都必須有項目                                      | 與 SVG 測試相同規則（新 spec 會以中位數權重執行）                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                        | 未入庫的改善會失敗（除非是 `_policy`）                      | 回報改善，但永不失敗；回歸仍會失敗                                                                                                                                          |

Release 模式會保留這些檢查在拆分前的判定結果、退出代碼與訊息；最多會新增一行，指出解析後的模式（`[agent-skills-sync] mode=release (auto: local run)`）。
測試會透過 node:test 的 `{ skip: releaseOnlyUnlessTouched(...) }` 選項略過，而 `check:test-masking` 會將其列在僅報告區塊中（它既不是 `.skip(`，也不是 `{ skip: true }`，因此不算硬略過）。`check:generated-artifacts` 會在 base 可解析的地方執行：工作 `lint`（`fetch-depth: 0`）中，緊接在 `check:agent-skills-sync` 之後。在本機執行
`npm run check:generated-artifacts -- --mode=pr` 可顯示該步驟在 PR 上會判定的內容。`check:docs-counts` 的 provider 總數交叉檢查（「Provider 參考總數（文件 vs 即時模組）」）屬於 counts gate 的一部分，並遵循該 gate 自身的模式。

刻意不屬於任何家族：由人員決定的政策檔案（`gate-manifest.json`、allowlist、
`admission-policy.json`、`provider-assets-provenance.jsonl`、`model-lifecycle.json`），以及功能 PR 可能需要與程式碼一併編輯的上限設定（`quality-baseline.json` 的 metric 項目、typecheck／檔案大小／複雜度基準、`eslint-suppressions.json` — 若 PR 修正了凍結的違規項目，會由 pre-commit ESLint 執行予以裁剪）。`src/i18n/routeNamespaces.generated.json` 同樣是產生檔案，但仍保留在功能 PR 中：應用程式會在執行時匯入它，因此無法等到重新整理時才更新。

## 將棘輪縮減存入基準——向下調整方向（#8584）

棘輪只有一半是自動化的，而且還是錯的那一半。**提高**上限只需手動編輯
JSON，十秒即可完成，也是解除紅燈 PR 阻塞最快的方法。
**降低**上限則需要有人執行 `--update` 並提交結果——而在
`bank-ratchet-shrinks` job 上線之前，沒有任何 workflow 會執行這項操作。實測結果
（2026-07-25）：有 18 個凍結檔案已經等於或低於新檔案的 800 行上限，其中最嚴重的
差距達 132 倍（`src/shared/validation/schemas.ts`，僅 19 行卻保留 2,523 的上限）；
複雜度上限在約 37 則重新建立基準的註記中從 `1794 → 2169`，且恰好只有一次
下降（−1）；而「下一個週期透過 `--update` 收緊」這句話寫了 31 次，卻只落實
一次。若上限比當初使其合理的程式碼存續得更久，就會悄無聲息地將每次已完成的
拆分成果，轉化為下一位編輯該檔案者可使用的成長額度。

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** 補上了這個循環：

|          |                                                                                              |
| -------- | -------------------------------------------------------------------------------------------- |
| 執行時機 | `schedule`（每日 3 次）+ `workflow_dispatch`——刻意**不**使用 `push`                          |
| 測量對象 | 最高版本的 `release/vX.Y.Z`，使用與 `release-green` 相同的解析方式與注入防護                 |
| 寫入內容 | `check:file-size --update` 與 `check:complexity-ratchets --update`（兩者的設計都只允許縮減） |
| 驗證方式 | `npm run check:ratchet-bank`（`scripts/quality/verify-ratchet-bank.mjs`）                    |
| 交付方式 | 一個永遠保持最新、以發布分支為目標的 PR——強制更新，絕不重複洗版                              |

基準存入採批次進行，而不是每次 push 都執行，因為它沒有延遲要求（在 8 小時內
存入縮減結果即可）；若每次合併都執行，則會在合併作業期間反覆重建 PR 分支，
並且每次都要支付完整 ESLint 掃描的成本。偵測仍在 push 時進行
（`release-green`）；只有基準存入採批次處理。

### 安全驗證器

該 job 會在無人監督的情況下寫入基準，因此 `verify-ratchet-bank.mjs` 是讓這項操作
可接受的關鍵。它會比較執行 `--update` 後的 tree 與 `HEAD`，並且在產生任何 commit
之前**中止該 job**——不開啟任何 PR——除非每項變更都屬於以下其中之一：

- `frozen` / `testFrozen` 數值條目被**降低**或**移除**
- `complexity-baseline.json` → `count` **降低**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **降低**

其他任何情況都會失敗：提高數值、新增條目、變更 `cap`/`testCap`，或
刪除／改寫 `_rebaseline_*` 註記（這些註記是記錄每個上限存在原因的稽核軌跡，
並與檔案條目一起儲存在同一個 `frozen` 物件中）。
能夠提高上限的 bot，會比現狀更加糟糕。迴歸防護：
`tests/unit/verify-ratchet-bank.test.ts`。

該 job 絕不會 push 至 `release/*`——PR 必須由人員合併，因此錯誤的測量結果
無法在未經審查的情況下進入分支。

## 白名單政策

每個無法因既有違規而失敗的 gate 都使用凍結的白名單
（例如 `KNOWN_STALE_DOC_REFS`、`KNOWN_MISSING`、`KNOWN_RAW_SQL`）。政策如下：

**修正根本原因；僅在違規原本就存在，且無法在同一個 PR 中修正時，才使用白名單。**

新增白名單項目時：

1. 加入包含正當理由的註解。
2. 參照追蹤議題（例如：`// #3498 — Phase 2 feature, not yet implemented`）。
3. 在修正違規的同一個 PR 中移除該項目 — 不再抑制作用中違規的過時項目本身就是缺陷（實作 6A.3 過時執行檢查後，孤立的白名單項目將使 gate 失敗）。

**請勿為了讓測試更快通過而新增白名單項目。** 白名單持續增長但 gate 顯示為綠色，只是一種品質良好的錯覺。

### 當 gate 在你的 PR 上失敗時

1. **仔細閱讀 gate 輸出** — 它會明確指出違反規則的檔案或符號。
2. **修正違規** — 大多數 gate 都是確定性的檔案系統檢查，只要程式碼正確就會通過。
3. **如果違規原本就存在**（也就是說，並非由你引入，但現在涵蓋於 gate 中）：加入包含正當理由註解及追蹤議題的白名單項目。
4. **如果 gate 是 ratchet**（涵蓋率、ESLint 警告、重複程式碼、複雜度）：表示你的變更使指標惡化。請修正根本問題；或（極少數情況下）執行
   `npm run quality:ratchet -- --update`，如果該變更是刻意的，且指標惡化可接受 — 但請在 PR 說明中記錄原因。
5. **建議性 gate**（`continue-on-error: true`）僅供參考 — 不會阻擋合併，但會出現在 CI 摘要中。仍請修正這些問題。

---

## 新增關卡

1. 建立 `scripts/check/check-<name>.mjs`（或 `.ts`）。政策關卡以 0/1 結束。
   棘輪式關卡透過 `collect-metrics.mjs` 將指標輸出至 `quality-metrics.json`。
2. 將 `"check:<name>": "node scripts/check/check-<name>.mjs"` 新增至 `package.json`。
3. 在 `.github/workflows/ci.yml` 中將其接入適當的工作
   （政策 → `lint` 或 `docs-sync-strict`；棘輪 → `quality-gate`）。
4. 如果它有允許清單，請套用來自
   `scripts/check/lib/allowlist.mjs` 的 `reportStaleEntries()`，以便自動偵測過時項目。
5. 在 `tests/unit/build/` 中撰寫測試，以涵蓋該關卡的偵測邏輯。
6. 更新本文件（在相關工作表格中新增一列）。

---

## 代理工具：迴圈內 LSP（選用）

除了 CI 關卡之外，OmniRoute 還提供**選用的** `agent-lsp` 鷹架
（專案層級的 `.mcp.json`，Fase 7 Task 15）。建立 `.mcp.json`
以向程式設計代理公開 TypeScript 語言伺服器，使其在撰寫程式碼**之前**解析符號／
診斷資訊——這是 `typecheck:core` 的「先編譯再宣稱」配套機制，可從源頭減少「虛構符號」錯誤。它刻意設計成
不會自動載入（由您選擇並驗證 MCP↔LSP 橋接）；損壞的項目只會記錄
連線錯誤，絕不會中斷工作階段。

---

## 合理化待辦清單（ROI 審查 — 第 9 階段第 3 波）

此清單已於 2026-06-17 與 `ci.yml` 核對（先前版本遺漏了
`audit:deps`、`check:tracked-artifacts`、`check:lockfile`、`check:licenses`、
`check:dead-code`、`check:cognitive-complexity`、`check:type-coverage`、
`check:codeql-ratchet`、`check:pr-evidence`）。對核對後的集合進行 ROI 審查後，
確認了以下合理化候選項目。**合併是機械式的 CI 變更；切換／移除則是保留給操作人員的政策決策。**以下項目目前均尚未套用。

**上方同樣未記錄的項目**（建議性、訊號較低）：`docs-lint` 工作
（markdownlint + Vale，整個工作均為 `continue-on-error`）以及獨立的掃描器工作流程
`semgrep.yml`／`codeql.yml`／`scorecard.yml`。`semgrepFindings: 0` 位於
`quality-baseline.json` 中，但未連接至 `ci.yml` 的阻擋式遞增檢查 — 此指標目前是孤立的。

### 合併／去重（機械式、風險較低）

每個候選項目都已於 2026-06-17 根據即時閘門狀態進行驗證（信任但核實）；
其中數個「顯而易見」的合併結果被發現隱藏著技術債，並非**乾淨的直接替換**。

- **`check:docs-sync` 執行兩次** — 在 `lint` 工作中獨立執行一次，並在 `check:docs-all`（`docs-sync-strict`）和 husky pre-commit hook 中再次執行。✅ **已完成** — 已移除獨立的 `lint` 呼叫。
- **CVE 掃描** — ❌ **不是乾淨的合併。**`audit:deps` 會阻擋高風險與嚴重性建議（在非 PR 執行，以及變更相依性資訊清單的提取要求中），並會阻擋五個鎖定檔中任何不完整的稽核。`check:vuln-ratchet`（osv）則會在相較於已提交基準的_regression_時失敗，並在需要時拒絕缺少的測量結果。保留兩者，才能同時維持固定的 npm 嚴重性閾值、獨立的套件稽核收據，以及 OSV 基準檢查。

### 相依性建議例外

`config/quality/dependency-audit-exceptions.json` 儲存 `audit:deps` 和
`check:vuln-ratchet` 在修正尚無法合併時暫時擱置的建議
（`scripts/lib/dependency-audit-exceptions.mjs`）。
每個項目會指定低於某個版本的一個套件、其涵蓋的 GHSA ID、允許要求它的開發相依性父項、
`expiresAt`、追蹤議題以及原因。項目只有在以下條件全部成立時才適用：

- 在該鎖定檔中，該套件低於修正版的每個副本都必須是 `dev: true`，且只能由列出的開發相依性父項要求（若存在生產路徑，閘門便會失敗）；
- 該建議必須已列出且不能是嚴重性建議（新的或嚴重性建議仍會阻擋）；
- 該項目尚未過期，且 `retireWhenLatest` 中的最新版本尚未依賴修正後的 major 版本。

新增或延長項目是擁有者的決定。目前的項目：低於 8.0.0 的 `tar`（#21921）。

- **循環偵測** — ✅ **已完成**（#15159 G-01/G-02）。此處的舊文字將 `check:cycles` 稱為「綠色、經整理的」閘門，並以 `check:circular-deps`（dpdm）回報 91 個循環為由，說明為何應維持其阻擋性質。該綠色狀態是**錯誤的綠色**：`check:cycles` 掃描了 5 個子目錄（450 個檔案），只匹配靜態的 `import|export … from`，並捨棄所有 `@/` 與 `@omniroute/open-sse/` 指定符，因此無法看見主導此儲存庫的動態匯入與別名循環。現已修正：該閘門會遍歷 `src` + `open-sse`（5023 個檔案），從 TypeScript AST 收集指定符（因此 `import("…")` 會計入，而類型位置的 `typeof import("…")` 不會），並解析 tsconfig `paths`。它找到 **14** 個循環，而非 0 個。由於 14 個既有循環無法在閘門 PR 中修正，`check:cycles` 現在是**遞增檢查**（`--ratchet`，`quality-baseline.json` 中的上限 `metrics.cycles.value = 14`，`direction: down`）— 它會阻擋任何_regression_，且數量只能下降。CI 執行 `npm run check:cycles:ratchet`。消除工作隨 **A-01** 進行。`check:circular-deps`（dpdm）仍作為更廣泛的第二意見而提供建議。
- **複雜度** — ✅ **已完成**（`check:complexity-ratchets`／`eslint.complexity-ratchets.config.mjs`）：一次 ESLint 遍歷，按 ruleId 計數，使循環複雜度與最大行數基準保持獨立；個別的 `check:complexity`／`check:cognitive-complexity` 仍保留供本機使用 `--update`。
- **`/api` 反幻覺** — ✅ **已完成**（`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`）：對 `src/app/api` 進行一次 FS 清單盤點，openapi-routes 與 docs-symbols 仍會獨立回報；個別項目仍保留供本機執行。
- **`check:node-runtime` 在 11 個工作中執行** — ⚠️ **ROI 較低。**每個都是獨立的 runner，且檢查耗時少於 1 秒；總節省約 10 秒，代價卻是失去便宜的逐工作防護。不值得進行這項變動。
- **CI lint 中的 `typecheck:noimplicit:core`** — ✅ **已從 lint 工作移除**（原本是建議性 `continue-on-error`）；阻擋式類型表面檢查為 `typecheck:core` + `check:type-coverage`。本機腳本仍予保留。

### 切換／決策（操作人員政策）

- `check:openapi-security-tiers`（建議性）— ❌ **無法乾淨地切換。**它會以結束碼 0 結束，但警告 `LOCAL_ONLY_API_PREFIXES` 下的數個 `traffic-inspector` 路由缺少 `x-loopback-only: true` 註解。要強制執行，必須先將這些註解加入 `openapi.yaml`。
- `typecheck:noimplicit:core`（建議性）— 大致已由阻擋式的 `check:type-coverage` 遞增檢查涵蓋。可切換為遞增檢查，或移除這個重複的第二次 `tsc` 傳遞。
- `test:vitest:ui`（目前為**阻擋式**）— 既有失敗已在 `vitest.config.ts` 中明確排除，並附有 `// #8618` 追蹤註解；新的失敗會使工作失敗。
- `check:secrets`（gitleaks，阻擋式遞增檢查固定在 3 個已記錄的誤判）— 將這 3 個項目加入允許清單以達到 0，或降級為建議性。它與 GitHub 原生密碼掃描及 `check:public-creds` 有重疊。
- `check:pr-evidence`（阻擋式，會搜尋 PR 內文）— 誤判風險高；若移除，會削弱硬性規則 #18 的執行，因此這確實是政策決策。
- `semgrep`（獨立的建議性項目）— 與 CodeQL 在 OWASP 系列上有重疊；將其基準連接至遞增檢查，或移除。

## 相關文件

- 軟體供應鏈（來源追蹤、SBOM、Trivy、Scorecard）：[`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — 金鑰集合一致性閘門

`scripts/i18n/check-key-completeness.mjs`（`npm run i18n:check-keys`，工作 `i18n-ui-coverage`）。
比較每個 `src/i18n/messages/<locale>.json` 與 `en.json` 的葉節點金鑰集合，若有任何缺少或多出的葉節點便失敗，
無論該金鑰何時加入。`__MISSING__:` 佔位符會計為已存在（其內容由比例閘門處理）。這是兩個基於差異／百分比閘門的絕對互補：
`check-ui-keys-coverage` 對每個語系強制 80% 的下限（約 13,000 個金鑰中缺少 43 個仍會顯示 99.7%），而
`check-new-key-coverage` 只判定 PR 加入 `en.json` 的金鑰。語系批次是從分支建立當日的 `en.json` 產生，
並持續翻譯數日，而基礎分支仍持續加入金鑰；該批次 PR 本身不加入任何金鑰，因此當批次 1（#13044）在九個語系中少了 43 個金鑰，以及批次 2（#13660）在八個語系中少了 10 個金鑰（2026-09-15）時，
兩個同級閘門都保持沉默。使用
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` 修正紅燈；`extra` 葉節點表示來源已移除該金鑰 — `sync-ui-keys` 會移除它（`--prune-extra` 為預設值）。`--warn`
只會回報而不會失敗。
`--catalog=cli` 會對 `bin/cli/locales` 執行相同比較（`npm run i18n:check-keys:cli`）；
兩個步驟都位於工作 `i18n-ui-coverage` 中。絕對檢查僅限發布模式：功能 PR 會看到
`SKIP reason=pr-mode`，修正會在發布重新整理或翻譯批次中執行，絕不會在功能 PR 中執行；變更語系目錄的
PR 則會改以合併基準進行判定（請參閱工作 `i18n-ui-coverage` 下的「兩種模式」）。

#### `check-new-key-coverage` — 新金鑰 i18n 閘門

`check-ui-value-drift` 的同級閘門。前者會捕捉英文值已被**重寫**、但翻譯仍停留原樣的情況；本閘門則會捕捉英文金鑰已被**加入**、但部分語系從未收到該金鑰的情況。

`check-ui-keys-coverage` 看不到這一類問題：它對每個語系強制百分比下限，而約 13,000 個葉節點中缺少 11 個金鑰，涵蓋率仍有 99.9%。單一語言的百分比無法表達「這項功能以未翻譯狀態發布」——整項功能可以在新的語系中加入而沒有任何文字，數字卻永遠不會變動。

它所記錄的事件如下：Orchestration Canvas 第 3 階段在當時已存在的 42 個語系中翻譯了 11 個金鑰。數小時後，EU 語言批次（#13044）將儲存庫擴增至 51 個語系，而新增的九個語系（`el`、`et`、`ga`、`hr`、`lt`、`lv`、`mt`、`sl`、`sr`）從未收到這些金鑰。`deepMergeFallback` 會以英文替代缺少的金鑰，因此故障模式是未翻譯的 UI，而不是空白的 UI——這是真實問題，而且其設計本身便是無聲的。

與其同級閘門一樣，它具備**差異感知能力**，會比較合併基準與工作樹中的英文，因此既有缺口會維持不變，啟用此閘門也不需要進行遷移。

**`__MISSING__:<english>` 標記不再符合條件（自 2026-09-17 起）。** 過去它是文件記載的延後處理方式——執行時會回退至正確的英文——直到 2026-09-16 有八個功能 PR 新增 61 個金鑰，並在全部 65 個語系中寫入該標記，而非進行翻譯：此閘門接受了每一個金鑰，沒有任何內容阻擋這些 PR，接著會阻擋發布的真實翻譯比例閘門對所有人失敗（pt-BR 為 3.2 % > 2.5 % + 0.5）。現在標記會被判定為缺少翻譯。僅限發布模式，自 2026-11-13 起：功能 PR 會看到
`SKIP reason=pr-mode`，而在發布 PR（`BASE_REF=origin/main`）中，閘門會判定本週期加入的每個金鑰。使用
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` 在發布重新整理或翻譯批次中修正紅燈，或使用
`npm run i18n:translate-new-keys`（`scripts/i18n/translate-new-keys.sh`，可安全在分離狀態下執行；若沒有 `OMNIROUTE_TRANSLATION_*` 環境變數則拒絕啟動）並行處理所有語系。必須維持英文的金鑰（固定的產品／引擎／旗標名稱）應放在
`scripts/i18n/untranslatable-keys.json` 中，絕不要使用標記。`vi` 完全禁止標記（`tests/unit/i18n-vi-completeness.test.ts`）。

#### `check-vitest-exclusions` — 暫停測試閘門

`vitest.config.ts` 的 `exclude` 清單中的檔案是未執行的測試，而閱讀樹狀結構的人會將其視為涵蓋範圍。共有 62 個檔案累積在註解
`// #8618 — pre-existing failure; remove this exclusion when fixed` 之後。問題 #8618 已於
2026-08-11 關閉，但它所追蹤的清單卻從 45 個項目增長至 62 個，每個新增項目都繼承了指向已失效問題的註解。當清單最終逐檔測量時（#13204），**62 個檔案中有 51 個在沒有變更來源的情況下，便能通過目前的樹狀結構**。

此閘門要求每個解析為實際檔案的排除項目：(a) 指定一個追蹤問題，以及
(b) 在 `config/quality/vitest-exclusions.json` 中以其測量狀態列出，讓新增項目成為專用檔案中的可審查差異，而不是在包含 60 個項目的陣列中再增加一行。它刻意不重新執行已排除的測試——這需要約 10 分鐘，應歸屬於定期工作；清冊會記錄每個項目上次測量的時間。
