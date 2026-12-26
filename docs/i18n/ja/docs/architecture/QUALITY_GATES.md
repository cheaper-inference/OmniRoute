# Quality Gates Reference (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

このドキュメントは、OmniRoute におけるすべての CI 品質ゲートの正式なリファレンスです。
各ゲート、その検証内容、実行される CI ジョブ、ラチェットベースラインまたは合否ポリシーの
どちらを使用するか、ビルドをブロックするかアドバイザリかを説明します。

簡潔な概要と許可リストポリシーについては、`AGENTS.md` の「Quality Gates & Ratchets」セクションを
参照してください。同じシステムの批判的評価、成熟度分類、ツール非依存の
再現計画については、
[品質ゲートプレイブック](../ops/QUALITY_GATE_PLAYBOOK.md)を参照してください。

---

## ゲートのインベントリと実行プロファイル

### 候補の受け入れ

CI ワークフローと Quality Gates ワークフローは、それぞれ安定した判定結果 `Gate / CI` と
`Gate / Quality` を出力します。バージョン管理された受け入れポリシーでは、すべての上流ジョブを
必須またはアドバイザリとして列挙します。適用対象となる必須ジョブは成功しなければなりません。
結果が存在しない、キャンセル済み、スキップ済み、保留中、または不明である場合、PASS を確立できません。
有効な docs-only または catalog-only 分類によりコードレーンを非適用にできます。
コードを含まない PR では、代わりに `test-doc-pinned` ジョブ（条件 `pr-without-code`）が必要です。
draft PR は受け入れ候補ではありません。`hotfix` ラベルによって証拠が免除されることはありません。

両ワークフローは、main/release ブランチへの PR、`main` への push、手動ディスパッチ、
および merge-group イベントを対象とします。Push、ディスパッチ、merge-group では完全な選択を実行します。
`release/**` への push では起動しません（2026-10-18）。各変更はすでに PR 上でマトリックスを実行済みであり、
マージ後の組み合わせは Release-Green の担当です（`docs/ops/RUNNER_BOX.md` → Hosted lane）。
フォークと merge group では、通常なら self-hosted runner を選択するジョブに hosted runner を使用します。
ロールアウト前に、十分な hosted 容量を確認する必要があります。

通常の PR では高速選択を実行します。受け入れポリシーの `full-code` レーン（パッケージ成果物、
Electron smoke、Bun SQLite、エコシステムおよびプロトコルクライアント）は、Mergify の queue draft 上、
または完全実行時にのみ実行されます。
`gh workflow run ci.yml --ref <branch>`。
統合スイート（`test-integration`、2 シャード）は、2026-11-28 にこれらのレーンから分離され、
準備完了したすべてのコード PR で実行されます。omni-queue バッチ内でのみ実行されていた間は、
統合テストを壊した PR が単独では green となり、バッチでは red になる状況がありました。

ブラウザー E2E（`test-e2e`、9 シャード、条件 `e2e-surface`）も、同じ理由により
2026-11-29 に分離されました。#21442 はダッシュボードのモーダルを変更し、単独の CI では E2E をスキップした一方、
omni-queue バッチでは spec に失敗しました。完全実行では、tests-only ではないコードを含むすべての差分に対して
引き続き実行されます。準備完了した PR では、差分が E2E サーフェスに触れる場合に実行され、
`Gate / CI` がそれを要求します。それ以外の PR ではスキップされます。サーフェスは 1 つの分類器出力
`e2eSurface`（`scripts/quality/classify-pr-changes.mjs` の `touchesE2eSurface()`）であり、
ジョブの `if` と受け入れ条件の両方から読み取られます。これは、ベースの先端に対して PR が変更する内容を読み取ります。
実行時にチェックアウトするマージコミットのファイルを、その第 1 親と比較します
（`scripts/quality/pr-merge-files.mjs` に `--e2e-surface-from` を渡します）。その他のフラグは
`base.sha..head.sha` を読み取ります。PR がベースより遅れている場合、この差分にはブランチポイント以降に
ベースが変更した内容も逆向きに列挙されます（#21344、103 コミット遅れ：8 ファイルに対して 333 ファイル）。
マージコミットの一覧を読み取れない場合、`e2eSurface` は `true` になります。サーフェスは次のとおりです。

- インターフェース：`ui` 変更ドメイン（`src/app/(dashboard)/**` および
  `src/shared/components/**`）、`src/app/api/**` を除き、かつルートハンドラーを除いた
  `src/app/**` の残り（ダッシュボード外のページ、レイアウト、`globals.css`、エラーページ）、
  およびベンダー提供のキット `packages/ui-kit/**`。いずれの場合も、それらのテストとドキュメントを除く；
- すべてのページが通過するエントリ：`src/proxy.ts` と `src/server/authz/**`
  （authz パイプラインは、`/login` への経路を含め、すべてのページへのアクセスを決定します）、
  `next.config.*`、`postcss.config.*`、`package-lock.json`（`next`、`react`、または
  `@playwright/test` の更新はアプリまたはスイート自体の runner を変更します）、
  `src/i18n/request.ts` および `src/i18n/routeNamespaces.generated.json`。それらのテストと
  ドキュメントを除く；
- スイート自体のファイル：そこにある `*.test.*` ファイルを除く `tests/e2e/**`
  （`ecosystem`、`protocol-clients`、`system-failover` は別のジョブに属します。
  Playwright の `testMatch` は `**/*.spec.ts` であるため、対象となるのは spec と、
  spec が import する隣接モジュールです）、`playwright.config.*`、
  `scripts/quality/balance-e2e-shards.mjs`、`config/quality/e2e-timings.json`、
  および `scripts/dev/run-next-playwright.mjs`（Playwright が起動するサーバー）。

意図的に除外しているため、このような PR では引き続き omni-queue バッチで最初に E2E spec を満たします。

- `package.json` 単独：そのスクリプトは頻繁に変更されますが、アプリは変更しません（依存関係の更新では
  `package-lock.json` も変更され、これは対象になります）；
- `public/**`：サーバーがそのまま提供する静的ファイル；
- `src/i18n/messages/**`：カタログのみの差分はコードではないため、E2E ジョブに必要なビルドは
  その差分では実行されず、翻訳の展開はリリースに属します；
- これらのパスの外部にある共有フックとストア：import グラフなしにそれらを区切るパスプレフィックスはありません；
- バックエンドコード：`src/app/api/**` および `src/app/**` 配下のその他すべての Next ルートハンドラー
  （`route.ts`、`.tsx`、`.js`、`.mjs`）。たとえば `src/app/a2a/route.ts` と
  `src/app/healthz/route.ts` です。`src/app/(dashboard)/**` 配下のハンドラーは
  `ui` ドメインに残ります。

この条件により、`Gate / CI` の前に 9 シャードが必要となる PR は、サーフェス上の機能 PR 以外にも次のとおりです。

- `main` へのリリース PR（draft を離れた時点）：そのマージコミットがサイクル全体を含むため；
- sync-back PR（`main` から次の `release/vX.Y.Z` へ）：そのマージによってインターフェースファイルまたは
  上記のエントリのいずれかが取り込まれるため；
- `config/quality/e2e-timings.json` を変更する `chore/derived-refresh` からの robot PR。

各 JSON レシートは、チェックアウトされた SHA、ワークフロー実行、試行回数を識別します。
CLI は checkout/event SHA の不一致を拒否します。ワークフローテストは、判定ジョブの `needs` リストに
ポリシーの所属を紐付けるため、新しいレーンや削除されたレーンが気付かれないまま消えることはありません。
レシートが対象とするのはそれぞれのワークフローであり、公開、デプロイ、または既存のアドバイザリースキャナーの
内部処理ではありません。ブランチルールで両方のチェック名を有効化することは、別個の管理上の変更です。
これらのジョブを追加しただけでは、ブランチは保護されません。

### キューをマージする

> **2026-11-19: Mergify マージ キューが廃止されました**(オーナーの判断)。 `.mergify.yml`いいえ
> キューを定義し、プル リクエストをマージまたは書き換える Mergify コマンドを拒否します。
> リリースPRsは、リポジトリ ルールセット「アクティブなサーバーにはグリーン ゲートが必要」に基づいて手動でマージされます。
> release" (`Gate / CI` + `Gate / Quality`) オムニキューがライブ モードで実行され、
> その後はオムニキュー ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) )。以下で説明する Mergify ドラフトのワークフロー処理は`ci.yml`および`quality.yml`にまだありますが、Mergeify ドラフトは開かれなくなります。

`queue`ラベルは、 PR Mergify キュー (`.mergify.yml`) に送信します。 Mergify は`mergify/merge-queue/`ブランチ上でドラフトPRを開き、 CIそこで完全な選択を実行し、 `Gate / CI`、 `Gate / Quality` 、 `Merge integrity (changelog + generated skills)`が通過すると元のPRがマージされます。

デキュー後、プッシュによってPR再キューされるとは限りません。 `@mergifyio queue`にコメントしてください。

### PR のタイトル・本文の編集とターゲット変更

`ci.yml`、`quality.yml`、`api-route-typecheck.yml` は `pull_request` の `edited`
イベントを監視します。GitHub はこのイベントを次の 2 つの異なる事象に対して送信します。

- **ベースの変更**（リターゲット。各リリース凍結時と同様）。イベントには
  `changes.base` が含まれます。実行は、`synchronize` の場合とまったく同じように、新しいベース上の
  head を共有コンカレンシーグループで検証するため、古いベースでの古い実行をキャンセルします。
- **タイトルまたは本文の編集**（`changes.title` または `changes.body`、`changes.base` はなし）。
  ボットはプルリクエストごとに複数回これを行います。Mergify はドラフトにキューの概要を書き込み、
  CodeRabbit は概要を書き込み、Blacksmith アプリはフッターを書き込みます。このような実行は独自の
  コンカレンシーグループ（`-metadata-edit-<run_id>`）を使用するため、同じ head 上の実際の実行を
  キャンセルできず、`Merge integrity` を含むすべてのジョブがスキップされます。実行の結論は
  `skipped` になります。

どの変更も指定しない `edited` イベントは、すべてを実行します。

スキップされたジョブは、評価されていない `name:` 式によって命名されます。そのため、チェックを
名前で読み取るコンシューマー（`Gate / CI`、`Gate / Quality`、`Merge integrity (changelog + generated
skills)`、`API Route Typecheck`）ごとに式の名前が付けられています。編集実行でスキップされたジョブは、
その後必要な名前を取得しないため、ブランチルール、Mergify、omni-queue に対して、実際の実行のチェックが
その名前の最新のものとして残ります。必要な名前を持つスキップ済みチェックは、ブランチルールには成功として
読み取られ、Mergify には失敗として読み取られるため、ある実行では（2026-11-04）#18961 がデキューされました。
omni-queue は、結論が `skipped` になった実行によって、その head 上の実際の実行を置き換えることを許可しません
（[`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)）。
この契約は `tests/unit/ci-mergify-candidate.test.mjs` と
`tests/unit/merge-queue/workflows.test.mjs` によって固定されています。

### 受け入れレデューサーに保持される証拠

`scripts/quality/validate-release-acceptance.mjs` は、与えられたプランとそのマニフェストを
縮約しますが、そのプランが完全なリリースパイプラインを網羅していることを確立するものではありません。
そのレポートは、そのプランが `VERIFIED` である場合でも、`releaseAcceptance: false` を明示的に設定します。
`release-acceptance.yml` ワークフローは、実際のビルド、パッケージ、ブート、プロモーションのレシートではなく、
引き続きシャドーフィクスチャを使用します。

CLI では、保持された証拠を検証するために `--evidence-root` が必要です。ファイルは
`<evidence-root>/<artifact_id>/<member>` として解決され、SHA-256 としてハッシュ化されます。証拠のない
PASS レコード、欠落または変更されたファイル、安全でないパス、またはシンボリックリンクがある場合、
検証は妨げられます。ファイルの欠落は、空の成功ログと同等ではありません。既存の SHA／実行／試行の
チェックは独立したままです。一致するバイト列が古いレシートを救済することはありません。ファイルの整合性は、
実行の真正性やアーティファクトのプロモーションの証明ではありません。

### 静的スキャンのインベントリ

バージョン管理される npm エイリアスのインベントリと静的スキャンのメンバーシップは
`config/quality/gate-manifest.json` にあります。`npm run check:gate-manifest` を実行すると、
`package.json` に対するスクリプト名と完全なコマンドを検証できます。追加、削除、コマンドの差異は、
ローカルフックと CI の変更分類ジョブの両方を失敗させます。エイリアスはワークフロージョブ、マトリクス
インスタンス、テストケースのいずれでもないため、これらの数を互換可能なものとして提示してはなりません。

`npm run quality:scan -- --list` または `npm run quality:scan:fast -- --list` を使用すると、
実行せずに選択されたエイリアスを確認できます。ランナーは npm エントリーポイントを呼び出すため、
そのランタイム（設定されている場合は Bun を含む）が保持されます。マニフェストは、これらのプロファイル外の
エイリアスを個別に呼び出されるものとして記録し、メンテナンスコマンドは読み取り専用スキャンプロファイルで
禁止されています。

これらのプロファイルが対象とするのは静的スキャンのみです。プロダクトテスト、カバレッジ、パッケージング、
外部チェック、候補の完全なリリース受け入れを証明するものではありません。ワークフローの受け入れ判定では、
リンクされた `config/quality/admission-policy.json` と `scripts/quality/admission-verdict.mjs` を使用します。
リリースオブザーバープロファイルは分離されたままです。該当するチェックとレシートを個別に確認してください。
完全なオブザーバーの静的コマンドは `config/quality/release-green-static-profile.json` で宣言されており、
`audit:deps`、ミューテーションテストの選択、翻訳チェックが含まれます。ローダーは npm コマンドを
package.json とモデル化された CI/Quality 宣言に対して検証し、シェルトークンを引数として実行する代わりに、
差異を拒否します。必須スキャナーの SKIP/INCOMPLETE 出力によって PASS を確立することはできません。
プロファイルは外部除外を記録しますが、ホストされたカバレッジ、テストマトリクス、パッケージ、デプロイの
証拠に取って代わるものではありません。以下の文章によるインベントリは参考情報であり、ゲートが実際に
実行されたことの証明ではありません。

スクリプトは `scripts/check/`（ポリシーゲート）と `scripts/quality/`（ラチェットエンジン）にあります。
CI の信頼できる唯一の情報源は `.github/workflows/ci.yml` です。

### リリース PR の高速パス（`quality.yml`）

`.github/workflows/quality.yml` は、`main/release` の PR、`main` へのプッシュ、
ディスパッチ、マージグループにおける CI を補完します。PR ではパスフィルターされた高速チェックを使用します。恒久的に
無効化されていた重複ビルドは削除され、実際のビルド/パッケージ/ブートチェックは CI に残っています。
ユニットスイートと vitest は CI（`Unit Tests (N/16)` および `Vitest`）でのみ実行されます。

| ジョブ                                           | 対象範囲                                                                                                                         | ブロッキング         |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | ドキュメント/コード PR、API ドキュメント参照、および docs-all                                                                    | はい                 |
| `Fast Quality Gates`                             | コード PR、ci.yml のどのジョブも実行しない静的チェック、新規コードのラチェット、TS7 ラチェット、忘れられた兄弟テスト（警告扱い） | はい                 |
| `Impacted unit tests (TIA shadow)`               | コード PR、変更の影響を受けるユニットテスト。#8084 の根拠として使用（`Gate / Quality` の外部）                                   | いいえ               |
| `Merge integrity (changelog + generated skills)` | ドラフトではない PR、変更履歴および生成されたスキルの同期                                                                        | はい、フォークを含む |

#### 忘れられた兄弟テストのレポート

`npm run check:forgotten-sibling-tests` は `Fast Quality Gates` の警告扱いのステップとして実行され、
テスト影響マップの背後にあるインポートリゾルバーを再利用します。
変更されたすべての本番モジュールについて、候補テストがプルリクエストの差分に存在しない場合に、
決定論的な
`changed module/symbol -> static consumer -> candidate sibling test` チェーンを報告します。Markdown の概要と JSON の結果は、
ブロッキング展開の前に調整するため、`forgotten-sibling-tests` ワークフローアーティファクトとして保持されます。

バレル再エクスポートと動的インポートは解決診断にのみ使用され、ブロッキング対象の指摘を作成することはありません。
レビュー済みの例外は
`config/quality/forgotten-sibling-allowlist.json` に記載されています。各エントリにはコンシューマーと候補テストを明記し、
具体的な理由を示し、GitHub の issue または pull request にリンクする必要があります。不正なエントリは失敗として扱われます。
例外によって、削除された候補テストや `.skip`/`.todo` を追加する差分を抑制することはできません。
アサーションの弱体化やその他のマスキングは、独立してブロッキングする
`check:test-masking` ゲートの管轄です。

### ジョブ: `lint`

`main` または `release/**` への承認済み PR で、コードの変更がある場合に実行されます。失敗するとマージをブロックします。

| スクリプト（`npm run ...`）       | 検証内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ブロッキング                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `check:node-runtime`              | Node.js のバージョンがサポート範囲内であること                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | はい                                    |
| `check:cycles`                    | `src/` + `open-sse/` 全体にわたる循環インポート（ASTベース、tsconfig の `paths` を解決）。ベア実行では、サイクルが1つでも存在する場合は常に終了コード 1 で終了し（#15281 以降のフェイルクローズ）、SCC を一覧表示します。`check:cycles:ratchet`（CI が実行するもの）は、`quality-baseline.json` の `metrics.cycles` 上限を超えるとブロックします。現在は 14、`direction: down` であるため、減少のみ可能です（#15159 G-01/G-02）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | はい（ラチェット）                      |
| `check:boundary`                  | `open-sse → src` の結合：エンジンからアプリへのファイル間の一意なインポート（`scripts/quality/measure-boundary.mjs`。エッジリストは v4 コア／モジュール分割の是正バックログです）。ベア実行ではアドバイザリーレポートを出力します（`quality:boundary` と同じ）。`check:boundary:ratchet`（CI が実行するもの。`quality.yml` の高速ゲート用ラチェットループにも含まれます）は、`quality-baseline.json` の `metrics.boundaryOpenSseToSrc` 上限を超えるとブロックします。測定値 771 を基準値として設定し、`direction: down` です。`--update` で上限を下げることのみ可能です。PR ではベース相対となります（`--base-ref`。以下を参照）                                                                                                                                                                                                                                                                                                                                                                                   | はい（ラチェット）                      |
| `check:route-validation:t06`      | すべてのルートに Zod スキーマが存在すること（Tier 6 ポリシー）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | はい                                    |
| `check:any-budget:t11`            | `@ts-expect-error // any` の数が予算を超えない（Tier 11 catraca）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | はい                                    |
| `check:provider-consistency`      | `providers.ts` 内のすべてのプロバイダーに、`providerRegistry.ts` 内の対応するエントリが存在する（およびその逆。ただし許可リストの範囲内）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | はい                                    |
| `check:model-lifecycle`           | 手動管理されている3つのルーティングテーブルが、チェックイン済みのライフサイクルスナップショット（#11503）との整合性を維持している：`FITNESS_TABLE`（`taskFitness.ts`）は、`REGISTRY` がルーティング可能な引退済み ID をスコアリングしない；すべての `BUILT_IN_ALIASES` のターゲットが `REGISTRY` に存在し、引退済み ID のスナップショットには存在しない；`REGISTRY` に残っているすべての引退済み ID が転送されるか、`allowedRetiredInCatalog` に記載されている；また、`DEFAULT_DEGRADATION_MAP` のソースまたはターゲットが、そのスナップショットで引退済みとして記載されていない。このチェックによって、モデルが現在稼働中のアップストリームから提供されていることが証明されるわけではない。オフラインで実行され、`config/quality/model-lifecycle.json` と比較する。このファイルは `npm run quality:refresh-model-lifecycle`（ネットワーク接続が必要。CI には組み込まれていない）で手動更新される。`allowedRetiredInCatalog` はバーンダウン用のラチェットであり、追跡用 issue がある場合にのみエントリを追加する。 | はい                                    |
| `check:fetch-targets`             | クライアント側の `src/` にあるすべての `fetch("/api/...")` が実在する `route.ts` に解決される                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | はい                                    |
| `check:deps`                      | リポジトリ内のすべての `package.json` に含まれる、`npm install` 可能なすべての依存関係が `dependency-allowlist.json` に登録されている。新しいピン留めされていないパッケージやスロップスクワッティングされたパッケージにはフラグが付けられる                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | はい                                    |
| `audit:deps`                      | 5つすべての独立したロックファイル（ルート、Electron、OpenCode plugins v1/v2、provider）に対する npm audit。High および Critical のアドバイザリは、これらのルートの `package.json` または `package-lock.json` を変更するプルリクエスト、およびすべての非 PR 実行（nightly Release-Green は base-red を開く）をブロックする。それ以外のプルリクエストには警告が表示される。`config/quality/dependency-audit-exceptions.json` にあるレビュー済みで有効期限付きの例外（`check:vuln-ratchet` と共有）により、開発専用パッケージの、記載された Critical 未満のアドバイザリを対象にできる。以下の「依存関係アドバイザリの例外」を参照。監査が存在しない場合や失敗した場合は INCOMPLETE となり、ブロックされる。スコープごとのロックハッシュとレポートは保持される。                                                                                                                                                                                                                                                       | はい                                    |
| `check:lockfile`                  | 追跡されるすべての`package-lock.json` (ルート、 ElectronおよびOpenCodeパッケージ) の整合性— https レジストリ、整合性ハッシュ、ホスト オーバーライドなし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | はい                                    |
| `check:licenses`                  | 本番依存関係に対する SPDX ライセンス許可リスト                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | はい                                    |
| `check:tracked-artifacts`         | ビルド成果物 / コミット済みの `node_modules` シンボリックリンクなし（husky の pre-commit でも実行。pre-push は意図的に軽量 — #6716）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | はい                                    |
| `check:ai-attribution`            | PR のコミット、タイトル、本文に AI/bot の `Co-Authored-By` トレーラーまたは AI 生成フッターがないこと — ハードルール #16（PR→`release/**` 用の `quality.yml` 高速ゲートループ内 — イベントペイロードを読み取り、PR 以外では no-op — および PR→`main` 用の `ci.yml` lint にある PR 専用ステップ。また husky の `commit-msg` フックでも実行。人間の共同作成者は許可。#14436）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:vitest-exclusions`         | すべての Vitest 除外に追跡 issue が指定され、`config/quality/vitest-exclusions.json` に記載されていること（#13204）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | はい                                    |
| `check:file-size`                 | ソースファイル（`src/`、`open-sse/`、`electron/`、`bin/`）内の `.ts`/`.tsx` は `cap` 以内に収まり、テストファイル（`*.test.ts(x)`）は `testCap` 以内に収まり、`file-size-baseline.json` で凍結されているファイル（`frozen` / `testFrozen`）は記録されたサイズを超えて増加してはならない                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | はい                                    |
| `check:error-helper`              | executor/handler のエラーレスポンスでは `buildErrorBody()` / `sanitizeErrorMessage()` を使用する（ハードルール #12）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | はい                                    |
| `check:migration-numbering`       | マイグレーションファイル名: 旧 `001`–`241` 系列は凍結され、新しいファイルは `YYYYMMDDHHMMSS_<description>.sql` とする。PR のベースに対して、削除されたマイグレーション、互換性エントリなしの名前変更、順序が不正なマイグレーション、または最終スキーマが可換にならない編集を拒否する。また、コミットで `src/lib/db/migrations/` 配下のファイルがステージングされる場合は husky の pre-commit フックでも実行される（名前、重複、凍結系列のみ。ベースとの比較は CI に残る — #20578）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:public-creds`              | `publicCreds.ts` 以外に OAuth のリテラル `client_id`/`client_secret` や Firebase の Web キーを置かない（ハードルール #11）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | はい                                    |
| `check:db-rules`                  | `src/lib/db/` モジュール以外で生の SQL を使用しない。`localDb.ts` からのバレルインポートを使用しない（ハードルール #2/#5）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | はい                                    |
| `check:known-symbols`             | ディスパッチテーブルに登録されたプロバイダー executor、ルーティング戦略、translator がディスク上のファイルと一致していること — 孤立したシンボルや未宣言のシンボルを許可しない                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | はい                                    |
| `check:route-guard-membership`    | 子プロセスを起動するすべてのルートを `isLocalOnlyPath()` で分類する（ハードルール #15/#17）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | はい                                    |
| `check:test-discovery`            | リポジトリ内のすべての `*.test.ts` / `*.spec.ts` ファイルが、少なくとも1つのテストランナーによって収集される（ラチェット: `test-discovery-baseline.json` の孤立ファイル一覧は縮小のみ可能）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | はい                                    |
| `check:test-tla-order`            | `tests/unit` 配下の `node:test` ファイルでは、テストを登録し、トップレベルの `await` に到達した後、さらにテストを登録してはならない（#18045; ラチェット: `test-tla-order-allowlist.json` は縮小のみ可能）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | はい                                    |
| `check:agent-skills-sync`         | 生成されたエージェントスキルの成果物がソースカタログと一致する（差分がない）。リリースモードではすべてのスキルをチェックし、フィーチャー PR（`pr` モード）では、生成テキストを編集するスキルのみをチェックする — [生成ファイルと派生ベースライン](#generated-files-and-derived-baselines-written-at-release) を参照                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:provider-asset-provenance` | プロバイダーのロゴ/アセットに、記録された出所情報のエントリが付与されている                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `lint:json`                       | JSON 設定ファイルが解析可能で、リポジトリの lint ルールを満たしている                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `typecheck:core`                  | エラーなしで TypeScript をコンパイルする（警告は助言扱いのみ）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | はい                                    |
| `typecheck:noimplicit:core`       | 厳格な `noImplicitAny` — 将来を見据えたチェック。既存の多くの呼び出し箇所には、まだ型注釈が必要                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **助言的**（`continue-on-error: true`） |
| `check:dashboard-typecheck`       | `src/app/(dashboard)/**` に対象を限定した `tsc`（#7033） — `typecheck:core` の厳選された27ファイルの許可リストにはダッシュボードのTSXが一つも含まれておらず、`next build` も型チェックを行わない（`next.config.mjs` で `ignoreBuildErrors: true` が設定されている）。そのため、そこで発生した孤立識別子の回帰（#6625/#6909）はCIから見えなかった。ファイルごとおよびTSコードごとに固定されたベースラインの件数（`config/quality/dashboard-typecheck-baseline.json`。`check:known-symbols` と同じ古いベースラインによる強制パターン）との差分を取り、ベースラインの件数を超える**新しい**エラーだけでゲートが失敗する。既存のエラーを修正した場合は、`--update` でラチェットダウンする。                                                                                                                                                                                                                                                                                                                            | はい                                    |
| `check:build-typecheck`           | `tsconfig.build.json`（`src`、`open-sse`、`packages`、`bin`、`scripts`、`electron/**/*.d.ts`）全体を対象とした本番用アプリの型チェック。`typecheck:core` の27ファイルの許可リストとダッシュボードゲートでは対象とならない範囲である。`config/quality/build-typecheck-baseline.json` との差分を取り、ファイルとコードの組み合わせごとの件数が新規または増加した場合は失敗し、減少した場合はラチェットを促す。実行結果に新規または増加した組み合わせが含まれている間は `--update` を拒否し、`--force-regressions` を渡した場合のみ許可する。また、新たに診断対象外となったファイルについても `--force-nocheck` を渡さない限り拒否する。そのため、成功させるためにベースラインを広げることと、恒久的な無視を許可することは、意図的に分けられた二つの操作となる。単独の `--force` は拒否される。さらに、`@ts-nocheck` を使用するファイルは診断を一切報告せず、そうでなければすべてのゲートから見えなくなるため、ビルド対象範囲について `config/quality/ts-nocheck-baseline.json` との照合も行う。                      | はい                                    |

#### 2つの型チェックプログラムは異なる答えを返す

`typecheck:core` と `check:build-typecheck` は、異なるオプションのもとで異なるプログラムをコンパイルするため、同じファイルが一方ではクリーンでも、もう一方では大量のエラーを含むことがあります。

`tsconfig.build.json` では `"strict": false` が設定されているため、`noImplicitAny` は無効です。core の設定では、より厳格なオプションを使用して厳選された27ファイルの許可リストをコンパイルし、各エントリのインポートグラフをたどります。そのため、ビルドプログラムには一度も現れないファイルも、こちらではチェックされます。

ファイルが型付けされているかを判断する際には、この違いが重要です。**`check:build-typecheck` で診断がゼロでも、ゼロとは限りません**。26ファイルから `@ts-nocheck` を削除したところ、23ファイルはビルドプログラムではクリーンでしたが、そのうち16ファイルでは、厳格なプログラムで約120件の暗黙的なanyエラーが表面化しました。ファイルをクリーンと判断する前に、両方を確認してください。

### ジョブ: `quality-gate`

`lint` の後に実行されます（`lint` ジョブのESLintレポートを読み取ります）。ユニットテストのシャードおよび
`test-coverage` と並行して実行され、カバレッジの完了を待ちません。失敗するとマージをブロックします。

| スクリプト                   | 検証内容                                                                                                                                                                  | ブロッキング          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `quality:collect`            | `quality-metrics.json` を出力する（lint ジョブのレポートから取得した ESLint の警告／エラー数、OpenAPI および i18n UI カバレッジ。このジョブにはカバレッジレポートはない） | Yes（ratchet の上流） |
| `quality:ratchet`            | `quality-baseline.json` の各メトリクス（`coverage.*` を除く）が悪化していない（`--allow-missing --except coverage.`；ESLint の警告数 ≤ ベースライン）                     | Yes                   |
| `check:duplication`          | コードの重複（jscpd@4）が `quality-baseline.json` のベースラインを超えない                                                                                                | Yes                   |
| `check:complexity`           | ファイルレベルの循環的複雑度が上限を超えない（コア ESLint の `complexity` + `max-lines-per-function`）                                                                    | Yes                   |
| `check:cognitive-complexity` | 認知的複雑度の ratchet（`eslint-plugin-sonarjs`） — 個別の ESLint パス。CI では両方を単一の `check:complexity-ratchets` ステップとして統合して実行する                    | Yes                   |
| `check:dead-code`            | 未使用のエクスポート／ファイルの ratchet（knip）がベースラインと比較して悪化しない                                                                                        | Yes                   |
| `check:compression-budget`   | 圧縮ベンチマークの予算 — エンジンごとのトークン削減量の下限が悪化しない                                                                                                   | Yes                   |
| `check:type-coverage`        | 型付け率の ratchet（`type-coverage`）が悪化しない。主に `typecheck:noimplicit:core` を包含する                                                                            | Yes                   |
| `check:codeql-ratchet`       | 未解決の CodeQL アラート数が悪化しない（`gh api` 経由で読み取り、トークンがない場合は正常にスキップ） — 更新頻度と手動トリガーについては下記の「CodeQL ratchet」を参照    | Yes                   |
| `check:type-scale-ratchet`   | Kit の型スケール：`src/` 内の 12 px 未満のサイズと `font-bold` は減少のみ許可（`typeScaleSubFloorSizes`、`typeScaleFontBold`）。pre-commit フックでも実行される           | Yes                   |

#### カバレッジの ratchet は `test-coverage` で実行される

`quality-baseline.json` の `coverage.*` メトリクスは `quality-gate` では判定されません。
`test-coverage` ジョブ（「カバレッジ」）が、マージ済みレポート（`coverage/coverage-summary.json`）を
ビルドするステップの直後に、それ自体で判定します。

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` は名前がプレフィックスで始まるメトリクスを残し、`--except <prefix>`
  はそれ以外のすべてのメトリクスを残す（`scripts/quality/lib/metric-filter.mjs`）。`--only coverage.`
  の場合、コレクターはカバレッジサマリーだけを読み取り、それ以外は読み取らない。ESLint の走査も
  lint アーティファクトも行わないため、`test-coverage` は `lint` に依存しない。
- `test-coverage` での実行は厳格である。`--allow-missing` がないため、レポートに含まれていない
  ベースラインの `coverage.*` メトリクスがあるとジョブは失敗する。ベースラインのメトリクスを
  1 つも選択しないフィルター（プレフィックスの誤記）は、メトリクス 0 件で成功するのではなく、
  2 で終了する。
- ベースラインの各メトリクスは、2 つのジョブのいずれか一方でのみ判定される。
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` はベースラインと `ci.yml` を読み取り、
  2 つのスライスが重複している場合、またはメトリクスがどちらにも含まれていない場合に失敗する。

分割した理由：以前の `quality-gate` は、カバレッジサマリーを読み取るためだけに
`test-coverage` の完了を待っていた。そのためジョブ全体が CI のクリティカルパスの最後に置かれ、
`--allow-missing` によってカバレッジレポートがない場合はカバレッジの ratchet がスキップされていた。
現在は、ユニットシャードまたはカバレッジジョブの実行結果にかかわらず、決定論的な ratchet が実行される。
カバレッジの悪化があると `test-coverage` ジョブ（「カバレッジ」チェック）が失敗し、従来の
「Quality Ratchet」は失敗しなくなった。

#### ユニットカバレッジ：シャードごとにマージ

各 `test-unit` シャードは独自の生の V8 カバレッジをまとめ、`test-coverage` はその 16 件の結果を、
判定に使用するレポートへまとめる。すべてのイベント（プルリクエスト、プッシュ、omni-queue
候補、`merge_group`、dispatch）で、次の処理が行われる。

- 各シャードは生の V8 カバレッジを使用してスイートを実行し、封印する（`prepare-v8-coverage.mjs pack`）。
  封印済みアーティファクトを 1 つの部分集計へまとめ（`prepare-v8-coverage.mjs merge-shard`。
  admission、verification、および fold は `prepare` が使用するものと同じ）、それを
  `coverage-partial-<attempt>-<shard>` としてアップロードする。この部分集計には、まとめる際に
  使用した封印済みの生データマニフェスト（`pack-manifest.json`、バイト単位で同一）が含まれる。
  成功したシャードは他に何もアップロードしない。失敗したシャードは、生ファイルを
  `failed-unit-coverage-<attempt>-<shard>` として引き続きアップロードする。
- `test-coverage` 、 `select-v8-coverage.mjs <receipt> 16 partial`で各シャードのプロデューサーを選択し (シャードの最新の試行は成功し、パッケージ化、マージ、アップロードの手順が完了しました。生のアーティファクトが独自の受信ポリシー`v8-shard-partial-provenance-v1`に従って従ったルール)、それらの 16 個の部分ファイルをアーティファクト ID 別にダウンロードし、それらをフォールド (`prepare-v8-coverage.mjs combine`) し、上記のしきい値とカバレッジ ラチェットを使用して c8 レポートをレンダリングします。

失敗時は閉鎖側に倒れます。部分ファイルが欠落している、別の試行・実行・候補のものである、変更されている（packed または raw のハッシュが異なる）、部分ファイルの名前を持つ raw アーティファクトである、レシートが選択したものではない、他の部分ファイルとは異なるチェックアウトルートでマージされている、または保持している sealed manifest 以外の raw 入力、バイト列、候補ソースを示している場合、`combine` は c8 の実行前にジョブを停止します。`prepare` と `merge-shard` は raw アーティファクトの名前を持つ部分ファイルを拒否し、想定されるすべてのシャードは instrumented coverage を持ち込む必要があります。sealed manifest との照合は宣言的なものです。部分ファイルとそれが保持する manifest が一致することは証明しますが、その部分ファイルがそれらの raw ファイルから折りたたまれたことまでは証明しません。そのため、以前に偽造された raw アーティファクトが通過したのと同じように、一致する manifest とともに再度 seal された偽造部分ファイルも通過します。`tests/unit/build/v8-shard-partials.test.mjs` と
`tests/unit/build/v8-partial-selection.test.mjs` は拒否動作を固定し、
`tests/unit/build/ci-coverage-per-shard.test.mjs` はワークフローを固定し、そのステップをエンドツーエンドで実行します。

実際の実行（46251359087 と 46277472990）で測定したところ、部分ファイルのサイズは 25–29 MB で、シャードの raw アーティファクトは 2.6–2.8 GB でした。シャードの実行時間は 40–70 秒長くなります。`merge-shard` は 55–90 秒かかり、置き換えられた raw のアップロードは 15–26 秒でした。マージを内部に含めて測定した最も遅いシャードは 27.8 分で、すべてのイベントにおける `test-unit` の制限時間 35 分より約 7 分短くなりました。マージステップには 2 つの上限があるため、ハングしたマージはステップを失敗させますが、シャードは raw ファイルを引き続き保持します。コマンドはジョブのシェル内で `timeout --kill-after=30s 300` の下で実行され、ステップの 6 分間の `timeout-minutes` はランナーエージェント側の最後の防波堤として残ります。エージェント側の上限だけでは、候補 b156 のシャード 3 がハングした際には発動しませんでした（ジョブ 142010779551 は、30 分後にジョブ制限でキャンセルされました）。ヒープは V8 isolate 1 つあたり 2048 MB です。メインスレッドと最大 4 つの検証スレッドはランナーの 16 GB 内に収まりますが、各 8192 MB では 40 GB が必要でした。時間は `test-coverage` で取り戻されます。raw アーティファクトをダウンロードしなくなったため（126–259 秒、21.8 GB ではなく 211 MB の部分ファイル）、また最初にランナーディスクを解放しなくなったため（52–147 秒、そのステップの実行前にホステッドランナーには 87 GB の空きがありました）、さらに raw の折りたたみも実行しなくなったためです。以前は Merge + report + gate に 711–764 秒かかっていましたが、`combine` は 26–29 秒でした。

**数値における 1 つの変更。** シャード単位の折りたたみは、すべての raw 入力に対する完全な折りたたみと、すべての関数のすべてのオフセットにおける実行回数で一致します（その実行では 87,079 個の関数を比較し、異なる回数のものはありませんでした）。同様に、ステートメント、行、関数も一致していました。一方、隣接する範囲がどのようにネストされるかについては一致しません。マージライブラリは各ステップで、同じ回数の隣接範囲を結合するため、ネストはサンプルが出会う順序に依存し、c8 は範囲ごとに 1 つのブランチを数えます。その実行では、シャード単位の折りたたみが、カバレッジされたブランチを 1,360 個多く、ブランチ総数を 1,359 個多く数えました。84.86% は 84.93%（+0.07 ポイント）になりました。これはノイズではなく手法の一度限りの変化です。同じ入力を完全な折りたたみに渡す順序を変えても、159 個の raw ファイルのサンプルでは、10,838 個中のブランチ数の変動は最大 5 でした。カバレッジラチェットはこの影響で移動しません。`coverage.branches`（ベースライン 65.08、方向は上向き）は低下した場合にのみ失敗し、`--require-tighten` は `_policy.requireTighten` が `false`（速度フェーズ）である間は助言的なものだからです。ベースラインはリリースによって再測定され、この変更によって測定されることはありません。

**切り替えの決定方法。** 切り替えまで、シャード単位のマージはプルリクエスト上で完全な折りたたみと並行してシャドー実行され、`scripts/ci/compare-v8-coverage-shadow.mjs` が両者を比較していました（アーティファクト `coverage-shadow-compare` は 14 日間保持）。その `acceptable` では、ブランチ総数が測定された順序ノイズ（基準値の 0.05%）以内に収まることも求めていましたが、上記のネストの差は構造上この値を超えます。そのため、切り替えの基準は `equivalent` です。つまり、入力、スクリプト、関数、ソースマップが同一で、すべてのオフセットにおける回数が同じであり、ステートメント、行、関数が同一であることです。完全な折りたたみ（`prepare`。`select-v8-coverage.mjs` は kind が指定されない場合も引き続きこれを提供します）と比較処理はローカル利用のために残ります。同じ sealed raw アーティファクトを両方の方法で折りたたんで比較できます。

**既知の制限。** 部分ファイルには transform の証拠がないため、`combine` は、あるシャードのソースのレイアウトを別のシャードのソースへ投影できません。異なるチェックアウトルートでマージされた部分ファイルは、最初から拒否されます（`partial-checkout-roots-differ`）。ホステッドランナーは 1 つのパスの下でチェックアウトするため、そこでシャードが異なることはありません。プルリクエストのテストシャードをセルフホステッドスロットへ送るリポジトリ変数（2026-10-28 以降は無効）は、シャードを異なるパスの下で実行します。有効にすると、そのようなプルリクエストはすべて、部分ファイルがその証拠を保持するようになるまで、Coverage ジョブがその拒否によって失敗します（`docs/ops/RUNNER_BOX.md`）。

実行回数が変わることが知られているケースが 1 つあります。ブロックの詳細を持たず、回数を保持する関数レベルのサンプルです。V8 がブロックの詳細なしで関数を報告するのは、その関数が一度も実行されなかった場合だけです。実際の 171,000 個の関数サンプルには、回数を持つものはありませんでした。増分マージでは、そのようなサンプルが最初の 2 つで持つ回数を保持するため、結果はどのサンプルが最初に出会うかに依存します。

### ジョブ: `quality-extended`

ジョブレベルの `continue-on-error` を持たない混在ジョブです。`--ratchet` を渡すステップは、`quality-baseline.json` に対する測定済みの回帰があるとジョブを失敗させます。`check:circular-deps` とスキャナーのインストールステップだけは助言的です（ステップレベルの `continue-on-error: true`）。外部スキャナーは `gh release download` 経由でインストールされます。`check:secrets` は gitleaks がない場合は自動的にスキップします（終了コード 0）。一方、`check:vuln-ratchet`、`check:workflows`、`check:openapi-breaking` は、測定値がない場合に失敗時は閉鎖側に倒れます。

| Script                   | 検証内容                                                                                                                                                                                                                      | ブロッキング                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `check:circular-deps`    | 循環依存がないこと (dpdm)                                                                                                                                                                                                     | **助言**                                           |
| `check:bundle-size`      | バンドルサイズが上限を超えないこと。測定不能なサイズも失敗とする                                                                                                                                                              | **`--ratchet` 使用時はブロッキング**               |
| `check:secrets`          | シークレットスキャン (gitleaks) — バイナリが存在しない場合はスキップ                                                                                                                                                          | **`--ratchet` 使用時はブロッキング**               |
| `check:vuln-ratchet`     | 依存関係の脆弱性 (osv-scanner) が悪化しないこと — 未測定の場合、`--ratchet` は INCOMPLETE として失敗する (終了コード 2)                                                                                                       | **`--ratchet` 使用時はブロッキング**               |
| `check:workflows`        | ワークフローの lint (actionlint + zizmor)。スキャナーの欠落・破損、レポートの不正、または ratchet ベースラインの欠落は INCOMPLETE として失敗する。有効な検出結果には、選択された strict/advisory/ratchet ポリシーが適用される | 実行必須。CI では zizmor の ratchet がブロッキング |
| `check:openapi-breaking` | 固定されたイベントコミットに対するパブリック API コントラクト (PR のマージベース、push 前、マージグループのベース。スケジュール実行・手動実行では最初の親を先に checkout) — 必須の測定に失敗した場合は closed failure         | **ブロッキング**                                   |

### Job: `docs-sync-strict`

`main` または `release/**` への承認済み PR で、ドキュメントまたはコードに変更がある場合に実行されます。失敗するとマージをブロックします。  
`quality.yml` の `docs-gates` ジョブも、これらの変更に対して `check:docs-all` を実行します。

| スクリプト                     | 検証します                                                                                                                                                                  | ブロッキング               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | 以下の6つのサブゲートを順番に実行するメタゲート                                                                                                                             | はい                       |
| ↳ `check:docs-sync`            | CHANGELOGとOpenAPIバージョンの一貫性、 PRルートを編集するときの厳密な`llm.txt`ミラー、およびリリース モードでの完全なミラー チェック                                        | はい                       |
| ↳ `check:docs-counts`          | 散文でのカウント (プロバイダー数、移行数など)。 2 つのモード: 機能の`pr` PRs、その他の場所の`release` —下記の「導出値」を参照                                               | はい                       |
| ↳ `check:env-doc-sync`         | `.env.example`のすべての環境変数はドキュメント テーブルに文書化され、その逆も同様です。                                                                                     | はい                       |
| ↳ `check:deprecated-versions`  | 明示的にOmniRouteに起因するバージョン (3.6.x 以前) にフラグを立てます。日付は無視します。                                                                                   | `--strict`のみ             |
| ↳ `check:doc-links`            | ドキュメント内の内部マークダウン リンクは実際のファイル (`[text]`/`(path)`形式) に解決されます。                                                                            | はい                       |
| ↳ `check:fabricated-docs`      | ドキュメントで引用されているルート、環境変数、 CLIコマンド、フック名、ファイル パスはコードベースに存在します。 `--strict`経由のハード ゲート。フラグなしのソフトフェイル。 | はい ( CIの`--strict`経由) |
| `check:cli-i18n`               | CLI `t()`キーは`bin/cli/locales/en.json`に存在します (両方のモード)。リリースモードのみでの`en.json`との pt-BR / zh-CN / zh-TW パリティ                                     | はい                       |
| `check:openapi-coverage`       | OpenAPI仕様は実際のルートの少なくともラチェットフロアをカバーします                                                                                                         | はい                       |
| `check:openapi-security-tiers` | `openapi.yaml`のセキュリティ層のアノテーションは`routeGuard.ts`分類と一致しています                                                                                         | **ブロッキング（一方向）** |
| `check:openapi-routes`         | `openapi.yaml`のすべてのパスは実際の`route.ts` (幻覚防止) に解決されます。                                                                                                  | はい                       |
| `check:docs-symbols`           | `docs/**/*.md`内のすべての`/api/...`参照は実際の`route.ts` (幻覚防止) に解決されます。                                                                                      | はい                       |
| `i18n translation drift`       | `docs/i18n/**`ミラーと`.i18n-state.json` PRsに関する—アドバイザリー (ミラーは変換 Wave によって更新されます)、プッシュと夜間に厳密                                          | **アドバイザリー**PRsで    |

#### 翻訳ミラーは派生ファイルです (PR モードとリリースモード)

翻訳ウェーブ（`docs/i18n-*` / `chore/i18n-*`、スケジュール実行される
`i18n-mirror-refresh.yml` を含む）とリリースリフレッシュは、翻訳済みミラーと `.i18n-state.json` を書き換えます。
ルートの `llm.txt` を変更する機能 PR では、その機械的コピーもコミットします。ミラーゲートは
`scripts/check/lib/gateMode.mjs` を通じて、`--mode=pr|release`、`OMNIROUTE_GATE_MODE`、Actions イベントの順にモードを解決します。
ローカル実行のデフォルトは `release` です。

- `check:docs-sync` はすべてのチェックをリリースモードで実行します。PR モードでは package.json/OpenAPI
  のバージョン、ルート CHANGELOG の見出し、置き換えられたドキュメントをチェックします。
  `config/quality/derived-paths/*.json` で翻訳ライターとして宣言されたヘッドブランチでは、両方のミラーチェックを厳密に実行します。
  `llm.txt` またはそのコピーを編集する PR では厳密な `llm.txt` チェックを実行し、翻訳済み CHANGELOG
  ミラーを編集する PR では厳密な CHANGELOG チェックを実行します。両方のドキュメントジョブでは、Actions の PR
  マージコミットの最初の親を差分ベースとして使用します。PR でルートの `llm.txt` を変更した場合は、
  `node scripts/i18n/sync-llm-mirrors.mjs` を実行し、その出力をルートの変更とともにコミットします。その他の
  PR では、すべてのミラーが存在し、`---` 区切り文字を保持し、ルートの本文または大半のミラーが共有する本文のいずれかを含む場合、
  整合性チェックは継承された `llm.txt` のずれを許容します。
- `check:pr-derived-paths` は、コミット済みコピーがベースバージョンからのコピー処理の出力（ロケールヘッダーを含む）と一致する場合、
  ルートの `llm.txt` の変更に伴うこれらの機械的コピーを許可します。その他の翻訳には、既存の派生ファミリー規則が適用されます。
- pre-commit フックは `check-docs-sync.mjs --mode=pr` を実行します。通常のローカル実行では `release` モードがデフォルトとなるためです。
  ベースから継承された古いミラーがあると、翻訳ウェーブが実行されるまで、その後のすべてのコミットがブロックされます。
  同じ規則は Husky フックが実行するモード対応ゲートにも適用され、フックは `--mode=pr` を渡し、
  リリースモードでの実行が厳密な判定を提供します。
- ミラー内容のユニットテスト（`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`、
  `resilience-pre-dispatch-docs-mirrors`、`cli-env-quality-docs-mirrors`、
  `docs/*-locales`）では、リリースモードですべてのロケールを検証します。PR モードでは、
  `.i18n-state.json` に基づいて英語ソースと一致しているミラー（ファイル全体のハッシュ、またはテストが固定するセクションの記録済みセクションハッシュ）のみを検証し、
  古いものは理由を示してスキップします。`target_hash` のプロヴェナンスチェックは、両モードですべてのロケールに対して実行されます。
  最新性は各 `## ` セクション単位で管理され、ユニット `run-translation.mjs` がハッシュを計算します。このファイルのゲート一覧のように長いセクション
  （ファイルの約半分を占めます）では、そのセクション内のどの編集でも対応するミラーが古くなり、次のウェーブまで PR モードのアサーションがスキップされます。
  英語ソースに存在しなくなったアンカーは、ファイル全体の比較にフォールバックします。
- `i18n translation drift` — PR では助言的チェック、push、nightly、リリースカットでは厳密なチェックです。
  これにより、古いミラーがリリースに含まれることを防ぎます。

`scripts/i18n/sync-llm-mirrors.mjs`（`syncLlmMirrors()` としてもエクスポートされ、`--dry-run` に対応）は、
ソースが変更された PR 内で `llm.txt` ミラーを書き換えます。リリースリフレッシュ、翻訳ウェーブ、
スケジュール実行される `i18n-mirror-refresh.yml` もこれを実行します。スケジュールされたリフレッシュは
ドライランで継承されたずれを検出し、`check:docs-all` の前にコピーを同期します。

`docs/diagrams/` 配下の 12 個の README SVG は生成物です（`scripts/docs/gen-readme-<name>.mjs`。
`npm run docs:readme-diagrams` ですべて再生成できます）。それぞれにバイト比較のユニットテスト
（`tests/unit/docs/readme-*-svg.test.ts`、ジョブ `test-unit`）があり、リリースモードでコミット済みファイルが古い場合に失敗します。
PR では、`check:generated-artifacts` が PR で編集された SVG を判定し、ベースのずれはリリースリフレッシュに委ねられます
（[生成ファイルとリリース時に書き込まれる派生ベースライン](#generated-files-and-derived-baselines-written-at-release) を参照）。
また、`check:docs-counts` は `<text>` ノードから正規の数値を読み取ります。これが、アウトライン化のステップで
アウトライン化されたすべての文字列を不可視の `<text>` としてファイル内に保持する理由です。SVG の正規数値チェックは、
`SVG_DIAGRAM_FILES`（`scripts/check/check-docs-counts-sync.mjs`）に記載されたファイルを読み取ります。
`docs/diagrams/readme-hero.svg`、
`free-tier-budget.svg`、`promise-pillars.svg`、`comparison-table.svg`、`cli-terminal.svg`、
`tier-cascade.svg` に加えて、`public/images/tier-flow-dark.svg` と `tier-flow-light.svg` が対象です。
free-forever、カタログエントリ、継続的プール、スコアリング要因に関する主張も
`promise-pillars.svg`、`free-tier-budget.svg`、`strategies-grid.svg` を読み取ります。これらの
ジェネレーターが描画する数値（プロバイダー総数、MCP ツール数、ルーティング戦略数、free-forever プロバイダー数など）は、
リテラルからではなく、`scripts/docs/readmeFacts.mjs` を通じて facts スナップショット
`docs/reference/derived-facts.json` から取得されます。そのため、どのブランチでもダイアグラムを再生成すればコミット済みファイルを再現できます。
`free-tier-budget.svg` は同じスナップショット（facts probe が記録するカタログ概要である `code.freeTierBudget`）から行を描画するため、
`FREE_MODEL_BUDGETS` の変更は次回のリフレッシュでカードに反映され、CI が赤になることはありません。

### 派生値: `pr` および `release` ゲートモード

機能 PR は、ベースの状態に依存する値（プロバイダー数、マイグレーション数、
MCP ツール数、戦略数、README SVG の数値、facts スナップショット）を決して書き込みません。1 つのステップですべてを再計算します。
そのステップは、リリースおよび nightly の派生リフレッシュ PR が実行する
`npm run release:refresh-derived` です。したがって、**リリース間ではベースがライブコードより遅れているのが仕様です**。
兄弟ブランチでプロバイダーが追加された後、ツリーとライブコードを比較するゲートやテストは、すべての PR で失敗してしまいます。
そのため、派生値を判定するゲートは、`scripts/check/lib/gateMode.mjs`（最初に一致したものを使用）で解決される
次の 2 つのモードのいずれかで実行されます。

1. コマンドライン上の `--mode=pr|release`；
2. `OMNIROUTE_GATE_MODE` 環境変数（`pr` または `release`）；
3. GitHub Actions イベントからの自動判定：head が `release/v*` ではない `pull_request`、
   `merge_group`、または `omni-queue/**` への push → `pr`；それ以外（push、schedule、
   dispatch、リリース PR `release/v* → main`、ローカル実行）→ `release`。

各モードで `check:docs-counts`（`scripts/check/check-docs-counts-sync.mjs`）が失敗する条件：

| モード    | 失敗する条件                                                                                                                                                                                                                                                                                                                                                                                                           | ライブな事実が必要 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `release` | ツリーから収集した事実との厳密な一致に対するすべてのチェック（ゲートが常に行っていた動作）：古いカウント、バージョン、カバレッジ下限、SVG の数は STRICT drift とみなされる                                                                                                                                                                                                                                             | Yes                |
| `pr`      | 変更によって生じたものだけを、同じ claim extractor を使って PR の base と比較する：(1) そのチェックとファイルについて base に存在しなかった管理対象の値（「PR が管理対象の数値を編集しました — 行を base のテキストに戻してください」）；(2) base にあった必須 claim が head で失われた場合。事実を必要としない内容の不変条件は release モードと同様に実行される。release 専用のチェックは一覧表示され、スキップされる | No                 |

エージェント指示ファイルには派生カウントが一切ありません：`AGENTS.md`、`llm.txt`（および
`docs/i18n/*/llm.txt` のコピー）、bs の `AGENTS.md` フォーク、
`open-sse/services/AGENTS.md`、`src/shared/constants/agentSkills.ts`、
`skills/README.md`、すべての `skills/*/SKILL.md` は、ソース（たとえば
`src/shared/constants/routingStrategies.ts` の `ROUTING_STRATEGY_VALUES`）と
`npm run facts` を参照します。不変条件「No derived counts (agent-instruction file …)」は、
両モードでこれらのファイル内のカウント（providers、migrations、MCP tools と scopes、
routing strategies、scoring factors、mode packs）に対して失敗するため、release の更新で
指示ファイルを書き換える必要はありません。

`pr` モードでは、writer ブランチが管理対象の値を編集できます：`chore/derived-*`（夜間の更新
PR）、`release/v*`、翻訳ウェーブの `docs/i18n-*` および `chore/i18n-*`
（`scripts/check/lib/derivedClaimsDiff.mjs`）。キューバッチ（`merge_group`、Mergify の
ドラフト、`omni-queue/**`）は、ゲートが各 PR を個別に判定済みのため、再度判定されません。

終了コード：`0` はクリーン · `1` は STRICT drift（または `--strict` 使用時の soft drift）または
管理対象値の違反 · `2` はインフラストラクチャの問題 — コードの事実を収集できなかった場合
（tsx probe が失敗またはタイムアウトした場合；タイムアウトは `OMNIROUTE_FACTS_TIMEOUT_MS`、
デフォルトは 600000 ms）または CI で PR diff の base を解決できなかった場合。終了コード 2 は
ドキュメントの不一致を意味することはありません：ジョブを再実行するか、環境を修正してください。

各モードの実行場所：

| 場所                                                                                              | モード                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 機能 PR — `ci.yml` ジョブ `docs-sync-strict`、`quality.yml` ステップ "Docs accuracy"              | `pr`（自動）；ジョブはベースを `BASE_SHA` として渡し、`fetch-depth: 2` でチェックアウトする                                                                                                                   |
| `merge_group`、`omni-queue/**` の候補、マージトレインの完全なゲートリスト                         | `pr`                                                                                                                                                                                                          |
| リリース PR（`release/v* → main`）、プッシュ、スケジュール実行および手動実行                      | `release`                                                                                                                                                                                                     |
| Release-Green（`scripts/quality/validate-release-green.mjs`）                                     | HARD 項目は `OMNIROUTE_GATE_MODE=pr` で実行（「ベースが壊したのか？」）；DRIFT 項目 `derived-refresh` は `npm run release:refresh-derived -- --check` を実行（strict ビュー、ベースがレッドになることはない） |
| Release（`/generate-release` のフェーズ 0a および 1；スキルの配線は別途、オーナー承認済みの変更） | `npm run release:refresh-derived` が派生ファイルを書き込み、リリース PR 自体のチェックはその後 `release` モードで実行される                                                                                   |
| `nightly-derived-refresh.yml`（毎日、最も新しい `release/vX.Y.Z`、release-freeze 中はスキップ）   | `npm run release:refresh-derived -- --profile=nightly`；差分がある場合は `chore/derived-refresh` から ONE PR をオープンしたままにする；マージは決して行わない                                                 |

その背後にあるコマンド：

- `npm run facts` はすべての派生した数値を JSON として出力する（`scripts/release/facts.mjs`）。
  `--key=code.mcpTools` は 1 つの値を出力し、`--snapshot` はライブツリーの代わりにコミット済みスナップショットを読み取る。ファクトを収集できない場合は終了コード 2。
- `npm run release:refresh-derived`（`scripts/release/refresh-derived.mjs`）は、派生ファイルを以下の順序で一括再計算する（`--only=` のステップ ID）：`provider-reference`
  （`docs/reference/PROVIDER_REFERENCE.md`）、`facts`（スナップショット）、`docker-pulls`、`numbers`
  （counts ゲートの書き換え計画をドキュメントに適用し、その後 `docs/i18n/` のミラーにも反映）、`readme-diagrams`、
  `skills`（生成された `SKILL.md`）、`e2e-timings`（ツリーに `syncE2eTimings` が搭載されるまでスキップ）、`ui-keys`
  （`en.json` から削除されたキーを削除し、`--rewritten-since=<ref>`（デフォルトは `origin/main`）を指定した場合は、
  前回のリリース以降に書き直された英語の値を再キューする。その値は、環境または `.env` で設定されたバックエンド
  （`OMNIROUTE_TRANSLATION_*`、読み取られるのはこれらのキーのみ）、または Google エンジンによって同じ実行中に翻訳される。
  バックエンドがない場合、`__MISSING__` マーカーを書き込むことは決してない：リリースプロファイルは失敗し、nightly はキーをスキップし、
  `--allow-untranslated` は意図的にそれらを書き込む）、`llm-mirrors` および `verify-generated`（書き込み後は、
  release モードで `check:generated-artifacts` と `check:agent-skills-sync` に合格する必要がある；`--check` ではスキップされ、
  `--only` で除外されている場合もスキップされる；失敗時の終了コードは 2）。`changelog` ステップはオプトイン
  （`--with-changelog`、release プロファイルのみ）。`--profile=nightly` はバージョンの記載を決して変更しない。
  `-- --check` を指定すると何も書き込まず、いずれかのファイルが変更される場合、または管理対象の値に手動編集が必要な場合に終了コード 1
  （両方を一覧表示）となる。インフラストラクチャの失敗時は終了コード 2。`--json` は結果を JSON として出力する。
  `docker-pulls` ステップは Docker Hub 上の `diegosouzapw/omniroute` と `cheaperinference/omniroute` のプル数を合計し、
  フォーマット済みバッジを `docs/badges/docker-pulls.json` に書き込む。このステップは `--check` ではスキップされ、
  Docker Hub へのリクエストが失敗した場合も、既存のバッジファイルをそのまま保持して更新を続行する。
- `docs/reference/derived-facts.json` は、最後の更新で使用されたファクトのスナップショットである。これを書き込むのは refresh のみ。
  README の SVG ジェネレーターはこれを読み取り、PR 時のユニットテストはライブコードではなく、コミット済みのドキュメントおよび生成ファイルとこれを比較する。
  スイートにおける唯一のライブ比較は `tests/unit/check-docs-counts-sync.test.ts` の「release refresh closes the cycle」である：
  ライブファクトを使用し、refresh の書き換え計画をメモリ上で適用すると、報告されない STRICT ドリフトが残らず、
  再計画しても何も変更されない。

ローカルで再現するには（ローカル実行のデフォルトは `release`）：

```bash
npm run check:docs-counts                                       # release：strict、ライブファクト
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # 機能 PR が評価される内容
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release が書き換える内容
```

解決可能なベースがない場合（`BASE_SHA`/`BASE_REF` がなく、ローカルに `origin/release/v<version>` もない場合）、
ローカルの `pr` 実行は警告を出し、失敗する代わりに差分をスキップする。

### ジョブ：`i18n-ui-coverage`

| スクリプト                             | 検証内容                                                                                                                                                                                                                | ブロッキング              |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage`（インライン） | UI i18n キーのカバレッジが 65%以上であること                                                                                                                                                                            | Yes（両モード）           |
| `check:ui-icu`                         | すべての UI カタログのすべてのメッセージが `IntlMessageFormat` でコンパイルできること                                                                                                                                   | Yes（両モード）           |
| `check-ui-value-drift`（インライン）   | 書き換えられた英語の **値** に古い翻訳が残っていないこと                                                                                                                                                                | Yes（リリースモードのみ） |
| `check-new-key-coverage`（インライン） | **新しい**英語キーがすべてのロケールで翻訳されていること — `__MISSING__:` マーカーは拒否される                                                                                                                          | Yes（リリースモードのみ） |
| `check-key-completeness`（インライン） | すべての UI カタログ（および `--catalog=cli` の場合はすべての CLI カタログ）が `en.json` と完全に同じキーセットを持つこと。`pr` モードでは、各カタログについて、PR のマージベース時点で PR が変更したカタログと比較する | Yes（両モード）           |
| `check-translation-ratio`              | ロケールごとの実翻訳率（英語と同一／プレースホルダー／許可リスト外の欠落の割合）が、`config/quality/i18n-translation-baseline.json` に slack を加えた値を超えないこと                                                   | Yes（リリースモードのみ） |

`fetch-depth: 0` が必要です — value-drift ゲートは `en.json` とマージベースとの差分を取得します。

**2 つのモード（2026-11-13 以降）。** 機能 PR では `en.json`（および
`bin/cli/locales/en.json`）のキーを追加または書き換え、他のロケールには変更を加えません。
`check:pr-derived-paths`（ジョブ `pr-test-policy`、ファミリー
`config/quality/derived-paths/translation.json`）は、それを行った機能 PR を失敗させます。
他のロケールは、リリースごとに一度、`scripts/i18n/sync-ui-keys.mjs` の
`syncUiKeys()`（不足しているキーを追加し、削除されたキーを整理し、書き換えられた英語の翻訳に
`rewrittenSinceRef` を付け、翻訳する）を呼び出す `release:refresh-derived` によって、または翻訳ウェーブによって
完成されます。ゲートは `scripts/check/lib/gateMode.mjs` からモードを読み取ります。`pr` モード（機能 PR、
`merge_group`、`omni-queue/**`）では、上記のリリースモード用ゲートは
`SKIP reason=pr-mode` を出力して 0 で終了します。`release` モード（リリース PR、`main` へのプッシュ、
`workflow_dispatch`、ローカル実行）では従来どおり厳格に動作し、リリース PR では差分認識型のゲートに
`BASE_REF=origin/main` が渡されるため、そのサイクルで追加または書き換えられたすべてのキーを判定します。
`--mode=pr` を使うと、機能 PR の判定をローカルでプレビューできます。

`pr` モードであってもロケールカタログを変更する PR（翻訳ウェーブ、リリース更新、
翻訳のみの修正）はスキップされません。`check-key-completeness` は、変更された各カタログについて、
マージベース時点の同じカタログと比較し（`scripts/i18n/lib/touched-catalogs.mjs`）、カタログから失われたキー、
`en.json` に存在しないキー、実際の翻訳から `__MISSING__:` マーカーまたは英語テキストに変わった値、
あるいは PR が変更していない英語文字列のプレースホルダー／タグを補間できなくなった値があれば失敗します。
PR で新規作成されたカタログは、`en.json` のキーセット全体を保持する必要があります。
これにより、PR が変更したカタログについて、ratio ゲートと CLI パリティゲートで確認される内容が網羅されます。

ロケールパリティのユニットテスト（`cli-i18n-catalog`、`i18n-pt-br`、
`i18n-vi-completeness`、`i18n-placeholder-parity`）は、
`tests/_helpers/localeParityMode.ts` を通じて同じモードに従います。`pr` モードではキーのパリティ検証をスキップし、
ユニットテストジョブの浅いチェックアウトから読み取れない場合はすべてのキーについて、
マージベース以降に英語が変更されたキーのプレースホルダーパリティをリリース更新に委ねます。
このヘルパーは、認可されたモード条件付きスキップの**唯一のもの**です。
`check:test-masking` は `.skip(` と `{ skip: true }` をカウントしますが、返される計算済みの
`{ skip: "<reason>" }` はカウントしません。そのため、`tests/unit/locale-parity-mode.test.ts` では
これを使用できるテストの一覧を固定しています — 追加する場合は、その一覧へのレビュー済みの編集が必要です。

#### `check-ui-value-drift` — 古い翻訳のゲート

他のゲートでは構造的に検出できない、i18n における 1 つのリグレッションを検出します。英語の値が書き換えられ、
_以前の_ 英語から派生した翻訳がそのまま残ることで、英語以外のユーザーが、自信に満ちた表現でありながら
現在は誤っている文言を読み続けてしまう問題です。

これは実際に導入されました。Antigravity のログインヘルパーが追加された際に
`oauthModal.googleOAuthWarning` が書き換えられました（#5203）。しかし **43 ロケール中 39 ロケール**では、
オペレーターに「完全な URL をコピーして下に貼り付ける」よう伝えるテキストが残っていました — そのプロバイダーでは完了できないフローです。
この問題は #8463 まで気付かれませんでした。その理由は次のとおりです。

- `sync-ui-keys` は**存在しない**キーのみを補完し、**古くなった**キーは補完しない。
- `check-ui-keys-coverage` はキーの _存在_ をカウントするため、古い翻訳もカバレッジ済みとして扱われる。
- `check-translation-drift` はドキュメントのミラーである `docs/i18n/<locale>/**.md` を追跡するもので、
  `src/i18n/messages/*.json` は読み取らない。これはジョブ `docs-sync-strict` で実行され、PR では助言的、
  プッシュおよび nightly では厳格に動作する。翻訳ウェーブはミラーを更新するが、機能 PR は更新しない。

**ベースラインに依存せず、差分を認識。** マージベースの `en.json` と
ワーキングツリーを比較し、英語の値が変更されたすべてのキーについて、翻訳が
未変更のまま残っているロケールを stale と判定します。これは意図的に**既存の負債を
凍結**します。差分からは、以前の英語がどの翻訳に対応していたのかを特定できないため、
ゲートが判定するのは現在の変更が触れた部分だけです。別の方法である（キーごとのハッシュ
ベースライン）は、約 600 KB の生成ファイルを必要とし、既存の最大のベースラインの 3 倍で、
すべての i18n PR で変更が発生します。

これを満たす方法は 2 つあります。

1. 影響を受ける翻訳を更新する、または
2. `__MISSING__:<new english>` に設定する。この場合、ランタイムは修正後の英語を提供し
   (`src/i18n/request.ts::deepMergeFallback`, #7258)、キーは翻訳待ちになります。

文字列の**意味**が変わった場合は、**キーの名前を変更する**ことを推奨します。新しいキーは
古い翻訳を継承できません。#8463 で使用されたパターンです。

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

ベースのカタログを読み取れない場合（ベース ref のない shallow clone）、`SKIP reason=base-unresolved`
で終了コード 0 になります。これは `check-openapi-breaking` と同じ動作です。リリースモードのみ:
フィーチャー PR は英語を書き換えて終了し、リリースの更新で残された翻訳をマークします
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`、同じ `findStaleTranslations`)。

### ジョブ: `i18n`

完全な i18n 検証マトリクス（ロケールごとに 1 ジョブ）。ジョブ全体が advisory です。

| スクリプト                      | 検証内容                   | ブロッキング                                           |
| ------------------------------- | -------------------------- | ------------------------------------------------------ |
| `validate_translation.py quick` | ロケールごとの翻訳の完全性 | **Advisory**（ジョブ全体で `continue-on-error: true`） |

### ジョブ: `pr-test-policy`

プルリクエストでのみ実行されます。

| スクリプト             | 検証内容                                                                                                                                             | ブロッキング |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `check:pr-test-policy` | `src/`、`open-sse/`、`electron/`、または `bin/` の本番コードを変更する PR には、テストの追加または更新が必要（Hard Rule #8）                         | Yes          |
| `check:test-masking`   | 変更されたテストファイルが、アサーション数の純減や `assert.ok(true)` の恒真式を追加していないこと                                                    | Yes          |
| `check:pr-evidence`    | PR 本文が変更に関するテスト/VPS のエビデンスを引用していること（PR の文章を grep することで Hard Rule #18 を機械化 — 壊れやすいため Backlog を参照） | Yes          |

### ジョブ: `test-vitest`

`build` の後に実行されます。失敗するとマージをブロックします。

| スイート         | 検証内容                                                          | ブロッキング                                                                                                  |
| ---------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP サーバー（110 ツール）、autoCombo、キャッシュ — vitest runner | Yes                                                                                                           |
| `test:vitest:ui` | UI コンポーネントテスト — vitest runner                           | **Blocking** — 既存の失敗は `vitest.config.ts` で明示的に除外されており、新しい失敗があるとジョブは失敗します |

### ジョブ: `test-doc-pinned`

ドキュメントまたはメッセージカタログを変更するコードを含まないプルリクエストで実行されます
（`code != 'true'` かつ `docs == 'true'` または `i18n == 'true'`）。失敗するとマージをブロックします
（ジョブの `if` を反映する受付条件 `pr-without-code` によるものです）。

このような PR では unit、Vitest、integration ジョブがスキップされますが、テストの一部はドキュメントまたは
カタログをファイルとして読み取ります（`AGENTS.md`、`docs/ops/OMNI_QUEUE.md`、`docs/openapi.yaml`、
`src/i18n/messages/en.json`）。2026-11-28 までは omni-queue バッチでのみ実行されており、ドキュメント PR
によってそのうち 1 つが壊れると、バッチ全体が赤になっていました。

| スクリプト                                    | 内容                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 変更されたドキュメントまたはカタログ、あるいはそれを含むディレクトリを参照する追跡対象のテストファイルを一覧表示します                        |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` から読み取った `test:unit:ci:shard`、`test:integration:ci`、`test:vitest`、`test:vitest:ui` のコマンドで、その一覧を実行します |

変更されたファイルは、プルリクエストのマージコミットから、マージに対する最初の親を比較して読み取られます
（`git diff --name-only --no-renames HEAD^1 HEAD`）。これはベースの先端に対して PR が変更した内容であり、
名前変更の両方のパスを含みます。ジョブはイベント SHA に名前を付けず、何も fetch せず、チェックアウトが
2 つの親を持つマージでない場合は失敗します。

テストは、パスリテラル、import（相対パス、または `@/` と `@omniroute/open-sse/` のエイリアス経由）、
または補間を含むテンプレートによってファイルを参照します。テンプレートでは静的なディレクトリ部分が
判定対象になります（`docs/i18n/${locale}/...` は `docs/i18n` を参照します）。ヘルパーは 1 レベル追跡されます。
つまり、変更されたファイルを参照する `tests/` または `scripts/` 配下の非テストモジュールについて、それを
import する、またはそのパスを参照するすべてのテストがピン留めされます。選択はテストを実行する側に倒れます。
このジョブのどのスイートも収集しないファイル（e2e spec、サブパッケージのテスト）はジョブ概要に一覧表示され、
実行されません。

空の選択の場合、インストールを行う前にジョブが終了します。差分にコードがある場合、ジョブはスキップされます。unit、Vitest、integration ジョブはすべてのテストを実行します。

選択でまだ検出できないため、引き続きバッチでのみ実行されるもの:

- 2つ以上のヘルパーモジュール（ヘルパーのヘルパー）を経由して到達するドキュメント
- テストがスクリプトのパスをリテラルとして指定せずに起動するスクリプトによって読み取られるドキュメント、またはテストがインポートする `src/` や `open-sse/` 配下のモジュール

### Nightly ワークフロー（スケジュール実行、アドバイザリ）

これらは cron スケジュール（および `workflow_dispatch`）で実行され、PR では決して実行されません。すべてアドバイザリです。

| ワークフロー           | 検証内容                                                                                                                                                        | ブロッキング     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | ランダムシードと高い実行回数による fast-check プロパティテスト                                                                                                  | **アドバイザリ** |
| `nightly-resilience`   | ヒープ増加ゲート、カオス障害注入、k6 の負荷／ソークテスト                                                                                                       | **アドバイザリ** |
| `nightly-llm-security` | promptfoo のインジェクションガード（ブロックモード）＋ garak プローブ（プロバイダーシークレットがない場合はスキップ）                                           | **アドバイザリ** |
| `nightly-schemathesis` | 稼働中の OmniRoute に対する OpenAPI コントラクトファジング（schemathesis）。`docs/openapi.yaml` を使用し、仕様違反／未処理の 500 エラーを検出（フェーズ 8 B.4） | **アドバイザリ** |
| `nightly-mutation`     | 高速ユニットレーンに対する Stryker のミューテーションテストスコア。生き残ったミュータントからアサーションの弱さを検出                                           | **アドバイザリ** |
| `nightly-compat`       | サポート対象の `engines.node` 範囲全体にわたる Node エンジン互換性マトリックス                                                                                  | **アドバイザリ** |

パフォーマンスのベースライン（ヒープ、TTFB、ビルド時間）は記録されますが、ゲートの対象にはなりません。詳細は [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md)（`npm run perf:lts-baseline`）を参照してください。

---

## Velocity フェーズ（2026-08-30 → v4.0 LTS）：すべてのベースラインを20%緩和

オーナー決定（2026-08-30）：v4.0 のモジュール化が完了するまで、負債ラインを維持することよりも
出荷速度を重視する。すべての**数値**ラチェットベースラインを、監査可能な1回の適用で20%緩和し、
このフェーズを `config/quality/quality-baseline.json` で宣言する：

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| 変更内容                                                                                                                                                                                   | 場所                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — 少ないほど良いカウントは×1.2、多いほど良いパーセンテージは÷1.2（カバレッジの下限60は維持、`eslintErrors` は0のまま、`eslintWarnings` は凍結された抑制件数の20%に変更） | `quality-baseline.json`（`_relax_velocity_2026_08_30` の注記に変更前 → 変更後をすべて記載）            |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                           | `complexity-baseline.json`、`duplication-baseline.json`                                                |
| `cap`、`testCap`、すべての `frozen[*]` / `testFrozen[*]` の行数上限を×1.2                                                                                                                  | `file-size-baseline.json`                                                                              |
| ファイル単位 / TSコード単位のカウントを×1.2                                                                                                                                                | `api-typecheck-baseline.json`、`dashboard-typecheck-baseline.json`、`open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                        | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `_policy.requireTighten === false` の間、`--require-tighten` は助言扱いになる                                                                                                              | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nightly の `bank-ratchet-shrinks` を一時停止（測定された縮小を記録して余裕を取り消してしまうため）                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

許可リスト（`eslint-suppressions.json`、`test-masking-allowlist.json`、`test-discovery-baseline.json`、
…）は**予算ではない**ため、変更していない。合否ポリシーゲート（シークレット、SQLルール、
docs/env の契約、i18n の同等性、ユニットテスト）は変更されない — 赤いテストは引き続き赤いテストである。

**ツール**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` —
  1回限りの緩和（`scripts/quality/relax-baselines.mjs`）。同じ注記で2回実行することは拒否される。
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  CIと同じ方法ですべての数値ゲートを測定し、ゲートごとに残りの余裕を出力する
  （`scripts/quality/baseline-headroom.mjs`）。nightly の `baseline-headroom` ジョブはワークフロー実行概要に
  表を公開し、JSON/Markdown レポートを `baseline-headroom-<run_id>` としてアップロードする。これらは90日間保持される。
  警告行とクリティカル行には、上限の10%以内にあるゲート、またはすでに上限を超えているゲートが示される。
  これらのレポートを、予算が消費されていることを示す早期警告として確認し、問題のゲートにある
  `_rebaseline_*` 注記を調査する。ジョブは恒久的な issue を作成・更新しなくなった。#12149 により、以前のレポート履歴は保持される。

**新規コードモード（Clean-as-You-Code）— 2026-08-30以降、PRの高速パスのみ**

`pull_request` イベントでは、`quality.yml` が `check:file-size`、
`check:complexity-ratchets`、`check:dead-code` に `--base-ref <PR base SHA>` を渡す。
`check:complexity-ratchets` と `check:dead-code` では、ゲートはマージベースと HEAD を、
**PRが変更したファイルに限定して**比較する（`scripts/check/newCodeMode.mjs`：マージベースは一時的な
`git worktree` に展開され、そこで ESLint/knip を実行し、HEAD でも実行して、ファイルごとのカウントを差分比較する）：

- **ブロッキング** — PRが変更したファイルで、サイクロマティック違反 / 認知的複雑度違反、
  またはデッドエクスポートを追加した場合
  （ログには `complexityNewCode=`、`cognitiveComplexityNewCode=`、`deadExportsNewCode=` が出力される）；
- **助言扱い** — 凍結されたベースラインに対するグローバル合計。継承されたドリフトによって
  無関係なPRが赤になることはない。ドリフトはリリース時の調整で再凍結され、headroom ジョブで監視される。

`check:file-size` は独自のルールでベースリファレンスを使用する（`scripts/check/check-file-size.mjs`、#8522）。
ツリー内のすべてのソースファイルとテストファイルを確認し、`git show` でPRベース時点の各ファイルの行数を読み取り、
ベースラインの上限（`frozen` / `testFrozen`、またはベースライン外のファイルについては `cap` / `testCap`）と
ベース時点のサイズのうち大きい方を超えて増加した場合にのみファイルを失敗させる。ベース時点ですでにドリフトしていた
ファイルによって、無関係なPRが赤になることはない。

`check:boundary:ratchet` applies the same rule to its single number (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): on PR events both `quality.yml` fast-gates and the `ci.yml` lint job pass the PR base SHA, the base commit is measured from a `git archive` export, and the PR fails only when its `open-sse → src` edge count exceeds the larger of `metrics.boundaryOpenSseToSrc` and the count on the base. 天井を超えるベースドリフトは報告されますが (`base drift herdado`)、無実のPRをレッドすることはありません。プッシュ→ main は絶対上限を維持し、解決できないベースSHA警告とともに上限にフォールバックします。 相対的な失敗の場合、ゲートは判定前にベースに存在しない最大 10 個のインポート エッジを`[boundary] new edge: <from> → <to>`としてリストし、省略されたインポート エッジの数を報告します。 GitHubアクションでは、リストされた各エッジは、パスが 200 文字の表示制限内に収まり、レガシー`##[`ワークフロー コマンド マーカーが含まれていない場合、インポート ファイルにリンクされるエラー注釈も生成します。

オムニキューの候補（`omni-queue/**` への push。[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) を参照）
はプルリクエストと同じ扱いになります。両方のワークフローが候補のベース
（`needs.changes.outputs.candidateBase`）を `--base-ref` として渡し、
`check:ts7-diagnostics-ratchet` もそれに対して実行されます。2 つの新規コードゲートでは、
比較対象のベースはその SHA 自体であり、トップマージコミットの最初の親ではありません。
そのため、バッチ内のすべてのプルリクエストが判定対象になります。

`workflow_dispatch` による実行、リリースのグリーンスイープ、夜間のヘッドルームジョブには
PR ベースがなく、絶対値（グローバル）の比較を維持します。カバレッジ、重複、
型カバレッジは、現時点ではグローバルのままです（それらのツールではファイル単位の
差分を低コストで生成できないため）。同じ扱いの候補です。

**v4.0 でフェーズを完了（LTS = 以前より厳格であり、「通常に戻る」ではない）**

1. 純粋な `release/v4.0.0` の先端で、記録用に `npm run quality:headroom --json` を実行し、
   続けて `npm run quality:ratchet -- --update`、`check:file-size --update`、
   `check:complexity-ratchets --update`、`check:dead-code --update`、各 typecheck ゲートの
   `--update` を実行します。すべてのベースラインを測定値まで引き下げます。
2. `quality-baseline.json` から `_policy` を削除します（`--require-tighten` と夜間の
   banking を再び有効にします）。`check-openapi-coverage.mjs` の `THRESHOLD = 36`
   （またはそれ以上）を復元します。
3. モジュール化によって改善された部分では、測定値を超えてさらに厳格化します：
   file-size の `cap` を 1000（または 800）に戻し、カバレッジの下限を +5、
   モジュール化したパッケージの dead exports を 0 にします。

## Ratchet ベースライン（`quality-baseline.json`）

ラチェットエンジン（`scripts/quality/check-quality-ratchet.mjs`）は `quality-baseline.json`
を読み取り、収集したばかりの `quality-metrics.json` と比較します。いずれかのメトリクスが
許容誤差を超えて悪化すると、ビルドは失敗します。`ci.yml` では、ベースラインを互いに重複しない
スライスに分けてエンジンを 2 回実行します。`test-coverage` では `--only coverage.`、
`quality-gate` では `--except coverage.` を使用します（[カバレッジのラチェットは `test-coverage` で実行される](#the-coverage-ratchet-runs-in-test-coverage)を参照）。

現在追跡中のメトリクス:

| メトリクス            | 方向   | 意味                                         |
| --------------------- | ------ | -------------------------------------------- |
| `eslintWarnings`      | `down` | ESLint の警告数は増加してはならない          |
| `coverage.statements` | `up`   | ステートメントカバレッジは低下してはならない |
| `coverage.lines`      | `up`   | 行カバレッジは低下してはならない             |
| `coverage.functions`  | `up`   | 関数カバレッジは低下してはならない           |
| `coverage.branches`   | `up`   | 分岐カバレッジは低下してはならない           |

本当の改善後にベースラインを更新するには:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` フラグは、現在測定されている値を `quality-baseline.json` に書き込みます。
改善を確定するのはリリース／夜間作業であり、機能 PR の作業ではありません。`--require-tighten`
（フェーズ 6A.5）は、リリースモード（プッシュ、スケジュール、リリース PR、
ローカル実行）でのみ、確定されていない改善を失敗にします。機能 PR（`pr` ゲートモード）では
改善を情報として出力して成功します。回帰はどちらのモードでも失敗します。速度重視のフェーズ中は
どこでも助言的な扱いになります（`_policy.requireTighten: false`）。詳細は
[生成ファイルとリリース時に書き込まれる派生ベースライン](#generated-files-and-derived-baselines-written-at-release)を参照してください。

### CodeQL ラチェット: 更新頻度と手動トリガー

**スコープ。** プルリクエスト上（`ci.yml` → `quality-gate` および
`quality.yml` → `lint-guard` の `CODEQL_RATCHET_SCOPE: auto`）では、ゲートは PR が導入したものを判定します。
対象は、PR 自身の解析（先頭コミット時点の `refs/pull/N/head`）でオープンしている CodeQL アラートのうち、
ベースブランチではオープンしていないアラート番号です。PR が少なくとも 1 件のアラートを導入し、
ベースの件数に導入分を加えた値が `metrics.codeqlAlerts.value` を超える場合にのみ失敗します。
ヘッドの解析を最大 `CODEQL_RATCHET_WAIT_SECONDS`（両ワークフローとも 900。`--wait` がこれに優先します）待機し、
60 秒ごとにポーリングします。5xx は 1 回再試行されます。解析がない場合、または別の API エラーが発生した場合は、
下記のリリーススコープにフォールバックし、その旨をログに出力します。ベースがすでに上限を超えている場合、
PR スコープは PR チェックに `::warning` アノテーション（「リリースが CodeQL の上限を超えています: N > M」）を出力しますが、
PR を失敗にはしません。次のコマンドで PR の判定をローカルに再現できます:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`。

**リリーススコープがブロックする場所。** リリーススコープは、デフォルトブランチのオープンなアラートを上限に対して数えます。
ブロックするのは `main` へのプッシュ時のみです。`ci.yml` と `quality.yml` は `main` と `omni-queue/**` に対するプッシュ時のみ実行され、
omni-queue の候補ではこのステップに `continue-on-error` が設定され、Release-Green はこれを DRIFT 項目として記録します。
この項目が base-red を開くことはありません。そのため `main` に到達する前は、リリースが上限を超えていても何もブロックしません。
アラート数 5 のベースに対してそれぞれ 1 件ずつ追加する 2 つの PR はどちらも成功し、リリースは赤いチェックなしで 7 件に到達します。
後続の PR には `::warning` が表示されるだけです。オプトインの
`validate-release-green.mjs --codeql-hard`（デフォルトではオフ。所有者が判断します）は、上限を超えた測定件数を HARD とし、
マージを保留する base-red issue を開きます。測定がスキップされた場合は DRIFT のままです。
これを `nightly-release-green.yml` で有効にするには、検証ステップで `security-events: read` と
`GH_TOKEN` も必要です。これらがない場合、ラチェットはスキップされ、項目には「測定されていません」と報告されます。

リリーススコープが読み取るのは、**PR ごとではなく、スケジュールで更新されるリポジトリの状態です。**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` は
`state: configured`、`schedule: weekly` を報告します。これはプッシュごとの解析ではなく、GitHub のデフォルトセットアップスキャンです。
その結果、アラートを修正する PR がマージされた後も、次回のスケジュールスキャンが実行されるまで、
リリーススコープは古い、より高い件数を読み取り続けます。オープンな PR は PR スコープで判定されるため、
この古いリリース件数によって PR が赤になることはありません。

**手動更新**: `gh workflow run codeql.yml --ref release/vX.Y.Z` は解析を再実行し、
数分以内にアラートを再公開します。まず `.github/workflows/codeql.yml` を確認してください。
ヘッダーには、GitHub の「デフォルトセットアップ」と競合するため、`workflow_dispatch` のみであることが説明されています
（`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`）。
`push`／`pull_request`／`schedule` トリガーを復元するには、まず**所有者による操作が必要です**:
Settings → Code security → CodeQL: Default → Advanced。この切り替えを行わずに `schedule:` トリガーを追加しないでください。
失敗する実行が生成されるだけです。

**件数が減少した後にベースラインを引き締める** — `node scripts/check/check-codeql-ratchet.mjs
--update` は、新たに測定された件数を `quality-baseline.json` →
`metrics.codeqlAlerts.value` に書き込みます。これにより、ラチェットが以前の上限までの回帰を暗黙的に許可することを防ぎます。
実例（2026-09-02/03）: PR #12502 は 7 件の実際のアラートを修正しました（オープンとして測定された件数は 13 → 6）。
PR #12530 は、固定されたベースラインを一致するように 11 → 6 に引き締めました。その後、残りの 6 件は
アラートごとの正当な理由を付けて却下され、オープン件数は 0 になりました。

**却下はオペレーターの判断です（ハードルール #14）** — 却下コメントに技術的な正当性を記録せずに
CodeQL アラートを却下してはいけません。上流プロトコルの要件には `won't fix`、テストフィクスチャには
`used in tests`、CodeQL が認識できないサニタイザーには `false positive` を使用します
（前例: `docs/security/ERROR_SANITIZATION.md`）。

---

## テスト再試行ポリシー（WS5.4、v3.8.49）

再試行はランナーごとに設定し、決して全体に一律適用しない — 一律の再試行は実際のリグレッションを
見えないフレークに変えてしまう：

| ランナー         | ポリシー                                                                                                                                  | 理由                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Playwright (e2e) | CI でのみ `retries: 2` を設定し、`trace: on-first-retry` を使用                                                                           | ブラウザーやネットワークのタイミングは本質的に非決定的であり、トレース付きの再試行によってフレークが診断可能なアーティファクトになる |
| Vitest           | グローバルな再試行は行わない。フレークが確認されたテストには、テスト単位で明示的に再試行を設定する（差分で確認でき、PR でレビューされる） | 隔離リストをリポジトリ内で管理し、決して不透明にしない                                                                               |
| node:test (unit) | 再試行は一切行わない                                                                                                                      | フレークするユニットテストはテスト側のバグである — 再実行するのではなく修正する                                                      |

フレークのテレメトリ（WS5.2/5.3）が導入された後の目標 SLO：テストごとのフレーク率を 1% 未満
（「今すぐ修正」しきい値）、パイプラインごとの合格率を 95% 以上とする。業界の参考値 —
自前の測定結果に基づいて再調整する。

## リリースレベルのラチェットドリフト (WS5.5, v3.8.49)

PURE リリース先端でラチェット（ファイルサイズ、複雑度、eslint 警告）が悪化した場合、
つまり、マージの組み合わせによって悪化したものの、個々の PR のブランチでは
そのリグレッションを再現できない場合、その修正は**リリースキャプテンが一度だけ、
リリースブランチ上で**行う責任があります。抽出やリファクタリングを優先し、
ベースラインの再設定は、根拠を記録したエントリがある場合にのみ行ってください。
組み合わせによるドリフトをコントリビューターの PR に押し付けてはならず、
PR ごとにベースラインを再設定してもなりません（実際のリグレッションが隠れてしまいます）。
まず原因を切り分けてください。自分の PR が原因だと決めつける前に、検証用 worktree で
純粋な先端に対して失敗を再現してください。

## 生成ファイルと派生ベースライン（リリース時に書き込まれる）

計画 2026-11-13（「派生した数値とテキストはリリース時にのみ解決する」）：機能 PR は
**ソース** — `src/shared/constants/providers.ts`、`docs/openapi.yaml`、スキルカタログ、
フリーティアカタログ、新しい e2e spec — を変更します。ソースから計算されるファイルは再生成せず、
測定された改善をベースラインに反映もしません。これらのファイルは、リリース更新
（`release:refresh-derived`）または夜間更新 PR によって一度だけ書き換えられます。これ以前は、すべての
関連 PR がそれぞれ再生成済みのコピーを含んでいたため、次のマージと競合していました（2026-11-13：
オープン中の 321 PR のうち 30 件が `PROVIDER_REFERENCE.md` を書き換え、26～28 件が README の図を
書き換えていました）。

**ガード。** `check:pr-derived-paths`（ジョブ `pr-test-policy`）は、
`config/quality/derived-paths/` にあるファミリーのファイルに変更を加えた機能 PR を失敗させます。

| ファミリー  | ファイル                                                                                                                                                                                                                                              | 書き換え元                                                                                                                                                                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; 12 個の生成済み README SVG；`skills/*/references/**`；カスタムブロックを持たない `SKILL.md` ファイル | `release:refresh-derived`（facts、docker-pulls）、`node scripts/release/reach-facts.mjs`（夜間）、`gen:provider-reference`、`docs:readme-diagrams`、`generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                     | `balance-e2e-shards.mjs --sync`（`syncE2eTimings()`）                                                                                                                                   |

書き換え元（`release/v*`、`chore/derived-*`、およびベースライン用の `chore/bank-ratchet-*`）は除外されます。
また、一方のファミリーとその関連ファイルだけを変更する PR も除外されます（`generated` の場合は、
ジェネレータースクリプト、そのテスト、エージェントスキルの入力 — `src/shared/constants/agentSkills.ts`、
手書きの `skills/**` ドキュメント、`docs/openapi.yaml` — および `changelog.d/**`）。たとえば、ヒーロー
レイアウトの変更と、それに伴う生成済み SVG の変更、または再生成された `SKILL.md` ファイルをテストが
読み込むスキル修正などです。手書きの `<!-- skill:custom-start -->` ブロックを含む `SKILL.md` は
ファミリーに含まれません。そのカスタムブロックは、機能の近くで編集可能なまま維持されます。

孤立ファイルのクリーンアップもファミリーによる判定対象外です。マージベースにそのミラーが存在し、
`<doc>` が PR の head に存在しなくなった場合、PR では `docs/i18n/<locale>/<doc>` を削除できます。また、
`.i18n-state.json` は、そのようなドキュメントを `sources` から削除する場合に限って編集できます。ガードは
これらのファイルを `orphan-cleanup` の下に列挙します。まだ存在するドキュメントのミラーを削除する場合は
引き続き違反となります。この状態を追跡する別のパイプラインはなく、`llm.txt` と `CHANGELOG.md` の
ミラーにはそれぞれ独自の書き換え元があるためです。

**ゲートモードごとのチェック**（`scripts/check/lib/gateMode.mjs`、ヘルパー
`scripts/check/lib/derivedArtifactScope.mjs`）:

| Check                                                                      | `release`（push、schedule、release PR、ローカル）                           | `pr`（feature PR、queue batch）                                                                                                                                                                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                  | すべての skill が generator の出力と一致している必要がある                  | 生成されたテキスト（custom block の外側）または `references/` を PR が編集した skill のみ。それ以外は `SKIP reason=pr-mode`                                                                                                |
| `check:generated-artifacts`（README SVG と e2e timings、完全な履歴が必要） | すべての SVG が generator と一致し、すべての spec に timings エントリがある | PR が編集した artifact のみ。それ以外は `SKIP reason=pr-mode`。diff base がない場合 → すべての artifact を判定（fail-closed）                                                                                              |
| README SVG byte-compare tests（`tests/unit/docs/readme-*-svg.test.ts`）    | すべての SVG                                                                | base が解決できる場合に限り、PR が編集した SVG のみ。`test-unit` の shallow PR checkout には base がないため、そこでのテストは `SKIP reason=base-unresolved` でスキップされ、比較は `check:generated-artifacts` が担当する |
| e2e timings completeness（`tests/unit/balance-e2e-shards.test.ts`）        | すべての spec にエントリがある                                              | SVG テストと同じルール（新しい spec は median weight で実行される）                                                                                                                                                        |
| `check-quality-ratchet.mjs --require-tighten`                              | バンクされていない改善は失敗する（`_policy` を除く）                        | 改善は報告されるが、失敗にはならない。regression は引き続き失敗する                                                                                                                                                        |

Release mode では、分割前からこれらの check が保持していた判定、終了コード、メッセージが維持されます。追加されるのは最大でも 1 行で、解決された mode（`[agent-skills-sync] mode=release (auto: local run)`）を示します。
テストは node:test の `{ skip: releaseOnlyUnlessTouched(...) }` オプションを通じてスキップされます。このオプションは `check:test-masking` が report-only block に一覧表示します（`.skip(` でも `{ skip: true }` でもないため、hard skip には数えられません）。`check:generated-artifacts` は base を解決できる場所で実行されます。job `lint`（`fetch-depth: 0`）で、`check:agent-skills-sync` の直後に実行されます。ローカルでは、`npm run check:generated-artifacts -- --mode=pr` により、PR でその step が判定する対象を確認できます。`check:docs-counts` の provider-total cross-check（「Provider reference total (doc vs live modules)」）は counts gate の一部であり、その gate 固有の mode に従います。

意図的にいずれの family にも属さないもの：人が決定する policy file（`gate-manifest.json`、allowlist、`admission-policy.json`、`provider-assets-provenance.jsonl`、`model-lifecycle.json`）と、feature PR がコードとともに編集しなければならない場合がある上限値（`quality-baseline.json` の metric エントリ、typecheck/file-size/complexity の baseline、`eslint-suppressions.json` — PR が凍結された違反を修正した場合、pre-commit の ESLint 実行によって削除されます）。`src/i18n/routeNamespaces.generated.json` も生成物ですが、feature PR に残ります。アプリはこれを実行時に import するため、refresh を待つことができないからです。

## ラチェット縮小値のバンキング — 下方への方向 (#8584)

ラチェットの自動化は半分しかなく、しかも自動化されているのは間違った側です。
上限の**引き上げ**は10秒で済む手動の JSON 編集であり、失敗している PR のブロックを
解除する最速の方法です。上限の**引き下げ**には、誰かが `--update` を実行して結果を
コミットする必要があります。そして `bank-ratchet-shrinks` ジョブが導入されるまで、
それを実行するワークフローはありませんでした。測定された結果 (2026-07-25)：
18個の frozen ファイルがすでに新規ファイルの800行上限以下であり、最悪のものでは
132倍（`src/shared/validation/schemas.ts` は19行なのに2,523の上限を保持）。
複雑度の上限は約37件のベースライン再設定メモを経て `1794 → 2169` まで上昇し、
低下はちょうど1回（−1）だけでした。また、「次のサイクルで `--update` を使って
厳格化する」と31回記載されたものの、実行されたのは1回だけでした。
その上限の根拠となったコードより長く残り続ける上限は、完了した分割作業のすべてを、
次にそのファイルを編集する人のための増加許容量へと密かに変えてしまいます。

`nightly-release-green.yml` → ジョブ **`bank-ratchet-shrinks`** がこのループを閉じます。

|          |                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------- |
| 実行条件 | `schedule`（1日3回）+ `workflow_dispatch` — 意図的に `push` では**実行しません**                   |
| 測定対象 | 最上位の `release/vX.Y.Z`。`release-green` と同じ解決処理およびインジェクションガードを使用します  |
| 書き込み | `check:file-size --update` および `check:complexity-ratchets --update`（どちらも構造上、縮小のみ） |
| 検証     | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                           |
| 提供方法 | リリースブランチに対する、常に最新の単一 PR — 強制更新され、PR が乱立することはありません          |

バンキングはプッシュごとではなく、まとめて実行されます。これはレイテンシー要件がなく
（縮小が8時間以内にバンキングされれば十分）、マージ作業中にマージごとに実行すると、
PR ブランチが繰り返し再構築され、そのたびに ESLint の完全な走査コストがかかるためです。
検出は引き続き push 時に行われます (`release-green`)。まとめて実行されるのは
バンキングだけです。

### 安全性検証ツール

このジョブは無人でベースラインへ書き込むため、それを許容可能にしているのが
`verify-ratchet-bank.mjs` です。これは `--update` 後のツリーと `HEAD` の差分を取得し、
すべての変更が次のいずれかに該当しない限り、**コミットが作成される前にジョブを中止**
します。その場合、PR は作成されません。

- `frozen` / `testFrozen` の数値エントリが**引き下げられた**、または**削除された**
- `complexity-baseline.json` → `count` が**引き下げられた**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` が**引き下げられた**

それ以外はすべて失敗となります。数値の引き上げ、エントリの追加、`cap`/`testCap` の変更、
または `_rebaseline_*` メモの削除や書き換えは禁止です（これらのメモは各上限が存在する
理由を示す監査証跡であり、ファイルエントリと同じ `frozen` オブジェクト内に保存されます）。
上限を引き上げられるボットは、現状より確実に悪いものとなります。
リグレッションガード：`tests/unit/verify-ratchet-bank.test.ts`。

このジョブが `release/*` にプッシュすることはありません。PR は人間がマージするため、
誤った測定結果がレビューなしで取り込まれることはありません。

## 許可リストポリシー

既存の違反に対して失敗させることのできないすべてのゲートでは、凍結された許可リスト
（例: `KNOWN_STALE_DOC_REFS`、`KNOWN_MISSING`、`KNOWN_RAW_SQL`）を使用します。ポリシーは次のとおりです。

**根本原因を修正し、同じ PR で修正できない既存の違反に限って許可リストを使用してください。**

許可リストにエントリを追加する場合:

1. 正当な理由を記載したコメントを含める。
2. 追跡用イシューを参照する（例: `// #3498 — Phase 2 feature, not yet implemented`）。
3. 違反を修正する PR と同じ PR でエントリを削除する — アクティブな違反を抑制しなくなった古いエントリ自体が欠陥です（実装後は、6A.3 の `stale-enforcement` により、孤立した許可リストエントリがあるとゲートが失敗します）。

テストに早く合格するために許可リストエントリを追加しないでください。増え続ける許可リストを伴うグリーンなゲートは、品質についての誤った安心感をもたらします。

### PR でゲートが失敗した場合

1. **ゲートの出力を注意深く読む** — どのファイルまたはシンボルがルールに違反したかが正確に示されています。
2. **違反を修正する** — ほとんどのゲートは決定論的なファイルシステムチェックであり、コードが正しくなればすぐに合格します。
3. **違反が既存のものである場合**（つまり、違反を導入していないものの、ゲートの対象になった場合）: 正当な理由のコメントと追跡用イシューを添えて、許可リストエントリを追加します。
4. **ゲートがラチェットの場合**（カバレッジ、ESLint 警告、重複、複雑度）: 変更によってメトリクスが悪化しています。根本的な問題を修正するか、（まれに）変更が意図的でメトリクスの悪化を許容できる場合は `npm run quality:ratchet -- --update` を実行します — ただし、その理由を PR の説明に記載してください。
5. **アドバイザリーゲート**（`continue-on-error: true`）は情報提供のみを目的としています — マージをブロックしませんが、CI の概要に表示されます。それでも修正してください。

---

## 新しいゲートの追加

1. `scripts/check/check-<name>.mjs`（または `.ts`）を作成します。ポリシーゲートは終了コード 0/1 で終了します。
   ラチェット方式のゲートは、`collect-metrics.mjs` を介して `quality-metrics.json` にメトリクスを出力します。
2. `"check:<name>": "node scripts/check/check-<name>.mjs"` を `package.json` に追加します。
3. `.github/workflows/ci.yml` の適切なジョブ配下に組み込みます
   （ポリシー → `lint` または `docs-sync-strict`、ラチェット → `quality-gate`）。
4. 許可リストがある場合は、古いエントリが自動的に検出されるように、
   `scripts/check/lib/allowlist.mjs` の `reportStaleEntries()` を適用します。
5. ゲートの検出ロジックをカバーするテストを `tests/unit/build/` に記述します。
6. このドキュメントを更新します（該当するジョブの表に行を追加します）。

---

## エージェントツール: LSP-in-the-loop（オプトイン）

CI ゲートに加えて、OmniRoute には**オプトイン**の `agent-lsp` スキャフォールド
（プロジェクトレベルの `.mcp.json`、Fase 7 Task 15）が含まれています。`.mcp.json`
を作成して TypeScript 言語サーバーをコーディングエージェントに公開することで、エージェントがコードを記述する**前に**シンボルや診断情報を解決できるようにします。これは、発生源で「存在しないシンボルを捏造する」エラーを減らす、`typecheck:core` のコンパイル前提の主張を補完する仕組みです。これは意図的に自動読み込みされません（MCP↔LSP ブリッジは利用者が選択して検証します）。壊れたエントリがあっても接続エラーがログに記録されるだけで、セッションが中断されることはありません。

---

## 合理化バックログ（ROIレビュー — フェーズ9 第3波）

このインベントリは、2026-06-17 に `ci.yml` と照合済みです（以前のバージョンには
`audit:deps`、`check:tracked-artifacts`、`check:lockfile`、`check:licenses`、
`check:dead-code`、`check:cognitive-complexity`、`check:type-coverage`、
`check:codeql-ratchet`、`check:pr-evidence` が含まれていませんでした）。照合済みセットの
ROIレビューにより、以下の合理化候補が特定されました。**マージは機械的なCI変更であり、切り替え／削除はオペレーターに委ねられたポリシー判断です。** 以下のいずれも、まだ適用されていません。

**上記で未文書化のもの**（参考情報、シグナルが弱いもの）：`docs-lint` ジョブ
（markdownlint + Vale、ジョブ全体が `continue-on-error`）と、スタンドアロンのスキャナーワークフロー
`semgrep.yml` / `codeql.yml` / `scorecard.yml`。`semgrepFindings: 0` は
`quality-baseline.json` にありますが、`ci.yml` のブロッキング・ラチェットには接続されていません — このメトリクスは現在孤立しています。

### マージ／重複排除（機械的、リスク低）

各候補は、2026-06-17 の稼働中のゲート状態に対して検証済みです（信頼しつつ検証）。
いくつかの「明らかな」マージには負債が隠れていることが判明し、**単純な置き換えとしては扱えません。**

- **`check:docs-sync` が2回実行される** — `lint` ジョブでスタンドアロン実行され、`check:docs-all`（`docs-sync-strict`）内と husky の pre-commit フックでも再度実行されます。✅ **完了** — スタンドアロンの `lint` 呼び出しを削除しました。
- **CVEスキャン** — ❌ **単純なマージではありません。** `audit:deps` は、高および重大なアドバイザリ（非PR実行時、および依存関係マニフェストを変更するプルリクエスト時）と、5つすべてのロックファイルにおける不完全な監査をブロックします。`check:vuln-ratchet`（osv）は、チェックイン済みベースラインとの _回帰_ で失敗し、必要な場合には測定値の欠落も拒否します。固定されたnpmの重大度しきい値、パッケージごとの独立した監査レシート、OSVベースラインチェックを維持するため、両方を残します。

### 依存関係アドバイザリの例外

`config/quality/dependency-audit-exceptions.json` には、修正を適用できない間に `audit:deps` と
`check:vuln-ratchet` が除外するアドバイザリが格納されています（`scripts/lib/dependency-audit-exceptions.mjs`）。
各エントリには、あるバージョン未満の1つのパッケージ、それが対象とするGHSA ID、それを要求することが許可された開発用親パッケージ、`expiresAt`、追跡用イシュー、理由が記載されています。エントリは、以下の条件を満たしている間のみ適用されます。

- そのロックファイル内の修正版未満のパッケージのすべてのコピーが `dev: true` であり、記載された開発用親パッケージからのみ要求されている（本番パスがある場合、ゲートは失敗する）。
- アドバイザリが記載されており、重大ではない（新しいアドバイザリまたは重大なアドバイザリは引き続きブロックされる）。
- 期限切れになっておらず、`retireWhenLatest` にある最新リリースがまだ修正版のメジャーバージョンに依存していない。

エントリの追加または延長は所有者の判断です。現在のエントリ：8.0.0未満の `tar`（#21921）。

- **循環検出** — ✅ **完了**（#15159 G-01/G-02）。ここで以前使われていた説明では、`check:cycles` を「グリーンで、精選された」ゲートとし、`check:circular-deps`（dpdm）が91個の循環を報告したため、ブロッキングのまま維持することを正当化していました。そのグリーンは **誤ったグリーン** でした。`check:cycles` は5つのサブディレクトリ（450ファイル）をスキャンし、静的な `import|export … from` のみに一致し、すべての `@/` および `@omniroute/open-sse/` 指定子を除外していたため、リポジトリの大部分を占める動的インポートとエイリアスによる循環を検出できませんでした。修正後、このゲートは `src` + `open-sse`（5023ファイル）を走査し、TypeScript ASTから指定子を収集するようになりました（そのため `import("…")` はカウントされ、型位置の `typeof import("…")` はカウントされません）。また、tsconfig の `paths` を解決します。循環は0ではなく **14** 個検出されます。ゲートPRで既存の14個の循環を修正することはできないため、`check:cycles` は現在 **ラチェット**（`--ratchet`、`quality-baseline.json` の上限 `metrics.cycles.value = 14`、`direction: down`）です — _回帰_ をブロックし、件数は減少のみ可能です。CIでは `npm run check:cycles:ratchet` を実行します。削減作業は **A-01** とともに進めます。より広範なセカンドオピニオンとして、`check:circular-deps`（dpdm）は参考情報のまま維持します。
- **複雑度** — ✅ **完了**（`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`）：ESLintの走査を1回にし、ruleIdごとにカウントすることで、循環的複雑度と最大行数のベースライン、および認知的複雑度のベースラインを独立して維持します。個別の `check:complexity` / `check:cognitive-complexity` は、ローカルでの `--update` 用に引き続き残します。
- **`/api` のハルシネーション防止** — ✅ **完了**（`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`）：`src/app/api` のFSインベントリを1回だけ作成し、openapi-routes と docs-symbols は引き続き独立して報告します。個別のものはローカル実行用に残します。
- **`check:node-runtime` が11個のジョブで実行される** — ⚠️ **ROIが低い。** それぞれ別のランナーで、チェックは1秒未満です。合計の削減時間は約10秒ですが、安価なジョブごとのガードを失うことになります。変更に見合いません。
- **CI lintにおける `typecheck:noimplicit:core`** — ✅ **lintジョブから削除済み**（参考情報で `continue-on-error` でした）。ブロッキングの型サーフェスは `typecheck:core` + `check:type-coverage` です。ローカルスクリプトは保持します。

### 切り替え／判断（オペレーターポリシー）

- `check:openapi-security-tiers`（参考情報） — ❌ **問題なく切り替えることはできません。** 終了コードは0ですが、`LOCAL_ONLY_API_PREFIXES` 配下の複数の `traffic-inspector` ルートに `x-loopback-only: true` アノテーションがないことを警告します。強制するには、まず `openapi.yaml` にそれらのアノテーションを追加する必要があります。
- `typecheck:noimplicit:core`（参考情報） — ブロッキングの `check:type-coverage` ラチェットに大部分が包含されています。ラチェットに切り替えるか、冗長な2回目の `tsc` パスを削除します。
- `test:vitest:ui`（現在は **ブロッキング**） — 既存の失敗は、追跡コメント `// #8618` とともに `vitest.config.ts` で明示的に除外されています。新しい失敗はジョブを失敗させます。
- `check:secrets`（gitleaks、文書化された3件の誤検知で凍結されたブロッキング・ラチェット） — 0件に到達するために3件を許可リストに追加するか、参考情報に降格します。GitHubネイティブのsecret-scanning + `check:public-creds` と重複します。
- `check:pr-evidence`（ブロッキング、PR本文の文章をgrepする） — 誤検知のリスクが高く、削除するとHard Rule #18の適用が弱まるため、これは本当のポリシー判断です。
- `semgrep`（スタンドアロンの参考情報） — OWASPファミリーについてCodeQLと重複します。そのベースラインをラチェットに接続するか、削除します。

## 関連ドキュメント

- サプライチェーン（provenance、SBOM、Trivy、Scorecard）：[`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — キーセット同等性ゲート

`scripts/i18n/check-key-completeness.mjs`（`npm run i18n:check-keys`、ジョブ `i18n-ui-coverage`）。
すべての `src/i18n/messages/<locale>.json` のリーフキーセットを `en.json` と比較し、キーが追加された時期に関係なく、欠落または余分なリーフがあると失敗します。`__MISSING__:` プレースホルダーは存在するものとして数えられます（その内容は比率ゲートの対象です）。これは、差分ベースおよびパーセンテージベースの2つのゲートを完全に補完するものです。`check-ui-keys-coverage` はロケールごとに80%の下限を適用し（約13,000キー中43個の欠落でも99.7%と表示されます）、`check-new-key-coverage` はPRが `en.json` に追加したキーのみを判定します。ロケールのバッチはブランチ作成日の `en.json` から生成され、ベース側ではキーの追加が続く中で何日も翻訳が行われます。バッチPR自体はキーを追加しないため、バッチ1（#13044）が9ロケールで43キー不足の状態で取り込まれ、バッチ2（#13660）が8ロケールで10キー不足の状態で取り込まれた際（2026-09-15）も、両方の兄弟ゲートは何も報告しませんでした。赤色になった場合は `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` で修正します。`extra` リーフはソースから削除されたことを意味し、`sync-ui-keys` が削除します（デフォルトは `--prune-extra`）。`--warn` は失敗させずに報告します。
`--catalog=cli` は `bin/cli/locales` に対して同じ比較を実行します（`npm run i18n:check-keys:cli`）。
両方のステップはジョブ `i18n-ui-coverage` に含まれます。絶対チェックはリリースモードのみで実行されます。機能PRでは `SKIP reason=pr-mode` となり、修正はリリース更新または翻訳ウェーブで実施され、機能PRでは実施されません。ロケールカタログを変更するPRでは、代わりに各カタログがマージベースに対して判定されます（ジョブ `i18n-ui-coverage` の「2つのモード」を参照）。

#### `check-new-key-coverage` — 新規キーi18nゲート

`check-ui-value-drift` の兄弟ゲートです。前者は、英語の値が**書き換えられた**にもかかわらず翻訳が古いままになっているケースを検出します。こちらは、英語のキーが**追加された**にもかかわらず、一部のロケールに反映されていないケースを検出します。

`check-ui-keys-coverage` ではこの種類の問題を検出できません。ロケールごとにパーセンテージの下限を適用するため、約13,000個のリーフ中11個のキーが欠落していてもカバレッジは99.9%になります。言語ごとのパーセンテージでは、「この機能が未翻訳のままリリースされた」ことを表現できません。機能全体が新しいロケールにテキストなしで追加されても、数値が変わらない可能性があります。

このゲートが想定しているインシデントは次のとおりです。Orchestration Canvasのフェーズ3では、その時点で存在していた42ロケールに11個のキーを翻訳しました。その数時間後、EU言語バッチ（#13044）によってリポジトリは51ロケールになりましたが、新たに追加された9ロケール（`el`、`et`、`ga`、`hr`、`lt`、`lv`、`mt`、`sl`、`sr`）には、それらのキーが反映されませんでした。`deepMergeFallback` は欠落したキーを英語に置き換えるため、障害モードは空白のUIではなく未翻訳のUIでした。これは実際の問題であり、仕組み上、気づきにくいものでした。

兄弟ゲートと同様に、これは**差分を認識**し、マージベースの英語とワーキングツリーを比較します。そのため、既存の欠落は固定されたままとなり、導入のための移行も不要でした。

**`__MISSING__:<english>` マーカーは、2026-09-17以降、このゲートを満たしません。** 以前は文書化された保留方法でした。実行時には正しい英語にフォールバックするためです。しかし2026-09-16、8件の機能PRが61キーを追加し、翻訳する代わりに65ロケールすべてへマーカーを設定しました。このゲートはすべてを受け入れ、PRを阻止するものはなく、その後、リリース先端でブロッキング対象の実翻訳比率ゲートが全員に対して失敗しました（pt-BRは3.2% > 2.5% + 0.5）。現在、マーカーは翻訳欠落として判定されます。2026-11-13以降はリリースモードのみです。機能PRでは `SKIP reason=pr-mode` となり、リリースPR（`BASE_REF=origin/main`）では、そのサイクルで追加されたすべてのキーがゲートの判定対象になります。赤色になった場合は、リリース更新または翻訳ウェーブで `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` を実行して修正します。または `npm run i18n:translate-new-keys`（`scripts/i18n/translate-new-keys.sh`、デタッチ状態でも安全に実行可能）で、すべてのロケールを並列処理できます。これは `OMNIROUTE_TRANSLATION_*` 環境変数なしでは開始しません。英語のままにしておく必要があるキー（固定された製品名、エンジン名、フラグ名）は `scripts/i18n/untranslatable-keys.json` に登録し、マーカーで保留してはいけません。`vi` ではマーカーが全面的に禁止されています（`tests/unit/i18n-vi-completeness.test.ts`）。

#### `check-vitest-exclusions` — 保留テストゲート

`vitest.config.ts` の `exclude` リストにあるファイルは実行されないテストであり、ツリーを読む人にはカバレッジがあるように見えます。62個のファイルが、`// #8618 — pre-existing failure; remove this exclusion when fixed` というコメントの後ろに蓄積されました。Issue #8618は2026-08-11にクローズされましたが、その問題に関連付けられていたリストは45件から62件へ増え、新しく追加された各項目にも終了済みのIssueを指すコメントが引き継がれました。最終的にリストをファイルごとに測定したところ（#13204）、62件中**51件はソースを変更せずに現在のツリーに対して合格しました**。

このゲートでは、実ファイルに解決されるすべての除外について、(a) 追跡用Issueを記載し、(b) 測定済みのステータスとともに `config/quality/vitest-exclusions.json` に登録することを求めます。これにより、追加は60件の配列にもう1行を加えるのではなく、専用ファイルでレビュー可能な差分になります。除外されたテストを再実行することは意図的に行いません。約10分かかり、定期ジョブで実行すべきものだからです。インベントリには、それぞれが最後に測定された日時が記録されます。
