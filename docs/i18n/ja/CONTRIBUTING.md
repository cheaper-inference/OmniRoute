# Contributing to OmniRoute (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## 開発セットアップ

### 前提条件

- **Node.js** `>=22.22.2 <23`または`>=24.0.0 <27` (推奨: 24 LTS)
- **npm**+

> **Windowsとノード 24:**現在の 24 LTSパッチ リリース (少なくとも 24.20.0) を使用してください。以前のリリースでは、テストが成功した後、 `--test-force-exit`プロセスを閉じるときに中断されることがありました。ノードの[Windows libuv 修正は、](https://github.com/nodejs/node/pull/61999)このランタイム クラッシュに対処します。テスト アサーションとランナー終了チェックを有効にしておきます。

- **Git**

### クローンとインストール

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

インストールには独自の依存関係ツリーを持つチェックアウトを使用します。 CIの npm バージョンと一致させるには、 [config/ci/toolchain.json](../../../config/ci/toolchain.json)のピンを使用します。

`setup:dev` 、ロックされたBun実行可能ファイルを準備し、インストールされているネイティブ ランタイムを確認し、 `.env`を同期し、Husky フックをインストールします。統合スイートをローカルで実行する前に、 OpenCode実行可能ファイルを準備します。

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### 環境変数

`npm run env:sync`を実行してテンプレートから`.env`を作成するか、欠落しているエントリを追加します。新しい環境用のマシンIDソルトを生成し、既存の値を保存します。サーバーは、最初の起動時にJWTおよびAPIキー シークレットをプロビジョニングします。

開発のための主要な変数:

| 変数                   | 開発のデフォルト         | 説明                                                                                                                                                                   |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | サーバーポート                                                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | フロントエンドのベースURL                                                                                                                                              |
| `JWT_SECRET`           | (起動時に生成)           | JWT署名の秘密                                                                                                                                                          |
| `INITIAL_PASSWORD`     | _(未設定)_               | オプションの初回起動パスワード。オンボーディング ウィザードでは未設定のままにしておきます (オフループバックのログにワンタイム ブートストラップ トークンを記録します)。 |
| `APP_LOG_LEVEL`        | `info`                   | ログの詳細レベル                                                                                                                                                       |

### ダッシュボードの設定

ダッシュボードには、環境変数を介して構成できる機能のUIトグルが用意されています。

| 設置場所  | トグル             | 説明                              |
| --------- | ------------------ | --------------------------------- |
| 設定→詳細 | デバッグモード     | デバッグ要求ログを有効にする (UI) |
| 設定→全般 | サイドバーの可視性 | Show/hideサイドバー セクション    |

これらの設定はデータベースに保存され、再起動後も保持され、設定された環境変数のデフォルトをオーバーライドします。

### ローカルで実行する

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

コントリビューター ビルドはコンパイルのみの検証を実行します。スタンドアロン ディストリビューションをアセンブルしたり、オプションのネイティブ パッケージ アセットをビルドしたりすることはありません。出荷可能なバンドルを検証する必要がある場合は、通常の実稼働ビルドを使用します。

### ビルド出力レイアウト

| ディレクトリ | コンテンツ                                                                 | 追跡済み |
| ------------ | -------------------------------------------------------------------------- | -------- |
| `src/`       | アプリケーションソース (TypeScript / TSX)                                  | はい     |
| `.build/`    | 中間— `next build`出力 (gitignored、 `distDir = .build/next`)              | いいえ   |
| `dist/`      | `assembleStandalone`によって組み立てられた出荷可能なバンドル— (gitignored) | いいえ   |

ビルド パイプラインは単一パスです。

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release`さらに、最初に両方のディレクトリをクリーンアップし、デプロイ整合性センチネルとして`dist/BUILD_SHA` (= `git rev-parse --short HEAD`) を書き込みます。

`npm run build:contributor`バックエンド専用のビルド プロファイルを使用します。ビルド中にダッシュボードのUIファイルを一時的にスタブし、 APIルート ハンドラーを保持し、ビルド後に元のファイルを復元します。ダッシュボードUIに影響を与える変更、または完全なリリースの検証には`npm run build`使用します。貢献者プロファイルは、リリース ビルドに代わるものではありません。

> **VPSデプロイに関するメモ:**リモート イメージ ディレクトリ`/usr/lib/node_modules/omniroute/app/`は変更されません。デプロイ スキルは、 `dist/`の内容をそれに rsync します。リポジトリ内のビルド出力パスのみが移動されました (`app/` → `dist/`)。

デフォルトのURLs:

- **ダッシュボード**: `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git ワークフロー

> ⚠️ **`main` に直接コミットしないでください。** 必ずフィーチャーブランチを使用してください。
>
> **PR のベース:** `main` ではなく、アクティブな `release/vX.Y.Z` ブランチを対象にしてください。
> ブランチごとのリリース + リリース時のタグ付けモデルについては、
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) を参照してください。

```bash
# アクティブなリリースの先端からブランチを作成（例: release/v3.8.49）
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... 変更を行う ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 としてプルリクエストを作成
```

### ブランチの命名規則

| プレフィックス | 目的                 |
| -------------- | -------------------- |
| `feat/`        | 新機能               |
| `fix/`         | バグ修正             |
| `refactor/`    | コードの再構成       |
| `docs/`        | ドキュメントの変更   |
| `test/`        | テストの追加・修正   |
| `chore/`       | ツール、CI、依存関係 |

### コミットメッセージ

[Conventional Commits](https://www.conventionalcommits.org/) に従ってください。

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

スコープ（v3.8）: `db`、`sse`、`oauth`、`dashboard`、`api`、`cli`、`docker`、`ci`、`mcp`、`a2a`、`memory`、`skills`、`cloud-agent`、`guardrails`、`compression`、`auto-combo`、`resilience`、`providers`、`executors`、`translator`、`domain`、`authz`。

---

## テストの実行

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

取材メモ:

- `npm run test:coverage` `c8`を実行する前に`coverage/`をクリアします。これは、メインユニットのテストスイートのソースカバレッジを測定し、 `tests/**`を除外し、 `open-sse/**`を含みます。
- その`--check-coverage`フラグは 60% statements/lines/functions/branches.を強制します。これは、 [`AGENTS.md`](../../../AGENTS.md)のハード ルール 9 の絶対的な下限であり、プル リクエストを決定する基準ではありません。
- ブロッキング バーはカバレッジ ラチェット、つまりCIによって判断される[`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json)の`coverage.*`メトリクスです。**カバレッジ**チェック。現在の値をドキュメントからではなく、そのファイルから読み取ります。リリースでは、 `npm run quality:ratchet -- --update`を使用して値が強化されています。 60% のフロアを通過しても、ラチェットが失敗する可能性があります。
- 一般的な開発マシンでは、モノリシック`npm run test:coverage`完了しない可能性があります。スイート全体が数十ギガバイトの生の V8 カバレッジを書き込み、 `c8`実行の最後にそのすべてをフォールドします。 CIそのようには実行しません。各ユニット シャードは独自のカバレッジを折りたたみ、カバレッジ ジョブはシャードの結果を 1 つのレポートに結合します ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) 、セクション「ユニット カバレッジ: シャードごとにマージされる」および「カバレッジ ラチェットは`test-coverage`で実行される」)。
- プル リクエストを決定する結果を読み取るには、そのリクエストを開きます。**カバレッジ**チェック。ジョブ概要にはカバレッジ レポートとラチェット結果が含まれ、 `coverage-report`アーティファクトには`coverage-summary.json`および`coverage-report.md`が含まれます。ジョブは、すべてのユニット シャードが実行されて通過した場合にのみ実行されます。ドラフト プル リクエスト、プル リクエストで、 CIコード変更がないか、または赤いシャードの後であると分類します。**カバレッジ**スキップされたものとして表示され、概要やアーティファクトは表示されません。コードを変更し、このリポジトリのブランチから開かれた非ドラフトのプル リクエストでは、**PR取材コメント**ジョブはレポートをコメントとして投稿します。カバレッジが実行されなかった場合、そのコメントはカバレッジ アーティファクトが利用できなかったことを示します。
- PR `src/`、 `open-sse/`、 `electron/`、または`bin/`の実稼働コードを変更する場合、同じPR内の自動テストを追加または更新する必要があります
- `npm run coverage:report`最新のカバレッジ実行からファイルごとの詳細なレポートを出力します。
- `npm run test:coverage:legacy`履歴比較のために古いメトリックを保存します。
- 段階的なカバレッジ改善ロードマップについては、 `docs/ops/COVERAGE_PLAN.md`参照してください。

### プルリクエストの要件

PRを開く前に、[コントリビューション ゴールデン パス](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)を使用して、変更した内容に対してフォーカスされたループを実行します。完全なユニット スイート ( CIでシャード化、 [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md)参照)、 Vitest、カバレッジ フロアとラチェット (上記の「カバレッジ ノート」を参照)、および実稼働ビルドはCIの責任です。 それらをローカルで実行する— PRチェックがまだ提供していないシグナルを追加しません。また、小規模なマシンではホスト (#8084) を飽和させる可能性があります。

- 変更をカバーするテスト ファイルを実行します: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint`を実行する
- 実稼働コードが変更されるたびに、同じPRに自動テストを含めるか更新します。
- `node:test`ファイルでは、すべてのトップレベル`await` ( `await import(...)`など) を最初の`test()` / `describe()`の前に置きます。 `--test-force-exit`の下では、その後に登録されたテストはサイレントに実行できません (#18045; `npm run check:test-tla-order`によって強制されます)。
- 製品コードが変更されたときに、変更または追加されたテスト ファイルをPR説明に含めます。
- プロジェクトのシークレットがCIで構成されている場合、 PRでSonarQubeの結果を確認します。

現在のテストステータス:** 122 個の単体テスト ファイル**カバー:

- プロバイダーのトランスレーターとフォーマット変換
- レート制限、サーキットブレーカー、および回復力
- セマンティック キャッシュ、冪等性、進行状況の追跡
- データベース操作とスキーマ (21 DBモジュール)
- OAuthフローと認証
- APIエンドポイント検証 (Zod v4)
- MCPサーバー ツールとスコープの強制
- 記憶とスキルのシステム

---

## コードスタイル

- **ESLint** — コミット前に `npm run lint` を実行する
- **Prettier** — コミット時に `lint-staged` によって自動フォーマットされる（スペース2個、セミコロン、二重引用符、行幅100文字、es5形式の末尾カンマ）
- **TypeScript** — すべての `src/` コードでは `.ts`/`.tsx` を使用し、`open-sse/` では `.ts`/`.js` を使用する。TSDoc（`@param`、`@returns`、`@throws`）でドキュメント化する
- **`eval()` 禁止** — ESLintによって `no-eval`、`no-implied-eval`、`no-new-func` を強制する
- **Zodによる検証** — すべてのAPI入力検証にZod v4スキーマを使用する
- **命名規則**: ファイル = camelCase/kebab-case、コンポーネント = PascalCase、定数 = UPPER_SNAKE

### エラー処理 / 空のcatchブロック

説明のない `catch` を決して残さないでください。次の2つのカテゴリのいずれかに分類してください（「SSEストリームでエラーを黙って握りつぶしてはならない」という厳格なルールを運用可能な形にします）。

- **意図的（独自のベストエフォートなクリーンアップ/テレメトリ）** — ここでの失敗は想定内であり、
  無害です。理由を説明する1行のコメントを追加し、ログは出力しないでください（リクエストごとのログ出力によって
  生じるノイズを避けるための規約です）。

  ```ts
  } catch {} // クライアント切断後に、すでに閉じられたコントローラーを閉じることは想定内
  ```

- **ログを出力すべきもの（外部コード/呼び出し元から提供されたコード、または握りつぶすことで制御フローが変わる場合）** —
  catchは維持し（ストリームを中断させないようにし）、コンテキストを含む `console.debug`/`warn` を出力して、
  失敗を検出できるようにしてください。

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailureコールバックエラー:", e);
  }
  ```

適用例については、`open-sse/utils/stream.ts` および `open-sse/utils/streamHandler.ts` を参照してください。

---

## プロジェクトの構造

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

## 新しいプロバイダーの追加

### ステップ 1: プロバイダー定数を登録する

`src/shared/constants/providers.ts` に追加します。モジュールの読み込み時に Zod で検証されます。

### ステップ 2: Executor を追加する（カスタムロジックが必要な場合）

ベース Executor を継承する Executor を `open-sse/executors/your-provider.ts` に作成します。

### ステップ 3: Translator を追加する（OpenAI 形式ではない場合）

リクエスト／レスポンスの Translator を `open-sse/translator/` に作成します。

### ステップ 4: OAuth 設定を追加する（OAuth ベースの場合）

OAuth 認証情報を `src/lib/oauth/constants/oauth.ts` に、サービスを `src/lib/oauth/services/` に追加します。

上流プロバイダーが公開 CLI／ブラウザバンドル内で公開 OAuth client_id/secret または Firebase Web API キーを配布している場合、文字列リテラルとして埋め込んでは**なりません**。`open-sse/utils/publicCreds.ts` の `resolvePublicCred()` を使用し、マスクされたバイトエントリを `EMBEDDED_DEFAULTS` に追加してください。必須のワークフロー全体については、[`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) を参照してください。

ハンドラー／Executor 内では、クライアントに送信されるエラーメッセージを、必ず `open-sse/utils/error.ts` の `buildErrorBody()`／`sanitizeErrorMessage()` に通してください。生の `err.stack` や `err.message` を Response 本文に含めてはなりません。詳細は [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) を参照してください。

### ステップ 5: モデルを登録する

モデル定義を `open-sse/config/providerRegistry.ts` に追加します。

### ステップ 6: テストを追加する

最低限、以下を網羅する単体テストを `tests/unit/` に作成します。

- プロバイダーの登録
- リクエスト／レスポンスの変換
- エラー処理

---

## 10 分で無料プランを修正

1. プロバイダーの公式ページを開きます。変更を示す文またはJSONフィールドをコピーします。
2. `open-sse/config/freeModelCatalog.data.ts`で行を見つけます。必要に応じて、 `monthlyTokens`、 `freeType`、またはIDsを更新します。 `// evidence:`コメントをURL、日付、引用符で更新します。 `FREE_CATALOG_CURATED_AT`ソースをチェックした日付に設定します。
3. まだ無料アクセスを許可する行については、更新されたプロバイダーとモデルIDsおよび公式ソースURLを使用してヘルパーを実行します。

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   JSON `config/quality/free-catalog-evidence.json`の`evidence`配列に追加し、その行のエントリを置き換えます。すべての`TODO`に、要求された場合はソースの抜粋、概要、制限事項、および名前またはGitHubハンドルを入力します。行の古いキーが存在する場合は、 `debt`から削除します。削除、名前変更、または`discontinued`マークが付けられたモデルIDsの古いレコードを削除します。

4. 同じPRで、 `scripts/quality/catalog-drift/manifest.json`のプロバイダーのプローブを更新します。必要に応じて、予期されるフレーズまたはJSONアサーション、 `excerpt.sha256_16`、および`backs`を更新します。プロバイダーにプローブがない場合は追加します。プロバイダー独自のドメイン上のページまたはAPIに対してパブリックGET使用します。今日のソースがカタログと矛盾しており、修正が待たなければならない場合は、それを隠すために`backs`変更しないでください。号とPR説明にその旨を記載してください。問題が完了としてクローズされた後もプローブが同じ変更を検出した場合、検出器はプローブがまだ古いベースラインを参照しているとコメントします。
5. 両方のチェックを実行します。

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PRを開き、その説明に`Closes #<issue>`を追加します。

[無料プランへの変更を報告します](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml)。問題の書き込みが有効になっている場合、デイリー ディテクタによって誰でも取得できる`catalog-drift`問題が開かれます。

---

## Pull Request チェックリスト

- [ ] テストが成功する（`npm test`）
- [ ] Lint が成功する（`npm run lint`）
- [ ] ビルドが成功する（`npm run build`）
- [ ] 新しい公開関数およびインターフェースに TypeScript の型が追加されている
- [ ] ハードコードされたシークレットやフォールバック値がない
- [ ] 公開アップストリーム認証情報はリテラルではなく `resolvePublicCred()` を使用して埋め込まれている（[`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) を参照）
- [ ] エラーレスポンスは `buildErrorBody()` / `sanitizeErrorMessage()` を経由している — レスポンス本文に未加工のスタックトレースが含まれていない（[`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) を参照）
- [ ] シェルコマンド（`exec` / `spawn`）には、文字列補間ではなく `env` を介してランタイム値を渡している
- [ ] すべての入力が Zod スキーマで検証されている
- [ ] ユーザー向けの変更について、`changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` 配下に Changelog の**フラグメント**が追加されている（[`changelog.d/README.md`](../../../changelog.d/README.md) を参照）— `CHANGELOG.md` を直接編集してはならない。フラグメントはリリース時に集約され、PR 間で競合することはない
- [ ] ドキュメントが更新されている（該当する場合）
- [ ] 新しい CodeQL / Secret-Scanning アラートが発生していない、または各アラートが関連する `docs/security/` ドキュメントを参照した技術的根拠とともに却下されている
- [ ] 子プロセスを起動するルート（`/api/mcp/`、`/api/cli-tools/runtime/`）が `src/server/authz/routeGuard.ts` 内で `isLocalOnlyPath()` として分類されている — [厳守ルール #15](docs/security/ROUTE_GUARD_TIERS.md) を参照
- [ ] コミットメッセージに AI/bot の `Co-authored-by` トレーラーが含まれていない（厳守ルール #16）— 再利用した作業を行った人間の共同作業者は、標準の `Co-authored-by: Name <email>` トレーラーでクレジットされている

---

## リリース

リリースは `/generate-release` ワークフローで管理されます。新しい GitHub Release が作成されると、GitHub Actions によってパッケージが **自動的に npm に公開されます**。

VPS へのデプロイには、`npm run build` ではなく `npm run build:release` を使用してください。これにより、クリーンな
再ビルドが実行され、バンドルが `dist/` にまとめられ、`dist/BUILD_SHA` センチネルが書き込まれます。
その後、`dist/` をリモートの `app/` ディレクトリに rsync する `/deploy-vps-*-cc` スキルを使用してください。

---

## 助けを求める

- **建築**： [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)参照
- **APIリファレンス**： [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)参照
- **セキュリティドキュメント**: [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md) 、 [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md) 、 [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) 、 [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **運用ドキュメント**: [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **問題**: [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
