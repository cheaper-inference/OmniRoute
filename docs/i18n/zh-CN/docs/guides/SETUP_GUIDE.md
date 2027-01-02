# 📖 Setup Guide — OmniRoute (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> OmniRoute 的完整设置参考。如需快速版本，请参阅 [README 中的快速入门](../README.md#-quick-start)。

## 目录

- [安装方法](#install-methods)
- [CLI工具配置](#cli-tool-configuration)
- [协议设置 (MCP + A2A)](#protocol-setup-mcp--a2a)
- [超时配置](#timeout-configuration)
- [分割端口模式](#split-port-mode)
- [作废Linux (xbps-src)](#void-linux-xbps-src-template)
- [更新中](#updating)
- [卸载](#uninstalling)

---

<a id="install-methods"></a>

## 安装方法

### npm（推荐）

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

仪表板在`http://localhost:20128`和API处打开，基础URL是`http://localhost:20128/v1`。

> **npm 用户：**该命令有意跳过软件包安装脚本。这些包已经带有预构建的本机文件。有关如何检查它们的信息，请参阅[npm install-scriptsBlocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)。

### PNPM

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **PNPM 用户：**需要`--allow-build`标志才能启用`better-sqlite3`和`@swc/core`的本机构建脚本。 pnpm v11 上的全局安装不支持`pnpm approve-builds -g`命令。

### 拱门Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR软件包](https://aur.archlinux.org/packages/omniroute-bin)安装OmniRoute并提供 systemd 用户服务。

### 从源头

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows注：**默认情况下，当旧的`%USERPROFILE%\.omniroute`目录不存在时， OmniRoute使用`%APPDATA%\omniroute`。设置`DATA_DIR`以选择不同的数据目录位置。

<!-- -->

> **笔记：** `npm install`在第一次运行时自动从`.env.example`生成`.env`。后续安装不会覆盖现有的`.env`，因此自定义内容将被保留。要重新播种，请在重新运行之前删除`.env`。

### Docker

请参阅[Docker指南](./DOCKER_GUIDE.md)，了解完整的Docker设置，包括 Compose 配置文件和 Caddy HTTPS。

### 桌面应用程序（Electron）

OmniRoute提供了一个基于Electron 41 + electro-builder 26.10 构建的桌面包装器。可用脚本（工作空间根目录）：

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

桌面安装程序的版本附加到GitHub版本。有关完整的Electron深入研究（签名、 IPC桥、发行版），请参阅[`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em faseterior)_。

### 无头服务器（CI/automation）

对于无人值守设置（Docker、 Kubernetes 、 CI），请使用：

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

与环境变量（`INITIAL_PASSWORD`、 `OMNIROUTE_WS_BRIDGE_SECRET`等）相结合，这使您可以启动完全可编写脚本的OmniRoute实例。

### CLI选项

| 命令                    | 描述                                                 |
| ----------------------- | ---------------------------------------------------- |
| `omniroute`             | 启动服务器（`PORT=20128`、 API和仪表板位于同一端口） |
| `omniroute setup`       | 指导CLI入门，了解密码和第一个提供者                  |
| `omniroute doctor`      | 无需启动服务器即可运行本地健康检查                   |
| `omniroute providers`   | 发现、列出、验证和测试CLI的提供者                    |
| `omniroute config`      | CLI工具配置—列表、获取、设置、验证配置               |
| `omniroute status`      | 离线状态仪表板—版本、 DB、工具、配置                 |
| `omniroute logs`        | 来自API的流使用日志（支持`--follow`）                |
| `omniroute update`      | 检查或应用OmniRoute更新                              |
| `omniroute provider`    | 管理提供者连接—添加、列表、删除、测试、默认          |
| `omniroute --port 3000` | 将canonical/API端口设置为3000                        |
| `omniroute --mcp`       | 启动MCP服务器（stdio 传输）                          |
| `omniroute --no-open`   | 不要自动打开浏览器                                   |
| `omniroute --help`      | 显示帮助                                             |

无头设置可以使用标志或环境变量编写脚本：

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

无需打开仪表板即可运行本地诊断：

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

从SSH或脚本管理提供者，无需打开仪表板：

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## CLI工具配置

### 1) 连接提供者并创建API密钥

1. 打开仪表板→ `Providers`并连接至少一个提供者（OAuth或API密钥）。
2. 打开仪表板→ `Endpoints`并创建API密钥。
3. （可选）打开仪表板→ `Combos`并设置后备链。

### 2) 指出你的编码工具

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

如果您的编辑器无法发送`Authorization: Bearer ...`，请改用标记化的兼容性基础：

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

请求日志和使用历史记录使用`[redacted]`代替密钥存储这些路径。 OmniRoute前面的反向代理或访问日志仍然可以看到完整的URL，因此只要编辑器可以发送它，就更喜欢`Authorization`标头。

适用于Claude Code、 Codex CLI、 Cursor、 Cline、 OpenClaw、 OpenCode和 OpenAI 兼容的SDKs。

#### 使用`setup-*`自动配置

让OmniRoute从实时模型目录中编写每个工具自己的配置，而不是手动粘贴基本URL和密钥。每个工具一个命令：

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

每个都接受`--remote <url> --api-key <key>`来配置本地工具**偏僻的**OmniRoute，加上`--dry-run`进行预览。要启动注入正确环境且根本不编写配置的CLI，请使用通用启动器`omniroute run <target>` （claude、codex、aider、goose、opencode、qwen、gemini）；旧版每个工具启动器`omniroute launch` (Claude Code) 和`omniroute launch-codex` (Codex) 仍然可用。

有关完整表格（每个命令写入的内容、每个标志、本地与远程、基本 URL `/v1`约定），请参阅**[CLI集成](./CLI-INTEGRATIONS.md)**。

有关每个工具的详细配置（Claude Code、 Codex CLI、 Cursor、 Cline、 OpenClaw、 Kilo Code 、 Copilot等），请参阅专用的**[CLI工具指南](../reference/CLI-TOOLS.md)**。

---

## 协议设置 (MCP + A2A)

### MCP设置（模型上下文协议）

以 stdio 模式启动MCP传输：

```bash
omniroute --mcp
```

推荐的验证流程：

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP客户端配置

**Claude Code:**

Claude Code通过HTTP连接， `omniroute --mcp` (stdio) 不会启动。 HTTP传输默认处于关闭状态：首先在正在运行的服务器上启用它。当启用仪表板登录时，没有凭据的请求会获取`401`，因此传递包含`mcp:connect` （或`manage`）的API密钥；没有`manage`/`admin`密钥也需要每个工具的范围（请参阅[MCP服务器→ MCP工具范围](../frameworks/MCP-SERVER.md#mcp-tool-scopes)）。

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

添加到您的MCP设置（stdio，带有密钥，以便调用者拥有主体）：

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

或者，当`mcpTransport`为`streamable-http` （在`/dashboard/mcp`上设置或使用`omniroute mcp enable --transport streamable-http`进行设置）时，将客户端的远程MCP服务器条目指向`http://localhost:20128/api/mcp/stream`。

密钥作为`Authorization: Bearer <api-key>`传输（请参阅[MCP服务器→远程主机的远程访问](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass)；远程密钥需要`mcp:connect`及其read/write范围）。

**完整的MCP文档：** [MCP服务器README](../../open-sse/mcp-server/README.md) —工具、 IDE配置、 Python/TS/Go客户端。压缩CCR/dedup工具的操作员参考（标记、先决条件、每个工具范围、检索分页、诊断）：[压缩引擎→先决条件/操作员指南](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup)。

### A2A设置（代理到代理协议）

验证代理卡：

```bash
curl http://localhost:20128/.well-known/agent.json
```

发送任务：

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**完整的A2A文档：** [A2A服务器README](../../src/lib/a2a/README.md) — JSON-RPC 2.0，技能，流媒体，任务生命周期。

---

## 超时配置

### 基本超时

对于大多数部署，您只需要这两个变量：

| 多变的                   | 默认                     | 目的                                                                               |
| ------------------------ | ------------------------ | ---------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                 | 上游响应启动超时、隐藏 Undici 超时、 TLS指纹请求和API桥request/proxy超时的共享基线 |
| `STREAM_IDLE_TIMEOUT_MS` | 继承`REQUEST_TIMEOUT_MS` | OmniRoute中止SSE流之前流块之间的最大间隙                                           |

保留向后兼容性：现有的`FETCH_TIMEOUT_MS`、 `API_BRIDGE_PROXY_TIMEOUT_MS`和其他每层超时变量仍然有效并覆盖共享基线。

### 提供者特定注释

对于Claude Code兼容的上游 (`anthropic-compatible-cc-*`)， OmniRoute从已解析的获取超时中派生出站`X-Stainless-Timeout`标头，以便提供者端读取超时与您的 env 配置保持一致。

对于第三方Claude Code兼容的反向代理， OmniRoute保留默认的`anthropic-beta`设置保守，并且当`Client Cache Control`保留在`Auto`上时，仅转发客户端提供的`cache_control`标记。仅当上游特别需要编辑Claude思考流时，才启用每个连接的“启用编辑思考 beta”切换。

### 高级超时覆盖

| 多变的                                   | 默认                                       | 目的                                           |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | 继承`REQUEST_TIMEOUT_MS`                   | 在响应标头到达之前使用上游响应启动超时         |
| `FETCH_HEADERS_TIMEOUT_MS`               | 继承`FETCH_TIMEOUT_MS`                     | Undici 接收上游响应标头的时间限制              |
| `FETCH_BODY_TIMEOUT_MS`                  | 继承`FETCH_TIMEOUT_MS`                     | 上游主体块之间的 Undici 时间限制（`0`禁用它）  |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP连接超时                             |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici 空闲保持活动套接字超时                  |
| `TLS_CLIENT_TIMEOUT_MS`                  | 继承`FETCH_TIMEOUT_MS`                     | 通过`wreq-js`发出的TLS指纹请求超时             |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | 继承`REQUEST_TIMEOUT_MS`或`600000`         | `/v1`代理从API端口转发到仪表板端口的超时       |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | API桥接服务器上的传入请求超时                  |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | API桥接服务器上的传入标头超时                  |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | API桥接服务器上的保持活动超时                  |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | API桥接服务器上的套接字不活动超时（`0`禁用它） |

> **笔记：**对于流请求， `FETCH_TIMEOUT_MS`仅涵盖连接设置/等待第一个上游响应。一旦流处于活动状态， OmniRoute将仅在实际停顿 (`STREAM_IDLE_TIMEOUT_MS`) 或 Undici 主体不活动 (`FETCH_BODY_TIMEOUT_MS`) 时中止。

### 反向代理兼容性

如果您在 Nginx、Caddy、 Cloudflare或其他反向代理后面运行OmniRoute，请确保代理超时也高于OmniRoute stream/fetch超时。

代理还会切断长时间保持沉默的连接。答案保持沉默的时间长短取决于其类型：

- 一个**溪流**并不沉默。 OmniRoute每 15 秒发送一次心跳（`SSE_HEARTBEAT_INTERVAL_MS`、 `0`将其关闭）。它是一个Anthropic `ping`、一个没有选择的OpenAI块（ Gemini路由上的空块）或一个 Responses `response.in_progress`事件。对于其他流格式，心跳是`:`注释行，仅在`OMNIROUTE_SSE_COMMENTS=on`时发送。
- 一个**非流媒体**答案是沉默的，直到准备好为止。除非您设置`OMNIROUTE_NONSTREAM_KEEPALIVE_MS`否则OmniRoute不会在这段时间内发送任何内容。它适用于`/v1/messages`、 `/v1/responses`和`/v1/chat/completions`。

当 Bifrost sidecar 或`OMNIROUTE_SELF_HOSTED_PROVIDERS`中设置的提供程序应答`/v1/chat/completions`或 Bifrost 流式传输`/v1/messages`时，不会添加这些信号。在那里，将代理限制设置为高于上游最长沉默时间。

| 限制                                    | 它削减什么                                | 该怎么办                                                                                                                                                                              |
| --------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` （默认60秒） | 长时间没有来自OmniRoute的任何字节的连接   | 由于心跳，流保持打开状态。对于非流式答案，请将其设置在最慢的答案之上，或设置`OMNIROUTE_NONSTREAM_KEEPALIVE_MS`。 [VM指南](../ops/VM_DEPLOYMENT_GUIDE.md)使用`600s`。                  |
| Cloudflare （错误524）                  | 125 秒内没有来自OmniRoute的任何字节的连接 | 设置`OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`。之后OmniRoute首先发送`200`。然后，迟到的错误将作为JSON错误主体到达该`200`下。只有企业区域可以将限制提高到 6,000 秒。                    |
| 主服务器的`requestTimeout`              | 客户端300秒后未发送完的请求               | 没有什么。这是 Node 默认值， OmniRoute没有在主服务器上设置它。它不会切断已完成的请求并等待缓慢的答复。在拆分端口模式下， API端口使用`API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` （上表）。 |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS`默认关闭。全文见[ENVIRONMENT.md](../reference/ENVIRONMENT.md)。

---

## 分端口模式

在不同端口上运行 API 和 Dashboard，适用于高级场景（反向代理、容器网络）：

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API：      http://localhost:20128/v1
# Dashboard：http://localhost:20129
```

---

## 作废Linux (xbps-src) 模板

对于 Void Linux用户，您可以使用`xbps-src`构建原生包。将此块保存为`srcpkgs/omniroute/template`：

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## 更新中

这些步骤更新全局npm install (`npm install -g omniroute`)。 `omniroute update`命令运行`npm install -g`。

1. **备份您的数据。**该更新仅制作CLI程序文件的副本。它不会复制您的数据库。

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **检查是否有新版本。**

   ```bash
   omniroute update --check
   ```

   当您处于最新状态时，退出代码为`0`。当存在较新版本，或者无法读取最新版本时，为`1`。

3. **应用更新。**

   ```bash
   omniroute update --apply
   ```

   `--apply`不要求确认。添加`--dry-run`即可查看安装命令而不运行它。要手动更新，请运行更新程序运行的相同命令：

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **重新启动服务器。**正在运行的服务器会保留旧版本，直到重新启动。

   ```bash
   omniroute restart
   ```

   如果您使用`--port`启动服务器，请在此处给出相同的`--port`。如果 systemd 或 pm2 运行服务器，请使用该工具重新启动它。

要获得自动恢复，请将标志添加到更新本身： `omniroute update --apply --rollback-on-failure`。如果新版本没有启动，更新程序将放回以前的版本及其数据。该标志不会修复没有它就已经失败的更新。它适用于带有守护程序服务的Linux上的全局npm install。请参阅[从失败的更新中恢复](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure)。

要恢复数据备份，请先停止服务器。服务器启动时`omniroute restore`拒绝运行。

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## 卸载

| 命令                     | 操作                                                               |
| ------------------------ | ------------------------------------------------------------------ |
| `npm run uninstall`      | 移除系统应用，但会将你的数据库和配置**保留**在 `~/.omniroute` 中。 |
| `npm run uninstall:full` | 移除应用，并永久**删除所有配置、密钥和数据库**。                   |

> 有关所有安装方式的详细卸载说明，请参阅 [UNINSTALL.md](./UNINSTALL.md)。
