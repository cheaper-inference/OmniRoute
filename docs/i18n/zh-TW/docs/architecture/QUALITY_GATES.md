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

## 門庫存和執行情況

### 考生錄取

CI和 Quality Gates 工作流程各自發出穩定的結論： `Gate / CI`和`Gate / Quality`。他們的版本化准入政策根據需要或建議列舉了每個上游工作。適用的所需作業必須成功：遺失、取消、跳過、待處理和未知結果無法建立PASS。有效的僅文件或僅目錄分類可能會使代碼通道不適用；沒有代碼的PR則欠`test-doc-pinned`工作（條件`pr-without-code`）； PR草案不是被接受的候選者。 `hotfix`標籤並不放棄證據。

兩個工作流程都涵蓋PRs到main/release分支、推送到`main`、手動調度和合併組事件。推送、調度和合併組運行完整選擇。推送到`release/**`不會啟動它們（2026-10-18）：每個更改都已經在其PR上運行了矩陣，並且合併的組合是 Release-Green 的工作（`docs/ops/RUNNER_BOX.md` →託管通道）。分叉和合併群組使用託管運行器來執行作業，否則會選擇自託管運行器；在推出之前必須驗證足夠的託管容量。

普通的PR運行快速選擇。准入策略的`full-code`通道（包工件、 Electron Smoke、 Bun SQLite、生態系統和協定用戶端）僅在 Mergify 佇列草稿或完整運行上運行： `gh workflow run ci.yml --ref <branch>`。整合套件（`test-integration`，兩個分片）於 2026 年 11 月 28 日離開這些通道，並在每個就緒程式碼PR上運行：雖然它僅在全隊列批次中運行，但破壞整合測試的PR本身是綠色的，在批次中是紅色的。

瀏覽器E2E （`test-e2e`、九個分片、條件`e2e-surface`）出於同樣的原因將它們保留在 2026 年 11 月 29 日： #21442更改了儀表板模式，在其自己的CI上跳過了E2E並在全隊列批處理中失敗了規範。完整運行仍然會針對每個差異運行它，並且程式碼不僅僅是測試。當 diff 觸及E2E表面時，準備好的PR會運行它，並且`Gate / CI`需要它；其他PRs略過。表面是一個分類器輸出`e2eSurface` （ `scripts/quality/classify-pr-changes.mjs`中的`touchesE2eSurface()` ），由作業的`if`和存取條件讀取。它讀取PR在基本提示之上更改的內容：運行檢查的合併提交的文件，針對其第一個父級（`scripts/quality/pr-merge-files.mjs`，透過`--e2e-surface-from`傳遞）。其他標誌讀取`base.sha..head.sha`，並且在其基礎後面的PR上， diff 還列出了自分支點以來基礎發生的更改（#21344，後面有 103 個提交：333 個文件與 8 個文件相比）。當無法讀取合併提交的清單時， `e2eSurface`為`true`。表面：

- 介面： `ui`更改域（`src/app/(dashboard)/**`和`src/shared/components/**`）、沒有`src/app/api/**`且沒有路由處理程序的`src/app/**`的其餘部分（儀表板外部的頁面、佈局、 `globals.css`、錯誤頁面）以及供應的套件`packages/ui-kit/**`，在每種情況下都沒有測試和文件；
- 每個頁面經過的條目： `src/proxy.ts`和`src/server/authz/**` （authz 管道決定對每個頁面的訪問，包括`/login`的方式）， `next.config.*`， `postcss.config.*`， `package-lock.json` （ `next`， `react`或`@playwright/test`的碰撞改變應用程式或套件自己的運行器）， `src/i18n/request.ts`和`src/i18n/routeNamespaces.generated.json`，沒有他們的測試和文件；
- 套件自己的檔案： `tests/e2e/**`沒有`*.test.*`檔案（`ecosystem`、 `protocol-clients`和`system-failover`屬於其他作業； Playwright的`testMatch`是`**/*.spec.ts`，所以重要的是它們導入的規格和模組）、 `playwright.config.*`、 `scripts/quality/balance-e2e-shards.mjs`、 `config/quality/e2e-timings.json`和`scripts/dev/run-next-playwright.mjs` （伺服器Playwright啟動）。

故意省略，因此這樣的PR在全隊列批次中仍然首先滿足E2E規範：

- 僅`package.json` ：它的腳本經常更改，並且不會更改應用程式（依賴項也會更改`package-lock.json`，這很重要）；
- `public/**`：伺服器原樣提供的靜態檔案；
- `src/i18n/messages/**`：僅限目錄的 diff 不是程式碼，因此E2E作業所需的建置不會為其執行，且翻譯 wave 屬於發布版；
- 這些路徑之外的共享鉤子和儲存：沒有路徑前綴在沒有導入圖的情況下分隔它們；
- 後端程式碼： `src/app/api/**`和`src/app/**`下其他地方的每個 Next 路由處理程序（`route.ts`、 `.tsx`、 `.js`、 `.mjs`），例如`src/app/a2a/route.ts`和`src/app/healthz/route.ts`。 `src/app/(dashboard)/**`下的處理程序保留在`ui`域中。

PRs欠`Gate / CI`之前的九個分片，因為這種情況，除了表面上的特徵PRs之外：

- 一旦離開草稿，將PR發佈到`main`：其合併提交承載整個週期；
- 同步回PRs （`main`進入下一個`release/vX.Y.Z`），其合併帶來一個介面檔案或上述條目之一；
- 當機器人PR改為`chore/derived-refresh`時`config/quality/e2e-timings.json`。

每張JSON收據都標識已簽出的SHA、工作流程運作和嘗試。 CLI拒絕checkout/event SHA不符。工作流程測試將策略成員資格綁定到判定作業的`needs`列表，因此新的或刪除的通道不會悄無聲息地消失。這些收據涵蓋了它們自己的工作流程，而不是發布、部署或現有諮詢掃描器的內部結構。啟動分支規則中的兩個檢查名稱是一項單獨的管理變更；添加這些工作本身並不能保護分支機構。

### 合併隊列

> **2026-11-19：Mergify 合併隊列退役**（所有者的決定）。 `.mergify.yml`不再定義佇列並拒絕合併或重寫拉取請求的 Mergify 指令。版本PRs在儲存庫規則集「活動版本上需要綠色閘門」(`Gate / CI` + `Gate / Quality`) 下手動合併，直到全佇列在即時模式下運行，然後透過全佇列 ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) 進行合併。以下所述的 Mergify 草稿的工作流程處理仍在`ci.yml`和`quality.yml`中，但不再開啟 Mergify 草稿。

`queue`標籤將PR傳送到 Mergify 佇列 (`.mergify.yml`)。 Mergify 在`mergify/merge-queue/`分支上開啟草稿PR ， CI在那裡運行完整選擇，並且當`Gate / CI`、 `Gate / Quality`和`Merge integrity (changelog + generated skills)`通過時原始PR合併。

出隊後，推播並不總是將PR重新排隊。評論`@mergifyio queue`吧。

### PR title/body編輯與重定向

`ci.yml`、 `quality.yml`和`api-route-typecheck.yml`監聽`pull_request` `edited`事件， GitHub傳送此事件有兩個不同的目的：

- **基礎變化**（重新定位，就像每次發布凍結時一樣）。活動攜帶`changes.base`.該運行在新基礎上驗證頭部，就像在共享並發組中的`synchronize`一樣，因此它取消了舊基礎上的陳舊運行。
- **標題或正文編輯**（`changes.title`或`changes.body`，無`changes.base`）。機器人針對每個拉取請求發出多個請求：Mergify 將其隊列摘要寫入其草稿， CodeRabbit其摘要寫入，Blacksmith 應用程式將其頁腳寫入。這樣的運行有自己的並發組（`-metadata-edit-<run_id>`），因此它無法取消同一頭上的實際運行，並且會跳過每個作業，包括`Merge integrity` 。運行結束`skipped`。

沒有命名任何更改的`edited`事件將運行所有內容。

跳過的作業由其未計算的`name:`表達式命名，因此使用者按名稱（`Gate / CI`、 `Gate / Quality`、 `Merge integrity (changelog + generated skills)`、 `API Route Typecheck`）讀取其檢查的每個作業都有一個表達式名稱。編輯執行的跳過作業永遠不會採用所需的名稱，並且實際執行的檢查保留分支規則、合併和全佇列的最新名稱。跳過的具有所需名稱的檢查將被讀取為已傳遞給分支規則，並且無法合併，從而使#18961在其中之一 (2026-11-04) 上出列。全方位佇列不會讓結束`skipped`運行取代該頭上的實際運行（ [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ）。該合約由`tests/unit/ci-mergify-candidate.test.mjs`和`tests/unit/merge-queue/workflows.test.mjs`固定。

### 在接受減速器中保留證據

`scripts/quality/validate-release-acceptance.mjs`減少提供的計劃及其清單；它沒有確定該計劃涵蓋完整的發布管道。它的報告明確設定了`releaseAcceptance: false`，即使該計劃是`VERIFIED`。 `release-acceptance.yml`工作流程仍然使用影子裝置，而不是真正的建造、打包、啟動或升級收據。

CLI要求`--evidence-root`驗證保留的證據。檔案解析為`<evidence-root>/<artifact_id>/<member>`並散列為SHA-256。沒有證據的PASS記錄、遺失或更改的檔案、不安全的路徑或符號連結都會阻止驗證。遺失的檔案並不等於空的成功日誌。現有的SHA/run/attempt檢查保持獨立：匹配的位元組無法挽救陳舊的收據。文件完整性並不是執行真實性或工件升級的證明。

### 靜態掃描庫存

版本化的 npm-alias 庫存和靜態掃描成員資格位於`config/quality/gate-manifest.json`。執行`npm run check:gate-manifest`以驗證腳本名稱和針對`package.json`的確切命令；新增、刪除和命令漂移都會使本機掛鉤和CI中的變更分類作業失敗。別名不是工作流程作業、矩陣實例或測試案例：這些計數不得以可互換的形式呈現。

使用`npm run quality:scan -- --list`或`npm run quality:scan:fast -- --list`檢查選定的別名而不執行它們。運行程序呼叫 npm 入口點，因此其運行時（包括配置的Bun ）被保留。清單將這些設定檔之外的別名記錄為單獨呼叫的，並且在唯讀掃描設定檔中禁止維護命令。

這些設定檔僅涵蓋靜態掃描。他們不證明產品測試、覆蓋範圍、包裝、外部檢查或候選者的完全發布驗收。工作流程准入使用連結的`config/quality/admission-policy.json`和`scripts/quality/admission-verdict.mjs`。發布觀察者資料保持獨立；獨立檢查其適用的支票和收據。完整觀察者的靜態命令在`config/quality/release-green-static-profile.json`中聲明，包括`audit:deps`、突變測試選擇和翻譯檢查。載入程式根據package.json和建模CI/Quality聲明驗證 npm 命令；它拒絕漂移，而不是將 shell 標記作為參數執行。所需的掃描器SKIP/INCOMPLETE輸出無法建立PASS。此設定檔記錄其外部排除，並且不會取代託管覆蓋範圍、測試矩陣、套件或部署證據。以下的散文清單僅供參考，並不是門實際運作的證據。

腳本位於`scripts/check/` （策略門）和`scripts/quality/` （棘輪引擎）下。 CI的事實來源是`.github/workflows/ci.yml`。

### 發布PR快速路徑 (`quality.yml`)

`.github/workflows/quality.yml`補充了main/release PRs上的CI ，推送到`main`、調度和合併組。 PRs使用路徑過濾的快速檢查。永久禁用的重複建置已被刪除；真正的build/package/boot檢查保留在CI中。單元套件和 vitest 僅在CI （`Unit Tests (N/16)`和`Vitest`）中運行。

| 工作                                             | 範圍                                                                                    | 阻塞           |
| ------------------------------------------------ | --------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API文件參考與文件全部                                                    | 是的           |
| `Fast Quality Gates`                             | 程式碼PRs；靜態檢查沒有ci.yml作業運行、新程式碼棘輪、 TS7棘輪、被遺忘的同級測試（建議） | 是的           |
| `Impacted unit tests (TIA shadow)`               | 代碼PRs；該單元測試變更影響，作為#8084的證據（在`Gate / Quality`之外）                  | 不             |
| `Merge integrity (changelog + generated skills)` | 非草稿PRs；變更日誌和產生的技能同步                                                     | 是的，包括叉子 |

#### 忘記兄弟姐妹測試報告

`npm run check:forgotten-sibling-tests`作為`Fast Quality Gates`的諮詢步驟運行，並重複使用測試影響圖背後的導入解析器。對於每個變更的生產模組，當拉取請求差異中缺少候選測試時，它會報告確定性`changed module/symbol -> static consumer -> candidate sibling test`鏈。 Markdown 摘要和JSON結果將保留為`forgotten-sibling-tests`工作流程工件，以便在任何阻止推出之前進行校準。

桶再導出和動態導入僅用於分辨率診斷；他們絕不會造成阻礙性的發現。在`config/quality/forgotten-sibling-allowlist.json`中查看異常。每個條目必須命名消費者和候選測試，給出具體的理由，並連結GitHub問題或拉取請求。格式錯誤的條目無法關閉。異常無法抑制已刪除的候選測試或添加`.skip`/`.todo`的差異；斷言弱化和其他屏蔽仍然由獨立阻塞的`check:test-masking`門擁有。

### 職位： `lint`

運行以將PRs中的程式碼變更為`main`或`release/**`。失敗時區塊合併。

| 腳本（`npm run ...`）             | 驗證                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 阻塞                                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:node-runtime`              | Node.js版本在支援範圍內                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 是的                                |
| `check:cycles`                    | 跨所有`src/` + `open-sse/`的循環導入（基於 AST，tsconfig `paths`已解決）。只要存在任何循環（自#15281以來失敗關閉），Bare 就會退出 1 並列出SCCs。 `check:cycles:ratchet` （ CI運行的）當計數超過`quality-baseline.json` —中的`metrics.cycles`上限時阻塞，當前為14， `direction: down`，因此它只能下降（#15159 G-01/G-02）                                                                                                                                                                                                                                                                                                                                                                     | 是（棘輪）                          |
| `check:boundary`                  | `open-sse → src` coupling: unique file-to-file imports from the engine into the app (`scripts/quality/measure-boundary.mjs`; the edge list is the v4 core/module-split remediation backlog). Bare = advisory report (same as `quality:boundary`). `check:boundary:ratchet` (what CI runs, also in the `quality.yml` fast-gates ratchet loop) blocks when the count exceeds the `metrics.boundaryOpenSseToSrc` ceiling in `quality-baseline.json` — seeded at the measured 771, `direction: down`; `--update` only lowers it; base-relative on PRs (`--base-ref`, see below)                                                                                                                  | 是（棘輪）                          |
| `check:route-validation:t06`      | 所有路由上都存在Zod架構（第 6 層策略）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是的                                |
| `check:any-budget:t11`            | `@ts-expect-error // any`數量不超過預算（Tier 11 catraca）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 是的                                |
| `check:provider-consistency`      | `providers.ts`中的每個提供者在`providerRegistry.ts`中都有一個匹配的條目（反之亦然，在允許清單中）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 是的                                |
| `check:model-lifecycle`           | 三個手動維護的路由表與簽入的生命週期快照（#11503）保持一致： `FITNESS_TABLE` （`taskFitness.ts`）沒有獲得`REGISTRY`可以路由的退休ID；每個`BUILT_IN_ALIASES`目標都存在於`REGISTRY`中，但不存在於退休 ID 快照中； `REGISTRY`中的每個已退休ID 都會轉送或列在`allowedRetiredInCatalog`中出現在`DEFAULT_DEGRADATION_MAP` IDiq這並不能證明模型目前由即時上游提供服務。離線—與`config/quality/model-lifecycle.json`進行比較，使用`npm run quality:refresh-model-lifecycle`手動刷新（網路；未連接到CI）。 `allowedRetiredInCatalog`是燃盡棘輪：僅添加具有追蹤問題的條目。                                                                                                                            | 是的                                |
| `check:fetch-targets`             | 客戶端`src/`中的每個`fetch("/api/...")`都會解析為真正的`route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 是的                                |
| `check:deps`                      | 儲存庫中每個`package.json`的所有`npm install` -able依賴項都在`dependency-allowlist.json`中；新的未固定或已標記的包裹                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是的                                |
| `audit:deps`                      | 對所有五個獨立鎖定檔案（root、 Electron、 OpenCode插件v1/v2和提供者）進行 npm 審核。高級別和關鍵建議會阻止更改這些根的`package.json`或`package-lock.json`的拉取請求，以及每次非 PR 運行（每晚發布綠色開啟基紅色）；其他拉取請求會收到警告。 `config/quality/dependency-audit-exceptions.json`中經過審查的過期異常（與`check:vuln-ratchet`共享）可以涵蓋僅開發包的列出的非關鍵建議；請參閱下面的「依賴項建議例外」。缺失或失敗的審計是INCOMPLETE和 block。保留每個範圍的鎖哈希值和報告。                                                                                                                                                                                                      | 是的                                |
| `check:lockfile`                  | 每個追蹤的`package-lock.json` （root、 Electron和OpenCode軟體包）的完整性— https 登錄、完整性雜湊、無主機覆蓋                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是的                                |
| `check:licenses`                  | 生產依賴項的SPDX許可證白名單                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是的                                |
| `check:tracked-artifacts`         | 沒有建立工件/提交的`node_modules`符號連結（也在 husky 預提交中運行；預推送有意為輕— #6716）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是的                                |
| `check:ai-attribution`            | PR提交、標題或正文中沒有AI/bot `Co-Authored-By`預告片或 AI 生成頁腳—硬規則#16 （在PR→ `release/**` — `quality.yml`快速門循環#14436讀取事件負載， PRs →— `commit-msg`操作和`ci.yml` lint 中`main`人類PR                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | 每個Vitest排除都會命名一個追蹤問題並出現在`config/quality/vitest-exclusions.json` (#13204) 中                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是的                                |
| `check:file-size`                 | 來源檔案（ `src/`、 `open-sse/`、 `electron/`、 `bin/`中的`.ts`/`.tsx` ）保留在`cap`中，測試檔案（`*.test.ts(x)`）保留在`testCap`中；凍結在`file-size-baseline.json` (`frozen` / `testFrozen`) 中的檔案不得超過其記錄的大小                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是的                                |
| `check:error-helper`              | executors/handlers中的錯誤回應使用`buildErrorBody()` / `sanitizeErrorMessage()` （硬規則#12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是的                                |
| `check:migration-numbering`       | 移轉檔名：舊的`001`–`241`系列被凍結，新檔為`YYYYMMDDHHMMSS_<description>.sql`。針對PR基礎，它拒絕已刪除的遷移、沒有相容性條目的重新命名遷移，以及最終架構無法交換的無序或已編輯的遷移。當提交在`src/lib/db/migrations/`下暫存檔案時，也會在 husky 預提交掛鉤中運行（僅限名稱、重複項和凍結系列；與基礎的比較保留在CI — #20578中）                                                                                                                                                                                                                                                                                                                                                            |
| `check:public-creds`              | `publicCreds.ts`之外沒有文字OAuth `client_id`/`client_secret`或 Firebase Web 金鑰（硬規則#11）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 是的                                |
| `check:db-rules`                  | `src/lib/db/`模組之外沒有原始SQL ；沒有從`localDb.ts`進口桶（硬規則#2/#5）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 是的                                |
| `check:known-symbols`             | 在其調度表中註冊的提供者執行程式、路由策略和轉換器與磁碟上的檔案—沒有孤立或未聲明的符號                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 是的                                |
| `check:route-guard-membership`    | 每個生成子程序的路由都依`isLocalOnlyPath()`分類（硬規則#15/#17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是的                                |
| `check:test-discovery`            | 儲存庫中的每個`*.test.ts` / `*.spec.ts`檔案都由至少一個測試運行程式收集（棘輪： `test-discovery-baseline.json`中的孤兒清單只能縮小）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是的                                |
| `check:test-tla-order`            | `tests/unit`下沒有`node:test`檔案註冊測試，命中頂級`await`，然後註冊更多（#18045；棘輪： `test-tla-order-allowlist.json`只能收縮）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 是的                                |
| `check:agent-skills-sync`         | 產生的代理技能工件與其來源目錄相符（無偏差）。釋放模式檢查每項技能；功能PR （`pr`模式）僅檢查其編輯生成文本的技能—請參閱[生成的文件和派生基線](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | 提供者logos/assets帶有記錄的出處條目                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `lint:json`                       | JSON設定檔解析並滿足 repo lint 規則                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | TypeScript編譯沒有錯誤（僅建議警告）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是的                                |
| `typecheck:noimplicit:core`       | 嚴格`noImplicitAny` —前瞻性；許多預先存在的呼叫站點仍然需要註釋                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **諮詢**(`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`範圍為`src/app/(dashboard)/**` (#7033) — `typecheck:core`的策劃的 27 個文件允許列表不包括任何儀表板TSX，並且`next build`也從不對其進行類型檢查（`next.config.mjs`設置`ignoreBuildErrors: true`），因此那裡的孤立標識符（#6625/#6909）對CI是不可見的。與凍結的per-file/per-TS-code計數基線不同（`config/quality/dashboard-typecheck-baseline.json`，與`check:known-symbols`相同的過時執行模式） —只有超出基線計數的NEW錯誤才會通過閘；當預先存在的錯誤被修復時，使用`--update`逐步降低。                                                                                                                                                                                                 | 是的                                |
| `check:build-typecheck`           | 對`tsconfig.build.json` （`src`、 `open-sse`、 `packages`、 `bin`、 `scripts`、 `electron/**/*.d.ts`）進行整個應用程式生產類型檢查，表面`typecheck:core`的 27 個檔案白名單和儀表板門不包括在內。與`config/quality/build-typecheck-baseline.json`不同；新的或增加的每個（檔案、代碼）計數失敗，較低的計數要求您進行棘輪調整。當運行包含新的或提升的對時， `--update`會拒絕，除非通過`--force-regressions` ，並且拒絕新的靜默文件，除非通過`--force-nocheck` ，因此加寬基線以變為綠色並授予永久靜默是兩個單獨的故意行為。裸露的`--force`被拒絕。也根據`config/quality/ts-nocheck-baseline.json`掃描`@ts-nocheck`的構建範圍，因為使用它的文件根本不報告任何診斷信息，否則對每個門都是不可見的。 | 是的                                |

#### 兩個類型檢查程序的答案不同

`typecheck:core`和`check:build-typecheck`在不同的選項下編譯不同的程序，同一個檔案可以在一個中是乾淨的，而在另一個中則充滿錯誤。

`tsconfig.build.json`設定`"strict": false`，因此`noImplicitAny`關閉。核心配置使用更嚴格的選項編譯一個包含 27 個檔案的允許列表，並遵循每個條目的導入圖，因此從未出現在建置程式中的檔案仍會在那裡進行檢查。

在判斷文件是否輸入時，結果很重要：** `check:build-typecheck`下的零診斷並不意味著零**。從 26 個檔案中剝離`@ts-nocheck`顯示其中 23 個檔案在建置程式中是乾淨的；其中 16 個出現了大約 120 個隱含的嚴格錯誤。在呼叫文件清理之前檢查兩者。

### 職位： `quality-gate`

在`lint`之後運行（它讀取 lint 作業的ESLint報告），與單元分片和`test-coverage`並行：它不等待覆蓋。失敗時區塊合併。

| 腳本                         | 驗證                                                                                                                              | 阻塞           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `quality:collect`            | 發出`quality-metrics.json` （ESLint warning/error從 lint 作業報告、 OpenAPI和 i18n UI覆蓋率中計數；此作業中沒有覆蓋率報告）       | 是（棘輪上游） |
| `quality:ratchet`            | `quality-baseline.json`中除`coverage.*`之外的每個指標均未回歸（`--allow-missing --except coverage.`； ESLint警告≤基線）           | 是的           |
| `check:duplication`          | 程式碼重複 (jscpd@4) 不超過`quality-baseline.json`中的基線                                                                        | 是的           |
| `check:complexity`           | 檔案級圈複雜度不超過上限（核心ESLint `complexity` + `max-lines-per-function`）                                                    | 是的           |
| `check:cognitive-complexity` | 認知複雜度棘輪 (`eslint-plugin-sonarjs`) —單獨ESLint通行證； CI將兩者合併為單一`check:complexity-ratchets`步驟運行                | 是的           |
| `check:dead-code`            | 未使用的匯出/文件棘輪（刀）與基線相比不會回歸                                                                                     | 是的           |
| `check:compression-budget`   | 壓縮基準預算—每引擎代幣節省下限不得回歸                                                                                           | 是的           |
| `check:type-coverage`        | 百分比型棘輪 (`type-coverage`) 不會回歸；很大程度包含`typecheck:noimplicit:core`                                                  | 是的           |
| `check:codeql-ratchet`       | 打開CodeQL警報計數不會回歸（透過`gh api`讀取；無需令牌即可優雅跳過） —刷新節奏和手動觸發：請參閱下面的“CodeQL棘輪”                | 是的           |
| `check:type-scale-ratchet`   | 套件類型比例：12 px 以下的尺寸和`src/`中的`font-bold`只會下降（`typeScaleSubFloorSizes`、 `typeScaleFontBold`）；也在預提交掛鉤中 | 是的           |

#### `test-coverage`中的覆蓋範圍棘輪運行

`quality-baseline.json`的`coverage.*`指標不在`quality-gate`中判斷。 `test-coverage`作業（「覆蓋率」）在建構合併報告（`coverage/coverage-summary.json`）的步驟之後自行判斷它們：

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>`保留名稱以前綴開頭的指標， `--except <prefix>`保留所有其他指標 (`scripts/quality/lib/metric-filter.mjs`)。使用`--only coverage.`收集器讀取覆蓋率摘要，而不讀取其他內容：沒有ESLint walk 也沒有 lint 工件，因此`test-coverage`不依賴`lint`。
- `test-coverage`中的運行是嚴格的：它沒有`--allow-missing`，因此報告未攜帶的基線的`coverage.*`指標會使作業失敗。不選擇任何基準指標（前綴中的拼字錯誤）的篩選器會退出 2，而不是透過零指標。
- 基線的每個指標都由兩個作業之一來判斷； `tests/unit/build/quality-ratchet-coverage-split.test.mjs`讀取基線和`ci.yml` ，並且當兩個切片重疊或遺漏度量時失敗。

為什麼拆分： `quality-gate`過去只是等待`test-coverage`來讀取覆蓋率摘要，這將整個工作置於CI關鍵路徑的末尾，而它的`--allow-missing`將缺失的覆蓋率報告變成了跳過的覆蓋率棘輪。現在，無論單元分片或覆蓋作業發生什麼情況，確定性棘輪都會運作。覆蓋率回歸使`test-coverage`作業失敗（檢查「覆蓋率」），不再是「品質棘輪」。

#### 單位覆蓋範圍：以分片合併

每個`test-unit`分片都會折疊自己的原始 V8 覆蓋範圍， `test-coverage`將 16 個結果折疊到決定的報告中。對於每個事件（拉取請求、推送、全隊列候選、 `merge_group`、調度）：

- 每個分片都以原始 V8 覆蓋率運行該套件，將其密封（`prepare-v8-coverage.mjs pack`），將密封的工件折疊成一個部分聚合（`prepare-v8-coverage.mjs merge-shard`，包含准入、驗證和`prepare`使用的折疊）並將其上傳為`coverage-partial-<attempt>-<shard>`。此部分包含折疊後的密封原始清單（`pack-manifest.json`，逐字節）。綠色碎片不上傳任何其他內容；紅色碎片仍將其原始文件上傳為`failed-unit-coverage-<attempt>-<shard>`；
- `test-coverage`使用`select-v8-coverage.mjs <receipt> 16 partial`選擇每個分片的生產者（分片的最新嘗試，成功，完成了打包、合併和上傳步驟：原始工件遵循的規則，根據其自己的接收策略`v8-shard-partial-provenance-v1`），透過覆蓋 id 下載這 16 個部分，折疊它們（`prepare-v8-coverage.mjs combine`）並使用上面的閾值和工件範圍呈現 c8 報告。

關閉失敗。當以下情況發生時， `combine`在 c8 運行之前停止作業：部分遺失、另一次嘗試、運行或候選、被更改（其打包或原始雜湊）、是部分名稱下的原始工件、不是收據選擇的、與其他部分合併在另一個結帳根下、或聲明原始輸入、位元組或候選來源（除了它所攜帶的密封清單之外）。 `prepare`和`merge-shard`拒絕原始工件名稱下的部分，每個預期的分片必須帶來偵測覆蓋。對密封清單的檢查是聲明性的：它證明部分和它所攜帶的清單一致，而不是部分是從那些原始文件折疊而來的，因此用匹配的清單再次偽造和密封的部分通過，就像之前通過的偽造的原始工件一樣。 `tests/unit/build/v8-shard-partials.test.mjs`和`tests/unit/build/v8-partial-selection.test.mjs`固定拒絕； `tests/unit/build/ci-coverage-per-shard.test.mjs`固定工作流程並端對端執行其步驟。

在實際運行中測量（46251359087 和 46277472990）：部分權重為 25-29 MB ，其中分片的原始工件權重為 2.6-2.8 GB。分片的運行時間要長 40-70 秒： `merge-shard`需要 55-90 秒，而它所取代的原始上傳則需要 15-26 秒。透過內部合併測量的最慢分片花費了 27.8 分鐘，大約比`test-unit`限制 35（每個事件）低 7 分鐘。合併步驟有兩個上限，因此掛起的合併會使該步驟失敗，並且分片仍然保留其原始檔案：該命令在作業 shell 內的`timeout --kill-after=30s 300`下運行，並且該步驟的 6 分鐘`timeout-minutes`保留作為運行程式代理的後備程式。當候選人 b156 的分片 3 掛起時（作業 142010779551，30 分鐘後在作業限制處取消），僅代理的上限沒有觸發。每個 V8 隔離的堆為 2048 MB ：主執行緒和最多 4 個驗證執行緒保留在執行程式的 16 GB內，其中 8192 MB每個允許 40 GB。 `test-coverage`時間又回來了：它不再下載原始工件（126-259 s；211 MB部分而不是 21.8 GB），不再首先釋放運行器磁碟（52-147 s + `combine`運行器在+步驟運行之前有 87 GB 26-29 秒。

**數字上有一處變化。**每個分片的折疊與每個函數的每個偏移處的執行計數上的每個原始輸入的完整折疊一致（在該運行中比較了 87,079 個函數，沒有一個具有不同的計數），等等語句、行和函數，它們是相同的。它對於如何嵌套相鄰範圍並不一致：合併庫在每一步都會連接相等計數的相鄰範圍，因此嵌套取決於樣本相遇的順序，並且 c8 對每個範圍計算一個分支。在那次運行中，每個分片折疊計數增加了 1,360 個覆蓋分支，總共增加了 1,359 個分支：84.86% 變為 84.93%（+ 0.07 點）。這是該方法的一次性轉變，而不是噪音：在 159 個原始檔案的樣本上，對完整折疊的相同輸入重新排序最多將其分支計數移動到 10,838 個中的 5 個。因此，覆蓋棘輪不會移動： `coverage.branches` （基線 65.08，方向向上）僅在下降時失敗， `--require-tighten`是建議性的，而`_policy.requireTighten`是`false` （速度階段）。基線是透過發布重新測量的，而不是透過此變更重新測量的。

**如何決定切換。**在切換之前，每個分片的合併在拉取請求的陰影中運行，緊鄰完整折疊，並且`scripts/ci/compare-v8-coverage-shadow.mjs`比較了兩者（工件`coverage-shadow-compare`，保留了 14 天）。它的`acceptable`也要求分支總數保持在測量的階次雜訊（參考的 0.05%）範圍內，上面的巢狀差異透過構造超出了該範圍，因此切換的標準是`equivalent`：相同的輸入、腳本、函數和來源映射，每個偏移處的相同計數，以及語句、行和函數相同。完整折疊（`prepare`，當沒有命名任何種類時`select-v8-coverage.mjs`仍然服務）和比較保留供本地使用：以兩種方式折疊相同的密封原始工件並進行比較。

**已知極限。**部分不攜帶轉換證據，因此`combine`無法將一個分片的來源佈局投影到另一個分片上：它拒絕預先在不同的簽出根 (`partial-checkout-roots-differ`) 下合併部分。託管跑者在一條路徑下簽出，因此那裡的分片永遠不會不同。將拉取請求的測試分片傳送至自寄存槽的儲存庫變數（自 2026 年 10 月 28 日起關閉）在不同的路徑下執行它們：開啟後，每個此類拉取請求的覆蓋作業都會因拒絕而失敗，直到部分部分攜帶該證據 (`docs/ops/RUNNER_BOX.md`)。

已知一種情況會更改執行計數：帶有計數的函數級樣本（無塊詳細資訊）。 V8 僅在從未運行過的情況下報告沒有區塊詳細資訊的函數，並且在 171,000 個實際函數樣本中沒有出現任何帶有計數的函數；增量合併將保留前兩個此類樣本的計數，因此結果將取決於哪個樣本首先滿足。

### 職位： `quality-extended`

混合作業，沒有作業等級`continue-on-error`：透過`--ratchet`的步驟在測量迴歸與`quality-baseline.json`上失敗。只有`check:circular-deps`和掃描器安裝步驟是建議性的（步驟等級`continue-on-error: true`）。外部掃描器透過`gh release download`安裝；當 gitleaks 不存在時， `check:secrets`會自跳過（退出 0），而`check:vuln-ratchet`、 `check:workflows`和`check:openapi-breaking`當測量缺失時會失敗關閉。

| 腳本                     | 驗證                                                                                                                                                    | 阻塞                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check:circular-deps`    | 無迴圈依賴 (dpdm)                                                                                                                                       | **諮詢**                        |
| `check:bundle-size`      | 捆紮尺寸不超過上限；無法測量的尺寸也會失敗                                                                                                              | **使用--ratchet進行阻止**       |
| `check:secrets`          | 如果二進位檔案不存在，秘密掃描 (gitleaks) —會跳過                                                                                                       | **使用--ratchet進行阻止**       |
| `check:vuln-ratchet`     | 依賴項漏洞（osv-scanner）不會回歸—如果未測量， `--ratchet`會像INCOMPLETE一樣失敗（退出 2）                                                              | **使用--ratchet進行阻止**       |
| `check:workflows`        | 工作流程 lint (actionlint + zizmor)； missing/broken掃描器、無效報告或缺少棘輪基線會失敗，如INCOMPLETE。有效的結果遵循選定的strict/advisory/ratchet政策 | 需要執行; zizmor 棘輪在CI中阻塞 |
| `check:openapi-breaking` | 針對固定事件提交的公共API合約（PR merge-base、push before、merge-group base； scheduled/manual checkout 第一個父級）；所需測量失敗關閉                  | **使用--ratchet進行阻止**       |

### 職位： `docs-sync-strict`

運行已承認的PRs到`main`或`release/**`中的文件或程式碼變更。失敗時區塊合併。 `quality.yml`中的`docs-gates`作業也會針對這些變更執行`check:docs-all` 。

| 腳本                           | 驗證                                                                                                             | 阻塞                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | 依序運行下面 6 個子門的元門                                                                                      | 是的                        |
| ↳ `check:docs-sync`            | CHANGELOG和OpenAPI版本一致性， PR編輯根時嚴格`llm.txt`鏡像，release模式下全鏡像檢查                              | 是的                        |
| ↳ `check:docs-counts`          | 散文中的計數（提供者計數、遷移計數等）。兩種模式： `pr`功能PRs， `release`其他地方—請參閱下面的“派生值”          | 是的                        |
| ↳ `check:env-doc-sync`         | `.env.example`中的每個環境變數都會記錄在文件表中，反之亦然                                                       | 是的                        |
| ↳ `check:deprecated-versions`  | 標記明確歸屬於OmniRoute版本（3.6.x 及更早版本）。忽略日期。                                                      | 僅限`--strict`              |
| ↳ `check:doc-links`            | 文件中的內部降價連結解析為真實文件（`[text]`/`(path)`形式）                                                      | 是的                        |
| ↳ `check:fabricated-docs`      | 文件中引用的路由、環境變數、 CLI命令、掛鉤名稱和檔案路徑存在於程式碼庫中。通過`--strict`硬門；沒有標誌的軟故障。 | 是（透過CI中的`--strict` ） |
| `check:cli-i18n`               | CLI `t()`密鑰存在於`bin/cli/locales/en.json` （兩種模式）；pt-BR / zh-CN / zh-TW 僅在發布模式下與`en.json`同等   | 是的                        |
| `check:openapi-coverage`       | OpenAPI規範至少涵蓋真實路線的棘輪地板                                                                            | 是的                        |
| `check:openapi-security-tiers` | `openapi.yaml`中的安全層註釋與`routeGuard.ts`分類一致                                                            | **阻塞（單向）**            |
| `check:openapi-routes`         | `openapi.yaml`中的每條路徑都會解析為真正的`route.ts` （反幻覺）                                                  | 是的                        |
| `check:docs-symbols`           | `docs/**/*.md`中的每個`/api/...`引用都會解析為真正的`route.ts` （反幻覺）                                        | 是的                        |
| `i18n translation drift`       | `docs/i18n/**`鏡像 vs `.i18n-state.json` —關於PRs的諮詢（鏡像透過翻譯波刷新），嚴格推送和每晚                    | **諮詢**上PRs               |

#### 翻譯鏡像是衍生檔（PR模式與release模式）

翻譯wave（`docs/i18n-*` / `chore/i18n-*`，包括預定的`i18n-mirror-refresh.yml`）和發布刷新重寫翻譯鏡像和`.i18n-state.json`。更改根`llm.txt`的功能PRs也會提交其機械副本。鏡像閘透過`scripts/check/lib/gateMode.mjs`以以下順序解析其模式： `--mode=pr|release`、 `OMNIROUTE_GATE_MODE`，然後是 Actions 事件。本地運行預設為`release`。

- `check:docs-sync`在發布模式下執行每個檢查。 PR模式檢查package.json/OpenAPI版本、根CHANGELOG標題和取代的文件。在`config/quality/derived-paths/*.json`中聲明為翻譯編寫器的頭分支嚴格執行兩個鏡像檢查。編輯`llm.txt`或其副本的PR執行嚴格的`llm.txt`檢查，編輯翻譯的CHANGELOG鏡像的PR運行嚴格的CHANGELOG檢查。兩個文件作業都使用 Actions PR合併提交的第一個父級作為 diff 基礎。當PR更改根`llm.txt`時，執行`node scripts/i18n/sync-llm-mirrors.mjs`並提交根更改的輸出。對於其他PRs一致性檢查在每個鏡像都存在時容忍繼承的`llm.txt`漂移，保留其`---`分隔符並攜帶根主體或大多數鏡像共享的主體。
- 當提交的副本與基本版本的複印機輸出（包括其區域設定標頭）相符時，`check:pr-derived-paths`允許這些機械副本與根`llm.txt`更改一起進行。其他翻譯遵循現有的派生族規則。
- 預先提交掛鉤運行`check-docs-sync.mjs --mode=pr`因為普通本地運行預設為發布模式，其中從基礎繼承的陳舊鏡像將阻止每個後續提交，直到轉換波運行。相同的規則適用於 Husky 鉤子運行的任何模式感知門，鉤子傳遞`--mode=pr`和釋放模式運行提供嚴格的判決。
- 鏡像內容單元測試（`tests/_helpers/mirrorFreshness.ts`： `cycle-docs-mirror-contract`、 `resilience-pre-dispatch-docs-mirrors`、 `cli-env-quality-docs-mirrors`、 `docs/*-locales`） —發布模式斷言每個區域設定。 PR模式根據`.i18n-state.json` （整個文件哈希，或測試引腳的部分記錄的部分哈希）僅斷言英文源當前的鏡像，並有理由跳過過時的鏡像。 `target_hash`來源檢查在兩種模式下針對每個區域設定運作。新鮮度是每個`## `部分，單位`run-translation.mjs`哈希值；較長的部分（該文件的門庫存大約是其中的一半）意味著其中的任何編輯都會使這些鏡像變得陳舊，並且它們的 PR 模式斷言會跳過，直到下一波。英文來源不再包含的錨點會退回到整個文件比較。
- `i18n translation drift` —關於PRs諮詢，嚴格控制推送、夜間和發布削減，因此過時的鏡像無法在發布中發布。

`scripts/i18n/sync-llm-mirrors.mjs` （也匯出為`syncLlmMirrors()`，帶有`--dry-run`）重寫PR中的`llm.txt`鏡像，從而更改其來源。發布刷新、翻譯波和預定的`i18n-mirror-refresh.yml`也運行它。計劃的刷新通過試運行檢測繼承的漂移，並在`check:docs-all`之前同步副本。

`docs/diagrams/`下的 12 個README SVGs已產生（`scripts/docs/gen-readme-<name>.mjs`； `npm run docs:readme-diagrams`重新產生所有這些）。每個都有一個位元組比較單元測試（`tests/unit/docs/readme-*-svg.test.ts`、 job `test-unit`），當提交的文件在發布模式下過時時，該測試會失敗；在PR中， `check:generated-artifacts`判斷PR編輯的SVG ，並且基礎的漂移留給發布刷新（請—[生成的文件和派生基線](#generated-files-and-derived-baselines-written-at-release)`<text>` — `check:docs-counts` `<text>`。 SVG規範數字檢查讀取`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) 中列出的檔案： `docs/diagrams/readme-hero.svg`、 `free-tier-budget.svg`、 `promise-pillars.svg`、 `comparison-table.svg`、 `cli-terminal.svg`、 `tier-cascade.svg`，以及`public/images/tier-flow-dark.svg`和`tier-flow-light.svg`；永久免費、目錄條目、循環池和評分因素聲明也為`promise-pillars.svg`、 `free-tier-budget.svg`和`strategies-grid.svg`。這些生成器繪製的計數（提供程式總數、 MCP工具、路由策略、永久免費提供者等）來自`docs/reference/derived-facts.json`到`scripts/docs/readmeFacts.mjs`的事實快照，而不是來自文字，因此在任何分支上重新產生圖表都會重現提交的檔案。 `free-tier-budget.svg`從同一快照（`code.freeTierBudget`，事實探測記錄的目錄摘要）中提取行，因此對`FREE_MODEL_BUDGETS`的更改會在下次刷新時到達卡，而不是將CI變成紅色。

### 派生值： `pr`和`release`閘模式

功能PR永遠不會寫入取決於其基礎狀態的值：提供者、遷移、MCP 工具和策略計數、 README SVG數字、事實快照。一步重新計算所有`npm run release:refresh-derived`，由發布版本和每晚派生刷新PR運行。所以**在版本之間，基礎設計位於即時程式碼後面**，並且在同級添加提供者後，將樹與實時代碼進行比較的門或測試將在每個PR上顯示為紅色。因此，判斷派生值的閘門以兩種模式之一運行，由`scripts/check/lib/gateMode.mjs`解析（第一個匹配獲勝）：

1. `--mode=pr|release`在命令列上；
2. `OMNIROUTE_GATE_MODE`環境變數（`pr`或`release`）；
3. 自動，來自GitHub Actions 事件：頭部不是`release/v*`、 `merge_group`或`omni-queue/**` → `pr`的`pull_request` ；其他一切（推送、調度、調度、發布PR `release/v* → main`、任何本地運行） → `release`。

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) 在每種模式下會失敗：

| 模式      | 失敗                                                                                                                                                                                                                           | 需要活生生的事實 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `release` | 每次檢查，嚴格平等地對待從樹中收集的事實（門始終具有的行為）：過時的計數、版本、覆蓋範圍或SVG編號是STRICT漂移                                                                                                                  | 是的             |
| `pr`      | 只有所做的更改與具有相同聲明提取器的PR基礎不同：(1) 該檢查和文件的基礎中不存在託管值（“PR編輯了託管數字—將行恢復到基礎文本”）； (2) 底座承載和頭部損失的要求索賠。不需要事實的內容不變量在發布模式下運行；列出並跳過僅發布檢查 | 不               |

代理指令文件攜帶**不**派生計數： `AGENTS.md`、 `llm.txt` （及其`docs/i18n/*/llm.txt`副本）、bs `AGENTS.md`分支、 `open-sse/services/AGENTS.md`、 `src/shared/constants/agentSkills.ts`、 `skills/README.md`和每個`skills/*/SKILL.md`都指向來源（例如`src/shared/constants/routingStrategies.ts`中的`ROUTING_STRATEGY_VALUES` ）並指向`npm run facts` 。在兩種模式下，不變的「無派生計數（代理指令檔…）」都會導致計數失敗（提供者、遷移、 MCP工具和範圍、路由策略、評分因素、模式包），因此發布刷新永遠不必重寫指令檔。

在`pr`模式下，編寫者分支可以編輯託管值： `chore/derived-*` （夜間刷新PR）、 `release/v*`以及平移波`docs/i18n-*`和`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)。佇列批次（`merge_group`、 Mergify Drafts 、 `omni-queue/**`）不會再判斷：它們將PRs與已經判斷的門一一求和。

退出代碼： `0` clean · `1` STRICT漂移（或使用`--strict`進行軟漂移）或託管值違規 · `2`基礎設施—無法收集代碼事實（tsx 探測失敗或超時；超時為`OMNIROUTE_FACTS_TIMEOUT_MS`，預設為 600000 毫秒），或在CI中，無法解析PR diffhiffh。退出 2 絕不是文件分歧：重新運行作業或修復環境。

每種模式運作的位置：

| 在哪裡                                                                         | 模式                                                                                                                                                                       |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 功能PR — `ci.yml`作業`docs-sync-strict`、 `quality.yml`步驟“文件準確性”        | `pr` （自動）；此作業將基礎作為`BASE_SHA`傳遞並使用`fetch-depth: 2`進行檢查                                                                                                |
| `merge_group`、 `omni-queue/**`候選人、合併列車的完整登機口列表                | `pr`                                                                                                                                                                       |
| 發布PR (`release/v* → main`)、推送、計劃和手動運行                             | `release`                                                                                                                                                                  |
| 發布-綠色 (`scripts/quality/validate-release-green.mjs`)                       | HARD專案與`OMNIROUTE_GATE_MODE=pr`一起運作（「底座壞了嗎？」）； DRIFT項`derived-refresh`運行`npm run release:refresh-derived -- --check` （嚴格來看，永遠不會打開基紅色） |
| 發布（`/generate-release`階段 0a 和 1；技能連接是單獨的所有者批准的更改）      | `npm run release:refresh-derived`寫入派生檔案；發布PR自己的檢查然後在`release`模式下執行                                                                                   |
| `nightly-derived-refresh.yml` （每日，最高`release/vX.Y.Z`，在釋放凍結下跳過） | `npm run release:refresh-derived -- --profile=nightly`;在差異上，它使ONE PR從`chore/derived-refresh`保持開啟狀態；從不合併                                                 |

背後的命令：

- `npm run facts`將每個派生數字印為JSON (`scripts/release/facts.mjs`)。 `--key=code.mcpTools`列印一個值， `--snapshot`讀取已提交的快照而不是即時樹。當無法收集到事實時，退出2。
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) 一次重新計算派生文件，按以下順序（ `--only=`的步驟 ID）： `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`)、 `facts` （快照）、 `docker-pulls`、 `numbers` （應用於文件的計數門重寫計劃，然後傳送到它們的`docs/i18n/`鏡像）、 `readme-diagrams` `skills`應用於文件`SKILL.md`計數門重寫計劃，然後傳送到它們的zqi `syncE2eTimings`）、 `e2e-timings` `ui-keys` （修剪`en.json`刪除的鍵，並且使用`--rewritten-since=<ref>` —預設`origin/main` —重新排隊自上次發布以來重寫的英文值；這些值由環境中或`.env` （`OMNIROUTE_TRANSLATION_*`，僅讀取這些鍵）或Google引擎中配置的`check:agent-skills-sync` `__MISSING__` `llm-mirrors` `--allow-untranslated` `check:generated-artifacts` `verify-generated` `--check`跳過，當`--only`忽略它時；失敗是退出 2）。 `changelog`步驟是選擇加入的（`--with-changelog`，僅發布設定檔）。 `--profile=nightly`從不觸及版本聲明。使用`-- --check` ，當任何文件發生變更或託管值需要手動編輯（列出兩者）時，它不會寫入任何內容並退出 1；基礎設施故障時退出 2。 `--json`將結果印為JSON。 `docker-pulls`步驟將Docker Hub 上的`diegosouzapw/omniroute`和`cheaperinference/omniroute`的拉取計數相加，並將格式化的徽章寫入`docs/badges/docker-pulls.json`。在`--check`中會跳過該步驟，如果Docker Hub 請求失敗，則刷新將繼續，並且任何現有徽章檔案保持不變。
- `docs/reference/derived-facts.json`是上次刷新所使用的事實的快照。只有刷新才會寫它。 README SVG產生器讀取它，PR-time 單元測試將提交的文件和生成的文件與它進行比較— never 與實時代碼。此套件的單一即時比較是`tests/unit/check-docs-counts-sync.test.ts`中的「發布刷新關閉循環」：根據即時事實，應用於記憶體中的刷新重寫計畫不會留下任何未報告的STRICT漂移，並且重新規劃不會改變任何內容。

要在本地重現（本地運行預設為`release`）：

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

如果沒有可解析的基礎（沒有`BASE_SHA`/`BASE_REF`，沒有本地`origin/release/v<version>`），本地`pr`運行會列印警告並跳過差異而不是失敗。

### 職位： `i18n-ui-coverage`

| 腳本                              | 驗證                                                                                                                                                                                     | 阻塞               |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `check-ui-keys-coverage` （內聯） | UI i18n 金鑰覆蓋率為≥ 65%                                                                                                                                                                | 是（兩種模式）     |
| `check:ui-icu`                    | 每個UI目錄的每個訊息都用`IntlMessageFormat`編譯                                                                                                                                          | 是（兩種模式）     |
| `check-ui-value-drift` （內聯）   | 重寫的英語**價值**不留下過時的翻譯                                                                                                                                                       | 是（僅限發布模式） |
| `check-new-key-coverage` （內聯） | 一個**新的**英文密鑰在每個語言環境中都被翻譯— `__MISSING__:`標記被拒絕                                                                                                                   | 是（僅限發布模式） |
| `check-key-completeness` （內聯） | Every UI catalog (and, with `--catalog=cli`, every CLI catalog) carries exactly the key set of its `en.json`; in `pr` mode, each catalog the PR changed against itself at the merge base | 是（兩種模式）     |
| `check-translation-ratio`         | 每個語言環境的實際翻譯比例（與英語相同/佔位符/允許列表之外的缺失部分）不超過`config/quality/i18n-translation-baseline.json` + slack                                                      | 是（僅限發布模式） |

需要`fetch-depth: 0` —值漂移閘門將`en.json`與合併基礎進行比較。

**兩種模式（自2026年11月13日起）。**功能PR添加或重写`en.json` （和`bin/cli/locales/en.json`）中的键，并且不涉及其他语言环境； `check:pr-derived-paths` （工作`pr-test-policy`、家庭`config/quality/derived-paths/translation.json`）无法满足PR的功能。其他语言环境在每个版本中由`release:refresh-derived`完成一次，它在`scripts/i18n/sync-ui-keys.mjs`中调用`syncUiKeys()` （添加缺失的键、修剪掉的键、用`rewrittenSinceRef`标记重写的英语的翻译、翻译），或通过翻译 Wave 完成一次。门从`scripts/check/lib/gateMode.mjs`读取模式：在`pr`模式（功能PRs、 `merge_group`、 `omni-queue/**`）中，上面的释放模式门打印`SKIP reason=pr-mode`并退出 0；在`release`模式下（发布PR，推送到`main`， `workflow_dispatch`，本地运行），它们像以前一样严格，并且在发布PR上，差异感知者得到`BASE_REF=origin/main`，因此它们判断循环添加或重写的每个键。使用`--mode=pr`在本地預覽功能 PR 判決。

不会跳过在`pr`模式下仍然更改语言环境目录的PR （翻译波、发布刷新、仅翻译修复）： `check-key-completeness`会根据合并基础 (`scripts/i18n/lib/touched-catalogs.mjs`) 上的同一目录来判断它更改的每个目录，并在目录丢失的键、 `en.json`缺少的键、真正的翻译变成`__MISSING__:`标记或英文文本、或者不再插入PR未触及的英文字串的placeholders/tags的值上失败。 PR中新的目錄必須攜帶整個`en.json`密鑰集。對於PR涉及的目錄，這涵蓋了比率和 CLI 奇偶校驗門將看到的內容。

语言环境奇偶校验单元测试（`cli-i18n-catalog`、 `i18n-pt-br`、 `i18n-vi-completeness`、 `i18n-placeholder-parity`）通过`tests/_helpers/localeParityMode.ts`遵循相同的模式：在`pr`模式下，它们跳过键奇偶校验断言，并让发布刷新其英语自合并基础以来发生变化的键的占位符奇偶校验（单元测试作业的浅签出无法读取时的每个键）。那個幫手就是**僅有的**sanctioned mode-conditional skip: `check:test-masking` counts `.skip(` and `{ skip: true }` but not the computed `{ skip: "<reason>" }` it returns, so `tests/unit/locale-parity-mode.test.ts` pins the list of tests allowed to use it — adding one is a reviewed edit to that list.

#### `check-ui-value-drift` —陳舊翻譯門

Catches the one i18n regression the other gates structurally cannot see: an English value is rewritten and the translations derived from the _previous_ English stay behind, so non-English users keep reading confidently-worded, now-wrong copy.

這是真的出貨了。當Antigravity登入助手登陸（#5203）時， `oauthModal.googleOAuthWarning`被重寫；** 43 語言環境中的 39 個**保留文字告訴操作員「複製完整的URL並將其貼到下面」 —是該提供者無法完成的流程。直到#8463才注意到它，因為：

- `sync-ui-keys`僅回填以下鍵**缺席的**，從來沒有那些**陳舊**;
- `check-ui-keys-coverage`計算密鑰_存在_，因此過時的翻譯分數被覆蓋；
- `check-translation-drift`追蹤`docs/i18n/<locale>/**.md`文件鏡像—它從不讀取`src/i18n/messages/*.json`。它在作業`docs-sync-strict`中運行：對PRs進行諮詢，對推送和每晚嚴格；平移波刷新了鏡子，而不是特徵PR。

**差異感知，不支持基線。**它將合併基礎上的`en.json`與工作樹進行比較；對於每個英文值變化的鍵，任何仍保留未更改翻譯的語言環境都是陳舊的。這是故意的**凍結先前存在的債務**— a diff 無法揭示長期翻譯來自哪個古英語，因此門僅判斷當前變更涉及的內容。另一種方法（每個鍵的哈希基線）將花費~ 600 KB產生的文件，3 ×最大的現有基線，在每個 i18n PR上攪拌。

滿足它的方法有兩種：

1. 更新受影響的翻譯，或
2. 將它們設定為`__MISSING__:<new english>` —運行時然後提供修正的英文（`src/i18n/request.ts::deepMergeFallback`、 #7258）和用於翻譯的金鑰佇列。

如果字串的**意義**改變了，更喜歡**重新命名密鑰**：新密鑰無法繼承過時的翻譯。這就是#8463使用的模式。

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

當無法讀取基本目錄時使用`SKIP reason=base-unresolved`退出 0（沒有基本引用的淺克隆），鏡像`check-openapi-breaking`。僅發布模式： PR重寫英文並停在那裡；版本刷新標記了它留下的翻譯（`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`，相同的`findStaleTranslations`）。

### 職位： `i18n`

完整的 i18n 驗證矩陣（每個區域一項作業）。整個工作都是諮詢性的。

| 腳本                            | 驗證                     | 阻塞                                          |
| ------------------------------- | ------------------------ | --------------------------------------------- |
| `validate_translation.py quick` | 每個語言環境的翻譯完整性 | **諮詢**（`continue-on-error: true`整個工作） |

### 職位： `pr-test-policy`

僅在拉取請求上運行。

| 腳本                   | 驗證                                                                                              | 阻塞 |
| ---------------------- | ------------------------------------------------------------------------------------------------- | ---- |
| `check:pr-test-policy` | 更改`src/`、 `open-sse/`、 `electron/`或`bin/`中的生產代碼的PRs必須包含或更新測試（硬規則#8）     | 是的 |
| `check:test-masking`   | 更改的測試文件不會減少淨斷言計數或添加`assert.ok(true)`同義反复                                   | 是的 |
| `check:pr-evidence`    | PR主體引用了test/VPS變更證據（透過 greping PR散文—脆弱化來機械化 Hard Rule #18 ，請參閱 Backlog） | 是的 |

### 職位： `test-vitest`

在`build`之後運行。失敗時區塊合併。

| 套房             | 驗證                                                     | 阻塞                                                                        |
| ---------------- | -------------------------------------------------------- | --------------------------------------------------------------------------- |
| `test:vitest`    | MCP伺服器（110 個工具）、 autoCombo、快取— vitest runner | 是的                                                                        |
| `test:vitest:ui` | UI元件測試— vitest runner                                | **阻塞**—預先存在的故障在`vitest.config.ts`中被明確排除；新的失敗使工作失敗 |

### 職位： `test-doc-pinned`

在拉取請求上運行，無需更改文件或訊息目錄的程式碼（`code != 'true'`和`docs == 'true'`或`i18n == 'true'`）。失敗時阻止合併（准入條件`pr-without-code`，它鏡像作業的`if`）。

這樣的PR會跳過單元、 Vitest和整合作業，但某些測試將文件或目錄讀取為檔案（`AGENTS.md`、 `docs/ops/OMNI_QUEUE.md`、 `docs/openapi.yaml`、 `src/i18n/messages/en.json`）。直到 2026 年 11 月 28 日，它們僅在全隊列批次中運行，其中破壞一個的 docs PR將整個批次變成紅色。

| 腳本                                          | 做                                                                                                                     |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 列出命名已更改文件或目錄或包含它的目錄的追蹤測試文件                                                                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | 使用`test:unit:ci:shard`、 `test:integration:ci`、 `test:vitest`和`test:vitest:ui`指令運行該列表，從`package.json`讀取 |

更改的檔案是從拉取請求的合併提交中讀取的，第一個父級針對合併（`git diff --name-only --no-renames HEAD^1 HEAD`）： PR在基本提示之上更改的內容，以及重命名的兩個路徑。該作業不會命名任何事件SHA且不會取得任何內容，如果簽出不是雙父合併，則作業會失敗。

測試透過路徑文字、導入（相對或透過`@/`和`@omniroute/open-sse/`別名）或透過插值模板來命名文件，其靜態目錄計數（`docs/i18n/${locale}/...`名稱`docs/i18n`）。遵循一級幫助程序： `tests/`或`scripts/`下的非測試模組，用於命名更改的文件，並固定導入它或命名其路徑的每個測試。這種選擇在運行測試方面是錯誤的。此作業沒有套件收集的文件（e2e 規格、子包的測試）會在作業摘要中列出，並且不會運行。

空選擇會在安裝前結束作業。使用 diff 中的程式碼，作業會跳過：單元、 Vitest和整合作業來執行每個測試。

選擇仍然看不到什麼，因此仍然僅在批次中運行：

- 透過兩個或多個幫助器模組（幫助器的幫助器）到達的文件；
- 由測試產生的腳本讀取的文件，而不將腳本的路徑命名為文字，或由測試導入的`src/`或`open-sse/`下的模組讀取。

### 每晚工作流程（預定、建議）

它們按照 cron 計劃（和`workflow_dispatch`）運行，而不是在PRs上運行。一切都是諮詢性的。

| 工作流程               | 驗證                                                                                                                                                | 阻塞     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `nightly-property`     | 使用隨機種子+高運行次數進行快速檢查屬性測試                                                                                                         | **諮詢** |
| `nightly-resilience`   | 堆增長門、混沌故障注入、k6 load/soak                                                                                                                | **諮詢** |
| `nightly-llm-security` | Promptfoo 注入防護（區塊模式） + garak 探針（在沒有提供者機密的情況下跳過）                                                                         | **諮詢** |
| `nightly-schemathesis` | OpenAPI contract fuzzing (schemathesis) against a live OmniRoute using `docs/openapi.yaml` — surfaces spec violations / unhandled 500s (Fase 8 B.4) | **諮詢** |
| `nightly-mutation`     | Stryker 突變測試分數超過快速單位通道—倖存突變體表面弱斷言                                                                                           | **諮詢** |
| `nightly-compat`       | 支援的`engines.node`範圍內的節點引擎相容性矩陣                                                                                                      | **諮詢** |

性能基線（堆、 TTFB、建造時間）被記錄，而不是門控：請參閱[`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)。

---

## Velocity階段（2026-08-30 → v4.0 LTS）：每個基線放鬆20%

所有者決定（2026-08-30）：在 v4.0 模組化之前，運輸速度比持有債務額度更重要。每一個**數位**棘輪基線在一次可審計的過程中放寬了 20%，並且該階段在`config/quality/quality-baseline.json`中聲明：

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| 發生了什麼變化                                                                                                                               | 在哪裡                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` —計數越低越好× 1.2，百分比越高越好÷ 1.2（覆蓋範圍保持 60， `eslintErrors`保持 0， `eslintWarnings` 0 →凍結抑制計數的 20%） | `quality-baseline.json` （`_relax_velocity_2026_08_30`註釋列出了→之前的每一個之後）                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                             | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`、 `testCap`、每`frozen[*]` / `testFrozen[*]`線上限× 1.2                                                                                | `file-size-baseline.json`                                                                              |
| 每個檔案/每個 TS 代碼計數× 1.2                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                          | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten`成為顧問，而`_policy.requireTighten === false`                                                                            | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| 每晚`bank-ratchet-shrinks`暫停（它將儲存測量的收縮並撤消淨空）                                                                               | `.github/workflows/nightly-release-green.yml`                                                          |

允許列表（`eslint-suppressions.json`、 `test-masking-allowlist.json`、 `test-discovery-baseline.json`等）是**不是**預算並沒有受到影響。 Pass/fail策略門（秘密、 SQL規則、 docs/env合約、i18n 奇偶校驗、單元測試）未更改—紅色測試仍然是紅色測試。

**工裝**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` —一次性鬆弛 (`scripts/quality/relax-baselines.mjs`)；拒絕用同一個音符跑兩次。
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —依照CI方式測量每個數位閘，並列印每個閘的剩餘空間 (`scripts/quality/baseline-headroom.mjs`)。每晚`baseline-headroom`作業在工作流程執行摘要中發布表，並將其JSON/Markdown報告上傳為`baseline-headroom-<run_id>`，保留 90 天。警告行和關鍵行標識在其上限 10% 以內或已超過上限的門。審查這些報告，將其作為預算消耗的預警；檢查有問題的門的`_rebaseline_*`註釋。此作業不再建立或更新永久性問題； #12149保留較早的報告歷史。

**新程式碼模式（Clean-as-You-Code） —自 2026 年 8 月 30 日起，僅PR快速路徑**

在`pull_request`事件中， `quality.yml`將`--base-ref <PR base SHA>`傳遞給`check:file-size`、 `check:complexity-ratchets`和`check:dead-code`。對於`check:complexity-ratchets`和`check:dead-code`門將HEAD與合併基進行比較**僅限於PR觸及的文件**（`scripts/check/newCodeMode.mjs`：合併基礎在一次性`git worktree`中具體化， ESLint/knip在那裡運行，並且在HEAD上，每個檔案的計數有所不同）：

- **阻塞**— PR在其更改的檔案中加入了cyclomatic/cognitive違規或死導出（日誌中的`complexityNewCode=`、 `cognitiveComplexityNewCode=`、 `deadExportsNewCode=` ）；
- **諮詢**—全域總數與凍結基線。繼承的漂移永遠不會紅一個無辜的PR;漂移在發布協調時被重新凍結，並由淨空作業監視。

`check:file-size`根據自己的條件使用基準引用（`scripts/check/check-file-size.mjs`、 #8522）：它檢查樹中的每個源文件和測試文件，使用`git show`讀取PR基準處的每個文件的行計數，並且僅當文件增長超過其基準上限（`frozen` / `testFrozen`，或`cap` / `testCap`對於基準線之外的文件及其基準大小的結果會失敗。因此，已經在基地漂流的文件永遠不會紅了無辜的PR。

`check:boundary:ratchet`相同的規則應用於其單一數字 (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`)：在PR事件中， `quality.yml`快速門和`ci.yml` lint 作業都會傳遞PR基礎SHA，基礎提交是從`git archive`導出測量的，並且PR僅當其`open-sse → src`邊緣計數超過`metrics.boundaryOpenSseToSrc`和基礎計數中的較大者時才會失敗。報告了上限以上的基礎漂移（`base drift herdado`），但從未紅過無辜的PR； Push → main 保持絕對上限，無法解析的基礎SHA會回退到它並發出警告。在相對失敗的情況下，門會在判決之前列出最多 10 個在基礎中作為`[boundary] new edge: <from> → <to>`缺失的導入邊，並報告它遺漏了多少條。在GitHub操作中，每個列出的邊緣也會產生一個錯誤註釋，當其路徑符合 200 個字元的顯示限制且不包含舊版`##[`工作流程標記時，該註釋會連結到匯入檔案。

全隊列候選者（推送到`omni-queue/**`，請參閱[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ）獲得與拉取請求相同的處理：兩個工作流程都將候選者基礎（`needs.changes.outputs.candidateBase`）作為`--base-ref`傳遞，並且`check:ts7-diagnostics-ratchet`也針對它運行。對於兩個新程式碼閘，比較基礎是SHA本身，而不是頂部合併提交的第一個父級，因此批次的每個拉取請求都會被判斷。

`workflow_dispatch`運行、release-green 掃描和 nightly headroom 作業沒有PR基礎並保持絕對（全域）比較。目前，覆蓋率、重複和類型覆蓋率保持全域（他們的工具不會廉價地產生每個文件的差異） —候選者進行相同的處理。

**在 v4.0 階段結束（LTS =比以前更緊，而不是「恢復正常」）**

1. 在純`release/v4.0.0`提示： `npm run quality:headroom --json`為記錄，然後`npm run quality:ratchet -- --update`、 `check:file-size --update`、 `check:complexity-ratchets --update`、 `check:dead-code --update`，每個類型檢查門的`--update` —每個基線都會下降到測量值。
2. 從`quality-baseline.json`刪除`_policy` （重新裝備`--require-tighten`和夜間銀行業務），在`check-openapi-coverage.mjs`中恢復`THRESHOLD = 36` （或更高版本）。
3. 在模組化獲得回報的情況下收緊超出測量值：檔案大小`cap`回到 1000（或 800），覆蓋範圍+ 5，模組化包的死出口 0。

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
