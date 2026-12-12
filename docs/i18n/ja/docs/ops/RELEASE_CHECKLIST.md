# Release Checklist (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> 自動化のために Claude Code のスキルを活用した、効率化されたリリースフロー。
>
> **リリース間もキュー／ブランチをグリーンに保つ:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) を参照してください。
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly)
> これを定期的に、特にこのチェックリストの**前に**実行すると、リリース PR はグリーンの状態で開始されます。

## 要約

```bash
# 1. バージョンを更新し、CHANGELOG を生成（スキル）
/version-bump-cc patch    # または minor/major

# 2. ローカルで品質ゲートを実行
npm run check              # lint + テスト
npm run test:coverage      # 完全なカバレッジゲート（60/60/60/60）

# 3. ビルドとスモークテスト
npm run build
npm run test:e2e           # 任意だが推奨

# 4. リリースを生成（スキル）
/generate-release-cc

# 5. デプロイ（スキル）
/deploy-vps-both-cc        # または akamai-cc / local-cc

# 6. リリースエビデンスを取得（スキル）
/capture-release-evidences-cc
```

## npm Trusted Publishing（v3.8.51 以降のデフォルト）—要求時にステージング、フォールバックとして直接公開

`npm-publish.yml` はデフォルトで **npm Trusted Publishing（OIDC）** を通じて公開します。
`stage-npm` ジョブ（GitHub ホスト型）は、GitHub の id-token をその実行専用の短期間有効な npm
認証情報と交換します。リポジトリの secrets に長期間有効な npm トークンを保存する必要も、2FA プロンプトもなく、
provenance が付与されます。
これは、2FA をスキップするトークンが廃止されつつある現在、npm の制裁措置を回避する方法です。
v3.8.48 までプロジェクトが利用していた完全自動のフローを復元しつつ、
WS1.3 の保証（漏洩したトークンだけでは公開できない — トークン自体が存在しない）を維持します。

**一度だけ行うセットアップ（所有者）:** npmjs.com → パッケージ `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`、repo `OmniRoute`、workflow `npm-publish.yml`
（environment: none）。これが設定されるまでは、自動ステップは `ENEEDAUTH` で失敗します。
`publish_mode=staged`（下記）または `direct` を指定して再ディスパッチしてください。

候補 ref に対して `dry_run=true` を指定して `npm-publish.yml` をディスパッチすると、公開せずに tarball とインストール
マトリックスを検証できます。実行サマリーには SHA-256 が記録されます。

### ステージング公開（要求時 — `publish_mode=staged`）

npm-publish ワークフローは直接公開しなくなりました。パック済み tarball を
（`check:pack-boot`）で起動してから `npm stage publish` を実行します — 正確なバイト列はレジストリ上に保管されますが、
**所有者が承認するまでインストール可能にはなりません**。人間による 2FA ゲートは、証明の前ではなく
証明の後に移動しました。

**ワークフローが成功した後の所有者の手順:**

1. `npm stage list omniroute` — stage id を確認します（ワークフローのサマリーにも出力されます）。
2. ステージングされたバイト列を検証します（推奨）: `npm stage download <id>` を実行し、その後ダウンロードした
   tarball を一時プレフィックスにインストールして起動します（`npm run check:pack-boot` は CI で同じ
   pack→install→boot の判定を自動化します）。
3. `npm stage approve <id>` — 2FA プロンプトが公開そのものです。`npm stage reject <id>` で破棄します。
4. 公開後のネットワーク検証: 公開レジストリから公開済みバージョンをクリーンなコンテナにインストールし、
   起動することを確認する post-publish verifier（v3.8.49 plan の WS1.4）が実行されます。

**緊急時のフォールバック:** `publish_mode=direct` を指定した `workflow_dispatch` により、従来の即時 `npm publish` に戻します
（ステージング自体に問題がある場合のみ使用し、理由を記録してください）。

**一度だけ行う強化（所有者、npmjs.com）:** `omniroute` の Trusted Publisher を
stage-only モードに設定し、漏洩した長期間有効なトークンがどこからでも `npm publish`
を直接実行できないようにします — CI はステージングのみ可能で、公開をリリースできるのは所有者の 2FA のみです。

**破損アーティファクトの手順（変更なし）:** デフォルトの初動として
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` を実行します
（数分で反映可能かつ可逆）。`npm unpublish` は 72 時間以内かつ依存ユーザーが存在しない場合に限り、
最初の対応としては決して使用しません。Docker: バージョンタグを書き換えてはいけません — ロールバックは
`latest` を最後に正常だった digest に付け替えることで行います。

**Docker Hub の `latest`（すべての安定版 SemVer 公開で必須）:**  
`docker-publish` ワークフローは **`X.Y.Z` と、`should-promote-latest.sh` がこれを最高位の安定版 SemVer と判断した場合は `:latest` の両方**を、
**同じ digest** でタグ付けする必要があります。ジョブ完了後、Hub の `latest` digest は新しい SemVer の digest と一致し、
`last_updated` も更新されている必要があります。リリースノートで git にしか存在しない修正について説明している間、
`:latest` を古いビルドに残さないでください。Compose のクイックスタートは `:latest` を使用します。
GitOps では引き続き `X.Y.Z` のピン留めを維持してください。[Docker リリースチャネル](../guides/DOCKER_GUIDE.md#release-channels) と #10317 を参照してください。

**Docker Hub 組織リポジトリ（`cheaperinference/omniroute`）:** Docker Hub は
リポジトリを namespace 間で移動できないため、`diegosouzapw/omniroute` はプル履歴とすべてのリリースを保持し、
`docker-publish` の `mirror-org-dockerhub` ジョブが、リリースされた各バージョン（および昇格された場合は `:latest`）を
`ghcr.io/cheaper-inference/omniroute` から組織リポジトリへコピーします。このジョブには
`DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets が必要です。これらがない場合、ジョブは「Docker Hub org
mirror skipped」という警告を表示して成功状態のまま終了し、他のレジストリは通常どおり公開されます。
後からリリース済みバージョンをそこへ公開するには、**Actions → Mirror Docker image to the Docker Hub org → Run
workflow** を実行し、`version=X.Y.Z`（および最高位の安定版である場合は `promote_latest`）を指定します。
既存のイメージをコピーするだけで、再ビルドは行いません。そのリポジトリの Docker Hub 概要は手動で設定されています。
これを編集する API は Organization Access Token を拒否するためです。

同じワークフローは、2027-06-30 まで、すべてのリリースを従来の GHCR パッケージ
`ghcr.io/diegosouzapw/omniroute` にもコピーします。そのため、そこに引き続きピン留めされているインストールも更新されます。
そのインデックスには「`ghcr.io/cheaper-inference/omniroute` に移行しました」という説明が含まれます。
これには
`GHCR_LEGACY_TOKEN` secret（`diegosouzapw` の `write:packages` を持つクラシック個人アクセストークン）が必要です。
これがない場合、そのジョブは「Legacy GHCR mirror skipped」という警告を表示してスキップされます。

## ホットフィックス・ファストレーン（ラベル `hotfix`）

`hotfix` のラベルが付いた PR は、負荷の高い CI マトリクス（9 シャードの E2E、カバレッジ・ラチェット、
quality-gate、quality-extended）をスキップし、ビルド、
ユニットシャード、インテグレーション、vitest、lint/typecheck、docs-sync、`check:pack-artifact`
および tarball のブートスモーク（`check:pack-boot`）という、高速でシグナルの高いゲートを維持します。目標は、約 33 分ではなく 15 分以内にグリーンにすることです。

**エントリーポリシー — 4 つすべて必須（Chromium/VS Code/Node の緊急レーンをモデルにしたもの）：**

1. **重大度**: 本番環境が壊れている — 公開済みのアーティファクトがブート時にクラッシュする / セキュリティ修正 / リリースの全ユーザーが影響を受ける。「重要」は「壊れている」ことを意味しません。
2. **権限**: `hotfix` ラベルを付けられるのはリポジトリ所有者のみです。ラベル自体が承認を意味します — キャンペーン PR で自分自身に付けることは決してしないでください。
3. **証拠**: PR 本文に、以前の完全にグリーンだったヘビーラン（スキップされるジョブが再検証するスイート）のリンクと、修正に固有の失敗後に成功したテストへのリンクを記載します。
4. **スコープ**: cherry-pick のみ — 最小限の修正に限定し、リファクタリングや便乗変更は含めません。

スキップされたカバレッジ/ラチェットの対象範囲は、リリースブランチでの次回のフル実行（continuous release-green）によって再検証されます — このレーンは WAITING をスキップするだけで、検証をスキップするものではありません。
テストのみの差分（`tests/` 配下のすべてのファイルが対象で、`tests/e2e/` 配下にはファイルがない場合）は、ラベルなしで E2E マトリクスを自動的にスキップします。

## 詳細チェックリスト

### リリース前

- [ ] このリリースを対象とするすべての PR が `release/vX.Y.0` にマージされている
- [ ] このバージョンに関連する未完了の Linear/issue 項目がすべてクローズされているか、次のマイルストーンに移されている
- [ ] `release/vX.Y.0` ブランチの CI がグリーンである
- [ ] コード内に `TODO(release)` マーカーがない: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker ベースイメージが最新である（現在は `node:24.15.0-trixie-slim`）

### バージョンと変更履歴

- [ ] `/version-bump-cc <patch|minor|major>` を実行する（Claude Code スキル）
  - `package.json`、`electron/package.json` のバージョンを更新する
  - 前回のタグ以降の git コミットから `CHANGELOG.md` を再生成する
  - README.md のバッジを更新する
- [ ] `CHANGELOG.md` を手動で確認し、必要に応じてコミットメッセージを整理する
- [ ] `CHANGELOG.md` の最新の semver セクションが `package.json` のバージョンと一致していることを確認する
- [ ] 今後の作業に備え、`## [Unreleased]` を変更履歴の最初のセクションとして維持する
- [ ] `docs/openapi.yaml` を更新する → `info.version` は `package.json` のバージョンと一致している必要がある

### コード品質

- [ ] `npm run lint` — エラー 0 件（警告は既存のもの）
- [ ] `npm run typecheck:core` — 問題がない
- [ ] `npm run typecheck:noimplicit:core` — 問題がない（strict）
- [ ] `npm run check:cycles:ratchet` — 固定された `metrics.cycles` の上限以内である（単独の `check:cycles` はサイクルが 1 つでもあると終了コード 1 になる、#15281）
- [ ] `npm run check:any-budget:t11` — 予算以内である
- [ ] `npm run check:route-validation:t06` — 問題がない
- [ ] `npm run check:node-runtime` — サポート対象ランタイムの下限を満たしている（`src/shared/utils/nodeRuntimeSupport.ts` の `SUPPORTED_NODE_RANGE` に基づき `>=22.22.2 <23`、`>=24.0.0 <27`。`package.json` の `engines` と整合）

### テスト

- [ ] `npm run test:unit` — 成功
- [ ] `npm run test:vitest` — 成功（MCP サーバー、autoCombo、キャッシュ）
- [ ] `npm run test:coverage` — 60/60/60/60 のゲートを満たしている（statements/lines/functions/branches）
- [ ] `npm run test:integration` — 成功（変更が DB / ハンドラーに影響する場合）
- [ ] `npm run test:combo:matrix` — 成功（コンボ戦略マトリクス: 公開されている 22 個すべてのルーティング戦略の選択判断を決定論的に検証する。コンボルーティング、戦略解決、またはフォールバックロジックに変更を加えた場合に実行）
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **任意/手動**（実際の上流サービスに対するゲート付きスモークテスト。VPS `root@192.168.0.15` から読み取り専用 DB スナップショットを取得し、実際のプロバイダーにアクセスするためクレジットを消費する。CI では実行されず、ゲートがない場合は正常にスキップされる）
- [ ] `npm run test:combo:live:vps` — **任意/手動**（Phase-3 VPS ライブスモークテスト: plain Node ESM を介して稼働中の `.15` サーバーに対し 7 つの HTTP シナリオを実行する。`ssh root@192.168.0.15` が必要で、`__live_test__*` コンボのみを作成・削除する。実際のプロバイダーにアクセスし、CI では実行されない）
- [ ] `npm run test:e2e` — 成功（UI の変更）
- [ ] `npm run test:protocols:e2e` — 成功（MCP/A2A の変更）
- [ ] `npm run test:ecosystem` — 成功

### フック（Husky による検証）

Husky フックは `.husky/` にあり、git 操作時に自動的に実行される。

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** 高速かつ決定論的なゲート — `npm run check:any-budget:t11 && npm run check:tracked-artifacts`（2026-06-13 に有効化）。意図的に `test:unit` を除外している（低速であり、CI の `test-unit` ジョブでカバーされる）。
  - リリースブランチを push する前に、`npm run test:unit` を手動で実行する。

フックが失敗した場合: `--no-verify` でバイパスせず、根本的な問題を修正する。

### Conventional Commits

リリース対象のすべてのコミットは、`type(scope): subject` 形式に従う必要がある。

**有効な type:** `feat`、`fix`、`refactor`、`docs`、`test`、`chore`、`perf`、`style`、`ci`

**有効な scope:** `db`、`sse`、`oauth`、`dashboard`、`api`、`cli`、`docker`、`ci`、`mcp`、`a2a`、`memory`、`skills`、`cloud-agent`、`guardrails`、`compression`、`auto-combo`、`resilience`、`providers`、`executors`、`translator`、`domain`、`authz`

破壊的変更: `BREAKING CHANGE:` フッターを追加するか、scope の後に `!` を付ける（例: `feat(api)!: drop /v0`）。

### ドキュメント

- [ ] `npm run check:docs-sync` が成功する（pre-commit により自動実行）
- [ ] `npm run check:docs-all` が成功する。このコマンドの助言的な `check:deprecated-versions` は、OmniRoute に明示的に帰属するバージョン（3.6.x 以前）を警告し、日付は無視する。
- [ ] `npm run check:env-doc-sync` の終了コードが 0 である — コード ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` の環境変数コントラクトが保たれている
- [ ] `npm run check:doc-links` の終了コードが 0 である — 再構成後に壊れた内部 Markdown 参照がない
- [ ] `docs/architecture/ARCHITECTURE.md` を確認し、ストレージ/ランタイムとの乖離がないことを確認する
- [ ] `docs/guides/TROUBLESHOOTING.md` を確認し、環境変数および運用上の乖離がないことを確認する
- [ ] `.env.example` を変更した場合: `docs/reference/ENVIRONMENT.md` を更新する
- [ ] 新機能に UI がある場合: `docs/guides/USER_GUIDE.md` に記載する
- [ ] 新機能に API がある場合: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` を更新する
- [ ] 新機能がモジュールである場合: 専用の `docs/<MODULE>.md` が存在する
- [ ] 破壊的変更の場合: `docs/guides/TROUBLESHOOTING.md` に移行に関する注記がある

### i18n

- [ ] `npm run i18n:check` の終了コードが 0 である — 翻訳状態（`.i18n-state.json`）がソースドキュメントと同期している（strict モードでソースのずれがない。warn モードの助言的な警告は直前のドキュメント修正では許容されるが、タグ付け前には 0 件にする）
- [ ] `npm run i18n:check-ui-coverage` の終了コードが 0 である — すべての UI ロケールが 80% のカバレッジ下限以上である
- [ ] `npm run i18n:sync-ui:dry` が、対象となる 66 のロケールすべてで不足キー 0 件を報告する（`en` ソース以外のすべてのロケール）
- [ ] ソースの英語ドキュメントを変更した場合、タグ付け前に `npm run i18n:run` を実行する（`.env` に `OMNIROUTE_TRANSLATION_API_KEY` が必要）
- [ ] 軽微な翻訳対応は次のリリースに延期できる（CHANGELOG に記録する）

### データベースマイグレーション

- [ ] `src/lib/db/migrations/` に新しいファイルがある場合:
  - [ ] 各マイグレーションがべき等である（`CREATE TABLE IF NOT EXISTS` など）
  - [ ] マイグレーションがトランザクションでラップされている
  - [ ] 正しく番号付けされている（シーケンスに欠番がない）
- [ ] 新規インストールでテストする: `~/.omniroute/omniroute.db` を削除して `npm run dev` を実行
- [ ] 既存インストールでテストする: DB をバックアップし、マイグレーションを実行してスキーマを確認
- [ ] マイグレーションでテーブルを書き換える場合、WAL ファイル（`-wal`、`-shm`）が正しく処理される

### プロバイダーカタログ（Zod 検証済み）

- [ ] `src/shared/constants/providers.ts` の Zod スキーマがロード時に有効である
  - [ ] すべてのプロバイダーに必須フィールド（`id`、`label`、`kind` など）がある
  - [ ] 新しい無料プロバイダーに `freeNote` が指定されている
  - [ ] OAuth プロバイダーに `src/lib/oauth/constants/oauth.ts` で `oauthConfig` が登録されている
- [ ] 新しいプロバイダーを追加した場合: `open-sse/executors/` に対応する executor がある
- [ ] OpenAI 形式でない場合: `open-sse/translator/` に translator がある
- [ ] モデルが `open-sse/config/providerRegistry.ts` に登録されている
- [ ] `tests/unit/` のユニットテストでプロバイダーの分類とルーティングをカバーしている

### デスクトップ（Electron）

`electron/` を変更した場合:

- [ ] `npm run electron:smoke:packaged` が成功する
- [ ] `:win`、`:mac`、`:linux` のいずれか少なくとも 1 つでビルドをテストしている
- [ ] コード署名証明書が期限切れでない（署名する場合）
- [ ] `electron/package.json` のバージョンがルートの `package.json` と一致している
- [ ] リリースする場合、自動更新チャネルのポインターが `stable` に更新されている

### ビルドレイアウト

このリポジトリでは、3 つの異なる出力ディレクトリを使用します — 決して混同しないでください:

| ディレクトリ | 用途                                                                | 追跡対象?                |
| ------------ | ------------------------------------------------------------------- | ------------------------ |
| `src/`       | アプリケーションソース（TypeScript / TSX）                          | はい                     |
| `.build/`    | ビルド中間生成物 — `next build` の出力（`distDir`）                 | いいえ（gitignore 済み） |
| `dist/`      | 配布可能な npm バンドル — `assembleStandalone` により組み立てられる | いいえ（gitignore 済み） |

> **オペレーター注:** リモート VPS のイメージディレクトリは引き続き `/usr/lib/node_modules/omniroute/app/` です。
> 移動したのは **リポジトリ内の** ビルド出力のみです（`app/` → `dist/`）。デプロイ用スキルは
> `dist/` の内容をリモートの `app/` ディレクトリに rsync するため、VPS のパスを変更する必要はありません。

**単一ビルドのフロー:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

デプロイのために `npm run build` に続けて別途 `npm run build:cli` を実行しないでください — 1 つのコマンドでクリーンな再ビルドとセンチネルの生成を行う `npm run build:release` を使用してください。

### 成果物の検証

- [ ] `npm run build:release` が成功し、`dist/BUILD_SHA` == `git rev-parse --short HEAD` である
- [ ] `npm run check:pack-artifact` がクリーンである — `app.__qa_backup`、`scripts/scratch`、`package-lock.json`、その他のローカル残留物がない
- [ ] ビルド後に `dist/server.js` が存在する
- [ ] 任意のローカルパッケージ済みランタイムのスモーク: `npm run dev:candidate -- build` の後に `npm run dev:candidate -- validate` を実行すると、分離された `DATA_DIR` 上でパッケージ済み tarball が起動し、`/api/health` と `/v1/models` を確認する（[コントリビューションのゴールデンパス](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop)を参照）

### タグ付けとリリース

- [ ] `/generate-release-cc`（Claude Code スキル）を実行する:
  - タグ `vX.Y.Z` を作成
  - タグとブランチをプッシュ
  - 変更履歴本文付きで GitHub Release を作成
  - Electron インストーラーを添付（ビルド済みの場合）
- [ ] または手動で実行する:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### デプロイ

デプロイ用スキルは軽量な rsync フローを使用します — `npm pack` も `npm i -g` も使用しません:

- [ ] 対象に合ったデプロイ用スキルを使用する:
  - `/deploy-vps-local-cc` — ローカル VPS（192.168.0.15）
  - `/deploy-vps-akamai-cc` — Akamai VPS（69.164.221.35）
  - `/deploy-vps-both-cc` — 両方
- [ ] デプロイ前に、`dist/BUILD_SHA` == `git rev-parse --short HEAD` であることを確認する
- [ ] ビルドは `node_modules` が実体である場所（メインチェックアウト、または `npm ci` 済みの worktree — シンボリックリンクされた worktree ではない）で実行する必要がある
- [ ] デプロイ済みインスタンスをスモークテストする:
  - `/dashboard/health` を開き、バージョン文字列がリリースと一致することを確認
  - 既知のプロバイダーに対して `/v1/chat/completions` リクエストを実行
  - `/api/monitoring/health` が `CLOSED` 状態のサーキットブレーカーを返すことを確認
  - MCP トランスポート（`/mcp` HTTP、`/mcp-sse` SSE）が応答することを確認

### リリース後

- [ ] `/capture-release-evidences-cc`（Claude Code スキル）を実行する
  - 新機能の WebP スクリーンショット／録画を取得
  - リリースノート／ブログ記事に添付
- [ ] GitHub Discussions / Discord をリリース告知で更新
- [ ] 次のバージョン向けにマイルストーンを作成
- [ ] 重要な場合: ディスカッションをピン留めするか、アプリ内バナー用に `news.json` に投稿

### Radar パブリックローンチゲート

Radar の告知は意図的に `active: false` の状態でコミットされています。有効化は、以下のすべての項目について証跡を取得した後に行う別個の変更です:

- [ ] Radar の積み上げられた PR がすべてマージされ、リリース先端の CI がグリーンである
- [ ] デプロイ後、Radar の画面がデフォルトで表示され、オプトインするまでフィード同期がアイドル状態を維持することを確認
- [ ] 指定された Radar ホストで `GET /planos`、`/termos`、`/privacidade`、`/reembolso` をスモークテスト
- [ ] オペレーターの身元／連絡先／住所、およびオーナー承認済みの法務レビューを非公開サービスに記録
- [ ] Stripe Checkout と署名済み webhook をテストモードのみで実行
- [ ] 承認済みの送信者／ドメインを使用して、暗号化されたトランザクションメールを 1 件配信
- [ ] バックアップのリストアと、監督下で予算上限を設定した調査を 1 回実証
- [ ] 寄付の証跡を受け付ける前に、BRL/PIX レビューポリシーを承認
- [ ] 上記のゲート完了後にのみ公開 Checkout を有効化し、新しい `news.json` ID を有効化
- [ ] ホームのバナーがローカライズされた文言を使用し、古い ID が非表示にされた後に新しい ID が再表示されることを確認

## 組み込みサービスのスモークテスト（v3.8.4+）

組み込みサービスの変更を含むリリースを出荷する前に、以下を確認してください。

### Fresh-DB の起動（マイグレーションの衝突を検出 — v3.8.4 hotfix 後に追加）

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — 起動を 10 秒待つ
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` が `"9router"` を返す（404 でも 500 でもない）。マイグレーション `071_services.sql` が適用され、行がシードされていることを確認する。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` が 3 行を返す。
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` が 2 行を返す（`070_webhooks_kind_metadata.sql` が適用されたことを検証）。
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` が成功する — 将来の衝突を防止する。

### 9Router

- [ ] `POST /api/services/9router/install` が 2 分以内に `installedVersion` を含む 200 を返す
- [ ] `POST /api/services/9router/start` が 30 秒以内に 200 と `state: "running"` を返す
- [ ] `GET /api/services/9router/status` が `health: "healthy"` を報告する
- [ ] `"model": "9router/auto/..."` を指定した `POST /v1/chat/completions` が 200 を返す（9Router を経由したエンドツーエンドのルーティング）
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` がプロキシ内に 9Router のネイティブ UI を表示する（直接の `127.0.0.1:port` iframe ではない）
- [ ] `POST /api/services/9router/rotate-key` が `{ keyRotated: true }` を返し、サービスが正常に再起動する
- [ ] `POST /api/services/9router/stop` が 200 と `state: "stopped"` を返す
- [ ] `GET /api/services/9router/logs?tail=50` が、最近の行を含む `snapshot` イベント付きの SSE ストリームを返す
- [ ] `npm` が PATH にない環境でのインストールが、500 と親切な（スタックトレースを含まない）エラーメッセージを返す

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` が 2 分以内に 200 を返す
- [ ] `POST /api/services/cliproxy/start` が 30 秒以内に 200 と `state: "running"` を返す
- [ ] `GET /api/services/cliproxy/status` が `health: "healthy"` を報告する
- [ ] `POST /api/services/cliproxy/stop` が 200 と `state: "stopped"` を返す
- [ ] `GET /api/services/cliproxy/logs?tail=50` が SSE ストリームを返す

### セキュリティ回帰

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` が `403 LOCAL_ONLY` を返す
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` が `403 LOCAL_ONLY` を返す
- [ ] `/api/services/*` からのエラーレスポンスに `err.stack` や絶対ファイルパスが含まれていない

## v3.8.0+ の確認項目

v3.8.x のリリースを出荷する前に、以下の追加項目を確認してください。

- [ ] `omniroute --tray` が macOS で起動する（systray2 が `~/.omniroute/runtime/` にインストールされている）
- [ ] `omniroute --tray` が Linux で起動する（DISPLAY が必要。未設定の場合は正常にエラーになる）
- [ ] `omniroute --tray` が Windows で起動する（PowerShell NotifyIcon、追加のバイナリは不要）
- [ ] `omniroute config tray enable` が自動起動エントリを作成し、disable で削除する
- [ ] `npm install -g omniroute@<this-version>` が致命的な終了なしに postinstall を実行する
- [ ] 更新経路で optional deps が維持される：`omniroute update --apply` と自動更新機能が
      `npm install -g … --include=optional` を実行し、`optionalDependencies`（better-sqlite3、
      keytar、tls-client、および llmlingua SLM スタック：`@atjsh/llmlingua-2@2.0.5`、
      `js-tiktoken`）が更新後も維持される。ultra の `modelPath` SLM tier には
      tinybert model も必要で、初回使用時に `${DATA_DIR}/models/llmlingua` へ自動ダウンロードされる。postinstall
      （`scripts/build/colocateOptionals.mjs`）はその後、SLM の optional closure を
      `dist/node_modules` に co-locate し、worker が単一の `@huggingface/transformers` ^4.2.0
      インスタンスを解決するようにする。standalone trace bundles には transformers のみが含まれ、
      動的に import される optionals は含まれないため、これがない場合、worker は root の transformers に対して
      llmlingua-2 を読み込み、SLM tier は気付かれないまま fail-open する。
- [ ] `.env` がなくても `omniroute status` が動作する（CLI token path、loopback のみ）
- [ ] `curl http://localhost:20128/api/shutdown` が 401 を返す（常に保護されるルート）
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` が 401 を返す（loopback guard）
- [ ] SQLite runtime が初回実行時に `bundled` に解決される（bundled binary がプラットフォームに対して有効）
- [ ] `node_modules/better-sqlite3` を削除した場合、SQLite runtime が `runtime` にフォールバックする
- [ ] Smart MCP filter が実際の `playwright-mcp browser_snapshot` 出力を圧縮する（50%以上削減）
- [ ] `skills/omniroute*/SKILL.md` の全 10 ファイルが raw GitHub URL 経由で公開取得できる
- [ ] オンボーディングウィザードが新規セットアップ時に「How It Works」tier tour step を表示する
- [ ] Home dashboard の tier coverage widget が configured/active の件数を表示する

---

## 3.9.0 LTS カット（3.8.58 でリハーサル済み）

v3.8.59 の後の次のバージョンは 3.9.0 となり、その先端から長期運用される 2 つのブランチが分岐します：
`stable/v3`（v3 LTS 系列、npm の `latest`）と `develop`（v4、4.0.0 に更新、npm の
`nightly`）です。ブランチ／チャネルモデル、フォワードポート、ラベルについては
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) に、計画については [ROADMAP](../../ROADMAP.md)（フェーズ 3）に記載されています。このカットは 1 回だけ実行します；
3.8.58 ではフォーク上で最初から最後までリハーサルし、3.8.59 では
[GO/NO-GO チェックリスト](./LTS_GO_NO_GO.md) を完了します。

### ドライラン（読み取り専用、いつでも安全に実行可能）

```bash
npm run release:dry-run-lts-cut                       # 実際のカット: HEAD から 3.9.0、前回のタグは v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # ソースコミットを固定
```

`scripts/release/dry-run-lts-cut.mjs` は何も実行しません。git と `gh` を読み取り、シーケンス全体を出力します — 前提条件（ソースが解決できること、ソースリポジトリに完全な履歴があること —
浅いクローンでは `stable/v3` をプッシュできません。受信側は最初の graft された親で pack を拒否するため、完全なクローンからカットするか、先に `git fetch --unshallow origin` を実行してください — 前回の
タグが存在すること、`package.json` が対象バージョンであること、`release-freeze` イシューがオープンであること、既存のリリースブランチ上にオープンな
`Release branch not green` イシューがないこと —
存在しないブランチは `?`（不明）を報告し、green と判定することはありません — omni-queue がリリース PR を取り込むこと（G11: `config/merge-queue/config.json` が有効であり、その
`bases` がリリースブランチを管理し、`mode` が `live` で、そのラベルが存在すること）、`release/*` ルールセットが引き続き削除と force-push をブロックすること、そして
`stable/v3` と `develop` がまだ存在しないこと）、2 つのブランチ手順、どの dormant-workflow
トリガーと `if:` 条件が true になり、どれがリポジトリ変数によってゲートされたままになるか、または canonical リポジトリに固定されるか、予想される dist-tag（`latest` → 3.9.0、`next` と
`nightly` は空）およびロールバックです。終了コード `0` = `RESULT: READY`、`1` = ブロックする前提条件に失敗（`✗`）、`2` = 使用方法エラーです。`--advisory <id,...>` はチェックを警告（`!`）に降格しますが、そのチェックを非表示にはしません。

3.9.0 のリリースフリーズがまだオープンな間に、実際のカットのドライランを実行してください — ブランチはタグ作成後、フェーズ 12c でフリーズを解除する前に作成されます。

### 3.8.58 のリハーサル（フォークのみ）

```bash
# 1. リハーサル用パラメーターで現在の先端に対してドライランを実行
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK のリモートに対して実行（origin、または URL が canonical
#    リポジトリであるリモートは拒否されます。各手順でターミナル上の確認を求められます）
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. フォーク内の dormant workflow を実行（ドライランで canonical-repository
#    pin が報告された場合は workflow_dispatch を使用）、その後ロールバック
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop のバンプコミットは git plumbing を使用して構築され（working tree には触れません）、サイクル開始コミットと同じ 5 つのファイルを更新します：`package.json`、`open-sse/package.json`、
`electron/package.json`、`package-lock.json`、`docs/openapi.yaml` です。`[4.0.0]`
CHANGELOG セクションとその i18n ミラーは、最初の PR の前に `develop` 上で開かれます。
スクリプトが npm dist-tag を変更することはありません — それらのリハーサルはスクラッチパッケージ上で行ってください。

### PR プレビュー成果物（1 回ビルドし、同じバイト列を昇格）

`.github/workflows/preview-artifact.yml` は PR のヘッドから本番用 tarball を 1 つビルドし、その正確なビルドを検証します（#8084 スライス (a)）。同一リポジトリの PR のみが対象で、公開は行いません。

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # または `preview-artifact` ラベルを追加
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # プレビューをインストール
```

実行では `npm ci`、`npm run build:release`、`npm run check:pack-artifact` を行い、tarball を pack し、
`npm run check:pack-boot`（偽のシークレット、一時的なデータディレクトリ）を実行してから再度 pack します。ダイジェストが同一でない場合は失敗し、その後
`artifact-identity.json`（ヘッド SHA、ベース SHA、lockfile ハッシュ、プラットフォーム、アーキテクチャ、node ABI、バンドラー、ビルドポリシー —
`scripts/release/artifact-identity.mjs`）を記録し、別のジョブで tarball にアテステーションを付与します。プレビューを昇格するとは、その tarball をインストールすることです：ソースから再ビルドしてはいけません。

### カット（3.9.0、GO 後）

1. GO を [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) に記録します。
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` を実行すると `RESULT: READY` が出力されます。
3. dry-run が出力するコマンドを使い、`origin` 上に手動でブランチを作成します —
   スクリプトは `origin` へのプッシュを拒否します。レビュー済みの develop コミットを再利用するには、まず 3.9.0 の先端に対してフォーク上で `--execute` リハーサルを実行してください。両方の SHA が出力され、同じコミットをプッシュできます：

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. 最初の PR が作成される前に、`stable/v3` と `develop` を保護します（ルールセット + マージキュー）。
5. 休止中のワークフローは、ブランチの存在によって有効になります。`forward-port.yml`（`stable/v3` への push）、`validate-stable-pr.yml`（`stable/v3` への PR）、`nightly-v4-build.yml`
   （`develop` のビルド）が対象です。運用開始前に、リポジトリシークレット `secrets.FORWARD_PORT_TOKEN` を設定してください（これにより CI が
   forward-port PR で実行されます）。nightly の公開は、所有者がリポジトリ変数 `vars.NIGHTLY_PUBLISH` を `true` に設定し、npm Trusted Publishing が
   `nightly-v4-build.yml` を受け入れるまで無効のままです。チャネルの解決は `scripts/release/dist-tag.mjs` で行われ、`npm-publish.yml` でも同じ
   リゾルバーが使用されます。
6. チャネルを確認します。`npm view omniroute dist-tags --json` の結果で、`latest` = 3.9.0 となり、v4 が公開されるまで `next` / `nightly` が存在しないことを確認します。
7. 必要に応じてロールバックします。`git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   および `npm dist-tag add omniroute@3.8.59 latest` を実行します。

---

## ロールバック

リリースに重大な問題がある場合：

1. `gh release edit vX.Y.Z --prerelease`（最新リリースではないものとしてマークします）
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z`（ユーザーにまだ採用されていない場合のみ）
3. または：`release/vX.Y.0` でホットフィックス → パッチリリース `vX.Y.(Z+1)`
4. GitHub Discussions と Discord ですぐに告知する

## 厳守事項

- `main` に直接コミットしない
- `main` または `release/*` ブランチに対して `git push --force` を使用しない
- Husky フックをスキップしない（`--no-verify`）
- シークレット、認証情報、または `.env` ファイルをコミットしない
- カバレッジは ≥60/60/60/60（ステートメント/行/関数/ブランチ）を維持する
- `src/`、`open-sse/`、`electron/`、または `bin/` の本番コードを変更する場合は、必ずテストを追加または更新する

## 自動同期チェック

PR を作成する前に、ローカルでドキュメント同期ガードを実行します：

```bash
npm run check:docs-sync
```

CI でも `.github/workflows/ci.yml`（lint ジョブ）でこのチェックを実行します。
