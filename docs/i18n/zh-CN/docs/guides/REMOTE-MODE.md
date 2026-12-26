# Remote Mode (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

在您的笔记本电脑上运行`omniroute` CLI而OmniRoute本身在其他地方运行（ VPS、家庭服务器、Tailnet 上的另一台机器）。您使用`omniroute connect`登录一次，从那时起， CLI命令将目标指向远程服务器—相同的命令，相同的输出，只是针对远程执行。少数只能在它们运行的机器上运行：请参阅[保留在您机器上的命令](#commands-that-stay-on-your-machine)。

无需安装第二个工具：远程模式是常规`omniroute` CLI加上范围**访问令牌**。

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## 工作原理

```
你的笔记本电脑                          远程 OmniRoute（VPS）
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  （密码 → 令牌）            │
│  上下文：vps        │ ───────────────►  │ 签发具有作用域的访问令牌        │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ 每个管理路由都会根据令牌的       │
│ 在本地写入配置       │ ◄───────────────  │ 作用域进行检查                  │
│                    │                   └───────────────────────────────┘
└────────────────────┘
```

- **上下文**分别存储一个服务器（`~/.omniroute/config.json`，`chmod 600`）。
  `omniroute contexts use <name>` 用于切换活动服务器；`default` 表示本地。
- **访问令牌**（`oma_live_…`）用于授权管理命令。它们不同于推理 API 密钥
  （`sk-…`，用于 `/v1/chat/completions`）。
- 服务器端仅存储令牌的 SHA-256 哈希值。明文仅在创建时显示
  **一次**。

---

## 连接中

### 使用管理密码（bootstrap）

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

密码流程会产生一个**行政**默认情况下令牌（您持有密码，因此您已经拥有完全控制权）。使用`--scope`下视镜：

```bash
omniroute connect 192.168.0.15 --scope write
```

选项： `--port <p>` （当主机没有时）、 `--name <ctx>` （上下文名称）、 `--scope read|write|admin`。完整的URL按原样授予： `omniroute connect https://omni.example.com`。

当服务器启用仪表板双因素身份验证（设置→安全性）时，仅密码会被拒绝：然后CLI会向身份验证器应用程序请求代码（或恢复代码）。使用`--totp <code>`将其预先传递以进行非交互式使用。

密码流程遵循仪表板的登录策略。当OIDC是唯一登录路径，或者启用仅密码登录时， `omniroute connect`会被`403`拒绝，就像仪表板密码登录一样；在仅密钥模式下，它仍然可以从主机本身运行。请改用预先生成的令牌（下一节）。

### 使用预先生成的令牌

在仪表板中（或使用`omniroute tokens create`）生成范围令牌并将其粘贴到—无需密码：

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI通过`GET /api/cli/whoami`验证它并将其保存为活动上下文。

---

## 范围

三个级别，分层（`admin ⊃ write ⊃ read`）：

| 范围    | 可以做                                                                    |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | 读**+** configure/apply — `setup-codex`, `config set`, 组合               |
| `admin` | 写**+**管理— `tokens` CRUD，添加提供者、服务、策略、oauth                 |

服务器从HTTP方法（`GET` →读取、突变→写入）以及敏感表面的管理允许列表（`/api/cli/tokens`、 `/api/providers`突变、 `/api/oauth`、 `/api/services`等）推断每个路由所需的范围。范围不足的令牌会获得带有明确消息的`403` 。

> 产生进程的路由（`/api/services/*`， `/api/mcp/*`，...）保留**仅环回**—远程令牌永远无法到达它们，无论范围如何。

---

## 保留在您机器上的命令

这些命令适用于数据库、文件或它们运行的机器的进程：

| 命令                                                                                                                                                     | 对于远程服务器，请使用                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` （`keys add`确实达到了兼容节点） |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                          |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                             |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`            |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                 |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | 同一台机器上的相同命令                                      |

当您使用`--context`或`--base-url`命名远程服务器时，它们会停止，不进行任何更改并打印要使用的命令。当它仅来自活动上下文或环境时， `keys add`、 `keys list`、 `keys remove`和`providers rotate`也会停止；其他人在你的机器上行动并这么说。

仅当目标是您计算机自己的服务器并且该服务器关闭时`keys add`、 `keys list`、 `keys remove`、 `providers rotate`和`combo`命令才会转向您计算机的数据库。当该服务器没有所需的路由时，这三个`keys`命令也会执行此操作。您机器自己的服务器意味着`PORT` （默认`20128`）、 `DASHBOARD_PORT`或`API_PORT`上的环回地址。任何其他环回端口都可能是通往远程服务器的隧道，因此它算作一个。您计算机自己的端口之一上的隧道无法区分：在运行这些命令之前将其关闭。

如果您在保存上下文后更改`PORT` ，则`default`上下文将保留旧端口并也算作远程服务器。使用新端口保存上下文并切换到它：

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## 在远程安装中连接 Antigravity

Antigravity 使用 Google 的第一方/原生应用同意屏幕。只有当**批准登录的浏览器能够访问环回重定向地址**（`http://127.0.0.1:<port>/callback`）时，Google 才会返回授权码。在远程 VPS 安装中，该环回地址位于服务器上，而不是你的计算机上，因此同意屏幕会**一直卡住，且永远不会生成授权码**——常规的“粘贴回调 URL”备用方案也没有任何内容可粘贴。（这是 Google 端的限制：任何使用内置 Antigravity 桌面客户端的代理都会出现同样的卡住问题，并非 OmniRoute 独有。）

仪表板会提前检测到这一情况，避免你被卡住：从非 localhost 地址打开 **Providers → Antigravity → Connect** 时，通用的“复制回调 URL”提示会替换为下面两种解决方案，并且每种方案都已自动填入你的主机和端口。（局域网地址也算——对于此回调而言，`192.168.x.x` 并不是 localhost。）

支持通过以下两种方式将 Antigravity 连接到远程 OmniRoute。

### 选项 A — 本地登录辅助工具（推荐）

在**你自己的计算机**上运行 OAuth，因为该计算机可以访问 `127.0.0.1`。辅助工具会直接与 Google 通信，因此可以在仪表板版本无法完成授权的位置完成同意流程。

**如果你已经建立连接**（`omniroute connect <host>`），则无需复制任何内容——辅助工具会替你将凭据传送到该安装：

```bash
# 在你的本地计算机上（需要 Node.js + 浏览器）：
omniroute connect 192.168.0.15        # 仅一次——生成具有管理员作用域的上下文令牌
npx omniroute login antigravity
#   ↳ 打开 Google 同意页面，在本地环回端口捕获回调，
#     完成交换，并将凭据 POST 到当前上下文：
#
#   Antigravity 已连接到 http://192.168.0.15:20128（连接 abc123）。
#   无需粘贴任何内容——你可以关闭此终端。
```

只要当前上下文指向另一台计算机，就会自动推送。可使用 `--push` / `--no-push` 强制启用或禁用推送，或使用 `--context <name>` 指定特定上下文。

**如果你的计算机无法访问 VPS**（受防火墙限制、没有 SSH、使用隔离网络的工作电脑），辅助工具仍然可用——它实际上只需连接 Google。使用 `--no-push`，或者直接让推送失败：它会回退为输出凭据数据，而不会丢弃你已经完成的授权。

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

然后，在**远程**仪表板中打开 **Providers → Antigravity → Connect**，并将 `omniroute-cred-v1.…` 数据粘贴到 **Step 2** 字段中（该字段既接受回调 URL，也接受凭据数据）。OmniRoute 会将其解码，在服务器端运行 Cloud Code 引导流程，并持久保存连接。

> 该数据包含刷新令牌——请像对待密码一样保护它。使用推送方式时，它会通过上下文中经过身份验证的连接发送一次；使用粘贴方式时，则会通过仪表板连接发送。无论使用哪种方式，它都会以加密形式静态存储，并且成功推送后绝不会将其输出到终端。

标志：`--no-browser`（输出 URL，而不是自动打开）、`--port <n>`（固定环回端口）、`--timeout <ms>`、`--push` / `--no-push`（覆盖自动传送行为）、`--context <name>`（指定特定上下文）。

### 选项 B — SSH 本地转发隧道

如果你拥有 VPS 的 SSH 访问权限，请转发仪表板端口，使环回回调能够通过隧道返回服务器：

```bash
# 在你的本地计算机上：
ssh -L 20128:127.0.0.1:20128 user@your-vps
# 然后在你的本地浏览器中打开 http://localhost:20128，并按常规方式连接 Antigravity
# ——现在，127.0.0.1:20128/callback 重定向会通过 SSH 到达 VPS。
```

由于你通过 `localhost:20128` 访问仪表板，因此 Google 同意流程可以完成，回调也会通过同一条隧道传送到服务器——无需凭据数据。请保持隧道开启，直到连接显示为活动状态。

与下面使用固定环回地址的提供者不同，**这里一次转发就足够了**：Antigravity 回调使用的就是仪表板端口，因此无需为提供者特定的第二个端口建立隧道。

> 完全无头的替代方案（无需辅助工具，也无需隧道）是配置你**自己的** Google OAuth Web 凭据和公共基础 URL；请参阅该提供者的 OAuth 环境变量。上述两种方案都无需进行额外的 Google 设置。

---

## 在远程安装上连接Codex / Grok （固定环回提供者）

Codex、 xAI (`xai-oauth`) 和Grok CLI (`grok-cli`) 注册 a**固定的**环回`redirect_uri`及其上游OAuth应用程序。 OmniRoute无法更改它—提供者始终将浏览器发送回相同的硬编码地址：

| 提供者      | 修复了提供者重定向到的回调            |
| ----------- | ------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback` |
| `xai-oauth` | `http://127.0.0.1:56121/callback`     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`     |

`localhost`意思是**运行浏览器的机器**，而OmniRoute的PKCE回调服务器监听**服务器的**环回。在LAN地址（如`http://192.168.0.15:20128`打开仪表板，两者永远不会相遇：授权代码被传递到您自己笔记本电脑的`localhost:1455`，其中没有任何内容正在侦听，并且提供者无法登录而不会出现错误。

仪表板在打开弹出窗口之前检测到这一点，并显示隧道命令，而不是让登录静默失败（#8046）。

### 修复—转发**两个都**端口

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

需要进行两次转发，只转发一次还是失败：

- **`20128`** （仪表板端口）使原点成为 true-localhost，这使得OmniRoute始终启动PKCE回调服务器— a LAN原点永远不会到达该分支。
- **`1455`** （提供者的固定回调端口）是浏览器被发送回的位置；它必须通过隧道到达服务器的环回。

连接xAI或Grok CLI时，将`1455`替换为`56121`/`56122` ，并将`20128`为实际的仪表板端口。保持隧道打开，直到连接显示为活动状态。

> **没有SSH访问权限？** Codex和Grok CLI也接受粘贴的令牌—**粘贴API密钥**/**导入auth.json**连接对话框上的选项卡。该路径没有环回回调，因此它可以从任何来源工作。 Codex另外接受裸访问令牌或`~/.codex/auth.json`会话 blob。不透明的Codex个人访问令牌 (`at-...`) 进入**访问令牌**选项卡。在保存令牌之前会检查帐户。令牌的生命周期是有限的，即使发行者没有提供过期时间，也应该轮换。删除本地连接不会撤销上游令牌。在https://chatgpt.com/admin/access-tokens.上撤销它 这是与可信私有部署的官方凭证的兼容性，而不是背书。专用访问令牌页面当前描述了业务和企业工作区；通用Codex身份验证文档仍然描述 Enterprise。

---

## 管理令牌

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ 密钥只显示一次，请立即复制
omniroute tokens list                 # 已脱敏：id、名称、范围、前缀、状态、过期时间
omniroute tokens revoke <id|prefix>   # 立即撤销
omniroute tokens scopes               # 说明三种范围
```

`tokens` 命令需要 **admin** 凭证。你也可以在仪表板的 **设置 → 访问令牌** 中管理令牌（创建、撤销、一次性复制）。

令牌的权限永远不能超过其创建者所持有的权限。`admin` 令牌只能由操作员创建：即仪表板会话、服务器本机上的 CLI，或使用密码的 `omniroute connect`。机器凭证（`admin` 访问令牌，或具有 `manage`/`admin` 范围的 API 密钥）只能签发 `write` 和 `read` 令牌；若请求 `--scope admin`，则返回 `403`。禁用登录并不会开放签发权限：任何范围的访问令牌都是始终受认证保护的路由所接受的凭证，因此匿名调用在任何范围下都会得到 `401`。

---

## 从远程目录配置编码 CLI

`omniroute configure` 读取**当前活动服务器**的实时模型目录，并在**你的**机器上写入配置。

```bash
omniroute configure codex
#   提供者：glm, kmc, ollamacloud, opencode-go, …
#   提供者：glm
#   模型 ID：glm/glm-5.2
#   ✔ 已写入 ~/.codex/glm52.config.toml
#   使用方法：  codex --profile glm52

# 非交互式
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# 让常用模型保持在交互式选择器的顶部
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

选择器只在本地的 `model-preferences.json` 文件中保存模型 ID（从不保存 URL 或凭证），并按上下文和 CLI 目标分别保存。收藏的模型会排在最近选择的模型之前；使用 `--unfavorite` 可将所选模型从该上下文/目标的列表中移除。

写入的配置文件通过环境变量（`OMNIROUTE_API_KEY`）引用推理密钥，密钥本身从不写入磁盘。关于一次性的基础 Codex 设置（`[model_providers.omniroute]` 块），请参阅 [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md)。

### 针对远程启动 CLI（不写入配置）

`omniroute run <target>` 同样遵循活动上下文：远程基础 URL 和上下文凭证只会注入到派生的进程中。

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → 远程
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# 预览将要派生的确切内容（仅显示环境变量名称，从不显示值）：
omniroute run codex --dry-run --json
```

目标：`claude`、`codex`、`aider`、`goose`、`opencode`、`qwen`、`gemini`（唯一来源：`bin/cli/cli-manifest.mjs`）。Qwen 和 Gemini 在临时的隔离主目录中运行，该目录会在退出时删除，因此启动操作绝不会触及或泄漏到你个人的工具配置中。

### 各 CLI 的设置命令

每个受支持的 CLI 都有一个支持远程的设置命令（均遵循活动上下文，或使用 `--remote <url> --api-key <key>`）：

| CLI         | 命令                       | 写入内容                                                                                                                                                   |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` 配置文件（每个模型一个）                                                                                                     |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json`（每个模型一个）                                                                                                  |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json`：包含目录中所有模型的 `omniroute` openai 兼容提供者（运行 `opencode -m omniroute/<model>`）                             |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json`（CLI 模式），并打印需要粘贴到 VS Code 扩展设置中的内容（OpenAI 兼容，Base URL **不带** `/v1`）                  |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json`（CLI）以及 VS Code 的 `kilocode.*` 设置：OpenAI 兼容，Base URL **带** `/v1`                                                |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml`（VS Code/JetBrains 以及 `cn` CLI）：`provider: openai`，`apiBase` **带** `/v1`，密钥通过 `${{ secrets.OMNIROUTE_API_KEY }}` 引用 |
| Cursor      | `omniroute setup-cursor`   | 打印应用内步骤（Settings → Models → Override OpenAI Base URL **带** `/v1` + 密钥 + 模型）。Cursor 的配置是不透明的 SQLite，仅适用于聊天面板                |
| Roo Code    | `omniroute setup-roo`      | 写入 Roo 导入 JSON（`~/.omniroute/roo-settings.json`），设置 `roo-cline.autoImportSettingsPath`，并打印界面步骤（OpenAI 兼容，Base URL **带** `/v1`）      |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json`：`openai-compat` 提供者，`base_url` **带** `/v1`，密钥通过 `$OMNIROUTE_API_KEY` 引用                                          |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json`：`language_models.openai_compatible.omniroute`，`api_url` **带** `/v1`，密钥由 Zed 从 `$OMNIROUTE_API_KEY` 读取（从不写入）  |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml`（`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **不带** `/v1` + `GOOSE_MODEL`）+ 环境变量配置方案                                  |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml`（`openai-api-base` **不带** `/v1` + `model: openai/<id>`）+ 环境变量配置方案（`aider --message --yes`）                                |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` 条目，以及 `~/.qwen/.env` 中的 `OMNIROUTE_API_KEY`                                                      |

```bash
# OpenCode（openai 兼容提供者，包含所有目录模型，远程 VPS）
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # 仅保留匹配的模型
opencode -m omniroute/glm/glm-5.2 "..."          # 先导出 OMNIROUTE_API_KEY
```

> OpenCode 还有功能更丰富的**插件**集成：`omniroute setup opencode`（现已通过 `--remote` 支持远程）会安装 `@omniroute/opencode-plugin`。
> `setup-opencode` 是轻量级的 openai 兼容替代方案。API 密钥通过 `{env:OMNIROUTE_API_KEY}` 引用，从不写入磁盘。
>
> 在 OpenCode v2 上，请改用 `@omniroute/opencode-plugin-v2`：目录相同，但加载器契约不同。当集成已连接时，它会从 OpenCode 自身的凭证存储中读取密钥，因此远程网关根本无需在 `opencode.json` 中写入密钥。

---

## 管理上下文（在服务器之间切换）

一个**语境**是已保存的服务器（baseUrl +凭证+范围）。 `omniroute connect`创建一个并使其处于活动状态；从那时起，命令就以它为目标。使用`omniroute contexts`管理它们并在它们之间切换：

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**切换服务器**—命令遵循活动上下文，[但保留在您计算机上的命令](#commands-that-stay-on-your-machine)除外：

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**手动添加上下文**（而不是`connect`）、检查或重命名：

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**删除上下文**—提示确认；传递`--yes`来跳过它（脚本/非交互式 shell 需要，否则会安全拒绝）：

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) 无法删除。删除活动上下文回退到`default`。提示：删除上下文只会删除**当地的**保存的凭证—使用`omniroute tokens revoke <id>`撤销服务器上的令牌以实际终止访问。

**出口/进口**上下文（例如在机器之间移动它们）。默认情况下，导出会忽略凭据，包括文件后备存储的凭据。当需要便携式凭证备份时显式使用`--include-secrets` ：

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets`在导出之前解析钥匙串引用，如果无法读取任何引用的凭据，则会失败。 `--no-secrets`始终优先。导出文件以`0600`模式原子写入。将明确包含秘密的导出视为秘密材料。在没有可用OS钥匙串的无头系统上， CLI会回退到`0600`模式的`config.json`并打印一次性警告；在此模式下，默认导出仍保持编辑状态。

---

## 快速端到端检查

以下是一套可直接复制粘贴的生命周期操作，用于从头验证远程设置 — 连接、签发一个
有作用域限制的令牌、路由命令、切换回来并清理。请将
`192.168.0.15` 替换为服务器的主机名/IP（Tailscale、LAN 或公共
`https://…` URL）。

```bash
# 1. 连接（密码 → 管理员令牌，保存为上下文并设为活动上下文）
omniroute connect 192.168.0.15                 # 或：--key oma_live_xxxx（无需密码）
omniroute contexts current                     # 显示远程服务器和作用域

# 2. 使用它 — 管理命令现在会针对远程服务器运行
omniroute tokens create --name laptop --scope read   # 签发权限范围更窄的令牌
omniroute tokens list                                 # 来自远程服务器的脱敏列表

# 3. 来回切换
omniroute contexts use default                 # → 本地
omniroute contexts use 192-168-0-15            # → 再次切换到远程（名称来自 `contexts list`）

# 4. 清理。注意：`contexts remove` 只会删除本地凭据 —
#    它不会撤销服务器上的令牌。如果你确实想要终止访问权限，
#    请先在服务器端撤销令牌。
omniroute tokens revoke <id|prefix>            # 终止服务器上的访问权限
omniroute contexts remove 192-168-0-15 --yes   # 删除本地上下文（即使处于活动状态，也会回退到 default），且不提示
```

> `--yes` 会使 `contexts remove` 以非交互方式运行（脚本/CI 中必须使用；如果不使用，
> 非交互式 shell 会安全地拒绝操作，而不是一直挂起）。删除
> **活动**上下文后，会自动回退到 `default`。

---

## 安全说明

- 令牌明文仅显示一次；只会持久化保存 SHA-256 哈希值（与 API 密钥相同）。
- `omniroute connect` 复用登录暴力破解锁定机制和审计日志记录。
- 传输时优先使用 HTTPS 或 Tailnet；为方便在 LAN/Tailscale 中使用，仅指定主机时默认为 `http://`——如需 TLS，请传入完整的 `https://…` URL。
- 首选的本地上下文文件是 `~/.omniroute/config.json`（`chmod 600`），其中仅包含 `credentialRef`；令牌本身存储在操作系统密钥链（`keytar`）中，且绝不会输出到日志。对于原生密钥链不可用的无头安装，将明确回退到使用同一个权限为 `0600` 的文件，并发出一次警告。安装密钥链后端后，请使用 `omniroute contexts migrate --yes`。

---

## API 端点（参考）

| Method | Route                 | Auth               | Scope                 |
| ------ | --------------------- | ------------------ | --------------------- |
| POST   | `/api/cli/connect`    | 密码；启用时需 2FA | —（公开，受密码保护） |
| GET    | `/api/cli/whoami`     | 访问令牌           | read                  |
| GET    | `/api/cli/tokens`     | 访问令牌           | admin                 |
| POST   | `/api/cli/tokens`     | 访问令牌           | admin                 |
| DELETE | `/api/cli/tokens/:id` | 访问令牌           | admin                 |

有关完整架构，请参阅 [openapi.yaml](../openapi.yaml)。
