# 🐳 Docker Guide — OmniRoute (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> 完整的 Docker 部署参考。如需快速开始，请参阅 [README 的 Docker 部分](../README.md#-docker)。

## 目录

- [快速奔跑](#quick-run)
- [带环境文件](#with-environment-file)
- [Docker撰写](#docker-compose)
- [可用的配置文件](#available-profiles)
- [容器硬化](#container-hardening)
- [当OmniRoute在Docker中运行时配置主机CLI工具](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis边车](#redis-sidecar)
- [Qdrant边车](#qdrant-sidecar)
- [制作组合](#production-compose)
- [Dockerfile 阶段](#dockerfile-stages)
- [关键环境变量](#critical-environment-variables)
- [Docker与 Caddy 一起撰写 (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare快速隧道](#cloudflare-quick-tunnel)
- [图片标签](#image-tags)
- [Docker中的仪表板更新](#dashboard-updates-in-docker)
- [可用性：默认SQLite是单副本](#availability-default-sqlite-is-single-replica)
- [Docker内的Gemini区域错误](#gemini-regional-errors-inside-docker)
- [重要提示](#important-notes)

---

## 快速奔跑

> **通过一个命令自行托管？**请参阅[自托管指南](../getting-started/SELF_HOST_GUIDE.md)— `docker compose -f docker-compose.selfhost.yml up -d` （已发布的映像+ Redis，仅环回，无配置文件选择）。下面的快速运行是已在其他地方运行Redis的用户的单容器路径。

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## 带环境文件

```bash
# Copy and edit .env first
cp .env.example .env

docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  --env-file .env \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Docker Compose

```bash
# 基础配置文件（不含 CLI 工具）
docker compose --profile base up -d

# CLI 配置文件（内置 Claude Code、Codex、OpenClaw）
docker compose --profile cli up -d

# 主机配置文件（优先支持 Linux；以只读方式挂载主机 CLI 二进制文件）
docker compose --profile host up -d

# Web 配置文件（为 Web 会话提供者提供 Chromium/Playwright）
docker compose --profile web up -d

# 组合使用 CLI 与 CLIProxyAPI sidecar
docker compose --profile cli --profile cliproxyapi up -d
```

## 可用配置文件

OmniRoute 为主要部署形式提供了 Compose 配置文件。请选择与你的环境匹配的配置文件。

| 配置文件       | 服务             | 适用场景                                                                                                                        | 命令                                         |
| -------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base`（默认） | `omniroute-base` | 无头服务器/最小运行时，不捆绑提供者 CLI                                                                                         | `docker compose --profile base up -d`        |
| `cli`          | `omniroute-cli`  | 调用 `omniroute providers/setup/doctor` 和捆绑 CLI（Codex、Claude Code、Droid、OpenClaw）的代理式工作流                         | `docker compose --profile cli up -d`         |
| `host`         | `omniroute-host` | 希望通过以只读方式挂载 `~/.local/bin`、`~/.codex`、`~/.claude` 等目录，获得类似 `network_mode` 的主机 CLI 访问能力的 Linux 主机 | `docker compose --profile host up -d`        |
| `cliproxyapi`  | `cliproxyapi`    | 在端口 `8317` 上运行 [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) sidecar，以提供上游 CLI 代理                   | `docker compose --profile cliproxyapi up -d` |
| `web`          | `omniroute-web`  | 需要浏览器的 Web 会话提供者：`gemini-web`、`claude-web`、`claude-turnstile`（构建 `runner-web`，包含 Chromium）                 | `docker compose --profile web up -d`         |

> 可以组合使用多个配置文件：`docker compose --profile cli --profile cliproxyapi up -d`。

## 容器硬化

`docker-compose.yml`中的`base`、 `web`、 `cli`和`host`应用服务使用`cap_drop: [ALL]`和`no-new-privileges:true`安全选项。该映像以非 root 用户`node`身份运行并侦听高端口，因此不需要Linux功能。安全选项可防止进程通过 setuid 二进制文件获取权限。

只有`cli`配置文件会安装自动更新程序的Docker套接字。请参阅[逃生舱口：配置容器自己的CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly)以了解安全隐患。

默认情况下，根文件系统保持可写。 `cli`配置文件在容器的主目录中写入CLI配置和缓存， `web`配置文件存储 Chromium 会话状态， Next.js运行时可以在`/app/data`之外写入缓存。

要尝试使用`base`配置文件的只读根文件系统，请将其保存为`docker-compose.yml`旁边的`docker-compose.override.yml` 。 Compose 自动读取覆盖。

```yaml
services:
  omniroute-base:
    read_only: true
    tmpfs:
      - /tmp
```

```bash
docker compose --profile base up -d
```

现有的`/app/data`挂载保持可写。在生产中使用此覆盖之前测试您的工作负载，因为它可能需要写入其他路径。

## 当OmniRoute在Docker中运行时配置主机CLI工具

`omniroute setup-codex`、 `setup-claude`、 `config set <tool>`和仪表板的**保存配置**按钮所有写入文件，如`~/.codex/*.config.toml`。这些路径仅在CLI实际运行的机器上有意义。在容器内运行它们，写入会落在容器自己的主目录中（`/home/node` —镜像运行`USER node`），其中没有主机CLI会读取它，并且在重新创建容器时它会被丢弃。

OmniRoute检测到这一点并拒绝使用指令写入，而不是报告您无法使用的成功： CLI退出`2`，并且API使用`containerEphemeralTarget: true`回答`422`。

### 推荐：在主机上运行CLI，在Docker中运行OmniRoute

容器为API服务； CLI配置您的主机工具。

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

当Codex、 Claude Code、 Cursor或类似的东西在笔记本电脑—上运行（这是通常的设置）时，这是正确的选择。

### 替代方案：绑定挂载主机配置目录（`host`配置文件）

如果您希望容器本身写入主机配置，请将目录挂载并将`CLI_CONFIG_HOME`指向挂载根目录。 `host`配置文件已经这样做了：

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

绑定挂载使路径值得信赖： OmniRoute读取`/proc/self/mountinfo`并允许写入已挂载的路径（以及其子级是挂载的目录，这正是上面的`/host-home`形状），同时仍然拒绝未挂载的路径。

### 逃生舱口：配置容器自己的CLIs （谨慎使用）

当CLIs真正存在于容器内（ `cli`配置文件）时，写入是有意的。将`--allow-container-write`传递给任何`setup-*`命令，或为服务器设置`OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true`。写入继续时会发出警告，表明它将无法在容器中存活。

> **安全警告— `cli`配置文件+ `docker.sock`挂载。** `cli`配置文件绑定安装`/var/run/docker.sock`，以便容器内自动更新程序可以从主机守护程序重新创建堆栈（`src/lib/system/autoUpdate.ts`探测该套接字并在Docker路径不存在时跳过该路径）。那个插座是**主机-根信任边界**：任何可以到达它的东西都会以 root —身份驱动主机Docker守护进程，它可以创建、检查、停止和删除主机上的任何容器。影响：
>
> 1. **切勿将`cli`配置文件的端口暴露给网络。**将其发布到`127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) —上，LAN 可访问的`cli`配置文件将任何仪表板级别的RCE转变为完全主机妥协。 2.**不要将任何额外的主机目录绑定到`cli`配置文件中。** Docker套接字加上任何进一步的挂载都会为您的文件系统和主机配置提供完整的read/write容器。如果您需要一个工具来查看项目，请使用CLI二进制文件在本地运行—不要将其安装到`cli`容器中。
>
> 如果您不需要容器内自动更新，请关闭`cli`配置文件（`COMPOSE_PROFILES=core,redis`或更短）。其他配置文件不安装Docker套接字。
>
> 有关MITM的相关威胁模型，请参阅`docs/security/MITM-TPROXY-DECRYPT.md` （git；未编译到`/docs`中），有关`codex`/`claude-code`/`droid`/`openclaw`二进制来源链的`docs/security/SUPPLY_CHAIN.md`。

## Redis Sidecar

OmniRoute 依赖 Redis 来支持分布式速率限制器和共享缓存。`redis` 服务在 `docker-compose.yml` 中**始终有定义**（不受任何 profile 限制），并会与任何其他 profile 一同启动。

| 详细信息           | 值                                      |
| ------------------ | --------------------------------------- |
| 镜像               | `redis:7-alpine`                        |
| 容器名称           | `omniroute-redis`                       |
| 内部端口           | `6379`                                  |
| 主机端口（可覆盖） | `REDIS_PORT`（默认为 `6379`）           |
| 主机绑定（可覆盖） | `REDIS_BIND_HOST`（默认为 `127.0.0.1`） |
| 卷                 | `omniroute-redis-data` → `/data`        |
| 健康检查           | `redis-cli ping`（间隔 10 秒）          |

相关环境变量：

- `REDIS_URL` — 注入应用的连接字符串（默认为 `redis://redis:6379`）。
- `REDIS_PORT` — Redis 容器的主机端端口映射。
- `REDIS_BIND_HOST` — 发布端口所绑定的主机网络接口。默认为 `127.0.0.1`。

> **为何默认绑定到环回地址：**该 sidecar 在未设置 `requirepass` 的情况下运行，而应用
> 容器通过 compose 网络（`redis:6379`）访问它——发布端口仅用于主机端工具
> （`redis-cli`、本地 `npm run dev`）。发布到 `0.0.0.0` 会将未经身份验证的 Redis
> 暴露给局域网上的每台主机。如果设置 `REDIS_BIND_HOST=0.0.0.0`，还应将
> `--requirepass` 添加到该服务的 `command:` 中。

不建议**禁用 Redis**（速率限制器将降级为内存回退模式）。如果确实需要禁用，可删除或注释掉 `docker-compose.yml` 中的 `redis:` 服务块，或者将其扩缩容为零：

```bash
docker compose up -d --scale redis=0
```

## Qdrant边车

`memory`配置文件将Qdrant作为可选向量存储运行。请参阅[内存系统](../frameworks/MEMORY.md)了解何时使用它。

新安装不需要额外的步骤： `docker compose --profile memory up -d`创建一个空卷。

### 升级现有Qdrant卷

Qdrant不支持在单个节点上跳过次要版本：每次启动都会从前一个次要版本迁移存储。使用`Failed to read segment state`在旧卷上启动当前映像可能会在启动时停止。在启动新的 compose 文件之前，对`omniroute-qdrant-data`卷逐步执行每个次要版本的最新补丁。

1. 停止 sidecar 并将卷的副本保存在当前目录中：

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. 按顺序启动每个版本一次。循环在第一个未启动或未就绪的版本处停止：

   ```bash
   for version in v1.17.1 v1.18.3 v1.19.2 v1.20.4; do
     if ! docker run -d --name qdrant-upgrade -p 127.0.0.1:6333:6333 \
       -v omniroute-qdrant-data:/qdrant/storage "docker.io/qdrant/qdrant:$version"; then
       echo "Qdrant $version did not start. Free port 6333 and remove any leftover qdrant-upgrade container."
       break
     fi
     if ! timeout 300 bash -c 'until curl -fs -o /dev/null http://127.0.0.1:6333/readyz; do sleep 2; done'; then
       docker logs --tail 50 qdrant-upgrade
       echo "Qdrant $version did not become ready"
       break
     fi
     docker stop qdrant-upgrade && docker rm qdrant-upgrade
   done
   ```

3. 再次启动 sidecar： `docker compose --profile memory up -d`。

跳过您的卷已运行的版本。 OmniRoute v3.8.55及更早版本发布了Qdrant v1.12.4，v3.8.56发布了v1.17.1；循环从 v1.17.1 开始，因为它打开由 v1.12.4 写入的存储。

如果某个步骤失败，请删除`qdrant-upgrade`容器并将`qdrant-storage.tgz`恢复到卷中，然后再重试。与此同时， OmniRoute继续工作：当Qdrant无法访问时，检索会回退到本地存储。

## 制作组合

对于与开发一起运行的隔离生产快照，请使用`docker-compose.prod.yml`。

| 细节           | 价值                                                                    |
| -------------- | ----------------------------------------------------------------------- |
| 文件           | `docker-compose.prod.yml`                                               |
| 默认仪表板端口 | `PROD_DASHBOARD_PORT=20130` （映射到内部`${DASHBOARD_PORT:-20128}`）    |
| 默认API端口    | `PROD_API_PORT=20131`                                                   |
| 图像           | `omniroute:prod` （从`runner-cli`目标构建）                             |
| Redis容器      | `omniroute-redis-prod` （`redis:8.8.6`，专用`redis-prod-data`卷）       |
| 数据量         | `omniroute-prod-data` （已命名，在重建过程中持续存在）                  |
| 健康检查       | `node healthcheck.mjs` + `redis-cli ping`， `depends_on`受Redis健康控制 |

使用方法：

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

产品堆栈与开发组合并行运行（不同的容器名称、端口和卷），因此您可以在生产保持正常运行的同时在本地继续迭代。

## Dockerfile 阶段

该存储库附带了一个多阶段 Dockerfile (`Dockerfile`)。暴露了四个阶段；为您的用例选择正确的`target`。

| 阶段          | 基础镜像              | 目的                                                                                                                                                                                                                        |
| ------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | 安装 deps (`npm ci --legacy-peer-deps`) 并运行`npm run build` （默认为Turbopack —请参阅下面的构建时资源）                                                                                                                   |
| `runner-base` | `node:26-trixie-slim` | 具有Next.js独立输出的生产运行时。**没有捆绑提供者CLIs。**                                                                                                                                                                   |
| `runner-cli`  | `runner-base`         | 添加`git`、 `docker.io`、 `docker-compose`和全局CLIs： `@openai/codex`、 `@anthropic-ai/claude-code`、 `droid`、 `openclaw`。**选择此选项用于代理工作流程。**                                                               |
| `runner-web`  | `runner-base`         | 为 Web 会话提供程序添加Playwright + Chromium 浏览器 (`--with-deps`)： `gemini-web`、 `claude-web`、 `claude-turnstile`。**当您使用这些提供者时选择此项**—如果没有它，纯图像在请求时会失败（请参阅发布通道下的`-web`注释）。 |

手动构建特定目标：

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### 强化 (DHI) 变体

`Dockerfile.hardened`是仅用于代理部署的选择加入映像。它将OmniRoute应用程序从`runner-base`映像复制到摘要固定的Docker强化映像 (DHI) 节点运行时并作为UID/GID `1000:1000`运行。该变体尚未发布标签。登录`dhi.io`后在本地构建。

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

运行时不带 shell、npm、libsecret 或捆绑的提供程序CLIs。启动这些CLIs、通过 npm 安装嵌入式服务、通过 libsecret 读取Linux钥匙串或通过`sh`运行命令的功能不可用。从主机重建并重新部署以更新映像。仪表板无法就地更新它。该映像会跳过`check-permissions.sh`，因此它不会警告不可写的数据卷或应用运行时基本路径更改。

### 构建时资源

三个构建参数控制`builder`阶段的成本。它们只是构建时的— `OMNIROUTE_MEMORY_MB` （如下）是一个单独的运行时旋钮。

| 构建参数                    | 默认   | 影响                                                                  |
| --------------------------- | ------ | --------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0`使用 webpack 构建：峰值内存较低，速度较慢。 `1`选择加入Turbopack。 |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | 生成的`next build`的 V8 堆上限 (`--max-old-space-size`)。             |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | 饲料`CIRCLE_NODE_TOTAL`;接下来导出`workers = N - 1`用于页面数据收集。 |

`OMNIROUTE_BUILD_WORKERS`是向大型构建者筹集资金的人，也是在受限构建死亡时怀疑的人**后**`✓ Compiled successfully`.每个页面数据工作者都是它自己的进程，父`next build`本身也是如此；实时VPS复制（问题#7518）在~ 4.5 GB处测量每个进程的峰值RSS与`NODE_OPTIONS`堆标志无关（Turbopack在 V8 堆外的native/Rust内存中编译）。 `2`的默认值（→ 1 个工作线程，总共 2 个进程）的大小适合发布管道使用的 16 个GB / 4 vCPU GitHub 托管的运行程序。在`8` （→ 7 工作人员），运行程序内存不足，buildkit 失败了`ResourceExhausted: ... cannot allocate memory`的步骤；一旦直接测量而不是推断每个进程的RSS `3` （→ 2工人）仍然不适合。 `tests/unit/docker-build-memory-budget.test.ts`根据测量的数字进行算术，如果任一旋钮超出了转轮，则算术失败。

Turbopack在本地 Rust 内存中进行编译**外部**V8堆，所以`OMNIROUTE_BUILD_MEMORY_MB`不绑定它。在具有内存上限的主机上，构建由OOM杀手进行SIGKILLed，根本没有错误文本—它只是停止在`Creating an optimized production build`中，读起来像是挂起而不是内存不足。这就是为什么`Dockerfile`默认为 webpack (`OMNIROUTE_USE_TURBOPACK=0`)，与`npm run dev` / `npm run build`不同，其中Turbopack是代码默认值：没有构建参数的裸`docker build .` （Railway 和其他一键式主机运行的内容）不得在内存上限的构建器上悄无声息地死亡。发布的图像已在`docker-publish.yml`中显式通过`OMNIROUTE_USE_TURBOPACK=0`。在具有大量RAM的构建器上，选择Turbopack以获得更快的构建：

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker`已启用，因此`next build`运行父级**和**一个工作进程，每个进程分别尊重`OMNIROUTE_BUILD_MEMORY_MB`。将容器上限的大小设置为大约两倍于该值，而不是一次。

在这棵树上测量（`--target runner-base`， `OMNIROUTE_BUILD_MEMORY_MB=6144`）：

| 捆绑器    | 集装箱顶棚     | 结果                      |
| --------- | -------------- | ------------------------- |
| Turbopack | 8 GiB / 16 GiB | 两者都被 OOM 杀死，默默地 |
| 网络包    | 8 GiB          | 建筑工人SIGKILLed         |
| 网络包    | 12 GiB         | 成功，最高达到 11.1 GiB   |

### 运行时默认值

`runner-base`导出的默认值： `PORT=20128`、 `HOSTNAME=0.0.0.0`、 `OMNIROUTE_MEMORY_MB=1024`、 `NODE_OPTIONS=--max-old-space-size=1024`、 `DATA_DIR=/app/data`、 `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`。

Docker中的内存行为：

- 该图像设置`OMNIROUTE_MEMORY_MB=1024`并从中导出`NODE_OPTIONS=--max-old-space-size=1024`。
- 实际的服务器进程由独立启动器启动，它读取`OMNIROUTE_MEMORY_MB`并附加`--max-old-space-size=<OMNIROUTE_MEMORY_MB>`。
- 节点使用最后重复的`--max-old-space-size`值，因此设置`OMNIROUTE_MEMORY_MB`控制有效的Docker堆限制。
- 因为图像总是设置它，所以启动器自己的 RAM 校准后备在Docker下永远不会应用。针对工作负载明确提高它（下表）。 `2048`对于编码代理`/v1/responses`来说仍然太小。

<a id="runtime-ram-for-coding-agents"></a>

### 编码代理的运行时RAM

1 GiB Docker默认是dashboard/light-chat底板，而不是生产尺寸。长`POST /v1/responses`主体（数百条消息、数十种工具）在压缩期间保留多个内存中图。两个重叠的~ 3 MiB / ~ 750k 令牌请求已中止 V8** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) 并还击中了 16 GiB cgroup OOM。参见[#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849)。

尺寸**堆上方的 cgroup `--memory`** —本机缓冲区、 SQLite和压缩中间体位于 V8 之外。

| 工作量                          | `OMNIROUTE_MEMORY_MB` | 容器/cgroup      | 笔记                                                           |
| ------------------------------- | --------------------- | ---------------- | -------------------------------------------------------------- |
| 仪表板，一键聊天                | `1024` （图片默认）   | ≥2 GiB           |                                                                |
| 一种编码剂（Claude/Codex/Grok） | `8192`                | ≥10 GiB          | 典型的单会话`/v1/responses`                                    |
| 两个并发长`/v1/responses`       | `10240`–`12288`       | ≥12–16 GiB       | 测量到 V8 在~ 12 GiB堆处中止                                   |
| 三个+并发长上下文               | 不要在一个进程上      | 序列化 / 更多RAM | 默认重量级入场次数为机上 1 次；在没有RAM下提升它会重新引入中止 |

~ `omniroute serve` RAM `[512, 4096]` `OMNIROUTE_MEMORY_MB`**未设置**。 Docker始终设置`1024`，因此校准永远不会在官方映像中运行。

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## 关键环境变量

除了 [ENVIRONMENT.md](../reference/ENVIRONMENT.md) 中记录的默认值外，在 Docker 下运行时，以下变量最为重要：

| 变量                          | 用途                                                                                                                                                                                                          | 默认值                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket 桥接器的共享密钥。**生产环境中必需**——请将其设置为高强度随机字符串。                                                                                                                                | 未设置（必须提供）     |
| `REDIS_URL`                   | 限流器/缓存后端的连接字符串                                                                                                                                                                                   | `redis://redis:6379`   |
| `REDIS_PORT`                  | 内置 Redis 容器的主机端口                                                                                                                                                                                     | `6379`                 |
| `REDIS_BIND_HOST`             | 发布内置 Redis 端口的主机接口（除非添加 AUTH，否则应使用环回接口）                                                                                                                                            | `127.0.0.1`            |
| `AUTO_UPDATE_HOST_REPO_DIR`   | 挂载到 `cli` 配置文件中 `/workspace/omniroute` 的主机路径，用于自更新工作流                                                                                                                                   | `.`（当前目录）        |
| `OMNIROUTE_MEMORY_MB`         | Docker 独立服务器的运行时 Node 堆内存上限；覆盖上述镜像默认值。编码代理：`8192`+（参见[运行时 RAM](#runtime-ram-for-coding-agents)）。                                                                        | `1024`                 |
| `DASHBOARD_PORT` / `API_PORT` | 覆盖仪表板（20128）和 API（20129）的暴露端口                                                                                                                                                                  | `20128` / `20129`      |
| `APP_BIND_HOST`               | docker-compose 将仪表板/API/实时 WS 端口发布到的主机接口。当 `REQUIRE_API_KEY=false`（默认值）时，`0.0.0.0` 会将匿名 `/v1` 代理暴露给局域网——只有在 `REQUIRE_API_KEY=true` 或前置反向代理时才应扩大绑定范围。 | `127.0.0.1`            |
| `CLIPROXY_BIND_HOST`          | docker-compose 将 `cliproxyapi` 边车服务发布到的主机接口——其数据卷中保存着提供者凭据。                                                                                                                        | `127.0.0.1`            |
| `OMNIROUTE_PLUGINS_DIR`       | 运行时插件扫描器读取插件并安装插件的目录。绑定挂载插件时请设置此变量：默认值取决于 `HOME`，而镜像不一定会导出该变量。                                                                                         | `~/.omniroute/plugins` |
| `OMNIROUTE_BASE_PATH`         | 应用发布在反向代理后方时使用的 URL 子路径（例如 `/omniroute`）                                                                                                                                                | _（空 = 根路径）_      |
| `NEXT_PUBLIC_BASE_URL`        | 包含子路径的公共浏览器源地址（例如 `https://host/omniroute`）                                                                                                                                                 | 未设置                 |
| `PROD_DASHBOARD_PORT`         | `docker-compose.prod.yml` 的主机端仪表板端口                                                                                                                                                                  | `20130`                |
| `CLIPROXYAPI_PORT`            | `cliproxyapi` 边车服务的主机端口                                                                                                                                                                              | `8317`                 |

## 子路径上的反向代理（Traefik / nginx）

Next.js `basePath`被编译到独立包中。 OmniRoute将烘焙值记录在应用程序根目录的哨兵文件中（在`npm run build`期间写入；由`scripts/docker/ensure-docker-base-path.mjs`读取），并在容器启动时将其与`OMNIROUTE_BASE_PATH`进行比较。当它们不同并且为域根构建映像时，入口点会重写独立清单、嵌入的`basePath`/`assetPrefix`文字（Next 16 仅从`assetPrefix`渲染SSR资产URLs —修补程序将子路径镜像到其中）、烘焙的`/_next/static`资产URLs （客户端引用清单、媒体导入、预渲染错误页面）以及`node dev/run-standalone.mjs`运行之前的客户端`process.env` shim。

### 撰写构建（推荐）

在`.env`中设置两个变量，然后重建以使图像和运行时一致：

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml`将`OMNIROUTE_BASE_PATH`作为Docker构建参数和运行时环境变量转发。

### 预构建根镜像+运行时子路径

已发布的`cheaperinference/omniroute:*`映像是为域根构建的。您仍然可以在运行时设置`OMNIROUTE_BASE_PATH` ；容器在启动时修补一次包。将其与匹配的公共来源配对：

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

配置反向代理转发**满的**外部路径（不要去掉前缀）。 Traefik 应该将`PathPrefix(`/omniroute `)`路由到没有`StripPrefix`容器，因此Next.js接收`/omniroute/...`并从`/omniroute/_next/...`提供资产。

Docker healthcheck 探测以活动`OMNIROUTE_BASE_PATH`为前缀的轻量级`/healthz`生命周期端点。 `/api/monitoring/health`仍然可用于human/dashboard诊断；要将容器HEALTHCHECK指向它（例如为了深度健康强制执行），请设置`OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`。这条路径是一条**深的**如果您选择重新加入，请检查（DB +监控摘要） —是否适合Docker的不常见`HEALTHCHECK` ，但是**不是**对于 Kubernetes `livenessProbe`间隔。

对于协调器（Kubernetes、Nomad 等）：

| 探测      | 更喜欢                                                   | 避免                               |
| --------- | -------------------------------------------------------- | ---------------------------------- |
| 活力      | 主端口上的HTTP `GET /livez`或TCP （`PORT`，默认`20128`） | `/api/monitoring/health`作为活跃度 |
| 准备状态  | HTTP `GET /healthz`                                      | 严格的超时将事件循环繁忙视为已死   |
| 深/黑匣子 | `/api/monitoring/health`                                 | —                                  |

`/healthz`报告流程生命周期（`ok` / `starting` / `stopping`）。 `/livez`仅是进程活动的（每当处理程序可以运行时为 200；它不等待准备就绪）。两者仍然在与请求处理相同的 Node 事件循环上运行，因此 CPU 密集的目录或压缩工作可能会延迟它们— busy ≠ dead。如果HTTP探测超时，则首选TCP liveness。完整探针指导：[监控指南— Kubernetes 探针建议](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations)。

## Docker使用 Caddy 撰写（HTTPS自动 TLS）

使用 Caddy 的自动SSL配置可以安全地公开OmniRoute。确保您域的DNS A 记录指向您服务器的IP。

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    container_name: omniroute
    restart: unless-stopped
    volumes:
      - omniroute-data:/app/data
    environment:
      - PORT=20128
      # Browser-facing origin for OAuth callbacks, dashboard links, and generated public URLs.
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # Internal server-to-server URL for scheduled jobs / self-fetches.
      - BASE_URL=http://omniroute:20128
      - AUTH_COOKIE_SECURE=true

  caddy:
    image: caddy:latest
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from https://your-domain.com --to http://omniroute:20128

volumes:
  omniroute-data:
```

Caddy 为上游容器设置标准转发标头。 OmniRoute使用`NEXT_PUBLIC_BASE_URL`作为OAuth回调和生成公共链接的规范公共来源；经过身份验证的仪表板写入使用同源请求以及会话绑定的CSRF保护。仅在您有意希望OmniRoute从受信任的转发标头而不是显式配置中派生公共源的高级部署中启用`OMNIROUTE_TRUST_PROXY`。

## Cloudflare快速隧道

对Docker部署的仪表板支持包括一键式**Cloudflare快速隧道**在`Dashboard → Endpoints`上。第一个启用仅在需要时下载`cloudflared` ，启动到当前`/v1`端点的临时隧道，并在正常的公共URL正下方显示生成的`https://*.trycloudflare.com/v1` URL 。

端点隧道面板（Cloudflare、 Tailscale 、 ngrok ）可以在`Settings → Appearance`中显示或隐藏，而无需更改活动隧道状态。

### 隧道注释

- 快速隧道URLs是临时的，每次重新启动后都会发生变化。
- OmniRoute或容器重新启动后，快速隧道不会自动恢复。需要时从仪表板重新启用它们。
- 托管安装当前支持`x64` / `arm64`上的Linux、 macOS和Windows 。
- 托管快速隧道默认采用HTTP/2传输，以避免在受限容器环境中出现嘈杂的QUIC UDP缓冲区警告。如果您想要不同的传输，请设置`CLOUDFLARED_PROTOCOL=quic`或`auto` 。
- Docker镜像捆绑系统CA根并将它们传递给托管`cloudflared`，这可以避免当隧道在容器内引导时TLS信任失败。
- 如果您希望OmniRoute使用现有的二进制文件而不是下载二进制文件，请设置`CLOUDFLARED_BIN=/absolute/path/to/cloudflared` 。

## 图片标签

| 图像                         | 标签     | 尺寸         | 描述                                         |
| ---------------------------- | -------- | ------------ | -------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB压缩 | 最高**发表**稳定的SemVer （不是 git `main`） |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB压缩 | 为GitOps固定此类标签                         |

相同的图像发布到三个存储库，具有相同的每个架构摘要： `cheaperinference/omniroute` （Docker Hub，廉价推理组织，从 3.8.53 开始）、 `ghcr.io/cheaper-inference/omniroute`和旧版`diegosouzapw/omniroute`，它保留其拉取历史记录并仍然接收每个版本。现有的`diegosouzapw/omniroute`部署不断更新；切换图像名称是可选的。下面的`:next` / `:next-web`预发布通道仅发布到`diegosouzapw/omniroute`和GHCR 。

多平台清单： `linux/amd64` + `linux/arm64`本机（Apple Silicon、 AWS Graviton、Raspberry Pi）。 Docker自动选择匹配的架构；如果需要在ARM主机上强制进行AMD64模拟，请传递`--platform linux/amd64` 。

<a id="release-channels"></a>

### 发布渠道

OmniRoute为稳定版本、主动版本分支测试和开发构建发布单独的Docker通道。

| 渠道                            | 来源                     | 可变性         | 推荐用途                                                                                |
| ------------------------------- | ------------------------ | -------------- | --------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned发布     | 不可变的       | 固定确切版本的生产部署                                                                  |
| `:latest` / `:latest-web`       | 最高**发表**稳定的SemVer | 可变稳定指针   | 遵循稳定版本**后**SemVer发布作业—执行的操作**不是**跟踪`main`或未发布的`release/v*`提交 |
| `:next` / `:next-web`           | 当前默认`release/v*`分支 | 可变预发布指针 | 测试已登陆活动版本分支但尚未进入稳定版本的修复程序                                      |
| `:main` / `:main-web`           | `main`分行               | 可变开发指针   | 仅开发和集成测试                                                                        |

#### 网络会话提供者： `-web`图像

上面的每个通道都兼作`-web`标签（`:latest-web`、 `:<version>-web`、 `:next-web`、 `:main-web`），从`runner-web`阶段—相同的图像加上Playwright和 Chromium 浏览器构建。简单的图像船**没有**铬; `gemini-web`、 `claude-web`和`claude-turnstile`需要它。

失败是延迟的，而不是启动时间：这些提供者列出了他们的模型并在仪表板中显示为已连接，并且只有第一个请求失败并显示

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

如果您使用这些提供者，请拉取您已经在—上的频道的`-web`标签，没有其他变化。在npm/CLI安装（无Docker映像）上，等效的缺失部分是浏览器二进制文件：在主机上运行`npx playwright install chromium` 。

#### 使用预发布通道

`next`通道会在每次推送到当前默认`release/v*`分支时重建，并针对AMD64和ARM64发布。较旧的维护分支无法覆盖它。该通道为在下一个稳定标签被删除之前已合并到活动发布分支中的修复程序提供了可拉取的图像。

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

对于Docker Compose，覆盖所选配置文件使用的镜像标签，然后拉取并重新创建服务：

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### 安全与回滚

`next`是一个浮动预发布通道。它可能会在任何推送到活动发布分支时发生变化，并且是**不支持生产用途**。在评估特定构建时固定图像摘要：

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

测试前，请备份OmniRoute数据卷或绑定挂载的数据目录。要回滚，请恢复以前使用的稳定版本或摘要并重新创建容器：

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

发布分支构建永远无法移动`latest`；只有符合条件的稳定语义版本才能提升稳定指针。 `next`镜像保留发布镜像检查并阻止关键漏洞门。

**`latest`不是 git 的货币保证。** `main`或活动`release/v*`分支上的合并修复是**不是**在`:latest`中，直到发布稳定的SemVer映像，并且发布作业会提升`:latest` （与SemVer相同的摘要）。如果`latest`看起来冻结，而GitHub已经显示修复，请拉`:next`来测试发布分支或等待SemVer标签。

| 你想要                                       | 使用                        |
| -------------------------------------------- | --------------------------- |
| GitOps / 生产不能漂移                        | Pin `:X.Y.Z` （或图像摘要） |
| 关注已发布的稳定版本并接受每个版本的重新创建 | `:latest`                   |
| 测试未发布的`release/v*`提交                 | `:next` （非生产）          |
| 测试`main`                                   | `:main` （非生产）          |

## Docker 中的仪表板更新

已发布镜像的容器无法替换自身。当 OmniRoute 检测到自己运行在容器内时（没有 `.git` 检出，也不是 npm 安装），主页仪表板的更新横幅会显示需要在主机上运行的命令，而不是 npm/git 操作说明，并提供复制按钮：

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

服务名称来自 `AUTO_UPDATE_SERVICE`（默认为 `omniroute`，即 `docker-compose.selfhost.yml` 中的服务）。`pull` 只会更新浮动标签（`latest`、`next`）；如果使用固定的 `:X.Y.Z` 标签，请先编辑该标签。

### 使用主机触发文件进行一键更新

要在不挂载 `/var/run/docker.sock` 的情况下保持 **立即更新** 功能可用（挂载该文件会赋予容器主机上的 root 权限——请参阅上面的 `cli` 配置文件警告），请在 OmniRoute 服务上设置 `DOCKER_UPDATE_TRIGGER_FILE`，并在主机上运行监视程序：

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

该路径必须位于 `DATA_DIR` 内（相对路径值会基于该目录解析）；其他任何路径都会被拒绝。随后，**立即更新** 会将 `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` 写入该文件，返回 `202`，仪表板会轮询 `/api/system/version`，直到新版本上线后重新加载。在此模式下，OmniRoute 绝不会运行 shell 或 Docker 命令。与所有更新操作一样，该请求仅接受来自环回地址/LAN 客户端的访问。

绑定挂载的数据目录为主机提供了一个稳定的监视路径。`systemd` 单元示例（请将 `/srv/omniroute` 调整为包含 compose 文件和 `data/` 的目录）：

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=监视 OmniRoute 仪表板更新请求

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=拉取并重新创建 OmniRoute 容器

[Service]
Type=oneshot
WorkingDirectory=/srv/omniroute
ExecStartPre=/usr/bin/rm -f /srv/omniroute/data/update/docker-update.request
ExecStart=/bin/sh -c 'docker compose pull omniroute || (sleep 15 && docker compose pull omniroute)'
ExecStart=/usr/bin/docker compose up -d --force-recreate omniroute
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now omniroute-update.path
```

该服务会在拉取之前删除请求文件，因此运行失败时不会进入循环。如果未设置 `DOCKER_UPDATE_TRIGGER_FILE`，仪表板将继续采用手动命令流程。

## 可用性：默认SQLite是单副本

库存Docker / Kubernetes OmniRoute是**一个 Node 进程+一个SQLite writer** 。高可用性是**不支持**在该拓扑上。

| 约束                       | 结果                                                                                                                                                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 单个副本                   | 做**不是**通过将副本指向一个SQLite文件来扩展库存部署。 SQLite序列化写入，但OmniRoute的进程本地限制和缓存不协调，并且恢复数据库可能会让另一个进程写入旧文件。在NFS或CIFS等网络卷上，文件仍然可能已损坏。              |
| 重新创建/重新启动          | **全面停电**进行中的SSE、仪表板会话和内存状态。每个连接的客户端都会掉线。空端点窗口期间的新请求获得反向代理**`502 Bad Gateway: Unknown error`** ，而不是OmniRoute JSON —客户端无法将此与提供者故障 (#11015) 区分开。 |
| 与`/healthz`相同的事件循环 | 繁忙的目录或压缩标记可能会延迟探测。在 Kubernetes 中，短暂的活动超时可能会导致 kubelet 重新启动**仅有的**复制品。                                                                                                    |

**探针矩阵**（另请参阅[Kubernetes 探针建议](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations)）：

| 探测      | 目标                                               | 请勿使用                         |
| --------- | -------------------------------------------------- | -------------------------------- |
| 活力      | TCP on `PORT` （默认`20128`），或软HTTP `/healthz` | `/api/monitoring/health`         |
| 准备状态  | HTTP `GET /healthz`                                | 严格的超时将事件循环繁忙视为已死 |
| 深渊/人类 | `/api/monitoring/health`                           | 自动化 kubelet 活跃度            |

**升级：**预计每个会话都会下降。如果可以的话，流失客户；默认SQLite没有滚动更新。 Docker重新启动策略重新启动退出的容器。报告`HEALTHCHECK` `unhealthy`本身不会重新启动正在运行的容器。

`deploy/kubernetes/`和`deploy/helm/omniroute/` —中的现成清单和 Helm 图表请参阅[Kubernetes 部署指南](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)。

Kubernetes 片段**单一副本**（需要重新创建；不要针对一个SQLite文件引发`replicas` ）：

```yaml
spec:
  replicas: 1
  strategy:
    type: Recreate
  template:
    spec:
      terminationGracePeriodSeconds: 90
      containers:
        - name: omniroute
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "15"]
          readinessProbe:
            httpGet:
              path: /healthz
              port: 20128
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 20128
            periodSeconds: 20
```

`preStop` sleep 让 kube 在SIGTERM之前删除服务端点，所以**新的**交通停止撞击垂死的进程。飞行中的`/v1/responses` SSE通过重量级准入租约 (#11015) 耗尽至`SHUTDOWN_TIMEOUT_MS` （默认 30 秒）。仍然到达进程的新请求会得到`503` + `Retry-After: 5`。在更换就绪之前重新创建空端点间隙仍然是硬中断—，即SQLite拓扑，而不是探针配置错误。

外部Postgres / 多写入者HA是**不是**记录的库存路径。如果您需要HA，请保留单个副本或运行项目已单独测试和记录的拓扑。 Postgres/MySQL工作位于[#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)中。在那之前，唯一受支持的繁殖方式**大的**`/v1/responses`容量是N个独立进程（下一节），而不是一个卷上的`replicas > 1`。

## 横向扩展：N个独立进程

### Codex币轮换所有权

一个Codex帐户的副本不得独立消耗其一次性刷新令牌。在仅使用同步凭证的实例上，设置`OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` （别名`cx`）。在单个轮换所有者上保留其未设置状态。每个进程仍然需要自己的`DATA_DIR`；此选项既不共享SQLite ，也不提供令牌同步或分布式锁。

当需要刷新时，被动实例会重新读取连接，并仅采用不同的、未过期的访问令牌。否则，刷新将被禁用，而不会过期或停用连接或计算刷新中断器故障。真正的上游身份验证失败仍然使用正常的失败计数、指数冷却和正常的客户端错误；帐户停用仍然是永久性的。在访问令牌过期之前同步所有者的轮换令牌（默认主动刷新提前时间为五分钟），或重新导入Codex身份验证文件。被动导入存储提供的令牌，而不在令牌端点验证它们。手动dashboard/API刷新返回`409 refresh_disabled`；新的OAuth登录没有变化。请参阅[环境参考](../reference/ENVIRONMENT.md#passive-codex-token-refresh)。

一个节点进程是**一堆V8** 。两个重叠的~ 3 MiB / ~ 750k 令牌编码代理`POST /v1/responses` (RTK + Caveman) 在~ 12 Gi (`FATAL ERROR: Reached heap limit`) 处中止该堆，并且可以OOM一个 16 Gi cgroup。参见[#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) 。该测量是**内存预算**警告，不是两个并发长`/v1/responses`的乘积硬最大值。重量级聊天准入由自动导出的摄取字节预算（`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`、 `src/shared/middleware/admissionBudget.ts`）控制，该预算的大小来自相同的V8/cgroup上限—在已经调整大小的进程上向上覆盖它（或设置旧的`OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT`请求计数上限）会重新引入中止。小型聊天， `/healthz`、 `/v1/models`和MCP是**不是**在那顶帽子里。

### 1.单进程：两个以上的长`/v1/responses`

一个**健康**进程（堆低于`OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`，默认`0.75`）**可能**当进程范围内的飞行字节预算 (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) 仍有空间时，运行两个以上的并发长`POST /v1/responses` 。 `OMNIROUTE_CHAT_LARGE_BODY_BYTES` （默认 256 KiB）或以上的主体采用与结构重请求相同的重量级租约，并使用相同的[#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom`转义（`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`）。数十个并发长SSE客户端（运营商通常需要40-50个）是一个**内存预算**问题—大小堆+ primary/headroom插槽+ `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` —不是硬性“最大 2”乘积限制。受压堆仍然会因可重试的`503`而脱落，因此#7849不会返回。

到**乘法堆**（独立V8老空间）**今天**：

| 做                                                                                         | 不要                                     |
| ------------------------------------------------------------------------------------------ | ---------------------------------------- |
| 跑步**containers/pods** ，每个都有其**自己的**`DATA_DIR` / 体积                            | 针对一个SQLite文件设置`replicas > 1`     |
| 从堆/飞行字节预算中调整飞行中+健康净空的大小； 1–2 是保守的#7849默认值，而不是硬乘积最大值 | 给一个进程8个× RAM和一个无限制的计数上限 |
| 可选： `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL`用于**共享配额计数器**          | 将Redis视为共享SQLite —它不是            |
| 将提供程序机密复制到每个实例中（或接受分区仪表板）                                         | 预计跨实例有一个仪表板/一个呼叫日志      |
| 前端带有任何负载均衡器；通过API密钥或会话粘性就足够了                                      | 需要特定于供应商的尺寸感知中间件         |

会话到帐户的关联性也可以通过Redis共享：在每个进程上设置`OMNIROUTE_SESSION_AFFINITY_STORE=redis`和`REDIS_URL` ，具有相同的`REDIS_KEY_PREFIX`和正的`sessionAffinityTtlMs`设置。引脚将散列使用帐户身份解析为每个进程的合格本地连接，因此具有匹配身份元数据的OAuth帐户不需要具有匹配的连接IDs。在 pin 解析和保护驱逐方面，已知账户身份优先于相互矛盾的本地IDs ；没有身份的记录（或没有身份的驱逐呼叫者）保留传统的ID守卫。没有稳定使用身份的账户仍然需要匹配IDs。 Redis错误或超过 100 毫秒的调用会回退到本地SQLite。每个Redis关联存储将未完成的操作限制为 8 个，在满时立即绕过Redis ，并且仅在底层工作解决时而不是在调用者截止日期时释放插槽。在Redis中断期间，不存在共享事实：每个实例都会回退到其自己的本地亲和性，每个实例的会话可能会重新固定一次，并且实例可能会出现分歧。当粘性恢复时，通过Redis重新收敛。超时限制等待，而不是发送EVAL，可能会在回退后落地。路由写入比较路由决策观察到的确切值，而不是新的突变时读取；观察到的未命中或SQLite回退观察将与缺失的Redis键进行比较。过时的引脚在一个CAS中被替换，因此较晚的命令无法替换或删除较新的不同引脚。 Redis读取以原子方式返回值和剩余服务器TTL；正PTTL （或无过期）决定活性，而不是作者的JSON时间戳或读者的时钟。本地快照将剩余的TTL映射到本地截止日期；现有的JSON键仍然可读，并且为CAS保留其原始字节。 Redis是唯一的真相来源，同时它的答案。已确认的共享更新插入、触摸和删除会删除本地条目，而不会安装或刷新它。 Redis路径上的SQLite仅保存此实例自己的来自Redis错误、超时或准入饱和的后备决策，与以前一样受 TTL 限制。稍后中断时丢失的本地 pin 会导致一次新选择（一次提示缓存未命中），而不是错误或被逐出的帐户。被拒绝的更新插入以原子方式返回共享获胜者及其剩余的TTL ：普通选择重新检查映射的本地截止日期并使用仍然有效的合格获胜者，触摸该帐户的使用情况并记录，而无需其他共享写入。如果不可用，选择将保留本地候选，保持共享引脚不变并发出一条调试消息。拒绝CAS不写SQLite； Redis错误、超时或准入饱和将应用现有的本地操作。如果发送的突变的回复在超时后到达（接受、拒绝或错误），则同步精确序列化值比较和删除仅删除字节相同的超时后备行。比较和删除之间没有等待；保留较新的中断写入。即使Redis关闭，受保护的驱逐也会删除失败帐户自己的本地 pin，并在确认共享驱逐后再次清除它。待处理的早期共享回复无法恢复已逐出的本地 pin，因为共享成功永远不会写入SQLite。稍后的中断回退可以重新固定帐户；后来接受的共享写入仅存在于Redis中。 Redis未命中不咨询本地后备状态。当驱动器关闭时，新选择的引脚保留传统的四场SQLite JSON形状；只有Redis路由添加散列帐户身份。预取的引脚在其到期边界时重新检查。 Redis非租赁选择重新读取存储，但同步租赁规划仍然可以使用在预取和规划之间逐出的引脚（可接受的尽力而为窗口）。租约提交无法在持久声明后切换帐户：在拒绝更新插入时，它仅保留该请求的已声明候选者，而使共享获胜者保持不变，因此跨实例的协议受到该路径的限制。表的其余部分仍然适用：这不共享组合会话粘性、本机Codex转引脚、帐户信号量、锁定、支出限制、配置或呼叫日志。

硬件：每个实例并发长`/v1/responses`是**内存预算**问题（堆+ inflight-byte / #10110）。 `N`独立`DATA_DIR`仍然会乘法堆：主机RAM必须覆盖`N × cgroup`，而不是“一个 16 Gi pod，其中 N = 8”。切勿在一个SQLite文件上`replicas > 1` 。

撰写草图（两个堆，两个卷—不是`deploy.replicas: 2`）：

```yaml
services:
  omniroute-a:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-a-data:/app/data]
    ports: ["20128:20128"]
  omniroute-b:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-b-data:/app/data]
    ports: ["20138:20128"]
volumes:
  omniroute-a-data:
  omniroute-b-data:
```

进程内密度（ HTTP隔离压缩）为[#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) 。 [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)是共享持久状态上的一个逻辑集群。

## Docker内的Gemini区域错误

Google AI Studio / Gemini API可以使用FAILED_PRECONDITION和`User location is not supported for the API use.`返回HTTP 400 主机上的成功请求并不能证明容器使用相同的出站路由。 DNS排序、 IPv4/IPv6连接、 VPN路由和配置的代理可能有所不同。查看[Google支持的区域](https://ai.google.dev/gemini-api/docs/available-regions)以及实际连接路由；仅此错误并不能识别出错误的API密钥。

### 首选连接特定的代理

对受影响的Gemini连接使用OmniRoute的[每连接代理配置](../ops/PROXY_GUIDE.md#4-level-proxy-system)，然后重复**测试连接**以及同型号的小要求。这使路由更改的范围保持在该连接范围内。验证代理是否可以从容器访问，并且连接确实选择了它。更改路线并不能保证上游区域的资格。

### 比较主机和容器网络

比较认证结果时，保持密钥、模型和请求相同；切勿将凭据、代理密码或完整授权标头粘贴到问题中。首先在主机和容器内使用相同的命令检查OS解析器提供的地址系列：

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

将`omniroute`替换为您运行的服务（例如`omniroute-web`）。这些命令打印没有凭据或IP地址的地址族。返回的`6`仅显示IPv6 DNS结果：它确实**不是**证明可用的IPv6路由或API访问。在安装了`curl`情况下，比较两个环境中的`curl -4 -I https://generativelanguage.googleapis.com`和`curl -6 -I https://generativelanguage.googleapis.com` 。 HTTP响应证明该探测的连接性，即使它是未经身份验证的错误；只有经过身份验证的模型请求才能测试Gemini资格。

### 主机级替代方案：工作IPv6和解析器策略

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762)的记者通过启用容器IPv6并更改 glibc 地址选择来恢复其环境中的访问。将其视为特定于环境的替代方案。在调整解析器首选项之前确认工作主机IPv6、容器egress/routing和防火墙规则。私有ULA地址本身不会建立公共IPv6连接。

对于已经附加到 Compose 默认网络的服务，此片段在该网络上启用IPv6 ；保留其余的服务、端口、卷和配置：

```yaml
networks:
  default:
    enable_ipv6: true
```

对于命名网络，在服务实际加入的网络上启用它。 Docker可以分配ULA子网；仅当您的网络需要时才选择显式的、不重叠的子网。请参阅[Docker IPv6网络](https://docs.docker.com/engine/daemon/ipv6/)和[Compose 网络选项](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6)。

上一个**基于 glibc 的图像**， `/etc/gai.conf`可以改变地址选择。当前存储库 Dockerfile 使用 Debian；基于 musl 的自定义图像不共享此机制。报告的调整将ULA标签从`label fc00::/7 6`更改为`label fc00::/7 1`。从映像的完整策略表开始并保留其其他条目：添加`label`或`precedence`条目会替换默认表，因此仅包含更改行的文件是不够的。 [glibc 配置参考](https://github.com/bminor/glibc/blob/master/posix/gai.conf)记录了这些语义。在`/etc/gai.conf`上以只读方式绑定挂载已审阅的文件，并重新创建服务以应用它。

这会更改OS地址选择**该容器中的所有出站流量**。它并不强制每个应用程序选择IPv6：节点的DNS顺序和连接选择也很重要。特别是， `--dns-result-order=ipv4first`更喜欢IPv4 ，并且不是IPv4-only失败的补救措施。请参阅[节点DNS排序](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder)。

在任何主机级别更改后重新测试Gemini和您的其他提供者。要回滚，请删除自定义`gai.conf`挂载，恢复以前的网络配置并在维护时段内重新创建受影响的service/network 。重新创建网络可能会中断连接到该网络的其他容器；不要删除持久数据卷。

## 重要说明

- **SQLite WAL 模式：** 应允许 `docker stop` 完成，以便 OmniRoute 将最新更改检查点写回 `storage.sqlite`。随附的 Compose 文件已将停止宽限期设置为 40 秒。如果直接运行镜像，请保留 `--stop-timeout 40`。
- **`DISABLE_SQLITE_AUTO_BACKUP`：** 如果日常备份/写入前备份由外部管理，请将其设置为 `true`。现有数据库迁移仍需要其自身的持久安全快照和大规模迁移防护机制。
- **数据持久化：** 始终将卷挂载到 `/app/data`，以便在容器重启后保留数据库、密钥和配置。
- **端口配置：** 覆盖 `PORT` 环境变量可更改默认端口 `20128`。

## 另请参阅

- [VM 部署指南](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare 配置
- [Fly.io 部署指南](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — 部署到 Fly.io
- [环境配置](../reference/ENVIRONMENT.md) — 完整的 `.env` 参考文档
