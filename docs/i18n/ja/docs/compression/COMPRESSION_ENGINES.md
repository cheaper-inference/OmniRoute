# Compression Engines (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute の圧縮は、エンジンコントラクトを中心に構築されています。モードでは、1 つのエンジン
（`caveman` または `rtk`）を直接実行することも、複数のエンジンを順番に実行する決定論的なスタック型パイプラインを使用することもできます。

## モード

| モード       | エンジンパス                                                                                             | 想定される入力                                           |
| ------------ | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `off`        | なし                                                                                                     | プロンプトの正確な保持                                   |
| `lite`       | Caveman liteヘルパー                                                                                     | 低リスクの常時クリーンアップ                             |
| `standard`   | Caveman                                                                                                  | 自然言語プロンプトの要約                                 |
| `aggressive` | Caveman + 履歴/ツール要約機能                                                                            | 長いチャットセッション                                   |
| `ultra`      | Caveman + プルーニングヘルパー                                                                           | コンテキスト制限からの回復                               |
| `rtk`        | RTK                                                                                                      | ターミナル、シェル、ビルド、テスト、およびgit出力        |
| `omniglyph`  | OmniGlyph                                                                                                | ネイティブプロバイダーワイヤ上の画像としてのコンテキスト |
| `stacked`    | パイプライン。リクエストのデフォルトは `session-dedup -> lite` です。`rtk -> caveman` はオプトインです。 | 混合ツールログと散文、最大節約                           |

### OmniGlyph圧縮プロファイル

`omniglyph`エンジン（パッケージ `omniglyph`、1.4.0以降）は、圧縮設定の `omniglyph.profile` を介してグローバルに、またはスタックされたパイプラインのステップ設定を介してステップごとに設定される、名前付きセマンティックプロファイルを受け入れます。

| プロファイル  | 境界                                                                                                |
| ------------- | --------------------------------------------------------------------------------------------------- |
| `aggressive`  | デフォルト。公開されたレシートが測定したポリシー — 画像システム、ツールドキュメント、および密な履歴 |
| `balanced`    | ライブ状態をネイティブに保ち、最後の8ターンを保護し、古いクローズされた履歴を折りたたみます         |
| `coding-safe` | 権限、ツールスキーマ、およびライブツール出力をネイティブに保ち、最後の12ターンを保護します          |
| `passthrough` | 変換せずにルーティングします。エンジンはスキップされます。                                          |

プロファイルは**上限であり、下限ではありません**。パッケージ内の `mergeCompressionProfileOptions` は、プロファイルが閉じた損失のあるレーンを呼び出し元がオーバーライドして再度開くことを拒否するため、`coding-safe` の下ではステップごとの `preserveSystemPrompt: false` でシステム圧縮を再度有効にすることはできません。

このコードベースで測定された結果：`coding-safe` と `balanced` は `minCompressChars` を最大値まで引き上げ、システム、ツールスキーマ、およびツール結果をネイティブに保ちます。そのため、まだ履歴が蓄積されていないセッションは `below_min_chars` で停止し、エンジンは何も変換しません。これが、デフォルトが最も安全なプロファイルではなく `aggressive` である理由です。

パッケージは、その環境設定から自身のモデルスコープとプロファイルを解決します。OmniRouteは決して決定を委譲しません。アダプターはモデルゲートをパッケージの最も制限的なスコープに固定するため、ホスト環境設定は許可リストを狭めることしかできず、OmniRouteが測定したレシートを超えて広げることはできません。

## エンジンレジストリ

レジストリは`open-sse/services/compression/engines/registry.ts`にあります。エンジンは共有コントラクトを公開します。

- `id`: `caveman`や`rtk`などの安定したエンジン ID
- `apply(text, config)`: スタックされたパイプラインによって使用されるレガシー実行パス
- `compress(input, config)`: テキスト+統計を返すプライマリ実行パス
- `getConfigSchema()`: 有効な構成の JSON スキーマに似た形式を返します。
- `validateConfig(config)`: `{ valid, errors[] }`を返します

登録には`registerCompressionEngine(engine)` (または高度な場合は`registerEngine` ) が使用され、受け入れる前に`assertValidEngine()`および`validateConfig(defaultConfig)`が呼び出されます。 `unregisterCompressionEngine(id)`を使用して、実行時にエンジンを削除します。

`strategySelector.ts`圧縮を実行する前に組み込みエンジンを登録します。これにより、プレビュー、ランタイム圧縮、スタック モード、テスト、および将来のエンジンで同じ実行パスを使用できるようになります。

### MCP記述圧縮 (関連)

別のレジストリは、 MCPツールの説明メタデータをレジストリ レベルで圧縮します— `open-sse/mcp-server/descriptionCompressor.ts`および[MCP-SERVER.md](../frameworks/MCP-SERVER.md)参照)。 Caveman ルールを再利用しますが、リクエスト ペイロードではなくツールのメタデータを操作します。

### 追加の内蔵エンジン

Caveman、 RTK、およびLLMLingua-2以外にも、レジストリにはいくつかの特殊なロスレス / 構造エンジン (スタックされたパイプライン、プレイグラウンド、およびテストによって使用される) が同梱されています。

| エンジン               | ID               | 何をするのか                                                                                                                                                                                             |
| ---------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                    | `ccr`            | Content-Compress-Retrieve (H4): 大きな連続テキスト ブロックをコンテンツ アドレス指定された参照に置き換えるため、 repeated/largeブロックは一度送信され、その後参照されます。                              |
| ヘッドルーム           | `headroom`       | SmartCrusher (H3 + N5): 同種の JSON 配列ペイロードを列状の`[N rows]`形式にロスレス表形式で圧縮します。                                                                                                   |
| イオナイザー           | `ionizer`        | 非常に大きな同種ブロックのHead/middle/tail行サンプリング。省略された中央をCCRコンテンツアドレス参照として保存します。                                                                                    |
| セッション重複除去     | `session-dedup`  | コンテンツに対応したクロスターン重複排除 (TokenMizer からインスピレーションを得た): 同じセッションの以前のターンですでに表示されていたテキストを省略します。                                             |
| 読み取りライフサイクル | `read-lifecycle` | オプトイン、デフォルトはオフ。厳密に後のRead/Write同じパスに触れると、読み取りツールの結果を短いスタブに折りたたみます。非可逆性とセマンティック: 前のターンにすでに送信されたメッセージを書き換えます。 |

**CCRプロトコル取得命令 (#8033):**初めてCCRリクエスト内の≥ 1 ブロックを置き換えるとき、エンジンは呼び出し元にマーカーを教える単一の冪等`system`メッセージ ( `[CCR protocol]`センチネルで始まる) を先頭に追加します。 →ツール規約: `[CCR retrieve hash=<24hex> chars=N]`マーカーの意味、ハッシュをそのままコピーする必要があること ( — 24 個の 16 進文字すべてが間違ってコピーされたハッシュは、「ブロックが見つからない」ミスの原因である可能性があります)、そして、 `[dedup:ref sha=...]`マーカーは「ツールを呼び出す」のではなく、「歴史を振り返る」ことを意味します。メモが挿入されます**呼び出し側がアドバタイズした`tools[]`が実際に`omniroute_ccr_retrieve`に到達できることが証明された場合のみ**(`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) —そのツールを持たない単純な OpenAI 互換の呼び出し元は、到達できないものを呼び出す命令を受け取ることはありません。冪等性は、注入前にセンチネルのメッセージ履歴をスキャンすることによって強制されるため、マルチターン リクエスト (前のメッセージを再生する) では、ターンごとに 1 回メモがスタックされません。

### 関連性

`compressToolResults`ステップ設定はデフォルトではオフです。この非可逆オプトインでは、テキストを含む最新のユーザー ターンに対して、テキストのみのOpenAIチャットとAnthropicツールの少なくとも 1,000 文字の結果がスコア付けされます。エラーとしてマークされた結果と、ソース コードのように見える出力はそのまま維持されます。空白行、Markdown 見出し、インライン コード、フェンスで囲まれたコード ブロック、および数字、パス、 URLs、エラー プレフィックス、スタック フレーム、または`key=value`ペアを含む行は、文字バジェットの範囲外に保持されます。

## 穴居人

Caveman モードは、通常の散文の意味上の凝縮に重点を置いています。

- フェンスで囲まれたコード ブロック、 URLs、 JSON、パス、および構造化データを保持します。フェンスのない複数行のコードは、その行の大部分がコード (`caveman.ts:241`) のように見える場合にのみ保護されます。
- フィラー、ヘッジ、繰り返される文脈、および冗長な接続句を削除します。
- `open-sse/services/compression/rules/`で言語対応ファイル ルール パックをサポートします
- 従来の`standard`、 `aggressive`、および`ultra`モードを通じて引き続き利用可能

ダッシュボード表面は`Dashboard -> Context & Cache -> Caveman`です。

Caveman アップストリームは、 `22-87%`範囲のベンチマークでの`~75%`出力トークンの減少、 `65%`平均出力の節約、および`~46%`入力圧縮ツールを報告しています。 OmniRouteスタックされたprompt/context節約を文書化するときに Caveman 入力側の数値を使用します。 Caveman 出力モードは、別個の応答動作機能のままです。

## RTK

RTKモードはコマンドとツールの出力に重点を置いています。

- `git status`、 `git branch`、 `git diff`、 Vitest/Jest/Pytest、 Cargo/Goテスト、 TypeScript/Vite/Webpackビルド、 ESLint、 npm audit/installs、 Dockerログ、シェル`find`/`grep`、スタック トレース、汎用ログなどの出力クラスを検出します。
- 組み込みのJSONフィルターを`open-sse/services/compression/engines/rtk/filters/`から適用します (カウントについては`ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l`を実行します)。
- RTK スタイルの宣言パイプラインをサポートします: ANSIストリッピング、置換、一致出力短絡、 strip/keepライン、ラインごとの切り捨て、 head/tail/max-line切り捨て、および空のフォールバック
- `.rtk/filters.json`のトラストゲート プロジェクト フィルターと`DATA_DIR/rtk/filters.json`のグローバル フィルターをサポートします。
- ANSIシーケンス、進行ノイズ、繰り返し行、役に立たない定型文を削除します。
- 対処可能なエラー、警告、概要、変更されたファイル、および末尾のコンテキストを保持します。
- ラインステージを通じて実行結果行 (`VET_OK`、 `exit code 0`、 `SUCCESS`、独自の`[rtk:...]`マーカー) を保持します。以前は`error`/`fail`スタイルの診断のみが保護されていたため、1 つの`warning:`行に一致するインクルード リストは、実行が成功したという唯一の証拠を削除しました。
- コマンドが確認された場合 (検出器の信頼度`>= 0.5`、またはフィルター自体のコマンド パターンが一致した場合) にのみ、フィルターの行削除ステージ (`includePatterns` / `dropPatterns` / `collapsePatterns`) を実行します。これは、フィルターの選択もコンテンツ正規表現にフォールバックし、1 つのコンテンツ ヒットは信頼度`0.25`: `cat README.md` 、 `git-branch`フィルターに一致した 2 つの`* bullet`行として返されていたためです。
- ファイルごとに複数のファイルを連結するツールの結果 (`--- path ---`、 `=== path ===`、 `<file path=...>`) が省略されるため、中間のファイルは 1 つのブロブ全体のhead/tailカットの背後に消えるのではなく、ヘッダーとコンテンツが保持されます。
- オプションで、認証された管理ルートを通じてrecovery/debuggingの編集された生の出力を保持できます

ダッシュボード表面は`Dashboard -> Context & Cache -> RTK`です。

カスタム フィルター、信頼、検証、および raw 出力リカバリの操作の詳細は、 [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md)にあります。

RTKアップストリームは、コマンド出力圧縮のための`60-90%`節約を報告します。そのREADME例は、 `~118,000`トークンから`~23,900`、または`79.7%`に保存される 30 分間のClaudeコード セッションを示しています。

## LLMLingua-2 (セマンティックプルーニング)

LLMLingua-2モードの実行**セマンティックトークンプルーニング**ルールベースの Caveman エンジンとRTKエンジンを補完する、小さなONNXトークン分類子を使用した散文:

- 非システム メッセージの散文のみを圧縮します。フェンスで囲まれたコード ブロックとその他の保存された構造は決して変更されません
- `@atjsh/llmlingua-2`バックエンド ( `@huggingface/transformers`経由のONNX ) をワーカー スレッドで実行するため、モデル推論がリクエスト イベント ループをブロックすることはありません
- は**積み重ね可能**(`stackPriority` 35): スタックされたパイプラインでは、構造エンジン (CCR、 session-dedup、headroom、Caveman) の後、ただし`ultra`の前に実行されます。これは、セマンティック プルーニングがすでに構造的に圧縮されているテキスト— ( `rtk -> caveman -> llmlingua`など) に対して最も効果的であるためです。
- **エラーが発生するとフェールオープンします**(オプションの deps、ワーカー スポーン、モデル ロード、推論、またはタイムアウトが欠落しています) →元のテキストが変更されずに返され、エラーは発生しません

エンジンの場所: `open-sse/services/compression/engines/llmlingua/`。ダッシュボードの表面は`Dashboard -> Context & Cache -> LLMLingua`です。

### モデル

デフォルトのモデルは**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`、 ~ 57 MB、高速)。より高い精度**BERTベース**モデル (`Arcoldd/llmlingua4j-bert-base-onnx`、 ~ 710 MB) は、エンジン設定`model`フィールドから入手できます。 `@huggingface/transformers` 、最初の呼び出し (`modelStore.ts`) で、選択されたモデルをHuggingFaceハブから`${DATA_DIR}/models/llmlingua`に遅延ダウンロードします。 `modelPath`設定オーバーライドは、代わりにローカル コピーをポイントします (オフライン/エアギャップ インストール)。

### オプションの依存関係とオンデマンドのインストール

プルーナブルなLLMLinguaランタイム ピア スタックは次のとおりです。**オプション**。 2 つのパッケージが`package.json`で`optionalDependencies`として宣言され、保持されます。**外部の**実稼働ビルドによる (`scripts/build/prepublish.ts`はそれらをバンドルしません):

| パッケージ           | バージョン (ピン) | 注意事項                                           |
| -------------------- | ----------------- | -------------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`           | エントリーパッケージ。他の人をピアとして宣言します |
| `js-tiktoken`        | `^1.0.20`         | トークナイザー                                     |

`@huggingface/transformers`は`^4.2.0`に固定されます (ローカル埋め込みパスと共有され、スタンドアロン バンドルにもトレースされます)。 `@atjsh/llmlingua-2@2.0.5` `"^3.5.2 || ^4.0.0"`とピアリングするため、 Transformers.js v3 と v4 の両方がサポートされます。 2.0.4 以降、 `@atjsh/llmlingua-2` `@tensorflow/tfjs`必要としなくなり、最大の単一貢献者 (TensorFlow.js) がSLMスタックから削除されました。上記の 2 つのパッケージのみがプルーニング可能なSLMピアです。標準の`npm install` (dev) は、オプションの依存関係が省略されない限り、オプションのスタックを自動的にインストールします。

**オンデマンドの理由:** npm で公開されたパッケージ、スタンドアロン バンドル、およびDockerイメージ シップ**それなし**スリムを維持するためのこれらのデプス。これらが存在しない場合、ワーカーの依存関係ゲート ( `worker.ts`の`@atjsh/llmlingua-2`解決プローブ) が失敗し、エンジンが**サイレントにフェールオープンします**— LLMLinguaを選択すると、操作は行われなくなります (テキストは変更されずに返され、エラーはログに記録されません)。プルーニングされた環境でアクティブ化するには、オプションのスタックをインストールします。

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

`@tensorflow/tfjs`削除 (2.0.4 +) により、以前の支配的な~ 800 MBコントリビュータ—が削除されます。残りのフットプリントは、 transformers.js + onnxruntime-node ランタイムに加え、最初の使用時に (npm 経由ではなく) ダウンロードされたTinyBERTモデル (~ 57 MB) です。

環境ごと:

- **開発 / `npm install`** `--omit=optional` (または`--no-optional`) を渡さない限り、 —自動的にインストールされます。アクションは必要ありません。
- **グローバル npm (`npm i -g omniroute`) / スタンドアロン**—インストールされたパッケージ ディレクトリ内で上記の install コマンドを実行するか、オプションの deps を省略せずに再インストールします。
- **Docker** —派生イメージ レイヤーに install コマンドを追加します。公開された画像は設計上スリムに出荷されます。
- **VPS (PM2)** —アプリの`node_modules`にインストールし、プロセスを再起動して、ワーカーがゲートを再プローブするようにします。
- **Next.jsスタンドアロン (`npm run build` → `.build/next/standalone/server.js`)** 。このコマンドはネイティブの依存関係をチェックし、 Next.jsをビルドし、ビルドが成功した後に`scripts/build/colocate-standalone.mjs`を実行します。コロケーション スクリプトはワーカーを esbuild にバンドルし、そのオプションの依存関係をスタンドアロン ツリーにコピーします。これは、 Next.jsトレースでは依存関係が省略されるためです。コロケーションはべき等であり、依存関係が存在しない場合、エンジンはフェールオープンします。

**アクティブであることを確認します。** LLMLinguaを選択すると、実際の散文は実際に縮小し (エンジンはフェールオープンを停止します)、最初のリクエストによって`${DATA_DIR}/models/llmlingua`へのモデルのダウンロードがトリガーされます。ゲートは意図的に`@atjsh/llmlingua-2` —のみをプローブし、他のピアは ESM 専用であり、 —存在する場合でも`require.resolve`それらにスローされるため、 `import()`時点で本当にピアが欠落している場合でもワーカーはフェールオープンします。

## スタックパイプライン

スタックモードでは、パイプラインの各ステップを順番に実行します。デフォルトは次のとおりです。

```txt
rtk -> caveman
```

プロンプトにコマンド出力と人間またはアシスタントによる文章が混在する、コーディングエージェントのセッションで使用します。まず RTK がノイズの多いツールログを削減し、次に Caveman が残りの自然言語を圧縮します。

パイプラインのステップは、圧縮設定の `stackedPipeline` または圧縮コンボを通じて設定します。

両方のエンジンが同じ対象ペイロードを削減すると、削減効果が複合されます。

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP アクセシビリティツリーフィルター

MCP アクセシビリティツリーのスマートフィルターは、プロンプトやコンテキストではなく、MCP の**ツール結果**に対して実行される、実行後の圧縮レイヤーです。Playwright、computer-use、ブラウザ自動化 MCP サーバーなどのツールが返す、冗長なアクセシビリティツリーおよびブラウザスナップショットのペイロードを対象とします。

### 機能

1. **ノイズの除去** — 空の汎用／テキストエントリ（`- generic:`、`- text: ""`）を削除します
2. **兄弟要素の折りたたみ** — 連続する ≥ `collapseThreshold`（デフォルトは 30）行が構造的に繰り返されている場合、先頭の `collapseKeepHead`（デフォルトは 10）行 + 件数の要約 + 末尾の `collapseKeepTail`（デフォルトは 5）行に折りたたみます
3. **参照の保持** — Playwright／computer-use に必要な `[ref=eXX]` アンカーには一切変更を加えません
4. **強制切り詰め** — 折りたたみ後のテキストが引き続き `maxTextChars`（デフォルトは 50,000）を超える場合、エージェントが作業を継続できるよう、ナビゲーション用のヒントを付けて切り詰めます

### エンジンの場所

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() のエントリーポイント
  collapseRepeated.ts ← 兄弟要素の折りたたみアルゴリズム
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### 設定

グローバル設定の `compression.mcpAccessibility`（マイグレーション 056）で制御します。デフォルト設定は次のとおりです。

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

このフィルターは、`type` が `"text"` で、長さが `minLengthToProcess` を超えるツール結果ペイロードにのみ適用されます。プロンプト圧縮やリクエストペイロードには影響しません。

### 想定される削減率

ページの複雑さに応じて、ブラウザスナップショットのツール結果を 60～80% 削減します。折りたたみアルゴリズムの計算量は行数に対して O(n) であり、追加されるレイテンシーは無視できる程度です。

### このフィルターと上記の圧縮エンジンの比較

| 観点         | Caveman / RTK / Stacked            | MCP アクセシビリティフィルター         |
| ------------ | ---------------------------------- | -------------------------------------- |
| 対象         | リクエストプロンプト／コンテキスト | MCP ツール結果                         |
| トリガー     | 圧縮モード設定                     | `compression.mcpAccessibility.enabled` |
| 適用範囲     | すべての SSE メッセージ            | ツール結果のみ                         |
| 参照アンカー | 該当なし                           | 無条件で保持                           |

---

## 圧縮コンボ

圧縮コンボは、ルーティングコンボに割り当てられる名前付き圧縮プロファイルです。

- `compression_combos`: モード、パイプライン、RTK 設定、言語設定、およびデフォルトマーカーを保存
- `compression_combo_assignments`: 圧縮コンボをルーティングコンボにマッピング
- ランタイム統合では、汎用コンボのオーバーライドより先に、割り当てられた圧縮コンボを解決
- 分析には `compression_combo_id` と `engine` を含む

ダッシュボード上の場所: `Dashboard -> Context & Cache -> Compression Combos`。

## 前提条件 / オペレーターガイド (CCRおよび session-dedup)

CCR (`ccr`) および`session-dedup`テキストを置換または削除し、テキストを残します。**マーカー**後ろに。このセクションは、クライアントの接続、2 つのマーカーの読み取り、および省略されたコンテンツの取得または診断に関するオペレーターのリファレンスです。各エンジンの機構については上で説明しています。これは「実行方法」レイヤーです。

### トランスポートとエンドポイント

CCRツールを公開するMCPサーバーには 3 つの方法でアクセスできます。デフォルトのベースURLは`http://localhost:20128` (`OMNIROUTE_BASE_URL`) です。

| 輸送                                          | URL / コマンド                          | 注意事項                                                                                                                                                                  |
| --------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ストリーミング可能なHTTP (クライアント、推奨) | `http://localhost:20128/api/mcp/stream` | 現在のMCPクライアントが通信するエンドポイント。                                                                                                                           |
| レガシーSSEシングルトン                       | `http://localhost:20128/api/mcp/sse`    | 古いシングルトントランスポート。それ**閉まる**ストリーミング可能なセッション。 `/api/mcp/stream`に対しては、これではなく`streamable-http`クライアントを使用してください。 |
| 標準デジタル                                  | `omniroute --mcp`                       | IDE MCPの場合、プロセスを生成する構成。 `--dev`フラグはありません。 `omniroute --mcp`は stdio エントリ ポイントです。                                                     |

### ストレージ層 (再起動後も存続するもの)

CCRは**二段**インメモリのみではなくストアします。

- **ホットインメモリ層**—ブロックごとのキャップ 2 MiB、プリンシパルごとに 16 MiB、グローバル 64 MiB。エントリのデフォルトは 24 時間のTTL (最大 7 日間) です。メモリからの完全なMCP取得は 256 KiBに制限されます。それより大きいものには、引き続き ranged/grep モードを通じてアクセスできます。
- **耐久性のあるSQLite層**(`ccr_blocks`、 `COMPRESSION_CCR_DURABLE_STORE`、デフォルトでは on) —メモリ内層をバックアップするため、ブロックはLRUエビクション、再起動、または別のインスタンスにランディングされた取得後にも存続します。行はブロックのTTL保持するため、そのTTL超えるブロックは両方の層から削除されます。

3 つのガードは、耐久性のある層の境界を維持します— 、次の場合にブロックがメモリ専用のままになります。

1. ブロックは終わりました**512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. ランタイムはクラウド ランタイムです (ローカル ディスクはありません)。
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

したがって、「ブロックが消えた」ということは、包括的な再起動の話ではありません。ローカルの非クラウド ランタイム上のsub-512 KBブロックは、その永続書き込みが成功した場合、そのTTLがなくなるまで、永続層を介した再起動後も存続します。その書き込みはベスト エフォートであり、リクエスト パスから外れて実行されます。書き込みは 1,000 件の永続書き込みがすでに保留されている間にドロップされ、 SQLite書き込みエラーはログに記録され (`[ccr] durable persist failed`)、再試行されません。また、遅延書き込みが実行される前にクラッシュが発生すると書き込みも失われます。このようなブロックはメモリのみに残り、再起動後に消去されます。変数については、 [「環境リファレンス」を](../reference/ENVIRONMENT.md)参照してください。

### 2つのマーカー

| マーカー                              | 意味                                                                                                                                           | モデルがやるべきこと                                                                                                                                                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | 大きなブロックがコンテンツアドレス指定されて保存されました。                                                                                   | `omniroute_ccr_retrieve`を呼び出します。** 24 進数のハッシュをそのままコピー**元のテキストを取得します。                                                                                                 |
| `[dedup:ref sha=…]`                   | `session-dedup` 、同じセッションの以前のターンですでに送信されたテキストを省略しました。これは**意図的な振り返り**損失やエラーではありません。 | する**ない**任意のツールを呼び出して実行します**ない**それを「再構築」してみてください。テキストの最初の出現は正規のコピーです。現在のターンは書き換えられることはなく、後のターンで重複が除去されます。 |

The `[dedup:ref]` look-back is a deliberate protocol decision — there is no pre-send reconstruction. Treat it as "this exact text was already on the wire earlier in this session."

### クライアントの前提条件

- **キー (stdio):** stdio 呼び出し元はリクエストごとの ID を持たないため、 `OMNIROUTE_API_KEY` ( MCPサーバーの`env`で設定) で認証します。これがないと呼び出し元は匿名になり、プリンシパルを必要とするツールの機能が低下する可能性があります。
- **`tools[]`は注入の前提条件です。** CCR検索プロトコル命令 (#8033) が挿入されます**のみ**リクエストのアドバタイズされた`tools[]`によって、クライアントが実際に`omniroute_ccr_retrieve`に到達できることが証明されたとき。一致は区切り文字 (`__`、 `.`、 `/`、 `:`) で区切られた末尾セグメントの一致です。 —裸の部分文字列—ではないため、 `mcp__gateway__omniroute_ccr_retrieve`などの名前空間付きの名前もカウントされます。 `tools[]`存在しない、または一致しない場合は、その命令が設計上「挿入されない」ことを意味します。
- **`codemode:false` (OpenCodeクライアント)。** OpenCodeデフォルトでコード モードになり、ネイティブ ツールのみをモデルにアドバタイズします。**しません**MCPツールをネイティブ`tools[]`リストに追加します。 `omniroute_ccr_*`ツールがアドバタイズされるように、 MCPサーバー エントリに`codemode: false`設定します。これは**クライアント**OmniRoute設定ではありません。 OpenCodeツールに`<server>_<tool>`名前を付けるため、 `omniroute`というサーバーが`omniroute_omniroute_ccr_retrieve`を公開します。 `_`は一致する区切り文字の 1 つであるため、リクエストにCCRマーカーが含まれる場合、 CCR命令はその名前で挿入されます。
- **校長先生。**保管と取得は、認証されたプリンシパルごと ( APIキーごと) に分離されます。キーはそれ自体のブロックのみを認識します。

### ツールごとのスコープ

スコープの強制は、スコープが狭いHTTP/SSE呼び出し元に対して常にオンになります。 `omniroute_` CCRツールには以下が必要です。

| 道具                     | 範囲                |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

スコープが見つからない場合は、**MCPツールのエラー結果**( HTTP 403 —ではなく`isError: true`、 `403 LOCAL_ONLY`は別個のループバック ルート ガード認証です): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.`最小限のリモート キーは、 `mcp:connect` ( `/api/mcp/`ローカルのみのカーブアウトを許可) に加えて、必要な特定のread/writeスコープを保持できます。

### クライアントマトリックス

| クライアント   | 輸送                               | 使用する構成                                                                                                                                                                                                                                 | `tools[]`が宣伝しましたか？ (→ CCR命令が挿入されました)                                                                                                                                 |
| -------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claudeコード   | ストリーミング可能-http            | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                            | はい— MCP 対応。注射された。                                                                                                                                                            |
| Cursor / Cline | `stdio`**または**`streamable-http` | stdio: `omniroute --mcp`と`env`内の`OMNIROUTE_API_KEY` ;または、 `http://localhost:20128/api/mcp/stream`を指すリモートMCPエントリ ( [「セットアップ ガイド→ MCPクライアント設定](../guides/SETUP_GUIDE.md#mcp-client-configuration)」を参照) | はい、 — `omniroute_ccr_*`ツールを宣伝します。                                                                                                                                          |
| OpenCode       | ストリーミング可能-http            | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`、プラス`codemode: false`                                                                                                                                            | `codemode: false`でのみアドバタイズされるツール。次に、 `omniroute_omniroute_ccr_retrieve`という名前を付けて挿入されます ( [「クライアントの前提条件](#client-prerequisites)」を参照)。 |
| OpenAI対応     | OpenAI互換HTTP （チャット補完）    | OpenAI 互換エンドポイントに対する標準チャット補完クライアント                                                                                                                                                                                | **一度もない**—プレーンな OpenAI 互換呼び出し元には、ツールを呼び出すように指示されることはなく、命令は挿入されません。                                                                 |

### 取得制限とページネーション

MCPツールのテキスト結果は、 `mcpAccessibility.maxTextChars` (デフォルトでは`50000`) の周囲で切り取られます。ブロックの`full`取得は 256 KiB —に制限されます**無制限の完全取得はありません**。ブロックの`chars=N`が大きい場合は、全体をプルするのではなくページングします。

- 経験則:**`chars > 40000` → `mode`を使用する**、決してベアフルではありません。
- `mode:"grep"` — regex `pattern`は行ごとに一致し、最大 1,000 行まで一致します (`unique: true`繰り返しを削除します)。「必要な 1 行を見つける」のに最も安価です。
- `mode:"lines"` — 1 からなるインデックス付きの行範囲。 `start`と`end`両方が必要です。
- `mode:"head"` / `mode:"tail"` — first/last `n`行。
- `mode:"stats"` —本文を除いた行数、文字数、およびバイト数。

一度にすべてをリクエストするのではなく、 `mode:"lines"` `start`/`end`とともに使用して、ページ内の長いブロックを移動します。

### ツールの名前付け

現在、取得ツールの名前は`omniroute_ccr_retrieve`です ( `omniroute_`プレフィックスは、サーバー間の名前衝突に対する古い回避策です)。よりクリーンな境界サフィックス ツール名と、文字列の途中で切り捨てられたMCP JSON結果の修正が上流のフォローアップとして追跡されます。このページには、出荷時の現在の動作のみが記載されています。

### セッションのライフサイクル

Streamable-HTTP セッションはアイドル状態になり、サーバーがそれを回収します。アイドル ウィンドウは`OMNIROUTE_MCP_SESSION_IDLE_MS`によって設定されます (デフォルトは 5 分。ハードコードされた値ではなく名前で参照されるため、このページが変更されてもドリフトしません)。アイドルリープセッションの症状は、 `Unknown Mcp-Session-Id` —を伴うHTTP 404 です。解決策は、セッションを再接続するか再起動することです。**ない**キーを回転したり、スコープを変更したり、ツールの名前を変更したりできます。

## API サーフェス

| ルート                                 | 目的                                                |
| -------------------------------------- | --------------------------------------------------- |
| `/api/settings/compression`            | グローバル圧縮設定（`mcpAccessibility` 設定を含む） |
| `/api/compression/preview`             | 任意の圧縮モードをプレビュー                        |
| `/api/compression/language-packs`      | 利用可能な Caveman 言語パックを一覧表示             |
| `/api/context/caveman/config`          | Caveman 設定のエイリアス                            |
| `/api/context/rtk/config`              | RTK のデフォルト値と設定                            |
| `/api/context/rtk/filters`             | RTK フィルターカタログ                              |
| `/api/context/rtk/test`                | RTK プレビュー／テストエンドポイント                |
| `/api/context/rtk/raw-output/[id]`     | 認証済みの秘匿化済み生出力の復元                    |
| `/api/context/combos`                  | 圧縮コンボの CRUD                                   |
| `/api/context/combos/[id]/assignments` | ルーティングコンボ割り当ての CRUD                   |
| `/api/context/analytics`               | 圧縮分析のエイリアス                                |

管理ルートには、管理者認証または API キーポリシーのチェックが必要です。

## MCP ツール

圧縮機能では、5 つの MCP ツールを公開しています。

| ツール                              | スコープ            | 目的                             |
| ----------------------------------- | ------------------- | -------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | 設定、分析、キャッシュ統計       |
| `omniroute_compression_configure`   | `write:compression` | グローバル設定を更新             |
| `omniroute_set_compression_engine`  | `write:compression` | モードと任意のパイプラインを設定 |
| `omniroute_list_compression_combos` | `read:compression`  | 圧縮コンボを一覧表示             |
| `omniroute_compression_combo_stats` | `read:compression`  | コンボ／エンジン分析を取得       |

## 適用範囲と除外事項

**埋め込みは圧縮されません。** `open-sse/handlers/embeddings.ts` は、いかなる圧縮エンジンも呼び出しません。リクエスト／レスポンス本文は変更されることなく、そのままエグゼキューターに渡されます。現時点では、これはランタイムチェックではなく構造上の保証です（埋め込みとチャット補完は別個のハンドラーで処理されます）。したがって、#8034 のベクトル歪みに関する懸念が埋め込みパスに影響する余地はありません。

**モデル／エンドポイント単位の除外フィルター（#8034）。** チャット補完では、オペレーターは圧縮対象から常に除外するモデル ID／`provider/model` ターゲットを指定できます。これは、将来的に圧縮処理が埋め込みに隣接するパスの近くに組み込まれた場合に有用なガードレールであり、バイト単位で完全に同一のプロンプトが重要となるモデル（決定論的評価、キャッシュ依存のプレフィックスなど）にも一般的に役立ちます。

- 設定フィールド: グローバル圧縮設定の `exclusions?: string[]`
  （`GET`/`PUT /api/settings/compression`）。既存の `key_value` 圧縮
  名前空間（`src/lib/db/compression.ts`）を介して永続化されます。新しいテーブルは追加されません。
- ダッシュボードタブ: **Dashboard → Compression → Exclusions**
  （`/dashboard/compression/exclusions`）。
- パターン構文: ワイルドカードは `*` のみです。パターン内のその他すべての正規表現メタ文字は
  マッチング前にエスケープされるため、`gpt-5.6` はリテラル文字列のみに一致し、`gpt-5x6`
  には一致しません（ReDoS に対して安全で、処理量が有界であり、ネストした量指定子はありません）。パターンは、大文字と小文字を区別せずに
  モデル ID 単体と `provider/model` の複合表現の両方に対して照合されます。`gpt-5-6`、`openai/gpt-5-6`、
  `openai/*` はすべて機能し、`*` のみを指定するとすべてのモデルが除外されます。
- マッチング: `open-sse/services/compression/exclusions.ts` 内の
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`。`chatCore.ts` は圧縮設定を解決した直後、
  **いずれのエンジンも実行される前に**除外対象をチェックし、一致した場合は
  圧縮がグローバルに無効化されている場合とまったく同様に扱います。そのため、リクエスト本文は
  バイト単位で同一であることが保証されます。スキップは分析で確認できるよう、
  `writeCompressionSkip(..., "excluded")` によって記録されます。
- デフォルト（リストが空または未指定）: #8034 より前の動作と同一で、何も除外されません。

## 既知の制限事項

- **LLMLingua-2 (SLM) には、同じ場所に配置されたオプション依存関係が必要です。** ワーカーがプロダクションビルドで動作するには、`@atjsh/llmlingua-2` とその peer 依存関係が `dist/node_modules` に同じ場所で配置されている必要があります（`scripts/build/colocateOptionals.mjs`、#4286 を参照）。これらがない場合、エンジンはフェイルオープンします（元のテキストを返します）。ワーカーの解決は `import.meta.url` に依存しなくなりました（スタンドアロンバンドルでは機能しないため）。代わりに、ランタイムの cwd / `argv[1]` を基準にします。
- **Caveman の言語パック `de` / `fr` / `ja` は部分的です。** これらには `context` + `filler` + `structural` ルールが含まれていますが、`dedup` / `ultra` パックは含まれていません。そのため、これらの言語では `ultra` 強度は `full` より強くありません（各言語固有のルールのみを使用します。外国語テキストを壊してしまう英語の `dedup`/`ultra` ルールへの暗黙的なフォールバックはありません）。`en` / `es` / `id` / `pt-BR` は完全です。部分的なパック向けの `dedup.json` + `ultra.json` のコントリビューションを歓迎します。
- **スタック型テレメトリには、圧縮を行ったエンジンのみが一覧表示されます。** エンジンは実行されたものの削減率が 0 % だったスタック型パイプラインのステップは `stats:null` を返すため、`engineBreakdown` には表示されません。このため、スキップされたステップと区別できません。「実行済み、0 %」と「スキップ済み」を区別するには内訳モデルの変更が必要となるため、対応は延期されています。

## 検証

このエリアで注目されているゲートは次のとおりです。

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
