# RTK Compression (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK 压缩是 OmniRoute 面向命令的终端及工具输出压缩引擎。它专为编码智能体会话而设计；在此类会话中，大部分上下文增长来自测试日志、构建输出、包管理器噪声、Shell 记录、Docker 输出、git 输出和堆栈跟踪。

RTK 可以通过 `defaultMode: "rtk"` 直接运行，也可以作为堆叠管线的第一步，通常为：

```txt
rtk -> caveman
```

此顺序会先压缩嘈杂的机器输出，然后让 Caveman 精简剩余的文本。

上游 RTK 报告称，命令输出可节省 `60-90%`。其 README 中的示例会话从约 `~118,000` 个标准 token 降至约 `~23,900` 个 RTK token，即节省 `79.7%`（约 `~80%`）。OmniRoute 使用该上游平均值，与 Caveman 输入压缩一起计算堆叠节省率：

```txt
RTK 平均值：       节省 80%
Caveman 输入：     节省 46%
堆叠：             1 - (1 - 0.80) * (1 - 0.46) = 节省 89.2%
范围：             1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## 压缩内容

内置目录目前提供 56 个过滤器，涵盖以下类别：

| 类别      | 示例                                                          |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`、`git branch`、`git diff`、`git log`             |
| `test`    | Vitest、Jest、Pytest、PHPUnit、Playwright、Go、Cargo 测试     |
| `build`   | TypeScript、ESLint、Biome、Prettier、Vite、Webpack、Turbo、Nx |
| `package` | `npm install`、`npm audit`、`pip`、`uv sync`、Poetry、Bundler |
| `shell`   | `ls`、`find`、`grep`、通用 shell 日志                         |
| `docker`  | `docker ps`、Docker 日志                                      |
| `infra`   | Terraform、OpenTofu、`systemctl status`                       |
| `generic` | JSON 输出、堆栈跟踪、通用输出回退                             |

位于 `open-sse/services/compression/engines/rtk/commandDetector.ts` 的检测器会在选择
过滤器之前对输出进行分类。当仅凭命令类别不足以判断时，过滤器还可以通过命令模式或
输出正则表达式进行匹配。

## 过滤器解析

RTK 按以下顺序加载过滤器：

1. 来自 `.rtk/filters.toml` 和 `.rtk/filters.json` 的项目过滤器，但仅在受信任时加载。
2. 来自 `DATA_DIR/rtk/filters.toml` 和 `DATA_DIR/rtk/filters.json` 的全局过滤器。
3. 来自 `open-sse/services/compression/engines/rtk/filters/` 的内置过滤器。

在同一作用域内，RTK TOML schema v1 过滤器的优先级高于 OmniRoute JSON 过滤器。TOML `match_command` 表达式会先于命令类型匹配进行检查，因此导入的命令专用过滤器可以覆盖该作用域内更宽泛的过滤器。无论文件格式如何，项目作用域的优先级始终高于全局作用域。

项目过滤器特意设置了信任门控，因为正则表达式过滤器可以改变向智能体展示工具输出的方式。满足以下任一条件时，项目过滤器文件会被接受：

- `rtkConfig.trustProjectFilters` 为 `true`。
- 已设置 `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`。
- `.rtk/trust.json` 包含与项目过滤器文件匹配的 SHA-256 哈希值。

信任文件示例：

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

这些哈希值彼此独立：`filtersSha256` 信任 `.rtk/filters.json`，而 `filtersTomlSha256` 信任 `.rtk/filters.toml`。编辑任一文件只会使其自身的信任条目失效。全局文件由管理员安装，并沿用现有的全局过滤器信任行为。

自定义过滤器可以是单个过滤器对象，也可以是过滤器对象数组。无效的自定义过滤器会被跳过，并由 `/api/context/rtk/filters` 诊断报告。无效的内置过滤器会立即导致失败。

## RTK TOML schema v1 兼容性

OmniRoute 可以使用 RTK TOML schema v1 解析、验证、测试和安装声明式过滤器文件。
支持的字段包括 `description`、`match_command`、`strip_ansi`、`filter_stderr`、
`strip_lines_matching`、`keep_lines_matching`、`replace`、`match_output`、`truncate_lines_at`、
`head_lines`、`tail_lines`、`max_lines`、`on_empty`，以及 `[[tests.<filter>]]` 内联测试。
存在未知字段、无效或不安全的正则表达式、同时使用剔除/保留规则、文件大小超过
1 MiB 或引用未知过滤器的文件将被拒绝。内联测试失败的文件可以进行验证以供检查，
但无法安装或加载。自定义文件加载失败时仍采用失败开放策略：跳过无效文件，其余过滤器继续工作。

OmniRoute 在客户端已捕获工具输出后才接收该输出，因此 `filter_stderr = true`
无法改变进程捕获行为。该字段会被接受但不执行任何操作，验证会返回警告。
这里特意将其描述为 **RTK TOML schema v1 兼容性**，而非与 RTK 可执行文件、
shell 钩子、Rust 命令实现或其信任存储布局完全兼容。

仪表板的高级 RTK 视图接受粘贴或上传的 TOML。验证操作为只读。
安装时会以原子方式将文件写入 `DATA_DIR/rtk/filters.toml`，设置严格的权限，
并实时刷新过滤器目录，无需重启。替换现有文件需要明确的 `overwrite`
确认，并会先创建 `DATA_DIR/rtk/filters.toml.bak`。

## 过滤器 DSL

过滤器使用 [压缩规则格式](./COMPRESSION_RULES_FORMAT.md) 中描述的 JSON schema。
运行时按以下顺序应用这些阶段：

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> 丢弃/包含行
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

重要字段：

| 字段                         | 用途                                  |
| ---------------------------- | ------------------------------------- |
| `rules.stripAnsi`            | 在匹配前移除终端颜色/控制序列         |
| `rules.filterStderr`         | 在匹配/过滤前规范化常见的 stderr 前缀 |
| `rules.replace`              | 按顺序应用正则表达式替换              |
| `rules.matchOutput`          | 当输出与已知条件匹配时返回简洁摘要    |
| `rules.matchOutput[].unless` | 存在错误/失败模式时跳过快捷处理       |
| `rules.dropPatterns`         | 移除干扰性内容行                      |
| `rules.includePatterns`      | 优先保留可操作的内容行                |
| `rules.collapsePatterns`     | 折叠重复的匹配行                      |
| `rules.deduplicate`          | 按过滤器选择启用：折叠连续重复行      |
| `rules.truncateLineAt`       | 以 Unicode 安全的方式截断每一行       |
| `rules.onEmpty`              | 所有行均被过滤掉时显示的回退消息      |
| `tests[]`                    | 验证门禁使用的内联样例                |

内置过滤器应包含内联 `tests[]` 样例。自定义过滤器也应包含这些样例，
尤其是在跨项目共享时。

## 行去重（两层）

RTK 在两个相互独立的层级合并重复行：

1. **每个过滤器的 `deduplicate`（可选启用，默认为 `false`）。** 过滤器可以设置 `rules.deduplicate: true`
   以在截断之前，合并_该过滤器匹配输出中_连续的重复行。
   此操作在 `lineFilter.ts` 内执行。对于旧版过滤器，如果过滤器定义了
   `collapsePatterns`，则会自动启用此功能。模式：`deduplicate: z.boolean().default(false)`，位于
   `open-sse/services/compression/engines/rtk/filterSchema.ts`。
2. **引擎级 `deduplicateThreshold`（默认为 `3`）。** 所有过滤器运行完毕后，引擎会在整个结果中合并
   任意由 `>= deduplicateThreshold` 个相同连续行组成的序列
   （`deduplicateRepeatedLines`，应用于 `engines/rtk/index.ts`）。标准化时，该值会被限制在 2–100 之间。

每个过滤器的处理会先运行（在过滤器内部），引擎级处理最后运行（针对拼接后的
输出），因此两者可以组合使用，而不会重复计数。

## 行分组（`enableGrouping`）

当 `rtkConfig.enableGrouping` 为 `true`（默认为 `false`）时，RTK 会对去重后的结果额外执行一次 `groupSimilarLines`
处理，以合并由_近似等价_（而非逐字节相同）的连续行组成的序列。`rtkConfig.groupingThreshold`（默认为 `3`）是触发
分组所需的最小序列长度。它在结构上与 `deduplicateThreshold` 相对应：去重处理完全相同的重复项，
分组处理“结构相同但存在细微差异”的项。这两个标志均属于持久化在 `key_value` 表中的 `rtkConfig` JSON
的一部分（请参阅上面的“配置”），因此设置在重启后仍会保留。

## 结构渲染器（选择加入）

工具结果可以通过其格式进行总结，而不是通过过滤器进行切割。默认情况下此功能处于关闭状态，并且需要以下所有功能：功能标志`OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` （请参阅[功能标志](../reference/FEATURE_FLAGS.md)）、 `rtkConfig.enableRenderers: true`、 `rtkConfig.applyToToolResults: true`以及压缩策略允许RTK的请求（ `safe`请求从不运行RTK，因此它永远不会到达此路径）。关闭其中任何一个后，输出的字节与传统管道相同。每个请求在压缩入口点读取一次该标志，并与请求一起传送到记忆密钥和压缩工作器；无法从`stepConfig`设置。

第一种格式是统一的`git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`)。它保留每个文件头、重要元数据（创建、删除、重命名、复制和模式更改的文件）、每个大块头和每个更改的行，添加根据整个输入计算的每个文件的`# +N -M`计数，并删除 blob id 和未更改的上下文。 Dispatch 位于`engines/rtk/renderers/structural.ts`中：

- 它在任何过滤器、重复数据删除或截断之前在原始输出上运行。接受的摘要直接进入代币会计和原始输出保留。
- 如果有的话，格式来自相关的 shell 命令 (`git diff` / `git show`)，否则来自第一行的 diff 签名。非 shell 工具、辅助文本和代码块永远不会路由到这里，但有一个例外：本机`Grep`工具（请参阅下面的“搜索匹配项”），按工具名称选择；在响应正文中，只有符合条件的`local_shell_call_output`才是。与以前一样，标记为`is_error: true`或携带`cache_control` Anthropic `tool_result`块将原封不动地返回。
- 返回无法忠实总结的已识别差异**不变**：组合（合并）差异、冲突标记、二进制部分（`Binary files … differ`、 `GIT binary patch`）、声明行数不匹配的块、字差异输出（`--word-diff`、 `--color-words`或没有更改行的块）、截断的部分或尾随文本。当摘要超过`maxLinesPerResult` / `maxCharsPerResult` （在`effectiveMaxLines`的强度缩放之后，它永远不会低于一行，因此`0`的`maxLinesPerResult`在这里是一行预算；在遗留路径上，它会削减任何超过一行的输出，但保留完整的头部和尾部）或在标记中不小于时，同样适用。
- 分析上限：一行输入超过 512 个KiB、8,192 行或 16 KiB （UTF-8字节）会跳过解析器并使用旧版RTK；记录规则`rtk:structural:over-budget`，以便可以测量发生率。
- 与命令匹配的项目或全局过滤器、任何显式启用的过滤器或显式禁用的匹配过滤器都会保留旧路径。 `rtkConfig.renderers`允许列表与格式名称（`git-diff`、 `shell-grep`、 `git-status`、 `docker-logs`、 `json-output`、 `aws`、测试输出的运行程序名称以及下面的列表格式）进行匹配。

### 文件清单

`engines/rtk/renderers/fileListing.ts`总结目录和文件列表。每个名字和路径都被保留；仅删除不携带路径信息的列。将名称列入白名单。

| 来源（`rtkConfig.renderers`名称）       | 认可者                                                                                                                                                                | 概括                                                                                                                                                                                    |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                    | 与包含`l`的短选项簇相关的命令                                                                                                                                         | `total`行，然后每个条目`mode size name` （符号链接保留`name -> target`）。链接计数和日期被删除；每行上相同的owner/group都会成为一个`owner:group`行，否则它会保留在每个条目中。          |
| `find` (`shell-find`)                   | 相关命令                                                                                                                                                              | 按目录分组的路径为`dir/ (N)`加上 N 个缩进名称（按首次出现的顺序）。条目少于 3 个的目录保留其完整路径。                                                                                  |
| `tree` (`shell-tree`)                   | 相关命令，或（无命令）根行、第 2 行上的连接器以及计数匹配的页脚                                                                                                       | 每层两个空格而不是绘制字符（Unicode、 ASCII和不间断空格布局）， `/`在有子目录之后，页脚逐字保留。                                                                                       |
| 本机`Glob`和目录列表 (`native-listing`) | 工具名称`glob`、 `glob_file_search`、 `ls`、 `list`、 `list_dir`、 `list_directory`、 `listfiles`、 `list_files`、 `find_files`、 `file_search`或`dir` （任意大小写） | 每行一个路径，可选择位于计数必须匹配的`Found N files`标头后面。与`find`一样分组，但当目录更改时，路径运行结束，因为 Glob 结果的顺序是有意义的。 `tool_result` /工具消息信封从未被触及。 |

返回列表**不变**当任何行未分类时：诊断（`find: …: Permission denied`、 `ls: cannot open …`）、截断注释、搜索匹配（`path:12:text`）、错误的`Found N`或树页脚计数、混合CRLF/LF结尾（单独的CR可能是名称的一部分）或更改布局的选项（`ls -i`/`-R`/`--full-time`、 `find -exec` /`-printf`/`-print0`/`-ls`、 `tree -f`/`-F`/`-s`/`-J`）。 CRLF列表是用LF读取和总结的。没有`-l`的`ls`、除`head`/`tail`/`sort`/`uniq`/`cat`之外的任何内容的管道以及没有相关命令的`find`或`ls`结果保留在旧路径上。如果没有保存令牌，或者超出RTK行和字符限制，则也会保留原始内容。

### 搜索匹配项（`rg`、 `grep`、 `ag`、本机`Grep`）

`renderSearchMatches` （`renderers/searchMatches.ts`，格式`shell-grep`）总结内容模式搜索输出，其中每一行都是`path:line:text` （`rg -n`， `grep -rn`）。每个文件，按照首次看到的顺序，它保留路径、匹配总数、前五个匹配逐字记录（包括行号）和`(+N omitted)`计数；一行`N matches in M files`标题可打开摘要。该命令是从相关的 shell 调用（`rg`、 `grep`、 `ag`）中识别的，并且输出也必须像匹配列表一样打开，否则将运行旧路径。对于`rg`和`grep`该命令还必须要求提供行号（`-n`、 `--line-number`、 `--vimgrep`；最后一个`-n` / `-N` / `--no-line-number`获胜）：如果没有它们，数字前缀就是文件内容，而不是位置，因此输出返回不变。

本机`Grep`工具按其工具名称（不区分大小写）通过`structural.ts`中的`NATIVE_TOOL_ROUTES`进行路由，因为RTK从不在非 shell 工具上运行 shell 过滤器。内容模式输出以同样的方式总结；可选的`Found N matches`标头和`[Showing results with pagination = …]`页脚被逐字保留，因此信封得以保留。 `files_with_matches`、 count 和“无匹配项”输出不会像匹配列表一样打开并保留在旧路径上。

渲染器验证整个列表并拒绝不适合的第一行：上下文行（`path-12-text`）或`--`分隔符、 `Binary file … matches`通知、 I/O错误（例如`rg: … No such file or directory`、空行、非数字行字段或带有不明确冒号的路径（ Windows驱动器路径）。因此，以有效行开始并以未知行结束的列表会完整返回，而不会返回部分计数。

### Git 状态（`git status --porcelain`、 `--short`）

`renderGitStatus` （`renderers/gitStatus.ts`，格式`git-status`）仅接受文本 v1 形状：可选的`## branch`行，然后是`XY path`条目。它逐字保留分支行并将条目分为`staged`、 `unstaged`、 `unmerged`、 `untracked`和`ignored`，每个条目都有其总数。在两个轴 (`MM`) 上更改的文件出现在两个轴下方，并带有每个轴的字母；重命名和复制保留双方（`R old.ts -> new.ts`）。完整列出已暂存、未暂存和未合并的条目；未跟踪和忽略的文件按目录分组，包含总数及其前三个名称。引用的路径（带有空格或特殊字节的名称）按书面形式列出，从不重新分组。

该命令必须要求这种格式（`--porcelain`、 `--porcelain=v1`、 `-s`、 `--short`）；人类可读的`git status`保留在遗留路径上。 `-z`输出（NUL分隔）、瓷器 v2、颜色代码、未知状态字母、无双方的重命名、第一行后的`##`行或任何杂散行均完整返回： `-z`和 v2 单独从命令中识别，因此它们永远不会到达截断过滤器。

### 测试运行器输出（Vitest、 Jest 、 pytest ）

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) 总结了已证明通过的测试运行。格式由相关命令命名（`vitest`、 `jest`、 `pytest`，也位于`npx`、 `pnpm exec`、 `yarn`、 `python -m`和`uv run`后面）；像`npm test`这样的包脚本仅在输出本身识别运行器时进行路由。没有命令就无法猜测。 `rtkConfig.renderers`白名单名称为`test-vitest`、 `test-jest`和`test-pytest`，接受的摘要标记为`rtk-render:test-summary`。

- **保留：**跑步者自己的总成绩（Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items`和最后的`N passed, M skipped in Xs`行），在一行注释后面注明省略的进度行数。通过每个文件、每个测试和进度点行都会被删除。
- **分类严格。**读取输出时删除了ANSI代码（摘要中不包含任何内容），并且每个非空行都必须是跑步者为通过跑步打印的行。跑步者的计数必须彼此一致（声明的总数等于结果）并与进度线一致（pytest 点和`PASSED`行与最终计数相对应， Vitest和 Jest 每个文件行与文件和套件计数一致），并且必须提供最终摘要。接受`failed: 0` / `0 failed` ；任何大于零的失败或错误计数都不是。 `renderTestGreen` (`hasFailureSignal`) 的故障防护会在保留的线路上运行。
- **其他任何内容都会完整返回**，不交给遗留过滤器：失败、快照差异或堆栈跟踪、控制台或`stdout |`块、pytest 警告、覆盖率表、丢失或截断的摘要、详细的 Jest 标题、xdist 或监视模式输出、终端重画代码（光标移动、擦除行）、混合运行程序格式或不相加的计数。
- 上面分析上限的输入仍然使用旧版RTK （上限记录`rtk:structural:over-budget`的测试命令）。

**重复日志**（`docker logs`、 `docker compose logs`； `engines/rtk/renderers/repeatedLogs.ts`，格式名称`docker-logs`）。格式仅来自相关命令。渲染器将一系列字节相同、连续且常规的`>= 3`行（级别`TRACE`、 `DEBUG`、 `INFO`、 `NOTICE`，带有可选的 compose 前缀和时间戳）折叠到第一行加上`[N repetições omitidas]`，其中`N`是删除的行数。它使用旧版重复数据删除器使用的相同帮助器 (`identicalRunLength`) 来计算运行，其输出未更改。其他所有内容都按顺序逐字复制：诊断级别（`WARN`、 `ERROR`、 `FATAL`等）（即使重复）、例行行，从共享严重性词汇中提到故障词或携带结果（`started`、 `finished`、 `listening`等）、连续行（堆栈帧、有效负载、空行）以及拥有连续行的例行记录。由任何其他线分隔的两个突发将单独计数。已包含形状类似于省略标记的线条的输入是不明确的，并且会原封不动地返回，任何没有运行折叠的文本也是如此。

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) 压缩一份缩进的JSON文档。它使用`JSON.parse`验证整个文本，然后通过线性字符串感知扫描仅删除标记（空格、制表符、 CR、 LF）之间的空格，因此输出不是重新序列化：键顺序、重复键、数字词素（`9007199254740993`、 `1.50`、 `1E+400`）和字符串转义符在输入时逐字节输出，并且保留字符串内的空格。

- 路由：相关命令必须是`jq`、 `cat <file>.json`或`aws`没有`--output`标志或`--output json` （任何其他`--output`保留在旧路径上）。文本必须以`{`或`[`开头。没有命令的呼叫永远不会路由到JSON。 `rtkConfig.renderers`允许列表与`jq`/`cat`的`json-output`和`aws`的`aws`匹配，与旧检测器使用的名称相同。
- 返回已经紧凑的JSON或没有要删除的空格的文档**不变**。没有采样或遗漏模式。
- 不完全是一个有效文档的文本（截断的、尾随逗号、多个串联文档、尾随单词）将原样返回。
- 与任何其他格式一样，不适合`maxCharsPerResult`压缩文档将原样返回。
- 超过分析上限（512 KiB、8,192 行、一行 16 KiB ）的输入将转到旧版RTK而不调用解析器 (`rtk:structural:over-budget`)。
- 启用结构路径后，路由到JSON调用将不再到达旧版`structured-table`渲染器： JSON对象数组会与每一行和每一列进行压缩，或保持完整，而不是剪切到表中。表渲染器未更改，仍然服务于所有其他情况（标记关闭、超出预算输入、不同的命令）。

## 代码注释移除（`stripCodeComments` / `preserveDocstrings`）

启用 `rtkConfig.applyToCodeBlocks` 后，RTK 还可以从围栏代码块中移除注释：

- `stripCodeComments`（默认为 `false`）— 可选启用。设为 `true` 时，RTK 会移除 JavaScript
  和 TypeScript 围栏代码块中的注释。过去该标志会被读取但从未实际应用，因此默认值仍为
  “保留”，以避免在生产环境中引入未明示的变更。
- `preserveDocstrings`（默认为 `true`）— 移除注释时，保留 JSDoc/`/** … */` 块注释
  （它们承载的 API 文档价值高于其占用的字节成本）。将其设为 `false` 也可移除
  这些注释。

注释移除功能在 `open-sse/services/compression/engines/rtk/codeStripper.ts` 中实现。它使用
**TypeScript 解析器**（而非正则表达式），因此绝不会将字符串、模板和正则表达式字面量误判为
注释；检测到 JSX 时，它会完全中止处理（因此绝不会破坏 JSX 表达式容器中的注释）。
注释移除目前**仅适用于 JavaScript 和 TypeScript**——移除器的 `CodeLanguage` 集合中的其他
语言（Python、Rust、Go、Ruby、Java）会进行空行和空白字符合并，但不会移除注释。经过移除处理的代码块会在
`rulesApplied` 中标记为 `rtk:code-strip`。

> **注意——GCF / 表格编码属于独立引擎。** RTK **不**包含“GCF”
> （Graph Compact Format，图紧凑格式）表格化/列式 JSON 编码器。该编码器取代了较旧的
> `omni-tabular` 编码器，位于 **headroom** 引擎中
> （`open-sse/services/compression/engines/headroom/`，内置编解码器位于
> `headroom/gcf/`）。它与此处记录的 RTK 过滤器流水线无关。

## 配置

全局设置可通过 `/api/settings/compression` 获取。RTK 专用设置也可通过
`/api/context/rtk/config` 获取。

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

`enabledFilters` 和 `disabledFilters` 使用过滤器 ID，例如 `test-vitest` 或 `git-diff`。

完整的 `rtkConfig` 结构由
`open-sse/services/compression/types.ts` 中的 `RtkConfig` / `DEFAULT_RTK_CONFIG` 定义。整个对象作为单一 JSON 值持久化到
SQLite 的 `key_value` 表中，其中 `namespace = "compression"`、`key = "rtkConfig"`
（`src/lib/db/compression.ts`），并在读取时由 `normalizeRtkConfig` 进行规范化。因此，以下每个字段
——包括 `enableGrouping`、`groupingThreshold`、`stripCodeComments` 和 `preserveDocstrings`——
都会通过同一存储进行往返读写，并在重启后保留。

| 键                     | 默认值  | 用途                                                           |
| ---------------------- | ------- | -------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | 引擎级：要折叠的最少连续相同行数（范围为 2–100）               |
| `enableGrouping`       | `false` | 可选启用：折叠连续且近似等价的行                               |
| `groupingThreshold`    | `3`     | 触发分组所需的最少连续相似行数                                 |
| `stripCodeComments`    | `false` | 可选启用：从围栏代码块中移除注释（需启用 `applyToCodeBlocks`） |
| `preserveDocstrings`   | `true`  | 移除注释时保留 JSDoc/`/** … */` 块                             |

## API

| 路由                               | 方法 | 用途                                |
| ---------------------------------- | ---- | ----------------------------------- |
| `/api/context/rtk/config`          | GET  | 读取 RTK 配置                       |
| `/api/context/rtk/config`          | PUT  | 更新 RTK 配置                       |
| `/api/context/rtk/filters`         | GET  | 列出过滤器目录和加载诊断信息        |
| `/api/context/rtk/import`          | POST | 验证或安装 RTK TOML schema v1 文件  |
| `/api/context/rtk/test`            | POST | 预览单个文本有效负载的 RTK 压缩结果 |
| `/api/context/rtk/raw-output/[id]` | GET  | 读取已保留且经过脱敏的原始输出      |
| `/api/compression/preview`         | POST | 预览任意压缩模式                    |

RTK 测试有效负载：

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

压缩预览有效负载：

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

管理路由需要仪表板管理身份验证或匹配的 API 密钥策略。

RTK TOML 验证有效负载：

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

使用 `"action": "install"` 在全局安装已验证的文件。仅在检查并确认替换现有全局文件后，
才添加 `"overwrite": true`。

## 原始输出恢复

RTK 通常仅返回压缩后的文本。为便于调试，`rawOutputRetention` 可以保留经过脱敏的原始输出：

| 值         | 行为                                      |
| ---------- | ----------------------------------------- |
| `never`    | 不保留原始输出                            |
| `failures` | 仅保留可能表示失败的输出                  |
| `always`   | 对每个压缩后的 RTK 原始输出进行脱敏后保留 |

保留的文件写入以下目录：

```txt
DATA_DIR/rtk/raw-output/
```

持久化前会对机密信息进行脱敏，包括常见的 bearer token、API 密钥、Slack token、
AWS 访问密钥，以及赋值形式的 `token=...`、`secret=...`、`password=...` 值。分析数据
仅存储指针 ID、大小和哈希元数据。

## 验证门

集中验证门运行内置的内联过滤器测试，而无需使用外部命令：

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

更广泛的RTK门是：

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

释放前运行宽压缩门：

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## 扩展 RTK

1. 添加或更新过滤器 JSON 文件。
2. 至少包含一个能够证明关键行为的 `tests[]` 示例。
3. 对于新的命令系列，请在 `tests/unit/compression/fixtures/rtk/` 下添加夹具。
4. 引入新的输出类别时，请添加命令检测覆盖。
5. 运行验证门禁和完整的 RTK 门禁。
6. 如果过滤器仅用于当前项目，请提交 `.rtk/filters.json`，并且仅在审核后刷新 `.rtk/trust.json`。

---

## 强度级别 (v3.8.16 +)

RTK支持**3 个强度级别**之间的权衡**压缩攻击性**和**安全**。级别通过引擎配置中的`config.intensity`设置。

### 3个级别

| 等级                | 线路预算 (`maxLinesPerResult` x) | 保留头/尾 | 代币节省 | 风险   | 最适合                   |
| ------------------- | -------------------------------- | --------- | -------- | ------ | ------------------------ |
| `minimal`           | x1.5（默认 120 行 180 行）       | 24 / 24   | ~20-40%  | 很低   | 具有关键背景的生产       |
| `standard` （默认） | x1（120 行）                     | 24 / 24   | ~50-70%  | 低的   | 每日编码课程             |
| `aggressive`        | x0.5（60 行）                    | 16 / 16   | ~70-90%  | 中等的 | 长时间会话，最大程度节省 |

强度仅缩放**line/char预算**。它不是一个安全开关：每个过滤器阶段都在每个级别运行，因此`minimal`仍然会删除过滤器的`dropPatterns`匹配行，并仍然应用其`includePatterns`。

### 截断发生的地方

预算在`open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`) 中计算，在调用站点 (`index.ts:369-374`) 上缩放到`maxLinesPerResult` / `maxCharsPerResult`，并由`smartTruncate()` (`engines/rtk/smartTruncate.ts`) 强制执行：

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

两者都**头**和**尾巴**每个部分的内容都被保留；当截断开始时，中间内容将被删除。严重性行和与过滤器的`preserve.*Patterns`匹配的行保留在这些切片之外，并且`[rtk:truncated N lines]`标记在字符传递后重新计数，因此文本中的数字始终与缺少的数字匹配。

当`maxLinesPerResult`等于`1`或更大时，缩放后的预算对于完整的头部和尾部来说太小，最终的上限会按比例缩小，直到它们适合（包括标记线）。严重性线仍然排在首位，因此包含许多严重性线的产出可能会比预算长。这行步骤总是留下第一行和最后一行，所以它的最小结果是三行；字符限制还可以进一步削减。 `0`保留完整的头部和尾部，并且过滤器自己的`headLines` / `tailLines`永远不会缩小。

### 哪些内容保留，哪些内容被删除

| 内容                 | 最小的   | 标准     | 挑衅的   |
| -------------------- | -------- | -------- | -------- |
| 错误/堆栈跟踪        | 保留✅   | 保留✅   | 保留✅   |
| 测试失败             | 保留✅   | 保留✅   | 保留✅   |
| 构建错误             | 保留✅   | 保留✅   | 保留✅   |
| 测试通过（详细）     | 保留✅   | 🟡崩溃了 | 🟡崩溃了 |
| 例程输出（信息日志） | 🟡崩溃了 | 🟡崩溃了 | ❌掉落   |
| 进度条               | 🟡崩溃了 | ❌掉落   | ❌掉落   |
| 横幅 / ASCII艺术     | 🟡崩溃了 | ❌掉落   | ❌掉落   |

### 生产线阶段的保证

- **结果线仍然存在。**退出状态行 (`exit code 0` / `exit code 1`)、大写状态标记（例如通过检查时打印的脚本）以及管道自己的`[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`标记不受`dropPatterns`约束，始终由`includePatterns`保留，并且从不折叠（`severityVocabulary.ts:isOutcomeLine`，从`lineFilter.ts`调用）。详细的每个测试行（以`ok`结尾的每个测试行，或命名测试文件的`PASS`行）仍然是可删除的：这就是jest/cargo包含列表的用途。
- **过滤器仅在其命令被确认时才能删除行。**过滤器选择也回落到过滤器自己的`match.patterns`，并且内容命中之一是置信度`0.25`。因此，行删除阶段（`includePatterns` / `dropPatterns` / `collapsePatterns`）需要检测器置信度`>= 0.5`或过滤器自己的`commands`模式与检测到的命令（`index.ts:258`， `filterLoader.ts:filterMatchesCommand`）相匹配。在较弱的证据上，过滤器仍然贡献其preserve/priority模式，它只是无法删除任何内容。
- **每个文件都会忽略多文件结果。**连接多个文件（`--- path ---`、 `=== path ===`、 `<file path=...>`）的工具结果被分成多个段，每个段都保留自己的标头以及自己内容的切片，每个段都有自己的掉落计数（`smartTruncate.ts:splitFileSegments`）。少于两个标头意味着不会分割，因此单个文件读取永远不会被重新调整。
- **非 shell 读取不限于一次内容检测器命中。**对于`read`/`glob`/`grep`风格的工具，在应用通用line/char上限 (`index.ts:isDocumentLikeRead`) 之前，分类需要两个对齐的内容模式。

### 选择正确的强度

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

### 配置强度

**每个组合**（在组合配置中）：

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

**以编程方式**:

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) 是一个`CompressionEngine`并且没有`updateConfig`方法。通过注册表助手更新引擎的配置：

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### 验证效果

使用**验证门**（见下文）以确认您的过滤器在您选择的强度下是安全的：

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## 自定义过滤器开发 (v3.8.16 +)

`engines/rtk/filters/`目录包含**49个+内置过滤器JSON文件**。您可以添加自己的压缩工具来压缩默认工具未涵盖的自定义工具的输出。

### 过滤器架构 (Zod)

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

### 示例：Python 回溯过滤器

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

### 加载自定义过滤器

将文件放在可识别的位置：

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

过滤器在启动时通过`open-sse/services/compression/engines/rtk/filterLoader.ts`中的`loadRtkFilters()`自动加载。加载器从以下位置发现过滤器：

- 内置目录： `open-sse/services/compression/engines/rtk/filters/`
- 用户目录： `~/.omniroute/rtk/filters/`
- 项目目录： `<project>/.rtk/filters/`

以编程方式加载过滤器：

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### 验证

过滤器在加载时根据Zod模式进行验证。结构不良的过滤器将无法加载并记录错误：

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

要验证所有已安装的过滤器，请调用从`open-sse/services/compression/engines/rtk/verify.ts`导出的`runRtkFilterTests()`。

### 最佳实践

1. **始终包含`tests[]`** —他们证明你的过滤器有效并防止回归
2. **使用`matchOutput`进行短路**—如果单行讲述故事，则替换整个块
3. **更喜欢`keep`而不是`strip`** —明确的“始终保留”规则比“始终删除”更安全
4. **在所有 3 个强度级别进行测试**— `minimal`只会扩大线路预算，因此删除太多的过滤器在那里同样可见； `aggressive`应该仍然保留错误
5. **使用`unless`字段**—防护短路“如果 X 存在则不触发”

---

## 原始输出恢复和验证门

当RTK积极压缩输出时，您可以**恢复原始文本**用于调试、审核或重放。

### 原始输出恢复的工作原理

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

### 启用原始输出存储

**按请求**（在组合配置中）：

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

**默认**： `rawOutput.enabled: false` （节省存储空间）。

### 仓储成本

| 按请求                 | 1MB上限      | 10MB上限      |
| ---------------------- | ------------ | ------------- |
| 平均压缩输出           | ~            | ~             |
| 存储原始输出           | ~ 50-500KB   | ~ 500KB-5MB   |
| 拥有 1000 requests/day | 50-500MB/day | 500MB-5GB/day |

> **推荐**：仅启用原始输出**调试会话**或者**抽样审计**，并非始终在线。

### 恢复原件

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId`在压缩后以`CompressionStats.rtkRawOutputPointers[]`返回。有关函数签名，请参阅`open-sse/services/compression/engines/rtk/rawOutput.ts:102` 。

### 验证门

这**RTK过滤器验证**(`open-sse/services/compression/engines/rtk/verify.ts`) 根据其`tests[]`验证所有滤波器，并确保所有 3 个强度级别的行为都是正确的。

**致电`runRtkFilterTests()`**运行验证：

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

**它验证了什么**:

1. 每个过滤器都会加载并通过架构验证
2. 每个`tests[]`条目都会产生预期的输出
3. `minimal`强度扩大了线路预算 (x1.5)，但仍然适用于每个滤波器级
4. `aggressive`强度保留错误、测试失败和堆栈跟踪
5. 压缩输出永远不会大于原始输入

- 来源： `open-sse/services/compression/engines/rtk/` （引擎模块加上`filters/`）

- **合并过滤器更改之前**—始终确保测试通过
- **升级RTK引擎后**—架构可能已更改
- **定期监测**—防止测试夹具漂移
- **添加新的tool/command家族时**—证明新过滤器有效

---

## 参见

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) —完整压缩管道概述
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) —引擎注册表和内置引擎
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) —自定义引擎、语言包、堆叠管道
- 来源： `open-sse/services/compression/engines/rtk/` （引擎模块加上`filters/`）
