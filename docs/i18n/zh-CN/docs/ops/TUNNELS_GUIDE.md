# Tunnels Guide (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **事实来源：** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute可以通过三个隧道后端将其本地服务器（`http://localhost:20128`）公开到公共互联网。这对于：

- 来自需要公开可访问的重定向URL的云提供者（Antigravity、 Gemini、 Cursor）的OAuth回调。
- 与队友共享您的本地实例，而无需部署VM。
- 移动、远程或跨网络测试。

所有三个后端均通过仪表板中的底层二进制文件— OmniRoute starts/stops或SDK或REST API进行进程内管理。不需要反向代理或 systemd 设置。

## 后端概览

| 后端                        | 持久性                             | 费用                | 设置                                       |
| --------------------------- | ---------------------------------- | ------------------- | ------------------------------------------ |
| **Cloudflare Quick Tunnel** | 临时（每次重启时 URL 都会变化）    | 免费                | 无需设置——自动安装 `cloudflared`           |
| **ngrok**                   | 配置付费方案或固定域名后可保持稳定 | 免费套餐 + 付费方案 | 需要 ngrok 账户 + authtoken                |
| **Tailscale Funnel**        | 在 tailnet 内按节点保持稳定        | 个人使用免费        | 需要安装并登录 Tailscale + 配置 Funnel ACL |

具体实现在 `src/lib/cloudflaredTunnel.ts`、`src/lib/ngrokTunnel.ts` 和 `src/lib/tailscaleTunnel.ts` 中。这三种实现都会返回具有统一结构的 `status` 对象，其中包含 `phase`、`running`、`publicUrl`、`apiUrl`、`targetUrl` 和 `lastError` 字段，因此仪表板可以用统一方式呈现它们。

## 1. Cloudflare Tunnel（Quick Tunnel + Named Tunnel）

`src/lib/cloudflaredTunnel.ts` 将 `cloudflared` 作为子进程运行。它支持两种模式，具体使用哪种模式取决于是否提供了命名隧道配置：

- **快速隧道（默认）。** 运行 `cloudflared tunnel --url
http://localhost:<apiPort>`，并从标准输出中解析分配的 `*.trycloudflare.com` URL。URL 是临时的，每次重启都会变化。
- **命名隧道（选择启用）。** 当 `CLOUDFLARED_CONFIG` 指向本地管理的 cloudflared `config.yml` 时，OmniRoute 会运行 `cloudflared tunnel --no-autoupdate
--config <path> run`，从而提供一个**稳定的命名主机名**。该配置提供隧道 UUID、`credentials-file` 和 `ingress` 路由，因此不会传递 `--url`，也不需要 Zero Trust 仪表板令牌。`run` 会从配置中的绝对 `credentials-file` 路径读取凭据——不需要 `cert.pem`（它仅用于隧道生命周期管理）。

主要行为：

- **自动安装。** 首次使用时，OmniRoute 会从官方 GitHub releases 下载最新的 `cloudflared` 二进制文件（托管安装位于 `DATA_DIR/cloudflared/` 下）。执行之前，会根据发布清单验证所下载资源的 SHA256。
- **进程监管。** cloudflared PID 和解析后的 URL 会持久化到 `quick-tunnel-state.json`，以便仪表板在重新加载后恢复状态。

### 命名隧道设置（稳定主机名）

1. 使用 cloudflared CLI 创建一个本地管理的隧道（仅需执行一次）：

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. 编写 `~/.cloudflared/config.yml`，将主机名路由到 OmniRoute 的本地 API 端口（默认为 20128）：

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. 将 OmniRoute 指向该配置，然后（重新）启动隧道：

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # 可选——覆盖 OmniRoute 报告的主机名；否则从配置的
   # 第一条 ingress 规则中读取：
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   启用隧道的方式与快速隧道相同（通过下文所述的 REST / 仪表板 / CLI）。命名隧道不会输出可供提取的公共 URL，因此系统会通过 cloudflared 已注册的边缘连接来检测就绪状态，而 `publicUrl`/`apiUrl` 则根据 `CLOUDFLARED_HOSTNAME`（或配置中的第一个 ingress 主机名）进行报告。

### 通过 REST 启用 / 禁用

该端点使用 `{action: "enable" | "disable"}` 请求体，而不是单独的 `start`/`stop` 路径。需要管理身份验证（管理员会话或管理员 API 密钥）。

```bash
# 启用
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# 状态
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# 禁用
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

也可以通过仪表板操作：**设置 → 隧道 → Cloudflare**。

### 可选环境变量

| 变量                                                 | 用途                                                                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | 覆盖二进制文件路径。如果已设置且有效，OmniRoute 将使用该路径，而不是下载。                                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | 传输协议（默认为 `http2`；还支持 `quic`、`auto`）。                                                                                       |
| `CLOUDFLARED_CONFIG`                                 | 本地管理的 cloudflared `config.yml` 的路径。设置后，OmniRoute 将运行**命名/持久化**隧道（`tunnel --config <path> run`），而不是快速隧道。 |
| `CLOUDFLARED_HOSTNAME`                               | 覆盖命名隧道报告的公共主机名（例如 `ai.example.com`）。未设置时，将从配置中的第一个 `ingress` 主机名读取。                                |

## 2. ngrok

`src/lib/ngrokTunnel.ts`使用**`@ngrok/ngrok` SDK** （进程内，无CLI进程）。本机模块在首次启动时延迟导入，因此没有预构建二进制文件的平台不会在启动时破坏应用程序。

### 先决条件

1. 在<https://ngrok.com>注册。
2. 从ngrok仪表板复制您的 authtoken。
3. 通过以下方式提供：
   - `.env`: `NGROK_AUTHTOKEN=<token>`, 或
   - 仪表板：**设置→隧道→ ngrok** ， 或者
   - REST主体（一次性）： `{"action":"enable","authToken":"<token>"}`，仅从本机或其本地网络接受（环回或私有LAN，从不通过反向代理）。远程仪表板启用与服务器的`NGROK_AUTHTOKEN`的隧道。

如果两者均未配置，则状态返回`phase: "needs_auth"`。

### 通过REST启用/禁用

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

响应包括分配的`publicUrl` （例如`https://abcd-1234.ngrok-free.app`）。自定义域、区域和策略规则必须在ngrok仪表板中配置— OmniRoute本身仅将本地目标URL转发到SDK。

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts`协调系统`tailscale` CLI通过以下方式公开本地API端口**漏斗**（Tailscale的公共互联网出口）。它支持完整的生命周期：安装、登录、守护进程启动、启用、禁用。

该实现调用`tailscale funnel --bg <port>` （后台模式）。公共URL形状为`https://<machine>.<tailnet>.ts.net/`。

### 先决条件

1. 安装Tailscale （或者让OmniRoute执行—请参阅下面的`install`端点）。
2. 登录（`tailscale login`或通过OmniRoute的`login`端点）。
3. 在Tailscale管理控制台中为您的 tailnet 启用 Funnel：
   <https://login.tailscale.com/admin/settings/features>.

在Linux和macOS上，守护进程 (`tailscaled`) 需要`sudo`进行控制。 POST端点接受一个可选的`sudoPassword`字段，该字段在调用期间转发到OmniRoute的MITM密码缓存 (`getCachedPassword` / `setCachedPassword`)。 Windows使用`C:\Program Files\Tailscale\tailscale.exe`处的默认服务安装。

### 启用和停止更改的内容

OmniRoute在端口 443 上管理Tailscale: `/`中的一项，指向它自己的API端口。

**使能够**打开该条目。当端口 443 已被另一个Tailscale条目使用时，或者当前条目无法读取时，它会回答`409`并说明原因，并且不进行任何更改。

**停止**关闭该条目，然后再次读取该条目以进行确认。如果无法确认，它会回答`500`，隧道保持标记为已启用，您可以使用`tailscale funnel status`检查状态。答案还有两个字段：

| 场地     | 价值             | 意义                                                      |
| -------- | ---------------- | --------------------------------------------------------- |
| `funnel` | `closed`         | 漏斗已关闭                                                |
| `funnel` | `closed_port`    | 漏斗已关闭，整个端口 443 的漏斗现已关闭                   |
| `funnel` | `open_elsewhere` | OmniRoute的条目已关闭，但另一个条目保持端口 443 开放      |
| `daemon` | `stopped`        | OmniRoute开始了`tailscaled`，又结束了                     |
| `daemon` | `not_ours`       | OmniRoute没有启动`tailscaled`，因此它继续运行             |
| `daemon` | `needs_password` | OmniRoute启动了`tailscaled`，但需要`sudoPassword`来停止它 |
| `daemon` | `unverified`     | 不确定OmniRoute启动了`tailscaled`，还是结束了             |
| `daemon` | `kept_in_use`    | OmniRoute启动了`tailscaled`，但通过它还可以提供其他服务   |

在Windows上， Tailscale是整机的服务， OmniRoute永远不会停止它。

### REST端点

Tailscale比其他后端具有更丰富的表面，因为安装、登录、守护进程和隧道是单独的关注点。

| 端点                                  | 方法   | 目的                                                 |
| ------------------------------------- | ------ | ---------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | 聚合隧道状态（`phase`、 `tunnelUrl`、 `apiUrl`等）   |
| `/api/tunnels/tailscale/check`        | `GET`  | 下级检查：安装了吗？已登录？守护进程正在运行？       |
| `/api/tunnels/tailscale/install`      | `POST` | 安装Tailscale （SSE 流式传输进度事件） — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | 在Linux/macOS上启动`tailscaled`                      |
| `/api/tunnels/tailscale/login`        | `POST` | 开始登录流程；返回`authUrl`以在浏览器中打开          |
| `/api/tunnels/tailscale/enable`       | `POST` | 启动API端口的漏斗                                    |
| `/api/tunnels/tailscale/disable`      | `POST` | 停止漏斗                                             |

所有Tailscale端点都需要管理身份验证（请参阅`routeUtils.ts :: requireTailscaleAuth`）。

启用示例：

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

如果未在管理控制台中启用漏斗，响应将包含`funnelNotEnabled: true`和要在浏览器中打开的`enableUrl`。

### 可选的环境变量

| 多变的          | 目的                      |
| --------------- | ------------------------- |
| `TAILSCALE_BIN` | 覆盖`tailscale`二进制路径 |

## 端点摘要

| 端点                                  | 方法   | 身体                                | 授权 |
| ------------------------------------- | ------ | ----------------------------------- | ---- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | 管理 |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | 管理 |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | 管理 |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | 管理 |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | 管理 |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | 管理 |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | 管理 |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | 管理 |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | 管理 |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | 管理 |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | 管理 |

`/api/settings/tunnels`没有中央端点—每个后端都是独立的。

ngrok `POST`仅从环回或私有LAN接受主体中的`authToken` ；远程调用者获取`403`并启用与服务器的`NGROK_AUTHTOKEN`的隧道。

## OAuth 回调注意事项

通过隧道公开 OmniRoute 时，仪表板和 OAuth 流程必须使用**公共**主机名构建回调 URL，而不能使用 `localhost`。否则，OAuth 提供者会将用户重定向回其服务器无法访问的 URL，导致握手失败。

编辑仪表板和保存设置时，无需在 `NEXT_PUBLIC_BASE_URL` 中固定隧道主机名。经过身份验证的仪表板会使用绑定到会话的 CSRF 令牌发送同源非安全请求，因此登录后仍可使用临时的 Cloudflare Quick Tunnel 主机进行常规 UI 管理。

设置：

```bash
NEXT_PUBLIC_BASE_URL=https://<你的隧道主机>
```

并在启动 OAuth 流程前重启 OmniRoute。对于临时的 Cloudflare Quick Tunnel，每次重启后 URL 都会发生变化，因此在生产环境中使用 OAuth 时，建议优先选择带有预留域名的 ngrok 或 Tailscale Funnel。

## 健康状态和监控

仪表板会在**设置 → 隧道**下显示隧道状态：

- 活跃的后端及其当前 `phase`（`stopped`、`starting`、`running`、`needs_auth`、`error`）。
- 当前公共 URL 以及派生的 API URL（`<publicUrl>/v1`）。
- 隧道转发到的本地目标 URL。
- 最近一条错误消息（如果有）。

如需以编程方式监控，请轮询各后端的 `GET` 端点。允许同时运行多个后端；OmniRoute 会独立跟踪每个后端。

## 故障排除

### “未找到 cloudflared 二进制文件”

OmniRoute尝试在首次使用时自动安装。如果安装被阻止（网络受限，无法访问GitHub ），请从以下位置手动下载`cloudflared`
<https://github.com/cloudflare/cloudflared/releases>和设置
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### “ngrok：需要身份验证令牌”

`phase: "needs_auth"`表示未找到 authtoken。在`.env`中设置`NGROK_AUTHTOKEN`，通过仪表板进行配置，或者从本机或其本地网络，在启用POST主体中传递`authToken`。

### “tailscale：漏斗未启用”

当启用响应包含`funnelNotEnabled: true`时，将为您的 tailnet 禁用 Funnel。打开返回的`enableUrl` （或管理控制台功能页面）并打开漏斗。

### “端口 443 已被另一个Tailscale条目使用”

运行`tailscale serve status`以查看使用端口 443 的内容。将该条目移至另一个端口或将其关闭，然后再次启用漏斗。

### 隧道URL更改打破OAuth

使用带有保留域的ngrok或Tailscale Funnel （两者在每个节点上都是稳定的）。 Cloudflare快速隧道的设计是短暂的，不建议用于长期的OAuth回调。

### Tailscale的Linux/macOS权限被拒绝

`tailscaled`需要root。向相关POST端点提供`sudoPassword`，或自行运行守护进程 (`sudo systemctl start tailscaled`)。

## 另请参阅

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — 用于出站流量的出站代理（1proxy、SOCKS5、HTTP）。
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — 环境变量的完整列表，包括
  `NEXT_PUBLIC_BASE_URL`。
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md)、
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — 稳定公共托管的隧道替代方案。
- 源代码：`src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`、
  `src/app/api/tunnels/`。
