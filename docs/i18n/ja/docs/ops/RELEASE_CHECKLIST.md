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

## npm Trusted Publishing (v3.8.51 以降のデフォルト) 要求に応じてステージングされる— 、フォールバックとして直接

`npm-publish.yml`次を通じて発行します**npm 信頼できる公開 (OIDC)**デフォルト: `stage-npm`ジョブ (github でホストされている) は、 GitHubの id トークンを、 —実行するための短期間の npm 認証情報と交換します。リポジトリのシークレットには長期間の npm トークンはなく、2FA プロンプトも添付されません。これは、2FA をスキップするトークンが廃止されつつある現在、npm 制裁をバイパスすることです。これは、 WS1.3 保証を維持しながら、プロジェクトが v3.8.48 まで持っていた完全自動フローを復元します (漏洩したトークンは、トークンがない—だけで公開することはできません)。

**ワンタイムセットアップ (所有者):** npmjs.com →パッケージ`omniroute` →設定→ _Trusted Publisher_ → GitHub: 所有者`diegosouzapw`、リポジトリ`OmniRoute`、ワークフロー`npm-publish.yml` (環境: なし)。それが存在するまで、自動ステップは`ENEEDAUTH`: re-dispatch with `publish_mode=staged` (下記) または`direct`で失敗します。

`dry_run=true`を使用して候補 ref に`npm-publish.yml`ディスパッチして、その tarball を検証し、公開せずにマトリックスをインストールします。実行概要にはSHA-256が記録されます。

### 段階的公開 (リクエストに応じて— `publish_mode=staged`)

npm-publish ワークフローは直接公開しなくなりました。パックされた tarball (`check:pack-boot`) を起動してから`npm stage publish` —を実行し、正確なバイトがレジストリに保存されます。**インストールできません**オーナーが承諾するまで。人間の 2FA ゲートは、その前ではなく、 AFTERザ プルーフに移動しました。

**ワークフローが緑色になった後の所有者のフロー:**

1. `npm stage list omniroute` —ステージ ID を検索します (ワークフローの概要にも出力されます)。
2. ステージングされたバイト (推奨): `npm stage download <id>`確認し、ダウンロードした tarball を一時プレフィックスにインストールしてブートします (`npm run check:pack-boot`同じパック→ install → boot verdict in CIを自動化します)。
3. `npm stage approve <id>` — 2FA プロンプトISパブリッシュ。 `npm stage reject <id>`破棄します。
4. 公開後ネット: 公開後検証ツール (v3.8.49 プランのWS1.4) は、パブリック レジストリから公開されたバージョンをクリーン コンテナーにインストールし、ブートします。

**緊急フォールバック:** `workflow_dispatch`と`publish_mode=direct` 、従来の即時`npm publish`を復元します (ステージング自体が誤動作する場合にのみ使用し、その理由を記録します)。

**ワンタイム強化 (所有者、npmjs.com):** `omniroute`の信頼できるパブリッシャーをステージ専用モードで構成し、漏洩した長期トークンが— CIステージングのみできる場所から直接`npm publish`できないようにします。所有者の 2FA リリースのみ。

**壊れたアーティファクト プレイブック (変更なし):**デフォルトの反射としての`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (分、可逆)。 `npm unpublish` 72h/no-dependentsウィンドウ内でのみ実行され、最初の動きとしては実行されません。 Docker: バージョン タグを決して書き換えない—ロールバックは、 `latest`最後の正常なダイジェストに再ポイントします。

**Dockerハブ`latest` (すべての安定したSemVerパブリッシュで必要):** `docker-publish`ワークフローにはタグを付ける必要があります**両方**`X.Y.Z`であり、 `should-promote-latest.sh`これに同意すると、これが最も安定したSemVer、 `:latest`となります。**同じダイジェスト**。ジョブ後: ハブ`latest`ダイジェストは新しいSemVerダイジェストと等しく、 `last_updated`移動されました。リリースノートで git にのみ存在する修正について説明している間は、 `:latest`古いビルドに残さないでください。 Compose クイックスタートでは`:latest`を使用します。 GitOps `X.Y.Z`を固定し続ける必要があります。 [Dockerリリース チャネル」](../guides/DOCKER_GUIDE.md#release-channels)および#10317を参照してください。

**Dockerハブ組織リポジトリ (`cheaperinference/omniroute`):** Docker Hub はネームスペース間でリポジトリを移動できないため、 `diegosouzapw/omniroute`そのプル履歴とすべてのリリースを保持し、 `docker-publish`の`mirror-org-dockerhub`ジョブは各リリース バージョン (および昇格時の`:latest` ) を`ghcr.io/cheaper-inference/omniroute`から組織リポジトリにコピーします。 `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`シークレットが必要です。これらがないと、ジョブは緑色のままになり、「Docker Hub org Mirror Skiped」という警告が表示され、他のレジストリは正常に公開されます。リリースされたバージョンを後でそこで公開するには、次を実行します**アクション→ DockerイメージをDocker Hub 組織にミラーリングする→ワークフローを実行する**`version=X.Y.Z` (および最も安定したバージョンの場合は`promote_latest` ) を使用すると、既存のイメージがコピーされ、再構築は行われません。そのリポジトリのDockerハブ概要は手動で設定されます。これを編集するAPIは組織アクセス トークンを拒否します。 `deploy/dockerhub/README.md`の内容を貼り付けます。これは、パブリッシュ ワークフローが`diegosouzapw/omniroute`に送信するのと同じファイルです。

また、同じワークフローにより、2027 年 6 月 30 日まで、すべてのリリースが従来のGHCRパッケージ`ghcr.io/diegosouzapw/omniroute`にコピーされるため、そこに固定されたインストールは更新され続けます。そのインデックスには「 `ghcr.io/cheaper-inference/omniroute`に移動」という説明が含まれています。 `GHCR_LEGACY_TOKEN`シークレット ( `write:packages`を使用した`diegosouzapw`の古典的な個人アクセス トークン) が必要です。これがないと、ジョブは「レガシーGHCRミラーがスキップされました」という警告とともにスキップされます。

### 凍結されたリリースの候補イメージ

`docker-publish`リリース ブランチがデフォルト ブランチでなくなると、そのブランチへのプッシュをスキップします。タグ付けする前に手動で実行してください**Docker候補画像**`ref`は凍結されたリリース ブランチまたは完全なコミットSHAに設定されます。このワークフローはイメージを構築し、ログインとパスキーのスモークテストを行い、デフォルトではイメージを公開せずに 3 日間の実行アーティファクトとして保持します。

### DigitalOceanマーケットプレイスのイメージ

ワークフローがデフォルト ブランチに到達すると、 [DigitalOcean Marketplace イメージ ワークフローは](../../.github/workflows/digitalocean-marketplace.yml)成功した後続できます。** Dockerハブに公開する**安定したタグを取得するために実行します。リポジトリ変数`DO_MARKETPLACE_AUTO`未設定または`off`の場合にのみ、デフォルトで手動ディスパッチになります。スナップショットには`build`使用し、テスト済みのスナップショットをレビュー用に送信するにはHTTPSスモーク テストまたは`submit`使用します。自動実行では、既存のスナップショットを持つバージョンがスキップされます。

リリース バージョンを手動でディスパッチして再ビルドします。デフォルトの`submit=false`ビルドとスモークテストを行います。 `submit=true`も投稿します。どちらのトリガーでも、リリース タグと`cheaperinference/omniroute:latest`の一致するダイジェストが必要です。認証情報とリストの検証については、[イメージ キット](../../deploy/digitalocean/README.md)を参照してください。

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

## 詳細なチェックリスト

### プレリリース

- [ ] このリリースを対象とするすべてのPRsは`release/vX.Y.0`にマージされます
- [ ] このバージョンのすべてのオープンLinear/issueアイテムはクローズされるか、次のマイルストーンにプッシュされます
- [ ] `release/vX.Y.0`ブランチのCIグリーン
- [ ] コードに`TODO(release)`マーカーがありません: `grep -r "TODO(release)" src/ open-sse/`
- [ ] 最新のDocker `runtime-os`基本イメージ (現在`cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### バージョンと変更履歴

- [ ] `/version-bump-cc <patch|minor|major>`を実行する (Claudeコード スキル)
  - バンプ`package.json`、 `electron/package.json`
  - 最後のタグ以降の git コミットから`CHANGELOG.md`再生成します
  - README.mdバッジを更新します
- [ ] CHANGELOG.md手動で確認し、必要に応じてコミット メッセージをクリーンアップする
- [ ] `CHANGELOG.md`の最新の semver セクションが`package.json`バージョンと等しいことを確認します。
- [ ] 今後の作業の最初の変更ログセクションとして`## [Unreleased]`保持します
- [ ] `docs/openapi.yaml` → `info.version`の更新は`package.json`バージョンと一致する必要があります

### コードの品質

- [ ] `npm run lint` — 0 エラー (警告はすでに存在します)
- [ ] `npm run typecheck:core` —クリーン
- [ ] `npm run typecheck:noimplicit:core` —クリーン (厳密)
- [ ] `npm run check:cycles:ratchet` — 固定された `metrics.cycles` の上限以内である（単独の `check:cycles` はサイクルが 1 つでもあると終了コード 1 になる、#15281）
- [ ] 予算内で`npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` —クリーン
- [ ] `npm run check:node-runtime` —サポートされるランタイムフロアを満たす (`>=22.22.2 <23`、 `>=24.0.0 <27`、 `src/shared/utils/nodeRuntimeSupport.ts`の`SUPPORTED_NODE_RANGE`ごと、 `package.json` `engines`と調整される)

### テスト

- [ ] `npm run test:unit` —パス
- [ ] `npm run test:vitest` —パス (MCPサーバー、 autoCombo、キャッシュ)
- [ ] `npm run test:coverage` —ゲート60/60/60/60満足 (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (変更がDB / ハンドラーに影響を与える場合)
- [ ] `npm run test:combo:matrix` — pass (コンボ戦略マトリックス: 22 個すべてのパブリック ルーティング戦略の選択決定を決定論的に証明します。コンボ ルーティング、戦略解決、またはフォールバック ロジックに触れたときに実行されます)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (ゲートされたリアルアップストリームスモーク; VPS `root@192.168.0.15`から読み取り専用のDBスナップショットをソースします; 実際のプロバイダーにヒットしますが、クレジットがかかります; CIでは決して実行されません; ゲートなしできれいにスキップします)
- [ ] `npm run test:combo:live:vps` — **optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarios against the live `.15` server via plain Node ESM; requires `ssh root@192.168.0.15`; creates/deletes only `__live_test__*` combos; hits real providers; never runs in CI)
- [ ] `npm run test:e2e` —パス (UI変更)
- [ ] `npm run test:protocols:e2e` —パス (MCP/A2A変更)
- [ ] `npm run test:ecosystem` —パス

### フック (Husky 検証済み)

Husky フックは`.husky/`に存在し、git 操作で自動的に実行されます。

- **事前コミット:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **プリプッシュ:**高速決定性ゲート— `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026 年 6 月 13 日に有効化)。 `test:unit`意図的に除外します (遅い; CI `test-unit`ジョブによってカバーされます)。
  - リリース ブランチをプッシュする前に、 `npm run test:unit`手動で実行します。

フックが失敗した場合: 根本的な問題を修正し、 `--no-verify`でバイパスしないでください。

### 従来のコミット

すべてのリリースバインドされたコミットは、 `type(scope): subject`形式に従う必要があります。

**有効なタイプ:** `feat`、 `fix`、 `refactor`、 `docs`、 `test`、 `chore`、 `perf`、 `style`、 `ci`

**有効なスコープ:** `db`、 `sse`、 `oauth`、 `dashboard`、 `api`、 `cli`、 `docker`、 `ci`、 `mcp`、 `a2a`、 `memory`、 `skills`、 `cloud-agent`、 `guardrails`、 `compression`、 `auto-combo`、 `resilience`、 `providers`、 `executors`、 `translator`、 `domain`、 `authz`

重大な変更: スコープの後に`BREAKING CHANGE:`フッターまたは`!`を追加します (例: `feat(api)!: drop /v0`)。

### ドキュメント

- [ ] `npm run check:docs-sync`パス (事前コミットによる自動実行)
- [ ] `npm run check:docs-all`合格します。その勧告`check:deprecated-versions`明示的にOmniRoute (3.6.x 以前) に起因するバージョンにフラグを立て、日付を無視します。
- [ ] `npm run check:env-doc-sync`終了 0 —コード↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env 契約はそのままです
- [ ] `npm run check:doc-links` 0 を終了します。 —再構築後に壊れた内部マークダウン参照はありません。
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtimeドリフトについてレビューしました
- [ ] 環境変数と運用上のドリフトについて`docs/guides/TROUBLESHOOTING.md`レビューされました
- [ ] `.env.example`が変更された場合: `docs/reference/ENVIRONMENT.md`が更新されました
- [ ] 新しい機能にUIがある場合: `docs/guides/USER_GUIDE.md`それについて言及します
- [ ] 新しい機能にAPIがある場合: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`が更新されました
- [ ] 新機能がモジュールの場合: 専用の`docs/<MODULE>.md`が存在します
- [ ] 重大な変更の場合: `docs/guides/TROUBLESHOOTING.md`は移行に関するメモがあります

### i18n

- [ ] `npm run i18n:check`ソース ドキュメントと同期して 0 —変換状態 (`.i18n-state.json`) を終了します (厳密モードではドリフト ソースはありません。直前のドキュメントの修正には警告モード アドバイザリが許容されますが、タグ付け前は 0 である必要があります)。
- [ ] `npm run i18n:check-ui-coverage` 80% カバレッジフロア以上のUIロケールごとに 0 —を終了します
- [ ] `npm run i18n:sync-ui:dry` 66 のターゲット ロケールすべてで欠落キーが 0 であることを報告します ( `en`ソースを除くすべてのロケール)
- [ ] ソースの英語ドキュメントが変更された場合は、タグ付けする前に`npm run i18n:run` ( `.env`で`OMNIROUTE_TRANSLATION_API_KEY`が必要) を実行してください
- [ ] 翻訳の貢献は、軽微な場合は次のリリースに延期することができます ( CHANGELOGのトラック)

### データベースの移行

- [ ] `src/lib/db/migrations/`に新しいファイルがある場合:
  - [ ] 各移行はべき等です (`CREATE TABLE IF NOT EXISTS`など)
  - [ ] トランザクションにラップされた移行
  - [ ] 番号が正しく付けられている (順序にギャップがない)
- [ ] 新規インストールでテスト: `~/.omniroute/omniroute.db`を削除して`npm run dev`を実行
- [ ] 既存のインストールのテスト: DBのバックアップ、移行の実行、スキーマの検証
- [ ] 移行によってテーブルが書き換えられた場合、WALファイル (`-wal`、 `-shm`) が正しく処理されるようになりました

### プロバイダー カタログ (Zod 検証済み)

- [ ] ロード時に有効な`src/shared/constants/providers.ts` Zodスキーマ
  - [ ] すべてのプロバイダーには必須フィールド (`id`、 `label`、 `kind`など) があります。
  - [ ] 新しい無料プロバイダー向けに提供される`freeNote`
  - [ ] OAuthプロバイダーは`oauthConfig` `src/lib/oauth/constants/oauth.ts`に登録しています
- [ ] 新しいプロバイダーが追加された場合: `open-sse/executors/`の対応するエグゼキューター
- [ ] 非 OpenAI 形式の場合: `open-sse/translator/`のトランスレーター
- [ ] `open-sse/config/providerRegistry.ts`に登録されているモデル
- [ ] `tests/unit/`の単体テストはプロバイダーの分類とルーティングをカバーします

### デスクトップ (Electron)

`electron/`が変更された場合:

- [ ] `npm run electron:smoke:packaged`パス
- [ ] `:win`、 `:mac`、 `:linux`の少なくとも 1 つについてテストされたビルド
- [ ] コード署名証明書の有効期限が切れていない (署名している場合)
- [ ] `electron/package.json`バージョンはルート`package.json`と一致します
- [ ] 自動更新`stable`にリリースするとチャネル ポインターが更新される

### ビルドレイアウト

リポジトリは 3 つの異なる出力ディレクトリを使用します。これらを決して混同しないようにして— 。

| ディレクトリ | 目的                                                               | 追跡されましたか？  |
| ------------ | ------------------------------------------------------------------ | ------------------- |
| `src/`       | アプリケーションソース (TypeScript / TSX)                          | はい                |
| `.build/`    | 中間ビルド— `next build`出力 (`distDir`)                           | いいえ (ギティ無視) |
| `dist/`      | `assembleStandalone`によって組み立てられた出荷可能な npm バンドル— | いいえ (ギティ無視) |

> **オペレーターメモ:**リモートVPSイメージ ディレクトリは`/usr/lib/node_modules/omniroute/app/`ままです。のみ**インレポ**ビルド出力が移動されました (`app/` → `dist/`)。デプロイ スキルは、 `dist/`コンテンツをリモート`app/`ディレクトリ—に rsync しますVPSパスの変更は必要ありません。

**単一ビルド フロー:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Do NOT run `npm run build` followed by a separate `npm run build:cli` for deploy — use `npm run build:release` which does a clean rebuild + sentinel in one command.

### アーティファクトの検証

- [ ] `npm run build:release`成功し、 `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`、 `scripts/scratch`、 `package-lock.json`、またはその他のローカル残留物
- [ ] `dist/server.js`ビルド後に存在します
- [ ] オプションのローカルのパッケージ化されたランタイム スモーク: `npm run dev:candidate -- build`分離された`DATA_DIR`上でパックされた tarball を起動し、 `/api/health` + `/v1/models`をチェックした後の`npm run dev:candidate -- validate` ([コントリビューションのゴールデン パス](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop)を参照)

### タグ付けとリリース

- [ ] `/generate-release-cc` (Claudeコードスキル) を実行します。
  - タグ`vX.Y.Z`を作成します
  - タグとブランチをプッシュします
  - 変更ログ本文を含むGitHubリリースを開きます
  - Electronインストーラーを添付します (ビルドされている場合)
- [ ] または手動で:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### 展開する

スキルのデプロイでは、軽い rsync フロー— 、 `npm pack`、 `npm i -g`を使用しません。

- [ ] ターゲットに一致するデプロイ スキルを使用します。
  - `/deploy-vps-local-cc` —ローカルVPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` —アカマイVPS (69.164.221.35)
  - `/deploy-vps-both-cc` —両方
- [ ] デプロイする前に、 `dist/BUILD_SHA` == `git rev-parse --short HEAD`を確認してください
- [ ] ビルドは、 `node_modules`が実際の場所 (メイン チェックアウトまたは`npm ci`で指定されたワークツリー— NOTシンボリックリンクされたワークツリー) で実行する必要があります。
- [ ] スモークテストのデプロイされたインスタンス:
  - `/dashboard/health` →を開き、バージョン文字列がリリースと一致することを確認します
  - 既知のプロバイダーに対して`/v1/chat/completions`リクエストを実行する
  - `/api/monitoring/health` `CLOSED`サーキット ブレーカーを返すことを確認する
  - MCPトランスポートが応答することを確認します (`/mcp` HTTP、 `/mcp-sse` SSE)

### リリース後

- [ ] `/capture-release-evidences-cc`を実行する (Claudeコード スキル)
  - 新機能のWebP screenshots/recordingsをキャプチャします
  - リリースノート/ブログ投稿に添付
- [ ] GitHubディスカッション / Discordをリリース発表で更新
- [ ] 次のバージョンのマイルストーンを開く
- [ ] 重要な場合: ディスカッションを固定するか、アプリ内バナーの`news.json`に投稿します

### レーダー一般発射ゲート

Radar のアナウンスは、 `active: false`を使用して意図的にコミットされています。アクティベーションは、以下のすべての項目が証明された後の個別の変更です。

- [ ] スタックされたすべてのレーダーPRsがマージされ、リリースチップCIが緑色になります
- [ ] 導入して、レーダー画面がデフォルトで表示され、フィード同期がオプトインするまでアイドル状態のままであることを確認します。
- [ ] 指定された Radar ホストで`GET /planos`、 `/termos`、 `/privacidade`、および`/reembolso`をスモークします。
- [ ] レコードオペレーターidentity/contact/addressとプライベートサービスでの所有者承認の法的レビュー
- [ ] Stripe Checkout と署名付き Webhook をテストモードのみで実行する
- [ ] 承認されたsender/domainを使用して、暗号化されたトランザクション電子メール配信を 1 回実行します
- [ ] バックアップの復元と、予算を制限した監視付きの 1 回の調査の実行を証明する
- [ ] 寄付の証拠を受け入れる前に、 BRL/PIXレビューポリシーを承認してください
- [ ] 前のゲートの後でのみパブリック チェックアウトを有効にし、新しい`news.json` IDをアクティブ化します。
- [ ] ホーム バナーがローカライズされたコピーを使用し、古いIDが閉じられた後に新しいIDが再表示されることを確認します。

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
