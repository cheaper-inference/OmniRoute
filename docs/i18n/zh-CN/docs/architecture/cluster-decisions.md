# Cluster Decisions — Optional Sidecar Profiles (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/cluster-decisions.md) · 🇪🇹 [am](../../../am/docs/architecture/cluster-decisions.md) · 🇸🇦 [ar](../../../ar/docs/architecture/cluster-decisions.md) · 🇦🇿 [az](../../../az/docs/architecture/cluster-decisions.md) · 🇧🇬 [bg](../../../bg/docs/architecture/cluster-decisions.md) · 🇧🇩 [bn](../../../bn/docs/architecture/cluster-decisions.md) · 🇧🇦 [bs](../../../bs/docs/architecture/cluster-decisions.md) · 🇨🇿 [cs](../../../cs/docs/architecture/cluster-decisions.md) · 🇩🇰 [da](../../../da/docs/architecture/cluster-decisions.md) · 🇩🇪 [de](../../../de/docs/architecture/cluster-decisions.md) · 🇬🇷 [el](../../../el/docs/architecture/cluster-decisions.md) · 🇪🇸 [es](../../../es/docs/architecture/cluster-decisions.md) · 🇪🇪 [et](../../../et/docs/architecture/cluster-decisions.md) · 🇮🇷 [fa](../../../fa/docs/architecture/cluster-decisions.md) · 🇫🇮 [fi](../../../fi/docs/architecture/cluster-decisions.md) · 🇫🇷 [fr](../../../fr/docs/architecture/cluster-decisions.md) · 🇮🇪 [ga](../../../ga/docs/architecture/cluster-decisions.md) · 🇮🇳 [gu](../../../gu/docs/architecture/cluster-decisions.md) · 🇳🇬 [ha](../../../ha/docs/architecture/cluster-decisions.md) · 🇮🇱 [he](../../../he/docs/architecture/cluster-decisions.md) · 🇮🇳 [hi](../../../hi/docs/architecture/cluster-decisions.md) · 🇭🇷 [hr](../../../hr/docs/architecture/cluster-decisions.md) · 🇭🇺 [hu](../../../hu/docs/architecture/cluster-decisions.md) · 🇦🇲 [hy](../../../hy/docs/architecture/cluster-decisions.md) · 🇮🇩 [id](../../../id/docs/architecture/cluster-decisions.md) · 🇳🇬 [ig](../../../ig/docs/architecture/cluster-decisions.md) · 🇮🇹 [it](../../../it/docs/architecture/cluster-decisions.md) · 🇯🇵 [ja](../../../ja/docs/architecture/cluster-decisions.md) · 🇬🇪 [ka](../../../ka/docs/architecture/cluster-decisions.md) · 🇰🇭 [km](../../../km/docs/architecture/cluster-decisions.md) · 🇮🇳 [kn](../../../kn/docs/architecture/cluster-decisions.md) · 🇰🇷 [ko](../../../ko/docs/architecture/cluster-decisions.md) · 🇱🇹 [lt](../../../lt/docs/architecture/cluster-decisions.md) · 🇱🇻 [lv](../../../lv/docs/architecture/cluster-decisions.md) · 🇮🇳 [ml](../../../ml/docs/architecture/cluster-decisions.md) · 🇮🇳 [mr](../../../mr/docs/architecture/cluster-decisions.md) · 🇲🇾 [ms](../../../ms/docs/architecture/cluster-decisions.md) · 🇲🇹 [mt](../../../mt/docs/architecture/cluster-decisions.md) · 🇲🇲 [my](../../../my/docs/architecture/cluster-decisions.md) · 🇳🇵 [ne](../../../ne/docs/architecture/cluster-decisions.md) · 🇳🇱 [nl](../../../nl/docs/architecture/cluster-decisions.md) · 🇳🇴 [no](../../../no/docs/architecture/cluster-decisions.md) · 🇮🇳 [or](../../../or/docs/architecture/cluster-decisions.md) · 🇮🇳 [pa](../../../pa/docs/architecture/cluster-decisions.md) · 🇵🇭 [phi](../../../phi/docs/architecture/cluster-decisions.md) · 🇵🇱 [pl](../../../pl/docs/architecture/cluster-decisions.md) · 🇵🇹 [pt](../../../pt/docs/architecture/cluster-decisions.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/cluster-decisions.md) · 🇷🇴 [ro](../../../ro/docs/architecture/cluster-decisions.md) · 🇷🇺 [ru](../../../ru/docs/architecture/cluster-decisions.md) · 🇱🇰 [si](../../../si/docs/architecture/cluster-decisions.md) · 🇸🇰 [sk](../../../sk/docs/architecture/cluster-decisions.md) · 🇸🇮 [sl](../../../sl/docs/architecture/cluster-decisions.md) · 🇷🇸 [sr](../../../sr/docs/architecture/cluster-decisions.md) · 🇸🇪 [sv](../../../sv/docs/architecture/cluster-decisions.md) · 🇰🇪 [sw](../../../sw/docs/architecture/cluster-decisions.md) · 🇮🇳 [ta](../../../ta/docs/architecture/cluster-decisions.md) · 🇮🇳 [te](../../../te/docs/architecture/cluster-decisions.md) · 🇹🇭 [th](../../../th/docs/architecture/cluster-decisions.md) · 🇹🇷 [tr](../../../tr/docs/architecture/cluster-decisions.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/cluster-decisions.md) · 🇵🇰 [ur](../../../ur/docs/architecture/cluster-decisions.md) · 🇺🇿 [uz](../../../uz/docs/architecture/cluster-decisions.md) · 🇻🇳 [vi](../../../vi/docs/architecture/cluster-decisions.md) · 🇳🇬 [yo](../../../yo/docs/architecture/cluster-decisions.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/cluster-decisions.md)

---

**地位：**提案（等待@diegosouzapw 审核）**日期：** 2026-06-20**参考文献：** [#3932](https://github.com/cheaper-inference/OmniRoute/issues/3932), PR #4381

## 概要

为 [`docker-compose.yml`](../../docker-compose.yml) 中现有的 8 服务部署增加两个可选启用的 Compose profile（`memory`、`bifrost`）。默认启动行为**保持不变**：3 个 `omniroute` 副本 + Caddy + Redis + CliproxyAPI。这两个新 profile 将 Qdrant 和 Bifrost 作为可选 sidecar 添加，并通过 `docker compose --profile <name> up` 启用。**不会移除或替换任何现有服务。**

## 为什么这是一个保守的方案

OmniRoute 现有的部署形态已经足够精简，并且经过了验证：

- **`redis:7-alpine`** 可处理生产规模的限流/缓存工作负载。
- **SQLite + sqlite-vec + FTS5** 可满足本地记忆、向量及文本搜索需求（参见 [`src/lib/memory/vectorStore.ts:108`](../../src/lib/memory/vectorStore.ts)）。
- **Caddy** 已经作为负载均衡器和 TLS 终止器使用（参见 [`docker-compose.yml`](../../docker-compose.yml)）。
- **Bifrost** 已在 [`src/app/api/v1/relay/chat/completions/bifrost/route.ts`](../../src/app/api/v1/relay/chat/completions/bifrost/route.ts) 中集成为第 1 层路由器（带有通过 `BIFROST_ENABLED` 环境变量控制的终止开关的 sidecar 代理——设置为 `=0` 可绕过 sidecar，并回退到 TS 路径）。

这里的两个 profile 是**为达到 SQLite 性能上限的部署提供的横向扩展选项**，而不是迁移方案。两者默认均不启用。

## 两个配置文件

### `memory` — Qdrant矢量内存 Sidecar

**何时开启：**

- 每次部署> 1M 嵌入（sqlite-vec 开始大规模减慢）。
- 需要跨`omniroute-1/2/3`共享向量状态的多副本部署。
- 您已经有一个外部Qdrant集群（Qdrant Cloud、本地）。

**它添加了什么：**

| 服务     | 图像                    | 港口        | 笔记                                    |
| -------- | ----------------------- | ----------- | --------------------------------------- |
| `qdrant` | `qdrant/qdrant:v1.17.1` | `6333` HTTP | HNSW索引；持久卷`omniroute_qdrant_data` |

**激活：**在设置UI中翻转`qdrantEnabled = true`**或者**设置`QDRANT_HOST=qdrant`环境。请参阅[`src/lib/memory/qdrant.ts:60`](../../src/lib/memory/qdrant.ts)了解优先规则（设置表→ env var →默认值）。

**环境变量：** `QDRANT_HOST`、 `QDRANT_PORT`、 `QDRANT_API_KEY`、 `QDRANT_COLLECTION`、 `QDRANT_VECTOR_SIZE`、 `QDRANT_HNSW_EF_CONSTRUCT` （参见`.env.example`第 1672-1683 行）。

### `bifrost` — Bifrost Tier-1路由器边车

**何时开启：**

- 您运行≥ 3 `omniroute`副本，并希望提供者轮换集中在单个 Go 进程中。
- 您需要一个audit/logging表面来处理所有副本上的上游提供者请求。
- 您希望Tier-1路由层的水平扩展独立于OmniRoute副本。

**它添加了什么：**

| 服务      | 图像                              | 港口   | 笔记                                                     |
| --------- | --------------------------------- | ------ | -------------------------------------------------------- |
| `bifrost` | `ghcr.io/maximhq/bifrost:v1.6.11` | `8080` | 基于Go的Tier-1路由器；持久日志卷`omniroute_bifrost_logs` |

**激活：**在`.env.example`中设置`BIFROST_BASE_URL=http://bifrost:8080` 。 [`src/app/api/v1/relay/chat/completions/bifrost/route.ts`](../../src/app/api/v1/relay/chat/completions/bifrost/route.ts)处现有的 sidecar 代理路由（在PR #4381中添加）将自动选择此路由。

**环境变量：** `BIFROST_BASE_URL`、 `BIFROST_API_KEY`、 `BIFROST_STREAMING_ENABLED`、 `BIFROST_TIMEOUT_MS` （参见`.env.example`第 1685-1695 行）。

## 此 PR 明确不会做什么

最初的 issue 讨论中提出了更大规模的集群重写方案。在审查实际工作负载形态后，基于以下原因，**否决**以下组件：

| 组件                                 | 结论     | 原因                                                                                    |
| ------------------------------------ | -------- | --------------------------------------------------------------------------------------- |
| **Dragonfly**                        | **弃用** | 对于生产规模的限流工作负载，`redis:7-alpine` 已经足够；不存在需要突破的性能上限。       |
| **NATS**                             | **弃用** | 每个 `omniroute` 副本都是单一 Node.js 进程；不存在多进程发布/订阅工作负载。             |
| **PostgreSQL**                       | **弃用** | SQLite + sqlite-vec + FTS5 可覆盖全部 3 个用例；97 个迁移加上 Electron 打包阻碍了迁移。 |
| **Neo4j**                            | **弃用** | 路由只是一个 5 表连接；SQLite 上的递归 CTE 已经足够。                                   |
| **MinIO**                            | **弃用** | 不存在数 MB 级别的 blob 工作负载；图像/音频通过代理透传。                               |
| **pgvector / pg_ai / pg_textsearch** | **弃用** | 原因与 PostgreSQL 相同，受 SQLite 上限影响；pgvector 生态系统较为碎片化。               |
| **HAProxy / Envoy**                  | **弃用** | Caddy 已经提供负载均衡和 TLS；两者均被明确否决作为一级路由器（参见 `AGENTS.md`）。      |

如果未来的用例证明其中某个组件确有必要，应在本文档中进行修订。

## 4 周推出计划（如获批准）

1. **第 1 周** — 合并此 PR，并使用包含 3 个副本的 compose 栈验证可选启用的 profile。
2. **第 2 周** — 使用 [`src/app/api/v1/relay/chat/completions/bifrost/route.ts`](../../src/app/api/v1/relay/chat/completions/bifrost/route.ts) 中的 sidecar 代理路由，为 OpenAI/Claude/Gemini/Ollama（14+ 个提供者中的 4 个）全面启用 Bifrost（由 `BIFROST_ENABLED` 控制，可在运行时通过终止开关禁用）。
3. **第 3 周** — 在单个测试部署中启用 Qdrant memory profile；测量其相对于 sqlite-vec 的延迟差异。
4. **第 4 周** — 可观测性健康检查（`docker compose ps` 退出码 + `wget` 冒烟测试）；根据 ADR-041 刷新 71 项支柱。

## 此 PR 中变更的文件

| 文件                                               | 变更                                                                                                                                                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docker-compose.yml`                               | +30 行：`memory` profile（Qdrant）、`bifrost` profile（Bifrost）、持久化卷、健康检查。                                                                                                                |
| `.env.example`                                     | +24 行：`QDRANT_*`（6 个变量）、`BIFROST_*`（4 个变量）。                                                                                                                                             |
| `docs/reference/ENVIRONMENT.md`                    | 在第 25 节中为 `QDRANT_*` 环境变量新增 6 行。                                                                                                                                                         |
| `src/lib/memory/qdrant.ts`                         | +33 行：为 `QDRANT_HOST`/`QDRANT_PORT`/`QDRANT_API_KEY`/`QDRANT_COLLECTION`/`QDRANT_VECTOR_SIZE`/`QDRANT_HNSW_EF_CONSTRUCT`/`QDRANT_EMBEDDING_MODEL` 添加环境变量回退链（设置 → 环境变量 → 默认值）。 |
| `src/lib/memory/__tests__/qdrant-wiring.test.ts`   | +88 行：新增 9 个测试用例，用于固定环境变量回退优先级。                                                                                                                                               |
| `docs/architecture/cluster-decisions.md`（此文件） | 新增 — 可选启用 profile 的决策记录。                                                                                                                                                                  |
| `AGENTS.md`                                        | +1 行：在参考文档表中添加指向本文档的链接。                                                                                                                                                           |

**实际涉及的代码：** 4 个生产文件（`docker-compose.yml`、`qdrant.ts`、`.env.example`、`ENVIRONMENT.md`），1 个测试文件（`qdrant-wiring.test.ts`），2 个文档文件（`cluster-decisions.md`、`AGENTS.md`）。
