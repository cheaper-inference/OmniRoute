# CLI Integrations (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

有关共享可执行清单、受限子环境和持久Gemini设置，请参阅[CLI启动合约](./CLI-LAUNCH-CONTRACTS.md)。

OmniRoute提供了一系列`setup-*`命令，这些命令配置编码CLI （Codex、 Claude Code、 OpenCode、 Cline等）以使用OmniRoute作为其后端—因此该工具与**一**端点和OmniRoute通过自动回退路由到正确的提供者。设置命令使用活动的本地或远程OmniRoute上下文并在上配置该工具**你的**机器。基于目录的配方从服务器获取模型；单模型食谱接受`--model`或提示输入模型ID。只要工具支持， API键就会被环境变量引用。下面列出了保存工具本地环境文件的命令。

目录和自动化命令涵盖不同的工具集：

| 表面                           | 数数 | 这意味着什么                                |
| ------------------------------ | ---- | ------------------------------------------- |
| 工具目录                       | 39   | 记录的编码工具和代理，包括手动和IDE集成     |
| `omniroute run <target>`       | 8    | 启动提供目标端点、凭证和模型的适配器        |
| `omniroute configure <target>` | 12   | `setup-*`命令支持的交互式配置配方           |
| `setup-*`命令                  | 16   | 注册的设置命令，包括guided/manual编辑器设置 |

计数反映了 2026 年 11 月 17 日的[工具清单](../../config/cli-tools-manifest.json)和[命令注册表](../../bin/cli/commands/registry.mjs)。目录条目并不意味着启动适配器。请参阅[CLI工具目录](../reference/CLI-TOOLS.md)以获取完整清单。

还有一个通用启动器— `omniroute run <target>` —可以生成`claude`、 `codex`、 `aider`、 `goose`、 `opencode`、 `qwen`、 `gemini`、 `whycodes`或`omp`，并注入正确的 env ，而无需编写任何配置。目标及其别名来自规范清单`bin/cli/cli-manifest.mjs` （`claude-code|cc|anthropic`、 `codex-cli|openai-codex|openai`、 `goose-cli`、 `open-code`、 `qwen-code`、 `gemini-cli`、 `why-codes|why`、 `oh-my-pi|ohmypi`），并且`omniroute completion`提供相同的源自清单的目标词。 `omniroute launch <tool>`使用每次启动会话令牌和从您连接的提供程序构建的模型列表启动受支持的编码工具，并在没有运行时自动启动本地网关（请参阅[LAUNCH.md](./LAUNCH.md) ）。没有工具名称的旧版按工具启动器— `omniroute launch` (Claude Code) 和`omniroute launch-codex` (Codex) —仍然可用。

提供者入职可从相同的local/remote上下文获得。下面的 API-first 命令将管理身份验证与提供者凭据分开，并且从不在结构化输出中打印凭据：

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

对于脚本，首选`--credential-stdin`或`--credential-env`； `--credential`保留供受控本地使用。 `providers remove`需要非交互式终端上的`--yes`，并且所有五个命令都遵循活动上下文或全局`--base-url`/`--api-key`选项。

提供者选择器拒绝不明确的ID前缀、名称或提供者名称；当多个连接匹配时使用全连接ID。创建和编辑命令读回保存的连接，删除则验证它不再可读。导入会跳过现有的provider/name对。导入的条目不能覆盖提供给CLI管理端点、上下文或管理凭据。

对于两个最丰富的集成的一次性、手写的基本设置，请参阅每个工具的深入研究：

- [Claude Code配置](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI配置](./CODEX-CLI-CONFIGURATION.md)
- [远程模式](./REMOTE-MODE.md)—从您的笔记本电脑驱动远程OmniRoute (VPS / Tailnet)
- [VS代码Copilot聊天](./VSCODE-COPILOT.md)— OmniCopilot扩展；它还可以从编辑器内部为您运行这些`setup-*`命令

---

## 主表

每个命令都尊重**主动语境**（使用`omniroute connect`设置，请参阅[远程模式](./REMOTE-MODE.md)）或显式`--remote <url> --api-key <key>`标志。下面的“本地与远程”意味着：没有任何标志，它的目标是`http://localhost:20128`；使用`--remote` （或活动的远程上下文），它将该服务器配置为后端并在本地写入配置。基于目录的配方还从该服务器获取模型。

| 命令                       | 工具                          | 它写了什么                                                                                                                                      | 关键标志                                                                                                                                   | 本地与远程 |
| -------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `omniroute setup-codex`    | OpenAI Codex CLI              | `~/.codex/<name>.config.toml` —每个兼容文本模型一个配置文件 (`codex --profile <name>`)                                                          | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | 两个都     |
| `omniroute setup-claude`   | Claude Code                   | `~/.claude/profiles/<name>/settings.json` —每个匹配型号一个配置文件 (`CLAUDE_CONFIG_DIR`)                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | 两个都     |
| `omniroute setup-opencode` | OpenCode （兼容 openai）      | `~/.config/opencode/opencode.json` — `omniroute`提供程序与每个目录模型 (`opencode -m omniroute/<model>`)                                        | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | 两个都     |
| `omniroute setup-cline`    | Cline                         | `~/.cline/data/{globalState,secrets}.json` （CLI模式） +打印VS代码扩展设置                                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | 两个都     |
| `omniroute setup-kilo`     | 基洛代码                      | `~/.local/share/kilo/auth.json` (CLI) +将`kilocode.*`合并到VS代码`settings.json`如果存在）                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | 两个都     |
| `omniroute setup-continue` | 继续/ `cn` CLI                | `~/.continue/config.yaml` — `provider: openai`型号，钥匙通过`${{ secrets.OMNIROUTE_API_KEY }}`                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 两个都     |
| `omniroute setup-cursor`   | Cursor                        | —不会打印应用内步骤（Cursor配置是不透明的SQLite）                                                                                               | `--remote` `--api-key` `--only` `--port`                                                                                                   | 两个都     |
| `omniroute setup-roo`      | 袋鼠代码                      | `~/.omniroute/roo-settings.json` （导入文档）如果VS代码`settings.json`存在，则+设置`roo-cline.autoImportSettingsPath`                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | 两个都     |
| `omniroute setup-crush`    | Crush                         | `~/.config/crush/crush.json` — `openai-compat`提供者，通过`$OMNIROUTE_API_KEY`密钥                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 两个都     |
| `omniroute setup-zed`      | Zed                           | `~/.config/zed/settings.json` — `openai_compatible.omniroute`提供者（≤ 25 支持工具的型号），通过`$OMNIROUTE_API_KEY`密钥                        | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | 两个都     |
| `omniroute setup-goose`    | 鹅                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) +打印 env 配方                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 两个都     |
| `omniroute setup-aider`    | 艾德尔                        | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) +打印 env 配方                                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 两个都     |
| `omniroute setup-qwen`     | Qwen代码                      | `~/.qwen/settings.json` — V4 `modelProviders.openai`数组+ `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | 两个都     |
| `omniroute setup-gemini`   | Gemini CLI （原生Gemini API） | `~/.gemini/settings.json` — auth选择和模型； `~/.gemini/.env` —密钥、服务器根和Gemini环境                                                       | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | 两个都     |
| `omniroute setup-5dive`    | 5dive（代理舰队）             | `$HOME` —下什么都没有写5dive**身份验证配置文件**（`/var/lib/5dive/auth-profiles/<name>/`）通过`5dive agent auth set`；仅 root，在舰队主机上运行 | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | 两个都     |
| `omniroute setup-whycodes` | WhyCodes                      | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`);路径是`$WHYCODES_HOME/config.toml`或`~/.whycodes/config.toml`              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 两个都     |
| `omniroute setup-omp`      | 噢我的派 (`omp`)              | `~/.omp/agent/models.yml` (`providers.omniroute`, key via env-var NAME) +可选`modelRoles`合并到`~/.omp/agent/config.yml`                        | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | 两个都     |
| `omniroute run <target>`   | 运行时启动（通用）            | —没有使用正确的 env 和 args 生成`claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` ； Qwen和Gemini使用临时隔离住所          | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | 两个都     |
| `omniroute launch`         | Claude Code                   | 没有—生成`claude`并注入`ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | 两个都     |
| `omniroute launch <tool>`  | 任何可启动的工具              | 您自己的配置中没有任何内容：私有临时目录中的每次启动配置、会话令牌                                                                              | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | 两个都     |
| `omniroute launch-codex`   | OpenAI Codex CLI              | 通过`-c`标志注入`omniroute`提供程序， —不会生成`codex`                                                                                          | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | 两个都     |

关于标志的注释（在命令源中验证）：

- `--remote <url>` —使用远程OmniRoute （覆盖`--port`和活动上下文）。 `--api-key <key>`提供该服务器的凭证（默认为`OMNIROUTE_API_KEY`环境变量，或活动上下文的令牌）。
- `--only <patterns>` —逗号分隔的子字符串；仅保留匹配的模型IDs （例如`--only glm,kimi`）。可用于`setup-codex`、 `setup-claude`、 `setup-opencode`、 `setup-continue`、 `setup-cursor`、 `setup-crush`、 `setup-zed`。
- `--dry-run` —准确打印将要写入的内容，而无需触及文件系统。可用于每个`setup-*`命令**除了**`setup-cursor` （从不写入文件）。
- 对于没有模型自动发现功能的工具，需要`--model <id>` — （或以交互方式选择）： Cline、 Kilo、 Roo、 Goose、 Qwen、 Gemini、 Aider、 5dive、 WhyCodes。这些工具还接受`--yes`进行非交互式运行（然后需要`--model`）。 `setup-opencode`采用`--model`设置默认的顶级模型。 `setup-omp`具有模型自动发现功能，因此不需要任何标志： `--model`固定`default`角色，而`--role <name>=<id[:thinking]>` （可重复或`--roles-all`）将每个角色固定合并到`modelRoles`中； `@alias`值在书面YAML中引用。
- `omniroute run`上的`--model <id>`遵循清单的每个目标连接 (`bin/cli/cli-manifest.mjs`)：**助手**接收`--model openai/<id>`，并且**开放代码**和**奥普**接收`--model omniroute/<id>` （仅当id尚未携带时添加前缀）；**曲文**和**双子座**逐字接收 ID；**克劳德**通过`ANTHROPIC_MODEL`获取，**鹅**通过`GOOSE_MODEL`,**原因码**通过`-P omniroute -m <id>`和**法典**通过`-c model_providers.omniroute.*`参数。**Qwen是唯一硬需要`--model`的运行目标**— `omniroute run qwen`如果没有它，则退出`2`并出现显式错误。
- `--port <port>` —本地OmniRoute端口（默认`20128`，设置`--remote`时忽略）。出现在所有`setup-*`和两个启动器上。
- `omniroute run`退出代码：子CLI自己的退出代码逐字传播； `2` =无效参数（不支持的目标、缺少必需的`--model`、容器防护）； `127` =目标二进制文件不在`PATH`中； `130`/`143`/`129`当启动由`SIGINT`/`SIGTERM`/`SIGHUP`结束时； `1` =其他运行时启动失败。
- 两个启动器（`launch`、 `launch-codex`）接受`--profile <name>`来选择由`setup-claude` / `setup-codex`编写的配置文件，以及底层`claude` / `codex`二进制文件的传递参数。

交互式选择器也由设置食谱共享：

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure`目前委托给`codex`、 `claude`、 `opencode`、 `qwen`、 `gemini`、 `aider`、 `goose`、 `cline`、 `continue`、 `kilo`、 `5dive`、 `whycodes`和`omp`的测试配方。仅 IDE、 MITM和仅指南目录条目仍然显式`setup-*` /manual流，并且不作为可启动目标呈现。

> `setup-opencode`是**轻量级 openai 兼容**OpenCode整合。还有一个更丰富的插件集成— `omniroute setup opencode` —可以安装`@omniroute/opencode-plugin`。它们是不同的命令；上表记录了`setup-opencode`。
>
> 该插件有两个包，每个OpenCode主要一个，因为两个加载器期望不同的入口点： `@omniroute/opencode-plugin`用于OpenCode v1， `@omniroute/opencode-plugin-v2`用于OpenCode v2。 v2 包是新的（`0.1.0`），并遵循仍在移动的主机合约，因此它将形状OpenCode种子读取到目录草稿中，而不是假设一个。通过向`opencode.json`添加`plugins`条目来安装它； `omniroute setup opencode`仍然安装v1包。选项和凭证查找顺序位于包README中。

---

## OpenCode 2.x：模型兼容性设置

OpenCode 2.x（在 2.4.5 上检查）读取每个模型上的可选`compatibility`块。它告诉OpenCode该模型背后的API的怪癖。 `setup-opencode`不写任何内容。该块仅存在于 2.x `providers`映射中。 `setup-opencode`写入的`provider`条目在其模型上没有`compatibility`字段，因此在新 id 下添加第二个提供程序，例如`omniroute-compat`。

| 环境                                  | 将其设置为                                      | OmniRoute用它做什么                                                                                                                                                                                                                                              |
| ------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | 需要将其推理返回的思维模型，例如DeepSeek、 Kimi | OpenCode sends the reasoning field on every earlier assistant message. This also turns on `requireReasoning`, which OpenCode already turns on for DeepSeek model ids. OmniRoute keeps `reasoning_content` on earlier tool-call turns for providers that need it. |
| `supportsPromptCacheKey: true`        | 上游接受`prompt_cache_key`的模型                | OpenCode然后发送一个稳定的`prompt_cache_key`。 OmniRoute保留客户端发送的密钥而不是创建自己的密钥，当组合订购缓存命中目标时将其用作亲和密钥，并将其保留在 OpenAI 格式主体中。它会删除NVIDIA NIM的密钥。当上游拒绝未知的主体字段时，将其保留为未设置。             |

`cacheFormat`对于默认模式下OmniRoute提供的Claude模型没有影响。 OmniRoute在Claude请求上放置自己的缓存断点，并删除OpenCode添加的`cache_control`标记，因为在 Claude 格式的目标上，它仅保留Claude Code客户端标记（以及DigitalOcean目标上的显式标记）。接受 OpenAI 格式标记的目标（例如 Bedrock 和OpenRouter `anthropic/*`模型）会保留每个客户端的标记。

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

使用`/v1/models`中的模型 ID。使用`opencode -m omniroute-compat/<model id>`选择一个。有关OmniRoute如何恢复客户端丢弃的推理，请参阅[推理重播缓存](../routing/REASONING_REPLAY.md)。

---

## OpenCode 2.x： Gemini模型和`google`提供者

OmniRoute服务于Gemini在`/v1beta/models/<model>:generateContent`和`:streamGenerateContent`下生成API。它没有`/v1beta/interactions`路由：那里的请求使用代码`unknown_route`回答`404`。

在OpenCode 2.x 中， `google`提供者可以使用这两个APIs中的任何一个。 OpenCode从其模型目录中选择一个，并且您设置的`baseURL`不会更改该选择。对于目录标记为交互API的模型，将`settings.baseURL`设置为OmniRoute的`google`提供程序调用缺失的路由并失败并返回`404`。

要使用此类模型，请不要设置`google`提供者的`baseURL`。相反，添加一个与 OpenAI 兼容的提供程序，其形状与上一节中的`omniroute-compat`相同：包`@opencode/ai/providers/openai-compatible`和`baseURL` `http://localhost:20128/v1`。使用`/v1/models`中的模型 ID 并使用`opencode -m omniroute-compat/<model id>`选择它。 `omniroute setup-opencode`已经写了一个OpenAI兼容的provider，所以它不存在这个问题。

---

## 本地使用

当OmniRoute在`localhost:20128`上运行时，只需运行工具的安装命令即可。该目录是从本地服务器获取的。

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

无需编写任何配置即可启动（仅限环境注入）：

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## 远程使用

使用`--remote` + `--api-key`将任何设置命令指向远程OmniRoute。目录是从远程获取的；配置写在您的本地计算机上。

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

与其每次都传递`--remote`/`--api-key`，不如登录一次，让**主动语境**自动提供它们：

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

有关上下文、范围和令牌管理，请参阅[远程模式](./REMOTE-MODE.md)。

---

## 5个潜水代理队

[5dive](https://5dive.ai)运行一组长期运行的编码代理，每个代理都是其自己的 Unix 用户下的 systemd 单元。 CLI本身并不是一个编码，所以`omniroute run`没有什么可以启动— `5dive`是一个**仅配置**目标。

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

两种形式都写一个5dive**身份验证配置文件**，然后绑定到该配置文件的每个`claude`席位都会与OmniRoute进行对话。该目标具体有以下三点：

- **它以 root 身份在舰队主机上运行。** 5dive 的动词作用于本地 systemd 单元和 root 拥有的状态目录；没有远程模式。当配方还不是 root 时，它会通过`sudo`重新执行（`--no-sudo`将其关闭并打印命令）。
- **除非是环回，否则端点必须是`https://` 。**代理的API密钥在每个请求上都依赖URL ，并且 5dive 拒绝明文的开箱端点。私有LAN地址也不例外。
- **每个座椅各自的型号引脚均高于轮廓。**该配置文件带有`ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`，但仍固定到库存型号 ID 的座位在第一次转动时失败，并显示_“所选型号存在问题”_。通过`--agent <name>` （可重复）来固定座椅；当您不这样做时，配方会打印该命令。

API密钥已交给 5dive**标准输入**(`--api-key=-`)，因此它永远不会出现在`ps`输出中。

将个人资料指向OmniRoute**组合**使车队提供者进行故障转移的不是单一模型：当主要端点在[#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578)上记录的运行中中途发生硬故障时，代理完成了回退中的剩余步骤，并且从未出现中断。

---

## Qoder CLI作为自定义提供程序（手动）

Qoder CLI (`qodercli`) 可以将其请求发送到您声明为自定义提供程序的 OpenAI 兼容端点。没有`setup-*`命令，也没有仪表板卡，因此您需要自己编辑设置文件。本节介绍Qoder CLI作为OmniRoute的客户端。 OmniRoute调用的Qoder提供程序在[提供程序指南](../getting-started/PROVIDERS-GUIDE.md)中进行了描述。

将提供程序添加到`~/.qoder/settings.json`并保留已有的密钥：

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

然后导出密钥并使用`-m <provider id>/<model id>`选择模型。添加`-p`以进行一次性运行：

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **基地URL。**将OpenAI形式与`/v1`一起使用，如上所述。 Qoder将`/chat/completions`添加到`baseUrl`的路径中。该值必须是没有凭据、查询或片段的HTTP(S) URL 。
- **钥匙。** `apiKey`是必需的，并且客户端建议使用`$OMNIROUTE_API_KEY`等环境引用，以便密钥不会出现在文件中。将其作为不记名令牌发送（`authType: "bearer"`，默认值）。
- **提供者 ID 和型号密钥。** id（上面的`omniroute` ）以字母或数字开头，仅包含字母、数字、点、下划线和破折号。 `qoder`和`qwen-subscription`保留。 Qoder在第一个`/`分割`-m`值：左侧部分选择提供者，右侧部分是模型 id，因此`-m omniroute/glm/glm-5.2`选择模型`glm/glm-5.2`。
- **上下文窗口。**没有`models`条目的模型将获得客户端的保守默认值。列出您使用的每个模型，并将`contextWindow`设置为`GET /v1/models`中的`context_length` 。
- **帐户要求。** Qoder允许自定义提供程序模型仅针对具有 2 级或更高级别`allow_byok`功能开关的登录帐户运行。在任何请求到达OmniRoute之前，其他帐户和服务帐户都会被拒绝。自定义提供程序也在`--bare`运行中关闭。这是从客户端源读取的，未使用真实账户进行测试。

---

## 基本URL约定（哪些工具需要`/v1`）

OmniRoute在`/v1`暴露OpenAI表面，在根处Anthropic表面，并在`/v1beta`暴露本机Gemini表面。每个集成都连接到其工具期望的形式（在命令源中验证）：

| 一体化                                                                       | 基础URL编写 | `/v1`?                                  |
| ---------------------------------------------------------------------------- | ----------- | --------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                              | 根          | 没有— Cline附加`/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                                | 根          | 没有— Goose 附加路径                    |
| `setup-aider` (`OPENAI_API_BASE`)                                            | 根          | 没有— LiteLLM附加`/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor`   | 与`/v1`     | 是的                                    |
| 粉碎，手作`anthropic`提供者（`base_url`）                                    | 根          | 没有— Crush 追加`/v1/messages`          |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)          | 与`/v1`     | 是的                                    |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                              | 根          | 无— Claude代码附加`/v1/messages`        |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)         | 与`/v1`     | 是的                                    |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                             | 与`/v1`     | 是的                                    |
| `setup-omp` （ `~/.omp/agent/models.yml`中的`providers.omniroute.baseUrl` ） | 与`/v1`     | 是的                                    |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                      | 根          | 没有— SDK附加`/v1beta/models/…`         |
| `setup-5dive` （身份验证配置文件中的`ANTHROPIC_BASE_URL` ）                  | 根          | 无— Claude代码附加`/v1/messages`        |
| `setup-whycodes` (`[providers.omniroute].base_url`)                          | 与`/v1`     | 是的— WhyCodes帖子`/chat/completions`   |

Crush 注意：类型为`anthropic` （或`messages`）的 Crush 提供程序不会从其`base_url`中剥离`/v1` ，因此以`/v1`结尾的基本URL会使 Crush 发布`/v1/v1/messages`。 OmniRoute也提供双重路径（它被重写为`/v1/messages`），但根URL是干净的形式。 `setup-crush`编写的`openai-compat`提供程序是不同类型并保留`/v1`。

---

## 自定义提供者的Anthropic消息格式

Cline、 jcode 和OpenCode也可以以Anthropic消息格式与OmniRoute对话。没有`setup-*`命令写入此形式，因此您需要手动设置它。两条规则涵盖了所有这些：

- **基础URL必须以`/v1`结尾。**这些客户端将`/messages`附加到基础URL，而OmniRoute仅服务`/v1/messages` 。它没有裸露的`/messages`路由或重写，因此没有`/v1`的`http://localhost:20128`不起作用。
- **将OmniRoute密钥作为`x-api-key`发送**与`anthropic-version`标头一起。所有三个客户端都发送。 `Authorization: Bearer`也被接受。

| 客户             | 在哪里设置                                                                         |
| ---------------- | ---------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `anthropic`提供者的`baseUrl` （见下文）                 |
| 代码             | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`，API-key 模式（ OAuth登录会忽略它） |
| OpenCode 2.4.5   | 使用`@ai-sdk/anthropic`的提供者的`options.baseURL` （见下文）                      |

**Cline.** `cline auth`拒绝`anthropic`提供程序的`--baseurl` ，因此将基本URL写入Cline数据目录中的`settings/providers.json`文件中。将任何其他提供程序保留在文件中：

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

对于Cline `setup-cline`编写的 OpenAI 兼容路径保持默认。仅当您需要消息格式时才使用上面的表格。

**j 代码。**在 API 密钥模式下，jcode 使用`x-api-key`和`anthropic-version`发送到`$ANTHROPIC_BASE_URL/messages` 。按照 jcode 期望的Anthropic API键（ `ANTHROPIC_API_KEY`变量）的方式设置键，并将OmniRoute键放在那里。如果设置了`ANTHROPIC_AUTH_TOKEN` ，jcode 将使用该值并将其作为`Authorization: Bearer`发送。

**OpenCode.**在`setup-opencode`写入的提供者旁边添加第二个提供者。保留`{env:OMNIROUTE_API_KEY}`引用，以便密钥远离文件：

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode从基础URL中删除尾随`/`并附加`/messages`。它没有添加`/v1`，所以你自己写吧。使用`opencode -m omniroute-anthropic/<model>`选择模型。

---

## 保持本机依赖更新： `--include=optional`

当您使用`omniroute update`更新时（确认后，或使用`--apply`）， OmniRoute会使用`--include=optional`运行安装：

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

这是**不是**您传递给`omniroute update` —标志始终由更新程序应用。即使您的 npm 配置设置了`omit=optional`，它也能保证`optionalDependencies` （`better-sqlite3`、 `keytar`、 `tls-client`、 LLMLingua SLM堆栈）在更新后继续存在，否则会默默地删除本机SQLite驱动程序和操作系统密钥环绑定。要预览确切的命令而不应用：

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

其他`omniroute update`标志（在源代码中验证）： `--check` （如果过时则退出 1）、 `--apply` （安装时不提示）、 `--changelog`、 `--no-backup`、 `--yes`、 `--rollback-on-failure` （见下文）。

### 从失败的更新中恢复： `--rollback-on-failure`

`omniroute update --rollback-on-failure` （默认关闭）安装确切的新版本，如果不能证明它是健康的，则将以前的版本及其数据放回原处。当功能标志`MANAGED_UPDATE_ROLLBACK_ENABLED`打开时，仪表板更新按钮执行相同的操作（请参阅[`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ）。关闭该选项或标志后， `omniroute update`和仪表板的行为与以前完全相同。

**支持：** Linux上的全局npm install，作为 CLI 管理的服务运行（`omniroute serve --daemon`， `DATA_DIR/server/`下的 pid 文件）。**不支持**（更新保持了今天的流程，并有一条消息说明原因）： Docker、 Electron、 Windows、从源安装、前台管理程序（没有`--daemon` `omniroute serve` ）以及由 systemd 或 pm2 运行的服务。当另一个托管更新正在运行或磁盘无法保存快照时，在发生任何更改之前，受支持的主机将被拒绝。

它的作用（按顺序）：

1. 预检：检查上面的内容、安装的版本、服务环境（数据目录、端口、无TLS）和可用磁盘空间。
2. 启动一个从包树外部的副本运行的分离协调器，因为`npm install -g`替换了该树。它采用独占锁并将其状态记录在`DATA_DIR/managed-update/<operation id>/state.json`中。
3. 停止服务，然后将`DATA_DIR` （不带`managed-update/`）和已安装的包复制到该操作目录中。
4. 运行`npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`，再次启动服务并等待最多 3 分钟以准备就绪。
5. 就绪意味着进程不是已停止的进程之一、磁盘上的目标版本以及`/api/health/ping`回答 200（它检查SQLite）。旧进程的 200 永远不算数。
6. 如果失败，它会停止候选者，将候选者的数据和失败的包树移到一边（`candidate-data/`和`<package>.failed-<id>`；它们保留用于诊断，从不删除），恢复快照一次，启动以前的版本并以相同的方式证明它准备就绪。

结果是`updated`、 `rolled-back` （退出 1，以前的版本再次运行）、 `manual-recovery` （退出 1）或`unsupported`之一。 `manual-recovery`之后快照被保留并且命令打印步骤；简而言之：运行`omniroute stop`，将当前`DATA_DIR`内容移到一边（不要删除它们），将`DATA_DIR/managed-update/<operation id>/data-snapshot/`复制回来，如果需要的话重新安装以前的版本（`npm install -g omniroute@<previous>`），然后`omniroute serve --daemon`。前一个包的副本位于数据快照 (`previous-package/`) 旁边。成功且干净回滚后，快照副本将被删除；状态文件、日志和保留的故障工件将保留。

要了解的限制：交换包时服务会关闭，候选者会在其准备窗口期间回答真实流量。仪表板会话出现短暂中断；该页面保留最后一个已知阶段，并在服务器返回后通过 id（`GET /api/system/version?operationId=<id>`，管理身份验证）读取最终结果。

---

## 通过 `omniroute run gemini` 使用 Google Gemini CLI

已根据 `@google/gemini-cli` 0.50.0 验证其约定：该 CLI 遵循
`GOOGLE_GEMINI_BASE_URL`，并向其发送 `POST /v1beta/models/<model>:generateContent`
（以及 `:streamGenerateContent?alt=sse`）请求——这与 OmniRoute 的原生
Gemini 接口（`/v1beta`）完全一致。`omniroute run gemini` 会自动完成以下配置：

- `GOOGLE_GEMINI_BASE_URL` → 当前生效的 OmniRoute Base URL（根地址，不含 `/v1`）；
- `GEMINI_API_KEY` → 解析后的 OmniRoute 凭据（来自选项、环境变量或上下文）；
- 一个**临时且隔离的 `GEMINI_CLI_HOME`**，其 `.gemini/settings.json`
  会选择 `gemini-api-key` 身份验证，因此已存储的 Google OAuth 会话（Code Assist）
  永远不会覆盖指向 OmniRoute 的启动配置——退出后会将其删除；
- **环境变量卫生处理**：从子进程环境中清除 `GOOGLE_API_KEY`、
  `GOOGLE_GENAI_USE_VERTEXAI` 和 `GOOGLE_GENAI_USE_GCA`（这些变量会将
  身份验证重定向至 Vertex/Code Assist），并设置
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` 作为双重保险的后备方案——其他
  `run` 目标也会对各自冲突的变量执行相同处理；
- 根据 `--provider`/`--model` 注入 `--model <id>`。

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini 的工作区信任防护在无头模式下仍然有效——请自行传递
`--skip-trust`（或以交互方式信任该目录）；启动器刻意不会绕过此防护。
此启动器不同于 **ACP 注册**
（`src/lib/acp/registry.ts`、`gemini --acp`），后者仍然是
`/dashboard/acp-agents` 的智能体协议集成。

---

## 更新已安装的Antigravity CLI

在运行Antigravity CLI计算机上，使用：

```bash
omniroute runtime update-agy
agy --version
```

该命令在终端的PATH上找到`agy` （`agy.exe`在Windows上）并运行Google的[本机更新程序](https://antigravity.google/docs/cli/reference#command-line-subcommands)。更新程序选择最新版本并在您的终端中报告结果。它需要对Google网络访问权限和安装写入权限。如果您的网络需要代理，请在运行命令之前在终端中设置`HTTPS_PROXY` 。更新完成后重新启动任何正在运行的Antigravity会话。

---

## DeepSeek手工安全带 (`dsh`)

`omniroute launch deepseek`为一个会话配置DeepSeek Harness，而无需触及您的文件（请参阅[LAUNCH.md](./LAUNCH.md) ）。要使用持久设置，请自行将线束指向OmniRoute 。没有`setup-*`命令，也没有相应的仪表板卡。

DeepSeek Harness 与DeepSeek消息API （ Anthropic消息格式）对话并发布到`<base>/v1/messages`。 OmniRoute提供该路线服务。

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **基地URL。**使用OmniRoute根而不使用`/v1`，如上所述。该线束添加了`/v1/messages`。它重用了精确的最终`/v1`段，因此`http://127.0.0.1:20128/v1`给出相同的URL。任何其他路径前缀都保留在`/v1/messages`前面： `http://host/api`发布到`/api/v1/messages`。该值必须是没有凭据、查询或片段的HTTP(S) URL 。
- **读到的地方。**该工具从启动`dsh`或`$DSH_HOME/.env`的环境中读取该变量。项目目录中的`.env`被故意忽略。
- **钥匙。** `DEEPSEEK_API_KEY`作为`x-api-key`与`anthropic-version`一起发送。 OmniRoute接受该对作为API密钥，因此将OmniRoute密钥放在那里。
- **型号列表。**该安全带仅在官方DeepSeek来源上请求`/models` 。通过OmniRoute它不会列出模型，因此请在`$DSH_HOME/profiles/<profile>/cordis.patch.yml`的`llm-deepseek`条目中声明您想要的模型，并重述您保留的字段：

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  替换`models`会替换整个列表。模型 ID 不变地转到OmniRoute 。

- **会话 ID。**该工具在`x-deepseek-harness-session-id`中发送其会话 ID。 OmniRoute不会读取该标头，因此按会话固定帐户会回退到对话的第一条消息。

---

## 真实烟雾扫除（选择加入）

确定性启动计划回归在CI （`tests/unit/cli/run-command.test.ts`、 `tests/unit/cli/run-execution.test.ts`）中运行。为了针对REAL OmniRoute服务器验证REAL二进制文件， `tests/integration/upstream-cli-smoke.int.test.ts`处存在一个选择加入的工具。它永远不会自动运行（除非`RUN_CLI_SMOKE=1`，否则每个子测试都会跳过），通过 env-var NAME （从不按值）传递凭据，从任何记录的输出中编辑键形字符串，跳过未安装二进制文件的目标，并将失败分类为 auth/upstream/config 而不是裸布尔值：

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

可选： `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"`限制扫描； `OMNIROUTE_SMOKE_TIMEOUT_MS`覆盖每个目标 120 秒的超时。

---

## 断开、重新连接或卸载

`omniroute config disconnect <tool>`从Claude代码 (`claude`) 或Codex (`codex`) 中取出OmniRoute 。当OmniRoute之前的备份存在时，它会放回这些设置的值。 `~/.codex/auth.json`中的Codex `OPENAI_API_KEY`是个例外：它只会被删除，不会恢复，所以如果您有密钥，请自行放回自己的密钥。 `omniroute config reconnect <tool>`从工具连接时进行的最新备份复制OmniRoute设置。两者都停止了OmniRoute的工作：它们编辑工具自己的文件并重用`<DATA_DIR>/backups/<tool>/`中的备份。请参阅[当OmniRoute本身无法访问时](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable)。

当Claude代码的`env.ANTHROPIC_BASE_URL`是OmniRoute端口上的本地主机地址，或者URL OmniRoute自己写入其中时，则视为连接到OmniRoute ：仪表板 Apply 和`omniroute config set claude`记录它们在`<DATA_DIR>/cli-tools/claude-gateway-urls.json`中写入的每个URL 。任何其他URL都是您自己的提供者， `disconnect`恢复并`reconnect`替换。仪表板卡使用相同的测试。一旦您从OmniRoute应用它，您手动输入`settings.json`远程或隧道URL就会计数。

`omniroute uninstall`删除全局 npm 包并保留数据目录。在将客户端配置备份复制出来后， `omniroute uninstall --full`还会删除数据目录。请参阅[卸载指南](./UNINSTALL.md)。

## 参见

- [Claude代码配置](./CLAUDE-CODE-CONFIGURATION.md)—更深层次Claude代码指南
- [Codex CLI配置](./CODEX-CLI-CONFIGURATION.md)—一次性`[model_providers.omniroute]`基本设置
- [远程模式](./REMOTE-MODE.md)—上下文、范围访问令牌、驱动远程服务器
- [CLI工具参考](../reference/CLI-TOOLS.md)—支持工具的完整目录+仪表板页面
- [设置指南](./SETUP_GUIDE.md)—安装方法和首次运行入门
- [会话亲和性](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account)— `sessionAffinityTtlMs`为任何提供者（包括Qoder的每个会话保留一个帐户；默认`0`将其关闭
- [卸载指南](./UNINSTALL.md)—恢复客户端配置并删除OmniRoute
