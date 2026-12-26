# Contributing to OmniRoute (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md)

---

感謝您有興趣貢獻！本指南涵蓋了您入門所需的一切。

如需正式的每次變更工作流程，請從
[貢獻黃金路徑](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) 開始。它將提供者、路由、
UI/UX、i18n、CLI、資料庫和建置/部署變更對應到其合約、重點測試、CI
覆蓋率以及協調步驟。

---

## 開發設定

### 先決條件

- **Node.js** `>=22.22.2 <23`或`>=24.0.0 <27` （建議：24 LTS）
- **新專案管理**+

> **Windows與節點 24：**使用目前的 24 LTS補丁版本（至少 24.20.0）。當`--test-force-exit`關閉進程時，早期版本可能會在成功測試後中止。 Node 的[Windows libuv 修復](https://github.com/nodejs/node/pull/61999)解決了這個運行時崩潰問題；保持測試斷言和執行程式退出檢查處於啟用狀態。

- **git**

### 克隆並安裝

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

使用帶有自己的依賴關係樹的 checkout 進行安裝。若要符合CI的 npm 版本，請使用[config/ci/toolchain.json](../../../config/ci/toolchain.json)中的 pin。

`setup:dev`準備鎖定的Bun可執行文件，驗證已安裝的本機運行時，同步`.env`並安裝 Husky 掛鉤。在本地運行整合套件之前準備OpenCode可執行檔。

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### 環境變數

運行`npm run env:sync`以從模板建立`.env`或新增缺少的條目。它為新環境產生機器ID salt 並保留現有值。伺服器在首次啟動時提供JWT和API密鑰。

發展的關鍵變數：

| 多變的                 | 發展預設                 | 描述                                                                 |
| ---------------------- | ------------------------ | -------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | 伺服器連接埠                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | 前端基礎URL                                                          |
| `JWT_SECRET`           | （啟動時產生）           | JWT簽名秘籍                                                          |
| `INITIAL_PASSWORD`     | _（未設定）_             | 可選的首次啟動密碼；未設定入職精靈（日誌關閉環回中的一次性引導令牌） |
| `APP_LOG_LEVEL`        | `info`                   | 日誌詳細級別                                                         |

### 儀表板設定

儀表板提供UI功能切換，也可以透過環境變數進行設定：

| 設定位置  | 切換         | 描述                   |
| --------- | ------------ | ---------------------- |
| 設定→高級 | 偵錯模式     | 啟用調試請求日誌（UI） |
| 設定→常規 | 側邊欄可見性 | Show/hide側邊欄部分    |

這些設定儲存在資料庫中並在重新啟動後保留，並在設定時覆蓋環境變數預設值。

### 本地運行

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

貢獻者建置執行僅編譯驗證：它不會組裝獨立發行版或建置可選的本機打包資產。當您需要驗證可交付的捆綁包時，請使用常規生產版本。

### 建置輸出佈局

| 目錄      | 內容                                                           | 履帶式 |
| --------- | -------------------------------------------------------------- | ------ |
| `src/`    | 申請來源（TypeScript / TSX）                                   | 是的   |
| `.build/` | 中間— `next build`輸出（gitignored、 `distDir = .build/next`） | 不     |
| `dist/`   | 由`assembleStandalone`組裝的可交付捆綁包— （gitignored）       | 不     |

建置管道是單通道：

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release`另外先清理兩個目錄並寫入`dist/BUILD_SHA` (= `git rev-parse --short HEAD`) 作為部署完整性哨兵。

`npm run build:contributor`使用僅後端建置設定檔。它在建置時暫時存根儀表板UI文件，保留API路由處理程序，並在建置後恢復原始檔案。使用`npm run build`進行影響儀表板UI變更或進行完整發布驗證；貢獻者設定檔不能取代發布版本。

> **VPS部署注意事項：**遠端映像目錄`/usr/lib/node_modules/omniroute/app/`未更改。部署技能將`dist/`的內容rsync到其中。僅移動了倉庫內建置輸出路徑（`app/` → `dist/`）。

預設URLs：

- **儀表板**： `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git 工作流程

> ⚠️ **絕對不要直接提交到 `main`。** 請一律使用功能分支。
>
> **PR 基底：** 以作用中的 `release/vX.Y.Z` 分支為目標（不是 `main`）。請參閱
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) 以了解
> 每分支一版本 + 出貨時打標籤的模型。

```bash
# 從作用中的 release 分支頂端建立分支（範例：release/v3.8.49）
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... 進行變更 ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# 開啟 Pull Request，base = release/v3.8.49
```

### 分支命名

| Prefix      | Purpose          |
| ----------- | ---------------- |
| `feat/`     | 新功能           |
| `fix/`      | 錯誤修正         |
| `refactor/` | 程式碼重構       |
| `docs/`     | 文件變更         |
| `test/`     | 新增/修正測試    |
| `chore/`    | 工具、CI、相依性 |

### 提交訊息

請遵循 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

範圍（v3.8）：`db`、`sse`、`oauth`、`dashboard`、`api`、`cli`、`docker`、`ci`、`mcp`、`a2a`、`memory`、`skills`、`cloud-agent`、`guardrails`、`compression`、`auto-combo`、`resilience`、`providers`、`executors`、`translator`、`domain`、`authz`。

---

## 運行測試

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

覆蓋範圍註記：

- `npm run test:coverage`在運行`c8`之前清除`coverage/` 。它測量主要單元測試套件的來源覆蓋率，不包括`tests/**`，但包括`open-sse/**`。
- 它的`--check-coverage`標誌強制執行 60% statements/lines/functions/branches.這是[`AGENTS.md`](../../../AGENTS.md)中硬規則 9 的絕對下限，而不是決定拉取請求的欄位。
- 阻塞條是覆蓋棘輪： [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json)中的`coverage.*`指標，由CI判斷**覆蓋範圍**查看。從該文件而不是從文件中讀取當前值：該版本使用`npm run quality:ratchet -- --update`來收緊它們。通過 60% 下限的運轉仍可能導致棘輪失效。
- 在典型的開發機器上，整體`npm run test:coverage`可能無法完成。整個套件寫入了數十 GB 的原始 V8 覆蓋範圍， `c8`在運行結束時折疊了所有這些內容。 CI不會那樣運作。每個單元分片都會折疊自己的覆蓋範圍，並且覆蓋作業將分片結果合併到一份報告中（ [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ，「單元覆蓋範圍：每個分片合併」和「覆蓋範圍棘輪在`test-coverage`中運行」部分）。
- 若要讀取決定拉取請求的結果，請開啟其**覆蓋範圍**查看。工作摘要包含覆蓋率報告和棘輪結果， `coverage-report`工件包含`coverage-summary.json`和`coverage-report.md`。只有當每個單元分片運行並通過時，作業才會運行。在草稿拉取請求中，在拉取請求中， CI分類為沒有代碼更改，或者在紅色分片之後，**覆蓋範圍**顯示為已跳過，沒有摘要或工件。在更改程式碼並從此儲存庫的分支開啟的非草稿拉取請求中，**PR覆蓋評論**作業將報告作為評論發布。當 Coverage 未運作時，此評論表示覆蓋工件不可用。
- 如果PR更改`src/`、 `open-sse/`、 `electron/`或`bin/`中的生產代碼，則它必須在同一PR中新增或更新自動化測試
- `npm run coverage:report`從最新的覆蓋運行中列印詳細的逐個文件報告
- `npm run test:coverage:legacy`保留舊指標以進行歷史比較
- 請參閱`docs/ops/COVERAGE_PLAN.md`以了解分階段覆蓋範圍改善路線圖

### 拉取請求要求

在打開PR之前，請使用[貢獻黃金路徑](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)針對您更改的內容執行聚焦循環。完整的單元套件（在CI中分片，請參閱[`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ）、 Vitest、覆蓋層和棘輪（請參閱上面的“覆蓋率註釋”）以及生產構建是CI的責任—在本地運行它們不會添加PR檢查不會給您的任何信號，並且在較小的機器上它可以使主機（#8084）：

- 運行涵蓋您的更改的測試文件： `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- 運行`npm run lint`
- 每當生產程式碼發生變化時，在同一個PR中包含或更新自動化測試
- 在`node:test`檔案中，將每個頂級`await` （例如`await import(...)`）放在第一個`test()` / `describe()`之前：在`--test-force-exit`下，在它之後註冊的測試永遠不會靜默運行（#18045；由`npm run check:test-tla-order`強制執行）
- 當生產程式碼變更時，在PR描述中包含更改或新增的測試文件
- 當在CI中配置項目機密時，在PR上檢查SonarQube結果

目前測試狀態：** 122個單元測試文件**覆蓋：

- 提供者翻譯器和格式轉換
- 速率限制、斷路器和彈性
- 語意快取、冪等性、進度追蹤
- 資料庫操作與架構（21個DB模組）
- OAuth流程與身份驗證
- API端點驗證（Zod v4）
- MCP伺服器工具和範圍實施
- 記憶和技能係統

---

## 程式碼風格

- **ESLint** — 在提交前執行 `npm run lint`
- **Prettier** — 透過 `lint-staged` 在提交時自動格式化（2 個空格、分號、雙引號、100 字元寬度、es5 尾隨逗號）
- **TypeScript** — 所有 `src/` 程式碼使用 `.ts`/`.tsx`；`open-sse/` 使用 `.ts`/`.js`；使用 TSDoc（`@param`、`@returns`、`@throws`）撰寫文件
- **禁止 `eval()`** — ESLint 強制執行 `no-eval`、`no-implied-eval`、`no-new-func`
- **Zod 驗證** — 所有 API 輸入驗證皆使用 Zod v4 schema
- **命名**：檔案 = camelCase/kebab-case，元件 = PascalCase，常數 = UPPER_SNAKE

### 錯誤處理 / 空的 catch 區塊

絕不留下未說明的 `catch`。將其歸類為以下兩類之一（落實「絕不在 SSE 串流中默默吞掉錯誤」這條硬性規則）：

- **刻意為之（我們自己的盡力而為清理/遙測）** — 這裡的失敗是預期且無害的；加入一行理由註解，不記錄日誌（在每個請求上記錄日誌正是此慣例所要避免的雜訊）。

  ```ts
  } catch {} // 在客戶端斷線後關閉已關閉的控制器是預期行為
  ```

- **應記錄日誌（外部/呼叫方提供的程式碼，或吞掉錯誤會改變控制流程）** — 保留 catch（絕不讓它中斷串流），但發出帶有上下文的 `console.debug`/`warn`，以便發現失敗。

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

請參閱 `open-sse/utils/stream.ts` 與 `open-sse/utils/streamHandler.ts` 以取得應用範例。

---

## 專案結構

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

## 新增提供者

### 步驟 1：註冊提供者常數

新增至 `src/shared/constants/providers.ts` — 在模組載入時會進行 Zod 驗證。

### 步驟 2：新增執行器（如果需要自訂邏輯）

在 `open-sse/executors/your-provider.ts` 中建立執行器，擴展基礎執行器。

### 步驟 3：新增轉譯器（如果非 OpenAI 格式）

在 `open-sse/translator/` 中建立請求/回應轉譯器。

### 步驟 4：新增 OAuth 設定（如果是基於 OAuth）

在 `src/lib/oauth/constants/oauth.ts` 中新增 OAuth 認證資訊，並在 `src/lib/oauth/services/` 中新增服務。

如果上游提供者在其公開 CLI / 瀏覽器 bundle 中散佈公開的 OAuth client_id/secret 或 Firebase Web API key，**請勿**將其嵌入為字串常值。請使用來自 `open-sse/utils/publicCreds.ts` 的 `resolvePublicCred()`，並將遮蔽的位元組項目新增至 `EMBEDDED_DEFAULTS`。完整的強制性工作流程記錄在 [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)。

在處理常式/執行器內部，傳遞至用戶端的錯誤訊息必須經過來自 `open-sse/utils/error.ts` 的 `buildErrorBody()` / `sanitizeErrorMessage()` — 絕不要在回應主體中放置原始的 `err.stack` 或 `err.message`。請參閱 [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)。

### 步驟 5：註冊模型

在 `open-sse/config/providerRegistry.ts` 中新增模型定義。

### 步驟 6：新增測試

在 `tests/unit/` 中撰寫單元測試，至少涵蓋：

- 提供者註冊
- 請求/回應轉譯
- 錯誤處理

---

## 10 分鐘內修復免費方案

1. 開啟提供者的官方頁面。複製顯示更改的句子或JSON欄位。
2. 尋找`open-sse/config/freeModelCatalog.data.ts`中的行。根據需要更新`monthlyTokens`、 `freeType`或IDs 。使用URL、日期和報價更新`// evidence:`註釋。將`FREE_CATALOG_CURATED_AT`設定為您檢查來源的日期。
3. 對於仍授予免費存取權限的行，請使用更新的提供者和模型IDs以及官方來源URL運行幫助程式。

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   將JSON加入`config/quality/free-catalog-evidence.json`中的`evidence`數組，取代該行的任何條目。如果需要，請在每個`TODO`中填寫原始碼摘錄、摘要、限制以及您的姓名或GitHub句柄。從`debt`中刪除該行的舊金鑰（如果存在）。刪除已刪除、重新命名或標記為`discontinued`模型IDs的過時記錄。

4. 在同一個PR中，更新`scripts/quality/catalog-drift/manifest.json`中提供者的探針。更新預期短語或JSON斷言、 `excerpt.sha256_16`和`backs`如果適用）。如果提供者沒有探測器，請新增探測器。使用公共GET存取提供者自己的網域上的頁面或API 。如果今天的來源與目錄相矛盾並且修復必須等待，請不要更改`backs`來隱藏它。在問題和PR描述中這麼說。如果在問題結束後偵測器仍然偵測到相同的更改，則偵測器會評論偵測器仍然看到舊的基線。
5. 運行兩項檢查。

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. 打開PR並將`Closes #<issue>`添加到其描述中。

[報告免費計劃的變更](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml)。啟用問題寫入後，每日偵測器會開啟任何人都可以擷取的`catalog-drift`問題。

---

## Pull Request 檢查清單

- [ ] 測試通過（`npm test`）
- [ ] Lint 檢查通過（`npm run lint`）
- [ ] 建置成功（`npm run build`）
- [ ] 已為新的公開函式與介面新增 TypeScript 類型
- [ ] 沒有硬編碼的密鑰或備援值
- [ ] 公開的上游憑證透過 `resolvePublicCred()` 嵌入（請參閱 [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)），絕不以字面值形式嵌入
- [ ] 錯誤回應透過 `buildErrorBody()` / `sanitizeErrorMessage()` 處理——回應主體中不得包含原始堆疊追蹤（請參閱 [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md)）
- [ ] Shell 命令（`exec` / `spawn`）透過 `env` 傳遞執行階段值，而非使用字串插值
- [ ] 所有輸入均使用 Zod schema 進行驗證
- [ ] 若有面向使用者的變更，已在 `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` 下新增變更日誌**片段**（請參閱 [`changelog.d/README.md`](../../../changelog.d/README.md)）——請**勿**直接編輯 `CHANGELOG.md`；片段會在發布時彙整，且各 PR 之間永遠不會發生衝突
- [ ] 已更新文件（如適用）
- [ ] 未新增任何 CodeQL / Secret-Scanning 警示，或每個警示均已附上引用相關 `docs/security/` 文件的技術理由並予以駁回
- [ ] 會產生子行程的路由（`/api/mcp/`、`/api/cli-tools/runtime/`）已在 `src/server/authz/routeGuard.ts` 中分類為 `isLocalOnlyPath()`——請參閱[硬性規則 #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] 提交訊息中不得包含 AI／機器人的 `Co-authored-by` 尾註（硬性規則 #16）——若重用了人類協作者的工作，應使用標準的 `Co-authored-by: Name <email>` 尾註予以署名

---

## 發布

版本發布作業是透過 `/generate-release` 工作流程管理。建立新的 GitHub Release 時，套件會透過 GitHub Actions **自動發布至 npm**。

針對 VPS 部署，請使用 `npm run build:release`（而非 `npm run build`）—它會執行乾淨的
重新建置、將套件組合檔組裝至 `dist/`，並寫入 `dist/BUILD_SHA` 標記檔。
接著使用 `/deploy-vps-*-cc` 技能，這些技能會將 `dist/` rsync 至遠端的 `app/` 目錄。

---

## 尋求協助

- **建築學**：參見[`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API參考**：參見[`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **安全文件**: [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **營運文件**： [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **問題**： [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
