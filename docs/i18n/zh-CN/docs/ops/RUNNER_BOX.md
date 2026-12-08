# Self-Hosted Runner Box Operations (.113 pool) (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

自托管池运行在**.113**框（`tomni-proxmox-113`）。自2026年10月18日起，每个OmniRoute跑步者都有**一个角色**、一个标签和一份memory/CPU预算，其大小取决于其工作负载的测量。 Turbopack插槽获取构建所需的内容；其他槽的尺寸根据其测量的峰值进行调整。仅当Turbopack构建与 Release-Green webpack 构建和 lint 作业同时发生时，该框才会过度使用；主机交换 (16 GB) 吸收了这一点，并且由于 pull-request 构建运行托管，因此Turbopack插槽大部分时间处于空闲状态：

| 跑步者               | 标签           | 角色                                                                                                                                             | `MemoryHigh` / `MemoryMax`  | `CPUQuota` |
| -------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | ---------- |
| `omniroute-113-5`    | `omni-build`   | Turbopack构建： `ci.yml` `Build` （仅限push/dispatch ）、 Docker amd64、 `npm-publish`、 `nightly-v4-build`、 `preview-artifact`、每晚 a11y 构建 | 56 GB / 60 GB （交换 0）    | 1600 %     |
| `omniroute-113-6`    | `omni-release` | 绿色发布 (`release-green` + `main-green`)，webpack 构建                                                                                          | 20 GB / 24 GB （交换 4 GB） | 800 %      |
| `omniroute-113-2`    | `omni-light`   | nightlies（Schemathesis、promptfoo、garak、k6）                                                                                                  | 12 GB / 16 GB （交换 4 GB） | 600 %      |
| `omniroute-113`      | `omni-light`   | 与上面相同的池                                                                                                                                   | 8 GB / 12 GB                | 400 %      |
| OmniHeuris, OmniMind | （他们的回购） | 仅限 Dependabot（每个峰值 155 MB ，2026-10-18）                                                                                                  | 4 GB / 6 GB                 | 各 200%    |

2026 年 10 月 18 日测量：

| 资源      | 价值                     | 这对于调度意味着什么                                                                                                                                                                                                                                                                                                           |
| --------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RAM / CPU | **78 GB / 32 核**        | Turbopack生产量达到峰值 49 GB无上限 (`tests/unit/ci-build-bundler-webpack.test.ts`)；在 Next 16.3.8 上，仅编译阶段就拥有~ 40 GB （ `next-build`中的 36 GB RSS加上 3 GB处的 17 个加载器工作线程，于 2026 年 10 月 18 日测量）； webpack 构建于~ 14–16 GB。一个Turbopack +一个 webpack 构建可以组合在一起；两个Turbopack构建没有 |
| 交换      | 16 GB                    | `omniroute-113-5`在关闭交换 (`MemorySwapMax=0`) 的情况下运行，因此失控构建会在其上限处被切断，而不是交换盒子                                                                                                                                                                                                                   |
| `/tmp`    | **12 GB tmpfs = RAM**    | 停在那里的任何东西都是记忆； 3小时后清扫剩菜                                                                                                                                                                                                                                                                                   |
| CPU       | 观察到 32 个核心负载 60  | 在配额之前，一个Turbopack构建 (~ 1166 % CPU) 加上同一个盒子上的覆盖套件使其他听众的心跳停止 (`The self-hosted runner lost communication`, #16853)                                                                                                                                                                              |
| 跑步者    | **7 位听众**(2026-10-28) | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7`还带有`omni-build`； `omniroute-113-3/-4/-8`已从存储库中删除 (2026-10-28)                                                                                                                                                                                                |

这些限制存在于每个单元的`/etc/systemd/system/actions.runner.<…>.service.d/override.conf`中（之前的值保留为`override.conf.bak-20261018`），并通过`systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` —实时应用，无需重新启动，因此不会影响正在运行的作业。标签是通过跑步者API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`) 更改的，也是实时的。

## 安装清理程序（一次性，在服务器上操作）

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron（root）：每 30 分钟运行一次，日志写入 /var/log/runner-janitor.log
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

必须安装 `lsof`：清理程序会通过一次打开文件快照来确认路径处于空闲状态，
然后才将其删除；如果没有该工具，它不会删除任何内容，并会明确说明
（退出码 1）。进行任何更改前，请先使用 `--dry-run` 试运行——它会准确打印将要
执行的操作，但不会改动任何内容。

每次运行时，它会执行以下操作：清理我们自己遗留的文件（`runner-*`、`omniroute-*`、
`next-build*`、`e2e-build.tar.gz`），在 **tmpfs 上超过 3 小时**以及磁盘上的
`_work/_temp` 中超过 24 小时后进行清理；终止运行时间超过 75 分钟的 `next-build`
（没有任何作业会运行这么久——2026-08-27，在 GitHub 已宣布某项作业丢失后，该作业
仍运行了 70 分钟）；清理单元已**停止**的 runner 中超过 48 小时的 checkout；
在磁盘使用率 ≥ 85%、内存 PSI `full/avg60` ≥ 10%，以及监听器数量超过
`MAX_ACTIVE_RUNNERS` 时发出警报（并细分为 omniroute/其他）。退出码 1 = 需要处理；
请查看日志。

75 分钟规则无法捕获 GitHub 已放弃但仍在运行的构建。当
`Runner.Listener` 无法续订其作业时，`_diag/Runner_*.log` 会显示
`POST request to …/renewjob timed out after 100 seconds`，API 会在最后一次成功续订后
约十分钟将作业报告为 `completed`（失败），而 `next-build` 会在没有关联作业的情况下
继续运行（2026-10-18：#17066 的 Build 在 19:43 被标记为失败，但五分钟后其构建仍
占用 40 GB）。在最新的 `_diag/Worker_*.log` 中确认 ref，然后仅按 PID 对构建进程树
发送 SIGTERM——包括 `next-build`、`npm run build`、`build-next-isolated.mjs` 和
`_work` worker。切勿触碰 `Runner.Listener`、`RunnerService.js` 或 `Runner.Worker`：
worker 会将作业报告为已取消，而监听器会自行恢复上线。

## Runner 单元：KillMode

runner 的默认 `KillMode=process` 会在单元停止或重启后留下仍在运行的
`Runner.Worker → npm → next-build`——孤儿构建会在没有关联作业的情况下继续消耗内存和
CPU。每个 OmniRoute 单元都带有一个 drop-in 配置
（`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`），
其中设置了 `KillMode=mixed`：先向监听器发送 SIGTERM，然后在达到 `TimeoutStop` 时向
整个 cgroup 发送 SIGKILL。该设置会在单元下次重启时生效——每次**仅重启一个 runner，
并且只能在其空闲时进行**，同时必须在同一条命令中执行空闲检查和重启。

## 操作规则

- **一次构建一个Turbopack —由标签强制执行。**每个运行完整Turbopack `next build`作业都以`[self-hosted, omni-build]`为目标，并且仅**`omniroute-113-5`**带有该标签： `ci.yml` `Build`、 `npm-publish.yml` `publish`、 `nightly-v4-build`、 `preview-artifact`、 nightly a11y build (#16853) 和`docker-publish.yml`** AMD64** （webpack里面BuildKit — Turbopack那里就慌了，运行33253576569）。 arm64 Docker腿保留在`ubuntu-24.04-arm`上。 `docker-publish` amd64 与`ci.yml` `Build` (`cancel-in-progress: false`) 共享`heavy-build-main`并发组。 Docker引擎必须位于`omniroute-113-5`上。第二个Turbopack插槽不适合 78 GB （2 × 33–37 GB加上盒子的其余部分）；第二个槽仅对于 webpack 构建是安全的。
- **拉取请求构建运行托管（2026 年 10 月 18 日）。** `ci.yml` `Build`仅对于`push`和`workflow_dispatch`达到`omni-build` ；每个`pull_request` （自己的源或分支）和`merge_group` Build 都使用 webpack 在`ubuntu-latest`上运行。每个自有来源的PR都路由到该插槽，一个Turbopack Build 保持了 29-58 分钟，18 个 Build 排队长达 18 小时，而发布线自己的推送 Build 在 40 个作业中获得一次插槽。托管时，与PR的其他作业相比，相同的PR构建需要 8-12 分钟。 Turbopack是`npm-publish`附带的捆绑器，通过默认分支 (04:41 UTC) 的夜间 a11y 构建、到达插槽的每个推送或调度构建以及`npm-publish`本身，在发布线上保持运行。 `tests/unit/build/heavy-build-queue.test.ts`钉住了四子门。
- **切勿将Turbopack插槽的大小设置为低于其测量需求。** 2026 年 10 月 18 日 18:06，槽位从56G/60G降低到40G/44G ，为`omni-release`腾出空间。整个运行过程中，编译阶段都位于`MemoryHigh`上（内存PSI `full` 30-43%），而共享 cgroup 的`Runner.Listener`无法更新其作业。业主2026-10-17的56G/60G于当天恢复。低于该值构建不会失败；它颠簸起来，工作就丢了。
- **Release-Green 有自己的插槽 (2026-10-18)。**在此之前，两个 Release-Green 验证都在`omni-build`上运行：每次推送（~10/hour，一天内 100 次推送运行中的 97 次在工作中取消）和每天 3 个~ 2 小时完整扫描（05:29 扫描等待了 6 小时） —单个构建槽被超额认购了好几次，并且自己的PR构建等待了几个小时。 `release-green`和`main-green`现在以`OMNIROUTE_USE_TURBOPACK=0`为目标`omni-release` （仅限`omniroute-113-6` ），并且已开始的运行不再被较新的推送取消（挂起的插槽仍然会崩溃风暴）。 `tests/unit/build/runner-capacity-routing.test.ts`固定路由、webpack 开关，并且`omni-release`上没有任何东西是用Turbopack构建的。
- **光池： `omni-light`.** `omniroute-113`和`omniroute-113-2`运行需要仅后端`next build`的 nightlies（~ 5–6 GB；webpack）。 `omniroute-113`拥有`MemoryHigh=4G`直到 2026 年 10 月 18 日— Promptfoo 构建在 54 分钟内收回了自己的方式； 8 GB去除节流。
- **故意减少听众。** 2026 年 8 月 29 日，四个OmniRoute单元被禁用—每个额外的侦听器都是上述内存预算的另一个租户。看门人的上限是 8（cron 中的`MAX_ACTIVE_RUNNERS=8` ）：它计算盒子上的每个`Runner.Listener` ，并且OmniHeuris + OmniMind在我们的 5 中添加 2。
- **单位和Vitest工作仍由托管。**仅当存储库变量`vars.USE_VPS_TEST_RUNNER`为`true`时， `ci.yml`才将其单元分片和Vitest作业发送到`[self-hosted, omni-ci]` ，然后仅针对相同存储库`pull_request`运行；分叉、 `merge_group`和推送停留在`ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`) 上。变量是`false`。 2026 年 10 月 28 日，三个 4 核`omni-ci`侦听器使用`npm ci`花费了 250-270 秒，每个单元分片达到了 30 分钟的工作限制，而托管分片的~则花费了 634 秒，负载为 17-24。听众被删除。如果侦听器大小适合单元分片，请勿重新打开变量。
- **单元覆盖需要一个结帐路径上的每个分片。**每个单元分片将其自己的 V8 覆盖范围合并为一个部分，并且`Coverage`作业折叠 16 个部分（`docs/architecture/QUALITY_GATES.md`，“单元覆盖范围：每个分片合并”）。部分不携带转换证据，因此`prepare-v8-coverage.mjs combine`拒绝在不同签出根（`partial-checkout-roots-differ`）下合并部分。打开该变量后，同一存储库拉取请求的分片将在其自己的`_work`路径下的自托管插槽上运行，并且每个此类拉取请求的`Coverage`检查都会因拒绝而失败。在打开变量之前，要么更改`ci.yml`以使单元分片保持托管状态（该变量也会移动Vitest作业），要么使部分片段携带`combine`需要将一种布局投影到另一种布局上的转换证据。
- **当跑步者忙碌时，切勿用手清洁`/tmp`或`_work` 。**两者之间存在间隙的“检查然后删除”是实时构建作业在 2026 年 8 月 27 日失去`_work`的原因。管理员检查、拆除一站式完成；让它吧。
- 在作业中停止运行程序会取消作业（实时观察）：仅当其侦听器没有`Runner.Worker`子— `systemctl stop`并在一个命令中执行此操作。
- 工作流程不得将工件存放在`/tmp`中（它是RAM）。将 1.3 GB `next-build`工件下载到`$RUNNER_TEMP` （在磁盘上，每个运行者） —需要 27-32 分钟才能登陆到 tmpfs，从磁盘上传需要 2 分钟。
- `.15` VPS是仅同源的—从不运行CI跑步者。

## 托管车道（GitHub 托管的跑步者）

该存储库属于`cheaper-inference`组织，位于**团队**计划：** 60 个并发托管作业**，由组织中的每个存储库、每个PR检查、每个推送触发的工作流程和CodeQL的默认设置共享。下面的数字是在**专业版**计划（40 个并发托管作业）。在 2026 年 10 月 18 日合并活动期间测量（~ 10 merges/hour on `release/v3.8.52`）：** 24 小时内创建了 2,500 个工作流程运行**, 44 在 6 小时内推送到分支，** 106 个托管作业排队**而PR检查等待了几个小时，而PRs在没有它们的情况下就被合并了。每次推送到分支时都会触发九个工作流程：

| 每次推送到`release/v*`                      |   托管工作 | 暴风雨下的结果                                                   | 自2026年10月18日起                                                   |
| ------------------------------------------- | ---------: | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| `ci.yml` （全矩阵）                         | 最多 30 个 | 被下次推送取消，一天 24 中的 24                                  | 未在`release/**`推送上启动（PR run + Release-Green）                 |
| `quality.yml`                               |         ~6 | 已取消，23 中的 23                                               | 未开始`release/**`推送                                               |
| `Release-Green` `--quick`                   |          0 | 在`omni-build`上运行，取消了100个中的97个                        | `omni-release`插槽，从未取消，挂起的运行崩溃                         |
| `Lock released branch`, `OpenSSF Scorecard` |          2 | 每次推送一次排队运行                                             | 每个裁判跑一局（`tests/unit/build/hosted-lane-concurrency.test.ts`） |
| `Release acceptance` （影子报告）           |          1 | 每次推送都有一个托管`npm ci` ，从未取消                          | `paths:`过滤器的未更改—候选者                                        |
| `Publish to Docker Hub` → `Deploy to VPS`   |          2 | 每次推送取消； amd64 赛段在`omni-build`上比赛                    | 未更改—所有者的部署通道                                              |
| CodeQL默认设置 (`dynamic`)                  |          4 | `javascript-typescript`、 `actions`、 `c-cpp`、 `python`每次推送 | 未更改—设置→代码安全； `c-cpp`/`python`此处不扫描任何内容            |

`tests/unit/build/push-storm-diet.test.ts`固定`ci.yml`和`quality.yml`的`main` -only推动触发器。副作用：Codecov 不再接收每次发布推送的基础上传（该步骤是信息性的和`continue-on-error`）； in-repo 覆盖门和PR评论不受影响。

**更多的自托管容量并不能修复托管队列。** devbox (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) 可以托管一个运行器，但代理会话已经将其负载保持在 20-26，代理容器没有Docker守护进程，并且饱和通道是托管的。 `.113`盒子有 71 个GB空闲，同时负载 5-8 个；它的约束是上面每个侦听器的内存预算（上限为 6 个侦听器），而不是CPU。其余的杠杆是流程杠杆：通过 Mergify 队列进行PRs登陆（`label=queue`，批次共享一次`merge_group` CI运行，而不是每个PR运行一次，每次推送运行一次），修剪CodeQL默认设置语言，并按其读取的文件过滤`release-acceptance.yml` 。

> **2026-11-19：Mergify 合并队列退役**（所有者的决定）。 `.mergify.yml`不再定义队列并拒绝合并或重写拉取请求的 Mergify 命令。版本PRs在存储库规则集“活动版本上需要绿色门”(`Gate / CI` + `Gate / Quality`) 下手动合并，直到全队列在实时模式下运行，然后通过全队列 ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ) 进行合并。上面的 Mergify 杠杆不再存在。
