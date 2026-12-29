# Self-Hosted Runner Box Operations (.113 pool) (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md)

---

自託管池運行在**.113**框（`tomni-proxmox-113`）。自2026年10月18日起，每位OmniRoute跑者都有**一個角色**、一個標籤和一份memory/CPU預算，其大小取決於其工作負載的測量。 Turbopack插槽取得建置所需的內容；其他槽的尺寸根據其測量的峰值進行調整。只有當Turbopack建置與 Release-Green webpack 建置和 lint 作業同時發生時，該框才會過度使用；主機交換 (16 GB) 吸收了這一點，並且由於 pull-request 建置運行託管，因此Turbopack插槽大部分時間處於空閒狀態：

| 跑者                 | 標籤           | 角色                                                                                                                                                 | `MemoryHigh` / `MemoryMax`  | `CPUQuota` |
| -------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ---------- |
| `omniroute-113-5`    | `omni-build`   | Turbopack builds: `ci.yml` `Build` (push/dispatch only), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, the nightly a11y build | 56 GB / 60 GB （交換 0）    | 1600 %     |
| `omniroute-113-6`    | `omni-release` | 綠色發布 (`release-green` + `main-green`)，webpack 構建                                                                                              | 20 GB / 24 GB （交換 4 GB） | 800 %      |
| `omniroute-113-2`    | `omni-light`   | nightlies (Schemathesis, promptfoo, garak, k6)                                                                                                       | 12 GB / 16 GB （交換 4 GB） | 600 %      |
| `omniroute-113`      | `omni-light`   | 與上面相同的池                                                                                                                                       | 8 GB / 12 GB                | 400 %      |
| OmniHeuris, OmniMind | （他們的回購） | 僅限 Dependabot（每個峰值 155 MB ，2026-10-18）                                                                                                      | 4 GB / 6 GB                 | 各 200%    |

2026 年 10 月 18 日測量：

| 資源      | 價值                     | 這對於調度意味著什麼                                                                                                                                                                                                                                                                         |
| --------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU | **78 GB / 32 核**        | Turbopack生產量達到峰值 49 GB無上限 (`tests/unit/ci-build-bundler-webpack.test.ts`)；在 Next 16.3.8 上，僅編譯階段就擁有~ 40 GB （ `next-build`中的 36 GB RSS加上 3 GB處的 17 個加載器工作線程，於 2026 年 10 月 18 GB~一個Turbopack +一個 webpack 建構可以組合在一起；兩個Turbopack建構沒有 |
| 交換      | 16 GB                    | `omniroute-113-5` runs with swap off (`MemorySwapMax=0`) so a runaway build is cut at its cap instead of swapping the box                                                                                                                                                                    |
| `/tmp`    | **12 GB tmpfs = RAM**    | 停在那裡的任何東西都是記憶； 3小時後清掃剩菜                                                                                                                                                                                                                                                 |
| CPU       | 觀察到 32 個核心負載 60  | before the quotas, one Turbopack build (~1166 % CPU) plus a coverage suite on the same box starved the other listeners' heartbeats (`The self-hosted runner lost communication`, #16853)                                                                                                     |
| 跑者      | **7 位聽眾**(2026-10-28) | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7`還帶有`omni-build`； `omniroute-113-3/-4/-8`已從儲存庫中刪除 (2026-10-28)                                                                                                                                                              |

這些限制存在於每個單元的`/etc/systemd/system/actions.runner.<…>.service.d/override.conf`中（先前的值保留為`override.conf.bak-20261018`），並透過`systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` —即時應用，無需重新啟動，因此不會影響正在執行的作業。标签是通过跑步者API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`) 更改的，也是实时的。

## 安裝清理程式（僅需一次，在主機上執行）

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron（root）：每 30 分鐘執行一次，記錄至 /var/log/runner-janitor.log
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

必須安裝 `lsof`：清理程式會透過一次開啟檔案快照來確認路徑處於閒置狀態，
然後才將其移除；若沒有此工具，它不會移除任何內容，並會明確指出原因
（exit 1）。任何變更都應先使用 `--dry-run` 測試——它會準確列出將執行的
操作，而且不會修改任何內容。

每次執行時會進行以下操作：清理由我們產生的殘留項目（`runner-*`、`omniroute-*`、
`next-build*`、`e2e-build.tar.gz`），在 **tmpfs 上超過 3 小時**或磁碟上的
`_work/_temp` 中超過 24 小時後移除；終止執行超過 75 分鐘的 `next-build`
（沒有任何任務會執行這麼久——在 2026-08-27，某次執行在 GitHub 已將其任務
判定為遺失後仍持續了 70 分鐘）；清除所屬單元已**停止**之 runner 的 48 小時前
checkout；在磁碟使用率 ≥ 85%、記憶體 PSI `full/avg60` ≥ 10%，或 listener 數量
超過 `MAX_ACTIVE_RUNNERS` 時發出警示（並列出 omniroute/其他的細分資訊）。
exit 1 = 需要處理；請查看日誌。

75 分鐘規則無法攔截 GitHub 已放棄其任務的建置。當
`Runner.Listener` 無法續約其任務時，`_diag/Runner_*.log` 會顯示
`POST request to …/renewjob timed out after 100 seconds`；API 會在最後一次成功續約後
約十分鐘將任務回報為 `completed`（失敗），但 `next-build` 仍會在未連結任何任務的
情況下繼續執行（2026-10-18：#17066 的建置在 19:43 被判定失敗，但其建置程序在五分鐘後
仍占用 40 GB）。請先在最新的 `_diag/Worker_*.log` 中確認 ref，然後依 PID 僅對建置程序樹
傳送 SIGTERM——包括 `next-build`、`npm run build`、`build-next-isolated.mjs` 與
`_work` worker。絕對不要動到 `Runner.Listener`、`RunnerService.js` 或 `Runner.Worker`：
worker 會將任務回報為已取消，而 listener 會自行恢復上線。

## Runner 單元：KillMode

Runner 的預設 `KillMode=process` 會在單元停止或重新啟動後，留下仍在執行的
`Runner.Worker → npm → next-build`——孤立的建置程序會在未連結任何任務的情況下，
持續消耗 RAM 與 CPU。每個 OmniRoute 單元都包含一個 drop-in
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)，
其中設定了 `KillMode=mixed`：先向 listener 傳送 SIGTERM，並在達到
`TimeoutStop` 時向整個 cgroup 傳送 SIGKILL。此設定會在單元下次重新啟動時生效——
每次僅重新啟動**一個 runner，且只能在其閒置時執行**，並將閒置檢查與重新啟動放在
同一個命令中。

## 操作規則

- **一次建構一個Turbopack —由標籤強制執行。**每個執行完整Turbopack `next build`作業都以`[self-hosted, omni-build]`為目標，且僅**`omniroute-113-5`**帶有該標籤： `ci.yml` `Build`、 `npm-publish.yml` `publish`、 `nightly-v4-build`、 `preview-artifact`、 nightly a11y build (#16853) 和`docker-publish.yml`** AMD64** （webpack裡面BuildKit — Turbopack那裡就慌了，運行33253576569）。 arm64 Docker腿保留在`ubuntu-24.04-arm`上。 `docker-publish` amd64 與`ci.yml` `Build` (`cancel-in-progress: false`) 共享`heavy-build-main`並發組。 Docker引擎必須位於`omniroute-113-5`上。第二個Turbopack插槽不適合 78 GB （2 × 33–37 GB加上盒子的其餘部分）；第二個插槽僅對於 webpack 構建是安全的。
- **拉取請求建置運行託管（2026 年 10 月 18 日）。** `ci.yml` `Build`只對`push`和`workflow_dispatch`達到`omni-build` ；每個`pull_request` （自己的來源或分支）和`merge_group` Build 都使用 webpack 在`ubuntu-latest`上運作。每個自有來源的PR都路由到該插槽，一個Turbopack Build 保持了 29-58 分鐘，18 個 Build 排隊長達 18 小時，而發布線自己的推送 Build 在 40 個作業中獲得一次插槽。託管時，與PR的其他作業相比，相同的PR建置需要 8-12 分鐘。 Turbopack是`npm-publish`附帶的捆綁器，透過預設分支 (04:41 UTC) 的夜間 a11y 建置、到達插槽的每個推送或調度建置以及`npm-publish`本身，在發布線上保持運作。 `tests/unit/build/heavy-build-queue.test.ts`釘住了四子門。
- **切勿將Turbopack插槽的大小設定為低於其測量需求。** 2026 年 10 月 18 日 18:06，槽位從56G/60G降低到40G/44G ，為`omni-release`騰出空間。在整個運行過程中，編譯階段都位於`MemoryHigh`上（記憶體PSI `full` 30-43%），而共享 cgroup 的`Runner.Listener`無法更新其作業。業主2026-10-17的56G/60G於當天恢復。低於該值建置不會失敗；它顛簸起來，工作就丟了。
- **Release-Green 有自己的插槽 (2026-10-18)。**在此之前，兩個 Release-Green 驗證都在`omni-build`上運行：每次推送（~10/hour，一天內 100 次推送運行中的 97 次在工作中取消）和每天 3 個~ 2 小時完整掃描（05:29 掃描等待了 6 小時） —單個單元認了單個構建PR槽，並且被認了幾個小時。 `release-green`和`main-green`現在以`OMNIROUTE_USE_TURBOPACK=0`為目標`omni-release` （僅限`omniroute-113-6` ），並且已開始的運行不再被較新的推送取消（掛起的插槽仍然會崩潰風暴）。 `tests/unit/build/runner-capacity-routing.test.ts`固定路由、webpack 開關，而且`omni-release`上沒有任何東西是用Turbopack建構的。
- **光池： `omni-light`.** `omniroute-113`和`omniroute-113-2`運行需要僅有後端`next build`的 nightlies（~ 5–6 GB；webpack）。 `omniroute-113`擁有`MemoryHigh=4G`直到 2026 年 10 月 18 日— Promptfoo 構建在 54 分鐘內收回了自己的方式；8 GB去除節流。
- **故意減少聽眾。** 2026 年 8 月 29 日，四個OmniRoute單元被禁用—每個額外的偵聽器都是上述記憶體預算的另一個租戶。看門人的上限是 8（cron 中的`MAX_ACTIVE_RUNNERS=8` ）：它計算盒子上的每個`Runner.Listener` ，並且OmniHeuris + OmniMind在我們的 5 中添加 2。
- **單位和Vitest工作仍由託管。**只有當儲存庫變數`vars.USE_VPS_TEST_RUNNER`為`true`時， `ci.yml`將其單元分片和Vitest作業傳送到`[self-hosted, omni-ci]` ，然後僅針對相同儲存庫`pull_request`運行；分叉、 `merge_group`和推送停留在`ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`) 上。變數是`false`。 2026 年 10 月 28 日，三個 4 核心`omni-ci`偵聽器使用`npm ci`花了 250-270 秒，每個單元分片達到了 30 分鐘的工作限制，而託管分片的~則花費了 634 秒，負載為 17-24。聽眾被刪除。如果偵聽器大小適合單元分片，請勿重新開啟變數。
- **單元覆蓋需要一個結帳路徑上的每個分片。**每個單元分片將自己的 V8 覆蓋範圍合併為一個部分，並且`Coverage`作業折疊 16 個部分（`docs/architecture/QUALITY_GATES.md`，「單元覆蓋範圍：每個分片合併」）。部分不攜帶轉換證據，因此`prepare-v8-coverage.mjs combine`拒絕在不同簽出根（`partial-checkout-roots-differ`）下合併部分。打開該變數後，同一儲存庫拉取請求的分片將在其自己的`_work`路徑下的自託管插槽上運行，並且每個此類拉取請求的`Coverage`檢查都會因拒絕而失敗。在開啟變數之前，要麼更改`ci.yml`以使單元分片保持託管狀態（該變數也會移動Vitest作業），要麼使部分片段攜帶`combine`需要將一種佈局投影到另一種佈局上的轉換證據。
- **當跑者忙碌時，切勿用手清潔`/tmp`或`_work` 。**兩者之間存在間隙的「檢查然後刪除」是即時建置作業在 2026 年 8 月 27 日失去`_work`的原因。管理員檢查、拆除一站式完成；讓它。
- 在作業中停止執行程式會取消作業（即時觀察）：僅當其偵聽器沒有`Runner.Worker`子— `systemctl stop`並在一個命令中執行此操作。
- 工作流程不得將工件存放在`/tmp`中（它是RAM）。將 1.3 GB `next-build`工件下載到`$RUNNER_TEMP` （在磁碟上，每個執行者） —需要 27-32 分鐘才能登陸到 tmpfs，從磁碟上傳需要 2 分鐘。
- `.15` VPS是僅同源的—從不跑CI跑者。

## 託管車道（GitHub 託管的跑步者）

此儲存庫屬於`cheaper-inference`組織，位於**團隊**計劃：** 60 個並發託管作業**，由組織中的每個儲存庫、每個PR檢查、每個推送觸發的工作流程和CodeQL的預設設定共用。下面的數字是在**專業版**計劃（40 個並發託管作業）。在 2026 年 10 月 18 日合併活動期間測量（~ 10 merges/hour on `release/v3.8.52`）：** 24 小時內創建了 2,500 個工作流程運行**, 44 在 6 小時內推送到分支，** 106 個託管作業排隊**而PR檢查等了幾個小時，而PRs在沒有它們的情況下就被合併了。每次推送到分支時都會觸發九個工作流程：

| 每次推送到`release/v*`                      |   託管工作 | 暴風雨下的結果                                                   | 自2026年10月18日起                                                   |
| ------------------------------------------- | ---------: | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| `ci.yml` （全矩陣）                         | 最多 30 個 | 下次推送取消，一天 24 的 24                                      | 未在`release/**`推送上啟動（PR run + Release-Green）                 |
| `quality.yml`                               |         ~6 | 已取消，23 中的 23                                               | 未開始`release/**`推送                                               |
| `Release-Green` `--quick`                   |          0 | 在`omni-build`上運行，取消了100個中的97個                        | `omni-release`插槽，從未取消，掛起的運行崩潰                         |
| `Lock released branch`, `OpenSSF Scorecard` |          2 | 每次推送一次排隊運行                                             | 每位裁判跑一局（`tests/unit/build/hosted-lane-concurrency.test.ts`） |
| `Release acceptance` （影子報告）           |          1 | 每次推送都有一個託管`npm ci` ，從未取消                          | `paths:`過濾器的未更改—候選者                                        |
| `Publish to Docker Hub` → `Deploy to VPS`   |          2 | 每次推播取消；amd64 賽段在`omni-build`上比賽                     | 未更改—所有者的部署通道                                              |
| CodeQL預設值 (`dynamic`)                    |          4 | `javascript-typescript`、 `actions`、 `c-cpp`、 `python`每次推送 | 未更改—設定→代碼安全； `c-cpp`/`python`此處不掃描任何內容            |

`tests/unit/build/push-storm-diet.test.ts`固定`ci.yml`和`quality.yml`的`main` -only推動觸發器。副作用：Codecov 不再接收每次發布推送的基礎上傳（該步驟是資訊性的和`continue-on-error`）； in-repo 覆蓋閘和PR評論不受影響。

**更多的自託管容量並不能修復託管佇列。** devbox (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) 可以託管一個運行器，但代理會話已經將其負載保持在 20-26，代理容器沒有Docker守護進程，並且飽和通道是託管的。 `.113`盒子有 71 個GB空閒，同時負載 5-8 個；它的限制是上面每個偵聽器的記憶體預算（上限為 6 個偵聽器），而不是CPU。其餘的槓桿是流程槓桿：透過 Mergify 佇列進行PRs登陸（`label=queue`，批次共享一次`merge_group` CI運行，而不是每個PR運行一次，每次推送運行一次），修剪CodeQL預設設定語言，並按其讀取的檔案過濾`release-acceptance.yml` 。

> **2026-11-19：Mergify 合併隊列退役**（所有者的決定）。 `.mergify.yml`不再定義佇列並拒絕合併或重寫拉取請求的 Mergify 指令。版本PRs在儲存庫規則集「活動版本上需要綠色閘門」(`Gate / CI` + `Gate / Quality`) 下手動合併，直到全佇列在即時模式下運行，然後透過全佇列 ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ) 進行合併。上面的 Mergify 槓桿不再存在。
