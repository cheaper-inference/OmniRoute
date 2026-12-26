# Contributing to OmniRoute (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

感谢您对贡献的兴趣！本指南涵盖了入门所需的一切内容。

有关官方的每次更改工作流程，请从
[贡献黄金路径](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) 开始。它映射了提供者、路由、
UI/UX、i18n、CLI、数据库和构建/部署更改到其合同、重点测试、CI
覆盖率和协调步骤。

---

## 开发设置

### 先决条件

- **Node.js** `>=22.22.2 <23`或`>=24.0.0 <27` （推荐：24 LTS）
- **新项目管理**+

> **Windows与节点 24：**使用当前的 24 LTS补丁版本（至少 24.20.0）。当`--test-force-exit`关闭进程时，早期版本可能会在成功测试后中止。 Node 的[Windows libuv 修复](https://github.com/nodejs/node/pull/61999)解决了这个运行时崩溃问题；保持测试断言和运行程序退出检查处于启用状态。

- **git**

### 克隆并安装

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

使用带有自己的依赖关系树的 checkout 进行安装。要匹配CI的 npm 版本，请使用[config/ci/toolchain.json](../../../config/ci/toolchain.json)中的 pin。

`setup:dev`准备锁定的Bun可执行文件，验证已安装的本机运行时，同步`.env`并安装 Husky 挂钩。在本地运行集成套件之前准备OpenCode可执行文件。

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### 环境变量

运行`npm run env:sync`以从模板创建`.env`或添加缺失的条目。它为新环境生成机器ID salt 并保留现有值。服务器在首次启动时提供JWT和API密钥。

发展的关键变量：

| 多变的                 | 发展默认                 | 描述                                                                 |
| ---------------------- | ------------------------ | -------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | 服务器端口                                                           |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | 前端基础URL                                                          |
| `JWT_SECRET`           | （启动时生成）           | JWT签名秘籍                                                          |
| `INITIAL_PASSWORD`     | _（未设置）_             | 可选的首次启动密码；未设置入职向导（日志关闭环回中的一次性引导令牌） |
| `APP_LOG_LEVEL`        | `info`                   | 日志详细级别                                                         |

### 仪表板设置

仪表板提供UI功能切换，也可以通过环境变量进行配置：

| 设置位置  | 切换         | 描述                   |
| --------- | ------------ | ---------------------- |
| 设置→高级 | 调试模式     | 启用调试请求日志（UI） |
| 设置→常规 | 侧边栏可见性 | Show/hide侧边栏部分    |

这些设置存储在数据库中并在重新启动后保留，并在设置时覆盖环境变量默认值。

### 本地运行

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

贡献者构建执行仅编译验证：它不会组装独立发行版或构建可选的本机打包资产。当您需要验证可交付的捆绑包时，请使用常规生产版本。

### 构建输出布局

| 目录      | 内容                                                           | 履带式 |
| --------- | -------------------------------------------------------------- | ------ |
| `src/`    | 申请来源（TypeScript / TSX）                                   | 是的   |
| `.build/` | 中间— `next build`输出（gitignored、 `distDir = .build/next`） | 不     |
| `dist/`   | 由`assembleStandalone`组装的可交付捆绑包— （gitignored）       | 不     |

构建管道是单通道：

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release`另外首先清理两个目录并写入`dist/BUILD_SHA` (= `git rev-parse --short HEAD`) 作为部署完整性哨兵。

`npm run build:contributor`使用仅后端构建配置文件。它在构建时临时存根仪表板UI文件，保留API路由处理程序，并在构建后恢复原始文件。使用`npm run build`进行影响仪表板UI更改或进行完整发布验证；贡献者配置文件不能替代发布版本。

> **VPS部署注意事项：**远程映像目录`/usr/lib/node_modules/omniroute/app/`未更改。部署技能将`dist/`的内容rsync到其中。仅移动了仓库内构建输出路径（`app/` → `dist/`）。

默认URLs：

- **仪表板**： `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git 工作流

> ⚠️ **绝 NEVER 直接提交到 `main`。** 始终使用功能分支。
>
> **PR 基准分支：**目标应为当前活动的 `release/vX.Y.Z` 分支（而不是 `main`）。有关
> release-per-branch + tag-at-ship 模型，请参阅
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md)。

```bash
# 从当前活动的 release tip 创建分支（示例：release/v3.8.49）
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... 进行更改 ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# 创建一个基准分支为 release/v3.8.49 的 Pull Request
```

### 分支命名

| 前缀        | 用途             |
| ----------- | ---------------- |
| `feat/`     | 新功能           |
| `fix/`      | Bug 修复         |
| `refactor/` | 代码重构         |
| `docs/`     | 文档更改         |
| `test/`     | 添加/修复测试    |
| `chore/`    | 工具、CI、依赖项 |

### 提交消息

遵循 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

作用域（v3.8）：`db`、`sse`、`oauth`、`dashboard`、`api`、`cli`、`docker`、`ci`、`mcp`、`a2a`、`memory`、`skills`、`cloud-agent`、`guardrails`、`compression`、`auto-combo`、`resilience`、`providers`、`executors`、`translator`、`domain`、`authz`。

---

## 运行测试

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

覆盖范围注释：

- `npm run test:coverage`在运行`c8`之前清除`coverage/` 。它测量主要单元测试套件的源覆盖率，不包括`tests/**`，但包括`open-sse/**`。
- 它的`--check-coverage`标志强制执行 60% statements/lines/functions/branches.这是[`AGENTS.md`](../../../AGENTS.md)中硬规则 9 的绝对下限，而不是决定拉取请求的栏。
- 阻塞条是覆盖棘轮： [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json)中的`coverage.*`指标，由CI判断**覆盖范围**查看。从该文件而不是从文档中读取当前值：该版本使用`npm run quality:ratchet -- --update`收紧它们。通过 60% 下限的运行仍可能导致棘轮失效。
- 在典型的开发机器上，整体`npm run test:coverage`可能无法完成。整个套件写入了数十 GB 的原始 V8 覆盖范围， `c8`在运行结束时折叠了所有这些内容。 CI不会那样运行。每个单元分片都会折叠自己的覆盖范围，并且覆盖作业将分片结果合并到一份报告中（ [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ，“单元覆盖范围：每个分片合并”和“覆盖范围棘轮在`test-coverage`中运行”部分）。
- 要读取决定拉取请求的结果，请打开其**覆盖范围**查看。工作摘要包含覆盖率报告和棘轮结果， `coverage-report`工件包含`coverage-summary.json`和`coverage-report.md`。仅当每个单元分片运行并通过时，作业才会运行。在草稿拉取请求中，在拉取请求中， CI分类为没有代码更改，或者在红色分片之后，**覆盖范围**显示为已跳过，没有摘要或工件。在更改代码并从此存储库的分支打开的非草稿拉取请求中，**PR覆盖评论**作业将报告作为评论发布。当 Coverage 未运行时，该评论表示覆盖工件不可用。
- 如果PR更改`src/`、 `open-sse/`、 `electron/`或`bin/`中的生产代码，则它必须在同一PR中添加或更新自动化测试
- `npm run coverage:report`从最新的覆盖运行中打印详细的逐个文件报告
- `npm run test:coverage:legacy`保留旧指标以进行历史比较
- 请参阅`docs/ops/COVERAGE_PLAN.md`了解分阶段覆盖范围改进路线图

### 拉取请求要求

在打开PR之前，请使用[贡献黄金路径](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)针对您更改的内容运行聚焦循环。完整的单元套件（在CI中分片，请参阅[`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ）、 Vitest、覆盖层和棘轮（请参阅上面的“覆盖率注释”）以及生产构建是CI的责任—在本地运行它们不会添加PR检查不会给您的任何信号，并且在较小的机器上它可以使主机饱和（#8084）：

- 运行涵盖您的更改的测试文件： `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- 运行`npm run lint`
- 每当生产代码发生变化时，在同一个PR中包含或更新自动化测试
- 在`node:test`文件中，将每个顶级`await` （例如`await import(...)`）放在第一个`test()` / `describe()`之前：在`--test-force-exit`下，在它之后注册的测试永远不会静默运行（#18045；由`npm run check:test-tla-order`强制执行）
- 当生产代码更改时，在PR描述中包含更改或添加的测试文件
- 当在CI中配置项目机密时，在PR上检查SonarQube结果

目前测试状态：** 122个单元测试文件**覆盖：

- 提供者翻译器和格式转换
- 速率限制、断路器和弹性
- 语义缓存、幂等性、进度跟踪
- 数据库操作和架构（21个DB模块）
- OAuth流程和身份验证
- API端点验证（Zod v4）
- MCP服务器工具和范围实施
- 记忆和技能系统

---

## 代码风格

- **ESLint** — 提交前运行 `npm run lint`
- **Prettier** — 提交时通过 `lint-staged` 自动格式化（2 个空格、分号、双引号、100 字符宽度、es5 尾随逗号）
- **TypeScript** — 所有 `src/` 代码均使用 `.ts`/`.tsx`；`open-sse/` 使用 `.ts`/`.js`；使用 TSDoc（`@param`、`@returns`、`@throws`）编写文档
- **禁止使用 `eval()`** — ESLint 强制执行 `no-eval`、`no-implied-eval`、`no-new-func`
- **Zod 验证** — 所有 API 输入验证均使用 Zod v4 schema
- **命名**：文件 = camelCase/kebab-case，组件 = PascalCase，常量 = UPPER_SNAKE

### 错误处理 / 空 catch 块

绝不要留下未作说明的 `catch`。将其归入以下两类之一（以此落实
“绝不能静默吞掉 SSE 流中的错误”这一硬性规则）：

- **有意为之（我们自己的尽力清理/遥测）** — 此处失败是预期且
  无害的；添加一行说明原因的注释，无需记录日志（此约定旨在避免
  每个请求都记录日志所产生的噪声）。

  ```ts
  } catch {} // 客户端断开连接后关闭已关闭的控制器属于预期情况
  ```

- **应记录日志（外部/调用方提供的代码，或吞掉错误会改变控制流）** — 保留
  catch（绝不能让它中断流），但应输出包含上下文的 `console.debug`/`warn`，以便
  能够发现该失败。

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure 回调错误：", e);
  }
  ```

有关实际应用示例，请参阅 `open-sse/utils/stream.ts` 和 `open-sse/utils/streamHandler.ts`。

---

## 项目结构

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## 添加新提供者

### 步骤 1：注册提供者常量

添加到 `src/shared/constants/providers.ts`——在模块加载时通过 Zod 验证。

### 步骤 2：添加执行器（如需自定义逻辑）

在 `open-sse/executors/your-provider.ts` 中创建继承基础执行器的执行器。

### 步骤 3：添加转换器（如果不是 OpenAI 格式）

在 `open-sse/translator/` 中创建请求/响应转换器。

### 步骤 4：添加 OAuth 配置（如果基于 OAuth）

在 `src/lib/oauth/constants/oauth.ts` 中添加 OAuth 凭据，并在 `src/lib/oauth/services/` 中添加服务。

如果上游提供者在其公开 CLI / 浏览器包中分发公共 OAuth client_id/secret 或 Firebase Web API 密钥，**不要**将其作为字符串字面量嵌入。请使用 `open-sse/utils/publicCreds.ts` 中的 `resolvePublicCred()`，并向 `EMBEDDED_DEFAULTS` 添加一个掩码字节条目。完整的强制工作流程记录在 [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) 中。

在处理程序/执行器内部，发送到客户端的错误消息必须通过 `open-sse/utils/error.ts` 中的 `buildErrorBody()` / `sanitizeErrorMessage()` 处理——切勿将原始 `err.stack` 或 `err.message` 放入 Response 正文。请参阅 [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)。

### 步骤 5：注册模型

在 `open-sse/config/providerRegistry.ts` 中添加模型定义。

### 步骤 6：添加测试

在 `tests/unit/` 中编写单元测试，至少涵盖：

- 提供者注册
- 请求/响应转换
- 错误处理

---

## 10 分钟内修复免费方案

1. 打开提供者的官方页面。复制显示更改的句子或JSON字段。
2. 查找`open-sse/config/freeModelCatalog.data.ts`中的行。根据需要更新`monthlyTokens`、 `freeType`或IDs 。使用URL、日期和报价更新`// evidence:`注释。将`FREE_CATALOG_CURATED_AT`设置为您检查源的日期。
3. 对于仍授予免费访问权限的行，请使用更新的提供程序和模型IDs以及官方源URL运行帮助程序。

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   将JSON添加到`config/quality/free-catalog-evidence.json`中的`evidence`数组，替换该行的任何条目。如果需要，请在每个`TODO`中填写源代码摘录、摘要、限制以及您的姓名或GitHub句柄。从`debt`中删除该行的旧密钥（如果存在）。删除已删除、重命名或标记为`discontinued`模型IDs的过时记录。

4. 在同一个PR中，更新`scripts/quality/catalog-drift/manifest.json`中提供者的探针。更新预期短语或JSON断言、 `excerpt.sha256_16`和`backs`如果适用）。如果提供者没有探测器，请添加探测器。使用公共GET访问提供者自己的域上的页面或API 。如果今天的源与目录相矛盾并且修复必须等待，请不要更改`backs`来隐藏它。在问题和PR描述中这么说。如果在问题结束后探测器仍然检测到相同的更改，则探测器会评论说探测器仍然看到旧的基线。
5. 运行两项检查。

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. 打开PR并将`Closes #<issue>`添加到其描述中。

[报告免费计划的变更](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml)。启用问题写入后，每日检测器会打开任何人都可以拾取的`catalog-drift`问题。

---

## 拉取请求检查清单

- [ ] 测试通过（`npm test`）
- [ ] 代码检查通过（`npm run lint`）
- [ ] 构建成功（`npm run build`）
- [ ] 已为新的公共函数和接口添加 TypeScript 类型
- [ ] 不包含硬编码的密钥或回退值
- [ ] 公共上游凭据通过 `resolvePublicCred()` 嵌入（参见 [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)），绝不使用字面量
- [ ] 错误响应通过 `buildErrorBody()` / `sanitizeErrorMessage()` 处理——响应正文中不得包含原始堆栈跟踪（参见 [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)）
- [ ] Shell 命令（`exec` / `spawn`）通过 `env` 传递运行时值，而不是使用字符串插值
- [ ] 所有输入均使用 Zod schema 进行验证
- [ ] 对于面向用户的更改，已在 `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` 下添加变更日志**片段**（参见 [`changelog.d/README.md`](../../../changelog.d/README.md)）——请勿直接编辑 `CHANGELOG.md`；片段会在发布时聚合，并且不同 PR 之间绝不会发生冲突
- [ ] 文档已更新（如适用）
- [ ] 未引入新的 CodeQL / Secret-Scanning 警报，或者每个警报均已驳回，并提供了引用相关 `docs/security/` 文档的技术理由
- [ ] 会生成子进程的路由（`/api/mcp/`、`/api/cli-tools/runtime/`）已在 `src/server/authz/routeGuard.ts` 中归类为 `isLocalOnlyPath()`——参见[硬性规则 #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] 提交消息中不包含 AI/机器人 `Co-authored-by` 尾注（硬性规则 #16）——若复用了人类协作者的工作，则使用标准的 `Co-authored-by: Name <email>` 尾注注明其贡献

---

## 发布

发布通过 `/generate-release` 工作流进行管理。创建新的 GitHub Release 后，软件包会通过 GitHub Actions **自动发布到 npm**。

对于 VPS 部署，请使用 `npm run build:release`（而不是 `npm run build`）——该命令会执行全新构建，将软件包组装到 `dist/` 中，并写入 `dist/BUILD_SHA` 标记文件。
然后使用 `/deploy-vps-*-cc` 技能，通过 rsync 将 `dist/` 同步到远程 `app/` 目录。

---

## 寻求帮助

- **建筑学**：参见[`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API参考**：参见[`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **安全文档**: [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **运营文档**： [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **问题**： [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
