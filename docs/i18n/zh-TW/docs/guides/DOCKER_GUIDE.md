# 🐳 Docker Guide — OmniRoute (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md)

---

> 完整的 Docker 部署參考。如需快速開始，請參閱 [README 的 Docker 章節](../README.md#-docker)。

## 目錄

- [快速奔跑](#quick-run)
- [附環境文件](#with-environment-file)
- [Docker撰寫](#docker-compose)
- [可用的設定檔](#available-profiles)
- [容器硬化](#container-hardening)
- [當OmniRoute在Docker中運行時配置主機CLI工具](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Redis邊車](#redis-sidecar)
- [製作組合](#production-compose)
- [Dockerfile 階段](#dockerfile-stages)
- [關鍵環境變數](#critical-environment-variables)
- [Docker與 Caddy 一起撰寫 (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Cloudflare快速隧道](#cloudflare-quick-tunnel)
- [圖片標籤](#image-tags)
- [Docker中的儀表板更新](#dashboard-updates-in-docker)
- [可用性：預設SQLite是單副本](#availability-default-sqlite-is-single-replica)
- [Docker內的Gemini區域錯誤](#gemini-regional-errors-inside-docker)
- [重要提示](#important-notes)

---

## 快速奔跑

> **透過一個指令自行託管？**請參閱[自架指南](../getting-started/SELF_HOST_GUIDE.md)— `docker compose -f docker-compose.selfhost.yml up -d` （已發佈的映像+ Redis，僅環回，無設定檔選擇）。下面的快速運行是已在其他地方運行Redis的用戶的單容器路徑。

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## 附環境文件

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
# 基礎設定檔（不含 CLI 工具）
docker compose --profile base up -d

# CLI 設定檔（內建 Claude Code、Codex、OpenClaw）
docker compose --profile cli up -d

# 主機設定檔（以 Linux 為優先；以唯讀方式掛載主機 CLI 二進位檔）
docker compose --profile host up -d

# Web 設定檔（供網頁工作階段提供者使用的 Chromium/Playwright）
docker compose --profile web up -d

# 結合 CLI 與 CLIProxyAPI sidecar
docker compose --profile cli --profile cliproxyapi up -d
```

## 可用的設定檔

OmniRoute 提供適用於主要部署形式的 Compose 設定檔。請選擇符合您環境的設定檔。

| 設定檔         | 服務             | 使用時機                                                                                                                      | 指令                                         |
| -------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base`（預設） | `omniroute-base` | 無頭伺服器／最小化執行環境，不包含任何提供者 CLI                                                                              | `docker compose --profile base up -d`        |
| `cli`          | `omniroute-cli`  | 會呼叫 `omniroute providers/setup/doctor` 與隨附 CLI（Codex、Claude Code、Droid、OpenClaw）的代理式工作流程                   | `docker compose --profile cli up -d`         |
| `host`         | `omniroute-host` | 希望透過以唯讀方式掛載 `~/.local/bin`、`~/.codex`、`~/.claude` 等項目，取得類似 `network_mode` 之主機 CLI 存取權的 Linux 主機 | `docker compose --profile host up -d`        |
| `cliproxyapi`  | `cliproxyapi`    | 在連接埠 `8317` 上執行 [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) sidecar，以供上游 CLI 代理使用             | `docker compose --profile cliproxyapi up -d` |
| `web`          | `omniroute-web`  | 需要瀏覽器的網頁工作階段提供者：`gemini-web`、`claude-web`、`claude-turnstile`（建置 `runner-web`，內含 Chromium）            | `docker compose --profile web up -d`         |

> 可組合多個設定檔：`docker compose --profile cli --profile cliproxyapi up -d`。

## 容器硬化

`docker-compose.yml`中的`base`、 `web`、 `cli`和`host`應用程式服務使用`cap_drop: [ALL]`和`no-new-privileges:true`安全選項。該映像以非 root 用戶`node`身份運行並偵聽高端口，因此不需要Linux功能。安全選項可防止進程透過 setuid 二進位檔案取得權限。

只有`cli`設定檔會安裝自動更新程式的Docker套接字。請參閱[逃生艙口：配置容器自己的CLIs](#escape-hatch-configure-the-containers-own-clis-use-sparingly)以了解安全隱患。

預設情況下，根檔案系統保持可寫入。 `cli`設定檔在容器的主目錄中寫入CLI配置和快取， `web`設定檔儲存 Chromium 會話狀態， Next.js運行時可以在`/app/data`之外寫入快取。

若要嘗試使用`base`設定檔的唯讀根檔案系統，請將其儲存為`docker-compose.yml`旁邊的`docker-compose.override.yml` 。 Compose 自動讀取覆蓋。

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

現有的`/app/data`掛載保持可寫入。在生產中使用此覆蓋之前測試您的工作負載，因為它可能需要寫入其他路徑。

## OmniRoute 在 Docker 中執行時設定主機 CLI 工具

`omniroute setup-codex`、`setup-claude`、`config set <tool>`，以及儀表板上的
**儲存設定**按鈕，都會寫入類似 `~/.codex/*.config.toml` 的檔案。這些路徑
只有在 CLI 實際執行的機器上才有意義。如果在容器內執行這些命令，
寫入操作將落在容器自己的家目錄中（`/home/node`——此映像檔以 `USER node`
執行）；主機上的 CLI 永遠不會讀取該位置，而且容器一旦重新建立，
其中的內容就會被捨棄。

OmniRoute 會偵測這種情況並拒絕寫入，同時提供操作指示，而不會回報一個
實際上無法使用的成功結果：CLI 會以 `2` 結束，而 API 則會回應 `422`，
並附帶 `containerEphemeralTarget: true`。

### 建議方式：在主機上執行 CLI，在 Docker 中執行 OmniRoute

容器負責提供 API；CLI 則負責設定主機上的工具。

```bash
docker compose --profile base up -d

npm install -g omniroute
omniroute connect http://localhost:20128   # 將 CLI 指向容器
omniroute setup-codex                      # 寫入主機上實際使用的 ~/.codex
```

當 Codex、Claude Code、Cursor 或類似工具在您的筆記型電腦上執行時，
這是正確的選擇——而這也是最常見的設定方式。

### 替代方式：繫結掛載主機設定目錄（`host` profile）

如果您希望容器本身寫入主機設定，請掛載這些目錄，並將
`CLI_CONFIG_HOME` 指向掛載根目錄。`host` profile 已經完成此設定：

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

繫結掛載能讓該路徑值得信任：OmniRoute 會讀取
`/proc/self/mountinfo`，並允許寫入已掛載的路徑（以及子目錄為掛載點的
目錄，而上述 `/host-home` 正是這種結構），同時仍會拒絕寫入未掛載的
路徑。

### 例外手段：設定容器自身的 CLI（請謹慎使用）

如果 CLI 確實位於容器內（`cli` profile），該寫入操作就是有意為之。
請將 `--allow-container-write` 傳給任何 `setup-*` 命令，或為伺服器設定
`OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true`。寫入將會執行，但同時
顯示警告，指出該內容無法在容器重新建立後保留。

> **安全性警告——`cli` profile + `docker.sock` 掛載。**
> `cli` profile 會繫結掛載 `/var/run/docker.sock`，讓容器內的
> 自動更新程式可以透過主機 daemon 重新建立整個 stack
> （`src/lib/system/autoUpdate.ts` 會探測該 socket；如果不存在，
> 就會略過 Docker 路徑）。該 socket 是**具備主機 root 權限的信任
> 邊界**：任何能夠存取它的項目，都能以 root 身分操控主機的 Docker
> daemon——包括建立、檢查、停止及移除主機上的任何容器。
> 這表示：
>
> 1. **絕對不要將 `cli` profile 的連接埠暴露至網路。**請將其發布在
>    `127.0.0.1`（`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`）
>    ——可從 LAN 存取的 `cli` profile，會讓任何儀表板層級的 RCE
>    演變成主機遭全面入侵。
> 2. **不要將任何額外的主機目錄繫結至 `cli` profile。**
>    Docker socket 加上任何其他掛載，都會讓容器取得檔案系統及主機
>    設定的完整讀寫權限。如果您需要讓工具存取某個專案，請透過 CLI
>    二進位檔在本機執行它——不要將該專案掛載至 `cli` 容器。
>
> 如果不需要容器內自動更新，請停用 `cli` profile
> （`COMPOSE_PROFILES=core,redis` 或更精簡的設定）。其他 profile
> 不會掛載 Docker socket。
>
> 如需瞭解 MITM 相關威脅模型，請參閱
> `docs/security/MITM-TPROXY-DECRYPT.md`（位於 git 中；不會編譯至 `/docs`）；
> 如需瞭解 `codex`/`claude-code`/`droid`/`openclaw` 二進位檔的來源鏈，
> 請參閱 `docs/security/SUPPLY_CHAIN.md`。

## Redis Sidecar

OmniRoute 仰賴 Redis 支援分散式速率限制器與共用快取。`redis` 服務在 `docker-compose.yml` 中**一律會定義**（不受任何 profile 限制），並會與任何其他 profile 一同啟動。

| 詳細資料             | 值                                      |
| -------------------- | --------------------------------------- |
| 映像                 | `redis:7-alpine`                        |
| 容器名稱             | `omniroute-redis`                       |
| 內部連接埠           | `6379`                                  |
| 主機連接埠（可覆寫） | `REDIS_PORT`（預設為 `6379`）           |
| 主機綁定（可覆寫）   | `REDIS_BIND_HOST`（預設為 `127.0.0.1`） |
| 磁碟區               | `omniroute-redis-data` → `/data`        |
| 健康檢查             | `redis-cli ping`（間隔 10 秒）          |

相關環境變數：

- `REDIS_URL` — 注入應用程式的連線字串（預設為 `redis://redis:6379`）。
- `REDIS_PORT` — Redis 容器的主機端連接埠對應。
- `REDIS_BIND_HOST` — 發佈連接埠的主機介面。預設為 `127.0.0.1`。

> **為何預設使用迴路位址：** sidecar 執行時未設定 `requirepass`，而應用程式
> 容器會透過 compose 網路（`redis:6379`）存取它——發佈的連接埠僅供主機端工具
> （`redis-cli`、本機 `npm run dev`）使用。若發佈至 `0.0.0.0`，會將未經驗證的
> Redis 暴露給區域網路中的每部主機。若設定 `REDIS_BIND_HOST=0.0.0.0`，
> 也請將 `--requirepass` 加入服務的 `command:`。

不建議**停用 Redis**（速率限制器將降級為記憶體內備援機制）。若確實需要停用，請移除／註解 `docker-compose.yml` 中的 `redis:` 服務區塊，或將其縮放為零：

```bash
docker compose up -d --scale redis=0
```

## Production Compose

若要建立與開發環境並行執行的隔離式正式環境快照，請使用 `docker-compose.prod.yml`。

| 詳細資料         | 值                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------ |
| 檔案             | `docker-compose.prod.yml`                                                            |
| 預設儀表板連接埠 | `PROD_DASHBOARD_PORT=20130`（對應至內部 `${DASHBOARD_PORT:-20128}`）                 |
| 預設 API 連接埠  | `PROD_API_PORT=20131`                                                                |
| 映像             | `omniroute:prod`（從 `runner-cli` 目標建置）                                         |
| Redis 容器       | `omniroute-redis-prod`（`redis:8.6.2`，使用專用的 `redis-prod-data` 磁碟區）         |
| 資料磁碟區       | `omniroute-prod-data`（具名磁碟區，重建後仍會保留）                                  |
| 健康檢查         | `node healthcheck.mjs` + `redis-cli ping`，且 `depends_on` 會以 Redis 健康狀態為條件 |

使用方式：

```bash
# 建置並啟動正式環境堆疊
docker compose -f docker-compose.prod.yml up -d --build

# 串流顯示日誌
docker compose -f docker-compose.prod.yml logs -f

# 關閉並移除（保留磁碟區）
docker compose -f docker-compose.prod.yml down
```

正式環境堆疊可與開發環境 compose 並行執行（使用不同的容器名稱、連接埠和磁碟區），因此你可以在正式環境持續運行的同時，繼續於本機進行迭代開發。

## Dockerfile 階段

該儲存庫附帶了一個多階段 Dockerfile (`Dockerfile`)。暴露了四個階段；為您的用例選擇正確的`target` 。

| 階段          | 基礎鏡像              | 目的                                                                                                                                                                                                                      |
| ------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | 安裝 deps (`npm ci --legacy-peer-deps`) 並執行`npm run build` （預設為Turbopack —請參閱下面的建置時資源）                                                                                                                 |
| `runner-base` | `node:26-trixie-slim` | 具有Next.js獨立輸出的生產運作時。**沒有捆綁提供者CLIs 。**                                                                                                                                                                |
| `runner-cli`  | `runner-base`         | 加入`git`、 `docker.io`、 `docker-compose`和全域CLIs： `@openai/codex`、 `@anthropic-ai/claude-code`、 `droid`、 `openclaw`。**選擇此選項用於代理工作流程。**                                                             |
| `runner-web`  | `runner-base`         | 為 Web 會話提供者新增Playwright + Chromium 瀏覽器 (`--with-deps`)： `gemini-web`、 `claude-web`、 `claude-turnstile`。**當您使用這些提供者時選擇此項**—如果沒有它，純圖像在請求時會失敗（請參閱發布通道下的`-web`註釋）。 |

手動建立特定目標：

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### 建置時資源

三個建構參數控制`builder`階段的成本。它們只是建造時的— `OMNIROUTE_MEMORY_MB` （如下）是一個單獨的運行時旋鈕。

| 建構參數                    | 預設   | 影響                                                                    |
| --------------------------- | ------ | ----------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0`使用 webpack 建構：峰值記憶體較低，速度較慢。 `1`選擇加入Turbopack。 |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | 產生的`next build`的 V8 堆上限 (`--max-old-space-size`)。               |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | 飼料`CIRCLE_NODE_TOTAL`;接下來導出`workers = N - 1`用於頁面資料收集。   |

`OMNIROUTE_BUILD_WORKERS`是向大型構建器籌集資金的人，也是在受限構建死亡時懷疑的人**後**`✓ Compiled successfully`.每個頁面資料工作者都是它自己的進程，父`next build`本身也是如此；實時VPS複製（問題#7518）在~ 4.5 GB處測量每個進程的峰值RSS與`NODE_OPTIONS`堆標誌無關（Turbopack在 V8 堆外的native/Rust記憶體中編譯）。 `2`的預設值（→ 1 個工作線程，總共 2 個進程）的大小適合發佈管道使用的 16 個GB / 4 vCPU GitHub 託管的運行程序。在`8` （→ 7 工作人員），運行程式記憶體不足，buildkit 失敗了`ResourceExhausted: ... cannot allocate memory`的步驟；一旦直接測量而不是推斷每個進程的RSS `3` （→ 2工人）仍然不適合。 `tests/unit/docker-build-memory-budget.test.ts`根據測量的數字進行算術，如果任一旋鈕超出了轉輪，則算術失敗。

Turbopack在本機 Rust 記憶體中進行編譯**外部**V8堆，所以`OMNIROUTE_BUILD_MEMORY_MB`不綁定它。在具有記憶體上限的主機上，建構由OOM殺手進行SIGKILLed ，根本沒有錯誤文字—它只是停止在`Creating an optimized production build`中，讀起來像是掛起而不是記憶體不足。這就是為什麼`Dockerfile`預設為 webpack (`OMNIROUTE_USE_TURBOPACK=0`)，與`npm run dev` / `npm run build`不同，其中Turbopack是代碼預設值：沒有建構參數的裸`docker build .` （Railway 和其他一鍵式主機運行的內容）不得在記憶體上限的建構器上悄無聲息地死亡。發布的圖像已在`docker-publish.yml`中明確通過`OMNIROUTE_USE_TURBOPACK=0` 。在具有大量RAM的建構器上，選擇Turbopack以獲得更快的建置：

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker`已啟用，因此`next build`運行父級**和**一個工作進程，每個進程分別尊重`OMNIROUTE_BUILD_MEMORY_MB` 。將容器上限的大小設定為大約兩倍於該值，而不是一次。

在這棵樹上測量（`--target runner-base`， `OMNIROUTE_BUILD_MEMORY_MB=6144`）：

| 捆綁器    | 貨櫃頂棚       | 結果                      |
| --------- | -------------- | ------------------------- |
| Turbopack | 8 GiB / 16 GiB | 兩個都被 OOM 殺死，默默地 |
| 網路封包  | 8 GiB          | 建築工人SIGKILLed         |
| 網路封包  | 12 GiB         | 成功，最高達 11.1 GiB     |

### 運行時預設值

`runner-base`導出的預設值： `PORT=20128`、 `HOSTNAME=0.0.0.0`、 `OMNIROUTE_MEMORY_MB=1024`、 `NODE_OPTIONS=--max-old-space-size=1024`、 `DATA_DIR=/app/data`、 `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`。

Docker中的記憶體行為：

- 該圖像設定`OMNIROUTE_MEMORY_MB=1024`並從中導出`NODE_OPTIONS=--max-old-space-size=1024` 。
- 實際的伺服器程序由獨立啟動器啟動，它讀取`OMNIROUTE_MEMORY_MB`並附加`--max-old-space-size=<OMNIROUTE_MEMORY_MB>`。
- 節點使用最後重複的`--max-old-space-size`值，因此設定`OMNIROUTE_MEMORY_MB`控制有效的Docker堆限制。
- 因為影像總是設定它，所以啟動器自己的 RAM 校準後備在Docker下永遠不會應用。針對工作負載明確提高它（下表）。 `2048`對於編碼代理`/v1/responses`來說仍然太小。

### 編碼代理的運行時RAM

1 GiB Docker預設是dashboard/light-chat底板，而不是生產尺寸。長`POST /v1/responses`主體（數百個訊息、數十種工具）在壓縮期間保留多個記憶體中圖。兩個重疊的~ 3 MiB / ~ 750k 令牌請求已中止 V8** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) 也擊中了 16 GiB cgroup OOM。參見[#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) 。

尺寸**堆上方的 cgroup `--memory`** —本機緩衝區、 SQLite和壓縮中間體位於 V8 之外。

| 工作量                          | `OMNIROUTE_MEMORY_MB` | 容器/cgroup      | 筆記                                                           |
| ------------------------------- | --------------------- | ---------------- | -------------------------------------------------------------- |
| 儀表板，一鍵聊天                | `1024` （圖片預設）   | ≥2 GiB           |                                                                |
| 一種編碼劑（Claude/Codex/Grok） | `8192`                | ≥10 GiB          | 典型的單一會話`/v1/responses`                                  |
| 兩個並髮長`/v1/responses`       | `10240`–`12288`       | ≥12–16 GiB       | 測量到 V8 在~ 12 GiB堆處中止                                   |
| 三個+並發長上下文               | 不要在一個進程上      | 序列化 / 更多RAM | 預設重量級入場次數為機上 1 次；在沒有RAM下提升它會重新引入中止 |

`omniroute serve` on bare metal calibrates ~35% of RAM (clamped `[512, 4096]`) when `OMNIROUTE_MEMORY_MB` is **unset**. Docker always sets `1024`, so that calibration never runs in the official image.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## 關鍵環境變數

除了 [ENVIRONMENT.md](../reference/ENVIRONMENT.md) 中記錄的預設值之外，在 Docker 下執行時，以下變數最為重要：

| 變數                          | 用途                                                                                                                                                                                                                      | 預設值                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | WebSocket 橋接器的共用密鑰。**生產環境中為必填** — 請設定為高強度隨機字串。                                                                                                                                               | 未設定（必須提供）     |
| `REDIS_URL`                   | 速率限制器／快取後端的連線字串                                                                                                                                                                                            | `redis://redis:6379`   |
| `REDIS_PORT`                  | 隨附 Redis 容器的主機端連接埠                                                                                                                                                                                             | `6379`                 |
| `REDIS_BIND_HOST`             | 隨附 Redis 連接埠所發布至的主機介面（除非您新增 AUTH，否則使用迴路介面）                                                                                                                                                  | `127.0.0.1`            |
| `AUTO_UPDATE_HOST_REPO_DIR`   | 掛載至 `cli` profile 中 `/workspace/omniroute` 的主機路徑，用於自我更新工作流程                                                                                                                                           | `.`（目前目錄）        |
| `OMNIROUTE_MEMORY_MB`         | Docker 獨立伺服器執行階段的 Node 堆積上限；會覆寫上述映像檔預設值。程式設計代理：`8192`+（請參閱[執行階段 RAM](#runtime-ram-for-coding-agents)）。                                                                        | `1024`                 |
| `DASHBOARD_PORT` / `API_PORT` | 覆寫儀表板 (20128) 與 API (20129) 的公開連接埠                                                                                                                                                                            | `20128` / `20129`      |
| `APP_BIND_HOST`               | docker-compose 用來發布儀表板／API／即時 WS 連接埠的主機介面。當 `REQUIRE_API_KEY=false`（預設值）時，`0.0.0.0` 會將匿名 `/v1` Proxy 公開至區域網路 — 僅應在 `REQUIRE_API_KEY=true` 或前方設有反向 Proxy 時擴大存取範圍。 | `127.0.0.1`            |
| `CLIPROXY_BIND_HOST`          | docker-compose 用來發布 `cliproxyapi` sidecar 的主機介面 — 其資料磁碟區包含提供者憑證。                                                                                                                                   | `127.0.0.1`            |
| `OMNIROUTE_PLUGINS_DIR`       | 執行階段外掛掃描器讀取及安裝外掛的目錄。當外掛透過繫結掛載時，請設定此變數：預設值會跟隨 `HOME`，而映像檔不一定會匯出該變數。                                                                                             | `~/.omniroute/plugins` |
| `OMNIROUTE_BASE_PATH`         | 應用程式發布於反向 Proxy 後方時的 URL 子路徑（例如 `/omniroute`）                                                                                                                                                         | _(空白 = 根目錄)_      |
| `NEXT_PUBLIC_BASE_URL`        | 包含子路徑的公開瀏覽器來源（例如 `https://host/omniroute`）                                                                                                                                                               | 未設定                 |
| `PROD_DASHBOARD_PORT`         | `docker-compose.prod.yml` 的主機端儀表板連接埠                                                                                                                                                                            | `20130`                |
| `CLIPROXYAPI_PORT`            | `cliproxyapi` sidecar 的主機端連接埠                                                                                                                                                                                      | `8317`                 |

## 子路徑上的反向代理（Traefik / nginx）

Next.js `basePath`被編譯到獨立包。 OmniRoute將烘焙值記錄在應用程式根目錄的哨兵檔案中（在`npm run build`期間寫入；由`scripts/docker/ensure-docker-base-path.mjs`讀取），並在容器啟動時與`OMNIROUTE_BASE_PATH`進行比較。當它們不同並且為域根建立映像時，入口點會重寫獨立清單、嵌入的`basePath`/`assetPrefix`文字（Next 16 僅從`assetPrefix`渲染SSR資產URLs —修補程式將子路徑鏡像到其中）、烘焙的`/_next/static` （客戶端引用錯誤清單、媒體、預渲染錯誤清單、媒體、預渲染錯誤）清單、媒體、媒體、媒體、 `node dev/run-standalone.mjs` `process.env` URLs 、媒體

### 撰寫建構（推薦）

在`.env`中設定兩個變量，然後重建以使影像和運行時一致：

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml`將`OMNIROUTE_BASE_PATH`作為Docker建置參數和運行時環境變數轉發。

### 預先建置根鏡像+運行時子路徑

已發布的`cheaperinference/omniroute:*`映像是為域根而建置的。您仍然可以在運行時設定`OMNIROUTE_BASE_PATH` ；容器在啟動時修補一次包。將其與匹配的公共來源配對：

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

配置反向代理轉發**滿的**外部路徑（不要去掉前綴）。 Traefik 應該將`PathPrefix(`/omniroute `)`路由到沒有`StripPrefix`容器，因此Next.js接收`/omniroute/...`並從`/omniroute/_next/...`提供資產。

Docker healthcheck 偵測以活動`OMNIROUTE_BASE_PATH`為前綴的輕量級`/healthz`生命週期端點。 `/api/monitoring/health`仍然可用於human/dashboard診斷；若要將容器HEALTHCHECK指向它（例如為了深度健康強制執行），請設定`OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`。這條路徑是一條**深的**如果您選擇重新加入，請檢查（DB +監控摘要） —是否適合Docker的不常見`HEALTHCHECK` ，但是**不是**對於 Kubernetes `livenessProbe`間隔。

對於協調器（Kubernetes、Nomad 等）：

| 探測      | 更喜歡                                                     | 避免                               |
| --------- | ---------------------------------------------------------- | ---------------------------------- |
| 活力      | 主連接埠上的HTTP `GET /livez`或TCP （`PORT`，預設`20128`） | `/api/monitoring/health`作為活躍度 |
| 準備狀態  | HTTP `GET /healthz`                                        | 嚴格的超時將事件循環繁忙視為已死   |
| 深/黑盒子 | `/api/monitoring/health`                                   | —                                  |

`/healthz`回報流程生命週期（`ok` / `starting` / `stopping`）。 `/livez`僅是進程活動的（每當處理程序可以運行時為 200；它不等待準備就緒）。兩者仍然在與請求處理相同的 Node 事件循環上運行，因此 CPU 密集的目錄或壓縮工作可能會延遲它們— busy ≠ dead。如果HTTP探測逾時，則首選TCP liveness。完整探針指導：[監控指南— Kubernetes 探針建議](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations)。

## Docker使用 Caddy 撰寫（HTTPS自動 TLS）

使用 Caddy 的自動SSL配置可以安全地公開OmniRoute 。確保您網域的DNS A 記錄指向您伺服器的IP。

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

Caddy 為上游容器設定標準轉送標頭。 OmniRoute使用`NEXT_PUBLIC_BASE_URL`作為OAuth回調和產生公共連結的規範公共來源；經過驗證的儀表板寫入使用同源請求以及會話綁定的CSRF保護。僅在您有意希望OmniRoute從受信任的轉送標頭而不是明確配置中派生公共來源的高階部署中啟用`OMNIROUTE_TRUST_PROXY` 。

## Cloudflare Quick Tunnel

Docker 部署的儀表板支援在 `Dashboard → Endpoints` 上一鍵啟用 **Cloudflare Quick Tunnel**。首次啟用時，系統只會在需要時下載 `cloudflared`、啟動指向目前 `/v1` 端點的暫時通道，並直接在一般公開 URL 下方顯示產生的 `https://*.trycloudflare.com/v1` URL。

端點通道面板（Cloudflare、Tailscale、ngrok）可從 `Settings → Appearance` 顯示或隱藏，而不會變更作用中通道的狀態。

### 通道注意事項

- Quick Tunnel URL 是暫時性的，每次重新啟動後都會變更。
- OmniRoute 或容器重新啟動後，不會自動還原 Quick Tunnel。需要時請從儀表板重新啟用。
- 受管理安裝目前支援 Linux、macOS 及 Windows 的 `x64`／`arm64`。
- 受管理 Quick Tunnel 預設使用 HTTP/2 傳輸，以避免在資源受限的容器環境中出現大量 QUIC UDP 緩衝區警告。如需不同的傳輸方式，請設定 `CLOUDFLARED_PROTOCOL=quic` 或 `auto`。
- Docker 映像檔內含系統 CA 根憑證，並將其傳遞給受管理的 `cloudflared`，以避免通道在容器內啟動時發生 TLS 信任失敗。
- 如果您希望 OmniRoute 使用現有的二進位檔，而不是下載新的二進位檔，請設定 `CLOUDFLARED_BIN=/absolute/path/to/cloudflared`。

## 圖片標籤

| 影像                         | 標籤     | 尺寸 | 描述                                         |
| ---------------------------- | -------- | ---- | -------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~    | 最高**發表**穩定的SemVer （不是 git `main`） |
| `cheaperinference/omniroute` | `3.8.54` | ~    | 為GitOps固定此類標籤                         |

相同的影像發佈到三個儲存庫，具有相同的每個架構摘要： `cheaperinference/omniroute` （Docker Hub，廉價推理組織，從 3.8.53 開始）、 `ghcr.io/cheaper-inference/omniroute`和舊版`diegosouzapw/omniroute`，它保留其拉取歷史記錄並仍然接收每個版本。現有的`diegosouzapw/omniroute`部署不斷更新；切換映像名稱是可選的。下面的`:next` / `:next-web`預發佈頻道僅發佈到`diegosouzapw/omniroute`和GHCR 。

多平台清單： `linux/amd64` + `linux/arm64`本機（Apple Silicon、 AWS Graviton、Raspberry Pi）。 Docker自動選擇符合的架構；如果需要在ARM主機上強制進行AMD64模擬，請傳遞`--platform linux/amd64` 。

### 發布管道

OmniRoute為穩定版本、主動版本分支測試和開發建置發佈單獨的Docker通道。

| 頻道                            | 來源                     | 變動性         | 推薦用途                                                                                |
| ------------------------------- | ------------------------ | -------------- | --------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | Signed/versioned發布     | 不可變的       | 固定確切版本的生產部署                                                                  |
| `:latest` / `:latest-web`       | 最高**發表**穩定的SemVer | 可變穩定指針   | 遵循穩定版本**後**SemVer發布作業—執行的操作**不是**追蹤`main`或未發布的`release/v*`提交 |
| `:next` / `:next-web`           | 當前預設`release/v*`分支 | 可變預發布指針 | 測試已登陸活動版本分支但尚未進入穩定版本的修復程序                                      |
| `:main` / `:main-web`           | `main`分行               | 可變開發指針   | 僅開發和整合測試                                                                        |

#### 網路會話提供者： `-web`圖像

上面的每個頻道都兼作`-web`標籤（`:latest-web`、 `:<version>-web`、 `:next-web`、 `:main-web`），從`runner-web`階段—相同的圖像加上Playwright和 Chromium 瀏覽器構建。簡單的圖像船**沒有**鉻; `gemini-web`、 `claude-web`和`claude-turnstile`需要它。

失敗是延遲的，而不是啟動時間：這些提供者列出了他們的模型並在儀表板中顯示為已連接，並且只有第一個請求失敗並顯示

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

如果您使用這些提供者，請拉取您已經在—上的頻道的`-web`標籤，沒有其他變更。在npm/CLI安裝（無Docker映像）上，等效的缺失部分是瀏覽器二進位檔案：在主機上執行`npx playwright install chromium` 。

#### 使用預發布通道

`next`通道會在每次推送到目前預設`release/v*`分支時重建，並針對AMD64和ARM64發布。較舊的維護分支無法覆蓋它。該通道為在下一個穩定標籤被刪除之前已合併到活動發布分支中的修復程序提供了可拉取的圖像。

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

對於Docker Compose，覆蓋所選設定檔使用的鏡像標籤，然後拉取並重新建立服務：

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### 安全與回滾

`next`是一个浮动预发布通道。它可能會在任何推送到活動發布分支時發生變化，並且是**不支援生產用途**。在评估特定构建时固定图像摘要：

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

測試前，請備份OmniRoute資料卷或綁定掛載的資料目錄。若要回滾，請還原先前使用的穩定版本或摘要並重新建立容器：

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

發布分支建置永遠無法移動`latest`；只有符合條件的穩定語意版本才能提升穩定指針。 `next`鏡像保留發布鏡像檢查並阻止關鍵漏洞門。

**`latest`不是 git 的貨幣保證。** `main`或活動`release/v*`分支上的合併修復是**不是**在`:latest`中，直到發布穩定的SemVer映像，並且發布作業會提升`:latest` （與SemVer相同的摘要）。如果`latest`看起來凍結，而GitHub已經顯示修復，請拉`:next`來測試發布分支或等待SemVer標籤。

| 你想要                                       | 使用                        |
| -------------------------------------------- | --------------------------- |
| GitOps / 生產不能漂移                        | Pin `:X.Y.Z` （或圖片摘要） |
| 關注已發布的穩定版本並接受每個版本的重新創建 | `:latest`                   |
| 測試未發布的`release/v*`提交                 | `:next` （非生產）          |
| 測試`main`                                   | `:main` （非生產）          |

## Docker 中的儀表板更新

已發佈映像檔的容器無法自行取代。當 OmniRoute 偵測到它在容器內執行時（沒有 `.git` 簽出，也不是 npm 安裝），首頁儀表板的更新橫幅會顯示要執行的主機命令，而不是 npm/git 指示，並附有複製按鈕：

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

服務名稱來自 `AUTO_UPDATE_SERVICE`（預設為 `omniroute`，即
`docker-compose.selfhost.yml` 中的服務）。`pull` 只會移動浮動標籤（`latest`、`next`）；若使用固定的
`:X.Y.Z` 標籤，請先編輯該標籤。

### 使用主機觸發檔案進行一鍵更新

若要讓 **立即更新** 保持可用，同時不掛載 `/var/run/docker.sock`（這會讓容器取得主機上的
root 權限——請參閱上方的 `cli` 設定檔警告），請在 OmniRoute 服務上設定 `DOCKER_UPDATE_TRIGGER_FILE`，並在主機上執行監看程式：

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

該路徑必須位於 `DATA_DIR` 內（相對值會以它為基準解析）；其他任何路徑都會遭到拒絕。之後，**立即更新** 會將 `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` 寫入該檔案、回應 `202`，而儀表板會輪詢 `/api/system/version`，直到新版本上線後重新載入。在此模式下，OmniRoute 絕不會執行 shell 或 Docker 命令。與所有更新動作一樣，僅接受來自迴路位址/LAN 用戶端的請求。

透過繫結掛載的資料目錄，主機便有穩定的路徑可供監看。以下為 `systemd` 單元範例（請將 `/srv/omniroute` 調整為存放 compose 檔案及 `data/` 的目錄）：

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=監看 OmniRoute 儀表板更新請求

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=拉取並重新建立 OmniRoute 容器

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

服務會在拉取前移除請求，避免失敗的執行重複循環。若未設定 `DOCKER_UPDATE_TRIGGER_FILE`，儀表板會保留手動命令流程。

## 可用性：預設SQLite是單副本

庫存Docker / Kubernetes OmniRoute是**一個 Node 程序+一個SQLite writer** 。高可用性是**不支援**在該拓撲上。

| 約束                               | 結果                                                                                                                                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 單身作家                           | 做**不是**針對同一個SQLite檔案運行多個副本。這會損壞DB。                                                                                                                                                               |
| 重新創建/重新啟動/ HEALTHCHECK殺死 | **全面停電**進行中的SSE、儀表板會話和記憶體狀態。每個連線的客戶端都會斷線。空端點視窗期間的新請求獲得反向代理**`502 Bad Gateway: Unknown error`** ，而不是OmniRoute JSON —客戶端無法將此與提供者故障 (#11015) 區分開。 |
| 與`/healthz`相同的事件循環         | 繁忙的目錄或壓縮標記可能會延遲探測；短暫逾時然後重新啟動**僅有的**複製品。                                                                                                                                             |

**探針矩陣**（另請參閱[Kubernetes 探針建議](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations)）：

| 探測      | 目標                                               | 請勿使用                         |
| --------- | -------------------------------------------------- | -------------------------------- |
| 活力      | TCP on `PORT` （預設`20128`），或軟HTTP `/healthz` | `/api/monitoring/health`         |
| 準備狀態  | HTTP `GET /healthz`                                | 嚴格的超時將事件循環繁忙視為已死 |
| 深淵/人類 | `/api/monitoring/health`                           | 自動化 kubelet 活躍度            |

**升級：**預計每個會話都會下降。如果可以的話，流失客戶；預設SQLite沒有滾動更新。 compose `restart: unless-stopped`加Docker `HEALTHCHECK`也會取代容器不健康時的唯一進程—相同的爆炸半徑。

`deploy/kubernetes/`和`deploy/helm/omniroute/` —中的現成清單和 Helm 圖表請參閱[Kubernetes 部署指南](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)。

Kubernetes 片段**單一副本**（需要重新建立；不要針對一個SQLite檔案引發`replicas` ）：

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

`preStop` sleep 讓 kube 在SIGTERM之前刪除服務端點，所以**新的**交通停止撞擊垂死的進程。飛行中的`/v1/responses` SSE透過重量級准入租約 (#11015) 耗盡至`SHUTDOWN_TIMEOUT_MS` （預設 30 秒）。仍然到達進程的新請求會得到`503` + `Retry-After: 5`。在更換就緒之前重新建立空端點間隙仍然是硬中斷— ，即SQLite拓撲，而不是探針配置錯誤。

外部Postgres / 多重寫入者HA是**不是**記錄的庫存路徑。如果您需要HA，請保留單一副本或執行專案已單獨測試和記錄的拓撲。 Postgres/MySQL工作位於[#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)中。在那之前，唯一受支持的繁殖方式**大的**`/v1/responses`容量是N個獨立進程（下一節），而不是一個磁碟區上的`replicas > 1` 。

## 橫向擴展：N個獨立進程

### Codex幣輪換所有權

一個Codex帳戶的副本不得獨立消耗其一次性刷新令牌。在僅使用同步憑證的實例上，設定`OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` （別名`cx`）。在單一輪換所有者上保留其未設定狀態。每個程序仍然需要自己的`DATA_DIR`；此選項既不共享SQLite ，也不提供令牌同步或分散式鎖定。

當需要刷新時，被動實例會重新讀取連接，並僅採用不同的、未過期的存取權杖。否則，刷新將被停用，而不會過期或停用連接或計算刷新中斷器故障。真正的上游身份驗證失敗仍然使用正常的失敗計數、指數冷卻和正常的客戶端錯誤；帳戶停用仍然是永久性的。在存取令牌過期之前同步擁有者的輪換令牌（預設主動刷新提前時間為五分鐘），或重新匯入Codex身份驗證檔案。被動導入儲存提供的令牌，而不在令牌端點驗證它們。手動dashboard/API刷新返回`409 refresh_disabled`；新的OAuth登入沒有變更。請參閱[環境參考](../reference/ENVIRONMENT.md#passive-codex-token-refresh)。

一個節點進程是**一堆V8** 。兩個重疊的~ 3 MiB / ~ 750k 令牌編碼代理`POST /v1/responses` (RTK + Caveman) 在~ 12 Gi (`FATAL ERROR: Reached heap limit`) 處中止該堆，並且可以OOM一個 16 Gi cgroup。參見[#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849) 。該測量是**記憶體預算**警告，不是兩個並發長`/v1/responses`的乘積硬最大值。重量級聊天准入由自動匯出的攝取位元組預算（`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`、 `src/shared/middleware/admissionBudget.ts`）控制，該預算的大小來自相同的V8/cgroup上限—在已經調整大小的進程上向上覆蓋它（或設定舊的`OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT`請求計數上限）會重新引入中止。小型聊天， `/healthz`、 `/v1/models`和MCP是**不是**在那頂帽子裡。

### 1.單一進程：兩個以上的長`/v1/responses`

一個**健康**進程（堆低於`OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`，預設`0.75`）**可能**當進程範圍內的飛行位元組預算 (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) 仍有空間時，運行兩個以上的並發長`POST /v1/responses` 。 `OMNIROUTE_CHAT_LARGE_BODY_BYTES` （預設 256 KiB）或以上的主體採用與結構重請求相同的重量級租約，並使用相同的[#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom`轉義（`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`）。數十個並發長SSE客戶端（運營商通常需要40-50個）是一個**記憶體預算**問題—大小堆+ primary/headroom插槽+ `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` —不是硬性「最大 2」乘積限制。受壓堆仍然會因可重試的`503`而脫落，因此#7849不會返回。

到**乘法堆疊**（獨立V8老空間）**今天**:

| 做                                                                                          | 不要                                     |
| ------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 跑步**containers/pods** ，每個都有其**自己的**`DATA_DIR` / 體積                             | 針對一個SQLite檔設定`replicas > 1`       |
| 從堆/飛行位元組預算中調整飛行中+健康淨空的大小；1–2 是保守的#7849預設值，而不是硬乘積最大值 | 給一個行程8個× RAM和一個無限制的計數上限 |
| 可選： `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL`用於**共享配額計數器**           | 將Redis視為共享SQLite —它不是            |
| 將提供者機密複製到每個實例（或接受分區儀表板）                                              | 預計跨實例有一個儀表板/一個呼叫日誌      |
| 前端帶有任何負載平衡器；透過API鑰或會話黏性就足夠了                                         | 需要特定於提供者的尺寸感知中間件         |

會話到帳戶的關聯性也可以透過Redis共享：在每個進程上設定`OMNIROUTE_SESSION_AFFINITY_STORE=redis`和`REDIS_URL` ，具有相同的`REDIS_KEY_PREFIX`和正的`sessionAffinityTtlMs`設定。引腳將雜湊使用帳戶身份解析為每個進程的合格本地連接，因此具有匹配身份元資料的OAuth帳戶不需要具有匹配的連接IDs。在 pin 解析和保護驅逐方面，已知帳戶身分優先於相互矛盾的本地IDs ；沒有身分的記錄（或沒有身分的驅逐呼叫者）保留傳統的ID守衛。沒有穩定使用身分的帳戶仍然需要匹配IDs。 Redis錯誤或超過 100 毫秒的呼叫會回退到本地SQLite。每個Redis關聯儲存將未完成的操作限制為 8 個，在滿時立即繞過Redis ，並且僅在底層工作解決時而不是在呼叫者截止日期時釋放插槽。在Redis中斷期間，不存在共享事實：每個實例都會回退到其自己的本地親和性，每個實例的會話可能會重新固定一次，並且實例可能會出現分歧。當黏性恢復時，透過Redis重新收斂。超時限制等待，而不是發送EVAL，可能會在回退後落地。路由寫入比較路由決策觀察到的確切值，而不是新的突變時讀取；觀察到的未命中或SQLite回退觀察將與缺失的Redis鍵進行比較。過時的引腳在一個CAS中被替換，因此較晚的命令無法替換或刪除較新的不同引腳。 Redis讀取以原子方式傳回值和剩餘伺服器TTL；正PTTL （或無過期）決定活性，而不是作者的JSON時間戳或讀者的時鐘。本地快照將剩餘的TTL映射到本地截止日期；現有的JSON鍵仍然可讀，並且為CAS保留其原始位元組。 Redis是唯一的真相來源，同時它的答案。已確認的共用更新插入、觸控和刪除會刪除本機條目，而不會安裝或刷新它。 Redis路徑上的SQLite僅保存此實例自己的來自Redis錯誤、逾時或准入飽和的後備決策，與以前一樣受 TTL 限制。稍後中斷時遺失的本機 pin 會導致一次新選擇（一次提示快取未命中），而不是錯誤或被逐出的帳戶。被拒絕的更新插入以原子方式返回共享獲勝者及其剩餘的TTL ：普通選擇重新檢查映射的本地截止日期並使用仍然有效的合格獲勝者，觸摸該帳戶的使用情況並記錄，而無需其他共享寫入。如果不可用，選擇將保留本機候選，保持共用引腳不變並發出偵錯訊息。拒絕CAS不寫SQLite； Redis錯誤、逾時或准入飽和將應用現有的本地操作。如果發送的突變的回應在逾時後到達（接受、拒絕或錯誤），則同步精確序列化值比較和刪除僅刪除位元組相同的逾時後備行。比較和刪除之間沒有等待；保留較新的中斷寫入。即使Redis關閉，受保護的驅逐也會刪除失敗帳戶自己的本地 pin，並在確認共享驅逐後再次清除它。待處理的早期共享回應無法恢復已逐出的本地 pin，因為共享成功永遠不會寫入SQLite。稍後的中斷回退可以重新固定帳戶；後來接受的共享寫入僅存在於Redis中。 Redis未命中不諮詢本地後備狀態。當驅動器關閉時，新選擇的引腳保留傳統的四場SQLite JSON形狀；只有Redis路由添加散列帳戶身份。預取的引腳在其到期邊界時重新檢查。 Redis非租賃選擇重新讀取存儲，但同步租賃規劃仍然可以使用在預取和規劃之間逐出的引腳（可接受的盡力而為視窗）。租約提交無法在持久聲明後切換帳戶：在拒絕更新插入時，它僅保留該請求的已聲明候選者，而使共享獲勝者保持不變，因此跨實例的協議受到該路徑的限制。表的其餘部分仍然適用：這不共享組合會話黏性、本機Codex轉引腳、帳戶信號量、鎖定、支出限制、配置或呼叫日誌。

硬體：每個實例並發長`/v1/responses`是**記憶體預算**問題（堆+ inflight-byte / #10110）。 `N`獨立`DATA_DIR`仍然會乘以堆：主機RAM必須覆蓋`N × cgroup`，而不是「一個 16 Gi pod，其中 N = 8」。切勿在一個SQLite檔案上`replicas > 1` 。

寫草圖（兩個堆，兩個卷—不是`deploy.replicas: 2`）：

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

進程內密度（ HTTP隔離壓縮）為[#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023) 。 [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)是共享持久狀態上的一個邏輯集群。

## Docker內的Gemini區域錯誤

Google AI Studio / Gemini API可以使用FAILED_PRECONDITION和`User location is not supported for the API use.`回傳HTTP 400 主機上的成功請求並不能證明容器使用相同的出站路由。 DNS排序、 IPv4/IPv6連線、 VPN路由和配置的代理程式可能有所不同。查看[Google支援的區域](https://ai.google.dev/gemini-api/docs/available-regions)以及實際連接路由；僅此錯誤並不能辨識出錯誤的API密鑰。

### 首選連接特定的代理

對受影響的Gemini連線使用OmniRoute的[每連線代理配置](../ops/PROXY_GUIDE.md#4-level-proxy-system)，然後重複**測試連接**以及同型號的小要求。這會使路由變更的範圍保持在該連線範圍內。驗證代理是否可以從容器訪問，並且連接確實選擇了它。更改路線並不能保證上游區域的資格。

### 比較主機和容器網絡

比較認證結果時，請保持金鑰、模型和請求相同；切勿將憑證、代理密碼或完整授權標頭貼到問題中。首先在主機和容器內使用相同的指令檢查OS解析器提供的位址系列：

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

將`omniroute`替換為您正在執行的服務（例如`omniroute-web`）。這些指令會列印沒有憑證或IP位址的位址族。傳回的`6`僅顯示IPv6 DNS結果：它確實**不是**證明可用的IPv6路由或API存取。在安裝了`curl`情況下，比較兩個環境中的`curl -4 -I https://generativelanguage.googleapis.com`和`curl -6 -I https://generativelanguage.googleapis.com` 。 HTTP回應證明該探針的連接性，即使它是未經身份驗證的錯誤；只有經過身份驗證的模型請求才能測試Gemini資格。

### 主機級替代方案：工作IPv6和解析器策略

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762)的記者透過啟用容器IPv6並更改 glibc 位址選擇來恢復其環境中的存取。將其視為特定於環境的替代方案。在調整解析器首選項之前確認工作主機IPv6、容器egress/routing和防火牆規則。私有ULA位址本身不會建立公用IPv6連線。

對於已附加到 Compose 預設網路的服務，此片段會在該網路上啟用IPv6 ；保留其餘的服務、連接埠、磁碟區和設定：

```yaml
networks:
  default:
    enable_ipv6: true
```

對於命名網絡，在服務實際加入的網路上啟用它。 Docker可以分配ULA網路；只有當您的網路需要時才選擇明確的、不重疊的子網路。請參閱[Docker IPv6網路](https://docs.docker.com/engine/daemon/ipv6/)和[Compose 網路選項](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6)。

上一個**基於 glibc 的圖像**， `/etc/gai.conf`可以改變位址選擇。目前儲存庫 Dockerfile 使用 Debian；基於 musl 的自訂映像不共用此機制。報告的調整將ULA標籤從`label fc00::/7 6`改為`label fc00::/7 1`。從映像的完整策略表開始並保留其其他項目：新增`label`或`precedence`條目會取代預設表，因此僅包含更改行的檔案是不夠的。 [glibc 設定參考](https://github.com/bminor/glibc/blob/master/posix/gai.conf)記錄了這些語意。在`/etc/gai.conf`上以唯讀方式綁定掛載已審查的文件，並重新建立服務以應用它。

這會更改OS地址選擇**該容器中的所有出站流量**。它並沒有強制每個應用程式選擇IPv6：節點的DNS順序和連接選擇也很重要。特別是， `--dns-result-order=ipv4first`更喜歡IPv4 ，並且不是IPv4-only失敗的補救措施。請參閱[節點DNS排序](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder)。

在任何主機層級更改後重新測試Gemini和您的其他提供者。若要回滾，請刪除自訂`gai.conf`掛載，恢復先前的網路設定並在維護時段內重新建立受影響的service/network 。重新建立網路可能會中斷連接到該網路的其他容器；不要刪除持久性資料卷。

## 重要注意事項

- **SQLite WAL 模式：** 應允許 `docker stop` 完整執行，讓 OmniRoute 能將最新變更檢查點寫回 `storage.sqlite`。隨附的 Compose 檔案已設定 40 秒的停止寬限期。若直接執行映像檔，請保留 `--stop-timeout 40`。
- **`DISABLE_SQLITE_AUTO_BACKUP`：** 若例行／寫入前備份由外部管理，請設為 `true`。現有資料庫的移轉仍需建立其自身的持久安全快照，並使用大量移轉防護機制。
- **資料持久化：** 請務必將磁碟區掛載至 `/app/data`，以便在容器重新啟動後保留資料庫、金鑰與設定。
- **連接埠設定：** 覆寫 `PORT` 環境變數即可變更預設的 `20128` 連接埠。

## 另請參閱

- [VM 部署指南](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare 設定
- [Fly.io 部署指南](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — 部署至 Fly.io
- [環境設定](../reference/ENVIRONMENT.md) — 完整的 `.env` 參考資料
