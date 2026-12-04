# Self-Hosted Runner Box Operations (.113 pool) (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

自己ホスト型プールは**.113**ボックス (`tomni-proxmox-113`)。 2026-10-18 以降、各OmniRouteランナーは**一つの役割**、1 つのラベル、およびそのワークロードの測定値に合わせてサイズ設定されたmemory/CPUバジェット。 Turbopackスロットはビルドに必要なものを取得します。他のスロットは、測定されたピークに合わせてサイズ設定されます。このボックスは、 Turbopackビルドが Release-Green Webpack ビルドおよび lint ジョブと一致する場合にのみオーバーコミットします。ホスト スワップ (16 GB) がそれを吸収し、プルリクエスト ビルドがホストされて実行されるため、 Turbopackスロットはほとんどの時間アイドル状態になります。

| ランナー             | ラベル             | 役割                                                                                                                                               | `MemoryHigh` / `MemoryMax` | `CPUQuota` |
| -------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ---------- |
| `omniroute-113-5`    | `omni-build`       | Turbopackビルド: `ci.yml` `Build` (push/dispatchのみ)、 Docker amd64、 `npm-publish`、 `nightly-v4-build`、 `preview-artifact`、夜間の a11y ビルド | 56 GB / 60 GB (スワップ 0) | 1600 %     |
| `omniroute-113-6`    | `omni-release`     | リリース-グリーン (`release-green` + `main-green`)、webpack ビルド                                                                                 | 20 GB / 24 GB (4 GBを交換) | 800 %      |
| `omniroute-113-2`    | `omni-light`       | nightlies (Schemathesis、promptfoo、garak、k6)                                                                                                     | 12 GB / 16 GB (4 GBを交換) | 600 %      |
| `omniroute-113`      | `omni-light`       | 上記と同じプール                                                                                                                                   | 8 GB / 12 GB               | 400 %      |
| OmniHeuris, OmniMind | (彼らのリポジトリ) | dependabot のみ (ピーク時はそれぞれ 155 MB 、2026 年 10 月 18 日)                                                                                  | 4 GB / 6 GB                | 各200%     |

2026 年 10 月 18 日に測定:

| リソース  | 価値                              | スケジューリングにとっての意味                                                                                                                                                                                                                                                                                                                                                                                   |
| --------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU | **GB / 32コア**                   | Turbopack本番ビルドは、上限なしの 49 GB (`tests/unit/ci-build-bundler-webpack.test.ts`) でピークに達しました。 Next 16.3.8 では、コンパイル フェーズだけで~ 40 GB ( `next-build`の 36 GB RSSに加えて 3 GBで 17 のローダー ワーカー、2026 年 10 月 18 日に測定) を保持します。 ~ 14–16 GBでビルドされた Webpack 。 1 つのTurbopack + 1 つの Webpack ビルドが結合します。 2つのTurbopackビルドはそうではありません |
| スワップ  | 16 GB                             | `omniroute-113-5`スワップ オフ (`MemorySwapMax=0`) で実行されるため、暴走したビルドはボックスをスワップする代わりにそのキャップでカットされます。                                                                                                                                                                                                                                                                |
| `/tmp`    | **12 GB tmpfs = RAM**             | そこに駐車されているものにはすべて記憶があります。残り物は3時間後に掃きます                                                                                                                                                                                                                                                                                                                                      |
| CPU       | 32 コアで負荷 60 が観察されました | クォータの前に、1 つのTurbopackビルド (~ 1166 % CPU) と同じボックス上のカバレッジ スイートが他のリスナーのハートビート (`The self-hosted runner lost communication`、 #16853) を枯渇させていました。                                                                                                                                                                                                             |
| ランナー  | **リスナー 7 名**(2026-10-28)     | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` `omni-build`も持ちます。 `omniroute-113-3/-4/-8`がリポジトリから削除されました (2026-10-28)                                                                                                                                                                                                                                                               |

制限は各ユニットの`/etc/systemd/system/actions.runner.<…>.service.d/override.conf`に存在し (以前の値は`override.conf.bak-20261018`として保持されます)、再起動なしで`systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` —でライブに適用されたため、実行中のジョブは影響を受けませんでした。ラベルはランナーAPI (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`) を通じて変更され、ライブでも変更されます。

## janitor のインストール（初回のみ、対象マシン上で実施）

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron（root）：30 分ごとに実行し、/var/log/runner-janitor.log に記録
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

`lsof` は必須です。janitor はパスを削除する前に、開いているファイルの単一スナップショットを使って、そのパスがアイドル状態であることを確認します。このツールがなければ何も削除せず、その旨を通知します（exit 1）。変更は必ず最初に `--dry-run` で試してください。実行する内容を正確に表示し、何も変更しません。

各実行時の処理：独自の残留物（`runner-*`、`omniroute-*`、`next-build*`、
`e2e-build.tar.gz`）を、**tmpfs 上では 3 時間後**、ディスク上の
`_work/_temp` では 24 時間後に削除します。75 分を超えた `next-build` を終了します（これほど長く実行されるジョブはありません。2026-08-27 には、GitHub がジョブを消失したと判定した後も、あるジョブが 70 分間実行され続けました）。ユニットが**停止中**の runner について、48 時間以上経過した checkout を削除します。ディスク使用率が 85 % 以上、メモリ PSI の
`full/avg60` が 10 % 以上、または listener 数が `MAX_ACTIVE_RUNNERS` を超えた場合に警告します（omniroute/other の内訳も表示します）。exit 1 = 対応が必要です。ログを確認してください。

75 分ルールでは、GitHub がすでに断念したジョブの build を検出できません。
`Runner.Listener` がジョブを更新できない場合、`_diag/Runner_*.log` には
`POST request to …/renewjob timed out after 100 seconds` と表示されます。API は最後に正常更新されてから約 10 分後にジョブを `completed`
（failure）として報告しますが、`next-build` はジョブが紐付いていないまま実行され続けます
（2026-10-18：#17066 の Build は 19:43 に failed となりましたが、その build は 5 分後も
40 GB を占有していました）。最新の `_diag/Worker_*.log` で ref を確認してから、
PID を指定し、build のプロセスツリーのみを SIGTERM で終了してください。対象は `next-build`、`npm run build`、`build-next-isolated.mjs`、
および `_work` の worker です。`Runner.Listener`、`RunnerService.js`、`Runner.Worker` には決して手を触れないでください。
worker がジョブを cancelled として報告し、listener は自動的にオンラインへ復帰します。

## Runner ユニット：KillMode

runner のデフォルトである `KillMode=process` では、ユニットを停止または再起動しても
`Runner.Worker → npm → next-build` が動作し続けます。孤立した build が、ジョブが紐付いていないまま RAM と
CPU を消費し続けます。すべての OmniRoute ユニットには、
`KillMode=mixed` を設定する drop-in
（`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`）
があります。まず listener に SIGTERM を送り、`TimeoutStop` の時点で cgroup 全体に
SIGKILL を送ります。この設定は、ユニットの次回再起動時に有効になります。**一度に 1 つの runner のみを、アイドル時に限って**再起動し、アイドル確認と再起動を同じコマンド内で実行してください。

## 運用ルール

- **一度に 1 つのTurbopackビルド、 —ラベルによって強制されます。**完全なTurbopack `next build`を実行するすべてのジョブは`[self-hosted, omni-build]`ターゲットにし、**`omniroute-113-5`** `ci.yml` `Build`、 `npm-publish.yml` `publish`、 `nightly-v4-build`、 `preview-artifact`、夜間の a11y ビルド (#16853) および`docker-publish.yml`というラベルが付けられます。** amd64** ( BuildKit — Turbopack内の webpack がそこでパニックになり、33253576569 を実行します)。 arm64 Dockerレッグは`ubuntu-24.04-arm`上に残ります。 `docker-publish` amd64 は、 `heavy-build-main`同時実行グループを`ci.yml` `Build` (`cancel-in-progress: false`) と共有します。 Dockerエンジンは`omniroute-113-5`上にある必要があります。 2 番目のTurbopackスロットは 78 GB (2 つの× 33 ～ 37 GBとボックスの残り) には適合しません。 2 番目のスロットは、Webpack ビルドに対してのみ安全です。
- **プルリクエスト ビルドはホストされて実行されます (2026-10-18)。** `ci.yml` `Build` 、 `push`と`workflow_dispatch`についてのみ`omni-build`に到達します。すべての`pull_request` (独自のオリジンまたはフォーク) および`merge_group`ビルドは、webpack を使用して`ubuntu-latest`上で実行されます。独自オリジンのPRスロットにルーティングされるたびに、 Turbopackビルドは 29 ～ 58 分保持し、18 個のビルドが最大 18 時間キューに入れられ、リリース ライン独自のプッシュ ビルドがスロットを取得したのは 40 ジョブに 1 回でした。ホストされている場合、同じPR Build はPRの他のジョブに次いで 8 ～ 12 分かかります。 `npm-publish`が同梱するバンドラーであるTurbopack、デフォルト ブランチの夜間の a11y ビルド (04:41 UTC)、スロットに到達するすべてのプッシュまたはディスパッチ ビルド、および`npm-publish`自体によってリリース ラインで実行され続けます。 `tests/unit/build/heavy-build-queue.test.ts` 4 節ゲートを固定します。
- **Turbopackスロットのサイズは、測定された必要性を下回らないようにしてください。** 2026 年 10 月 18 日 18:06 に、 `omni-release`用のスペースを確保するために、スロットが56G/60Gから40G/44Gに引き下げられました。コンパイル フェーズは実行全体にわたって`MemoryHigh`で停止し (メモリPSI `full` 30 ～ 43 %)、cgroup を共有する`Runner.Listener`はジョブを更新できませんでした。 2026-10-17のオーナーの56G/60G同日に復元されました。この値未満ではビルドは失敗しません。それは混乱し、仕事は失われます。
- **Release-Green には独自のスロットがあります (2026-10-18)。**それまで、両方の Release-Green 検証は`omni-build`で実行されていました。各プッシュ (~10/hour、1 日の 100 件のプッシュ実行のうち 97 件が作業中にキャンセルされました) と 1 日 3 回の~ 2 時間のフル スイープ (05:29 のスイープはスロットを 6 時間待機しました) —単一のビルド スロットが数回オーバーサブスクライブされ、独自のPRビルドが数時間待機していました。 `release-green`と`main-green` `OMNIROUTE_USE_TURBOPACK=0`で`omni-release` (`omniroute-113-6`のみ) をターゲットにするようになり、開始された実行は新しいプッシュによってキャンセルされなくなりました (保留中のスロットは依然としてストームを崩壊します)。 `tests/unit/build/runner-capacity-routing.test.ts`ルーティング、webpack スイッチを固定し、 `omni-release`上の何もTurbopackを使用して構築しないようにします。
- **ライトプール: `omni-light`。** `omniroute-113`および`omniroute-113-2` 、バックエンドのみの`next build` (~ 5–6 GB; webpack) を必要とするナイトリーを実行します。 `omniroute-113`は 2026 年 10 月 18 日まで`MemoryHigh=4G`がありました— promptfoo ビルドは 54 分かけて再利用されました。 8 GBスロットリングを削除します。
- **意図的にリスナーを減らします。** 4 つのOmniRouteユニットは 2026 年 8 月 29 日に無効になりました—追加の各リスナーは、上記のメモリ バジェットの別のテナントです。管理者の上限は 8 (cron の`MAX_ACTIVE_RUNNERS=8` ) です。ボックス上のすべての`Runner.Listener`がカウントされ、 OmniHeuris + OmniMind 5 に 2 を加えます。
- **Unit およびVitestジョブはホストされたままになります。** `ci.yml` 、リポジトリ変数`vars.USE_VPS_TEST_RUNNER`が`true`ある場合にのみ、そのユニット シャードとVitestジョブを`[self-hosted, omni-ci]`に送信し、その後は同じリポジトリ`pull_request`が実行される場合にのみ送信します。フォーク、 `merge_group` 、プッシュは`ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`) に残ります。変数は`false`です。 2026 年 10 月 28 日、3 つの 4 コア`omni-ci`リスナーは`npm ci`に 250 ～ 270 秒かかり、各ユニット シャードは 30 分のジョブ制限に達しました。これに対し、ホストされたシャードでは~ 634 秒で、ボックスの負荷は 17 ～ 24 でした。リスナーは削除されました。ユニットシャードのサイズのリスナーを使用せずに変数をオンに戻さないでください。
- **ユニット カバレッジには、1 つのチェックアウト パス上のすべてのシャードが必要です。**各ユニット シャードは独自の V8 カバレッジをパーシャルにマージし、 `Coverage`ジョブは 16 のパーシャルを折りたたみます (`docs/architecture/QUALITY_GATES.md`、「ユニット カバレッジ: シャードごとにマージされる」)。パーシャルは変換の証拠を持たないため、 `prepare-v8-coverage.mjs combine`異なるチェックアウト ルート (`partial-checkout-roots-differ`) の下でマージされたパーシャルを拒否します。変数をオンにすると、同じリポジトリのプル リクエストのシャードは、独自の`_work`パスの下の自己ホスト スロットで実行され、そのようなすべてのプル リクエストの`Coverage`チェックはその拒否で失敗します。変数をオンにする前に、ユニット シャードがホストされたままになるように`ci.yml`変更するか (変数によってVitestジョブも移動します)、 `combine` 1 つのレイアウトを別のレイアウトに投影するために必要な変換証拠をパーシャルに保持させます。
- **ランナーが忙しい間は、絶対に`/tmp`または`_work`手動で掃除しないでください。** 2 つの間にギャップがあるチェック、その後の削除は、ライブ ビルド ジョブが 2026 年 8 月 27 日にその`_work`失った方法と同じです。管理人はチェックと削除を 1 つのステップで実行します。させてください。
- Stopping a runner mid-job cancels the job (observed live): `systemctl stop` only when its listener has no `Runner.Worker` child — and do it in one command.
- ワークフローは、アーティファクトを`/tmp` ( RAMです) に保存してはなりません。 `$RUNNER_TEMP` (ディスク上、ランナーごと) — 1.3 GB `next-build`アーティファクトが tmpfs に到達するまでに 27 ～ 32 分かかり、ディスクからアップロードするのに 2 分かかりました。
- `.15` VPSはホモロゲーション専用であり、 — CIランナーを実行することはありません。

## ホストされたレーン (GitHub でホストされたランナー)

リポジトリは`cheaper-inference`組織に属しており、**チーム**プラン：** 60 個の同時ホスト ジョブ**、組織内のすべてのリポジトリ、すべてのPRチェック、すべてのプッシュ トリガー ワークフロー、およびCodeQLのデフォルト設定によって共有されます。以下の数値は、**プロ**プラン (同時ホスト ジョブ 40)。マージ キャンペーン中の 2026 年 10 月 18 日に測定されました (~ 10 merges/hour on `release/v3.8.52`):** 24 時間で 2,500 のワークフロー実行が作成される**、6 時間でブランチに 44 プッシュ、** 106 個のホストされたジョブがキューに入れられています**一方、 PRチェックは何時間も待機し、 PRsチェックなしでマージされました。ブランチへのプッシュごとに 9 つのワークフローが起動されます。

| `release/v*`へのプッシュごとに              | ホストされたジョブ | 嵐の下での結果                                                            | 2026 年 10 月 18 日以降                                                                   |
| ------------------------------------------- | -----------------: | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `ci.yml` (フルマトリックス)                 |             30まで | 次のプッシュでキャンセル (1 日 24 回中 24 回)                             | `release/**`プッシュでは開始されていません (PR run + Release-Green)                       |
| `quality.yml`                               |                 ~6 | キャンセルされました、23/23                                               | `release/**`プッシュでは開始されていません                                                |
| `Release-Green` `--quick`                   |                  0 | `omni-build`で実行されましたが、100 件中 97 件がキャンセルされました      | `omni-release`スロット、キャンセルされず、保留中の実行が崩壊する                          |
| `Lock released branch`, `OpenSSF Scorecard` |                  2 | プッシュごとに 1 つのキューに入れられた実行                               | 参照ごとに 1 回の実行 (`tests/unit/build/hosted-lane-concurrency.test.ts`)                |
| `Release acceptance` (シャドウレポート)     |                  1 | プッシュごとに 1 つのホストされた`npm ci` 、決してキャンセルされない      | `paths:`フィルターの変更されていない—候補                                                 |
| `Publish to Docker Hub` → `Deploy to VPS`   |                  2 | プッシュごとにキャンセルされます。 amd64 レッグは`omni-build`で競合します | 変更されていない—所有者のデプロイチャネル                                                 |
| CodeQLデフォルト設定 (`dynamic`)            |                  4 | プッシュごとの`javascript-typescript`、 `actions`、 `c-cpp`、 `python`    | 変更されていない—設定→コードのセキュリティ。 `c-cpp`/`python`ここでは何もスキャンしません |

`tests/unit/build/push-storm-diet.test.ts` `ci.yml`および`quality.yml`の`main` -onlyプッシュ トリガーを固定します。副作用: Codecov は、リリース プッシュごとにベース アップロードを受信しなくなります (このステップは情報提供であり、 `continue-on-error`)。リポジトリ内のカバレッジ ゲートとPRコメントは影響を受けません。

**セルフホスト型の容量を増やしても、ホスト型キューは解決されません。** devbox (`devbox-vm-06-dev002`、 24 vCPU / 54 GB) はランナーをホストできますが、エージェント セッションはすでに負荷を 20 ～ 26 に維持しており、エージェント コンテナーにはDockerデーモンがなく、飽和したレーンがホストされています。 `.113`ボックスには 71 GBが空き、同時に 5 ～ 8 がロードされました。その制約は、 CPUではなく、上記のリスナーごとのメモリ バジェット (上限 6 リスナー) です。残りのレバーはプロセスです。 Mergify キューを介してキャンペーンPRsランディングし (`label=queue`、バッチは、 PRごとに 1 つの実行とプッシュごとに 1 つの実行ではなく、1 つの`merge_group` CI実行を共有します)、 CodeQLデフォルト セットアップ言語をトリミングし、読み取られるファイルによって`release-acceptance.yml`をフィルターします。

> **2026-11-19: Mergify マージ キューが廃止されました**(オーナーの判断)。 `.mergify.yml`キューを定義しなくなり、プル リクエストをマージまたは書き換える Mergify コマンドを拒否します。リリースPRs 、omni-queue がライブ モードで実行されるまではリポジトリ ルールセット「アクティブなリリースにグリーン ゲートが必要」(`Gate / CI` + `Gate / Quality`) の下で手動でマージされ、その後はomni-queue を通じて ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ) マージされます。上記の Mergify レバーはもう存在しません。
