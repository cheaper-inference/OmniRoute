# CLI Integrations (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md)

---

有關共享可執行清單、受限子環境和持久Gemini設置，請參閱[CLI啟動合約](./CLI-LAUNCH-CONTRACTS.md)。

OmniRoute提供了一系列`setup-*`命令，這些命令配置編碼CLI （Codex、 Claude Code、 OpenCode、 Cline等）以使用OmniRoute作為其後端—因此該工具可以與**一**端點和OmniRoute透過自動回退路由到正確的提供者。設定命令使用活動的本地或遠端OmniRoute上下文並在上配置該工具**你的**機器。基於目錄的配方從伺服器取得模型；單一模型食譜接受`--model`或提示輸入模型ID。只要工具支持， API鍵就會被環境變數引用。下面列出了儲存工具本機環境檔案的命令。

目錄和自動化命令涵蓋不同的工具集：

| 表面                           | 數數             | 這意味著什麼                                                                                                             |
| ------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 工具目錄                       | 39               | 記錄的編碼工具和代理，包括手動和IDE集成                                                                                  |
| `omniroute setup-omp`          | 噢我的派 (`omp`) | `~/.omp/agent/models.yml` (`providers.omniroute`, key via env-var NAME) +可選`modelRoles`合併到`~/.omp/agent/config.yml` | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | 兩個都 |
| `omniroute run <target>`       | 8                | 啟動提供目標端點、憑證和模型的適配器                                                                                     |
| `omniroute configure <target>` | 12               | `setup-*`指令支援的互動式設定配方                                                                                        |
| `setup-*`指令                  | 16               | 註冊的設定指令，包括guided/manual編輯器設置                                                                              |

計數反映了 2026 年 11 月 17 日的[工具清單](../../config/cli-tools-manifest.json)和[命令註冊表](../../bin/cli/commands/registry.mjs)。目錄條目並不意味著啟動適配器。請參閱[CLI工具目錄](../reference/CLI-TOOLS.md)以取得完整清單。

還有一個通用啟動器— `omniroute run <target>` —可以產生`claude`、 `codex`、 `aider`、 `goose`、 `opencode`、 `qwen`、 `gemini`、 `whycodes`或`omp` ，並注入正確的 env ，而無需編寫任何配置。目標及其別名來自規範清單`bin/cli/cli-manifest.mjs` （`claude-code|cc|anthropic`、 `codex-cli|openai-codex|openai`、 `goose-cli`、 `open-code`、 `qwen-code`、 `gemini-cli`、 `why-codes|why`、 `oh-my-pi|ohmypi`）， `omniroute completion`提供相同的源自清單的目標字。 `omniroute launch <tool>`使用每次啟動會話令牌和從您連接的提供者建立的模型清單啟動受支援的編碼工具，並在沒有執行時間自動啟動本機網關（請參閱[LAUNCH.md](./LAUNCH.md) ）。傳統的每個工具啟動器— `omniroute launch`沒有工具名稱（Claude代碼）和`omniroute launch-codex` (Codex) —仍然可用。

提供者入職可從相同的local/remote上下文獲得。下面的 API-first 指令將管理身分驗證與提供者憑證分開，並且從不在結構化輸出中列印憑證：

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

對於腳本，首選`--credential-stdin`或`--credential-env`； `--credential`保留供受控本地使用。 `providers remove`需要非互動式終端上的`--yes` ，並且所有五個命令都遵循活動上下文或全域`--base-url`/`--api-key`選項。

提供者選擇器拒絕不明確的ID前綴、名稱或提供者名稱；當多個連線匹配時使用全連線ID 。建立和編輯命令讀回已儲存的連接，刪除則驗證它不再可讀。導入會跳過現有的provider/name對。匯入的條目不能覆寫提供給CLI管理端點、上下文或管理憑證。

對於兩個最豐富的整合的一次性、手寫的基本設置，請參閱每個工具的深入研究：

- [Claude代碼配置](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI配置](./CODEX-CLI-CONFIGURATION.md)
- [遠端模式](./REMOTE-MODE.md)—從您的筆記型電腦驅動遠端OmniRoute (VPS / Tailnet)
- [VS代碼Copilot聊天](./VSCODE-COPILOT.md)— OmniCopilot擴充功能；它還可以從編輯器內部為您執行這些`setup-*`命令

---

## 主表

每個指令都尊重**主動情境**（使用`omniroute connect`設置，請參閱[遠端模式](./REMOTE-MODE.md)）或顯式`--remote <url> --api-key <key>`標誌。下面的「本地與遠端」意味著：沒有任何標誌，它的目標是`http://localhost:20128`；使用`--remote` （或活動的遠端上下文），它將該伺服器配置為後端並在本地寫入配置。基於目錄的配方也從該伺服器取得模型。

| 命令                       | 工具                          | 它寫了什麼                                                                                                                                    | 關鍵標誌                                                                                                                                   | 本地與遠端 |
| -------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `omniroute setup-codex`    | OpenAI Codex CLI              | `~/.codex/<name>.config.toml` —每個相容文字模型一個設定檔 (`codex --profile <name>`)                                                          | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | 兩個都     |
| `omniroute setup-claude`   | Claude代碼                    | `~/.claude/profiles/<name>/settings.json` —每個匹配型號一個設定檔 (`CLAUDE_CONFIG_DIR`)                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | 兩個都     |
| `omniroute setup-opencode` | OpenCode （相容於 openai）    | `~/.config/opencode/opencode.json` — `omniroute`提供者與每個目錄模型 (`opencode -m omniroute/<model>`)                                        | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | 兩個都     |
| `omniroute setup-cline`    | Cline                         | `~/.cline/data/{globalState,secrets}.json` （CLI模式） +列印VS代碼擴充設定                                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | 兩個都     |
| `omniroute setup-kilo`     | 基洛程式碼                    | `~/.local/share/kilo/auth.json` (CLI) +將`kilocode.*`合併到VS代碼`settings.json`如果存在）                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | 兩個都     |
| `omniroute setup-continue` | 繼續/ `cn` CLI                | `~/.continue/config.yaml` — `provider: openai`型號，鑰匙透過`${{ secrets.OMNIROUTE_API_KEY }}`                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 兩個都     |
| `omniroute setup-cursor`   | Cursor                        | —不會列印應用程式內步驟（Cursor配置是不透明的SQLite）                                                                                         | `--remote` `--api-key` `--only` `--port`                                                                                                   | 兩個都     |
| `omniroute setup-roo`      | 袋鼠程式碼                    | `~/.omniroute/roo-settings.json` （導入文件）如果VS代碼`settings.json`存在，則+設定`roo-cline.autoImportSettingsPath`                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | 兩個都     |
| `omniroute setup-crush`    | 壓碎                          | `~/.config/crush/crush.json` — `openai-compat`提供者，透過`$OMNIROUTE_API_KEY`密鑰                                                            | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | 兩個都     |
| `omniroute setup-zed`      | Zed                           | `~/.config/zed/settings.json` — `openai_compatible.omniroute`提供者（≤ 25 支援工具的型號），透過`$OMNIROUTE_API_KEY`金鑰                      | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | 兩個都     |
| `omniroute setup-goose`    | 鵝                            | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) +列印 env 配方                                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 兩個都     |
| `omniroute setup-aider`    | 艾德爾                        | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) +列印 env 配方                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 兩個都     |
| `omniroute setup-qwen`     | Qwen代碼                      | `~/.qwen/settings.json` — V4 `modelProviders.openai`數組+ `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | 兩個都     |
| `omniroute setup-gemini`   | Gemini CLI （原生Gemini API） | `~/.gemini/settings.json` — auth選擇與模型; `~/.gemini/.env` —金鑰、伺服器根和Gemini環境                                                      | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | 兩個都     |
| `omniroute setup-5dive`    | 5dive（代理艦隊）             | `$HOME` —下什麼都沒有寫5dive**身份驗證設定檔**（`/var/lib/5dive/auth-profiles/<name>/`）透過`5dive agent auth set`；僅 root，在艦隊主機上執行 | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | 兩個都     |
| `omniroute setup-whycodes` | WhyCodes                      | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`);路徑是`$WHYCODES_HOME/config.toml`或`~/.whycodes/config.toml`            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | 兩個都     |
| `omniroute run <target>`   | 運行時啟動（通用）            | —沒有使用正確的 env 和 args 產生`claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` ； Qwen和Gemini使用臨時隔離住所        | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | 兩個都     |
| `omniroute launch`         | Claude代碼                    | 沒有—生成`claude`並注入`ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                            | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | 兩個都     |
| `omniroute launch <tool>`  | 任何可啟動的工具              | 您自己的配置中沒有任何內容：私有臨時目錄中的每次啟動配置、會話令牌                                                                            | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | 兩個都     |
| `omniroute launch-codex`   | OpenAI Codex CLI              | 透過`-c`標誌注入`omniroute`提供程序， —不會產生`codex`                                                                                        | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | 兩個都     |

關於標誌的註解（在命令來源中驗證）：

- `--remote <url>` —使用遠端OmniRoute （覆蓋`--port`和活動上下文）。 `--api-key <key>`提供該伺服器的憑證（預設為`OMNIROUTE_API_KEY`環境變量，或活動上下文的令牌）。
- `--only <patterns>` —逗號分隔的子字串；僅保留符合的模型IDs （例如`--only glm,kimi`）。可用於`setup-codex`、 `setup-claude`、 `setup-opencode`、 `setup-continue`、 `setup-cursor`、 `setup-crush`、 `setup-zed`。
- `--dry-run` —準確地列印將要寫入的內容，而無需觸及檔案系統。可用於每個`setup-*`指令**除了**`setup-cursor` （從不寫入檔案）。
- 對於沒有模型自動發現功能的工具，需要`--model <id>` — （或以互動方式選擇）： Cline、 Kilo、 Roo、 Goose、 Qwen、 Gemini、 Aider、 5dive、 WhyCodes。這些工具也接受`--yes`進行非互動式運行（然後需要`--model`）。 `setup-opencode`採用`--model`設定預設的頂級模型。 `setup-omp`具有模型自動發現功能，因此不需要任何標誌： `--model`固定`default`角色，而`--role <name>=<id[:thinking]>` （可重複或`--roles-all`）將每個角色固定合併到`modelRoles`； `@alias`值在書面YAML中引用。
- `omniroute run`上的`--model <id>`遵循清單的每個目標連結 (`bin/cli/cli-manifest.mjs`)：**助理**接收`--model openai/<id>`，並且**開放程式碼**和**奧普**接收`--model omniroute/<id>` （僅當id尚未攜帶時添加前綴）；**麴**和**雙子座**逐字接收 ID；**克勞德**透過`ANTHROPIC_MODEL`獲取，**鵝**通過`GOOSE_MODEL`,**原因碼**透過`-P omniroute -m <id>`和**法典**透過`-c model_providers.omniroute.*`參數。**Qwen是唯一硬需要`--model`的運行目標**— `omniroute run qwen`如果沒有它，則退出`2`並出現明確錯誤。
- `--port <port>` —本地OmniRoute埠（預設`20128`，設定`--remote`時忽略）。出現在所有`setup-*`和兩個啟動器上。
- `omniroute run`退出代碼：子CLI自己的退出代碼逐字傳播； `2` =無效參數（不支援的目標、缺少必需的`--model`、容器防護）； `127` =目標`1`進位檔案不在`PATH`中； `130`/`143` = `129`當啟動由`SIGINT` `SIGTERM` `SIGHUP`
- 兩個啟動器（`launch`、 `launch-codex`）接受`--profile <name>`來選擇由`setup-claude` / `setup-codex`編寫的配置文件，以及底層`claude` / `codex`二進位檔案的傳遞參數。

互動式選擇器也由設定食譜共用：

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure`目前委託給`codex`、 `claude`、 `opencode`、 `qwen`、 `gemini`、 `aider`、 `goose`、 `cline`、 `continue`、 `kilo`、 `5dive`、 `whycodes`和`omp`的測試配方。僅 IDE、 MITM和僅指南目錄項目保留明確`setup-*`/手動流程，且不以可啟動目標呈現。

> `setup-opencode`是**輕量級 openai 相容**OpenCode整合。還有一個更豐富的插件整合— `omniroute setup opencode` —可以安裝`@omniroute/opencode-plugin`。它們是不同的命令；上表記錄了`setup-opencode`。
>
> 該插件有兩個包，每個OpenCode主要一個，因為兩個加載器期望不同的入口點： `@omniroute/opencode-plugin`用於OpenCode v1， `@omniroute/opencode-plugin-v2`用於OpenCode v2。 v2 套件是新的（`0.1.0`），並遵循仍在移動的主機合約，因此它將形狀OpenCode種子讀取到目錄草稿中，而不是假設一個。透過向`opencode.json`新增`plugins`條目來安裝它； `omniroute setup opencode`仍然安裝v1套件。選項和憑證查找順序位於包README。

---

## OpenCode 2.x：模型相容性設定

OpenCode 2.x（在 2.4.5 上檢查）讀取每個模型上的可選`compatibility`區塊。它告訴OpenCode該模型背後的API的怪癖。 `setup-opencode`不寫任何內容。該區塊僅存在於 2.x `providers`映射中。 `setup-opencode`寫入的`provider`條目在其模型上沒有`compatibility`字段，因此在新 id 下添加第二個提供程序，例如`omniroute-compat`。

| 環境                                  | 將其設定為                                      | OmniRoute用它做什麼                                                                                                                                                                                                                                              |
| ------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | 需要將其推理回傳的思考模型，例如DeepSeek、 Kimi | OpenCode sends the reasoning field on every earlier assistant message. This also turns on `requireReasoning`, which OpenCode already turns on for DeepSeek model ids. OmniRoute keeps `reasoning_content` on earlier tool-call turns for providers that need it. |
| `supportsPromptCacheKey: true`        | 上游接受`prompt_cache_key`的模型                | OpenCode然後發送一個穩定的`prompt_cache_key`。 OmniRoute保留客戶端發送的金鑰而不是建立自己的金鑰，當組合訂購快取命中目標時將其用作親和金鑰，並將其保留在 OpenAI 格式主體中。它會刪除NVIDIA NIM的金鑰。當上游拒絕未知的主體欄位時，將其保留為未設定。             |

`cacheFormat`對於預設模式下OmniRoute提供的Claude模型沒有影響。 OmniRoute在Claude請求上放置自己的快取斷點，並刪除OpenCode新增的`cache_control`標記，因為它僅為Claude程式碼（以及DigitalOcean目標上的明確標記）保留客戶端標記。 `Always Preserve Client Cache`設定更改了接受 OpenAI 格式標記的提供者的設定。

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

使用`/v1/models`中的模型 ID。使用`opencode -m omniroute-compat/<model id>`選擇一個。有關OmniRoute如何恢復客戶端丟棄的推理，請參閱[推理重播快取](../routing/REASONING_REPLAY.md)。

---

## 本地使用

當OmniRoute在`localhost:20128`上運行時，只需執行工具的安裝命令即可。該目錄是從本機伺服器取得的。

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

無需編寫任何配置即可啟動（僅限環境注入）：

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

## 遠端使用方式

使用 `--remote` + `--api-key` 將任何設定命令指向遠端 OmniRoute。模型目錄會從遠端擷取；設定則會寫入您的本機電腦。

```bash
# 對遠端 VPS 使用 OpenCode，僅保留 glm/kimi 模型
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # 請先匯出 OMNIROUTE_API_KEY

# 從遠端模型目錄建立 Codex 設定檔
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# 直接針對遠端啟動 CLI
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

無須每次都傳入 `--remote`/`--api-key`，您可以登入一次，讓**作用中的情境**自動提供這些參數：

```bash
omniroute connect 192.168.0.15        # 簽發具有限定範圍的權杖，並儲存情境
omniroute setup-codex                 # ← 現在會使用遠端模型目錄
omniroute setup-opencode              # ← 同上
omniroute launch                      # ← Claude Code 連線至遠端
```

如需瞭解情境、範圍與權杖管理，請參閱[遠端模式](./REMOTE-MODE.md)。

---

## 5個潛水代理隊

[5dive](https://5dive.ai)運行一組長期運行的編碼代理，每個代理都是自己的 Unix 用戶下的 systemd 單元。 CLI本身並不是編碼，所以`omniroute run`沒有什麼可以啟動— `5dive`是一個**僅配置**目標。

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

兩種形式都寫一張5dive**身份驗證設定檔**，然後綁定到該設定檔的每個`claude`席位都會與OmniRoute進行對話。此目標具體有以下三點：

- **它以 root 身分在艦隊主機上運行。** 5dive 的動詞作用在本地 systemd 單元和 root 擁有的狀態目錄；沒有遠端模式。當配方還不是 root 時，它會透過`sudo`重新執行（`--no-sudo`將其關閉並列印命令）。
- **除非是環回，否則端點必須是`https://` 。**代理的API金鑰在每個請求上都依賴URL ，並且 5dive 拒絕明文的開箱端點。私有LAN位址也不例外。
- **每個座椅各自的型號引腳均高於輪廓。**此設定檔帶有`ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`，但仍固定到庫存型號 ID 的座位在第一次轉動時失敗，並顯示_「所選型號有問題」_。透過`--agent <name>` （可重複）來固定座椅；當您不這樣做時，配方會列印該命令。

API密鑰已交給 5dive**標準輸入**(`--api-key=-`)，因此它永遠不會出現在`ps`輸出中。

將個人資料指向OmniRoute**組合**使車隊提供者進行故障轉移的不是單一模型：當主要端點在[#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578)上記錄的運行中中途發生硬故障時，代理完成了回退中的剩餘步驟，並且從未出現中斷。

---

## Qoder CLI作為自訂提供者（手動）

Qoder CLI (`qodercli`) 可以將其請求傳送至您宣告為自訂提供者的 OpenAI 相容端點。沒有`setup-*`指令，也沒有儀表闆卡，因此您需要自己編輯設定檔。本節介紹Qoder CLI作為OmniRoute的客戶端。 OmniRoute呼叫的Qoder提供者在[Providers Guide](../getting-started/PROVIDERS-GUIDE.md)中有描述。

將提供者加入`~/.qoder/settings.json`並保留已有的金鑰：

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

然後匯出金鑰並使用`-m <provider id>/<model id>`選擇模型。添加`-p`以進行一次性運行：

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **基地URL。**將OpenAI形式與`/v1`一起使用，如上所述。 Qoder將`/chat/completions`加入`baseUrl`的路徑。該值必須是沒有憑證、查詢或片段的HTTP(S) URL 。
- **鑰匙。** `apiKey`是必需的，客戶端建議使用`$OMNIROUTE_API_KEY`等環境引用，以便金鑰不會出現在檔案中。將其作為不記名令牌發送（`authType: "bearer"`，預設值）。
- **提供者 ID 和型號金鑰。** id（上面的`omniroute` ）以字母或數字開頭，僅包含字母、數字、點、底線和破折號。 `qoder`和`qwen-subscription`保留。 Qoder在第一個`/`分割`-m`值：左側部分選擇提供者，右側部分是模型 id，因此`-m omniroute/glm/glm-5.2`選擇模型`glm/glm-5.2`。
- **上下文視窗。**沒有`models`條目的模型將獲得客戶端的保守預設值。列出您使用的每個模型，並將`contextWindow`從`GET /v1/models`設定為其`context_length` 。
- **帳戶要求。** Qoder允許自訂提供者模型僅針對具有 2 級或更高等級`allow_byok`功能開關的登入帳戶執行。在任何請求到達OmniRoute之前，其他帳戶和服務帳戶都會被拒絕。自訂提供者也在`--bare`運作中關閉。這是從客戶端來源讀取的，未使用真實帳戶進行測試。

---

## 基本URL約定（哪些工具需要`/v1`）

OmniRoute在`/v1`露出OpenAI表面，在根處Anthropic表面，並在`/v1beta`暴露本機Gemini表面。每個整合都連接到其工具期望的形式（在命令來源中驗證）：

| 一體化                                                                       | 基礎URL編寫 | `/v1`?                                  |
| ---------------------------------------------------------------------------- | ----------- | --------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                              | 根          | 沒有— Cline附加`/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                                | 根          | 沒有— Goose 附加路徑                    |
| `setup-aider` (`OPENAI_API_BASE`)                                            | 根          | 沒有— LiteLLM附加`/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor`   | 與`/v1`     | 是的                                    |
| 粉碎，手工`anthropic`提供者（`base_url`）                                    | 根          | 沒有— Crush 追加`/v1/messages`          |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)          | 與`/v1`     | 是的                                    |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                              | 根          | 無— Claude代碼附加`/v1/messages`        |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)         | 與`/v1`     | 是的                                    |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                             | 與`/v1`     | 是的                                    |
| `setup-omp` （ `~/.omp/agent/models.yml`中的`providers.omniroute.baseUrl` ） | 與`/v1`     | 是的                                    |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                      | 根          | 沒有— SDK附加`/v1beta/models/…`         |
| `setup-5dive` （身份驗證設定檔中的`ANTHROPIC_BASE_URL` ）                    | 根          | 無— Claude代碼附加`/v1/messages`        |
| `setup-whycodes` (`[providers.omniroute].base_url`)                          | 與`/v1`     | 是的— WhyCodes帖子`/chat/completions`   |

Crush 注意：類型為`anthropic` （或`messages`）的 Crush 提供者不會從其`base_url`中剝離`/v1` ，因此以`/v1`結尾的基本URL會使 Crush 發布`/v1/v1/messages`。 OmniRoute也提供雙重路徑（它被重寫為`/v1/messages`），但根URL是乾淨的形式。 `setup-crush`編寫的`openai-compat`提供者是不同類型並保留`/v1`。

---

## 自訂提供者的Anthropic訊息格式

Cline、 jcode 和OpenCode也可以以Anthropic訊息格式與OmniRoute對話。沒有`setup-*`命令寫入此形式，因此您需要手動設定它。兩條規則涵蓋了所有這些：

- **基礎URL必須以`/v1`結尾。**這些客戶端將`/messages`附加到基礎URL，而OmniRoute僅服務`/v1/messages` 。它沒有裸露的`/messages`路由或重寫，因此沒有`/v1`的`http://localhost:20128`不起作用。
- **將OmniRoute密鑰作為`x-api-key`發送**與`anthropic-version`標頭一起。所有三個客戶端都發送。 `Authorization: Bearer`也被接受。

| 客戶             | 在哪裡設置                                                                         |
| ---------------- | ---------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `anthropic`提供者的`baseUrl` （見下文）                 |
| 程式碼           | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`，API-key 模式（ OAuth登入會忽略它） |
| OpenCode 2.4.5   | 使用`@ai-sdk/anthropic`的提供者的`options.baseURL` （見下文）                      |

**Cline.** `cline auth`拒絕`anthropic`提供者的`--baseurl` ，因此將基本URL寫入Cline資料目錄中的`settings/providers.json`檔案中。將任何其他提供程序保留在文件中：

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

對於Cline `setup-cline`編寫的 OpenAI 相容路徑保持預設。僅當您需要訊息格式時才使用上面的表格。

**j 代碼。**在 API 金鑰模式下，jcode 使用`x-api-key`和`anthropic-version`傳送到`$ANTHROPIC_BASE_URL/messages` 。按照 jcode 期望的Anthropic API鍵（ `ANTHROPIC_API_KEY`變數）的方式設定鍵，並將OmniRoute鍵放在那裡。如果設定了`ANTHROPIC_AUTH_TOKEN` ，jcode 將使用該值並將其作為`Authorization: Bearer`發送。

**OpenCode.**在`setup-opencode`寫入的提供者旁邊新增第二個提供者。保留`{env:OMNIROUTE_API_KEY}`引用，以便密鑰遠離檔案：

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

OpenCode從基礎URL中刪除尾隨`/`並附加`/messages`。它沒有添加`/v1`，所以你自己寫。使用`opencode -m omniroute-anthropic/<model>`選擇模型。

---

## 保持本機依賴更新： `--include=optional`

當您使用`omniroute update`更新時（確認後，或使用`--apply`）， OmniRoute會使用`--include=optional`運行安裝：

```bash
npm install -g omniroute@latest --include=optional
```

這是**不是**您傳遞給`omniroute update` —標誌始終由更新程式套用。即使您的 npm 配置設定了`omit=optional` ，它也能保證`optionalDependencies` （`better-sqlite3`、 `keytar`、 `tls-client`、 LLMLingua SLM堆疊）在更新後繼續存在，否則會默默地刪除本機SQLite驅動程式和作業系統密鑰環綁定。要預覽確切的命令而不應用：

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

其他`omniroute update`標誌（在原始碼中驗證）： `--check` （如果過時則退出 1）、 `--apply` （安裝時不提示）、 `--changelog`、 `--no-backup`、 `--yes`、 `--rollback-on-failure` （見下文）。

### 從失敗的更新中恢復： `--rollback-on-failure`

`omniroute update --rollback-on-failure` （預設為關閉）安裝確切的新版本，如果無法證明它是健康的，則將先前的版本及其資料放回原處。當功能標誌`MANAGED_UPDATE_ROLLBACK_ENABLED`處於開啟狀態時，儀表板更新按鈕會執行相同的操作（請參閱[`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ）。關閉該選項或標誌後， `omniroute update`和儀表板的行為與先前完全相同。

**支持：** Linux上的全域 npm 安裝，作為 CLI 管理的服務運行（`omniroute serve --daemon`， `DATA_DIR/server/`下的 pid 檔案）。**不支援**（更新保持了今天的流程，並有一條訊息說明原因）： Docker、 Electron、 Windows、從來源安裝、前台管理程式（沒有`--daemon` `omniroute serve` ）以及由 systemd 或 pm2 運行的服務。當另一個託管更新正在運行或磁碟無法保存快照時，在任何更改之前，受支援的主機都會被拒絕。

它的作用（依序）：

1. 預檢：檢查上面的內容、安裝的版本、服務環境（資料目錄、連接埠、無TLS）和可用磁碟空間。
2. 啟動一個從包樹外部的副本運行的分離協調器，因為`npm install -g`取代了該樹。它採用獨佔鎖並將其狀態記錄在`DATA_DIR/managed-update/<operation id>/state.json`中。
3. 停止服務，然後將`DATA_DIR` （不含`managed-update/`）和已安裝的套件複製到該操作目錄中。
4. 執行`npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`，再次啟動服務並等待最多 3 分鐘以準備就緒。
5. 就緒表示進程不是已停止的進程之一、磁碟上的目標版本以及`/api/health/ping`回答 200（它檢查SQLite）。舊進程的 200 永遠不算數。
6. 如果失敗，它會停止候選者，將候選者的資料和失敗的包樹移到一邊（`candidate-data/`和`<package>.failed-<id>`；它們保留用於診斷，從不刪除），恢復快照一次，啟動以前的版本並以相同的方式證明它準備就緒。

結果是`updated`、 `rolled-back` （退出 1，以前的版本再次運行）、 `manual-recovery` （退出 1）或`unsupported`之一。 `manual-recovery`之後快照被保留並且命令打印步驟；簡而言之：運行`omniroute stop`，將當前`DATA_DIR`內容移到一邊（不要刪除它們），將`DATA_DIR/managed-update/<operation id>/data-snapshot/`複製回來，如果需要的話重新安裝以前的版本（`npm install -g omniroute@<previous>`），然後`omniroute serve --daemon`。前一個套件的副本位於資料快照 (`previous-package/`) 旁邊。成功且乾淨回滾後，快照副本將被刪除；狀態檔案、日誌和保留的故障工件將保留。

要了解的限制：交換包時服務會關閉，候選人會在其準備窗口期間回答實際流量。儀表板會話出現短暫中斷；該頁面保留最後一個已知階段，並在伺服器恢復後透過 id（`GET /api/system/version?operationId=<id>`，管理身份驗證）讀取最終結果。

---

## 透過 `omniroute run gemini` 使用 Google Gemini CLI

已針對 `@google/gemini-cli` 0.50.0 驗證契約：該 CLI 會遵循
`GOOGLE_GEMINI_BASE_URL`，並向其發出 `POST /v1beta/models/<model>:generateContent`
（以及 `:streamGenerateContent?alt=sse`）請求——這正是 OmniRoute 的原生
Gemini 介面（`/v1beta`）。`omniroute run gemini` 會自動完成以下設定：

- `GOOGLE_GEMINI_BASE_URL` → 目前啟用的 OmniRoute Base URL（根路徑，不含 `/v1`）；
- `GEMINI_API_KEY` → 解析後的 OmniRoute 憑證（選項／環境變數／情境）；
- 一個**暫時且隔離的 `GEMINI_CLI_HOME`**，其 `.gemini/settings.json`
  會選用 `gemini-api-key` 驗證，確保已儲存的 Google OAuth 工作階段（Code Assist）
  絕不會覆寫導向 OmniRoute 的啟動設定——結束後會予以移除；
- **環境變數清理**：子程序環境會移除 `GOOGLE_API_KEY`、
  `GOOGLE_GENAI_USE_VERTEXAI` 與 `GOOGLE_GENAI_USE_GCA`（這些變數會將驗證
  重新導向 Vertex/Code Assist），並將 `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  設為多一層保障的備援設定——其他 `run` 目標也會針對各自衝突的變數接受相同處理；
- 從 `--provider`／`--model` 注入 `--model <id>`。

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini 的工作區信任防護在無介面模式下仍然適用——請自行傳入
`--skip-trust`（或以互動方式信任該目錄）；啟動器刻意不繞過此防護。
此啟動器不同於 **ACP 註冊**（`src/lib/acp/registry.ts`、`gemini --acp`），後者仍是
`/dashboard/acp-agents` 的代理程式通訊協定整合。

---

## 更新已安裝的Antigravity CLI

在運行Antigravity CLI計算機上，使用：

```bash
omniroute runtime update-agy
agy --version
```

此指令在終端機的PATH上找到`agy` （`agy.exe`在Windows上）並執行Google的[本機更新程式](https://antigravity.google/docs/cli/reference#command-line-subcommands)。更新程式選擇最新版本並在您的終端機中報告結果。它需要對Google網路存取權限和安裝寫入權限。如果您的網路需要代理，請在執行命令之前在終端機中設定`HTTPS_PROXY` 。更新完成後重新啟動任何正在執行的Antigravity會話。

---

## DeepSeek手工安全帶 (`dsh`)

`omniroute launch deepseek`為一個會話配置DeepSeek Harness，而無需觸及您的文件（請參閱[LAUNCH.md](./LAUNCH.md) ）。若要使用持久性設置，請自行將線束指向OmniRoute 。沒有`setup-*`指令，也沒有對應的儀表闆卡。

DeepSeek Harness 與DeepSeek訊息API （ Anthropic訊息格式）對話並發佈到`<base>/v1/messages`。 OmniRoute提供該路線服務。

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **基地URL。**使用OmniRoute根而不使用`/v1`，如上所述。此線束添加了`/v1/messages`。它重用了精確的最終`/v1`段，因此`http://127.0.0.1:20128/v1`給出相同的URL。任何其他路徑前綴都保留在`/v1/messages`前面： `http://host/api`發佈到`/api/v1/messages`。該值必須是沒有憑證、查詢或片段的HTTP(S) URL 。
- **讀到的地方。**該工具從啟動`dsh`或`$DSH_HOME/.env`的環境中讀取該變數。項目目錄中的`.env`被故意忽略。
- **鑰匙。** `DEEPSEEK_API_KEY`作為`x-api-key`與`anthropic-version`一起發送。 OmniRoute接受該對作為API鑰，因此將OmniRoute鑰放在那裡。
- **型號列表。**此安全帶僅在官方DeepSeek來源上請求`/models` 。透過OmniRoute它不會列出模型，因此請在`$DSH_HOME/profiles/<profile>/cordis.patch.yml`的`llm-deepseek`條目中聲明您想要的模型，並重述您保留的欄位：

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

  替換`models`會替換整個清單。模型 ID 不變地轉到OmniRoute 。

- **會話 ID。**該工具在`x-deepseek-harness-session-id`中傳送其會話 ID。 OmniRoute不會讀取該標頭，因此按會話固定帳戶會回退到對話的第一則訊息。

---

## 真正的煙霧掃除（選擇加入）

確定性啟動計劃回歸在CI （`tests/unit/cli/run-command.test.ts`、 `tests/unit/cli/run-execution.test.ts`）中運行。為了針對REAL OmniRoute伺服器驗證REAL二進位文件， `tests/integration/upstream-cli-smoke.int.test.ts`處存在一個選擇加入的工具。它永遠不會自動運行（除非`RUN_CLI_SMOKE=1`，否則每個子測試都會跳過），透過 env-var NAME （從不按值）傳遞憑證，從任何記錄的輸出中編輯鍵形字串，跳過未安裝二進位檔案的目標，並將失敗分類為 auth/upstream/config 而不是裸布林值：

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

可選： `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"`限制掃描； `OMNIROUTE_SMOKE_TIMEOUT_MS`覆蓋每個目標 120 秒的逾時。

---

## 斷開、重新連接或卸載

`omniroute config disconnect <tool>`從Claude代碼 (`claude`) 或Codex (`codex`) 中取出OmniRoute 。當OmniRoute之前的備份存在時，它會放回這些設定的值。 `~/.codex/auth.json`中的Codex `OPENAI_API_KEY`是個例外：它只會被刪除，不會恢復，所以如果您有密鑰，請自行放回自己的密鑰。 `omniroute config reconnect <tool>`從工具連接時進行的最新備份複製OmniRoute設定。兩者都停止了OmniRoute的工作：它們編輯工具自己的檔案並重複使用`<DATA_DIR>/backups/<tool>/`中的備份。請參閱[當OmniRoute本身無法存取時](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable)。

當Claude程式碼的`env.ANTHROPIC_BASE_URL`是OmniRoute連接埠上的本機主機位址，或URL OmniRoute自己寫入其中時，則視為連接到OmniRoute ：儀表板 Apply 和`omniroute config set claude`記錄它們在`<DATA_DIR>/cli-tools/claude-gateway-urls.json`中寫入的每個URL 。任何其他URL都是您自己的提供者， `disconnect`恢復並`reconnect`替換。儀表闆卡使用相同的測試。一旦您從OmniRoute應用它，您手動輸入`settings.json`遠端或隧道URL就會計數。

`omniroute uninstall`刪除全域 npm 套件並保留資料目錄。在將客戶端設定備份複製出來後， `omniroute uninstall --full`也會刪除資料目錄。請參閱[卸載指南](./UNINSTALL.md)。

## 參見

- [Claude程式碼配置](./CLAUDE-CODE-CONFIGURATION.md)—更深層Claude程式碼指南
- [Codex CLI配置](./CODEX-CLI-CONFIGURATION.md)—一次性`[model_providers.omniroute]`基本設置
- [遠端模式](./REMOTE-MODE.md)—上下文、範圍存取權杖、驅動遠端伺服器
- [CLI工具參考](../reference/CLI-TOOLS.md)—支援工具的完整目錄+儀表板頁面
- [設定指南](./SETUP_GUIDE.md)—安裝方法和首次運行入門
- [會話親和性](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account)— `sessionAffinityTtlMs`為任何提供者（包括Qoder的每個會話保留一個帳戶；預設`0`將其關閉
- [卸載指南](./UNINSTALL.md)—恢復客戶端配置並刪除OmniRoute
