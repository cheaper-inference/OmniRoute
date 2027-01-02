# SQLite Runtime Resolution (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇱 [he](../../../he/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇷 [hr](../../../hr/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇾 [ms](../../../ms/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇵🇹 [pt](../../../pt/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇰🇪 [sw](../../../sw/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

OmniRoute 在启动时通过一个 5 步回退链解析其 SQLite 驱动：

1. **捆绑的 `better-sqlite3`**（通过 `package.json` 中的 `dependencies`）
   — 速度最快，使用原生二进制文件；当构建工具可用时，由 `npm install` 安装。

2. **运行时安装的 `better-sqlite3`**（位于 `~/.omniroute/runtime/`）
   — 在首次运行时延迟安装，**或者**由 `scripts/build/postinstall.mjs → scripts/postinstall.mjs` 安装。
   加载前会验证原生 `.node` 文件的魔数（ELF / Mach-O / PE），
   以防止加载损坏或平台不匹配的二进制文件。

3. **`node:sqlite`**（Node ≥22.5 标准库）— 无需原生构建；当
   两个 better-sqlite3 路径均失败时使用。功能集有限。

4. **`sql.js`**（WASM）— 最后的回退方案。可在所有环境中运行，但速度较慢，
   并且按时间间隔写入数据，而不是同步写入。

## 为什么需要这么复杂？

- **Windows EBUSY**：如果先前版本的 `better_sqlite3.node` 被正在运行的进程
  锁定，`npm install -g omniroute@latest` 可能会失败。在
  `~/.omniroute/runtime/` 中执行运行时安装可绕过全局 npm 缓存。
- **缺少构建工具**：某些环境（没有 VS Build Tools 的企业 Windows 环境、
  最小化 Docker 镜像）无法编译 `better-sqlite3`。运行时安装程序会从 npm
  注册表解析预构建二进制文件；即使该过程失败，回退驱动也能确保 OmniRoute
  仍然可以启动。
- **隔离网络系统**：如果无法访问 npm 注册表，`node:sqlite`
  或 `sql.js` 可保证基本功能。

## 魔数验证

在加载运行时安装的 `.node` 文件之前，OmniRoute 会读取前 8
个字节，并与已知的平台魔数进行匹配：

| 平台              | 字节（十六进制） | 标签        |
| ----------------- | ---------------- | ----------- |
| Linux             | `7F 45 4C 46`    | `elf`       |
| macOS 64 位大端序 | `FE ED FA CF`    | `macho`     |
| macOS 64 位小端序 | `CF FA ED FE`    | `macho-le`  |
| macOS fat（通用） | `CA FE BA BE`    | `macho-fat` |
| Windows           | `4D 5A` (MZ)     | `pe`        |

魔数不匹配 → 忽略该文件，继续执行回退链中的下一步。

## 检查活动驱动程序

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## 手动控制

```bash
# 跳过 postinstall 预热（用于快速 CI 安装）
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# 强制重新安装运行时 better-sqlite3
rm -rf ~/.omniroute/runtime
omniroute  # 将在下次启动时重新安装

# 检查当前使用的驱动
omniroute config db-info  #（如果该 CLI 命令存在）
```

## 诊断同步阻塞

使用 `better-sqlite3` 时，请在启动前设置 `OMNIROUTE_SQLITE_SLOW_MS=200`，以选择
启用同步适配器计时。默认情况下此功能关闭。已完成的操作如果耗时至少达到
该毫秒数，就会发出一条 `[SQLITE-SLOW]` 警告；每个适配器最多每十秒发出一次。
警告仅包含驱动、操作类别（`prepare`、`get`、`all`、`run`、`exec`、`pragma`、
事务或维护）以及经过的毫秒数，不包含 SQL、绑定参数、行、路径或异常文本。

这是一项诊断辅助功能，并非超时机制或查询优化。它无法报告永不返回的操作，
无法区分 CPU 工作与磁盘等待，无法识别具体 SQL，也无法观察通过原始驱动句柄
执行的操作。异步备份耗时会被刻意排除；其他 SQLite 驱动不受这项可选功能的
检测。禁用该变量会恢复不带计时包装器的原始适配器。数据库架构或已存储配置
均不会发生变化。

`/healthz` 延迟警告报告的是自上次采样以来的事件循环峰值，
而不是整个生命周期的平均值。在将阻塞归因于 SQLite 或磁盘故障之前，
请将其时间戳与慢操作警告以及主机/存储指标进行关联分析。

## 参考

实现：

- `bin/cli/runtime/magicBytes.mjs` — 二进制魔数验证辅助函数
- `bin/cli/runtime/sqliteRuntime.mjs` — 5 步运行时解析器 + 延迟安装程序
- `bin/cli/runtime/index.mjs` — 启动协调器（`warmUpRuntimes()`）
- `scripts/postinstall.mjs` — npm 安装后钩子（非致命预热）
- `src/lib/db/core.ts` — `ensureDbInitialized()` / `getDriverInfo()` 导出

## 单写入器拓扑（不支持HA ）

上面的驱动程序后备链仍然运行**一个过程**。默认SQLite OmniRoute是 a**单身作家**:

- 不要将两个OmniRoute副本附加到同一个`storage.sqlite`文件。
- 在新安装和升级后，打开数据库的第一个进程会创建或迁移它。同时打开它的同一台计算机上的任何其他OmniRoute进程（例如运行`omniroute --mcp`编辑器）都会记录它正在等待，并在第一个进程结束时继续。如果第一个进程死亡，下一个进程会立即接管。如果它处于活动状态但未在 10 分钟内完成，则等待过程会因错误而停止。等待使用数据库旁边的空文件`storage.sqlite.migration-lock`。将该文件保留在原处。
- 容器重新启动、重新创建部署、 OOM终止或HEALTHCHECK重新启动会删除每个正在进行的SSE会话。库存路径上没有会话消耗。
- 将缓慢的`/healthz`视为死亡的 Orchestrator 活跃度将杀死唯一的副本。更喜欢TCP活跃度+ HTTP `/healthz`就绪度。请参阅[Docker指南—可用性](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica)和[Kubernetes 探针建议](./MONITORING_GUIDE.md#kubernetes-probe-recommendations)。
