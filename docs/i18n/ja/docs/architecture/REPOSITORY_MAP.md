# Repository Map (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **何がどこに存在するか: 追跡されたすべての最上位ディレクトリとルート ファイル。目的は 1 行です。**
>
> このマップを使用してコードベースを参照し、専用ドキュメントへのリンクをたどります。ファイル数は`git ls-files`から取得され、ほぼすべてのリリースで変更されます。それらを桁違いのものとして扱います。

## 最上位ツリー

```
OmniRoute/
├── src/              # Next.js 16 app: dashboard, /api and /v1 routes, server libs, domain, i18n
├── open-sse/         # Streaming engine workspace (@omniroute/open-sse): handlers, executors, translator, services, MCP server
├── packages/         # npm workspaces: ui-kit (vendored Keak CI UI Kit) and browser-pool
├── @omniroute/       # Separately published npm packages (OpenCode plugins and provider)
├── bin/              # Published `omniroute` CLI, MCP/bridge entry points, self-host ops scripts (*.sh)
├── electron/         # Desktop app (Electron main/preload + helpers + icons)
├── public/           # Static assets served by Next.js (provider logos, PWA icons, sw.js, openapi.yaml copy)
├── skills/           # Agent Skills (SKILL.md) served by /api/agent-skills, MCP and A2A
├── tests/            # All test suites: unit, integration, e2e, homolog, fixtures, snapshots
├── scripts/          # Build, quality gates, i18n, release, ops, perf and one-off scripts (allow-listed subfolders)
├── config/           # Versioned config: i18n, payload rules, CLI manifest, quality-gate baselines, release inventories
├── changelog.d/      # Per-PR changelog fragments, aggregated into CHANGELOG.md at release time
├── docs/             # Public documentation (served at /docs via Fumadocs) + translated mirrors in docs/i18n/
├── examples/         # Example plugins and quickstart clients
├── deploy/           # Kubernetes deployment: Helm chart + Kustomize base/overlays
├── docker/           # Auxiliary container images (not the main image, which is the root Dockerfile)
├── contrib/          # Community recipes: Podman quadlets, VPS compose, Windows launchers, session-sync note
├── .github/          # GitHub Actions workflows, composite actions, issue/PR templates, CODEOWNERS, labels
├── .husky/           # Tracked git hooks: commit-msg, pre-commit, pre-push
├── .vale/            # Vale prose-lint vocabulary (styles/Vocab/OmniRoute/accept.txt)
├── .vscode/          # Shared VS Code workspace settings (settings.json)
└── (root files — see below)
```

ローカル、生成された、またはプライベート パス (すべて gitignored、決してコミットされず、詳細は説明しません):

```
node_modules/            # npm dependencies
.build/                  # Next.js build output (default distDir .build/next, see next.config.mjs)
dist/                    # npm staging directory assembled by scripts/build/prepublish.ts
.source/                 # fumadocs-mdx output that feeds the /docs viewer
.husky/_/                # Husky runtime generated on install (core.hooksPath target)
coverage/ logs/ test-results/ playwright-report/   # coverage, runtime logs, Playwright output
.env                     # local secrets generated from .env.example
_*/                      # private local-only folders (anchored /_* ignore); never tracked
.claude/ .agents/        # local AI-assistant state and skills; never tracked
```

---

## ルートファイル

リポジトリ ルート (`git ls-files | grep -v /`) にあるすべての追跡ファイル。機能ごとにグループ化されています。

### プロジェクトのドキュメント

| ファイル                 | 目的                                                                              |
| ------------------------ | --------------------------------------------------------------------------------- |
| `README.md`              | ランディング ページ: 機能の概要、クイック スタート、インストール方法              |
| `CHANGELOG.md`           | リリースごとの変更ログ ( `changelog.d/`のフラグメントがここに組み込まれています)  |
| `ROADMAP.md`             | 公開ロードマップ                                                                  |
| `LICENSE`                | MITライセンス                                                                     |
| `THIRD_PARTY_NOTICES.md` | バンドルされたサードパーティ コード (wreq-js バインディングなど) に関する注意事項 |
| `CONTRIBUTING.md`        | 寄稿者ガイド: セットアップ、従来のコミット、テスト マトリックス、 PRフロー        |
| `SECURITY.md`            | 脆弱性報告ポリシー                                                                |
| `CODE_OF_CONDUCT.md`     | コミュニティの行動に対する期待                                                    |
| `llm.txt`                | LLMクローラーとアシスタントのプレーンテキストのプロジェクト概要                   |

### AIアシスタントによる指示

| ファイル    | 目的                                                                                 |
| ----------- | ------------------------------------------------------------------------------------ |
| `AGENTS.md` | すべてのAIアシスタントにとって唯一の信頼できる情報源: 規約、品質ゲート、厳格なルール |
| `CLAUDE.md` | Claude Code– 固有のデルタ。 `AGENTS.md`をインポートします                            |
| `GEMINI.md` | ジェミニ特有のデルタ。 `AGENTS.md`をポイントバックします                             |

ネストされたガイドも、説明するコードの隣に存在します: `open-sse/services/AGENTS.md`および`src/lib/db/AGENTS.md`。

### パッケージマニフェストとノードツールチェーン

| ファイル                   | 目的                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `package.json`             | npm マニフェスト: スクリプト、依存関係、 `engines`、 `workspaces`、公開された`files` |
| `package-lock.json`        | ロックされた依存関係ツリー                                                           |
| `pnpm-workspace.yaml`      | pnpm ワークスペース リスト (`packages/*`、 `open-sse`) とネイティブ ビルド許可リスト |
| `.npmrc` / `.npmignore`    | npm 設定とパブリッシュの除外                                                         |
| `.node-version` / `.nvmrc` | バージョンマネージャー用のノードバージョンピン                                       |
| `flake.nix` / `flake.lock` | Nix 開発シェルとそのロック                                                           |
| `Makefile`                 | npm スクリプトに委任する`make`ショートカット                                         |

### TypeScript、 Next.jsおよびドキュメントのビルド

| ファイル                                  | 目的                                                                               |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | 基本TypeScript構成およびパス エイリアス (`@/*`、 `@omniroute/open-sse`)            |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core`スライス                                                   |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (厳密な`noImplicitAny`) スライス               |
| `tsconfig.typecheck-api.json`             | API ルートのタイプチェック スライス (`scripts/check/check-api-typecheck.mjs`)      |
| `tsconfig.typecheck-dashboard.json`       | ダッシュボード タイプチェック スライス (`npm run check:dashboard-typecheck`)       |
| `tsconfig.build.json`                     | プロダクションタイプチェック (`npm run typecheck:build`、 `check:build-typecheck`) |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs`によって使用されるMITMビルド構成                      |
| `next.config.mjs`                         | Next.js 16 config (スタンドアロン出力、ビルド プロファイル エイリアス)             |
| `source.config.ts`                        | Fumadocs `defineDocs` config: どの`docs/`セクションが`/docs`にコンパイルされるか   |
| `postcss.config.mjs`                      | PostCSS / Tailwindパイプライン                                                     |

### lint とフォーマット

| ファイル                                  | 目的                                                                                                      |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | メインのESLintフラット構成 (`npm run lint`、 `config/quality/eslint-suppressions.json`あり)               |
| `eslint.complexity-ratchets.config.mjs`   | 1 つのESLintパスで複雑性および認知的複雑性のラチェットによって使用されるスタンドアロン構成                |
| `eslint.complexity.config.mjs`            | コア`complexity` + `max-lines-per-function`のみを含むスタンドアロン構成 (テストで使用)                    |
| `prettier.config.mjs` / `.prettierignore` | Prettierルールと除外事項                                                                                  |
| `.editorconfig`                           | エディターのデフォルト (スペース 2 個のインデント)                                                        |
| `.markdownlint.json`                      | アドバイザリー マークダウン lint (`npm run lint:md`)、 `.markdownlint-cli2.jsonc`でスキップされるファイル |
| `.vale.ini`                               | アドバイザリー散文リント (`npm run lint:prose`)、 `.vale/`の語彙                                          |

### テスト、評価、範囲

| ファイル                      | 目的                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitestスイート: `npm run test:vitest:ui` (ダッシュボード`.tsx`、フック、 memory/skillsテスト) |
| `vitest.mcp.config.ts`        | ノードVitestスイート: `npm run test:vitest` (MCPサーバー、 autoCombo、コンボ、 API `.spec.ts`)      |
| `vitest.quarantine.config.ts` | `config/quality/vitest-exclusions.json`にリストされている隔離されたファイルを実行します             |
| `vitest.e2e-live.config.ts`   | ライブサーバーVitestスイート (`tests/e2e/ecosystem.test.ts`、 `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                       |
| `stryker.conf.mjs`            | Stryker 突然変異テスト (`npm run test:mutation`; `mutate`から`tap.testFiles`を計算)                 |
| `stryker.disablebail.mjs`     | テスト冗長性測定用のベイルなしのストライカー バリアント                                             |
| `promptfooconfig.yaml`        | Promptfoo LLM セキュリティ スイート                                                                 |
| `codecov.yml`                 | Codecov パッチ適用設定                                                                              |

### Dockerと展開

| ファイル                          | 目的                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `Dockerfile`                      | 多段画像 (`builder` → `runner-base` → `runner-web` / `runner-cli*`)                     |
| `Dockerfile.bun`                  | Bunランタイム上の代替イメージ ( `docker-publish.yml`によって構築)                       |
| `docker-compose.yml`              | プロファイルを使用したデフォルトの構成 (base、web、cli、host、memory、cliproxyapi など) |
| `docker-compose.prod.yml`         | ポート 20130 上の別の実稼働スナップショット インスタンス                                |
| `docker-compose.selfhost.yml`     | ワンコマンド ループバック セルフホスト ( `.env.selfhost.example`とペア)                 |
| `docker-compose.ollama-local.yml` | Docker OmniRouteがホストネイティブOllamaと通信                                          |
| `.dockerignore`                   | Dockerビルドコンテキストの除外                                                          |
| `fly.toml`                        | Fly.io アプリ構成 (ポート 20128、 `/data`ボリューム)                                    |

### セキュリティ、サプライチェーン、リポジトリボット

| ファイル                                     | 目的                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gileaks シークレット スキャン ルールと許可リスト                                |
| `.trivyignore`                               | コンテナイメージスキャンの許容リスク抑制                                        |
| `.zizmor.yml`                                | zizmor GitHubアクションのセキュリティ監査設定                                   |
| `socket.yml`                                 | Socket.dev アプリ構成 (パスは無視されますCIゲートではありません)                |
| `sonar-project.properties`                   | SonarQube/SonarCloudプロジェクト構成                                            |
| `knip.json`                                  | 未使用のfiles/exports/deps構成を切り取る ( `npm run check:dead-code`にフィード) |
| `.size-limit.json`                           | バンドルサイズの予算                                                            |
| `.mergify.yml`                               | Mergify マージキュー構成                                                        |
| `.coderabbit.yaml`                           | CodeRabbitレビュー構成                                                          |
| `.cbmignore`                                 | codebase-memory-mcp コード インデックスの無視リスト                             |
| `.gitignore` / `.gitattributes` / `.mailmap` | ルール、スクリプトのLF行末、正規の作成者の ID を無視します。                    |

### 環境テンプレート、状態、フィード

| ファイル                    | 目的                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `.env.example`              | テンプレートは最初のインストール時に`.env`にコピーされます。環境変数の参照リスト      |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml`のテンプレート                                           |
| `.env.homolog.example`      | ホモロゲーション ランナー用のテンプレート (`npm run homolog`)                         |
| `.env.devin-bridge.example` | Devinブリッジ設定の環境ファイルの例                                                   |
| `.i18n-state.json`          | 増分翻訳状態 (ドキュメントおよびロケールごとのソース ハッシュ)                        |
| `news.json`                 | ダッシュボードによって読み取られるローカライズされたアナウンス フィード (スキーマ v2) |

---

## `src/` — Next.jsアプリケーション

約 4,550 個の追跡ファイル。パス エイリアス`@/*` → `src/*`。

```
src/
├── app/                  # App Router: pages, layouts and route handlers (file-convention loaded)
│   ├── (dashboard)/      # Route group for the dashboard: dashboard/<section>/ pages + home widgets
│   ├── api/              # HTTP routes: v1/ (OpenAI-compatible), v1beta/ (Gemini-style), management routes
│   ├── docs/             # Embedded docs viewer (lib/openapi.generated.ts is generated)
│   ├── a2a/ .well-known/ # A2A JSON-RPC entry point and Agent Card discovery
│   ├── healthz/ livez/ readyz/ status/   # Health probes and status page
│   ├── landing/ login/ auth/ authorize/ callback/ connect/   # Public, auth and OAuth pages
│   ├── miniapp/          # Telegram Mini App page
│   └── 400/ … 503/       # Static HTTP error pages
├── lib/                  # Server-side libraries and domain modules (largest folder)
├── shared/               # Code shared by server and client: components, constants, validation, utils
├── sse/                  # Next.js side of the SSE pipeline: handlers/ (chat*), services/ (auth, leases, quotas)
├── mitm/                 # MITM / TPROXY capture: cert/, dns/, handlers/, targets/, inspector/, tproxy/ (C addon)
├── server/               # Server-only: authz/ (route guard pipeline), auth/, cors/, origin/, ws/
├── domain/               # Policy engine, fallback, cost rules, lockout, quota cache, assessment/
├── i18n/                 # next-intl: messages/ (67 locales), global-error-messages/ (generated), routeNamespaces.generated.json
├── store/                # Zustand client stores (theme, notifications, …)
├── hooks/                # Client hooks (live dashboard, compression preview, breaker health)
├── types/                # Ambient and shared type declarations
├── models/               # Compatibility barrel re-exporting db functions
├── middleware/           # promptInjectionGuard.ts (facade over the guardrail system)
├── scripts/              # backfillAggregation.ts (`npm run backfill-aggregation`)
├── proxy.ts              # Next.js 16 proxy: headless gate + authz pipeline for dashboard, /api and /v1-style paths
├── instrumentation.ts    # Next.js instrumentation hook (delegates Node-only work)
└── instrumentation-node.ts   # Node-only startup work
```

### `src/app/` —アプリルーター

| パス                                                                | 目的                                                                                                                                                                        |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | パブリック OpenAI 互換API: チャット、入力完了、応答、メッセージ、埋め込み、画像、オーディオ、ビデオ、音楽、再ランク、モデレーション、検索、ファイル、バッチ、WS、モデルなど |
| `app/api/v1beta/`                                                   | Gemini スタイルのエンドポイント                                                                                                                                             |
| `app/api/` (その他のフォルダー)                                     | 管理ルートと管理ルート: プロバイダー、コンボ、設定、キー、使用状況、ログ、mcp、a2a、acp、メモリ、スキル、eval、webhook、トンネル、プラグイン、レーダー、ツールなど。        |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)参照                                                                                                   |
| `app/api/tools/traffic-inspector/`                                  | Traffic Inspector REST API — [TRAFFIC_INSPECTOR.md を参照](../frameworks/TRAFFIC_INSPECTOR.md)                                                                              |
| `app/(dashboard)/dashboard/`                                        | ダッシュボード セクションごとに 1 つのフォルダー (プロバイダー、コンボ、ログ、使用状況、コスト、キャッシュ、圧縮、メモリ、プレイグラウンド、検索ツール、設定、ツールなど)   |
| `app/(dashboard)/home/`                                             | ホーム画面とそのウィジェット                                                                                                                                                |
| `app/docs/`                                                         | `source.config.ts`にリストされている Fumadocs セクションをレンダリングするドキュメント ビューアー                                                                           |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | ルート レイアウト、ルート エントリ (リダイレクト)、 PWAマニフェスト、グローバルCSS                                                                                          |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | エラー境界とフォールバック                                                                                                                                                  |

APIルートは`Route → CORS → Zod validation → optional auth → policy → handler`に続きます。 [ARCHITECTURE.md](ARCHITECTURE.md)および[API_REFERENCE.md](../reference/API_REFERENCE.md)を参照してください。

レーダー画面はデフォルトで表示されます。フィードの同期は、レーダーまたは無料利用枠画面からの同意後に開始されます。 [「レーダーの起動」を](../frameworks/RADAR.md#flag-radar_enabled-default-off)参照してください。

### `src/lib/` —サーバー ライブラリ

約 90 個のサブフォルダーと約 90 個のトップレベル モジュール。主要グループ:

| エリア                     | フォルダー/ファイル                                                                                                 | 詳細な説明                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| データベース               | `db/` —ドメイン モジュール、 `migrations/`、 `adapters/`、 `repositories/`、 `migrationRunner/`                     | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md)、 [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                             |
| 使用量、割り当て、支出     | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md)、 [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                     |
| プロバイダーとモデル       | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                         |
| OAuthと資格情報            | `oauth/` (プロバイダー/、サービス/、ユーティリティ/)、 `zed-oauth/`、 `copilot/`、 `cursor/`、 `credentialHealth/`  | `resolvePublicCred()` (オペレータドキュメント、公開されていません)                                                                               |
| 安全性とガバナンス         | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                           |
| エージェントの機能         | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md)、 [MEMORY.md](../frameworks/MEMORY.md)、 [SKILLS.md](../frameworks/SKILLS.md) |
| プラグインとサービス       | `plugins/`、 `services/` (組み込みサービス インストーラーおよびスーパーバイザー)                                    | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                               |
| ルーティングと復元力       | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE](RESILIENCE_GUIDE.md)                                                                                                          |
| プロキシとネットワーキング | `proxyHealth/`、 `proxySubscription/`、 `proxyRelay/`、 `proxyEvents/`、トンネル モジュール                         | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md)、 [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                            |
| ジョブとスケジュール設定   | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                  |
| 可観測性とエクスポート     | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                           |
| CLIとIDE統合               | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                      |
| コンテキストソース         | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                                    |
| その他の機能               | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md)、 [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                  |

知っておく価値のあるトップレベルのモジュール:

| ファイル                                                       | 目的                                                                                |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | 応答のキャッシュと冪等性                                                            |
| `webhookDispatcher.ts`                                         | HMAC 署名付き Webhook 配信                                                          |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | トンネル管理者                                                                      |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | バックグラウンドでの認証情報のヘルスチェックとリフレッシュ回路                      |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | ストリーミング応答サニタイザー                                                      |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | プロセスのライフサイクル                                                            |
| `*.stub.ts`                                                    | `next.config.mjs`のエイリアスによってビルド プロファイル スタブがスワップインされる |

### `src/lib/db/` —データベース

| パス                  | 目的                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()`シングルトン (WALジャーナリング)                                                                 |
| `db/migrations/`      | 番号付きのべき等な`.sql`移行 (執筆時点で 291 ファイル、 `check-migration-numbering.mjs`番号付けをガードします)    |
| `db/migrationRunner/` | 移行ランナー                                                                                                      |
| `db/adapters/`        | SQLiteドライバー アダプター (better-sqlite3、node:sqlite、bun:sqlite、 sql.js)                                    |
| `db/repositories/`    | SQLiteリポジトリの実装 (コンボ、プレイグラウンド プリセット、ルーティング設定)                                    |
| `db/<domain>.ts`      | 約 231 のドメイン モジュール (プロバイダー、コンボ、 apiKeys、設定、使用法など) —常にこれらを直接インポートします |

### `src/domain/`, `src/server/`, `src/shared/`

| パス                                                           | 目的                                                                                                                                                  |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | ポリシーエンジン                                                                                                                                      |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | フォールバックの決定、ロックアウト ポリシー、コスト ルール                                                                                            |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | クォータキャッシュとスナップショットの永続性                                                                                                          |
| `domain/assessment/`                                           | モデルの評価 (アセッサー、カテゴライザー、セルフヒーラー)                                                                                             |
| `server/authz/`                                                | 認可パイプラインとルート ガード (`routeGuard.ts`) — [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md)、 [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md)を参照 |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS原点解像度とCORS — [CORS.md](../security/CORS.md)を参照                                                                                  |
| `server/ws/`                                                   | ライブダッシュボードWebSocketサーバー                                                                                                                 |
| `shared/components/`                                           | `packages/ui-kit` —上のダッシュボード コンポーネントとアダプターについては、 [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)を参照してください。                 |
| `shared/constants/`                                            | プロバイダー カタログ (`providers.ts`)、ルーティング戦略、 CLIツール、アイコン マップ、アップストリーム ヘッダー拒否リストなど                        |
| `shared/validation/`                                           | Zodスキーマと検証ヘルパー                                                                                                                             |
| `shared/utils/`                                                | サーキット ブレーカー、API キー認証、フェッチ タイムアウト、機能フラグなど                                                                            |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | チャット アドミッション ミドルウェア、ネットワーク ヘルパー、クライアント サービス、 Reactフック                                                      |

---

## `open-sse/` —ストリーミング エンジン ワークスペース

npm ワークスペース`@omniroute/open-sse` (約 2,390 の追跡ファイル)。リクエストの処理とプロバイダーの実行を行います。概要: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md) 。

```
open-sse/
├── handlers/       # Request handlers: chatCore.ts + chatCore/, responses, embeddings, audio, imageGeneration/,
│                   #   videoGeneration/, search/, fal/, mediaGeneration/, sseParser/, responseSanitizer/, …
├── executors/      # Provider-specific HTTP dispatch, registered in executors/registry.ts; base/ holds shared recovery helpers
├── translator/     # Format conversion: request/, response/, helpers/, image/, registry.ts, bootstrap.ts
├── transformer/    # responsesTransformer.ts (Responses API ↔ Chat Completions TransformStream)
├── services/       # Combo routing, rate limits, fallback, caching, usage, token refresh, compression (see below)
├── config/         # Provider registry (config/providers/registry/<id>/), constants, model/media registries
├── mcp-server/     # MCP server: tools/, schemas/, toolSearch/, transports, audit, scopes, __tests__/
├── utils/          # Stream, error, TLS, proxy-fetch and logging utilities
├── vendor/         # codex-chatgpt-web/ — vendored adapter (provenance in vendor.json)
├── lib/            # DeepSeek proof-of-work worker and hash
├── shared/         # zedAuth.ts
├── index.ts        # Workspace entry
└── package.json · tsconfig.json · types.d.ts
```

### `open-sse/services/`

| パス                                                                                           | 目的                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | コンボ ルーティング戦略— [AUTO-COMBO.md](../routing/AUTO-COMBO.md)を参照                                                                                      |
| `autoCombo/`                                                                                   | オートコンボスコアリングとモードパック                                                                                                                        |
| `accountFallback.ts` + `accountFallback/`                                                      | 接続クールダウンとモデル ロックアウト— [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)を参照                                                                       |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | レート制限の追跡とヘッダー解析                                                                                                                                |
| `compression/`                                                                                 | 圧縮エンジン (`engines/`)、ルール パック (`rules/`)、 `eval/`、 `harness/`、 `riskGate/` — [COMPRESSION_GUIDE.md を](../compression/COMPRESSION_GUIDE.md)参照 |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | トークンの更新、使用状況のアカウンティング、キャッシュ、アドミッション レーン、セッション プール、 Codexアカウント、ルーティング ヘルパー                     |
| `__tests__/`                                                                                   | 同じ場所に配置されたVitestスイート ( Vitest構成によって収集)                                                                                                  |
| `AGENTS.md`                                                                                    | このフォルダーのエージェント ガイド                                                                                                                           |

パターン: フォルダー`X/`の隣にある大きなモジュール`X.ts`モジュールが小さなファイル (`handlers/chatCore.ts` + `handlers/chatCore/`、 `services/combo.ts` + `services/combo/`) に分割されたことを意味します。

### `open-sse/mcp-server/`

| パス                  | 目的                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `server.ts`           | MCPサーバーのライフサイクル                                                                            |
| `httpTransport.ts`    | ストリーミング可能なHTTPおよびSSEトランスポート                                                        |
| `scopeEnforcement.ts` | ツールごとのスコープチェック                                                                           |
| `audit.ts`            | ツール呼び出し監査ログ                                                                                 |
| `schemas/`            | ツールの定義と範囲                                                                                     |
| `tools/`              | ツールの実装 (メモリ、スキル、圧縮など)                                                                |
| `toolSearch/`         | ツール検索                                                                                             |
| `README.md`           | 内部アーキテクチャに関するメモ。完全なカタログは[MCP-SERVER.md](../frameworks/MCP-SERVER.md)にあります |

---

## `packages/` — npm ワークスペース

| パス                     | 目的                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: Keak CI UIキットのベンダー提供のスナップショット。ソースとして使用されます。 `UPSTREAM.md`アップストリーム コミットを固定し、 `PATCHES.md`ローカル パッチをリストします。 `src/`は`scripts/dev/sync-ui-kit.sh`によってのみ同期され、 `npm run check:ui-kit-snapshot`によって保護されます。 [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)を参照してください。 |
| `packages/browser-pool/` | `@omniroute/browser-pool`: ブラウザー プール インターフェイスと実装 (`packages/browser-pool/src/index.ts`、 `packages/browser-pool/src/interfaces.ts`)。 `workspaces`にリストされています。ゲートウェイによって使用されるランタイム ブラウザ プールは`open-sse/services/`にあります                                                                                      |

## `@omniroute/` —個別に公開されたパッケージ

これらは npm ワークスペースではありません。それぞれに独自の`package.json`とロックファイルがあります。このフォルダーは`omniroute` tarball (`files: ["@omniroute/"]`) に同梱されています。

| パス                             | 目的                                                                                                                                           |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCodeプラグイン (モデル検出、 `/connect`認証); `omniroute setup-opencode`によって使用されます— [OPENCODE.md](../frameworks/OPENCODE.md)参照 |
| `@omniroute/opencode-plugin-v2/` | v2 Promise のOpenCodeプラグインAPI — [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)参照                                              |
| `@omniroute/opencode-provider/`  | 静的構成ジェネレーター。 `opencode-plugin`を優先して、独自の`package.json`で非推奨としてマークされています                                     |

---

## `bin/` — CLIおよび ops スクリプト

| パス                                                                        | 目的                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | CLIのメイン エントリ (`omniroute serve`、 `setup`、 `doctor`、 `providers`、 `combo`、…)                |
| `reset-password.mjs`                                                        | `omniroute-reset-password`バイナリ                                                                      |
| `mcp-server.mjs`                                                            | MCP stdio エントリ ポイント                                                                             |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | 補助ブリッジ/ MCPエントリ ポイント                                                                      |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | グローバル インストールの tsconfig パス エイリアスをマップするESM解決フック                             |
| `nodeRuntimeSupport.mjs`                                                    | サポートされているNode.jsバージョンチェック                                                             |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | セルフホストのインシデント回復スクリプト ( `_ops-common.sh`を共有)                                      |
| `cold-start-bench.sh`                                                       | コールドスタート ベンチマーク— [PERF_BASELINE.md](../ops/PERF_BASELINE.md)を参照                        |
| `cli/commands/`                                                             | CLIコマンドごとに 1 つのモジュール ( `setup-*`統合を含む約 100)                                         |
| `cli/api-commands/`                                                         | `docs/openapi.yaml`から`npm run build:cli-api`によって生成—は編集しないでください                       |
| `cli/locales/`                                                              | CLIメッセージ カタログ (67 ロケール)                                                                    |
| `cli/tui/`, `cli/tui-components/`                                           | ターミナルUI                                                                                            |
| `cli/tray/`                                                                 | システム トレイと自動起動 (Windows PowerShellバックエンド、 macOS/Linuxの systray)                      |
| `cli/runtime/`                                                              | ネイティブランタイム解決 (`sqliteRuntime.mjs`、 `magicBytes.mjs`)、プロセススーパーバイザー             |
| `cli/*.mjs`                                                                 | 共有ヘルパー (引数、 APIクライアント、データ ディレクトリ、暗号化、プロバイダー ストア、設定ストアなど) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI内部と規約                                                                                           |

[CLI-TOOLS.md](../reference/CLI-TOOLS.md)および[CLI-COMPANION.md](../guides/CLI-COMPANION.md)を参照してください。

## `electron/` —デスクトップ アプリ

| パス                                                       | 目的                                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `main.js`                                                  | Electronメインプロセス (ウィンドウ、組み込みサーバー、トレイ、アップデート)                    |
| `preload.js`                                               | IPCブリッジがレンダラーに公開される                                                            |
| `lib/`                                                     | ウィンドウのライフサイクル、サーバーの準備状況、ヘルス ウォッチドッグ、リモート サーバーの設定 |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | リモートサーバープロンプトウィンドウ                                                           |
| `processTree.js`, `sqlite-inspection.js`                   | 子プロセスのクリーンアップとSQLite検査ヘルパー                                                 |
| `package.json` / `package-lock.json`                       | Electron-Builder の設定とElectron依存関係                                                      |
| `assets/`                                                  | アプリとトレイのアイコン (`.ico`、 `.icns`、 `.png`)                                           |
| `README.md`                                                | 内部メモ— [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)を参照                               |

## `public/` —静的アセット

| パス                                        | 目的                                                                                                                             |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | プロバイダーのロゴは ID (`/providers/<id>.svg`) によってロードされます。 `config/quality/provider-assets-provenance.jsonl`の由来 |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | ブラウザとPWAアイコン                                                                                                            |
| `sw.js`                                     | サービスワーカー— [PWA_GUIDE.md](../guides/PWA_GUIDE.md)を参照                                                                   |
| `openapi.yaml`                              | `npm run gen:public-openapi`によって生成された`docs/openapi.yaml`のコピー                                                        |
| `images/`, `sponsors/`, `deyin.svg`         | 階層フロー図、スポンサー バナー、 READMEアートワーク                                                                             |

## `skills/` —エージェント スキル

46 のスキル。それぞれ`SKILL.md` (`cli-*`、 `omni-*`、 `config-codex-cli`、 `ponytail`) と`skills/README.md`を含む 1 つのフォルダー。 `src/lib/agentSkills/catalog.ts`実行時にそれらを読み取り、 `/api/agent-skills`、 MCPおよびA2Aを通じて公開します。ほとんどのマニフェストは`src/lib/agentSkills/generator.ts`によって生成されます (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync`ドリフトをチェックします)。 [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md)を参照してください。

---

## `scripts/` —ビルド、ゲート、ツール

約 435 個の追跡ファイル。新しいスクリプトは、 `AGENTS.md`で許可されているサブフォルダーの 1 つに入れられます。一回限りのコードは`scripts/ad-hoc/`に入ります。

```
scripts/
├── check-permissions.sh   # Container ENTRYPOINT (copied to /app by the Dockerfile)
├── postinstall.mjs        # Native-runtime warm-up run after scripts/build/postinstall.mjs
├── start-ws-server.mjs    # Starts the live-dashboard WebSocket server as a separate process
├── build/                 # Build, standalone assembly, npm pack/publish, postinstall, MITM, Electron prep
├── check/                 # Quality gates behind most `npm run check:*` scripts; lib/ holds shared helpers
├── quality/               # Ratchets, gate manifest, impact map, mutation tooling, release acceptance
├── ci/                    # Steps invoked only by workflows (Docker publish, Release-Green, scanners)
├── dev/                   # Dev runners (run-next, Playwright/protocol/ecosystem runners) and runtime helpers shipped in the package
├── docs/                  # README SVG/diagram generators, OpenAPI module, provider reference, wiki sync
├── i18n/                  # UI and docs translation pipeline, coverage checks, glossary/, lib/
├── release/               # Changelog aggregation, contributors, merge train, LTS cut, publish verification
├── ops/                   # Canary deploy, OpenCode free relay, runner janitor, allowlist sync
├── perf/                  # Benchmarks and one-off performance A/B scripts
├── cli/                   # CLI tooling (API-command generator, SSO, CLI smoke tests, media MCP)
├── homolog/               # Homologation against a running instance + promptfoo config generation
├── features/              # Feature-triage engine and its lib/
├── router-eval/           # Offline router evaluation (`npm run eval:router*`)
├── compression/           # Compression benchmark (`npm run bench:compression`, runs on Bun)
├── compression-eval/      # Compression quality evaluation (`npm run eval:compression`)
├── devin-bridge/          # Shell entry points for the Devin bridge (build, launch, tests)
├── docker/                # Base-path patching for the standalone server inside containers
├── integrations/          # MarkItDown MCP launchers — see docs/integrations/MARKITDOWN_MCP.md
├── launchers/             # Double-click launchers and desktop-shortcut creators (Windows/macOS/Linux)
├── packs/                 # Optional-pack manifest and installer (shipped in the npm package)
├── test/                  # Live smoke scripts (combo-live, OpenCode/ChatGPT Web)
├── sre/                   # On-call rotation, log redaction, TCP close analyzer
├── vps/                   # Start/stop the release runner
├── skills/                # Agent Skills generator CLI
├── research/              # Free-tier budget card SVG generator
└── ad-hoc/                # One-shot diagnostics and migrations
```

よく使用されるエントリ ポイント:

| スクリプト                                                          | 目的                                                                                                             |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start`ランナー                                                                              |
| `build/build-next-isolated.mjs`                                     | `npm run build`および`npm run build:fast`でのネイティブ依存関係チェックの後にNext.jsビルドします。               |
| `build/colocate-standalone.mjs`                                     | Next.js `npm run build`で成功した後、スタンドアロン ワーカーをバンドルします                                     |
| `build/prepublish.ts`                                               | `npm run build:cli`: npm `dist/`をアセンブルします                                                               |
| `build/postinstall.mjs`                                             | npm `postinstall`フック                                                                                          |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                     |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` ( PROVIDER_REFERENCE.md を再生成)                                               |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` ( `src/app/docs/lib/openapi.generated.ts`を生成)                                            |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (ドキュメントミラー)                                                                          |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                        |
| `release/aggregate-changelog.mjs`                                   | `changelog.d/`フラグメントを`CHANGELOG.md`に折りたたむ                                                           |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (ドキュメント精度ゲート)                                                         |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (追跡されたルート`_*`パスをブロック)                                           |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` ( `config/quality/`に対するメートルラチェット)                                         |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                               |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                           |
| `dev/new-worktree.sh`                                               | 分離された開発ワークツリー—を作成します[WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md)を参照してください。 |
| `dev/sync-ui-kit.sh`                                                | `packages/ui-kit/src`固定アップストリームコミットに同期します                                                    |

ゲートインベントリとポリシー: [QUALITY_GATES.md](QUALITY_GATES.md) 。

## `config/` —バージョン管理された構成とゲート状態

| パス                                     | 目的                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | サポートされているロケール (ロケール カウントのソース) とそのスキーマ                                   |
| `payloadRules.json`                      | アップストリーム ペイロード ルール (`open-sse/services/payloadRules.ts`)                                |
| `cli-tools-manifest.json`                | 統合可能なCLIツール (`bin/cli/cli-manifest.mjs`) のマニフェスト                                         |
| `alibaba-free-tier-allowlist.json`       | Alibaba無料層モデル許可リスト                                                                           |
| `ci/toolchain.json`                      | CIツールチェーンのバージョン                                                                            |
| `quality/quality-baseline.json`          | マルチメトリックラチェットベースライン (カバレッジ、警告、重複など)                                     |
| `quality/*-baseline.json`                | 個々のゲートの凍結ベースライン (複雑さ、重複、ファイル サイズ、タイプチェック スライス、テスト検出など) |
| `quality/*-allowlist.json`               | ゲート許可リスト (依存関係、ライセンス、 AI帰属、忘れられた兄弟テストなど)                              |
| `quality/eslint-suppressions.json`       | `npm run lint`によって適用される凍結されたESLint抑制                                                    |
| `quality/gate-manifest.json`             | `scripts/quality/gate-manifest.mjs`によってゲートマニフェストがチェックされました                       |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts`の隔離インベントリ                                                         |
| `quality/release-acceptance.schema.json` | リリース受諾証拠スキーマ— [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)を参照            |
| `release/`                               | 変更ログの調整と wreq-js ネイティブ マニフェスト、ライセンス インベントリ、および通知                   |

## `changelog.d/` —変更ログのフラグメント

PR 、 `CHANGELOG.md`編集する代わりに、 `<PR-number>-<slug>.md`という名前の 1 つのフラグメント ( `features/`、 `fixes/`または`maintenance/`) を追加します。リリース時に、 `scripts/release/aggregate-changelog.mjs`それらを`CHANGELOG.md`に折りたたんで削除します。 `npm run check:changelog-integrity`それらを検証します。詳細は`changelog.d/README.md`で。

---

## `docs/` —公開ドキュメント

`source.config.ts`にリストされているセクションは、 `/docs`サイトにコンパイルされます (いくつかのオペレーター専用セキュリティ ページは除外されます)。 `docs/meta.json`サイドバーの順序を設定します。 [README.md](../README.md)から開始します。

| パス                 | コンテンツ                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`   | クイック スタート、セルフホスト、プロバイダー、無料利用枠、自動コンボ、Web Cookie ガイド                                                                                        |
| `guides/`            | オペレーターおよび開発者ガイド: セットアップ、 Docker、 Electron、 PWA、 Termux、 CLIs、 i18n、トラブルシューティング、ユーザー ガイド                                          |
| `architecture/`      | アーキテクチャ、コードベースリファレンス、修正レシピ、認証、回復力、品質ゲート、デザインシステム、このマップ                                                                    |
| `reference/`         | APIリファレンス、環境変数、機能フラグ、 CLIツール、無料利用枠、生成されたプロバイダー リファレンス、削除されたプロバイダー                                                      |
| `frameworks/`        | MCP、 A2A、 ACP、スキル、メモリ、プラグイン、クラウド エージェント、Webhook、eval、ログ エクスポート、レーダー、プレイグラウンドなど                                            |
| `routing/`           | 自動コンボ、推論replay/routing、クォータ シェア、サブスクリプション ラダー、厳密なゼロコストなど                                                                                |
| `security/`          | ガードレール、エラーサニタイズ、 CORS、 SSO、出口ポリシー、ルートガード層、サプライチェーンなど                                                                                 |
| `compression/`       | 圧縮ガイド、エンジン、 RTK、ルール形式、言語パック、コンテキスト編集                                                                                                            |
| `ops/`               | リリース フロー、分岐、マージ トレイン、デプロイメント (VM、Fly.io、Kubernetes)、データベース、プロキシ、ワークツリー、ハード ルールの詳細                                      |
| `providers/`         | プロバイダーごとのガイド (Claude Code、 ChatGPT Web、 Cursor、 GitHub Copilotなど)                                                                                              |
| `comparison/`        | OmniRouteと代替品の比較                                                                                                                                                         |
| `integrations/`      | 統合メモ (fal.ai ネイティブ、 MarkItDown MCP)。 `/docs`にコンパイルされていない                                                                                                 |
| `openapi.yaml`       | OpenAPIソース;フィード`src/app/docs/lib/openapi.generated.ts`、 `public/openapi.yaml`および`bin/cli/api-commands/`                                                              |
| `diagrams/`          | マーメイド ソース (`.mmd`)、 `scripts/docs/gen-readme-*`からレンダリングされたSVGs (`exported/`) およびREADME SVGs                                                              |
| `assets/`            | 言語フラグSVGsおよびその他のREADMEアセット                                                                                                                                      |
| `screenshots/`       | READMEとガイドで使用されるスクリーンショット                                                                                                                                    |
| `i18n/`              | 翻訳済みミラー: ルート ドキュメントと`docs/`サブセットを含むロケールごとに 1 つのフォルダー (66)。 `npm run i18n:run`によって作成されました— [I18N.md](../guides/I18N.md)を参照 |
| トップレベルの`*.md` | `README.md` (ドキュメントインデックス)、 `DEVELOPER-ENVIRONMENT.md`およびいくつかのスタンドアロンノート                                                                         |

主要なエントリ ポイント: [ARCHITECTURE.md](ARCHITECTURE.md) 、 [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md) 、 [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md) 、 [ENVIRONMENT.md](../reference/ENVIRONMENT.md) 、 [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) ( `npm run gen:provider-reference`によって生成)。

---

## `tests/` —テスト スイート

約9,670の追跡ファイル。テスト ファイルはプロジェクト ルートではなく、ここに属します。例外: Vitest構成が収集する、 `src/`および`open-sse/`内に同じ場所にある`__tests__/`フォルダー。

| パス                                                   | コンテンツ                                                                                                                                                                           | ランナー                                                                                |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | 単体テスト (9,000 ファイル以上): 最上位レベルの多くとドメイン フォルダー (`ui/`、 `compression/`、 `build/`、 `guardrails/`、 `db/`、 `cli/`、 `api/`、 `dashboard/`、 `combo/`など) | ノード テスト ランナー (`npm run test:unit`)。 `test:vitest:ui`経由の`*.tsx`            |
| `tests/unit/serial/`                                   | CPU に依存するテストは同時実行 1 で実行されます                                                                                                                                      | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | ユニットツリー内のVitestスイート                                                                                                                                                     | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | マルチモジュールおよびDB統合テスト。 `combo-matrix/`、 `combo-live/`、 `services/`                                                                                                   | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` +ライブ スイート`ecosystem.test.ts`、 `protocol-clients.test.ts`                                                                                              | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | 実行中のインスタンスに対する`*.live.test.ts`                                                                                                                                         | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | 認証スイート (独自のPlaywright構成を備えた`api/`、 `ui/` )                                                                                                                           | `npm run homolog` — [HOMOLOGATION.md](../ops/HOMOLOGATION.md)参照                       |
| `tests/load/`                                          | スクリプトのロードとソーク (k6)                                                                                                                                                      | 夜間の復元ワークフロー                                                                  |
| `tests/_setup/`                                        | `--import` / セットアップ ファイル (分離されたデータ ディレクトリ、出口ガード、 Vitest 、 UIポリフィル)                                                                              | ランナーによって積み込まれた                                                            |
| `tests/_helpers/`, `tests/helpers/`                    | 共有テスト ヘルパー (ゴールデン スナップショット、管理セッションなど)                                                                                                                | テストによってインポートされました                                                      |
| `tests/fixtures/`                                      | フィクスチャ データと子プロセス フィクスチャ                                                                                                                                         | テストによってインポートされました                                                      |
| `tests/snapshots/`                                     | `tests/helpers/goldenSnapshot.ts`のゴールデン ファイル                                                                                                                               | テストによってインポートされました                                                      |
| `tests/manual/`                                        | 手動REST呼び出し用の`.http`ファイル                                                                                                                                                  | マニュアル                                                                              |
| `tests/security/`                                      | セキュリティシェルスクリプト                                                                                                                                                         | 手動/単体テストのフィクスチャ                                                           |
| `tests/types/`                                         | タイプレベルのコントラクトフィクスチャ                                                                                                                                               | —                                                                                       |

完全なマトリックス: `CONTRIBUTING.md` → "Running Tests" および[COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md) 。

---

## `deploy/` — Kubernetes

| パス                                               | 目的                                                                                                                              |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm チャート (`Chart.yaml`、 `values.yaml`、デプロイメント用のテンプレート、サービス、イングレス、 PVC、シークレット、configmap) |
| `deploy/kubernetes/base/`                          | ベースのカスタマイズ (名前空間、デプロイ、サービス、 PVC、 configmap、ネットワーク ポリシー、 `secret.example.yaml`)              |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | クラスター固有のオーバーレイ (ストレージ クラス、リソース、プローブ)                                                              |
| `deploy/kubernetes/components/`                    | ingress-nginx または Traefik の Ingress をオプトインし、それぞれにNetworkPolicy許可ルールを適用します                             |

[KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)を参照してください。

## `docker/` —補助画像

| パス                                | 目的                                                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | ChatGPT Web executor のCDPプロキシを備えたヘッドレス ブラウザ イメージ— [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md)を参照 |
| `docker/devin-bridge/`              | Devinブリッジ イメージ、構成ファイル、モック、およびネットワーク ガード                                                     |
| `docker/vnc-browser/`               | インタラクティブなブラウザセッション用のVNCを備えた Chromium                                                                |

メインイメージはルート`Dockerfile`です。 [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md)を参照してください。

## `contrib/` —コミュニティ レシピ (正式にはサポートされていません)

| パス                    | 目的                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman クワドレット (コンテナ、ボリューム、ネットワーク、 Redis)                                                                |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                             |
| `contrib/windows/`      | Windowsチェックアウトから実行するための`.bat`ランチャー                                                                         |
| `contrib/session-sync/` | サードパーティのセッション同期ブラウザ拡張機能のREADME — [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md)を参照 |

## `examples/`

| パス                            | 目的                                                                      |
| ------------------------------- | ------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | 最小限のコマンド プラグイン— [PLUGINS.md](../frameworks/PLUGINS.md)を参照 |
| `examples/plugins/`             | プラグインの例: langfuse、request-logger、theme-manager、welcome-banner   |
| `examples/quickstart/`          | クライアント スニペット:curl、 Node.js (axios)、 PHP、Python              |

---

## `.github/` — GitHub統合

| パス                                                         | 目的                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`、 `quality.yml`、 `build.yml`)、セキュリティ スキャン (`codeql.yml`、 `semgrep.yml`、 `scorecard.yml`、 `dast-smoke.yml`)、スケジュールされた`nightly-*.yml`スイート、公開 (`npm-publish.yml`、 `docker-publish.yml`、 `electron-release.yml`)、リリースおよびメンテナンスのワークフロー |
| `.github/actions/npm-ci-retry/`                              | 複合アクション: キャッシュと再試行を伴う`npm ci`                                                                                                                                                                                                                                                      |
| `.github/actions/prepare-unit-storage/`                      | 複合アクション: ランナーのディスク領域を解放し、依存関係をインストールします。                                                                                                                                                                                                                        |
| `.github/ISSUE_TEMPLATE/`                                    | バグ、機能、テストカバレッジの問題フォーム                                                                                                                                                                                                                                                            |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | デフォルトのPRテンプレートとbugfix/featureバリアント                                                                                                                                                                                                                                                  |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | コード所有者、スポンサーリンク、依存関係の更新                                                                                                                                                                                                                                                        |
| `.github/labels.yml`                                         | `npm run labels:sync`によって適用されるラベル定義                                                                                                                                                                                                                                                     |
| `.github/copilot-instructions.md`                            | GitHub Copilot命令 (エージェント命令サーフェス)                                                                                                                                                                                                                                                       |

CIジョブ マップ: [QUALITY_GATES.md](QUALITY_GATES.md) 。

## `.husky/` — Git フック

| ファイル     | 役割                                                                                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git のユーザー情報チェック、lint-staged、ゲートのマニフェスト、ドキュメントの同期、any-budget、type-scale のラチェット、tracked-artifacts、ui-kit のスナップショットチェック |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` でコミットメッセージを検査                                                                                                          |
| `pre-push`   | PATH と npm の基本チェックだけを行い、終了コード 0 を返す                                                                                                                    |

`.husky/_/` のフック実行環境はインストール時に生成され、Git の追跡対象には含まれません。

---

## ナビゲーションのヒント

- **新しい投稿者?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md) 。
- **ありふれたものを変える**(プロバイダー、ルート、 DBモジュール、 MCPツール、 A2Aスキル)? [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md)に従ってください。
- **プロバイダーを追加しますか?**最初に[REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md)をチェックし、次に[PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md)をクロスチェックします。
- **ローカルで実行しますか?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md) 。
- **導入中?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) 、 [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md) 、 [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md) 、 [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) 、 [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) 。
- **リリースしますか？** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md) 。
- **品質ゲートが失敗しましたか?** [QUALITY_GATES.md](QUALITY_GATES.md)および[QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md) 。
