# Release Checklist (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> 简化的发布流程，利用Claude代码技能实现自动化。
>
> **在版本之间保持queue/branch绿色：**请参阅[RELEASE_GREEN.md](./RELEASE_GREEN.md) （`/green-prs`系列+ `npm run check:release-green` + `/babysit` +每晚）。定期运行—特别是**前**此清单—使发布PR开始绿色。

## 概要

```bash
# 1. 提升版本并生成 CHANGELOG（技能）
/version-bump-cc patch    # 或 minor/major

# 2. 在本地运行质量门禁
npm run check              # lint + 测试
npm run test:coverage      # 完整覆盖率门禁（60/60/60/60）

# 3. 构建并进行冒烟测试
npm run build
npm run test:e2e           # 可选，但建议运行

# 4. 生成发布（技能）
/generate-release-cc

# 5. 部署（技能）
/deploy-vps-both-cc        # 或 akamai-cc / local-cc

# 6. 捕获发布证据（技能）
/capture-release-evidences-cc
```

## npm Trusted Publishing（自 v3.8.51 起默认） —根据请求上演，直接作为后备

`npm-publish.yml`发布通过**npm 可信发布 (OIDC)**默认情况下： `stage-npm`作业（github 托管）将GitHub的 id-token 交换为运行—短期 npm 凭证，存储库机密中没有长期存在的 npm 令牌，没有 2FA 提示，附有出处。这就是绕过 npm 制裁，因为跳过 2FA 的代币正在被淘汰；它恢复了项目在 v3.8.48 之前的全自动流程，同时保持WS1.3 保证（泄漏的令牌无法单独发布—没有令牌）。

**一次性设置（所有者）：** npmjs.com →包`omniroute` →设置→ _Trusted Publisher_ → GitHub：所有者`diegosouzapw`、存储库`OmniRoute`、工作流程`npm-publish.yml` （环境：无）。在此之前，自动步骤将失败并显示`ENEEDAUTH`：使用`publish_mode=staged` （如下）或`direct`重新调度。

**每个标签之前都需要：**在最终提交时将`npm-publish.yml`与`dry_run=true`分派。它以发布的方式构建、打包、启动和安装 tarball，无需发布；运行摘要记录SHA-256。

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **绿色的**意味着`publish`和`validate-npm-install`每条腿都成功了，并且发布工作被跳过。
- **红色的**意味着没有标签：修复发布分支并排练新的头部。
- 当交付的文件自排练后发生更改或超过 24 小时时，请再次排练： `npm install`在运行当天解析依赖关系范围。
- 该标签出现在`main`的提交上。运行`git fetch origin main`。如果`git diff --name-only <rehearsed commit> origin/main`列出了附带的文件，也请演练`main` (`--ref main`)。

### 分阶段发布（根据要求— `publish_mode=staged`）

npm-publish 工作流程不再直接发布：它启动打包的 tarball (`check:pack-boot`)，然后运行`npm stage publish` —确切的字节停放在注册表中，**无法安装**直到业主同意为止。人类 2FA 门移至AFTER证明，而不是之前。

**工作流程变绿后的所有者流程：**

1. `npm stage list omniroute` —查找阶段 ID（也打印在工作流程摘要中）。
2. 验证暂存字节（推荐）： `npm stage download <id>`，然后将下载的 tarball 安装到临时前缀中并启动它（`npm run check:pack-boot`在CI中自动执行相同的包→ install →启动判决）。
3. `npm stage approve <id>` — 2FA 提示IS发布。 `npm stage reject <id>`丢弃。
4. 发布后网络：发布后验证程序（v3.8.49 计划的WS1.4）将公共注册表中的发布版本安装在干净的容器中并启动它。

**紧急后备：** `workflow_dispatch`和`publish_mode=direct`恢复遗留的即时`npm publish` （仅当 staging 本身行为不当时使用；记录原因）。

**一次性强化（所有者，npmjs.com）：**将`omniroute`的受信任发布者配置为仅阶段模式，以便泄漏的长期令牌无法直接从— CI只能阶段的任何地方`npm publish` ；仅所有者的 2FA 版本。

**破碎的神器剧本（不变）：** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"`作为默认反射（分钟，可逆）； `npm unpublish`只在72h/no-dependents窗口内，从不作为第一步。 Docker：永远不要重写版本标记—回滚将`latest`重新指向最后一个好的摘要。

**Docker Hub `latest` （每个稳定的SemVer发布都需要）：** `docker-publish`工作流程必须标记**两个都**`X.Y.Z`和，当`should-promote-latest.sh`同意时，这是最高稳定的SemVer， `:latest`与**相同的摘要**。作业完成后：Hub `latest`摘要等于新的SemVer摘要，并且`last_updated`已移动。当发行说明谈论仅存在于 git 上的修复时，不要将`:latest`保留在较旧的版本上。使用`:latest`编写快速入门； GitOps应该继续固定`X.Y.Z`。参见[Docker发布渠道](../guides/DOCKER_GUIDE.md#release-channels)和#10317。

**Docker Hub组织存储库（`cheaperinference/omniroute`）：** Docker Hub 无法在命名空间之间移动存储库，因此`diegosouzapw/omniroute`保留其拉取历史记录和每个版本，并且`docker-publish`的`mirror-org-dockerhub`作业将每个发布版本（以及升级时的`:latest` ）从`ghcr.io/cheaper-inference/omniroute`到组织存储库。它需要`DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`秘密；如果没有它们，作业将保持绿色，并显示“Docker Hub org 镜像已跳过”警告，并且其他注册表正常发布。要稍后在那里发布发布版本，请运行**操作→将Docker映像镜像到Docker Hub org →运行工作流程**使用`version=X.Y.Z` （和`promote_latest`为最高稳定版本）：它复制现有映像，无需重建。该存储库的Docker中心概述是手动设置的：编辑它的API拒绝组织访问令牌。粘贴`deploy/dockerhub/README.md`的内容，与发布工作流发送到`diegosouzapw/omniroute`文件相同。

相同的工作流程还将每个版本复制到旧版GHCR包`ghcr.io/diegosouzapw/omniroute`直到 2027 年 6 月 30 日，因此安装仍然固定在它不断更新；其索引带有“移至`ghcr.io/cheaper-inference/omniroute`”的描述。它需要`GHCR_LEGACY_TOKEN`秘密（ `diegosouzapw`和`write:packages`的经典个人访问令牌）；如果没有它，该作业将跳过并显示“Legacy GHCR ”警告。

### 冻结版本的候选图像

一旦发布分支不再是默认分支，`docker-publish`就会跳过推送到该发布分支。打标签之前，手动运行**Docker候选图像**将`ref`设置为冻结发布分支或完整提交SHA。该工作流程构建图像、冒烟测试登录和密钥，并且默认情况下将图像保留为 3 天的运行工件而不发布它。

### DigitalOcean市场图像

一旦工作流程到达默认分支， [DigitalOcean Marketplace 镜像工作流程](../../.github/workflows/digitalocean-marketplace.yml)就可以成功执行**发布到Docker Hub**运行以获得稳定的标签。仅当未设置或`off`时，存储库变量`DO_MARKETPLACE_AUTO`默认为手动调度。使用`build`进行快照，使用HTTPS冒烟测试或`submit`发送测试快照以供审核。自动运行跳过具有现有快照的版本。

手动调度发布版本以进行重建。默认的`submit=false`构建和冒烟测试； `submit=true`也提交。两个触发器都需要发布标签和`cheaperinference/omniroute:latest`的匹配摘要。请参阅[图像套件](../../deploy/digitalocean/README.md)以了解凭据和列表验证。

## 热修复快速通道（标签 `hotfix`）

带有 `hotfix` 标签的 PR 会跳过繁重的 CI 矩阵（9 分片 E2E、覆盖率棘轮、
质量门禁、扩展质量检查），并保留快速且高信号的门禁：构建、
单元测试分片、集成测试、vitest、lint/类型检查、文档同步、`check:pack-artifact`
以及 tarball 启动冒烟测试（`check:pack-boot`）。目标：在 ≤15 分钟内通过，而不是约 33 分钟。

**准入策略——必须同时满足以下四项（参考 Chromium/VS Code/Node 紧急通道）：**

1. **严重程度**：生产环境已中断——已发布的制品在启动时崩溃 /
   安全修复 / 此版本的所有用户均受影响。“重要”不等于“中断”。
2. **权限**：只有仓库所有者可以添加 `hotfix` 标签。该标签本身即表示
   批准——绝不可在活动 PR 上自行使用。
3. **证据**：PR 正文须链接到上一次繁重套件完全通过的运行记录（即被跳过的
   作业原本会重新验证的套件），以及针对该修复先失败后通过的测试。
4. **范围**：仅限 cherry-pick——只包含最小修复，不得重构，不得夹带其他更改。

被跳过的覆盖率/棘轮检查范围会由发布分支上的下一次完整运行重新验证
（持续保持发布分支为绿色）——该通道只跳过等待，绝不跳过验证。
仅测试的差异（所有文件均位于 `tests/` 下，且均不位于 `tests/e2e/` 下）会自动跳过 E2E
矩阵，无需任何标签。

## 详细清单

### 预发布

- [ ] 所有针对此版本的PRs都合并到`release/vX.Y.0`
- [ ] 此版本的所有开放Linear/issue项目均已关闭或推送到下一个里程碑
- [ ] `release/vX.Y.0`分支上的CI绿色
- [ ] 代码中没有`TODO(release)`标记： `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os`基础镜像是最新的（当前是`cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`）

### 版本和变更日志

- [ ] 运行`/version-bump-cc <patch|minor|major>` （Claude Code技能）
  - 凸块`package.json`, `electron/package.json`
  - 从最后一个标签以来的 git 提交重新生成`CHANGELOG.md`
  - 更新README.md徽章
- [ ] 如果需要，手动审查CHANGELOG.md并清理提交消息
- [ ] 确保`CHANGELOG.md`中最新的 semver 部分等于`package.json`版本
- [ ] 将`## [Unreleased]`保留为后续工作的第一个变更日志部分
- [ ] 更新`docs/openapi.yaml` → `info.version`必须等于`package.json`版本

### 代码质量

- [ ] `npm run lint` — 0 个错误（警告是预先存在的）
- [ ] `npm run typecheck:core` —干净
- [ ] `npm run typecheck:noimplicit:core` —干净（严格）
- [ ] `npm run check:cycles:ratchet` —在冻结的`metrics.cycles`上限内（裸`check:cycles`在任何周期上退出 1， #15281）
- [ ] `npm run check:any-budget:t11` —在预算范围内
- [ ] `npm run check:route-validation:t06` —干净
- [ ] `npm run check:node-runtime` —支持的运行时底线满足（`>=22.22.2 <23`、 `>=24.0.0 <27`、 `src/shared/utils/nodeRuntimeSupport.ts`中的`SUPPORTED_NODE_RANGE` ；与`package.json` `engines`对齐）

### 测试

- [ ] `npm run test:unit` —通行证
- [ ] `npm run test:vitest` — pass（MCP服务器， autoCombo，缓存）
- [ ] `npm run test:coverage` —门60/60/60/60满足 (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass（如果更改请触摸DB / 处理程序）
- [ ] `npm run test:combo:matrix` — pass（组合策略矩阵：确定性地证明所有22个公共路由策略的选择决策；在接触组合路由、策略解析或后备逻辑时运行）
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** （门控真实上游烟雾；从VPS `root@192.168.0.15`获取只读DB快照；命中真实提供者，花费积分；从不在CI中运行；没有门就干净地跳过）
- [ ] `npm run test:combo:live:vps` —**optional/manual** （Phase-3 VPS live Smoke：通过普通 Node ESM针对实时`.15`服务器的 7 个HTTP场景；需要`ssh root@192.168.0.15`； creates/deletes仅`__live_test__*`组合；命中真正的提供者；从不在CI中运行）
- [ ] `npm run test:e2e` —通行证（UI更改）
- [ ] `npm run test:protocols:e2e` —通行证（MCP/A2A更改）
- [ ] `npm run test:ecosystem` —通行证

### 挂钩（哈士奇验证）

Husky hooks 存在于`.husky/`中并在 git 操作上自动运行。

- **预提交：** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **预推：**快速确定性门— `npm run check:any-budget:t11 && npm run check:tracked-artifacts` （于 2026 年 6 月 13 日激活）。有意排除`test:unit` （慢；由CI `test-unit`作业覆盖）。
  - 在推送发布分支之前手动运行`npm run test:unit`。

如果挂钩失败：修复根本问题，不要使用`--no-verify`绕过。

### 常规提交

所有与发布相关的提交都必须遵循`type(scope): subject`格式。

**有效类型：** `feat`、 `fix`、 `refactor`、 `docs`、 `test`、 `chore`、 `perf`、 `style`、 `ci`

**有效范围：** `db`、 `sse`、 `oauth`、 `dashboard`、 `api`、 `cli`、 `docker`、 `ci`、 `mcp`、 `a2a`、 `memory`、 `skills`、 `cloud-agent`、 `guardrails`、 `compression`、 `auto-combo`、 `resilience`、 `providers`、 `executors`、 `translator`、 `domain`、 `authz`

重大更改：在范围后添加`BREAKING CHANGE:`页脚或`!` （例如`feat(api)!: drop /v0`）。

### 文档

- [ ] `npm run check:docs-sync`通过（通过预提交自动运行）
- [ ] `npm run check:docs-all`通过。其咨询`check:deprecated-versions`标记明确归因于OmniRoute （3.6.x 及更早版本）并忽略日期。
- [ ] `npm run check:env-doc-sync`退出 0 —代码↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env 合约完好无损
- [ ] `npm run check:doc-links`退出 0 —重组后没有损坏的内部 Markdown 引用
- [ ] `docs/architecture/ARCHITECTURE.md`审查了storage/runtime漂移
- [ ] `docs/guides/TROUBLESHOOTING.md`审查了环境变量和操作漂移
- [ ] 如果`.env.example`更改： `docs/reference/ENVIRONMENT.md`更新
- [ ] 如果新功能有UI: `docs/guides/USER_GUIDE.md`提到它
- [ ] 如果新功能有API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`已更新
- [ ] 如果新功能是模块：存在专用`docs/<MODULE>.md`
- [ ] 如果发生重大更改： `docs/guides/TROUBLESHOOTING.md`有迁移说明

### 国际化

- [ ] `npm run i18n:check`退出 0 —翻译状态 (`.i18n-state.json`) 与源文档同步（严格模式下没有漂移源；警告模式建议对于最后一刻的文档修饰是可以接受的，但在标记之前应该为 0）
- [ ] `npm run i18n:check-ui-coverage`在每个UI区域设置等于或高于 80% 覆盖下限时退出 0 —
- [ ] `npm run i18n:sync-ui:dry`在所有 66 个目标语言环境中报告 0 个缺失键（除`en`源之外的每个语言环境）
- [ ] 如果源英文文档发生更改，请在标记之前运行`npm run i18n:run` （需要`.env`中的`OMNIROUTE_TRANSLATION_API_KEY` ）
- [ ] 如果翻译贡献较小，可以推迟到下一个版本（在CHANGELOG中跟踪）

### 数据库迁移

- [ ] 如果`src/lib/db/migrations/`有新文件：
  - [ ] 每个迁移都是幂等的（`CREATE TABLE IF NOT EXISTS`等）
  - [ ] 包含在事务中的迁移
  - [ ] 编号正确（顺序无间隙）
- [ ] 全新安装测试：删除`~/.omniroute/omniroute.db`并运行`npm run dev`
- [ ] 对现有安装进行测试：备份DB、运行迁移、验证架构
- [ ] 如果迁移重写表，则正确处理WAL文件（`-wal`、 `-shm`）

### 提供者目录（Zod 验证）

- [ ] `src/shared/constants/providers.ts` Zod架构在加载时有效
  - [ ] 所有提供者都有必填字段（`id`、 `label`、 `kind`等）
  - [ ] `freeNote`为新的免费提供者提供
  - [ ] OAuth提供者已在`src/lib/oauth/constants/oauth.ts`中注册了`oauthConfig`
- [ ] 如果添加了新的提供者： `open-sse/executors/`中对应的执行者
- [ ] 如果非 OpenAI 格式： `open-sse/translator/`中的转换器
- [ ] 在`open-sse/config/providerRegistry.ts`注册的型号
- [ ] `tests/unit/`中的单元测试涵盖提供者分类和路由

### 桌面（Electron）

如果`electron/`改变：

- [ ] `npm run electron:smoke:packaged`通行证
- [ ] 至少针对`:win`、 `:mac`、 `:linux`之一进行测试的构建
- [ ] 代码签名证书未过期（如果签名）
- [ ] `electron/package.json`版本与 root `package.json`匹配
- [ ] 如果发布到`stable`则自动更新通道指针

### 构建布局

存储库使用三个不同的输出目录—永远不会混淆它们：

| 目录      | 目的                                       | 被跟踪？   |
| --------- | ------------------------------------------ | ---------- |
| `src/`    | 申请来源（TypeScript / TSX）               | 是的       |
| `.build/` | 构建中间体— `next build`输出 (`distDir`)   | 否（忽略） |
| `dist/`   | 由`assembleStandalone`组装的可交付 npm 包— | 否（忽略） |

> **操作员注意事项：**远程VPS映像目录仍为`/usr/lib/node_modules/omniroute/app/`。只有**回购协议内**构建输出已移动（`app/` → `dist/`）。部署技能 rsync `dist/`内容到远程`app/` dir —中，无需更改VPS路径。

**单一构建流程：**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT运行`npm run build`，然后运行一个单独的`npm run build:cli`来部署—使用`npm run build:release`，它在一个命令中执行干净的重建+哨兵。

### 工件验证

- [ ] `npm run build:release`成功， `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact`清洁—无`app.__qa_backup`、 `scripts/scratch`、 `package-lock.json`或其他局部残留物
- [ ] `dist/server.js`构建后存在
- [ ] 可选的本地打包运行时烟雾： `npm run dev:candidate -- build`在隔离的`DATA_DIR`上启动打包的 tarball 后的`npm run dev:candidate -- validate`并检查`/api/health` + `/v1/models` （请参阅[贡献黄金路径](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop)）

<a id="tagging--release"></a>

### 标记和发布

- [ ] 在合并发布PR之前：**Docker安装验证**成功了。关闭PR会取消仍在排队或正在进行的运行
- [ ] 标签之前： `npm-publish.yml`排练 (`dry_run=true`) 为绿色，用于提交标签（[详细信息](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback)）
- [ ] 在PR版本的头部， `Lint`、 `Build`和`Unit Tests`作业以`success`结尾。跳过时`Gate / CI`也通过
- [ ] 合并后，运行`git fetch origin main`并比较文件： `git diff --name-only <release PR head> origin/main`。没有输出意味着`main`与PR具有相同的文件。在标记之前，等待`main`运行的每个作业，因为有些作业只在那里运行，例如`Ecosystem E2E`和`Electron Package Smoke`。例外情况是`Unit Tests`，它已经传递了PR，以及需要它们的作业： `Coverage`、 `SonarQube`、 `Gate / CI`和`CI Dashboard`。跑步结束时阅读这些内容。红色作业会停止标签，直到有人读取它。任何输出都意味着等待整个运行。不管怎样，上面的 npm 演练和Docker安装仍然是必需的
- [ ] 运行`/generate-release-cc` （Claude Code技能）：
  - 创建标签`vX.Y.Z`
  - 推送标签和分支
  - 打开GitHub Release 并包含变更日志正文
  - 附加Electron安装程序（如果已构建）

发布统计信息来自标签的`CHANGELOG.md`，因此在标记之前检查其总数。在上次和解之前起草的正文可能还有其他罪名。将两个文件一起渲染**标记后**，如果渲染失败则停止。完整的账本可以超过GitHub的 125,000 个字符的正文限制，因此它会放入附件中，正文会保留带有标记统计信息的策划草稿。

- [ ] 或者手动：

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

第三个参数是策划的 Markdown 草稿：升级说明、亮点和制作人员名单。如果没有它，正文只有标记的统计信息和指向附件的指针。

使用新的输出目录。草稿必须包含一个`Release by the numbers`部分以及两个贡献者行。如果存在其相邻的`Entries by type`标签，则其后面必须跟着其表。渲染器用标记版本替换生成的表格并保留周围的高亮部分；它从不读取工作树变更日志或重新计算贡献者总数。在发布或更新GitHub版本之前检查渲染的主体和资产。不要发布早期的草稿。

### 部署

部署技能使用轻型 rsync 流—没有`npm pack`，没有`npm i -g`：

- [ ] 使用与目标匹配的部署技能：
  - `/deploy-vps-local-cc` —本地VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` —两者
- [ ] 部署前确认`dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] 构建必须在`node_modules`真实的地方运行（主要结帐或`npm ci`'d 工作树— NOT符号链接工作树）
- [ ] 冒烟测试部署实例：
  - 打开`/dashboard/health` →检查版本字符串是否与release匹配
  - 针对已知提供者运行`/v1/chat/completions`请求
  - 验证`/api/monitoring/health`返回`CLOSED`断路器
  - 确认MCP传输响应（`/mcp` HTTP、 `/mcp-sse` SSE）

### 发布后

- [ ] 在打开将`main`返回到下一个发布分支的PR之前，运行PR将面临的目录规则。在PR自己的分支上运行它（在发布分支上打印`SKIP`），将`BASE_SHA`设置为发布分支的尖端： `node scripts/i18n/check-key-completeness.mjs --mode=pr`，然后再次使用`--catalog=cli`。打开PR准备审阅，不是草稿
- [ ] 运行`/capture-release-evidences-cc` （Claude Code技能）
  - 捕获WebP screenshots/recordings的新功能
  - 附加到发行说明/博客文章
- [ ] 更新GitHub讨论/ Discord并发布公告
- [ ] 打开下一个版本的里程碑
- [ ] 如果重要：固定讨论或在`news.json`中发布应用内横幅

### 雷达公开发射门

Radar 公告是有意与`active: false`共同承诺的。激活是在以下每一项都得到证实后进行的单独更改：

- [ ] 所有堆叠的雷达PRs均已合并，释放尖端CI为绿色
- [ ] 部署并确认雷达屏幕默认可见，并且源同步保持空闲状态，直到选择加入
- [ ] 在指定的 Radar 主机上烟雾`GET /planos`、 `/termos`、 `/privacidade`和`/reembolso`
- [ ] 私人服务中的记录运营商identity/contact/address和所有者批准的法律审查
- [ ] 仅在测试模式下练习 Stripe Checkout 和签名的 Webhook
- [ ] 使用经批准的sender/domain执行一封加密交易电子邮件传送
- [ ] 证明备份恢复和一项受监督、预算上限的研究运行
- [ ] 在接受捐赠证据之前批准BRL/PIX审查政策
- [ ] 仅在前面的门之后才启用公共结帐，然后激活新的`news.json` ID
- [ ] 验证主页横幅使用本地化副本，并且在旧的ID被关闭后，新的ID会重新出现

## 嵌入式服务冒烟测试 (v3.8.4+)

在发布任何包含嵌入式服务变更的版本之前，请验证：

### 全新数据库启动（用于发现迁移冲突 — 在 v3.8.4 热修复后添加）

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — 等待 10 秒以完成启动
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` 返回 `"9router"`（不能是 404，也不能是 500）。确认迁移 `071_services.sql` 已应用且初始行已写入。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 返回 3 行。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 返回 2 行（验证 `070_webhooks_kind_metadata.sql` 已应用）。
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` 通过 — 防止未来出现冲突。

### 9Router

- [ ] `POST /api/services/9router/install` 在 2 分钟内返回 200，并包含 `installedVersion`
- [ ] `POST /api/services/9router/start` 在 30 秒内返回 200 和 `state: "running"`
- [ ] `GET /api/services/9router/status` 报告 `health: "healthy"`
- [ ] 使用 `"model": "9router/auto/..."` 调用 `POST /v1/chat/completions` 返回 200（通过 9Router 进行端到端路由）
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` 在代理内呈现 9Router 原生 UI（不使用直接指向 `127.0.0.1:port` 的 iframe）
- [ ] `POST /api/services/9router/rotate-key` 返回 `{ keyRotated: true }`，且服务干净重启
- [ ] `POST /api/services/9router/stop` 返回 200 和 `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` 返回 SSE 流，其中包含带有近期日志行的 `snapshot` 事件
- [ ] 在 PATH 中没有 `npm` 的环境里安装时，返回 500 和友好的错误消息（不包含堆栈跟踪）

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 在 2 分钟内返回 200
- [ ] `POST /api/services/cliproxy/start` 在 30 秒内返回 200 和 `state: "running"`
- [ ] `GET /api/services/cliproxy/status` 报告 `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` 返回 200 和 `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` 返回 SSE 流

### 安全性回归测试

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` 返回 `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` 返回 `403 LOCAL_ONLY`
- [ ] 来自 `/api/services/*` 的错误响应不包含 `err.stack` 或绝对文件路径

## v3.8.0 +检查

在发布任何 v3.8.x 版本之前，请验证以下附加项目：

- [ ] `omniroute --tray`在macOS上启动（systray2 安装到`~/.omniroute/runtime/`中）
- [ ] `omniroute --tray`在Linux上启动（需要DISPLAY；如果未设置，则出现正常错误）
- [ ] `omniroute --tray`在Windows上启动（PowerShell NotifyIcon，没有额外的二进制文件）
- [ ] `omniroute config tray enable`创建自动启动条目；禁用将其删除
- [ ] `npm install -g omniroute@<this-version>`运行 postinstall，无需致命退出
- [ ] 更新路径保留可选的依赖项： `omniroute update --apply`和自动更新程序运行`npm install -g … --include=optional`以便`optionalDependencies` （better-sqlite3、 keytar 和 llmlingua SLM堆栈： `@atjsh/llmlingua-2@3.0.0`、 `@huggingface/transformers`、 `js-tiktoken`）在更新中幸存。 ultra `modelPath` SLM层还需要tinybert 模型，首次使用时会自动下载到`${DATA_DIR}/models/llmlingua`。然后，Postinstall (`scripts/build/colocateOptionals.mjs`) 将SLM可选闭包共同定位到`dist/node_modules`中，以便工作程序解析SINGLE `@huggingface/transformers` ^4.3.2 实例—独立跟踪仅捆绑转换器，而不是动态导入的选项，因此如果没有这个，工作程序将针对根的转换器加载llmlingua-2，并且SLM层将默默地失败打开。
- [ ] `omniroute status`不能与`.env`一起使用（CLI令牌路径，仅环回）
- [ ] `curl http://localhost:20128/api/shutdown`返回 401（始终受保护的路由）
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse`返回 401（环回防护）
- [ ] SQLite运行时在第一次运行时解析为`bundled` （捆绑的二进制文件对平台有效）
- [ ] 当`node_modules/better-sqlite3`被删除时，SQLite运行时回退到`runtime`
- [ ] 智能MCP过滤器压缩真实`playwright-mcp browser_snapshot`输出（≥减少 50%）
- [ ] 所有 10 个`skills/omniroute*/SKILL.md`文件均可通过原始GitHub URL公开获取
- [ ] 入职向导显示全新设置的“工作原理”层级浏览步骤
- [ ] 首页仪表板层覆盖小部件显示configured/active计数

---

## 3.9.0 LTS cut（3.8.58排练）

v3.8.59 之后的下一个版本是 3.9.0，它的尖端变成了两个长期存在的分支： `stable/v3` （v3 LTS行， npm `latest`）和`develop` （v4，升至 4.0.0， npm `nightly`）。 branch/channel模型、转发端口和标签位于[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md)中；该计划属于[ROADMAP](../../ROADMAP.md) （第 3 阶段）。剪切运行一次； 3.8.58 在 fork 上进行端到端排练，3.8.59 以[GO/NO-GO检查表](./LTS_GO_NO_GO.md)结束。

### 试运行（只读，随时安全）

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs`不执行任何操作：它读取 git 和`gh`并打印整个序列—前提条件（源解析，源存储库具有完整历史记录—浅克隆无法推送`stable/v3`，接收方拒绝第一个嫁接父级的包，因此从完整克隆或`git fetch --unshallow origin`中剪切第一个—先前标签存在， `package.json`是目标版本， `release-freeze`问题已打开，现有发布分支上没有打开`Release branch not green`问题—不存在的分支存在报告`?`未知，从不绿色—全方位队列登陆发布PRs （G11： `config/merge-queue/config.json`有效，其`bases`管理发布分支， `mode` `live`，其标签存在）， `release/*`规则集仍然阻止删除和强制推送，并且`stable/v3`和`develop`尚不存在），两个分支步骤，休眠工作流触发器和`if:`条件变为 true（并且由存储库变量保持门控或固定到存储库）规范存储库）、预期的 dist 标签（`latest` → 3.9.0、 `next`和`nightly`为空）和回滚。退出`0` = `RESULT: READY`、 `1` =阻塞前提条件失败 (`✗`)、 `2` =使用错误。 `--advisory <id,...>`将检查降级为警告（`!`）而不隐藏它。

在 3.9.0 版本冻结仍处于打开状态时运行真实剪切的试运行—分支是在标签之后、阶段 12c 解除冻结之前创建的。

### 3.8.58 排练（仅限 fork）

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

开发碰撞提交是使用 git 管道构建的（不触及任何工作树），并碰撞与循环开放提交相同的五个文件： `package.json`、 `open-sse/package.json`、 `electron/package.json`、 `package-lock.json`和`docs/openapi.yaml`。之后，在第一个PR之前， `[4.0.0]` CHANGELOG部分及其 i18n 镜像在`develop`上打开。该脚本永远不会更改 npm dist-tags —在临时包上排练这些内容。

### PR预览神器（构建一次，提升相同字节）

`.github/workflows/preview-artifact.yml`从PR头构建一个生产 tarball 并验证确切的构建（#8084 slice (a)）。仅限同一存储库PRs ；没有任何内容被发布。

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

运行操作`npm ci`、 `npm run build:cli-api`、 `npm run build:release`、 `npm run check:pack-artifact`，打包 tarball，运行`npm run check:pack-boot` （假秘密，临时数据目录），重新打包并失败，除非摘要相同，然后记录`artifact-identity.json` （头SHA，基础SHA，锁定文件哈希，平台，arch，节点ABI，捆绑器，构建策略— `scripts/release/artifact-identity.mjs`）并在单独的作业中证明 tarball 。推广预览意味着安装该 tarball：永远不要从源重建。

### 剪切（3.9.0， GO之后）

1. GO记录在[LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)中。
2. `npm run release:dry-run-lts-cut -- --from v3.9.0`打印`RESULT: READY`。
3. 使用空运行打印—命令手动在`origin`上创建分支，脚本拒绝推送到`origin`。要重用经过审查的开发提交，请首先针对您的 fork 在 3.9.0 提示上运行`--execute`演练；它打印SHAs，并且可以推送相同的提交：

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. 在第一个PR登陆之前保护`stable/v3`和`develop` （规则集+合并队列）。
5. 休眠工作流程根据分支存在而打开： `forward-port.yml` （推送到`stable/v3`）、 `validate-stable-pr.yml` （PRs到`stable/v3`）和`nightly-v4-build.yml` （构建`develop`）。在上线之前，设置`secrets.FORWARD_PORT_TOKEN`存储库机密（以便CI在转发端口PRs上运行）；每晚发布将保持关闭状态，直到所有者将存储库变量`vars.NIGHTLY_PUBLISH`设置为`true`并且 npm Trusted Publishing 接受`nightly-v4-build.yml`。通道分辨率为`scripts/release/dist-tag.mjs`，与`npm-publish.yml`使用的解析器相同。
6. 验证通道： `npm view omniroute dist-tags --json`显示`latest` = 3.9.0，并且在 v4 发布之前没有`next` / `nightly`。
7. 如果需要，回滚： `git push origin --delete refs/heads/stable/v3 refs/heads/develop`和`npm dist-tag add omniroute@3.8.59 latest`。

---

## 回滚

如果发布存在严重问题：

1. `gh release edit vX.Y.Z --prerelease`（标记为非最新版本）
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z`（仅当用户尚未采用该版本时）
3. 或者：在 `release/vX.Y.0` 上进行热修复 → 发布补丁版本 `vX.Y.(Z+1)`
4. 立即在 GitHub Discussions 和 Discord 中发布通知

## 硬性规则

- 绝不直接提交到 `main`
- 绝不对 `main` 或 `release/*` 分支使用 `git push --force`
- 绝不跳过 Husky 钩子（`--no-verify`）
- 绝不提交密钥、凭据或 `.env` 文件
- 覆盖率必须保持在 ≥60/60/60/60（语句/行/函数/分支）
- 修改 `src/`、`open-sse/`、`electron/` 或 `bin/` 中的生产代码时，始终包含或更新测试

## 自动同步检查

在创建 PR 之前，先在本地运行文档同步保护检查：

```bash
npm run check:docs-sync
```

CI 也会在 `.github/workflows/ci.yml` 中运行此检查（lint 作业）。
