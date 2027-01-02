# Compression Engines (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute 压缩围绕引擎契约构建。一个模式可以直接运行一个引擎
（`caveman` 或 `rtk`），也可以运行按顺序执行多个引擎的确定性堆叠管线。

## 模式

| 模式         | 发动机路径                                                      | 预期输入                           |
| ------------ | --------------------------------------------------------------- | ---------------------------------- |
| `off`        | 没有任何                                                        | 准确提示保存                       |
| `lite`       | 穴居人精简版助手                                                | 低风险、始终在线的清理             |
| `standard`   | 穴居人                                                          | 自然语言提示凝结                   |
| `aggressive` | 穴居人+ history/tool总结                                        | 长时间的聊天会话                   |
| `ultra`      | 穴居人+修剪助手                                                 | 上下文限制恢复                     |
| `rtk`        | RTK                                                             | 终端、shell、构建、测试和 git 输出 |
| `omniglyph`  | OmniGlyph                                                       | 本地提供者线路上的上下文即图像     |
| `stacked`    | 配置好的管道。种子标准储蓄配置文件使用`session-dedup -> lite`。 | 混合工具日志和散文，最大限度节省   |

### OmniGlyph压缩配置文件

`omniglyph`引擎（包`omniglyph`、 1.4.0 +）接受命名语义配置文件，通过压缩设置中的`omniglyph.profile`全局设置或通过堆叠管道的步骤配置按步骤设置：

| 轮廓          | 边界                                                            |
| ------------- | --------------------------------------------------------------- |
| `aggressive`  | 默认。已发布收据的政策衡量了—图像系统、工具文档和丰富的历史记录 |
| `balanced`    | 保持原生状态，保护最后 8 个回合，崩溃旧的封闭历史               |
| `coding-safe` | 保持权限、工具模式和实时工具输出本机，保护最后 12 个回合        |
| `passthrough` | 无需转换的路线；引擎被跳过                                      |

该配置文件是一个**天花板，不是地板**：包中的`mergeCompressionProfileOptions`拒绝让调用者重写重新打开配置文件关闭的有损通道，因此每步`preserveSystemPrompt: false`无法在`coding-safe`下重新启用系统压缩。

在此代码库上测量： `coding-safe`和`balanced`将`minCompressChars`提升到最大值，并保持系统、工具模式和工具结果本机，因此尚未积累历史记录的会话仍会在`below_min_chars`处停止，并且引擎不会进行任何转换。这就是为什么默认是`aggressive`而不是最安全的配置文件。

该包从其环境配置中解析其自己的模型范围和配置文件。 OmniRoute永远不会委托决策：适配器将模型门固定到程序包最严格的范围，因此主机环境设置只能缩小允许列表的范围，而永远不会将其扩大到超过OmniRoute的测量收据。

## 引擎注册表

注册表位于`open-sse/services/compression/engines/registry.ts`中。引擎公开共享合约：

- `id`：稳定的引擎 ID，例如`caveman`或`rtk`
- `apply(text, config)`：堆叠管道使用的遗留执行路径
- `compress(input, config)`：返回文本+ stats 的主执行路径
- `getConfigSchema()`：返回有效配置的类似 JSON 模式的形状
- `validateConfig(config)`：返回`{ valid, errors[] }`

注册使用`registerCompressionEngine(engine)` （或高级情况下的`registerEngine` ），它在接受之前调用`assertValidEngine()`和`validateConfig(defaultConfig)`。使用`unregisterCompressionEngine(id)`在运行时删除引擎。

`strategySelector.ts`在压缩运行之前注册内置引擎。这使得预览、运行时压缩、堆栈模式、测试和未来的引擎可以使用相同的执行路径。

### MCP描述压缩（相关）

单独的注册表在注册表级别压缩MCP工具描述元数据—请参阅`open-sse/mcp-server/descriptionCompressor.ts`和[MCP-SERVER.md](../frameworks/MCP-SERVER.md)。它重用穴居人规则，但对工具元数据进行操作，而不是请求有效负载。

### 额外的内置引擎

除了 Caveman、 RTK和LLMLingua-2之外，注册中心还提供了几个专门的无损/结构引擎（由堆叠管道、游乐场和测试使用）：

| 引擎             | ID               | 它的作用                                                                                                                   |
| ---------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------- |
| CCR              | `ccr`            | 内容压缩检索 (H4)：用内容寻址引用替换大的连续文本块，因此repeated/large块发送一次并随后引用。                              |
| 净空             | `headroom`       | SmartCrusher (H3 + N5)：将同质 JSON 数组有效负载无损表格压缩为柱状`[N rows]`形式。                                         |
| 离子发生器       | `ionizer`        | Head/middle/tail对非常大的同质块进行行采样，将删除的中间存储为CCR内容寻址引用。                                            |
| 会话重复数据删除 | `session-dedup`  | 内容寻址的跨回合重复数据删除（受 TokenMizer 启发）：消除在同一会话的早期回合中已经看到的文本。                             |
| 读取生命周期     | `read-lifecycle` | 选择加入，默认关闭。一旦严格稍后的Read/Write触及相同路径，将读取工具结果折叠为短存根。有损和语义：它重写了先前发送的消息。 |

**CCR检索协议指令 (#8033):**当压缩在请求、消息或Claude `tool_result`中留下标记时，管道会添加单个幂等系统注释（以`[CCR protocol]`标记开头）。 Claude Messages主体在顶级`system`字段的末尾获取它；其他机构收到了领先的`system`消息。因此，会话中的第一个标记会更改提示的开始并导致一次提示缓存未命中。该注释向调用者介绍了标记→工具合约： `[CCR retrieve hash=<24hex> chars=N]`标记意味着什么，必须逐字复制哈希（所有 24 个十六进制字符—错误复制的哈希可能是“未找到块”遗漏的原因），并且`[dedup:ref sha=...]`标记意味着“回顾历史”，而不是“调用工具”。注释被注入**仅当调用者广告的`tools[]`证明它确实可以到达`omniroute_ccr_retrieve`** （ `open-sse/services/compression/engines/ccr/protocolInstruction.ts`中的`callerSupportsCcrRetrieve()` ） —一个普通的 OpenAI 兼容调用者，如果没有该工具，永远不会收到调用它无法到达的东西的指令。幂等性是通过在注入之前扫描哨兵的消息历史记录来强制执行的，因此多轮请求（重放先前的消息）不会每轮堆叠一次注释。

### 关联

默认情况下， `compressToolResults`步骤设置处于关闭状态。这种有损选择加入对纯文本OpenAI聊天和Anthropic工具结果的得分至少为 1,000 个字符，与最新的用户文本轮流相比。它保留标记为错误的结果和看起来像源代码完整的输出。空白行、Markdown 标题、内联代码、隔离代码块以及带有数字、路径、 URLs、错误前缀、堆栈帧或`key=value`对的行都保留在字符预算之外。

## 穴居人

穴居人模式注重普通散文的语义浓缩：

- 保留受隔离的代码块、 URLs、 JSON、路径和结构化数据；仅当绝大多数行看起来像代码（`caveman.ts:241`）时，不受防护的多行代码才会受到保护
- 删除填充物、礼貌的框架、重复的上下文和冗长的连接短语
- 保留疑问词（“可能”、“我认为”）并仅保留否定词后的词，冠词和缩写除外
- 支持`open-sse/services/compression/rules/`中的语言感知文件规则包
- 通过旧版`standard`、 `aggressive`和`ultra`模式仍然可用

仪表板表面是`Dashboard -> Context & Cache -> Caveman`。

Caveman 上游报告了`~75%`更少的输出令牌、 `65%`在具有`22-87%`范围的基准中平均输出节省以及`~46%`输入压缩工具。 OmniRoute在记录堆积的prompt/context储蓄时使用 Caveman 输入端编号；穴居人输出模式仍然是一个单独的响应行为特征。

## RTK

RTK模式侧重于命令和工具输出：

- 检测输出类，例如`git status`、 `git branch`、 `git diff`、 Vitest/Jest/Pytest、 Cargo/Go测试、 TypeScript/Vite/Webpack构建、 ESLint、 npm audit/installs、 Docker日志、shell `find`/`grep`、堆栈跟踪和通用日志
- 应用来自`open-sse/services/compression/engines/rtk/filters/`的内置JSON过滤器（运行`ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l`进行计数）
- 支持 RTK 风格的声明式管道： ANSI剥离、替换、匹配输出短路、 strip/keep行、每行截断、 head/tail/max-line截断和空回退
- 支持`.rtk/filters.json`中的信任门控项目过滤器和`DATA_DIR/rtk/filters.json`中的全局过滤器
- 去除ANSI序列、进度噪音、重复行和无用的样板文件
- 保留可操作的故障、警告、摘要、更改的文件和尾部上下文
- 通过行阶段保留运行结果行（`VET_OK`、 `exit code 0`、 `SUCCESS`、其自己的`[rtk:...]`标记）：之前仅保护`error`/`fail`样式诊断，因此与一个`warning:`行匹配的包含列表删除了运行通过的唯一证据
- 仅当命令被确认（检测器置信度`>= 0.5`或过滤器自己的命令模式匹配）时才运行过滤器的行删除阶段（`includePatterns` / `dropPatterns` / `collapsePatterns`），因为过滤器选择也会回退到内容正则表达式，并且一个内容命中是置信度`0.25`： `cat README.md`作为与`git-branch`过滤器匹配的两个`* bullet`行返回
- 省略了每个文件连接多个文件的工具结果（`--- path ---`、 `=== path ===`、 `<file path=...>`），因此中间的文件保留其标头和内容，而不是消失在整个 blob head/tail剪切后面
- 可以选择通过经过身份验证的管理路由保留recovery/debugging的经过编辑的原始输出

仪表板表面是`Dashboard -> Context & Cache -> RTK`。

自定义过滤器、信任、验证和原始输出恢复的操作详细信息位于[`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md)中。

RTK上游报告`60-90%`用于命令输出压缩的节省。其README示例显示了从`~118,000`令牌到`~23,900`或保存的`79.7%` 30 分钟Claude代码会话。

## LLMLingua-2 （语义剪枝）

LLMLingua-2模式执行**语义标记修剪**在散文上使用小型ONNX标记分类器，补充基于规则的 Caveman 和RTK引擎：

- 仅压缩非系统消息中的散文；受保护的代码块和其他保留的结构永远不会改变
- 在工作线程中运行`@atjsh/llmlingua-2`后端（ONNX通过`@huggingface/transformers`），因此模型推理永远不会阻塞请求事件循环
- 是**可堆叠**（`stackPriority` 35）：在堆叠管道中，它在结构引擎（CCR、 session-dedup 、 headroom 、 Caveman ）之后运行，但在`ultra`之前运行，因为语义修剪对于已经结构压缩的文本—例如`rtk -> caveman -> llmlingua`最为有效
- **出现任何错误时失败打开**（缺少可选的 deps、worker spawn、模型加载、推理或超时） →原始文本原封不动地返回，从不出现错误

引擎位置： `open-sse/services/compression/engines/llmlingua/`。仪表板表面是`Dashboard -> Context & Cache -> LLMLingua`。

### 型号

默认模型是**TinyBERT** （`atjsh/llmlingua-2-js-tinybert-meetingbank`、 ~ 57 MB，快）。更高的准确度**BERT基础**型号（`Arcoldd/llmlingua4j-bert-base-onnx`、 ~ 710 MB）可通过引擎配置`model`字段获得。 `@huggingface/transformers`在第一次调用 (`modelStore.ts`) 时将所选模型从HuggingFace Hub 延迟下载到`${DATA_DIR}/models/llmlingua`中； `modelPath`配置覆盖将其指向本地副本（离线/气隙安装）。

### 可选依赖项和按需安装

LLMLingua运行时堆栈是**选修的**。三个包在`package.json`中声明为`optionalDependencies`并保留**外部的**通过生产构建（`scripts/build/prepublish.ts`不捆绑它们）：

| 包裹                        | 版本      | 笔记                     |
| --------------------------- | --------- | ------------------------ |
| `@atjsh/llmlingua-2`        | `3.0.0`   | 入门包；声明其他人为同伴 |
| `@huggingface/transformers` | `^4.3.2`  | 加载并运行ONNX模型       |
| `js-tiktoken`               | `^1.0.20` | 分词器                   |

`@huggingface/transformers`与本地嵌入路径共享，并且也跟踪到独立包中。 `@atjsh/llmlingua-2@3.0.0`与`^4.2.0`对等，因此它不再支持Transformers.js v3。从 2.0.4 开始， `@atjsh/llmlingua-2`不再需要`@tensorflow/tfjs`，这从SLM堆栈中删除了最大的单一贡献者 (TensorFlow.js)。标准`npm install` (dev) 会自动安装可选堆栈，除非省略可选依赖项。

**Where they come from:** the published Docker image includes these packages. The npm package does not carry them inside: npm installs them next to OmniRoute, unless optional dependencies are omitted. A standalone build copies them from the root `node_modules` when they are installed there.

当它们不存在时，工作人员的依赖门（ `worker.ts`中的`@atjsh/llmlingua-2`解析探针）将失败并且引擎**失败时静默打开**—选择LLMLingua变为无操作（文本返回不变，没有记录错误）。要在修剪的环境中激活它，请安装可选堆栈：

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

`@tensorflow/tfjs`删除 (2.0.4 +) 消除了以前占主导地位的~ 800 MB贡献者—剩余的足迹是transformers.js + onnxruntime-node 运行时，加上第一次使用时下载的TinyBERT模型 (~ 57 MB) (不是通过 npm)。

每个环境：

- **开发/ `npm install`**除非您通过`--omit=optional` （或`--no-optional`），否则—会自动安装。无需采取任何行动。
- **全球npm install / 独立**—在已安装的软件包目录中运行上面的安装命令，或者重新安装而不省略可选的 deps。
- **Docker** —发布的映像包含软件包，因此无需安装任何内容。首次使用时仍会从HuggingFace Hub 下载模型，除非`modelPath`指向本地副本。
- **VPS (PM2)** —安装到应用程序的`node_modules`中，然后重新启动进程，以便工作人员重新探测门。
- **Next.js独立 (`npm run build` → `.build/next/standalone/server.js`)** 。该命令检查本机依赖项，构建Next.js，然后在构建成功后运行`scripts/build/colocate-standalone.mjs`。托管脚本将工作线程与 esbuild 捆绑在一起，并将其可选依赖项复制到独立树中，因为Next.js跟踪忽略了它们。托管是幂等的，当其依赖项不存在时，引擎将无法打开。

**验证它是否处于活动状态：**选择LLMLingua后，真正的散文实际上会缩小（引擎停止故障打开），并且第一个请求会触发模型下载到`${DATA_DIR}/models/llmlingua`中。门有意仅探测`@atjsh/llmlingua-2` —其他对等点仅支持 ESM，即使存在—， `require.resolve`也会向它们抛出异常，因此，如果在`import()`时间确实缺少任何对等点，则工作线程仍会失败打开。

## 堆叠管道

堆叠模式按管道顺序运行符合条件的步骤。种子的**标准储蓄**配置文件使用`session-dedup -> lite`。有损步骤需要[请求覆盖或仪表板选择加入](COMPRESSION_GUIDE.md#per-request-override)。对于与冗长的散文混合的嘈杂日志，示例堆栈是：

```txt
rtk -> caveman
```

将此用于编码代理会话，其中提示将命令输出与人类或助理散文结合起来。 RTK首先减少嘈杂的工具日志，然后 Caveman 压缩剩余的自然语言。

管道步骤在压缩设置中使用`stackedPipeline`或通过压缩组合进行配置。

当两个引擎减少相同的合格有效负载时，节省的费用会增加：

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP 无障碍树过滤器

MCP 无障碍树智能过滤器是一个执行后压缩层，它作用于 MCP **工具结果**，而非提示词或上下文。它专门处理由 Playwright、computer-use 和浏览器自动化 MCP 服务器等工具返回的冗长无障碍树和浏览器快照有效载荷。

### 功能

1. **噪声剔除** — 移除空的通用/文本条目（`- generic:`、`- text: ""`）
2. **同级折叠** — 当连续 ≥ `collapseThreshold`（默认值为 30）行属于结构性重复时，将其折叠为前 `collapseKeepHead`（默认值为 10）行 + 数量摘要 + 后 `collapseKeepTail`（默认值为 5）行
3. **引用保留** — Playwright/computer-use 所需的 `[ref=eXX]` 锚点绝不会被修改
4. **硬截断** — 如果折叠后的文本仍超过 `maxTextChars`（默认值为 50,000），则进行截断并附加导航提示，以便智能体继续工作

### 引擎位置

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() 入口点
  collapseRepeated.ts ← 同级折叠算法
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### 配置

由全局设置中的 `compression.mcpAccessibility` 控制（迁移 056）。默认配置：

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

该过滤器仅应用于 `type` 为 `"text"` 且长度超过 `minLengthToProcess` 的工具结果有效载荷。它不会影响提示词压缩或请求有效载荷。

### 预期节省率

对浏览器快照工具结果可节省 60–80%，具体取决于页面复杂度。折叠算法相对于行数的复杂度为 O(n)，增加的延迟可以忽略不计。

### 此过滤器与上述压缩引擎的比较

| 方面     | Caveman / RTK / Stacked | MCP 无障碍过滤器                       |
| -------- | ----------------------- | -------------------------------------- |
| 目标     | 请求提示词/上下文       | MCP 工具结果                           |
| 触发条件 | 压缩模式设置            | `compression.mcpAccessibility.enabled` |
| 作用范围 | 所有 SSE 消息           | 仅工具结果                             |
| 引用锚点 | 不适用                  | 无条件保留                             |

---

## 压缩组合

压缩组合是可以分配给路由组合的命名压缩配置：

- `compression_combos`：存储模式、流水线、RTK 配置、语言配置和默认标记
- `compression_combo_assignments`：将压缩组合映射到路由组合
- 运行时集成会在通用组合覆盖之前解析已分配的压缩组合
- 分析数据包含 `compression_combo_id` 和 `engine`

控制面板位置：`Dashboard -> Context & Cache -> Compression Combos`。

## 前提条件 / 操作员指南（CCR 和 session-dedup）

CCR（`ccr`）和 `session-dedup` 会替换或省略文本，并留下一个**标记**。本节是操作员参考，用于连接客户端、读取这两个标记，以及检索或诊断被省略的内容。每个引擎的机制已在上文介绍；本节介绍“如何运行”。

### 传输方式和端点

提供 CCR 工具的 MCP 服务器有三种访问方式。默认基础 URL 为 `http://localhost:20128`（`OMNIROUTE_BASE_URL`）：

| 传输方式                    | URL / 命令                              | 说明                                                                                                                 |
| --------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 可流式 HTTP（客户端，推荐） | `http://localhost:20128/api/mcp/stream` | 当前 MCP 客户端使用的端点。                                                                                          |
| 旧版 SSE 单例               | `http://localhost:20128/api/mcp/sse`    | 较旧的单例传输方式。它会**关闭**可流式会话；请针对 `/api/mcp/stream` 使用 `streamable-http` 客户端，不要使用此端点。 |
| stdio                       | `omniroute --mcp`                       | 用于生成进程的 IDE MCP 配置。没有 `--dev` 标志；`omniroute --mcp` 是 stdio 入口。                                    |

### 存储层级（重启后仍保留的内容）

CCR 是一个**双层**存储，而非仅存储于内存中：

- **热内存层** — 每个块上限为 2 MiB，每个主体上限为 16 MiB，全局上限为 64 MiB。条目默认 TTL 为 24 小时（最长 7 天）。通过 MCP 从内存中完整检索的大小上限为 256 KiB；更大的内容仍可通过范围 / grep 模式访问。
- **持久化 SQLite 层**（`ccr_blocks`、`COMPRESSION_CCR_DURABLE_STORE`，默认启用）— 为内存层提供后备，因此即使发生 LRU 驱逐、重启，或检索请求落到另一实例上，块仍可保留。该行会保留块的 TTL，因此超过 TTL 的块会同时从两个层级中消失。

以下三个保护条件会限制持久化层的大小 — 满足以下任一条件时，块仅保留在内存中：

1. 块大小超过 **512 KB**（`MAX_DURABLE_BLOCK_BYTES`）；
2. 运行时是云运行时（没有本地磁盘）；
3. `COMPRESSION_CCR_DURABLE_STORE=false`。

因此，“块消失”并不一定意味着发生了重启：在本地、非云运行时中，小于 512 KB 的块会通过持久化层在重启后保留，直到 TTL 到期，前提是其持久化写入成功。该写入采用尽力而为策略，并在请求路径之外执行：如果已有 1,000 个持久化写入处于待处理状态，则会丢弃该写入；SQLite 写入错误会被记录（`[ccr] durable persist failed`）但不会重试；如果在延迟写入执行前发生崩溃，该块也会丢失。这类块仅保留在内存中，重启后便会消失。有关该变量的信息，请参阅[环境变量参考](../reference/ENVIRONMENT.md)。

### 两个标记

| 标记                                  | 含义                                                                                                     | 模型应执行的操作                                                                                                             |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | 一个大型块已按内容地址存储。                                                                             | 使用**原样复制的 24 位十六进制哈希值**调用 `omniroute_ccr_retrieve`，以获取原始文本。                                        |
| `[dedup:ref sha=…]`                   | `session-dedup` 已将在同一会话的较早轮次中发送过的文本省略。这是一次**有意的回溯**，并非数据丢失或错误。 | **不要**调用任何工具，也**不要**尝试“重构”它。文本的第一次出现是规范副本；当前轮次永远不会被重写，而是在后续轮次中进行去重。 |

`[dedup:ref]` 回溯是有意的协议设计决策 — 不会在发送前进行重构。应将其理解为“此精确文本在本会话中更早之前已经通过网络发送”。

### 客户端前提条件

- **密钥（stdio）：** stdio 调用方不携带每个请求的身份信息，因此使用 `OMNIROUTE_API_KEY`（在 MCP 服务器的 `env` 中设置）进行身份验证。如果没有该密钥，调用方将被视为匿名调用方，需要主体标识的工具可能会降级。
- **`tools[]` 是注入的前提条件。** 仅当请求中声明的 `tools[]` 证明客户端确实可以访问 `omniroute_ccr_retrieve` 时，才会注入 CCR retrieve-protocol 指令（#8033）。匹配采用以分隔符（`__`、`.`、`/`、`:`）为边界的尾部片段匹配——绝不会进行裸子字符串匹配——因此像 `mcp__gateway__omniroute_ccr_retrieve` 这样的命名空间名称仍然算作匹配。缺少 `tools[]` 或其不匹配意味着不会注入该指令，这是设计如此。
- **`codemode:false`（OpenCode 客户端）。** OpenCode 默认使用 Code Mode，该模式只向模型声明其原生工具，**不会**将 MCP 工具放入原生 `tools[]` 列表。请在 MCP 服务器条目上设置 `codemode: false`，以便声明 `omniroute_ccr_*` 工具。这是**客户端**设置，而不是 OmniRoute 设置。OpenCode 将工具命名为 `<server>_<tool>`，因此名为 `omniroute` 的服务器会公开 `omniroute_omniroute_ccr_retrieve`；`_` 是匹配的分隔符之一，因此当请求携带 CCR 标记时，会以该名称注入 CCR 指令。
- **主体标识。** 存储和检索按经过身份验证的主体（每个 API 密钥）隔离。一个密钥只能看到属于自己的块。

### 每个工具的作用域

对于作用域受限的 HTTP/SSE 调用方，作用域强制执行始终开启。`omniroute_` CCR 工具需要：

| Tool                     | Scope               |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

缺少作用域时会返回 **MCP 工具错误结果**（`isError: true`，而不是 HTTP 403——`403 LOCAL_ONLY` 是单独的回环路由守卫身份验证）：`Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` 最小化的远程密钥可以持有 `mcp:connect`（授权 `/api/mcp/` 仅限本地的例外路径），以及它所需的特定读/写作用域。

### 客户端矩阵

| Client            | Transport                                 | Config to use                                                                                                                                                                                                           | `tools[]` advertised? (→ CCR instruction injected)                                                                                                |
| ----------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code       | streamable-http                           | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                       | 是——支持 MCP；会注入。                                                                                                                            |
| Cursor / Cline    | `stdio` **或** `streamable-http`          | stdio：在 `env` 中设置 `OMNIROUTE_API_KEY` 的 `omniroute --mcp`；或指向 `http://localhost:20128/api/mcp/stream` 的远程 MCP 条目（请参阅[设置指南 → MCP 客户端配置](../guides/SETUP_GUIDE.md#mcp-client-configuration)） | 是——声明 `omniroute_ccr_*` 工具。                                                                                                                 |
| OpenCode          | streamable-http                           | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`，以及 `codemode: false`                                                                                                                        | 仅在使用 `codemode: false` 时声明工具；随后会注入，并命名为 `omniroute_omniroute_ccr_retrieve`（请参阅[客户端前提条件](#client-prerequisites)）。 |
| OpenAI-compatible | OpenAI-compatible HTTP (chat completions) | 使用标准聊天补全客户端连接到 OpenAI 兼容端点                                                                                                                                                                            | **绝不会**——普通的 OpenAI 兼容调用方永远不会被告知调用该工具，也不会注入该指令。                                                                  |

### 检索限制和分页

MCP 工具文本结果会在 `mcpAccessibility.maxTextChars` 附近进行截断（默认值为 `50000`）。单个块的 `full` 检索上限为 256 KiB——**不存在无界的 full 检索**。当块的 `chars=N` 较大时，应分页，而不是拉取整个块：

- 经验法则：**`chars > 40000` → 使用 `mode`**，绝不要使用裸 `full`。
- `mode:"grep"`——逐行匹配正则表达式 `pattern`，最多返回 1,000 个匹配行（`unique: true` 会删除重复项），适合“查找我需要的那一行”，成本最低。
- `mode:"lines"`——从 1 开始计数的行范围；需要同时提供 `start` 和 `end`。
- `mode:"head"` / `mode:"tail"`——前/后 `n` 行。
- `mode:"stats"`——返回行数、字符数和字节数，不包含正文。

使用带有 `start`/`end` 的 `mode:"lines"`，将长块分成多个页面逐步读取，而不是一次请求整个块。

### 工具命名

retrieve 工具当前名为 `omniroute_ccr_retrieve`（`omniroute_` 前缀是为解决跨服务器名称冲突而采用的过时变通方案）。更简洁的有界后缀工具名称，以及修复 MCP JSON 结果在字符串中途被截断的问题，已记录为上游后续事项；本页仅介绍当前已发布的行为。

### 会话生命周期

Streamable-HTTP 会话在空闲超时后会被服务器回收；空闲时间窗口由 `OMNIROUTE_MCP_SESSION_IDLE_MS` 设置（默认 5 分钟；此处引用其名称而非硬编码值，因此该值发生变化时本页不会过时）。空闲会话被回收的表现是 HTTP 404，并显示 `Unknown Mcp-Session-Id` ——解决方法是重新连接或重启会话，**而不是**轮换密钥、更改作用域或重命名工具。

## API 接口

| 路由                                   | 用途                                         |
| -------------------------------------- | -------------------------------------------- |
| `/api/settings/compression`            | 全局压缩设置（包括 `mcpAccessibility` 配置） |
| `/api/compression/preview`             | 预览任意压缩模式                             |
| `/api/compression/language-packs`      | 列出可用的 Caveman 语言包                    |
| `/api/context/caveman/config`          | Caveman 设置别名                             |
| `/api/context/rtk/config`              | RTK 默认配置和设置                           |
| `/api/context/rtk/filters`             | RTK 过滤器目录                               |
| `/api/context/rtk/test`                | RTK 预览/测试端点                            |
| `/api/context/rtk/raw-output/[id]`     | 经过身份验证的脱敏原始输出恢复               |
| `/api/context/combos`                  | 压缩组合 CRUD                                |
| `/api/context/combos/[id]/assignments` | 路由组合分配 CRUD                            |
| `/api/context/analytics`               | 压缩分析别名                                 |

管理路由需要通过管理身份验证或 API 密钥策略检查。

## MCP 工具

压缩功能提供五种 MCP 工具：

| 工具                                | 作用域              | 用途                         |
| ----------------------------------- | ------------------- | ---------------------------- |
| `omniroute_compression_status`      | `read:compression`  | 设置、分析数据、缓存统计信息 |
| `omniroute_compression_configure`   | `write:compression` | 更新全局设置                 |
| `omniroute_set_compression_engine`  | `write:compression` | 设置模式和可选流水线         |
| `omniroute_list_compression_combos` | `read:compression`  | 列出压缩组合                 |
| `omniroute_compression_combo_stats` | `read:compression`  | 读取组合/引擎分析数据        |

## 范围与排除项

**嵌入向量永远不会被压缩。** `open-sse/handlers/embeddings.ts` 从不调用任何
压缩引擎——请求/响应正文会原样直接传递给执行器。
目前这是由结构决定的（嵌入向量和聊天补全由不同的处理程序处理），而不是
运行时检查，但这意味着 #8034 中的向量失真问题在嵌入向量路径中不存在暴露面。

**按模型/端点排除过滤器（#8034）。** 对于聊天补全，运维人员可以指定
绝不能压缩的模型 ID / `provider/model` 目标——如果以后压缩功能被接入到更靠近嵌入向量的路径，
这可作为一项有用的防护措施；此外，对于任何要求提示词逐字节精确一致的模型
（确定性评估、对缓存敏感的前缀等），这通常也很有用。

- 设置字段：全局压缩配置中的 `exclusions?: string[]`
  （`GET`/`PUT /api/settings/compression`），通过现有的 `key_value` 压缩
  命名空间（`src/lib/db/compression.ts`）持久化——无需新建表。
- 控制面板标签页：**控制面板 → 压缩 → 排除项**
  （`/dashboard/compression/exclusions`）。
- 模式语法：`*` 是唯一的通配符。模式中的其他所有正则表达式元字符都会在
  匹配前进行转义，因此 `gpt-5.6` 只匹配字面字符串，绝不会匹配 `gpt-5x6`
  （可防范 ReDoS、有界且无嵌套量词）。模式会以不区分大小写的方式同时匹配
  裸模型 ID 和 `provider/model` 组合——`gpt-5-6`、`openai/gpt-5-6`
  和 `openai/*` 均有效，而单独使用 `*` 会排除所有模型。
- 匹配：`open-sse/services/compression/exclusions.ts` 中的
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`。`chatCore.ts` 在
  解析压缩设置之后、**任何引擎运行之前**检查被排除的目标，并将匹配情况
  完全视同全局禁用压缩——可证明请求正文在逐字节层面完全相同。该跳过操作通过
  `writeCompressionSkip(..., "excluded")` 记录，以便在分析数据中查看。
- 默认值（列表为空/不存在）：与 #8034 之前的行为相同——不排除任何内容。

## 已知限制

- **LLMLingua-2 (SLM) 要求可选依赖位于同一位置。** 仅当 `@atjsh/llmlingua-2` 及其对等依赖被放置到
  `dist/node_modules` 中时，工作线程才能在生产构建中运行（参见 `scripts/build/colocateOptionals.mjs`、#4286）。如果缺少这些依赖，
  引擎将采用故障开放策略（返回原始文本）。工作线程的解析不再依赖
  `import.meta.url`（它在独立捆绑包中会失效），而是以运行时的
  cwd / `argv[1]` 为基准。
- **Caveman 语言包 `de` / `fr` / `ja` 并不完整。** 它们包含 `context` +
  `filler` + `structural` 规则，但不包含 `dedup` / `ultra` 规则包，因此对于这些语言，`ultra` 强度
  并不高于 `full`（它们仅使用各自的规则，不会静默回退到英语的 `dedup`/`ultra` 规则，因为这会破坏外语文本）。
  `en` / `es` / `id` / `pt-BR` 是完整的。欢迎为不完整的语言包贡献 `dedup.json` + `ultra.json`。
- **堆叠遥测仅列出实际执行了压缩的引擎。** 如果堆叠流水线中的某个步骤运行了引擎但节省率为 0 %，
  则会返回 `stats:null`，因此不会出现在
  `engineBreakdown` 中——这与该步骤被跳过的情况无法区分。若要区分
  “已运行，0 %”与“已跳过”，需要更改明细模型，因此暂缓处理。

## 验证

该区域的重点门是：

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
