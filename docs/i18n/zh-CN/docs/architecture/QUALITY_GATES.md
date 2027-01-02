# Quality Gates Reference (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

本文档是 OmniRoute 中所有 CI 质量门禁的权威参考。
它描述了每个门禁、门禁所验证的内容、其运行所在的 CI 作业、采用棘轮基线还是通过/失败策略，以及该门禁会阻止构建还是仅提供建议。

有关简要概述和允许列表策略，请参阅 `AGENTS.md` 中的“Quality Gates & Ratchets”部分。有关同一系统的关键评估、成熟度分类和工具无关的复现计划，请参阅
[质量门禁手册](../ops/QUALITY_GATE_PLAYBOOK.md)。

---

## 门库存和执行情况

### 考生录取

CI和 Quality Gates 工作流程各自发出稳定的结论： `Gate / CI`和`Gate / Quality`。他们的版本化准入政策根据需要或建议枚举了每个上游工作。适用的所需作业必须成功：丢失、取消、跳过、待处理和未知结果无法建立PASS。有效的仅文档或仅目录分类可能会使代码通道不适用；没有代码的PR则欠`test-doc-pinned`工作（条件`pr-without-code`）； PR草案不是被接受的候选者。 `hotfix`标签并不放弃证据。

两个工作流程都涵盖PRs到main/release分支、推送到`main`、手动调度和合并组事件。推送、调度和合并组运行完整选择。推送到`release/**`不会启动它们（2026-10-18）：每个更改都已经在其PR上运行了矩阵，并且合并的组合是 Release-Green 的工作（`docs/ops/RUNNER_BOX.md` →托管通道）。分叉和合并组使用托管运行器来执行作业，否则会选择自托管运行器；在推出之前必须验证足够的托管容量。

普通的PR运行快速选择。准入策略的`full-code`通道（包工件、 Electron Smoke、 Bun SQLite、生态系统和协议客户端）仅在 Mergify 队列草稿或完整运行上运行： `gh workflow run ci.yml --ref <branch>`。集成套件（`test-integration`，两个分片）于 2026 年 11 月 28 日离开这些通道，并在每个就绪代码PR上运行：虽然它仅在全队列批次中运行，但破坏集成测试的PR本身是绿色的，在批次中是红色的。

浏览器E2E （`test-e2e`、九个分片、条件`e2e-surface`）出于同样的原因将它们保留在 2026 年 11 月 29 日： #21442更改了仪表板模式，在其自己的CI上跳过了E2E并在全队列批处理中失败了规范。完整运行仍然会针对每个差异运行它，并且代码不仅仅是测试。当 diff 触及E2E表面时，准备好的PR会运行它，并且`Gate / CI`需要它；其他PRs略过。表面是一个分类器输出`e2eSurface` （ `scripts/quality/classify-pr-changes.mjs`中的`touchesE2eSurface()` ），由作业的`if`和准入条件读取。它读取PR在基本提示之上更改的内容：运行检查的合并提交的文件，针对其第一个父级（`scripts/quality/pr-merge-files.mjs`，通过`--e2e-surface-from`传递）。其他标志读取`base.sha..head.sha`，并且在其基础后面的PR上， diff 还列出了自分支点以来基础发生的更改（#21344，后面有 103 个提交：333 个文件与 8 个文件相比）。当无法读取合并提交的列表时， `e2eSurface`为`true`。表面：

- 界面： `ui`更改域（`src/app/(dashboard)/**`和`src/shared/components/**`）、没有`src/app/api/**`且没有路由处理程序的`src/app/**`的其余部分（仪表板外部的页面、布局、 `globals.css`、错误页面）以及供应的套件`packages/ui-kit/**`，在每种情况下都没有测试和文档；
- 每个页面经过的条目： `src/proxy.ts`和`src/server/authz/**` （authz 管道决定对每个页面的访问，包括`/login`的方式）， `next.config.*`， `postcss.config.*`， `package-lock.json` （ `next`， `react`或`@playwright/test`的碰撞改变应用程序或套件自己的运行器）， `src/i18n/request.ts`和`src/i18n/routeNamespaces.generated.json`，没有他们的测试和文档；
- 套件自己的文件： `tests/e2e/**`没有`*.test.*`文件（`ecosystem`、 `protocol-clients`和`system-failover`属于其他作业； Playwright的`testMatch`是`**/*.spec.ts`，所以重要的是它们导入的规格和模块）、 `playwright.config.*`、 `scripts/quality/balance-e2e-shards.mjs`、 `config/quality/e2e-timings.json`和`scripts/dev/run-next-playwright.mjs` （服务器Playwright启动）。

故意省略，因此这样的PR在全队列批次中仍然首先满足E2E规范：

- 仅`package.json` ：它的脚本经常更改，并且不会更改应用程序（依赖项也会更改`package-lock.json`，这很重要）；
- `public/**`：服务器按原样提供的静态文件；
- `src/i18n/messages/**`：仅限目录的 diff 不是代码，因此E2E作业所需的构建不会为其运行，并且翻译 wave 属于发布版；
- 这些路径之外的共享钩子和存储：没有路径前缀在没有导入图的情况下分隔它们；
- 后端代码： `src/app/api/**`和`src/app/**`下其他地方的每个 Next 路由处理程序（`route.ts`、 `.tsx`、 `.js`、 `.mjs`），例如`src/app/a2a/route.ts`和`src/app/healthz/route.ts`。 `src/app/(dashboard)/**`下的处理程序保留在`ui`域中。

PRs欠`Gate / CI`之前的九个分片，因为这种情况，除了表面上的特征PRs之外：

- 一旦离开草稿，将PR发布到`main`：其合并提交承载整个周期；
- 同步回PRs （`main`进入下一个`release/vX.Y.Z`），其合并带来一个接口文件或上述条目之一；
- 当机器人PR更改为`chore/derived-refresh`时`config/quality/e2e-timings.json`。

每张JSON收据都标识已签出的SHA、工作流运行和尝试。 CLI拒绝checkout/event SHA不匹配。工作流测试将策略成员资格绑定到判定作业的`needs`列表，因此新的或删除的通道不会悄无声息地消失。这些收据涵盖了它们自己的工作流程，而不是发布、部署或现有咨询扫描仪的内部结构。激活分支规则中的两个检查名称是一项单独的管理更改；添加这些工作本身并不能保护分支机构。

### 合并队列

> **2026-11-19：Mergify 合并队列退役**（所有者的决定）。 `.mergify.yml`不再定义队列并拒绝合并或重写拉取请求的 Mergify 命令。版本PRs在存储库规则集“活动版本上需要绿色门”(`Gate / CI` + `Gate / Quality`) 下手动合并，直到全队列在实时模式下运行，然后通过全队列 ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) 进行合并。下面描述的 Mergify 草稿的工作流程处理仍在`ci.yml`和`quality.yml`中，但不再打开 Mergify 草稿。

`queue`标签将PR发送到 Mergify 队列 (`.mergify.yml`)。 Mergify 在`mergify/merge-queue/`分支上打开草稿PR， CI在那里运行完整选择，并且当`Gate / CI`、 `Gate / Quality`和`Merge integrity (changelog + generated skills)`通过时原始PR合并。

出队后，推送并不总是将PR重新排队。评论`@mergifyio queue`吧。

### PR title/body编辑和重定向

`ci.yml`、 `quality.yml`和`api-route-typecheck.yml`监听`pull_request` `edited`事件， GitHub发送该事件有两个不同的目的：

- **基础变化**（重新定位，就像每次发布冻结时一样）。活动携带`changes.base`.该运行使用共享并发组，因此它取消了旧基础上的陈旧运行。与`synchronize`一样，它测试GitHub对PR的测试合并，但重定向并不总是重建该合并：在发布冻结时GitHub保持一个小于 12 小时的时间，并且运行再次测试旧的基础。 `scripts/release/rehome-open-prs.mjs`等待这 12 个小时，它的`--recheck`列出了CI最后在旧基地运行的PRs。规则在`scripts/release/lib/test-merge.mjs`中。
- **标题或正文编辑**（`changes.title`或`changes.body`，无`changes.base`）。机器人针对每个拉取请求发出多个请求：Mergify 将其队列摘要写入其草稿， CodeRabbit其摘要写入，Blacksmith 应用程序将其页脚写入。这样的运行有自己的并发组（`-metadata-edit-<run_id>`），因此它无法取消同一头上的实际运行，并且会跳过每个作业，包括`Merge integrity`。运行结束`skipped`。

没有命名任何更改的`edited`事件将运行所有内容。

读取文本的两项检查在标题或正文编辑上再次运行，在它们自己的小型工作流程中`pr-metadata-checks.yml` （检查`PR metadata checks`）：标题和正文上的`check-ai-attribution.mjs`以及正文上的`check-pr-evidence.mjs`。它会跳过草稿并关闭拉取请求。没有分支规则或队列需要它，并且它不会改变`Gate / CI`的判决：一个拉取请求在那里是红色的，因为它的主体在编辑后仍然需要推送。

跳过的作业由其未计算的`name:`表达式命名，因此使用者按名称（`Gate / CI`、 `Gate / Quality`、 `Merge integrity (changelog + generated skills)`、 `API Route Typecheck`）读取其检查的每个作业都有一个表达式名称。编辑运行的跳过作业永远不会采用所需的名称，并且实际运行的检查保留分支规则、合并和全队列的最新名称。跳过的具有所需名称的检查将被读取为已传递给分支规则，并且无法合并，从而使#18961在其中之一 (2026-11-04) 上出列。 omni-queue 不会让结束`skipped`运行取代该头上的实际运行 ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) )。该合约由`tests/unit/ci-mergify-candidate.test.mjs`、 `tests/unit/merge-queue/workflows.test.mjs`和`tests/unit/pr-metadata-checks-workflow.test.mjs`固定。

### 在接受减速器中保留证据

`scripts/quality/validate-release-acceptance.mjs`减少提供的计划及其清单；它没有确定该计划涵盖完整的发布渠道。它的报告明确设置了`releaseAcceptance: false`，即使该计划是`VERIFIED`。 `release-acceptance.yml`工作流程仍然使用影子装置，而不是真正的构建、打包、启动或升级收据。

CLI要求`--evidence-root`验证保留的证据。文件解析为`<evidence-root>/<artifact_id>/<member>`并散列为SHA-256。没有证据的PASS记录、丢失或更改的文件、不安全的路径或符号链接都会阻止验证。丢失的文件并不等同于空的成功日志。现有的SHA/run/attempt检查保持独立：匹配的字节无法挽救陈旧的收据。文件完整性并不是执行真实性或工件升级的证明。

### 静态扫描库存

版本化的 npm-alias 库存和静态扫描成员资格位于`config/quality/gate-manifest.json`中。运行`npm run check:gate-manifest`以验证脚本名称和针对`package.json`的确切命令；添加、删除和命令漂移都会使本地挂钩和CI中的更改分类作业失败。别名不是工作流作业、矩阵实例或测试用例：这些计数不得以可互换的形式呈现。

使用`npm run quality:scan -- --list`或`npm run quality:scan:fast -- --list`检查选定的别名而不执行它们。运行程序调用 npm 入口点，因此其运行时（包括配置的Bun ）被保留。清单将这些配置文件之外的别名记录为单独调用的，并且在只读扫描配置文件中禁止维护命令。

这些配置文件仅涵盖静态扫描。他们不证明产品测试、覆盖范围、包装、外部检查或候选者的完全发布验收。工作流准入使用链接的`config/quality/admission-policy.json`和`scripts/quality/admission-verdict.mjs`。发布观察者资料保持独立；独立检查其适用的支票和收据。完整观察者的静态命令在`config/quality/release-green-static-profile.json`中声明，包括`audit:deps`、突变测试选择和翻译检查。加载程序根据package.json和建模CI/Quality声明验证 npm 命令；它拒绝漂移，而不是将 shell 标记作为参数执行。所需的扫描仪SKIP/INCOMPLETE输出无法建立PASS。该配置文件记录其外部排除，并且不会替换托管覆盖范围、测试矩阵、包或部署证据。下面的散文清单仅供参考，并不是门实际运行的证据。

脚本位于`scripts/check/` （策略门）和`scripts/quality/` （棘轮引擎）下。 CI的事实来源是`.github/workflows/ci.yml`。

### 发布PR快速路径 (`quality.yml`)

`.github/workflows/quality.yml`补充了main/release PRs上的CI，推送到`main`、调度和合并组。 PRs使用路径过滤的快速检查。永久禁用的重复构建已被删除；真正的build/package/boot检查保留在CI中。单元套件和 vitest 仅在CI （`Unit Tests (N/16)`和`Vitest`）中运行。

| 工作                                             | 范围                                                                                | 阻塞           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API文档参考和文档全部                                                | 是的           |
| `Fast Quality Gates`                             | 代码PRs；静态检查没有ci.yml作业运行、新代码棘轮、 TS7棘轮、被遗忘的同级测试（建议） | 是的           |
| `Impacted unit tests (TIA shadow)`               | 代码PRs；该单元测试变更影响，作为#8084的证据（在`Gate / Quality`之外）              | 不             |
| `Merge integrity (changelog + generated skills)` | 非草稿PRs；变更日志和生成的技能同步                                                 | 是的，包括叉子 |

#### 忘记兄弟姐妹测试报告

`npm run check:forgotten-sibling-tests`作为`Fast Quality Gates`的咨询步骤运行，并重用测试影响图背后的导入解析器。对于每个更改的生产模块，当拉取请求差异中缺少候选测试时，它会报告确定性`changed module/symbol -> static consumer -> candidate sibling test`链。 Markdown 摘要和JSON结果将保留为`forgotten-sibling-tests`工作流程工件，以便在任何阻止推出之前进行校准。

桶再导出和动态导入仅用于分辨率诊断；他们绝不会造成阻碍性的发现。在`config/quality/forgotten-sibling-allowlist.json`中查看异常情况。每个条目必须命名消费者和候选测试，给出具体的理由，并链接GitHub问题或拉取请求。格式错误的条目无法关闭。异常无法抑制已删除的候选测试或添加`.skip`/`.todo`的差异；断言弱化和其他屏蔽仍然由独立阻塞的`check:test-masking`门拥有。

### 职位： `lint`

运行以将PRs中的代码更改为`main`或`release/**`。失败时块合并。

| 脚本（`npm run ...`）             | 验证                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 阻塞                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `check:node-runtime`              | Node.js版本在支持范围内                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 是的                                |
| `check:cycles`                    | 跨所有`src/` + `open-sse/`的循环导入（基于 AST，tsconfig `paths`已解决）。只要存在任何循环（自#15281以来失败关闭），Bare 就会退出 1 并列出SCCs。 `check:cycles:ratchet` （ CI运行的）当计数超过`quality-baseline.json` —中的`metrics.cycles`上限时阻塞，当前为14， `direction: down`，因此它只能下降（#15159 G-01/G-02）                                                                                                                                                                                                                                                                                                                                                                   | 是（棘轮）                          |
| `check:boundary`                  | `open-sse → src` coupling: unique file-to-file imports from the engine into the app (`scripts/quality/measure-boundary.mjs`; the edge list is the v4 core/module-split remediation backlog). Bare = advisory report (same as `quality:boundary`). `check:boundary:ratchet` (what CI runs, also in the `quality.yml` fast-gates ratchet loop) blocks when the count exceeds the `metrics.boundaryOpenSseToSrc` ceiling in `quality-baseline.json` — seeded at the measured 771, `direction: down`; `--update` only lowers it; base-relative on PRs (`--base-ref`, see below)                                                                                                                | 是（棘轮）                          |
| `check:route-validation:t06`      | 所有路由上都存在Zod架构（第 6 层策略）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 是的                                |
| `check:any-budget:t11`            | `@ts-expect-error // any`数量不超过预算（Tier 11 catraca）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是的                                |
| `check:provider-consistency`      | `providers.ts`中的每个提供者在`providerRegistry.ts`中都有一个匹配的条目（反之亦然，在允许列表中）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是的                                |
| `check:model-lifecycle`           | 三个手动维护的路由表与签入的生命周期快照（#11503）保持一致： `FITNESS_TABLE` （`taskFitness.ts`）没有获得`REGISTRY`可以路由的退休ID；每个`BUILT_IN_ALIASES`目标都存在于`REGISTRY`中，但不存在于退休 ID 快照中； `REGISTRY`中的每个已退休 ID 都会转发或列在`allowedRetiredInCatalog`中；并且该快照中没有出现已停用的`DEFAULT_DEGRADATION_MAP`源或目标。这并不能证明模型当前由实时上游提供服务。离线—与`config/quality/model-lifecycle.json`进行比较，使用`npm run quality:refresh-model-lifecycle`手动刷新（网络；未连接到CI）。 `allowedRetiredInCatalog`是一个燃尽棘轮：仅添加具有跟踪问题的条目。                                                                                        | 是的                                |
| `check:fetch-targets`             | 客户端`src/`中的每个`fetch("/api/...")`都会解析为真正的`route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 是的                                |
| `check:deps`                      | 存储库中每个`package.json`的所有`npm install` -able依赖项都在`dependency-allowlist.json`中；新的未固定或已标记的包裹                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是的                                |
| `audit:deps`                      | 对所有五个独立锁定文件（root、 Electron、 OpenCode插件v1/v2和提供程序）进行 npm 审核。高级别和关键建议会阻止更改这些根的`package.json`或`package-lock.json`的拉取请求，以及每次非 PR 运行（每晚发布绿色打开基红色）；其他拉取请求会收到警告。 `config/quality/dependency-audit-exceptions.json`中经过审查的过期异常（与`check:vuln-ratchet`共享）可以涵盖仅开发包的列出的非关键建议；请参阅下面的“依赖项建议例外”。缺失或失败的审计是INCOMPLETE和 block。保留每个范围的锁哈希值和报告。                                                                                                                                                                                                    | 是的                                |
| `check:lockfile`                  | 每个跟踪的`package-lock.json` （根、 Electron和OpenCode软件包）的完整性— https 注册表、完整性哈希值、与软件包名称匹配的地址、无主机覆盖                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 是的                                |
| `check:licenses`                  | 生产依赖项的SPDX许可证白名单                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 是的                                |
| `check:tracked-artifacts`         | 没有构建工件/提交的`node_modules`符号链接（也在 husky 预提交中运行；预推送有意为轻— #6716）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 是的                                |
| `check:ai-attribution`            | PR提交、标题或正文中没有AI/bot `Co-Authored-By`预告片或 AI 生成页脚—硬规则#16 （在PR→ `release/**` — `quality.yml`快速门循环中读取事件负载， PRs —无操作和`ci.yml` lint 中PR→ `main`的仅 PR 步骤；还有 husky `commit-msg`钩子；允许人类合著者； #14436）                                                                                                                                                                                                                                                                                                                                                                                                                                   | 是（如果适用）                      |
| `check:vitest-exclusions`         | 每个Vitest排除都会命名一个跟踪问题并出现在`config/quality/vitest-exclusions.json` (#13204) 中                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 是的                                |
| `check:file-size`                 | 源文件（ `src/`、 `open-sse/`、 `electron/`、 `bin/`中的`.ts`/`.tsx` ）保留在`cap`中，测试文件（`*.test.ts(x)`）保留在`testCap`中；冻结在`file-size-baseline.json` (`frozen` / `testFrozen`) 中的文件不得超过其记录的大小                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是的                                |
| `check:error-helper`              | executors/handlers中的错误响应使用`buildErrorBody()` / `sanitizeErrorMessage()` （硬规则#12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 是的                                |
| `check:migration-numbering`       | 迁移文件名：旧的`001`–`241`系列被冻结，新文件为`YYYYMMDDHHMMSS_<description>.sql`。针对PR基础，它拒绝已删除的迁移、没有兼容性条目的重命名迁移，以及最终架构无法交换的无序或已编辑的迁移。当提交在`src/lib/db/migrations/`下暂存文件时，也会在 husky 预提交挂钩中运行（仅限名称、重复项和冻结系列；与基础的比较保留在CI — #20578中）                                                                                                                                                                                                                                                                                                                                                        | 是的                                |
| `check:public-creds`              | `publicCreds.ts`之外没有文字OAuth `client_id`/`client_secret`或 Firebase Web 密钥（硬规则#11）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 是的                                |
| `check:db-rules`                  | `src/lib/db/`模块之外没有原始SQL ；没有从`localDb.ts`进口桶（硬规则#2/#5）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 是的                                |
| `check:known-symbols`             | 在其调度表中注册的提供程序执行程序、路由策略和转换器与磁盘上的文件—没有孤立或未声明的符号                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是的                                |
| `check:route-guard-membership`    | 每条生成子进程的路由都按`isLocalOnlyPath()`分类（硬规则#15/#17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 是的                                |
| `check:test-discovery`            | 存储库中的每个`*.test.ts` / `*.spec.ts`文件都由至少一个测试运行程序收集（棘轮： `test-discovery-baseline.json`中的孤儿列表只能缩小）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是的                                |
| `check:test-tla-order`            | `tests/unit`下没有`node:test`文件注册测试，命中顶级`await`，然后注册更多（#18045；棘轮： `test-tla-order-allowlist.json`只能收缩）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 是的                                |
| `check:agent-skills-sync`         | 生成的代理技能工件与其源目录相匹配（无偏差）。释放模式检查每项技能；功能PR （`pr`模式）仅检查其编辑生成文本的技能—请参阅[生成的文件和派生基线](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 是（如果适用）                      |
| `check:provider-asset-provenance` | 提供者logos/assets带有记录的出处条目                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是的                                |
| `lint:json`                       | JSON配置文件解析并满足 repo lint 规则                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 是的                                |
| `typecheck:core`                  | TypeScript编译没有错误（仅建议警告）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 是的                                |
| `typecheck:noimplicit:core`       | 严格`noImplicitAny` —前瞻性；许多预先存在的调用站点仍然需要注释                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | **咨询**(`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`范围为`src/app/(dashboard)/**` (#7033) — `typecheck:core`的策划的 27 个文件允许列表不包括任何仪表板TSX，并且`next build`也从不对其进行类型检查（`next.config.mjs`设置`ignoreBuildErrors: true`），因此那里的孤立标识符回归（#6625/#6909）对CI是不可见的。与冻结的per-file/per-TS-code计数基线不同（`config/quality/dashboard-typecheck-baseline.json`，与`check:known-symbols`相同的过时执行模式） —只有超出基线计数的NEW错误才会通过门；当预先存在的错误被修复时，使用`--update`逐步降低。                                                                                                                                                                                           | 是的                                |
| `check:build-typecheck`           | 对`tsconfig.build.json` （`src`、 `open-sse`、 `packages`、 `bin`、 `scripts`、 `electron/**/*.d.ts`）进行整个应用程序生产类型检查，表面`typecheck:core`的 27 个文件白名单和仪表板门不包括在内。与`config/quality/build-typecheck-baseline.json`不同；新的或增加的每个（文件、代码）计数失败，较低的计数要求您进行棘轮调整。当运行包含新的或提升的对时， `--update`会拒绝，除非通过`--force-regressions`，并且拒绝新的静默文件，除非通过`--force-nocheck`，因此加宽基线以变为绿色并授予永久静默是两个单独的故意行为。裸露的`--force`被拒绝。还根据`config/quality/ts-nocheck-baseline.json`扫描`@ts-nocheck`的构建范围，因为使用它的文件根本不报告任何诊断信息，否则对每个门都是不可见的。 | 是的                                |

#### 两个类型检查程序的答案不同

`typecheck:core`和`check:build-typecheck`在不同的选项下编译不同的程序，同一个文件可以在一个中是干净的，而在另一个中则充满错误。

`tsconfig.build.json`设置`"strict": false`，因此`noImplicitAny`关闭。核心配置使用更严格的选项编译一个包含 27 个文件的允许列表，并遵循每个条目的导入图，因此从未出现在构建程序中的文件仍会在那里进行检查。

在判断文件是否被输入时，结果很重要：** `check:build-typecheck`下的零诊断并不意味着零**。从 26 个文件中剥离`@ts-nocheck`显示其中 23 个文件在构建程序中是干净的；其中 16 个出现了大约 120 个隐含的严格错误。在调用文件清理之前检查两者。

### 职位： `quality-gate`

在`lint`之后运行（它读取 lint 作业的ESLint报告），与单元分片和`test-coverage`并行：它不等待覆盖。失败时块合并。

| 脚本                         | 验证                                                                                                                              | 阻塞           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `quality:collect`            | 发出`quality-metrics.json` （ESLint warning/error从 lint 作业报告、 OpenAPI和 i18n UI覆盖率中计数；此作业中没有覆盖率报告）       | 是（棘轮上游） |
| `quality:ratchet`            | `quality-baseline.json`中除`coverage.*`之外的每个指标均未回归（`--allow-missing --except coverage.`； ESLint警告≤基线）           | 是的           |
| `check:duplication`          | 代码重复 (jscpd@4) 不超过`quality-baseline.json`中的基线                                                                          | 是的           |
| `check:complexity`           | 文件级圈复杂度不超过上限（核心ESLint `complexity` + `max-lines-per-function`）                                                    | 是的           |
| `check:cognitive-complexity` | 认知复杂度棘轮 (`eslint-plugin-sonarjs`) —单独ESLint通行证； CI将两者合并为单个`check:complexity-ratchets`步骤运行                | 是的           |
| `check:dead-code`            | 未使用的导出/文件棘轮（刀）与基线相比不会回归                                                                                     | 是的           |
| `check:compression-budget`   | 压缩基准预算—每引擎代币节省下限不得回归                                                                                           | 是的           |
| `check:type-coverage`        | 百分比型棘轮 (`type-coverage`) 不回归；很大程度上包含`typecheck:noimplicit:core`                                                  | 是的           |
| `check:codeql-ratchet`       | 打开CodeQL警报计数不会回归（通过`gh api`读取；无需令牌即可优雅跳过） —刷新节奏和手动触发：请参阅下面的“CodeQL棘轮”                | 是的           |
| `check:type-scale-ratchet`   | 套件类型比例：12 px 以下的尺寸和`src/`中的`font-bold`只会下降（`typeScaleSubFloorSizes`、 `typeScaleFontBold`）；也在预提交挂钩中 | 是的           |

#### `test-coverage`中的覆盖范围棘轮运行

`quality-baseline.json`的`coverage.*`指标不在`quality-gate`中进行判断。 `test-coverage`作业（“覆盖率”）在构建合并报告（`coverage/coverage-summary.json`）的步骤之后自行判断它们：

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>`保留名称以前缀开头的指标， `--except <prefix>`保留所有其他指标 (`scripts/quality/lib/metric-filter.mjs`)。使用`--only coverage.`收集器读取覆盖率摘要，而不读取其他内容：没有ESLint walk 也没有 lint 工件，因此`test-coverage`不依赖于`lint`。
- `test-coverage`中的运行是严格的：它没有`--allow-missing`，因此报告未携带的基线的`coverage.*`指标会使作业失败。不选择任何基线指标（前缀中的拼写错误）的过滤器会退出 2，而不是通过零指标。
- 基线的每个指标都由两个作业之一来判断； `tests/unit/build/quality-ratchet-coverage-split.test.mjs`读取基线和`ci.yml`，并且当两个切片重叠或遗漏度量时失败。

为什么拆分： `quality-gate`过去只是等待`test-coverage`来读取覆盖率摘要，这将整个工作置于CI关键路径的末尾，而它的`--allow-missing`将缺失的覆盖率报告变成了跳过的覆盖率棘轮。现在，无论单元分片或覆盖作业发生什么情况，确定性棘轮都会运行。覆盖率回归使`test-coverage`作业失败（检查“覆盖率”），不再是“质量棘轮”。

#### 单位覆盖范围：按分片合并

每个`test-unit`分片都会折叠自己的原始 V8 覆盖范围， `test-coverage`将 16 个结果折叠到决定的报告中。对于每个事件（拉取请求、推送、全队列候选、 `merge_group`、调度）：

- 每个分片都以原始 V8 覆盖率运行该套件，将其密封（`prepare-v8-coverage.mjs pack`），将密封的工件折叠成一个部分聚合（`prepare-v8-coverage.mjs merge-shard`，包含准入、验证和`prepare`使用的折叠）并将其上传为`coverage-partial-<attempt>-<shard>`。该部分包含折叠后的密封原始清单（`pack-manifest.json`，逐字节）。绿色碎片不上传任何其他内容；红色碎片仍将其原始文件上传为`failed-unit-coverage-<attempt>-<shard>`；
- `test-coverage`使用`select-v8-coverage.mjs <receipt> 16 partial`选择每个分片的生产者（分片的最新尝试，成功，完成了打包、合并和上传步骤：原始工件遵循的规则，根据其自己的接收策略`v8-shard-partial-provenance-v1`），通过工件 id 下载这 16 个部分，折叠它们（`prepare-v8-coverage.mjs combine`）并使用上面的阈值和覆盖范围呈现 c8 报告。

关闭失败。当以下情况发生时， `combine`在 c8 运行之前停止作业：部分丢失、另一次尝试、运行或候选、被更改（其打包或原始哈希）、是部分名称下的原始工件、不是收据选择的、与其他部分合并在另一个结帐根下、或者声明原始输入、字节或候选源（除了它所携带的密封清单之外）。 `prepare`和`merge-shard`拒绝原始工件名称下的部分，并且每个预期的分片必须带来检测覆盖。对密封清单的检查是声明性的：它证明部分和它所携带的清单一致，而不是部分是从那些原始文件折叠而来的，因此用匹配的清单再次伪造和密封的部分通过，就像之前通过的伪造的原始工件一样。 `tests/unit/build/v8-shard-partials.test.mjs`和`tests/unit/build/v8-partial-selection.test.mjs`固定拒绝； `tests/unit/build/ci-coverage-per-shard.test.mjs`固定工作流程并端到端运行其步骤。

在实际运行中测量（46251359087 和 46277472990）：部分权重为 25-29 MB，其中分片的原始工件权重为 2.6-2.8 GB。分片的运行时间要长 40-70 秒： `merge-shard`需要 55-90 秒，而它所取代的原始上传则需要 15-26 秒。通过内部合并测量的最慢分片花费了 27.8 分钟，大约比`test-unit`限制 35（每个事件）低 7 分钟。合并步骤有两个上限，因此挂起的合并会使该步骤失败，并且分片仍然保留其原始文件：该命令在作业 shell 内的`timeout --kill-after=30s 300`下运行，并且该步骤的 6 分钟`timeout-minutes`保留作为运行程序代理的后备程序。当候选人 b156 的分片 3 挂起时（作业 142010779551，30 分钟后在作业限制处取消），仅代理的上限没有触发。每个 V8 隔离的堆为 2048 MB ：主线程和最多 4 个验证线程保留在运行程序的 16 GB内，其中 8192 MB每个允许 40 GB。 `test-coverage`时间又回来了：它不再下载原始工件（126-259 s；211 MB部分而不是 21.8 GB），不再首先释放运行器磁盘（52-147 s；托管运行器在该步骤运行之前有 87 GB空闲），并且不再运行原始折叠，这使得 Merge +报告+ gateway take 711–764 秒； `combine`花了 26-29 秒。

**数字上有一处变化。**每个分片的折叠与每个函数的每个偏移处的执行计数上的每个原始输入的完整折叠一致（在该运行中比较了 87,079 个函数，没有一个具有不同的计数），等等语句、行和函数，它们是相同的。它对于如何嵌套相邻范围并不一致：合并库在每一步都会连接相等计数的相邻范围，因此嵌套取决于样本相遇的顺序，并且 c8 对每个范围计算一个分支。在那次运行中，每个分片折叠计数增加了 1,360 个覆盖分支，总共增加了 1,359 个分支：84.86% 变为 84.93%（+ 0.07 点）。这是该方法的一次性转变，而不是噪音：在 159 个原始文件的样本上，对完整折叠的相同输入重新排序最多将其分支计数移动到 10,838 个中的 5 个。因此，覆盖棘轮不会移动： `coverage.branches` （基线 65.08，方向向上）仅在下降时失败， `--require-tighten`是建议性的，而`_policy.requireTighten`是`false` （速度阶段）。基线是通过发布重新测量的，而不是通过此更改重新测量的。

**如何决定切换。**在切换之前，每个分片的合并在拉取请求的阴影中运行，紧邻完整折叠，并且`scripts/ci/compare-v8-coverage-shadow.mjs`比较了两者（工件`coverage-shadow-compare`，保留了 14 天）。它的`acceptable`还要求分支总数保持在测量的阶次噪声（参考的 0.05%）范围内，上面的嵌套差异通过构造超出了该范围，因此切换的标准是`equivalent`：相同的输入、脚本、函数和源映射，每个偏移处的相同计数，以及语句、行和函数相同。完整折叠（`prepare`，当没有命名任何种类时`select-v8-coverage.mjs`仍然服务）和比较保留供本地使用：以两种方式折叠相同的密封原始工件并进行比较。

**已知极限。**部分不携带转换证据，因此`combine`无法将一个分片的源布局投影到另一个分片上：它拒绝预先在不同的签出根 (`partial-checkout-roots-differ`) 下合并部分。托管跑步者在一条路径下签出，因此那里的分片永远不会不同。将拉取请求的测试分片发送到自托管槽的存储库变量（自 2026 年 10 月 28 日起关闭）在不同的路径下运行它们：打开后，每个此类拉取请求的覆盖作业都会因拒绝而失败，直到部分部分携带该证据 (`docs/ops/RUNNER_BOX.md`)。

已知一种情况会更改执行计数：带有计数的函数级样本（无块详细信息）。 V8 仅在从未运行过的情况下报告没有块详细信息的函数，并且在 171,000 个实际函数样本中没有出现任何带有计数的函数；增量合并将保留前两个此类样本的计数，因此结果将取决于哪个样本首先满足。

### 职位： `quality-extended`

混合作业，没有作业级别`continue-on-error`：通过`--ratchet`的步骤在测量回归与`quality-baseline.json`上失败。只有`check:circular-deps`和扫描仪安装步骤是建议性的（步骤级别`continue-on-error: true`）。外部扫描仪通过`gh release download`安装；当 gitleaks 不存在时， `check:secrets`会自跳过（退出 0），而`check:vuln-ratchet`、 `check:workflows`和`check:openapi-breaking`当测量缺失时会失败关闭。

| 脚本                     | 验证                                                                                                                                                    | 阻塞                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:circular-deps`    | 无循环依赖性 (dpdm)                                                                                                                                     | **咨询**                         |
| `check:bundle-size`      | 捆扎尺寸不超过上限；无法测量的尺寸也会失败                                                                                                              | **使用--ratchet进行阻止**        |
| `check:secrets`          | 如果二进制文件不存在，秘密扫描 (gitleaks) —会跳过                                                                                                       | **使用--ratchet进行阻止**        |
| `check:vuln-ratchet`     | 依赖项漏洞（osv-scanner）不会回归—如果未测量， `--ratchet`会像INCOMPLETE一样失败（退出 2）                                                              | **使用--ratchet进行阻止**        |
| `check:workflows`        | 工作流程 lint (actionlint + zizmor)； missing/broken扫描仪、无效报告或缺少棘轮基线会失败，如INCOMPLETE。有效的结果遵循选定的strict/advisory/ratchet政策 | 需要执行； zizmor 棘轮在CI中阻塞 |
| `check:openapi-breaking` | 针对固定事件提交的公共API合约（PR merge-base、push before、merge-group base； scheduled/manual checkout 第一个父级）；所需测量失败关闭                  | **使用--ratchet进行阻止**        |

#### 秘密扫描覆盖范围和 Git 历史记录

`check:secrets`扫描有界目录列表 (`SECRET_SCAN_DIRS`)，并在临时目录中扫描存储库根目录下的跟踪文件。该列表包括`tests/`和`docs/`。临时根目录使`node_modules/`和所有其他目录不受影响，因此门保持在作业的时间预算内。当这些位置之一从扫描中删除时，回归测试就会失败。测试装置和文档示例中的已知假值在`.gitleaks.toml`中单独列出，每个都有其原因；新值仍然算作一个发现。

完整的 Git 历史是**不是**按计划扫描。 CI工作树扫描覆盖了上面的每个跟踪位置，预提交`--staged`扫描覆盖了每个提交的暂存文件，但两者都没有声明历史覆盖范围。重复的`gitleaks git`历史记录将在每次运行时重新扫描每个历史 blob，需要为测试装置提供自己的基线，这些测试装置的路径自提交以来已发生变化，并且随着历史记录的增长而无限制地增长；该门不接受持续的费用。如果怀疑历史记录中有泄漏，请针对受影响的范围在本地运行`gitleaks git`并轮换凭证。

### 职位： `docs-sync-strict`

运行已承认的PRs到`main`或`release/**`中的文档或代码更改。失败时块合并。 `quality.yml`中的`docs-gates`作业也会针对这些更改运行`check:docs-all`。

| 脚本                           | 验证                                                                                                             | 阻塞                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | 依次运行下面 6 个子门的元门                                                                                      | 是的                        |
| ↳ `check:docs-sync`            | CHANGELOG和OpenAPI版本一致性， PR编辑根时严格`llm.txt`镜像，release模式下全镜像检查                              | 是的                        |
| ↳ `check:docs-counts`          | 散文中的计数（提供者计数、迁移计数等）。两种模式： `pr`功能PRs， `release`其他地方—请参阅下面的“派生值”          | 是的                        |
| ↳ `check:env-doc-sync`         | `.env.example`中的每个环境变量都记录在文档表中，反之亦然                                                         | 是的                        |
| ↳ `check:deprecated-versions`  | 标记明确归属于OmniRoute版本（3.6.x 及更早版本）。忽略日期。                                                      | 仅限`--strict`              |
| ↳ `check:doc-links`            | 文档中的内部降价链接解析为真实文件（`[text]`/`(path)`形式）                                                      | 是的                        |
| ↳ `check:fabricated-docs`      | 文档中引用的路由、环境变量、 CLI命令、挂钩名称和文件路径存在于代码库中。通过`--strict`硬门；没有标志的软故障。   | 是（通过CI中的`--strict` ） |
| `check:cli-i18n`               | CLI `t()`密钥存在于`bin/cli/locales/en.json`中（两种模式）； pt-BR / zh-CN / zh-TW 仅在发布模式下与`en.json`同等 | 是的                        |
| `check:openapi-coverage`       | OpenAPI规范至少涵盖真实路线的棘轮地板                                                                            | 是的                        |
| `check:openapi-security-tiers` | `openapi.yaml`中的安全层注释与`routeGuard.ts`分类一致                                                            | **阻塞（单向）**            |
| `check:openapi-routes`         | `openapi.yaml`中的每条路径都会解析为真正的`route.ts` （反幻觉）                                                  | 是的                        |
| `check:docs-symbols`           | `docs/**/*.md`中的每个`/api/...`引用都会解析为真正的`route.ts` （反幻觉）                                        | 是的                        |
| `i18n translation drift`       | `docs/i18n/**`镜像 vs `.i18n-state.json` —关于PRs的咨询（镜像通过翻译波刷新），严格推送和每晚                    | **咨询**上PRs               |

#### 翻译镜像是派生文件（PR模式与release模式）

翻译wave（`docs/i18n-*` / `chore/i18n-*`，包括预定的`i18n-mirror-refresh.yml`）和发布刷新重写翻译镜像和`.i18n-state.json`。更改根`llm.txt`的功能PRs也会提交其机械副本。镜像门通过`scripts/check/lib/gateMode.mjs`按以下顺序解析其模式： `--mode=pr|release`、 `OMNIROUTE_GATE_MODE`，然后是 Actions 事件。本地运行默认为`release`。

- `check:docs-sync`在发布模式下运行每个检查。 PR模式检查package.json/OpenAPI版本、根CHANGELOG标题和取代的文档。在`config/quality/derived-paths/*.json`中声明为翻译编写器的头分支严格运行两个镜像检查。编辑`llm.txt`或其副本的PR运行严格的`llm.txt`检查，编辑翻译的CHANGELOG镜像的PR运行严格的CHANGELOG检查。两个文档作业都使用 Actions PR合并提交的第一个父级作为 diff 基础。当PR更改根`llm.txt`时，运行`node scripts/i18n/sync-llm-mirrors.mjs`并提交根更改的输出。对于其他PRs一致性检查在每个镜像都存在时容忍继承的`llm.txt`漂移，保留其`---`分隔符并携带根主体或大多数镜像共享的主体。
- 当提交的副本与基本版本的复印机输出（包括其区域设置标头）匹配时，`check:pr-derived-paths`允许这些机械副本与根`llm.txt`更改一起进行。其他翻译遵循现有的派生族规则。
- 预提交挂钩运行`check-docs-sync.mjs --mode=pr`因为普通本地运行默认为发布模式，其中从基础继承的陈旧镜像将阻止每个后续提交，直到转换波运行。相同的规则适用于由 Husky 钩子运行的任何模式感知门，钩子传递`--mode=pr`和释放模式运行提供严格的判决。
- 镜像内容单元测试（`tests/_helpers/mirrorFreshness.ts`： `cycle-docs-mirror-contract`、 `resilience-pre-dispatch-docs-mirrors`、 `cli-env-quality-docs-mirrors`、 `docs/*-locales`） —发布模式断言每个区域设置。 PR模式根据`.i18n-state.json` （整个文件哈希，或测试引脚的部分记录的部分哈希）仅断言英文源当前的镜像，并有理由跳过过时的镜像。 `target_hash`来源检查在两种模式下针对每个区域设置运行。新鲜度是每个`##`加上一个空格部分，单位`run-translation.mjs`哈希；较长的部分（该文件的门库存大约是其中的一半）意味着其中的任何编辑都会使这些镜像变得陈旧，并且它们的 PR 模式断言会跳过，直到下一波。英文源不再包含的锚点会退回到整个文件比较。
- `i18n translation drift` —关于PRs咨询，严格推送、夜间和发布削减，因此过时的镜像无法在发布中发布。

`scripts/i18n/sync-llm-mirrors.mjs` （也导出为`syncLlmMirrors()`，带有`--dry-run`）重写PR中的`llm.txt`镜像，从而更改其源。发布刷新、翻译波和预定的`i18n-mirror-refresh.yml`也运行它。计划的刷新通过试运行检测继承的漂移并在`check:docs-all`之前同步副本。

`docs/diagrams/`下的 12 个README SVGs已生成（`scripts/docs/gen-readme-<name>.mjs`； `npm run docs:readme-diagrams`重新生成所有这些）。每个都有一个字节比较单元测试（`tests/unit/docs/readme-*-svg.test.ts`、 job `test-unit`），当提交的文件在发布模式下过时时，该测试会失败；在PR中， `check:generated-artifacts`判断PR编辑的SVG，并且基础的漂移留给发布刷新（请参阅[生成的文件和派生基线](#generated-files-and-derived-baselines-written-at-release)） —和`check:docs-counts`从其`<text>`节点—读取规范数字，这就是大纲步骤将文件中的每个大纲字符串保持为不可见`<text>`原因。 SVG规范数字检查读取`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) 中列出的文件： `docs/diagrams/readme-hero.svg`、 `free-tier-budget.svg`、 `promise-pillars.svg`、 `comparison-table.svg`、 `cli-terminal.svg`、 `tier-cascade.svg`，以及`public/images/tier-flow-dark.svg`和`tier-flow-light.svg`；永久免费、目录条目、循环池和评分因素声明也为`promise-pillars.svg`、 `free-tier-budget.svg`和`strategies-grid.svg`。这些生成器绘制的计数（提供程序总数、 MCP工具、路由策略、永久免费提供程序等）来自`docs/reference/derived-facts.json`到`scripts/docs/readmeFacts.mjs`的事实快照，而不是来自文字，因此在任何分支上重新生成图表都会重现提交的文件。 `free-tier-budget.svg`从同一快照（`code.freeTierBudget`，事实探测记录的目录摘要）中提取行，因此对`FREE_MODEL_BUDGETS`的更改会在下次刷新时到达卡，而不是将CI变成红色。

### 派生值： `pr`和`release`门模式

功能PR永远不会写入取决于其基础状态的值：提供者、迁移、MCP 工具和策略计数、 README SVG数字、事实快照。一步重新计算所有`npm run release:refresh-derived`，由发布版本和每晚派生刷新PR运行。所以**在版本之间，基础设计位于实时代码后面**，并且在同级添加提供者后，将树与实时代码进行比较的门或测试将在每个PR上显示为红色。因此，判断派生值的门以两种模式之一运行，由`scripts/check/lib/gateMode.mjs`解析（第一个匹配获胜）：

1. `--mode=pr|release`在命令行上；
2. `OMNIROUTE_GATE_MODE`环境变量（`pr`或`release`）；
3. 自动，来自GitHub Actions 事件：头不是`release/v*`、 `merge_group`或`omni-queue/**` → `pr`的`pull_request` ；其他一切（推送、调度、调度、发布PR `release/v* → main`、任何本地运行） → `release`。

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) 在每种模式下会失败：

| 模式      | 失败                                                                                                                                                                                                                           | 需要活生生的事实 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `release` | 每次检查，严格平等地对待从树中收集的事实（门始终具有的行为）：过时的计数、版本、覆盖范围或SVG编号是STRICT漂移                                                                                                                  | 是的             |
| `pr`      | 只有所做的更改与具有相同声明提取器的PR基础不同：(1) 该检查和文件的基础中不存在托管值（“PR编辑了托管数字—将行恢复到基础文本”）； (2) 底座承载和头部损失的要求索赔。不需要事实的内容不变量在发布模式下运行；列出并跳过仅发布检查 | 不               |

代理指令文件携带**不**派生计数： `AGENTS.md`、 `llm.txt` （及其`docs/i18n/*/llm.txt`副本）、bs `AGENTS.md`分支、 `open-sse/services/AGENTS.md`、 `src/shared/constants/agentSkills.ts`、 `skills/README.md`和每个`skills/*/SKILL.md`都指向源（例如`src/shared/constants/routingStrategies.ts`中的`ROUTING_STRATEGY_VALUES` ）并指向`npm run facts`。在两种模式下，不变的“无派生计数（代理指令文件……）”都会导致计数失败（提供者、迁移、 MCP工具和范围、路由策略、评分因素、模式包），因此发布刷新永远不必重写指令文件。

在`pr`模式下，编写者分支可以编辑托管值： `chore/derived-*` （夜间刷新PR）、 `release/v*`以及平移波`docs/i18n-*`和`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)。队列批次（`merge_group`、 Mergify Drafts 、 `omni-queue/**`）不会再次判断：它们将PRs与已经判断的门一一求和。

退出代码： `0` clean · `1` STRICT漂移（或使用`--strict`进行软漂移）或托管值违规 · `2`基础设施—无法收集代码事实（tsx 探测失败或超时；超时为`OMNIROUTE_FACTS_TIMEOUT_MS`，默认为 600000 毫秒），或者在CI中，无法解析PR diff 基数。退出 2 绝不是文档分歧：重新运行作业或修复环境。

每种模式运行的位置：

| 在哪里                                                                         | 模式                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 功能PR — `ci.yml`作业`docs-sync-strict`、 `quality.yml`步骤“文档准确性”        | `pr` （自动）；该作业将基础作为`BASE_SHA`传递并使用`fetch-depth: 2`进行检查                                                                                              |
| `merge_group`、 `omni-queue/**`候选者、合并列车的完整登机口列表                | `pr`                                                                                                                                                                     |
| 发布PR (`release/v* → main`)、推送、计划和手动运行                             | `release`                                                                                                                                                                |
| 发布-绿色 (`scripts/quality/validate-release-green.mjs`)                       | HARD项目与`OMNIROUTE_GATE_MODE=pr`一起运行（“底座坏了吗？”）； DRIFT项`derived-refresh`运行`npm run release:refresh-derived -- --check` （严格来看，永远不会打开基红色） |
| 发布（`/generate-release`阶段 0a 和 1；技能连接是单独的所有者批准的更改）      | `npm run release:refresh-derived`写入派生文件；发布PR自己的检查然后在`release`模式下运行                                                                                 |
| `nightly-derived-refresh.yml` （每日，最高`release/vX.Y.Z`，在发布冻结下跳过） | `npm run release:refresh-derived -- --profile=nightly`;在差异上，它使ONE PR从`chore/derived-refresh`保持打开状态；从不合并                                               |

其背后的命令：

- `npm run facts`每个派生数字打印为JSON (`scripts/release/facts.mjs`)。 `--key=code.mcpTools`打印一个值， `--snapshot`读取已提交的快照而不是实时树。当无法收集到事实时，退出2。
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) 一次性重新计算派生文件，按以下顺序（ `--only=`的步骤 ID）： `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`)、 `facts` （快照）、 `docker-pulls`、 `numbers` （应用于文档的计数门重写计划，然后传送到它们的`docs/i18n/`镜像）、 `readme-diagrams`、 `skills` （生成`SKILL.md`）、 `e2e-timings` （跳过，直到树发送`syncE2eTimings`）、 `ui-keys` （修剪`en.json`删除的键，并且使用`--rewritten-since=<ref>` —默认`origin/main` —重新排队自上次发布以来重写的英文值；这些值由环境中或`.env` （`OMNIROUTE_TRANSLATION_*`，仅读取这些键）或Google引擎中配置的后端在同一运行中进行转换。如果没有后端，它永远不会写入`__MISSING__`标记：发布配置文件失败，夜间跳过键， `--allow-untranslated`将它们写入目的）、 `llm-mirrors`和`verify-generated` （写入后，发布模式下的`check:generated-artifacts`和`check:agent-skills-sync`必须通过；在`--check`中跳过，当`--only`忽略它时；失败是退出 2）。 `changelog`步骤是选择加入的（`--with-changelog`，仅发布配置文件）。 `--profile=nightly`从不触及版本声明。使用`-- --check`，当任何文件发生更改或托管值需要手动编辑（列出两者）时，它不会写入任何内容并退出 1；基础设施故障时退出 2。 `--json`将结果打印为JSON。 `docker-pulls`步骤将Docker Hub 上的`diegosouzapw/omniroute`和`cheaperinference/omniroute`的拉取计数相加，并将格式化的徽章写入`docs/badges/docker-pulls.json`。在`--check`中会跳过该步骤，如果Docker Hub 请求失败，则刷新将继续，并且任何现有徽章文件保持不变。
- `docs/reference/derived-facts.json`是上次刷新所使用的事实的快照。只有刷新才会写它。 README SVG生成器读取它，PR-time 单元测试将提交的文档和生成的文件与它进行比较— never 与实时代码。该套件的单一实时比较是`tests/unit/check-docs-counts-sync.test.ts`中的“发布刷新关闭循环”：根据实时事实，应用于内存中的刷新重写计划不会留下任何未报告的STRICT漂移，并且重新规划不会改变任何内容。

要在本地重现（本地运行默认为`release`）：

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

如果没有可解析的基础（没有`BASE_SHA`/`BASE_REF`，没有本地`origin/release/v<version>`），本地`pr`运行会打印警告并跳过差异而不是失败。

### 职位： `i18n-ui-coverage`

| 脚本                              | 验证                                                                                                                                  | 阻塞               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `check-ui-keys-coverage` （内联） | UI i18n 密钥覆盖率为≥ 65%                                                                                                             | 是（两种模式）     |
| `check:ui-icu`                    | 每个UI目录的每条消息都用`IntlMessageFormat`编译                                                                                       | 是（两种模式）     |
| `check-ui-value-drift` （内联）   | 重写的英语**价值**不留下过时的翻译                                                                                                    | 是（仅限发布模式） |
| `check-new-key-coverage` （内联） | 一个**新的**英文密钥在每个语言环境中都被翻译— `__MISSING__:`标记被拒绝                                                                | 是（仅限发布模式） |
| `check-key-completeness` （内联） | 每个UI目录（以及每个`--catalog=cli`目录） CLI准确地携带其`en.json`的密钥集；在`pr`模式下， PR在合并基础上针对自身更改的每个目录       | 是（两种模式）     |
| `check-translation-ratio`         | 每个语言环境的实际翻译比例（与英语相同/占位符/允许列表之外的缺失部分）不得超过`config/quality/i18n-translation-baseline.json` + slack | 是（仅限发布模式） |

需要`fetch-depth: 0` —值漂移门将`en.json`与合并基础进行比较。

**两种模式（自2026年11月13日起）。**功能PR添加或重写`en.json` （和`bin/cli/locales/en.json`）中的键，并且不涉及其他语言环境； `check:pr-derived-paths` （工作`pr-test-policy`、家庭`config/quality/derived-paths/translation.json`）无法满足PR的功能。其他语言环境在每个版本中由`release:refresh-derived`完成一次，它在`scripts/i18n/sync-ui-keys.mjs`中调用`syncUiKeys()` （添加缺失的键、修剪掉的键、用`rewrittenSinceRef`标记重写的英语的翻译、翻译），或通过翻译 Wave 完成一次。门从`scripts/check/lib/gateMode.mjs`读取模式：在`pr`模式（功能PRs、 `merge_group`、 `omni-queue/**`）中，上面的释放模式门打印`SKIP reason=pr-mode`并退出 0；在`release`模式下（发布PR，推送到`main`， `workflow_dispatch`，本地运行），它们像以前一样严格，并且在发布PR上，差异感知者得到`BASE_REF=origin/main`，因此它们判断循环添加或重写的每个键。使用`--mode=pr`在本地预览功能 PR 判决。

不会跳过在`pr`模式下仍然更改语言环境目录的PR （翻译波、发布刷新、仅翻译修复）： `check-key-completeness`会根据合并基础 (`scripts/i18n/lib/touched-catalogs.mjs`) 上的同一目录来判断它更改的每个目录，并在目录丢失的键、 `en.json`缺少的键、真正的翻译变成`__MISSING__:`标记或英文文本、或者不再插入PR未触及的英文字符串的placeholders/tags的值上失败。 PR中新的目录必须携带整个`en.json`密钥集。对于PR涉及的目录，这涵盖了比率和 CLI 奇偶校验门将看到的内容。

语言环境奇偶校验单元测试（`cli-i18n-catalog`、 `i18n-pt-br`、 `i18n-vi-completeness`、 `i18n-placeholder-parity`）通过`tests/_helpers/localeParityMode.ts`遵循相同的模式：在`pr`模式下，它们跳过键奇偶校验断言，并让发布刷新其英语自合并基础以来发生变化的键的占位符奇偶校验（单元测试作业的浅签出无法读取时的每个键）。那个帮手就是**仅有的**批准的模式条件跳过： `check:test-masking`计算`.skip(`和`{ skip: true }`，但不计算它返回的计算`{ skip: "<reason>" }`，因此`tests/unit/locale-parity-mode.test.ts`固定允许使用它的测试列表—添加一个是对该列表的审查编辑。

#### `check-ui-value-drift` —陈旧翻译门

捕获其他门在结构上看不到的国际化回归：英语值被重写，并且从_先前_英语派生的翻译保留下来，因此非英语用户继续阅读措辞自信、现在错误的副本。

这是真的发货了。当Antigravity登录助手登陆（#5203）时， `oauthModal.googleOAuthWarning`被重写；** 43 个语言环境中的 39 个**保留文本告诉操作员“复制完整的URL并将其粘贴到下面” —是该提供者无法完成的流程。直到#8463才注意到它，因为：

- `sync-ui-keys`仅回填以下键**缺席的**，从来没有那些**陈旧**;
- `check-ui-keys-coverage`计算密钥_存在_，因此过时的翻译分数被覆盖；
- `check-translation-drift`跟踪`docs/i18n/<locale>/**.md`文档镜像—它从不读取`src/i18n/messages/*.json`。它在作业`docs-sync-strict`中运行：对PRs进行咨询，对推送和每晚严格；平移波刷新了镜子，而不是特征PR。

**差异感知，不支持基线。**它将合并基础上的`en.json`与工作树进行比较；对于每个英文值发生变化的键，任何仍保留未更改翻译的语言环境都是陈旧的。这是故意的**冻结先前存在的债务**— a diff 无法揭示长期翻译来自哪个古英语，因此门仅判断当前更改涉及的内容。另一种方法（每个键的哈希基线）将花费~ 600 KB生成的文件，3 ×最大的现有基线，在每个 i18n PR上搅动。

满足它的方法有两种：

1. 更新受影响的翻译，或
2. 将它们设置为`__MISSING__:<new english>` —运行时然后提供更正后的英语（`src/i18n/request.ts::deepMergeFallback`、 #7258）和用于翻译的密钥队列。

如果字符串的**意义**改变了，更喜欢**重命名密钥**：新密钥无法继承过时的翻译。这就是#8463使用的模式。

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

当无法读取基本目录时使用`SKIP reason=base-unresolved`退出 0（没有基本引用的浅克隆），镜像`check-openapi-breaking`。仅发布模式： PR重写英文并停在那里；版本刷新标记了它留下的翻译（`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`，相同的`findStaleTranslations`）。

### 职位： `i18n`

完整的 i18n 验证矩阵（每个区域一项作业）。整个工作都是咨询性的。

| 脚本                            | 验证                     | 阻塞                                          |
| ------------------------------- | ------------------------ | --------------------------------------------- |
| `validate_translation.py quick` | 每个语言环境的翻译完整性 | **咨询**（`continue-on-error: true`整个工作） |

### 职位： `pr-test-policy`

仅在拉取请求上运行。

| 脚本                   | 验证                                                                                             | 阻塞 |
| ---------------------- | ------------------------------------------------------------------------------------------------ | ---- |
| `check:pr-test-policy` | 更改`src/`、 `open-sse/`、 `electron/`或`bin/`中的生产代码的PRs必须包含或更新测试（硬规则#8）    | 是的 |
| `check:test-masking`   | 更改的测试文件不会减少净断言计数或添加`assert.ok(true)`同义反复                                  | 是的 |
| `check:pr-evidence`    | PR主体引用了test/VPS变更证据（通过 greping PR散文—脆弱化来机械化 Hard Rule #18，请参阅 Backlog） | 是的 |

### 职位： `test-vitest`

在`build`之后运行。失败时块合并。

| 套房             | 验证                                       | 阻塞                                                                        |
| ---------------- | ------------------------------------------ | --------------------------------------------------------------------------- |
| `test:vitest`    | MCP服务器、 autoCombo、缓存— vitest 运行器 | 是的                                                                        |
| `test:vitest:ui` | UI组件测试— vitest runner                  | **阻塞**—预先存在的故障在`vitest.config.ts`中被明确排除；新的失败使工作失败 |

### 职位： `test-doc-pinned`

在拉取请求上运行，无需更改文档或消息目录的代码（`code != 'true'`和`docs == 'true'`或`i18n == 'true'`）。失败时阻止合并（准入条件`pr-without-code`，它镜像作业的`if`）。

这样的PR会跳过单元、 Vitest和集成作业，但某些测试将文档或目录读取为文件（`AGENTS.md`、 `docs/ops/OMNI_QUEUE.md`、 `docs/openapi.yaml`、 `src/i18n/messages/en.json`）。直到 2026 年 11 月 28 日，它们仅在全队列批次中运行，其中破坏一个的 docs PR将整个批次变成红色。

| 脚本                                          | 做                                                                                                                     |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 列出命名已更改文档或目录或包含它的目录的跟踪测试文件                                                                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | 使用`test:unit:ci:shard`、 `test:integration:ci`、 `test:vitest`和`test:vitest:ui`命令运行该列表，从`package.json`读取 |

更改的文件是从拉取请求的合并提交中读取的，第一个父级针对合并（`git diff --name-only --no-renames HEAD^1 HEAD`）： PR在基本提示之上更改的内容，以及重命名的两个路径。该作业不会命名任何事件SHA并且不会获取任何内容，如果签出不是双父合并，则作业会失败。

测试通过路径文字、导入（相对或通过`@/`和`@omniroute/open-sse/`别名）或通过插值模板来命名文件，其静态目录计数（`docs/i18n/${locale}/...`名称`docs/i18n`）。遵循一级帮助程序： `tests/`或`scripts/`下的非测试模块，用于命名更改的文件，并固定导入它或命名其路径的每个测试。这种选择在运行测试方面是错误的。此作业没有套件收集的文件（e2e 规范、子包的测试）会在作业摘要中列出，并且不会运行。

空选择会在任何安装之前结束作业。使用 diff 中的代码，作业会跳过：单元、 Vitest和集成作业运行每个测试。

选择仍然看不到什么，因此仍然仅在批处理中运行：

- 通过两个或多个帮助器模块（帮助器的帮助器）到达的文档；
- 由测试生成的脚本读取的文档，而不将脚本的路径命名为文字，或者由测试导入的`src/`或`open-sse/`下的模块读取。

### 每晚工作流程（预定、建议）

它们按照 cron 计划（和`workflow_dispatch`）运行，而不是在PRs上运行。一切都是咨询性的。

| 工作流程               | 验证                                                                                                                                                | 阻塞     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `nightly-property`     | 使用随机种子+高运行次数进行快速检查属性测试                                                                                                         | **咨询** |
| `nightly-resilience`   | 堆增长门、混沌故障注入、k6 load/soak                                                                                                                | **咨询** |
| `nightly-llm-security` | Promptfoo 注入防护（块模式） + garak 探针（在没有提供者机密的情况下跳过）                                                                           | **咨询** |
| `nightly-schemathesis` | OpenAPI contract fuzzing (schemathesis) against a live OmniRoute using `docs/openapi.yaml` — surfaces spec violations / unhandled 500s (Fase 8 B.4) | **咨询** |
| `nightly-mutation`     | Stryker 突变测试分数超过快速单位通道—幸存突变体表面弱断言                                                                                           | **咨询** |
| `nightly-compat`       | 支持的`engines.node`范围内的节点引擎兼容性矩阵                                                                                                      | **咨询** |

Release-Green (`nightly-release-green.yml`) 也在其预定的扫描中运行`check:fresh-install-natives`，而不是推送。它以`npm install -g omniroute`的方式解析我们声明的依赖项，无需我们的锁文件或`overrides`，并且不下载任何包。解析为多个版本的本机包是HARD。仅列出比`package-lock.json`更新的本机包。当 npm 无法解析时，该项目将报告为DRIFT、 `not measured`。

`tests/unit/build/package-rehearsal-contract.test.ts`将`ci.yml`、 `preview-artifact.yml`、 Release-Green 和`preflight-build.sh`保留在`npm-publish.yml`附带的软件包中：以相同的顺序更改其内容的相同脚本以及相同的引导选项。 `check:pack-boot`为其自己的包生成CLI命令，然后恢复提交的文件。

性能基线（堆、 TTFB、构建时间）被记录，而不是门控：请参阅[`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)。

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

全队列候选者（推送到`omni-queue/**`，请参阅[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ）获得与拉取请求相同的处理：两个工作流程都将候选者基础（`needs.changes.outputs.candidateBase`）作为`--base-ref`传递，并且`check:ts7-diagnostics-ratchet`也针对它运行。对于两个新代码门，比较基础是SHA本身，而不是顶部合并提交的第一个父级，因此批处理的每个拉取请求都会被判断。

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

- 供应链（来源、 SBOM、Trivy、记分卡）： [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` —按键设置奇偶校验门

`scripts/i18n/check-key-completeness.mjs` （`npm run i18n:check-keys`，工作`i18n-ui-coverage`）。将每个`src/i18n/messages/<locale>.json`的叶密钥集与`en.json`进行比较，并且在任何缺失或额外的叶上失败，无论密钥何时添加。 `__MISSING__:`占位符算作存在（它们的内容是比率门的事）。它是两个diff-based/percentage门的绝对补充： `check-ui-keys-coverage`强制每个区域设置 80% 的下限（ ~ 13,000 个中的 43 个缺失键仍读取 99.7%），而`check-new-key-coverage`仅判断PR添加到`en.json`的键。区域设置批处理是从其分支被剪切当天的`en.json`生成的，并在基础不断添加键的同时翻译数天；批次PR本身不添加密钥，因此当批次 1 (#13044) 在 9 个语言环境中缺少 43 个密钥，而批次 2 (#13660) 在 8 个语言环境中缺少 10 个密钥时 (2026-09-15)，两个兄弟姐妹都保持沉默。用`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`修复红色； `extra`叶子意味着源删除了它— `sync-ui-keys`删除了它（`--prune-extra`，默认值）。 `--warn`报告没有失败。 `--catalog=cli`对`bin/cli/locales` (`npm run i18n:check-keys:cli`) 进行相同的比较；这两个步骤都在 job `i18n-ui-coverage`中。绝对检查仅适用于发布模式：功能PR看到`SKIP reason=pr-mode`且修复在发布刷新或转换波中运行，而不是在功能PR中运行；更改语言环境目录的PR会根据合并基础对每个目录进行判断（请参阅作业`i18n-ui-coverage`下的“两种模式”）。

### `check-new-key-coverage` —新钥匙 i18n 门

`check-ui-value-drift`的兄弟姐妹。那个人抓住了一个英语值，那就是**重写**而它的翻译却被抛在了身后；这个抓住了一个英文键**额外**而有些地区从未收到过。

`check-ui-keys-coverage`无法看到此类：它对每个区域设置强制执行百分比下限，并且~ 13,000 个缺失键中的 11 个键的覆盖率保持在 99.9%。每种语言的百分比无法表达“此功能未翻译” —整个功能可以在没有文本的情况下登陆新的语言环境，并且永远不会移动数字。

它编码的事件：编排画布的第 3 阶段将其 11 个键翻译到当时存在的 42 个语言环境中。几个小时后，欧盟语言批次 (#13044) 将存储库带到了 51 个语言环境，而 9 个新成员 (`el`、 `et`、 `ga`、 `hr`、 `lt`、 `lv`、 `mt`、 `sl`、 `sr`) 从未收到它们。 `deepMergeFallback`用英文代替了缺失的键，因此故障模式是未翻译的UI而不是空白的UI — real，并且通过构造保持沉默。

就像它的兄弟一样**差异感知**，将合并基础上的英语与工作树进行比较，因此预先存在的间隙保持冻结，并且门不需要迁移即可打开。

**`__MISSING__:<english>`标记不满足它（自 2026-09-17 起）。**它曾经是记录的延迟—运行时回退到正确的英语—直到 2026 年 9 月 16 日的八个功能PRs添加了 61 个键并将标记标记到所有 65 个语言环境中而不是翻译：此门接受了每一个，没有任何东西阻止PRs，然后阻塞真实翻译比率门在每个人的发布提示上失败（pt-BR 3.2 % > 2.5 % + 0.5）。标记现在被判定为缺失翻译。仅自 2026 年 11 月 13 日起发布模式：功能PR看到`SKIP reason=pr-mode`，并且在发布PR (`BASE_REF=origin/main`) 时，门会判断周期添加的每个键。使用`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`修复发布刷新或翻译波中的红色，或与`npm run i18n:translate-new-keys`并行的所有语言环境（`scripts/i18n/translate-new-keys.sh`，分离安全，拒绝在没有`OMNIROUTE_TRANSLATION_*` env 的情况下启动）。必须为英文的密钥（固定的product/engine/flag名称）属于`scripts/i18n/untranslatable-keys.json`，切勿位于标记后面。 `vi`完全禁止标记（`tests/unit/i18n-vi-completeness.test.ts`）。

### `check-vitest-exclusions` —停车测试门

`vitest.config.ts`的`exclude`列表中的文件是一个未运行的测试，对于读取该树的人来说，它看起来像是覆盖范围。评论`// #8618 — pre-existing failure; remove this exclusion when fixed`后面累积了 62 个文件。问题#8618于 2026 年 8 月 11 日关闭，而它跟踪的列表从 45 个条目增加到 62 个，每个新条目都继承了一条指向死问题的评论。当列表最终被逐个文件（#13204）测量时，** 62 个中的 51 个通过了当前树，没有更改源代码**。

该门要求每一个解析为真实文件的排除项（a）命名跟踪问题并（b）以其测量状态出现在`config/quality/vitest-exclusions.json`中，因此添加一个是专用文件中的可审查差异，而不是在 60 条目数组中多一行。它故意不重新运行排除的测试—，这会花费~ 10 分钟并且属于定期作业；最后一次测量时的库存记录。
