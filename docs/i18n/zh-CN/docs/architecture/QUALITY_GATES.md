# Quality Gates Reference (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

本文档是 OmniRoute 中所有 CI 质量门禁的权威参考。
它描述了每个门禁、门禁所验证的内容、其运行所在的 CI 作业、采用棘轮基线还是通过/失败策略，以及该门禁会阻止构建还是仅提供建议。

有关简要概述和允许列表策略，请参阅 `AGENTS.md` 中的“Quality Gates & Ratchets”部分。有关同一系统的关键评估、成熟度分类和工具无关的复现计划，请参阅
[质量门禁手册](../ops/QUALITY_GATE_PLAYBOOK.md)。

---

## Gate 清单和执行配置

### 候选项准入

CI 和 Quality Gates 工作流各自都会发出稳定的判定结果：`Gate / CI` 和
`Gate / Quality`。其版本化准入策略会将每个上游作业列为必需或建议。适用的必需作业必须成功：
缺失、已取消、已跳过、待处理和未知结果都不能确立 PASS。有效的仅文档或仅目录分类可以使代码通道不适用；
没有代码的 PR 则改为需要 `test-doc-pinned` 作业（条件 `pr-without-code`）；草稿 PR 不属于已接受候选项。
`hotfix` 标签不会免除证据要求。

两个工作流都覆盖面向 main/release 分支的 PR、推送到 `main`、手动调度和 merge-group 事件。推送、调度和
merge-group 会运行完整选择。推送到 `release/**` 不会启动它们（2026-10-18）：每项更改都已在其 PR 上运行
矩阵，而合并后的组合由 Release-Green 负责（`docs/ops/RUNNER_BOX.md` → Hosted lane）。
Fork 和合并组会对原本选择自托管运行器的作业使用托管运行器；在发布前必须验证有足够的托管容量。

普通 PR 会运行快速选择。准入策略中的 `full-code` 通道（包构件、Electron 冒烟测试、Bun SQLite、生态系统和协议客户端）
仅在 Mergify 队列草稿中或完整运行时执行：
`gh workflow run ci.yml --ref <branch>`。集成套件（`test-integration`，两个分片）于 2026-11-28 离开了这些通道，
并在每个已准备好的代码 PR 上运行：当它仅在 omni-queue 批次中运行时，一个破坏集成测试的 PR 在单独运行时为绿色，
而在批次中为红色。

浏览器 E2E（`test-e2e`，九个分片，条件 `e2e-surface`）出于相同原因于 2026-11-29 离开了这些通道：
#21442 更改了仪表板模态框，在其自身的 CI 中跳过了 E2E，却在 omni-queue 批次中使一个规范测试失败。
完整运行仍会对每个包含代码且不属于仅测试更改的差异运行它。已准备好的 PR 会运行它，并且当差异触及
E2E 表面时，`Gate / CI` 会要求它；其他 PR 会跳过它。该表面是一个分类器输出 `e2eSurface`
（`scripts/quality/classify-pr-changes.mjs` 中的 `touchesE2eSurface()`），作业的 `if` 和准入条件都会读取它。
它读取 PR 在基础分支最新提交之上所做的更改：运行检出的合并提交的文件，并与其第一个父提交进行比较
（`scripts/quality/pr-merge-files.mjs`，通过 `--e2e-surface-from` 传入）。其他标志读取
`base.sha..head.sha`，而在 PR 落后于其基础分支时，该差异还会反向列出基础分支自分叉点以来的更改
（#21344，落后 103 个提交：相对于 8 个文件列出 333 个文件）。当无法读取合并提交的文件列表时，
`e2eSurface` 为 `true`。该表面包括：

- 界面：`ui` 更改域（`src/app/(dashboard)/**` 和
  `src/shared/components/**`）、`src/app/**` 的其余部分（不包括 `src/app/api/**` 和路由处理器，
  即仪表板之外的页面、布局、`globals.css`、错误页面），以及供应的套件 `packages/ui-kit/**`；
  在每种情况下都不包括其中的测试和文档；
- 每个页面都会经过的条目：`src/proxy.ts` 和 `src/server/authz/**`（authz 管道决定每个页面的访问权限，
  包括前往 `/login` 的路径）、`next.config.*`、`postcss.config.*`、`package-lock.json`
  （`next`、`react` 或 `@playwright/test` 的升级会更改应用或套件自身的运行器）、
  `src/i18n/request.ts` 和 `src/i18n/routeNamespaces.generated.json`，不包括其中的测试和文档；
- 套件自身的文件：`tests/e2e/**`，但不包括其中的 `*.test.*` 文件（`ecosystem`、`protocol-clients`
  和 `system-failover` 属于其他作业；Playwright 的 `testMatch` 是 `**/*.spec.ts`，因此计入的是规范测试
  以及它们导入的旁边模块）、`playwright.config.*`、`scripts/quality/balance-e2e-shards.mjs`、
  `config/quality/e2e-timings.json` 和 `scripts/dev/run-next-playwright.mjs`（Playwright 启动的服务器）。

有意排除以下内容，因此这样的 PR 仍会先在 omni-queue 批次中满足 E2E 规范测试：

- 仅有 `package.json`：其中的脚本经常更改，但不会更改应用（依赖升级还会更改 `package-lock.json`，后者会计入）；
- `public/**`：服务器按原样提供的静态文件；
- `src/i18n/messages/**`：仅目录差异不属于代码，因此所需的 E2E 作业构建不会针对它运行，并且翻译工作属于发布流程；
- 这些路径之外的共享钩子和存储：没有导入图就无法通过路径前缀界定它们；
- 后端代码：`src/app/api/**` 以及 `src/app/**` 下其他位置的每个 Next 路由处理器
  （`route.ts`、`.tsx`、`.js`、`.mjs`），例如 `src/app/a2a/route.ts` 和
  `src/app/healthz/route.ts`。`src/app/(dashboard)/**` 下的处理器仍属于 `ui` 域。

除表面上的功能 PR 外，根据此条件，在 `Gate / CI` 之前需要九个分片的 PR 包括：

- 发往 `main` 的发布 PR，一旦离开草稿状态：其合并提交包含整个周期；
- 同步回写 PR（将 `main` 合并到下一个 `release/vX.Y.Z`），其合并带来界面文件或上述条目之一；
- 来自 `chore/derived-refresh` 的机器人 PR，当其更改 `config/quality/e2e-timings.json` 时。

每个 JSON 回执都会标识检出的 SHA、工作流运行和尝试次数。
CLI 会拒绝检出/事件 SHA 不匹配的情况。工作流测试会将策略成员关系绑定到判定作业的
`needs` 列表，因此新增或移除的通道不会悄然消失。回执覆盖其自身的工作流，而不覆盖发布、部署或现有建议扫描器的内部机制。
在分支规则中激活两个检查名称是单独的管理变更；添加这些作业本身不会保护分支。

### 合并队列

> **2026-11-19：Mergify 合并队列已停用**（所有者决定）。`.mergify.yml` 不再定义队列，并拒绝用于合并或重写拉取请求的 Mergify 命令。
> 在 omni-queue 以实时模式运行之前，发布 PR 会根据仓库规则集“Require green gates on the active
> release”（`Gate / CI` + `Gate / Quality`）手动合并，之后则通过 omni-queue 合并（[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)）。下文所述的 Mergify 草稿处理流程仍位于 `ci.yml` 和 `quality.yml` 中，但现在不会再打开 Mergify 草稿。

`queue` 标签会将 PR 发送到 Mergify 队列（`.mergify.yml`）。Mergify 会在
`mergify/merge-queue/` 分支上打开一个草稿 PR，CI 会在那里运行完整的选择流程，并且原始 PR
会在 `Gate / CI`、`Gate / Quality` 和 `Merge integrity (changelog + generated skills)` 通过后合并。

出队后，推送并不总会使 PR 重新入队。请在 PR 上评论 `@mergifyio queue`。

### PR 标题/正文编辑和重新指定目标

`ci.yml`、`quality.yml` 和 `api-route-typecheck.yml` 会监听 `pull_request` 的 `edited`
事件，GitHub 会针对两种不同的情况发送此事件：

- **基础分支变更**（重新指定目标，如每次发布冻结时的情况）。事件包含
  `changes.base`。运行会在共享并发组中，完全按照 `synchronize` 的方式验证新基础分支上的 head，
  因此会取消旧基础分支上的过时运行。
- **标题或正文编辑**（`changes.title` 或 `changes.body`，不包含 `changes.base`）。机器人会针对每个拉取请求执行多次此类操作：Mergify 会将队列摘要写入其草稿，CodeRabbit 会写入其摘要，Blacksmith 应用会写入其页脚。此类运行会使用自己的并发组（`-metadata-edit-<run_id>`），因此不会取消同一 head 上的真实运行，并且每个作业都会被跳过，包括 `Merge integrity`。该运行最终状态为
  `skipped`。

不包含上述任何变更的 `edited` 事件会运行全部内容。

跳过的作业会使用尚未求值的 `name:` 表达式命名，因此每个检查名称会被消费者读取的作业（`Gate / CI`、`Gate / Quality`、`Merge integrity (changelog + generated
skills)`、`API Route Typecheck`）都具有表达式名称。编辑运行中的跳过作业随后永远不会采用所需名称，而真实运行的检查会继续成为分支规则、Mergify 和 omni-queue 所使用的该名称下的最新检查。带有所需名称的跳过检查对于分支规则会被视为通过，但对于 Mergify 会被视为失败；在一次此类事件中（2026-11-04），这使 #18961 出队。
omni-queue 不允许最终状态为 `skipped` 的运行取代该 head 上的真实运行
（[`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)）。
此契约由 `tests/unit/ci-mergify-candidate.test.mjs` 和
`tests/unit/merge-queue/workflows.test.mjs` 固定。

### 验收归约器中保留的证据

`scripts/quality/validate-release-acceptance.mjs` 会归约所提供的计划及其清单；它不会确立该计划涵盖完整的发布流水线。
其报告会明确设置 `releaseAcceptance: false`，即使该计划为
`VERIFIED`。`release-acceptance.yml` 工作流仍使用影子夹具，而不是真实的构建、打包、启动或晋级凭据。

CLI 要求使用 `--evidence-root` 来验证保留的证据。文件会解析为 `<evidence-root>/<artifact_id>/<member>`，并使用 SHA-256 进行哈希。没有证据的 PASS 记录、缺失或已更改的文件、不安全的路径或符号链接都会阻止验证。缺失文件不等同于空的成功日志。现有的 SHA/run/attempt 检查仍然彼此独立：匹配的字节无法挽救过时的凭据。文件完整性并不能证明执行真实性或制品晋级。

### 静态扫描清单

版本化的 npm 别名清单和静态扫描成员关系位于
`config/quality/gate-manifest.json` 中。运行 `npm run check:gate-manifest`，根据 `package.json` 验证脚本名称和精确命令；新增、移除和命令漂移都会导致本地钩子以及 CI 中的变更分类作业失败。
别名不是工作流作业、矩阵实例或测试用例：不得将这些数量视为可互换。

使用 `npm run quality:scan -- --list` 或 `npm run quality:scan:fast -- --list`
可以在不执行的情况下检查选定的别名。运行器会调用 npm 入口点，因此其运行时（包括在配置中使用的 Bun）会得到保留。
清单会将这些配置文件之外的别名记录为单独调用，并且只读扫描配置中禁止使用维护命令。

这些配置文件只覆盖静态扫描。它们不证明产品测试、覆盖率、打包、外部检查或候选版本的完整发布验收。工作流准入使用关联的 `config/quality/admission-policy.json` 和 `scripts/quality/admission-verdict.mjs`。发布观察器配置文件仍然独立；请分别检查其适用的检查和凭据。完整观察器的静态命令在 `config/quality/release-green-static-profile.json` 中声明，其中包括
`audit:deps`、变异测试选择和翻译检查。加载器会根据 package.json 以及建模的 CI/Quality 声明验证 npm 命令；它会拒绝漂移，而不是将 shell 令牌作为参数执行。所需扫描器的 SKIP/INCOMPLETE 输出无法确立 PASS。配置文件会记录其外部排除项，并不会替代托管覆盖率、测试矩阵、打包或部署证据。下面的文字清单仅供参考，不能证明某个门实际运行过。

脚本位于 `scripts/check/`（策略门）和 `scripts/quality/`（棘轮引擎）下。
CI 的事实来源是 `.github/workflows/ci.yml`。

### 发布 PR 快速路径（`quality.yml`）

`.github/workflows/quality.yml` 为 main/release PR、推送到 `main`、手动触发和合并组补充 CI。PR 使用基于路径过滤的快速检查。永久禁用的重复构建已移除；真实的构建/打包/启动检查仍保留在 CI 中。单元测试套件和 vitest 仅在 CI 中运行（`Unit Tests (N/16)` 和 `Vitest`）。

| 作业                                             | 范围                                                                                           | 是否阻塞      |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------- |
| `Docs Gates (fast-path)`                         | 文档/代码 PR；API 文档引用和 docs-all                                                          | 是            |
| `Fast Quality Gates`                             | 代码 PR；ci.yml 中未运行作业的静态检查、新代码递进检查、TS7 递进检查、遗漏的同级测试（提示性） | 是            |
| `Impacted unit tests (TIA shadow)`               | 代码 PR；变更影响的单元测试，作为 #8084 的证据（位于 `Gate / Quality` 之外）                   | 否            |
| `Merge integrity (changelog + generated skills)` | 非草稿 PR；变更日志和生成的技能同步                                                            | 是，包括 fork |

#### 遗漏的同级测试报告

`npm run check:forgotten-sibling-tests` 作为 `Fast Quality Gates` 的提示性步骤运行，并复用测试影响映射背后的导入解析器。
对于每个发生变更的生产模块，如果候选测试不在拉取请求差异中，它会报告确定性的
`changed module/symbol -> static consumer -> candidate sibling test` 链。Markdown 摘要和 JSON 结果会作为
`forgotten-sibling-tests` 工作流构件保留，以便在实施阻塞式发布前进行校准。

主入口重新导出和动态导入仅用于解析诊断；它们永远不会产生阻塞性发现。经过审核的例外位于
`config/quality/forgotten-sibling-allowlist.json` 中。每个条目都必须指定使用方和候选测试，给出具体理由，
并链接到 GitHub issue 或拉取请求。格式错误的条目将默认失败。例外不能压制已删除的候选测试，或添加了 `.skip`/`.todo` 的差异；
断言弱化和其他掩盖行为仍由独立阻塞的 `check:test-masking` gate 负责。

### 作业：`lint`

对获准合并到 `main` 或 `release/**` 的 PR 中包含代码变更时运行。失败时会阻止合并。

| 脚本 (`npm run ...`)              | 验证内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 阻塞性                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | Node.js 版本在受支持的范围内                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 是                                      |
| `check:cycles`                    | `src/` + `open-sse/` 中的循环导入（基于 AST，已解析 tsconfig `paths`）。只要存在任何循环，Bare 就会退出并返回 1（自 #15281 起采用失败关闭策略），并列出各个 SCC。`check:cycles:ratchet`（CI 运行的检查）会在数量超过 `quality-baseline.json` 中 `metrics.cycles` 的上限时阻塞——当前上限为 14，`direction: down`，因此数量只能下降（#15159 G-01/G-02）                                                                                                                                                                                                                                                                                                                                                                                                                                     | 是（ratchet）                           |
| `check:boundary`                  | `open-sse → src` 耦合：从引擎导入应用的文件到文件的唯一导入（`scripts/quality/measure-boundary.mjs`；边列表是 v4 核心/模块拆分整改待办事项）。Bare = 仅提供建议报告（与 `quality:boundary` 相同）。`check:boundary:ratchet`（CI 运行的检查，也包含在 `quality.yml` 的 fast-gates ratchet 循环中）会在数量超过 `quality-baseline.json` 中 `metrics.boundaryOpenSseToSrc` 的上限时阻塞——初始值为测得的 771，`direction: down`；`--update` 只能降低该值；在 PR 中相对于基准进行计算（`--base-ref`，见下文）                                                                                                                                                                                                                                                                                  | 是（ratchet）                           |
| `check:route-validation:t06`      | 所有路由上都存在 Zod schema（Tier 6 策略）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是                                      |
| `check:any-budget:t11`            | `@ts-expect-error // any` 计数不超过预算（第 11 层 catraca）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 是                                      |
| `check:provider-consistency`      | `providers.ts` 中的每个 provider 都在 `providerRegistry.ts` 中有匹配条目（反之亦然，但须在允许列表范围内）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是                                      |
| `check:model-lifecycle`           | 三个手动维护的路由表与已提交的生命周期快照（#11503）保持一致：`FITNESS_TABLE`（`taskFitness.ts`）不会为 `REGISTRY` 能够路由的已退役 id 评分；每个 `BUILT_IN_ALIASES` 目标都存在于 `REGISTRY` 中，且不在已退役 id 快照中；`REGISTRY` 中仍存在的每个已退役 id 都会被转发，或列在 `allowedRetiredInCatalog` 中；此外，`DEFAULT_DEGRADATION_MAP` 的任何源或目标都不会出现在该快照的已退役项中。此项无法证明某个模型当前由正常运行的上游服务提供。离线运行——与 `config/quality/model-lifecycle.json` 进行比较，该文件由手动运行 `npm run quality:refresh-model-lifecycle` 刷新（需要网络；未接入 CI）。`allowedRetiredInCatalog` 是一个逐步清理棘轮：只有在有跟踪 issue 时才能添加条目。                                                                                                       | 是                                      |
| `check:fetch-targets`             | 客户端 `src/` 中的每个 `fetch("/api/...")` 都解析到真实的 `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 是                                      |
| `check:deps`                      | 仓库中每个 `package.json` 内所有可通过 `npm install` 安装的依赖项都已列入 `dependency-allowlist.json`；发现新的未固定版本或仿冒包时会发出标记                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是                                      |
| `audit:deps`                      | 对五个相互独立的锁文件（根目录、Electron、OpenCode 插件 v1/v2 以及 provider）执行 npm audit。对于修改这些根目录中某个 `package.json` 或 `package-lock.json` 的拉取请求，以及每次非 PR 运行（nightly Release-Green 会打开 base-red），高危和严重级别的安全公告会阻止拉取请求；其他拉取请求则会收到警告。`config/quality/dependency-audit-exceptions.json` 中经审核且有到期时间的例外（与 `check:vuln-ratchet` 共用）可以涵盖开发专用包的已列出非严重安全公告；请参阅下方的“依赖项安全公告例外”。缺失或失败的审计均视为 INCOMPLETE，并会阻止流程。系统会保留每个范围的锁文件哈希和报告。                                                                                                                                                                                                    | 是                                      |
| `check:lockfile`                  | `package-lock.json` 完整性 — HTTPS 注册表、完整性哈希值、无主机覆盖                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是                                      |
| `check:licenses`                  | 生产依赖项的 SPDX 许可证允许列表                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是                                      |
| `check:tracked-artifacts`         | 不存在构建产物 / 已提交的 `node_modules` 符号链接（也在 husky pre-commit 中运行；pre-push 特意保持轻量 — #6716）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是                                      |
| `check:ai-attribution`            | PR 提交、标题或正文中不存在 AI/机器人 `Co-Authored-By` 尾注或 AI 生成页脚 — 硬性规则 #16（位于针对 PR→`release/**` 的 `quality.yml` 快速门禁循环中 — 读取事件负载，在非 PR 场景下不执行 — 以及 `ci.yml` 中针对 PR→`main` 的仅 PR 步骤；同时也是 husky `commit-msg` 钩子；允许人工共同作者；#14436）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | 每个 Vitest 排除项都必须指明一个跟踪问题，并出现在 `config/quality/vitest-exclusions.json` 中（#13204）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 是                                      |
| `check:file-size`                 | 源文件（`src/`、`open-sse/`、`electron/`、`bin/` 中的 `.ts`/`.tsx`）不得超过 `cap`，测试文件（`*.test.ts(x)`）不得超过 `testCap`；在 `file-size-baseline.json` 中冻结的文件（`frozen` / `testFrozen`）不得增长到超过其记录的大小                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是                                      |
| `check:error-helper`              | 执行器/处理程序中的错误响应使用 `buildErrorBody()` / `sanitizeErrorMessage()`（硬性规则 #12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是                                      |
| `check:migration-numbering`       | 迁移文件名：旧的 `001`–`241` 系列已冻结，新文件使用 `YYYYMMDDHHMMSS_<description>.sql`。相对于 PR 基准版本，它会拒绝被删除的迁移、未添加兼容性条目而被重命名的迁移，以及最终架构不满足交换律的顺序错误或被编辑的迁移。当提交暂存了 `src/lib/db/migrations/` 下的文件时，也会在 husky pre-commit hook 中运行（仅检查名称、重复项和冻结系列；与基准版本的比较仍在 CI 中进行 — #20578）                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:public-creds`              | `publicCreds.ts` 之外不得存在字面量 OAuth `client_id`/`client_secret` 或 Firebase Web 密钥（硬性规则 #11）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是                                      |
| `check:db-rules`                  | `src/lib/db/` 模块之外不得存在原始 SQL；不得从 `localDb.ts` 进行 barrel-import（硬性规则 #2/#5）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是                                      |
| `check:known-symbols`             | 在其分派表中注册的提供程序执行器、路由策略和转换器必须与磁盘上的文件匹配 — 不得存在孤立或未声明的符号                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 是                                      |
| `check:route-guard-membership`    | 每个会生成子进程的路由都必须通过 `isLocalOnlyPath()` 进行分类（硬性规则 #15/#17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是                                      |
| `check:test-discovery`            | 仓库中的每个 `*.test.ts` / `*.spec.ts` 文件都至少被一个测试运行器收集（棘轮机制：`test-discovery-baseline.json` 中的孤立文件列表只能缩减）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是                                      |
| `check:test-tla-order`            | `tests/unit` 下没有任何 `node:test` 文件先注册测试、遇到顶层 `await`，然后再注册更多测试（#18045；棘轮机制：`test-tla-order-allowlist.json` 只能缩减）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 是                                      |
| `check:agent-skills-sync`         | 生成的 agent-skills 构件与其源目录一致（无漂移）。发布模式会检查每项技能；功能 PR（`pr` 模式）只检查其生成文本被编辑的技能 — 参见[生成文件和派生基线](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:provider-asset-provenance` | Provider 徽标/资源均带有记录的来源条目                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | JSON 配置文件可解析，并符合仓库 lint 规则                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `typecheck:core`                  | TypeScript 编译无错误（仅提供建议性警告）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是                                      |
| `typecheck:noimplicit:core`       | 严格的 `noImplicitAny` — 面向未来；许多现有调用点仍需要添加类型注解                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **建议性**（`continue-on-error: true`） |
| `check:dashboard-typecheck`       | 将 `tsc` 限定于 `src/app/(dashboard)/**`（#7033）— `typecheck:core` 精选的 27 个文件允许列表不包含任何 dashboard TSX，而 `next build` 也从不对其进行类型检查（`next.config.mjs` 设置了 `ignoreBuildErrors: true`），因此其中孤立标识符的回归（#6625/#6909）在 CI 中不可见。将结果与按文件/TS 代码统计的冻结基线进行比较（`config/quality/dashboard-typecheck-baseline.json`，采用与 `check:known-symbols` 相同的过时项强制模式）— 只有超出基线统计的**新增**错误才会导致门禁失败；修复预先存在的错误后，使用 `--update` 逐步降低基线。                                                                                                                                                                                                                                                    | 是                                      |
| `check:build-typecheck`           | 基于 `tsconfig.build.json` 对整个应用执行生产环境类型检查（`src`、`open-sse`、`packages`、`bin`、`scripts`、`electron/**/*.d.ts`）；`typecheck:core` 的 27 个文件允许列表和 dashboard 门禁未覆盖这些范围。将结果与 `config/quality/build-typecheck-baseline.json` 进行比较；新增或增加的按（文件、代码）统计的错误会导致失败，错误数量减少则要求你逐步降低基线。如果运行中包含新增或增加的配对项，`--update` 将拒绝执行，除非传入 `--force-regressions`；如果某个文件新近被静默，除非传入 `--force-nocheck`，也会拒绝执行。因此，通过扩大基线来使检查变绿，以及授予永久静默，是两个需要明确执行的独立操作。单独使用 `--force` 会被拒绝。还会根据 `config/quality/ts-nocheck-baseline.json` 扫描构建范围内的 `@ts-nocheck`，因为使用它的文件完全不会报告诊断信息，否则将对所有门禁不可见。 | 是                                      |

#### 两个类型检查程序给出的答案不同

`typecheck:core` 和 `check:build-typecheck` 在不同选项下编译不同的程序，
同一个文件可能在一个程序中没有问题，而在另一个程序中充满错误。

`tsconfig.build.json` 设置了 `"strict": false`，因此 `noImplicitAny` 处于关闭状态。核心
配置使用更严格的选项编译精选的 27 个文件允许列表，并跟随每个条目的导入图，因此从未出现在构建程序中的文件仍会在那里接受检查。

当判断一个文件是否已完成类型化时，这一后果很重要：**`check:build-typecheck` 下的零诊断
并不意味着严格类型检查下也是零诊断**。从 26 个文件中移除 `@ts-nocheck` 后，结果显示其中 23 个在构建程序中没有问题；其中 16 个在严格程序中暴露出约 120 个隐式 any 错误。在宣称文件已通过检查之前，请同时检查两者。

### 作业：`quality-gate`

在 `lint` 之后运行（它会读取 lint 作业的 ESLint 报告），与单元测试分片和
`test-coverage` 并行运行：它不会等待覆盖率检查。失败时会阻止合并。

| 脚本                         | 验证内容                                                                                                                                   | 是否阻塞                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `quality:collect`            | 生成 `quality-metrics.json`（来自 lint 作业报告的 ESLint 警告/错误计数、OpenAPI 和 i18n UI 覆盖率；此作业不生成覆盖率报告）                | 是（位于 ratchet 上游） |
| `quality:ratchet`            | `quality-baseline.json` 中除 `coverage.*` 外的每个指标均未发生回退（`--allow-missing --except coverage.`；ESLint 警告数 ≤ 基线）           | 是                      |
| `check:duplication`          | 代码重复率（jscpd@4）不超过 `quality-baseline.json` 中的基线                                                                               | 是                      |
| `check:complexity`           | 文件级圈复杂度不超过上限（核心 ESLint `complexity` + `max-lines-per-function`）                                                            | 是                      |
| `check:cognitive-complexity` | 认知复杂度 ratchet（`eslint-plugin-sonarjs`）——单独的 ESLint 运行；CI 将两者合并为单个 `check:complexity-ratchets` 步骤                    | 是                      |
| `check:dead-code`            | 未使用导出/文件 ratchet（knip）相对于基线没有回退                                                                                          | 是                      |
| `check:compression-budget`   | 压缩基准预算——每个引擎的 token 节省下限不得回退                                                                                            | 是                      |
| `check:type-coverage`        | 类型覆盖率百分比 ratchet（`type-coverage`）没有回退；在很大程度上涵盖了 `typecheck:noimplicit:core`                                        | 是                      |
| `check:codeql-ratchet`       | 未解决的 CodeQL 警报数没有回退（通过 `gh api` 读取；没有令牌时优雅跳过）——刷新频率和手动触发方式：见下方“CodeQL ratchet”                   | 是                      |
| `check:type-scale-ratchet`   | Kit 类型比例：`src/` 中小于 12 px 的大小和 `font-bold` 只能减少（`typeScaleSubFloorSizes`、`typeScaleFontBold`）；提交前钩子中也包含此检查 | 是                      |

#### 覆盖率 ratchet 在 `test-coverage` 中运行

`quality-baseline.json` 的 `coverage.*` 指标不会在 `quality-gate` 中进行判断。`test-coverage` 作业（“覆盖率”）会自行判断这些指标，紧接在生成合并报告（`coverage/coverage-summary.json`）的步骤之后：

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` 保留名称以此前缀开头的指标，`--except <prefix>` 保留所有其他指标（`scripts/quality/lib/metric-filter.mjs`）。使用 `--only coverage.` 时，收集器只读取覆盖率摘要，不读取其他内容：不会执行 ESLint 遍历，也不会读取 lint 构件，因此 `test-coverage` 不依赖 `lint`。
- `test-coverage` 中的运行是严格的：它没有 `--allow-missing`，因此如果报告未包含基线中的某个 `coverage.*` 指标，作业就会失败。如果筛选器未选中任何基线指标（前缀拼写错误），则退出代码为 2，而不是以零个指标通过。
- 基线中的每个指标恰好由两个作业中的一个进行判断；`tests/unit/build/quality-ratchet-coverage-split.test.mjs` 会读取基线和 `ci.yml`，如果两个切片重叠或遗漏某个指标，就会失败。

为何要拆分：过去，`quality-gate` 只有为了读取覆盖率摘要才等待 `test-coverage`，这使整个作业处于 CI 关键路径的末端，而其 `--allow-missing` 会将缺少覆盖率报告转变为跳过覆盖率 ratchet。现在，无论单元测试分片还是覆盖率作业实际发生什么，确定性的 ratchet 都会运行。覆盖率回退会使 `test-coverage` 作业（检查“覆盖率”）失败，不再使“Quality Ratchet”失败。

#### 单元测试覆盖率：按分片合并

每个 `test-unit` 分片都会折叠自身的原始 V8 覆盖率，而 `test-coverage` 会将 16 个结果折叠为用于判定的报告。在每个事件中（拉取请求、推送、全量队列候选项、`merge_group`、调度）：

- 每个分片都使用原始 V8 覆盖率运行测试套件，将其封存（`prepare-v8-coverage.mjs pack`），将封存的构件折叠为一个部分聚合结果（`prepare-v8-coverage.mjs merge-shard`，使用准入、验证和折叠所采用的 `prepare`），并将其上传为 `coverage-partial-<attempt>-<shard>`。该部分结果携带其折叠来源的封存原始清单（`pack-manifest.json`，逐字节一致）。成功的分片不会上传其他内容；失败的分片仍会将其原始文件上传为 `failed-unit-coverage-<attempt>-<shard>`；
- `test-coverage` 使用 `select-v8-coverage.mjs <receipt> 16 partial` 选择每个分片的生成者（该分片的最新尝试，且其打包、合并和上传步骤均已完成：原始构件遵循的规则，并采用其自身的回执策略 `v8-shard-partial-provenance-v1`），按构件 ID 下载这 16 个部分结果，将其折叠（`prepare-v8-coverage.mjs combine`），然后使用上述阈值和覆盖率 ratchet 生成 c8 报告。

它会默认失败关闭。`combine` 会在 c8 运行前停止作业：如果某个 partial 缺失、属于其他 attempt、run 或 candidate、被修改过（其 packed 或 raw 哈希发生变化）、是一个使用 partial 名称的原始制品、不是 receipt 选中的 partial、是在不同于其他 partial 的 checkout 根目录下合并的，或者声明的原始输入、字节数或 candidate 源不是其携带的密封清单所列内容。`prepare` 和 `merge-shard` 会拒绝使用原始制品名称的 partial，并且每个预期的 shard 都必须提供插桩覆盖率。针对密封清单的检查是声明式的：它证明 partial 与其携带的清单彼此一致，但不能证明 partial 确实由这些原始文件折叠而来；因此，像之前伪造原始制品一样，只要伪造一个 partial 并用匹配的清单重新密封，它仍然可以通过。`tests/unit/build/v8-shard-partials.test.mjs` 和
`tests/unit/build/v8-partial-selection.test.mjs` 固定了这些拒绝行为；
`tests/unit/build/ci-coverage-per-shard.test.mjs` 固定了工作流，并端到端运行其步骤。

在真实运行（46251359087 和 46277472990）中测得：partial 的大小为 25–29 MB，而 shard 的原始制品大小为 2.6–2.8 GB。每个 shard 的运行时间增加了 40–70 秒：`merge-shard` 需要 55–90 秒，而它所替代的原始上传需要 15–26 秒。实测包含合并步骤的最慢 shard 用时 27.8 分钟，比 `test-unit` 在每个事件上的 35 分钟限制少约 7 分钟。合并步骤有两层上限，因此挂起的合并会使步骤失败，同时 shard 仍会保留其原始文件：命令在作业 shell 中通过 `timeout --kill-after=30s 300` 运行，而步骤的 6 分钟 `timeout-minutes` 仍作为 runner agent 的后备限制。仅 agent 的限制并未触发：candidate b156 的 shard 3 曾挂起（作业 142010779551，在 30 分钟的作业限制后被取消）。每个 V8 isolate 的堆为 2048 MB：主线程和最多 4 个验证线程都保持在 runner 的 16 GB 内，而之前每个线程允许 8192 MB 时总计可达 40 GB。节省的时间回到了 `test-coverage`：它不再下载原始制品（126–259 秒；下载 211 MB 的 partial，而不是 21.8 GB），不再先释放 runner 磁盘空间（52–147 秒；该步骤运行前，一台托管 runner 有 87 GB 可用空间），也不再执行原始折叠；原始折叠使 Merge + report + gate 总计耗时 711–764 秒，而 `combine` 只需 26–29 秒。

**数字上的一项变化。** 对每个 shard 的折叠结果与所有原始输入的完整折叠结果进行比较时，每个函数在每个偏移量处的执行次数都一致（该次运行比较了 87,079 个函数，没有一个函数的次数不同）；语句、行和函数的结果也完全一致。但相邻范围的嵌套方式并不一致：合并库会在每一步将执行次数相同的相邻范围连接起来，因此嵌套取决于样本相遇的顺序，而 c8 会按范围计算一个分支。在该次运行中，按 shard 折叠的结果多计了 1,360 个已覆盖分支，总分支数多计了 1,359 个：84.86% 变为 84.93%（+0.07 个百分点）。这不是噪声，而是方法的一次性变化：在 159 个原始文件的样本中，对完整折叠使用相同输入重新排序，分支计数最多只变化 5（总数为 10,838）。覆盖率棘轮不会因此移动：`coverage.branches`（基线 65.08，方向为上升）只会在下降时失败，而 `--require-tighten` 只是建议性的，因为 `_policy.requireTighten` 为 `false`（速度阶段）。基线由发布流程重新测量，绝不会由此次变更重新测量。

**如何决定切换。** 在切换之前，按 shard 的合并会在 pull request 上以影子模式运行，与完整折叠并行；`scripts/ci/compare-v8-coverage-shadow.mjs` 会比较两者（制品 `coverage-shadow-compare` 保留 14 天）。其 `acceptable` 条件还要求分支总数保持在测得的顺序噪声范围内（参考值的 0.05%），而上文的嵌套差异必然会超出这一范围，因此切换标准是 `equivalent`：输入、脚本、函数和源映射相同，每个偏移量处的次数相同，且语句、行和函数完全一致。完整折叠
（`prepare`；当未指定 kind 时，`select-v8-coverage.mjs` 仍会提供该流程）和比较流程仍保留供本地使用：对相同的密封原始制品分别进行两种折叠，然后比较结果。

**已知限制。** Partial 不携带转换证据，因此 `combine` 无法将一个 shard 的源文件布局映射到另一个 shard：它会预先拒绝在不同 checkout 根目录下合并的 partial（`partial-checkout-roots-differ`）。托管 runner 在同一路径下 checkout，因此其中的 shard 不会出现差异。一个将 pull request 的测试 shard 发送到自托管 slot 的仓库变量（自 2026-10-28 起关闭）会让这些 shard 在不同路径下运行：启用该变量后，每个此类 pull request 的 Coverage 作业都会因该拒绝而失败，直到 partial 携带相应证据为止（`docs/ops/RUNNER_BOX.md`）。

有一种情况已知会改变执行次数：携带计数的函数级样本（没有块级细节）。V8 仅在函数从未运行时才会报告没有块级细节的函数，而在 17.1 万个真实函数样本中没有出现过携带计数的样本；增量合并会保留前两个此类样本中的第一个计数，因此结果会取决于样本相遇的顺序。

### 作业：`quality-extended`

混合型作业，不设置作业级别的 `continue-on-error`：传递 `--ratchet` 的步骤如果相对于 `quality-baseline.json` 检测到回归，就会使作业失败。只有 `check:circular-deps` 和扫描器安装步骤是建议性的（步骤级别的 `continue-on-error: true`）。外部扫描器通过 `gh release download` 安装；当缺少 gitleaks 时，`check:secrets` 会自行跳过（退出码为 0），而当其测量结果缺失时，`check:vuln-ratchet`、`check:workflows` 和 `check:openapi-breaking` 会默认失败关闭。

| 脚本                     | 验证内容                                                                                                                                            | 阻塞性                                |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `check:circular-deps`    | 不存在循环依赖（dpdm）                                                                                                                              | **建议性**                            |
| `check:bundle-size`      | Bundle 大小不超过上限；无法测量大小也会失败                                                                                                         | **使用 --ratchet 时阻塞**             |
| `check:secrets`          | 密钥扫描（gitleaks）——如果二进制文件不存在则跳过                                                                                                    | **使用 --ratchet 时阻塞**             |
| `check:vuln-ratchet`     | 依赖项漏洞（osv-scanner）不得发生回归——如果未进行测量，`--ratchet` 会以 INCOMPLETE 失败（退出码 2）                                                 | **使用 --ratchet 时阻塞**             |
| `check:workflows`        | 工作流 lint（actionlint + zizmor）；缺少或损坏的扫描器、无效报告或缺少 ratchet 基线会以 INCOMPLETE 失败。有效发现遵循所选的严格/建议性/ratchet 策略 | 执行必需；CI 中 zizmor ratchet 会阻塞 |
| `check:openapi-breaking` | 针对固定事件提交的公共 API 契约（PR 合并基点、推送前的提交、merge-group 基点；定时/手动检出时使用第一个父提交）；必需的测量失败时直接失败闭合       | **阻塞**                              |

### 作业：`docs-sync-strict`

对于已准入的、面向 `main` 或 `release/**` 的 PR，如果包含文档或代码更改，则运行。失败会阻止合并。  
`quality.yml` 中的 `docs-gates` 作业也会针对这些更改运行 `check:docs-all`。

| 脚本                           | 验证内容                                                                                                                          | 阻塞性                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | 按顺序运行以下 6 个子门禁的元门禁                                                                                                 | 是                         |
| ↳ `check:docs-sync`            | CHANGELOG 和 OpenAPI 版本一致性；当 PR 修改根目录时，严格检查 `llm.txt` 镜像；在发布模式下执行完整镜像检查                        | 是                         |
| ↳ `check:docs-counts`          | 正文中的计数（提供者数量、迁移数量等）。有两种模式：功能 PR 使用 `pr`，其他情况使用 `release`——请参阅下方的“派生值”               | 是                         |
| ↳ `check:env-doc-sync`         | `.env.example` 中的每个环境变量都记录在文档表格中，反之亦然                                                                       | 是                         |
| ↳ `check:deprecated-versions`  | 标记明确归属于 OmniRoute 的版本（3.6.x 及更早版本）。忽略日期。                                                                   | 仅使用 `--strict` 时       |
| ↳ `check:doc-links`            | 文档中的内部 Markdown 链接解析为实际文件（`[text]`/`(path)` 形式）                                                                | 是                         |
| ↳ `check:fabricated-docs`      | 文档中引用的路由、环境变量、CLI 命令、钩子名称和文件路径都存在于代码库中。使用 `--strict` 时为硬门禁；不带该标志时软失败。        | 是（CI 中通过 `--strict`） |
| `check:cli-i18n`               | CLI `t()` 键存在于 `bin/cli/locales/en.json` 中（两种模式均检查）；仅在发布模式下检查 pt-BR / zh-CN / zh-TW 与 `en.json` 的一致性 | 是                         |
| `check:openapi-coverage`       | OpenAPI 规范至少覆盖实际路由中达到 ratchet 下限的部分                                                                             | 是                         |
| `check:openapi-security-tiers` | `openapi.yaml` 中的安全级别注释与 `routeGuard.ts` 的分类保持一致                                                                  | **建议性**                 |
| `check:openapi-routes`         | `openapi.yaml` 中的每个路径都解析到实际的 `route.ts`（防止幻觉）                                                                  | 是                         |
| `check:docs-symbols`           | `docs/**/*.md` 中的每个 `/api/...` 引用都解析到实际的 `route.ts`（防止幻觉）                                                      | 是                         |
| `i18n translation drift`       | `docs/i18n/**` 镜像与 `.i18n-state.json` 的一致性——PR 中为建议性（镜像由翻译波次刷新），推送和 nightly 中为严格检查               | PR 中为**建议性**          |

#### 翻译镜像是派生文件（PR 模式与发布模式）

翻译波次（`docs/i18n-*` / `chore/i18n-*`，包括计划任务
`i18n-mirror-refresh.yml`）以及发布刷新会重写已翻译的镜像和 `.i18n-state.json`。
更改根目录 `llm.txt` 的功能 PR 也会提交其机械副本。镜像门禁通过以下顺序在
`scripts/check/lib/gateMode.mjs` 中解析运行模式：`--mode=pr|release`、
`OMNIROUTE_GATE_MODE`，然后是 Actions 事件。本地运行默认为 `release`。

- `check:docs-sync` 在 release 模式下运行所有检查。PR 模式会检查 package.json/OpenAPI
  版本、根 CHANGELOG 标题和已被取代的文档。在 `config/quality/derived-paths/*.json` 中声明为
  翻译编写者的头部分支会严格运行两个镜像检查。修改 `llm.txt` 或其副本的 PR 会运行严格的
  `llm.txt` 检查，修改已翻译 CHANGELOG 镜像的 PR 会运行严格的 CHANGELOG 检查。两个文档任务
  都使用 Actions PR 合并提交的第一个父提交作为差异基准。当 PR 修改根目录 `llm.txt` 时，运行
  `node scripts/i18n/sync-llm-mirrors.mjs`，并将其输出与根文件的修改一起提交。对于其他 PR，
  一致性检查会在所有镜像都存在、保留其 `---` 分隔符，并包含根文件正文或大多数镜像共有的正文时，
  容忍继承的 `llm.txt` 漂移。
- `check:pr-derived-paths` 允许在修改根目录 `llm.txt` 的同时提交这些机械副本，前提是已提交的
  副本与基准版本生成的复制器输出一致，包括其区域设置标头。其他翻译遵循现有的派生系列规则。
- 由于普通本地运行默认为 release 模式，而从基准继承的过时镜像会阻止后续每一次提交，直到翻译
  波次运行，因此 pre-commit 钩子会运行 `check-docs-sync.mjs --mode=pr`。同一规则也适用于
  Husky 钩子运行的任何支持模式的门禁：钩子传入 `--mode=pr`，而 release 模式运行提供严格判定。
- 镜像内容单元测试（`tests/_helpers/mirrorFreshness.ts`：`cycle-docs-mirror-contract`、
  `resilience-pre-dispatch-docs-mirrors`、`cli-env-quality-docs-mirrors`、
  `docs/*-locales`）——release 模式会断言每个区域设置。PR 模式只断言根据
  `.i18n-state.json` 与英文源保持同步的镜像（整个文件的哈希，或测试固定部分所记录的章节哈希），
  并带有原因地跳过过时镜像。`target_hash` 溯源检查在两种模式下都会针对每个区域设置运行。新鲜度
  按 `## ` 章节计算，单元 `run-translation.mjs` 会对其进行哈希；较长的章节（本文件的门禁清单
  约占其一半）意味着其中的任何编辑都会使这些镜像过时，而 PR 模式断言会跳过它们，直到下一次
  波次运行。如果英文源不再包含某个锚点，则退回到整个文件的比较。
- `i18n translation drift` ——在 PR 上为建议性检查，在推送、每夜运行和发布截点时为严格检查，
  因此过时的镜像无法随发布交付。

`scripts/i18n/sync-llm-mirrors.mjs`（也导出为 `syncLlmMirrors()`，支持 `--dry-run`）
会在修改其源文件的 PR 中重写 `llm.txt` 镜像。发布刷新、翻译波次以及计划任务
`i18n-mirror-refresh.yml` 也会运行它。计划刷新会通过试运行检测继承的漂移，并在
`check:docs-all` 之前同步副本。

`docs/diagrams/` 下的十二个 README SVG 是生成的（`scripts/docs/gen-readme-<name>.mjs`；
`npm run docs:readme-diagrams` 会重新生成全部文件）。每个文件都有一个字节比较单元测试
（`tests/unit/docs/readme-*-svg.test.ts`，任务 `test-unit`），在 release 模式下，如果已提交的
文件过时，测试就会失败；在 PR 中，`check:generated-artifacts` 会判断 PR 修改的 SVG，而基准版本
的漂移留给发布刷新处理（参见[生成文件和发布时写入的派生基线](#generated-files-and-derived-baselines-written-at-release)）——同时
`check:docs-counts` 会从其 `<text>` 节点读取规范数字——这就是轮廓化步骤将每个轮廓化字符串
保留在文件中、作为不可见 `<text>` 的原因。SVG 规范数字检查会读取
`SVG_DIAGRAM_FILES`（`scripts/check/check-docs-counts-sync.mjs`）中列出的文件：
`docs/diagrams/readme-hero.svg`、`free-tier-budget.svg`、`promise-pillars.svg`、`comparison-table.svg`、`cli-terminal.svg`、
`tier-cascade.svg`，以及 `public/images/tier-flow-dark.svg` 和 `tier-flow-light.svg`；
free-forever、catalog-entry、recurring-pool 和 scoring-factors 声明还会读取
`promise-pillars.svg`、`free-tier-budget.svg` 和 `strategies-grid.svg`。这些生成器绘制的数字
（提供者总数、MCP 工具数、路由策略数、free-forever 提供者数等）来自事实快照
`docs/reference/derived-facts.json`，通过 `scripts/docs/readmeFacts.mjs` 读取，而不是来自字面量，
因此在任何分支上重新生成图表都会复现已提交的文件。`free-tier-budget.svg` 从同一快照
（`code.freeTierBudget`，即事实探测记录的目录摘要）中绘制其行，因此对 `FREE_MODEL_BUDGETS`
的修改会在下一次刷新时反映到卡片中，而不会导致 CI 变红。

### 派生值：`pr` 和 `release` 门禁模式

功能 PR 从不写入依赖其基准状态的值：提供者、迁移、MCP 工具和策略数量、README SVG 数字以及
事实快照。一个步骤会重新计算所有这些值，即由发布和每夜派生刷新 PR 运行的
`npm run release:refresh-derived`。因此，**在两次发布之间，基准版本有意落后于实时代码**，
如果门禁或测试将代码树与实时代码进行比较，那么在某个兄弟 PR 添加提供者后，之后的每个 PR
都会变红。因此，判定派生值的门禁会在两种模式之一运行，由
`scripts/check/lib/gateMode.mjs` 解析（匹配第一项优先）：

1. 命令行中的 `--mode=pr|release`；
2. `OMNIROUTE_GATE_MODE` 环境变量（`pr` 或 `release`）；
3. 根据 GitHub Actions 事件自动确定：`pull_request`（其 head 不是 `release/v*`）、`merge_group` 或推送到 `omni-queue/**` → `pr`；其他情况（push、schedule、dispatch、发布 PR `release/v* → main`、任何本地运行）→ `release`。

`check:docs-counts`（`scripts/check/check-docs-counts-sync.mjs`）在每种模式下的失败条件：

| 模式      | 失败条件                                                                                                                                                                                                                                                                         | 需要实时事实 |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `release` | 每项检查都要求与从目录树收集的事实严格相等（这是该门禁一直以来的行为）：过时的计数、版本、覆盖率下限或 SVG 数字都属于 STRICT 漂移                                                                                                                                                | 是           |
| `pr`      | 仅检查本次变更造成的内容，并使用相同的声明提取器与 PR 基线进行差异比较：(1) 对于某项检查和文件，基线中不存在的托管值（“PR 编辑了托管数字 — 将该行恢复为基线文本”）；(2) 基线包含但 head 丢失的必需声明。不需要事实的内容不变量按 release 模式运行；仅 release 检查会被列出并跳过 | 否           |

代理指令文件完全不包含任何派生计数：`AGENTS.md`、`llm.txt`（及其 `docs/i18n/*/llm.txt` 副本）、bs `AGENTS.md` 分支、`open-sse/services/AGENTS.md`、`src/shared/constants/agentSkills.ts`、`skills/README.md` 以及每个 `skills/*/SKILL.md` 都指向源文件（例如 `src/shared/constants/routingStrategies.ts` 中的 `ROUTING_STRATEGY_VALUES`），并改为指向 `npm run facts`。在两种模式下，不变量“无派生计数（代理指令文件 …）”都会在其中发现计数时失败（包括 providers、migrations、MCP tools 和 scopes、routing strategies、scoring factors、mode packs），因此 release 刷新无需重写指令文件。

在 `pr` 模式下，写入方分支可以编辑托管值：`chore/derived-*`（每夜刷新 PR）、`release/v*` 以及翻译批次 `docs/i18n-*` 和 `chore/i18n-*`（`scripts/check/lib/derivedClaimsDiff.mjs`）。队列批次（`merge_group`、Mergify 草稿、`omni-queue/**`）不会再次进行判断：它们汇总的是门禁已逐个判断过的 PR。

退出代码：`0` 表示干净 · `1` 表示 STRICT 漂移（或使用 `--strict` 时的软漂移）或托管值违规 · `2` 表示基础设施问题 — 无法收集代码事实（tsx 探测失败或超时；超时时间由 `OMNIROUTE_FACTS_TIMEOUT_MS` 指定，默认值为 600000 ms），或者在 CI 中无法解析 PR 差异基线。退出代码 2 从来不表示文档不一致：请重新运行作业或修复环境。

每种模式的运行位置：

| 位置                                                                                        | 模式                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 功能 PR — `ci.yml` 作业 `docs-sync-strict`、`quality.yml` 步骤 "Docs accuracy"              | `pr`（自动）；作业将 base 作为 `BASE_SHA` 传入，并使用 `fetch-depth: 2` 签出                                                                                                        |
| `merge_group`、`omni-queue/**` 候选项、合并列车的完整门禁列表                               | `pr`                                                                                                                                                                                |
| 发布 PR（`release/v* → main`）、推送、计划运行和手动运行                                    | `release`                                                                                                                                                                           |
| Release-Green（`scripts/quality/validate-release-green.mjs`）                               | HARD 项使用 `OMNIROUTE_GATE_MODE=pr` 运行（“base 是否导致了问题？”）；DRIFT 项 `derived-refresh` 运行 `npm run release:refresh-derived -- --check`（严格视图，绝不会打开 base-red） |
| Release（`/generate-release` 阶段 0a 和 1；技能接线是由单独的负责人批准变更负责）           | `npm run release:refresh-derived` 写入派生文件；随后发布 PR 自身的检查以 `release` 模式运行                                                                                         |
| `nightly-derived-refresh.yml`（每日、最高版本的 `release/vX.Y.Z`，release-freeze 期间跳过） | `npm run release:refresh-derived -- --profile=nightly`；检测到差异时保持一个来自 `chore/derived-refresh` 的 PR 处于打开状态；绝不合并                                               |

其背后的命令：

- `npm run facts` 以 JSON 格式打印每个派生数值（`scripts/release/facts.mjs`）。
  `--key=code.mcpTools` 打印一个值，`--snapshot` 读取已提交的快照，而不是实时树。无法收集 facts 时退出码为 2。
- `npm run release:refresh-derived`（`scripts/release/refresh-derived.mjs`）按以下顺序在一次运行中重新计算派生文件（用于 `--only=` 的步骤 ID）：`provider-reference`
  （`docs/reference/PROVIDER_REFERENCE.md`）、`facts`（快照）、`docker-pulls`、`numbers`
  （将 counts 门禁的重写计划应用到文档，然后传递到对应的 `docs/i18n/` 镜像）、`readme-diagrams`、
  `skills`（生成的 `SKILL.md`）、`e2e-timings`（在代码树提供 `syncE2eTimings` 之前跳过）、`ui-keys`
  （删除 `en.json` 中已移除的键，并通过 `--rewritten-since=<ref>`（默认为 `origin/main`）重新加入自上次发布以来被重写的英文值队列；这些值会在同一次运行中由环境或 `.env` 中配置的后端（仅读取 `OMNIROUTE_TRANSLATION_*` 中的键）或 Google 引擎进行翻译。没有后端时，它绝不会写入 `__MISSING__` 标记：发布配置会失败，nightly 会跳过这些键，而 `--allow-untranslated` 会按意图写入这些标记）、`llm-mirrors` 和 `verify-generated`（写入后，release 模式下的 `check:generated-artifacts`
  和 `check:agent-skills-sync` 必须通过；在 `--check` 中以及 `--only`
  排除该步骤时跳过；失败时退出码为 2）。`changelog` 步骤为可选项（仅发布配置支持 `--with-changelog`）。`--profile=nightly`
  绝不会修改版本声明。使用 `-- --check` 时不会写入任何内容；如果任何文件将发生变化，或某个受管理的值需要手动编辑，则退出码为 1（两者都会列出）；基础设施失败时退出码为 2。`--json` 以 JSON 格式打印结果。`docker-pulls` 步骤会汇总 Docker Hub 上 `diegosouzapw/omniroute` 和 `cheaperinference/omniroute` 的拉取次数，并将格式化后的徽章写入 `docs/badges/docker-pulls.json`。该步骤在 `--check` 中跳过；如果 Docker Hub 请求失败，刷新会保留现有徽章文件并继续执行。
- `docs/reference/derived-facts.json` 是上次刷新所使用 facts 的快照。只有刷新过程会写入它。README SVG 生成器会读取它，而 PR 阶段的单元测试会将已提交的文档和生成文件与它进行比较——绝不与实时代码比较。测试套件唯一的实时比较是 `tests/unit/check-docs-counts-sync.test.ts` 中的“发布刷新闭合循环”：使用实时 facts 时，将刷新的重写计划应用到内存后，不会留下任何未报告的 STRICT 漂移，并且重新规划不会产生任何变化。

要在本地复现（本地运行默认为 `release`）：

```bash
npm run check:docs-counts                                       # release：严格模式，实时 facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # 功能 PR 所依据的判断结果
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # 发布将要重写的内容
```

如果无法解析 base（没有 `BASE_SHA`/`BASE_REF`，且没有本地的 `origin/release/v<version>`），本地
`pr` 运行会打印警告并跳过差异检查，而不是失败。

### 作业：`i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                     | Blocking                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n 键覆盖率 ≥ 65%                                                                                                                                        | Yes (both modes)        |
| `check:ui-icu`                    | 每个 UI 目录的每条消息都能通过 `IntlMessageFormat` 编译                                                                                                       | Yes (both modes)        |
| `check-ui-value-drift` (inline)   | 重写后的英文 **值** 不会遗留过时的翻译                                                                                                                        | Yes (release mode only) |
| `check-new-key-coverage` (inline) | 每个 **新** 英文键都已在每个语言环境中翻译 — 遇到 `__MISSING__:` 标记时拒绝                                                                                   | Yes (release mode only) |
| `check-key-completeness` (inline) | 每个 UI 目录（以及使用 `--catalog=cli` 时的每个 CLI 目录）都准确包含其 `en.json` 的键集合；在 `pr` 模式下，每个 PR 修改过的目录都以合并基准处的自身版本为基准 | Yes (both modes)        |
| `check-translation-ratio`         | 每个语言环境的真实翻译比例（与英文相同 / 占位符 / 缺失项在允许列表之外）不得超过 `config/quality/i18n-translation-baseline.json` + 宽限值                     | Yes (release mode only) |

需要 `fetch-depth: 0` — 值漂移门禁会将 `en.json` 与合并基准进行差异比较。

**两种模式（自 2026-11-13 起）。** 功能 PR 会在 `en.json`（以及
`bin/cli/locales/en.json`）中添加或重写键，并且不会修改其他语言环境；`check:pr-derived-paths`（作业
`pr-test-policy`，族 `config/quality/derived-paths/translation.json`）会阻止修改了其他语言环境的功能 PR。其他语言环境会在每个发布版本中由
`release:refresh-derived` 完成，该流程会调用 `scripts/i18n/sync-ui-keys.mjs` 中的
`syncUiKeys()`（添加缺失键、删除已移除的键、使用 `rewrittenSinceRef` 标记重写后的英文翻译、进行翻译），
或通过翻译波次完成。
门禁从 `scripts/check/lib/gateMode.mjs` 读取模式：在 `pr` 模式（功能 PR、
`merge_group`、`omni-queue/**`）下，上述发布模式门禁会输出 `SKIP reason=pr-mode` 并以
0 退出；在 `release` 模式（发布 PR、推送到 `main`、`workflow_dispatch`、本地运行）下，它们会像以前一样严格执行；在发布 PR 上，差异感知门禁会获得
`BASE_REF=origin/main`，因此会检查本周期添加或重写的每个键。
使用 `--mode=pr` 可在本地预览功能 PR 的判定结果。

在 `pr` 模式下仍修改语言环境目录的 PR（翻译波次、发布刷新、仅翻译修复）不会被跳过：
`check-key-completeness` 会将其修改的每个目录与合并基准处的同一目录进行比较
（`scripts/i18n/lib/touched-catalogs.mjs`），并在以下情况下失败：目录丢失了某个键、`en.json` 不包含某个键、真实翻译变成了 `__MISSING__:` 标记或英文文本，或者某个值不再插入 PR 未修改的英文字符串中的占位符/标签。
PR 中新添加的目录必须包含完整的 `en.json` 键集合。
这涵盖了 PR 所修改目录中，比例门禁和 CLI 奇偶性门禁会检查的内容。

语言环境奇偶性单元测试（`cli-i18n-catalog`、`i18n-pt-br`、`i18n-vi-completeness`、
`i18n-placeholder-parity`）通过 `tests/_helpers/localeParityMode.ts` 遵循相同的模式：在
`pr` 模式下，它们会跳过键奇偶性断言，并将英文自合并基准以来发生变化的键的占位符奇偶性检查交由发布刷新处理（如果单元测试作业的浅克隆无法读取合并基准，则检查所有键）。
该辅助程序是唯一获准进行模式条件跳过的组件：
`check:test-masking` 会统计 `.skip(` 和 `{ skip: true }`，但不会统计它返回的计算结果
`{ skip: "<reason>" }`，因此 `tests/unit/locale-parity-mode.test.ts` 会固定允许使用它的测试列表 — 添加测试需要对该列表进行审核后修改。

#### `check-ui-value-drift` — 过时翻译门禁

捕获其他门禁在结构上无法发现的唯一一种 i18n 回归：英文值被重写，而从先前英文版本派生的翻译仍停留在旧版本，因此非英语用户会继续看到措辞看似确定、但如今已错误的文案。

该功能已经正式发布。Antigravity 登录助手上线时（#5203），`oauthModal.googleOAuthWarning` 被重写；**43 个语言环境中有 39 个**仍保留着告诉操作员“复制完整 URL 并粘贴到下方”的文本 — 但该流程无法在该提供者上完成。
直到 #8463 才发现这一问题，因为：

- `sync-ui-keys` 只会补回**缺失**的键，永远不会处理已**过时**的键；
- `check-ui-keys-coverage` 统计的是键的**存在情况**，因此过时的翻译仍会被视为已覆盖；
- `check-translation-drift` 跟踪的是 `docs/i18n/<locale>/**.md` 文档镜像 —
  它从不读取 `src/i18n/messages/*.json`。该检查在作业 `docs-sync-strict` 中运行：在 PR 上提供建议，在推送和 nightly 运行时严格执行；翻译波次会刷新这些镜像，而不是功能 PR。

**感知差异，而非基于基线。** 它会将合并基点中的 `en.json` 与工作树进行比较；对于每个英语值发生变化的键，任何仍保留未变翻译的语言环境都被视为过时。这会有意**冻结预先存在的债务**——差异无法揭示长期存在的翻译对应的是哪一版旧英语，因此门禁只判断当前变更涉及的内容。另一种方案（逐键哈希基线）会产生一个约 600 KB 的生成文件，是现有最大基线的 3 倍，并且会在每个 i18n PR 中反复变动。

有两种方式可以满足要求：

1. 更新受影响的翻译，或
2. 将其设置为 `__MISSING__:<new english>`——运行时随后会提供修正后的英语（`src/i18n/request.ts::deepMergeFallback`，#7258），并将该键加入翻译队列。

如果字符串的**含义**发生了变化，优先**重命名键**：新键无法继承过时的翻译。这正是 #8463 所采用的模式。

```bash
npm run i18n:check-value-drift          # 严格模式（CI 运行此模式）
npm run i18n:check-value-drift:warn     # 仅报告
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

当无法读取基线目录（没有基线引用的浅克隆）时，以 `SKIP reason=base-unresolved` 退出并返回 0，与 `check-openapi-breaking` 保持一致。仅发布模式：功能 PR 重写英语后即停止；发布刷新会标记其遗留的翻译（`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`，使用相同的 `findStaleTranslations`）。

### 作业：`i18n`

完整的 i18n 验证矩阵（每种语言环境一个作业）。整个作业仅提供建议。

| 脚本                            | 验证内容                 | 是否阻塞                                                 |
| ------------------------------- | ------------------------ | -------------------------------------------------------- |
| `validate_translation.py quick` | 每种语言环境的翻译完整性 | **仅提供建议**（整个作业使用 `continue-on-error: true`） |

### 作业：`pr-test-policy`

仅在拉取请求上运行。

| 脚本                   | 验证内容                                                                                            | 是否阻塞 |
| ---------------------- | --------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | 更改 `src/`、`open-sse/`、`electron/` 或 `bin/` 中生产代码的 PR 必须包含或更新测试（硬性规则 #8）   | 是       |
| `check:test-masking`   | 更改后的测试文件不会减少断言总数，也不会添加 `assert.ok(true)` 这类恒真断言                         | 是       |
| `check:pr-evidence`    | PR 正文引用了该变更的测试/VPS 证据（通过搜索 PR 正文将硬性规则 #18 机制化——较为脆弱，详见待办事项） | 是       |

### 作业：`test-vitest`

在 `build` 之后运行。失败时阻止合并。

| 测试套件         | 验证内容                                                 | 是否阻塞                                                                      |
| ---------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `test:vitest`    | MCP 服务器（110 个工具）、autoCombo、缓存——vitest 运行器 | 是                                                                            |
| `test:vitest:ui` | UI 组件测试——vitest 运行器                               | **阻塞**——`vitest.config.ts` 中明确排除了预先存在的失败；新失败会导致作业失败 |

### 作业：`test-doc-pinned`

在拉取请求不包含文档或消息目录变更时运行
（`code != 'true'` 且 `docs == 'true'` 或 `i18n == 'true'`）。失败时阻止合并
（准入条件为 `pr-without-code`，与该作业的 `if` 保持一致）。

此类 PR 会跳过单元测试、Vitest 和集成测试作业，但部分测试会将文档或目录作为文件读取
（`AGENTS.md`、`docs/ops/OMNI_QUEUE.md`、`docs/openapi.yaml`、
`src/i18n/messages/en.json`）。在 2026-11-28 之前，这些测试仅在 omni-queue 批处理中运行，
因此一个导致其中某项测试失败的文档 PR 会使整个批处理变红。

| 脚本                                          | 功能                                                                                                                       |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 列出名称中包含变更文档或目录的受跟踪测试文件，或列出包含该文件的目录                                                       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | 使用从 `package.json` 读取的 `test:unit:ci:shard`、`test:integration:ci`、`test:vitest` 和 `test:vitest:ui` 命令运行该列表 |

变更文件取自拉取请求的合并提交，即合并提交的第一个父提交与合并提交之间的差异
（`git diff --name-only --no-renames HEAD^1 HEAD`）：也就是 PR 在基线顶端之上所作的变更，
重命名操作的两条路径都会包含在内。该作业不会命名任何事件 SHA，也不会获取任何内容；如果检出结果不是双父合并提交，则作业失败。

测试可以通过路径字面量、导入（相对导入，或通过 `@/` 和 `@omniroute/open-sse/` 别名导入），
或带插值的模板来命名文件，其中静态目录部分计入（`docs/i18n/${locale}/...` 会命名
`docs/i18n`）。会跟踪一层辅助模块：`tests/` 或 `scripts/` 下的非测试模块如果命名了变更文件，
则所有导入该模块或命名其路径的测试都会被固定选中。选择过程会倾向于多运行测试。
如果某个文件不会被此作业的任何测试套件收集（例如 e2e 规范、子包测试），则会列在作业摘要中，
但不会运行。

空选择会在任何安装之前结束作业。当 diff 中包含代码时，该作业会跳过：单元测试、Vitest 和集成作业会运行所有测试。

选择仍然无法发现以下内容，因此它们仍只会在批处理中运行：

- 通过两个或更多辅助模块（辅助模块的辅助模块）访问的文档；
- 测试生成的脚本所读取的文档，但测试未将该脚本的路径指定为字面量；或者测试导入的 `src/` 或 `open-sse/` 下模块所读取的文档。

### 每夜工作流（按计划运行，仅供参考）

这些工作流按 cron 计划（以及 `workflow_dispatch`）运行，从不在 PR 上运行。所有工作流都仅供参考。

| 工作流                 | 验证内容                                                                                                                              | 阻塞性       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | 使用随机种子和较高运行次数的 fast-check 属性测试                                                                                      | **仅供参考** |
| `nightly-resilience`   | 堆增长门禁、混沌故障注入、k6 负载/浸泡测试                                                                                            | **仅供参考** |
| `nightly-llm-security` | promptfoo 注入防护（阻塞模式）+ garak 探测（没有 provider secret 时跳过）                                                             | **仅供参考** |
| `nightly-schemathesis` | 针对使用 `docs/openapi.yaml` 的实时 OmniRoute 进行 OpenAPI 契约模糊测试（schemathesis）——发现规范违规/未处理的 500 错误（阶段 8 B.4） | **仅供参考** |
| `nightly-mutation`     | 快速单元测试通道上的 Stryker 变异测试分数——存活的变异体会暴露薄弱的断言                                                               | **仅供参考** |
| `nightly-compat`       | 覆盖受支持 `engines.node` 范围的 Node 引擎兼容性矩阵                                                                                  | **仅供参考** |

性能基线（堆、TTFB、构建时间）会被记录，但不会设置门禁：请参阅 [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md)（`npm run perf:lts-baseline`）。

---

## Velocity阶段（2026-08-30 → v4.0 LTS）：每个基线放松20%

所有者决定（2026-08-30）：在 v4.0 模块化之前，运输速度比持有债务额度更重要。每一个**数字**棘轮基线在一次可审计的过程中放宽了 20%，并且该阶段在`config/quality/quality-baseline.json`中声明：

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| 发生了什么变化                                                                                                                               | 在哪里                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` —计数越低越好× 1.2，百分比越高越好÷ 1.2（覆盖范围保持 60， `eslintErrors`保持 0， `eslintWarnings` 0 →冻结抑制计数的 20%） | `quality-baseline.json` （`_relax_velocity_2026_08_30`注释列出了→之前的每一个之后）                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                             | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`、 `testCap`、每`frozen[*]` / `testFrozen[*]`线上限× 1.2                                                                                | `file-size-baseline.json`                                                                              |
| 每个文件/每个 TS 代码计数× 1.2                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                          | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten`成为顾问，而`_policy.requireTighten === false`                                                                            | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| 每晚`bank-ratchet-shrinks`暂停（它将存储测量的收缩并撤消净空）                                                                               | `.github/workflows/nightly-release-green.yml`                                                          |

允许列表（`eslint-suppressions.json`、 `test-masking-allowlist.json`、 `test-discovery-baseline.json`等）是**不是**预算并没有受到影响。 Pass/fail策略门（秘密、 SQL规则、 docs/env合约、i18n 奇偶校验、单元测试）未更改—红色测试仍然是红色测试。

**工装**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` —一次性松弛 (`scripts/quality/relax-baselines.mjs`)；拒绝用同一个音符跑两次。
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —按照CI方式测量每个数字门，并打印每个门的剩余空间 (`scripts/quality/baseline-headroom.mjs`)。每晚`baseline-headroom`作业在工作流运行摘要中发布表，并将其JSON/Markdown报告上传为`baseline-headroom-<run_id>`，保留 90 天。警告行和关键行标识在其上限 10% 以内或已经超过上限的门。审查这些报告，将其作为预算消耗的预警；检查有问题的门的`_rebaseline_*`注释。该作业不再创建或更新永久性问题； #12149保留较早的报告历史。

**新代码模式（Clean-as-You-Code） —自 2026 年 8 月 30 日起，仅PR快速路径**

在`pull_request`事件中， `quality.yml`将`--base-ref <PR base SHA>`传递给`check:file-size`、 `check:complexity-ratchets`和`check:dead-code`。对于`check:complexity-ratchets`和`check:dead-code`门将HEAD与合并基进行比较**仅限于PR触及的文件**（`scripts/check/newCodeMode.mjs`：合并基础在一次性`git worktree`中具体化， ESLint/knip在那里运行，并且在HEAD上，每个文件的计数有所不同）：

- **阻塞**— PR在其更改的文件中添加了cyclomatic/cognitive违规或死导出（日志中的`complexityNewCode=`、 `cognitiveComplexityNewCode=`、 `deadExportsNewCode=` ）；
- **咨询**—全局总数与冻结基线。继承的漂移永远不会红一个无辜的PR;漂移在发布协调时被重新冻结，并由净空作业监视。

`check:file-size`根据自己的条件使用基准引用（`scripts/check/check-file-size.mjs`、 #8522）：它检查树中的每个源文件和测试文件，使用`git show`读取PR基准处的每个文件的行计数，并且仅当文件增长超过其基准上限（`frozen` / `testFrozen`，或`cap` / `testCap`对于基准线之外的文件）及其基准大小的较大者时，该文件才会失败。因此，已经在基地漂流的文件永远不会红了无辜的PR。

`check:boundary:ratchet`相同的规则应用于其单个数字 (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`)：在PR事件中， `quality.yml`快速门和`ci.yml` lint 作业都会传递PR基础SHA，基础提交是从`git archive`导出测量的，并且PR仅当其`open-sse → src`边缘计数超过`metrics.boundaryOpenSseToSrc`和基础计数中的较大者时才会失败。报告了上限以上的基础漂移（`base drift herdado`），但从未红过无辜的PR； Push → main 保持绝对上限，无法解析的基础SHA会回退到它并发出警告。在相对失败的情况下，门会在判决之前列出最多 10 个在基础中作为`[boundary] new edge: <from> → <to>`缺失的导入边，并报告它遗漏了多少条。在GitHub操作中，每个列出的边还会生成一个错误注释，当其路径符合 200 个字符的显示限制且不包含旧版`##[`工作流命令标记时，该注释会链接到导入文件。

全队列候选者（推送到`omni-queue/**`，请参阅[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ）与拉取请求的处理方式相同：两个工作流程都将候选者基础 (`needs.changes.outputs.candidateBase`) 作为`--base-ref`传递，并且`check:ts7-diagnostics-ratchet`也针对它运行。对于两个新代码门，比较基础是SHA本身，而不是顶部合并提交的第一个父级，因此批处理的每个拉取请求都会被判断。

`workflow_dispatch`运行、release-green 扫描和 nightly headroom 作业没有PR基础并保持绝对（全局）比较。目前，覆盖率、重复和类型覆盖率保持全局（他们的工具不会廉价地生成每个文件的差异） —候选者进行相同的处理。

**在 v4.0 阶段结束（LTS =比以前更紧，而不是“恢复正常”）**

1. 在纯`release/v4.0.0`提示上： `npm run quality:headroom --json`为记录，然后`npm run quality:ratchet -- --update`、 `check:file-size --update`、 `check:complexity-ratchets --update`、 `check:dead-code --update`，每个类型检查门的`--update` —每个基线都会下降到测量值。
2. 从`quality-baseline.json`中删除`_policy` （重新装备`--require-tighten`和夜间银行业务），在`check-openapi-coverage.mjs`中恢复`THRESHOLD = 36` （或更高版本）。
3. 在模块化获得回报的情况下收紧超出测量值：文件大小`cap`回到 1000（或 800），覆盖范围+ 5，模块化包的死出口 0。

## 速率基线 (`quality-baseline.json`)

速率引擎 (`scripts/quality/check-quality-ratchet.mjs`) 读取 `quality-baseline.json`，
并将其与刚刚收集的 `quality-metrics.json` 进行比较。任何超出其 epsilon 的指标回退都会导致构建失败。在
`ci.yml` 中，该引擎会针对基线的不相交切片运行两次：在 `test-coverage` 中使用
`--only coverage.`，在 `quality-gate` 中使用 `--except coverage.`（参见
[覆盖率速率检查在 `test-coverage` 中运行](#the-coverage-ratchet-runs-in-test-coverage)）。

当前跟踪的指标：

| 指标                  | 方向   | 含义                    |
| --------------------- | ------ | ----------------------- |
| `eslintWarnings`      | `down` | ESLint 警告数量不得增加 |
| `coverage.statements` | `up`   | 语句覆盖率不得下降      |
| `coverage.lines`      | `up`   | 行覆盖率不得下降        |
| `coverage.functions`  | `up`   | 函数覆盖率不得下降      |
| `coverage.branches`   | `up`   | 分支覆盖率不得下降      |

要在确实有所改进后更新基线：

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` 标志会将当前测量值写入 `quality-baseline.json`。
记录改进属于发布/夜间任务，而不是功能 PR 的任务：`--require-tighten`
（阶段 6A.5）仅在发布模式（推送、计划任务、发布 PR、本地运行）下使未记录的改进失败。在功能 PR（`pr` 门控模式）中，它会将改进作为信息输出并通过；回退在两种模式下都会失败。在速度阶段，该检查在任何地方都只是建议性的
（`_policy.requireTighten: false`）。参见
[生成文件和在发布时写入的派生基线](#generated-files-and-derived-baselines-written-at-release)。

### CodeQL 速率检查：刷新节奏和手动触发

**范围。** 在拉取请求中（`ci.yml` → `quality-gate` 和
`quality.yml` → `lint-guard` 中的 `CODEQL_RATCHET_SCOPE: auto`），门控会评估 PR 引入的内容：PR 自身分析的开放 CodeQL 警报（`refs/pull/N/head`，位于头部提交），且其警报编号在基础分支上未处于开放状态。只有当 PR 至少引入一个警报，并且基础数量加上所引入警报的数量超过 `metrics.codeqlAlerts.value` 时，检查才会失败。它会等待头部提交的分析结果，最长等待
`CODEQL_RATCHET_WAIT_SECONDS`（两个工作流中均为 900；`--wait` 的优先级高于该值），每 60 秒轮询一次。5xx 错误会重试一次。如果没有分析结果，或发生其他 API 错误，则回退到下面的发布范围，并在日志中说明。基础分支已经超过上限时，PR 范围会在 PR 检查中输出 `::warning` 注释（"release over the CodeQL ceiling: N > M"），但不会导致 PR 失败。使用
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` 可在本地复现 PR 判定。

**发布范围何时阻塞。** 发布范围会将默认分支上的开放警报数量与上限进行比较。它仅阻塞推送到 `main` 的操作：`ci.yml` 和 `quality.yml` 仅在推送到 `main` 和 `omni-queue/**` 时运行，该步骤在 omni-queue 候选项上设置为 `continue-on-error`，而 Release-Green 会将其记录为 DRIFT 项，该项永远不会打开 base-red。因此，在进入 `main` 之前，超过上限的发布不会阻塞任何操作：对于基线为 5 的情况，分别新增一个警报的两个 PR 都会通过，发布会在没有红色检查、只有后续 PR 上的 `::warning` 的情况下达到 7。选择启用的
`validate-release-green.mjs --codeql-hard`（默认关闭；由负责人决定）会将超过上限的已测量数量视为 HARD，从而打开阻止合并的 base-red 问题。跳过的测量仍会保持为 DRIFT。在 `nightly-release-green.yml` 中启用它还需要验证步骤具有 `security-events: read` 和 `GH_TOKEN`。如果缺少这些内容，速率检查会跳过，并且该项会报告“未测量”。

发布范围读取的是**按计划刷新、而非按 PR 刷新的仓库状态**。
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` 报告
`state: configured`、`schedule: weekly`：这是 GitHub 的默认设置扫描，而不是每次推送时的分析。其结果是：修复警报的 PR 合并后，发布范围仍会读取旧的、更高的数量，直到下一次计划扫描运行。开放的 PR 会在 PR 范围内进行评估，因此过时的发布数量不会再使它们变红。

**手动刷新**：`gh workflow run codeql.yml --ref release/vX.Y.Z` 会重新运行
分析，并在几分钟内重新发布警报。请先阅读 `.github/workflows/codeql.yml`
——其头部说明它仅支持 `workflow_dispatch`，**因为这会与 GitHub 的“默认设置”冲突**
（`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`）。恢复 `push`/`pull_request`/
`schedule` 触发器需要先执行**负责人操作**：Settings → Code security →
CodeQL: Default → Advanced。未执行该切换前不要添加 `schedule:` 触发器——它只会产生失败的运行。

**在数量下降后收紧基线**——`node scripts/check/check-codeql-ratchet.mjs
--update` 会将新的测量数量写入 `quality-baseline.json` →
`metrics.codeqlAlerts.value`，这样速率检查就不会默默允许回退到旧上限。示例（2026-09-02/03）：PR #12502 修复了 7 个真实警报（测量到的开放警报数从 13 降至 6）；PR #12530 将冻结的基线从 11 收紧到 6 以匹配；随后剩余的 6 个警报通过逐个警报提供理由的方式被关闭，开放数量降至 0。

**是否关闭警报由操作人员决定（硬性规则 #14）**——关闭 CodeQL 警报时绝不能不在关闭评论中记录技术理由：对于上游协议要求使用 `won't fix`，对于测试装置使用 `used in tests`，对于 CodeQL 无法识别的清理器使用 `false positive`（先例：`docs/security/ERROR_SANITIZATION.md`）。

---

## 测试重试策略（WS5.4，v3.8.49）

重试按运行器分别配置，绝不是全局统一重试——统一重试会将真实回归
变成不可见的偶发故障：

| 运行器                | 策略                                                                                             | 原因                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Playwright (e2e)      | 仅在 CI 中使用 `retries: 2`，并设置 `trace: on-first-retry`                                      | 浏览器/网络时序确实具有非确定性；任何带有跟踪信息的重试都能将偶发故障转化为可诊断的产物 |
| Vitest                | 不允许全局重试。经过证实存在偶发故障的测试，可显式设置单测试重试（在差异中可见，并在 PR 中审查） | 确保隔离列表保留在仓库中，绝不隐藏                                                      |
| node:test（单元测试） | 永不重试                                                                                         | 偶发失败的单元测试是测试本身的缺陷——应修复它，而不是重新运行它                          |

一旦偶发故障遥测数据到位（WS5.2/5.3），目标 SLO：每个测试的偶发故障率 <1%
（“立即修复”阈值），每条流水线的通过率 ≥95%。行业参考值——
应根据我们自己的测量结果重新校准。

## 发布级棘轮漂移（WS5.5，v3.8.49）

当棘轮指标（文件大小、复杂度、eslint 警告）在纯净发布
tip 上发生回归时——即多个合并的组合导致了回归，且没有任何单个 PR 能在
其自身分支上复现该回归——修复工作应由**发布负责人一次性在发布分支上**
完成：优先选择提取/重构；只有在添加有据可查的理由条目后，才能重新设定基线。
绝不要将组合漂移归咎于某个贡献者的 PR，也绝不要按 PR 重新设定基线（那会隐藏真实回归）。
首先进行辨别：在假定是你的 PR 导致问题之前，先在探测用 worktree 中针对纯净 tip
复现失败状态。

## 生成文件和派生基线（发布时写入）

计划 2026-11-13（“派生数字和文本仅在发布时解析”）：一个功能 PR 修改了
**源文件** — `src/shared/constants/providers.ts`、`docs/openapi.yaml`、技能目录、
免费层级目录以及一个新的 e2e 规范。它不会重新生成根据这些源文件计算出的文件，也不会将测得的改进计入基线。这些文件仅由发布刷新（`release:refresh-derived`）或 nightly 刷新 PR 重写一次。在此之前，每个同级
PR 都携带自己重新生成的副本，并与下一次合并发生冲突（2026-11-13：321 个开放
PR 中有 30 个重写了 `PROVIDER_REFERENCE.md`，有 26–28 个重写了 README 图表）。

**守卫。** `check:pr-derived-paths`（作业 `pr-test-policy`）会使修改了
`config/quality/derived-paths/` 中某个文件族的功能 PR 失败：

| 族          | 文件                                                                                                                                                                                                                               | 重写方式                                                                                                                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `generated` | `docs/reference/derived-facts.json`；`docs/reference/reach-facts.json`；`docs/badges/docker-pulls.json`；`docs/reference/PROVIDER_REFERENCE.md`；十二个生成的 README SVG；`skills/*/references/**`；不含自定义块的 `SKILL.md` 文件 | `release:refresh-derived`（facts、docker-pulls）、`node scripts/release/reach-facts.mjs`（nightly）、`gen:provider-reference`、`docs:readme-diagrams`、`generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync`（`syncE2eTimings()`）                                                                                                                                      |

写入者（`release/v*`、`chore/derived-*`，以及针对基线的 `chore/bank-ratchet-*`）不受限制；仅修改一个文件族及其伴随文件的 PR 也不受限制（对于 `generated`：生成器脚本、其测试、agent-skill 输入文件 — `src/shared/constants/agentSkills.ts`、手写的 `skills/**`
文档、`docs/openapi.yaml` — 以及 `changelog.d/**`），例如修改 hero 布局并携带重新生成的 SVG，或修复某项技能且其测试会读取重新生成的 `SKILL.md` 文件。包含手写 `<!-- skill:custom-start -->` 块的 `SKILL.md` 不属于该文件族：其自定义块可以在功能旁边继续编辑。

孤立文件清理也不按文件族进行判断：如果合并基线中存在该镜像，而 `<doc>` 在 PR 的 head 中已不再存在，则 PR 可以删除 `docs/i18n/<locale>/<doc>`；并且只能编辑 `.i18n-state.json`，以便从 `sources` 中删除此类文档。守卫会将这些文件列在 `orphan-cleanup` 下。删除仍然存在的文档的镜像仍属于违规：没有其他管道会跟踪该状态，并且 `llm.txt` 和 `CHANGELOG.md` 镜像有各自的写入者。

**各门禁模式下的检查**（`scripts/check/lib/gateMode.mjs`；辅助程序
`scripts/check/lib/derivedArtifactScope.mjs`）：

| 检查                                                                   | `release`（推送、定时任务、发布 PR、本地）                  | `pr`（功能 PR、队列批次）                                                                                                                                               |
| ---------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                              | 每个 skill 都必须与生成器输出一致                           | 仅检查 PR 编辑过的 skill：其生成文本（自定义块之外）或 `references/` 被编辑的 skill；否则为 `SKIP reason=pr-mode`                                                       |
| `check:generated-artifacts`（README SVG + e2e 计时；需要完整历史记录） | 每个 SVG 都必须与生成器输出一致；每个 spec 都必须有计时条目 | 仅检查 PR 编辑过的构件；其余为 `SKIP reason=pr-mode`；没有 diff 基准 → 检查每个构件（失败关闭）                                                                         |
| README SVG 字节比较测试（`tests/unit/docs/readme-*-svg.test.ts`）      | 每个 SVG                                                    | 仅检查 PR 编辑过的 SVG（基准可解析时）；`test-unit` 的浅层 PR 检出没有基准，因此测试会跳过并显示 `SKIP reason=base-unresolved`，由 `check:generated-artifacts` 负责比较 |
| e2e 计时完整性（`tests/unit/balance-e2e-shards.test.ts`）              | 每个 spec 都必须有条目                                      | 与 SVG 测试使用相同规则（新 spec 使用中位数权重运行）                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                          | 未入库的改进会失败（`_policy` 除外）                        | 报告改进，但不会失败；回归仍会失败                                                                                                                                      |

发布模式会保留这些检查在拆分前的判定结果、退出代码和消息；最多增加一行，用于命名解析后的模式（`[agent-skills-sync] mode=release (auto: local run)`）。
测试通过 node:test 的 `{ skip: releaseOnlyUnlessTouched(...) }` 选项跳过，`check:test-masking` 会在仅报告块中列出该选项（它既不是 `.skip(`，也不是 `{ skip: true }`，因此不算硬跳过）。`check:generated-artifacts` 会在基准可解析的位置运行：作业 `lint`（`fetch-depth: 0`），紧接在 `check:agent-skills-sync` 之后。在本地，`npm run check:generated-artifacts -- --mode=pr` 会显示该步骤在 PR 上检查的内容。`check:docs-counts` 的提供者总数交叉检查（“提供者参考总数（文档与实时模块）”）属于计数门禁的一部分，并遵循该门禁自身的模式。

有意不归入任何系列的内容：由人员决定的策略文件（`gate-manifest.json`、允许列表、`admission-policy.json`、`provider-assets-provenance.jsonl`、`model-lifecycle.json`），以及功能 PR 可能需要与代码一起编辑的上限文件（`quality-baseline.json` 指标条目、类型检查/文件大小/复杂度基线、`eslint-suppressions.json`——当 PR 修复冻结的违规项时，由提交前的 ESLint 运行进行清理）。`src/i18n/routeNamespaces.generated.json` 同样是生成文件，但会保留在功能 PR 中：应用会在运行时导入它，因此不能等到刷新后再使用。

## 固化棘轮收缩——向下调整（#8584）

棘轮机制只有一半是自动化的，而且自动化的是错误的那一半。**提高**上限只需手动编辑
JSON，十秒钟即可完成，也是解除红色 PR 阻塞的最快方式。**降低**上限则需要有人运行
`--update` 并提交结果——而在 `bank-ratchet-shrinks` 作业上线之前，没有任何工作流会执行它。
其可测量的后果（2026-07-25）是：已有 18 个冻结文件达到或低于 800 行的新文件上限，其中最严重的
高达 132 倍（`src/shared/validation/schemas.ts` 只有 19 行，却保留着 2,523 的上限）；
复杂度上限经过约 37 条重新设定基线的说明后从 `1794 → 2169`，期间只有一次下降（−1）；
而“在下个周期通过 `--update` 收紧”这句话写了 31 次，却只兑现了一次。若某个上限在促成它的代码
已不复存在后仍被保留，就会悄无声息地将每次已完成的拆分转化为留给下一个文件编辑者的增长额度。

`nightly-release-green.yml` → 作业 **`bank-ratchet-shrinks`** 闭合了这一循环：

|        |                                                                                              |
| ------ | -------------------------------------------------------------------------------------------- |
| 运行于 | `schedule`（每天 3 次）+ `workflow_dispatch`——特意**不**在 `push` 时运行                     |
| 测量   | 最高版本的 `release/vX.Y.Z`，采用与 `release-green` 相同的解析与注入防护                     |
| 写入   | `check:file-size --update` 和 `check:complexity-ratchets --update`（两者在设计上都只能收缩） |
| 验证   | `npm run check:ratchet-bank`（`scripts/quality/verify-ratchet-bank.mjs`）                    |
| 交付   | 一个始终保持最新、以发布分支为目标的 PR——强制更新，绝不重复骚扰                              |

固化操作采用批处理而非每次 push 都执行，因为它没有时延要求（8 小时内固化收缩即可），
而每次合并都运行会在集中合并期间反复重建 PR 分支，并且每次都要承担完整 ESLint 扫描的成本。
检测仍在 push 时执行（`release-green`）；只有固化操作采用批处理。

### 安全验证器

该作业会在无人值守的情况下写入基线，因此 `verify-ratchet-bank.mjs` 是确保这种做法
可以接受的关键。它会比较执行 `--update` 后的树与 `HEAD`，并且在任何提交产生之前
**中止作业**——不会创建 PR——除非每项更改都属于以下情况之一：

- `frozen` / `testFrozen` 中的数字条目被**降低**或**移除**
- `complexity-baseline.json` → `count` 被**降低**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` 被**降低**

任何其他更改都会导致失败：提高数字、新增条目、更改 `cap`/`testCap`，或者
删除/改写 `_rebaseline_*` 说明（这些说明是记录各个上限存在原因的审计轨迹，
与文件条目一同存储在同一个 `frozen` 对象中）。
一个能够提高上限的机器人只会比现状更糟。回归防护：
`tests/unit/verify-ratchet-bank.test.ts`。

该作业绝不会推送到 `release/*`——PR 由人工合并，因此错误的测量结果无法在未经审查的情况下落地。

## 允许名单政策

每个不会因预先存在的违规而失败的门都使用冻结的白名单（例如`KNOWN_STALE_DOC_REFS`、 `KNOWN_MISSING`、 `KNOWN_RAW_SQL`）。政策是：

**修复根本原因；仅当违规行为预先存在并且无法在同一PR中修复时才使用允许列表。**

将条目添加到白名单时：

1. 包括带有理由的评论。
2. 参考跟踪问题（例如`// #3498 — Phase 2 feature, not yet implemented`）。
3. 删除同一PR中修复违规的条目—不再抑制活动违规的过时条目本身就是一个缺陷（6A.3 过时执行一旦实施，将使孤立的允许列表条目上的大门失败）。

做**不是**添加白名单条目以使测试更快通过。允许名单不断增加的绿色大门是一种错误的质量感。

### 当您的PR上的门出现故障时

1. **仔细阅读门输出**—它会准确地告诉您哪个文件或符号违反了规则。
2. **修复违规行为**—大多数门都是确定性文件系统检查，只要代码正确，它们就会通过。
3. **如果违规行为是预先存在的**（即，您没有引入它，但门现在覆盖了它）：添加一个带有理由注释和跟踪问题的允许列表条目。
4. **如果门是棘轮**（覆盖范围、 ESLint警告、重复、复杂性）：您的更改使指标变得更糟。修复根本问题，或者（很少）运行`npm run quality:ratchet -- --update`如果更改是有意的并且指标降级是可接受的— ，但在PR描述中记录原因。
5. **咨询门**(`continue-on-error: true`) 是信息性—它们不会阻止合并，但会出现在CI摘要中。无论如何修复它们。

---

## 添加新门禁

1. 创建 `scripts/check/check-<name>.mjs`（或 `.ts`）。策略门禁以 0/1 退出。
   棘轮式门禁通过 `collect-metrics.mjs` 将指标写入 `quality-metrics.json`。
2. 将 `"check:<name>": "node scripts/check/check-<name>.mjs"` 添加到 `package.json`。
3. 在 `.github/workflows/ci.yml` 的相应作业下接入它
   （策略 → `lint` 或 `docs-sync-strict`；棘轮 → `quality-gate`）。
4. 如果它有允许列表，请使用
   `scripts/check/lib/allowlist.mjs` 中的 `reportStaleEntries()`，以便自动检测过时条目。
5. 在 `tests/unit/build/` 中编写测试，覆盖该门禁的检测逻辑。
6. 更新本文档（向相关作业表格添加一行）。

---

## 智能体工具：LSP-in-the-loop（选择启用）

除 CI 门禁外，OmniRoute 还提供了一个**选择启用**的 `agent-lsp` 脚手架
（项目级 `.mcp.json`，Fase 7 Task 15）。创建 `.mcp.json`
以向编码智能体公开 TypeScript 语言服务器，使其在编写代码**之前**解析符号/
诊断信息——作为 `typecheck:core` 的“先编译再声明”配套机制，从源头减少“虚构符号”错误。
它被刻意设计为不会自动加载（你需要选择并验证 MCP↔LSP 桥接方案）；损坏的条目只会记录
连接错误，绝不会中断会话。

---

## 合理化待办事项（ROI 审查 — 第 9 阶段第 3 波）

此清单已于 2026-06-17 与 `ci.yml` 对照核实（先前版本遗漏了
`audit:deps`、`check:tracked-artifacts`、`check:lockfile`、`check:licenses`、
`check:dead-code`、`check:cognitive-complexity`、`check:type-coverage`、
`check:codeql-ratchet`、`check:pr-evidence`）。对核实后集合进行 ROI 审查时，
确定了以下合理化候选项。**合并属于机械性的 CI 更改；切换/删除属于为操作者保留的策略决策。** 以下内容尚未应用。

**上文同样未记录**（建议性、信号较低）：`docs-lint` 作业
（markdownlint + Vale，整个作业均为 `continue-on-error`）以及独立的扫描器工作流
`semgrep.yml` / `codeql.yml` / `scorecard.yml`。`semgrepFindings: 0` 位于
`quality-baseline.json` 中，但未连接到 `ci.yml` 中的阻断式 ratchet — 该指标目前处于孤立状态。

### 合并 / 去重（机械性、风险较低）

每个候选项均已于 2026-06-17 根据实时门禁状态完成验证（信任但核实）；
其中有几项“显而易见”的合并最终被发现隐藏着技术债务，并非**干净的直接替换**。

- **`check:docs-sync` 运行两次** — 在 `lint` 作业中独立运行一次，又在 `check:docs-all`（`docs-sync-strict`）以及 husky pre-commit hook 中再次运行。✅ **已完成** — 已移除独立的 `lint` 调用。
- **CVE 扫描** — ❌ **并非干净的合并。** `audit:deps` 会阻断高危和严重级别的安全通告（在非 PR 运行中，以及在更改依赖清单的拉取请求中），并会阻断五个 lockfile 中任何不完整的审计。`check:vuln-ratchet`（osv）会在相对于已提交基线发生_regression_时失败，并在需要时拒绝缺少度量结果的情况。应保留两者，以继续保留固定的 npm 严重性阈值、独立的软件包审计凭证以及 OSV 基线检查。

### 依赖项安全通告例外

`config/quality/dependency-audit-exceptions.json` 保存了 `audit:deps` 和
`check:vuln-ratchet` 在修复无法落地期间暂时排除的安全通告
（`scripts/lib/dependency-audit-exceptions.mjs`）。
每个条目指定一个低于某个版本的软件包、其涵盖的 GHSA id、允许请求该软件包的开发依赖父项、
一个 `expiresAt`、一个跟踪 issue 以及原因。一个条目仅在以下条件全部满足时适用：

- 在该 lockfile 中，软件包的每个低于修复版本的副本都必须是 `dev: true`，并且只能由列出的开发依赖父项请求（如果存在生产路径，门禁将失败）；
- 该安全通告已被列出且不是严重级别（新的或严重级别的安全通告仍会阻断）；
- 它尚未过期，并且 `retireWhenLatest` 中的最新版本目前尚未依赖已修复的主版本。

添加或延长条目属于所有者的决定。当前条目：低于 8.0.0 的 `tar`（#21921）。

- **循环检测** — ✅ **已完成**（#15159 G-01/G-02）。这里旧有的文字将 `check:cycles` 称为“绿色、经过筛选的”门禁，并以 `check:circular-deps`（dpdm）报告了 91 个循环为由，说明应继续将其设为阻断式门禁。该绿色状态是一个**假绿色**：`check:cycles` 扫描了 5 个子目录（450 个文件），只匹配静态的 `import|export … from`，并丢弃了所有 `@/` 和 `@omniroute/open-sse/` 说明符，因此无法发现主导仓库问题的动态导入 + 别名循环。现已修复：该门禁现在遍历 `src` + `open-sse`（5023 个文件），从 TypeScript AST 收集说明符（因此 `import("…")` 会计入，而类型位置的 `typeof import("…")` 不会），并解析 tsconfig `paths`。它发现了 **14** 个循环，而不是 0 个。由于这 14 个预存循环无法在门禁 PR 中修复，`check:cycles` 现已成为一个 ratchet（`--ratchet`，`quality-baseline.json` 中的上限为 `metrics.cycles.value = 14`，`direction: down`）——它会阻断任何_regression_，且数量只能下降。CI 运行 `npm run check:cycles:ratchet`。消减工作与 **A-01** 一并进行。`check:circular-deps`（dpdm）作为更广泛的第二意见，继续保持建议性。
- **复杂度** — ✅ **已完成**（`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`）：执行一次 ESLint 遍历，并按 ruleId 计数，因此圈复杂度 + 最大行数和认知复杂度基线保持独立；单独的 `check:complexity` / `check:cognitive-complexity` 仍保留，供本地使用 `--update`。
- **`/api` 反幻觉检查** — ✅ **已完成**（`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`）：对 `src/app/api` 执行一次 FS 清单盘点，openapi-routes + docs-symbols 仍独立报告；各单项检查仍保留供本地运行。
- **`check:node-runtime` 在 11 个作业中运行** — ⚠️ **ROI 较低。** 每次运行都使用独立的 runner，且检查耗时不到 1 秒；总计可节省约 10 秒，但会失去廉价的逐作业防护。不值得为此引入变动。
- **CI lint 中的 `typecheck:noimplicit:core`** — ✅ **已从 lint 作业中移除**（之前为建议性 `continue-on-error`）；阻断式类型表面检查为 `typecheck:core` + `check:type-coverage`。本地脚本予以保留。

### 切换 / 决策（操作者策略）

- `check:openapi-security-tiers`（建议性）— ❌ **无法干净地切换。** 它会以 0 退出，但会警告 `LOCAL_ONLY_API_PREFIXES` 下的若干 `traffic-inspector` 路由缺少 `x-loopback-only: true` 注解。要强制执行，必须先将这些注解添加到 `openapi.yaml`。
- `typecheck:noimplicit:core`（建议性）— 很大程度上已被阻断式的 `check:type-coverage` ratchet 覆盖。可切换为 ratchet，或删除冗余的第二次 `tsc` 遍历。
- `test:vitest:ui`（现在为**阻断式**）— 预存失败已通过 `vitest.config.ts` 中带有 `// #8618` 跟踪注释的配置明确排除；新的失败会导致作业失败。
- `check:secrets`（gitleaks，阻断式 ratchet 冻结在 3 个已记录的误报）— 将这 3 个误报加入允许列表以达到 0，或降级为建议性检查。它与 GitHub 原生 secret-scanning + `check:public-creds` 存在重叠。
- `check:pr-evidence`（阻断式，通过 grep 检查 PR 正文）— 误报风险高；如果删除，会削弱硬性规则 #18 的执行，因此这是一个真正的策略决策。
- `semgrep`（独立的建议性检查）— 与 CodeQL 在 OWASP 系列方面存在重叠；将其基线连接到 ratchet，或删除。

## 相关文档

- 供应链（出处、 SBOM、Trivy、记分卡）： [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` —按键设置奇偶校验门

`scripts/i18n/check-key-completeness.mjs` （`npm run i18n:check-keys`，工作`i18n-ui-coverage`）。将每个`src/i18n/messages/<locale>.json`的叶密钥集与`en.json`进行比较，并且在任何缺失或额外的叶上失败，无论密钥何时添加。 `__MISSING__:`占位符算作存在（它们的内容是比率门的事）。它是两个diff-based/percentage门的绝对补充： `check-ui-keys-coverage`强制每个区域设置 80% 的下限（ ~ 13,000 个中的 43 个缺失键仍读取 99.7%），而`check-new-key-coverage`仅判断PR添加到`en.json`的键。区域设置批处理是从其分支被剪切当天的`en.json`生成的，并在基础不断添加键的同时翻译数天；批次PR本身不添加密钥，因此当批次 1 (#13044) 在 9 个语言环境中缺少 43 个密钥，而批次 2 (#13660) 在 8 个语言环境中缺少 10 个密钥时 (2026-09-15)，两个兄弟姐妹都保持沉默。用`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`修复红色； `extra`叶子意味着源删除了它— `sync-ui-keys`删除了它（`--prune-extra`，默认值）。 `--warn`报告没有失败。 `--catalog=cli`对`bin/cli/locales` (`npm run i18n:check-keys:cli`) 进行相同的比较；这两个步骤都在 job `i18n-ui-coverage`中。绝对检查仅适用于发布模式：功能PR看到`SKIP reason=pr-mode`并且修复在发布刷新或转换波中运行，而不是在功能PR中运行；更改语言环境目录的PR会根据合并基础对每个目录进行判断（请参阅作业`i18n-ui-coverage`下的“两种模式”）。

#### `check-new-key-coverage` —新钥匙 i18n 门

`check-ui-value-drift`的兄弟姐妹。那个人抓住了一个英语值，那就是**重写**而它的翻译却被抛在了身后；这个抓住了一个英文键**额外**而有些地区从未收到过。

`check-ui-keys-coverage`无法看到此类：它对每个区域设置强制执行百分比下限，并且~ 13,000 个缺失键中的 11 个键的覆盖率为 99.9%。每种语言的百分比无法表达“此功能未翻译” —整个功能可以在没有文本的情况下登陆新的语言环境，并且永远不会移动数字。

它编码的事件：编排画布的第 3 阶段将其 11 个键翻译到当时存在的 42 个语言环境中。几个小时后，欧盟语言批次 (#13044) 将存储库带到了 51 个语言环境，而 9 个新成员 (`el`、 `et`、 `ga`、 `hr`、 `lt`、 `lv`、 `mt`、 `sl`、 `sr`) 从未收到它们。 `deepMergeFallback`用英文代替了缺失的键，因此故障模式是未翻译的UI而不是空白的UI — real，并且通过构造保持沉默。

就像它的兄弟一样**差异感知**，将合并基础上的英语与工作树进行比较，因此预先存在的间隙保持冻结，并且门不需要迁移即可打开。

**`__MISSING__:<english>`标记不满足它（自 2026-09-17 起）。**它曾经是记录的延迟—运行时回退到正确的英语—直到 2026 年 9 月 16 日的八个功能PRs添加了 61 个键并将标记标记到所有 65 个语言环境中而不是翻译：此门接受了每一个，没有任何东西阻止PRs，然后阻塞真实翻译比率门在每个人的发布提示上失败（pt-BR 3.2 % > 2.5 % + 0.5）。标记现在被判定为缺失翻译。仅自 2026 年 11 月 13 日起发布模式：功能PR看到`SKIP reason=pr-mode`，并且在发布PR (`BASE_REF=origin/main`) 时，门会判断周期添加的每个键。使用`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`修复发布刷新或翻译波中的红色，或与`npm run i18n:translate-new-keys`并行的所有语言环境（`scripts/i18n/translate-new-keys.sh`，分离安全，拒绝在没有`OMNIROUTE_TRANSLATION_*` env 的情况下启动）。必须为英文的密钥（固定的product/engine/flag名称）属于`scripts/i18n/untranslatable-keys.json`，切勿位于标记后面。 `vi`完全禁止标记（`tests/unit/i18n-vi-completeness.test.ts`）。

#### `check-vitest-exclusions` —停车测试门

`vitest.config.ts`的`exclude`列表中的文件是一个未运行的测试，对于读取该树的人来说，它看起来像是覆盖范围。评论`// #8618 — pre-existing failure; remove this exclusion when fixed`后面累积了 62 个文件。问题#8618于 2026 年 8 月 11 日关闭，而它跟踪的列表从 45 个条目增加到 62 个，每个新条目都继承了一条指向死问题的评论。当列表最终被逐个文件（#13204）测量时，** 62 个中的 51 个通过了当前树，没有更改源代码**。

该门要求每一个解析为真实文件的排除项（a）命名跟踪问题并（b）以其测量状态出现在`config/quality/vitest-exclusions.json`中，因此添加一个是专用文件中的可审查差异，而不是在 60 条目数组中多一行。它故意不重新运行排除的测试— ，这会花费~ 10 分钟并且属于定期作业；最后一次测量时的库存记录。
