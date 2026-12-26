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
- [Qdrant邊車](#qdrant-sidecar)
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

## 容器強化

`docker-compose.yml` 中的 `base`、`web`、`cli` 和 `host` 應用程式服務使用
`cap_drop: [ALL]` 和 `no-new-privileges:true` 安全性選項。映像檔會以非 root 使用者
`node` 執行，並監聽高位埠，因此不需要任何 Linux 功能。此安全性選項可防止程序
透過 setuid 二進位檔取得權限。

只有 `cli` 設定檔會掛載 Docker socket 供自動更新程式使用。如需了解其安全性影響，請參閱
[逃生門：設定容器自身的 CLI](#escape-hatch-configure-the-containers-own-clis-use-sparingly)。

根檔案系統預設會保持可寫入狀態。`cli` 設定檔會將 CLI
設定與快取寫入容器的家目錄，`web` 設定檔會儲存 Chromium 工作階段狀態，而 Next.js 執行階段可能會在
`/app/data` 以外的位置寫入快取。

若要在 `base` 設定檔中嘗試使用唯讀根檔案系統，請將以下內容儲存為
`docker-compose.override.yml`，並放在 `docker-compose.yml` 旁邊。Compose 會自動讀取此覆寫檔。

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

現有的 `/app/data` 掛載仍保持可寫入狀態。在正式環境中使用此覆寫設定前，請先測試您的工作負載，
因為它可能需要寫入其他路徑。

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

## Qdrant邊車

`memory`設定檔將Qdrant作為可選向量儲存運行。請參閱[記憶體系統](../frameworks/MEMORY.md)以了解何時使用它。

新安裝不需要額外的步驟： `docker compose --profile memory up -d`建立一個空磁碟區。

### 升級現有Qdrant卷

Qdrant不支援在單一節點上跳過次要版本：每次啟動都會從前一個次要版本遷移儲存。使用`Failed to read segment state`在舊磁碟區上啟動目前映像可能會在啟動時停止。在啟動新的 compose 檔案之前，對`omniroute-qdrant-data`磁碟區逐步執行每個次要版本的最新補丁。

1. 停止 sidecar 並將磁碟區的副本保存在目前目錄中：

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. 依序啟動每個版本一次。循環在第一個未啟動或未就緒的版本停止：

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

3. 再次啟動 sidecar： `docker compose --profile memory up -d`。

跳過您的磁碟區已運行的版本。 OmniRoute v3.8.55及更早版本發布了Qdrant v1.12.4，v3.8.56發布了v1.17.1；循環從 v1.17.1 開始，因為它打開由 v1.12.4 寫入的存儲。

如果某個步驟失敗，請刪除`qdrant-upgrade`容器並將`qdrant-storage.tgz`還原到磁碟區中，然後再重試。同時， OmniRoute繼續運作：當Qdrant無法存取時，檢索會回退到本機儲存。

## 製作組合

對於與開發一起運行的隔離生產快照，請使用`docker-compose.prod.yml`。

| 細節           | 價值                                                                    |
| -------------- | ----------------------------------------------------------------------- |
| 文件           | `docker-compose.prod.yml`                                               |
| 預設儀表板端口 | `PROD_DASHBOARD_PORT=20130` （映射到內部`${DASHBOARD_PORT:-20128}`）    |
| 預設API端口    | `PROD_API_PORT=20131`                                                   |
| 影像           | `omniroute:prod` （從`runner-cli`目標建構）                             |
| Redis容器      | `omniroute-redis-prod` （`redis:8.8.6`，專用`redis-prod-data`卷）       |
| 數據量         | `omniroute-prod-data` （已命名，在重建過程中持續存在）                  |
| 健康檢查       | `node healthcheck.mjs` + `redis-cli ping`， `depends_on`受Redis健康控制 |

使用方法：

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

產品堆疊與開發組合並行運行（不同的容器名稱、連接埠和磁碟區），因此您可以在生產保持正常運作的同時在本機繼續迭代。

## Dockerfile 階段

此儲存庫提供多階段 Dockerfile（`Dockerfile`）。公開了四個階段；請依您的使用情境選擇正確的 `target`。

| 階段          | 基礎映像              | 用途                                                                                                                                                                                                                                                  |
| ------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | 安裝相依套件（`npm ci --legacy-peer-deps`）並執行 `npm run build`（預設使用 Turbopack — 請參閱下方的建置時資源）                                                                                                                                      |
| `runner-base` | `node:26-trixie-slim` | 使用 Next.js 獨立輸出的正式環境執行階段。**不包含任何 provider CLI。**                                                                                                                                                                                |
| `runner-cli`  | `runner-base`         | 新增 `git`、`docker.io`、`docker-compose` 及全域 CLI：`@openai/codex`、`@anthropic-ai/claude-code`、`droid`、`openclaw`。**代理工作流程請選擇此階段。**                                                                                               |
| `runner-web`  | `runner-base`         | 新增 Playwright 及 Chromium 瀏覽器（`--with-deps`），供 Web 工作階段 provider 使用：`gemini-web`、`claude-web`、`claude-turnstile`。**使用這些 provider 時請選擇此階段** — 若沒有它，純映像會在請求時失敗（請參閱「發行通道」下的 `-web` 注意事項）。 |

手動建置特定 target：

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### 建置時資源

三個建置引數控制 `builder` 階段的資源消耗。這些引數僅在建置時使用 —
下方的 `OMNIROUTE_MEMORY_MB` 是獨立的執行階段設定。

| 建置引數                    | 預設值 | 效果                                                                          |
| --------------------------- | ------ | ----------------------------------------------------------------------------- |
| `OMNIROUTE_USE_TURBOPACK`   | `0`    | `0` 使用 webpack 建置：尖峰記憶體較低，但速度較慢。`1` 選擇使用 Turbopack。   |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144` | 為啟動的 `next build` 設定 V8 堆積上限（`--max-old-space-size`）。            |
| `OMNIROUTE_BUILD_WORKERS`   | `2`    | 提供 `CIRCLE_NODE_TOTAL`；Next 會衍生出 `workers = N - 1`，用於頁面資料收集。 |

在大型建置器上應提高 `OMNIROUTE_BUILD_WORKERS`；如果受限的建置在 `✓ Compiled successfully` **之後**失敗，也應優先檢查這個設定。每個頁面資料 worker 都是獨立程序，而父層的 `next build` 本身也是獨立程序；即時 VPS 重現（issue #7518）測得每個程序的 RSS 峰值約為 4.5 GB，且不受 `NODE_OPTIONS` 堆積旗標影響（Turbopack 在 V8 堆積之外的原生/Rust 記憶體中進行編譯）。預設值 `2`（→ 1 個 worker，共 2 個程序）是依據發行管線所使用的 16 GB / 4 vCPU GitHub 託管執行器所設定。在 `8`（→ 7 個 worker）時，該執行器耗盡記憶體，且 buildkit 因 `ResourceExhausted: ... cannot allocate memory` 而使步驟失敗；在直接測量每個程序的 RSS，而非推算後，`3`（→ 2 個 worker）仍然不足。`tests/unit/docker-build-memory-budget.test.ts` 會根據測量值進行算術運算；如果任一設定超出執行器的承載能力，測試就會失敗。

Turbopack 在位於 V8 堆積**之外**的原生 Rust 記憶體中進行編譯，因此 `OMNIROUTE_BUILD_MEMORY_MB` 不會限制它。在具有記憶體上限的主機上，建置接著會被 OOM killer 以 SIGKILL 終止，完全不會顯示錯誤文字 — 它只會在 `Creating an optimized production build` 進行到一半時停止，看起來像是卡住，而不是記憶體不足。這就是為什麼 `Dockerfile` 預設使用 webpack（`OMNIROUTE_USE_TURBOPACK=0`），不同於 `npm run dev` / `npm run build` 中以 Turbopack 作為程式碼預設值：沒有任何建置引數的基本 `docker build .`（Railway 及其他一鍵式主機所執行的命令）不能在記憶體受限的建置器上無聲失敗。已發行的映像已在 `docker-publish.yml` 中明確傳入 `OMNIROUTE_USE_TURBOPACK=0`。在具有充足 RAM 的建置器上，可選擇使用 Turbopack 以加快建置：

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` 已啟用，因此 `next build` 會執行一個父程序及一個 worker 程序，且每個程序都會個別套用 `OMNIROUTE_BUILD_MEMORY_MB`。容器上限應設定為約兩倍於該值，而非僅一倍。

在此程式樹上測量（`--target runner-base`、`OMNIROUTE_BUILD_MEMORY_MB=6144`）：

| Bundler   | 容器上限       | 結果                                |
| --------- | -------------- | ----------------------------------- |
| Turbopack | 8 GiB / 16 GiB | 兩者皆因 OOM 被終止，且沒有任何提示 |
| webpack   | 8 GiB          | 建置 worker 收到 SIGKILL            |
| webpack   | 12 GiB         | 成功，峰值達 11.1 GiB               |

### 執行階段預設值

`runner-base` 匯出的預設值：`PORT=20128`、`HOSTNAME=0.0.0.0`、`OMNIROUTE_MEMORY_MB=1024`、`NODE_OPTIONS=--max-old-space-size=1024`、`DATA_DIR=/app/data`、`OMNIROUTE_MIGRATIONS_DIR=/app/migrations`。

Docker 中的記憶體行為：

- 映像會設定 `OMNIROUTE_MEMORY_MB=1024`，並從中衍生出 `NODE_OPTIONS=--max-old-space-size=1024`。
- 實際的伺服器程序由獨立啟動器啟動；該啟動器會讀取 `OMNIROUTE_MEMORY_MB`，並附加 `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`。
- Node 會使用重複出現的 `--max-old-space-size` 值中的最後一個，因此設定 `OMNIROUTE_MEMORY_MB` 會控制 Docker 實際採用的堆積限制。
- 由於映像總是會設定此變數，啟動器本身依 RAM 校準的備援值在 Docker 下永遠不會生效。請針對工作負載明確提高其值（如下表）。對於 coding-agent `/v1/responses` 而言，`2048` 仍然太小。

<a id="runtime-ram-for-coding-agents"></a>

### Coding agent 的執行階段 RAM

1 GiB 的 Docker 預設值是儀表板／輕量聊天的最低配置，不是正式環境的大小。較長的 `POST /v1/responses` 本文（數百則訊息、數十個工具）會在壓縮期間保留多個記憶體內圖形。兩個重疊的約 3 MiB／約 750k token 請求，曾在 **12 GiB** old-space 下中止 V8（`FATAL ERROR: Reached heap limit`），也曾觸發 16 GiB cgroup OOM。請參閱 [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849)。

將 cgroup `--memory` 設定為高於堆積的大小——原生緩衝區、SQLite 及壓縮中間資料都位於 V8 之外。

| 工作負載                               | `OMNIROUTE_MEMORY_MB` | 容器／cgroup     | 注意事項                                                                     |
| -------------------------------------- | --------------------- | ---------------- | ---------------------------------------------------------------------------- |
| 儀表板、一次輕量聊天                   | `1024`（映像預設值）  | ≥2 GiB           |                                                                              |
| 一個 coding agent（Claude/Codex/Grok） | `8192`                | ≥10 GiB          | 一般單一工作階段的 `/v1/responses`                                           |
| 兩個並行的長篇 `/v1/responses`         | `10240`–`12288`       | ≥12–16 GiB       | 已測得 V8 在約 12 GiB 堆積時中止                                             |
| 三個以上並行的長篇內容                 | 不要在單一程序中執行  | 序列化／增加 RAM | 預設的重量級准入數為 1 個進行中的請求；未增加 RAM 就提高此數值會再次導致中止 |

在裸機上，當 `OMNIROUTE_MEMORY_MB` **未設定**時，`omniroute serve` 會依 RAM 校準約 35% 的記憶體（限制在 `[512, 4096]`）。Docker 總是會設定 `1024`，因此官方映像中永遠不會執行這項校準。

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

## 使用 Caddy 的 Docker Compose（HTTPS 自動 TLS）

OmniRoute 可使用 Caddy 的自動 SSL 設定來安全地公開服務。請確保您網域的 DNS A 記錄指向伺服器的 IP。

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
      # 面向瀏覽器的來源，用於 OAuth 回呼、儀表板連結及產生的公開 URL。
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # 用於排程工作／自行擷取的內部伺服器對伺服器 URL。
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

Caddy 會為上游容器設定標準轉送標頭。OmniRoute 使用
`NEXT_PUBLIC_BASE_URL` 作為 OAuth 回呼及產生的公開連結所使用的標準公開來源；
已驗證的儀表板寫入作業會使用同源請求，以及與工作階段繫結的 CSRF
保護。只有在進階部署中，且您確實希望 OmniRoute 從受信任的轉送標頭推導公開來源，
而非使用明確設定時，才啟用 `OMNIROUTE_TRUST_PROXY`。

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

| 影像                         | 標籤     | 尺寸         | 描述                                         |
| ---------------------------- | -------- | ------------ | -------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB壓縮 | 最高**發表**穩定的SemVer （不是 git `main`） |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB壓縮 | 為GitOps固定此類標籤                         |

相同的影像發佈到三個儲存庫，具有相同的每個架構摘要： `cheaperinference/omniroute` （Docker Hub，廉價推理組織，從 3.8.53 開始）、 `ghcr.io/cheaper-inference/omniroute`和舊版`diegosouzapw/omniroute`，它保留其拉取歷史記錄並仍然接收每個版本。現有的`diegosouzapw/omniroute`部署不斷更新；切換映像名稱是可選的。下面的`:next` / `:next-web`預發布頻道僅發佈到`diegosouzapw/omniroute`和GHCR 。

多平台清單： `linux/amd64` + `linux/arm64`本機（Apple Silicon、 AWS Graviton、Raspberry Pi）。 Docker自動選擇符合的架構；如果需要在ARM主機上強制進行AMD64模擬，請傳遞`--platform linux/amd64` 。

<a id="release-channels"></a>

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

`next`是一個浮動預發布頻道。它可能會在任何推送到活動發布分支時發生變化，並且是**不支援生產用途**。在評估特定建置時固定影像摘要：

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

**`latest`不是 git 的貨幣保證。** `main`或活動`release/v*`分支上的合併修復是**不是**在`:latest`中，直到發布穩定的SemVer映像，並且發布作業會提升`:latest` （與SemVer相同的摘要）。如果`latest`看起來凍結，而GitHub已經顯示修復，請拉`:next`測試發布分支或等待SemVer標籤。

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

## 可用性：預設 SQLite 為單一複本

標準 Docker / Kubernetes OmniRoute 是 **一個 Node 程序 + 一個 SQLite 寫入器**。在此拓撲中**不支援高可用性**。

| 限制                               | 結果                                                                                                                                                                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 單一寫入器                         | **不要**讓多個複本使用同一個 SQLite 檔案。這會損毀資料庫。                                                                                                                                                                                 |
| 重建 / 重新啟動 / HEALTHCHECK 終止 | **正在進行中的 SSE、儀表板工作階段及記憶體內狀態都會完全中斷**。所有已連線的用戶端都會斷線。空端點期間的新請求會取得反向代理的 **`502 Bad Gateway: Unknown error`**，而不是 OmniRoute JSON — 用戶端無法將此與提供者故障區分開來 (#11015)。 |
| 與 `/healthz` 共用同一個事件迴圈   | 忙碌的目錄或壓縮 tick 可能會延遲探查；較短的逾時接著會重新啟動**唯一的**複本。                                                                                                                                                             |

**探查矩陣**（另請參閱 [Kubernetes 探查建議](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations)）：

| 探查        | 目標                                                      | 不要使用                             |
| ----------- | --------------------------------------------------------- | ------------------------------------ |
| 活性        | `PORT` 上的 TCP（預設為 `20128`），或軟式 HTTP `/healthz` | `/api/monitoring/health`             |
| 就緒        | HTTP `GET /healthz`                                       | 將事件迴圈忙碌視為失效的嚴格逾時設定 |
| 深度 / 人員 | `/api/monitoring/health`                                  | 自動化 kubelet 活性探查              |

**升級：**預期每個工作階段都會中斷。如果可以，請讓用戶端先排空；預設 SQLite 上沒有滾動更新。Compose 的 `restart: unless-stopped` 加上 Docker `HEALTHCHECK` 也會在容器變成 Unhealthy 時取代唯一的程序 — 影響範圍相同。

現成的資訊清單和 Helm 圖表位於 `deploy/kubernetes/` 及
`deploy/helm/omniroute/` — 請參閱
[Kubernetes 部署指南](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)。

適用於**單一複本**的 Kubernetes 片段（需要使用 Recreate；不要針對同一個 SQLite 檔案提高 `replicas`）：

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

`preStop` 睡眠會讓 kube 在 SIGTERM 前移除 Service 端點，因此**新的**流量不會再送至即將終止的程序。進行中的 `/v1/responses` SSE 會透過重量級准入租約 (#11015) 排空，最長可達 `SHUTDOWN_TIMEOUT_MS`（預設 30 秒）。仍抵達該程序的新請求會取得 `503` + `Retry-After: 5`。在替代程序 Ready 前的 Recreate 空端點間隔仍是完全中斷 — 這是 SQLite 拓撲的特性，而不是探查設定錯誤。

外部 Postgres / 多寫入器 HA **不是**有文件記載的標準路徑。如果需要 HA，請維持單一複本，或執行專案已另行測試並記載的拓撲。Postgres/MySQL 的工作進度位於 [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)。在該功能推出前，唯一支援增加**大型** `/v1/responses` 容量的方法，是使用 N 個彼此獨立的程序（下一節），而不是在單一磁碟區上設定 `replicas > 1`。

## 擴展：N 個獨立程序

### Codex 權杖輪替擁有權

同一個 Codex 帳戶的副本不得各自獨立使用其單次使用的重新整理權杖。在僅使用同步認證憑證的執行個體上，設定
`OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex`（別名 `cx`）。在唯一的輪替擁有者上保持未設定。每個程序仍需要自己的 `DATA_DIR`；此選項不會共用 SQLite，也不會提供權杖同步或分散式鎖定。

被動執行個體會在需要重新整理時重新讀取連線，且只會採用不同且尚未過期的存取權杖。否則會停用重新整理，但不會使連線過期或停用連線，也不會計入重新整理斷路器失敗。實際的上游驗證失敗仍會使用正常的失敗計算、指數冷卻時間和正常的用戶端錯誤；帳戶停用仍是永久性的。請在存取權杖過期前同步擁有者輪替後的權杖（預設的主動重新整理提前時間為五分鐘），或重新匯入 Codex 認證檔案。被動匯入會儲存所提供的權杖，而不會在權杖端點驗證這些權杖。手動儀表板/API 重新整理會傳回 `409 refresh_disabled`；新的 OAuth 登入不受影響。請參閱[環境參考](../reference/ENVIRONMENT.md#passive-codex-token-refresh)。

一個 Node 程序就是**一個 V8 堆積**。兩個重疊的約 3 MiB / 約 750k 權杖編碼代理程式 `POST /v1/responses`（RTK + Caveman）會在約 12 Gi 時中止該堆積（`FATAL ERROR: Reached heap limit`），並可能使 16 Gi 的 cgroup 發生 OOM。請參閱 [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849)。這項測量是**記憶體預算**警告，而不是產品對兩個並行的長時間 `/v1/responses` 所設的硬性上限。重量級聊天請求的准入會由自動推導的輸入位元組預算（`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`、`src/shared/middleware/admissionBudget.ts`）控管，其大小根據相同的 V8/cgroup 上限決定——在已完成大小設定的程序上將其向上覆寫（或設定舊版的 `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` 請求數上限）會重新引發中止。小型聊天、`/healthz`、`/v1/models` 和 MCP **不**受此上限限制。

### 單一程序：超過兩個長時間 `/v1/responses`

當程序健康時（堆積低於 `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`，預設值為 `0.75`），如果程序範圍內的進行中位元組預算（`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110）仍有餘裕，則**可以**執行超過兩個並行的長時間 `POST /v1/responses`。大小達到或超過 `OMNIROUTE_CHAT_LARGE_BODY_BYTES`（預設為 256 KiB）的主體，會取得與結構重量級請求相同的重量級租約，並使用相同的 [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` 例外路徑（`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`）。數十個並行的長時間 SSE 用戶端（操作人員通常需要 40–50 個）是**記憶體預算**問題——需要調整堆積大小 + 主要/額外空間插槽 + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`——而不是產品硬性「最多 2 個」的限制。受壓的堆積仍會以可重試的 `503` 捨棄請求，因此 #7849 不會再次發生。

若要在**今天**增加堆積數量（獨立的 V8 old-space）：

| 請執行                                                                                                        | 請勿執行                                      |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 執行 **N 個容器/Pod**，每個都有自己的 `DATA_DIR` / volume                                                     | 對單一 SQLite 檔案設定 `replicas > 1`         |
| 根據堆積 / 進行中位元組預算調整進行中的重量級請求 + 健康額外空間；1–2 是保守的 #7849 預設值，不是產品硬性上限 | 為單一程序配置 8× RAM 和無界限的數量上限      |
| 選用：`QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` 以取得**共用配額計數器**                           | 將 Redis 視為共用 SQLite——它不是              |
| 將提供者密鑰複製到每個執行個體（或接受分割的儀表板）                                                          | 期待所有執行個體共用一個儀表板 / 一份呼叫記錄 |
| 使用任何負載平衡器置於前端；依 API 金鑰或工作階段保持黏性即可                                                 | 要求特定廠商的大小感知中介軟體                |

工作階段至帳戶的親和性也可以透過 Redis 共用：在每個程序上設定
`OMNIROUTE_SESSION_AFFINITY_STORE=redis` 和 `REDIS_URL`，並使用相同的
`REDIS_KEY_PREFIX` 以及正值的 `sessionAffinityTtlMs` 設定。釘選會將雜湊後的使用帳戶身分解析至每個程序中符合條件的本機連線，因此具有相符身分中繼資料的 OAuth 帳戶不需要具有相符的連線 ID。在釘選解析和受保護的驅逐中，已知的帳戶身分優先於相互矛盾的本機 ID；沒有身分的記錄（或沒有身分的驅逐呼叫端）則保留舊版 ID 防護。沒有穩定使用身分的帳戶仍需要相符的 ID。Redis 錯誤或超過 100 ms 的呼叫會回退至本機 SQLite。每個 Redis 親和性儲存最多允許 8 個未完成的作業，達到上限時會立即繞過 Redis，並且只有在底層工作完成時才釋放名額，而不是在呼叫端截止時間到達時釋放。

Redis 中斷期間沒有共用的真實狀態：每個執行個體會回退至自己的本機親和性，工作階段可能在每個執行個體上各重新釘選一次，且執行個體之間可能產生分歧。Redis 恢復後，黏著性會重新透過 Redis 收斂。逾時限制的是等待時間，而不是已送出的 `EVAL`；該指令可能在回退後才抵達。路由寫入會比較路由決策所觀察到的確切值，而不是在變更時重新讀取；觀察到遺失或觀察結果來自 SQLite 回退時，會將其視為不存在的 Redis 索引鍵。過時的釘選會在一次 CAS 中被取代，因此較晚的指令無法取代或刪除更新且不同的釘選。Redis 讀取會以原子方式回傳值和伺服器端剩餘 TTL；正值 PTTL（或沒有到期時間）決定是否仍然有效，而不是寫入者的 JSON 時間戳或讀取者的時鐘。本機快照會將剩餘 TTL 對應至本機截止時間；現有的 JSON 索引鍵仍可讀取，且會保留其原始位元組以供 CAS 使用。

Redis 能正常回應時，它是唯一的真實狀態來源。已確認的共用 upsert、touch 和 delete 會移除本機項目，絕不會安裝或重新整理該項目。位於 Redis 路徑上的 SQLite 只保存此執行個體因 Redis 錯誤、逾時或准入飽和而產生的自身回退決策，且如同以往受 TTL 限制。後續中斷時若本機缺少釘選，只會付出一次新的選取成本（一次提示快取未命中），不會導向錯誤或已遭驅逐的帳戶。遭拒的 upsert 會以原子方式回傳共用的勝出者及其剩餘 TTL：一般選取會重新檢查對應的本機截止時間，並使用仍然有效且符合條件的勝出者，為該帳戶更新使用狀態並記錄，而不會再次進行共用寫入。

如果共用勝出者無法使用，選取會保留本機候選者、維持共用釘選不變，並發出一則 debug 訊息。遭拒的 CAS 不會寫入 SQLite；Redis 錯誤、逾時或准入飽和時，會套用現有的本機作業。如果已送出的變更回覆在逾時後才抵達（無論接受、拒絕或錯誤），同步的精確序列化值比較與刪除只會移除位元組完全相同的逾時回退資料列。該比較與刪除之間不會有任何 await；較新的中斷寫入會受到保留。受保護的驅逐即使在 Redis 中斷時也會移除失敗帳戶自己的本機釘選，並在確認共用驅逐後再次清理。較早的待處理共用回覆無法還原已遭驅逐的本機釘選，因為共用成功絕不會寫入 SQLite。後續的中斷回退可能會重新為帳戶釘選；後續接受的共用寫入只存在於 Redis 中。Redis 未命中不會查詢本機回退狀態。停用驅動程式時，新選取的釘選會保留舊版的四欄位 SQLite JSON 形狀；只有 Redis 路由會加入雜湊後的帳戶身分。

預先擷取的釘選會在到期邊界重新檢查。Redis 的非租約選取會重新讀取儲存區，但同步租約規劃仍可能使用在預先擷取與規劃之間遭驅逐的釘選（這是一個可接受的盡力而為時間窗口）。租約提交在持久化宣告後無法切換帳戶：遭拒的 upsert 只會為該請求保留已宣告的候選者，並維持共用勝出者不變，因此此路徑上的執行個體間一致性有所限制。

其餘表格內容仍然適用：
這不會共用組合工作階段黏著性、原生 Codex 回合釘選、帳戶信號量、鎖定、支出限制、設定或呼叫記錄。

硬體：每個執行個體同時處理長時間 `/v1/responses` 的數量，是一個**記憶體預算**問題（heap + inflight-byte / #10110）。`N` 個獨立的 `DATA_DIR` 仍會使 heap 倍增：主機 RAM 必須涵蓋 `N × cgroup`，而不是「一個 `16 Gi` Pod 搭配 `N=8`」。絕不要在同一個 SQLite 檔案上設定 `replicas > 1`。

Compose 範例（兩個 heap、兩個磁碟區——不是 `deploy.replicas: 2`）：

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

程序內密度（壓縮功能從 HTTP isolate 移出）請參閱 [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023)。共用持久狀態上的單一邏輯叢集請參閱 [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075)。

## Docker 內的 Gemini 區域錯誤

Google AI Studio / Gemini API 可能會傳回 HTTP 400，並包含 FAILED_PRECONDITION 以及
`User location is not supported for the API use.`。主機上的成功請求不代表容器使用相同的對外路由。DNS 順序、
IPv4/IPv6 連線能力、VPN 路由和已設定的 Proxy 可能不同。請檢查
[Google 支援的區域](https://ai.google.dev/gemini-api/docs/available-regions)，以及實際的連線路由；單憑此錯誤無法判定 API 金鑰無效。

### 優先使用特定連線的 Proxy

針對受影響的 Gemini 連線，使用 OmniRoute 的[每個連線的 Proxy 設定](../ops/PROXY_GUIDE.md#4-level-proxy-system)，然後使用相同的模型再次執行
**測試連線**和小型請求。如此可將路由變更限制在該連線中。確認容器可以連線至 Proxy，且該連線確實選取了該 Proxy。變更路由並不保證上游符合區域資格。

### 比較主機與容器的網路

比較已驗證結果時，請保持金鑰、模型和請求完全相同；切勿將憑證、Proxy 密碼或完整的授權標頭貼到議題中。
首先使用主機和容器內的相同命令，檢查 OS 解析器提供哪些位址系列：

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

將 `omniroute` 替換為您執行的服務（例如 `omniroute-web`）。這些命令會列印位址系列，不會列印憑證或 IP 位址。回傳
`6` 只表示 DNS 結果包含 IPv6：**不**代表存在可用的 IPv6 路由或 API 存取權限。
在安裝了 `curl` 的環境中，請在兩個環境內比較 `curl -4 -I https://generativelanguage.googleapis.com`
和 `curl -6 -I https://generativelanguage.googleapis.com`。
即使是未經驗證的錯誤，HTTP 回應也能證明該探測具備連線能力；只有經驗證的模型請求才能測試 Gemini 是否符合區域資格。

### 主機層級替代方案：可運作的 IPv6 與解析器原則

[#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) 的回報者在其環境中啟用容器 IPv6 並變更 glibc 位址選取後恢復了存取權。請將此視為環境特定的替代方案。在調整解析器偏好設定前，先確認主機 IPv6、容器對外連線／路由和防火牆規則均可正常運作。單獨存在的私人 ULA 位址並不能證明具備公開 IPv6 連線能力。

對於已連接至 Compose 預設網路的服務，以下片段會在該網路上啟用 IPv6；請保留服務、連接埠、磁碟區和設定的其餘部分：

```yaml
networks:
  default:
    enable_ipv6: true
```

對於具名網路，請在服務實際加入的網路上啟用此設定。Docker 可以配置 ULA 子網路；只有在您的網路需要時，才選取明確且不重疊的子網路。請參閱 [Docker IPv6 網路](https://docs.docker.com/engine/daemon/ipv6/) 和 [Compose 網路選項](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6)。

在**以 glibc 為基礎的映像檔**中，`/etc/gai.conf` 可以變更位址選取。當前儲存庫的 Dockerfile 使用 Debian；自訂的 musl-based 映像檔不共用此機制。回報的調整會將 ULA 標籤從
`label fc00::/7 6` 變更為
`label fc00::/7 1`。請從映像檔的完整原則表開始，並保留其他項目：新增 `label` 或 `precedence` 項目會取代該預設表格，因此只包含變更行的檔案並不足夠。[glibc 設定參考](https://github.com/bminor/glibc/blob/master/posix/gai.conf)
說明了這些語意。將審查過的檔案以唯讀方式繫結掛載至 `/etc/gai.conf`，並重新建立服務以套用設定。

這會變更該容器中**所有對外流量**的 OS 位址選取。它不會強制每個應用程式選擇 IPv6：Node 的 DNS 順序和連線選取同樣會產生影響。特別是，`--dns-result-order=ipv4first` 會偏好 IPv4，並不是 IPv4-only 失敗的解決方案。請參閱 [Node DNS 順序](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder)。

每次進行主機層級變更後，請重新測試 Gemini 和其他提供者。若要復原，請移除自訂的 `gai.conf` 掛載、還原先前的網路設定，並在維護時段重新建立受影響的服務／網路。重新建立網路可能會中斷連接至該網路的其他容器；請勿刪除持久性資料磁碟區。

## 重要注意事項

- **SQLite WAL 模式：** 應允許 `docker stop` 完整執行，讓 OmniRoute 能將最新變更檢查點寫回 `storage.sqlite`。隨附的 Compose 檔案已設定 40 秒的停止寬限期。若直接執行映像檔，請保留 `--stop-timeout 40`。
- **`DISABLE_SQLITE_AUTO_BACKUP`：** 若例行／寫入前備份由外部管理，請設為 `true`。現有資料庫的移轉仍需建立其自身的持久安全快照，並使用大量移轉防護機制。
- **資料持久化：** 請務必將磁碟區掛載至 `/app/data`，以便在容器重新啟動後保留資料庫、金鑰與設定。
- **連接埠設定：** 覆寫 `PORT` 環境變數即可變更預設的 `20128` 連接埠。

## 另請參閱

- [VM 部署指南](../ops/VM_DEPLOYMENT_GUIDE.md) — VM + nginx + Cloudflare 設定
- [Fly.io 部署指南](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — 部署至 Fly.io
- [環境設定](../reference/ENVIRONMENT.md) — 完整的 `.env` 參考資料
