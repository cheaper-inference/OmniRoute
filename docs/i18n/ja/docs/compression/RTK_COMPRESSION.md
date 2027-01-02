# RTK Compression (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK 圧縮は、ターミナルおよびツール出力向けに設計された OmniRoute のコマンド認識型圧縮エンジンです。これは、コンテキスト増加の大半がテストログ、ビルド出力、パッケージマネージャーのノイズ、シェルトランスクリプト、Docker 出力、git 出力、スタックトレースに由来するコーディングエージェントのセッション向けに設計されています。

RTK は `defaultMode: "rtk"` を使用して直接実行することも、通常は次のようなスタック型パイプラインの最初のステップとして実行することもできます。

```txt
rtk -> caveman
```

この順序では、まずノイズの多いマシン出力を圧縮し、その後 Caveman が残りの文章を要約します。

アップストリームの RTK では、コマンド出力を `60-90%` 削減できると報告されています。その README のサンプルセッションでは、標準トークン数が `~118,000` から RTK トークン数 `~23,900` となり、`79.7%`（`~80%`）削減されています。OmniRoute は、Caveman の入力圧縮と組み合わせたスタック型の削減率計算に、このアップストリームの平均値を使用します。

```txt
RTK の平均:      80% 削減
Caveman の入力: 46% 削減
スタック型:     1 - (1 - 0.80) * (1 - 0.46) = 89.2% 削減
範囲:           1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## 圧縮対象

組み込みカタログには現在、以下のカテゴリにわたる 56 個のフィルターが同梱されています:

| カテゴリ  | 例                                                            |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`、`git branch`、`git diff`、`git log`             |
| `test`    | Vitest、Jest、Pytest、PHPUnit、Playwright、Go、Cargo のテスト |
| `build`   | TypeScript、ESLint、Biome、Prettier、Vite、Webpack、Turbo、Nx |
| `package` | `npm install`、`npm audit`、`pip`、`uv sync`、Poetry、Bundler |
| `shell`   | `ls`、`find`、`grep`、汎用シェルログ                          |
| `docker`  | `docker ps`、Docker ログ                                      |
| `infra`   | Terraform、OpenTofu、`systemctl status`                       |
| `generic` | JSON 出力、スタックトレース、汎用出力フォールバック           |

`open-sse/services/compression/engines/rtk/commandDetector.ts` 内のディテクターは、
フィルター選択の前に出力を分類します。コマンドクラスだけでは不十分な場合、
フィルターはコマンドパターンや出力正規表現によってマッチさせることもできます。

## フィルターの解決

RTK は以下の順序でフィルターを読み込みます。

1. 信頼されている場合に限り、`.rtk/filters.toml` および `.rtk/filters.json` からプロジェクトフィルターを読み込みます。
2. `DATA_DIR/rtk/filters.toml` および `DATA_DIR/rtk/filters.json` からグローバルフィルターを読み込みます。
3. `open-sse/services/compression/engines/rtk/filters/` から組み込みフィルターを読み込みます。

同じスコープ内では、RTK TOML スキーマ v1 のフィルターが OmniRoute JSON フィルターよりも優先されます。インポートされたコマンド固有のフィルターが同じスコープ内のより広範なフィルターを上書きできるように、TOML の `match_command` 式はコマンドタイプの照合より先にチェックされます。ファイル形式に関係なく、プロジェクトスコープは引き続きグローバルスコープより優先されます。

正規表現フィルターは、ツール出力がエージェントにどのように表示されるかを変更できるため、プロジェクトフィルターは意図的に信頼確認の対象となっています。以下のいずれかが真である場合、プロジェクトフィルターファイルは受け入れられます。

- `rtkConfig.trustProjectFilters` が `true` である。
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` が設定されている。
- `.rtk/trust.json` に、プロジェクトフィルターファイルと一致する SHA-256 ハッシュが含まれている。

信頼ファイルの例:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

ハッシュは個別です。`filtersSha256` は `.rtk/filters.json` を信頼し、`filtersTomlSha256` は `.rtk/filters.toml` を信頼します。いずれかのファイルを編集すると、そのファイルに対応する信頼エントリのみが無効になります。グローバルファイルは管理者によってインストールされ、既存のグローバルフィルターの信頼動作を使用します。

カスタムフィルターには、1 つのフィルターオブジェクトまたはフィルターオブジェクトの配列を指定できます。無効なカスタムフィルターはスキップされ、`/api/context/rtk/filters` の診断で報告されます。無効な組み込みフィルターは即座にエラーとなります。

## RTK TOML スキーマ v1 互換性

OmniRoute は、RTK TOML スキーマ v1 を使用した宣言的フィルターファイルを解析、検証、テスト、インストールできます。
サポートされるフィールドは、`description`、`match_command`、`strip_ansi`、`filter_stderr`、
`strip_lines_matching`、`keep_lines_matching`、`replace`、`match_output`、`truncate_lines_at`、
`head_lines`、`tail_lines`、`max_lines`、`on_empty`、および `[[tests.<filter>]]` インラインテストです。
不明なフィールド、無効または安全でない正規表現、strip ルールと keep ルールの同時指定、1 MiB を超えるファイル、
および不明なフィルターへの参照は拒否されます。インラインテストが失敗するファイルは、調査目的で検証できますが、
インストールまたは読み込みはできません。カスタムファイルの読み込み失敗は、引き続きフェイルオープンとして処理されます。
無効なファイルはスキップされ、残りのフィルターは引き続き機能します。

OmniRoute がツールの出力を受け取る時点では、クライアントによるキャプチャーがすでに完了しているため、`filter_stderr = true`
でプロセスのキャプチャー方法を変更することはできません。このフィールドは何もしない設定として受け入れられ、検証時に警告が返されます。
これは意図的に **RTK TOML スキーマ v1 互換性** と説明されており、RTK 実行ファイル、シェルフック、Rust コマンド実装、
またはそのトラストストアのレイアウトとの完全な互換性を意味するものではありません。

ダッシュボードの高度な RTK ビューでは、貼り付けまたはアップロードされた TOML を受け付けます。検証は読み取り専用です。
インストールでは、制限的な権限を設定して `DATA_DIR/rtk/filters.toml` にアトミックに書き込み、
再起動せずに稼働中のフィルターカタログを更新します。既存ファイルを置き換えるには、`overwrite`
を明示的に確認する必要があり、最初に `DATA_DIR/rtk/filters.toml.bak` が作成されます。

## フィルター DSL

フィルターでは、[圧縮ルール形式](./COMPRESSION_RULES_FORMAT.md)で説明されている JSON スキーマを使用します。
ランタイムは、以下のステージをこの順序で適用します。

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> 行の除外/包含
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

重要なフィールド：

| フィールド                   | 目的                                                                     |
| ---------------------------- | ------------------------------------------------------------------------ |
| `rules.stripAnsi`            | マッチング前にターミナルの色／制御シーケンスを削除する                   |
| `rules.filterStderr`         | マッチング／フィルタリング前に一般的な stderr プレフィックスを正規化する |
| `rules.replace`              | 順序付きの正規表現置換を適用する                                         |
| `rules.matchOutput`          | 出力が既知の条件に一致した場合に簡潔な要約を返す                         |
| `rules.matchOutput[].unless` | エラー／失敗パターンが存在する場合はショートカットをスキップする         |
| `rules.dropPatterns`         | ノイズの多い行を削除する                                                 |
| `rules.includePatterns`      | 対処可能な行を優先する                                                   |
| `rules.collapsePatterns`     | 繰り返し出現する一致行を折りたたむ                                       |
| `rules.deduplicate`          | フィルターごとのオプトイン：連続する重複行を折りたたむ                   |
| `rules.truncateLineAt`       | Unicode セーフな行単位の切り詰め                                         |
| `rules.onEmpty`              | すべての行が除外された場合のフォールバックメッセージ                     |
| `tests[]`                    | 検証ゲートで使用されるインラインサンプル                                 |

組み込みフィルターには、インラインの `tests[]` サンプルを含めることが求められます。カスタムフィルターにも、
特にプロジェクト間で共有する場合は、これらを含めることを推奨します。

## 行の重複排除（2つのレイヤー）

RTK は、独立した2つのレイヤーで重複行をまとめます。

1. **フィルター単位の `deduplicate`（オプトイン、デフォルトは `false`）。** フィルターで `rules.deduplicate: true`
   を設定すると、切り詰め前に、_そのフィルターがマッチした出力内_の連続する重複行をまとめることができます。
   これは `lineFilter.ts` 内で実行されます。レガシーフィルターでは、そのフィルターで
   `collapsePatterns` が定義されている場合、自動的に有効化されます。スキーマは
   `open-sse/services/compression/engines/rtk/filterSchema.ts` 内の `deduplicate: z.boolean().default(false)` です。
2. **エンジン全体の `deduplicateThreshold`（デフォルトは `3`）。** すべてのフィルターの実行後、エンジンは
   結果全体にわたり、同一行が連続して `>= deduplicateThreshold` 回出現するすべての並びをまとめます
   （`deduplicateRepeatedLines`、`engines/rtk/index.ts` で適用）。正規化時、この値は2～100の範囲に制限されます。

フィルター単位の処理が最初に（フィルター内で）実行され、エンジン全体の処理が最後に（結合済みの
出力全体に対して）実行されるため、二重にカウントされることなく両者が連携します。

## 行のグループ化（`enableGrouping`）

`rtkConfig.enableGrouping` が `true`（デフォルトは `false`）の場合、RTK は重複排除後の結果に対して追加の `groupSimilarLines`
処理を実行し、バイト単位では同一でないものの、_ほぼ同等_である連続行をまとめます。
`rtkConfig.groupingThreshold`（デフォルトは `3`）は、グループ化を開始する最小連続行数です。
これは `deduplicateThreshold` と構造的に対をなす機能です。重複排除は完全に同一の繰り返しを処理し、
グループ化は「わずかな違いがあるだけで同じ形」の繰り返しを処理します。どちらのフラグも `key_value` テーブルに永続化される
`rtkConfig` JSON の一部であるため（上記の「設定」を参照）、設定は再起動後も保持されます。

## 構造レンダラー (オプトイン)

ツールの結果は、フィルターで切り取るのではなく、その形式で要約することができます。これはデフォルトではオフであり、機能フラグ`OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` ([機能フラグを](../reference/FEATURE_FLAGS.md)参照)、 `rtkConfig.enableRenderers: true`、 `rtkConfig.applyToToolResults: true`、およびRTKを許可する圧縮ポリシーを持つリクエスト ( `safe`リクエストはRTK実行しないため、このパスに到達することはありません) のすべてが必要です。いずれかをオフにすると、出力は従来のパイプラインとバイト同一になります。フラグは、圧縮エントリ ポイントでリクエストごとに 1 回読み取られ、リクエストとともにメモ化キーと圧縮ワーカーに送信されます。 `stepConfig`からは設定できません。

最初の形式は、統合`git diff` (`engines/rtk/renderers/gitDiff.ts`、 `renderUnifiedDiff`) です。すべてのファイル ヘッダー、重要なメタデータ (作成、削除、名前変更、コピー、およびモード変更されたファイル)、すべてのハンク ヘッダー、およびすべての変更された行を保持し、入力全体から計算されたファイルごとの`# +N -M`カウントを追加し、BLOB ID と未変更のコンテキストを削除します。ディスパッチは`engines/rtk/renderers/structural.ts`に住んでいます:

- フィルター、重複排除、または切り捨ての前に、元の出力に対して実行されます。承認された概要は、トークン アカウンティングと生の出力の保持に直接進みます。
- 形式は、相関シェル コマンド (`git diff` / `git show`) がある場合はそのコマンドから取得され、それ以外の場合は最初の行の差分署名から取得されます。非シェル ツール、アシスタント テキスト、およびコード ブロックは、ツール名によって選択されるネイティブ`Grep`ツール (下記の「一致の検索」を参照) を除き、ここにはルーティングされません。応答本文では、適格な`local_shell_call_output`のみが含まれます。 `is_error: true`とマークされたブロック、または`cache_control`を含むAnthropic `tool_result`ブロックは、以前と同様にそのまま返されます。
- 忠実に要約できない認識された diff が返される**変わらない**: 結合 (マージ) 差分、競合マーカー、バイナリ セクション (`Binary files … differ`、 `GIT binary patch`)、宣言された行数が一致しないハンク、単語の差分出力 (`--word-diff`、 `--color-words`、または行が変更されていないハンク)、切り捨てられたセクションまたは末尾のテキスト。同じことは、サマリーが`maxLinesPerResult` / `maxCharsPerResult`超える場合 ( `effectiveMaxLines`の強度スケーリング後、1 行を下回ることはありません。したがって、ここでは`0`の`maxLinesPerResult`は 1 行のバジェットです。レガシー パスでは、1 行より長い出力はカットされますが、完全な先頭と末尾は保持されます)、またはトークンが小さくない場合にも当てはまります。
- 分析上限: 1 行に 512 KiB、8,192 行、または 16 KiB (UTF-8バイト) を超える入力は、パーサーをスキップし、従来のRTKを使用します。ルール`rtk:structural:over-budget`が記録されるので、発生率を測定できます。
- コマンドに一致するプロジェクトまたはグローバル フィルタ、明示的に有効になっているフィルタ、または明示的に無効になっている一致したフィルタは、レガシー パスを保持します。 `rtkConfig.renderers`ホワイトリストは、形式名 (`git-diff`、 `shell-grep`、 `git-status`、 `docker-logs`、 `json-output`、 `aws`、テスト出力のランナー名、および以下のリスト形式) と照合されます。

### ファイルリスト

`engines/rtk/renderers/fileListing.ts`ディレクトリとファイルのリストを要約します。すべての名前とパスは保持されます。パス情報を持たない列のみが削除されます。括弧内のホワイトリスト名。

| ソース (`rtkConfig.renderers`名)                             | 認定者                                                                                                                                                                      | まとめ                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                         | `l`を含む短いオプションクラスターを使用した相関コマンド                                                                                                                     | `total`行、次にエントリごとの`mode size name` (シンボリックリンクは`name -> target`を保持します)。リンク数と日付は削除されます。すべての行の同一のowner/group 1 つの`owner:group`行になります。それ以外の場合は、エントリごとに残ります。                                                         |
| `find` (`shell-find`)                                        | 相関コマンド                                                                                                                                                                | パスはディレクトリごとに`dir/ (N)`と N のインデントされた名前でグループ化され、最初の出現順に表示されます。エントリが 3 つ未満のディレクトリはフル パスを保持します。                                                                                                                             |
| `tree` (`shell-tree`)                                        | 相関コマンド、または (コマンドなし) ルート行、行 2 のコネクタ、およびカウントが一致するフッター                                                                             | 文字を描画する代わりにレベルごとに 2 つのスペース (Unicode、 ASCII、および非改行スペース レイアウト)、子を持つディレクトリの後に`/`、フッターはそのまま保持されます。                                                                                                                             |
| ネイティブ`Glob`およびディレクトリ リスト (`native-listing`) | ツール名`glob`、 `glob_file_search`、 `ls`、 `list`、 `list_dir`、 `list_directory`、 `listfiles`、 `list_files`、 `find_files`、 `file_search`または`dir` (いずれの場合も) | 1 行に 1 つのパス。オプションでカウントが一致する必要がある`Found N files`ヘッダーの後ろにあります。 `find`と同様にグループ化されますが、Glob 結果の順序に意味があるため、ディレクトリが変更されるとパスの実行が終了します。 `tool_result` / ツール メッセージ エンベロープには決して触れません。 |

リストが返されます**変わらない**いずれかの行が分類されていない場合: 診断 (`find: …: Permission denied`、 `ls: cannot open …`)、切り捨てメモ、検索一致 (`path:12:text`)、間違った`Found N`またはツリー フッター数、混合CRLF/LF末尾 (単独のCR名前の一部である場合があります)、またはレイアウトを変更するオプション (`ls -i`/`-R`/`--full-time`、 `find -exec` /`-printf`/`-ls` `-print0` `tree -f`/`-F`/`-s`/`-J`）。 CRLFリストは、 LFを使用して読み取られ、要約されます。 `-l`のない`ls`、 `head`/`tail`/`sort`/`uniq`/`cat`以外へのパイプ、および相関コマンドのない`find`または`ls`の結果はレガシー パス上に残ります。トークンを保存しない場合、またはRTK行および文字制限を超えない場合、オリジナルも同様に保持されます。

### 検索一致 (`rg`、 `grep`、 `ag`、ネイティブ`Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`、 format `shell-grep`) は、コンテンツ モードの検索出力を要約したもので、すべての行が`path:line:text` (`rg -n`、 `grep -rn`) です。ファイルごとに、最初に見つかった順に、パス、一致の合計数、最初の 5 つの一致がそのまま (行番号を含む)、および`(+N omitted)`カウントを保持します。 1 行の`N matches in M files`ヘッダーによって概要が開きます。コマンドは相関シェル呼び出し (`rg`、 `grep`、 `ag`) から認識され、出力も一致リストのように開く必要があり、そうでない場合は従来のパスが実行されます。 `rg`および`grep`の場合、コマンドは行番号 (`-n`、 `--line-number`、 `--vimgrep`; `-n` / `-N` / `--no-line-number`の最後のものが優先されます) も要求する必要があります。これらがないと、数値プレフィックスは場所ではなくファイルの内容となるため、出力は変更されずに返されます。

RTK非シェル ツールでシェル フィルターを実行しないため、ネイティブ`Grep`ツールはツール名 (大文字と小文字を区別しない) によって`structural.ts`の`NATIVE_TOOL_ROUTES`経由でルーティングされます。コンテンツモードの出力も同じ方法で要約されます。オプションの`Found N matches`ヘッダーと`[Showing results with pagination = …]`フッターはそのまま保持されるため、エンベロープは存続します。 `files_with_matches`、 count 、および「一致なし」の出力は、一致リストのように開かず、従来のパスに残ります。

レンダラーはリスト全体を検証し、適合しない最初の行、つまりコンテキスト行 (`path-12-text`) または`--`区切り文字、 `Binary file … matches`通知、 `rg: … No such file or directory`などのI/Oエラー、空白行、数値以外の行フィールド、またはあいまいなコロンを含むパス ( Windowsドライブ パス) を拒否します。したがって、有効で始まり不明な行で終わるリストは、部分的なカウントではなく完全に返されます。

### Git ステータス (`git status --porcelain`、 `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`、フォーマット`git-status`) は、テキストの v1 形状 (オプションの`## branch`行、次に`XY path`エントリー) のみを受け入れます。分岐行をそのまま保持し、エントリを`staged`、 `unstaged`、 `unmerged`、 `untracked`および`ignored`に分割し、それぞれの合計を示します。両方の軸で変更されたファイル (`MM`) は、それぞれの軸の文字とともに両方の下に表示されます。名前を変更してコピーすると、両側が保持されます (`R old.ts -> new.ts`)。ステージングされたエントリ、ステージングされていないエントリ、およびマージされていないエントリが完全にリストされています。追跡されないファイルと無視されたファイルは、合計名と最初の 3 つの名前とともにディレクトリごとにグループ化されます。引用符で囲まれたパス (スペースまたは特殊バイトを含む名前) は、書き込まれたとおりにリストされ、再グループ化されることはありません。

The command must ask for this format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); the human-readable `git status` stays on the legacy path. `-z` output (NUL separated), porcelain v2, colour codes, unknown status letters, a rename without both sides, a `##` line after the first or any stray line are returned in full: `-z` and v2 are recognised from the command alone so they never reach a truncating filter.

### テスト ランナーの出力 (Vitest、 Jest、pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) は、成功したと思われるテスト実行を要約します。この形式は、相関コマンド (`vitest`、 `jest`、 `pytest`、また`npx`、 `pnpm exec`、 `yarn`、 `python -m`、 `uv run`の背後にある) によって名前が付けられます。 `npm test`などのパッケージ スクリプトは、出力自体がランナーを識別する場合にのみルーティングします。コマンドがなければ何も推測されません。 `rtkConfig.renderers`ホワイトリスト名は`test-vitest`、 `test-jest`および`test-pytest`で、承認されたサマリーには`rtk-render:test-summary`タグが付けられます。

- **保たれた：**ランナー自身の合計 (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items`と最後の`N passed, M skipped in Xs`行)、省略された進捗行の数を示す 1 行のメモの後ろにあります。パスしたファイルごと、テストごと、および進行状況のドット行は削除されます。
- **分類は厳密です。**出力は、 ANSIコードが削除されて読み取られます (概要には何も含まれていません)。空白以外のすべての行は、ランナーが通過ラン用に出力する行でなければなりません。ランナーのカウントは相互に一致し (宣言された合計が結果と等しい)、進行状況のライン (最終カウントに対する pytest のドットと`PASSED`行、ファイルおよびスイートのカウントに対するVitestおよび Jest のファイルごとの行) と一致する必要があり、最終的なサマリーが存在する必要があります。 `failed: 0` / `0 failed`は受け入れられます。失敗またはゼロを超えるエラー数は含まれません。 `renderTestGreen` (`hasFailureSignal`) の障害ガードは、保持されている行上で実行されます。
- **それ以外のものはすべて返品されます**レガシー フィルターに渡されないもの: 失敗、スナップショット diff またはスタック トレース、コンソールまたは`stdout |`ブロック、pytest 警告、カバレッジ テーブル、欠落または切り捨てられた概要、冗長な Jest 見出し、xdist またはウォッチ モード出力、ターミナル再描画コード (カーソル移動、行の消去)、混合ランナー形式、または合計されないカウント。
- 上記の分析上限を超える入力では、従来のRTKが引き続き使用されます (上限レコード`rtk:structural:over-budget`を超えるテスト コマンド)。

**繰り返されるログ**(`docker logs`、 `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`、形式名`docker-logs`)。形式は相関コマンドのみから取得されます。レンダラーは、バイト同一で、連続し、ルーチンである一連の`>= 3`行 (レベル`TRACE`、 `DEBUG`、 `INFO`、 `NOTICE`、オプションの作成プレフィックスとタイムスタンプ付き) を最初の行に`[N repetições omitidas]`を加えたものに折りたたみます。ここで、 `N`はドロップされた行数です。従来の重複排除ツールが使用するのと同じヘルパー (`identicalRunLength`) を使用した実行をカウントしますが、その出力は変更されません。その他のものはすべて逐語的かつ順番にコピーされます: 繰り返される場合でも診断レベル (`WARN`、 `ERROR`、 `FATAL`、...)、共有重大度ボキャブラリーからの失敗ワードに言及するか、結果を運ぶルーチン行 (`started`、 `finished`、 `listening`、...)、継続行 (スタック フレーム、ペイロード、空白行)、および継続行を所有するルーチン レコード。他の線で区切られた 2 つのバーストは個別にカウントされます。省略マーカーのような形の線が既に含まれている入力はあいまいであり、折りたたむ実行のないテキストと同様に、変更されずに返されます。

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) は、1 つのインデントされたJSONドキュメントを圧縮します。 `JSON.parse`でテキスト全体を検証し、リニア文字列対応スキャンでトークン間の空白 (スペース、タブ、 CR、 LF) のみを削除するため、出力は再シリアル化されません。キーの順序、重複キー、数値語彙素 (`9007199254740993`、 `1.50`、 `1E+400`) と文字列エスケープは入力されたとおりにバイトごとに出力され、文字列内の空白は再シリアル化されません。保管されています。

- ルーティング: 相関コマンドは、 `--output`フラグまたは`--output json`のない`jq`、 `cat <file>.json`、または`aws`である必要があります (他の`--output`レガシー パス上に残ります)。テキストは`{`または`[`で始まる必要があります。コマンドのないコールはJSONにルーティングされません。 `rtkConfig.renderers`ホワイトリストは、 `jq`/`cat`の場合は`json-output`、 `aws`の場合は`aws`と一致します。これは、従来の検出器が使用する名前と同じです。
- すでに圧縮されたJSON、または削除する空白がないドキュメントが返されます。**変わらない**。サンプリングまたは省略モードはありません。
- 正確に 1 つの有効なドキュメントではないテキスト (切り捨てられた、末尾のカンマ、複数の連結されたドキュメント、末尾の単語) は変更されずに返されます。
- `maxCharsPerResult`に適合しない圧縮されたドキュメントは、他の形式と同様に変更されずに返されます。
- 分析上限 (512 KiB、8,192 行、1 行に 16 KiB ) を超える入力は、パーサー (`rtk:structural:over-budget`) が呼び出されることなく、レガシーRTKに送られます。
- 構造パスがオンになっていると、 JSONにルーティングされた呼び出しは従来の`structured-table`レンダラに到達しなくなります。オブジェクトのJSON配列は、テーブルに切り取られるのではなく、行と列ごとに圧縮されるか、そのままの状態で保持されます。テーブル レンダラーは変更されておらず、他のすべてのケース (フラグオフ、予算超過入力、別のコマンド) に引き続き対応します。

## コードコメントの除去（`stripCodeComments` / `preserveDocstrings`）

`rtkConfig.applyToCodeBlocks` が有効な場合、RTK はフェンス付きコードブロックからコメントを除去することもできます。

- `stripCodeComments`（デフォルトは `false`）— オプトインです。`true` の場合、RTK は JavaScript
  および TypeScript のフェンス付きブロックからコメントを除去します。歴史的にこのフラグは読み取られていたものの適用されていなかったため、
  本番環境で暗黙的な変更が発生するのを避けるため、デフォルトは「保持」のままです。
- `preserveDocstrings`（デフォルトは `true`）— コメントを除去する際、JSDoc/`/** … */` ブロックコメントは
  保持されます（消費するバイト数以上の価値がある API ドキュメントを含むためです）。これらも除去するには `false` に設定します。

コメント除去は `open-sse/services/compression/engines/rtk/codeStripper.ts` に実装されています。
文字列、テンプレート、正規表現リテラルがコメントと誤認されないように、正規表現ではなく **TypeScript パーサー**を使用しています。
また、JSX が検出された場合は処理全体を中止します（これにより、JSX 式コンテナー内のコメントが破損することはありません）。
現在、コメント除去が適用されるのは **JavaScript と TypeScript のみ**です。ストリッパーの `CodeLanguage` セットに含まれるその他の
言語（Python、Rust、Go、Ruby、Java）では、空行と空白の圧縮は行われますが、コメントは除去されません。除去処理されたブロックの実行には、
`rulesApplied` で `rtk:code-strip` タグが付けられます。

> **注 — GCF / 表形式エンコーディングは別のエンジンです。** RTK には「GCF」
> （Graph Compact Format）表形式／列指向 JSON エンコーダーは含まれて**いません**。古い
> `omni-tabular` エンコーダーを置き換えたこのエンコーダーは、**headroom** エンジン
> （`open-sse/services/compression/engines/headroom/`、同梱されたコーデックは
> `headroom/gcf/` 以下）にあります。これは、ここで説明している RTK フィルターパイプラインとは無関係です。

## 設定

グローバル設定は `/api/settings/compression` から利用できます。RTK 固有の設定は
`/api/context/rtk/config` からも利用できます。

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` と `disabledFilters` には、`test-vitest` や `git-diff` などのフィルター ID を指定します。

`rtkConfig` の完全な構造は、
`open-sse/services/compression/types.ts` の `RtkConfig` / `DEFAULT_RTK_CONFIG` で定義されています。オブジェクト全体は、SQLite の `key_value` テーブルにおいて `namespace = "compression"`、`key = "rtkConfig"`
（`src/lib/db/compression.ts`）として単一の JSON 値に永続化され、読み取り時に `normalizeRtkConfig` によって正規化されます。そのため、以下のすべてのフィールド
（`enableGrouping`、`groupingThreshold`、`stripCodeComments`、`preserveDocstrings` を含む）は
同じストアを通じてラウンドトリップされ、再起動後も保持されます。

| キー                   | デフォルト | 目的                                                                                   |
| ---------------------- | ---------- | -------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`        | エンジン全体：折りたたむ連続した同一行の最小数（2～100 の範囲）                        |
| `enableGrouping`       | `false`    | オプトイン：ほぼ同等の行が連続する部分を折りたたむ                                     |
| `groupingThreshold`    | `3`        | グループ化を開始する、連続した類似行の最小数                                           |
| `stripCodeComments`    | `false`    | オプトイン：フェンス付きコードブロックからコメントを削除（`applyToCodeBlocks` が必要） |
| `preserveDocstrings`   | `true`     | コメント削除時に JSDoc/`/** … */` ブロックを保持                                       |

## API

| ルート                             | メソッド | 目的                                                      |
| ---------------------------------- | -------- | --------------------------------------------------------- |
| `/api/context/rtk/config`          | GET      | RTK 設定を読み取る                                        |
| `/api/context/rtk/config`          | PUT      | RTK 設定を更新する                                        |
| `/api/context/rtk/filters`         | GET      | フィルターカタログと読み込み診断を一覧表示する            |
| `/api/context/rtk/import`          | POST     | RTK TOML スキーマ v1 ファイルを検証またはインストールする |
| `/api/context/rtk/test`            | POST     | 1 つのテキストペイロードに対する RTK 圧縮をプレビューする |
| `/api/context/rtk/raw-output/[id]` | GET      | 保持された編集済みの生出力を読み取る                      |
| `/api/compression/preview`         | POST     | 任意の圧縮モードをプレビューする                          |

RTK テストペイロード：

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

圧縮プレビューペイロード：

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

管理ルートには、ダッシュボード管理認証または一致する API キーポリシーが必要です。

RTK TOML 検証ペイロード：

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

検証済みファイルをグローバルにインストールするには、`"action": "install"` を使用します。既存のグローバルファイルを置き換える内容を確認し、承認した後にのみ
`"overwrite": true` を追加してください。

## 生の出力の復元

RTK は通常、圧縮されたテキストのみを返します。デバッグのために、`rawOutputRetention` を使用して秘匿化済みの生の出力を保持できます。

| 値         | 動作                                                |
| ---------- | --------------------------------------------------- |
| `never`    | 生の出力を保持しない                                |
| `failures` | 失敗した可能性が高い出力のみを保持する              |
| `always`   | 秘匿化後の、圧縮されたすべての RTK 生出力を保持する |

保持されたファイルは以下に書き込まれます。

```txt
DATA_DIR/rtk/raw-output/
```

永続化の前に、一般的なベアラートークン、API キー、Slack トークン、AWS アクセスキー、および代入形式の `token=...`、`secret=...`、`password=...` 値などのシークレットが秘匿化されます。分析データには、ポインター ID、サイズ、ハッシュのメタデータのみが保存されます。

## 検証ゲート

対象を絞った検証ゲートでは、外部コマンドをシェル経由で実行せず、組み込みのインラインフィルターテストを実行します。

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

より広範な RTK ゲートは以下のとおりです。

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

リリース前に、広範な圧縮ゲートを実行してください。

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK の拡張

1. フィルターの JSON ファイルを追加または更新します。
2. 重要な動作を実証する `tests[]` サンプルを少なくとも 1 つ含めます。
3. 新しいコマンドファミリーについて、`tests/unit/compression/fixtures/rtk/` 配下にフィクスチャを追加します。
4. 新しい出力クラスを導入する場合は、コマンド検出のカバレッジを追加します。
5. 検証ゲートと広範な RTK ゲートを実行します。
6. フィルターがプロジェクトローカルの場合は、レビュー後にのみ `.rtk/filters.json` をコミットし、`.rtk/trust.json` を更新します。

---

## 強度レベル (v3.8.16 +)

RTKサポート**3つの強度レベル**間のトレードオフ**圧縮の積極性**そして**安全性**。レベルはエンジン設定の`config.intensity`を介して設定されます。

### 3つのレベル

| レベル                  | 回線の予算 (`maxLinesPerResult` x) | 頭・尻尾は保たれています | トークンの節約 | リスク     | こんな方に最適                   |
| ----------------------- | ---------------------------------- | ------------------------ | -------------- | ---------- | -------------------------------- |
| `minimal`               | x1.5 (デフォルト 120 で 180 行)    | 24 / 24                  | ~20-40%        | 非常に低い | 重要なコンテキストを伴う制作     |
| `standard` (デフォルト) | ×1（120行）                        | 24 / 24                  | ~50-70%        | 低い       | 毎日のコーディングセッション     |
| `aggressive`            | x0.5（60行）                       | 16 / 16                  | ~70-90%        | 中くらい   | 長時間のセッションで最大限の節約 |

強度はスケーリングのみを行います**line/char予算**。これは安全スイッチではありません。すべてのフィルター ステージがすべてのレベルで実行されるため、 `minimal`フィルターの`dropPatterns`に一致する行を削除し、その`includePatterns`を適用します。

### 切り捨てが発生する場所

バジェットは`open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`) で計算され、呼び出しサイト (`index.ts:369-374`) で`maxLinesPerResult` / `maxCharsPerResult`にスケールされ、 `smartTruncate()` (`engines/rtk/smartTruncate.ts`) によって適用されます。

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

どちらも**頭**そして**しっぽ**各セクションは保存されます。切り捨てが開始されると、中間のコンテンツは削除されます。重大度行とフィルターの`preserve.*Patterns`に一致する行はそれらのスライスの外側に保持され、 `[rtk:truncated N lines]`マーカーは char パスの後に再カウントされるため、テキスト内の数値は常に欠落している内容と一致します。

`maxLinesPerResult`が`1`以上で、スケーリングされたバジェットが頭と尾全体に対して小さすぎる場合、最終的なキャップは、マーカー ラインを含めて、適合するまで両方とも比例して縮小します。重要度の行は依然として最上位にあるため、それらが多く含まれる出力は予算を超える可能性があります。この行ステップは常に最初の行と最後の行を残すため、最小の結果は 3 行になります。文字数制限はさらに短縮される可能性があります。 `0`完全な先頭と末尾を保持し、フィルター自体の`headLines` / `tailLines`は決して縮小されません。

### 何が残るか、何がカットされるか

| コンテンツ                  | 最小限の         | 標準                 | 攻撃的               |
| --------------------------- | ---------------- | -------------------- | -------------------- |
| エラー/スタックトレース     | ✅保存           | ✅保存               | ✅保存               |
| テストの失敗                | ✅保存           | ✅保存               | ✅保存               |
| ビルドエラー                | ✅保存           | ✅保存               | ✅保存               |
| テストに合格しました (詳細) | ✅保存           | 🟡が崩壊しました     | 🟡が崩壊しました     |
| 定期的な出力 (情報ログ)     | 🟡が崩壊しました | 🟡が崩壊しました     | ❌ドロップされました |
| プログレスバー              | 🟡が崩壊しました | ❌ドロップされました | ❌ドロップされました |
| バナー / ASCIIアート        | 🟡が崩壊しました | ❌ドロップされました | ❌ドロップされました |

### ラインステージの保証

- **結果ラインは存続します。**終了ステータス行 (`exit code 0` / `exit code 1`)、大文字のステータス トークン (スクリプトが合格チェック時に出力するものなど)、およびパイプライン独自の`[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`マーカーは`dropPatterns`から除外され、常に`includePatterns`によって保持され、折りたたまれることはありません (`severityVocabulary.ts:isOutcomeLine`、 `lineFilter.ts`から呼び出されます)。冗長なテストごとの行 ( `ok`で終わるテストごとの行、またはテスト ファイルに名前を付ける`PASS`行) は引き続きドロップ可能です。これがjest/cargoインクルード リストの目的です。
- **フィルタは、コマンドが確認された場合にのみ行を削除できます。**フィルター選択もフィルター自体の`match.patterns`にフォールバックし、コンテンツ ヒットの 1 つは信頼度`0.25`になります。したがって、行削除ステージ (`includePatterns` / `dropPatterns` / `collapsePatterns`) では、検出器の信頼度`>= 0.5`または検出されたコマンド (`index.ts:258`、 `filterLoader.ts:filterMatchesCommand`) に一致するフィルター独自の`commands`パターンが必要です。弱い証拠では、フィルターは依然としてpreserve/priorityパターンに寄与しており、何も削除できないだけです。
- **複数ファイルの結果はファイルごとに無視されます。**複数のファイル (`--- path ---`、 `=== path ===`、 `<file path=...>`) を連結したツールの結果はセグメントに分割され、各セグメントは独自のヘッダーと独自のコンテンツのスライスを保持し、それぞれに独自のドロップ カウント (`smartTruncate.ts:splitFileSegments`) が設定されます。ヘッダーが 2 つ未満の場合は分割がないことを意味するため、単一ファイルの読み取りが再形成されることはありません。
- **非シェル読み取りは、1 つのコンテンツ検出器ヒットに制限されません。** `read`/`glob`/`grep`スタイル ツールの場合、汎用line/charキャップ (`index.ts:isDocumentLikeRead`) が適用される前に、分類には 2 つの整列されたコンテンツ パターンが必要です。

### 適切な強度の選択

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### 強度の設定

**コンボごと**(コンボ構成内):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**プログラム的に**:

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) は`CompressionEngine`であり、 `updateConfig`メソッドはありません。代わりに、レジストリ ヘルパーを使用してエンジンの構成を更新します。

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### 効果の検証

を使用します。**ゲートの検証**(下記を参照) 選択した強度でフィルターが安全であることを確認するには:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## カスタム フィルターの開発 (v3.8.16 +)

`engines/rtk/filters/`ディレクトリには以下が含まれます**49 +組み込みフィルターJSONファイル**。独自のツールを追加して、デフォルトではカバーされていないカスタム ツールからの出力を圧縮できます。

### フィルタースキーマ (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### 例: Python トレースバック フィルター

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### カスタムフィルターのロード

ファイルを認識された場所に置きます。

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

フィルターは、 `open-sse/services/compression/engines/rtk/filterLoader.ts`の`loadRtkFilters()`を介して起動時に自動的にロードされます。ローダーは以下からフィルターを検出します。

- 内蔵カタログ： `open-sse/services/compression/engines/rtk/filters/`
- ユーザーディレクトリ: `~/.omniroute/rtk/filters/`
- プロジェクトディレクトリ: `<project>/.rtk/filters/`

フィルターをプログラム的にロードするには:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### 検証

フィルターはロード時にZodスキーマに対して検証されます。構造が不適切なフィルターはロードに失敗し、エラーが記録されます。

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

インストールされているすべてのフィルターを検証するには、 `open-sse/services/compression/engines/rtk/verify.ts`からエクスポートされた`runRtkFilterTests()`を呼び出します。

### ベストプラクティス

1. **`tests[]`常に含める**—フィルターが機能し、回帰を防ぐことが証明されます
2. **短絡には`matchOutput`使用してください**—単一行でストーリーがわかる場合は、ブロック全体を置き換えます
3. **`strip`よりも`keep`好む**—明示的な「常に保持」ルールは「常に削除」よりも安全です
4. **3 つの強度レベルすべてでテストします**— `minimal`回線バジェットを拡大するだけなので、削除が多すぎるフィルターも同様に表示されます。 `aggressive`エラーを保持する必要があります
5. **`unless`フィールドを使用する**—ガードは「X が存在する場合はトリガーしない」でショートします。

---

## Raw 出力の回復とゲートの検証

RTK出力を積極的に圧縮すると、次のことが可能になります。**元のテキストを復元する**デバッグ、監査、または再生用。

### Raw 出力リカバリの仕組み

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Raw 出力ストレージの有効化

**リクエストごと**(コンボ構成内):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**デフォルト**: `rawOutput.enabled: false` (ストレージを節約)。

### ストレージコスト

| リクエストごと       | 1MBの上限    | 10MBの上限    |
| -------------------- | ------------ | ------------- |
| 平均圧縮出力         | ~ 5KB        | ~ 5KB         |
| 生の出力が保存される | ~ 50-500KB   | ~ 500KB～5MB  |
| requests/day付き     | 50-500MB/day | 500MB-5GB/day |

> **おすすめ**: 生の出力のみを有効にします**デバッグセッション**または**サンプリングされた監査**、常時オンではありません。

### オリジナルを回復する

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId`は圧縮後に`CompressionStats.rtkRawOutputPointers[]`で返されます。関数のシグネチャについては、 `open-sse/services/compression/engines/rtk/rawOutput.ts:102`を参照してください。

### 検証ゲート

の**RTKフィルターの検証**(`open-sse/services/compression/engines/rtk/verify.ts`) は、すべてのフィルターを`tests[]`に対して検証し、3 つの強度レベルすべてで動作が正しいことを確認します。

**`runRtkFilterTests()`電話する**検証を実行するには:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**検証する内容**:

1. すべてのフィルターがロードされ、スキーマ検証に合格します。
2. すべての`tests[]`エントリは期待される出力を生成します
3. `minimal`強度はライン バジェット (x1.5) を広げますが、それでもすべてのフィルター ステージを適用します
4. `aggressive`強度はエラー、テスト失敗、スタック トレースを保存します
5. 圧縮された出力が元の入力より大きくなることはありません

- 出典: `open-sse/services/compression/engines/rtk/` (エンジンモジュールと`filters/`)

- **フィルター変更をマージする前に**—常にテストに合格することを保証します
- **RTKエンジンをアップグレードした後**—スキーマが変更された可能性があります
- **定期的にモニタリング中**—テスト フィクスチャのドリフトを防止します
- **新しいtool/commandファミリを追加する場合**—新しいフィルターが機能することを証明します

---

## 関連項目

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) —完全な圧縮パイプラインの概要
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) —エンジン レジストリと組み込みエンジン
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) —カスタム エンジン、言語パック、スタック パイプライン
- 出典: `open-sse/services/compression/engines/rtk/` (エンジンモジュールと`filters/`)
