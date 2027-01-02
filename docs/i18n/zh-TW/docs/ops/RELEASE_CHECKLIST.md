# Release Checklist (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md)

---

> 簡化的發布流程，利用Claude程式碼技能自動化。
>
> **在版本之間保持queue/branch綠色：**請參閱[RELEASE_GREEN.md](./RELEASE_GREEN.md) （`/green-prs`系列+ `npm run check:release-green` + `/babysit` +每晚）。定期運行—特別是**前**此清單—使發布PR開始綠色。

## 摘要

```bash
# 1. 提升版本號 + 產生 CHANGELOG（技能）
/version-bump-cc patch    # 或 minor/major

# 2. 在本機執行品質閘門
npm run check              # lint + 測試
npm run test:coverage      # 完整覆蓋率閘門（60/60/60/60）

# 3. 建置與冒煙測試
npm run build
npm run test:e2e           # 選用，但建議執行

# 4. 產生發布版本（技能）
/generate-release-cc

# 5. 部署（技能）
/deploy-vps-both-cc        # 或 akamai-cc / local-cc

# 6. 擷取發布證據（技能）
/capture-release-evidences-cc
```

## npm Trusted Publishing（自 v3.8.51 起預設） —根據請求上演，直接作為後備

`npm-publish.yml`發布透過**npm 可信發布 (OIDC)**預設： `stage-npm`作業（github 託管）將GitHub的 id-token 交換為運行—短期 npm 憑證，存儲庫機密中沒有長期存在的 npm 令牌，沒有 2FA 提示，附有出處。這就是繞過 npm 制裁，因為跳過 2FA 的代幣正在被淘汰；它恢復了項目在 v3.8.48 之前的全自動流程，同時保持WS1.3 保證（洩漏的令牌無法單獨發布—沒有令牌）。

**一次性設定（所有者）：** npmjs.com →套件`omniroute` →設定→ _Trusted Publisher_ → GitHub：擁有者`diegosouzapw`、儲存庫`OmniRoute`、工作流程`npm-publish.yml` （環境：無）。在此之前，自動步驟將失敗並顯示`ENEEDAUTH`：使用`publish_mode=staged` （如下）或`direct`重新調度。

**每個標籤之前都需要：**在最終提交時將`npm-publish.yml`與`dry_run=true`分派。它以發布的方式建構、打包、啟動和安裝 tarball，無需發布；運行摘要記錄SHA-256。

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **綠色的**意味著`publish`和`validate-npm-install`每條腿都成功了，並且發布工作被跳過。
- **紅色的**意味著沒有標籤：修復發布分支並排練新的頭部。
- 當交付的文件自排練後發生更改或超過 24 小時時，請再次排練： `npm install`在運行當天解析依賴關係範圍。
- 該標籤出現在`main`的提交上。運行`git fetch origin main`。如果`git diff --name-only <rehearsed commit> origin/main`列出了附帶的文件，也請演練`main` (`--ref main`)。

### 分階段發布（根據要求— `publish_mode=staged`）

npm-publish 工作流程不再直接發布：它啟動打包的 tarball (`check:pack-boot`)，然後執行`npm stage publish` —確切的位元組停放在註冊表中，**無法安裝**直到業主同意為止。人類 2FA 門移至AFTER證明，而不是之前。

**工作流程變綠後的所有者流程：**

1. `npm stage list omniroute` —查找階段 ID（也列印在工作流程摘要中）。
2. 驗證暫存位元組（建議）： `npm stage download <id>`，然後將下載的 tarball 安裝到臨時前綴並啟動它（`npm run check:pack-boot`在CI中自動執行相同的包→ install →啟動判決）。
3. `npm stage approve <id>` — 2FA 提示IS發布。 `npm stage reject <id>`丟棄。
4. 發布後網路：發布後驗證程式（v3.8.49 計畫的WS1.4）將公共註冊表中的發布版本安裝在乾淨的容器中並啟動它。

**緊急後備：** `workflow_dispatch`和`publish_mode=direct`恢復遺留的即時`npm publish` （僅當 staging 本身行為不當時使用；記錄原因）。

**一次性強化（所有者，npmjs.com）：**將`omniroute`的受信任發布者配置為僅階段模式，以便洩漏的長期令牌無法直接從— CI只能階段的任何地方`npm publish` ；僅所有者的 2FA 版本。

**破碎的神器劇本（不變）：** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"`作為預設反射（分鐘，可逆）； `npm unpublish`只在72h/no-dependents視窗內，從不作為第一步。 Docker：永遠不要重寫版本標記—回滾將`latest`重新指向最後一個好的摘要。

**Docker Hub `latest` （每個穩定的SemVer發布都需要）：** `docker-publish`工作流程必須標記**兩個都**`X.Y.Z`和，當`should-promote-latest.sh`同意時，這是最高穩定的SemVer， `:latest`與**相同的摘要**。作業完成後：Hub `latest`摘要等於新的SemVer摘要，且`last_updated`已移動。當發行說明談論僅存在於 git 上的修復時，不要將`:latest`保留在較舊的版本上。使用`:latest`編寫快速入門； GitOps應該繼續固定`X.Y.Z`。參見[Docker發布管道](../guides/DOCKER_GUIDE.md#release-channels)和#10317。

**Docker Hub組織儲存庫（`cheaperinference/omniroute`）：** Docker Hub 無法在命名空間之間移動儲存庫，因此`diegosouzapw/omniroute`保留其拉取歷史記錄和每個版本，並且`docker-publish`的`mirror-org-dockerhub`作業將每個發布版本（以及升級時的`:latest` ）從`ghcr.io/cheaper-inference/omniroute`到組織儲存庫。它需要`DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`秘密；如果沒有它們，作業將保持綠色，並顯示「Docker Hub org 鏡像已跳過」警告，並且其他註冊表正常發布。要稍後在那裡發布發布版本，請運行**操作→將Docker映像鏡像到Docker Hub org →運行工作流程**使用`version=X.Y.Z` （和`promote_latest`為最高穩定版本）：它複製現有映像，無需重建。此儲存庫的Docker中心概述是手動設定的：編輯它的API拒絕組織存取權杖。貼上`deploy/dockerhub/README.md`的內容，與發布工作流程發送到`diegosouzapw/omniroute`文件相同。

相同的工作流程還將每個版本複製到舊版GHCR包`ghcr.io/diegosouzapw/omniroute`直到 2027 年 6 月 30 日，因此安裝仍然固定在它不斷更新；其索引帶有「移至`ghcr.io/cheaper-inference/omniroute`」的描述。它需要`GHCR_LEGACY_TOKEN`秘密（ `diegosouzapw`和`write:packages`的經典個人存取權杖）；如果沒有它，作業將跳過並顯示「Legacy GHCR 」警告。

### 凍結版本的候選圖像

一旦發布分支不再是預設分支，`docker-publish`就會跳過推送到該發布分支。打標籤前，手動運行**Docker候選影像**將`ref`設定為凍結發布分支或完整提交SHA。此工作流程會建立映像、冒煙測試登入和金鑰，並且預設將映像保留為 3 天的運行工件而不發布它。

### DigitalOcean市場影像

一旦工作流程到達預設分支， [DigitalOcean Marketplace 鏡像工作流程](../../.github/workflows/digitalocean-marketplace.yml)就可以成功執行**發佈到Docker Hub**運行以獲得穩定的標籤。僅當未設定或`off`時，儲存庫變數`DO_MARKETPLACE_AUTO`預設為手動調度。使用`build`進行快照，使用HTTPS冒煙測試或`submit`發送測試快照以供審核。自動運行跳過具有現有快照的版本。

手動調度發布版本以進行重建。預設的`submit=false`建置和冒煙測試； `submit=true`也提交。兩個觸發器都需要發布標籤和`cheaperinference/omniroute:latest`的匹配摘要。請參閱[圖像套件](../../deploy/digitalocean/README.md)以了解憑證和清單驗證。

## Hotfix 快速通道（標籤 `hotfix`）

標記為 `hotfix` 的 PR 會略過繁重的 CI 矩陣（9 分片 E2E、覆蓋率棘輪、
quality-gate、quality-extended），並保留快速且高訊號的閘門：建置、
單元測試分片、整合測試、vitest、lint/typecheck、docs-sync、`check:pack-artifact`
以及 tarball 啟動冒煙測試（`check:pack-boot`）。目標：在 ≤15min 內變為綠燈，而非約 33min。

**進入政策——四項皆為必要條件（仿照 Chromium/VS Code/Node 緊急通道）：**

1. **嚴重性**：正式環境已損壞——已發布的成品在啟動時當機／安全性修正／
   該版本的所有使用者皆受影響。「重要」不等於「損壞」。
2. **權限**：只有儲存庫擁有者可套用 `hotfix` 標籤。該標籤即代表
   核准——絕不可在活動型 PR 上自行套用。
3. **證據**：PR 內文需連結至前一次完整綠燈的繁重執行結果（即被略過工作原本會
   重新驗證的測試套件），以及此修正本身從失敗轉為通過的測試。
4. **範圍**：僅限 cherry-pick——最小化修正，不得重構，也不得夾帶其他變更。

略過的覆蓋率／棘輪範圍會由 release 分支上的下一次完整執行重新驗證
（持續維持 release 綠燈）——此通道略過的是等待，絕非驗證。
僅測試的差異（所有檔案皆位於 `tests/` 下，且無任何檔案位於 `tests/e2e/` 下）
會自動略過 E2E 矩陣，無需任何標籤。

## 詳細清單

### 預發布

- [ ] 所有針對此版本的PRs都合併到`release/vX.Y.0`
- [ ] 此版本的所有開放Linear/issue項目均已關閉或推送至下一個里程碑
- [ ] `release/vX.Y.0`分支上的CI綠色
- [ ] 程式碼中沒有`TODO(release)`標記： `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os`基礎鏡像是最新的（目前是`cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`）

### 版本和變更日誌

- [ ] 運行`/version-bump-cc <patch|minor|major>` （Claude Code技能）
  - 凸塊`package.json`, `electron/package.json`
  - 從最後一個標籤以來的 git 提交重新生成`CHANGELOG.md`
  - 更新README.md徽章
- [ ] 如果需要，手動審查CHANGELOG.md並清理提交訊息
- [ ] 確保`CHANGELOG.md`中最新的 semver 部分等於`package.json`版本
- [ ] 將`## [Unreleased]`保留為後續工作的第一個變更日誌部分
- [ ] 更新`docs/openapi.yaml` → `info.version`必須等於`package.json`版本

### 代碼品質

- [ ] `npm run lint` — 0 個錯誤（警告是預先存在的）
- [ ] `npm run typecheck:core` —乾淨
- [ ] `npm run typecheck:noimplicit:core` —乾淨（嚴格）
- [ ] `npm run check:cycles:ratchet` —在凍結的`metrics.cycles`上限內（裸`check:cycles`在任何週期上退出 1， #15281）
- [ ] `npm run check:any-budget:t11` —在預算範圍內
- [ ] `npm run check:route-validation:t06` —乾淨
- [ ] `npm run check:node-runtime` —支援的運行時底線滿足（`>=22.22.2 <23`、 `>=24.0.0 <27`、 `src/shared/utils/nodeRuntimeSupport.ts`中的`SUPPORTED_NODE_RANGE` ；與`package.json` `engines`對齊）

### 測試

- [ ] `npm run test:unit` —通行證
- [ ] `npm run test:vitest` — pass（MCP伺服器， autoCombo，快取）
- [ ] `npm run test:coverage` —門60/60/60/60滿足 (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass（如果更改請觸摸DB / 處理程序）
- [ ] `npm run test:combo:matrix` — pass（組合策略矩陣：確定性地證明所有22個公共路由策略的選擇決策；在接觸組合路由、策略解析或後備邏輯時運行）
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** （門控真實上游煙霧；從VPS `root@192.168.0.15`獲取只讀DB快照；命中真實提供者，花費積分；從不在CI中運行；沒有門就乾淨地跳過）
- [ ] `npm run test:combo:live:vps` —**optional/manual** （Phase-3 VPS live Smoke：透過普通 Node ESM針對實時`.15`伺服器的 7 個HTTP場景；需要`ssh root@192.168.0.15`； creates/deletes僅`__live_test__*`組合；命中真正的提供者；從不在CI中運行）
- [ ] `npm run test:e2e` —通行證（UI更改）
- [ ] `npm run test:protocols:e2e` —通行證（MCP/A2A更改）
- [ ] `npm run test:ecosystem` —通行證

### 掛鉤（哈士奇驗證）

Husky hooks 存在於`.husky/`中並在 git 操作上自動運行。

- **預提交：** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **預推：**快速確定性門— `npm run check:any-budget:t11 && npm run check:tracked-artifacts` （於 2026 年 6 月 13 日啟動）。有意排除`test:unit` （慢；由CI `test-unit`作業覆蓋）。
  - 在推送發布分支之前手動執行`npm run test:unit`。

如果掛鉤失敗：修復根本問題，不要使用`--no-verify`繞過。

### 常規提交

所有與發布相關的提交都必須遵循`type(scope): subject`格式。

**有效類型：** `feat`、 `fix`、 `refactor`、 `docs`、 `test`、 `chore`、 `perf`、 `style`、 `ci`

**Valid scopes:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

重大變更：在範圍後新增`BREAKING CHANGE:`頁尾或`!` （例如`feat(api)!: drop /v0`）。

### 文件

- [ ] `npm run check:docs-sync`通過（透過預先提交自動運行）
- [ ] `npm run check:docs-all`通過。其諮詢`check:deprecated-versions`標記明確歸因於OmniRoute （3.6.x 及更早版本）並忽略日期。
- [ ] `npm run check:env-doc-sync`退出 0 —代碼↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env 合約完好無損
- [ ] `npm run check:doc-links`退出 0 —重組後沒有損壞的內部 Markdown 引用
- [ ] `docs/architecture/ARCHITECTURE.md`審查了storage/runtime漂移
- [ ] `docs/guides/TROUBLESHOOTING.md`審查了環境變數和操作漂移
- [ ] 如果`.env.example`更改： `docs/reference/ENVIRONMENT.md`更新
- [ ] 如果新功能有UI: `docs/guides/USER_GUIDE.md`提到它
- [ ] 如果新功能有API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`已更新
- [ ] 如果新功能是模組：存在專用`docs/<MODULE>.md`
- [ ] 如果發生重大變更： `docs/guides/TROUBLESHOOTING.md`有遷移說明

### 國際化

- [ ] `npm run i18n:check`退出 0 —翻譯狀態 (`.i18n-state.json`) 與來源文件同步（嚴格模式下沒有漂移來源；警告模式建議對於最後一刻的文件修飾是可以接受的，但在標記之前應該為 0）
- [ ] `npm run i18n:check-ui-coverage`在每個UI區域設定等於或高於 80% 覆蓋下限時退出 0 —
- [ ] `npm run i18n:sync-ui:dry`在所有 66 個目標語言環境中報告 0 個缺失鍵（除`en`來源之外的每個語言環境）
- [ ] 如果來源英文文件發生更改，請在標記之前執行`npm run i18n:run` （需要`.env`中的`OMNIROUTE_TRANSLATION_API_KEY` ）
- [ ] 如果翻譯貢獻較小，可以推遲到下一個版本（在CHANGELOG中追蹤）

### 資料庫遷移

- [ ] 如果`src/lib/db/migrations/`有新檔案：
  - [ ] 每個遷移都是冪等的（`CREATE TABLE IF NOT EXISTS`等）
  - [ ] 包含在事務中的遷移
  - [ ] 編號正確（順序無間隙）
- [ ] 全新安裝測試：刪除`~/.omniroute/omniroute.db`並執行`npm run dev`
- [ ] 對現有安裝進行測試：備份DB、運行遷移、驗證架構
- [ ] 如果遷移重寫表，則正確處理WAL檔案（`-wal`、 `-shm`）

### 提供者目錄（Zod 驗證）

- [ ] `src/shared/constants/providers.ts` Zod架構在載入時有效
  - [ ] 所有提供者都有必填欄位（`id`、 `label`、 `kind`等）
  - [ ] `freeNote`為新的免費提供者提供
  - [ ] OAuth提供者已在`src/lib/oauth/constants/oauth.ts`中註冊了`oauthConfig`
- [ ] 如果新增了新的提供者： `open-sse/executors/`中對應的執行者
- [ ] 如果非 OpenAI 格式： `open-sse/translator/`中的轉換器
- [ ] 在`open-sse/config/providerRegistry.ts`註冊的型號
- [ ] `tests/unit/`中的單元測試涵蓋提供者分類和路由

### 桌面（Electron）

如果`electron/`改變：

- [ ] `npm run electron:smoke:packaged`通行證
- [ ] 至少針對`:win`、 `:mac`、 `:linux`之一進行測試的構建
- [ ] 代碼簽名證書未過期（如果簽名）
- [ ] `electron/package.json`版本與 root `package.json`匹配
- [ ] 如果發佈到`stable`則自動更新頻道指針

### 建構佈局

儲存庫使用三個不同的輸出目錄—永遠不會混淆它們：

| 目錄      | 目的                                       | 被跟蹤？   |
| --------- | ------------------------------------------ | ---------- |
| `src/`    | 申請來源（TypeScript / TSX）               | 是的       |
| `.build/` | 建構中間體— `next build`輸出 (`distDir`)   | 否（忽略） |
| `dist/`   | 由`assembleStandalone`組裝的可交付 npm 包— | 否（忽略） |

> **操作員注意事項：**遠端VPS映像目錄仍為`/usr/lib/node_modules/omniroute/app/`。只有**回購協議內**建置輸出已移動（`app/` → `dist/`）。部署技能 rsync `dist/`內容到遠端`app/` dir —中，無需更改VPS路徑。

**單一建置流程：**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT執行`npm run build`，然後執行一個單獨的`npm run build:cli`來部署—使用`npm run build:release`，它在一個指令中執行乾淨的重建+哨兵。

### 工件驗證

- [ ] `npm run build:release`成功， `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact`清潔—無`app.__qa_backup`、 `scripts/scratch`、 `package-lock.json`或其他局部殘留物
- [ ] `dist/server.js`建構後存在
- [ ] 可選的本地打包運行時煙霧： `npm run dev:candidate -- build`在隔離的`DATA_DIR`上啟動打包的 tarball 後的`npm run dev:candidate -- validate`並檢查`/api/health` + `/v1/models` （請參閱[貢獻黃金路徑](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop)）

<a id="tagging--release"></a>

### 標記和發布

- [ ] 在合併發布PR之前：**Docker安裝驗證**成功了。關閉PR會取消仍在排隊或正在進行的運行
- [ ] 標籤之前： `npm-publish.yml`排練 (`dry_run=true`) 為綠色，用於提交標籤（[詳細資訊](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback)）
- [ ] 在PR版本的頭部， `Lint`、 `Build`和`Unit Tests`作業以`success`結尾。跳過時`Gate / CI`也透過
- [ ] 合併後，執行`git fetch origin main`並比較檔案： `git diff --name-only <release PR head> origin/main`。沒有輸出意味著`main`與PR具有相同的檔案。在標記之前，等待`main`運行的每個作業，因為有些作業只在那裡運行，例如`Ecosystem E2E`和`Electron Package Smoke`。例外是`Unit Tests`，它已經傳遞了PR，以及需要它們的作業： `Coverage`、 `SonarQube`、 `Gate / CI`和`CI Dashboard`。跑步結束時閱讀這些內容。紅色作業會停止標籤，直到有人讀取它。任何輸出都意味著等待整個運行。不管怎樣，上面的 npm 演練和Docker安裝仍然是必要的
- [ ] 運行`/generate-release-cc` （Claude Code技能）：
  - 建立標籤`vX.Y.Z`
  - 推送標籤和分支
  - 開啟GitHub Release 並包含變更日誌正文
  - 附加Electron安裝程式（如果已建置）

發布統計資料來自標籤的`CHANGELOG.md`，因此在標記之前檢查其總數。在上次和解之前起草的正文可能還有其他罪名。將兩個檔案一起渲染**標記後**，如果渲染失敗則停止。完整的账本可以超过GitHub的 125,000 个字符的正文限制，因此它会放入附件中，正文会保留带有标记统计信息的策划草稿。

- [ ] 或手動：

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

第三個參數是策劃的 Markdown 草稿：升級說明、亮點和製作人員名單。如果沒有它，正文只有標記的統計資料和指向附件的指標。

使用新的輸出目錄。草稿必須包含一個`Release by the numbers`部分以及兩個貢獻者行。如果存在其相鄰的`Entries by type`標籤，則其後面必須跟隨其表。渲染器用標記版本替換生成的表格並保留周圍的高亮部分；它從不讀取工作樹變更日誌或重新計算貢獻者總數。在發布或更新GitHub版本之前檢查渲染的主體和資產。不要發布早期的草稿。

### 部署

部署技能使用輕型 rsync 串流—沒有`npm pack`，沒有`npm i -g`：

- [ ] 使用與目標相符的部署技能：
  - `/deploy-vps-local-cc` —本地VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` —兩者
- [ ] 部署前確認`dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] 建置必須在`node_modules`真實的地方運作（主要結帳或`npm ci`'d 工作樹— NOT符號連結工作樹）
- [ ] 冒煙測試部署實例：
  - 打開`/dashboard/health` →檢查版本字串是否與release匹配
  - 針對已知提供者執行`/v1/chat/completions`請求
  - 驗證`/api/monitoring/health`返回`CLOSED`斷路器
  - 確認MCP傳輸回應（`/mcp` HTTP、 `/mcp-sse` SSE）

### 發布後

- [ ] 在開啟將`main`返回下一個發布分支的PR之前，執行PR將面臨的目錄規則。在PR自己的分支上運行它（在發布分支上列印`SKIP`），將`BASE_SHA`設定為發布分支的尖端： `node scripts/i18n/check-key-completeness.mjs --mode=pr`，然後再次使用`--catalog=cli`。打開PR準備審閱，不是草稿
- [ ] 運行`/capture-release-evidences-cc` （Claude Code技能）
  - 捕捉WebP screenshots/recordings的新功能
  - 附加到發行說明/部落格文章
- [ ] 更新GitHub討論/ Discord並發佈公告
- [ ] 打開下一個版本的里程碑
- [ ] 如果重要：固定討論或在`news.json`中發布應用程式內橫幅

### 雷達公開發射門

Radar 公告是有意與`active: false`共同承諾的。激活是在以下每一項都得到證實後進行的單獨更改：

- [ ] 所有堆疊的雷達PRs均已合併，釋放尖端CI為綠色
- [ ] 部署並確認雷達螢幕預設可見，且來源同步保持空閒狀態，直到選擇加入
- [ ] 在指定的 Radar 主機上煙霧`GET /planos`、 `/termos`、 `/privacidade`和`/reembolso`
- [ ] 私人服務中的記錄運營商identity/contact/address和所有者批准的法律審查
- [ ] 僅在測試模式下練習 Stripe Checkout 和簽署的 Webhook
- [ ] 使用經批准的sender/domain執行一封加密交易電子郵件傳送
- [ ] 證明備份復原和一項受監督、預算上限的研究運行
- [ ] 在接受捐贈證據之前批准BRL/PIX審查政策
- [ ] 僅在前面的門之後才啟用公共結帳，然後啟動新的`news.json` ID
- [ ] 驗證主頁橫幅使用本地化副本，並且在舊的ID關閉後，新的ID會重新出現

## 嵌入式服務煙霧測試 (v3.8.4+)

在發布任何包含嵌入式服務變更的版本之前，請驗證：

### 全新資料庫啟動（捕捉遷移衝突 — 於 v3.8.4 緊急修正後新增）

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — 等待 10 秒以完成啟動
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` 回傳 `"9router"`（不是 404，也不是 500）。確認遷移 `071_services.sql` 已套用，且資料列已植入。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 回傳 3 個資料列。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 回傳 2 個資料列（驗證 `070_webhooks_kind_metadata.sql` 已套用）。
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` 通過 — 防止未來發生衝突。

### 9Router

- [ ] `POST /api/services/9router/install` 在 2 分鐘內回傳 200，且包含 `installedVersion`
- [ ] `POST /api/services/9router/start` 在 30 秒內回傳 200，且 `state: "running"`
- [ ] `GET /api/services/9router/status` 回報 `health: "healthy"`
- [ ] 使用 `"model": "9router/auto/..."` 呼叫 `POST /v1/chat/completions` 時回傳 200（透過 9Router 進行端對端路由）
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` 在代理內呈現 9Router 原生 UI（不是直接使用 `127.0.0.1:port` 的 iframe）
- [ ] `POST /api/services/9router/rotate-key` 回傳 `{ keyRotated: true }`，且服務能正常重新啟動
- [ ] `POST /api/services/9router/stop` 回傳 200，且 `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` 回傳 SSE 串流，其中包含帶有近期日誌行的 `snapshot` 事件
- [ ] 在 PATH 中沒有 `npm` 的環境中安裝時，回傳 500，並附上友善的錯誤訊息（不含堆疊追蹤）

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 在 2 分鐘內回傳 200
- [ ] `POST /api/services/cliproxy/start` 在 30 秒內回傳 200，且 `state: "running"`
- [ ] `GET /api/services/cliproxy/status` 回報 `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` 回傳 200，且 `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` 回傳 SSE 串流

### 安全性迴歸測試

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` 回傳 `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` 回傳 `403 LOCAL_ONLY`
- [ ] `/api/services/*` 的錯誤回應不包含 `err.stack` 或絕對檔案路徑

## v3.8.0 +檢查

在發布任何 v3.8.x 版本之前，請先驗證以下附加項目：

- [ ] `omniroute --tray`在macOS上啟動（systray2 安裝到`~/.omniroute/runtime/`中）
- [ ] `omniroute --tray`在Linux上啟動（需要DISPLAY；如果未設置，則出現正常錯誤）
- [ ] `omniroute --tray`在Windows上啟動（PowerShell NotifyIcon，沒有額外的二進位檔案）
- [ ] `omniroute config tray enable`建立自動啟動條目；停用將其刪除
- [ ] `npm install -g omniroute@<this-version>`運行 postinstall，無需致命退出
- [ ] 更新路徑保留可選的依賴項： `omniroute update --apply`和自動更新程式運行`npm install -g … --include=optional`以便`optionalDependencies` （better-sqlite3、 keytar 和 llmlingua SLM堆疊： `@atjsh/llmlingua-2@3.0.0`、 `@huggingface/transformers`、 `js-tiktoken`）在更新中倖存下來。 ultra `modelPath` SLM層也需要tinybert 模型，首次使用時會自動下載到`${DATA_DIR}/models/llmlingua`。然後，Postinstall (`scripts/build/colocateOptionals.mjs`) 將SLM可選閉包共同定位到`dist/node_modules`中，以便工作程序解析SINGLE `@huggingface/transformers` ^4.3.2 實例— SLM追蹤僅捆綁轉換器，而不是動態導入的選項，因此如果沒有這個，工作程序將針對根的轉換器加載llmlingua-2，並且默默地失敗打開。
- [ ] `omniroute status`不能與`.env`一起使用（CLI令牌路徑，僅環回）
- [ ] `curl http://localhost:20128/api/shutdown`回傳 401（始終受保護的路由）
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse`返回 401（環回防護）
- [ ] SQLite運行時在第一次運行時解析為`bundled` （捆綁的二進位對平台有效）
- [ ] 當`node_modules/better-sqlite3`被刪除時，SQLite運行時回退到`runtime`
- [ ] 智慧型MCP濾波器壓縮真實`playwright-mcp browser_snapshot`輸出（≥減少 50%）
- [ ] 所有 10 個`skills/omniroute*/SKILL.md`檔案均可透過原始GitHub URL公開取得
- [ ] 入職嚮導顯示全新設定的「工作原理」層級瀏覽步驟
- [ ] 首頁儀表板層覆蓋小工具顯示configured/active計數

---

## 3.9.0 LTS cut（3.8.58排練）

v3.8.59 之後的下一個版本是 3.9.0，它的尖端變成了兩個長期存在的分支： `stable/v3` （v3 LTS行， npm `latest`）和`develop` （v4，升至 4.0.0， npm `nightly`）。 branch/channel模型、轉送埠和標籤位於[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md)中；該計畫屬於[ROADMAP](../../ROADMAP.md) （第 3 階段）。剪切運行一次；3.8.58 在 fork 上進行端對端排練，3.8.59 以[GO/NO-GO檢查表](./LTS_GO_NO_GO.md)結束。

### 試運行（唯讀，隨時安全）

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs`不執行任何操作：它讀取 git 和`gh`並列印整個序列—前提條件（來源解析，來源儲存庫具有完整歷史記錄—淺克隆無法推送`stable/v3`，接收方拒絕第一個嫁接父級的包，因此從完整克隆或`git fetch --unshallow origin`中剪切第一個—先前標籤存在， `package.json`是目標版本， `release-freeze`問題已打開，現有發布分支上沒有打開`Release branch not green`問題—不存在的分支存在報告`?`未知，從不綠色—全方位隊列登陸發布PRs （G11： `config/merge-queue/config.json`有效，其`bases`管理髮布分支， `mode` `live`，其`develop`存在）， `release/*`規則集仍然阻止刪除`stable/v3`強制`if:` true（並且由儲存庫變數保持閘控或固定到儲存庫）規範儲存庫）、預期的 dist 標籤（`latest` → 3.9.0、 `next`和`nightly`為空）和回滾。退出`0` = `RESULT: READY`、 `1` =阻塞前提條件失敗 (`✗`)、 `2` =使用錯誤。 `--advisory <id,...>`將檢查降級為警告（`!`）而不隱藏它。

在 3.9.0 版本凍結仍處於開啟狀態時執行真實剪切的試運行—分支是在標籤之後、階段 12c 解除凍結之前創建的。

### 3.8.58 排練（僅限 fork）

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

開發碰撞提交是使用 git 管道構建的（不觸及任何工作樹），並碰撞與循環開放提交相同的五個文件： `package.json`、 `open-sse/package.json`、 `electron/package.json`、 `package-lock.json`和`docs/openapi.yaml`。之後，在第一個PR之前， `[4.0.0]` CHANGELOG部分及其 i18n 鏡像在`develop`上開啟。該腳本永遠不會更改 npm dist-tags —在臨時包上排練這些內容。

### PR預覽神器（建置一次，提升相同位元組）

`.github/workflows/preview-artifact.yml`從PR頭建構一個生產 tarball 並驗證確切的建置（#8084 slice (a)）。僅限同一儲存庫PRs ；沒有任何內容被發布。

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

運行操作`npm ci`、 `npm run build:cli-api`、 `npm run build:release`、 `npm run check:pack-artifact`，打包 tarball，運行`npm run check:pack-boot` （假秘密，臨時數據目錄），重新打包並失敗，除非摘要相同，然後記錄`artifact-identity.json` （頭SHA，基礎SHA，鎖定文件哈希，平台，arch，綁定ABI，捆綁— `scripts/release/artifact-identity.mjs`，構建策略推廣預覽意味著安裝該 tarball：永遠不要從來源重建。

### 剪切（3.9.0， GO之後）

1. GO記錄在[LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)。
2. `npm run release:dry-run-lts-cut -- --from v3.9.0`印出`RESULT: READY`。
3. 使用空運行列印—命令手動在`origin`上建立分支，腳本拒絕推送到`origin`。若要重複使用經過審查的開發提交，請先針對您的 fork 在 3.9.0 提示上執行`--execute`演練；它列印SHAs，並且可以推送相同的提交：

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. 在第一個PR登陸之前保護`stable/v3`和`develop` （規則集+合併佇列）。
5. 休眠工作流程會根據分支存在而開啟： `forward-port.yml` （推送到`stable/v3`）、 `validate-stable-pr.yml` （PRs到`stable/v3`）和`nightly-v4-build.yml` （建構`develop`）。在上線之前，設定`secrets.FORWARD_PORT_TOKEN`儲存庫機密（以便CI在轉發連接埠PRs上運行）；每晚發布將保持關閉狀態，直到所有者將儲存庫變數`vars.NIGHTLY_PUBLISH`設定為`true`並且 npm Trusted Publishing 接受`nightly-v4-build.yml`。通道解析度為`scripts/release/dist-tag.mjs`，與`npm-publish.yml`使用的解析器相同。
6. 驗證頻道： `npm view omniroute dist-tags --json`顯示`latest` = 3.9.0，且在 v4 發布之前沒有`next` / `nightly`。
7. 如果需要，回滾： `git push origin --delete refs/heads/stable/v3 refs/heads/develop`和`npm dist-tag add omniroute@3.8.59 latest`。

---

## 回滾

如果發布版本出現嚴重問題：

1. `gh release edit vX.Y.Z --prerelease`（標記為非最新版本）
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z`（僅限尚未被使用者採用時）
3. 或者：在 `release/vX.Y.0` 上進行緊急修復 → 發布修補版本 `vX.Y.(Z+1)`
4. 立即在 GitHub Discussions 和 Discord 中通知

## 強制規則

- 絕不直接提交至 `main`
- 絕不對 `main` 或 `release/*` 分支使用 `git push --force`
- 絕不略過 Husky hooks（`--no-verify`）
- 絕不提交機密資訊、憑證或 `.env` 檔案
- 覆蓋率必須維持在 ≥60/60/60/60（陳述式/程式碼行/函式/分支）
- 變更 `src/`、`open-sse/`、`electron/` 或 `bin/` 中的正式環境程式碼時，務必新增或更新測試

## 自動同步檢查

建立 PR 前，請先在本機執行文件同步防護檢查：

```bash
npm run check:docs-sync
```

CI 也會在 `.github/workflows/ci.yml` 中執行此檢查（lint 工作）。
